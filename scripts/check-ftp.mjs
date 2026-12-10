import assert from 'node:assert/strict';
import {readFile, readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {fileURLToPath, pathToFileURL} from 'node:url';
import path from 'node:path';

export async function listFiles(directory, prefix = '') {
  const files = [];
  for (const entry of await readdir(directory, {withFileTypes: true})) {
    assert.ok(!entry.isSymbolicLink(), 'Keine symbolischen Links im Upload: ' + entry.name);
    const relative = path.posix.join(prefix, entry.name);
    if (entry.isDirectory()) files.push(...await listFiles(path.join(directory, entry.name), relative));
    else files.push(relative);
  }
  return files.sort();
}

export async function checkFtp(website = fileURLToPath(new URL('../FTP-Export/website/', import.meta.url))) {
  const files = await listFiles(website);
  const names = new Set(files);
  const decode = value => value.replaceAll('&amp;', '&').replaceAll('&quot;', '"');
  let htmlPages = 0, redirects = 0, references = 0;
  // Two unrelated origins and depths catch root-relative paths and domain coupling.
  const mounts = ['https://andere-domain.example/', 'https://spiele.example.org/freizeit/meine-spiele/'];
  function verifyReference(reference, from) {
    reference = decode(reference);
    if (!reference || reference.startsWith('#') || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(reference)) return;
    assert.ok(!reference.startsWith('/'), `${from}: absoluter Serverpfad ${reference}`);
    for (const mount of mounts) {
      const url = new URL(reference, new URL(from, mount));
      assert.ok(url.href.startsWith(mount), `${from}: Ziel verlässt den Uploadordner: ${reference}`);
      const target = decodeURIComponent(url.pathname.slice(new URL(mount).pathname.length));
      const file = !target || target.endsWith('/') ? target + 'index.html' : target;
      assert.ok(names.has(file), `${from}: Ziel fehlt: ${reference} → ${file}`);
    }
    references++;
  }
  for (const file of files) {
    assert.ok(!/(^|\/)(?:\.git|node_modules|\.wrangler|_headers|_redirects|package(?:-lock)?\.json)(\/|$)/.test(file), 'Nur veröffentlichbare Dateien: ' + file);
    assert.ok(!file.endsWith('.mjs'), 'Module verwenden die allgemein unterstützte .js-Endung: ' + file);
    assert.ok(!file.endsWith('.zip'), 'Keine Archive im Uploadordner');
    assert.ok(!/ \d+\.[^.]+$/.test(file), 'Keine nummerierten lokalen Dateikopien im Upload: ' + file);
    if (!/\.(?:html|css|js|txt|xml|svg)$/.test(file)) continue;
    const text = await readFile(path.join(website, file), 'utf8');
    assert.ok(!text.includes('.workers.dev'), file + ': keine öffentliche Worker-Abhängigkeit');
    if (file.endsWith('.html')) {
      for (const [, reference] of text.matchAll(/\b(?:src|href)="([^"]*)"/g)) {
        assert.ok(!reference.startsWith('https://obst.party'), file + ': Navigation bleibt in der Kopie');
        verifyReference(reference, file);
      }
      const page = text.match(/data-ftp-page="([^"]*)"/)?.[1];
      if(page !== undefined && file.endsWith('impressum/index.html')){
        assert.ok(text.includes('action="mailto:party@marioobst.com"'),'Statisches Kontaktformular öffnet E-Mail-App');
        assert.ok(text.includes('In E-Mail-App öffnen'),'Statisches Formular behauptet keinen direkten Versand');
      }
      if (page === undefined) {
        redirects++;
        const target = text.match(/id="redirect" href="([^"]+)"/)?.[1];
        assert.ok(target, file + ': statische Weiterleitung hat einen nutzbaren Link');
        assert.ok(text.includes(`0;url=${target}`), file + ': Weiterleitung ohne JavaScript');
      } else {
        htmlPages++;
        assert.ok(text.includes('ftp-site.js'), file + ': Metadaten passen sich an');
        assert.ok(!/<(?:base|iframe)\b/i.test(text), file + ': eigenständige Website ohne fremde Einbettung');
        const json = text.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
        assert.ok(json, file + ': strukturierte Daten vorhanden');
        JSON.parse(json);
        assert.ok(!json.includes('https://obst.party'), file + ': strukturierte Daten gehören zur Kopie');
        assert.ok(text.includes('sha256-' + createHash('sha256').update(json).digest('base64')), file + ': CSP passt zu den exportierten Metadaten');
        for (const [, reference] of text.matchAll(/data-ftp-url="([^"]*)"/g)) verifyReference(relativeFromRoot(decode(reference), file), file);
        if (file.endsWith('404.html')) assert.ok(text.includes('noindex,follow'), file + ': Fehlerseiten werden nicht indexiert');
        if (file.endsWith('datenschutz/index.html')) {
          assert.ok(!/Cloudflare, Inc\.|Cloudflare kann|Cloudflare arbeitet/.test(text), file + ': keine unzutreffenden Aussagen über den neuen Hoster');
          assert.ok(text.includes('Hosting dieser Website'), file + ': Hostinghinweise der Kopie');
        }
      }
    } else if (file.endsWith('.css')) {
      for (const [, , reference] of text.matchAll(/url\((['"]?)([^)'"\s]+)\1\)/g)) verifyReference(reference, file);
    } else if (file.endsWith('.js')) {
      for (const [, reference] of text.matchAll(/\b(?:import|export)\s+(?:[^;'"\n]*?\s+from\s*)?['"]([^'"]+)['"]/g)) verifyReference(reference, file);
      for (const [, , reference] of text.matchAll(/new URL\((['"])(\.[^'"]+)\1,\s*import\.meta\.url/g)) verifyReference(reference, file);
      assert.ok(!/(?:fetch\(|XMLHttpRequest|sendBeacon|WebSocket\()/.test(text), file + ': kein Serverdienst zum Spielen nötig');
    }
  }
  for (const route of ['', 'obstfangen', 'obstgartenwache', 'obst-fusion', 'obst-rallye', 'obst-n-plopp', 'obstland']) {
    assert.ok(names.has(route ? route + '/index.html' : 'index.html'), 'Spielseite vorhanden: ' + route);
  }
  for (const prefix of ['', 'obstgartenwache/', 'obst-fusion/', 'obst-rallye/', 'obst-n-plopp/', 'obstland/']) {
    for (const slug of ['impressum', 'datenschutz', 'mario-und-aik', 'quellen']) assert.ok(names.has(prefix + slug + '/index.html'), 'Informationsseite vorhanden: ' + prefix + slug);
  }
  const catchCode = await readFile(path.join(website, 'game.js'), 'utf8');
  assert.ok(catchCode.includes("new URL('catch-'+name+'.svg',document.currentScript.src)"), 'Obstfangen lädt Fruchtbilder relativ zur Programmdatei');
  for (const fruit of ['apple', 'pear', 'orange', 'lemon', 'cherry', 'berry', 'bad']) assert.ok(names.has(`catch-${fruit}.svg`));
  const robots = await readFile(path.join(website, 'robots.txt'), 'utf8');
  assert.ok(!robots.includes('https://obst.party'), 'robots.txt verweist nicht aufs Original');
  assert.equal(names.has('sitemap.xml'), robots.includes('Sitemap:'), 'Sitemap nur bei fester Zieladresse');
  assert.equal(htmlPages, 37, 'Spielhalle, sechs Spiele, Informationsseiten und Fehlerseiten vollständig');
  console.log(`FTP geprüft: ${files.length} Dateien, ${htmlPages} Inhaltsseiten, ${redirects} Weiterleitungen, ${references} lokale Verweise für Domain und Unterordner.`);
  return {files: files.length, htmlPages, redirects, references};
}

function relativeFromRoot(target, from) {
  const url = new URL(target, 'https://export.invalid/');
  const relative = path.posix.relative(path.posix.dirname(from), url.pathname.slice(1) || '.') || '.';
  return (relative.startsWith('.') ? relative : './' + relative) + (url.pathname.endsWith('/') ? '/' : '') + url.search + url.hash;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) await checkFtp();

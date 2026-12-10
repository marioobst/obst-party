import {readFile, writeFile, readdir, mkdir, cp, rm, stat, rename} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath, pathToFileURL} from 'node:url';
import path from 'node:path';

export const projectRoot = fileURLToPath(new URL('../', import.meta.url));
export const exportRoot = path.join(projectRoot, 'FTP-Export');
export const sources = [
  {directory: '', output: 'public', prefix: '', build: 'scripts/build.mjs'},
  {directory: 'gartenwache', output: 'dist', prefix: 'obstgartenwache', build: 'scripts/build.mjs'},
  {directory: 'fruchtfusion', output: 'dist', prefix: 'obst-fusion', build: 'build.mjs'},
  {directory: 'obst-rallye', output: 'dist', prefix: 'obst-rallye', build: 'build.mjs'},
  {directory: 'obst-n-plopp', output: 'dist', prefix: 'obst-n-plopp', build: 'build.mjs'},
  {directory: 'obstland', output: 'dist', prefix: 'obstland', build: 'build.mjs'}
];
const sourceOrigin = 'https://obst.party';
const excluded = new Set(['_headers', '_redirects', 'robots.txt', 'sitemap.xml', '.DS_Store']);
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const posix = path.posix;

export function normalizeSiteUrl(value) {
  if (!value) return '';
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) {
    throw new Error('--url muss eine HTTP(S)-Adresse ohne Zugangsdaten, Abfrageparameter oder Fragment sein.');
  }
  if (!url.pathname.endsWith('/')) url.pathname += '/';
  return url.href;
}

export function relativeUrl(target, from) {
  const url = new URL(target, 'https://export.invalid/');
  const pathname = url.pathname.slice(1);
  let relative = posix.relative(posix.dirname(from), pathname || '.') || '.';
  if (url.pathname.endsWith('/') && !relative.endsWith('/')) relative += '/';
  if (!relative.startsWith('.')) relative = './' + relative;
  return relative + url.search + url.hash;
}

export function convertModuleImports(js) {
  return js.replace(/(['"])(\.\.?\/[^'"\s]+)\.mjs\1/g, '$1$2.js$1');
}

// Only the exported copy changes. The live site's provider-specific copy stays intact.
function portableHosting(html, isPrivacy) {
  if (isPrivacy) {
    html = html.replace(/<section id="kontaktaufnahme">[\s\S]*?<\/section>/g,
      '<section id="kontaktaufnahme"><h2>Kontaktformular und E-Mail</h2><p>Das Formular dieser statischen Kopie bereitet Deine Nachricht lokal in Deiner E-Mail-App vor. Es versendet selbst keine Nachricht, ruft keine Formular-API auf und verwendet keine Cookies oder Anfragezähler. Erst wenn Du die vorbereitete E-Mail in Deiner E-Mail-App absendest, werden Name (freiwillig), Antwortadresse und Nachrichteninhalt über die beteiligten E-Mail-Anbieter an party@marioobst.com übermittelt.</p><p>Mario verarbeitet die Angaben zur Bearbeitung Deiner Anfrage. Rechtsgrundlage ist Artikel 6 Absatz 1 Buchstabe b DSGVO bei vertraglichen oder vorvertraglichen Anfragen, sonst Buchstabe f mit dem Interesse an der Beantwortung Deiner Nachricht. Daten werden gelöscht, sobald das Anliegen abschließend bearbeitet ist und keine gesetzlichen Aufbewahrungspflichten oder berechtigten Interessen an weiterer Speicherung, insbesondere zur Rechtsverteidigung, entgegenstehen.</p></section>');
    html = html.replace(/<section\b[^>]*>\s*<h2>(?:Hosting (?:bei|über)|Auslieferung über) Cloudflare Workers<\/h2>[\s\S]*?<\/section>/g,
      '<section id="hosting"><h2>Hosting dieser Website</h2><p>Diese eigenständige Kopie liefert HTML-, JavaScript-, CSS- und Bilddateien über den Webhosting-Anbieter der aufgerufenen Adresse aus. Beim Abruf erhält dieser technische Verbindungsinformationen, etwa IP-Adresse, angeforderte Adresse, Zeitpunkt und Browser-Header. Der Spielcode enthält keine Besucheranalyse, eigene Zugriffsprotokolle oder Besucherdatenbank.</p><p>Angaben zum konkreten Hosting-Anbieter, seinen Serverstandorten, technischen Protokollen und Aufbewahrungsfristen erhältst Du beim Betreiber über den oben genannten Kontakt. Die Hosting-Angaben des Originals auf obst.party gelten für eine Kopie bei einem anderen Anbieter nicht automatisch.</p></section>');
    html = html.replace(/<p>Seit dem 28\. November 2026 werden die Spiele unter eigenen Pfaden auf obst\.party ausgeliefert\.[\s\S]*?<\/p>/g,
      '<p>Alle Spiele dieser Kopie verwenden denselben Browser-Ursprung und getrennte lokale Speicherschlüssel je Spiel. Spielstände von einer anderen Domain werden nicht automatisch übernommen. Mehrere Kopien auf derselben Domain teilen sich die freiwilligen lokalen Speichereinträge des jeweiligen Spiels.</p>');
  }
  return html
    .replaceAll('Alle Projekte werden über Cloudflare Workers ausgeliefert; die Spiele-Worker sind ausschließlich intern mit der Spielhalle verbunden.', 'Diese eigenständige Kopie enthält die Spielhalle und alle sechs Spiele als statische Dateien.')
    .replaceAll('Die öffentliche Website wird als statische Dateien über Cloudflare Workers ausgeliefert.', 'Diese Kopie wird als eigenständige statische Website ausgeliefert.')
    .replaceAll('und wird über Cloudflare Workers ausgeliefert.', 'und läuft in dieser Kopie vollständig als statische Website.')
    .replaceAll('Hosting: ausschließlich Cloudflare Workers.', 'Das Original auf obst.party wird über Cloudflare Workers veröffentlicht; diese Kopie läuft als eigenständige statische Website.')
    .replaceAll('Alle Spiele verwenden denselben Browser-Ursprung obst.party und getrennte Speicherschlüssel.', 'Alle Spiele dieser Kopie verwenden denselben Browser-Ursprung und getrennte Speicherschlüssel.');
}

export async function exportFtp({siteUrl = '', rebuild = true, archive = true} = {}) {
  siteUrl = normalizeSiteUrl(siteUrl);
  // Fail before replacing a previous export if any separate game checkout is missing.
  for (const source of sources) await stat(path.join(projectRoot, source.directory, source.build));
  if (rebuild) {
    for (const source of sources) {
      const result = spawnSync(process.execPath, [source.build], {
        cwd: path.join(projectRoot, source.directory), encoding: 'utf8',
        env: {...process.env, SITE_ORIGIN: undefined}
      });
      if (result.status !== 0) throw new Error(`Build fehlgeschlagen: ${source.directory || 'Portal'}\n${result.stderr}\n${result.stdout}`);
      console.log(result.stdout.trim());
    }
  }
  const records = [];
  const routes = new Map();
  for (const source of sources) {
    const directory = path.join(projectRoot, source.directory, source.output);
    const filenames = (await readdir(directory)).sort();
    for (const name of filenames) {
      if (excluded.has(name)) continue;
      // Some local file providers retain numbered copies when build assets are
      // overwritten. These are backups, not additional publication assets.
      if (/ \d+\.[^.]+$/.test(name) && filenames.includes(name.replace(/ \d+(?=\.[^.]+$)/, ''))) continue;
      if (!(await stat(path.join(directory, name))).isFile()) throw new Error(`Unerwarteter Ordner im Veröffentlichungspaket: ${directory}/${name}`);
      const inputPath = posix.join(source.prefix, name);
      const html = name.endsWith('.html');
      const outputPath = html && name !== '404.html'
        ? posix.join(source.prefix, name === 'index.html' ? '' : name.slice(0, -5), 'index.html')
        : inputPath.replace(/\.mjs$/, '.js');
      const route = html && name !== '404.html' ? posix.dirname(outputPath).replace(/^\.$/, '') + '/' : outputPath;
      const target = route === '/' ? '' : route;
      routes.set('/' + inputPath, target);
      if (html) {
        const clean = '/' + posix.join(source.prefix, name === 'index.html' ? '' : name.slice(0, -5));
        routes.set(clean, target);
        routes.set(clean.replace(/\/$/, '') + '/', target);
      }
      records.push({source, name, input: path.join(directory, name), outputPath, html, route: target});
    }
  }
  routes.set('/', '');
  function targetFor(value) {
    const url = new URL(value, sourceOrigin);
    if (url.origin !== sourceOrigin) return null;
    const target = routes.get(url.pathname);
    if (target === undefined) throw new Error(`Nicht aufgelöstes internes Ziel: ${value}`);
    return target + url.search + url.hash;
  }
  function rewriteReference(value, from, absolute = false) {
    if (!value.startsWith('/') && !value.startsWith(sourceOrigin)) return value;
    const target = targetFor(value);
    return target === null ? value : absolute && siteUrl ? new URL(target, siteUrl).href : relativeUrl(target, from);
  }
  function rewriteSchema(value, from) {
    if (typeof value === 'string') return rewriteReference(value, from, true);
    if (Array.isArray(value)) return value.map(item => rewriteSchema(item, from));
    if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, rewriteSchema(item, from)]));
    return value;
  }
  const temporary = path.join(projectRoot, 'FTP-Export.tmp');
  const website = path.join(temporary, 'website');
  await rm(temporary, {recursive: true, force: true});
  await mkdir(website, {recursive: true});
  const pages = [];
  for (const record of records) {
    const {outputPath, route, name} = record;
    const destination = path.join(website, outputPath);
    await mkdir(path.dirname(destination), {recursive: true});
    if (record.html) {
      let html = portableHosting(await readFile(record.input, 'utf8'), name === 'datenschutz.html');
      html = html.replace(/(<form class="contact-form") action="[^"]*" method="post"/g, '$1 action="mailto:party@marioobst.com" method="post" enctype="text/plain"');
      html = html.replace('type="submit">Nachricht senden</button>', 'type="submit">In E-Mail-App öffnen</button>');
      html = html.replace('Deine Angaben werden zur Bearbeitung Deiner Anfrage an Mario übermittelt.', 'Dieses Formular bereitet eine E-Mail vor. Bitte sende sie anschließend in Deiner E-Mail-App ab.');
      html = html.replace(/\b(href|src)="([^"]*)"/g, (match, attribute, value) => {
        const rewritten = rewriteReference(value.replaceAll('&amp;', '&'), outputPath);
        return `${attribute}="${esc(rewritten)}"`;
      });
      html = html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${esc(siteUrl ? new URL(route, siteUrl).href : relativeUrl(route, outputPath))}">`);
      html = html.replace(/<meta\b([^>]*?)\bcontent="(https:\/\/obst\.party[^"\s]*)"([^>]*?)>/g, (match, before, value, after) => {
        const target = targetFor(value);
        return `<meta ${before}content="${esc(siteUrl ? new URL(target, siteUrl).href : relativeUrl(target, outputPath))}" data-ftp-url="${esc(target)}"${after}>`;
      });
      html = html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (match, open, json, close) => open + JSON.stringify(rewriteSchema(JSON.parse(json), outputPath)) + close);
      const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
      const hash = createHash('sha256').update(json).digest('base64');
      const csp = `default-src 'self'; script-src 'self' 'sha256-${hash}'; style-src 'self'; img-src 'self' data:; connect-src 'none'; media-src 'self'; font-src 'self'; object-src 'none'; base-uri 'none'; form-action ${html.includes('class="contact-form"')?'mailto:':"'none'"}`;
      const head = `<meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="${csp}"><script src="${relativeUrl('ftp-site.js', outputPath)}"></script>`;
      // Canonical, social metadata and JSON-LD exist before the synchronous bootstrap;
      // existing deferred/module sharing code then sees the relocated absolute URL.
      html = html.replace('</head>', head + '</head>');
      html = html.replace('<html lang="de">', `<html lang="de" data-ftp-page="${esc(route)}"${siteUrl ? ` data-ftp-base="${esc(siteUrl)}"` : ''}>`);
      // Obstgartenwache's original error document has index,follow; all exports use noindex.
      if (name === '404.html') html = html.replace(/name="robots" content="[^"]*"/, 'name="robots" content="noindex,follow"');
      await writeFile(destination, html);
      if (name !== '404.html') pages.push(route);
    } else if (/\.(css|js|mjs)$/.test(name)) {
      let text = await readFile(record.input, 'utf8');
      if (name === 'contact.js') text = await readFile(new URL('./ftp-contact.js', import.meta.url), 'utf8');
      if (name.endsWith('.css')) text = text.replace(/url\((['"]?)([^)'"\s]+)\1\)/g, (match, quote, value) => `url(${quote}${rewriteReference(value, outputPath)}${quote})`);
      else text = convertModuleImports(text);
      if (!record.source.prefix && name === 'game.js') {
        const original = "image.src='/catch-'+name+'.svg'";
        if (!text.includes(original)) throw new Error('Obstfangen-Bildpfade haben sich geändert; FTP-Anpassung prüfen.');
        text = text.replace(original, "image.src=new URL('catch-'+name+'.svg',document.currentScript.src).href");
      }
      await writeFile(destination, text);
    } else await cp(record.input, destination);
  }
  await cp(new URL('./ftp-runtime.js', import.meta.url), path.join(website, 'ftp-site.js'));
  // Portable directory indexes work without rewrite rules. Preserve earlier names,
  // translated information routes and direct .html links using redirect documents.
  const redirects = new Map();
  for (const source of sources) {
    for (const [from, to] of [['legal-notice', 'impressum'], ['privacy', 'datenschutz'], ['mario-and-aik', 'mario-und-aik']]) {
      redirects.set(posix.join(source.prefix, from, 'index.html'), posix.join(source.prefix, to) + '/');
    }
  }
  redirects.set('obstfangspiel/index.html', 'obstfangen/');
  for (const [from, to] of [['gartenwache', 'obstgartenwache'], ['fruchtfusion', 'obst-fusion'], ['obstplopp', 'obst-n-plopp']]) {
    for (const slug of ['', 'impressum', 'datenschutz', 'mario-und-aik', 'quellen']) {
      redirects.set(posix.join(from, slug, 'index.html'), posix.join(to, slug) + '/');
    }
  }
  for (const record of records) if (record.html && record.name !== 'index.html' && record.name !== '404.html') {
    redirects.set(posix.join(record.source.prefix, record.name), record.route);
  }
  for (const [file, target] of redirects) {
    const reference = relativeUrl(target, file);
    await mkdir(path.dirname(path.join(website, file)), {recursive: true});
    await writeFile(path.join(website, file), `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0;url=${esc(reference)}"><title>Weiter zur Spielhalle</title></head><body><p><a id="redirect" href="${esc(reference)}">Weiter zur gewünschten Seite</a></p><script src="${relativeUrl('ftp-redirect.js', file)}"></script></body></html>\n`);
  }
  await writeFile(path.join(website, 'ftp-redirect.js'), "'use strict';\nconst target=new URL(document.getElementById('redirect').href);target.search=location.search;target.hash=location.hash;location.replace(target.href);\n");
  await writeFile(path.join(website, 'robots.txt'), `User-agent: *\nAllow: /\n${siteUrl ? `Sitemap: ${new URL('sitemap.xml', siteUrl).href}\n` : ''}`);
  if (siteUrl) await writeFile(path.join(website, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(route => `<url><loc>${esc(new URL(route, siteUrl).href)}</loc></url>`).join('')}</urlset>\n`);
  await cp(new URL('../docs/FTP-ANLEITUNG.txt', import.meta.url), path.join(temporary, 'ANLEITUNG.txt'));
  const licenses = path.join(website, 'lizenzen');
  await mkdir(licenses);
  for (const source of sources) for (const file of source.directory ? ['LICENSE', 'ASSET-LICENSE.md'] : ['ASSET-LICENSE.md']) {
    await cp(path.join(projectRoot, source.directory, file), path.join(licenses, `${source.directory || 'obst-party'}-${file}`));
  }
  await writeFile(path.join(temporary, 'EXPORT-INFO.json'), JSON.stringify({
    created: new Date().toISOString(), siteUrl: siteUrl || null, games: ['Obstfangen!', 'Obstgartenwache', 'Obst-Fusion', 'Obst-Rallye', 'OBST ’n PLOPP', 'Obstland'],
    pages: pages.length, redirects: redirects.size, uploadDirectory: 'website',
    sources: sources.map(source => ({directory: source.directory || '.', commit: spawnSync('git', ['rev-parse', 'HEAD'], {cwd: path.join(projectRoot, source.directory), encoding: 'utf8'}).stdout.trim()}))
  }, null, 2) + '\n');
  // Validate the completed package before replacing the previous deliverable.
  const {checkFtp} = await import('./check-ftp.mjs');
  await checkFtp(website);
  await rm(exportRoot, {recursive: true, force: true});
  await rename(temporary, exportRoot);
  if (archive) {
    const temporaryArchive = path.join(projectRoot, 'obst-party-ftp.tmp.zip');
    await rm(temporaryArchive, {force: true});
    const result = spawnSync('zip', ['-q', '-r', temporaryArchive, 'FTP-Export'], {cwd: projectRoot, encoding: 'utf8'});
    if (result.status !== 0) throw new Error(`ZIP konnte nicht erstellt werden: ${result.stderr}`);
    await rename(temporaryArchive, path.join(projectRoot, 'obst-party-ftp.zip'));
  }
  console.log(`FTP-Export: ${pages.length} Seiten und ${redirects.size} Weiterleitungen in ${exportRoot}/website`);
  return {website: path.join(exportRoot, 'website'), pages, redirects};
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const args = process.argv.slice(2);
  if (args.length && (args.length !== 2 || args[0] !== '--url')) throw new Error('Aufruf: npm run export:ftp -- [--url https://example.org/spielhalle/]');
  await exportFtp({siteUrl: args[1] || ''});
}

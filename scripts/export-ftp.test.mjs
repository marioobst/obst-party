import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import {normalizeSiteUrl, relativeUrl, convertModuleImports} from './export-ftp.mjs';

test('relative URLs retain the installation folder at every page depth', () => {
  const targets = ['', 'obstfangen/', 'obstland/', 'obstland/datenschutz/', 'obstgarten.jpg', 'obst-n-plopp/fruit-0.svg', 'obstland/#dorf', 'obst-fusion/?modus=ruhig#spiel'];
  for (const mount of ['https://example.net/', 'https://spiele.example.net/', 'https://example.org/freizeit/obst/', 'https://example.org/Meine%20Spiele/']) {
    for (const from of ['index.html', 'obstfangen/index.html', 'obstland/datenschutz/index.html', 'obstland/404.html']) {
      for (const target of targets) assert.equal(new URL(relativeUrl(target, from), new URL(from, mount)).href, new URL(target, mount).href);
    }
  }
});

test('fixed deployment URL accepts domain and subfolder and rejects ambiguous addresses', () => {
  assert.equal(normalizeSiteUrl('https://spiele.example.org'), 'https://spiele.example.org/');
  assert.equal(normalizeSiteUrl('https://example.org/freizeit/obst'), 'https://example.org/freizeit/obst/');
  for (const value of ['ftp://example.org/', 'file:///tmp/site/', 'https://example.org/?test=1', 'https://example.org/#spiel', 'https://user:password@example.org/']) assert.throws(() => normalizeSiteUrl(value));
});

test('exported modules use ordinary JavaScript MIME types with their imports intact', () => {
  assert.equal(convertModuleImports("import './site.mjs';import {move} from './engine.mjs';const image='./cover.jpg';"), "import './site.js';import {move} from './engine.js';const image='./cover.jpg';");
});

test('bootstrap relocates canonical, share images and structured data before sharing code', async () => {
  const runtime = await readFile(new URL('./ftp-runtime.js', import.meta.url), 'utf8');
  for (const mount of ['https://new.example/', 'https://spiele.example/', 'https://other.example/mehrere/unterordner/', 'https://example.org/Meine%20Spiele/']) {
    for (const page of ['', 'obstfangen/', 'obstland/datenschutz/']) {
      for (const configured of ['', 'https://previous.example/alte-installation/']) {
        const canonical = {href: 'https://obst.party/'};
        const meta = {dataset: {ftpUrl: 'obstland/cover.jpg'}, content: ''};
        const relative = target => relativeUrl(target, (page || '') + 'index.html');
        const schema = {url: configured ? new URL(page, configured).href : relative(page), image: relative('obstland/cover.jpg'), author: {url: 'https://marioobst.com/'}, '@id': relative(page + '#page')};
        const script = {textContent: JSON.stringify(schema)};
        const document = {
          currentScript: {src: new URL('ftp-site.js', mount).href},
          documentElement: {dataset: {ftpPage: page, ftpBase: configured}},
          querySelector: () => canonical,
          querySelectorAll: selector => selector.startsWith('meta') ? [meta] : [script]
        };
        vm.runInNewContext(runtime, {document, URL});
        assert.equal(canonical.href, new URL(page, mount).href);
        assert.equal(meta.content, new URL('obstland/cover.jpg', mount).href);
        const relocated = JSON.parse(script.textContent);
        assert.equal(relocated.url, canonical.href);
        assert.equal(relocated.image, meta.content);
        assert.equal(relocated['@id'], new URL(page + '#page', mount).href);
        assert.equal(relocated.author.url, 'https://marioobst.com/');
      }
    }
  }
});

import {readFile,readdir,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const root=new URL('../public/',import.meta.url),files=await readdir(root),headers=await readFile(new URL('_headers',root),'utf8');
const slugs=['','obstfangen','impressum','datenschutz','mario-und-aik','quellen','404'];
const footers=[];
for(const slug of slugs){
  const html=await readFile(new URL(slug?slug+'.html':'index.html',root),'utf8');
  assert.equal((html.match(/<h1[\s>]/g)||[]).length,1,`${slug}: one h1`);
  assert.ok(html.includes(`<link rel="canonical" href="https://obst.party/${slug}">`),`${slug}: canonical`);
  for(const key of ['og:title','og:description','og:url','og:image','og:image:alt'])assert.ok(html.includes(`property="${key}" content="`),`${slug}: ${key}`);
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size,`${slug}: unique IDs`);
  assert.ok(!html.includes('.workers.dev'),'public pages contain no workers.dev links');
  const data=html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1];JSON.parse(data);assert.ok(headers.includes('sha256-'+createHash('sha256').update(data).digest('base64')),`${slug}: exact CSP hash`);
  const social=[...html.matchAll(/data-share="([^"]+)"/g)].map(m=>m[1]);assert.deepEqual(social,['bluesky','facebook','telegram','whatsapp','x'],`${slug}: alphabetic services`);
  footers.push(html.match(/<footer class="party-footer">.*?<\/footer>/s)?.[0]);assert.ok(footers.at(-1),`${slug}: footer`);
  for(const [,url] of html.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)){
    const target=url==='/'?'index.html':url.slice(1);const gameRoute=/^\/(obstgartenwache|obst-fusion|obst-rallye|obst-n-plopp|obstland|gartenwache|fruchtfusion)(?:\/|$)/.test(url);assert.ok(gameRoute||files.includes(target)||files.includes(target+'.html'),`${slug}: ${url}`);
  }
  for(const tag of html.matchAll(/<img\b[^>]*>/g))assert.ok(/\balt="[^"]*"/.test(tag[0]),`${slug}: alt attribute`);
  assert.equal(html.includes('src="/game.js"'),slug==='obstfangen',`${slug}: game only loaded on game page`);
  if(slug==='obstfangen'){assert.ok(!html.includes('__CATCH_BASKET__'),'basket illustration resolved');for(const id of ['sound-label','catch-stage','catch-help','catch-calm','catch-left','catch-right'])assert.ok(ids.includes(id),'game control '+id);assert.ok(html.includes('obstfangen-cover.jpg'),'game uses its own social cover');}
}
assert.equal(new Set(footers).size,1,'same footer on all pages, including 404');
for(const file of files)assert.ok((await stat(new URL(file,root))).size<2*1024*1024,file+' asset budget');
for(const file of ['game.js','sharing-menu.js']){const js=await readFile(new URL(file,root),'utf8');assert.ok(!/fetch\(|XMLHttpRequest|sendBeacon|WebSocket\(|localStorage|sessionStorage|indexedDB/.test(js),file+' no tracking or persistent state');}
console.log('Verified 7 pages: routes, shared footer, unique IDs, alphabetic sharing, metadata/CSP, asset sizes, and local-only game.');

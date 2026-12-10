import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {information} from './src/information.mjs';

test('all six offers publish the new address, public email and exact linked place name',async()=>{
  const projects=[information];
  for(const file of ['gartenwache/src/pages.js','fruchtfusion/pages.mjs','obst-rallye/pages.mjs','obst-n-plopp/pages.mjs','obstland/pages.mjs']){
    try{await access(new URL(file,import.meta.url));}catch(error){if(error.code==='ENOENT')continue;throw error;}
    projects.push((await import('./'+file)).pages);
  }
  for(const pages of projects)for(const slug of ['impressum','datenschutz']){
    const html=pages.find(page=>page.slug===slug).body;
    assert.ok(html.includes('c/o Autorenglück #11126'));assert.ok(html.includes('Albert-Einstein-Str. 47'));assert.ok(html.includes('02977 Hoyerswerda'));
    assert.ok(html.includes('href="https://erfurt.life" target="_blank" rel="noopener noreferrer">Landeshauptstadt Erfurt</a> im Freistaat Thüringen, Deutschland'));
    assert.ok(html.includes('mailto:party@marioobst.com'));
    assert.ok(!/JL Consulting|Zürcherstrasse|8852 Altendorf|trash@mishmash|491757116303|175 7116303|Ständiger Wohnsitz/.test(html));
    const emails=[...new Set(html.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/ig))];
    assert.deepEqual(emails,['party@marioobst.com']);
    if(slug==='impressum'){
      assert.equal((html.match(/<form\b/g)||[]).length,1);assert.ok(html.includes('name="email"'));assert.ok(html.includes('name="message"'));
      assert.ok(!/name="name"[^>]*\brequired/.test(html));assert.ok(html.includes('action="/api/kontakt"'));
    }else{
      assert.ok(html.includes('Briefscan-Services'));assert.ok(html.includes('Proton AG'));assert.ok(html.includes('id="kontaktaufnahme"'));
      assert.ok(html.includes('60 Sekunden'));assert.ok(html.includes('31 Tagen'));assert.ok(html.includes('Workers Logs oder Workers Traces'));
    }
  }
});

test('contact recipient is restricted and production logging remains disabled in all configs',async()=>{
  for(const directory of ['','gartenwache/','fruchtfusion/','obst-rallye/','obst-n-plopp/','obstland/']){
    try{await access(new URL(directory+'wrangler.jsonc',import.meta.url));}catch(error){if(directory&&error.code==='ENOENT')continue;throw error;}
    const config=JSON.parse(await readFile(new URL(directory+'wrangler.jsonc',import.meta.url),'utf8'));
    assert.equal(config.observability.enabled,false);
    if(!directory){assert.deepEqual(config.send_email,[{name:'CONTACT_EMAIL',destination_address:'party@marioobst.com'}]);assert.equal(config.ratelimits[0].simple.period,60);}
  }
});

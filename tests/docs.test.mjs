import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {validateApp} from '../sdk/manifest.mjs';
import {showcase} from '../tools/showcase.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');

test('each illustrated launcher opens its matching tour section',()=>{
  const links=[...read('README.md').matchAll(/href="Docs\/tour\.md#([a-z-]+)"/g)];
  const headings=[...read('Docs/tour.md').matchAll(/^## (.+)$/gm)]
    .map(([,title])=>title.toLowerCase().replaceAll(' ','-'));
  assert.deepEqual(links.slice(0,6).map(([,id])=>id),headings);
  assert.ok(links.every(([,id])=>headings.includes(id)));
});

const endpoint='https://vice.exchange/api/vice/readme/';
const screens=['lock','home','net','internet','garage','money'];

test('the editor, samples, install links and PC pairing stay on ViceExchange',()=>{
  const readme=read('README.md');
  for(const guide of [readme,read('Docs/tour.md')]){
    assert.ok(guide.includes('](https://vice.exchange/)'));
    assert.ok(guide.includes('](https://vice.exchange/?demo=1)'));
  }
  assert.ok(readme.includes('](https://vice.exchange/#app-store)'));
  assert.ok(readme.includes('](https://vice.exchange/bridge)'));
  assert.ok(readme.includes('SaveRift Bridge 0.2.42'));
  assert.doesNotMatch(readme,/https:\/\/saverift\.com\/(?:vice2|bridge)/);
  assert.ok(showcase().includes('href="https://vice.exchange/"'));
});

test('the four banner variants pair each desktop click with the same phone app',()=>{
  const markup=read('README.md');
  for(const suffix of ['','-light','-mobile','-mobile-light']){
    const path='Docs/images/mast'+suffix+'.svg';
    const svg=read(path);
    assert.ok(markup.includes('"'+endpoint+'header'+suffix+'.svg"'));
    assert.doesNotMatch(svg,/animation:sweep|class="shine"|id="prism"/);
    const departures=[...svg.matchAll(/class="jet"[^>]+animation-delay:([\d.-]+)s/g)].map(m=>Number(m[1]));
    assert.equal(new Set(departures).size,3);
    assert.match(svg,/\.jet\{animation:cross [^}]*infinite/);
    if(suffix!=='-mobile'){
      assert.match(svg,/class="rush"/);
      assert.match(svg,/\.rush\{animation:dash [^}]*infinite/);
    }
    assert.doesNotMatch(svg,/<script\b|<foreignObject\b|\bhref="(?!data:image\/|#)/i);
    const apps=Array.from(svg.matchAll(/data-app="([a-z]+)"/g),([,app])=>app);
    assert.deepEqual(apps,['garage','internet','money','garage','internet','money']);
    assert.equal(svg.match(/class="pointer"/g)?.length,3);
    assert.equal(svg.match(/class="tap"/g)?.length,6);
  }
});

test('GitHub gets animated images by default, with stills reserved for print',()=>{
  const tags=read('README.md').match(/<(?:source|img)\b[^>]+>/g);
  const defaults=[endpoint+'header',endpoint+'tour-desktop',...screens.map(key=>'Docs/images/tile-'+key)];
  for(const base of defaults){
    assert.ok(tags.some(tag=>tag.startsWith('<img ')&&tag.includes(`src="${base}.svg"`)),base);
  }
  const stills=tags.filter(tag=>tag.includes('-still.svg"'));
  assert.equal(stills.length,defaults.length);
  for(const tag of stills){
    assert.match(tag,/^<source media="print"/);
  }
  assert.ok(tags.some(tag=>tag.includes(`srcset="${endpoint}tour-mobile.svg"`)));
});

test('both tour layouts loop through the same screens as the four-second tile highlights',()=>{
  for(const [index,key] of screens.entries()){
    const tile='Docs/images/tile-'+key;
    const delay=index===0?0:index*4-24;
    assert.ok(read(tile+'.svg').includes(`animation:select 24s ease-in-out ${delay}s infinite`),key);
    assert.ok(!read(tile+'-still.svg').includes('animation:'),key);
  }
  for(const layout of ['desktop','mobile']){
    const svg=read('Docs/images/tour-'+layout+'.svg');
    for(const device of ['desktop','phone']){
      const frames=svg.matchAll(new RegExp(`<image id="${device}-([a-z]+)"`,'g'));
      assert.deepEqual(Array.from(frames,([,key])=>key),screens,`${layout} ${device} order`);
      assert.ok(svg.includes(`animation:swipe-${device} 24s ease-in-out infinite`),`${layout} ${device} timing`);
      const distance=svg.match(new RegExp(`<use xlink:href="#${device}-lock" x="([0-9.]+)"`))?.[1];
      assert.ok(distance&&svg.includes(`100%{transform:translateX(-${distance}px)}`),`${layout} ${device} loop`);
    }
  }
});

test('the guides link to local files and use current manifest examples',()=>{
  const guides=readdirSync(new URL('../Docs/',import.meta.url)).filter(name=>name.endsWith('.md'));
  for(const name of ['README.md','CONTRIBUTING.md','SECURITY.md',...guides.map(name=>'Docs/'+name)]){
    const file=new URL('../'+name,import.meta.url), source=readFileSync(file,'utf8');
    for(const [,target] of source.matchAll(/(?:\]\(|\b(?:href|src|srcset)=")([^#")\s]+)/g)){
      const link=new URL(target,file);
      if(link.protocol==='file:')assert.ok(existsSync(link),name+' → '+target);
    }
    for(const [,block] of source.matchAll(/```json\n([\s\S]+?)\n```/g)){
      const data=JSON.parse(block);
      if(!data.mcpServers)validateApp(data.manifest||data);
    }
  }
});

test('the Explore gallery uses the same clock sources as the slides',()=>{
  const tour=read('Docs/tour.md');
  for(const device of ['phone','desktop'])for(const scene of ['lock','home']){
    const path=device+'-'+scene+'.svg';
    assert.ok(tour.includes('src="'+endpoint+path+'"'));
    assert.ok(tour.includes('href="'+endpoint+path+'"'));
    assert.ok(read('Docs/images/'+path).includes('class="watch"'));
  }
  for(const layout of ['desktop','mobile']){
    const svg=read('Docs/images/tour-'+layout+'.svg');
    assert.equal(svg.match(/class="watch"/g)?.length,6);
  }
});

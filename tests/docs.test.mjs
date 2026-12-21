import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {validateApp} from '../sdk/manifest.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');

test('each illustrated launcher opens its matching tour section',()=>{
  const links=[...read('README.md').matchAll(/href="Docs\/tour\.md#([a-z-]+)"/g)];
  const headings=[...read('Docs/tour.md').matchAll(/^## (.+)$/gm)]
    .map(([,title])=>title.toLowerCase().replaceAll(' ','-'));
  assert.deepEqual(links.slice(0,6).map(([,id])=>id),headings);
  assert.ok(links.every(([,id])=>headings.includes(id)));
});

const screens=['lock','home','net','internet','garage','money'];

test('the four banner variants pair each desktop click with the same phone app',()=>{
  const markup=read('README.md');
  for(const suffix of ['','-light','-mobile','-mobile-light']){
    const path='Docs/images/mast'+suffix+'.svg';
    const svg=read(path);
    assert.ok(markup.includes('srcset="'+path+'"'));
    assert.ok(markup.includes('"Docs/images/cover'+suffix+'.jpg"'));
    assert.doesNotMatch(svg,/<script\b|<foreignObject\b|\bhref="(?!data:image\/|#)/i);
    const apps=Array.from(svg.matchAll(/data-app="([a-z]+)"/g),([,app])=>app);
    assert.deepEqual(apps,['garage','internet','money','garage','internet','money']);
    assert.equal(svg.match(/class="pointer"/g)?.length,3);
    assert.equal(svg.match(/class="tap"/g)?.length,6);
  }
});

test('the README offers stills for every animated tour image',()=>{
  const tags=read('README.md').match(/<(?:source|img)\b[^>]+>/g);
  for(const name of [...screens.map(key=>'tile-'+key),'tour-mobile','tour-desktop']){
    const animated=tags.filter(tag=>tag.includes(`"Docs/images/${name}.svg"`));
    assert.ok(animated.length,name);
    for(const tag of animated)assert.match(tag,/prefers-reduced-motion:\s*no-preference/);
    const still=name.startsWith('tile-')?name+'-still.svg':name+'.jpg';
    assert.ok(tags.some(tag=>tag.includes(`"Docs/images/${still}"`)&&!tag.includes('no-preference')),still);
  }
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

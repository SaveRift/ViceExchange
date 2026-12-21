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

test('the published radio images carry the same dated numbers as the readable caption',()=>{
  const [,summary]=read('README.md').match(/<!-- radio -->(.*?)<!-- \/radio -->/);
  assert.match(summary,/in 28 days · Through \d{4}-\d{2}-\d{2} UTC/);
  for(const name of ['radio','radio-mobile']){
    const svg=read('Docs/images/'+name+'.svg');
    assert.ok(svg.includes('<title>Repo Radio · '+summary+'</title>'));
    const counts=svg.match(/automatic radio refreshes\. ([\d, ]+)\.<\/desc>/)[1].split(', ').map(Number);
    assert.equal(counts.length,28);
    assert.equal(counts.reduce((a,b)=>a+b),Number(summary.match(/(\d+) commits? in 28 days/)[1]));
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

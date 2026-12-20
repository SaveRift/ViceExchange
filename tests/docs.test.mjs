import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {validateApp} from '../sdk/manifest.mjs';

test('the guides link to local files and use current manifest examples',()=>{
  for(const name of ['README.md','CONTRIBUTING.md','SECURITY.md','Docs/mcp.md','Docs/catalog.md','Docs/manifest.md','Docs/permissions.md','Docs/sections.md']){
    const file=new URL('../'+name,import.meta.url), source=readFileSync(file,'utf8');
    for(const [,target] of source.matchAll(/\]\(([^)#]+)(?:#[^)]+)?\)/g)){
      const link=new URL(target,file);
      if(link.protocol==='file:')assert.ok(existsSync(link),name+' → '+target);
    }
    for(const [,block] of source.matchAll(/```json\n([\s\S]+?)\n```/g)){
      const data=JSON.parse(block);
      if(!data.mcpServers)validateApp(data.manifest||data);
    }
  }
});

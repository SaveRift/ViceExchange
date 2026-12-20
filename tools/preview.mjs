import {readFile,stat} from 'node:fs/promises';
import {maxBytes,metrics,capabilities,validateApp} from '../sdk/manifest.mjs';

import {operations} from '../sdk/scopes.mjs';
const file=process.argv[2]||'vice.app.json';
try{
  const info=await stat(file);
  if(!info.isFile()||info.size>maxBytes)throw Error('Expected a JSON file up to 16 KiB.');
  const raw=await readFile(file);
  if(raw.length>maxBytes)throw Error('Manifest too large.');
  const app=validateApp(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(raw)));
  console.log(app.name+'  ·  '+app.id+'  ·  '+app.icon+' / '+app.theme);
  console.log(app.description);
  console.log('Directory listing · '+(app.listing??'app'));
  for(const id of app.metrics)console.log('  ◇  '+metrics[id]);
  console.log('Default priority · '+(app.priority??0));
  for(const id of app.actions){
    const op=operations[id];
    console.log('  →  '+capabilities[id]+' · '+op.scope+' · Shared with '+op.apps.join(', '));
    if(op.caution)console.log('     '+op.caution);
  }
}catch(error){
  console.error(error instanceof SyntaxError?'Invalid JSON.':error.message);
  process.exitCode=1;
}

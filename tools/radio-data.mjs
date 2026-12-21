import {execFileSync} from 'node:child_process';
import {readdirSync} from 'node:fs';
import {join} from 'node:path';

const day=86400;

export function collectRadioData(cwd=join(import.meta.dirname,'..'),now=new Date()){
  const days=Array(28).fill(0);
  const first=Math.floor(now.getTime()/1000/day)-days.length+1;
  // Read only committer timestamps. The workflow marks its own updates with a trailer.
  const log=execFileSync('git',[
    'log','--format=%ct','--since-as-filter=@'+first*day,
    '--invert-grep','--grep=^Repo-Radio: automatic$'
  ],{cwd,encoding:'utf8'});
  for(const timestamp of log.trim().split('\n')){
    const index=Math.floor(Number(timestamp)/day)-first;
    if(timestamp&&index>=0&&index<days.length)days[index]++;
  }

  const count=folder=>readdirSync(join(cwd,folder),{withFileTypes:true})
    .filter(entry=>entry.isFile()&&entry.name.endsWith('.json')).length;
  return {date:now.toISOString().slice(0,10),days,apps:count('Apps'),websites:count('Websites')};
}

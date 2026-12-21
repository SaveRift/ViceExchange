import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,mkdirSync,rmSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {collectRadioData} from '../tools/radio-data.mjs';

test('radio counts 28 UTC dates, omitting automatic refreshes and non-catalog files',t=>{
  const cwd=mkdtempSync(join(import.meta.dirname,'.radio-'));
  t.after(()=>rmSync(cwd,{recursive:true,force:true}));
  mkdirSync(join(cwd,'Apps'));
  mkdirSync(join(cwd,'Websites'));
  for(const file of ['Apps/a.json','Apps/b.json','Apps/slots.mjs','Websites/c.json'])
    writeFileSync(join(cwd,file),'{}');

  const git=(args,env={})=>execFileSync('git',args,{cwd,env:{...process.env,GIT_DIR:'.git',...env}});
  git(['init','-q']);
  function commit(date,message='Update directory'){
    git(['-c','user.name=Test','-c','user.email=test@example.invalid','commit','--allow-empty',
      '--no-gpg-sign','-qm',message],{GIT_COMMITTER_DATE:date});
  }
  commit('2026-03-01T23:59:59Z');
  commit('2026-03-02T00:00:00Z');
  commit('2026-03-28T23:00:00-04:00');
  commit('2026-03-29T01:00:00Z','Refresh Repo Radio\n\nRepo-Radio: automatic');
  commit('2026-03-29T04:00:00Z');
  commit('2026-03-30T00:00:00Z');

  assert.deepEqual(collectRadioData(cwd,new Date('2026-03-29T05:00:00Z')),{
    date:'2026-03-29',days:[1,...Array(26).fill(0),2],apps:2,websites:1
  });
  assert.deepEqual(collectRadioData(cwd,new Date('2026-06-01')).days,Array(28).fill(0));
});

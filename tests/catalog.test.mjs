import test from 'node:test';
import assert from 'node:assert/strict';
import {official} from '../index.mjs';
import {progressRows,inPanel} from '../Apps/panels.mjs';
import {cleanPlate,defaultSlot} from '../Apps/slots.mjs';
import {salonTrial,salonLook} from '../Websites/salon.mjs';
import {optionsByClass} from '../Websites/armory.mjs';
import {shortcuts} from '../Websites/shortcuts.mjs';
import {validateApp} from '../sdk/manifest.mjs';
import trip from '../Demo/road-trip/vice.app.json' with {type:'json'};
import demo from '../vice.app.json' with {type:'json'};

test('one directory entry per app and unique guide destinations',()=>{
  const ids=new Set(),domains=new Set(),guide=new Set();
  for(const a of official){
    assert.match(a.id,/^[a-z]+$/);
    assert.ok(!ids.has(a.id)&&a.label&&a.title&&a.description);
    assert.ok(['app','website','both'].includes(a.listing));
    if(a.listing!=='app')assert.ok(a.domain);
    assert.match(a.color,/^#[0-9a-f]{6}$/i);
    ids.add(a.id);
    if(a.domain){
      assert.match(a.domain,/^[a-z0-9-]+\.vice$/);
      assert.ok(!domains.has(a.domain));domains.add(a.domain);
    }
    for(const item of a.guide){
      assert.ok(item.id&&item.title&&item.detail&&!guide.has(item.id));
      assert.ok(['Preview','Read-only','Roadmap'].includes(item.status));
      guide.add(item.id);
    }
  }
  for(const [id,section,label] of shortcuts)assert.ok(ids.has(id)&&section&&label);
  assert.ok(guide.size>0);
});

test('an installed app has only declared fields and supported requests',()=>{
  for(const {domain} of official)if(domain)assert.throws(()=>validateApp({...demo,id:domain}),domain);
  assert.deepEqual(validateApp(trip),demo);
  for(const listing of ['app','website','both'])assert.equal(validateApp({...demo,listing}).listing,listing);
  for(const patch of [{listing:null},{listing:'folder'},{id:'faceswap.vice'},{id:'chatvpt.vice'},{id:'chat-vpt.vice'},
    {script:'x'},{name:'<embed>'},{id:'settings.vice'},{id:'xenorift.vice'},{id:'xeno-rift.vice'},{id:'xenorift-network.vice'},{theme:'http://localhost'},
    {metrics:['profile']},{actions:['send']},{actions:['health','health']},{metrics:[],actions:[]}])
    assert.throws(()=>validateApp({...demo,...patch}));
});

test('progress preserves zeros, and map changes stay out of Health',()=>{
  assert.deepEqual(progressRows({percent:0,vehicles:0}).map(r=>r[1]),[undefined,'0%',undefined,0]);
  for(const key of ['map','mapReveal']){
    assert.equal(inPanel('map',key),true);
    assert.equal(inPanel('player',key),false);
  }
  assert.equal(inPanel('player','health'),true);
});

test('garage prefers the first unoccupied available slot',()=>{
  assert.equal(defaultSlot([{car:{}},{locked:true},{order:{}},{key:'garage'},{key:'delivery'}]),'garage');
  assert.equal(cleanPlate('vice*! 451xx'),'VICE 451');
});

test('the salon respects a new staged look and hides irrelevant equipment options',()=>{
  const trial=salonTrial('A',[],{color:'red'});
  assert.equal(salonLook('A',[],trial).color,'red');
  assert.equal(salonLook('A',[{id:'look-A',look:{color:'blue'}}],trial).color,'blue');
  assert.deepEqual(optionsByClass(['Throwable']),{});
  assert.ok(!optionsByClass(['Melee']).Ammo);
});

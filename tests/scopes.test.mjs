import test from 'node:test';
import assert from 'node:assert/strict';
import {validateApp} from '../sdk/manifest.mjs';
import {compareApps,impact,operations,requests,byPriority} from '../sdk/scopes.mjs';

const app={schema:2,id:'safety.vice',name:'Safety',theme:'coast',icon:'tools',description:'Trip kit',priority:52,
  metrics:['chapter'],actions:['health','armour'],scopes:['player.vitals.health','appearance.equipment.armour']};
test('scope grants are explicit leaves, never prefixes, wildcards, section IDs, raw fields or extra claims',()=>{
  assert.equal(validateApp(app),app);
  for(const scopes of [null,{},[],['player.vitals.health'],[...app.scopes,'world.fog.areas'],
    ...['*','player','player.vitals','Code[10]','$0x0834e1d0','appearance.equipment.armour','appearance.model','__proto__']
      .map(s=>[s,app.scopes[1]])])assert.throws(()=>validateApp({...app,scopes}));
  for(const priority of [true,0.5,-1,101,'1',null])assert.throws(()=>validateApp({...app,priority}));
  assert.doesNotThrow(()=>validateApp({...app,actions:[],scopes:[]}));
  const {scopes,priority,...rest}=app;
  assert.deepEqual(requests(validateApp({...rest,schema:1})),scopes);
  assert.throws(()=>validateApp({...app,schema:1}));
  assert.throws(()=>validateApp({...app,force:true}));
});
test('overlap review compares path components, actors, slots and connected sections',()=>{
  const a={scope:'appearance.wardrobe',actor:'Lucia',slot:3};
  assert.equal(impact(a,{...a,slot:4}),null);
  assert.equal(impact(a,{scope:'appearance.wardrobes'}),null);
  assert.equal(impact(a,{scope:'appearance'}).kind,'overlap');
  assert.equal(impact(a,{scope:'appearance.wardrobe.pieces'}).kind,'overlap');
  assert.equal(impact(a,{scope:'appearance.model',actor:'Jason'}),null);
  assert.equal(impact(a,{scope:'appearance.model',actor:'Lucia'}).kind,'related');
  assert.equal(impact(operations.armour,a).kind,'related');
  assert.equal(impact(operations.health,operations.armour),null);
  const other={...app,id:'other.vice',priority:63};
  assert.deepEqual(compareApps([app,other].sort(byPriority)).map(x=>[x.first,x.scope]),
    app.scopes.map(s=>[other.id,s]));
});

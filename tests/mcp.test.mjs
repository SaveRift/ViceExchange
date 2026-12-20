import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import app from '../Demo/road-trip/vice.app.json' with {type:'json'};
import {official} from '../index.mjs';
import {capabilities, icons, listings, metrics, themes} from '../sdk/manifest.mjs';

const script = fileURLToPath(new URL('../tools/mcp.mjs', import.meta.url));
const rpc = (id, method, params) => ({jsonrpc:'2.0', id, method, params});
const meta = version => ({'io.modelcontextprotocol/protocolVersion':version,
  'io.modelcontextprotocol/clientCapabilities':{}});
const current = meta('2026-07-28');
const call = (id, name, args) => rpc(id, 'tools/call', {_meta:current, name, arguments:args});

function exchange(...messages) {
  const input = messages.map(m => typeof m === 'string' ? m : JSON.stringify(m)).join('\r\n') + '\r\n';
  const {status, stdout, stderr} = spawnSync(process.execPath, [script], {input, encoding:'utf8', timeout:5000});
  assert.equal(status, 0, stderr);
  assert.ok(stdout.endsWith('\n'));
  return stdout.trimEnd().split('\n').map(line => JSON.parse(line));
}

test('stdio supports discovery and stateless requests with version and capability checks', () => {
  const [info, list, catalog, unsupported, missing] = exchange(
    rpc('discover','server/discover',{_meta:current}), rpc(0,'tools/list',{_meta:current}),
    call(1,'list_capabilities',{}), rpc(2,'tools/list',{_meta:meta('unknown')}),
    rpc(3,'tools/list',{_meta:{'io.modelcontextprotocol/protocolVersion':'2026-07-28'}}));
  assert.equal(info.id, 'discover');
  assert.equal(info.result.supportedVersions[0], '2026-07-28');
  assert.deepEqual(info.result.capabilities, {tools:{}});
  assert.equal(list.id, 0);
  assert.equal(list.result.resultType, 'complete');
  assert.deepEqual(list.result.tools.map(t => t.name), ['list_capabilities','list_sections','check_conflicts','validate_app','preview_app','plan_assistant']);
  assert.ok(list.result.tools.every(t => t.annotations.readOnlyHint && !t.annotations.openWorldHint));
  assert.deepEqual(JSON.parse(catalog.result.content[0].text), {schema:1, schemas:[1,2], actions:capabilities, metrics, icons, themes, listings});
  assert.equal(unsupported.error.code, -32022);
  assert.deepEqual(unsupported.error.data.supported, info.result.supportedVersions);
  assert.equal(missing.error.code, -32602);
});

const plans = (...args) => exchange(...args.map((input,id)=>call(id,'plan_assistant',input))).map(row=>row.result);

test('assistant matches built-in mentions and keeps guide previews separate from SDK actions',()=>{
  const [all,faces,shop,address,health,map,fuel] = plans({}, {mention:'@FaceSwap'}, {mention:'@Port Leonida Exchange'},
    {mention:'@portleonida.vice'}, {mention:'@Health'}, {mention:'@Map'}, {action:'refuelVehicles'}).map(result=>{
    assert.deepEqual(result.structuredContent,JSON.parse(result.content[0].text));
    assert.equal(result.structuredContent.hostEligibility,'unknown');
    return result.structuredContent.apps;
  });
  assert.deepEqual(all.map(a=>a.id),official.map(a=>a.id));
  assert.deepEqual(faces[0].sdkActions,[]);
  assert.equal(faces[0].guide.find(g=>g.id==='model-swap').status,'Preview');
  assert.deepEqual(shop,address);
  assert.equal(shop[0].listing,'website');
  assert.deepEqual(shop[0].sdkActions,[]);
  assert.deepEqual(health[0].sdkActions.map(a=>a.key),['health','armour','relationship']);
  assert.equal(health[0].guide.find(g=>g.id==='training').target,null);
  assert.equal(map[0].sdkActions[0].key,'mapReveal');
  assert.equal(map[0].sdkActions[0].samplePermission,'unknown');
  assert.deepEqual(fuel.map(a=>a.id),['garage','modifications']);
  assert.ok(fuel.every(a=>a.sdkActions.length===1 && a.sdkActions[0].key==='refuelVehicles'));
});

test('assistant models exact sample permissions and warns about related or duplicate edits',()=>{
  const [garage,health] = plans(
    {mention:'@Garage',action:'refuelVehicles',sampleGrants:['vehicles.records.fuel'],pendingScopes:['vehicles.customization']},
    {mention:'@Pulse',action:'armour',sampleGrants:[],pendingScopes:['appearance.equipment.armour','world.fog.areas']}
  ).map(r=>r.structuredContent.apps[0].sdkActions[0]);
  assert.equal(garage.samplePermission,'granted');
  assert.deepEqual(garage.related,['vehicles.placement','vehicles.customization']);
  assert.equal(garage.conflicts[0].kind,'related');
  assert.equal(health.samplePermission,'denied');
  assert.match(health.caution,/vest/);
  assert.deepEqual(health.conflicts.map(issue=>issue.kind),['overlap']);
});

test('assistant rejects untrusted inputs, unsupported actions and scope escalation without fallback or echo',()=>{
  const results = plans({mention:'@Garage private-marker'}, {mention:'@road-trip.vice'}, {mention:'@FaceSwap',action:'health'},
    {action:'send'}, {action:'__proto__'}, {sampleGrants:['player.vitals.health']},
    {mention:'@Garage',sampleGrants:['player.vitals.health']}, {mention:'@Garage',sampleGrants:['vehicles']},
    {pendingScopes:['*']}, {pendingScopes:['world.fog.areas','world.fog.areas']},
    {mention:'@Garage',save:'private-marker'}, {token:'private-marker'}, {manifest:app});
  assert.ok(results.every(r=>r.isError && !r.structuredContent));
  assert.doesNotMatch(JSON.stringify(results),/private-marker/);
});

test('read-only scope tooling labels unknown sections and flags competing requests',()=>{
  const next={...app,id:'car-kit.vice',schema:2,priority:80,actions:['refuelVehicles'],scopes:['vehicles.records.fuel']};
  const [dir,scan,bad,collision,ok]=exchange(call(1,'list_sections',{}),
    call(2,'check_conflicts',{manifests:[app,next]}),
    call(3,'check_conflicts',{manifests:[{...next,scopes:['vehicles']}]}),
    call(4,'check_conflicts',{manifests:[next,next]}),call(5,'validate_app',{manifest:next}));
  const parsed=row=>JSON.parse(row.result.content[0].text);
  assert.equal(parsed(dir).sections.length,82);
  assert.equal(parsed(dir).sections[37].name,'PlayerAppearance');
  assert.equal(parsed(dir).sections[3].id,'$0xd3f59a5e');
  assert.equal(parsed(dir).sections[3].name,null);
  assert.deepEqual(parsed(scan).order,[next.id,app.id]);
  assert.equal(parsed(scan).conflicts[0].scope,next.scopes[0]);
  assert.equal(bad.result.isError,true);
  assert.equal(collision.result.isError,true);
  assert.equal(ok.result.isError,false);
});

test('legacy initialization, silent notifications and text-only previews', () => {
  const replies = exchange(
    rpc(1,'initialize',{protocolVersion:'2025-11-25',capabilities:{},clientInfo:{name:'test',version:'1'}}),
    rpc(undefined,'notifications/initialized'), rpc(2,'ping'),
    rpc(3,'tools/call',{name:'validate_app',arguments:{manifest:app}}),
    rpc(4,'tools/call',{name:'preview_app'}),
    rpc(5,'tools/call',{name:'preview_app',arguments:{manifest:{...app,name:'Atlas 🌍',metrics:[],actions:['health']}}}));
  assert.deepEqual(replies.map(r => r.id), [1,2,3,4,5]);
  assert.equal(replies[0].result.protocolVersion, '2025-11-25');
  assert.deepEqual(replies[1].result, {});
  assert.match(replies[2].result.content[0].text, /Valid Vice app road-trip\.vice/);
  assert.match(replies[3].result.content[0].text, /Road Trip.*Story completion, Vehicles.*Refuel all vehicles/s);
  assert.match(replies[4].result.content[0].text, /Atlas 🌍.*Metrics · None.*Restore health/s);
  assert.ok(replies.slice(2).every(r => !r.result.isError && r.result.content[0].type === 'text'));
});

test('invalid manifests, paths and extra arguments fail without echoing input or running tools', () => {
  const replies = exchange(
    call(1,'preview_app',{manifest:null}),
    call(2,'validate_app',{manifest:{...app, actions:['unlisted-action']}}),
    call(3,'preview_app',{manifest:{...app, source:'private-marker'}}),
    call(4,'preview_app',{path:'private-marker'}), call(5,'list_capabilities',{url:'private-marker'}),
    call(6,'execute_app',{manifest:app}), rpc(7,'resources/read',{_meta:current}));
  assert.ok(replies.slice(0,5).every(r => r.result.isError));
  assert.equal(replies[5].error.code, -32602);
  assert.equal(replies[6].error.code, -32601);
  assert.doesNotMatch(JSON.stringify(replies), /private-marker|unlisted-action/);
});

test('malformed and oversized frames do not affect the next request', () => {
  const [broken, large, ping] = exchange('{', 'x'.repeat(70000), rpc('next','ping',{_meta:current}));
  assert.equal(broken.error.code, -32700);
  assert.equal(large.error.code, -32600);
  assert.equal(ping.id, 'next');
  assert.equal(ping.result.resultType, 'complete');
});

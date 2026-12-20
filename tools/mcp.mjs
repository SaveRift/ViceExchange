import {once} from 'node:events';
import {capabilities, icons, listings, metrics, themes, validateApp} from '../sdk/manifest.mjs';
import {byPriority,compareApps,operations,requests,dependencies,impact} from '../sdk/scopes.mjs';
import {official} from '../index.mjs';
import sections from '../sdk/sections.json' with {type:'json'};
import demo from '../Demo/road-trip/vice.app.json' with {type:'json'};
import pkg from '../package.json' with {type:'json'};

const serverInfo = {name:pkg.name, version:pkg.version};
const serverCapabilities = {tools:{}};
const modern = '2026-07-28';
const legacy = ['2025-11-25','2025-06-18','2025-03-26','2024-11-05'];
const supportedVersions = [modern, ...legacy];
const prefix = 'io.modelcontextprotocol/';
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const tokens = items => ({type:'array', uniqueItems:true, items:{type:'string', enum:items}});
const scopes = Object.values(operations).map(op=>op.scope);
const knownScopes = [...new Set([...scopes,...dependencies.flatMap(([a,b])=>[a,b])])];
const manifest = {
  type:'object', additionalProperties:false, required:Object.keys(demo),
  properties:{
    schema:{type:'integer', enum:[1,2]}, id:{type:'string', description:'A unique address ending in .vice'},
    name:{type:'string', maxLength:32}, description:{type:'string', maxLength:160},
    icon:{type:'string', enum:icons}, theme:{type:'string', enum:themes},
    metrics:tokens(Object.keys(metrics)), actions:tokens(Object.keys(capabilities)), listing:{type:'string',enum:listings,default:'app'},
    scopes:tokens(scopes),
    priority:{type:'integer',minimum:0,maximum:100},
  },
  if:{properties:{schema:{const:2}}},then:{required:['scopes','priority']},
  else:{not:{anyOf:[{required:['scopes']},{required:['priority']}] }},
};
const assistant = {
  mention:{type:'string',pattern:'^@',maxLength:64,description:'Exact built-in @id, @label, @title or @address, e.g. @Garage.'},
  action:{type:'string',enum:Object.keys(capabilities)},
  sampleGrants:{...tokens(scopes),description:'Hypothetical permissions for the mentioned app only. Omit for unknown.'},
  pendingScopes:{...tokens(knownScopes),description:'Hypothetical pending edits to check for overlap or side effects.'},
};
const directory = official.map(({id,label,title,domain,listing,guide})=>({
  id,label,title,domain,listing,
  mentions:[id,label,title,domain,domain?.split('.')[0]].filter(Boolean).map(alias=>'@'+alias.toLowerCase()),
  actions:Object.keys(capabilities).filter(key=>operations[key].apps.some(name=>name===label || name===title)),
  guide:guide.map(({id,title,status,target})=>({id,title,status,target:status==='Roadmap'?null:target})),
}));
function tool(name, description, properties, required = []) {
  return {name, description, inputSchema:{type:'object', properties, required, additionalProperties:false},
    annotations:{readOnlyHint:true, openWorldHint:false}};
}
const tools = [
  tool('list_capabilities', 'List the supported Vice app actions, metrics, icons and themes.', {}),
  tool('list_sections','List the native section directory, supported requests and compatibility warnings.',{}),
  tool('check_conflicts','Check shared edit scopes in up to 12 public manifests in default priority order.',
    {manifests:{type:'array',minItems:1,maxItems:12,items:manifest}},['manifests']),
  tool('validate_app', 'Check one public Vice app manifest against the local SDK.', {manifest}, ['manifest']),
  tool('preview_app', 'Describe the app offline. Omit the manifest to preview Road Trip. No actions run.', {manifest}),
  tool('plan_assistant', 'Find built-ins by @mention or SDK action. Guide topics are for navigation. Offline only, no edits or live permissions.', assistant),
];

const text = (text, isError = false) => ({content:[{type:'text', text}], isError});
function planAssistant(args) {
  const {mention,action,sampleGrants,pendingScopes=[]} = args;
  const validList = (items,allowed) => Array.isArray(items) && items.length<=allowed.length &&
    new Set(items).size===items.length && items.every(value=>allowed.includes(value));
  if (Object.keys(args).some(key=>!Object.hasOwn(assistant,key)) ||
    (action!==undefined && !assistant.action.enum.includes(action)) || !validList(pendingScopes,knownScopes))
    return text('Use a built-in mention, exact SDK action and known scope lists only.',true);
  let apps = directory;
  if (mention!==undefined) {
    if (typeof mention!=='string' || mention.length>assistant.mention.maxLength) return text('Expected a built-in @mention.',true);
    apps = directory.filter(app=>app.mentions.includes(mention.toLowerCase()));
    if (apps.length!==1) return text('Choose one exact built-in @mention.',true);
  }
  if (sampleGrants!==undefined && (!mention || !validList(sampleGrants,requests(apps[0]))))
    return text('Use only exact sample scopes belonging to one mentioned app.',true);
  if (action) apps = apps.filter(app=>app.actions.includes(action));
  if (!apps.length) return text('This app does not share that SDK action.',true);

  function describe(key) {
    const {scope,caution} = operations[key];
    const related = [], conflicts = [];
    for (const other of knownScopes) {
      const issue = impact({scope},{scope:other});
      if (issue?.kind==='related') related.push(other);
      if (issue && pendingScopes.includes(other)) conflicts.push({scope:other,...issue});
    }
    return {key,label:capabilities[key],scope,caution,related,conflicts,
      samplePermission:sampleGrants===undefined?'unknown':sampleGrants.includes(scope)?'granted':'denied'};
  }
  const plan = {mode:'offline',hostEligibility:'unknown',reviewRequired:true,
    apps:apps.map(app=>({
      id:app.id,label:app.label,title:app.title,domain:app.domain,listing:app.listing,
      sdkActions:(action?[action]:app.actions).map(describe),
      guide:mention && !action ? app.guide : undefined,
    }))};
  return {...text(JSON.stringify(plan)),structuredContent:plan};
}
function call(name, args) {
  if (name==='plan_assistant') return planAssistant(args);
  if(name==='check_conflicts'){
    if(Object.keys(args).length!==1||!Array.isArray(args.manifests)||args.manifests.length<1||args.manifests.length>12)
      return text('Provide one to twelve manifests.',true);
    let apps;
    try { apps=args.manifests.map(validateApp).sort(byPriority); } catch(error) { return text(error.message,true); }
    if(new Set(apps.map(a=>a.id)).size!==apps.length)return text('Each app needs a distinct address.',true);
    return text(JSON.stringify({order:apps.map(a=>a.id),conflicts:compareApps(apps),
      sharedWithBuiltIns:apps.map(a=>({app:a.id,edits:a.actions.map(k=>operations[k])}))}));
  }
  if (name === 'list_sections'||name === 'list_capabilities') {
    if (Object.keys(args).length) return text('This tool takes no arguments.', true);
    if(name==='list_sections')return text(JSON.stringify({sections,operations,dependencies}));
    return text(JSON.stringify({schema:1, schemas:[1,2], actions:capabilities, metrics, icons, themes, listings}));
  }
  if (Object.keys(args).some(key => key !== 'manifest')) return text('Pass only a manifest object.', true);
  let app;
  try {
    app = validateApp(name === 'preview_app' && !Object.hasOwn(args,'manifest') ? demo : args.manifest);
  } catch (error) {
    return text(error.message, true);
  }
  if (name === 'validate_app') return text('Valid Vice app ' + app.id);
  const labels = (keys, catalog) => keys.map(key => catalog[key]).join(', ') || 'None';
  return text([
    'Offline preview · ' + app.name + ' (' + app.id + ')',
    app.description,
    'Directory listing · ' + (app.listing??'app'),
    'Icon · ' + app.icon + ' | Theme · ' + app.theme,
    'Metrics · ' + labels(app.metrics, metrics),
    'Actions · ' + labels(app.actions, capabilities),
    'Priority · '+(app.priority??0)+' | Scopes · '+(requests(app).join(', ')||'Read only'),
    ...app.actions.map(k=>operations[k]).map(op=>op.scope+' · Shared with '+op.apps.join(', ')+(op.caution?' · '+op.caution:'')),
    'No save was opened and no actions ran.',
  ].join('\n'));
}

const error = (id, code, message, data) => ({jsonrpc:'2.0', id, error:{code, message, data}});
let initialized = false;
function reply(request) {
  if (!object(request) || request.jsonrpc !== '2.0' || typeof request.method !== 'string')
    return error(null, -32600, 'Invalid Request');
  const {id, method, params = {}} = request;
  if (id === undefined) return; // Notifications have no response.
  if (typeof id !== 'string' && !Number.isSafeInteger(id)) return error(null, -32600, 'Invalid Request');
  const invalid = () => error(id, -32602, 'Invalid params');
  if (!object(params)) return invalid();
  const meta = params._meta;
  const version = meta?.[prefix+'protocolVersion'];
  const current = version !== undefined || meta?.[prefix+'clientCapabilities'] !== undefined;
  const success = result => ({jsonrpc:'2.0', id, result:current
    ? {...result, resultType:'complete', _meta:{[prefix+'serverInfo']:serverInfo}} : result});
  if (current) {
    if (typeof version !== 'string' || !object(meta[prefix+'clientCapabilities'])) return invalid();
    if (version !== modern) return error(id, -32022, 'Unsupported protocol version',
      {requested:version, supported:supportedVersions});
    if (method === 'server/discover') return success({supportedVersions, capabilities:serverCapabilities});
  } else if (method === 'initialize') {
    if (typeof params.protocolVersion !== 'string') return invalid();
    initialized = true;
    const protocolVersion = legacy.includes(params.protocolVersion) ? params.protocolVersion : legacy[0];
    return success({protocolVersion, serverInfo, capabilities:serverCapabilities});
  } else if (!initialized && method !== 'ping') return invalid();

  if (method === 'ping') return success({});
  if (method === 'tools/list') return success({tools});
  if (method !== 'tools/call') return error(id, -32601, 'Method not found');
  const {name, arguments:args = {}} = params;
  if (!tools.some(tool => tool.name === name) || !object(args)) return invalid();
  return success(call(name, args));
}

// Bound the complete frame, including the RPC envelope, before parsing any input.
const frame = Buffer.alloc(64 * 1024);
const utf8 = new TextDecoder('utf-8', {fatal:true});
function decode(size) {
  if (size > frame.length) return error(null, -32600, 'Request too large');
  let request;
  try { request = JSON.parse(utf8.decode(frame.subarray(0, size))); }
  catch { return error(null, -32700, 'Parse error'); }
  try { return reply(request); }
  catch { return error(request?.id ?? null, -32603, 'Internal error'); }
}
let size = 0;
for await (const chunk of process.stdin) {
  let start = 0;
  while (start < chunk.length) {
    const newline = chunk.indexOf(10, start);
    const end = newline < 0 ? chunk.length : newline;
    if (size + end - start <= frame.length) chunk.copy(frame, size, start, end);
    size += end - start;
    if (newline < 0) break;
    const response = decode(size);
    if (response && !process.stdout.write(JSON.stringify(response) + '\n')) await once(process.stdout, 'drain');
    size = 0;
    start = newline + 1;
  }
}

import {once} from 'node:events';
import {capabilities, icons, listings, metrics, themes, validateApp} from '../sdk/manifest.mjs';
import {byPriority,compareApps,operations,requests,dependencies} from '../sdk/scopes.mjs';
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
const tokens = items => ({type:'array', uniqueItems:true, items:{type:'string', enum:Object.keys(items)}});
const manifest = {
  type:'object', additionalProperties:false, required:Object.keys(demo),
  properties:{
    schema:{type:'integer', enum:[1,2]}, id:{type:'string', description:'A unique address ending in .vice'},
    name:{type:'string', maxLength:32}, description:{type:'string', maxLength:160},
    icon:{type:'string', enum:icons}, theme:{type:'string', enum:themes},
    metrics:tokens(metrics), actions:tokens(capabilities), listing:{type:'string',enum:listings,default:'app'},
    scopes:{type:'array', uniqueItems:true, items:{type:'string',enum:Object.values(operations).map(op=>op.scope)}},
    priority:{type:'integer',minimum:0,maximum:100},
  },
  if:{properties:{schema:{const:2}}},then:{required:['scopes','priority']},
  else:{not:{anyOf:[{required:['scopes']},{required:['priority']}] }},
};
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
];

const text = (text, isError = false) => ({content:[{type:'text', text}], isError});
function call(name, args) {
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

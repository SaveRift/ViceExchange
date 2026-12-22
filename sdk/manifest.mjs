import {requests} from './scopes.mjs';

// Public v1 and v2 data formats. An app is JSON, with no scripts, markup, URLs or event handlers.
export const capabilities=Object.freeze({
  health:'Restore health',armour:'Refill armour',refuelVehicles:'Refuel all vehicles',
  mapReveal:'Clear fog of war',relationship:'Max relationship',
});
export const metrics=Object.freeze({chapter:'Chapter',progress:'Story completion',vehicles:'Vehicles',funds:'Total funds'});
export const icons=Object.freeze(['car','heart','map','tools','bolt','globe','gauge','star']);
export const themes=Object.freeze(['coast','sunset','midnight']);
export const listings=Object.freeze(['app','website','both']);
export const maxBytes=16384;
const fields=['schema','id','name','icon','theme','description','metrics','actions'];
const reserved=new Set('admin settings security xbox psn ps5 playstation microsoft login saverift xenorift xenoriftnetwork vice viceexchange chatvpt browser launcher home news vault store appstore developer community support kofi github garage faceswap portleonida locksnstock afterhours nightdeposit sahara switchboard laurels private wire account credits exchange health pulse waypoint record repairs fixline guide trophies market utilities all apps updates send import save'.split(' '));
export function validId(id){
  return typeof id==='string'&&/^[a-z0-9][a-z0-9-]{1,30}[a-z0-9]\.vice$/.test(id)&&!reserved.has(id.slice(0,-5).replaceAll('-',''));
}
function list(value,allowed){
  return Array.isArray(value)&&value.length<=Object.keys(allowed).length&&new Set(value).size===value.length&&
    value.every(item=>typeof item==='string'&&Object.hasOwn(allowed,item));
}
function plain(value,max){
  return typeof value==='string'&&value.length>0&&value.length<=max&&value.trim()===value&&!/(?:[a-z][a-z\d+.-]*:|www\.)\S/i.test(value)&&!/[\p{Cc}\p{Cf}\p{Cs}\p{Zl}\p{Zp}<>]/u.test(value);
}
export function validateApp(data){
  const expected=data?.schema===2?[...fields,'scopes','priority']:[...fields];
  if(data&&Object.hasOwn(data,'listing')){
    if(!listings.includes(data.listing))throw Error('Choose app, website or both for listing.');
    expected.push('listing');
  }
  if(!data||typeof data!=='object'||Array.isArray(data)||Object.getPrototypeOf(data)!==Object.prototype||
    Object.keys(data).length!==expected.length||expected.some(key=>!Object.hasOwn(data,key))||![1,2].includes(data.schema))
    throw Error('Use the exact Vice app v1 or v2 fields.');
  if(!validId(data.id))throw Error('Choose a unique .vice address with 3–32 lowercase letters, digits or hyphens.');
  if(!plain(data.name,32)||!plain(data.description,160))throw Error('Check the app name and description.');
  if(!icons.includes(data.icon)||!themes.includes(data.theme))throw Error('Choose a supported icon and theme.');
  if(!list(data.metrics,metrics)||!list(data.actions,capabilities)||!data.actions.length&&!data.metrics.length)
    throw Error('Choose at least one supported metric or action. Do not repeat items.');
  if(data.schema===2){
    if(!Number.isInteger(data.priority)||data.priority<0||data.priority>100)
      throw Error('Priority must be a whole number from 0 to 100.');
    const required=requests(data);
    if(!Array.isArray(data.scopes)||data.scopes.length!==required.length||required.some(path=>!data.scopes.includes(path)))
      throw Error('Request only the exact scopes for these actions: '+(required.join(', ')||'none')+'.');
  }
  return data;
}

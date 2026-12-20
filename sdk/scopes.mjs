// A scope names a host operation, never a writable path into an uploaded file.
// Block numbers refer to the v3 reference directory in Docs/sections.md.
export const operations=Object.freeze({
  health:{scope:'player.vitals.health',block:10,field:'$0x0834e1d0',apps:['Health','Mods']},
  armour:{scope:'appearance.equipment.armour',block:37,field:'$0x32fe6867.$0x5e8a4ee1',apps:['Health','Mods','Sahara Supplies'],
    caution:'This can equip a vest on both characters and affect the fit of clothing.'},
  refuelVehicles:{scope:'vehicles.records.fuel',block:16,apps:['Garage','Mods']},
  mapReveal:{scope:'world.fog.areas',block:1,field:'$0x31bfd061',apps:['Waypoint','Mods'],
    caution:'Clearing fog changes exploration progress. Keep an original if you want to uncover the map yourself.'},
  relationship:{scope:'player.partner.relationship',block:30,field:'$0xab1347a3',apps:['Health','Mods'],
    caution:'This sets the relationship score to its maximum and can change story interactions.'},
});
export const dependencies=[
  ['appearance.model','appearance.wardrobe','A model change can affect clothing fit. Check the outfit on the selected character.'],
  ['appearance.model','appearance.hair','A model change can affect hair. Check the selected character in the salon.'],
  ['appearance.equipment.armour','appearance.wardrobe','A vest can overlap clothing. Review the outfit and armour together.'],
  ['vehicles.records.fuel','vehicles.placement','Fuel applies to eligible saved vehicles. Check any deliveries or replacements separately.'],
  ['vehicles.records.fuel','vehicles.customization','Fuel and customization share a vehicle record. Review both edits before sending.'],
  ['world.fog.areas','world.discovery','Map visibility and discovery progress are separate. Check both before sending.'],
];
export function overlaps(a,b){
  return a===b||a.startsWith(b+'.')||b.startsWith(a+'.');
}
// Actor and slot are optional refinements of a declared scope, never permissions.
// Two changes can share a section while targeting unrelated leaves.
export function impact(a,b){
  if(a.actor&&b.actor&&a.actor!==b.actor)return null;
  if(overlaps(a.scope,b.scope)){
    if(a.slot!=null&&b.slot!=null&&a.slot!==b.slot)return null;
    return {kind:'overlap',message:'Both requests target the same save area. Only one app can stage this edit.'};
  }
  for(const [left,right,message] of dependencies)
    if((overlaps(a.scope,left)&&overlaps(b.scope,right))||(overlaps(a.scope,right)&&overlaps(b.scope,left)))
      return {kind:'related',message};
  return null;
}
export function requests(app){
  return app.actions.map(key=>operations[key].scope);
}
export function compareApps(apps){
  const issues=[];
  for(const [index,first] of apps.entries()){
    for(const second of apps.slice(index+1)){
      for(const scope of requests(first))for(const other of requests(second)){
        const issue=impact({scope},{scope:other});
        if(issue)issues.push({first:first.id,second:second.id,scope,other,...issue});
      }
    }
  }
  return issues;
}
export function byPriority(a,b){
  return (b.priority??0)-(a.priority??0);
}

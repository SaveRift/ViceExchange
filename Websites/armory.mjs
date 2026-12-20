export const carried='Refill carried rounds · 42 → 120';
export function optionsByClass(classes){
  const finishes=['Unlock brushed steel','Unlock gold finish','Grant spare parts · 2'];
  if(classes.includes('Throwable'))return {};
  if(classes.includes('Melee'))return {Finishes:finishes};
  return {
    Ammo:[carried,'Add missing stun ammo · 0 → 6'],
    Parts:classes.includes('Handguns')?['Grip · Standard → Rubber','Magazine · Standard → Extended']:
      ['Sight · Standard → Red dot','Grip · Standard → Angled'],
    Finishes:finishes,
  };
}

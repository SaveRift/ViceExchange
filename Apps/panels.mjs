// Presentation logic for reviewed apps. The private editor keeps the write operations.
const mapKeys=['map','mapReveal'];
const otherKeys=['cash','maxBank','allGuns','refuelVehicles',...mapKeys];
export function inPanel(id,key){
  if(id==='map')return mapKeys.includes(key);
  if(id==='player')return !otherKeys.includes(key);
  return id==='modifications';
}

export function progressRows({chapter,percent,saved,vehicles}){
  return [['Chapter',chapter],['Story completion',percent==null?'—':percent+'%'],
    ['Saved',saved],['Vehicles',vehicles??'—']];
}

export const cleanPlate=value=>value.toUpperCase().replace(/[^A-Z0-9 ]/g,'').slice(0,8);
export const defaultSlot=slots=>slots.find(s=>!s.car&&!s.order&&!s.locked)?.key||'';
export const paint={Factory:'#acb1b5',Guava:'#ee4b50',Lagoon:'#00ad9e',Citrus:'#ffaf24',Ink:'#1b2d56',Orchid:'#9457e7',Silver:'#b6bdcb'};

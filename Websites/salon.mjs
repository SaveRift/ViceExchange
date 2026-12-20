const stagedLook=(actor,entries)=>entries.find(e=>e.id==='look-'+actor)?.look;

// An unstaged try-on belongs to the salon entry it started from. Unrelated
// changes leave it alone. Staging clears it so review always owns the result.
export function salonTrial(actor,entries,look){
  return {look,baseLook:look?stagedLook(actor,entries):undefined};
}

export function salonLook(actor,entries,fitting){
  const staged=stagedLook(actor,entries);
  return fitting?.look&&fitting.baseLook===staged?fitting.look:staged||{};
}

const shades=[['platinum','#e9e4d4'],['copper','#a05230'],['black','#211c22'],['rose','#df788d'],['pink','#f487ad'],
  ['lilac','#c1a1e0'],['red','#ad382b'],['orange','#ce7834'],['blue','#517ba8'],['green','#527e57'],['blonde','#d0b07f']];
export const colorFor=name=>shades.find(([key])=>name.toLowerCase().includes(key))?.[1]||'#714834';

export function previewModel(face,fit,look){
  if(!face?.viewer)return null;
  return {
    model:face.viewer,
    outfit:fit?.model?face.actor.toLowerCase()+'-'+fit.id:undefined,
    hair:look?.hair?.id,
    hairColor:look?.dye?colorFor(look.dye.name):undefined,
  };
}

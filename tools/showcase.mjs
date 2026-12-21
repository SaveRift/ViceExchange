import {readFileSync, writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

// The GitHub images are script-free. This optional offline player uses the
// same artwork, with a wall clock and a new visiting order on each unlock.
export function showcase(){
  const artwork=['mast','mast-light','mast-mobile','mast-mobile-light'].map(name=>{
    const svg=readFileSync(new URL('../Docs/images/'+name+'.svg',import.meta.url),'utf8');
    return '<template id="'+name+'">'+svg+'</template>';
  });
  return `<style>
    #showcase svg{display:block;width:100%;height:auto}
    @media(prefers-reduced-motion:reduce){#showcase *{animation:none!important}#showcase .hint{opacity:0}}
  </style>
  <a href="https://saverift.com/vice2" id="showcase" aria-label="Open ViceExchange"></a>
  ${artwork.join('\n')}
  <script>
    const banner=document.getElementById('showcase');
    const narrow=matchMedia('(max-width:680px)'),light=matchMedia('(prefers-color-scheme:light)');
    let timer;
    function sync(){
      clearTimeout(timer);
      const now=new Date();
      const time=now.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}).split(/\\s/)[0];
      for(const el of banner.querySelectorAll('.watch')){
        el.querySelector('text').textContent=time;
        const suffix=el.querySelector('text + text');
        if(suffix)suffix.textContent=now.getHours()<12?'am':'pm';
      }
      for(const el of banner.querySelectorAll('.calendar,.cal-mini')){
        const style=el.classList.contains('calendar')?'long':'short';
        el.textContent=now.toLocaleDateString('en-US',{weekday:style,month:style,day:'numeric'});
      }
      timer=setTimeout(sync,60010-now.getSeconds()*1000-now.getMilliseconds());
    }
    function shuffle(){
      const start=Math.floor(Math.random()*3),step=Math.random()<.5?1:2;
      for(const el of banner.querySelectorAll('.visit')){
        const slot=(start+step*Number(el.style.getPropertyValue('--i')))%3;
        el.style.setProperty('--cue',(12+slot*9)+'s');
      }
    }
    function render(){
      const theme=document.documentElement.dataset.theme;
      const day=theme?theme==='light':light.matches;
      const id='mast'+(narrow.matches?'-mobile':'')+(day?'-light':'');
      banner.replaceChildren(document.getElementById(id).content.cloneNode(true));
      for(const el of banner.querySelectorAll('.watch')){
        const time=document.createElementNS('http://www.w3.org/2000/svg','text');
        time.setAttribute('font-size','100');
        time.setAttribute('font-weight',el.closest('.lock')?'300':'400');
        time.setAttribute('letter-spacing','-5');
        time.setAttribute('text-anchor','middle');
        if(el.querySelector(':scope > text')){
          time.setAttribute('text-anchor','end');
          time.setAttribute('x','91');
        }
        el.querySelector('.dial').replaceWith(time);
      }
      sync();
      shuffle();
      banner.querySelector('.desk .lock').addEventListener('animationiteration',shuffle);
    }
    render();
    for(const media of [narrow,light])media.addEventListener('change',render);
    new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    document.addEventListener('visibilitychange',sync);
  </script>`;
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const file=new URL('../Demo/showcase.html',import.meta.url);
  writeFileSync(file,`<!doctype html><html lang="en">
    <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="color-scheme" content="light dark"><title>ViceExchange · SaveRift</title>
    <style>body{margin:0;min-height:100svh;display:grid;place-items:center;background:#0d1117}
    @media(prefers-color-scheme:light){body{background:#fff}}#showcase{display:block;width:min(100%,1440px)}</style>
    <body>${showcase()}</body></html>`);
  console.log('Open '+file.href);
}

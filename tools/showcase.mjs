import {readFileSync, writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

// The GitHub images are script-free. This optional offline player uses the
// same artwork, with Miami time and a new visiting order on each unlock.
export function showcase(){
  const artwork=['mast','mast-light','mast-mobile','mast-mobile-light'].map(name=>{
    const svg=readFileSync(new URL('../Docs/images/'+name+'.svg',import.meta.url),'utf8');
    return '<template id="'+name+'">'+svg+'</template>';
  });
  return `<style>
    #showcase svg{display:block;width:100%;height:auto}
    .player{position:relative;display:block}
    #showcase{display:block}
    #clock-toggle{position:absolute;right:6px;bottom:5px;z-index:1;background:#130e20ca;border:1px solid #ffffff42;color:#fff;cursor:pointer;padding:0;border-radius:50%;width:29px;height:29px;line-height:1}
    #clock-toggle:focus-visible{outline:2px solid #fff}
    .player[data-paused] .vex-banner *{animation-play-state:paused!important}
  </style>
  <div class="player"><a href="https://saverift.com/vice2" id="showcase" aria-label="Open ViceExchange"></a><button id="clock-toggle" type="button" title="Pause animation" aria-label="Pause animation">Ⅱ</button></div>
  ${artwork.join('\n')}
  <script>
    const banner=document.getElementById('showcase');
    const control=document.getElementById('clock-toggle');
    control.onclick=()=>{
      const paused=banner.parentElement.toggleAttribute('data-paused');
      control.textContent=paused?'▶':'Ⅱ';
      control.title=paused?'Play animation':'Pause animation';
      control.setAttribute('aria-label',control.title);
    };
    const narrow=matchMedia('(max-width:680px)'),light=matchMedia('(prefers-color-scheme:light)');
    const timeZone='America/New_York';
    const clock=new Intl.DateTimeFormat('en-US',{timeZone,hour12:true,hour:'numeric',minute:'2-digit'});
    let timer;
    function sync(){
      clearTimeout(timer);
      const now=new Date();
      const {hour,minute,dayPeriod}=Object.fromEntries(clock.formatToParts(now).map(part=>[part.type,part.value]));
      for(const el of document.querySelectorAll('.watch .dial'))el.textContent=hour+':'+minute;
      for(const el of document.querySelectorAll('.watch .period'))el.textContent=dayPeriod.toLowerCase();
      for(const el of document.querySelectorAll('.calendar,.cal-mini')){
        const style=el.classList.contains('calendar')?'long':'short';
        el.textContent=now.toLocaleDateString('en-US',{timeZone,weekday:style,month:style,day:'numeric'});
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
      sync();
      shuffle();
      banner.querySelector('.desk .lock').addEventListener('animationiteration',shuffle);
    }
    render();
    document.addEventListener('DOMContentLoaded',sync);
    for(const media of [narrow,light])media.addEventListener('change',render);
    new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    document.addEventListener('visibilitychange',sync);
  </script>`;
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const file=new URL('../Demo/showcase.html',import.meta.url);
  writeFileSync(file,`<!doctype html><html lang="en">
    <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="color-scheme" content="light dark"><title>ViceExchange by XenoRift</title>
    <style>body{margin:0;min-height:100svh;display:grid;place-items:center;background:#0d1117}
    @media(prefers-color-scheme:light){body{background:#fff}}.player{width:min(100%,1440px)}</style>
    <body>${showcase()}</body></html>`);
  console.log('Open '+file.href);
}

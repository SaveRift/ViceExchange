import {readFileSync,writeFileSync} from 'node:fs'
import {collectRadioData} from './radio-data.mjs'

// GitHub embeds each panel as an image. Keep all artwork self-contained.
const images = new URL('../Docs/images/',import.meta.url)
const sign = readFileSync(new URL('station.png',images)).toString('base64')
const {apps,websites,days,date} = collectRadioData()
const total = days.reduce((sum,n)=>sum+n,0)
const peak = Math.max(1,...days)
const label = (count,singular)=>count+' '+singular+(count===1?'':'s')
// Actions supplies public counts with the event. Offline builds never invent missing values.
const community = [ ['RADIO_STARS','star'], ['RADIO_FORKS','fork'] ]
  .filter(([key])=>/^\d{1,10}$/.test(process.env[key]??''))
  .map(([key,name])=>' · '+label(Number(process.env[key]),name)).join('')
const summary = `${label(apps,'app')} · ${label(websites,'website')} · ${label(total,'commit')} in 28 days · Through ${date} UTC${community}`

// Give quiet days a baseline tick. The trace above each tick is proportional to the count.
const spectrum = days.map((n,i)=>{
  const h = 32*n/peak
  return `<rect x="${i*12}" y="${62-h}" width="7" height="${h+2}" rx="1" opacity="${n?1:.22}"><title>${i===27?date:27-i+'d earlier'} · ${n}</title></rect>`
}).join('\n    ')
const stats = [[apps,'Apps'],[websites,'Websites'],[total,'Commits']].map(([n,name],i)=>
  `<g transform="translate(${i*96+48} 0)"><text y="34" font-size="${String(n).length>4?22:29}" font-weight="bold">${n}</text><text y="55" fill="#d8cfdf" font-size="14">${name}</text></g>`
).join('\n    ')
const grooves = Array.from({length:48},(_,i)=>`M${(Math.cos(i*Math.PI/24)*25).toFixed(2)} ${(Math.sin(i*Math.PI/24)*25).toFixed(2)}l0 .55`).join('')
function radio(small){
  const [w,h] = small?[602,217]:[1120,112]
  const middle=small?55:h/2
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" role="img" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <title>Repo Radio · ${summary}</title>
  <desc>Daily commits from oldest to newest, excluding automatic radio refreshes. ${days.join(', ')}.</desc>
  <defs>
    <linearGradient id="chrome" x2="0" y2="1">
      <stop stop-color="#ffb5ee"/><stop offset=".07" stop-color="#6d3d73"/><stop offset=".22" stop-color="#24162b"/><stop offset=".75" stop-color="#0c0814"/><stop offset=".94" stop-color="#482744"/><stop offset="1" stop-color="#fa3886"/>
    </linearGradient>
    <linearGradient id="face" x2=".84" y2=".32">
      <stop stop-color="#451732"/><stop offset=".33" stop-color="#21182d"/><stop offset=".6" stop-color="#15101f"/><stop offset="1" stop-color="#341a33"/>
    </linearGradient>
    <linearGradient id="metal" x2=".47" y2="1">
      <stop stop-color="#fff"/><stop offset=".13" stop-color="#dc5094"/><stop offset=".34" stop-color="#5d475f"/><stop offset=".58" stop-color="#251a30"/><stop offset=".88" stop-color="#d2b8d1"/><stop offset="1" stop-color="#2d1937"/>
    </linearGradient>
    <linearGradient id="spectrum" gradientUnits="userSpaceOnUse" x2="331"><stop stop-color="#11f9f6"/><stop offset=".46" stop-color="#7beaff"/><stop offset=".67" stop-color="#db90ff"/><stop offset="1" stop-color="#ff2da1"/></linearGradient>
    <filter id="fog" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="3"/></filter>
    <g id="dial">
      <circle r="34" fill="#090612" stroke="url(#metal)" stroke-width="2"/>
      <circle r="30" fill="url(#metal)" stroke="#28162e"/>
      <circle r="26" fill="none" stroke="#20142e" stroke-width="1.2"/>
      <path d="${grooves}" stroke="#f8d7e5" stroke-width="1.35" opacity=".6"/>
      <path d="M-17 17L0 0 18 16A24 24 0 0 1-17 17" fill="#260e27" opacity=".34"/>
      <path d="M0 0l16-18 6 9Z" fill="#ffecfe" opacity=".45"/>
      <path d="M13-15l5-5" stroke="white" stroke-width="2"/>
    </g>
    <g id="bars" fill="url(#spectrum)">
    ${spectrum}
    </g>
    <pattern id="ruler" width="12" height="9" patternUnits="userSpaceOnUse"><path d="M4 2v5" stroke="#cfb6d8" stroke-opacity=".72"/></pattern>
  </defs>
  <style>
    .needle{transform:translateX(229px)}
    @media(prefers-reduced-motion:no-preference){
      @keyframes tune{0%{transform:translateX(0)}75%{transform:translateX(300px)}100%{transform:translateX(229px)}}
      .needle{animation:tune 2.3s ease-out both}
    }
  </style>
  <rect x="2" y="2" width="${w-4}" height="${h-4}" rx="20" fill="url(#chrome)" stroke="#ae568b" stroke-width="2"/>
  <rect x="8" y="9" width="${w-16}" height="${h-18}" rx="15" fill="url(#face)" stroke="#a25d8b" stroke-width="1.2"/>
  <g font-family="Arial, Helvetica, sans-serif" fill="#fff6fd">
    <use xlink:href="#dial" x="53" y="${middle}"/><use xlink:href="#dial" x="${w-53}" y="${middle}"/>
    <g transform="translate(${small?161:103} 15)">
      <rect width="280" height="82" rx="9" fill="#140d1d" stroke="#654260"/>
      <image width="218" height="63" x="30" y="0" xlink:href="data:image/png;base64,${sign}"/>
      <text x="140" y="72" font-size="12" text-anchor="middle" letter-spacing="2.2" fill="#facddd">VICE EXCHANGE   /   FM</text>
    </g>
    <g transform="translate(${small?'24 122) scale(.83 1':'394 15'})">
      <rect width="356" height="82" rx="9" fill="#080912" stroke="#644360"/>
      <g transform="translate(13 3)">
        <rect y="11" width="331" height="7" fill="url(#ruler)"/>
        <path d="M0 10h331" stroke="url(#spectrum)" stroke-width="2"/>
        <path class="needle" d="M4 6v14" stroke="#ff5d95" stroke-width="2.5"/>
        <use xlink:href="#bars" filter="url(#fog)" opacity=".58"/>
        <use xlink:href="#bars"/>
        <text y="77" x="166" text-anchor="middle" font-size="11" letter-spacing="1.65" fill="#cbbfdd">COMMITS   /   LAST 28 DAYS</text>
      </g>
    </g>
    <g transform="translate(${small?'320 130) scale(.9 1':'752 24'})" text-anchor="middle">
    ${stats}
    </g>
  </g>
</svg>\n`
}

const file = new URL('../README.md',import.meta.url)
const input = readFileSync(file,'utf8')
const marker = /<!-- radio -->.*?<!-- \/radio -->/g
if(input.match(marker)?.length!==1)throw Error('Expected one Repo Radio summary in README.md')
for(const small of [false,true]){
  writeFileSync(new URL(small?'radio-mobile.svg':'radio.svg',images),radio(small))
}
writeFileSync(file,input.replace(marker,'<!-- radio -->'+summary+'<!-- /radio -->'))

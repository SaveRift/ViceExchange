import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';

const types=new Map([
  ['/Demo/ve.png','image/png'],
  ['/Demo/','text/html'],['/Demo/index.html','text/html'],['/Demo/playground.mjs','text/javascript'],
  ['/Demo/playground.css','text/css'],['/Demo/road-trip/vice.app.json','application/json'],
  ['/sdk/manifest.mjs','text/javascript'],['/sdk/scopes.mjs','text/javascript'],
]);
const origin='http://127.0.0.1:4175';
createServer(async(req,res)=>{
  if(req.headers.host!=='127.0.0.1:4175'||req.method!=='GET')return res.writeHead(403).end();
  if(req.url==='/')return res.writeHead(302,{location:'/Demo/'}).end();
  const type=types.get(req.url);
  if(!type)return res.writeHead(404).end();
  try{
    const data=await readFile(new URL('..'+req.url+(req.url==='/Demo/'?'index.html':''),import.meta.url));
    res.writeHead(200,{'Content-Type':type==='image/png'?type:type+'; charset=utf-8','Cache-Control':'no-store',
      'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
      'Content-Security-Policy':"default-src 'none'; style-src 'self'; script-src 'self'; img-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"}).end(data);
  }catch{res.writeHead(404).end();}
}).listen(4175,'127.0.0.1',()=>console.log('Open '+origin+'/Demo/'));

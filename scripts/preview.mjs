// Dependency-free local counterpart of the private Worker service bindings.
import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import worker from '../worker.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const types={'.html':'text/html; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.xml':'application/xml','.txt':'text/plain; charset=utf-8'};
function assets(directory){return {async fetch(request){
 const url=new URL(request.url);let pathname;try{pathname=decodeURIComponent(url.pathname);}catch{return new Response('Bad URL',{status:400});}
 const aliases={'/privacy':'/datenschutz','/legal-notice':'/impressum','/mario-and-aik':'/mario-und-aik','/obstfangspiel':'/obstfangen'};
 if(aliases[pathname])return new Response(null,{status:301,headers:{Location:aliases[pathname]}});
 if(pathname==='/index.html'||pathname.endsWith('.html'))return new Response(null,{status:308,headers:{Location:pathname==='/index.html'?'/':pathname.slice(0,-5)}});
 const candidate=path.resolve(directory,'.'+(pathname==='/'?'/index.html':pathname));
 if(!candidate.startsWith(directory+path.sep))return new Response('Not found',{status:404});
 let file,status=200;for(const name of [candidate,candidate+'.html',path.join(candidate,'index.html')]){try{if((await stat(name)).isFile()){file=name;break;}}catch{}}
 if(!file){status=404;file=path.join(directory,'404.html');}
 try{
  const headers=new Headers();for(const line of (await readFile(path.join(directory,'_headers'),'utf8')).split('\n'))if(line.startsWith('  ')&&line.includes(':')){const colon=line.indexOf(':');headers.set(line.slice(0,colon).trim(),line.slice(colon+1).trim());}
  headers.set('Content-Type',types[path.extname(file)]||'application/octet-stream');
  return new Response(request.method==='HEAD'?null:await readFile(file),{status,headers});
 }catch{return new Response('Projekt bitte zuerst bauen: npm run build',{status:503});}
 }};}
const env={ASSETS:assets(path.join(root,'public')),GARTENWACHE:assets(path.join(root,'gartenwache/dist')),FRUCHTFUSION:assets(path.join(root,'fruchtfusion/dist')),OBST_RALLYE:assets(path.join(root,'obst-rallye/dist')),OBST_N_PLOPP:assets(path.join(root,'obst-n-plopp/dist')),OBSTLAND:assets(path.join(root,'obstland/dist'))};
const contactPreview=process.env.CONTACT_PREVIEW==='1';
if(contactPreview){env.CONTACT_EMAIL={async send(){return {messageId:'local-preview-only'};}};env.CONTACT_LIMIT={async limit(){return {success:true};}};}
const server=createServer(async(req,res)=>{
 try{
  const init={method:req.method,headers:{...req.headers,'cf-connecting-ip':'127.0.0.1'}};
  if(!['GET','HEAD'].includes(req.method)){init.body=req;init.duplex='half';}
  let response=await worker.fetch(new Request('http://127.0.0.1:8787'+req.url,init),env);
  if(contactPreview&&response.status===200&&req.url.includes('/api/kontakt')){
   if(response.headers.get('Content-Type')?.includes('application/json'))response=new Response(JSON.stringify({ok:true,message:'Lokale Vorschau: Formular geprüft. Es wurde keine E-Mail versendet.'}),{headers:response.headers});
   else response=new Response((await response.text()).replace('Deine Nachricht wurde zur Zustellung an Mario übergeben. Danke!','Lokale Vorschau: Formular geprüft. Es wurde keine E-Mail versendet.'),{headers:response.headers});
  }
  res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));
 }
 catch{res.writeHead(500,{'Content-Type':'text/plain'});res.end('Preview failed.');}
});
server.listen(8787,'127.0.0.1',()=>console.log('Spielhalle mit Spielpfaden: http://127.0.0.1:8787/'));

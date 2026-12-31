// Abre arte/granja.html en Chromium con cada temporada y cada luz y guarda sus piezas en la carpeta temporal que se le pasa.
const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),path=require('path'),raiz=path.join(__dirname,'..'),sale=process.argv[2];
const tipo={'.js':'text/javascript','.html':'text/html'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(raiz,path.normalize(q.url.split('?')[0])),(e,d)=>{r.writeHead(e?404:200,{'content-type':tipo[path.extname(q.url.split('?')[0])]||'application/octet-stream'});r.end(d)})).listen(0,'127.0.0.1',async()=>{
 const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 for(const s of['primavera','verano','otono','invierno'])await Promise.all(['granja','entrada'].flatMap(e=>['dia','tarde','noche'].map(async t=>{const p=await b.newPage();p.on('pageerror',x=>console.error(s,e,t,x.message));
  await p.goto(`http://127.0.0.1:${srv.address().port}/arte/granja.html?e=${e}&t=${t}&s=${s}`);await p.waitForFunction(()=>window.medidas,null,{timeout:50000});
  const{c,m}=await p.evaluate(()=>({c:capas,m:medidas})),d=path.join(sale,s,e,t);fs.mkdirSync(d,{recursive:true});
  for(const k in c)fs.writeFileSync(`${d}/${k}.png`,Buffer.from(c[k].split(',')[1],'base64'));fs.writeFileSync(d+'/medidas.json',JSON.stringify(m));await p.close()})))
 await b.close();srv.close()});

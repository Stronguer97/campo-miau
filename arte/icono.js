// Dibuja los iconos de la app en android/: node arte/icono.js. Hace falta Playwright y Pillow (icono.py).
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),raiz=path.join(__dirname,'..','www');
const tipo={'.js':'text/javascript','.html':'text/html','.css':'text/css','.json':'application/json','.webp':'image/webp'};
const s=http.createServer((q,r)=>fs.readFile(path.join(raiz,path.normalize(q.url)),(e,d)=>{r.writeHead(e?404:200,{'content-type':tipo[path.extname(q.url)]||'text/plain'});r.end(d)})).listen(0,'127.0.0.1',async()=>{
 const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage();
 await p.goto(`http://127.0.0.1:${s.address().port}/index.html`);await p.waitForSelector('#eIn:not([disabled])');
 const d=await p.evaluate(()=>document.querySelector('#eGato canvas').toDataURL());await b.close();s.close();
 execFileSync('python3',[path.join(__dirname,'icono.py')],{input:Buffer.from(d.split(',')[1],'base64'),stdio:['pipe','inherit','inherit']});
});

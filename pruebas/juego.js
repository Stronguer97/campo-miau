// Prueba de la partida en un navegador, con el dedo de verdad: node pruebas/juego.js [carpeta para capturas]. Hace falta Playwright.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert'),raiz=path.join(__dirname,'..','www'),sale=process.argv[2];
const tipo={'.js':'text/javascript','.html':'text/html','.css':'text/css','.json':'application/json','.webp':'image/webp','.woff2':'font/woff2'};
const s=http.createServer((q,r)=>fs.readFile(path.join(raiz,path.normalize(q.url.split('?')[0])),(e,d)=>{r.writeHead(e?404:200,{'content-type':tipo[path.extname(q.url.split('?')[0])]||'text/plain'});r.end(d)})).listen(0,'127.0.0.1',async()=>{
 const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),url=`http://127.0.0.1:${s.address().port}/index.html`,fallos=[];
 const abre=async(cx,q='')=>{const p=await cx.newPage();p.setDefaultTimeout(9000);p.on('pageerror',e=>fallos.push(e.message));p.on('console',m=>m.type()==='error'&&fallos.push(m.text()));await p.goto(url+(q?q+'&':'?')+(q.includes('tem=')?'':'tem=invierno'));await p.waitForSelector('#eIn:not([disabled])',{timeout:20000});return p};
 const foto=(p,n)=>sale&&p.screenshot({path:`${sale}/${n}.png`}),E=(p,f,a)=>p.evaluate(f,a);
 const entra=async p=>{await p.click('#eIn');await p.waitForFunction(()=>document.documentElement.dataset.v==='granja');await p.waitForTimeout(700)};
 // Dedo por encima de una lista de puntos, a saltos largos como un gesto rápido
 const pasa=async(p,l,n=2)=>{if(!l.length)return;await p.mouse.move(...l[0]);await p.mouse.down();for(const q of l.slice(1))await p.mouse.move(...q,{steps:n});await p.mouse.up()};
 const huerto=(p,i)=>E(p,i=>{const[x,z]=[[-2.8,-1.45],[0,-1.45],[2.8,-1.45]][i];return Granja.enPantalla(x,z,.1)},i);
 try{
  const cx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});let p=await abre(cx,'?luz=0');await p.waitForTimeout(300);await foto(p,'1-entrada');
  // la primera vez: la foto del anuncio, elegir gato y a la granja
  await p.click('#eIn');await foto(p,'2-comienzo');await p.click('#sig');await p.click('[data-de=levi]');await p.click('[data-de=mio]');await p.click('[data-k=marca][data-v=rayas]');await p.click('[data-l=cab][data-v=gorra]');await p.click('#gira');await p.fill('#nom','Croqueta');await foto(p,'2b-gato');await p.click('#vale');await p.waitForFunction(()=>document.documentElement.dataset.v==='granja');await p.waitForTimeout(700);assert.deepEqual(await E(p,()=>Campo.S.gato),{de:'mio',nombre:'Croqueta',pelo:'#58b888',marca:'rayas',ojos:'#ffd23f',lleva:{cab:'gorra',cue:'panuelo'}});await p.click('#hMis.lista');
  // cosechar los ovillos del principio de una pasada
  let pl=await E(p,()=>Granja.plantas.map(a=>a.slice(1)));assert.equal(pl.length,9);const quita=pl.slice().sort((a,b)=>a[1]-b[1]);
  await p.mouse.move(...quita[0]);await p.mouse.down();for(const q of quita.slice(1,6))await p.mouse.move(...q,{steps:2});await foto(p,'3-cosecha');for(const q of quita.slice(6))await p.mouse.move(...q,{steps:2});await p.mouse.up();
  let S=await E(p,()=>Campo.S);assert.equal(S.total,9);assert.equal(S.cesta.ovillo,9);assert.equal(S.huertos[0].c,'');
  await p.waitForFunction(()=>Granja.vuelos===0&&document.querySelector('#hCes b').textContent==='9/80');
  await p.click('#hMis.lista');assert.equal((await E(p,()=>Campo.S)).big,20,'la misión se cobra');
  // sembrar los tres huertos arrastrando un tomate, sin soltar
  const t=await p.locator('.saco[data-c=tomate]').boundingBox(),h=[];for(const i of[0,1,2])h.push(await huerto(p,i));
  await p.mouse.move(t.x+30,t.y+30);await p.mouse.down();for(const q of h)await p.mouse.move(...q,{steps:6});await foto(p,'4-siembra');await p.mouse.up();
  S=await E(p,()=>Campo.S);assert.deepEqual(S.huertos.map(h=>h.c),['tomate','tomate','tomate']);await p.waitForTimeout(700);assert.equal(await E(p,()=>document.documentElement.classList.contains('siembra')),false);
  // verde no se recoge: arrastrar encima mueve el mapa
  const c0=await E(p,()=>Granja.cam.x);await pasa(p,[h[1],[h[1][0]-90,h[1][1]]],5);assert.equal((await E(p,()=>Campo.S)).total,9);assert((await E(p,()=>Granja.cam.x))>c0+40,'el mapa se mueve');
  await p.waitForTimeout(500);const v=await huerto(p,1);await p.mouse.click(...v);await p.waitForTimeout(200);assert.match(await p.textContent('#globo'),/Tomates: quedan \d+ s/);await foto(p,'5-creciendo');
  // se cierra a medias, pasan dos minutos y sigue ahí
  await E(p,()=>Campo._pasa(12e4));await p.close();p=await abre(cx,'?luz=1');await entra(p);
  for(let k=0;k<3;k++){pl=await E(p,()=>Granja.plantas.map(a=>a.slice(1)));if(pl.length)await pasa(p,pl,3)}
  S=await E(p,()=>Campo.S);assert.equal(S.total,36);await p.waitForFunction(()=>Granja.vuelos===0);
  // tablón: se envía el primer encargo, llega el dinero, la nota se repone y la furgoneta sale
  await p.click('#hMis.lista');await p.click('#lTab');await foto(p,'6-tablon');await p.click('#envia');await p.waitForSelector('.nota.vacia');S=await E(p,()=>Campo.S);assert.equal(S.cesta.ovillo,6);assert.equal(S.big,55);assert.equal(S.n.envia,1);assert(S.tab[0].espera>Date.now());
  await p.click('.nota.n2');await p.click('#quita');await p.waitForTimeout(600);assert.equal(await p.locator('.nota.vacia').count(),2);await p.click('.x');
  // la temporada se anuncia tras el primer encargo, da su semilla y tiene una meta
  await p.waitForSelector('#tz');await foto(p,'6b-temporada');await p.click('dialog .oro');S=await E(p,()=>Campo.S);assert.match(S.tem.id,/^invierno/);assert(await E(p,()=>Campo.tiene('bufanda')&&!Campo.tiene('polo')));assert.equal(await p.locator('.saco[data-c=bufanda]').count(),1);
  await E(p,()=>{Campo.S.rec.bufanda=45;Negocio.misiones()});await foto(p,'6c-misiones');await p.click('[data-m=tem]');S=await E(p,()=>Campo.S);assert.equal(S.big,555);assert.equal(S.tem.hecho,1);assert.equal(await p.locator('li.tem').count(),0);await p.click('.x');await E(p,()=>{Campo.S.big=55;Campo.S.n.ganado-=500});
  // una semilla de premio
  await p.click('#hMis.lista');await p.waitForTimeout(200);await p.click('#hCes');await foto(p,'7-furgoneta');await p.click('[data-v=tomate][data-n="1"]');S=await E(p,()=>Campo.S);assert.equal(S.cesta.tomate,26);assert.equal(S.big,77);await p.click('.x');
  for(let k=0;k<2;k++){await p.click('#hMis.lista');await p.waitForTimeout(300)}await p.waitForSelector('dialog[open] #rg',{timeout:5000});await p.click('dialog .oro');await p.waitForTimeout(400);S=await E(p,()=>Campo.S);assert.equal(S.sems.sardina,1);
  // toque en una semilla: va al primer huerto vacío; las que faltan lo dicen
  await p.click('.saco[data-c=sardina]');await p.waitForTimeout(300);S=await E(p,()=>Campo.S);assert.equal(S.huertos[0].c,'sardina');await p.click('.saco[data-c=caja]');await p.waitForTimeout(200);assert.match(await p.textContent('#globo'),/misiones/);
  // la visita: un fallo no cuesta nada y el acierto se paga
  await E(p,()=>{Campo.S.vis={...Campo.S.vis,q:'remedios',a:0,no:[],hecho:0};Campo.S.cesta.cascabel=0;Campo.S.cesta.sardina=1;Negocio.entra()});await p.click('#lVis');await foto(p,'7b-visita');
  let g=await E(p,()=>Campo.S.big);await p.click('[data-o=sardina]');await p.click('#da');S=await E(p,()=>Campo.S);assert.equal(S.cesta.sardina,1);assert.equal(S.big,g);await p.click('[data-o=ovillo]');await p.click('#da');S=await E(p,()=>Campo.S);assert.equal(S.big,g+51);assert.equal(S.vis.hecho,1);await p.click('#da');await E(p,()=>Negocio.entra());assert.equal(await p.isVisible('#lVis'),false);
  // comprar huertos, hasta seis, y el almacén: sin dinero no se puede
  await E(p,()=>{Campo.S.big=100;Negocio.solar()});assert(await p.isDisabled('#compra'));await p.click('.x');await E(p,()=>{Campo.S.big=9999});for(const n of[4,5,6]){await E(p,()=>Negocio.solar());await p.click('#compra');assert.equal(await E(p,()=>Campo.S.huertos.length),n)}
  S=await E(p,()=>Campo.S);assert.equal(S.big,9999-2250);await E(p,()=>Negocio.solar());assert.equal(await E(p,()=>document.querySelector('dialog').open),false);
  await E(p,()=>{const S=Campo.S,t=Date.now()-9e7;for(let i=1;i<6;i++)S.huertos[i]={c:'ovillo',t,q:0};S.cesta={ovillo:75};Granja.relee();Campo.mandos();Campo.marcas()});await p.waitForTimeout(900);await foto(p,'7c-seis-huertos');
  // almacén lleno: lo maduro se queda en la mata
  for(let k=0;k<3;k++){pl=await E(p,()=>Granja.plantas.map(a=>a.slice(1)).filter(a=>a[1]>190&&a[1]<800&&a[0]>5&&a[0]<385));await pasa(p,pl,2)}S=await E(p,()=>Campo.S);assert.equal(S.cesta.ovillo,80);assert.match(await p.textContent('#globo'),/No cabe más/);await p.waitForFunction(()=>Granja.vuelos===0);await p.click('#hCes');await p.click('#amplia');S=await E(p,()=>Campo.S);assert.equal(S.alm,1);assert.equal(await p.textContent('#hCes b'),'80/160');await p.click('.x');
  // ratas y gallinas: se contratan, trabajan solas, se recoge con el dedo y piden lo suyo
  await E(p,()=>{Campo.S.big=9999;Campo.S.cesta={};Campo.S.alm=2;Corral.abre('solarq')});await p.click('#compra');S=await E(p,()=>Campo.S);assert.equal(S.q.niv,1);assert.equal(await E(p,()=>Granja.sueltos.length),3);
  await E(p,()=>Corral.abre('solarg'));await p.click('#compra');await E(p,()=>{Campo.S.q.t-=36e5;Campo.S.g.t-=36e5;Corral.pinta()});const su=()=>E(p,()=>Granja.sueltos);assert.equal((await su()).length,16);await p.waitForTimeout(2500);
  for(let k=0;k<3;k++)await pasa(p,(await su()).filter(a=>a[0]==='huevo').map(a=>a.slice(1)),3);S=await E(p,()=>Campo.S);assert.equal(S.cesta.huevo,8);await E(p,()=>Granja.lleva('queseria'));await p.waitForTimeout(2500);await foto(p,'7d-corral');for(let k=0;k<3;k++)await pasa(p,(await su()).filter(a=>a[0]==='leche').map(a=>a.slice(1)),3);S=await E(p,()=>Campo.S);assert.equal(S.cesta.leche,8);
  await E(p,()=>{Campo.S.q.pet=4;Corral.abre('queseria')});g=await E(p,()=>Campo.S.big);await p.click('#concede');assert.equal(await E(p,()=>Campo.S.big),g-20);await p.click('#cuaja');await foto(p,'7e-queseria');S=await E(p,()=>Campo.S);assert.equal(S.cesta.leche,5);assert.equal(S.q.cura.length,1);assert(await p.isDisabled('#cuaja'));await p.click('#sube');assert.equal(await E(p,()=>Campo.S.q.niv),2);await p.click('.x');
  await E(p,()=>{Campo.S.q.cura[0]-=18e5;Campo.S.q.t-=9*18e4;Corral.pinta()});assert.deepEqual((await su()).map(a=>a[0]).sort(),['leche','leche','leche','leche','leche','leche','leche','leche','leche','queso'],'el doble de leche al conceder');
  await E(p,()=>{Campo.S.g.ord=6;Campo.S.g.base=0;Corral.abre('gallinero')});await foto(p,'7f-gallinero');assert(await p.isDisabled('#cumple'));await E(p,()=>{Campo.S.rec.huevo=10;Corral.abre('gallinero')});g=await E(p,()=>Campo.S.big);await p.click('#cumple');assert.equal(await E(p,()=>Campo.S.big),g+100);await p.click('.x');
  // cruces: junto a un cultivo que case sale una planta distinta, que entra en la cesta y en el álbum
  await E(p,()=>{const S=Campo.S;S.sems.sardina=1;S.cesta={};S.huertos=S.huertos.map((_,i)=>({c:i===1?'ovillo':'',t:Date.now(),q:0}));Granja.relee();Campo.mandos();Granja.mira(1)});await p.waitForTimeout(1500);await p.click('.saco[data-c=sardina]');S=await E(p,()=>Campo.S);assert.equal(S.huertos[0].x?.k,'punto','el primer cruce sale siempre');
  await E(p,()=>{Campo._pasa(9e6);Granja.relee()});await p.waitForTimeout(500);for(let k=0;k<3;k++)await pasa(p,await E(p,()=>Granja.plantas.filter(a=>a[0]===0).map(a=>a.slice(1))),3);S=await E(p,()=>Campo.S);assert.equal(S.cesta.sardina,8);assert.equal(S.cesta.punto,1);assert.equal(S.alb.punto,1);await p.waitForSelector('dialog[open] #cz');await foto(p,'7g-cruce');await p.click('dialog .oro');
  // la siesta: se elige huerto, duerme, y al despertar hay hallazgo y planta gigante
  await p.click('#lSie');await p.waitForTimeout(100);const h1=await huerto(p,1);await p.mouse.click(...h1);S=await E(p,()=>Campo.S);assert.equal(S.siesta?.i,1);await p.click('#lSie');assert.match(await p.textContent('dialog'),/20 min/);await p.click('dialog .oro');
  g=await E(p,()=>{Campo.S.siesta.t-=125e4;return Campo.S.big});await p.waitForSelector('dialog[open] .gig');await foto(p,'7h-siesta');await p.click('dialog .oro');S=await E(p,()=>Campo.S);assert(S.big>g);assert.equal(S.siesta,null);assert.equal(S.huertos[1].g,1);assert.equal(Object.keys(S.hall).length,1);await p.waitForTimeout(400);await foto(p,'7i-gigante');
  g=await E(p,()=>Granja.plantas.find(a=>a[0]===1).slice(1));await p.mouse.click(...g);S=await E(p,()=>Campo.S);assert.equal(S.cesta.ovillo,18);assert.equal(S.huertos[1].c,'');await p.waitForFunction(()=>Granja.vuelos===0);
  // el pozo: tres al día, siempre devuelve algo
  for(let k=0;k<3;k++){g=await E(p,()=>Campo.hay());await E(p,()=>Rarezas.pozo());await p.click('[data-o]');await p.waitForSelector('dialog[open] #cz');assert.equal(await E(p,()=>Campo.hay()),g);await p.click('dialog .oro')}await E(p,()=>Rarezas.pozo());assert.equal(await p.locator('[data-o]').count(),0);await p.click('.x');
  // el final: con todo completo llega la foto, una sola vez
  await E(p,()=>{Object.assign(Campo.S.alb,{sonajero:1,lata:1,peluda:1})});await p.waitForSelector('#mf');await foto(p,'7j-final');assert.equal((await E(p,()=>Campo.S)).pasos.final,1);await p.click('dialog .oro');await p.click('#lAlb');await p.click('[data-a=punto]');await foto(p,'7k-album');await p.click('#mfoto');await p.click('.x');
  // todo lo que se toca responde, y el gato llega a todos sus rincones
  await E(p,()=>{for(let i=0;i<9;i++)Campo.juego.cosa('espanta');for(const n of['casa','arbol','farol','verja','valla'])Campo.juego.cosa(n);for(const k of['rata','gallina','clo'])Campo.juego.animal(k);for(let i=0;i<7;i++)Campo.juego.cosa('estanque')});await p.waitForTimeout(300);await foto(p,'8-atardecer');
  await p.click('#hAj');await foto(p,'9-ajustes');await p.click('[data-k=musica]');assert.equal((await E(p,()=>Campo.S)).aj.musica,false);
  assert.equal(await E(p,()=>Campo.atras()),true);assert.equal(await E(p,()=>Campo.atras()),true);assert.equal(await E(p,()=>document.documentElement.dataset.v),'entrada');assert.equal(await E(p,()=>Campo.atras()),false);await p.close();
  // de noche, con todos los cultivos y en un móvil estrecho
  const cn=await b.newContext({viewport:{width:360,height:640},deviceScaleFactor:2});await cn.addInitScript(()=>{const t=Date.now()-9e7;localStorage.campomiau1=JSON.stringify({v:1,total:130,huertos:[{c:'caja',t,q:0},{c:'cascabel',t,q:0},{c:'sardina',t,q:0}],raro:7,pasos:{cosecho:1,llego:1}})});
  p=await abre(cn,'?luz=2');await foto(p,'10-entrada-noche');await entra(p);await foto(p,'11-noche');pl=await E(p,()=>Granja.plantas.map(a=>a.slice(1)));assert.equal(pl.length,22);await pasa(p,pl,2);await foto(p,'12-noche-cosecha');S=await E(p,()=>Campo.S);assert.equal(S.total,152);assert.deepEqual(S.sems,{sardina:1,cascabel:1,caja:1},'las semillas de la 0.1.1 se conservan');assert.equal(S.raro,7,'lo desconocido se conserva');await p.close();
  // las demás temporadas también abren; lo sembrado en otra semana se recoge igual
  {const ct=await b.newContext({viewport:{width:390,height:844}});await ct.addInitScript(()=>{localStorage.campomiau1=JSON.stringify({v:1,total:9,big:5,cesta:{},huertos:['gatera','polo','calabaza'].map(c=>({c,t:Date.now()-9e7,q:0})),pasos:{cosecho:1,llego:1}})});for(const t of['primavera','verano','otono']){p=await abre(ct,'?luz=0&tem='+t);await entra(p);await foto(p,'14-'+t);if(t==='otono'){for(let k=0;k<3;k++){pl=await E(p,()=>Granja.plantas.map(a=>a.slice(1)));if(pl.length)await pasa(p,pl,3)}S=await E(p,()=>Campo.S);assert.deepEqual([S.cesta.gatera,S.cesta.polo,S.cesta.calabaza],[9,9,9])}await p.close()}}
  // el calendario: cada lunes cambia y a las cuatro semanas se repite
  p=await abre(await b.newContext(),'?tem=no');assert.deepEqual(await E(p,()=>[[2026,11,31],[2027,0,3],[2027,0,4],[2027,0,11],[2027,0,18],[2027,0,25],[2027,3,1]].map(d=>Cultivos.temporada(new Date(...d,12)).k)),['invierno','invierno','primavera','verano','otono','invierno','primavera']);await p.close();
  // partida rota: se aparta y se empieza de nuevo
  const cr=await b.newContext();await cr.addInitScript(()=>{localStorage.campomiau1='{roto'});p=await abre(cr);assert.equal(await E(p,()=>Campo.S.total),0);assert.equal(await E(p,()=>localStorage['campomiau1-rota']),'{roto');await p.close();
  // dentro del móvil: avisa de la versión nueva al abrir y deja seguir; sin conexión también se entra
  for(const red of[true,false]){const ca=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});await ca.addInitScript(()=>{window.pedido=[];window.Capacitor={isNativePlatform:()=>true,Plugins:{App:{getInfo:async()=>({build:'1',version:'0.1.1'}),addListener(){},minimizeApp(){}},Updater:{addListener(){},canInstall:async()=>({ok:true}),install:async o=>{pedido.push(o.url)}}}}});
   const u='https://github.com/Stronguer97/campo-miau/releases/download/v0.1.2/campo-miau.apk';await ca.route('https://api.github.com/**',r=>red?r.fulfill({json:[2,1].map(n=>({tag_name:'v0.1.'+n,published_at:'2026-12-31T12:00:00Z',body:'Cosas nuevas '+n+'\n\nCo-Authored-By: X',assets:[{name:'campo-miau.apk',size:5e6,browser_download_url:u}]}))}):r.abort());
   p=await abre(ca);if(red){await p.waitForSelector('#getup');await foto(p,'13-actualizar');assert.doesNotMatch(await p.textContent('dialog'),/Co-Authored/);await p.click('dialog [data-x]:not(.x)');assert.match(await p.textContent('#eUp'),/Actualizar/);await p.click('#eUp');await p.click('#getup');await p.waitForFunction(()=>pedido.length);assert.deepEqual(await E(p,()=>pedido),[u]);await p.click('.x');await p.click('#eNew');await p.waitForSelector('.hist li.mia')}
   else{await p.waitForFunction(()=>/Sin conexión/.test(document.querySelector('#eUp').textContent));for(let i=fallos.length;i--;)if(/ERR_FAILED/.test(fallos[i]))fallos.splice(i,1);await p.click('#eIn');await p.waitForSelector('#sig')}await p.close()}
  assert.deepEqual(fallos,[]);console.log('Todo bien');
 }catch(e){console.error(e.message.slice(0,300),(e.stack.match(/juego\.js:\d+:\d+/)||[])[0],fallos);process.exitCode=1}
 await b.close();s.close()});

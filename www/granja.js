/* La granja: el mapa que se arrastra, la luz de la hora real, el gato, los huertos y todo lo que se toca.
   Las piezas y el suelo son fotos hechas en arte/; aquí se ordenan, se iluminan y se mueven. Las reglas están en juego.js. */
window.Granja=(()=>{
const suave=matchMedia('(prefers-reduced-motion:reduce)'),azar=(a,b)=>a+Math.random()*(b-a),lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=k=>k*k*(3-2*k),s2=Math.SQRT1_2,ESC=1.5;
const C=Cultivos,TEM=C.temporada().k,NIEVE=TEM==='invierno',LUZ=['dia','tarde','noche'],OCASO=NIEVE?0xf0bce0:0xffc8a0;
let app,M,J,t=0,luz=0,mundo,capa,brillos,polvo,aire,hilos,cam={x:380,y:500,z:1},vel=[0,0],suelos=[],piezas=[],planos=[],llano,visita=null,avisos={},viaje=null,animales=[],adornos=[],nidos={},huertos=[],focos=[],parti=[],vuelos=[],bichos=[],gato,viva=false,mano=false,bajo=0;
const tex={};const nitida=c=>tex[c.id||(c.id='c'+Math.random())]??=(()=>{const q=PIXI.Texture.from(c,true);q.source.scaleMode='nearest';return q})();
const mancha=(()=>{const h={};return k=>h[k]??=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,`rgba(${k},1)`);q.addColorStop(.25,`rgba(${k},.45)`);q.addColorStop(1,`rgba(${k},0)`);g.fillStyle=q;g.fillRect(0,0,64,64);return PIXI.Texture.from(c)})()})();
const pon=(tx,x,y,w,h,en,o={})=>{const s=new PIXI.Sprite(tx);s.anchor.set(o.ax??(o.c?.5:0),o.ay??(o.c?.5:0));s.position.set(x,y);if(w){s.width=w;s.height=h}if(o.add)s.blendMode='add';s.alpha=o.a??1;en.addChild(s);return s};
// metros del suelo ↔ puntos del mapa ↔ puntos de la pantalla
const pr=(x,z,y=0)=>[M.x0+(x-z)*s2*M.u,M.y0+((x+z)*s2*M.sf-y*M.cf)*M.u],inv=(X,Y)=>{const a=(X-M.x0)/M.u,b=(Y-M.y0)/M.u/M.sf;return[(a+b)*s2,(b-a)*s2]};
const aMapa=(x,y)=>[(x-mundo.x)/cam.z,(y-mundo.y)/cam.z],aPant=(x,y)=>[mundo.x+x*cam.z,mundo.y+y*cam.z];

/* ---- la hora ---- */
const sol=C.sol;
// 0 día, 1 atardecer (o amanecer), 2 noche, y todo lo de en medio
const horaLuz=(d=new Date())=>{const h=d.getHours()+d.getMinutes()/60+d.getSeconds()/3600,[a,o]=sol(d),pasa=(p,q)=>ease(lim((h-p)/(q-p)));return h<13?2-pasa(a-.8,a-.1)-pasa(a+.3,a+1.3):pasa(o-1.5,o-.5)+pasa(o+.1,o+.9)};
const mez=(a,b,k)=>{const f=s=>Math.round((a>>s&255)*(1-k)+(b>>s&255)*k)<<s;return f(16)|f(8)|f(0)};
// Color de lo que se mueve: el de la luz general y, de noche, más cálido junto a los faroles
const tinte=(X,Y)=>{const g=luz<1?mez(0xffffff,OCASO,luz):mez(OCASO,0x8c90e4,luz-1);if(luz<=1)return g;let f=0;for(const l of focos)if(l.farol)f+=Math.exp(-(((X-l.x)/120)**2+((Y-l.y-62)/90)**2));return mez(g,0xffe6c4,lim(f)*.85*(luz-1))};
// Color del suelo en cada luz, para lo que asoma por debajo del mapa
const BORDE={primavera:[0x52b35b,0x4d722a,0x1b4b4f],verano:[0xa0c353,0x957d27,0x3c5146],otono:[0xc59641,0xb95e1d,0x4d3d37],invierno:[0xeaf1f9,0xc3a1de,0x5d67dc]}[TEM];
const ilumina=()=>{app.renderer.background.color=luz<1?mez(BORDE[0],BORDE[1],luz):mez(BORDE[1],BORDE[2],luz-1);const a=luz<1?[1,luz,0]:[0,1,luz-1];for(const k of suelos)k.forEach((s,i)=>{s.alpha=a[i];s.visible=a[i]>0});for(const h of huertos){const c=tinte(h.X,h.Y);if(c!==h.tn){h.tn=c;for(const p of h.pl)p.s.tint=c}}for(const a of adornos)a.s.tint=tinte(a.X,a.Y);J.luz?.(luz)};

/* ---- montaje ---- */
async function montar(sitio,juego){
 J=juego;M=await(await fetch('img/medidas.json')).json();
 app=new PIXI.Application();await app.init({preference:'webgl',backgroundColor:0x0a0820,resolution:Math.min(devicePixelRatio||1,2),autoDensity:true,antialias:false,resizeTo:sitio,autoStart:false});
 PIXI.Assets.setPreferences({preferWorkers:false});
 const I=Object.fromEntries(await Promise.all(LUZ.flatMap(l=>[`suelo-${l}`,`piezas-${l}`]).map(async n=>[n,await PIXI.Assets.load(`img/${n.replace('-',`-${TEM}-`)}.webp`)])));
 for(const l of LUZ)I[`piezas-${l}`].source.scaleMode='linear';
 sitio.append(app.canvas);mundo=new PIXI.Container();app.stage.addChild(mundo);
 suelos.push(LUZ.map(l=>pon(I['suelo-'+l],0,0,M.w,M.h,mundo)));
 llano=new PIXI.Container();agua=new PIXI.Container();mundo.addChild(llano,agua);
 hilos=new PIXI.Graphics();capa=new PIXI.Container();capa.sortableChildren=true;brillos=new PIXI.Container();polvo=new PIXI.Container();aire=new PIXI.Container();mundo.addChild(capa,hilos,brillos,polvo);app.stage.addChild(aire);
 // piezas: el pie es el punto sobre el que botan
 for(const m of M.muebles){const[x,y,w,h]=m.c,c=new PIXI.Container();c.pivot.set(w/2,h);c.position.set(x+w/2,y+h);(m.k?llano:capa).addChild(c);if(m.n==='furgo'){const[a,b]=[[.95,6.35],[3.7,6.35],[3.9,7.75],[1.15,7.75]].map(([p,q])=>{const[X,Y]=pr(p,q);return[X-x,Y-y]}).reduce((l,p)=>(l[0].push(...p),l),[[]]);c.addChild(new PIXI.Graphics().poly(a).fill({color:0x1a0c28,alpha:.3}))}suelos.push(LUZ.map(l=>pon(new PIXI.Texture({source:I['piezas-'+l].source,frame:new PIXI.Rectangle(m.p[0],m.p[1],w*2,h*2)}),0,0,w,h,c)));(m.k?planos:piezas).push({n:m.n,c,x,y,w,h,b:m.b,bota:9})}
 M.huertos.forEach(([x,z],i)=>{const c=new PIXI.Container();capa.addChild(c);const[X,Y]=pr(x,z);huertos.push({i,x,z,X,Y,c,pl:[],b:[x-1.1,z-1.1,x+1.1,z+1.1]})});
 ordena();solares();obras();
 M.luces.forEach(([x,y,k])=>{const f=k==='farol',r=f?150:44,q=parseInt(k.slice(1),16),s=pon(mancha(f?'255,190,110':`${q>>16},${q>>8&255},${q&255}`),x,y,r,r,brillos,{c:1,add:1});focos.push({s,x,y,farol:f,f:azar(0,6)})});
 if(!NIEVE)for(let i=0;i<5;i++)bichos.push({k:'agua',s:pon(PIXI.Texture.WHITE,M.estanque[0]+azar(-40,34),M.estanque[1]+azar(-20,18),azar(5,12),1.5,agua),f:azar(0,6)});
 if(!suave.matches){for(let i=0;i<{verano:0,otono:16,primavera:14,invierno:46}[TEM];i++){const s=pon(PIXI.Texture.WHITE,0,0,...(NIEVE?[3,3]:TEM==='otono'?[6,4]:[4,3]),aire,{c:1});s.tint=(NIEVE?[0xffffff,0xf0f4ff]:TEM==='otono'?[0xe8602c,0xffb04a,0xc83c30]:[0xffc4dc,0xff9ac0])[i%2];cae.push({s,x:Math.random(),y:Math.random(),v:azar(.6,1.3),f:azar(0,6)})}
  if(!NIEVE)for(let i=0;i<(TEM==='otono'?1:TEM==='verano'?5:3);i++)bichos.push({k:'mari',s:pon(nitida(MARI[0]),0,0,10,9,polvo,{c:1}),x:azar(200,560),y:azar(380,700),a:azar(0,6),f:azar(0,6),col:i});if(!NIEVE)for(let i=0;i<20;i++)bichos.push({k:'luci',s:pon(mancha('220,255,130'),0,0,14,14,polvo,{c:1,add:1}),x:azar(20,740),y:azar(240,900),f:azar(0,6),v:azar(.3,.8)})}
 gato=creaGato();
 app.renderer.on('resize',encuadra);encuadra();cam.z=lim(app.screen.width/425,minZ(),1.6);centra(pr(.3,-.5));app.ticker.add(q=>{if(!mano)paso(Math.min(q.deltaMS,50)/1000)});
 toques(app.canvas);pintaHuertos();pintaAdornos();luz=J.fuerzaLuz??horaLuz();ilumina();
}
const MARI=[0,1].map(i=>Gatos.lienzo?(()=>{const c=Gatos.lienzo(9,8);c.id='mari'+i;return Gatos.sobre(c,()=>{if(i){R(3,1,1,5,'#5a2c60');R(5,1,1,5,'#5a2c60')}else{E(2,2,2,2,'#fff');E(6,2,2,2,'#fff');E(2,5,1.5,1.5,'#fff');E(6,5,1.5,1.5,'#fff')}R(4,1,1,6,'#5a2c60')})})():null);
// Qué pieza tapa a cuál: una está detrás si acaba antes de que empiece la otra
const detras=(a,b)=>(a[2]<=b[0]+.02||a[3]<=b[1]+.02)&&!(b[2]<=a[0]+.02||b[3]<=a[1]+.02);
let orden=[];const ordena=()=>{let r=[...piezas,...huertos];orden=[];while(r.length){const lib=r.filter(a=>!r.some(o=>o!==a&&detras(o.b,a.b)));const e=(lib.length?lib:r).sort((a,b)=>a.b[0]+a.b[1]+a.b[2]+a.b[3]-b.b[0]-b.b[1]-b.b[2]-b.b[3])[0];orden.push(e);r=r.filter(a=>a!==e)}orden.forEach((e,i)=>e.c.zIndex=i*10)};
const altura=(x,z)=>{const g=[x-.12,z-.12,x+.12,z+.12];let k=-1;orden.forEach((e,i)=>{if(detras(e.b,g))k=i});return k*10+5+(x+z)*.1};

/* ---- cámara ---- */
const minZ=()=>Math.max(app.screen.width/M.w,app.screen.height/M.h);
const encuadra=()=>{const w=app.screen.width,h=app.screen.height;cam.z=lim(cam.z,minZ(),2.2);const mx=w/2/cam.z,my=h/2/cam.z,ab=bajo/cam.z;cam.x=lim(cam.x,mx,M.w-mx);cam.y=lim(cam.y,my,M.h-my+ab);mundo.scale.set(cam.z);mundo.position.set(Math.round((w/2-cam.x*cam.z)*2)/2,Math.round((h/2-cam.y*cam.z)*2)/2)};
const centra=([x,y])=>{cam.x=x;cam.y=y+bajo/2/cam.z;encuadra()};

/* ---- huertos ---- */
const crz=(d,n)=>d.x?.n===n&&C.CRUCE[d.x.k];
const sitios=c=>C.CULTIVO[c].cabe===4?[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]]:[-1,0,1].flatMap(b=>[-1,0,1].map(a=>[a*.64,b*.64]));
const VACIO={c:'',t:0,q:0};const fase=h=>{const k=C.crece(h);return k>=1?2:k>=.35?1:0};
// Lo que cambia al comprar un huerto: la tierra, la maleza y el cartel del siguiente en venta
const solares=()=>{const n=J.S.huertos.length-3;for(const p of[...planos,...piezas]){const m=/^(tierra|maleza|venta)(\d)$/.exec(p.n);if(m)p.c.visible=m[1]==='tierra'?+m[2]<n:m[1]==='maleza'?+m[2]>=n:+m[2]===n}};
const pintaHuerto=(i,como)=>{const h=huertos[i],d=J.S.huertos[i]||VACIO;h.c0=d.c;h.f=d.c?fase(d):-1;h.c.removeChildren().forEach(s=>s.destroy());h.pl=[];h.c.sortableChildren=true;if(!d.c)return;
 if(d.g&&h.f===2){const X=h.X,Y=h.Y+26,som=new PIXI.Graphics().ellipse(0,0,40,15).fill({color:0x1a0c28,alpha:.3});som.position.set(X,Y);h.c.addChild(som);const s=pon(nitida(C.DIB[d.c].maduro),X,Y+4,0,0,h.c,{ax:.5,ay:1});s.scale.set(4.4);s.tint=h.tn=tinte(h.X,h.Y);h.pl.push({s,som,n:-1,X,Y:Y-22,h,f:azar(0,6),sale:9,giga:3});return}
 sitios(d.c).forEach(([a,b],n)=>{if(d.q>>n&1)return;const[X,Y]=pr(h.x+a,h.z+b,.16),D=C.DIB,q=h.f===0?D.brote:h.f===1?D[d.c].joven:d.m?D[d.m[n]].maduro||D[d.m[n]].fruto:crz(d,n)?D[d.x.k].maduro:D[d.c].maduro;
  const som=new PIXI.Graphics().ellipse(0,0,10,4).fill({color:0x1a0c28,alpha:.28});som.position.set(X,Y);som.zIndex=-1;h.c.addChild(som);
  const s=pon(nitida(q),X,Y+3,0,0,h.c,{ax:.5,ay:1});s.scale.set(ESC);s.zIndex=a+b+2;s.tint=h.tn=tinte(h.X,h.Y);h.pl.push({s,som,n,X,Y,h,x:h.f===2&&crz(d,n)?1:0,f:azar(0,6),sale:como==='sale'?-n*.045:como==='crece'?-n*.03:9})})};
const pintaHuertos=()=>huertos.forEach((_,i)=>pintaHuerto(i));
const enHuerto=(X,Y,m=0)=>{const[x,z]=inv(X,Y);return huertos.findIndex(h=>Math.abs(x-h.x)<1.12+m&&Math.abs(z-h.z)<1.12+m)};
const planta=(X,Y,r)=>{let b=null,d=r;for(const c in nidos)for(const p of nidos[c].l){const e=Math.hypot(X-p.X,(Y-(p.Y-10))*.8);if(e<d*.95){d=e;b=p}}for(const h of huertos)if(h.f===2)for(const p of h.pl){const e=Math.hypot(X-p.X,(Y-(p.Y-18))*.8)/(p.giga||1);if(e<d){d=e;b=p}}return b};

/* ---- cosechar: cada cultivo salta a su manera y acaba en la cesta ---- */
let racha=0;
// La planta gigante estalla: lo que da se reparte entre unas cuantas piezas que vuelan
const revienta=p=>{const c=J.S.huertos[p.h.i].c,n=J.gigante(p.h.i),k=Math.min(n,9);Sonido.gigante();for(let i=0;i<k;i++){const s=pon(nitida(C.DIB[c].fruto),p.X,p.Y-40,0,0,polvo,{c:1}),x=p.X+azar(-34,34),y=p.Y-azar(0,70);s.scale.set(ESC);vuelos.push({s,c,x,y,ox:x,oy:y+12,k:Math.random()<.5?-1:1,t:-i*.05,n:i,v:Math.floor(n/k)+(i<n%k?1:0)});chispas(x,y,[0xffd23f,0xffffff,0x7cdc70],7)}letrero('+'+n,p.X,p.Y-90);gato.feliz=2;pintaHuerto(p.h.i)};
// p: planta de un huerto o cosa de un nido (leche, queso, huevo)
const recoge=p=>{if(p.nido){const c=p.nido;if(J.lleno()||!J.nido(c))return false;racha++;Sonido[c](racha);const N=nidos[c];N.l=N.l.filter(o=>o!==p);N.n--;p.s.destroy();p.som.destroy();const s=pon(nitida(C.DIB[c].fruto),p.X,p.Y-10,0,0,polvo,{c:1});s.scale.set(1.2);s.tint=tinte(p.X,p.Y);
  vuelos.push({s,c,x:p.X,y:p.Y-10,ox:p.X,oy:p.Y,k:Math.random()<.5?-1:1,t:0,n:racha});chispas(p.X,p.Y-10,{leche:[0xffffff,0xb8c4ec],queso:[0xffc42c,0xffe070],huevo:[0xffe8c8,0xffffff],miel:[0xffb42c,0xffe070],patata:[0xc8904c,0xe0b070],trufa:[0xffd23f,0x7a5060,0xffffff]}[c],suave.matches?3:6);letrero('+'+racha,p.X,p.Y-36);gato.feliz=1.2;return true}
 const d=J.S.huertos[p.h.i];let c=d.c;if(!c)return false;if(p.giga){revienta(p);return true}if(d.q>>p.n&1||J.lleno())return false;racha++;
 c=J.cosecha(p.h.i,p.n);p.x||!Sonido[c]?Sonido.cruce():Sonido[c](racha);if(p.x){for(let k=0;k<3;k++)chispas(p.X+azar(-14,14),p.Y-azar(6,40),[0xffd23f,0xff8fb4,0x4fe3ec,0xffffff],10)}
 p.h.pl=p.h.pl.filter(o=>o!==p);p.s.destroy();p.som.destroy();
 const s=pon(nitida(C.DIB[c].fruto),p.X,p.Y-16,0,0,polvo,{c:1});s.scale.set(ESC);s.tint=p.h.tn;
 vuelos.push({s,c,x:p.X,y:p.Y-16,ox:p.X,oy:p.Y-4,k:Math.random()<.5?-1:1,t:0,n:racha});
 chispas(p.X,p.Y-14,{tomate:[0xe8305a,0x54b45a],luna:[0xffd070,0xa8b8ff,0xffffff],ovillo:[0xff7aa8,0xffb0c8],sardina:[0xa8e0f4,0xffffff],cascabel:[0xffd23f,0xfff2a8],caja:[0xd49c5c,0xecc484],gatera:[0xb48cf0,0x7cdc70],polo:[0xa8e0f4,0xff8fb4],calabaza:[0xf08a2c,0xffc070],bufanda:[0xe8305a,0xffffff,0x2fb87a]}[c]||[0xffd23f,0xffffff],suave.matches?3:7);
 letrero('+'+racha,p.X,p.Y-46);gato.feliz=1.2;if(!p.h.pl.length)pintaHuerto(p.h.i);return true};
// Primera parte del vuelo, en el campo; la segunda, a la cesta por encima de todo
const D1=.42,D2=.42;
const vuela=(v,dt)=>{v.t+=dt;const k=v.t/D1,q=suave.matches;
 if(v.t<D1&&!v.arr){let x=v.x,y=v.y,r=0,a=1,b=1;
  if(!q){if(v.c==='ovillo'){x+=v.k*34*ease(k);y+=14*k-Math.abs(Math.sin(k*6.28))*8*(1-k);r=v.k*k*7;hilos.moveTo(v.ox,v.oy).quadraticCurveTo((v.ox+x)/2,v.oy+16,x,y+12).stroke({width:2,color:0xff7aa8,alpha:1-k*.4})}
   else if(v.c==='sardina'){y-=Math.sin(k*3.14)*58;x+=v.k*22*k;r=v.k*k*6.28;if(Math.random()<.4)chispas(x,y,[0xa8e0f4],1)}
   else if(v.c==='cascabel'){r=Math.sin(k*30)*.5*(1-k);y-=Math.sin(k*3.14)*16}
   else if(v.c==='caja'){const h=Math.sin(k*3.14);y-=h*26;a=1-.25*Math.sin(k*12)*(1-k);b=2-a}
   else{const h=Math.abs(Math.sin(k*6.28));y-=h*22*(1-k*.5);a=1+.3*(1-h)*(1-k);b=2-a}}
  v.s.position.set(x,y);v.s.rotation=r;v.s.scale.set(ESC*a,ESC*b);v.fx=x;v.fy=y;return true}
 if(!v.arr){v.arr=1;const[x,y]=aPant(v.fx??v.x,v.fy??v.y);v.x=x;v.y=y;v.t=D1;aire.addChild(v.s);v.e=ESC*cam.z}
 const m=lim((v.t-D1)/D2),e=m*m,[cx,cy]=J.cesta();v.s.position.set(v.x+(cx-v.x)*e+Math.sin(m*3.14)*30*v.k,v.y+(cy-v.y)*e);v.s.rotation+=dt*6*v.k;v.s.scale.set(v.e*(1-m*.45));
 if(m<1)return true;v.s.destroy();J.llega(v.c,v.n,v.v);return false};

/* ---- los animales y lo que dejan ---- */
const NIDO={leche:[[2.45,-4.45],[2.9,-4.3],[3.35,-4.45],[3.8,-4.3],[4.25,-4.45],[2.65,-4],[3.1,-3.95],[3.55,-4],[4,-3.95],[4.45,-4],[4.7,-4.35],[2.2,-4.1]],queso:[[5.35,-5],[5.45,-5.5],[5.35,-6],[5.75,-5.25]],miel:[[11.5,11.1],[12.1,11.15],[12.7,11.1],[13.3,11.15],[13.8,11.05],[11.8,11.55],[12.4,11.6],[13,11.55],[13.6,11.5],[11.3,11.6],[12.1,12],[12.8,12]],patata:[[7.4,11.5],[7.9,11.55],[9.4,11.5],[9.9,11.45],[7.2,11.95],[7.7,12],[9.2,11.95],[9.7,11.95],[7.4,12.4],[7.9,12.45],[9.4,12.4],[9.9,12.4]],trufa:[[8.65,12.5],[8.4,12.85],[8.9,12.85],[8.65,13.1]],huevo:[[-7.9,-.8],[-7.35,-.65],[-6.8,-.8],[-6.45,-.4],[-7.6,-.3],[-7.05,-.2],[-7.95,.1],[-7.4,.15],[-6.75,.15],[-6.4,-1.1],[-6.45,.2],[-8,-.4]]};
const pintaNido=(c,n)=>{const N=nidos[c]||={l:[],n:0};n=Math.min(n,NIDO[c].length);while(N.l.length>n){const p=N.l.pop();p.s.destroy();p.som.destroy()}
 while(N.l.length<n){const k=NIDO[c].findIndex((_,i)=>!N.l.some(p=>p.k===i)),[x,z]=NIDO[c][k],[X,Y]=pr(x,z),q=new PIXI.Container();q.position.set(X,Y);q.zIndex=altura(x,z);capa.addChild(q);const som=new PIXI.Graphics().ellipse(0,0,9,3.5).fill({color:0x1a0c28,alpha:.28});q.addChild(som);const s=pon(nitida(C.DIB[c].fruto),0,3,0,0,q,{ax:.5,ay:1});s.scale.set({queso:.95,leche:.8,huevo:.62,miel:.8,patata:.72,trufa:.85}[c]);s.tint=tinte(X,Y);N.l.push({nido:c,k,s:q,sp:s,som,X,Y,h:{i:{huevo:-2,miel:-3,patata:-4,trufa:-4}[c]||-1},t:0})}N.n=n};
const BI=(w,h,f)=>[0,1].map(i=>Gatos.sobre(Gatos.lienzo(w,h),()=>layer(()=>f(i),'#0b0722',w,h)));
const rata=(pelo,claro,extra)=>BI(30,20,i=>{for(let k=0;k<8;k++)px(5-Math.min(k,4),14-k+(i&&k>4?1:0),'#e87a90');E(12,13,8,5,pelo);E(12,15,6,3,claro);E(20,11,5,4.5,pelo);P([[23,8],[28,13],[22,15]],pelo);E(18,6,3,3,pelo);E(18,6,1.7,1.7,'#ffb0c0');R(22,9,2,3,'#0a0a18');px(23,9,'#fff');px(28,12,'#ff5a8a');R(i?8:7,17,3,2,'#ffb0c0');R(i?15:17,17,3,2,'#ffb0c0');extra?.()});
const gallina=(p,cl,extra)=>BI(26,26,i=>{P([[2,8],[8,13],[5,18]],p);E(11,16,8,6,p);E(10,17,5,3,cl);E(18,10,4.5,5,p);R(16,3,2,3,'#e8305a');R(18,2,2,4,'#e8305a');R(20,4,1,2,'#e8305a');P([[22,9],[26,11],[22,12]],'#ffb42c');R(19,8,2,2,'#0a0a18');px(20,8,'#fff');R(20,13,2,3,'#e8305a');R(i?8:9,21,1,4,'#ffb42c');R(i?14:12,21,1,4,'#ffb42c');extra?.()});
const ANIMAL={rata:[rata('#9a94b8','#d0cce4',()=>R(15,2,7,2,'#ffffff')),rata('#7a6a78','#b8a8b4',()=>{R(15,2,7,2,'#ffffff');R(16,0,5,2,'#ffffff')}),rata('#c8a888','#f0e0cc',()=>R(8,8,9,3,'#4a5ab0'))],gallina:[gallina('#f4ecdc','#ffffff'),gallina('#c8743a','#e8a060'),gallina('#5a4a68','#8a7a9c')],topo:[BI(28,28,i=>{E(14,17,8,8.5,'#5a4a68');E(14,19,5.5,6,'#7a6a88');E(20,13,4,3,'#7a6a88');E(23,13,2,1.8,'#ff8fa8');R(16,10,3,1,'#0a0a18');R(i?8:9,25,4,2,'#ff8fa8');R(i?17:16,25,4,2,'#ff8fa8');E(20,20,3,2.4,'#ff8fa8');E(13,7,7,4.5,'#ffd23f');R(5,8,17,2,'#e8a020');E(19,6,2.4,2.4,'#fffbe0');E(19,6,1,1,'#ffe070')})],abeja:[BI(28,26,i=>{E(10,8,4,6,'#dff4fa');E(16,7,4,6,'#ffffff');E(14,16,9,6.5,'#ffc42c');for(const x of[9,14])R(x,10,3,13,'#2a1430');E(21,15,4,4.5,'#ffc42c');R(21,13,2,3,'#0a0a18');px(22,13,'#fff');R(19,17,4,1,'#8a4020');P([[3,14],[6,16],[3,18]],'#2a1430');P([[18,8],[20,3],[23,6],[25,2],[26,9]],'#ff8fb4')})],arana:[BI(44,40,i=>{for(const s of[-1,1])for(let k=0;k<4;k++){const y=20+k*3;P([[22+s*7,y],[22+s*(15+k),y-9+k*5],[22+s*(16+k),y-7+k*5],[22+s*7,y+2]],'#4a3a68');P([[22+s*(15+k),y-9+k*5],[22+s*(19-k),y+2+k*4],[22+s*(17-k),y+2+k*4],[22+s*(13+k),y-7+k*5]],'#5a4888')}E(22,26,10,9,'#5a4888');E(19,22,5,3,'#8a74e0');E(17,23,3.4,4,'#fff');E(27,23,3.4,4,'#fff');R(17,23,2,3,'#0a0a18');R(27,23,2,3,'#0a0a18');for(const x of[12,31]){R(x,19,2,2,'#fff');px(x,20,'#0a0a18')}R(20,30,5,1,'#ff8fa8');R(14,12,17,5,'#ffffff');E(16,9,5,5,'#ffffff');E(28,9,5,5,'#ffffff');E(22,7,6,6,'#ffffff');R(14,16,17,1,'#c0c8e8');P([[14,34],[30,34],[27,38],[17,38]],'#e8305a')})],clo:[gallina('#ffffff','#e4dcff',()=>{R(17,7,5,1,'#ffd23f');R(17,10,5,1,'#ffd23f');px(17,8,'#ffd23f');px(21,8,'#ffd23f');R(5,14,6,7,'#c08a4c');R(6,15,4,5,'#ffffff');R(7,16,2,1,'#8a7cb8');R(7,18,2,1,'#8a7cb8')})]};
const ZONA={q:[2.3,-4.6,6.2,-3.9],g:[-7.9,-1,-6.5,.15],to:[7.1,11.4,10,12.6]};
let censo='';const puebla=()=>{const q=J.S.q.niv,g=J.S.g.niv,to=J.S.to.fin>Date.now()?0:J.S.to.niv;if(censo===(censo=[q,g,to].join()))return;const quiere=[...Array(q?q+2:0)].map((_,i)=>['rata',i%3,'q']).concat(g?[['clo',0,'g'],...[...Array(g+1)].map((_,i)=>['gallina',i%3,'g'])]:[]).concat([...Array(to?to+1:0)].map(()=>['topo',0,'to']));for(const a of animales)a.c.destroy({children:true});animales=quiere.map(([k,v,z])=>{const c=new PIXI.Container(),T=ANIMAL[k][v].map(nitida);c.addChild(new PIXI.Graphics().ellipse(0,0,10,3.5).fill({color:0x1a0c28,alpha:.28}));const s=pon(T[0],0,2,0,0,c,{ax:.5,ay:1}),e=k==='clo'?1.45:1.2;s.scale.set(e);capa.addChild(c);const Z=ZONA[z];return{k,z,c,s,T,e,x:azar(Z[0],Z[2]),z0:azar(Z[1],Z[3]),ax:0,az:0,ocio:azar(0,3),and:0,dir:1,salto:9,f:azar(0,6)}})};
const pasoAnimal=(a,dt)=>{const Z=ZONA[a.z];a.salto+=dt;if((a.ocio-=dt)<0){if(a.va){a.va=0;a.ocio=azar(1,5)}else{a.va=1;a.ax=azar(Z[0],Z[2]);a.az=azar(Z[1],Z[3]);a.ocio=4}}
 if(a.va){const dx=a.ax-a.x,dz=a.az-a.z0,d=Math.hypot(dx,dz),p=({rata:1.5,topo:.9}[a.k]||.6)*dt;if(d<p)a.ocio=0;else{a.x+=dx/d*p;a.z0+=dz/d*p;a.and+=dt*(a.k==='rata'?14:7);if(Math.abs(dx-dz)>.05)a.dir=dx-dz>0?1:-1}}
 const[X,Y]=pr(a.x,a.z0),pica=!a.va&&a.k!=='rata'&&a.k!=='topo'&&Math.sin(t*1.3+a.f)>.6;a.X=X;a.Y=Y;a.c.position.set(X,Y);a.c.zIndex=altura(a.x,a.z0);a.s.texture=a.T[a.va?(a.and|0)%2:0];a.s.scale.set(a.e*a.dir,a.e);a.s.rotation=pica?.22*a.dir*Math.abs(Math.sin(t*7+a.f)):0;a.s.y=2-(a.salto<.4?Math.sin(a.salto/.4*3.14)*12:0);a.s.tint=tinte(X,Y)};
// Lo construido tapa el solar
const OBRA={q:[/^solarq$/,/^(queseria|suelo_q)$/],g:[/^solarg$/,/^(gallinero|suelo_g|valla[2-5])$/],co:[/^solarco$/,/^(cocina|sombra_co)$/],to:[/^solarto$/,/^(mina|sombra_to)$/],ab:[/^solarab$/,/^(colmena|sombra_ab)$/]},NOMBRE={q:'queseria',g:'gallinero',co:'cocina',to:'mina',ab:'colmena'};
const obras=()=>{for(const k in OBRA){const si=J.S[k].niv>0;for(const p of[...planos,...piezas]){if(OBRA[k][0].test(p.n))p.c.visible=!si;if(OBRA[k][1].test(p.n))p.c.visible=si}}luces();puebla()};
// Resplandor de noche delante de lo construido, y las abejas
const luces=()=>{for(const[k,x,z]of[['co',4.6,13],['to',8.6,11.7]])if(J.S[k].niv&&!focos.some(f=>f.ob===k)){const[X,Y]=pr(x,z,.4);focos.push({s:pon(mancha('255,190,110'),X,Y,170,120,brillos,{c:1,add:1}),x:X,y:Y-50,farol:1,f:azar(0,6),ob:k})}
 if(J.S.ab.niv&&!suave.matches)while(bichos.filter(b=>b.k==='abeja').length<4+J.S.ab.niv*2)bichos.push({k:'abeja',s:pon(PIXI.Texture.WHITE,0,0,4,3,polvo,{c:1}),f:azar(0,20),v:azar(.7,1.4)})};

/* ---- adornos que coloca el jugador ---- */
const AD=()=>Adornos.ADORNO,texA=k=>Adornos.DIB[k].map(nitida);
const haceAdorno=(d,en)=>{const c=new PIXI.Container(),q=AD()[d.k],T=texA(d.k),w=T[0].width*ESC;if(!q.plano)c.addChild(new PIXI.Graphics().ellipse(0,0,w*.42,w*.42*.4).fill({color:0x1a0c28,alpha:.28}));const s=pon(T[0],0,q.plano?0:4,0,0,c,{ax:.5,ay:q.plano?.5:1});s.scale.set(ESC*(d.f?-1:1),ESC);en.addChild(c);return{d,k:d.k,q,c,s,T,w,h:T[0].height*ESC,bota:9}};
const pintaAdornos=()=>{for(const a of adornos)a.c.destroy({children:true});focos=focos.filter(f=>{if(f.ad)f.s.destroy();return!f.ad});rejilla=null;
 adornos=J.S.ador.map((d,i)=>{if(!AD()[d.k]||fan?.i===i)return null;const a=haceAdorno(d,AD()[d.k].plano?llano:capa),[X,Y]=pr(d.x,d.z);a.i=i;a.X=X;a.Y=Y;a.c.position.set(X,Y);a.c.zIndex=altura(d.x,d.z);a.s.tint=tinte(X,Y);if(a.q.luz)focos.push({s:pon(mancha('255,190,110'),X,Y-a.q.luz,120,120,brillos,{c:1,add:1}),x:X,y:Y-a.q.luz,farol:1,f:azar(0,6),ad:1});return a}).filter(Boolean)};
// Dónde se puede: hierba o camino libre, sin tapar árboles pintados ni pisar otro adorno
const cabeAdorno=(x,z,k,menos)=>{const r=AD()[k].r,[X,Y]=pr(x,z);if(X<34||X>M.w-34||Y<250||Y>1000)return false;if(!base)base=haceRejilla(1);for(const[a,b]of[[0,0],[r,0],[-r,0],[0,r],[0,-r]])if(!libre(x+a*.7,z+b*.7,base))return false;
 for(const[a,b,h]of M.fijo){const[u,v]=pr(a,b);if(Math.hypot(a-x,b-z)<r+.3||h&&Math.abs(u-X)<24+r*20&&v>Y-4&&v-Y<84)return false}
 return!J.S.ador.some((o,i)=>i!==menos&&AD()[o.k]&&!!AD()[o.k].plano===!!AD()[k].plano&&Math.hypot(o.x-x,o.z-z)<(AD()[o.k].r+r)*.85)};
let fan=null,edi=false,base=null;
const red=v=>Math.round(v/.15)*.15;
const mueveFan=(X,Y)=>{const[x,z]=inv(X,Y);fan.x=red(x);fan.z=red(z);const[a,b]=pr(fan.x,fan.z);fan.X=a;fan.Y=b;fan.ok=cabeAdorno(fan.x,fan.z,fan.k,fan.i);fan.a.c.position.set(a,b);const r=fan.a.q.r+.12,c=fan.ok?0x5cf08a:0xff3b5c;fan.r.clear().poly([[-r,-r],[r,-r],[r,r],[-r,r]].flatMap(([u,v])=>pr(fan.x+u,fan.z+v))).fill({color:c,alpha:.35}).stroke({width:3,color:c});fan.a.s.tint=fan.ok?0xffffff:0xffb0b0};
const tocaAdorno=(X,Y,m=0)=>[...adornos].sort((a,b)=>(a.q.plano?-1:a.c.zIndex)-(b.q.plano?-1:b.c.zIndex)).reverse().find(a=>Math.abs(X-a.X)<a.w/2+m&&(a.q.plano?Math.abs(Y-a.Y)<a.h/2+m:Y<a.Y+8+m&&Y>a.Y-a.h-m));

/* ---- adornos del aire ---- */
const chispas=(x,y,ks,n)=>{for(let i=0;i<n;i++){const s=pon(PIXI.Texture.WHITE,x,y,3,3,polvo,{c:1});s.tint=ks[i%ks.length];const a=azar(-2.9,-.25),v=azar(40,120);parti.push({s,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:260,t:0,d:azar(.35,.75)})}};
const letrero=(tx,x,y)=>{const s=new PIXI.Text({text:tx,style:{fontFamily:'Jersey 10',fontSize:28,fill:0xffe98a,stroke:{color:0x0b0722,width:5}},resolution:2});s.anchor.set(.5);s.position.set(x,y);polvo.addChild(s);parti.push({s,x,y,vx:0,vy:-34,g:0,t:0,d:.7})};
const corazon=(x,y)=>{const s=pon(nitida(COR),x+azar(-14,14),y,14,12,polvo,{c:1});parti.push({s,x:s.x,y,vx:azar(-6,6),vy:-36,g:0,t:0,d:1})};
const COR=Gatos.dibujo('corazon');
const PATO=Gatos.sobre(Gatos.lienzo(22,20),()=>layer(()=>{E(10,14,8,5,'#ffd23f');E(14,7,5,5,'#ffd23f');P([[2,8],[2,15],[8,14]],'#ffd23f');R(18,7,3,3,'#ff8a3a');R(15,5,2,3,'#0b0722');E(9,13,4,2.5,'#e8a820')},'#0b0722',22,20));

/* ---- el gato ---- */
const creaGato=()=>{const h=Gatos.hoja(J.S.gato),src=PIXI.Texture.from(h,true).source;src.scaleMode='nearest';const T=[0,1,2,3].map(v=>Array.from({length:8},(_,i)=>new PIXI.Texture({source:src,frame:new PIXI.Rectangle(i*44,v*54,44,54)})));
 const c=new PIXI.Container(),so=new PIXI.Graphics().ellipse(0,0,17,6).fill({color:0x1a0c28,alpha:.3}),s=pon(T[0][0],0,4,0,0,c,{ax:.5,ay:1});c.addChildAt(so,0);const e=ESC*(Gatos.RAZA[J.S.gato.de]?.tam||1);s.scale.set(e);capa.addChild(c);return{c,s,T,e,x:-1.2,z:-2.95,ruta:[],v:0,and:0,ciego:2,feliz:0,ocio:3,salto:9,duerme:0,quieto:0}};
// Rejilla por la que anda: 1 es que no se puede pisar
const CE=.3,RX=-9,RZ=-8,RW=80,RH=72;let rejilla;
const libre=(x,z,rejilla=null)=>{rejilla||=rej();const i=Math.floor((x-RX)/CE),j=Math.floor((z-RZ)/CE);return i>=0&&j>=0&&i<RW&&j<RH&&!rejilla[j*RW+i]};
const rej=()=>rejilla||=haceRejilla();
const haceRejilla=sin=>{const rejilla=new Uint8Array(RW*RH);const mu=[...(buz?[[-3.55,5.6,-3.25,5.9]]:[]),...(feS?[feS.g?[-.7,3.85,.9,5.2]:[-.1,4.35,.3,4.75]]:[]),...(sin?[]:adornos.filter(a=>!a.q.plano).map(({d,q})=>[d.x-q.r+.2,d.z-q.r+.2,d.x+q.r-.2,d.z+q.r-.2])),...piezas.filter(p=>!p.n.startsWith('guir')&&p.c.visible).map(p=>p.b),...M.huertos.map(([x,z])=>[x-1.15,z-1.15,x+1.15,z+1.15])];
 for(let j=0;j<RH;j++)for(let i=0;i<RW;i++){const x=RX+(i+.5)*CE,z=RZ+(j+.5)*CE,[X,Y]=pr(x,z);if(X<30||X>M.w-30||Y>1000||((x-8.2)/1.85)**2+((z-2.3)/1.6)**2<1||mu.some(b=>x>b[0]-.2&&x<b[2]+.2&&z>b[1]-.2&&z<b[3]+.2))rejilla[j*RW+i]=1}return rejilla};
const cerca=(x,z)=>{if(libre(x,z))return[x,z];let b=null,d=99;for(let j=0;j<RH;j++)for(let i=0;i<RW;i++)if(!rejilla[j*RW+i]){const X=RX+(i+.5)*CE,Z=RZ+(j+.5)*CE,e=Math.hypot(X-x,Z-z);if(e<d){d=e;b=[X,Z]}}return b};
const recto=(a,b)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.1);for(let i=1;i<n;i++)if(!libre(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n))return false;return true};
const busca=(x,z)=>{rej();const f=cerca(x,z),o=cerca(gato.x,gato.z),I=p=>Math.floor((p[1]-RZ)/CE)*RW+Math.floor((p[0]-RX)/CE),a=I(o),b=I(f),g=new Map([[a,0]]),de=new Map(),ab=[[0,a]],fx=b%RW,fz=b/RW|0,hech=new Set();
 while(ab.length){let m=0;for(let i=1;i<ab.length;i++)if(ab[i][0]<ab[m][0])m=i;const n=ab.splice(m,1)[0][1];if(n===b)break;if(hech.has(n))continue;hech.add(n);const x0=n%RW,z0=n/RW|0;
  for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){if(!i&&!j)continue;const X=x0+i,Z=z0+j,k=Z*RW+X;if(X<0||Z<0||X>=RW||Z>=RH||rejilla[k]||(i&&j&&(rejilla[z0*RW+X]||rejilla[Z*RW+x0])))continue;const c=g.get(n)+(i&&j?1.414:1);if(c<(g.get(k)??1e9)){g.set(k,c);de.set(k,n);ab.push([c+Math.hypot(X-fx,Z-fz),k])}}}
 if(!g.has(b))return[];const r=[f];for(let n=de.get(b);n!=null&&n!==a;n=de.get(n))r.unshift([RX+(n%RW+.5)*CE,RZ+((n/RW|0)+.5)*CE]);
 const l=[];let p=[gato.x,gato.z],i=0;while(i<r.length){let k=r.length-1;while(k>i&&!recto(p,r[k]))k--;l.push(p=r[k]);i=k+1}return l};
const ve=(x,z,prisa,luego)=>{if(gato.siesta)return;gato.ruta=busca(x,z);if(!gato.ruta.length&&adornos.length&&Math.hypot(x-gato.x,z-gato.z)>.8){rejilla=haceRejilla(1);gato.ruta=busca(x,z);rejilla=null}gato.prisa=prisa;gato.luego=luego;gato.duerme=0;gato.quieto=0;gato.ocio=azar(7,14);if(!gato.ruta.length&&luego){gato.luego=null;luego()}};
const acude=i=>{if(i<0){const[x,z]={'-1':[2.2,-3.7],'-2':[-5.4,-.8],'-3':[10.9,11.4],'-4':[6.8,12]}[i];if(gato.va!==i&&Math.hypot(gato.x-x,gato.z-z)>.7){gato.va=i;ve(x,z,1,()=>gato.va=-9)}return}const h=huertos[i],x=h.x+.1,z=i<3?-2.95:2.95;if(Math.hypot(gato.x-x,gato.z-z)>.7&&gato.va!==i){gato.va=i;ve(x,z,1,()=>gato.va=-9)}};
const RINCON=[[-.2,-4.1],[-3.4,-4.3],[4.9,2.6],[6.0,2.9],[-4.9,1],[1.4,-3.9],[-5.1,3.4],[1.4,3.4],[2,5.3]];
// Quien espera en la verja y los avisos que flotan sobre las cosas
const ponVisita=g=>{if(visita){visita.c.destroy({children:true});visita=null}if(!g)return;const src=PIXI.Texture.from(Gatos.hoja(g),true).source;src.scaleMode='nearest';const T=[4,5,6,7].map(i=>new PIXI.Texture({source:src,frame:new PIXI.Rectangle(i*44,0,44,54)})),c=new PIXI.Container(),[X,Y]=pr(-5.1,5.7);c.addChild(new PIXI.Graphics().ellipse(0,0,17,6).fill({color:0x1a0c28,alpha:.3}));const s=pon(T[0],0,4,0,0,c,{ax:.5,ay:1}),e=ESC*(Gatos.RAZA[g.de]?.tam||1);s.scale.set(e);c.position.set(X,Y);c.zIndex=altura(-5.1,5.7);capa.addChild(c);visita={c,s,T,e,X,Y,salto:9,feliz:0}};
const EXCL=Gatos.sobre(Gatos.lienzo(13,16),()=>layer(()=>{R(3,1,7,9,'#ffd23f');R(5,2,3,7,'#ffd23f');R(5,2,3,5,'#8a0f38');R(5,8,3,1,'#8a0f38');P([[4,10],[9,10],[6,14]],'#ffd23f')},'#0b0722',13,16));
const SOBRE={tablon:[3.4,4.9,2.5],queseria:[3.55,-5.95,3],gallinero:[-7.2,-1.6,2.3],pozo:[-.1,-5.3,2],buzon:[-3.4,5.75,1.8],feria:[.1,4.55,2.6],cocina:[4,11.2,3],mina:[8.6,10,2.2],colmena:[12.7,9.9,2],verja:[-5.1,5.7,2.7],furgo:[2.3,6.9,2.3]};
const avisa=(n,si)=>{if(!!avisos[n]===!!si)return;if(!si){avisos[n].destroy();delete avisos[n];return}const[x,z,y]=SOBRE[n],[X,Y]=pr(x,z,y);avisos[n]=pon(nitida(EXCL),X,Y,0,0,polvo,{ax:.5,ay:1});avisos[n].scale.set(2);avisos[n].y0=Y};
// La furgoneta sale carretera abajo y vuelve por arriba
const pasoFurgo=dt=>{if(!viaje)return;viaje.t+=dt;const p=viaje.p,t=viaje.t;let d;if(t<.5)d=-.15*Math.sin(t/.5*3.14);else if(t<2.4)d=ease(lim((t-.5)/1.9))*(t-.5)/1.9*13;else if(t<4.4)d=-15;else if(t<6.4)d=-15*(1-ease((t-4.4)/2)**.8);else d=0;
 p.c.x=p.x+p.w/2+d*s2*M.u;p.c.y=p.y+p.h+d*s2*M.sf*M.u-(d?Math.abs(Math.sin(t*16))*1.2:0);let k=-1;const b=[p.b[0]+d,p.b[1],p.b[2]+d,p.b[3]];orden.forEach((e,i)=>{if(e!==p&&detras(e.b,b))k=i});p.c.zIndex=k*10+6;
 if(d&&t<2.4&&Math.random()<dt*14){const s=pon(mancha('240,232,255'),p.c.x-44,p.c.y-34,14,14,polvo,{c:1,a:.4});parti.push({s,x:s.x,y:s.y,vx:-14,vy:-10,g:0,t:0,d:.8,crece:1,a:.4})}
 if(t>=6.4){ordena();p.c.position.set(p.x+p.w/2,p.y+p.h);viaje=null;p.bota=0}};
const pasoGato=dt=>{const g=gato;let v=g.vista??0;
 if(g.ruta.length){const[x,z]=g.ruta[0],dx=x-g.x,dz=z-g.z,d=Math.hypot(dx,dz),p=(g.prisa?5.2:2.1)*dt;if(d<=p){g.x=x;g.z=z;g.ruta.shift();if(!g.ruta.length){v=0;const f=g.luego;g.luego=null;f?.()}}else{g.x+=dx/d*p;g.z+=dz/d*p;const sx=dx-dz,sy=(dx+dz)*M.sf;v=Math.abs(sx)>Math.abs(sy)*.9?(sx>0?2:3):sy>0?0:1}const an=g.and;g.and+=dt*(g.prisa?13:7);if((an|0)!==(g.and|0)&&(g.and|0)%2)Sonido.paso((g.and|0)%4>1)}
 else{g.and=0;g.quieto+=dt;g.ocio-=dt;if(g.ocio<0&&!g.duerme){g.ocio=azar(8,16);if(g.quieto>38||g.siesta)g.duerme=1;else{const m=adornos.filter(a=>a.q.gusta),a=m.length&&Math.random()<.4?m[Math.random()*m.length|0]:null,r=a?[a.d.x+.1,a.d.z+a.q.r+.35]:RINCON[Math.random()*RINCON.length|0];ve(...r,0);g.quieto=0;if(a)g.luego=()=>{if(a.c.destroyed)return;a.bota=0;g.salto=0;g.feliz=2;J.usa(a.d)};else if(Math.random()<.3)g.luego=()=>J.dice()}}v=0}
 g.vista=v;g.feliz=Math.max(0,g.feliz-dt);g.salto+=dt;g.ciego-=dt;if(g.ciego<-.13)g.ciego=azar(2,5);
 const f=g.ruta.length?(g.and|0)%4:g.duerme?6:g.feliz>0?7:g.ciego<0?6:Math.sin(t*2.2)>0?4:5;g.s.texture=g.T[v][f];
 const[X,Y]=pr(g.x,g.z),k=g.salto,b=k<.4?Math.sin(k/.4*3.14)*16:0,ap=k<.8&&!suave.matches?Math.sin(k*16)*Math.exp(-k*6)*.12:0,re=g.duerme?Math.sin(t*1.8)*.02:0;g.s.y=4-b;g.s.scale.set(g.e*(1+ap),g.e*(1-ap+re));
 g.c.position.set(X,Y);g.c.zIndex=altura(g.x,g.z);g.s.tint=tinte(X,Y);
 if(g.duerme&&!suave.matches&&Math.random()<dt*.8){const s=new PIXI.Text({text:'z',style:{fontFamily:'Jersey 10',fontSize:28,fill:0xefe8ff,stroke:{color:0x0b0722,width:4}},resolution:2});s.position.set(X+14,Y-60);polvo.addChild(s);parti.push({s,x:s.x,y:s.y,vx:8,vy:-16,g:0,t:0,d:1.6})}};

/* ---- lo de cada día: huellas, el pez que asoma y el buzón ---- */
let pasos_=[],hueDe=-1,pezS=null,buz=null,buzC=null,feS=null,feC=null;
const HU=(()=>{let c;return()=>c||=nitida(Gatos.sobre(Gatos.lienzo(12,12),()=>{const k=NIEVE?'#7a8cc8':'#3a1c30';E(6,8,3,2.4,k);for(const[x,y]of[[2,5],[5,3],[8,3],[10,5]])E(x,y,1.2,1.4,k)}))})();
// Van de un huerto a la puerta de casa, por donde se puede pisar
const huellas=i=>{if(i===hueDe&&(i<0||pasos_.length))return;hueDe=i;for(const h of pasos_)h.s.destroy();pasos_=[];if(i<0)return;const o=[gato.x,gato.z],h=huertos[i],a=[h.x,i<3?-2.95:2.95];[gato.x,gato.z]=a;const r=[a,...busca(-3.4,-4.2)];[gato.x,gato.z]=o;let n=0,q=0;for(let k=1;k<r.length;k++){const[x0,z0]=r[k-1],[x1,z1]=r[k],L=Math.hypot(x1-x0,z1-z0),ux=(x1-x0)/(L||1),uz=(z1-z0)/(L||1);for(;q<L;q+=.42){const l=n++%2?.11:-.11,[X,Y]=pr(x0+ux*q-uz*l,z0+uz*q+ux*l),s=pon(HU(),X,Y,0,0,llano,{c:1,a:.8});s.scale.set(1.25,1);s.rotation=Math.atan2((ux+uz)*M.sf,ux-uz)+1.571;pasos_.push({s,X,Y})}q-=L}};
const asoma=c=>{if(!c||pezS)return;pezS=pon(nitida(c),M.estanque[0]-26,M.estanque[1]+16,0,0,agua,{ax:.5,ay:.75});pezS.scale.set(1.2)};
const buzon=c=>{if(!c||c===buzC)return;buzC=c;if(!buz){const[X,Y]=pr(-3.4,5.75),q=new PIXI.Container();q.position.set(X,Y);q.zIndex=altura(-3.4,5.75);q.addChild(new PIXI.Graphics().ellipse(0,0,13,5).fill({color:0x1a0c28,alpha:.28}));const s=pon(nitida(c),0,3,0,0,q,{ax:.5,ay:1});s.scale.set(1.3);capa.addChild(q);buz={c:q,s,X,Y,bota:9};rejilla=base=null}buz.s.texture=nitida(c)};

// La carpa de la feria, o su cartel el resto de la semana
const FE=[.1,4.55],feria=c=>{if(c===feC)return;feC=c;if(feS)feS.c.destroy({children:true});const[X,Y]=pr(...FE),g=c.width>50,q=new PIXI.Container();q.position.set(X,Y);q.zIndex=altura(...FE);q.addChild(new PIXI.Graphics().ellipse(g?6:2,-2,g?44:15,g?13:5).fill({color:0x1a0c28,alpha:.28}));const s=pon(nitida(c),0,4,0,0,q,{ax:.5,ay:1});s.scale.set(g?1.12:1.25);capa.addChild(q);feS={c:q,s,X,Y,w:c.width*.5,h:c.height*1.12,bota:0,g};rejilla=base=null};

/* ---- la lluvia ---- */
const PARA=Gatos.sobre(Gatos.lienzo(40,36),()=>layer(()=>{R(19,12,2,22,'#9a5c30');R(15,32,5,2,'#9a5c30');E(20,14,18,12,'#e8305a');R(0,15,40,12,'rgba(0,0,0,0)');T.clearRect(0,15,40,21);R(19,14,2,20,'#c08a4c');P([[11,15],[14,4],[20,2],[26,4],[29,15]],'#ff7a98');for(const x of[5,14,25,35])E(x,15,4.4,2,'#c02048');R(19,0,2,3,'#ffd23f')},'#0b0722',40,36));
let moja=false,gris=0,gotas=[],para=null;
const pasoLluvia=dt=>{const w=app.screen.width,h=app.screen.height,q=suave.matches;gris+=((moja?1:0)-gris)*Math.min(1,dt*1.2);if(Math.abs(gris-(moja?1:0))<.01)gris=moja?1:0;const c=mez(0xffffff,NIEVE?0xd4dcf4:0xa8b8dc,gris*(luz>1?.5:1));if(mundo.tint!==c)mundo.tint=c;
 if(moja&&!gotas.length)for(let i=0;i<(q?14:NIEVE?70:64);i++){const s=pon(PIXI.Texture.WHITE,0,0,...(NIEVE?[4,4]:[2,16]),aire,{c:1,a:NIEVE?.95:.55});s.tint=NIEVE?0xffffff:0xc8e4ff;if(!NIEVE)s.rotation=.16;gotas.push({s,x:Math.random()*1.1,y:Math.random(),v:azar(.8,1.2),f:azar(0,6)})}
 if(!moja&&gris===0&&gotas.length){for(const g of gotas)g.s.destroy();gotas=[]}
 for(const g of gotas){g.y+=dt*g.v*(NIEVE?.32:1.5);g.x-=dt*g.v*(NIEVE?.1:.24);if(g.y>1.02){g.y=-.03;g.x=Math.random()*1.2}g.s.position.set(g.x*w+(NIEVE?Math.sin(t*2+g.f)*8:0),g.y*h);g.s.alpha=gris*(NIEVE?.95:.55)}
 // salpicaduras en el suelo y anillos en el estanque
 if(moja&&!NIEVE&&!q&&Math.random()<dt*26){const[X,Y]=aMapa(Math.random()*w,Math.random()*h),s=pon(PIXI.Texture.WHITE,X,Y,5,2,polvo,{c:1,a:.6});s.tint=0xd8f0ff;parti.push({s,x:X,y:Y,vx:0,vy:-10,g:60,t:0,d:.22,a:.6})}
 if(moja&&!para){para=pon(nitida(PARA),0,-40,0,0,gato.c,{ax:.5,ay:1});para.scale.set(ESC)}if(!moja&&para){para.destroy();para=null}
 if(para){para.y=gato.s.y-34;para.x=14;para.tint=gato.s.tint;para.rotation=.08+Math.sin(t*2)*.03;para.visible=!gato.siesta}};

/* ---- cada fotograma ---- */
let pideLuz=0;
function paso(dt){t+=dt;hilos.clear();
 if((pideLuz-=dt)<0){pideLuz=4;const n=J.fuerzaLuz??horaLuz();if(Math.abs(n-luz)>.002){luz=n;ilumina()}const m=C.lluvia();if(m!==moja){moja=m;J.llueve(m)}}
 if(!dedos.size&&(Math.abs(vel[0])+Math.abs(vel[1])>4)){cam.x-=vel[0]*dt/cam.z;cam.y-=vel[1]*dt/cam.z;const k=Math.exp(-dt*5);vel[0]*=k;vel[1]*=k;encuadra()}
 if(ir){const k=Math.min(1,dt*7);cam.x+=(ir[0]-cam.x)*k;cam.y+=(ir[1]-cam.y)*k;encuadra();if(Math.hypot(ir[0]-cam.x,ir[1]-cam.y)<2||(ir[2]-=dt)<0)ir=null}
 const q=suave.matches;
 for(const h of huertos){const d=J.S.huertos[h.i]||VACIO;if(d.c&&h.c0===d.c){const f=fase(d);if(f!==h.f){pintaHuerto(h.i,'crece');if(f===2)J.madura(h.i)}}
  for(const p of h.pl){p.sale+=dt;const e=p.sale<0?0:p.sale<.32&&!q?1+Math.sin(p.sale/.32*3.14)*.25-(1-p.sale/.32)*.6:1,m=h.f===2&&!q?Math.sin(t*2.6+p.f)*.045:0;const z=p.giga?4.4:p.x?ESC*1.15:ESC;p.s.scale.set(z*(2-e||1)*(e?1:0),z*e);p.s.rotation=m;p.som.alpha=e?1:0}
  if(h.f===2&&h.pl.length&&!q&&Math.random()<dt*1.6){const p=h.pl[Math.random()*h.pl.length|0],s=pon(PIXI.Texture.WHITE,p.X+azar(-10,10),p.Y-azar(8,34),3,3,polvo,{c:1});s.tint=p.x?[0xff8fb4,0x4fe3ec,0xffd23f][Math.random()*3|0]:0xfff6c0;parti.push({s,x:s.x,y:s.y,vx:0,vy:-14,g:0,t:0,d:.6})}}
 vuelos=vuelos.filter(v=>vuela(v,dt));
 // Nieve, pétalos u hojas que caen por delante, a lo ancho de la pantalla
 {const w=app.screen.width,h=app.screen.height;for(const c of cae){c.y+=dt*c.v*(NIEVE?.055:.045);c.x+=dt*(Math.sin(t*c.v+c.f)*.035+.008);if(c.y>1.02){c.y=-.02;c.x=Math.random()}if(c.x>1.02)c.x=-.02;if(c.x<-.02)c.x=1.02;c.s.position.set(c.x*w,c.y*h);if(!NIEVE)c.s.rotation=Math.sin(t*2*c.v+c.f)*1.2;c.s.alpha=(NIEVE?.95:.9)-lim(luz-1)*.3}}
 const ng=lim(luz-.6,0,1.4)/1.4;for(const f of focos)f.s.alpha=ng*(f.farol?.55:.8)*(q?1:.9+.1*Math.sin(t*3+f.f)+(f.farol?0:.15*Math.sin(t*1.7+f.f*3)))*(apaga>0?Math.random()*.5:1);apaga=Math.max(0,apaga-dt);
 for(const b of bichos){if(b.k==='agua'){b.s.alpha=.35+.35*Math.sin(t*1.4+b.f)}
  else if(b.k==='abeja'){const[X,Y]=pr(12.7,9.9,1),u=t*b.v+b.f;b.s.position.set(X+Math.sin(u*1.3)*46+Math.sin(u*5)*5,Y+Math.sin(u*2.1)*24+Math.cos(u*7)*4);b.s.tint=(u*12|0)%2?0xffc42c:0x4a2c10;b.s.alpha=luz>1.5?0:1}
  else if(b.k==='mari'){const a=lim(1.2-luz*1.4);b.s.visible=a>0;if(!a)continue;b.a+=azar(-3,3)*dt;b.x+=Math.cos(b.a)*26*dt;b.y+=Math.sin(b.a)*16*dt+Math.sin(t*7+b.f)*.3;if(b.x<90||b.x>670||b.y<330||b.y>820)b.a=Math.atan2(560-b.y,380-b.x);b.s.position.set(b.x,b.y);b.s.alpha=a;b.s.tint=[0xffffff,0xffd070,0xffa0d0][b.col];b.s.texture=nitida(MARI[(t*9+b.f|0)%2])}
  else{const a=lim(luz-1);b.s.visible=a>0;b.s.position.set(b.x+Math.sin(t*b.v+b.f)*22,b.y+Math.cos(t*b.v*.8+b.f)*12);b.s.alpha=a*Math.max(0,Math.sin(t*1.6+b.f*2))}}
 if(!q&&Math.random()<dt*1.5){const s=pon(mancha('240,232,255'),M.humo[0],M.humo[1],16,16,polvo,{c:1,a:.4});s.tint=tinte(...M.humo);parti.push({s,x:s.x,y:s.y,vx:azar(4,10),vy:-18,g:0,t:0,d:2.6,crece:1,a:.4})}
 if(cuece&&!q&&Math.random()<dt*3){const[X,Y]=pr(3.25,10.9,3.35),s=pon(mancha('240,232,255'),X,Y,16,16,polvo,{c:1,a:.5});s.tint=tinte(X,Y);parti.push({s,x:X,y:Y,vx:azar(4,10),vy:-20,g:0,t:0,d:2.4,crece:1,a:.5})}
 parti=parti.filter(p=>{p.t+=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.s.position.set(p.x,p.y);const k=p.t/p.d;p.s.alpha=(p.a||1)*(k<.6||p.crece?1-(p.crece?k:0):1-(k-.6)/.4);if(p.crece)p.s.width=p.s.height=16+k*22;if(p.suelo&&p.y>p.suelo){p.y=p.suelo;p.vy*=-.45;p.vx*=.7}if(k<1)return true;p.s.destroy();return false});
 for(const p of[...planos,...piezas])if(p.bota<.7){p.bota+=dt;const k=p.bota,a=Math.sin(k*22)*Math.exp(-k*6)*(q?0:.1);const u=p.vuelta?-1:1;p.c.scale.set((1+a)*u,1-a);if(p.bota>=.7)p.c.scale.set(u,1)}
 for(const a of animales)pasoAnimal(a,dt);for(const c in nidos)for(const p of nidos[c].l){p.t+=dt;const e=p.t<.35&&!q?1+Math.sin(p.t/.35*3.14)*.25-(1-p.t/.35)*.6:1;p.s.scale.set(2-e,e);if(pideLuz===4)p.sp.tint=tinte(p.X,p.Y)}
 for(const a of adornos){if(a.q.fps)a.s.texture=a.T[(t*a.q.fps|0)%a.T.length];if(a.bota<.7){a.bota+=dt;const k=Math.sin(a.bota*22)*Math.exp(-a.bota*6)*(q?0:.12);a.c.scale.set(1+k,1-k)}if(edi&&!fan)a.s.alpha=.75+.25*Math.sin(t*6);else a.s.alpha=1}
 if(fan)fan.a.c.pivot.y=q?0:4+Math.sin(t*5)*3;
 pasoFurgo(dt);for(const n in avisos){const a=avisos[n];a.y=a.y0-Math.abs(Math.sin(t*3))*5;a.visible=!(n==='furgo'&&viaje)}
 if(rombos)rombos.alpha=.55+.45*Math.sin(t*5);if(visita){const v=visita;v.salto+=dt;v.feliz-=dt;v.s.texture=v.T[v.feliz>0?3:Math.sin(t*.9)>.985?2:Math.sin(t*2.2+1)>0?0:1];v.s.y=4-(v.salto<.4?Math.sin(v.salto/.4*3.14)*16:0);v.s.tint=tinte(v.X,v.Y)}
 pasoGato(dt);pasoLluvia(dt);const[gx,gy]=aPant(gato.c.x,gato.c.y-84);J.globo(gx,gy);if(pezS){const k=Math.sin(t*.9);pezS.y=M.estanque[1]+16+(NIEVE?0:k*2.5);pezS.visible=NIEVE||Math.sin(t*.23)>-.75;pezS.tint=tinte(pezS.x,pezS.y)}if(buz){buz.s.tint=tinte(buz.X,buz.Y);buz.bota+=dt;const k=buz.bota<.7?Math.sin(buz.bota*22)*Math.exp(-buz.bota*6)*.12:0;buz.c.scale.set(1+k,1-k)}if(feS){feS.s.tint=tinte(feS.X,feS.Y);feS.bota+=dt;const k=feS.bota<.7?Math.sin(feS.bota*22)*Math.exp(-feS.bota*6)*.08:0;feS.c.scale.set(1+k,1-k)}for(const h of pasos_)h.s.alpha=.65+.25*Math.sin(t*3-h.X*.03);if(pato){pato.position.set(M.estanque[0]+Math.sin(t*.5)*30,M.estanque[1]+(NIEVE?0:Math.sin(t*2)*1.5));pato.scale.x=Math.cos(t*.5)>0?ESC:-ESC;pato.tint=tinte(pato.x,pato.y)}}
let cuece=false,cae=[],rombos=null,ir=null,pato=null,agua,apaga=0,fr=0;

/* ---- el dedo: sobre algo maduro cosecha; en cualquier otro sitio, mueve el mapa ---- */
const dedos=new Map();let modo='',ult=[0,0],ini=[0,0],hora=0,pin=0,movido=0;
const barre=(x0,y0,x1,y1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/8));for(let i=1;i<=n;i++){const[X,Y]=aMapa(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n);let p;while((p=planta(X,Y,21))&&recoge(p))acude(p.h.i)}};
const toques=el=>{const xy=e=>{const r=el.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};el.style.touchAction='none';
 el.addEventListener('pointerdown',e=>{const p=xy(e);try{el.setPointerCapture(e.pointerId)}catch{}dedos.set(e.pointerId,p);ir=null;vel=[0,0];J.toca?.();
  if(dedos.size===2){if(modo!=='cosecha'){modo='pinza';const[a,b]=[...dedos.values()];pin=Math.hypot(a[0]-b[0],a[1]-b[1])/cam.z}return}if(dedos.size>2)return;
  ini=ult=p;hora=performance.now();movido=0;const[X,Y]=aMapa(...p);if(fan&&Math.abs(X-fan.X)<Math.max(34,fan.a.w/2+8)&&Y<fan.Y+30&&Y>fan.Y-fan.a.h-16){modo='coloca';fan.dx=fan.X-X;fan.dy=fan.Y-Y;return}if(!fan&&!edi&&!J.pideSolar()&&planta(X,Y,27)){modo='cosecha';racha=0;const s=planta(X,Y,27);if(recoge(s))acude(s.h.i)}else modo='mapa'});
 el.addEventListener('pointermove',e=>{if(!dedos.has(e.pointerId))return;const p=xy(e),a=dedos.get(e.pointerId);dedos.set(e.pointerId,p);
  if(modo==='pinza'&&dedos.size>=2){const[u,v]=[...dedos.values()],mx=(u[0]+v[0])/2,my=(u[1]+v[1])/2,[X,Y]=aMapa(mx,my);cam.z=lim(Math.hypot(u[0]-v[0],u[1]-v[1])/pin,minZ(),2.2);cam.x=X-(mx-app.screen.width/2)/cam.z;cam.y=Y-(my-app.screen.height/2)/cam.z;encuadra();return}
  if(modo==='cosecha'){barre(...a,...p);return}
  if(modo==='coloca'){const[X,Y]=aMapa(...p);mueveFan(X+fan.dx,Y+fan.dy);return}
  if(modo==='mapa'){movido=Math.max(movido,Math.hypot(p[0]-ini[0],p[1]-ini[1]));if(movido<8)return;const n=performance.now(),dt=Math.max(8,n-hora)/1000;hora=n;const dx=p[0]-ult[0],dy=p[1]-ult[1];ult=p;cam.x-=dx/cam.z;cam.y-=dy/cam.z;vel=[vel[0]*.6+dx/dt*.4,vel[1]*.6+dy/dt*.4];encuadra()}});
 const fin=e=>{if(!dedos.has(e.pointerId))return;const p=xy(e);dedos.delete(e.pointerId);if(modo==='mapa'&&e.type==='pointerup'){if(movido<8)toca(...p);else if(performance.now()-hora>90)vel=[0,0]}else if(modo==='cosecha')J.suelta?.(racha);if(modo==='pinza'&&dedos.size)modo='nada';else if(!dedos.size)modo=''};
 el.addEventListener('pointerup',fin);el.addEventListener('pointercancel',fin);
 el.addEventListener('wheel',e=>{e.preventDefault();cam.z=lim(cam.z*(e.deltaY<0?1.1:.9),minZ(),2.2);encuadra()},{passive:false})};
const bota=n=>{const p=piezas.find(q=>q.n===n);p.bota=0;return p};
const toca=(x,y)=>{const[X,Y]=aMapa(x,y);
 if(fan){mueveFan(X,Y);return Sonido.toque()}if(edi){const a=tocaAdorno(X,Y,8);if(a)J.adorno(a.i);return}
 if(Math.abs(X-gato.c.x)<30&&Y<gato.c.y+6&&Y>gato.c.y-76){gato.feliz=gato.siesta?0:1.6;gato.salto=0;if(!gato.siesta){gato.duerme=0;gato.quieto=0}for(let i=0;i<3;i++)corazon(gato.c.x,gato.c.y-70-i*5);return J.mima()}
 if(visita&&Math.abs(X-visita.X)<32&&Y<visita.Y+8&&Y>visita.Y-90){visita.salto=0;return J.cosa('visita')}
 for(const a of animales)if(Math.abs(X-a.X)<17&&Y<a.Y+6&&Y>a.Y-30){a.salto=0;corazon(a.X,a.Y-26);return J.animal(a.k)}
 if(pezS&&Math.hypot(X-pezS.x,Y-pezS.y+4)<22)return J.cosa('pez');if(buz&&Math.abs(X-buz.X)<20&&Y<buz.Y+8&&Y>buz.Y-62){buz.bota=0;return J.cosa('buzon')}if(feS&&Math.abs(X-feS.X)<feS.w&&Y<feS.Y+6&&Y>feS.Y-feS.h){feS.bota=0;return J.cosa('feria')}if(pasos_.some(h=>Math.hypot(h.X-X,(h.Y-Y)*1.3)<17))return J.cosa('huella');
 {const a=tocaAdorno(X,Y);if(a){a.bota=0;return J.adorno(a.i)}}
 const i=enHuerto(X,Y,.05);if(i>=0&&!tapado(X,Y,huertos[i]))return i<J.S.huertos.length?J.huerto(i):J.solar(i);
 if(((X-M.estanque[0])/60)**2+((Y-M.estanque[1])/42)**2<1){for(let k=0;k<(NIEVE?3:10);k++)chispas(X,Y,[0xb8f4fa,0xffffff],1);return J.cosa('estanque')}
 for(const p of[...orden].reverse())if(p.n&&p.c.visible&&dentro(p,X,Y)){const n=p.n.replace(/\d$/,'');if(n==='guir'||n==='furgo'&&viaje)continue;bota(p.n);if(n==='arbol')hojas(p);if(n==='farol')apaga=.5;return J.cosa(n,p.n)}
 const[wx,wz]=inv(X,Y);chispas(X,Y,{primavera:[0x8fd86a,0xffc4dc],verano:[0xd4d266,0x7cae4c],otono:[0xe8602c,0xffb04a],invierno:[0xffffff,0xd0dcf8]}[TEM],4);ve(wx,wz,0)};
const dentro=(p,X,Y)=>{const f=['farol','venta'].includes(p.n.replace(/\d$/,''))?6:-6;return X>p.x-f&&X<p.x+p.w+f&&Y>p.y-f&&Y<p.y+p.h+f};
const tapado=(X,Y,h)=>orden.slice(orden.indexOf(h)+1).some(p=>p.n&&p.c.visible&&!/guir|farol|venta/.test(p.n)&&dentro(p,X,Y));
const hojas=p=>{const X=p.x+p.w/2,Y=p.y+p.h*.35;for(let i=0;i<9;i++){const s=pon(PIXI.Texture.WHITE,0,0,4,3,polvo,{c:1});s.tint=(p.n==='arbol1'?[0x3a9e58,NIEVE?0xffffff:0x5aa650]:{primavera:[0xf08cb4,0xffc4dc],verano:[0x54b45a,0x7cc860],otono:[0xe07030,0xffb04a],invierno:[0xffffff,0xd0dcf8]}[TEM])[i%2];parti.push({s,x:X+azar(-28,28),y:Y+azar(-16,16),vx:azar(-14,14),vy:azar(6,22),g:30,t:0,d:azar(.8,1.4)})}
 if(TEM==='verano'&&p.n!=='arbol1'&&++fr%3===0){const s=new PIXI.Graphics().circle(0,0,5).fill(0xff8a3a).stroke({width:1.5,color:0x0b0722});s.position.set(X,Y);polvo.addChild(s);parti.push({s,x:X+azar(-16,16),y:Y,vx:azar(-26,26),vy:0,g:420,t:0,d:2.2,suelo:p.y+p.h-3})}};

return{montar,huellas,asoma,buzon,feria,TEM,pr,pintaAdornos,
 // El adorno que se está colocando sigue al dedo; con null desaparece. i: el que se mueve, si ya estaba puesto
 fantasma(o){if(fan){fan.a.c.destroy({children:true});fan.r.destroy();fan=null}if(!o)return;const r=new PIXI.Graphics(),a=haceAdorno(o,polvo);polvo.addChildAt(r,0);fan={k:o.k,f:o.f?1:0,i:o.i??-1,a,r};pintaAdornos();if(o.i>=0){mueveFan(...pr(o.x,o.z));return}
  // sale en el sitio libre más cercano al centro de la pantalla
  const[cx,cy]=aMapa(app.screen.width/2,(app.screen.height-bajo)/2+30);let b=[cx,cy],m=1e9;for(let X=cx-170;X<=cx+170;X+=17)for(let Y=cy-190;Y<=cy+190;Y+=14){const e=Math.hypot(X-cx,Y-cy);if(e>=m)continue;const[x,z]=inv(X,Y).map(red);if(cabeAdorno(x,z,o.k,-1)){m=e;b=pr(x,z)}}mueveFan(...b)},
 fantasmaEn:()=>({x:+fan.x.toFixed(2),z:+fan.z.toFixed(2),f:fan.f,ok:fan.ok}),giraFantasma(){fan.f=fan.f?0:1;fan.a.s.scale.x*=-1},editando(v){edi=v},
 botaAdorno(d){const a=adornos.find(a=>a.d===d);if(!a)return;a.bota=0;for(let i=0;i<3;i++)chispas(a.X+azar(-16,16),a.Y-azar(0,20),[0xffd23f,0xffffff,0x7cdc70],7)},pintaHuerto,acude,corazon,horaLuz,sol,
 empieza(){viva=true;app.resize();encuadra();app.start()},para(){viva=false;app?.stop()},
 siembra(i){pintaHuerto(i,'sale');const h=huertos[i];chispas(h.X,h.Y-6,[0x80483c,0x9a6048],10);acude(i)},
 // Huerto bajo un punto de la pantalla, o -1
 huertoEn:(x,y)=>enHuerto(...aMapa(x,y),.1),
 mira(i){const h=huertos[i];ir=[h.X,h.Y+bajo/2/cam.z,1.2]},
 // Alto que tapan los mandos de abajo: deja arrastrar un poco más el mapa
 margen(v){bajo=v;if(app)encuadra()},
 visita:ponVisita,avisa,contenta(){if(visita){visita.feliz=3;visita.salto=0;for(let i=0;i<5;i++)corazon(visita.X,visita.Y-70-i*6)}},
 reparte(){const p=piezas.find(q=>q.n==='furgo');if(!viaje){viaje={p,t:0};return true}},
 // Un huerto recién comprado: tierra nueva y polvo
 // El gato se echa en la esquina de un huerto y no se mueve hasta que se le despierta
 siesta(i,ya){const h=huertos[i],x=h.x+.75,z=h.z+1.3,echa=()=>{gato.siesta=1;gato.duerme=1;gato.x=x;gato.z=z;gato.ruta=[]};gato.siesta=0;if(ya)echa();else{ve(h.x,i<3?-2.95:2.95,1,()=>{echa();gato.salto=0;J.dormido?.()})}},
 despierta(){gato.siesta=0;gato.duerme=0;gato.quieto=0;gato.salto=0;gato.feliz=1.5},
 // Rombos que laten sobre los huertos que se pueden elegir
 marcaHuertos(si){rombos?.destroy();rombos=null;if(!si)return;rombos=new PIXI.Graphics();for(const h of huertos)if(h.i<J.S.huertos.length)rombos.poly([[-1.2,-1.2],[1.2,-1.2],[1.2,1.2],[-1.2,1.2]].flatMap(([a,b])=>pr(h.x+a,h.z+b,.17))).fill({color:0xffd23f,alpha:.16}).stroke({width:4,color:0xffd23f});polvo.addChildAt(rombos,0)},
 cambiaGato(){para=null;const o=gato;gato=creaGato();Object.assign(gato,{x:o.x,z:o.z,siesta:o.siesta,duerme:o.duerme});o.c.destroy({children:true})},
 postal(){const v=[cam.x,cam.y,cam.z],w=560,h=460,c=document.createElement('canvas'),q=PIXI.RenderTexture.create({width:w,height:h,resolution:1}),p=[mundo.x,mundo.y];mundo.scale.set(.86);mundo.position.set(-46,-190);app.renderer.render({container:mundo,target:q,clear:true});const o=app.renderer.extract.canvas(q);c.width=w;c.height=h;c.getContext('2d').drawImage(o,0,0);q.destroy(true);mundo.scale.set(v[2]);mundo.position.set(...p);return c},
 gira(n){const p=piezas.find(q=>q.n===n);p.bota=0;p.c.scale.x*=-1;p.vuelta=!p.vuelta},
 tira(c){const p=piezas.find(q=>q.n==='pozo'),x=p.x+p.w/2-6,y=p.y+p.h*.45,s=pon(nitida(C.DIB[c].fruto),x,y-60,0,0,polvo,{c:1});s.scale.set(1.1);parti.push({s,x,y:y-70,vx:0,vy:-60,g:420,t:0,d:.75});this.lleva('pozo')},
 nido:pintaNido,animal:(k,i)=>ANIMAL[k][i][0],construye(k){obras();rejilla=base=null;this.lleva(NOMBRE[k]);const p=piezas.find(p=>p.n===NOMBRE[k]);p.bota=0;for(let i=0;i<5;i++)chispas(p.x+azar(0,p.w),p.y+azar(p.h*.4,p.h),[0xffe8c8,0xffd23f,0xffffff],9)},puebla,humea(v){cuece=v},
 estrena(i){solares();rejilla=base=null;const h=huertos[i];ir=[h.X,h.Y+bajo/2/cam.z,1.2];planos.find(p=>p.n==='tierra'+(i-3)).bota=0;for(let k=0;k<4;k++)chispas(h.X+azar(-40,40),h.Y+azar(-16,16),[0x80483c,0x9a6048,0xffd23f],8)},
 lleva(n){const[x,z]=SOBRE[n],[X,Y]=pr(x,z);ir=[X,Y-20+bajo/2/cam.z,1.2]},
 salePato(){if(pato)return;pato=pon(nitida(PATO),0,0,0,0,agua,{ax:.5,ay:.8});pato.scale.set(ESC)},
 enPantalla:(x,z,y)=>aPant(...pr(x,z,y)),relee(){solares();obras();base=null;pintaHuertos();pintaAdornos();pideLuz=0},
 get gato(){return gato},get luz(){return luz},get cam(){return cam},get animales(){return animales},get vuelos(){return vuelos.length},get sueltos(){return Object.values(nidos).flatMap(N=>N.l.map(p=>[p.nido,...aPant(p.X,p.Y-10)]))},get adornos(){return adornos.map(a=>[a.k,...aPant(a.X,a.Y-a.h/2)])},get plantas(){return huertos.flatMap(h=>h.f===2?h.pl.map(p=>[h.i,...aPant(p.X,p.Y-18)]):[])},
 // Para capturas: el tiempo avanza a mano
 _avanza(s,dt=1/60){mano=true;for(let k=0;k<s;k+=dt)paso(dt);app.render()},_suelta(){mano=false}}
})();

/* La partida: qué hay sembrado, la cesta, las semillas que se consiguen, los mandos y las ventanas. Todo se guarda antes de animarse. */
window.Campo=(()=>{
const $=i=>document.getElementById(i),D=$('dlg'),C=Cultivos,CL='campomiau1',raiz=document.documentElement;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]),mil=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.'),al=a=>a[Math.random()*a.length|0];
/* ---- partida guardada ---- */
const nueva=()=>({v:1,gato:{de:'mio',nombre:'',pelo:'#58b888',marca:'calcetines',ojos:'#ffd23f',lleva:{cab:'cordobes',cue:'panuelo'}},tiene:[],huertos:[{c:'ovillo',t:Date.now()-36e5,q:0},{c:'',t:0,q:0},{c:'',t:0,q:0}],cesta:{},total:0,big:0,alm:0,sems:{},rec:{},n:{},mis:{},tab:[],vis:{},q:{niv:0,t:0,cura:[]},g:{niv:0,t:0},ab:{niv:0,n:0,p:0},to:{niv:0},co:{niv:0,h:[]},alb:{},hall:{},pozo:{},siesta:null,tem:{},ador:[],desv:{},hue:{},sob:{},fer:{reg:[]},sec:{p:{}},visto:0,pasos:{},aj:{musica:true,sonido:true,vibra:true}});
// Lo que falte o venga mal se repone; lo que no se conoce se conserva
const lee=()=>{const b=nueva();let t;try{t=localStorage.getItem(CL);if(!t)return b;const s=JSON.parse(t);if(!s||typeof s!=='object')throw 0;
  const r={...b,...s,aj:{...b.aj,...s.aj},pasos:{...s.pasos},cesta:{...s.cesta},sems:{...s.sems},n:{...s.n},mis:{...s.mis},vis:{...s.vis},q:{...b.q,...s.q},g:{...b.g,...s.g},ab:{...b.ab,...s.ab},to:{...b.to,...s.to},co:{...b.co,...s.co,h:Array.isArray(s.co?.h)?s.co.h.filter(o=>C.PLATO[o?.c]):[]},alb:{...s.alb},hall:{...s.hall},pozo:{...s.pozo},siesta:s.siesta?.t?s.siesta:null,tem:{...s.tem},desv:{...s.desv},hue:{...s.hue},sob:{...s.sob},fer:{...s.fer,reg:Array.isArray(s.fer?.reg)?s.fer.reg:[]},sec:{...s.sec,p:{...s.sec?.p}},ador:Array.isArray(s.ador)?s.ador.filter(a=>a&&isFinite(a.x)&&isFinite(a.z)):[],tab:Array.isArray(s.tab)?s.tab:[],gato:s.gato?.de?s.gato:b.gato};
  r.huertos=(Array.isArray(s.huertos)&&s.huertos.length>=3?s.huertos:b.huertos).map(h=>C.CULTIVO[h?.c]&&(h.c!=='sobre'||Array.isArray(h.m)&&h.m.length===9&&h.m.every(c=>C.BIEN[c]))?{...h,t:Math.min(+h.t||0,Date.now()),q:+h.q||0,x:C.CRUCE[h.x?.k]?h.x:undefined}:{c:'',t:0,q:0});r.total=+s.total||0;r.big=Math.max(0,+s.big||0);r.alm=+s.alm||0;
  // Partidas de la 0.1.1: las semillas ya descubiertas se conservan y lo recogido cuenta
  if(!s.sems)for(const c of C.ORDEN)if(C.CULTIVO[c].pide&&r.total>=C.CULTIVO[c].pide)r.sems[c]=1;r.rec=s.rec?{...s.rec}:{...r.cesta};return r}
 catch{try{localStorage.setItem(CL+'-rota',t)}catch{}return b}};
const S=lee();const guarda=()=>{try{localStorage.setItem(CL,JSON.stringify(S))}catch{}};
const tiene=c=>C.CRUCE[c]?false:C.PLATO[c]?S.co.niv>0&&Object.keys(C.PLATO[c].de).every(tiene):C.PRODUCTO[c]?S[C.PRODUCTO[c].de].niv>0:C.CULTIVO[c].tem?C.CULTIVO[c].tem===C.temporada().k&&!!S.tem.id:!C.CULTIVO[c].pide||!!S.sems[c],hay=()=>Object.values(S.cesta).reduce((a,b)=>a+b,0),cabe=(n=S.alm)=>80+60*n+20*n*n;
const copia=(o,c)=>{c.width=o.width;c.height=o.height;c.getContext('2d').drawImage(o,0,0)};
const dib=(c,en)=>copia(C.DIB[c].fruto,en);

/* ---- marcadores ---- */
const DCES=Gatos.sobre(Gatos.lienzo(24,22),()=>layer(()=>{for(let i=0;i<40;i++){const a=3.14+i/39*3.14;R(11.5+Math.cos(a)*8,11+Math.sin(a)*9,2,2,'#9a5c30')}P([[2,9],[22,9],[19,20],[5,20]],'#c08a4c');R(2,9,20,3,'#ecc484');for(let y=13;y<20;y+=2)for(let x=5+(y%4?0:2);x<20;x+=4)R(x,y,2,1,'#8a5830')},'#0b0722',24,22));
const DAJ=Gatos.sobre(Gatos.lienzo(14,14),()=>{for(const[y,x]of[[2,8],[6,3],[10,7]]){R(1,y,12,2,'#fff');R(x,y-1,3,4,'#ffd23f')}});
const DALT=v=>Gatos.sobre(Gatos.lienzo(16,14),()=>{P([[1,5],[4,5],[8,1],[8,13],[4,9],[1,9]],'#fff');if(v){R(10,5,1,4,'#fff');R(12,3,1,8,'#fff')}else for(let i=0;i<5;i++){px(10+i,5+i,'#ff8fa8');px(14-i,5+i,'#ff8fa8')}});
const boton=(b,d,z=2)=>{const c=document.createElement('canvas');copia(d,c);c.style.cssText=`width:${d.width*z}px;height:${d.height*z}px`;b.replaceChildren(c)};
let enCesta=0;
const marcas=()=>{const n=Math.max(0,hay()-enCesta);$('hCes').querySelector('b').textContent=`${mil(n)}/${mil(cabe())}`;$('hCes').classList.toggle('llena',n>=cabe());window.Negocio?.marca()};
// Los bigotes ruedan hasta su valor allí donde se vean
let bigV=S.big,bigT=0;const saldo=()=>{clearInterval(bigT);const pinta=()=>document.querySelectorAll('[data-big]').forEach(e=>{e.textContent=`${mil(bigV)} ${bigV===1?'bigote':'bigotes'}`});const d=Math.max(1,Math.ceil(Math.abs(S.big-bigV)/14));bigT=setInterval(()=>{bigV+=Math.sign(S.big-bigV)*Math.min(d,Math.abs(S.big-bigV));pinta();if(bigV===S.big)clearInterval(bigT)},32);pinta()};
const cobra=n=>{S.big+=n;S.n.ganado=(S.n.ganado||0)+n;saldo();const b=$('hBig');b.classList.remove('bum');void b.offsetWidth;b.classList.add('bum')},paga=n=>{if(S.big<n)return false;S.big-=n;saldo();return true};
/* ---- semillas ---- */
let sel='ovillo',elige=-1;
const sacos=()=>{$('sacos').replaceChildren(...C.ORDEN.filter(c=>!(C.CULTIVO[c].tem||C.CULTIVO[c].luna||C.CULTIVO[c].oc)||tiene(c)).map(c=>{const b=document.createElement('button'),k=C.CULTIVO[c],si=tiene(c);b.className='saco'+(si?'':' no')+(c===sel&&si?' sel':'')+(si&&k.pide&&!S.pasos['vio-'+c]?' nuevo':'');b.dataset.c=c;b.setAttribute('aria-label',si?`${k.n}, ${C.falta(k.min*6e4)}`:'Semilla por descubrir');
 const q=document.createElement('canvas');dib(c,q);const s=document.createElement('small');s.textContent=si?C.falta(k.min*6e4):'¿?';b.append(q,s);arrastra(b,c,si);return b}));raiz.classList.toggle('filas',$('sacos').childElementCount>6);bandeja=null};
const vacios=()=>S.huertos.findIndex((h,i)=>!h.c);
let bandeja=null;const filas=()=>$('sacos').childElementCount>6?2:1;
const mandos=()=>{if(window.Adornos?.activo){bandeja=null;return}const v=vacios()>=0;if(v!==bandeja){bandeja=v;raiz.classList.toggle('siembra',v);Granja.margen(v?140+(filas()-1)*79:0)}pista()};
const siembra=(i,c)=>{const h=S.huertos[i];if(!h||h.c||!tiene(c))return false;S.huertos[i]={c,t:Date.now(),q:0};Rarezas.cruce(i);S.pasos.sembro=1;S.pasos['vio-'+c]=1;S.n.siembra=(S.n.siembra||0)+1;guarda();sel=c;elige=-1;Sonido.sembrar();Granja.siembra(i);luego();marcas();return true};
// Los sacos no se rehacen con una semilla en la mano: se perdería el gesto
let enMano=false;const luego=()=>setTimeout(()=>{if(!enMano){sacos();mandos()}},280);
const arrastra=(b,c,si)=>{let x0,y0,m=null,ult=null;const suelta=()=>{m?.remove();m=null;ult=null;if(enMano){enMano=false;luego()}};
 b.addEventListener('pointerdown',e=>{if(!si)return;x0=e.clientX;y0=e.clientY;ult=[x0,y0];try{b.setPointerCapture(e.pointerId)}catch{}});
 b.addEventListener('pointermove',e=>{if(!ult)return;if(!m&&Math.hypot(e.clientX-x0,e.clientY-y0)>7){m=document.createElement('canvas');dib(c,m);m.id='mano';document.body.append(m);enMano=true;Sonido.toque()}if(!m)return;m.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;
  const n=Math.max(1,Math.ceil(Math.hypot(e.clientX-ult[0],e.clientY-ult[1])/14));for(let k=1;k<=n;k++){const i=Granja.huertoEn(ult[0]+(e.clientX-ult[0])*k/n,ult[1]+(e.clientY-ult[1])*k/n);if(i>=0)siembra(i,c)}ult=[e.clientX,e.clientY]});
 b.addEventListener('pointercancel',suelta);
 b.addEventListener('pointerup',()=>{suelta()});
 // Sin arrastrar también vale: va al huerto que hayas tocado o al primero vacío
 b.addEventListener('click',e=>{if(!si){Sonido.no();return dice('Esa semilla la dan las misiones.')}if(e.detail&&Math.hypot(e.clientX-x0,e.clientY-y0)>7)return;const i=elige>=0?elige:vacios();if(i>=0){Granja.mira(i);siembra(i,c)}})};

/* ---- lo que dice el gato ---- */
let hasta=0;const G=$('globo');
const dice=(t,s=0)=>{if(!t)return;G.textContent=t;G.classList.remove('v');void G.offsetWidth;G.classList.add('v');hasta=performance.now()+(s||1400+t.length*55)};
const SUELTO=()=>{const n=Granja.luz>1.4;if(C.lluvia())return Vecinos.LLUVIA.suelto;return[...(n?['De noche se oye el casino. O es el pozo.','Alguien ha encendido los farolillos. No he sido yo.','Los grillos cobran por horas.']:['En la foto había un tractor.','Qué bien huele el campo. Demasiado.','En la foto no salía ese señor del traje.','He venido a descansar y mira.']),'Yo superviso.','Esto con una siesta se arregla.',...Vecinos.TEMP[Granja.TEM].suelto,...Vecinos.TEMP[Granja.TEM].suelto]};
const COSA={casa:['No abre nadie. Claro, vives tú.','Has llamado a tu propia puerta.','El tejado tiene goteras. Están incluidas.','La llave está debajo del felpudo. No hay felpudo.'],
 
 verja:['Por aquí viene la gente. Cuando viene.','La cerradura es de adorno. Como yo.'],valla:['La valla está para sentarse encima.','Separa la hierba de la hierba.'],
 get estanque(){return Granja.TEM==='invierno'?['Está helado. Yo no lo compruebo.','Hay algo debajo. Lleva gorro.','Se ve tu cara. Guapísima y fría.']:['Hay algo ahí abajo. Hace como que no.','El agua moja. Mal asunto.','Se ve tu cara. Guapísima.']},get arbol(){return Vecinos.TEMP[Granja.TEM].arbol},farol:['Ha parpadeado. O has sido tú.','Quien toca la bombilla, la cambia.'],
solarq:[''],solarg:['']};
const SUENA={casa:'puerta',estanque:'agua',arbol:'hojas',farol:'toc',verja:'puerta',valla:'toc',solarq:'toc',solarg:'toc'},va={};
const listo=[];
/* ---- lo que la granja pregunta y cuenta ---- */
let noCabe=0;
const juego={S,
 lleno(){if(hay()<cabe())return false;const y=performance.now();if(y>noCabe){noCabe=y+2500;Sonido.no();dice('No cabe más. Vende algo o amplía el almacén.')}return true},
 cosecha(i,n){const h=S.huertos[i],c=h.m?h.m[n]:h.x?.n===n?h.x.k:h.c;h.q|=1<<n;if(C.CRUCE[c])Rarezas.sale(c);S.cesta[c]=(S.cesta[c]||0)+1;S.rec[c]=(S.rec[c]||0)+1;S.total++;enCesta++;S.pasos.cosecho=1;Obrador.poliniza(1);const fin=h.q===(1<<C.CULTIVO[h.c].cabe)-1;if(fin)S.huertos[i]={c:'',t:0,q:0};guarda();
  if(fin){if(Math.random()<.4)dice(al(C.CULTIVO[h.c].frase));setTimeout(()=>enMano||mandos(),450)}return c},
 // Planta gigante: da el doble de golpe, aunque no quepa
 gigante(i){const h=S.huertos[i],c=h.c,n=C.CULTIVO[c].cabe*2;S.huertos[i]={c:'',t:0,q:0};S.cesta[c]=(S.cesta[c]||0)+n;S.rec[c]=(S.rec[c]||0)+n;S.total+=n;enCesta+=n;Obrador.poliniza(n);guarda();setTimeout(()=>enMano||mandos(),700);dice(al(['Esto no cabe en una foto.','He dormido encima. De nada.']));return n},
 // Leche, quesos y huevos: se cogen igual, con el dedo
 nido(c){if(!(Obrador.coge(c)||Corral.coge(c)))return false;S.cesta[c]=(S.cesta[c]||0)+1;S.rec[c]=(S.rec[c]||0)+1;S.total++;enCesta++;guarda();return true},
 llega(c,n,v){enCesta=Math.max(0,enCesta-(v||1));Sonido.cesta(n);marcas();const b=$('hCes');b.classList.remove('bum');void b.offsetWidth;b.classList.add('bum');if(!enCesta&&listo.length)setTimeout(regalo,350)},
 cesta(){const r=$('hCes').getBoundingClientRect();return[r.left+24,r.top+20]},
 madura(i){Sonido.listo();pista()},
 huerto(i){if(Rarezas.elige(i))return;const h=S.huertos[i];if(!h.c){elige=i;Sonido.toque();Granja.acude(i);return dice('Aquí cabe algo. Elige semilla.')}const k=C.CULTIVO[h.c];if(!C.maduro(h)){Sonido.brota();Granja.acude(i);dice(k.luna&&Granja.luz<1.5?`${k.n}: solo crecen de noche. Quedan ${C.falta(C.queda(h))}.`:`${k.n}: quedan ${C.falta(C.queda(h))}.`)}},
 mima(){S.n.mima=(S.n.mima||0)+1;Sonido.miau();Sonido.ronroneo(0,.45);if(S.siesta)return dice(al(['Cinco minutos más.','Estoy trabajando. Con los ojos cerrados.','Shh. Está saliendo algo.']));dice(al(['Vale. Un poco más.','Ahí. Justo ahí.','Estoy trabajando.','Con la otra mano también.','Prrr. No se lo cuentes a nadie.']))},
 adorno:i=>Adornos.toca(i),usa:a=>Adornos.usa(a),
 solar(i){Sonido.toc();Negocio.solar(i)},
 pideSolar:()=>Rarezas.eligiendo,
 animal(k){k==='topo'?Obrador.animal(k):Corral.animal(k)},
 cosa(n){if(Misterios.abre(n)||Feria.abre(n)||Rarezas.abre(n)||Negocio.abre(n))return;Sonido[SUENA[n]]();const l=COSA[n],k=va[n]=((va[n]??-1)+1);if(n==='estanque'&&k===6){Granja.salePato();S.pasos.pato=1;guarda();Sonido.pato(0,.3);return dice('Ha salido un pato de goma. No preguntes.')}dice(l[k%l.length])},
 dice:()=>!S.siesta&&!Adornos.activo&&performance.now()>hasta+4e3&&dice(al(SUELTO())),
 globo(x,y){if(!G.classList.contains('v'))return;if(performance.now()>hasta){G.classList.remove('v');return}const w=G.offsetWidth,W=innerWidth,l=Math.max(12,Math.min(W-w-12,x-w/2)),t=Math.max(78,y-G.offsetHeight-8);G.style.translate=`${Math.round(l)}px ${Math.round(t)}px`;G.style.setProperty('--dx',Math.max(-w/2+16,Math.min(w/2-16,x-l-w/2))+'px')},
 llueve(v){Sonido.llueve=v;if(v&&!S.siesta)dice(al(Vecinos.LLUVIA[Granja.TEM==='invierno'?'nieve':'agua']),3600)},
 luz(l){Sonido.noche=Math.max(0,l-1);fachada(l)},suelta(){pista()}
};
const pista=()=>{const p=$('pista');let t='';const H=S.huertos;if(window.Rarezas?.eligiendo)t='Toca el huerto donde echarse';else if(!S.pasos.cosecho)t='Pasa el dedo por los ovillos';else if(H.some(h=>C.maduro(h)))t='';else if(vacios()<0){const s=H.reduce((a,h)=>{const f=C.queda(h);return f<a[1]?[h.c,f]:a},['',1e15]);t=`${C.CULTIVO[s[0]].n} en ${C.falta(s[1])}`}if(p.textContent!==t)p.textContent=t};
const regalo=()=>{const c=listo.shift();if(!c)return;sacos();marcas();Sonido.semilla();const k=C.CULTIVO[c];ventana(`<h2 id="dt">¡Semilla nueva!</h2><ul class="cesta"><li><canvas id="rg"></canvas><div><b>${k.n}</b><p>${k.d}</p></div></li></ul><p style="margin-top:12px">Tardan ${C.falta(k.min*6e4)} en crecer.</p><button class="px oro mid" data-x>A sembrar</button>`);dib(c,$('rg'));sel=c;sacos()};

/* ---- ventanas ---- */
let job=0;
const ventana=(h,cl='')=>{job++;D.className=cl;D.innerHTML=`<button class="x" data-x aria-label="Cerrar">×</button>${h}`;D.scrollTop=0;if(!D.open)D.showModal();return job};
const cierra=()=>{job++;if(D.open)D.close()};
D.addEventListener('click',e=>{if(e.target===D||e.target.closest('[data-x]')){Sonido.cerrar();cierra()}});D.addEventListener('close',()=>{job++;D.className='';if(listo.length)setTimeout(regalo,250);window.Negocio?.cierra()});
const NOM={musica:'Música',sonido:'Sonido',vibra:'Vibración'};
const aplica=()=>{Sonido.si=S.aj.sonido;Sonido.musica=S.aj.musica;boton($('eSnd'),DALT(S.aj.sonido||S.aj.musica));$('eSnd').setAttribute('aria-pressed',S.aj.sonido||S.aj.musica)};
const ajustes=()=>{ventana(`<h2 id="dt">Ajustes</h2>${Object.keys(NOM).map(k=>`<button class="px${S.aj[k]?' verde':''}" data-k="${k}" aria-pressed="${S.aj[k]}">${NOM[k]}: ${S.aj[k]?'sí':'no'}</button>`).join('')}<button class="px" id="cgato">Cambiar de gato</button>${Gato.avisable()?`<button class="px${S.aj.aviso?' verde':''}" id="avi" aria-pressed="${!!S.aj.aviso}">Un aviso al día: ${S.aj.aviso?'sí':'no'}</button>`:''}<button class="px" id="sal">Volver a la entrada</button><p style="margin:18px 0 0">Campo Miau no tiene anuncios ni compras. Los bigotes y todo lo demás son de mentira.</p><p style="margin:8px 0 0;color:#b8a8f0">${API.version?`Versión ${esc(API.version)}`:'Versión de prueba'}</p>`);
 D.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;S.aj[k]=!S.aj[k];guarda();aplica();Sonido.toque();ajustes()});$('cgato').onclick=()=>{Sonido.toque();Gato.elige()};if($('avi'))$('avi').onclick=async()=>{await Gato.aviso();if(D.open)ajustes()};$('sal').onclick=()=>{Sonido.cerrar();cierra();entrada()}};

/* ---- entrada ---- */
const eC=$('eGato').querySelector('canvas');let eT=0,feliz=0;
const pintaE=()=>{eT++;const o=feliz>0?'feliz':eT%22===0?'cerrados':'';feliz=Math.max(0,feliz-1);Gatos.foto(S.gato,'f',0,o,Math.sin(eT*.8)*1.5,eC)};
// La foto de la verja llena la pantalla; el gato se coloca en el camino, a su misma escala
const colocaE=()=>{const W=innerWidth,H=innerHeight,k=Math.max(W/560,H/1040),y=(H-1040*k)*.36,w=44*4.6*k*1.02;$('eGato').style.cssText=`width:${w}px;height:${w*54/44}px;top:${y+700*k-w*54/44}px`};
const fachada=l=>{const a=l<1?[1,l,0]:[0,1,l-1];document.querySelectorAll('#verja i').forEach((e,i)=>e.style.opacity=a[i])};
let bucle=0,reloj=0;
const entrada=()=>{raiz.dataset.v='entrada';delete raiz.dataset.cruza;$('juego').inert=true;$('entrada').inert=false;Granja.para();clearInterval(reloj);bucle||=setInterval(pintaE,180);fachada(juego.fuerzaLuz??Granja.horaLuz())};
const entra=()=>{Sonido.entrar();Sonido.campo();raiz.dataset.cruza=1;setTimeout(()=>{raiz.dataset.v='granja';$('juego').inert=false;$('entrada').inert=true;clearInterval(bucle);bucle=0;Granja.relee();Granja.empieza();sacos();marcas();saldo();Negocio.entra();Rarezas.entra();bandeja=null;mandos();clearInterval(reloj);reloj=setInterval(()=>{pista();Negocio.tic();Rarezas.tic();Secreto.tic()},1e3);
  setTimeout(()=>{const n=S.huertos.filter(h=>C.maduro(h)).length;if(S.siesta)Rarezas.tic();else if(!S.pasos.llego){S.pasos.llego=1;guarda();dice('Esta no es la granja de la foto.',3600)}else if(n)dice(al(['Ha crecido todo sin ti. Como siempre.','Ya era hora. Esto está listo.','He estado vigilando. Con los ojos cerrados.']));else dice(al(['Has vuelto.','Todo en orden. Casi.','Hola. ¿Traes algo?']))},700)},420)};
$('eIn').onclick=()=>C.temporada().k!==TEM?location.reload():S.pasos.llego||S.pasos.gato?entra():Gato.comienzo(entra);$('eGato').onclick=()=>{feliz=8;pintaE();Sonido.miau();const g=$('eGato');g.classList.remove('salta');void g.offsetWidth;g.classList.add('salta')};
$('eSnd').onclick=()=>{const v=!(S.aj.sonido||S.aj.musica);S.aj.sonido=S.aj.musica=v;guarda();aplica();Sonido.toque()};
$('hAj').onclick=()=>{Sonido.toque();ajustes()};
Sonido.vibra=p=>{if(S.aj.vibra)try{navigator.vibrate?.(p)}catch{}};
addEventListener('resize',colocaE);
document.addEventListener('visibilitychange',()=>{const o=document.hidden;Sonido.pausa(o);guarda();Gato.programa(o);if(!o&&C.temporada().k!==TEM)return location.reload();if(raiz.dataset.v==='granja'){if(o)Granja.para();else{Granja.relee();Granja.empieza();mandos();Negocio.entra();Rarezas.entra()}}});

const API={S,pintaE,pista,mil,al,dib,copia,boton,dice,hay,cabe,tiene,cobra,paga,saldo,marcas,sacos,mandos,regala(c){S.sems[c]=1;listo.push(c);guarda();if(!D.open)setTimeout(regalo,300)},guarda,esc,ventana,cierra,juego,get job(){return job},version:'',
 // Botón Atrás: cierra la ventana, luego vuelve a la entrada y luego sale
 atras(){if(D.open){cierra();return true}if(Adornos.atras())return true;if(raiz.dataset.v==='granja'){entrada();return true}return false},
 // Para pruebas: adelanta el reloj de los cultivos
 _pasa(ms){for(const h of S.huertos)if(h.c)h.t-=ms;guarda()}};
const TEM=C.temporada().k;const u=new URLSearchParams(location.search).get('luz');if(u!==null)juego.fuerzaLuz=+u;
raiz.dataset.v='entrada';document.querySelectorAll('#verja i').forEach(e=>e.style.backgroundImage=`url(img/entrada-${TEM}-${e.dataset.l}.webp)`);raiz.style.setProperty('--dia',`url(img/entrada-${TEM}-dia.webp)`);raiz.style.setProperty('--tarde',`url(img/entrada-${TEM}-tarde.webp)`);raiz.style.setProperty('--noche',`url(img/entrada-${TEM}-noche.webp)`);boton($('hAj'),DAJ);copia(DCES,$('hCes').querySelector('canvas'));aplica();colocaE();pintaE();entrada();marcas();
API.lista=Promise.all([document.fonts.load('28px "Jersey 10"'),document.fonts.load('500 16px Figtree')]).then(()=>Granja.montar($('lienzo'),juego)).then(()=>{if(S.pasos.pato)Granja.salePato();$('eIn').disabled=false;sacos()}).catch(e=>{console.error(e);ventana('<h2 id="dt">La granja no abre</h2><p>Tu móvil no ha podido preparar los dibujos. Cierra la app y vuelve a abrirla. Tu partida está intacta.</p>')});
return API})();

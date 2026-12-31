/* Los animales trabajan: ratas queseras (leche y queso) y gallinas con su encargada (huevos). No pasan hambre ni enferman.
   S.q y S.g guardan el nivel y desde cuándo se cuenta lo producido, así que también trabajan con el juego cerrado. */
window.Corral=(()=>{
const A=Campo,{S,mil,al,dice}=A,C=Cultivos,V=Vecinos,$=i=>document.getElementById(i),D=$('dlg'),MIN=6e4;
const N=()=>Negocio,CURA=30*MIN,PIDE=3;
// Por nivel: minutos por pieza, cuántas esperan fuera, precio y quesos a la vez
const NIVEL={q:[null,{min:8,tope:8,p:400,cura:1},{min:6,tope:10,p:900,cura:2},{min:4,tope:12,p:2400,cura:3}],g:[null,{min:6,tope:8,p:900},{min:4.5,tope:10,p:1500},{min:3,tope:12,p:3200}]};
const hoy=()=>N().hoy(),fiesta=k=>!!S[k].doble;
const ritmo=k=>NIVEL[k][S[k].niv].min*MIN/(fiesta(k)?2:1);
const fuera=(k,ya=Date.now())=>{const e=S[k];if(!e.niv)return 0;if(e.t>ya)e.t=ya;return Math.min(NIVEL[k][e.niv].tope,Math.floor((ya-e.t)/ritmo(k)))};
// Cambiar el ritmo o coger una pieza conserva lo que ya había fuera
const ajusta=(k,f)=>{const ya=Date.now(),n=fuera(k,ya),r=ritmo(k),resto=n>=NIVEL[k][S[k].niv].tope?0:((ya-S[k].t)%r)/r;f();S[k].t=ya-(n+resto)*ritmo(k)};
const curados=()=>S.q.cura.filter(t=>t+CURA<=Date.now()).length;
const pinta=()=>{Granja.nido('leche',fuera('q'));Granja.nido('huevo',fuera('g'));Granja.nido('queso',Math.min(4,curados()))};
const coge=c=>{const ya=Date.now();if(c==='queso'){const i=S.q.cura.findIndex(t=>t+CURA<=ya);if(i<0)return false;S.q.cura.splice(i,1);return true}
 if(c!=='leche'&&c!=='huevo')return false;const k=c==='leche'?'q':'g',n=fuera(k,ya);if(!n)return false;const r=ritmo(k);S[k].t=n>=NIVEL[k][S[k].niv].tope?ya-(n-1)*r:S[k].t+r;return true};

/* ---- contratar ---- */
const TXT={q:['Las ratas queseras','Tres ratas con experiencia, contrato y delantal. La leche la ponen ellas. No preguntes cómo.','Contratarlas'],g:['El gallinero','Viene con dos gallinas y con Doña Clo, que ya ha dicho que el gallinero es suyo.','Abrirlo']};
const contrata=k=>{const p=NIVEL[k][1].p,f=p-S.big;N().abreV('obra'+k,`<h2 id="dt">${TXT[k][0]}</h2>${N().SALDO}<p>${TXT[k][1]}</p>${f>0?`<p class="falta">Te ${f===1?'falta':'faltan'} ${N().bg(f)}.</p>`:''}<button class="px oro mid" id="compra"${f>0?' disabled':''}>${TXT[k][2]}: ${N().bg(p)}</button>`);
 $('compra').onclick=()=>{if(!A.paga(p))return Sonido.no();S[k].niv=1;S[k].t=Date.now()-3*NIVEL[k][1].min*MIN;A.guarda();A.cierra();Sonido.obra();Granja.construye(k);setTimeout(()=>k==='q'?Sonido.chilla():Sonido.cloc(),700);dice(k==='q'?'Ya han pedido tres cosas.':'Doña Clo me ha dado una escoba.',3e3);dia();pinta();A.marcas()}};
const mejora=k=>{const n=NIVEL[k][S[k].niv+1];return n?`<h3>Ampliar</h3><p>${k==='q'?`Una rata más: leche cada ${txMin(n.min)} y hasta ${n.cura} quesos a la vez.`:`Una gallina más: un huevo cada ${txMin(n.min)}.`}</p><button class="px" id="sube"${S.big<n.p?' disabled':''}>Ampliar: ${N().bg(n.p)}</button>`:`<p class="pie">${k==='q'?'No caben más ratas. Ni más opiniones.':'No caben más gallinas. Doña Clo lo ha medido.'}</p>`};
const txMin=m=>m===4.5?'4 minutos y medio':`${m} minutos`;
const alSubir=(k,ver)=>{if($('sube'))$('sube').onclick=()=>{const p=NIVEL[k][S[k].niv+1].p;if(!A.paga(p))return Sonido.no();ajusta(k,()=>S[k].niv++);A.guarda();Sonido.obra();Granja.puebla();pinta();A.marcas();ver()}};

/* ---- lo de cada día ---- */
const posible=da=>Object.keys(da).every(c=>c==='big'||A.tiene(c));
const dia=()=>{const h=hoy();if(S.q.niv&&S.q.dia!==h){const l=V.PETICION.map((_,i)=>i).filter(i=>i!==S.q.pet&&posible(V.PETICION[i].da));S.q.dia=h;S.q.pet=al(l);S.q.hecho=0}
 if(S.g.niv&&S.g.dia!==h){const l=V.ORDEN.map((_,i)=>i).filter(i=>i!==S.g.ord);S.g.dia=h;S.g.ord=al(l);S.g.base=V.ORDEN[S.g.ord].n(S);S.g.hecho=0}A.guarda()};
const puede=da=>Object.entries(da).every(([c,n])=>c==='big'?S.big>=n:N().tengo(c)>=n);
const lleva=()=>{const o=V.ORDEN[S.g.ord];return o?Math.max(0,Math.min(o.de,o.n(S)-S.g.base)):0};
const cumple=()=>S.g.niv&&!S.g.hecho&&V.ORDEN[S.g.ord]&&lleva()>=V.ORDEN[S.g.ord].de;

/* ---- ventanas ---- */
const habla=(cl,t)=>`<div class="habla"><canvas id="${cl}"></canvas><p class="globo v">${t}</p></div>`;
const pon=(id,k,i=0)=>{const c=$(id),o=Granja.animal(k,i);c.width=o.width;c.height=o.height;c.getContext('2d').drawImage(o,0,0)};
let dicho='';
const queseria=()=>{dia();const q=S.q,p=V.PETICION[q.pet],n=NIVEL.q[q.niv],l=N().tengo('leche'),da=Object.entries(p.da).map(([c,k])=>c==='big'?N().bg(k):`${k} ${(k===1?C.BIEN[c].uno:C.BIEN[c].plu||C.BIEN[c].n).toLowerCase()}`).join(' y '),haciendo=q.cura.filter(t=>t+CURA>Date.now()),lib=n.cura-haciendo.length;
 N().abreV('queseria',`<h2 id="dt">La quesería</h2>${N().SALDO}${habla('rt',dicho||(q.hecho?'Hoy estamos contentas. Aprovecha.':p.t))}${q.hecho?`<p>Petición concedida: hoy dan <b>el doble</b> de leche.</p>`:`<button class="px verde" id="concede"${puede(p.da)?'':' disabled'}>${da?`Conceder: ${da}`:'Conceder'}</button><p class="chica">Si aceptas, hoy dan el doble de leche. Si no, no pasa nada.</p>`}
 <h3>Hacer queso</h3><p>${PIDE} leches y media hora. Tienes ${mil(l)} ${l===1?'leche':'leches'}.</p>${haciendo.map(t=>`<div class="cura"><canvas data-d="queso"></canvas><span class="bar"><i style="width:${Math.min(100,(Date.now()-t)/CURA*100)}%"></i></span><span data-cura="${t}">${C.falta(t+CURA-Date.now())}</span></div>`).join('')}<button class="px oro mid" id="cuaja"${lib>0&&l>=PIDE?'':' disabled'}>${lib>0?'Poner un queso':'Ya están ocupadas'}</button>${mejora('q')}`);N().pintaD();pon('rt','rata',q.pet%3);dicho='';
 if($('concede'))$('concede').onclick=()=>{if(!puede(p.da))return Sonido.no();for(const[c,k]of Object.entries(p.da))c==='big'?A.paga(k):S.cesta[c]-=k;ajusta('q',()=>S.q.doble=hoy());q.hecho=1;N().cuenta('concede');A.guarda();Sonido.chilla();Sonido.logro();dicho=al(V.RATA.si);pinta();A.marcas();queseria()};
 $('cuaja').onclick=()=>{if(N().tengo('leche')<PIDE||lib<=0)return Sonido.no();S.cesta.leche-=PIDE;q.cura.push(Date.now());A.guarda();Sonido.queso();dicho=al(['Marchando. Sin prisa, que es queso.','Esto se cura solo. Como tú.']);A.marcas();queseria()};alSubir('q',queseria)};
const gallinero=()=>{dia();const g=S.g,o=V.ORDEN[g.ord],n=NIVEL.g[g.niv],v=lleva(),pr=60+40*g.niv;
 N().abreV('gallinero',`<h2 id="dt">El gallinero</h2>${N().SALDO}${habla('rt',dicho||(g.hecho?'Por hoy no te mando más. Descansa. Es una orden.':o.t))}<ul class="cesta mis"><li><div><b>${o.q}</b><p>${g.hecho?'Hecho. Mañana habrá otra orden.':`Doña Clo paga ${N().bg(pr)}`}</p><span class="bar"><i style="width:${(g.hecho?1:v/o.de)*100}%"></i></span></div><strong>${g.hecho?o.de:v}/${o.de}</strong></li></ul>${g.hecho?'':`<button class="px oro mid" id="cumple"${v>=o.de?'':' disabled'}>${v>=o.de?'A sus órdenes, Doña Clo':'Todavía no'}</button>`}<p class="chica">Ponen un huevo cada ${txMin(n.min)}. Fuera caben ${n.tope}.</p>${mejora('g')}`);pon('rt','clo');dicho='';
 if($('cumple'))$('cumple').onclick=()=>{if(!cumple())return Sonido.no();g.hecho=1;N().cuenta('obedece');A.cobra(pr);A.guarda();Sonido.cloc();Sonido.cobra(pr,.3);dicho=al(V.CLO.bien);A.marcas();gallinero()};alSubir('g',gallinero)};
let nToca=0;
return{coge,pinta,
 animal(k){if(k==='rata'){Sonido.chilla();return dice(V.RATA.toca[nToca++%V.RATA.toca.length])}Sonido.cloc();const l=k==='clo'?V.CLO.clo:V.CLO.toca;dice(l[nToca++%l.length])},
 abre(n){if(n==='solarq'||n==='solarg'){Sonido.toc();contrata(n.slice(-1));return true}if(n==='queseria'){Sonido.puerta();queseria();return true}if(n==='gallinero'){Sonido.cloc();gallinero();return true}return false},
 marca(){Granja.avisa('queseria',S.q.niv>0&&!S.q.hecho&&S.q.dia===hoy());Granja.avisa('gallinero',!!cumple())},
 entra(){if(S.q.doble&&S.q.doble!==hoy()){ajusta('q',()=>delete S.q.doble)}dia();pinta()},
 tic(){if(S.q.dia&&S.q.dia!==hoy()||S.g.dia&&S.g.dia!==hoy())this.entra();pinta();D.querySelectorAll('[data-cura]').forEach(e=>{const f=+e.dataset.cura+CURA-Date.now();if(f<=0)return D.open&&queseria();e.textContent=C.falta(f);e.previousElementSibling.firstElementChild.style.width=(1-f/CURA)*100+'%'})}}
})();

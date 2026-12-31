/* Al otro lado del camino: colmenas (dan miel según lo que cosechas), topos mineros (se van de expedición) y la cocina de Octavia (recetas).
   S.ab, S.to y S.co guardan nivel y lo que tienen a medias. Los datos de platos y productos están en cultivos.js. */
window.Obrador=(()=>{
const A=Campo,{S,mil,al,dice}=A,C=Cultivos,V=Vecinos,$=i=>document.getElementById(i),D=$('dlg'),MIN=6e4,N=()=>Negocio;
const NIVEL={ab:[null,{p:1200,cada:12,tope:6},{p:1800,cada:9,tope:9},{p:4000,cada:6,tope:12}],to:[null,{p:2000,k:1},{p:3000,k:1.5},{p:6000,k:2}],co:[null,{p:1500,n:1},{p:2500,n:2},{p:5000,n:3}]};
const TXT={ab:['Las colmenas','Cuantas más cosas recoges, más miel hacen. Cobran en flores y no aceptan consejos.','Traerlas','Zumban en la menor. Yo no digo nada.'],to:['Los topos mineros','No ven nada, pero lo encuentran todo. Se van de expedición y vuelven con patatas y, a veces, una trufa.','Contratarlos','Han preguntado dónde está el suelo.'],co:['La cocina de Octavia','Octavia es una araña con ocho manos y muy poca paciencia. Convierte lo que cultivas en platos que valen mucho más.','Alquilarla','Ya huele a algo. Está cantando.']};
const tx=(c,n)=>`${n} ${(n===1?C.BIEN[c].uno:C.BIEN[c].plu||C.BIEN[c].n).toLowerCase()}`;

/* ---- construir y ampliar ---- */
const contrata=k=>{const p=NIVEL[k][1].p,f=p-S.big;N().abreV('obra'+k,`<h2 id="dt">${TXT[k][0]}</h2>${N().SALDO}<p>${TXT[k][1]}</p>${f>0?`<p class="falta">Te ${f===1?'falta':'faltan'} ${N().bg(f)}.</p>`:''}<button class="px oro mid" id="compra"${f>0?' disabled':''}>${TXT[k][2]}: ${N().bg(p)}</button>`);
 $('compra').onclick=()=>{if(!A.paga(p))return Sonido.no();S[k].niv=1;if(k==='ab')S.ab.n=2;A.guarda();A.cierra();Sonido.obra();Granja.construye(k);dice(TXT[k][3],3e3);pinta();A.marcas()}};
const MEJ={ab:n=>`Una caja más: un tarro cada ${n.cada} cosas que recojas y hasta ${n.tope} fuera.`,to:n=>`Un topo más: traen ${n.k===2?'el doble':'la mitad más'} que al principio.`,co:n=>`Otro fuego: ${n.n} platos a la vez.`},NOMAS={ab:'No caben más colmenas. Ni más zumbidos.',to:'No caben más topos. Se pisan.',co:'No caben más fuegos. A Octavia le sobra una mano.'};
const mejora=k=>{const n=NIVEL[k][S[k].niv+1];return n?`<h3>Ampliar</h3><p>${MEJ[k](n)}</p><button class="px" id="sube"${S.big<n.p?' disabled':''}>Ampliar: ${N().bg(n.p)}</button>`:`<p class="pie">${NOMAS[k]}</p>`};
const alSubir=(k,ver)=>{if($('sube'))$('sube').onclick=()=>{if(!A.paga(NIVEL[k][S[k].niv+1].p))return Sonido.no();S[k].niv++;A.guarda();Sonido.obra();Granja.puebla();pinta();A.marcas();ver()}};
const habla=t=>`<div class="habla"><canvas id="rt"></canvas><p class="globo v">${t}</p></div>`;
const pon=(k,i=0)=>A.copia(Granja.animal(k,i),$('rt'));
let dicho='';

/* ---- las colmenas ---- */
const poliniza=n=>{const e=S.ab;if(!e.niv)return;const q=NIVEL.ab[e.niv];if(e.n>=q.tope)return;e.p=(e.p||0)+n;while(e.p>=q.cada){e.p-=q.cada;e.n=(e.n||0)+1}if(e.n>=q.tope){e.n=q.tope;e.p=0}pinta()};
const colmena=()=>{const e=S.ab,q=NIVEL.ab[e.niv],lleno=e.n>=q.tope;N().abreV('colmena',`<h2 id="dt">Las colmenas</h2>${N().SALDO}${habla(dicho||al(V.ABEJA))}<ul class="cesta mis"><li><div><b>${lleno?'No cabe más miel':'El próximo tarro'}</b><p>${lleno?'Recoge la que hay fuera.':`Sale al recoger ${q.cada-(e.p||0)===1?'una cosa':`${q.cada-(e.p||0)} cosas`} de los huertos.`}</p><span class="bar"><i style="width:${lleno?100:(e.p||0)/q.cada*100}%"></i></span></div><strong>${e.n||0}/${q.tope}</strong></li></ul>${mejora('ab')}`);pon('abeja');dicho='';alSubir('ab',colmena)};

/* ---- los topos ---- */
const VIAJE=[['Corto',20,[4,6],0],['Largo',120,[10,14],.5],['Hasta mañana',480,[22,28],1]];
const fuera=()=>S.to.fin>Date.now(),vuelven=()=>{const e=S.to;if(!e.fin||fuera())return;const[,,[a,b],pr]=VIAJE[e.v]||VIAJE[0],k=NIVEL.to[e.niv].k;e.fin=0;e.pat=(e.pat||0)+Math.round((a+Math.random()*(b-a))*k);let t=0;for(let i=0;i<Math.round(k*(e.v===2?1.6:1));i++)if(Math.random()<pr)t++;e.tru=(e.tru||0)+t;N().cuenta('mina');A.guarda();Granja.puebla();pinta();if(document.documentElement.dataset.v==='granja'){Sonido.toc();dice(t?'Han vuelto los topos. Huele a trufa.':al(V.TOPO.vuelven))}};
const mina=()=>{const e=S.to,hay=(e.pat||0)+(e.tru||0),k=NIVEL.to[e.niv].k;N().abreV('mina',`<h2 id="dt">Los topos</h2>${N().SALDO}${habla(dicho||al(fuera()?V.TOPO.fuera:V.TOPO.dentro))}${fuera()?`<div class="cura"><canvas data-d="patata"></canvas><span class="bar"><i id="mb"></i></span><span id="mt"></span></div><p class="chica">Vuelven solos, también con el juego cerrado.</p>`:hay?`<p>Han dejado cosas a la entrada. Recógelas y volverán a salir.</p>`:`<h3>¿Cuánto rato?</h3>${VIAJE.map(([n,m,[a,b],p],i)=>`<button class="px${i===1?' verde':''}" data-viaje="${i}">${n}: ${C.falta(m*MIN)}</button><p class="chica">Entre ${Math.round(a*k)} y ${Math.round(b*k)} patatas${p?p<1?' y quizá una trufa':' y trufa segura':''}.</p>`).join('')}`}${mejora('to')}`);N().pintaD();pon('topo');dicho='';reloj();
 D.querySelectorAll('[data-viaje]').forEach(b=>b.onclick=()=>{const v=+b.dataset.viaje;e.v=v;e.fin=Date.now()+VIAJE[v][1]*MIN;A.guarda();Sonido.pico();Granja.puebla();A.marcas();dicho='Allá vamos. ¿Por dónde es allá?';mina()});alSubir('to',mina)};
const reloj=()=>{if(!$('mt'))return;const f=S.to.fin-Date.now(),d=VIAJE[S.to.v][1]*MIN;$('mt').textContent=C.falta(Math.max(1,f));$('mb').style.width=Math.max(0,1-f/d)*100+'%'};

/* ---- la cocina ---- */
const P=C.PLATO,listo=o=>o.t+P[o.c].min*MIN<=Date.now(),puede=c=>Object.entries(P[c].de).every(([k,n])=>N().tengo(k)>=n);
// Se enseñan las recetas cuyos ingredientes ya conoces; las de otra temporada, solo si te queda género
const visible=c=>Object.keys(P[c].de).every(k=>A.tiene(k)||N().tengo(k)>0||S.rec[k]>0&&!C.CULTIVO[k]?.tem);
const cocina=()=>{const e=S.co,q=NIVEL.co[e.niv],l=Object.keys(P).filter(visible).sort((a,b)=>puede(b)-puede(a)),lib=q.n-e.h.length,otras=Object.keys(P).length-l.length;
 N().abreV('cocina',`<h2 id="dt">La cocina</h2>${N().SALDO}${habla(dicho||al(V.OCTAVIA.hola))}${e.h.map((o,i)=>{const k=listo(o);return`<div class="cura${k?' ya':''}"><canvas data-d="${o.c}"></canvas>${k?`<b>${P[o.c].n}</b><button class="px verde" data-saca="${i}">Recoger</button>`:`<span class="bar"><i data-pb="${i}"></i></span><span data-pt="${i}"></span>`}</div>`}).join('')}<p class="chica">${lib>0?lib===1?'Hay un fuego libre.':`Hay ${lib} fuegos libres.`:'Todos los fuegos están ocupados.'}</p>
 <h3>Recetas</h3><ul class="cesta receta">${l.map(c=>`<li><canvas data-d="${c}"></canvas><div><b>${P[c].n}</b><p>${P[c].d}</p><p class="ing">${Object.entries(P[c].de).map(([k,n])=>`<span class="${N().tengo(k)>=n?'si':''}"><canvas data-d="${k}"></canvas>${Math.min(N().tengo(k),n)}/${n}</span>`).join('')}</p></div><button class="px${puede(c)?' oro':''}" data-coc="${c}"${puede(c)&&lib>0?'':' disabled'}>${C.falta(P[c].min*MIN)} · vale ${mil(P[c].vale)}</button></li>`).join('')}</ul>${otras?`<p class="pie">${otras===1?'Queda una receta':`Quedan ${otras} recetas`} por conocer.</p>`:''}${mejora('co')}`);N().pintaD();pon('arana');dicho='';fuegos();
 D.querySelectorAll('[data-saca]').forEach(b=>b.onclick=()=>{const o=e.h[+b.dataset.saca];if(!o||!listo(o)||A.juego.lleno())return;e.h.splice(+b.dataset.saca,1);S.cesta[o.c]=N().tengo(o.c)+1;const pri=!S.rec[o.c];S.rec[o.c]=(S.rec[o.c]||0)+1;N().cuenta('cocina');A.guarda();Sonido.plato();dicho=pri?`${P[o.c].n}. Primer plato. Se me saltan los ojos. Los ocho.`:al(V.OCTAVIA.sale);A.marcas();cocina()});
 D.querySelectorAll('[data-coc]').forEach(b=>b.onclick=()=>{const c=b.dataset.coc;if(!puede(c)||e.h.length>=q.n)return Sonido.no();for(const[k,n]of Object.entries(P[c].de))S.cesta[k]-=n;e.h.push({c,t:Date.now()});A.guarda();Sonido.frie();dicho=al(V.OCTAVIA.va);A.marcas();cocina();D.scrollTo({top:0,behavior:'smooth'})});alSubir('co',cocina)};
const fuegos=()=>{let ya=false;S.co.h.forEach((o,i)=>{const t=D.querySelector(`[data-pt="${i}"]`);if(!t)return;const m=P[o.c].min*MIN,f=o.t+m-Date.now();if(f<=0)ya=true;t.textContent=C.falta(Math.max(1,f));D.querySelector(`[data-pb="${i}"]`).style.width=Math.min(100,(1-f/m)*100)+'%'});return ya};

const pinta=()=>{Granja.nido('miel',S.ab.niv?S.ab.n||0:0);Granja.nido('patata',S.to.pat||0);Granja.nido('trufa',S.to.tru||0);Granja.humea(S.co.h.some(o=>!listo(o)))};
const VER={colmena,mina,cocina},SOLAR={solarab:'ab',solarto:'to',solarco:'co'};let nToca=0;
return{poliniza,pinta,NIVEL,
 coge(c){const[k,q]={miel:['ab','n'],patata:['to','pat'],trufa:['to','tru']}[c]||[];if(!k||!S[k][q])return false;S[k][q]--;return true},
 animal(k){const l=k==='topo'?V.TOPO.toca:V.ABEJA;k==='topo'?Sonido.toc():Sonido.zumba();dice(l[nToca++%l.length])},
 abre(n){if(SOLAR[n]){Sonido.toc();contrata(SOLAR[n]);return true}if(VER[n]){n==='colmena'?Sonido.zumba():n==='mina'?Sonido.pico():Sonido.puerta();vuelven();VER[n]();return true}return false},
 marca(){Granja.avisa('cocina',S.co.niv>0&&S.co.h.some(listo));Granja.avisa('mina',S.to.niv>0&&!fuera()&&!(S.to.pat||S.to.tru))},
 entra(){for(const o of S.co.h)if(o.t>Date.now())o.t=Date.now();if(S.to.fin>Date.now()+481*MIN)S.to.fin=Date.now();vuelven();pinta()},
 tic(){vuelven();pinta();if(D.open){reloj();if(fuegos())cocina()}}}
})();

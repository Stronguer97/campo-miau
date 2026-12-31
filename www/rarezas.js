/* Lo que no hace ninguna otra granja: cruces, la siesta, el pozo, el espantapájaros, el álbum y la foto final. */
window.Rarezas=(()=>{
const A=Campo,{S,mil,al,dice}=A,C=Cultivos,V=Vecinos,$=i=>document.getElementById(i),D=$('dlg'),MIN=6e4,DUERME=20*MIN,N=()=>Negocio;
/* ---- cruces ---- */
// Al sembrar junto a otro cultivo que case, una de las plantas puede salir cruzada. El primero sale siempre
const vecinos=i=>[i%3?i-1:-1,i%3<2?i+1:-1,i-3,i+3].filter(j=>j>=0&&j<S.huertos.length);
const cruce=i=>{const h=S.huertos[i],l=vecinos(i).map(j=>C.cruza(h.c,S.huertos[j].c)).filter(Boolean);if(!l.length)return;const nuevos=l.filter(k=>!S.alb[k]),k=al(nuevos.length?nuevos:l);if(Object.keys(S.alb).length&&Math.random()>(nuevos.length?.5:.3))return;h.x={k,n:Math.random()*C.CULTIVO[h.c].cabe|0}};
let nuevo='';const sale=k=>{S.alb[k]=(S.alb[k]||0)+1;if(S.alb[k]===1){nuevo=k;setTimeout(enseña,1400)}};
const enseña=()=>{const k=nuevo;if(!k)return;if(D.open)return setTimeout(enseña,900);nuevo='';const q=C.CRUCE[k];Sonido.logro();A.ventana(`<h2 id="dt">¡Se han cruzado!</h2><div class="cerca"><canvas id="cz"></canvas></div><h3>${q.n}</h3><p>${q.d}</p><p>Vale ${N().bg(q.vale)}. Ya está en el álbum.</p><button class="px oro mid" data-x>Qué cosas</button>`);A.copia(C.DIB[k].maduro,$('cz'))};

/* ---- la siesta ---- */
let elig=false;
const TS={calcetin(){P([[9,3],[18,3],[18,15],[25,20],[23,25],[14,25],[9,19]],'#e8e0ff');R(9,3,9,3,'#e8305a');R(9,8,9,2,'#4fb8f0');E(21,22,3,2.5,'#e8305a')},llave(){E(8,10,6,6,'#ffd23f');E(8,10,2.5,2.5,'#3a2c78');P([[12,12],[24,22],[22,25],[10,15]],'#ffd23f');R(19,23,3,3,'#ffd23f')},boton(){E(14,14,10,10,'#4fb8f0');E(14,14,7,7,'#2f8fe0');for(const[a,b]of[[11,11],[16,11],[11,16],[16,16]])R(a,b,2,2,'#0b0722')},
 bocadillo(){E(14,10,11,6,'#d8a050');R(3,12,22,3,'#7cdc70');R(3,15,22,3,'#ff8fa8');R(4,18,20,5,'#c08a3c');for(const[a,b]of[[9,7],[14,6],[19,8]])R(a,b,2,1,'#fff0c8')},tuerca(){P([[14,2],[24,8],[24,19],[14,25],[4,19],[4,8]],'#9aa4c4');E(14,14,5,5,'#3a3458')},dado(){R(5,5,18,18,'#fff');R(5,20,18,3,'#c8c0e8');E(10,10,2,2,'#e8305a');E(18,17,2,2,'#e8305a')},
 mapa(){R(3,5,22,18,'#ecc484');R(10,5,1,18,'#c08a4c');R(17,5,1,18,'#c08a4c');for(let i=0;i<5;i++)R(6+i*3,18-i*2,2,1,'#8a5830');P([[18,7],[20,7],[24,13],[22,13]],'#e8305a');P([[24,7],[22,7],[18,13],[20,13]],'#e8305a')},gafas(){for(const x of[8,20]){E(x,14,6,6,'#ffd23f');E(x,14,4,4,'#a8e0f4')}R(13,13,3,2,'#ffd23f')},carta(){R(3,6,22,16,'#fff6e0');P([[3,6],[25,6],[14,16]],'#e8d0a8');E(14,15,3,3,'#e8305a')},
 peine(){R(3,8,22,6,'#ff8fb4');for(let i=0;i<8;i++)R(4+i*3,14,1,7,'#ff8fb4')},trofeo(){P([[7,3],[21,3],[18,15],[10,15]],'#ffd23f');R(12,15,4,6,'#ffd23f');R(8,21,12,4,'#9a5c30');R(3,5,4,2,'#ffd23f');R(21,5,4,2,'#ffd23f');R(12,7,5,1,'#c8741e');R(14,8,2,3,'#c8741e')},cola(){for(let i=0;i<20;i++)E(6+i*.8,22-Math.sin(i/6)*14,3,3,i>15?'#fff':'#58b888')}};
const TD={},dibH=k=>TD[k]||=Gatos.sobre(Gatos.lienzo(28,28),()=>layer(TS[k],'#0b0722',28,28));
const echa=i=>{elig=false;Granja.marcaHuertos(false);S.siesta={i,t:Date.now()};A.guarda();Sonido.siesta();Granja.siesta(i);dice(al(['Aquí se está bien. No me mires.','Voy a vigilar esto por dentro.']),2600);A.mandos();A.pista();marca()};
const boton=()=>{if(S.siesta){Sonido.toque();const f=S.siesta.t+DUERME-Date.now();if(f<=0)return despierta();A.ventana(`<h2 id="dt">Está durmiendo</h2><p>Le ${f<MIN*1.01?'falta un minuto':`faltan ${C.falta(f)}`} para encontrar algo. Puedes seguir a lo tuyo o cerrar el juego: no se va a mover.</p><button class="px oro mid" data-x>Dejarlo dormir</button><button class="px" id="desp">Despertarlo ya</button>`);$('desp').onclick=()=>{A.cierra();S.siesta=null;A.guarda();Granja.despierta();Sonido.miau();dice('Me has quitado lo mejor.');marca()};return}
 elig=!elig;Sonido.toque();Granja.marcaHuertos(elig);if(elig)dice('¿Dónde me echo?');A.pista()};
const despierta=()=>{const s=S.siesta;if(!s)return;const h=(Date.now()-s.t)/36e5,H=S.huertos[s.i],l=Object.keys(V.HALLAZGO),faltan=l.filter(k=>!S.hall[k]),k=al(faltan.length&&Math.random()<.75?faltan:l),q=V.HALLAZGO[k],big=q[2]+Math.min(120,Math.round(h*15)),gig=H&&H.c&&C.maduro(H)&&!H.q&&!H.g&&H.c!=='sobre';
 S.siesta=null;S.hall[k]=(S.hall[k]||0)+1;S.n.siesta=(S.n.siesta||0)+1;if(gig){H.g=1;delete H.x}A.cobra(big);A.guarda();Granja.despierta();if(gig)Granja.pintaHuerto(s.i,'crece');Sonido.logro();
 A.ventana(`<h2 id="dt">Ha despertado</h2><div class="cerca"><canvas id="cz"></canvas></div><h3>${q[0]}</h3><p>${q[1]}</p><p>Estaba debajo de la barriga. Te dan ${N().bg(big)}.</p>${gig?`<p class="gig">Y donde ha dormido ha salido una planta gigante. Tócala.</p>`:''}<button class="px oro mid" data-x>A trabajar</button>`);A.copia(dibH(k),$('cz'));marca()};
const DSIE=Gatos.sobre(Gatos.lienzo(16,15),()=>{for(const[x,y,w]of[[2,7,6],[9,2,4]]){R(x,y,w,2,'#ffe98a');R(x,y+w,w,2,'#ffe98a');for(let i=0;i<w;i++)px(x+w-1-i,y+1+i,'#ffe98a'),px(x+w-2-i,y+1+i,'#ffe98a')}}),DALB=Gatos.sobre(Gatos.lienzo(16,15),()=>{R(1,1,14,13,'#e8305a');R(3,2,11,11,'#fff6e0');R(7,1,1,13,'#c8a888');R(4,4,2,3,'#58b888');R(9,4,4,4,'#ffd23f');R(9,10,4,1,'#8a7cb8')});
A.boton($('lSie'),DSIE);A.boton($('lAlb'),DALB);$('lSie').onclick=boton;$('lAlb').onclick=()=>{Sonido.papel();album()};

/* ---- el pozo ---- */
const pozo=()=>{const h=N().hoy();if(S.pozo.dia!==h){S.pozo.dia=h;S.pozo.n=0}const quedan=3-S.pozo.n,l=C.BIENES.filter(c=>N().tengo(c)>0);
 N().abreV('pozo',`<h2 id="dt">El pozo</h2><p>${quedan>0?`Devuelve lo que le tiras. A veces, cambiado. Hoy admite ${quedan===1?'una cosa más':`${quedan} cosas`}.`:V.POZO.lleno}</p>${quedan>0?l.length?`<h3>¿Qué le tiras?</h3><div class="ofrece">${l.map(c=>`<button data-o="${c}" class="saco" aria-label="${C.BIEN[c].n}"><canvas data-d="${c}"></canvas><small>${mil(N().tengo(c))}</small></button>`).join('')}</div>`:'<p class="falta">No llevas nada encima. Ni piedras.</p>':''}${Secreto.puede()?'<button class="px oro" id="baja">Bajar en el cubo</button>':''}<button class="px" id="eco">Gritar algo</button>`);N().pintaD();
 if($('baja'))$('baja').onclick=()=>Secreto.baja();
 $('eco').onclick=()=>{Sonido.eco();A.cierra();dice(al(['Hola… hola… ¿quién eres?','El eco contesta tarde y de mala gana.','Está hondo. No pregunto cuánto.']))};
 D.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>tira(b.dataset.o))};
const tira=c=>{if(!N().tengo(c)||S.pozo.n>=3)return;const v=C.BIEN[c].vale,r=Math.random(),todo=C.BIENES.filter(k=>k!==c&&(A.tiene(k)||S.alb[k]));let da=c,t='igual';
 // Lo que cambia vale parecido: hasta el triple a mejor, y a peor nunca menos de un tercio
 if(r<.35){const m=todo.filter(k=>C.BIEN[k].vale>v&&C.BIEN[k].vale<=v*3);if(m.length){da=al(m);t='mejor'}}else if(r<.6){const m=todo.filter(k=>C.BIEN[k].vale<v&&C.BIEN[k].vale>=v/3);if(m.length){da=al(m);t='peor'}}
 S.cesta[c]--;S.cesta[da]=(S.cesta[da]||0)+1;S.pozo.n++;S.n.pozo=(S.n.pozo||0)+1;A.guarda();A.cierra();Sonido.pozo();Granja.tira(c);setTimeout(()=>{Sonido[t==='mejor'?'cruce':'agua']();A.marcas();A.ventana(`<h2 id="dt">¡Plof!</h2><div class="cerca"><canvas id="cz"></canvas></div><h3>${da===c?`Te devuelve ${C.BIEN[c].un}`:`Has tirado ${C.BIEN[c].un} y sale ${C.BIEN[da].un}`}</h3><p>${al(V.POZO[t])}</p><button class="px oro mid" data-x>Guardarlo</button>`);A.dib(da,$('cz'))},1500)};

/* ---- el espantapájaros ---- */
let esp=0;const espanta=()=>{const k=esp++;Sonido.toc();if(k===6){Granja.gira('espanta');return dice('Vale. Eso sí lo he visto.')}if(k>6&&!S.pasos.cartera){S.pasos.cartera=1;A.cobra(25);A.guarda();Sonido.cobra(25);return dice('Se le ha caído la cartera. Hay 25 bigotes y una foto tuya.',4200)}dice(V.ESPANTA[k%V.ESPANTA.length])};

/* ---- el álbum ---- */
const casilla=(k,si,n)=>`<button class="saco${si?'':' no'}" data-a="${k}" aria-label="${si?n:'Por descubrir'}"><canvas data-c="${k}"></canvas></button>`;
const te=C.ORDEN.filter(k=>C.CULTIVO[k].tem),FICHA=k=>C.CULTIVO[k]?.tem?[C.CULTIVO[k].n,C.CULTIVO[k].d,`Solo se siembra en ${C.TEMPORADA[C.CULTIVO[k].tem].n.toLowerCase()}.`,S.rec[k]]:k in C.CRUCE?[C.CRUCE[k].n,C.CRUCE[k].d,C.CRUCE[k].pista,S.alb[k]]:[V.HALLAZGO[k][0],V.HALLAZGO[k][1],'Aparece durmiendo la siesta.',S.hall[k]];
const album=(ver)=>{const cr=Object.keys(C.CRUCE),ha=Object.keys(V.HALLAZGO),f=ver&&FICHA(ver);
 N().abreV('album',`<h2 id="dt">Álbum</h2><div class="ficha">${f?`<b>${f[3]?f[0]:'¿?'}</b><p>${f[3]?`${f[1]} Van ${f[3]}.`:f[2]}</p>`:'<b>Cosas raras</b><p>Toca una casilla. Las oscuras dan una pista.</p>'}</div><h3>Cruces: ${cr.filter(k=>S.alb[k]).length} de ${cr.length}</h3><div class="ofrece alb">${cr.map(k=>casilla(k,S.alb[k],C.CRUCE[k].n)).join('')}</div><p class="chica">Dos cultivos en huertos vecinos a veces se cruzan.</p><h3>Bajo la siesta: ${ha.filter(k=>S.hall[k]).length} de ${ha.length}</h3><div class="ofrece alb">${ha.map(k=>casilla(k,S.hall[k],V.HALLAZGO[k][0])).join('')}</div><h3>De temporada: ${te.filter(k=>S.rec[k]).length} de ${te.length}</h3><div class="ofrece alb">${te.map(k=>casilla(k,S.rec[k],C.CULTIVO[k].n)).join('')}</div>${Misterios.caso().length?`<h3>El caso de las huellas: ${Misterios.caso().length} de ${Misterios.CASO}</h3><ul class="cesta caso">${Misterios.caso().map(([t,x])=>`<li><div><b>${t}</b><p>${x}</p></div></li>`).join('')}</ul>`:''}${Feria.palmares()}${Secreto.album()}<h3>Fotos</h3><button class="px" id="vfoto">La foto del anuncio</button>${S.pasos.final?'<button class="px" id="mfoto">La foto de mi granja</button>':''}`);
 D.querySelectorAll('[data-c]').forEach(q=>A.copia(C.DIB[q.dataset.c]?C.DIB[q.dataset.c].fruto:dibH(q.dataset.c),q));D.querySelectorAll('[data-a]').forEach(b=>{b.classList.toggle('sel',b.dataset.a===ver);b.onclick=()=>{Sonido.toque();album(b.dataset.a)}});
 Feria.pintaM();Secreto.pintaAlbum();
 $('vfoto').onclick=()=>{Sonido.papel();Gato.foto()};if($('mfoto'))$('mfoto').onclick=()=>{Sonido.foto();miFoto()}};

/* ---- la foto final ---- */
const completa=()=>S.huertos.length>=6&&S.q.niv&&S.g.niv&&Object.keys(C.CRUCE).every(k=>S.alb[k]);
const miFoto=(pri)=>{A.ventana(`<h2 id="dt">${pri?'La foto':'Mi granja'}</h2><div class="polaroid"><canvas id="mf"></canvas><p>La granja de ${A.esc(Gatos.nombre(S.gato)==='Gato'?'mi gato':Gatos.nombre(S.gato))}</p></div>${pri?`<p>La del anuncio era de otra granja. Esta es la tuya, con el tejado remendado y una rata en huelga.</p><p>Has completado la primera página de Campo Miau. Te dan ${N().bg(2000)} y puedes seguir jugando.</p>`:''}<button class="px oro mid" data-x>${pri?'Colgarla en casa':'Bonita'}</button>`);A.copia(Granja.postal(),$('mf'))};
const final=()=>{if(S.pasos.final||!completa()||D.open||nuevo||document.documentElement.dataset.v!=='granja')return;S.pasos.final=1;A.cobra(2000);A.guarda();Sonido.foto();setTimeout(()=>Sonido.logro(),400);miFoto(1)};

const marca=()=>{$('lSie').classList.toggle('verde',!!S.siesta);$('lSie').classList.toggle('punto',!!S.siesta&&S.siesta.t+DUERME<=Date.now())};
return{cruce,sale,marca,album,pozo,despierta,echa,
 get eligiendo(){return elig},
 // Tocar un huerto mientras se elige dónde dormir
 elige(i){if(!elig)return false;echa(i);return true},
 abre(n){if(n==='pozo'){Sonido.eco();pozo();return true}if(n==='espanta'){espanta();return true}return false},
 entra(){elig=false;Granja.marcaHuertos(false);if(S.siesta){if(S.siesta.t>Date.now())S.siesta.t=Date.now();if(!S.huertos[S.siesta.i])S.siesta.i=0;Granja.siesta(S.siesta.i,1)}marca()},
 tic(){if(Adornos.activo)return;if(S.siesta&&S.siesta.t+DUERME<=Date.now()&&!D.open)despierta();marca();final()}}
})();

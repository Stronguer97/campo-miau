/* Lo que pasa cada día sin que nadie lo pida: el pez del estanque, las huellas de noche y los sobres sin etiqueta del buzón. Los textos están en vecinos.js. */
window.Misterios=(()=>{
const A=Campo,{S,al,dice}=A,C=Cultivos,V=Vecinos,$=i=>document.getElementById(i),D=$('dlg'),N=()=>Negocio;
const d=(w,h,f)=>Gatos.sobre(Gatos.lienzo(w,h),()=>layer(f,'#0b0722',w,h));
const dia=(d=new Date())=>Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);

/* ---- lo que hoy se paga mejor ---- */
const FIJOS=[...C.ORDEN.filter(c=>!C.CULTIVO[c].tem&&!C.CULTIVO[c].luna&&!C.CULTIVO[c].oc),...Object.keys(C.PRODUCTO)];
const oferta=(mas=0)=>{const n=dia()+mas,l=FIJOS.map((c,i)=>[c,C.az(n*7.13+i*3.7)]).filter(([c])=>A.tiene(c)).sort((a,b)=>a[1]-b[1]);return l.length>2?[l[0][0],l[1][0]]:[]};

/* ---- el pez ---- */
const GORRO=()=>{E(14,8,8,5,'#e8305a');R(6,9,17,4,'#fff');E(14,2,3,3,'#fff')};
const PEZ=d(46,36,()=>{P([[34,18],[45,8],[45,28]],'#2c6c94');E(21,19,17,12,'#4f9ec4');E(20,23,14,7,'#a8dcf0');P([[18,8],[28,2],[30,10]],'#2c6c94');E(13,15,5,5,'#fff');R(12,14,4,4,'#0b0722');px(12,14,'#fff');R(8,10,9,2,'#2c6c94');P([[4,23],[14,22],[14,26],[6,26]],'#ff9ab8');R(5,24,9,1,'#8a2448');P([[24,18],[31,15],[31,24]],'#2c6c94')});
const ASOMA=d(26,20,()=>{E(13,12,10,8,'#4f9ec4');E(8,9,3.6,3.6,'#fff');E(18,9,3.6,3.6,'#fff');R(8,8,2,3,'#0b0722');R(17,8,2,3,'#0b0722');E(13,16,5,2.4,'#ff9ab8');R(9,16,9,1,'#8a2448');if(C.temporada().k==='invierno'){E(13,4,7,3.6,'#e8305a');R(6,5,15,3,'#fff');E(13,0,2,2,'#fff')}});
let nC=-1;
const pez=()=>{const pri=!S.pasos.pez;S.pasos.pez=1;const l=V.PEZ.consejo;if(nC<0)nC=dia()%l.length;const o=oferta(1),dos=o.length&&(dia()%2?o:[o[1],o[0]]);A.guarda();
 N().abreV('pez',`<h2 id="dt">El pez</h2><div class="habla pez"><canvas id="rt"></canvas><p class="globo v">${pri?V.PEZ.hola:l[nC%l.length]}</p></div>${pri?'':'<p class="chica">Consejo del día. No nos hacemos responsables.</p>'}${dos?`<h3>Para mañana</h3><p>Dice que la furgoneta pagará mejor ${C.BIEN[dos[0]].n.toLowerCase()} o ${C.BIEN[dos[1]].n.toLowerCase()}. Una de las dos es verdad.</p>`:''}<button class="px" id="otro">Otro consejo</button><button class="px oro mid" data-x>Gracias, supongo</button>`);A.copia(PEZ,$('rt'));
 $('otro').onclick=()=>{nC++;Sonido.agua();S.n.pez=(S.n.pez||0)+1;pez()}};

/* ---- las huellas: siete noches y un culpable ---- */
const PATA=d(12,12,()=>{E(6,8,3,2.4,'#4a2430');for(const[x,y]of[[2,5],[5,3],[8,3],[10,5]])E(x,y,1.2,1.4,'#4a2430')});
const CASO=V.CASO.length;
const hue=()=>{const h=S.hue;if(!(S.n.envia>=5))return;if(!h.dia){h.dia=dia();A.guarda()}else if(h.dia<dia()){h.dia=dia();h.v=1;h.de=Math.random()*S.huertos.length|0;A.guarda()}Granja.huellas(h.v?h.de:-1)};
const pista=()=>{const h=S.hue;if(!h.v)return;h.v=0;const n=h.n||0;h.n=n+1;S.n.huella=(S.n.huella||0)+1;let big=40,x=V.CASO[n];if(!x){big=20+Math.random()*41|0;x=['Has vuelto a salir',al(V.SONAMBULO)]}if(n===CASO-1)big=800;A.cobra(big);A.guarda();Sonido.papel();if(n>=CASO-1)Sonido.logro();
 A.ventana(`<h2 id="dt">${x[0]}</h2><div class="cerca"><canvas id="cz"></canvas></div>${n<CASO?`<h3>El caso de las huellas: ${n+1} de ${CASO}</h3>`:''}<p>${x[1]}</p><p>${n===CASO-1?`Recompensa por la captura: ${N().bg(big)} y un farol de luna.`:`Entre las huellas había ${N().bg(big)}.`}</p><button class="px oro mid" id="sigue">${n===CASO-1?'Me declaro culpable':n<CASO?'Seguiré investigando':'Buenas noches, pues'}</button>`);
 A.copia(n>=CASO-1?Gatos.foto(S.gato,'f',0,'cerrados'):PATA,$('cz'));$('sigue').onclick=()=>{Sonido.cerrar();A.cierra();if(n===CASO-1)Adornos.regala('farolluna')};Granja.huellas(-1);A.marcas()};

/* ---- los sobres: uno al día, y si faltas se guardan hasta tres ---- */
const BUZON=d(26,42,()=>{R(11,20,4,21,'#7a4424');R(11,20,1,21,'#9a5c30');E(13,10,10,8,'#4f8ae0');R(3,10,20,11,'#4f8ae0');R(3,19,20,2,'#2c5aa8');E(9,6,4,2,'#a8ccff');R(6,12,11,2,'#0b0722')}),BUZONL=d(26,42,()=>{R(11,20,4,21,'#7a4424');R(11,20,1,21,'#9a5c30');E(13,10,10,8,'#4f8ae0');R(3,10,20,11,'#4f8ae0');R(3,19,20,2,'#2c5aa8');E(9,6,4,2,'#a8ccff');R(5,11,13,3,'#0b0722');R(6,7,11,6,'#fff6e0');P([[6,7],[17,7],[11,11]],'#e8d0a8');R(21,0,2,12,'#ffd23f');R(18,0,5,5,'#e8305a')});
const SOBREC=d(30,24,()=>{R(2,3,26,18,'#fff6e0');P([[2,3],[28,3],[15,14]],'#e8d0a8');R(12,8,2,2,'#8a5cd8');R(14,6,4,2,'#8a5cd8');R(17,8,2,3,'#8a5cd8');R(14,11,3,2,'#8a5cd8');R(14,14,3,2,'#8a5cd8')});
const cartas=()=>{const e=S.sob;if(!(S.n.envia>=2))return;const h=dia();if(!e.dia){e.dia=h;e.n=1;A.guarda()}else if(e.dia<h){e.n=Math.min(3,(e.n||0)+h-e.dia);e.dia=h;A.guarda()}};
// Lo que sale de un sobre: cada planta, una cosa. Casi todo corriente, algo bueno y, de vez en cuando, un disparate
const sorteo=()=>{const co=C.ORDEN.filter(c=>(C.CULTIVO[c].tem||A.tiene(c))&&!C.CULTIVO[c].luna&&!C.CULTIVO[c].oc),pr=Object.keys(C.PRODUCTO).filter(c=>c!=='trufa'),cr=Object.keys(C.CRUCE);return Array.from({length:9},()=>{const r=Math.random();return r<.62?al(co):r<.88?al(pr):r<.95?al(['trufa','luna']):al(cr)})};
const buzon=()=>{const e=S.sob,n=e.n||0,i=S.huertos.findIndex(h=>!h.c);N().abreV('buzon',`<h2 id="dt">Sobre sin etiqueta</h2><div class="cerca"><canvas id="cz"></canvas></div><p>${n?al(V.SOBRES):'No hay más por hoy. Mañana traen otro, y si no vienes, te los guardan. Hasta tres.'}</p>${n?`<p>${n===1?'Tienes un sobre':`Tienes ${n} sobres`}. Cada planta será una cosa distinta, y tardan media hora.</p>${i<0?'<p class="falta">No tienes ningún huerto libre.</p>':''}<button class="px oro mid" id="siem"${i<0?' disabled':''}>Sembrarlo a ver qué sale</button>`:'<button class="px oro mid" data-x>Hasta mañana</button>'}`);A.copia(n?SOBREC:BUZON,$('cz'));
 if(n)$('siem').onclick=()=>{const j=S.huertos.findIndex(h=>!h.c);if(j<0||!e.n)return;e.n--;S.huertos[j]={c:'sobre',t:Date.now(),q:0,m:sorteo()};S.n.siembra=(S.n.siembra||0)+1;S.n.sobre=(S.n.sobre||0)+1;A.guarda();A.cierra();Sonido.papel();Sonido.sembrar();Granja.mira(j);Granja.siembra(j);A.mandos();A.marcas()}};

const pon=()=>{hue();cartas();Granja.asoma(S.n.envia>=3?ASOMA:null);Granja.buzon(S.n.envia>=2?(S.sob.n?BUZONL:BUZON):null)};
return{oferta,pon,dia,PEZ,
 abre(n){if(n==='pez'){Sonido.agua();pez();return true}if(n==='huella'){pista();return true}if(n==='buzon'){Sonido.papel();buzon();return true}return false},
 // Para el álbum
 caso:()=>S.hue.n?V.CASO.slice(0,S.hue.n):[],CASO,
 marca(){Granja.avisa('buzon',S.n.envia>=2&&S.sob.n>0)},entra:pon,tic:pon}
})();

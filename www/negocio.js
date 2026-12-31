/* El negocio: tablón de encargos, venta, almacén, huertos en venta, visita del día y misiones. Los textos están en vecinos.js. */
window.Negocio=(()=>{
const A=Campo,{S,mil,al,ventana,dib,copia,dice}=A,C=Cultivos,V=Vecinos,$=i=>document.getElementById(i),D=$('dlg'),bg=n=>`${mil(n)} ${n===1?'bigote':'bigotes'}`;
const QUIEN={...V.GENTE,...V.CASINO},cuenta=(k,n=1)=>{S.n[k]=(S.n[k]||0)+n},tengo=c=>S.cesta[c]||0,nom=(c,n)=>(n===1?C.BIEN[c].uno:C.BIEN[c].plu||C.BIEN[c].n).toLowerCase();
const SALDO='<p class="saldo" data-big></p>';
let vista='';const abre=(k,h,cl)=>{const y=D.scrollTop,igual=vista===k&&D.open;vista=k;ventana(h,cl);if(igual)D.scrollTop=y;A.saldo()};

/* ---- caras ---- */
const INC=Gatos.sobre(Gatos.lienzo(44,34),()=>layer(()=>{R(16,8,12,4,'#8a1f4a');R(24,10,5,8,'#8a1f4a');R(19,16,7,4,'#8a1f4a');R(19,18,4,5,'#8a1f4a');R(19,26,4,4,'#8a1f4a')},'#fff',44,34));
const cara=(q,c,o='')=>{const g=QUIEN[q]?.g;if(!g)return copia(INC,c);const f=Gatos.foto(g,'f',0,o);c.width=44;c.height=34;c.getContext('2d').drawImage(f,0,-1)};
const pintaD=()=>{D.querySelectorAll('[data-d]').forEach(q=>dib(q.dataset.d,q));D.querySelectorAll('[data-q]').forEach(q=>cara(q.dataset.q,q))};

/* ---- encargos ---- */
const ESP=12e4,ROTO=24e4;
const redon=n=>n<100?Math.round(n):Math.round(n/5)*5,entre=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const precio=(p,k)=>redon(Object.entries(p).reduce((a,[c,n])=>a+C.BIEN[c].vale*n,0)*k+8);
const nuevo=i=>{const e=S.n.envia||0,ya=S.tab.map(t=>t?.q),q=al(Object.keys(V.GENTE).filter(k=>!ya.includes(k)&&k!==S.gato.de));let l=C.BIENES.filter(A.tiene);
 // Siempre hay una nota que se puede servir en pocos minutos
 if(i===1)l=l.filter(c=>(C.CULTIVO[c]?.min??99)<=20);const cuantos=Math.min(l.length,i===1||e<2?1:i===0&&e>8?entre(1,3):entre(1,2)),pide={};
 for(let k=0;k<cuantos;k++){const c=l.splice(Math.random()*l.length|0,1)[0],[a,b]=C.BIEN[c].tope;pide[c]=Math.max(1,Math.round(entre(a,b)*(1+Math.min(e,40)/60)/(cuantos>1?1.3:1)))}
 if(q==='nobara'&&A.tiene('leche')&&i!==1&&Math.random()<.6){const n=entre(3,8);return{q,t:al(V.LECHE),pide:{leche:n},paga:precio({leche:n},1.8)}}
 return{q,t:al(V.GENTE[q].pide),pide,paga:precio(pide,1.65)}};
const PRIMEROS=[{q:'remedios',t:'Son para mi sobrino. No tengo sobrino.',pide:{ovillo:3},paga:25},{q:'eusebio',t:'Para el tractor. Dice que tiene hambre.',pide:{tomate:6},paga:28},{q:'paco',t:'Lo de siempre. Si no estoy, he ido a por cambio.',pide:{ovillo:4,tomate:3},paga:44}];
const vale=t=>t&&(t.espera||QUIEN[t.q]&&t.q!==S.gato.de&&t.pide&&Object.keys(t.pide).every(c=>C.BIEN[c]));
const repone=()=>{const ya=Date.now();let cambia=false;if(!S.tab.length){S.tab=structuredClone(PRIMEROS);cambia=true}
 for(let i=0;i<3;i++){const t=S.tab[i];if(!vale(t)||t.espera&&(t.espera<=ya||t.espera>ya+ROTO)){S.tab[i]=null;S.tab[i]=nuevo(i);cambia=true}}if(cambia)A.guarda();return cambia};
const listo=t=>t&&!t.espera&&Object.entries(t.pide).every(([c,n])=>tengo(c)>=n);
let sel=0,salen=0;
const reloj=ms=>{const s=Math.max(0,Math.ceil(ms/1e3));return`${s/60|0}:${String(s%60).padStart(2,'0')}`};
const nota=(t,i)=>t.espera?`<div class="nota vacia n${i}"><span data-esp="${t.espera}">${reloj(t.espera-Date.now())}</span></div>`:
 `<button class="nota n${i}${i===sel?' sel':''}" data-i="${i}" aria-pressed="${i===sel}"><span class="quien"><canvas data-q="${t.q}"></canvas>${QUIEN[t.q].n}</span><p>«${t.t}»</p><span class="pide">${Object.entries(t.pide).map(([c,n])=>`<span class="${tengo(c)>=n?'si':''}"><canvas data-d="${c}"></canvas>${Math.min(tengo(c),n)}/${n}</span>`).join('')}</span><b>${bg(t.paga)}</b></button>`;
const tablon=(entra)=>{repone();if(entra){const l=S.tab.findIndex(listo);sel=l>=0?l:Math.max(0,S.tab.findIndex(t=>!t.espera))}if(S.tab[sel]?.espera){const l=S.tab.findIndex(t=>!t.espera);if(l>=0)sel=l}
 const t=S.tab[sel],ok=listo(t),falta=t&&!t.espera&&Object.entries(t.pide).filter(([c,n])=>tengo(c)<n).map(([c,n])=>`${n-tengo(c)} ${nom(c,n-tengo(c))}`);
 abre('tablon',`<h2 id="dt">Encargos</h2>${SALDO}<div class="notas">${S.tab.map(nota).join('')}</div>${t?.espera?'<p class="falta">Todo servido. Ahora vienen más.</p>':ok?`<button class="px oro mid" id="envia">Enviar a ${QUIEN[t.q].n}</button>`:`<p class="falta">Te ${falta.length===1&&falta[0].startsWith('1 ')?'falta':'faltan'} ${falta.join(' y ')}.</p>`}${t?.espera?'':'<button class="px" id="quita">Quitar esta nota</button>'}`,'tablon');pintaD();
 D.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{sel=+b.dataset.i;Sonido.papel();tablon()});
 if(ok)$('envia').onclick=()=>envia(sel);if($('quita'))$('quita').onclick=()=>{S.tab[sel]={espera:Date.now()+ROTO};A.guarda();Sonido.rompe();sale(sel,'cae')}};
const sale=(i,cl)=>{const n=D.querySelector(`.n${i}`),j=A.job;n?.classList.add(cl);D.querySelectorAll('button:not(.x)').forEach(b=>b.disabled=true);setTimeout(()=>{if(A.job===j&&D.open)tablon();A.marcas()},420)};
const envia=i=>{const t=S.tab[i];if(!listo(t))return;for(const c in t.pide)S.cesta[c]-=t.pide[c];S.tab[i]={espera:Date.now()+ESP};cuenta('envia');salen++;A.cobra(t.paga);A.guarda();Sonido.sello();Sonido.cobra(t.paga,.16);sale(i,'vuela')};

/* ---- la furgoneta: vender y ampliar ---- */
const hoyMas=()=>Misterios.oferta()[0],valeHoy=c=>c===hoyMas()?Math.ceil(C.BIEN[c].vale*1.5):C.BIEN[c].vale;
const pedido=c=>S.tab.reduce((a,t)=>a+(t?.pide?.[c]||0),0);
const vender=()=>{const l=C.BIENES.filter(c=>tengo(c)||pedido(c)),h=A.hay(),p=60+90*S.alm+60*S.alm*S.alm;
 abre('vender',`<h2 id="dt">La furgoneta</h2>${SALDO}<p>${h?`Llevas ${mil(h)} de ${mil(A.cabe())}.`:'No hay nada que vender. La furgoneta tampoco arranca de vacío.'}</p><ul class="cesta venta">${l.map(c=>{const k=C.BIEN[c],n=tengo(c),q=pedido(c);return`<li><canvas data-d="${c}"></canvas><div><b>${k.n}</b><p>${c===hoyMas()?'<em class="mas">Hoy pagan la mitad más</em>':''}${bg(valeHoy(c))} por pieza${q?`<em>El tablón pide ${q}</em>`:''}</p></div><strong>${mil(n)}</strong>${n?`<div class="dos"><button class="px verde" data-v="${c}" data-n="1">Vender 1</button><button class="px verde" data-v="${c}" data-n="${n}">Todo: ${mil(n*valeHoy(c))}</button></div>`:''}</li>`}).join('')}</ul><h3>El almacén</h3><p>Con la ampliación caben ${mil(A.cabe(S.alm+1))} cosas.</p><button class="px" id="amplia"${S.big<p?' disabled':''}>Ampliar: ${bg(p)}</button>`);pintaD();
 D.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const c=b.dataset.v,n=Math.min(+b.dataset.n,tengo(c));if(!n)return;S.cesta[c]-=n;cuenta('vende',n);salen++;const g=n*valeHoy(c);A.cobra(g);A.guarda();Sonido.cobra(g);A.marcas();vender()});
 $('amplia').onclick=()=>{if(!A.paga(p))return Sonido.no();S.alm++;A.guarda();Sonido.obra();A.marcas();vender()}};

/* ---- huertos en venta ---- */
const PRECIO={3:150,4:600,5:1500},FRASE={3:'Tierra buena, vistas a una furgoneta.',4:'El dueño dice que aquí hubo un tesoro. Era una lata.',5:'El último. Después de este, solo hay campo.'};
const solar=()=>{const i=S.huertos.length,p=PRECIO[i];if(!p)return;const f=p-S.big;abre('solar',`<h2 id="dt">Huerto en venta</h2>${SALDO}<p>${FRASE[i]}</p>${f>0?`<p class="falta">Te ${f===1?'falta':'faltan'} ${bg(f)}.</p>`:''}<button class="px oro mid" id="compra"${f>0?' disabled':''}>Comprar: ${bg(p)}</button>`);
 $('compra').onclick=()=>{if(!A.paga(p))return Sonido.no();S.huertos.push({c:'',t:0,q:0});A.guarda();A.cierra();Sonido.obra();Granja.estrena(i);A.mandos();A.marcas();dice(al(['Más tierra. Más siesta aplazada.','Ya es mío. Que lo sepa el barrio.']))}};

/* ---- la visita del día ---- */
const hoy=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const espera=()=>S.vis.dia===hoy()&&!S.vis.hecho&&S.vis.q!==S.gato.de&&QUIEN[S.vis.q];
const llega=()=>{if(S.vis.dia===hoy()||!(S.n.envia>0))return;const l=V.ACERTIJO.map((a,i)=>i).filter(i=>i!==S.vis.a&&V.ACERTIJO[i].vale.some(A.tiene)),casino=(S.n.visita||0)>2&&Math.random()<.25,g=Object.keys(casino?V.CASINO:V.GENTE).filter(q=>QUIEN[q].g&&q!==S.vis.q&&q!==S.gato.de);S.vis={dia:hoy(),q:al(g),a:al(l),no:[],hecho:0};A.guarda();ponla()};
const ponla=()=>{const q=espera()?S.vis.q:'';Granja.visita(q?QUIEN[q].g:null);const b=$('lVis');b.hidden=!q;if(q){const c=document.createElement('canvas');cara(q,c);b.replaceChildren(c)}};
let ofrece='';const premio=c=>redon(35+C.BIEN[c].vale*4);
const visita=()=>{const v=S.vis,q=QUIEN[v.q],a=V.ACERTIJO[v.a],l=C.BIENES.filter(c=>tengo(c)>0);if(!l.includes(ofrece))ofrece='';
 abre('visita',`<h2 id="dt">${q.n}</h2><div class="escena" data-luz="${Granja.luz>1.4?'noche':Granja.luz>.5?'tarde':'dia'}"><p class="globo v" id="vDice">${a.t}</p><canvas id="vGato" width="44" height="54"></canvas></div>${l.length?`<h3>¿Qué le das?</h3><div class="ofrece">${l.map(c=>`<button data-o="${c}" class="saco${c===ofrece?' sel':''}${v.no?.includes(c)?' ya':''}" aria-label="${C.BIEN[c].n}"><canvas data-d="${c}"></canvas><small>${mil(tengo(c))}</small></button>`).join('')}</div>`:'<p class="falta">Ahora no tienes nada en la cesta. Espera sin prisa hasta esta noche.</p>'}<button class="px oro mid" id="da"${ofrece?'':' disabled'}>${ofrece?`Darle ${C.BIEN[ofrece].un}`:'Elige algo'}</button>`);pintaD();Gatos.foto(q.g,'f',0,'',0,$('vGato'));
 D.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{ofrece=b.dataset.o;Sonido.toque();visita()});
 $('da').onclick=()=>{const c=ofrece;if(!c)return;if(!a.vale.includes(c)){v.no=[...new Set([...(v.no||[]),c])];ofrece='';A.guarda();Sonido.no();visita();$('vDice').textContent=al(V.NO);Gatos.foto(q.g,'f',0,'cerrados',0,$('vGato'));return}
  const p=premio(c);S.cesta[c]--;v.hecho=1;cuenta('visita');S.n['con_'+v.q]=(S.n['con_'+v.q]||0)+1;A.cobra(p);A.guarda();ofrece='';Sonido.miau(1);Sonido.cobra(p,.3);A.marcas();const j=A.job;$('vDice').textContent=al(q.gracias);Gatos.foto(q.g,'f',0,'feliz',0,$('vGato'));$('vGato').classList.add('salta');const b=$('da');D.querySelectorAll('.ofrece,h3').forEach(e=>e.remove());b.textContent=`Cobrar ${bg(p)}`;b.onclick=()=>{Sonido.cerrar();A.cierra()};
  Granja.contenta();setTimeout(ponla,9e3)}};

/* ---- la temporada: un cultivo propio y una meta por semana ---- */
const META=45,PREMIO=500;
const metaT=()=>{const e=C.temporada();if(S.tem.id!==e.id||S.tem.hecho)return null;const q=C.CULTIVO[e.c];return{id:'tem',t:`Recoge ${META} ${q.n.toLowerCase()}`,de:META,n:S=>(S.rec[e.c]||0)-(S.tem.base||0),big:PREMIO,tem:e}};
const quedan=e=>{const h=Math.ceil((e.fin-Date.now())/36e5),d=Math.floor(h/24);return h<=1?'Acaba en menos de una hora':d<1?`Acaba en ${h} horas`:d===1?'Queda un día':`Quedan ${d} días`};
const cambiaT=()=>{const e=C.temporada();if(e.k!==Granja.TEM||S.tem.id===e.id||!(S.n.envia>0)||D.open||document.documentElement.dataset.v!=='granja'||Rarezas.eligiendo||Adornos.activo)return;S.tem={id:e.id,base:S.rec[e.c]||0,hecho:0};delete S.pasos['vio-'+e.c];A.guarda();const q=C.CULTIVO[e.c];Sonido.logro();
 ventana(`<h2 id="dt">Ha llegado ${e.la}</h2><div class="tempo"><canvas id="tz"></canvas></div><p>${V.TEMP[e.k].t}</p><h3>${q.n}</h3><p>${q.d} Solo se puede sembrar esta semana.</p><p>Si recoges ${META} antes del lunes, te dan ${bg(PREMIO)} y un adorno que no se vende.</p><button class="px oro mid" data-x>A sembrar</button>`);copia(C.DIB[e.c].maduro,$('tz'));A.sacos();A.marcas()};
/* ---- misiones ---- */
const vivas=()=>V.MISION.filter(m=>!S.mis[m.id]).slice(0,3),hecha=m=>m.n(S)>=m.de;
const da=m=>m.sem?'una semilla nueva':bg(m.big)+(m.tem?' y un adorno':'');
const cobraM=m=>{if(S.mis[m.id]||!hecha(m))return;if(m.tem){if(S.tem.hecho)return;S.tem.hecho=1}else S.mis[m.id]=1;Sonido.logro();if(m.tem){A.cierra();Adornos.regala(Adornos.ORDEN.find(k=>Adornos.ADORNO[k].tem===m.tem.k))}if(m.sem){A.cierra();A.regala(m.sem);A.sacos()}else A.cobra(m.big);A.guarda();A.marcas()};
const misiones=()=>{const mt=metaT(),l=[...(mt?[mt]:[]),...vivas()],n=V.MISION.filter(m=>S.mis[m.id]).length;abre('misiones',`<h2 id="dt">Misiones</h2>${SALDO}${l.length?`<ul class="cesta mis">${l.map(m=>{const v=Math.min(m.n(S),m.de);return`<li${m.tem?' class="tem"':''}><div><b>${m.t}</b><p>${m.tem?`${m.tem.n}. ${quedan(m.tem)}. `:''}Premio: ${da(m)}</p><span class="bar"><i style="width:${v/m.de*100}%"></i></span></div><strong>${mil(v)}/${mil(m.de)}</strong>${hecha(m)?`<button class="px verde" data-m="${m.id}">Cobrar</button>`:''}</li>`}).join('')}</ul>`:'<p>No queda ninguna. Puedes tumbarte con la conciencia tranquila.</p>'}<p class="pie">${n} de ${V.MISION.length} cumplidas</p>`);
 D.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const m=b.dataset.m==='tem'?mt:V.MISION.find(m=>m.id===b.dataset.m);cobraM(m);if(!m.sem&&!m.tem)misiones()})};
let antes='';
const marca=()=>{const mt=metaT(),l=[...vivas(),...(mt?[mt]:[])],m=l.find(hecha)||l[0],b=$('hMis');b.hidden=!m;if(m){const ok=hecha(m),v=Math.min(m.n(S),m.de);b.classList.toggle('lista',ok);b.querySelector('span').textContent=ok?`¡Hecho! Cobra ${m.sem?'tu semilla':bg(m.big)}`:m.t;b.querySelector('em').textContent=ok?'':`${mil(v)}/${mil(m.de)}`;b.querySelector('b').style.width=(ok?100:v/m.de*100)+'%';if(ok&&antes!==m.id&&document.documentElement.dataset.v==='granja')Sonido.aviso();antes=ok?m.id:''}
 const k=S.tab.filter(listo).length;$('lTab').classList.toggle('punto',k>0);Granja.avisa('tablon',k>0);Granja.avisa('verja',!!espera());Corral.marca();Obrador.marca();Misterios.marca();Feria.marca();Rarezas.marca()};
$('hMis').onclick=()=>{const mt=metaT(),m=[...vivas(),...(mt?[mt]:[])].find(hecha);if(m)return cobraM(m);Sonido.toque();misiones()};
$('hBig').onclick=$('hCes').onclick=()=>{Sonido.toque();vender()};$('lTab').onclick=()=>{Sonido.papel();tablon(1)};$('lVis').onclick=()=>{Granja.lleva('verja');Sonido.miau(1);visita()};
A.boton($('lTab'),Gatos.sobre(Gatos.lienzo(16,15),()=>{R(1,1,14,11,'#c08a4c');R(1,1,14,2,'#e04858');R(3,4,4,6,'#fff');R(8,4,5,5,'#ffe98a');R(2,12,2,3,'#c08a4c');R(12,12,2,3,'#c08a4c')}));

return{valeHoy,marca,abreV:abre,pintaD,cuenta,tengo,bg,SALDO,hoy,cara,solar,vender,tablon,visita,misiones,
 // Lo que se abre al tocarlo en la granja
 abre(n){if(Corral.abre(n)||Obrador.abre(n))return true;if(n==='tablon'){Sonido.papel();tablon(1);return true}if(n==='furgo'){Sonido.claxon();vender();return true}if(n==='venta'){Sonido.toc();solar();return true}if((n==='visita'||n==='verja')&&espera()){Sonido.miau(1);visita();return true}if(n==='visita'){Sonido.miau(1);Granja.contenta();return true}return false},
 entra(){Corral.entra();Obrador.entra();Misterios.entra();Feria.entra();repone();llega();ponla();marca()},
 tic(){Corral.tic();Obrador.tic();Misterios.tic();Feria.tic();cambiaT();const r=repone();llega();if(S.vis.dia&&S.vis.dia!==hoy()&&!$('lVis').hidden)ponla();if(vista==='tablon'&&D.open){if(r)tablon();else D.querySelectorAll('[data-esp]').forEach(e=>e.textContent=reloj(e.dataset.esp-Date.now()))}marca()},
 // Al cerrar la ventana, la furgoneta sale con lo vendido
 cierra(){vista='';if(salen){salen=0;setTimeout(()=>{if(Granja.reparte())Sonido.motor()},250)}}}
})();

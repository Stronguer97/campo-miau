/* El gato del jugador (elegirlo, vestirlo y ponerle nombre), el comienzo con la foto y el aviso diario. */
window.Gato=(()=>{
const A=Campo,{S,al,esc}=A,$=i=>document.getElementById(i),D=$('dlg'),G=Gatos,MIO={de:'mio',nombre:'',pelo:'#58b888',marca:'calcetines',ojos:'#ffd23f'};
/* ---- la foto del anuncio ---- */
const FOTO=G.sobre(G.lienzo(112,84),()=>{grad(0,0,112,50,['#3f9ce8','#8ad4f4','#ffe8c0']);E(88,16,8,8,'#fff2a8');R(0,38,112,10,'#2c8ccc');for(let i=0;i<14;i++)R(i*9+(i%3)*2,40+(i%4)*2,5,1,'#a8e0f4');for(let x=0;x<112;x++)R(x,47+Math.sin(x/14)*2,1,40,'#54b45a');for(let i=0;i<90;i++)px(i*37%112,52+i*23%32,i%2?'#7cc860':'#3a9e58');
 layer(()=>{R(12,26,40,26,'#fff6e0');P([[7,28],[57,28],[46,12],[18,12]],'#e04858');R(28,38,9,14,'#9a5c30');for(const x of[16,41])R(x,33,8,8,'#8ad4ec');P([[18,14],[20,4],[26,12]],'#e8305a');P([[46,14],[44,4],[38,12]],'#e8305a');R(66,38,22,9,'#e8305a');R(72,28,11,11,'#e8305a');R(74,30,7,6,'#a8e0f4');E(70,49,5,5,'#1a1030');E(86,48,7,7,'#1a1030');E(86,48,3,3,'#ffd23f');E(70,49,2,2,'#ffd23f')},'#0b0722',112,84);
 for(let j=0;j<3;j++)for(let i=0;i<9;i++){R(8+i*11,62+j*7,2,4,'#2f8a48');E(9+i*11,61+j*7,2.5,2.5,['#ffd23f','#ff4f8b','#e8305a'][j])}});
const foto=(sigue)=>{A.ventana(`<h2 id="dt">${sigue?'Has comprado una granja':'La foto del anuncio'}</h2><div class="polaroid"><canvas id="ft"></canvas><p>Encanto rural. Vistas al mar. Tractor incluido.</p></div>${sigue?'<p>La viste en un anuncio y pagaste sin preguntar. Aquí tienes la llave y la foto. La granja está nada más pasar la verja.</p><button class="px oro mid" id="sig">Elegir mi gato</button>':`<p>${Secreto.sabe()?'Era de otra granja. De la de abajo.':'Era de otra granja. Don Anselmo dice que era orientativa.'}</p><button class="px oro mid" data-x>Qué cara más dura</button>`}`);A.copia(FOTO,$('ft'));if(sigue)$('sig').onclick=()=>{Sonido.toque();elige(sigue)}};

/* ---- elegir gato ---- */
const CAB=[['','Nada'],['cordobes','Cordobés'],['gorra','Gorra'],['flor','Flor'],['lazo','Lazo']],CUE=[['','Nada'],['panuelo','Pañuelo'],['bufanda','Bufanda'],['cascabel','Cascabel']];
let g=null,giro=0;
const elige=(sigue)=>{g=structuredClone(S.gato);g.lleva||={};if(g.de==='mio')g={...MIO,...g};pinta(sigue)};
const muestra=(k,v,extra)=>`<button class="muestra${g[k]===v?' sel':''}" data-k="${k}" data-v="${v}" ${extra}</button>`;
const pinta=(sigue)=>{const y=D.scrollTop,mio=g.de==='mio';A.ventana(`<h2 id="dt">Tu gato</h2><button class="escena gato" id="gira" aria-label="Darle la vuelta"><canvas id="gv" width="44" height="54"></canvas></button><div class="caras">${['mio',...Object.keys(G.RAZA)].map(k=>`<button class="saco${g.de===k?' sel':''}" data-de="${k}"><canvas data-cara="${k}"></canvas><small>${k==='mio'?'El mío':G.RAZA[k].n}</small></button>`).join('')}</div>
 <label class="nombre">Nombre<input id="nom" maxlength="12" autocomplete="off" value="${esc(g.nombre||'')}" placeholder="${mio?'Croqueta':G.RAZA[g.de].n}"></label>
 ${mio?`<h3>Pelo</h3><div class="muestras">${G.PELO.map(([c,n])=>muestra('pelo',c,`style="background:${c}" aria-label="${n}">`)).join('')}</div><h3>Dibujo</h3><div class="muestras txt">${G.MARCA.map(([c,n])=>muestra('marca',c,`>${n}`)).join('')}</div><h3>Ojos</h3><div class="muestras">${G.OJOS.map(([c,n])=>muestra('ojos',c,`style="background:${c}" aria-label="${n}">`)).join('')}</div>`:''}
 <h3>En la cabeza</h3><div class="muestras txt">${CAB.map(([c,n])=>`<button class="muestra${(g.lleva.cab||'')===c?' sel':''}" data-l="cab" data-v="${c}">${n}</button>`).join('')}</div><h3>En el cuello</h3><div class="muestras txt">${CUE.map(([c,n])=>`<button class="muestra${(g.lleva.cue||'')===c?' sel':''}" data-l="cue" data-v="${c}">${n}</button>`).join('')}</div><button class="px oro mid" id="vale">${sigue?'Ir a la granja':'Listo'}</button>`);D.scrollTop=y;
 const ve=()=>G.foto(g,['f','d','e','i'][giro%4],0,'',0,$('gv'));ve();$('gira').onclick=()=>{giro++;Sonido.toque();ve()};
 D.querySelectorAll('[data-cara]').forEach(c=>{const k=c.dataset.cara,f=G.foto(k==='mio'?{...MIO,...(mio?g:{}),lleva:{}}:{de:k},'f');c.width=44;c.height=34;c.getContext('2d').drawImage(f,0,-1)});
 const lee=()=>g.nombre=$('nom').value.trim().slice(0,12);$('nom').onchange=lee;
 D.querySelectorAll('[data-de]').forEach(b=>b.onclick=()=>{lee();const de=b.dataset.de;if(de===g.de)return;g=de==='mio'?{...MIO,lleva:g.lleva,nombre:g.nombre}:{de,nombre:g.nombre,lleva:g.lleva};Sonido.miau(de==='lumiere'||de==='nami');pinta(sigue)});
 D.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{lee();g[b.dataset.k]=b.dataset.v;Sonido.toque();pinta(sigue)});
 D.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{lee();const{l,v}=b.dataset;if(v){g.lleva[l]=v;if(!S.tiene.includes(v))S.tiene.push(v)}else delete g.lleva[l];Sonido.toque();pinta(sigue)});
 $('vale').onclick=()=>{lee();for(const k in S.gato)delete S.gato[k];Object.assign(S.gato,g);S.pasos.gato=1;A.guarda();Granja.cambiaGato();A.pintaE();A.marcas();Sonido.miau();A.cierra();sigue?.()}};

/* ---- el aviso: uno al día como mucho, a las siete de la tarde, y solo si se activa ---- */
const cap=window.Capacitor,avisos=cap?.isNativePlatform?.()&&cap.Plugins?.LocalNotifications,ID=7;
const TXT=['Todo ha crecido sin ti. Como siempre.','Las ratas han convocado una reunión. Vas tarde.','Doña Clo pregunta por ti. No por cariño.','Hay alguien en la verja y no trae prisa.','Tu gato dice que ha trabajado mucho. Compruébalo.'];
const quita=()=>avisos?.cancel({notifications:[{id:ID}]}).catch(()=>{});
return{elige,foto,avisable:()=>!!avisos,
 comienzo(entra){Sonido.papel();foto(()=>entra())},
 async aviso(){if(S.aj.aviso){S.aj.aviso=false;quita()}else{let r='';try{r=(await avisos.requestPermissions()).display}catch{}S.aj.aviso=r==='granted';if(!S.aj.aviso)return A.ventana('<h2 id="dt">Falta el permiso</h2><p>Android no deja avisar a Campo Miau. Puedes permitirlo en los ajustes del móvil, en Notificaciones.</p><button class="px oro mid" data-x>Vale</button>')}A.guarda();Sonido.toque()},
 // Al salir se deja uno preparado; al volver se quita
 programa(sale){if(!avisos)return;quita()?.then(()=>{if(!sale||!S.aj.aviso)return;const d=new Date();d.setHours(19,0,0,0);if(d-Date.now()<3*36e5)d.setDate(d.getDate()+1);avisos.schedule({notifications:[{id:ID,title:'Campo Miau',body:al(TXT),schedule:{at:d,allowWhileIdle:false},smallIcon:'ic_aviso',iconColor:'#2B8A58'}]}).catch(()=>{})})}}
})();

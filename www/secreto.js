/* Aquí hay un secreto. Si juegas a Campo Miau, no sigas leyendo: es mejor encontrarlo.
   S.sec: p (trozos encontrados), ok (ya se ha bajado), dia y k (el trueque de hoy). */
window.Secreto=(()=>{
const A=Campo,{S,al,dice}=A,C=Cultivos,$=i=>document.getElementById(i),D=$('dlg'),N=()=>Negocio,W=160,H=112;
const EVA={de:'mio',nombre:'',pelo:'#c8b8a0',marca:'rayas',ojos:'#6fcf57',lleva:{cab:'gorra',cue:'panuelo'}};
/* ---- la escena: la granja de la foto, con techo de tierra ---- */
const FONDO=Gatos.sobre(Gatos.lienzo(W,H),()=>{grad(0,0,W,H,['#1c0f24','#3a2038','#5a3448']);for(let i=0;i<150;i++)px(i*53%W,i*29%72,i%3?'#2a1628':'#6a4256');
 for(let i=0;i<12;i++){const x=i*14+5,l=8+i*7%13;R(x,0,2,l,'#8a5a3c');R(x+(i%2?2:-2),l-3,2,6,'#8a5a3c');px(x+(i%2?3:-2),l+3,'#a87850')}
 E(80,20,46,30,'#7a4a50');E(80,20,32,21,'#a8684c');E(80,20,20,13,'#d89858');
 for(let x=0;x<W;x++)R(x,68+Math.sin(x/19)*2,1,H,'#3c9a58');for(let i=0;i<140;i++)px(i*37%W,73+i*23%38,i%2?'#6cc060':'#2a7a48');
 R(0,63,34,7,'#2c8ccc');for(let i=0;i<8;i++)R(i*5%30,64+i%5,4,1,'#a8e0f4');
 layer(()=>{R(38,42,44,28,'#fff6e0');P([[32,44],[88,44],[76,26],[44,26]],'#e04858');R(56,55,9,15,'#9a5c30');for(const x of[43,69])R(x,50,8,8,'#ffe98a');P([[44,28],[46,17],[53,26]],'#e8305a');P([[76,28],[74,17],[67,26]],'#e8305a');
  R(104,56,24,10,'#e8305a');R(111,45,12,12,'#e8305a');R(113,47,8,7,'#ffe98a');E(108,68,5,5,'#1a1030');E(125,67,7,7,'#1a1030');E(125,67,3,3,'#ffd23f');E(108,68,2,2,'#ffd23f')},'#0b0722',W,H);
 for(let j=0;j<2;j++)for(let i=0;i<8;i++){const x=10+i*9,y=90+j*10;R(x+1,y+2,2,5,'#d8c8b0');E(x+2,y,3.4,2.6,j?'#5ce0d8':'#8af0b0');px(x+1,y-1,'#fff')}});
const pinta=(c,quien,t)=>{c.width=W;c.height=H;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(FONDO,0,0);
 // La bombilla que hace de sol, y su cable
 const a=Math.sin(t/900)*.12,bx=80+Math.sin(a)*24,by=Math.cos(a)*22;x.strokeStyle='#1a1030';x.lineWidth=1;x.beginPath();x.moveTo(80,0);x.lineTo(bx,by-4);x.stroke();const g=x.createRadialGradient(bx,by,2,bx,by,58);g.addColorStop(0,'#fff2a8cc');g.addColorStop(.25,'#ffd86a66');g.addColorStop(1,'#ffd86a00');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#fffbe0';x.beginPath();x.arc(bx,by+1,5,0,7);x.fill();x.fillStyle='#6a5a78';x.fillRect(bx-2,by-6,4,4);
 for(let i=0;i<9;i++){const q=(t/5e3+i*.37)%1;x.fillStyle=`rgba(190,255,220,${Math.sin(q*3.14)*.8})`;x.fillRect((i*41+Math.sin(t/700+i)*4)%W|0,104-q*50|0,1,1)}
 if(quien){const e=t%2600<140?'cerrados':'';x.drawImage(Gatos.foto(EVA,'f',0,e,Math.sin(t/420)*1.2),104,54);x.drawImage(Gatos.foto(S.gato,'f',0,quien>1?'feliz':'',Math.sin(t/380+2)*1.2),70,57)}};
let id=0;const anima=(c,quien)=>{const j=A.job,k=++id,f=t=>{if(k!==id||A.job!==j||!c.isConnected)return;pinta(c,quien,t);setTimeout(()=>requestAnimationFrame(f),60)};f(performance.now())};

/* ---- la foto rota: cinco trozos, cada uno en un sitio ---- */
const T=['topo','pozo','sobre','huella','siesta'],COMO={topo:'Lo traían los topos, pegado a una patata. Ellos dicen que es un bocadillo.',pozo:'Ha salido del pozo. Tú no habías tirado esto.',sobre:'Venía en un sobre, entre las semillas. Alguien lo ha metido aposta.',huella:'Tu gato lo llevaba en la pata esta noche. No recuerda nada.',siesta:'Estaba bajo la barriga, muy doblado. Llevas días durmiendo encima.'};
const YA={topo:()=>S.n.mina>=3,pozo:()=>S.n.pozo>=6,sobre:()=>S.n.sobre>=3,huella:()=>S.hue.n>=7,siesta:()=>S.n.siesta>=6};
const van=()=>T.filter(k=>S.sec.p[k]).length;
const rota=c=>{pinta(c,0,0);const x=c.getContext('2d'),B=[0,29,66,92,131,W];T.forEach((k,i)=>{const si=S.sec.p[k];x.fillStyle=si?'#fff':'#1c1244';x.beginPath();const z=(b,s)=>{for(let j=0;j<=8;j++)x.lineTo(b+(b>0&&b<W?(j%2?3:-3):0)+s,j*H/8)};if(si){if(i){z(B[i],0);for(let j=8;j>=0;j--)x.lineTo(B[i]+(j%2?3:-3)+1.4,j*H/8)}}else{z(B[i],0);for(let j=8;j>=0;j--)x.lineTo(B[i+1]+(B[i+1]<W?(j%2?3:-3):0),j*H/8)}x.fill()})};
const trozo=k=>{S.sec.p[k]=Date.now();const n=van();A.guarda();Sonido.papel();Sonido.foto();A.ventana(`<h2 id="dt">Un trozo de foto</h2><div class="polaroid"><canvas id="cz"></canvas><p>${n} de ${T.length}</p></div><p>${COMO[k]}</p>${n===T.length?'<p>Ya está entera. La misma casa y el mismo tractor que en el anuncio. Pero en esta se ve el techo, y es de tierra.</p><p>Por detrás pone: «Baja cuando quieras. El cubo aguanta».</p>':n===1?'<p>Es un pedazo de una foto. Tiene que haber más.</p>':''}<button class="px oro mid" data-x>${n===T.length?'Mirar hacia el pozo':'Guardarlo en el álbum'}</button>`);rota($('cz'))};

/* ---- bajar ---- */
const HISTORIA=[[0,'','El cubo cruje, pero no opina. Tardas un rato en tocar suelo.'],[0,'','Hay una casa blanca, un tractor y vistas al mar. El mar es una gotera, pero con vistas.'],[1,'Evaristo','Anda, el nuevo. Has tardado. Pasa y no pises las setas, que alumbran.'],[1,'Evaristo','Yo vivía arriba, en la tuya. Bajé a por una patata y vi que aquí no llegaban las cartas del banco.'],[1,'Evaristo','El anuncio lo puse yo. La foto es de esta granja. Nadie preguntó a qué altura estaba.'],[1,'Evaristo','Los sobres sin etiqueta también son míos. Y lo del pozo. Las tardes aquí son largas.'],[2,'Evaristo','Toma, semillas de las mías. Vuelve cuando quieras. Y a Remedios, ni una palabra.']];
const cuenta=i=>{const[q,n,t]=HISTORIA[i],ult=i===HISTORIA.length-1;A.ventana(`<h2 id="dt">${n||'Abajo'}</h2><canvas id="ab" class="abajo"></canvas><p class="dicho">${n?`«${t}»`:t}</p><button class="px oro mid" id="sig">${ult?'Prometido':'Seguir'}</button>`);anima($('ab'),q);$('sig').onclick=()=>{if(!ult){Sonido.toque();return cuenta(i+1)}fin()};if(n)Sonido.miau()};
const fin=()=>{if(!S.sec.ok){S.sec.ok=Date.now();S.desv.solcito=(S.desv.solcito||0)+1;A.cobra(1500);Sonido.logro();A.cierra();A.regala('seta');A.guarda();A.marcas();setTimeout(()=>dice('También hay un sol en Adornos. Enroscado.',4e3),1200)}else A.cierra()};
// El trueque de cada día: algo corriente a cambio de algo bastante mejor
const trueque=()=>{const h=Misterios.dia();const l=C.BIENES.filter(c=>A.tiene(c)&&C.BIEN[c].vale<60&&!C.CULTIVO[c]?.tem),c=l[C.az(h*2.9)*l.length|0]||'tomate',n=Math.max(2,Math.min(12,Math.round(60/C.BIEN[c].vale))),m=['trufa','queso','luna','seta','lata','peluda','sonajero','miel'],k=m[C.az(h*6.1+3)*m.length|0],q=Math.max(1,Math.round(170/C.BIEN[k].vale));return{c,n,k,q}};
const HOLA=['Hoy ha hecho sol. Lo he cambiado por uno de bajo consumo.','¿Qué se dice de mí ahí arriba? Nada. Perfecto.','He oído tus gallinas. Mandan mucho, ¿no?','Los topos pasan por el salón sin saludar. No ven, pero se podrían disculpar.','Aquí siempre son las cinco. Es por el reloj, que está parado.','El tractor no arranca. Tampoco hay adónde ir. Está todo pensado.'];
const casa=()=>{const e=S.sec,h=Misterios.dia(),ya=e.dia===h,{c,n,k,q}=trueque();A.ventana(`<h2 id="dt">Evaristo</h2><canvas id="ab" class="abajo"></canvas><p class="dicho">«${HOLA[h%HOLA.length]}»</p><h3>El trueque de hoy</h3>${ya?'<p>Hecho. Mañana le apetecerá otra cosa.</p>':`<div class="trueque"><span><canvas data-d="${c}"></canvas>${N().tengo(c)}/${n}</span><i>por</i><span><canvas data-d="${k}"></canvas>${q}</span></div>`}<button class="px oro mid" id="cam"${!ya&&N().tengo(c)<n?' disabled':''}>${ya?'Subir':'Cambiar'}</button>${ya?'':'<button class="px" data-x>Subir</button>'}`);anima($('ab'),1);N().pintaD();
 $('cam').onclick=()=>{if(ya){Sonido.cerrar();return A.cierra()}if(N().tengo(c)<n)return;S.cesta[c]-=n;S.cesta[k]=N().tengo(k)+q;e.dia=h;A.guarda();Sonido.logro();A.marcas();casa()}};
const baja=()=>{Sonido.pozo();S.sec.ok?casa():cuenta(0)};

return{baja,puede:()=>van()===T.length,sabe:()=>!!S.sec.ok,
 album:()=>van()?`<h3>${van()===T.length?'Una foto entera':`Una foto rota: ${van()} de ${T.length}`}</h3><div class="polaroid"><canvas id="rota"></canvas></div>`:'',pintaAlbum(){if($('rota'))rota($('rota'))},
 // Un trozo cada vez, y nunca encima de otra ventana
 tic(){if(D.open||Adornos.activo||document.documentElement.dataset.v!=='granja'||Rarezas.eligiendo)return;const k=T.find(k=>!S.sec.p[k]&&YA[k]());if(!k||Date.now()-Math.max(0,...Object.values(S.sec.p))<6e5)return;trozo(k)}}
})();

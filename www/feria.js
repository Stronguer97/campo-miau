/* La feria: de viernes a domingo, una carpa junto al camino. Presentas una cosa y la puntúa un jurado que no es nada imparcial.
   S.fer: id (el lunes de esa semana), hecho, reg (jurados con detalle), oro, plata y bronce. Los gustos y las frases están aquí. */
window.Feria=(()=>{
const A=Campo,{S,al,dice}=A,C=Cultivos,V=Vecinos,$=i=>document.getElementById(i),D=$('dlg'),N=()=>Negocio;
const d=(w,h,f)=>Gatos.sobre(Gatos.lienzo(w,h),()=>layer(f,'#0b0722',w,h)),L=t=>t.split(' ');
const TIPO={huele:L('sardina queso trufa polo gatera punto lata empanada granizado infusion trufados'),suena:L('cascabel caja luna sonajero lata croquetas'),blando:L('ovillo queso flan bufanda peluda tortilla leche punto'),redondo:L('tomate ovillo cascabel queso calabaza patata trufa sonajero flan tortilla'),dulce:L('miel flan tarta luna infusion'),frio:L('polo granizado gazpacho leche'),pez:L('sardina punto lata empanada polo granizado'),rata:L('queso tarta croquetas leche'),huevo:L('huevo flan tortilla empanada croquetas tarta trufados'),plato:Object.keys(C.PLATO),raro:[...Object.keys(C.CRUCE),'trufa','calabaza','seta']};
const es=(c,t)=>t==='caro'?C.BIEN[c].vale>=100:t==='barato'?C.BIEN[c].vale<20:!!TIPO[t]?.includes(c);
const JUEZ={
 remedios:{n:'Remedios',si:'plato',no:'barato',p:'Solo respeta lo que ha pasado por una cocina. También se presenta.',bien:'Está casi tan rico como lo mío.',mal:'¿Esto es del suelo? Se nota.',psa:'Correcto. Como una sala de espera.'},
 eusebio:{n:'Eusebio',si:'huele',no:'dulce',p:'Ha perdido el olfato. Si algo le huele, es que vale mucho.',bien:'¡Huelo! ¡Vuelvo a oler!',mal:'Empalaga. Me ha dado un beso en la boca.',psa:'No me huele a nada. Como todo.'},
 angustias:{n:'Angustias',si:'blando',no:'suena',p:'Duerme mal y se asusta con cualquier ruido.',bien:'Me lo quiero poner de almohada.',mal:'¡Ha sonado! ¡Me ha mirado y ha sonado!',psa:'No me ha hecho daño. De momento.'},
 chispa:{n:'Chispa',si:'raro',no:'redondo',p:'Quiere algo que no haya visto nadie. Lo redondo ya lo vio.',bien:'¡Esto no lo tiene nadie! ¡Lo subo!',mal:'Una bola. Qué original.',psa:'Mono. Le falta un filtro.'},
 anselmo:{n:'Don Anselmo',si:'caro',no:'barato',p:'Solo mira la etiqueta del precio.',bien:'No sé qué es, pero cuesta. Notable alto.',mal:'¿Eso es el precio o la talla?',psa:'Precio razonable. Qué decepción.'},
 clo:{n:'Doña Clo',si:'redondo',no:'huevo',p:'Aprecia las curvas. De los huevos no quiere ni oír hablar.',bien:'Redondo. Como debe ser todo.',mal:'Lleva huevo. Se lo contaré a su madre.',psa:'Con más brío habría sido un seis.'},
 pez:{n:'El pez',si:'frio',no:'pez',p:'Juzga desde un cubo. Le gusta lo fresco y tiene familia en el mar.',bien:'Fresco. Como en casa.',mal:'Lo conocía. Era mi primo.',psa:'No concedo dieces. Ni deseos.'},
 rata:{n:'La delegada',si:'rata',no:'pez',p:'Representa a la quesería. Dice que no hay conflicto de intereses.',bien:'Ese queso lo hice yo. Un diez para mí.',mal:'Huele a cena de gato. Protesto.',psa:'El sindicato se abstiene.'},
 paco:{n:'Paco',fijo:5,p:'Ha ido a por cambio. Ha dejado un cinco escrito en un papel.',psa:'(Un papel con un cinco.)'}};
const PREMIO={oro:600,plata:300,bronce:120},CORTE={oro:23,plata:16},COLOR={oro:['#ffd23f','#c8841c','1'],plata:['#d8e0f4','#8a94b8','2'],bronce:['#e8a060','#9a5c30','3']},PUESTO={oro:'Primer puesto',plata:'Segundo puesto',bronce:'Tercer puesto'};

/* ---- calendario ---- */
const lunes=()=>{const h=new Date();return Misterios.dia(h)-(h.getDay()+6)%7};
let fuerza=null;const abierta=()=>fuerza??[5,6,0].includes(new Date().getDay()),ya=()=>S.fer.id===lunes()&&S.fer.hecho,lista=()=>S.n.envia>=8;
const semana=()=>{const f=S.fer,l=lunes();if(f.id!==l){f.id=l;f.hecho=0;f.reg=[];A.guarda()}return f};
const jurado=()=>{const l=lunes();return Object.keys(JUEZ).filter(k=>k!==S.gato.de&&!(k==='clo'&&!S.g.niv)&&!(k==='rata'&&!S.q.niv)).map((k,i)=>[k,C.az(l*3.17+i*11.3)]).sort((a,b)=>a[1]-b[1]).slice(0,3).map(a=>a[0])};
// El detalle que ablanda a cada uno: algo corriente que ya sabes conseguir
const detalle=k=>{const l=C.ORDEN.filter(c=>A.tiene(c)&&!C.CULTIVO[c].tem&&C.BIEN[c].vale<60),c=l[C.az(lunes()*5.3+Object.keys(JUEZ).indexOf(k)*7.7)*l.length|0]||'tomate';return[c,Math.max(1,Math.min(9,Math.round(40/C.BIEN[c].vale)))]};
const nota=(k,c)=>{const j=JUEZ[k];if(j.fijo)return[j.fijo,j.psa];const s=es(c,j.si),n=es(c,j.no),v=5+(s?4:0)-(n?4:0)+(C.BIEN[c].vale>=60?1:0)+(S.fer.reg.includes(k)?2:0);return[Math.max(1,Math.min(10,v)),s&&!n?j.bien:n&&!s?j.mal:j.psa]};

/* ---- dibujos ---- */
const CARPA=d(76,70,()=>{for(let y=0;y<26;y++)for(let x=0;x<72;x++){const w=6+y*1.15;if(Math.abs(x-36)<=w){const k=Math.floor((x-36)/w*3.5+3.5);R(x+1,9+y,1,1,k%2?'#fff6e0':y>19?'#b8203c':'#e8305a')}}for(let i=0;i<8;i++)E(5+i*9.3,36,4.6,4,i%2?'#fff6e0':'#e8305a');R(7,38,5,28,'#fff6e0');R(64,38,5,28,'#fff6e0');R(12,39,52,26,'#5a1c4a');R(12,39,9,26,'#e8305a');R(55,39,9,26,'#e8305a');R(19,39,2,26,'#b8203c');R(55,39,2,26,'#b8203c');R(24,52,28,13,'#c08a4c');R(24,52,28,3,'#ecc484');E(30,49,3,3,'#e8305a');E(38,48,3.5,3.5,'#ffd23f');E(46,49,3,3,'#7cdc70');R(37,0,2,10,'#8a5830');P([[39,0],[50,3],[39,7]],'#ffd23f')});
const CARTEL=d(44,40,()=>{R(20,18,4,21,'#7a4424');R(3,4,38,20,'#ecc484');R(3,21,38,3,'#b88848');P([[22,6],[33,14],[11,14]],'#e8305a');R(13,14,18,6,'#fff6e0');R(20,14,4,6,'#5a1c4a');R(22,3,1,4,'#7a4424')});
const medalla=k=>d(40,48,()=>{P([[8,0],[18,0],[24,20],[16,22]],'#e8305a');P([[32,0],[22,0],[16,20],[24,22]],'#4f8ae0');E(20,32,13,13,COLOR[k][1]);E(20,31,12,12,COLOR[k][0]);E(20,31,8.5,8.5,COLOR[k][1]);E(20,31,7.5,7.5,COLOR[k][0]);const n={1:[[19,26,3,10],[17,28,2,2],[17,35,7,2]],2:[[16,26,7,2],[22,27,2,4],[17,31,6,2],[16,32,2,4],[16,35,8,2]],3:[[16,26,7,2],[22,27,2,9],[18,30,4,2],[16,35,7,2]]}[COLOR[k][2]];for(const q of n)R(...q,'#5a2c10')});
const ME={},med=k=>ME[k]||=medalla(k);
const cara=(k,c)=>k==='pez'?A.copia(Misterios.PEZ,c):k==='clo'||k==='rata'?A.copia(Granja.animal(k,0),c):N().cara(k,c);
const pinta=()=>{N().pintaD();D.querySelectorAll('[data-j]').forEach(c=>cara(c.dataset.j,c))};

/* ---- ventanas ---- */
let que='';
const dias=()=>{const n=(5-new Date().getDay()+7)%7;return n===1?'mañana':n===0?'hoy':`dentro de ${n} días`};
const palmares=()=>{const f=S.fer,l=['oro','plata','bronce'].filter(k=>f[k]);return l.length?`<h3>Tus medallas</h3><div class="medallas">${l.map(k=>`<span><canvas data-me="${k}"></canvas>${f[k]}</span>`).join('')}</div>`:''};
const pintaM=()=>D.querySelectorAll('[data-me]').forEach(c=>A.copia(med(c.dataset.me),c));
const cerrada=()=>{N().abreV('feria',`<h2 id="dt">La feria</h2><p>${ya()?'Ya te has presentado esta semana. El jurado necesita descansar de ti.':`Abre ${dias()} y dura hasta el domingo. Guarda algo bueno para presentarlo.`}</p>${palmares()}<button class="px oro mid" data-x>Vale</button>`);pintaM()};
const feria=()=>{const f=semana(),j=jurado(),l=C.BIENES.filter(c=>N().tengo(c)>0);if(!l.includes(que))que='';
 N().abreV('feria',`<h2 id="dt">La feria</h2><p>Presenta una cosa y el jurado la puntúa. No son imparciales, y no lo disimulan.</p><h3>El jurado</h3><ul class="cesta jurado">${j.map(k=>{const q=JUEZ[k],[c,n]=detalle(k),r=f.reg.includes(k);return`<li><canvas data-j="${k}"></canvas><div><b>${q.n}</b><p>${q.p}</p></div>${q.fijo?'':r?'<p class="hecho">Se ha guardado tu detalle en el bolsillo.</p>':`<button class="px" data-reg="${k}"${N().tengo(c)<n?' disabled':''}>Tener un detalle: <canvas data-d="${c}"></canvas>${Math.min(n,N().tengo(c))}/${n}</button>`}</li>`}).join('')}</ul><h3>¿Qué presentas?</h3>${l.length?`<div class="ofrece">${l.map(c=>`<button data-o="${c}" class="saco${c===que?' sel':''}" aria-label="${C.BIEN[c].n}"><canvas data-d="${c}"></canvas><small>${N().tengo(c)}</small></button>`).join('')}</div>`:'<p class="falta">No llevas nada en la cesta. Vuelve antes del domingo.</p>'}<button class="px oro mid" id="pres"${que?'':' disabled'}>${que?`Presentar ${C.BIEN[que].un}`:'Elige algo'}</button>`);pinta();
 D.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{que=b.dataset.o;Sonido.toque();feria()});
 D.querySelectorAll('[data-reg]').forEach(b=>b.onclick=()=>{const k=b.dataset.reg,[c,n]=detalle(k);if(N().tengo(c)<n||f.reg.includes(k))return;S.cesta[c]-=n;f.reg.push(k);A.guarda();Sonido.papel();A.marcas();feria()});
 $('pres').onclick=()=>presenta(que)};
// El resultado se guarda antes de enseñarlo: cerrar a medias no pierde el premio
const presenta=c=>{const f=semana();if(!c||!N().tengo(c)||f.hecho||!abierta())return;const j=jurado(),no=j.map(k=>nota(k,c)),tot=no.reduce((a,b)=>a+b[0],0),m=tot>=CORTE.oro?'oro':tot>=CORTE.plata?'plata':'bronce',pri=m==='oro'&&!f.oro;
 S.cesta[c]--;f.hecho=1;f[m]=(f[m]||0)+1;N().cuenta('feria');A.cobra(PREMIO[m]);if(pri)S.desv.copa=(S.desv.copa||0)+1;que='';A.guarda();A.marcas();Sonido.redoble();
 const tabla=[['Tú',tot,1],[j.includes('remedios')?'Remedios se ha puesto un diez a sí misma.':'Remedios, con una tarta comprada.',m==='oro'?22:23],['Eusebio, con el tractor.',m==='bronce'?16:15]].sort((a,b)=>b[1]-a[1]);
 N().abreV('juicio',`<h2 id="dt">El jurado decide</h2><div class="cerca"><canvas id="cz"></canvas></div><ul class="cesta jurado juicio">${j.map((k,i)=>`<li style="--i:${i}"><canvas data-j="${k}"></canvas><div><b>${JUEZ[k].n}</b><p>«${no[i][1]}»</p></div><strong>${no[i][0]}</strong></li>`).join('')}</ul><div class="fallo"><h3>${PUESTO[m]}: ${tot} puntos</h3><ol class="tabla">${tabla.map(([t,n,yo])=>`<li${yo?' class="yo"':''}><span>${t}</span><b>${n}</b></li>`).join('')}</ol><p>Te dan ${N().bg(PREMIO[m])}${pri?' y una copa para la granja':''}. Lo que has presentado se lo ha comido el jurado.</p><button class="px oro mid" id="fin">${m==='oro'?'Levantar los brazos':'La semana que viene, más'}</button></div>`);A.dib(c,$('cz'));pinta();
 const job=A.job;no.forEach(([n],i)=>setTimeout(()=>{if(A.job===job)n>=8?Sonido.aviso():n<=3?Sonido.no():Sonido.sello()},700+i*800));setTimeout(()=>{if(A.job!==job)return;m==='oro'?Sonido.logro():Sonido.cobra(PREMIO[m]);A.copia(med(m),$('cz'))},3200);
 $('fin').onclick=()=>{Sonido.cerrar();A.cierra();if(pri)setTimeout(()=>dice('Tengo una copa. Está en Adornos. Póntela donde se vea.',4200),500)}};

const pon=()=>{if(!lista())return;const c=abierta()?CARPA:CARTEL;if(!S.pasos.feria){S.pasos.feria=1;let q=0;S.ador=S.ador.filter(a=>{if(Math.hypot(a.x-.1,a.z-4.55)>1.25)return true;S.desv[a.k]=(S.desv[a.k]||0)+1;q=1;return false});A.guarda();if(q)Granja.pintaAdornos()}Granja.feria(c)};
return{pon,entra:pon,tic:pon,abre(n){if(n!=='feria')return false;Sonido.papel();semana();abierta()&&!ya()?feria():cerrada();return true},
 marca(){Granja.avisa('feria',lista()&&abierta()&&!ya())},palmares:()=>lista()?palmares():'',pintaM,jurado,nota,set fuerza(v){fuerza=v}}
})();

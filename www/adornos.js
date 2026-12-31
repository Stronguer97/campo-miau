/* Adornos: el catálogo con sus dibujos, la tienda y la barra para colocarlos donde se quiera. Cómo se ven y se arrastran está en granja.js.
   S.ador son los puestos ({k,x,z,f}) y S.desv los guardados ({clase:cuántos}). */
window.Adornos=(()=>{
const A=Campo,{S,mil,al,dice}=A,$=i=>document.getElementById(i),D=$('dlg'),N=()=>Negocio,O='#0b0722',TOPE=80;
const d=(w,h,f)=>Gatos.sobre(Gatos.lienzo(w,h),()=>layer(f,O,w,h));
const tallo=(x,y,h)=>R(x,y,2,h,'#2f8a48'),flor=(x,y,k,r=2.6)=>{E(x,y,r,r,k);px(Math.round(x),Math.round(y),'#fff6c0')};
/* p: precio · r: radio que ocupa en metros · plano: se pisa · luz: altura de la bombilla · gusta: el gato va a usarlo · fps: varias láminas · tem: premio de esa temporada */
const ADORNO={
 losas:{n:'Losas',p:10,r:.28,plano:1,d:'Para no pisar el césped. Lo vas a pisar.',di:['Crujen. O soy yo.']},
 maceta:{n:'Maceta',p:40,r:.22,d:'Con flor. Sin garantía.',di:['Le he hablado. No contesta. Es la relación perfecta.','No la he tirado. Todavía.']},
 seta:{n:'Setas',p:60,r:.25,d:'No se comen. Se miran.',di:['Una me ha guiñado.','No son de comer. Son de sentarse.']},
 valla:{n:'Tramo de valla',p:30,r:.3,d:'Separa una cosa de otra. Tú verás cuál.',di:['Ahora hay un lado bueno y un lado malo.']},
 buzon:{n:'Buzón',p:90,r:.2,d:'Solo llega publicidad de quesos.',di:['Vacío. Alguien ha pensado en no escribirme.','Hay una factura. La cierro muy despacio.']},
 farolillo:{n:'Farolillo',p:120,r:.2,luz:42,d:'Se enciende solo cuando cae la noche.',di:['Tiene más horario que yo.']},
 cama:{n:'Cama para gatos',p:160,r:.42,gusta:1,d:'Se venderá sola. Dormirá en el suelo.',di:['Es comodísima. Prefiero la tierra.','He probado los dos lados. Me quedo con todo.']},
 gnomo:{n:'Gnomo con bigotes',p:200,r:.22,d:'Vigila de noche. De día disimula.',di:['Anoche estaba mirando para el otro lado.','No me gusta cómo me mira. Me gusta a mí mirarle así.']},
 flamenco:{n:'Flamenco',p:220,r:.2,d:'De plástico. Él no lo sabe.',di:['Lleva toda la vida a la pata coja. Respeto.','No le digas lo del plástico.']},
 rascador:{n:'Rascador',p:260,r:.3,gusta:1,d:'Para que dejes la puerta en paz.',di:['Uñas nuevas. Cuidado conmigo.','Muy bonito. Voy a seguir con la puerta.']},
 banco:{n:'Banco',p:300,r:.45,gusta:1,d:'Caben dos. Se sienta uno, muy ancho.',di:['Desde aquí se supervisa mejor.','Ocupado. Por mí.']},
 cajon:{n:'Caja gigante',p:450,r:.42,gusta:1,d:'Es una caja. Es gigante. No hay más que hablar.',di:['No estoy. Vuelve luego.','Aquí dentro soy otra persona.']},
 colada:{n:'Tendedero',p:500,r:.55,d:'Con calcetines. Todos distintos.',di:['Nadie sabe de quién es esa ropa.','Falta un calcetín. Siempre falta uno.']},
 fuente:{n:'Fuente del pez',p:900,r:.5,fps:5,d:'Escupe agua con mucha dignidad.',di:['Bebo aquí. El cuenco es para las visitas.','El pez y yo no nos hablamos.']},
 molino:{n:'Molino',p:1600,r:.4,fps:7,d:'No muele nada. Da vueltas y queda bien.',di:['Lo miro cinco minutos y se me pasa el día.','Gigantes, dice Don Anselmo. Qué cosas.']},
 estatua:{n:'Estatua de oro',p:5000,r:.4,d:'Eres tú. Más delgado.',di:['Han captado lo importante: las orejas.','Que nadie la limpie. Lo hago yo, a lametones.']},
 tractor:{n:'El tractor de la foto',p:8000,r:.75,d:'Existía. Lo tenía Eusebio debajo de una manta.',di:['Venía incluido. Lo he pagado dos veces.','No arranca. Pero cómo no arranca.']},
 farolluna:{n:'Farol de luna',p:0,r:.22,luz:52,tem:'caso',d:'Para que tu gato vea por dónde anda dormido.',di:['Da una luz muy de madrugada.','Yo no ando dormido. Me lo han contado.']},
 copa:{n:'Copa de la feria',p:0,r:.25,tem:'feria',d:'Primer premio. El jurado niega haber cobrado.',di:['La he ganado yo. Tú sujetabas la cesta.','Dentro cabe un gato. Lo he comprobado.']},
 solcito:{n:'Sol enroscable',p:0,r:.22,luz:60,tem:'secreto',d:'Ilumina como el de verdad y gasta menos.',di:['No lo mires fijamente. Ni lo desenrosques.','Me recuerda a alguien que no he visto nunca.']},
 arco:{n:'Arco de flores',p:0,r:.5,tem:'primavera',d:'Para entrar en los sitios como alguien.',di:['He pasado seis veces. Me aplaudo yo.']},
 sombrilla:{n:'Sombrilla y tumbona',p:0,r:.5,gusta:1,tem:'verano',d:'La playa del anuncio era esto.',di:['Vistas al mar. Si cierras los ojos.','No se admiten toallas. Ni niños. Ni tú.']},
 hojas:{n:'Montón de hojas',p:0,r:.45,gusta:1,tem:'otono',d:'Recién barrido. Por poco tiempo.',di:['Lo he desordenado para que respire.','Alguien ha gritado «¡bomba!». He sido yo.']},
 muneco:{n:'Gato de nieve',p:0,r:.35,tem:'invierno',d:'No se derrite en todo el año. No preguntes.',di:['Buen oyente. Frío en el trato.','Se parece a Lumiere. No se lo digas.']}};
const rueda=(x,y,r)=>{E(x,y,r,r,'#1a1030');E(x,y,r*.55,r*.55,'#ffd23f');E(x,y,r*.2,r*.2,'#c8741e')};
const losa=(x,y,w,k)=>{E(x,y,w,w*.5,k);E(x-1,y-1,w*.6,w*.25,'#d4cce8')};
const DIB={
 losas:[d(30,18,()=>{losa(8,6,6,'#a89cc8');losa(21,8,7,'#9a8ec0');losa(11,13,6,'#a89cc8')})],
 maceta:[d(22,34,()=>{tallo(10,10,14);P([[11,20],[3,14],[5,21]],'#54b45a');P([[11,18],[20,13],[17,20]],'#54b45a');for(let i=0;i<6;i++){const a=i*1.047;E(11+Math.cos(a)*5,8+Math.sin(a)*5,3,3,'#ff7aa8')}E(11,8,3,3,'#ffd23f');P([[4,23],[18,23],[16,33],[6,33]],'#c8643c');R(3,21,16,4,'#e08050');R(5,26,2,6,'#e08050')})],
 seta:[d(30,28,()=>{R(9,14,6,12,'#fff0dc');R(9,14,2,12,'#ffffff');E(12,11,11,8,'#e8305a');R(1,12,22,3,'#c02048');for(const[x,y,r]of[[7,8,2],[14,5,2.4],[18,11,1.6]])E(x,y,r,r*.8,'#fff');R(22,20,4,7,'#fff0dc');E(24,18,5,4,'#e8305a');px(23,16,'#fff');px(26,18,'#fff')})],
 valla:[d(36,26,()=>{for(const x of[3,15,27]){R(x,4,5,21,'#d8a864');R(x,4,2,21,'#ecc484');P([[x,4],[x+5,4],[x+2.5,0]],'#d8a864')}R(0,9,35,4,'#c08a4c');R(0,17,35,4,'#c08a4c');R(0,9,35,1,'#ecc484');R(0,17,35,1,'#ecc484')})],
 buzon:[d(24,38,()=>{R(10,18,4,19,'#7a4424');R(10,18,1,19,'#9a5c30');E(12,9,10,8,'#e8305a');R(2,9,20,10,'#e8305a');R(2,17,20,2,'#a81c40');E(8,5,4,2,'#ff8fa8');R(5,11,10,2,O);R(6,10,8,3,'#fff6e0');R(20,2,2,9,'#ffd23f');R(18,2,4,4,'#ffd23f')})],
 farolillo:[d(20,46,()=>{R(9,14,3,31,'#5a4888');R(9,14,1,31,'#8a74e0');R(5,42,11,3,'#5a4888');P([[4,6],[16,6],[14,17],[6,17]],'#ffe98a');P([[7,8],[12,8],[11,15],[8,15]],'#fff8d8');P([[2,6],[18,6],[10,0]],'#5a4888');R(5,17,10,2,'#5a4888')})],
 cama:[d(40,24,()=>{E(19.5,14,18,9,'#5a48b4');E(19.5,12,18,8,'#7a64d0');E(19.5,12,13,5.5,'#ff9ab8');E(17,11,9,3,'#ffc4d8');for(const x of[5,12,26,33])px(x,19,'#c8b8ff')})],
 gnomo:[d(24,38,()=>{P([[4,18],[20,18],[13,0]],'#e8305a');P([[7,17],[11,17],[12,4]],'#ff7a98');E(12,20,7,5,'#f0c8a0');R(8,19,2,2,O);R(14,19,2,2,O);E(12,22,2,1.4,'#ff8a8a');P([[5,23],[19,23],[12,33]],'#ffffff');R(1,22,6,1,'#fff');R(17,22,6,1,'#fff');P([[5,27],[19,27],[20,36],[4,36]],'#3a78cc');P([[7,24],[17,24],[12,32]],'#ffffff');R(4,35,7,3,'#5a2c1c');R(13,35,7,3,'#5a2c1c')})],
 flamenco:[d(28,42,()=>{R(13,25,2,16,'#c86a3a');E(14,21,10,6,'#ff7aa8');P([[22,18],[27,15],[23,24]],'#ff9ac0');E(12,19,6,3,'#ffb0c8');for(const[x,y]of[[6,17],[4,14],[4,11],[5,8],[7,6]])E(x,y,2.4,2.6,'#ff7aa8');E(9,5,4,3.4,'#ff7aa8');P([[12,4],[17,7],[13,9]],'#ffe0c0');P([[15,6],[17,7],[15,10]],O);R(8,4,2,2,O)})],
 rascador:[d(30,44,()=>{R(3,38,24,5,'#7a64d0');R(3,38,24,1,'#a894f0');R(12,10,6,29,'#d8a864');for(let y=11;y<38;y+=2)R(12,y,6,1,'#a8703c');for(const[a,b]of[[13,20],[15,23],[14,28]])R(a,b,1,5,'#fff0c8');E(15,8,13,5,'#5a48b4');E(15,6,13,5,'#8a74e0');E(13,5,7,2.4,'#a894f0');R(25,9,1,12,'#ffd23f');E(25,23,2.6,2.6,'#ff4f8b')})],
 banco:[d(46,28,()=>{for(const x of[5,37]){R(x,8,4,19,'#5a4888')}for(const y of[3,9]){R(1,y,43,4,'#c08a4c');R(1,y,43,1,'#ecc484')}R(0,17,45,5,'#d8a864');R(0,17,45,1,'#ffe0a8');R(0,21,45,1,'#8a5830')})],
 cajon:[d(44,40,()=>{R(5,14,34,25,'#d49c5c');R(5,14,34,9,'#3a1c20');P([[5,14],[0,5],[5,3],[11,14]],'#e0ac68');P([[39,14],[44,5],[39,3],[33,14]],'#e0ac68');R(5,22,34,17,'#d49c5c');R(5,22,34,2,'#ecc484');R(19,22,6,17,'#ecc484');R(9,30,7,2,'#8a5830');R(9,34,5,2,'#8a5830');for(const x of[29,33]){E(x,33,1.6,1.4,'#8a5830')}E(31,36,2.6,1.8,'#8a5830')})],
 colada:[d(60,40,()=>{for(const x of[2,55]){R(x,3,3,36,'#9a5c30');R(x,3,1,36,'#c08a4c')}R(3,6,54,1,'#fff');R(10,6,9,15,'#4fb8f0');R(10,6,9,3,'#fff');E(17,21,5,3,'#4fb8f0');P([[24,6],[38,6],[42,12],[38,14],[38,24],[24,24],[24,14],[20,12]],'#ffd23f');R(29,6,4,2,'#c8741e');R(45,6,8,12,'#ff8fb4');R(45,10,8,2,'#e8305a');E(47,18,4,3,'#ff8fb4');for(const x of[12,26,35,48])R(x,4,2,4,'#e8305a')})],
 fuente:[0,1,2].map(i=>d(48,52,()=>{E(23.5,41,22,9,'#8a7cb8');E(23.5,38,22,9,'#aea2d4');E(23.5,38,18,6.5,'#2c8ccc');E(20,37,10,3,'#6fd0f0');R(20,24,7,14,'#8a7cb8');R(20,24,2,14,'#c8bce8');E(24,18,9,7,'#4f9ec4');E(26,19,6,4,'#a8dcf0');P([[15,18],[8,12],[8,24]],'#2c6c94');R(28,15,3,3,'#fff');R(29,16,2,2,O);P([[24,11],[20,6],[29,9]],'#2c6c94');for(let k=0;k<6;k++){const u=(k+i/3)/6,x=33+u*9,y=17-Math.sin(u*3.1)*9+u*20;R(x,y,2,3,k%2?'#dff8ff':'#8ae0f8')}E(41,37,3+i,1.2,'#dff8ff')})),
 molino:[0,1,2].map(i=>d(52,66,()=>{P([[17,26],[34,26],[39,65],[12,65]],'#fff0d8');P([[17,26],[22,26],[19,65],[12,65]],'#ffffff');P([[14,27],[37,27],[25.5,12]],'#5a48b4');P([[14,27],[24,27],[25,13]],'#7a64d0');R(22,50,8,15,'#9a5c30');R(28,57,1,2,'#ffd23f');R(23,36,6,6,'#8ad4ec');R(25,36,1,6,'#5a2c1c');for(let k=0;k<4;k++){const a=k*1.571+i*.524,c=Math.cos(a),s=Math.sin(a),q=(u,v)=>[25.5+c*u-s*v,24+s*u+c*v];P([q(3,0),q(22,0),q(22,6),q(5,6)],'#ffe8c8');P([q(3,-1),q(23,-1),q(23,1),q(3,1)],'#9a5c30');P([q(12,0),q(13,0),q(13,6),q(12,6)],'#c08a4c')}E(25.5,24,2.8,2.8,'#e8305a')})),
 estatua:[d(36,58,()=>{R(4,46,28,11,'#8a7cb8');R(4,46,28,2,'#c8bce8');R(1,54,34,4,'#6a5c98');R(11,50,14,3,'#ffd23f');const a='#ffc42c',b='#ffe98a',c='#c8821c';E(18,38,10,9,a);E(18,34,8,9,a);E(15,34,3,8,b);E(18,18,11,9,a);P([[8,14],[9,3],[17,11]],a);P([[28,14],[27,3],[19,11]],a);P([[10,11],[11,6],[14,11]],c);P([[26,11],[25,6],[22,11]],c);E(13,14,4,3,b);R(12,18,3,2,c);R(21,18,3,2,c);R(17,21,2,1,c);R(27,30,4,3,a);R(29,18,3,13,a);R(11,44,5,3,c);R(20,44,5,3,c);px(30,17,b)})],
 tractor:[d(76,54,()=>{R(24,22,46,16,'#e8305a');R(24,22,46,3,'#ff7a90');R(60,24,10,12,'#c02048');for(let i=0;i<4;i++)R(62,26+i*3,7,1,'#ffd23f');R(20,4,28,3,'#e8305a');R(18,2,32,4,'#c02048');R(22,6,3,18,'#5a1030');R(43,6,3,18,'#5a1030');R(26,8,16,12,'#a8e0f4');R(28,9,4,6,'#e8f8ff');R(56,8,4,15,'#5a4888');R(55,6,6,3,'#5a4888');R(12,20,20,20,'#e8305a');E(18,24,15,6,'#e8305a');R(6,23,24,3,'#ff7a90');rueda(18,38,15);rueda(60,43,10);R(68,34,4,4,'#ffe98a')})],
 farolluna:[d(28,56,()=>{R(13,20,3,35,'#5a4888');R(13,20,1,35,'#8a74e0');R(8,52,13,3,'#5a4888');for(let y=0;y<24;y++)for(let x=0;x<24;x++)if((x-12)**2+(y-12)**2<=121&&(x-17)**2+(y-9)**2>74)px(x+1,y,(x+y)%5?'#ffe98a':'#fff8d8');R(20,8,2,2,'#fff');R(22,14,1,1,'#fff')})],
 copa:[d(40,50,()=>{R(8,42,24,7,'#7a4424');R(8,42,24,2,'#a8683c');R(17,30,6,12,'#d8961c');R(12,38,16,4,'#ffd23f');P([[8,6],[32,6],[28,26],[22,31],[18,31],[12,26]],'#ffd23f');P([[25,8],[31,8],[27,25],[23,28]],'#d8961c');R(8,5,24,3,'#ffe98a');R(3,8,5,2,'#ffd23f');R(3,8,2,10,'#ffd23f');R(4,17,7,2,'#ffd23f');R(32,8,5,2,'#d8961c');R(35,8,2,10,'#d8961c');R(29,17,7,2,'#d8961c');R(13,10,3,12,'#fff8d0');E(20,16,3,2.4,'#a85c14');for(const x of[16,20,24])E(x,12,1.3,1.5,'#a85c14')})],
 solcito:[d(38,58,()=>{R(17,32,4,25,'#5a4888');R(17,32,1,25,'#8a74e0');R(11,54,16,3,'#5a4888');for(let i=0;i<8;i++){const a=i*.785;R(18+Math.cos(a)*15,16+Math.sin(a)*15,3,3,'#ffb02c')}E(19,17,11,11,'#ffd23f');E(17,14,7,6,'#fff2a8');R(14,28,10,5,'#9aa4c4');R(14,30,10,1,'#6a7498');R(14,17,2,3,'#5a2c10');R(22,17,2,3,'#5a2c10');R(16,22,6,1,'#5a2c10')})],
 arco:[d(60,62,()=>{for(let i=0;i<=30;i++){const a=3.1416+i/30*3.1416,x=29.5+Math.cos(a)*23,y=27+Math.sin(a)*22;E(x,y,4,4,i%2?'#2f8a48':'#54b45a')}for(const x of[6.5,52.5])for(let y=27;y<60;y+=4)E(x,y,4,4,y%8===3?'#2f8a48':'#54b45a');for(let i=0;i<=12;i++){const a=3.1416+i/12*3.1416;flor(29.5+Math.cos(a)*23,27+Math.sin(a)*22,['#ff7aa8','#ffe98a','#c89aff','#ffffff'][i%4],3.2)}for(let y=34;y<58;y+=8){flor(6,y,'#ff7aa8',3);flor(53,y+3,'#c89aff',3)}})],
 sombrilla:[d(60,54,()=>{R(26,14,2,36,'#fff0d8');for(let k=0;k<6;k++)P([[27,3],[3+k*8,19],[11+k*8,19]],k%2?'#ffffff':'#e8305a');for(let k=0;k<6;k++)E(7+k*8,19,4,2.4,k%2?'#ffffff':'#e8305a');R(26,0,2,4,'#ffd23f');P([[26,44],[50,44],[59,28],[55,26],[47,39],[26,39]],'#4fb8f0');P([[26,41],[47,41],[56,27],[54,26],[46,39],[26,39]],'#a8e4ff');for(const x of[28,46])R(x,44,3,8,'#9a5c30')})],
 hojas:[d(48,28,()=>{E(23.5,18,22,9,'#a83c24');E(23,14,16,9,'#c8562a');E(22,10,9,6,'#e07030');for(let i=0;i<46;i++){const a=i*2.4,r=Math.sqrt(i/46),x=23+Math.cos(a)*r*19,y=15+Math.sin(a)*r*9;R(x,y,3,2,['#ffb04a','#e8602c','#c83c30','#ffd878'][i%4])}P([[32,6],[36,0],[38,7]],'#c83c30')})],
 muneco:[d(34,48,()=>{E(17,36,13,11,'#ffffff');E(17,39,11,7,'#dce6ff');E(17,35,10,9,'#ffffff');E(17,17,9.5,9,'#ffffff');P([[8,11],[9,2],[15,8]],'#ffffff');P([[26,11],[25,2],[19,8]],'#ffffff');P([[10,9],[10,5],[13,8]],'#ff9ab8');P([[24,9],[24,5],[21,8]],'#ff9ab8');R(12,15,3,3,O);R(20,15,3,3,O);P([[15,19],[20,19],[17,22]],'#ff8a3a');for(const s of[0,1])R(s?26:2,19,6,1,'#7a4424');R(9,25,17,4,'#e8305a');R(21,27,4,10,'#e8305a');R(21,30,4,2,'#ffd23f');for(const y of[33,39])R(16,y,3,3,O)})]};
const ORDEN=Object.keys(ADORNO),mini=(k,c)=>A.copia(DIB[k][0],c);

/* ---- la tienda ---- */
const guardados=k=>S.desv[k]||0;
const tienda=()=>{const n=S.ador.length,l=ORDEN.filter(k=>!ADORNO[k].tem||guardados(k)||S.ador.some(a=>a.k===k)).sort((a,b)=>!!guardados(b)-!!guardados(a));
 N().abreV('adornos',`<h2 id="dt">Adornos</h2>${N().SALDO}${n?`<button class="px" id="recol">Mover los que ya hay</button>`:'<p>Ponlos donde quieras. Se pueden mover y guardar sin perder nada.</p>'}<ul class="cesta venta ador">${l.map(k=>{const q=ADORNO[k],g=guardados(k);return`<li><span><canvas data-ad="${k}"></canvas></span><div><b>${q.n}</b><p>${q.d}</p></div><div class="dos">${g?`<button class="px oro" data-pon="${k}">Colocar${g>1?` (${g})`:''}</button>`:''}${q.tem?'':`<button class="px verde" data-compra="${k}"${S.big<q.p?' disabled':''}>${N().bg(q.p)}</button>`}</div></li>`}).join('')}</ul><p class="pie">Cada temporada regala un adorno que no se vende.</p>`);
 D.querySelectorAll('[data-ad]').forEach(c=>{mini(c.dataset.ad,c);const e=Math.floor(Math.min(3,124/c.width,92/c.height)*2)/2;c.style.width=c.width*e+'px';c.style.height=c.height*e+'px'});if($('recol'))$('recol').onclick=()=>{Sonido.toque();edita()};
 D.querySelectorAll('[data-pon]').forEach(b=>b.onclick=()=>coloca(b.dataset.pon));
 D.querySelectorAll('[data-compra]').forEach(b=>b.onclick=()=>{const k=b.dataset.compra;if(n>=TOPE)return dice('Aquí ya no cabe ni una maceta.');if(!A.paga(ADORNO[k].p))return Sonido.no();S.desv[k]=guardados(k)+1;A.guarda();Sonido.cobra(20);coloca(k)})};

/* ---- la barra de colocar ---- */
// act: {k, i: cuál de los puestos se mueve o -1 si sale del desván}; null mientras se elige cuál mover
let modo='',act=null;const B=$('coloca'),raiz=document.documentElement;
const barra=()=>{raiz.classList.toggle('coloca',!!modo);if(!modo)return;B.innerHTML=act?`<h2>${ADORNO[act.k].n}. Arrastra hasta su sitio</h2><div class="dos"><button class="px" id="cGir">Girar</button><button class="px" id="cGua">Guardar</button><button class="px oro" id="cPon">Poner</button></div>`:'<h2>Toca un adorno para moverlo</h2><div class="dos"><button class="px oro" id="cFin">Listo</button></div>';
 if(act){$('cGir').onclick=()=>{Sonido.toque();Granja.giraFantasma()};$('cGua').onclick=()=>{if(act.i>=0){S.ador.splice(act.i,1);S.desv[act.k]=guardados(act.k)+1;A.guarda()}Sonido.cerrar();sigue()};$('cPon').onclick=pon}else $('cFin').onclick=()=>{Sonido.cerrar();fin()}};
const sigue=()=>{act=null;Granja.fantasma(null);Granja.pintaAdornos();if(modo==='edita'&&S.ador.length)barra();else fin()};
const fin=()=>{modo='';act=null;Granja.fantasma(null);Granja.editando(false);Granja.pintaAdornos();barra();A.mandos();A.marcas()};
const coloca=k=>{modo='pon';act={k,i:-1};A.cierra();Granja.margen(120);Granja.fantasma({k,f:0});barra()};
const edita=()=>{modo='edita';act=null;A.cierra();Granja.margen(120);Granja.editando(true);barra()};
const pon=()=>{const g=Granja.fantasmaEn();if(!g.ok){Sonido.no();return dice(al(['Ahí no cabe.','Ahí no. Molesta.','Un poco más allá.']))}
 const q={k:act.k,x:g.x,z:g.z,f:g.f};if(act.i>=0)S.ador[act.i]=q;else{if(!guardados(act.k))return fin();S.desv[act.k]--;if(!S.desv[act.k])delete S.desv[act.k];S.ador.push(q);N().cuenta('adorna')}A.guarda();Sonido.obra();const k=act.k,otra=modo==='pon'&&guardados(k);sigue();Granja.botaAdorno(q);if(otra)coloca(k)};
const DBO=Gatos.sobre(Gatos.lienzo(16,15),()=>{R(4,9,8,5,'#e08050');R(3,8,10,2,'#c8643c');R(7,4,2,4,'#54b45a');for(const[x,y]of[[8,1],[5,3],[11,3]])E(x,y,2,2,'#ff7aa8');px(8,3,'#ffd23f')});
A.boton($('lAdo'),DBO);$('lAdo').onclick=()=>{Sonido.papel();tienda()};
const va={};
return{ADORNO,DIB,ORDEN,tienda,mini,
 get activo(){return modo},
 // Tocar uno: en la granja contesta el gato; mientras se colocan, se coge
 toca(i){const a=S.ador[i];if(modo==='edita'&&!act){act={k:a.k,i};Sonido.toque();Granja.fantasma({...a,i});return barra()}if(modo)return;const l=ADORNO[a.k].di,n=va[a.k]=(va[a.k]??-1)+1;Sonido.toc();dice(l[n%l.length])},
 usa(a){if(Math.random()<.5)dice(al(ADORNO[a.k].di))},
 regala(k){S.desv[k]=guardados(k)+1;A.guarda();setTimeout(()=>{A.ventana(`<h2 id="dt">${ADORNO[k].tem==='caso'?'Un adorno para ti':'Adorno de temporada'}</h2><div class="cerca"><canvas id="cz"></canvas></div><h3>${ADORNO[k].n}</h3><p>${ADORNO[k].d}</p><button class="px oro mid" id="ya">Colocarlo</button><button class="px" data-x>Luego</button>`);mini(k,$('cz'));$('ya').onclick=()=>coloca(k)},500)},
 // Botón Atrás: deja las cosas como estaban
 atras(){if(!modo)return false;fin();return true}}
})();

/* Los cultivos: cuánto tardan, cuántas plantas caben, cuánto valen en bigotes, a cuántas cosechas se conseguía la semilla antes de las misiones (pide) y cómo se dibujan. Para añadir uno, una entrada en CULTIVO y sus dibujos en DIB. */
window.Cultivos=(()=>{
const{lienzo,sobre}=Gatos,O='#0b0722',CLA='#7cdc70',VE='#3fae58',TA='#2f8a48',MIN=6e4;
const d=(w,h,f)=>sobre(lienzo(w,h),()=>layer(f,O,w,h));
const hoja=(x,y,f)=>{P([[x,y],[x+f*7,y-5],[x+f*8,y-1],[x+f*3,y+2]],VE);px(x+f*4,y-2,CLA);px(x+f*5,y-2,CLA)};
const cascabel=(a,b,r,k='#ffc42c',l='#fff2a8',s='#a8601c')=>{E(a,b,r,r,k);E(a-r*.28,b-r*.36,r*.3,r*.26,l);R(a-r+1,b+1,r*2-1,1,s);R(a,b+2,1,Math.max(1,r-2.5),'#5a2a10')};
const pez=()=>{P([[12,24],[6,31],[18,31]],'#2c6c94');E(12,14,5.5,11,'#4f9ec4');E(14,14,3,9,'#dff4fa');P([[7,12],[3,17],[8,18]],'#2c6c94');E(11,7,2,2,'#fff');R(11,7,1,1,O);R(8,12,1,8,'#2c6c94');px(10,11,'#a8e0f4');px(10,15,'#a8e0f4')};
// joven: aún crece · maduro: se puede recoger · fruto: lo que vuela a la cesta y sale en los menús
const DIB={
 brote:d(18,14,()=>{R(8,6,2,7,TA);hoja(9,8,1);hoja(9,7,-1)}),
 ovillo:{joven:d(20,22,()=>{R(9,9,2,12,TA);hoja(10,18,1);hoja(10,16,-1);E(10,7,4,4,'#c83466');px(8,6,'#ff7aa8');px(9,5,'#ff7aa8')}),
  maduro:d(24,32,()=>{R(11,16,2,15,TA);hoja(12,28,1);hoja(12,25,-1);E(12,10,8,8,'#e0407a');E(10,7,4,3,'#ff7aa8');for(let i=0;i<7;i++){px(6+i,12-i,'#a81c50');px(8+i,14-i,'#a81c50');px(11+i,16-i,'#ffb0c8')}R(18,15,1,5,'#ff7aa8');px(19,20,'#ff7aa8')}),
  fruto:Dibujos.simbolo('ovillo')},
 sardina:{joven:d(20,20,()=>{hoja(10,18,1);hoja(10,18,-1);E(10,13,3.5,5,'#4f9ec4');P([[10,9],[4,2],[16,2]],'#2c6c94');px(9,12,'#a8e0f4')}),
  maduro:d(24,34,()=>{hoja(12,32,1);hoja(12,32,-1);hoja(13,29,1);pez()}),fruto:Dibujos.simbolo('sardina')},
 cascabel:{joven:d(22,24,()=>{R(10,6,2,17,TA);hoja(11,21,1);hoja(11,19,-1);for(const[a,b]of[[6,11],[16,9],[11,5]])E(a,b,2.6,2.6,'#8ab84a'),px(a-1,b-1,'#d8f098')}),
  maduro:d(26,32,()=>{R(12,8,2,23,TA);hoja(13,29,1);hoja(13,27,-1);cascabel(7,14,5.5);cascabel(19,11,5.5);cascabel(13,5,4)}),
  fruto:d(28,28,()=>{R(12,1,5,4,'#a8601c');R(13,2,3,2,'#ffe98a');cascabel(14,15,10)})},
 caja:{joven:d(24,20,()=>{hoja(12,18,1);hoja(11,18,-1);R(6,7,12,9,'#c08848');R(6,7,12,3,'#e0ac68');R(11,7,2,9,'#ecc484')}),
  maduro:d(28,28,()=>{hoja(14,26,1);hoja(13,26,-1);R(5,11,18,13,'#c08848');R(5,11,18,5,'#3a1c20');P([[5,11],[0,7],[3,5],[9,11]],'#e0ac68');P([[23,11],[28,7],[25,5],[18,11]],'#e0ac68');R(8,13,2,2,'#ffd23f');R(14,13,2,2,'#ffd23f');R(5,16,18,8,'#d49c5c');R(12,16,4,8,'#ecc484');R(7,20,3,2,'#8a5830')}),
  fruto:d(28,28,()=>{R(4,9,20,16,'#d49c5c');R(4,9,20,6,'#3a1c20');P([[4,9],[0,4],[4,2],[9,9]],'#e0ac68');P([[24,9],[28,4],[24,2],[19,9]],'#e0ac68');R(9,11,3,3,'#ffd23f');R(16,11,3,3,'#ffd23f');R(4,15,20,1,'#ecc484');R(12,15,4,10,'#ecc484');R(6,20,4,2,'#8a5830')})},
 tomate:{joven:d(22,22,()=>{R(10,8,2,13,'#7a4a24');E(11,10,7,7,TA);E(8,7,4,3,'#54b45a');for(const[a,b]of[[7,12],[14,8],[13,14]])E(a,b,2,2,'#a8d85a')}),
  maduro:d(26,30,()=>{R(12,8,2,21,'#7a4a24');E(13,14,10,10,TA);E(9,9,5,4,'#54b45a');for(const[a,b]of[[7,15],[17,11],[14,20],[20,19],[11,8]]){E(a,b,3,3,'#e8305a');px(a-1,b-1,'#ffb0b8')}}),
  fruto:d(28,28,()=>{E(14,16,11,9.5,'#e8305a');E(9,12,3.5,2.5,'#ff8fa8');P([[14,8],[6,6],[11,11]],TA);P([[14,8],[22,6],[17,11]],TA);P([[14,8],[13,14],[16,14]],VE);R(13,3,2,5,TA)})},
};
/* Temporadas: una por semana, de lunes a domingo, para todo el mundo igual. ?tem= la fuerza en las pruebas */
const TEMPORADA={primavera:{n:'Primavera',la:'la primavera',c:'gatera'},verano:{n:'Verano',la:'el verano',c:'polo'},otono:{n:'Otoño',la:'el otoño',c:'calabaza'},invierno:{n:'Invierno',la:'el invierno',c:'bufanda'}};
const fuerza=new URLSearchParams(location.search).get('tem');
const temporada=(d=new Date())=>{const l=new Date(d.getFullYear(),d.getMonth(),d.getDate()-(d.getDay()+6)%7),i=Math.round((Date.UTC(l.getFullYear(),l.getMonth(),l.getDate())-Date.UTC(2026,11,28))/6048e5),K=['invierno','primavera','verano','otono'],k=TEMPORADA[fuerza]?fuerza:K[(i%4+4)%4];return{k,id:`${k}${i}`,fin:+new Date(l.getFullYear(),l.getMonth(),l.getDate()+7),...TEMPORADA[k]}};
const CULTIVO={
 tomate:{n:'Tomates',uno:'tomate',un:'un tomate',min:1,vale:2,cabe:9,pide:0,d:'Normales y corrientes. Alguien tenía que serlo.',frase:['Un tomate. Qué exótico.','Esto lo comen los humanos, ¿no?']},
 ovillo:{n:'Ovillos',uno:'ovillo',un:'un ovillo',min:3,vale:4,cabe:9,pide:0,d:'De lana, de los que ruedan. Imposible recogerlos sin perseguirlos.',frase:['Este me lo quedo yo.','No lo persigo. Lo acompaño.']},
 sardina:{n:'Sardinas de secano',uno:'sardina de secano',un:'una sardina',min:20,vale:10,cabe:9,pide:27,d:'Crecen en tierra y no quieren hablar del mar.',frase:['Frescas y sin espinas. Mentira.','¿Y si cenamos ya?']},
 cascabel:{n:'Cascabeles',uno:'cascabel',un:'un cascabel',min:120,vale:26,cabe:9,pide:72,d:'Los ponen en los collares para saber dónde estás. Aquí los cultivas tú.',frase:['Así no hay quien aceche.','Clin, clin. Qué vergüenza.']},
 caja:{n:'Cajas de cartón',uno:'caja de cartón',un:'una caja',min:360,vale:90,cabe:4,pide:126,d:'Salen vacías. Nadie explica lo de los ojos.',frase:['Si quepo, es mía.','Dentro hay alguien. Ah, no: soy yo.']},
 // Cada temporada trae el suyo. Solo se siembra esa semana, pero lo sembrado crece y se vende siempre
 gatera:{n:'Hierba gatera',uno:'hierba gatera',plu:'hierbas gateras',un:'una hierba gatera',min:45,vale:18,cabe:9,pide:0,tem:'primavera',d:'Para uso medicinal. Muy medicinal.',frase:['Veo colores. Más de los que hay.','Me he enamorado de una piedra.']},
 polo:{n:'Polos de atún',uno:'polo de atún',plu:'polos de atún',un:'un polo de atún',min:45,vale:18,cabe:9,pide:0,tem:'verano',d:'Crecen ya congelados. La ciencia mira hacia otro lado.',frase:['Se me ha congelado el bigote.','Refresca y repite. Repite mucho.']},
 calabaza:{n:'Calabazas con cara',uno:'calabaza con cara',plu:'calabazas con cara',un:'una calabaza con cara',min:45,vale:18,cabe:9,pide:0,tem:'otono',d:'La cara ya la traen. El gesto depende del día.',frase:['Esta se parece a mi tío.','No le sostengas la mirada.']},
 bufanda:{n:'Bufandas',uno:'bufanda',un:'una bufanda',min:45,vale:18,cabe:9,pide:0,tem:'invierno',d:'Crecen hacia arriba. Nadie ha visto dónde acaban.',frase:['Pica. Me la quedo.','Abriga hasta el pensamiento.']}
};
// Lo que dan los animales. Con los cultivos forma BIEN: todo lo que se guarda, se vende y se encarga. tope: entre cuántos se pide
const PRODUCTO={
 leche:{n:'Leche de rata',uno:'leche',plu:'leches',un:'una leche',vale:14,tope:[2,6],de:'q',d:'Sabe a leche. No preguntes más.'},
 queso:{n:'Quesos',uno:'queso',un:'un queso',vale:60,tope:[1,3],de:'q',d:'Curado por profesionales de cuatro patas.'},
 huevo:{n:'Huevos',uno:'huevo',un:'un huevo',vale:12,tope:[3,8],de:'g',d:'Redondos por un lado. Por el otro, casi.'}};
// Cruces: salen a veces cuando dos cultivos crecen en huertos vecinos. No se siembran ni se encargan
const CRUCE={
 punto:{n:'Sardina de punto',uno:'sardina de punto',plu:'sardinas de punto',un:'una sardina de punto',vale:90,de:['ovillo','sardina'],d:'Abriga y huele. A partes iguales.',pista:'Huele a mar y a jersey.'},
 sonajero:{n:'Tomate sonajero',uno:'tomate sonajero',plu:'tomates sonajero',un:'un tomate sonajero',vale:130,de:['tomate','cascabel'],d:'Avisa cuando está maduro. Y cuando no, también.',pista:'Rojo, redondo y nada discreto.'},
 lata:{n:'Lata de sardinas',uno:'lata de sardinas',plu:'latas de sardinas',un:'una lata de sardinas',vale:260,de:['sardina','caja'],d:'La naturaleza es sabia y trae abrelatas.',pista:'Alguien metió algo del mar en otra cosa.'},
 peluda:{n:'Caja peluda',uno:'caja peluda',plu:'cajas peludas',un:'una caja peluda',vale:320,de:['ovillo','caja'],d:'Si la cierras, ronronea. Si la abres, también.',pista:'Un cartón con mucha lana.'}};
const cruza=(a,b)=>Object.keys(CRUCE).find(k=>CRUCE[k].de.includes(a)&&CRUCE[k].de.includes(b)&&a!==b);
const TOPE={tomate:[4,9],ovillo:[3,9],sardina:[2,7],cascabel:[2,6],caja:[1,3],gatera:[2,6],polo:[2,6],calabaza:[2,6],bufanda:[2,6]};for(const c in TOPE)CULTIVO[c].tope=TOPE[c];
const BIEN={...CULTIVO,...PRODUCTO,...CRUCE};
Object.assign(DIB,{
 leche:{fruto:d(28,28,()=>{P([[10,8],[18,8],[21,13],[21,25],[7,25],[7,13]],'#dfe8ff');R(8,14,12,10,'#ffffff');R(10,3,8,5,'#4a5ab0');R(10,3,8,1,'#8a9ae8');R(18,14,2,10,'#b8c4ec');R(9,16,2,5,'#fff');E(13,18,2.5,2,'#9a94b8');E(11,16,1.2,1.2,'#9a94b8');E(15,16,1.2,1.2,'#9a94b8')})},
 queso:{fruto:d(28,28,()=>{P([[2,17],[18,6],[26,13],[26,16]],'#ffe070');R(2,17,24,8,'#ffc42c');R(2,23,24,2,'#d88a1c');E(9,20,2.5,2,'#c8741e');E(19,21,2,1.6,'#c8741e');E(17,12,2.4,1.5,'#e8a020');E(23,18,1.4,1.2,'#c8741e')})},
 huevo:{fruto:d(28,28,()=>{E(14,16,8.5,10,'#ffe8c8');E(14,12,6.5,7,'#ffe8c8');E(11,11,2.5,3,'#ffffff');R(9,23,10,2,'#e0b890');px(17,14,'#d8a878');px(12,19,'#d8a878');px(18,19,'#d8a878')})}});
// Cultivos de temporada
const cara_=(x,y)=>{P([[x-5,y-1],[x-1,y-1],[x-3,y-5]],O);P([[x+2,y-1],[x+6,y-1],[x+4,y-5]],O);R(x-5,y+2,12,2,O);R(x-3,y+2,2,1,'#ffb04a');R(x+3,y+2,2,1,'#ffb04a')};
const cala=(x,y,e)=>{E(x-6*e,y,6*e,7*e,'#d8641c');E(x+6*e,y,6*e,7*e,'#d8641c');E(x,y,7*e,8*e,'#f08a2c');E(x-3*e,y-4*e,2.4*e,2*e,'#ffc070')};
const poloo=()=>{R(12,21,4,8,'#d8a864');R(12,21,1,8,'#ecc484');E(14,8,8,6,'#4f9ec4');R(6,8,16,14,'#4f9ec4');R(6,15,16,7,'#ff8fb4');R(6,14,16,2,'#dff4fa');R(8,6,2,13,'#a8e0f4');R(16,9,2,2,'#fff');R(17,9,1,1,O);P([[10,2],[13,3],[8,8]],'#0b0722')};
const lazo=(x,y,n)=>{for(let i=0;i<n;i++){const k=['#e8305a','#ffffff','#2fb87a','#ffffff'][i>>1&3];R(x+Math.round(Math.sin(i/4)*3),y-i,7,1,k);px(x+Math.round(Math.sin(i/4)*3),y-i,i%2?k:'#8a0f38')}};
Object.assign(DIB,{
 gatera:{joven:d(22,22,()=>{R(10,10,2,11,TA);hoja(11,19,1);hoja(11,17,-1);hoja(11,14,1);E(11,8,2,3,'#a88ae0')}),
  maduro:d(28,34,()=>{for(const[x,y]of[[8,10],[14,5],[20,11]]){R(x,y+6,2,26-y,TA);for(let i=0;i<4;i++){E(x+1,y+i*3,3-(i===0?1:0),2,i%2?'#b48cf0':'#8a5cd8');px(x,y+i*3-1,'#e4d0ff')}}hoja(14,32,1);hoja(14,32,-1);hoja(15,27,1);hoja(13,27,-1)}),
  fruto:d(28,28,()=>{for(const[x,k]of[[7,0],[14,-3],[21,0]]){R(x,12+k,2,12,TA);for(let i=0;i<3;i++)E(x+1,6+k+i*3,3,2,i%2?'#b48cf0':'#8a5cd8')}P([[8,17],[2,14],[9,22]],VE);P([[20,17],[27,14],[19,22]],VE);R(9,20,11,3,'#e8305a');R(13,19,3,5,'#ff8fa8')})},
 polo:{joven:d(20,20,()=>{hoja(10,18,1);hoja(10,18,-1);R(9,10,2,8,'#d8a864');E(10,8,4,4,'#4f9ec4');px(8,6,'#dff4fa')}),maduro:d(28,34,()=>{hoja(14,32,1);hoja(13,32,-1);poloo()}),fruto:d(28,30,poloo)},
 calabaza:{joven:d(24,18,()=>{hoja(12,16,1);hoja(12,16,-1);cala(12,10,.55);R(11,3,2,3,TA)}),
  maduro:d(30,28,()=>{hoja(15,26,1);hoja(15,26,-1);cala(15,16,1);R(14,3,3,6,TA);px(17,3,TA);cara_(14,17)}),fruto:d(28,28,()=>{cala(14,16,1);R(13,3,3,6,TA);px(16,3,TA);cara_(13,17)})},
 bufanda:{joven:d(20,22,()=>{hoja(10,20,1);hoja(10,20,-1);lazo(7,19,11)}),
  maduro:d(26,36,()=>{hoja(13,34,1);hoja(12,34,-1);lazo(9,32,28);for(let i=0;i<4;i++)R(8+i*2,2,1,3,'#ffe98a')}),
  fruto:d(28,28,()=>{E(14,10,11,6,'#e8305a');E(14,9,6,2.5,'#5a1030');for(const x of[5,12,19])R(x,12,3,3,'#fff');R(16,13,7,12,'#2fb87a');R(16,16,7,2,'#fff');R(16,21,7,2,'#fff');for(let i=0;i<4;i++)R(16+i*2,25,1,2,'#ffe98a')})}});
const ojito=(x,y)=>{R(x,y,3,4,'#ffd23f');R(x+1,y,1,4,O)};
const latita=()=>{R(3,12,22,12,'#aeb8d8');E(14,12,11,4,'#dfe6fa');E(14,12,8,2.5,'#8a94b8');E(14,24,11,3,'#8a94b8');R(3,15,22,7,'#2f8fe0');P([[8,18],[17,15],[21,18],[17,21]],'#dff4fa');P([[21,18],[24,15],[24,21]],'#dff4fa');px(11,18,O);R(13,7,2,5,'#ffd23f');E(14,5,3,2.5,'#ffd23f');px(14,5,O)};
const punto=()=>{for(let y=2;y<26;y++)for(let x=6;x<20;x++)if(((x-13)/6)**2+((y-14)/11)**2<=1)px(x,y,(y>>1)%3===0?'#fff':(y>>1)%3===1?'#ff7aa8':(x+y)%3?'#4fb0d8':'#a8e0f4')};
const peluda=()=>{for(let i=0;i<60;i++){const a=i/60*6.283;R(14+Math.cos(a)*(11+(i%3)),16+Math.sin(a)*(8+(i%2)),2,2,i%2?'#ff7aa8':'#e0407a')}R(5,11,18,13,'#e0407a');for(let i=0;i<26;i++)px(6+(i*7)%16,12+(i*5)%11,'#ffb0c8');P([[5,11],[0,6],[4,4],[9,11]],'#ff7aa8');P([[23,11],[28,6],[24,4],[19,11]],'#ff7aa8');R(6,11,16,5,'#3a1c20');ojito(8,11);ojito(17,11);R(12,19,4,2,'#ff8fa8')};
const sonaj=()=>{E(14,16,11,9.5,'#e8305a');E(9,12,3.5,2.5,'#ff8fa8');R(4,18,20,1,'#8a0f38');E(14,22,2.5,2,'#8a0f38');cascabel(7,7,3.5);cascabel(21,7,3.5);cascabel(14,5,4)};
Object.assign(DIB,{
 punto:{maduro:d(28,34,()=>{hoja(14,32,1);hoja(14,32,-1);P([[13,24],[7,32],[19,32]],'#e0407a');punto();P([[7,12],[2,17],[8,19]],'#ff7aa8');R(11,6,3,3,'#fff');R(12,7,1,1,O);R(18,14,1,8,'#ff7aa8');px(19,22,'#ff7aa8')}),fruto:d(28,34,()=>{P([[13,23],[7,31],[19,31]],'#e0407a');punto();P([[7,12],[2,17],[8,19]],'#ff7aa8');R(11,6,3,3,'#fff');R(12,7,1,1,O)})},
 sonajero:{maduro:d(28,34,()=>{R(13,20,2,13,TA);hoja(14,31,1);hoja(14,31,-1);sonaj()}),fruto:d(28,28,sonaj)},
 lata:{maduro:d(28,34,()=>{hoja(14,33,1);hoja(14,33,-1);latita()}),fruto:d(28,28,latita)},
 peluda:{maduro:d(30,32,()=>{hoja(14,30,1);hoja(14,30,-1);peluda()}),fruto:d(30,28,peluda)}});
const tarda=c=>CULTIVO[c].min*MIN;
// 0 a 1: cuánto ha crecido
const crece=(h,ya=Date.now())=>h.c?Math.max(0,Math.min(1,(ya-h.t)/tarda(h.c))):0;
const falta=ms=>{const m=Math.ceil(ms/MIN);if(ms<MIN)return Math.max(1,Math.ceil(ms/1e3))+' s';if(m<60)return m+' min';const h=m/60|0;return h+' h'+(m%60?` ${m%60} min`:'')};
return{temporada,TEMPORADA,CULTIVO,CRUCE,cruza,PRODUCTO,BIEN,BIENES:Object.keys(BIEN),DIB,ORDEN:Object.keys(CULTIVO),tarda,crece,falta,maduro:(h,ya)=>!!h.c&&crece(h,ya)>=1}
})();

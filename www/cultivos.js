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
 bufanda:{n:'Bufandas',uno:'bufanda',un:'una bufanda',min:45,vale:18,cabe:9,pide:0,tem:'invierno',d:'Crecen hacia arriba. Nadie ha visto dónde acaban.',frase:['Pica. Me la quedo.','Abriga hasta el pensamiento.']},
 // Solo aparece cuando se consigue su semilla
 seta:{n:'Setas de luz',uno:'seta de luz',plu:'setas de luz',un:'una seta de luz',min:240,vale:70,cabe:9,pide:1e9,oc:1,d:'Alumbran sin enchufe. No digas de dónde han salido.',frase:['Ahora veo por dentro de los párpados.','Se apagan si les cuentas un secreto.']},
 // Cultivo de luna: solo crece mientras es de noche
 luna:{n:'Medias lunas',uno:'media luna',un:'una media luna',min:120,vale:60,cabe:9,pide:1e9,luna:1,d:'Recién salidas del cielo. Con mantequilla. Solo crecen de noche.',frase:['Cruje. Es de noche en mi boca.','La otra media está en el cielo. O en mi barriga.']}
};
// Lo que dan los animales. Con los cultivos forma BIEN: todo lo que se guarda, se vende y se encarga. tope: entre cuántos se pide
const PRODUCTO={
 leche:{n:'Leche de rata',uno:'leche',plu:'leches',un:'una leche',vale:14,tope:[2,6],de:'q',d:'Sabe a leche. No preguntes más.'},
 queso:{n:'Quesos',uno:'queso',un:'un queso',vale:60,tope:[1,3],de:'q',d:'Curado por profesionales de cuatro patas.'},
 huevo:{n:'Huevos',uno:'huevo',un:'un huevo',vale:12,tope:[3,8],de:'g',d:'Redondos por un lado. Por el otro, casi.'},
 miel:{n:'Miel',uno:'tarro de miel',plu:'tarros de miel',un:'un tarro de miel',vale:22,tope:[1,4],de:'ab',d:'Las abejas la cuentan por las noches.'},
 patata:{n:'Patatas',uno:'patata',un:'una patata',vale:9,tope:[4,10],de:'to',d:'Vienen de abajo. No han visto nada.'},
 trufa:{n:'Trufas',uno:'trufa',un:'una trufa',vale:140,tope:[1,1],de:'to',d:'Huele a dinero mojado.'}};
// Platos de la cocina. de: ingredientes; min: minutos al fuego. Valen bastante más que lo que llevan
const PLATO={
 gazpacho:{n:'Gazpacho',uno:'gazpacho',un:'un gazpacho',min:5,vale:36,de:{tomate:8},d:'Rojo y frío. Como mi ex, dice Octavia.'},
 tortilla:{n:'Tortilla de patatas',uno:'tortilla',plu:'tortillas',un:'una tortilla',min:15,vale:105,de:{patata:4,huevo:2},d:'Con cebolla. El debate, fuera de la cocina.'},
 empanada:{n:'Empanada de sardinas',uno:'empanada',plu:'empanadas',un:'una empanada',min:30,vale:120,de:{sardina:5,huevo:2},d:'Las sardinas miran por los agujeros.'},
 flan:{n:'Flan',uno:'flan',plu:'flanes',un:'un flan',min:20,vale:130,de:{leche:2,huevo:2,miel:1},d:'Tiembla. Tranquilo, es de felicidad.'},
 croquetas:{n:'Croquetas',uno:'plato de croquetas',plu:'platos de croquetas',un:'un plato de croquetas',min:40,vale:200,de:{leche:3,queso:1,huevo:1},d:'No preguntes de qué son. Come.'},
 tarta:{n:'Tarta de queso',uno:'tarta de queso',plu:'tartas de queso',un:'una tarta de queso',min:60,vale:300,de:{queso:2,huevo:3,miel:1},d:'Las ratas exigen que conste su nombre.'},
 trufados:{n:'Huevos con trufa',uno:'plato de huevos con trufa',plu:'platos de huevos con trufa',un:'un plato de huevos con trufa',min:10,vale:260,de:{huevo:2,trufa:1},d:'Dos huevos y un disparate.'},
 infusion:{n:'Infusión de gatera',uno:'infusión',plu:'infusiones',un:'una infusión',min:20,vale:170,de:{gatera:4,miel:1},d:'Relaja tanto que se te olvida beberla.'},
 granizado:{n:'Granizado de atún',uno:'granizado',plu:'granizados',un:'un granizado',min:20,vale:160,de:{polo:4,leche:1},d:'Con pajita. Con pajita y con espinas.'},
 crema:{n:'Crema de calabaza',uno:'crema de calabaza',plu:'cremas de calabaza',un:'una crema de calabaza',min:20,vale:165,de:{calabaza:4,leche:1},d:'Aún se le ve la cara. Sonríe.'},
 caldo:{n:'Caldo de bufanda',uno:'caldo de bufanda',plu:'caldos de bufanda',un:'un caldo de bufanda',min:20,vale:175,de:{bufanda:4,patata:2},d:'Abriga por dentro. Rasca un poco.'}};for(const c in PLATO)PLATO[c].tope=[1,PLATO[c].vale<150?3:2];
// Cruces: salen a veces cuando dos cultivos crecen en huertos vecinos. No se siembran ni se encargan
const CRUCE={
 punto:{n:'Sardina de punto',uno:'sardina de punto',plu:'sardinas de punto',un:'una sardina de punto',vale:90,de:['ovillo','sardina'],d:'Abriga y huele. A partes iguales.',pista:'Huele a mar y a jersey.'},
 sonajero:{n:'Tomate sonajero',uno:'tomate sonajero',plu:'tomates sonajero',un:'un tomate sonajero',vale:130,de:['tomate','cascabel'],d:'Avisa cuando está maduro. Y cuando no, también.',pista:'Rojo, redondo y nada discreto.'},
 lata:{n:'Lata de sardinas',uno:'lata de sardinas',plu:'latas de sardinas',un:'una lata de sardinas',vale:260,de:['sardina','caja'],d:'La naturaleza es sabia y trae abrelatas.',pista:'Alguien metió algo del mar en otra cosa.'},
 peluda:{n:'Caja peluda',uno:'caja peluda',plu:'cajas peludas',un:'una caja peluda',vale:320,de:['ovillo','caja'],d:'Si la cierras, ronronea. Si la abres, también.',pista:'Un cartón con mucha lana.'}};
const cruza=(a,b)=>Object.keys(CRUCE).find(k=>CRUCE[k].de.includes(a)&&CRUCE[k].de.includes(b)&&a!==b);
const TOPE={tomate:[4,9],ovillo:[3,9],sardina:[2,7],cascabel:[2,6],caja:[1,3],gatera:[2,6],polo:[2,6],calabaza:[2,6],bufanda:[2,6],luna:[2,5],seta:[2,5]};for(const c in TOPE)CULTIVO[c].tope=TOPE[c];
const BIEN={...CULTIVO,...PRODUCTO,...PLATO,...CRUCE};
Object.assign(DIB,{
 leche:{fruto:d(28,28,()=>{P([[10,8],[18,8],[21,13],[21,25],[7,25],[7,13]],'#dfe8ff');R(8,14,12,10,'#ffffff');R(10,3,8,5,'#4a5ab0');R(10,3,8,1,'#8a9ae8');R(18,14,2,10,'#b8c4ec');R(9,16,2,5,'#fff');E(13,18,2.5,2,'#9a94b8');E(11,16,1.2,1.2,'#9a94b8');E(15,16,1.2,1.2,'#9a94b8')})},
 queso:{fruto:d(28,28,()=>{P([[2,17],[18,6],[26,13],[26,16]],'#ffe070');R(2,17,24,8,'#ffc42c');R(2,23,24,2,'#d88a1c');E(9,20,2.5,2,'#c8741e');E(19,21,2,1.6,'#c8741e');E(17,12,2.4,1.5,'#e8a020');E(23,18,1.4,1.2,'#c8741e')})},
 huevo:{fruto:d(28,28,()=>{E(14,16,8.5,10,'#ffe8c8');E(14,12,6.5,7,'#ffe8c8');E(11,11,2.5,3,'#ffffff');R(9,23,10,2,'#e0b890');px(17,14,'#d8a878');px(12,19,'#d8a878');px(18,19,'#d8a878')})}});
// Cultivos de temporada
const cara_=(x,y)=>{P([[x-5,y-1],[x-1,y-1],[x-3,y-5]],O);P([[x+2,y-1],[x+6,y-1],[x+4,y-5]],O);R(x-5,y+2,12,2,O);R(x-3,y+2,2,1,'#ffb04a');R(x+3,y+2,2,1,'#ffb04a')};
const cala=(x,y,e)=>{E(x-6*e,y,6*e,7*e,'#d8641c');E(x+6*e,y,6*e,7*e,'#d8641c');E(x,y,7*e,8*e,'#f08a2c');E(x-3*e,y-4*e,2.4*e,2*e,'#ffc070')};
const poloo=()=>{R(12,21,4,8,'#d8a864');R(12,21,1,8,'#ecc484');E(14,8,8,6,'#4f9ec4');R(6,8,16,14,'#4f9ec4');R(6,15,16,7,'#ff8fb4');R(6,14,16,2,'#dff4fa');R(8,6,2,13,'#a8e0f4');R(16,9,2,2,'#fff');R(17,9,1,1,O);P([[10,2],[13,3],[8,8]],'#0b0722')};
const lazo=(x,y,n)=>{for(let i=0;i<n;i++){const k=['#e8305a','#ffffff','#2fb87a','#ffffff'][i>>1&3];R(x+Math.round(Math.sin(i/4)*3),y-i,7,1,k);px(x+Math.round(Math.sin(i/4)*3),y-i,i%2?k:'#8a0f38')}};
const croa=(y=0)=>{for(let i=0;i<=20;i++){const a=.35+i/20*2.45,q=Math.sin(i/20*3.14),x=14+Math.cos(a)*9.5,z=6+y+Math.sin(a)*10;E(x,z,1.5+q*4,1.5+q*4,'#e8a040')}for(let i=0;i<=20;i++){const a=.35+i/20*2.45,q=Math.sin(i/20*3.14);E(14+Math.cos(a)*9.5-.6,5.2+y+Math.sin(a)*10,.6+q*2.6,.5+q*2.2,'#ffd070')}for(let i=3;i<18;i+=3){const a=.35+i/20*2.45;R(14+Math.cos(a)*9.5,3+y+Math.sin(a)*10,1,6,'#b86a1c')}};
Object.assign(DIB,{
 seta:{joven:d(20,22,()=>{R(9,12,3,8,'#e8d8c0');E(10,10,4.5,3.5,'#3ca8a0');px(9,9,'#a8fff0')}),maduro:d(28,32,()=>{for(const[x,y,e]of[[8,16,.8],[20,18,.7],[14,8,1.15]]){R(x-1.5*e,y,3*e+1,30-y,'#f0e4cc');E(x,y,8*e,5.5*e,'#3cc8b8');E(x-1,y-1.5*e,5*e,2.6*e,'#8affe0');px(x-3,y-2,'#fff');px(x+3,y,'#e0fff4')}}),fruto:d(28,28,()=>{R(11,14,6,11,'#f0e4cc');R(15,14,2,11,'#c8b498');E(14,12,11.5,8,'#3cc8b8');E(12,9,7,4,'#8affe0');R(8,7,3,2,'#fff');E(20,12,1.8,1.5,'#e0fff4');E(8,14,1.8,1.4,'#e0fff4');R(4,16,20,2,'#2a8a88')})},
 luna:{joven:d(22,22,()=>{hoja(11,20,1);hoja(11,20,-1);R(10,10,2,10,TA);E(11,8,4,4,'#5a68b8');E(9,7,2,2,'#a8b8ff')}),maduro:d(28,34,()=>{R(13,18,2,15,TA);hoja(14,32,1);hoja(13,31,-1);croa(1);px(5,3,'#fff6c0');px(23,1,'#fff6c0');px(14,2,'#fff6c0')}),fruto:d(28,24,()=>croa(1))},
 gatera:{joven:d(22,22,()=>{R(10,10,2,11,TA);hoja(11,19,1);hoja(11,17,-1);hoja(11,14,1);E(11,8,2,3,'#a88ae0')}),
  maduro:d(28,34,()=>{for(const[x,y]of[[8,10],[14,5],[20,11]]){R(x,y+6,2,26-y,TA);for(let i=0;i<4;i++){E(x+1,y+i*3,3-(i===0?1:0),2,i%2?'#b48cf0':'#8a5cd8');px(x,y+i*3-1,'#e4d0ff')}}hoja(14,32,1);hoja(14,32,-1);hoja(15,27,1);hoja(13,27,-1)}),
  fruto:d(28,28,()=>{for(const[x,k]of[[7,0],[14,-3],[21,0]]){R(x,12+k,2,12,TA);for(let i=0;i<3;i++)E(x+1,6+k+i*3,3,2,i%2?'#b48cf0':'#8a5cd8')}P([[8,17],[2,14],[9,22]],VE);P([[20,17],[27,14],[19,22]],VE);R(9,20,11,3,'#e8305a');R(13,19,3,5,'#ff8fa8')})},
 polo:{joven:d(20,20,()=>{hoja(10,18,1);hoja(10,18,-1);R(9,10,2,8,'#d8a864');E(10,8,4,4,'#4f9ec4');px(8,6,'#dff4fa')}),maduro:d(28,34,()=>{hoja(14,32,1);hoja(13,32,-1);poloo()}),fruto:d(28,30,poloo)},
 calabaza:{joven:d(24,18,()=>{hoja(12,16,1);hoja(12,16,-1);cala(12,10,.55);R(11,3,2,3,TA)}),
  maduro:d(30,28,()=>{hoja(15,26,1);hoja(15,26,-1);cala(15,16,1);R(14,3,3,6,TA);px(17,3,TA);cara_(14,17)}),fruto:d(28,28,()=>{cala(14,16,1);R(13,3,3,6,TA);px(16,3,TA);cara_(13,17)})},
 bufanda:{joven:d(20,22,()=>{hoja(10,20,1);hoja(10,20,-1);lazo(7,19,11)}),
  maduro:d(26,36,()=>{hoja(13,34,1);hoja(12,34,-1);lazo(9,32,28);for(let i=0;i<4;i++)R(8+i*2,2,1,3,'#ffe98a')}),
  fruto:d(28,28,()=>{E(14,10,11,6,'#e8305a');E(14,9,6,2.5,'#5a1030');for(const x of[5,12,19])R(x,12,3,3,'#fff');R(16,13,7,12,'#2fb87a');R(16,16,7,2,'#fff');R(16,21,7,2,'#fff');for(let i=0;i<4;i++)R(16+i*2,25,1,2,'#ffe98a')})}});
// El sobre sin etiqueta: se siembra como un cultivo más, pero cada planta es una cosa. No se guarda ni se vende
CULTIVO.sobre={n:'Sobre sin etiqueta',uno:'sobre',un:'un sobre',min:30,vale:0,cabe:9,pide:1e9,oculto:1,d:'',frase:['Cada una de su padre y de su madre.','Yo no he plantado esto. Creo.','Un huerto con personalidad. Con nueve.']};
const signo=(x,y,k)=>{R(x,y,6,2,k);R(x+5,y+1,2,4,k);R(x+2,y+4,4,2,k);R(x+2,y+6,2,2,k);R(x+2,y+9,2,2,k)};
DIB.sobre={joven:d(20,26,()=>{hoja(10,24,1);hoja(10,24,-1);R(9,14,2,10,TA);E(9.5,8,7,7,'#fff6e0');signo(6,3,'#8a5cd8')})};DIB.sobre.maduro=DIB.sobre.fruto=DIB.sobre.joven;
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
/* ---- el tiempo que hace ---- */
// Amanecer y ocaso de la península, en horas, según el día del año y el horario de verano
const sol=d=>{const n=(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,1))/864e5,des=Math.max(new Date(d.getFullYear(),0,1).getTimezoneOffset(),new Date(d.getFullYear(),6,1).getTimezoneOffset()),ver=d.getTimezoneOffset()<des?1:0,c=Math.cos((n+10)/365.25*6.2832),medio=13.25+ver,m=6.1-1.45*c;return[medio-m,medio+m]};
// Chubascos: el día se parte en trozos de tres horas y en uno de cada cinco llueve 50 minutos. Sale igual siempre, así que lo sembrado crece bien con el juego cerrado
const TRAMO=108e5,DURA=50*MIN,az=n=>{const x=Math.sin(n*12.9898)*43758.5453;return x-Math.floor(x)},llu=new URLSearchParams(location.search).get('llueve');
const chubasco=i=>{if(az(i)>=.2)return null;const a=i*TRAMO+az(i+.5)*(TRAMO-DURA);return[a,a+DURA]};
const lluvia=(t=Date.now())=>{if(llu!==null)return llu==='1';const c=chubasco(Math.floor(t/TRAMO));return!!c&&t>=c[0]&&t<c[1]};
const solapa=(a,b,c)=>Math.max(0,Math.min(b,c[1])-Math.max(a,c[0]));
const noche=t=>{const d=new Date(t),m=new Date(d.getFullYear(),d.getMonth(),d.getDate(),12),s=new Date(+m+864e5);return[+m+(sol(m)[1]-12)*36e5,+s+(sol(s)[0]-12)*36e5]};
// Lo que crece algo entre dos momentos: con lluvia, la mitad más; lo de luna, solo de noche
const avance=(a,b,luna)=>{a=Math.max(a,b-4*864e5);let n=0;if(luna){for(let t=a-864e5;t<b+864e5;t+=864e5)n+=solapa(a,b,noche(t));return n}n=b-a;if(llu===null)for(let i=Math.floor(a/TRAMO);i<=Math.floor(b/TRAMO);i++){const c=chubasco(i);if(c)n+=solapa(a,b,c)/2}return n};
const hechas=new WeakMap();
// 0 a 1: cuánto ha crecido
const crece=(h,ya)=>{if(!h.c)return 0;if(ya===undefined&&hechas.get(h)===h.t)return 1;const k=Math.max(0,Math.min(1,avance(h.t,ya??Date.now(),CULTIVO[h.c].luna)/tarda(h.c)));if(k>=1&&ya===undefined)hechas.set(h,h.t);return k};
// Cuánto falta para recogerlo, contando la lluvia y las noches que vienen
const queda=h=>{const ya=Date.now(),l=CULTIVO[h.c].luna;let a=ya,b=ya+(l?3*864e5:tarda(h.c));for(let i=0;i<20;i++){const m=(a+b)/2;avance(h.t,m,l)>=tarda(h.c)?b=m:a=m}return Math.max(0,b-ya)};
const falta=ms=>{const m=Math.ceil(ms/MIN);if(ms<MIN)return Math.max(1,Math.ceil(ms/1e3))+' s';if(m<60)return m+' min';const h=m/60|0;return h+' h'+(m%60?` ${m%60} min`:'')};
// Miel, mina y platos
const plato=(k='#ffffff')=>{E(14,22,13,4.5,'#b8c4ec');E(14,21,13,4.5,k);E(14,20.5,10,3,'#dfe6fa')},cuenco=(k,l,b='#c8643c')=>{P([[3,14],[25,14],[21,25],[7,25]],b);R(8,25,12,2,b);E(14,14,11,3.6,k);E(12,13,6,1.6,l)};
Object.assign(DIB,{
 miel:{fruto:d(28,28,()=>{R(6,8,16,17,'#ffb42c');R(6,8,3,17,'#ffe070');R(19,8,3,17,'#d8821c');R(5,4,18,5,'#e8305a');R(5,4,18,1,'#ff8fa8');R(8,13,12,8,'#fff6e0');E(14,17,3,2.4,'#ffc42c');R(13,15,1,5,'#3a1c20');R(15,15,1,5,'#3a1c20')})},
 patata:{fruto:d(28,26,()=>{E(14,14,11,8.5,'#c8904c');E(11,11,6,4,'#e0b070');for(const[x,y]of[[9,16],[17,11],[19,17],[13,19]])E(x,y,1.4,1,'#8a5830')})},
 trufa:{fruto:d(26,26,()=>{E(13,14,9.5,8.5,'#4a2c3a');E(10,11,4,3,'#7a5060');for(let i=0;i<18;i++)px(5+(i*7)%17,8+(i*5)%13,i%2?'#2a1424':'#8a6474')})},
 gazpacho:{fruto:d(28,28,()=>{cuenco('#e8402c','#ff8a6a','#4fb8f0');E(17,14,2,1.2,'#7cdc70');px(10,15,'#7cdc70');px(20,13,'#fff')})},
 tortilla:{fruto:d(28,28,()=>{plato();E(14,17,10,5.5,'#d88a1c');R(4,12,20,5,'#e8a020');E(14,12,10,4.5,'#ffd23f');E(11,11,4,1.6,'#ffe98a');P([[14,12],[24,10],[24,16],[20,19]],'#fff0a8');px(18,14,'#d88a1c')})},
 empanada:{fruto:d(28,28,()=>{plato();E(14,16,11,6,'#c8803c');E(14,14,11,6,'#e8a85c');E(14,13,8,4,'#f4c880');for(let i=0;i<7;i++)R(3+i*3.4|0,17,2,2,'#a8602c');E(14,13,2.4,1.6,'#3a1c20');px(14,13,'#a8e0f4');R(8,11,3,1,'#c8803c');R(18,11,3,1,'#c8803c')})},
 flan:{fruto:d(28,28,()=>{plato();P([[8,8],[20,8],[23,20],[5,20]],'#ffd878');P([[8,8],[20,8],[21,12],[18,11],[17,15],[14,11],[11,14],[9,11],[7,12]],'#a8501c');E(14,8,6,2,'#c8702c');R(8,13,2,5,'#ffecb0')})},
 croquetas:{fruto:d(28,28,()=>{plato();for(const[x,y]of[[8,18],[19,18],[13,14],[14,20]]){E(x,y,5,3.2,'#c8782c');E(x-1,y-1,3,1.5,'#eca850');px(x+2,y,'#8a4a1c')}})},
 tarta:{fruto:d(28,28,()=>{P([[3,13],[20,6],[26,14],[26,17]],'#ffe8a8');P([[3,13],[20,6],[26,14],[14,14]],'#c8642c');R(3,14,23,8,'#fff0c0');R(3,21,23,3,'#a8703c');E(13,10,2.4,2,'#e8305a');px(12,9,'#ffb0b8')})},
 trufados:{fruto:d(28,28,()=>{plato('#3a3458');E(14,20,10,3,'#4a4470');E(9,17,6,3.6,'#fff');E(19,18,6,3.6,'#fff');E(9,16,2.6,2,'#ffb42c');E(19,17,2.6,2,'#ffb42c');for(const[x,y]of[[13,13],[16,12],[14,20],[6,20],[23,14]])R(x,y,3,1,'#4a2c3a')})},
 infusion:{fruto:d(28,28,()=>{E(14,24,12,3.4,'#dfe6fa');R(5,11,16,11,'#fff');E(13,21,8,3,'#fff');E(23,15,3.4,4,'#fff');E(23,15,1.6,2.2,O);E(13,11,8,2.6,'#8a5cd8');E(12,10.6,4,1.2,'#c8a8ff');for(const x of[10,15]){px(x,6,'#dff4fa');px(x+1,4,'#dff4fa');px(x,2,'#dff4fa')}R(9,15,8,3,'#7cdc70')})},
 granizado:{fruto:d(28,30,()=>{P([[7,10],[21,10],[19,28],[9,28]],'#a8e0f4');E(14,10,7,5,'#dff4fa');E(12,8,3,2,'#fff');P([[8,17],[20,17],[19,28],[9,28]],'#4f9ec4');R(17,0,2,13,'#e8305a');for(const y of[2,6,10])R(17,y,2,2,'#fff');P([[10,21],[16,19],[18,21],[16,24]],'#dff4fa')})},
 crema:{fruto:d(28,28,()=>{cuenco('#f08a2c','#ffb860','#5a48b4');px(10,13,O);px(18,13,O);R(12,15,5,1,O);R(21,8,2,6,'#d8d0f0')})},
 caldo:{fruto:d(28,28,()=>{cuenco('#e8c878','#fff0b0','#2fb87a');for(let i=0;i<8;i++)R(18+(i>4?1:0),12+i*2,5,2,i%2?'#fff':'#e8305a');for(const x of[8,12]){px(x,8,'#dff4fa');px(x+1,6,'#dff4fa');px(x,4,'#dff4fa')}})}});
return{temporada,sol,lluvia,queda,az,PLATO,TEMPORADA,CULTIVO,CRUCE,cruza,PRODUCTO,BIEN,BIENES:Object.keys(BIEN),DIB,ORDEN:Object.keys(CULTIVO).filter(c=>c!=='sobre'),tarda,crece,falta,maduro:(h,ya)=>!!h.c&&crece(h,ya)>=1}
})();

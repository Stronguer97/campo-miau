/* La granja en 3D, con texturas de píxeles. Se fotografía por piezas en cada luz (?t=dia|tarde|noche) y cada temporada (?s=primavera|verano|otono|invierno) y la app solo lleva las fotos.
   Con ?e=entrada dibuja la verja de la pantalla de entrada. Ver generar.js. */
import * as THREE from './node_modules/three/build/three.module.js';
const q=new URLSearchParams(location.search),ENT=q.get('e')==='entrada',LUZ=q.get('t')||'dia',NOCHE=LUZ==='noche',TARDE=LUZ==='tarde',TEM=q.get('s')||'primavera',PRI=TEM==='primavera',VER=TEM==='verano',OTO=TEM==='otono',INV=TEM==='invierno',seg_=(a,b,c,d)=>PRI?a:VER?b:OTO?c:d;
await document.fonts.load('28px "Jersey 10"');
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
// U: puntos de pantalla por metro. PXM: metros por píxel de los dibujos (1,5 puntos)
const U=ENT?118:40,K=2,NEG='#0b0722',PXM=ENT?.0391:.0375,TPM=22,ELE=(ENT?14:38)*Math.PI/180,YAW=ENT?0:Math.PI/4,sf=Math.sin(ELE),cf=Math.cos(ELE);
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const spr=(w,h,f,o=NEG)=>{const c=cv(w,h),a=T;T=c.getContext('2d');layer(f,o,w,h);T=a;return c};
const pinta=(w,h,f)=>{const c=cv(w,h),a=T;T=c.getContext('2d');f(T);T=a;return c};
const tx=(c,rep=true)=>{const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;t.colorSpace=THREE.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
const H2=(x,y,s)=>{const n=Math.sin(x*127.1+y*311.7+s*74.7)*43758.5453;return n-Math.floor(n)};
const ruido=(x,y,s=1)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return (H2(i,j,s)*(1-a)+H2(i+1,j,s)*a)*(1-b)+(H2(i,j+1,s)*(1-a)+H2(i+1,j+1,s)*a)*b};
const tono=(cols,v,x,y)=>{v=Math.max(0,Math.min(.999,v))*(cols.length-1);const i=Math.floor(v);return cols[(v-i)*16>B[(x&3)+(y&3)*4]+.5?i+1:i]};
const HIERBA=seg_(['#2b8a58','#3a9e58','#54b45a','#7cc860'],['#4c9450','#7cae4c','#a8c456','#d4d266'],['#7c7838','#a4863c','#c89644','#dcae58'],['#b4c4ec','#d0dcf8','#e8f0ff','#ffffff']),TIERRA=seg_(['#a8703c','#c08a4c','#d8a864'],['#b8824c','#d09c5c','#e8bc78'],['#94603c','#ac7848','#c0905c'],['#9c8498','#b8a4b4','#d0c4d4']),
 ORLA=seg_('#24784e','#4c8a48','#7a5830','#94a8d8'),MATITAS=seg_(['#8fd86a','#24784e'],['#e8e088','#5c9848'],['#e8c070','#8a6030'],['#ffffff','#a4b8e8']),FLOR=seg_(['#ffffff','#ff8fb0','#ffe98a','#c89aff'],['#ff5a4a','#ff5a4a','#ffe98a','#ffffff'],['#e8602c','#c83c30','#f0a030','#e8602c'],['#ffffff']);
// el azar del suelo va aparte: los árboles salen iguales en todas las temporadas
const suelo=(w,d,cam)=>pinta(w*TPM|0,d*TPM|0,()=>{const guarda=sd;sd=77;for(let y=0;y<d*TPM;y++)for(let x=0;x<w*TPM;x++){const X=x/TPM-w/2,Z=y/TPM-d/2,c=cam(X,Z)+(ruido(x/7,y/7,3)-.5)*.35;
  px(x,y,c>0?tono(TIERRA,ruido(x/9,y/6,5),x,y):c>-.12?ORLA:tono(HIERBA,ruido(x/26,y/20,2)*.8+ruido(x/6,y/5,8)*.25-.05,x,y))}
  for(let i=0;i<w*d*seg_(4.5,3,5,1.6);i++){const x=rnd()*w*TPM|0,y=rnd()*d*TPM|0,c=cam(x/TPM-w/2,y/TPM-d/2);if(c>(OTO?2:-.3))continue;const r=rnd();if(r<seg_(.55,.8,.25,1)){if(c>-.3)continue;const k=MATITAS[r<.3?0:1];px(x,y,k);px(x+2,y,k);px(x+1,y+1,k)}else{const k=FLOR[rnd()*FLOR.length|0];
   // en otoño, hojas caídas; en las demás, flores
   if(OTO){R(x,y,2,1,k);px(x+1,y+1,k)}else{px(x,y-1,k);px(x-1,y,k);px(x+1,y,k);px(x,y+1,k);px(x,y,VER&&k==='#ff5a4a'?'#5a1030':'#ffd23f')}}}sd=guarda});
const tabl=(cs,o,n=11)=>pinta(44,44,()=>{for(let y=0;y<44;y++)for(let x=0;x<44;x++)px(x,y,y%n===0?o:tono(cs,ruido(x/14+(y/n|0)*9,y/2,4+(y/n|0)),x,y));for(let i=0;i<4;i++)R((i*17+6)%44,i*n,1,n,o)});
const teja=(o,j,cs)=>pinta(44,44,()=>{for(let y=0;y<44;y++)for(let x=0;x<44;x++){const f=y/11|0,X=(x+(f%2)*5)%11;px(x,y,y%11>8?o:X===0?j:tono(cs,1-(y%11)/9+(ruido(x/11|0,f,3)-.5)*.5,x,y))}});
const TX={
 madera:tabl(['#7a4424','#9a5c30','#b87840'],'#4a2418'),clara:tabl(['#c08a4c','#d8a864','#ecc484'],'#8a5830'),
 teja:teja('#7a1838','#8a1c3c',['#c83450','#e04858','#f46c68']),tejam:teja('#1c1250','#241864',['#46349a','#5a48b4','#7a64d0']),
 cal:pinta(44,44,()=>{for(let y=0;y<44;y++)for(let x=0;x<44;x++)px(x,y,tono(['#d8c0a8','#f0dcc0','#fff0d8'],ruido(x/12,y/9,2)*.9+.1,x,y))}),
 piedra:pinta(44,44,()=>{R(0,0,44,44,'#4a3c70');for(let f=0;f<4;f++)for(let i=-1;i<4;i++){const x=i*14+(f%2)*7,w=12+((i+f)%2);for(let b=0;b<9;b++)for(let a=0;a<w;a++)if(!((a===0||a===w-1)&&(b===0||b===8)))px((x+a+44)%44,f*11+b+1,tono(['#6a5c98','#8a7cb8','#aea2d4'],1-b/10+(H2(i,f,3)-.5)*.6,a,b))}}),
 surco:pinta(44,44,()=>{for(let y=0;y<44;y++)for(let x=0;x<44;x++)px(x,y,tono(['#4a2430','#643440','#80483c','#9a6048'],(Math.sin(y/44*Math.PI*12)+1)/2*.8+ruido(x/4,y/3,9)*.3-.05,x,y))}),
 agua:pinta(44,44,()=>{for(let y=0;y<44;y++)for(let x=0;x<44;x++)px(x,y,tono(['#1c6ab0','#2c8ccc','#4fc0e4'],ruido(x/10,y/4,3),x,y))}),
 queso:pinta(44,44,()=>{for(let y=0;y<44;y++)for(let x=0;x<44;x++)px(x,y,tono(['#e8a020','#ffc42c','#ffe070'],ruido(x/12,y/10,6)*.8+.1,x,y));for(const[a,b,q]of[[9,9,4],[28,6,2.5],[37,19,4],[18,24,5],[6,33,2.5],[31,35,4.5]]){E(a,b,q,q*.8,'#b86a14');E(a+.5,b+1,q-1,q*.8-1,'#d88a1c')}}),
 roja:tabl(['#a82440','#c83450','#e04858'],'#6a1030',9),
 paja:pinta(44,44,()=>{for(let y=0;y<44;y++)for(let x=0;x<44;x++)px(x,y,tono(['#c08a3c','#e0b050','#ffd878'],ruido(x/2,y/9,7),x,y))}),
 lona:pinta(44,44,()=>{for(let y=0;y<44;y++)for(let x=0;x<44;x++)px(x,y,tono((x/11|0)%2?['#2b5aa8','#3a78cc']:['#d8e4f8','#ffffff'],ruido(x/8,y/8,2),x,y))}),
};
TX.nieve=pinta(44,44,()=>{for(let y=0;y<44;y++)for(let x=0;x<44;x++)px(x,y,tono(['#d0dcf8','#f0f4ff','#ffffff'],ruido(x/10,y/8,5)+.2,x,y))});
if(INV)TX.agua=pinta(44,44,()=>{for(let y=0;y<44;y++)for(let x=0;x<44;x++)px(x,y,tono(['#8cc4e8','#b4e0f4','#dcf4ff'],ruido(x/12,y/7,3),x,y));for(let i=0;i<14;i++){px(8+i,12+i/2,'#ffffff');px(24+i,30-i/3,'#ffffff')}});
for(const k in TX)TX[k]=tx(TX[k]);
// Solo da sombra: se pinta sin color
const nada=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false});
const esc=new THREE.Scene(),todo=[],mats={};let capa='suelo';
const m_=t=>mats[t]||(mats[t]=new THREE.MeshLambertMaterial(t[0]==='#'?{color:t}:{map:TX[t]}));
const pon=(g,m,x,y,z,o={})=>{const e=new THREE.Mesh(g,m);e.position.set(x,y,z);e.castShadow=o.c??true;e.receiveShadow=true;e.userData={capa,m,tapa:o.tapa};todo.push(e);(o.en||esc).add(e);return e};
const caja=(w,h,d,t,x,y,z,o={})=>{const g=new THREE.BoxGeometry(w,h,d),u=g.attributes.uv,S=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let i=0;i<24;i++){if(o.frente&&i>>2===4)continue;const s=S[i>>2];u.setXY(i,u.getX(i)*s[0]/2,u.getY(i)*s[1]/2)}const e=pon(g,o.frente?[0,1,2,3,4,5].map(i=>i===4?o.frente:m_(t)):m_(t),x,y+h/2,z,o);if(o.ry)e.rotation.y=o.ry;return e};
const grupo=(x,y,z,ry=0)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;esc.add(g);return g};
const cache=new Map();
const fig=(c,x,y,z,e=1)=>{const w=c.width*PXM*e,h=c.height*PXM*e/cf,g=new THREE.PlaneGeometry(w,h),n=g.attributes.normal;for(let i=0;i<4;i++)n.setXYZ(i,0,1,.35);let m=cache.get(c);if(!m){const t=tx(c,false);m=[new THREE.MeshLambertMaterial({map:t,alphaTest:.5,side:2}),new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:t,alphaTest:.5,side:2})];cache.set(c,m)}const b=pon(g,m[0],x,y+h/2-.04,z);b.customDepthMaterial=m[1];b.rotation.y=YAW;b.receiveShadow=false;return b};
const S={
 pino:spr(40,62,()=>{R(18,46,5,15,'#6a3c28');const[a,b]=seg_(['#1f7a54','#3a9e58'],['#2c7c4c','#5aa650'],['#2c6a4c','#4c8a50'],['#2c6a70','#4a8c8c']);for(let i=0;i<4;i++){const y=6+i*11,w=7+i*4;P([[20,y-6],[20+w,y+12],[20-w,y+12]],a);P([[19,y-3],[19,y+9],[20-w+3,y+10]],b);if(INV){P([[20,y-6],[20+w*.6,y+4],[20-w*.6,y+4]],'#ffffff');R(20-w+2,y+9,w*2-5,2,'#dce6ff')}}}),
 arbol:spr(56,62,()=>{R(25,42,6,19,'#6a3c28');R(25,42,2,19,'#9a5c30');
  if(INV){for(const[x0,y0,x1,y1]of[[28,44,28,12],[28,38,12,22],[28,36,45,20],[27,28,18,10],[29,26,39,9],[17,27,7,26],[40,25,50,27]]){const n=40;for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;R(x-1,y,3,3,'#7a4c34')}for(let i=8;i<=n;i++)R(x0+(x1-x0)*i/n-1,y0+(y1-y0)*i/n-1,3,2,'#ffffff')}for(const[a,b]of[[28,11],[12,21],[45,19],[18,9],[39,8],[7,25],[50,26],[28,24]])E(a,b,5,3.4,'#ffffff'),R(a-3,b+2,7,1,'#c0d0f4');return}
  const[o,m,c]=seg_(['#c85a8c','#f08cb4','#ffc4dc'],['#24784e','#3a9e58','#7cc860'],['#a83c24','#e07030','#ffb04a'],0);
  for(const[a,b,r]of[[28,20,17],[14,28,12],[42,28,12],[28,34,14]])E(a,b,r,r*.9,o);for(const[a,b,r]of[[25,16,13],[13,25,8],[39,25,8]])E(a,b,r,r*.8,m);for(const[a,b,r]of[[21,12,7],[10,22,4],[36,21,4]])E(a,b,r,r*.7,c);for(const[a,b]of[[17,32],[33,26],[44,33],[25,40],[31,12]])if(VER){E(a,b,2.5,2.5,'#ff8a3a');px(a-1,b-1,'#ffd8a0')}else{px(a,b,c);px(a+2,b+1,c);px(a+1,b-1,PRI?'#ffffff':'#ffe08a');px(a-5,b-4,o)}}),
 mata:spr(28,18,()=>{const[a,b]=seg_(['#24784e','#54b45a'],['#4c8a48','#a0c050'],['#9a4c24','#e08a3a'],['#7c94c8','#ffffff']);E(9,11,8,6,a);E(19,10,8,7,a);E(8,9,5,INV?4:3,b);E(18,7,5,INV?4:3,b);if(PRI)for(const[x,y]of[[6,12],[12,8],[17,11],[22,8]])R(x,y,2,2,'#ff9ac0')}),
 calabaza:spr(30,24,()=>{E(8,15,7,7.5,'#d8641c');E(22,15,7,7.5,'#d8641c');E(15,15,8,8.5,'#f08a2c');E(12,11,3,3,'#ffc070');R(13,3,4,5,'#3f7a3c')}),
 muneco:spr(34,48,()=>{E(17,36,13,11,'#ffffff');E(17,38,11,8,'#dce6ff');E(17,36,10,9,'#ffffff');E(17,17,9.5,9,'#ffffff');P([[8,11],[9,2],[15,8]],'#ffffff');P([[26,11],[25,2],[19,8]],'#ffffff');R(12,15,3,3,NEG);R(20,15,3,3,NEG);P([[15,19],[20,19],[17,22]],'#ff8a3a');R(9,25,17,4,'#e8305a');R(21,27,4,10,'#e8305a');R(21,30,4,2,'#ffd23f');for(const y of[33,39])R(16,y,3,3,NEG);R(2,22,3,2,'#7a4424')}),
 girasol:spr(24,46,()=>{R(11,18,3,27,'#3f8a3c');E(6,32,5,3,'#54b45a');E(18,27,5,3,'#54b45a');for(let i=0;i<10;i++){const a=i*.628;E(12+Math.cos(a)*7,12+Math.sin(a)*7,3.4,3.4,'#ffd23f')}E(12,12,5.5,5.5,'#7a4424');E(11,11,2.5,2.5,'#a8703c')}),
 tulipan:spr(26,24,()=>{for(const[x,y,k]of[[6,8,'#ff5a8c'],[13,5,'#ffd23f'],[20,9,'#c06cf0']]){R(x,y+3,2,20-y,'#2f8a48');E(x+.5,y,3.4,4,k);P([[x-3,y],[x-2,y-5],[x+.5,y-2]],k);P([[x+4,y],[x+3,y-5],[x+.5,y-2]],k)}P([[4,23],[1,14],[8,20]],'#54b45a');P([[20,23],[25,14],[17,20]],'#54b45a')}),
 tablon:spr(56,50,()=>{R(5,12,4,37,'#7a4424');R(47,12,4,37,'#7a4424');R(3,12,50,26,'#9a5c30');R(5,14,46,22,'#c08a4c');for(const y of[21,28])R(5,y,46,1,'#a8703c');P([[0,13],[56,13],[50,3],[6,3]],'#c83450');R(6,3,44,2,'#f46c68');if(INV){P([[2,11],[54,11],[50,2],[6,2]],'#ffffff');for(let i=0;i<9;i++)R(3+i*6,10,3+i%3,2+i%2*2,'#ffffff');R(4,9,48,1,'#c0d0f4')}R(1,11,54,2,'#7a1838');if(!INV)for(const x of[12,24,36,46])R(x,4,1,7,'#7a1838');R(9,16,14,17,'#fff');R(26,17,11,13,'#ffe98a');R(40,16,9,15,'#ffc8d8');for(const[a,b,w]of[[11,21,10],[11,24,8],[11,27,9],[28,21,7],[28,24,5],[42,20,5],[42,23,4],[42,26,5]])R(a,b,w,1,'#8a7cb8');for(const x of[15,31,44])R(x,15,2,3,'#e8305a')}),
 espanta:spr(44,62,()=>{R(21,8,3,53,'#7a4424');R(3,25,38,3,'#9a5c30');P([[8,22],[36,22],[32,46],[12,46]],'#3a5aa0');R(3,23,8,5,'#3a5aa0');R(33,23,8,5,'#3a5aa0');P([[17,22],[27,22],[22,36]],'#fff');P([[21,24],[24,24],[25,36],[22,39],[20,36]],'#e8305a');E(22,13,8,8.5,'#f0c8a0');R(18,12,2,2,NEG);R(25,12,2,2,NEG);R(19,17,7,1,'#8a4030');px(18,16,'#8a4030');px(26,16,'#8a4030');E(22,5,8,3,'#6a3c20');R(13,5,3,8,'#6a3c20');for(let i=0;i<4;i++){px(1+i,24+i,'#ffd23f');px(41-i,24+i,'#ffd23f');R(13+i*5,46,1,4,'#ffd23f')}
  // se viste según la temporada
  if(INV){R(14,20,17,4,'#2fb87a');R(26,22,4,12,'#2fb87a');R(26,26,4,2,'#ffffff');R(26,31,4,2,'#ffffff');E(22,5,8,4,'#e8305a');R(13,7,18,3,'#ffffff');E(22,0,2.5,2.5,'#ffffff')}
  if(VER){R(16,11,6,4,NEG);R(24,11,6,4,NEG);R(21,12,4,1,NEG);px(17,12,'#ffffff');px(25,12,'#ffffff');R(8,5,28,2,'#ffe070');E(22,3,8,3,'#ffd878');R(14,4,17,1,'#e8305a')}
  if(OTO){E(22,12,10,9.5,'#d8641c');E(22,12,5,9.5,'#f08a2c');R(21,0,3,4,'#3f7a3c');P([[16,11],[20,11],[18,8]],NEG);P([[24,11],[28,11],[26,8]],NEG);R(16,15,13,2,NEG);for(const x of[18,22,26])R(x,15,1,1,'#f08a2c')}
  if(PRI){for(const[x,k]of[[13,'#ff8fb4'],[19,'#ffe98a'],[25,'#c89aff'],[30,'#ff8fb4']]){E(x,5,2.6,2.6,k);px(x,5,'#ffffff')}}}),
};
const cartel=(t,w,k='#d8a864',s='#a8703c')=>spr(w,34,()=>{const ls=t.split('\n'),h=4+ls.length*11;R(w/2-2,h,4,33-h,'#7a4424');R(1,1,w-2,h,k);R(1,h-2,w-2,3,s);T.fillStyle='#5a1030';T.font='14px "Jersey 10"';T.textAlign='center';T.textBaseline='alphabetic';ls.forEach((l,i)=>T.fillText(l,w/2,11+i*11))});
const frente=(w,h,f,luz)=>{const W=w*TPM|0,HH=h*TPM|0,c=pinta(W,HH,g=>f(g,W,HH)),l=pinta(W,HH,g=>{R(0,0,W,HH,'#000');luz&&luz(g,W,HH)});return new THREE.MeshLambertMaterial({map:tx(c,false),emissive:'#ffffff',emissiveMap:tx(l,false),emissiveIntensity:NOCHE?1:TARDE?.8:.05})};
const relleno=(t,W,h)=>{const im=TX[t].image;for(let y=0;y<h;y+=44)for(let x=0;x<W;x+=44)T.drawImage(im,x,y)};
const VEN=(x,y,k)=>{R(x-1,y-1,14,14,'#5a2c1c');R(x,y,12,12,k||'#8ad4ec');if(!k)R(x+1,y+1,4,3,'#dff8ff');R(x+5,y,2,12,'#5a2c1c');R(x,y+5,12,2,'#5a2c1c')};
const tejado=(g,w,d,h,t,al=.3)=>{const L=Math.hypot(d/2+al,h),a=Math.atan2(h,d/2+al);for(const s of[1,-1]){const e=caja(w+al*2,.14,L+.05,t,0,0,0,{en:g});e.position.set(0,h/2,s*(d/2+al)/2);e.rotation.x=s*a;
  const n=pon(new THREE.BoxGeometry(w+al*2-.06,.13,t==='queso'?L*.42:L*.7),INV?m_('nieve'):nada,0,0,0,{en:g});n.position.set(0,h-(t==='queso'?.21:.35)*h+.11,s*(d/2+al)*(t==='queso'?.21:.35));n.rotation.x=s*a;if(!INV)n.userData.vacio=1,n.castShadow=false}const sh=new THREE.Shape();sh.moveTo(-d/2,0);sh.lineTo(d/2,0);sh.lineTo(0,h*.9);for(const s of[1,-1]){const e=pon(new THREE.ShapeGeometry(sh),new THREE.MeshLambertMaterial({color:'#e8d0b0',side:2}),s*w/2,0,0,{en:g});e.rotation.y=Math.PI/2}};
const oreja=(g,x,y,c,d)=>{for(const[e,k]of[[1,c],[.6,d]]){const s=new THREE.Shape();s.moveTo(-.42*e,0);s.lineTo(.42*e,0);s.lineTo(.06*Math.sign(x)*e,.95*e);pon(new THREE.ExtrudeGeometry(s,{depth:e<1?.2:.16,bevelEnabled:false}),m_(k),x,y,-.08,{en:g})}};
const LAMP=[];const punto=(c,i,x,y,z,d,en=esc,obra)=>{const l=new THREE.PointLight(c,i,d,1.4);l.position.set(x,y,z);l.userData.obra=obra;LAMP.push(l);en.add(l)};
const casa=(x,y,z)=>{const g=grupo(x,y,z),w=3.3,h=1.7,d=2.2;caja(w+.2,.2,d+.2,'piedra',0,0,0,{en:g});
 const L=NOCHE||TARDE?'#ffb84a':0;caja(w,h,d,'cal',0,.15,0,{en:g,frente:frente(w,h,(c,W,H)=>{relleno('cal',W,H);R(0,H-6,W,6,'#a8703c');VEN(7,10,L);VEN(W-20,10,L);R(W/2-8,H-27,16,27,'#5a2c1c');R(W/2-7,H-26,14,26,'#2fb87a');R(W/2-7,H-26,2,26,'#8af0b8');R(W/2-3,H-9,7,9,'#14604a');px(W/2+4,H-14,'#ffd23f');R(5,24,9,2,'#d8a864');R(26,8,6,1,'#b89878');R(29,9,1,5,'#b89878')},(c,W)=>{VEN(7,10,'#ffb84a');VEN(W-20,10,'#ffb84a')})});
 const t=new THREE.Group();t.position.y=h+.15;g.add(t);tejado(t,w,d,1.15,'teja');oreja(t,-1.1,1.0,'#e8305a','#ff9ab8');oreja(t,1.1,1.0,'#e8305a','#ff9ab8');
 caja(.42,1.0,.42,'piedra',.45,.65,-.55,{en:t});const p=caja(.8,.06,.6,'clara',0,0,0,{en:t});p.position.set(.25,.62,.75);p.rotation.set(Math.atan2(1.15,1.4),.12,0);if(NOCHE||TARDE)punto('#ffc070',NOCHE?9:4,0,1,d/2+1,6,g)};
const valla=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/1.05)),a=Math.atan2(x1-x0,z1-z0);for(let i=0;i<=n;i++)caja(.14,.62,.14,'clara',x0+(x1-x0)*i/n,0,z0+(z1-z0)*i/n);for(const h of[.2,.42])caja(.07,.1,L,'clara',(x0+x1)/2,h,(z0+z1)/2,{ry:a})};
const pozo=(x,z)=>{const c=pon(new THREE.CylinderGeometry(.6,.65,.6,14),m_('piedra'),x,.3,z);c.geometry.attributes.uv.array.forEach((v,i,a)=>{a[i]=v*(i%2?.4:2)});pon(new THREE.CylinderGeometry(.46,.46,.02,14),m_('#0d1840'),x,.61,z,{c:false});for(const s of[-.6,.6])caja(.1,1.4,.1,'madera',x+s,0,z);tejado(grupo(x,1.35,z),1.4,.7,.5,'tejam',.1);caja(.22,.22,.22,'madera',x,.75,z)};
const estanque=(x,z,rx,rz)=>{const f=(a,b,m,h)=>{const g=new THREE.CircleGeometry(1,22),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)*a/2,p.getY(i)*b/2);const e=pon(g,m,x,h,z,{c:false});e.rotation.x=-Math.PI/2;e.scale.set(a,b,1)};f(rx+.18,rz+.18,m_('#c0a070'),.015);f(rx,rz,m_('agua'),.03);for(let i=0;i<16;i++){const a=i/16*6.283,r=.13+rnd()*.12;pon(new THREE.DodecahedronGeometry(r),m_(['#8a7cb8','#aea2d4','#6a5c98'][i%3]),x+Math.cos(a)*(rx+.1),.05,z+Math.sin(a)*(rz+.1))}};
const furgo=(x,z)=>{const g=grupo(x,0,z);caja(1.7,1.15,1.1,'#efe0c8',-.35,.3,0,{en:g,frente:frente(1.7,1.15,(c,W,H)=>{R(0,0,W,H,'#f4e6cc');R(0,H-7,W,7,'#e8305a');E(W/2,14,5,4,'#e8305a');for(const[a,b]of[[-6,-6],[-2,-9],[3,-9],[7,-6]])E(W/2+a,14+b,1.7,2,'#e8305a')})});caja(.85,.85,1.05,'#e8305a',.9,.3,0,{en:g});caja(.5,.34,1.08,'#8ad4ec',.95,.78,0,{en:g});caja(2.6,.12,1.16,'#3a2c78',0,.24,0,{en:g});for(const a of[-.8,.85])for(const b of[.5,-.5])for(const[r,h,k]of[[.27,.2,'#1a1030'],[.12,.24,'#d8d0f0']])pon(new THREE.CylinderGeometry(r,r,h,14),m_(k),a,.27,b,{en:g}).rotation.x=Math.PI/2};
const LUCES=[];
const farol=(x,z)=>{caja(.09,1.7,.09,'madera',x,0,z);pon(new THREE.SphereGeometry(.15,8,6),new THREE.MeshBasicMaterial({color:NOCHE||TARDE?'#fff0b0':'#fff4d8'}),x,1.8,z);LUCES.push([x,1.8,z,'farol']);if(NOCHE)punto('#ffcf98',INV?6:11,x,1.7,z,8)};
const guirnalda=(x0,z0,x1,z1)=>{const n=11,p=t=>new THREE.Vector3(x0+(x1-x0)*t,1.88-Math.sin(t*Math.PI)*.45,z0+(z1-z0)*t);for(let i=0;i<n;i++){const v=p((i+.5)/n),k=['#ffd23f','#ff4f8b','#4fe3ec','#ff9a3a'][i%4];pon(new THREE.SphereGeometry(.07,6,5),new THREE.MeshBasicMaterial({color:k}),v.x,v.y-.08,v.z,{c:false});LUCES.push([v.x,v.y-.08,v.z,k])}for(let i=0;i<24;i++){const A=p(i/24),C=p((i+1)/24),e=pon(new THREE.BoxGeometry(.025,.025,A.distanceTo(C)),m_('#2a1840'),0,0,0,{c:false});e.position.copy(A).lerp(C,.5);e.lookAt(C)}};
const ciudad=(w,h)=>pinta(w,h,()=>{const guarda=sd;sd=11; // el azar no puede depender de la luz
 grad(0,0,w,h,NOCHE?['#0a0820','#1a1048','#34206c','#5a3090']:TARDE?['#4a3a90','#a04c90','#f07a70','#ffc070']:['#4fb0e8','#7accf0','#b0e4f4','#f0f4dc']);
 if(NOCHE)for(let i=0;i<120;i++)px(rnd()*w,rnd()*h*.6,'#fff');E(w*.72,h*.3,9,9,NOCHE?'#ffe98a':'#fff2a8');if(NOCHE)E(w*.72+4,h*.3-3,7,7,'#1a1048');else for(const[a,b]of[[.2,.3],[.5,.2],[.35,.12],[.88,.15]]){E(w*a,h*b,13,3,'#fff');E(w*a-3,h*b-3,6,4,'#fff')}
 const A=NOCHE?'#24185c':TARDE?'#7a4490':'#8cb0dc',Z=NOCHE?'#2e2070':TARDE?'#8c4c94':'#9cc0e4';for(let x=0;x<w;){const a=8+rnd()*13|0,b=(7+rnd()*h*.17)*(1-.55*Math.abs(x/w-.45))|0;R(x,h*.72-b,a,b+20,rnd()<.5?A:Z);for(let j=0;j<a*b/16;j++)px(x+2+(rnd()*(a-3)|0),h*.72-b+3+(rnd()*(b-3)|0),!NOCHE&&!TARDE?"#c8e0f4":rnd()<.7?'#ffc45a':'#4fe3ec');x+=a+(rnd()*3|0)}
 // el casino, a lo lejos
 const X=w*.45|0,Y=h*.72|0;R(X-9,Y-15,19,16,NOCHE?'#7a2458':'#b85c80');P([[X-9,Y-15],[X-8,Y-23],[X-2,Y-15]],'#e8305a');P([[X+9,Y-15],[X+8,Y-23],[X+2,Y-15]],'#e8305a');R(X-7,Y-13,15,4,NOCHE?'#ffd23f':'#ffe98a');R(X-2,Y-6,5,7,NOCHE?'#ff8a4a':'#8a2448');
 const V=NOCHE?seg_(['#123c4c','#0e2c40'],['#1c4448','#14303c'],['#3c2c44','#2a2038'],['#4a5898','#364480']):TARDE?seg_(['#6a7a50','#3c6048'],['#a08a48','#7c7040'],['#b0603c','#8a4838'],['#d8a8c0','#b08cb8']):seg_(['#7cc878','#4cac68'],['#c0cc64','#94b454'],['#dca050','#bc7c3c'],['#ffffff','#dce6ff']);for(let x=0;x<w;x++){R(x,h*.72+Math.sin(x/17)*4,1,h,V[0]);R(x,h*.84+Math.sin(x/11+2)*3,1,h,V[1])}sd=guarda});
const seg=(X,Z,a,b,c,d,r)=>{const L=(c-a)**2+(d-b)**2,t=Math.max(0,Math.min(1,((X-a)*(c-a)+(Z-b)*(d-b))/(L||1)));return r-Math.hypot(X-a-t*(c-a),Z-b-t*(d-b))};
const piso=(c,w,d)=>{pon(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({map:tx(c,false)}),0,0,0,{c:false}).rotation.x=-Math.PI/2};
const fondo=(x,y,z,w,h)=>{const e=pon(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tx(ciudad(w/PXM/1.05|0,h*cf/PXM/1.05|0),false)}),x,y+h/2,z,{c:false});e.rotation.y=YAW;e.receiveShadow=false};
{ // luz general
 esc.add(new THREE.HemisphereLight(NOCHE?'#6a68d8':TARDE?(INV?'#c8c0ff':'#ffb8a0'):'#e8f0ff',NOCHE?'#2a1450':TARDE?(INV?'#8a78d0':'#7a4a90'):'#9a80b8',NOCHE?2.1:TARDE?1.8:2));
 const s=new THREE.DirectionalLight(NOCHE?'#7a90ff':TARDE?(INV?'#ff9cb0':'#ff9a50'):'#fff0c8',NOCHE?1.1:2.5);s.position.copy(new THREE.Vector3(...(TARDE?[-14,10,8]:[-9,15,7])).applyAxisAngle(new THREE.Vector3(0,1,0),YAW).multiplyScalar(2));s.castShadow=true;s.shadow.mapSize.set(4096,4096);s.shadow.radius=2.5;const c=s.shadow.camera;c.left=c.bottom=-19;c.right=c.top=19;c.far=90;s.shadow.bias=-.0006;s.shadow.normalBias=.03;s.shadow.intensity=.75;esc.add(s)}
const R3=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R3.setPixelRatio(K);R3.setClearColor(0,0);R3.shadowMap.enabled=true;R3.shadowMap.type=THREE.PCFSoftShadowMap;
const camara=(W,H,x0,y0)=>{const c=new THREE.OrthographicCamera(-x0/U,(W-x0)/U,y0/U,(y0-H)/U,.1,200);c.position.set(Math.sin(YAW)*cf*70,sf*70,Math.cos(YAW)*cf*70);c.lookAt(0,0,0);c.updateMatrixWorld();return c};
const fuera={};
// Cada solar tiene dos caras: por construir o construido. Solo da sombra la que se está fotografiando
let estado='solar';const sale=e=>!e.userData.obra&&(!e.userData.solo||e.userData.solo===estado);
// Las bombillas de lo que aún no se ha construido solo alumbran su propia pieza
const foto=(n,cam,[W,H],caja,sombra,como=n)=>{const ob=todo.find(e=>e.userData.capa===n&&e.userData.obra)?.userData.obra;for(const l of LAMP)l.visible=!l.userData.obra||l.userData.obra===ob;for(const e of todo){const mia=e.userData.capa===n;e.visible=!e.userData.vacio&&(mia||sombra&&sale(e));e.material=mia?e.userData.m:nada}R3.setSize(caja[2],caja[3]);cam.setViewOffset(W,H,...caja);R3.render(esc,cam);fuera[como]=R3.domElement.toDataURL('image/png')};

if(ENT){
 const W=560,H=1040,X0=280,Y0=590;
 piso(suelo(16,40,(X,Z)=>seg(X,Z,0,-9,0,20,1.0)),16,40);fondo(0,-1.5,-8,12,9.5);
 valla(-5,0,-1.35,0);valla(1.35,0,5,0);for(const s of[-1.35,1.35]){caja(.26,3.5,.26,'madera',s,0,0);caja(.36,.1,.36,'clara',s,3.5,0)}caja(3.3,.2,.2,'madera',0,3.25,0);for(const s of[-.95,.95])caja(.04,.4,.04,'#2a1840',s,2.9,.1);
 // El rótulo: letras de tablas
 const L=spr(94,30,()=>{R(1,2,92,27,'#8a5830');R(1,2,92,24,'#c08a4c');R(1,2,92,2,'#ecc484');R(1,13,92,1,'#a8703c');for(const[a,b]of[[3,5],[89,5],[3,22],[89,22]])R(a,b,2,2,'#4a2418');word('CAMPO',18,9,2,'#5a1030');word('CAMPO',18,8,2,'#fff6e0');},NEG),L2=spr(66,28,()=>{R(1,1,64,25,'#8a0f38');R(1,1,64,22,'#e8305a');R(1,1,64,2,'#ff8fa8');word('MIAU',10,6,2,'#5a1030');word('MIAU',10,5,2,'#ffd23f')});
 fig(L,0,2.14,.16,.78);fig(L2,0,1.42,.2,.78);
 for(const[a,b,k,e]of[[-2.6,-2.6,'arbol',1.3],[2.5,-3.6,'arbol',1.3],[-1.7,-5.4,'pino',1.2],[1.4,-6,'pino',1.2],[-2,.5,'mata',1.3],[2.1,.6,'mata',1.3],[-2.2,4.6,'mata',1.4],[2.3,5.6,'mata',1.4],[-1.75,1.9,seg_('tulipan','girasol','calabaza','muneco'),1.05],...(INV?[]:[[1.9,2.6,seg_('tulipan','girasol','calabaza'),1]])])fig(S[k],a,0,b,e);
 if(NOCHE||TARDE)for(const s of[-1.35,1.35])punto('#ffcf98',NOCHE?9:3,s,2.4,1,7);
 for(const s of[-1.35,1.35]){pon(new THREE.SphereGeometry(.15,8,6),new THREE.MeshBasicMaterial({color:'#fff0b0'}),s,2.9,.24);caja(.06,.06,.3,'#2a1840',s,3.02,.14)}
 foto('suelo',camara(W,H,X0,Y0),[W,H],[0,0,W,H],false);window.capas={fondo:fuera.suelo};window.medidas={w:W,h:H,x0:X0,y0:Y0};
}else{
 const W=760,H=1060,X0=380,Y0=560,M=[],s2=Math.SQRT1_2,pr=(x,y,z)=>[X0+(x-z)*s2*U,Y0+((x+z)*s2*sf-y*cf)*U],P2=(a,b)=>[(a+b)*s2,(b-a)*s2];
 // pieza suelta: pisada [x0,z0,x1,z1] en metros, para saber qué queda delante del gato
 // lo que se quita y se pone (opción s:0) no deja sombra en la foto del suelo; k:1 es plano y va debajo de todo
 const mueble=(n,b,f,o={})=>{M.push({n,b,...(o.k?{k:1}:{})});capa=n;const i=todo.length;f();capa='suelo';for(const e of todo.slice(i)){if(o.s===0)e.castShadow=false;if(o.solo)e.userData.solo=o.solo;if(o.obra)e.userData.obra=o.obra}if(o.solo)M[M.length-1].solo=o.solo};
 const cam=(X,Z)=>Math.max(seg(X,Z,-24,7.0,24,7.0,1.0),seg(X,Z,-5.1,-3.5,-5.1,7,.4),seg(X,Z,-9,-3.5,9,-3.5,.42),seg(X,Z,-3.4,-5,-3.4,-3.5,.36));
 piso(suelo(46,46,cam),46,46);{const[a,b]=P2(0,-16.4);fondo(a,-1,b,22,12)}
 // huertos: los de atrás ya son tuyos; los de delante se compran, y su tierra tapa el solar
 const PX=[-2.8,0,2.8],hue=[],tierra=(x,z)=>{caja(2.3,.16,2.3,'madera',x,0,z);const p=pon(new THREE.PlaneGeometry(2.08,2.08),m_('surco'),x,.17,z,{c:false});p.rotation.x=-Math.PI/2};
 PX.forEach(x=>{tierra(x,-1.45);hue.push([x,-1.45])});
 PX.forEach((x,i)=>{hue.push([x,1.45]);for(const[a,b,w,d]of[[-1.1,0,.08,2.2],[1.1,0,.08,2.2],[0,-1.1,2.2,.08],[0,1.1,2.2,.08]])caja(w,.07,d,'clara',x+a,0,1.45+b);
  mueble('tierra'+i,[x-1.15,.3,x+1.15,2.6],()=>tierra(x,1.45),{s:0,k:1});
  mueble('maleza'+i,[x-1,.5,x+1,2.4],()=>{for(const[a,b]of[[-.7,-.6],[.6,-.5],[-.5,.7],[.75,.55]])fig(S.mata,x+a,0,1.45+b,.42)},{s:0,k:1});
  mueble('venta'+i,[x-.2,1.35,x+.2,1.55],()=>fig(cartel('Se vende',52),x,0,1.45,.95),{s:0})});
 mueble('casa',[-5.2,-7.2,-1.7,-4.8],()=>casa(-3.4,0,-6));
 mueble('pozo',[-.8,-6,.6,-4.6],()=>pozo(-.1,-5.3));
 mueble('espanta',[6.0,-1.2,6.4,-.8],()=>fig(S.espanta,6.2,0,-1));
 mueble('furgo',[.9,6.3,3.7,7.5],()=>furgo(2.3,6.9),{s:0}); // sale a repartir: su sombra va aparte
 mueble('tablon',[2.7,4.7,4.1,5.1],()=>fig(S.tablon,3.4,0,4.9));
 // la verja, sobre el camino de la entrada: ahí esperan las visitas
 mueble('verja',[-6.1,4.85,-4.1,5.15],()=>{for(const x of[-6,-4.2]){caja(.2,2.5,.2,'madera',x,0,5);caja(.3,.1,.3,'clara',x,2.5,5)}caja(2.3,.18,.18,'madera',-5.1,2.25,5);caja(1.25,.5,.1,'clara',-5.1,1.72,5.05);oreja(grupo(-5.1,2.4,5),-.45,0,'#e8305a','#ff9ab8');oreja(grupo(-5.1,2.4,5),.45,0,'#e8305a','#ff9ab8')});
 mueble('valla0',[-7.9,4.9,-6.2,5.1],()=>valla(-7.8,5,-6.25,5));mueble('valla1',[-4,4.9,-2.4,5.1],()=>valla(-3.95,5,-2.5,5));
 // lo que llegará: solares con su cartel
 mueble('solarq',[2.1,-6.9,5.0,-4.9],()=>{for(const[a,b]of[[2.2,-6.8],[4.9,-6.8],[2.2,-5],[4.9,-5]])caja(.12,1.1+rnd()*.5,.12,'clara',a,0,b);for(let i=0;i<4;i++)caja(1.5,.12,.24,'clara',3.2,i*.12,-6.1+(i%2)*.06);caja(.7,.7,.7,'lona',4.35,0,-6.2);fig(cartel('Aquí,\nqueso',46),3.6,0,-5.1)},{solo:'solar'});
 mueble('solarg',[-8.4,-2.6,-6,.6],()=>{valla(-8.3,-2.5,-6.1,-2.5);valla(-8.3,-2.5,-8.3,.5);valla(-8.3,.5,-6.1,.5);valla(-6.1,-2.5,-6.1,.5);fig(cartel('Se busca\ngallina',50),-7.1,0,-.8)},{solo:'solar'});
 // al otro lado del camino: cocina, topos y colmenas. Su sombra es una pieza transparente aparte (sombra_)
 const palos=(x0,z0,x1,z1,t)=>{for(const[a,b]of[[x0,z0],[x1,z0],[x0,z1],[x1,z1]])caja(.12,.9,.12,'clara',a,0,b);fig(cartel(t,58),(x0+x1)/2,0,z1-.1)};
 mueble('solarco',[2.6,10.2,5.4,12.3],()=>{palos(2.7,10.3,5.3,12.2,'Se alquila\nfogón');caja(.6,.6,.6,'piedra',4.7,0,10.8);caja(1.2,.14,.3,'clara',3.4,0,10.7)},{solo:'solar',s:0});
 mueble('solarto',[7.3,8.9,9.9,11.2],()=>{palos(7.4,9,9.8,11.1,'Peligro:\ntopos');for(const[a,b,e]of[[8.1,9.5,.34],[9.2,9.7,.26],[7.9,10.3,.2]]){const c=pon(new THREE.ConeGeometry(e,e*1.1,9),m_(INV?'nieve':'surco'),a,e*.55,b)}},{solo:'solar',s:0});
 mueble('solarab',[11.4,9.1,14,10.7],()=>{palos(11.5,9.2,13.9,10.6,'Se traspasa\npanal');caja(.5,.4,.5,'clara',13.2,0,9.6)},{solo:'solar',s:0});
 mueble('cocina',[2.6,10.2,5.4,12.2],()=>{const g=grupo(4,0,11.2),w=2.6,h=1.5,d=1.8,L=NOCHE||TARDE?'#ffb84a':0;caja(w+.16,.18,d+.16,'piedra',0,0,0,{en:g});caja(w,h,d,'cal',0,.14,0,{en:g,frente:frente(w,h,(c,W,H)=>{relleno('cal',W,H);R(0,H-6,W,6,'#c8643c');R(6,H-23,14,23,'#5a2c1c');R(7,H-22,12,22,'#e8602c');R(7,H-22,2,22,'#ffb04a');R(16,H-11,2,2,'#ffe98a');R(W-31,8,25,16,'#5a2c1c');R(W-30,9,23,14,L||'#3a2030');R(W-32,23,27,3,'#ecc484');E(W-24,20,3,3,'#e8305a');E(W-14,20,4,3,'#ffd23f')},(c,W)=>R(W-30,9,23,14,'#ffb84a'))});
  const t=new THREE.Group();t.position.y=h+.14;g.add(t);tejado(t,w,d,1,'tejam',.26);caja(.46,1.15,.46,'piedra',-.75,.5,-.3,{en:t});caja(.56,.12,.56,'madera',-.75,1.65,-.3,{en:t});caja(1.35,.06,.6,'lona',.55,1.06,1.15,{en:g}).rotation.x=.4;
  // la sartén que hace de letrero
  const s=pon(new THREE.CylinderGeometry(.24,.24,.08,14),m_('#3a3458'),-1.05,1.42,.98,{en:g});s.rotation.x=Math.PI/2;caja(.08,.42,.06,'#3a3458',-1.05,1.6,.95,{en:g});pon(new THREE.CylinderGeometry(.11,.11,.1,10),m_('#ffd23f'),-1.05,1.42,1,{en:g}).rotation.x=Math.PI/2;
  if(NOCHE||TARDE)punto('#ffc070',NOCHE?7:3,.5,1,d/2+.9,5,g,'co')},{solo:'hecho',obra:'co'});
 mueble('mina',[7.3,8.9,9.9,11.2],()=>{const g=grupo(8.6,0,9.9),t=INV?'nieve':'surco';for(const[a,b,e,k]of[[0,-.1,1.25,1.25],[-.75,.2,.7,.75],[.75,.05,.72,.85]]){const m=pon(new THREE.SphereGeometry(e,16,10,0,6.284,0,1.571),m_(t),a,0,b,{en:g});m.scale.y=k/e}
  caja(1,1,.4,'#1a1030',0,0,.98,{en:g});for(const x of[-.5,.5])caja(.16,1.08,.5,'clara',x,0,1.02,{en:g});caja(1.3,.18,.56,'clara',0,1.02,1.02,{en:g});for(const x of[-.2,.2])caja(.06,.05,1.0,'#9a94b8',x,.01,1.6,{en:g});for(const z of[1.35,1.65,1.95])caja(.62,.03,.12,'madera',0,0,z,{en:g});pon(new THREE.SphereGeometry(.1,8,6),new THREE.MeshBasicMaterial({color:'#ffe98a'}),0,.9,1.34,{en:g});if(NOCHE||TARDE)punto('#ffc070',NOCHE?6:3,0,.9,1.8,4,g,'to')},{solo:'hecho',obra:'to'});
 mueble('colmena',[11.4,9.1,14,10.7],()=>{for(const[x,z,c,n]of[[11.95,9.7,'#ffd23f',2],[12.75,10,'#4fb8f0',3],[13.5,9.65,'#ff8fb4',2]]){for(const a of[-.22,.22])caja(.1,.25,.5,'madera',x+a,0,z);for(let i=0;i<n;i++)caja(.62,.3,.55,i%2?'#fff6e0':c,x,.22+i*.31,z);caja(.74,.1,.66,INV?'nieve':'madera',x,.22+n*.31,z);caja(.3,.05,.06,'#1a1030',x,.28,z+.28)}},{solo:'hecho',obra:'ab'});
 mueble('farol4',[6.2,8.5,6.4,8.7],()=>farol(6.3,8.6));
 // la quesería: el tejado es un queso
 mueble('queseria',[2.2,-6.9,4.9,-5],()=>{const g=grupo(3.55,0,-5.95),w=2.5,h=1.45,d=1.7,L=NOCHE||TARDE?'#ffb84a':0;caja(w+.16,.18,d+.16,'piedra',0,0,0,{en:g});caja(w,h,d,'cal',0,.14,0,{en:g,frente:frente(w,h,(c,W,H)=>{relleno('cal',W,H);R(0,H-6,W,6,'#4a5ab0');VEN(W-19,9,L);R(7,H-22,13,22,'#1a1040');R(8,H-21,11,21,'#4a5ab0');R(8,H-21,2,21,'#8a9ae8');E(13.5,H-14,3,3,'#1a1040');R(12,H-15,3,3,'#ffd23f')},(c,W)=>VEN(W-19,9,'#ffb84a'))});
  const t=new THREE.Group();t.position.y=h+.14;g.add(t);tejado(t,w,d,.95,'queso',.26);caja(.5,.05,1.1,'lona',-.62,1.22,1.15,{en:g}).rotation.x=.25;for(const[x,y,z]of[[1.55,0,.35],[1.55,0,-.2],[1.55,.34,.08]]){const e=pon(new THREE.CylinderGeometry(.2,.2,.32,12),m_('#d8d0f0'),x-.1,y+.16,z,{en:g});e.rotation.z=0}
  if(NOCHE||TARDE)punto('#ffc070',NOCHE?7:3,.3,1,d/2+.9,5,g)},{solo:'hecho'});
 // el gallinero, con la valla por lados para que las gallinas queden dentro
 mueble('gallinero',[-8.15,-2.4,-6.7,-1.3],()=>{const g=grupo(-7.45,0,-1.85);for(const[a,b]of[[-.5,-.35],[.5,-.35],[-.5,.35],[.5,.35]])caja(.1,.4,.1,'madera',a,0,b,{en:g});caja(1.25,.8,.9,'roja',0,.4,0,{en:g,frente:frente(1.25,.8,(c,W,H)=>{relleno('roja',W,H);R(W/2-5,4,10,13,'#1a1040');R(W/2-6,3,12,1,'#ffe8c8');R(W/2-6,3,1,14,'#ffe8c8');R(W/2+5,3,1,14,'#ffe8c8');if(NOCHE||TARDE)R(W/2-4,5,8,11,'#8a4a20')},(c,W)=>R(W/2-4,5,8,11,'#c87830'))});const t=new THREE.Group();t.position.y=1.2;g.add(t);tejado(t,1.25,.9,.5,'paja',.14);const p=caja(.34,.05,.85,'clara',0,.2,.8,{en:g});p.rotation.x=.5},{solo:'hecho'});
 mueble('valla2',[-8.4,-2.6,-6.05,-2.4],()=>valla(-8.3,-2.5,-6.1,-2.5),{solo:'hecho'});mueble('valla3',[-8.4,-2.38,-8.2,.4],()=>valla(-8.3,-2.4,-8.3,.4),{solo:'hecho'});
 mueble('valla4',[-6.2,-2.38,-6,.4],()=>valla(-6.1,-2.4,-6.1,.4),{solo:'hecho'});mueble('valla5',[-8.4,.42,-6.05,.6],()=>valla(-8.3,.5,-6.1,.5),{solo:'hecho'});
 {const x0=-4.35,x1=4.5,z0=-3,z1=3;[[x0,z0],[x1,z0],[x0,z1],[x1,z1]].forEach(([a,b],i)=>mueble('farol'+i,[a-.1,b-.1,a+.1,b+.1],()=>farol(a,b)));mueble('guir0',[x0,z0-.03,x1,z0+.03],()=>guirnalda(x0,z0,x1,z0));mueble('guir1',[x0-.03,z0,x0+.03,z1],()=>guirnalda(x0,z0,x0,z1))}
 estanque(8.2,2.3,1.5,1.25);
 // fijo: lo que va pintado en el suelo y estorba para poner adornos (1 si es alto)
 const fijo=[],planta=(a,b,h)=>fijo.push([+a.toFixed(2),+b.toFixed(2),h]);planta(-1.7,5.7,1);
 // árboles sueltos por donde pasa el gato, y el resto pegados al fondo
 [[-6.6,3.2],[8.6,-.6],[.1,11.4],[7,5.4]].forEach(([a,b],i)=>mueble('arbol'+i,[a-.2,b-.2,a+.2,b+.2],()=>fig(i===1?S.pino:S.arbol,a,0,b)));
 [[-8.8,-13.6],[-6.4,-14.2],[-3.6,-13.4],[-1,-14.3],[2,-13.8],[4.8,-14.2],[7.6,-13.5],[-8.4,-9.5],[-5.6,-11],[-2.6,-10],[.6,-11.4],[3.6,-10.2],[6.6,-11],[8.8,-9.6],[-8.6,-6.6],[7.6,-7.6],[9.2,-5.4],[-7,-8.2],[8.4,3.4],[-8.8,5.8],[-9,1.6],[9,10.4],[6.8,12.6],[3.6,11.8],[8.8,14.4],[-8.8,10.6],[-8.6,15.4],[5.4,15.8],[-5,17],[8.8,18.4],[-1.6,18.8],[-8.2,19.2]].sort((a,b)=>a[1]-b[1]).forEach(([a,b])=>{const w=P2(a,b);if(cam(...w)<-.5)planta(...w,1),fig(rnd()<.55?S.arbol:S.pino,w[0],0,w[1])});
 [[5.4,9.8],[-7.2,8.4],[7.4,7.8],[-6,-4.6],[6.4,-8.8]].forEach(([a,b])=>{const w=P2(a,b);planta(...w,0);fig(S.mata,w[0],0,w[1])});
 // lo propio de cada temporada, por donde nadie pasa
 {const k=seg_('tulipan','girasol','calabaza','muneco'),Q=[[-5.4,-7.2],[-1.3,-7.6],[-.9,-7.1],[6.9,-4.5],[7.4,-4.9],[9.6,.7],[10.2,1.2],[-9.4,3.9],[-8.8,4.2],[-1.9,5.9],[-1.3,5.6],[5.2,5.6],[5.8,5.9]],L=INV?[[-1.7,5.7,1.1]]:Q;Q.forEach(q=>planta(...q,0));for(const[a,b,e]of L)fig(S[k],a,0,b,e||(k==='girasol'?.95:.85))}
 const c=camara(W,H,X0,Y0);esc.updateMatrixWorld(true);
 foto('suelo',c,[W,H],[0,0,W,H],true);
 for(const m of M){const b=new THREE.Box3(),X=[],Y=[];todo.filter(e=>e.userData.capa===m.n).forEach(e=>b.expandByObject(e,true));for(const x of[b.min.x,b.max.x])for(const y of[b.min.y,b.max.y])for(const z of[b.min.z,b.max.z]){const p=pr(x,y,z);X.push(p[0]);Y.push(p[1])}
  estado=m.solo||'solar';const x0=Math.floor(Math.min(...X)-2),y0=Math.floor(Math.min(...Y)-2);m.c=[x0,y0,Math.ceil(Math.max(...X)+2)-x0,Math.ceil(Math.max(...Y)+2)-y0];foto(m.n,c,[W,H],m.c,true)}
 // Trozos de suelo con la sombra de lo construido, para ponerlos encima al construir
 estado='hecho';const paja=pon(new THREE.PlaneGeometry(2,2.8),m_('paja'),-7.2,.02,-1,{c:false});paja.rotation.x=-Math.PI/2;paja.material=paja.userData.m;todo[todo.length-1].userData.solo='hecho';
 for(const[n,c0]of[['suelo_q',[540,330,220,280]],['suelo_g',[100,320,200,180]]]){M.push({n,k:1,solo:'hecho',b:[0,0,0,0],c:c0});foto('suelo',c,[W,H],c0,true,n)}
 // Sombras sueltas: un suelo que solo enseña la sombra de una construcción
 {const p=pon(new THREE.PlaneGeometry(46,46),new THREE.ShadowMaterial({color:NOCHE?'#080424':INV?'#4a58b0':'#2a1848',opacity:NOCHE?.4:.42}),0,.03,0,{c:false});p.rotation.x=-Math.PI/2;for(const[o,c0]of[['co',[100,690,300,190]],['to',[260,780,280,170]],['ab',[390,850,260,150]]]){M.push({n:'sombra_'+o,k:1,solo:'hecho',b:[0,0,0,0],c:c0});for(const e of todo){e.visible=e===p||e.userData.obra===o&&!e.userData.vacio;e.material=e===p?e.userData.m:nada}R3.setSize(c0[2],c0[3]);c.setViewOffset(W,H,...c0);R3.render(esc,c);fuera['sombra_'+o]=R3.domElement.toDataURL('image/png')}}
 window.capas=fuera;window.medidas={u:U,sf:+sf.toFixed(5),cf:+cf.toFixed(5),x0:X0,y0:Y0,w:W,h:H,huertos:hue,luces:LUCES.map(([x,y,z,k])=>[...pr(x,y,z).map(Math.round),k]),estanque:[...pr(8.2,0,2.3).map(Math.round)],fijo,humo:pr(-2.95,3.5,-6.55).map(Math.round),muebles:M};
}

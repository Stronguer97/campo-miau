/* Todo el sonido, hecho al vuelo y sin archivos: golpes, animales, una guitarra que improvisa y el campo de fondo. */
window.Sonido=(()=>{
let ac,bus,mus,sala,ruido,reloj,sig=0,paso=0,ani=0,agua=0;
const api={si:true,musica:true,vibra(){},noche:0,llueve:false};
const montar=()=>{if(ac)return;const A=window.AudioContext||window.webkitAudioContext;ac=new A();
 const lim=ac.createDynamicsCompressor();lim.threshold.value=-14;lim.ratio.value=8;lim.attack.value=.002;lim.release.value=.12;lim.connect(ac.destination);
 bus=ac.createGain();bus.gain.value=2.4;bus.connect(lim);mus=ac.createGain();mus.gain.value=.5;mus.connect(lim);
 const n=ac.sampleRate*1.2|0,ir=ac.createBuffer(2,n,ac.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3}
 const eco=ac.createConvolver();eco.buffer=ir;sala=ac.createGain();sala.gain.value=.16;sala.connect(eco).connect(lim);
 ruido=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1};
const env=(t,v,a,d,moja,sale)=>{const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);g.connect(sale||bus);if(moja)g.connect(sala);return g};
const nota=(f,t,d,v,o={})=>{const q=ac.createOscillator();q.type=o.w||'sine';q.frequency.setValueAtTime(f,t);if(o.f)q.frequency.exponentialRampToValueAtTime(o.f,t+(o.en||d));q.connect(env(t,v,o.a||.004,d,o.eco??1,o.sale));q.start(t);q.stop(t+d+(o.a||0)+.1)};
const soplo=(t,d,v,f0,f1,o={})=>{const q=ac.createBufferSource(),b=ac.createBiquadFilter();q.buffer=ruido;q.loop=true;b.type=o.w||'bandpass';b.Q.value=o.q||1;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(f1,t+d);q.connect(b).connect(env(t,v,o.a||.003,d,o.eco??1,o.sale));q.start(t,Math.random()*.5);q.stop(t+d+.2)};
const campana=(f,t,v=.12,d=.7)=>{nota(f,t,d,v);nota(f*2.01,t,d*.5,v*.35);nota(f*3.02,t,d*.25,v*.16)};
// Escala que sube con la racha de cosecha
const PENT=[0,2,4,7,9],sube=(n,b=523)=>b*2**((Math.min(n,24)/5|0)+PENT[Math.min(n,24)%5]/12-(n>9?1:0));
const S={
 toque(t){nota(230,t,.07,.4,{f:120,eco:0});soplo(t,.025,.22,3200,1800,{eco:0});campana(880,t+.02,.035,.18)},
 cerrar(t){nota(200,t,.08,.3,{f:95,eco:0});soplo(t,.02,.14,1800,900,{eco:0})},
 aviso(t){campana(784,t,.09,.4);campana(1175,t+.11,.1,.6)},
 entrar(t){nota(110,t,.22,.45,{f:55});soplo(t+.02,.5,.14,300,1800,{q:.7,a:.2});[392,494,587,784].forEach((f,i)=>campana(f,t+.1+i*.09,.09,.8))},
 miau(t,alto){const f=alto?640:430,q=ac.createOscillator(),b=ac.createBiquadFilter(),c=ac.createBiquadFilter();q.type='sawtooth';q.frequency.setValueAtTime(f*.82,t);q.frequency.linearRampToValueAtTime(f*1.25,t+.12);q.frequency.linearRampToValueAtTime(f*.78,t+.46);b.type='bandpass';b.Q.value=3.5;b.frequency.setValueAtTime(700,t);b.frequency.linearRampToValueAtTime(1900,t+.16);b.frequency.linearRampToValueAtTime(800,t+.46);c.type='lowpass';c.frequency.value=3200;q.connect(b).connect(c).connect(env(t,.4,.06,.42,1));q.start(t);q.stop(t+.7)},
 ronroneo(t){for(let i=0;i<18;i++)soplo(t+i*.042,.03,.55+.2*Math.sin(i/5),170,120,{q:1.5,a:.008,eco:0})},
 paso(t,k){soplo(t,.03,.06,k?620:520,300,{eco:0})},
 // huerto
 sembrar(t){soplo(t,.09,.3,700,260,{eco:0});for(let i=0;i<5;i++)soplo(t+.05+i*.028,.012,.1,2600+i*300,1600,{eco:0});nota(330,t+.1,.1,.08,{w:'triangle',f:440})},
 brota(t,i=0){nota(420+i*45,t,.07,.07,{f:700+i*60,eco:0})},
 listo(t){campana(1047,t,.05,.5);campana(1319,t+.09,.05,.6)},
 // cada cultivo suena a lo suyo; n es la racha
 tomate(t,n){nota(sube(n)*.5,t,.09,.3,{f:sube(n)*.8,eco:0});soplo(t,.04,.2,900,400,{eco:0});campana(sube(n),t+.02,.06,.25)},
 ovillo(t,n){soplo(t,.14,.13,500,2200,{a:.03,eco:0});nota(sube(n),t,.12,.14,{w:'triangle'});nota(sube(n)*1.5,t+.06,.12,.08,{w:'triangle'})},
 sardina(t,n){for(let i=0;i<3;i++)nota(600+Math.random()*700,t+i*.03,.05,.09,{f:1500,eco:0});soplo(t,.1,.18,2400,900);campana(sube(n),t+.03,.07,.3)},
 cascabel(t,n){for(let i=0;i<4;i++)campana(2400+Math.random()*1400,t+i*.045,.035,.16);campana(sube(n),t,.06,.4)},
 caja(t,n){nota(140,t,.07,.45,{f:80,eco:0});soplo(t,.06,.28,900,300,{eco:0});campana(sube(n),t+.05,.07,.3)},
 luna(t,n){soplo(t,.07,.22,3800,1800,{eco:0});campana(sube(n)*1.5,t+.02,.07,.8);nota(sube(n),t,.12,.1,{w:'triangle'})},
 gatera(t,n){for(let i=0;i<4;i++)soplo(t+i*.03,.05,.1,3200+i*400,2000,{eco:0});nota(sube(n),t,.16,.13,{f:sube(n)*1.12});campana(sube(n)*1.5,t+.08,.04,.4)},
 polo(t,n){soplo(t,.03,.3,5200,3800,{eco:0});campana(sube(n)*2,t,.06,.3);campana(sube(n)*3,t+.05,.03,.3)},
 calabaza(t,n){nota(170,t,.11,.5,{f:100,eco:0});nota(230,t+.03,.08,.2,{f:150});campana(sube(n),t+.06,.06,.3)},
 bufanda(t,n){for(let i=0;i<5;i++)soplo(t+i*.022,.03,.12,900+i*350,700+i*350,{eco:0});nota(sube(n),t+.03,.12,.14,{w:'triangle'})},
 cesta(t,n=0){nota(300+Math.min(n,20)*12,t,.05,.1,{f:200,eco:0});soplo(t,.02,.08,1500,900,{eco:0})},
 semilla(t){[523,659,784,1047,1319].forEach((f,i)=>{campana(f,t+i*.085,.1,.5);nota(f/2,t+i*.085,.16,.05,{w:'square'})});[523,659,784].forEach(f=>campana(f,t+.45,.055,1.4))},
 redoble(t){for(let i=0;i<22;i++)soplo(t+i*.03,.03,.12+i*.008,900,500,{eco:0});nota(110,t+.7,.2,.4,{f:60})},
 // cosas que tocar
 puerta(t){for(const k of[0,.15,.3])nota(160,t+k,.06,.45,{f:90,eco:1})},
 claxon(t){for(const k of[0,.2])for(const f of[330,415])nota(f,t+k,.13,.12,{w:'square'})},
 hojas(t){for(let i=0;i<7;i++)soplo(t+i*.04,.05,.1,2600+Math.random()*1500,1800,{eco:0})},
 toc(t){nota(420,t,.05,.25,{f:260,eco:0})},
 agua(t){for(let i=0;i<4;i++){const f=400+Math.random()*600;nota(f,t+i*.05,.07,.1,{f:f*1.8})}soplo(t,.2,.12,1800,600)},
 eco(t){[0,.28,.54].forEach((k,i)=>nota(300,t+k,.16,.2/(i+1),{f:230}))},
 pato(t){for(const k of[0,.16])nota(620,t+k,.09,.16,{w:'sawtooth',f:430})},
 papel(t){soplo(t,.05,.2,2600,4200,{eco:0});soplo(t+.05,.06,.14,3600,2200,{eco:0})},
 rompe(t){for(let i=0;i<5;i++)soplo(t+i*.045,.04,.2,3000+Math.random()*2000,1800,{eco:0})},
 sello(t){nota(120,t,.12,.5,{f:60,eco:0});soplo(t,.05,.3,900,400,{eco:0})},
 // Monedas: cuantas más, más largo
 cobra(t,n=10){const k=Math.min(12,3+Math.floor(Math.log2(n+1)));for(let i=0;i<k;i++)campana(sube(i+2,660),t+i*.05,.07,.3)},
 logro(t){[523,659,784,1047].forEach((f,i)=>campana(f,t+i*.09,.13,.7));campana(1319,t+.4,.12,1.1)},
 obra(t){for(const k of[0,.14,.28]){nota(170,t+k,.07,.45,{f:80,eco:0});soplo(t+k,.04,.25,2000,700)}campana(784,t+.46,.1,.8)},
 motor(t){for(let i=0;i<16;i++)nota(70+i*2.5,t+.35+i*.11,.09,.1,{w:'sawtooth',f:52+i*2,eco:0})},
 leche(t,n=0){const f=sube(n,494);nota(f,t,.14,.25,{f:f*1.5});nota(f*2,t+.03,.08,.08)},
 queso(t,n=0){nota(150,t,.09,.4,{f:95,eco:0});campana(sube(n,440),t+.03,.12,.4)},
 huevo(t,n=0){const f=sube(n,700);nota(f,t,.07,.28,{f:f*1.35});soplo(t,.02,.12,3000,2000,{eco:0})},
 miel(t,n=0){const f=sube(n,392);nota(f,t,.18,.22,{f:f*.8});for(let i=0;i<4;i++)nota(220+i*12,t+i*.03,.03,.06,{w:'sawtooth',eco:0});campana(f*2,t+.08,.06,.4)},
 patata(t,n=0){nota(180,t,.07,.45,{f:110,eco:0});soplo(t,.04,.2,700,300,{eco:0});campana(sube(n,392),t+.04,.05,.3)},
 trufa(t){[392,523,659,1047].forEach((f,i)=>campana(f,t+i*.06,.1,.8))},
 zumba(t){for(let i=0;i<9;i++)nota(215+Math.sin(i)*25,t+i*.05,.06,.07,{w:'sawtooth',f:235-Math.sin(i)*25,eco:0})},
 pico(t){for(const k of[0,.2,.4]){campana(1500,t+k,.05,.15);soplo(t+k,.03,.25,1400,500,{eco:0})}},
 frie(t){for(let i=0;i<14;i++)soplo(t+i*.04+Math.random()*.02,.03,.12+Math.random()*.1,5200,3000,{eco:0});nota(200,t,.08,.3,{f:120,eco:0})},
 plato(t){campana(1319,t,.14,.9);campana(1760,t+.12,.12,.9);soplo(t,.03,.15,3000,1500,{eco:0})},
 cruce(t){[660,880,1100,1320,1760].forEach((f,i)=>campana(f,t+i*.06,.11,.8));soplo(t,.5,.1,900,6000,{a:.2})},
 gigante(t){nota(90,t,.4,.6,{f:45});soplo(t,.25,.4,1600,300);for(let i=0;i<9;i++)campana(sube(i,523),t+.08+i*.05,.09,.4)},
 siesta(t){[659,587,494,392].forEach((f,i)=>campana(f,t+i*.16,.08,.9))},
 pozo(t){soplo(t,.45,.12,2400,500,{a:.1});nota(260,t+.6,.14,.4,{f:90});for(let i=0;i<4;i++)nota(500+i*90,t+.68+i*.05,.06,.08,{f:900})},
 foto(t){soplo(t,.03,.4,5000,3000,{eco:0});soplo(t+.09,.05,.3,3000,1200,{eco:0})},
 cloc(t){for(const[k,f]of[[0,520],[.11,560],[.24,880]])nota(f,t+k,k>.2?.18:.06,.16,{w:'sawtooth',f:f*(k>.2?.7:1.1)})},
 chilla(t){for(const k of[0,.09,.17])nota(1900+k*1500,t+k,.05,.1,{f:2600})},
 no(t){nota(196,t,.1,.16,{w:'triangle',f:180});nota(156,t+.11,.16,.16,{w:'triangle',f:140})}
};
/* Guitarra: cada cuerda es un golpe de ruido que se va suavizando. Se calcula una vez por nota. */
const cuerdas={},cuerda=m=>cuerdas[m]??=(()=>{const sr=ac.sampleRate,f=440*2**((m-69)/12),N=Math.round(sr/f),b=ac.createBuffer(1,sr*1.8|0,sr),d=b.getChannelData(0);let z=0;for(let i=0;i<N;i++){z+=.45*((Math.random()*2-1)-z);d[i]=z}for(let i=N;i<d.length;i++)d[i]=.4985*(d[i-N]+d[i-N+1]);for(let i=0;i<2000;i++)d[d.length-1-i]*=i/2000;return b})();
const pulsa=(m,t,v)=>{const q=ac.createBufferSource(),g=ac.createGain();q.buffer=cuerda(m);g.gain.value=v;q.connect(g);g.connect(mus);g.connect(sala);q.start(t)};
const AC=[[48,55,60,64,67],[45,52,57,60,64],[41,53,57,60,65],[43,50,55,59,62],[48,55,60,64,67],[40,52,55,59,64],[41,53,57,60,65],[43,50,55,59,67]],DEDOS=[0,2,3,2,4,2,3,1],CANTA=[60,62,64,67,69,72,74,76];let voz=4;
const compas=()=>{if(!ac||ac.state!=='running')return;const ya=ac.currentTime;if(sig<ya)sig=ya+.1;
 while(sig<ya+.6){const T=api.noche>.5?.36:.29,c=AC[(paso>>3)%8],k=paso%8,vuelta=(paso>>6)%4;
  // Una vuelta de cada cuatro calla la guitarra y se oye el campo
  if(api.musica&&vuelta<3){if(k%2===0||Math.random()<.75)pulsa(c[DEDOS[k]],sig+Math.random()*.012,k?.16:.26);if(vuelta&&k%2===0&&Math.random()<(api.noche>.5?.22:.38)){voz=Math.max(0,Math.min(7,voz+(Math.random()*5|0)-2));pulsa(CANTA[voz],sig+.01,.24)}}
  sig+=T;paso++}
 if(api.si&&api.llueve&&ya>agua){soplo(ya+.02,1.1,.035,5200,4200,{a:.3,q:.4,eco:0});for(let i=0;i<3;i++)soplo(ya+Math.random()*.8,.02,.03,2600+Math.random()*2000,1500,{eco:0});agua=ya+.7}
 // El campo: pájaros de día, grillos de noche
 if(api.si&&ya>ani){if(api.noche>.5){const f=4200+Math.random()*400;for(let j=0;j<2+Math.random()*2;j++)for(let i=0;i<4;i++)nota(f,ya+.05+j*.28+i*.03,.018,.014,{eco:0});ani=ya+.9+Math.random()*2.2}
  else{const f=2200+Math.random()*1500,n=2+Math.random()*4|0;for(let i=0;i<n;i++)nota(f*(1+Math.random()*.25),ya+.05+i*.11,.06,.016,{f:f*(1.15+Math.random()*.3)});ani=ya+3+Math.random()*7}}};
const TACTO={cruce:()=>[10,40,10,40,40],miel:()=>9,patata:()=>14,trufa:()=>[10,40,20],zumba:()=>[4,10,4,10,4,10,4],pico:()=>[12,180,12,180,12],frie:()=>[6,20,6,20,6,20,6],plato:()=>[10,80,14],gigante:()=>[50,40,20],pozo:()=>[8,500,20],foto:()=>[10,60,15],leche:()=>9,queso:()=>16,huevo:()=>7,cloc:()=>[6,60,14],chilla:()=>[5,30,5],sello:()=>25,cobra:()=>[8,30,8],logro:()=>[15,60,15,60,40],obra:()=>[20,120,20,120,20],papel:()=>6,rompe:()=>[6,30,6,30,6],motor:()=>[30,40,30,40,30],toque:()=>8,sembrar:()=>14,tomate:()=>9,ovillo:()=>[5,20,5],sardina:()=>[8,25,6],cascabel:()=>[4,22,4,22,4],caja:()=>18,luna:()=>[5,15,5],gatera:()=>8,polo:()=>7,calabaza:()=>20,bufanda:()=>[4,14,4,14,4],semilla:()=>[12,60,12,60,30],puerta:()=>[12,130,12,130,12],claxon:()=>[40,60,40],miau:()=>20,hojas:()=>10,agua:()=>10,toc:()=>10,pato:()=>[10,60,10]};
for(const k in S)api[k]=(x,espera=0)=>{if(TACTO[k])api.vibra(TACTO[k](x));if(!api.si)return;try{montar();const va=()=>S[k](ac.currentTime+.005+espera,x);if(ac.state==='running')va();else ac.resume().then(()=>{if(k!=='paso')va()})}catch{}};
api.campo=()=>{try{montar();ac.resume();reloj??=setInterval(compas,250)}catch{}};
api.pausa=v=>{if(ac)v?ac.suspend():ac.resume()};
return api})();

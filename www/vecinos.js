/* Quién vive cerca, qué dice, qué piden en la verja y las misiones. Aquí solo hay datos: las reglas están en negocio.js. */
window.Vecinos=(()=>{
const g=(pelo,marca,ojos,lleva)=>({de:'mio',nombre:'',pelo,marca,ojos,lleva});
const GENTE={
 remedios:{n:'Remedios',g:g('#e8c090','manchas','#6fcf57',{cab:'flor',cara:'redondas',cue:'panuelo'}),
  pide:['Son para mi sobrino. No tengo sobrino.','Es para disimular. Tú no me has visto.','Me han dicho que las tuyas son mejores. Me lo he dicho yo.','Date prisa, que la del tercero mira.','Lo de siempre, pero sin contarlo.'],
  gracias:['Vaya. Ha salido listo el nuevo.','Esto se lo cuento a todo el mundo. En secreto.']},
 eusebio:{n:'Eusebio',g:g('#8a8fb0','rayas','#ffd23f',{cab:'gorra',cue:'bufanda'}),
  pide:['Para el tractor. Dice que tiene hambre.','Yo en tus tiempos lo hacía a cuatro patas.','Va a llover. Mándalo antes. O después.','Lo pago bien porque no sé contar.','Si te sobra, me sobra a mí también.'],
  gracias:['Buen género. Te lo digo yo, que no sé.','Con esto arranca seguro. O no.']},
 angustias:{n:'Angustias',g:g('#eef0ff','peluche','#c89aff',{cue:'perlas'}),
  pide:['Es urgente. Todo es urgente.','Me lo ha recetado el médico. Me lo he imaginado yo.','Si no llega hoy, me desmayo. Ya he elegido el sofá.','Con cuidado, que me altero.','No es un capricho. Es una emergencia bonita.'],
  gracias:['Me has salvado la vida. Otra vez esta semana.','Ya respiro. Regular, pero respiro.']},
 chispa:{n:'Chispa',g:g('#e87ab0','calcetines','#4fb8f0',{cab:'lazo',cara:'corazones'}),
  pide:['Es para un vídeo. Tú no sales.','Te etiqueto. Eso es como cobrar, pero no.','Que sea fotogénico, porfa.','Mis tres seguidores lo están esperando.','Lo quiero natural. Con filtro.'],
  gracias:['¡Me muero! Bueno, no, que tengo directo.','Esto me da mil visitas. O una, pero tuya.']},
 anselmo:{n:'Don Anselmo',g:g('#7a4a30','lisa','#6fcf57',{cara:'monoculo',cue:'pajarita'}),
  pide:['Firme aquí, aquí y donde no pone nada.','La foto de la granja era orientativa.','Consta en acta. El acta me la he comido.','Un encargo legal. Casi todo.','Por la presente, tengo antojo.'],
  gracias:['Conforme. Lo sello con la pata.','Que conste que estoy contento. Poco.']},
 nobara:{n:'Nobara',g:{de:'nobara',lleva:{cab:'flor',cue:'panuelo'}},casino:1,
  pide:['Para la barra. No preguntes para qué copa.','He visto granjas peores. Con un ojo me basta.','La clientela tiene hambre y poca vergüenza.'],
  gracias:['Invita la casa. La casa no paga, pero yo sí.']},
 paco:{n:'Paco',g:null,pide:['Lo de siempre. Si no estoy, he ido a por cambio.','Déjalo en la puerta. Vuelvo en cinco minutos.','Apúntalo. Ya paso yo. Algún día.','Estoy de camino. A otro sitio.']}
};
const CASINO={
 levi:{n:'Levi',g:{de:'levi',lleva:{cab:'chistera',cue:'pajarita',cue2:'chaleco'}},gracias:['Yo nunca voy de farol. Esto me gusta.']},
 lumiere:{n:'Lumiere',g:{de:'lumiere',lleva:{cue:'perlas'}},gracias:['Correctísimo. No se lo cuentes a nadie.']},
 nami:{n:'Nami',g:{de:'nami',lleva:{cue:'pajarita',cue2:'chaleco'}},gracias:['¡Se mueve! Ah, no. Da igual, me lo llevo.']},
 isa:{n:'Isa',g:{de:'isa',lleva:{}},gracias:['Qué susto. Pero qué bonito.']}
};
// Lo que piden en la verja: hay que adivinar qué vale
const ACERTIJO=[
 ['Quiero algo redondo que no sea un huevo.','ovillo tomate cascabel'],['Algo que haga ruido cuando yo no quiera.','cascabel'],['Busco un sitio donde no quepa.','caja'],
 ['Algo para la cena. Que huela.','sardina'],['Dame algo que ruede. Es para una cosa.','ovillo tomate cascabel'],['Me han dicho que coma sano. Qué disgusto.','tomate'],
 ['Un regalo para quien lo tiene todo menos casa.','caja'],['Algo del mar que no haya visto el mar.','sardina'],['Algo para que mi cuñado no me pille por la espalda.','cascabel'],
 ['Se me ha deshecho el jersey. No tengo jersey.','ovillo'],['Algo blandito. Estoy pasando una época.','ovillo'],['Algo con lo que salir en una boda sin ir vestido.','cascabel'],
 ['Quiero manchar una camisa que no es mía.','tomate'],['Algo donde meterme cuando llaman a la puerta.','caja'],['Algo con espinas, pero cariñoso.','sardina'],['Algo que se enrede. Tengo la tarde libre.','ovillo']
].map(([t,v])=>({t,vale:v.split(' ')}));
const NO=['Frío, frío.','De eso ya tengo. Y no me gusta.','Casi. Por la otra punta.','¿Me ves cara de querer eso?','No. Pero gracias por intentarlo mal.','Eso se lo das a Eusebio.'];

/* Misiones: n es lo que se lleva, de lo que hace falta, da el premio. Se ven tres a la vez, por orden. */
const rec=c=>S=>S.rec[c]||0,cue=k=>S=>S.n[k]||0;
const MISION=[
 {id:'ovillos',t:'Recoge los ovillos',de:9,n:rec('ovillo'),big:10},
 {id:'siembra',t:'Siembra tres huertos',de:3,n:cue('siembra'),big:10},
 {id:'envio1',t:'Envía un encargo del tablón',de:1,n:cue('envia'),big:20},
 {id:'vende',t:'Vende algo en la furgoneta',de:1,n:cue('vende'),big:10},
 {id:'recoge27',t:'Recoge 27 cosas',de:27,n:S=>S.total,sem:'sardina'},
 {id:'huerto4',t:'Compra el cuarto huerto',de:4,n:S=>S.huertos.length,big:50},
 {id:'envio5',t:'Envía 5 encargos',de:5,n:cue('envia'),sem:'cascabel'},
 {id:'visita1',t:'Acierta con una visita',de:1,n:cue('visita'),big:40},
 {id:'sardinas',t:'Recoge 18 sardinas',de:18,n:rec('sardina'),big:80},
 {id:'almacen',t:'Amplía el almacén',de:1,n:S=>S.alm,big:60},
 {id:'envio12',t:'Envía 12 encargos',de:12,n:cue('envia'),sem:'caja'},
 {id:'huerto5',t:'Compra el quinto huerto',de:5,n:S=>S.huertos.length,big:120},
 {id:'cascabeles',t:'Recoge 27 cascabeles',de:27,n:rec('cascabel'),big:200},
 {id:'visita3',t:'Acierta con 3 visitas',de:3,n:cue('visita'),big:150},
 {id:'cajas',t:'Recoge 16 cajas',de:16,n:rec('caja'),big:300},
 {id:'envio30',t:'Envía 30 encargos',de:30,n:cue('envia'),big:400},
 {id:'huerto6',t:'Compra el sexto huerto',de:6,n:S=>S.huertos.length,big:300},
 {id:'rico',t:'Gana 10.000 bigotes en total',de:1e4,n:cue('ganado'),big:1000}
];
return{GENTE,CASINO,ACERTIJO,NO,MISION}
})();

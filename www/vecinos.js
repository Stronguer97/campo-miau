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
 ['Quiero algo redondo que no sea un huevo.','ovillo tomate cascabel queso'],['Algo que haga ruido cuando yo no quiera.','cascabel sonajero'],['Busco un sitio donde no quepa.','caja peluda'],
 ['Algo para la cena. Que huela.','sardina lata punto'],['Dame algo que ruede. Es para una cosa.','ovillo tomate cascabel'],['Me han dicho que coma sano. Qué disgusto.','tomate'],
 ['Un regalo para quien lo tiene todo menos casa.','caja'],['Algo del mar que no haya visto el mar.','sardina'],['Algo para que mi cuñado no me pille por la espalda.','cascabel'],
 ['Se me ha deshecho el jersey. No tengo jersey.','ovillo punto'],['Algo blandito. Estoy pasando una época.','ovillo'],['Algo con lo que salir en una boda sin ir vestido.','cascabel'],
 ['Quiero manchar una camisa que no es mía.','tomate'],['Algo donde meterme cuando llaman a la puerta.','caja'],['Algo con espinas, pero cariñoso.','sardina'],['Algo que se enrede. Tengo la tarde libre.','ovillo'],
 ['Algo blanco que no sea mi conciencia.','leche huevo'],['Algo que huela fatal y cueste caro.','queso'],['Algo que se rompa si me río.','huevo'],['Un desayuno. Sin cocinar, que mancha.','leche queso tomate'],['Algo con agujeros. Para mirar por ellos.','queso'],
 ['Algo que me haga ver doble. Con receta.','gatera'],['Algo frío. Estoy hecho un flan y no es temporada.','polo'],['Alguien que me mire fijamente mientras ceno.','calabaza'],['Algo largo que no sea una conversación.','bufanda'],['Tengo el cuello al aire y el orgullo también.','bufanda'],['Algo que tiemble más que yo.','flan'],['Algo del cielo para mojar en leche.','luna'],['Algo para leer de noche sin gastar luz.','seta'],['Algo dulce que pique si lo robas.','miel'],['Algo que lleve cebolla y discusión.','tortilla'],['Algo feo, negro y carísimo. No hablo de mi cuñado.','trufa'],['Algo que haya vivido bajo tierra y no se queje.','patata trufa'],['Un plato de cuchara, que me lo recomiendan.','gazpacho crema caldo']
].map(([t,v])=>({t,vale:v.split(' ')}));
const NO=['Frío, frío.','De eso ya tengo. Y no me gusta.','Casi. Por la otra punta.','¿Me ves cara de querer eso?','No. Pero gracias por intentarlo mal.','Eso se lo das a Eusebio.'];

/* Misiones: n es lo que se lleva, de lo que hace falta, da el premio. Se ven tres a la vez, por orden. */
const rec=c=>S=>S.rec[c]||0,cue=k=>S=>S.n[k]||0;
const MISION=[
 {id:'gato',t:'Ponle nombre a tu gato',de:1,n:S=>S.gato.nombre||S.gato.de!=='mio'?1:0,big:10},
 {id:'ovillos',t:'Recoge los ovillos',de:9,n:rec('ovillo'),big:10},
 {id:'siembra',t:'Siembra tres huertos',de:3,n:cue('siembra'),big:10},
 {id:'envio1',t:'Envía un encargo del tablón',de:1,n:cue('envia'),big:20},
 {id:'vende',t:'Vende algo en la furgoneta',de:1,n:cue('vende'),big:10},
 {id:'recoge27',t:'Recoge 27 cosas',de:27,n:S=>S.total,sem:'sardina'},
 {id:'huerto4',t:'Compra el cuarto huerto',de:4,n:S=>S.huertos.length,big:50},
 {id:'envio5',t:'Envía 5 encargos',de:5,n:cue('envia'),sem:'cascabel'},
 {id:'siesta',t:'Echa una siesta de 20 minutos',de:1,n:cue('siesta'),big:50},
 {id:'visita1',t:'Acierta con una visita',de:1,n:cue('visita'),big:40},
 {id:'cruce1',t:'Consigue algo que no has sembrado',de:1,n:S=>Object.keys(S.alb).length,big:100},
 {id:'adorno1',t:'Pon un adorno',de:1,n:cue('adorna'),big:40},
 {id:'sardinas',t:'Recoge 18 sardinas',de:18,n:rec('sardina'),big:80},
 {id:'almacen',t:'Amplía el almacén',de:1,n:S=>S.alm,big:60},
 {id:'envio12',t:'Envía 12 encargos',de:12,n:cue('envia'),sem:'caja'},
 {id:'huerto5',t:'Compra el quinto huerto',de:5,n:S=>S.huertos.length,big:120},
 {id:'ratas',t:'Contrata a las ratas queseras',de:1,n:S=>S.q.niv,big:100},
 {id:'leche',t:'Recoge 12 leches',de:12,n:rec('leche'),big:100},
 {id:'queso',t:'Haz 4 quesos',de:4,n:rec('queso'),big:150},
 {id:'cascabeles',t:'Recoge 27 cascabeles',de:27,n:rec('cascabel'),big:200},
 {id:'visita3',t:'Acierta con 3 visitas',de:3,n:cue('visita'),big:150},
 {id:'gallinas',t:'Abre el gallinero',de:1,n:S=>S.g.niv,big:200},
 {id:'cajas',t:'Recoge 16 cajas',de:16,n:rec('caja'),big:300},
 {id:'huevos',t:'Recoge 40 huevos',de:40,n:rec('huevo'),big:200},
 {id:'conced',t:'Concede 3 peticiones a las ratas',de:3,n:cue('concede'),big:250},
 {id:'obedece',t:'Obedece 3 veces a Doña Clo',de:3,n:cue('obedece'),big:250},
 {id:'envio30',t:'Envía 30 encargos',de:30,n:cue('envia'),big:400},
 {id:'sobre1',t:'Siembra un sobre sin etiqueta',de:1,n:cue('sobre'),big:80},
 {id:'pez1',t:'Pide otro consejo al pez',de:1,n:cue('pez'),big:60},
 {id:'colmena',t:'Trae las colmenas',de:1,n:S=>S.ab.niv,big:250},
 {id:'topos',t:'Contrata a los topos',de:1,n:S=>S.to.niv,big:350},
 {id:'cocina',t:'Alquila la cocina de Octavia',de:1,n:S=>S.co.niv,big:350},
 {id:'platos5',t:'Cocina 5 platos',de:5,n:cue('cocina'),big:400},
 {id:'miel',t:'Recoge 20 tarros de miel',de:20,n:rec('miel'),big:400},
 {id:'patatas',t:'Recoge 60 patatas',de:60,n:rec('patata'),big:500},
 {id:'recetas',t:'Cocina 6 recetas distintas',de:6,n:S=>Object.keys(Cultivos.PLATO).filter(c=>S.rec[c]).length,big:800},
 {id:'pozo',t:'Tira tres cosas al pozo',de:3,n:cue('pozo'),big:100},
 {id:'cruce4',t:'Descubre los cuatro cruces',de:4,n:S=>Object.keys(S.alb).length,big:600},
 {id:'huerto6',t:'Compra el sexto huerto',de:6,n:S=>S.huertos.length,big:300},
 {id:'adorno12',t:'Ten 12 adornos puestos',de:12,n:S=>S.ador.length,big:400},
 {id:'caso',t:'Resuelve el caso de las huellas',de:7,n:cue('huella'),big:500},
 {id:'feria1',t:'Preséntate a la feria',de:1,n:cue('feria'),big:200},
 {id:'feria3',t:'Gana la feria',de:1,n:S=>S.fer.oro||0,big:600},
 {id:'luna',t:'Envía 40 encargos',de:40,n:cue('envia'),sem:'luna'},
 {id:'lunas',t:'Recoge 18 medias lunas',de:18,n:rec('luna'),big:800},
 {id:'rico',t:'Gana 10.000 bigotes en total',de:1e4,n:cue('ganado'),big:1000}
];
const LECHE=['Leche. No me digas de quién.','La clientela repite. Yo no pregunto.','Leche para la barra. Si maúlla, no la quiero.'];
/* Las ratas piden algo cada mañana. da: lo que cuesta concederlo ({} es gratis, big son bigotes) */
const PETICION=[
 ['Queremos una caja. Es para la sala de juntas.',{caja:1}],['Exigimos cascabeles. Uno avisa cuando viene el jefe.',{cascabel:2}],['Un ovillo por cabeza. Para los nervios.',{ovillo:3}],
 ['Tomates. Para comer. De momento.',{tomate:5}],['Que el lunes sea viernes. El papeleo lo pagas tú.',{big:20}],['Un minuto de silencio por el queso de ayer.',{}],['Que llames antes de entrar. Aunque no haya puerta para ti.',{}],
 ['Un aumento. Del tamaño del queso.',{big:60}],['Una sardina para el retrato del fundador.',{sardina:1}],['Vacaciones en la ciudad. Volvemos para cenar.',{big:40}],['Hemos fundado un sindicato. Firma.',{}],
 ['Que se retire la palabra «ratonera».',{}],['Un huevo. No digas nada a las gallinas.',{huevo:1}],['Dos leches. Sí, de las nuestras. Es por el orgullo.',{leche:2}],['Un himno. Ya está compuesto. Escúchalo entero.',{}],['Ovillos para el portero. Es una araña.',{ovillo:4}]
].map(([t,da])=>({t,da}));
const RATA={si:['Se ha aprobado por unanimidad. Han votado las tres.','Trabajaremos el doble. Hoy.','Así da gusto exigir.'],no:['Lo apuntamos. Tenemos memoria y libreta.','Mañana pediremos lo mismo, pero más caro.'],
 toca:['Está en su descanso.','Dice que hables con su representante.','No es un ratón. Es personal cualificado.','Te mira. Mira el reloj. Te mira.','Fuma chocolate. No pasa nada.']};
/* Doña Clo, la encargada del gallinero, manda una cosa al día. n: qué se cuenta desde que lo ordena */
const ORDEN=[
 {t:'Hoy se recogen tomates. No es una sugerencia.',q:'Recoge 12 tomates',de:12,n:rec('tomate')},{t:'Quiero ver ovillos. Muchos. Rodando no.',q:'Recoge 18 ovillos',de:18,n:rec('ovillo')},
 {t:'Dos encargos servidos antes de que me siente.',q:'Envía 2 encargos',de:2,n:cue('envia')},{t:'La tierra vacía me pone nerviosa.',q:'Siembra 6 huertos',de:6,n:cue('siembra')},
 {t:'Ese gato necesita mimos. Así rinde.',q:'Acaricia a tu gato 5 veces',de:5,n:cue('mima')},{t:'Vende algo. El almacén parece un trastero.',q:'Vende 20 cosas',de:20,n:cue('vende')},
 {t:'Los huevos no se recogen solos. Lo he comprobado.',q:'Recoge 10 huevos',de:10,n:rec('huevo')}];
const CLO={bien:['Correcto. No te acostumbres.','Has tardado, pero bien.','Te subo de categoría. A becario.'],
 toca:['Está empollando un plan.','Te ha contado los bigotes. Le falta uno.','Ha puesto un huevo mirándote fijamente.','Cloc. Eso es que no.'],clo:['Doña Clo no se toca. Se saluda.','Ha apuntado tu nombre.','«Más brío», dice. Creo.']};
const ABEJA=['Bzz. Eso es que trabajes tú primero.','La reina recibe de diez a once. Hoy no.','Bzz bzz. Traducido: flores.','Dicen que la miel no se regala. Se negocia.'];
const TOPO={dentro:['¿Eres tú? Hola. Estoy aquí. ¿Dónde es aquí?','Listos para salir. Bueno, para bajar.','He soñado con un túnel. Otra vez.'],fuera:['No hay nadie. Se oye un «uy» muy lejos.','Han dejado una nota. Está en blanco. No ven.'],vuelven:['Han vuelto los topos. Más o menos por su sitio.','Los topos traen patatas y barro. Sobre todo, barro.'],toca:['Te ha saludado. A ti no, a la farola.','Lleva casco. El casco lleva linterna. No le sirve.','Dice que huele a gato. Muy fino.']};
const OCTAVIA={hola:['Pasa. No toques nada. Yo toco todo.','Con ocho manos y aún me falta una.','Hoy cocino con el corazón. Y con cuatro sartenes.','Las moscas, fuera. Es cuestión de respeto.'],va:['Al fuego. No mires, que se corta.','Marchando. Vete a sembrar.','Eso sí es género.'],sale:['Sopla, que quema.','Emplatado con seis manos. Las otras dos aplauden.','Que lo prueben y se callen.']};
/* Lo que aparece bajo la barriga después de la siesta. El último número son los bigotes que dan por ello */
const HALLAZGO={
 calcetin:['Un calcetín humano','Solo hay uno. Siempre hay solo uno.',25],llave:['Una llave','No abre nada. La has probado en todo.',30],boton:['Un botón','Alguien va por ahí con la camisa abierta.',20],
 bocadillo:['Medio bocadillo','El otro medio lo has soñado.',25],tuerca:['Una tuerca del tractor','Del que salía en la foto.',45],dado:['Un dado','Huele a casino. Solo sale el dos.',40],
 mapa:['Un mapa del tesoro','Lleva justo a donde estabas dormido.',50],gafas:['Unas gafas','Ahora ves los tomates más caros.',35],carta:['Una carta sin abrir','Pone «No abrir». Ya la has abierto.',35],
 peine:['Un peine','No te das por aludido.',25],trofeo:['Un trofeo','Segundo premio en una carrera de uno.',60],cola:['Una cola','Era la tuya. Qué susto.',15]};
/* Temporadas: cómo se anuncia cada una, qué dice el gato y qué contesta el árbol al tocarlo */
const TEMP={
 primavera:{t:'Todo florece. Tu nariz también.',suelto:['Ha salido una flor. Me la he comido.','Me pica la nariz. Es amor o polen.'],arbol:['Está en flor. Ni se te ocurra estornudar.','Huele a colonia de señora.','Si cae un pétalo, yo no he sido.']},
 verano:{t:'Hace un calor de siesta. O sea, bueno.',suelto:['Se puede freír un huevo en la furgoneta. Lo sé.','Busco sombra. Pago en pelo.'],arbol:['Naranjas. Los gatos no comen naranjas.','Si cae una, yo no he sido.','A este ya te has subido. Bajar es otra cosa.']},
 otono:{t:'Caen las hojas y las ganas de trabajar.',suelto:['He ordenado las hojas en un montón. Me he tirado encima.','Cruje todo. Incluido yo.'],arbol:['Se está quedando calvo. No se lo digas.','Otra hoja menos. Las cuenta.','Hojas naranjas. Pegan contigo.']},
 invierno:{t:'Ha nevado. Las patas lo han notado primero.',suelto:['No siento las almohadillas.','El muñeco de nieve me cae bien. Escucha.','He dejado huellas. Eran mías.'],arbol:['Está pelado. Bajo la nieve, digno.','Te ha caído nieve en el cogote. Aposta.','No está muerto. Está de siesta larga.']}};
const PEZ={hola:'Soy un pez. No concedo deseos. Doy consejos, que salen más baratos.',consejo:['Riega con leche. Las plantas te lo agradecerán en silencio.','Si un tomate te mira, tú míralo más.','Nunca siembres un martes. Ni ningún otro día.','El dinero no da la felicidad. Dámelo a mí y lo comprobamos.','Las gallinas mienten. Todas. Sobre todo la del bolso.','Dos huertos que se tocan se acaban contando cosas.','Entierra una sardina y te saldrá un familiar.','Duerme siempre junto a lo que ya está maduro. Hazme caso en esto.','Las trufas están abajo. De nada.','Para que llueva, tiende la ropa.','A la araña no le digas que está sosa. A la comida tampoco.','Yo una vez salí del agua. Mal. Muy mal.','Si te sobra algo, tíralo al pozo. Vive un primo mío.','El espantapájaros tiene la cartera floja. Yo no he dicho nada.','No aceptes consejos de un pez.']};
// El caso de las huellas: una pista cada mañana. La última resuelve el misterio
const CASO=[['Huellas en el huerto','Cuatro patas y dedos redondos. Quien sea, pisa con estilo.'],['Un pelo','Lo has comparado con el de todos los vecinos. No es de nadie. Qué raro: te falta uno por mirar.'],['Migas de queso','Las ratas tienen coartada. A esa hora estaban reunidas, quejándose.'],['Un ronquido','Eusebio oyó roncar a alguien que iba andando. Eusebio oye muchas cosas.'],['La manta','Tu manta está llena de tierra. Alguien ha entrado en tu cama. Qué miedo.'],['El testigo','El espantapájaros lo vio todo. No suelta prenda. Mira a tu gato y tose.'],['Caso resuelto','Era tu gato. Anda dormido, riega dormido y se come el queso dormido. Se ha detenido a sí mismo y se ha soltado por buen comportamiento.']];
const SONAMBULO=['Esta noche tu gato ha llegado hasta el pozo y ha saludado.','Ha vuelto con una zapatilla. No es suya. No es de nadie.','Ha dado tres vueltas al estanque. El pez se queja.','Ha dormido de pie junto al espantapájaros. Hacían buena pareja.','Ha intentado abrir la furgoneta con una sardina.'];
const SOBRES=['Alguien los deja en el buzón. No pone qué son. Tampoco pone que sea buena idea.','Huele a semilla. Y a perfume. Y a problema.','Remite: nadie. Destinatario: tú. Contenido: ya se verá.'];
const LLUVIA={agua:['Llueve. Todo crece más deprisa. Menos mi paciencia.','Agua. Del cielo. Sin avisar.','Está lloviendo. Que nadie me mire las patas.'],nieve:['Nieva a lo bestia. Las plantas, encantadas. Yo no.','Cae nieve. La estoy cazando.'],suelto:['El paraguas es mío. No cabemos dos.','Esto es una ducha. Lo denuncio.','Las plantas crecen más deprisa. Se están aprovechando.','Se me rizan los bigotes.','Trabajo mojado. Cobro doble.']};
const POZO={igual:['Ha vuelto. Mojado, pero digno.','El pozo dice que no lo quiere.'],mejor:['El pozo se ha equivocado a tu favor.','Alguien de abajo tiene buen gusto.'],peor:['El pozo cobra comisión.','Se ha quedado lo bueno. Es lo que hay.'],nada:['Gracias, ha dicho una voz. Y ya.','Se ha oído masticar.'],lleno:'El pozo cierra por hoy. Tiene horario.'};
const ESPANTA=['No se mueve. Da penilla.','Lleva corbata. Querrá venderte algo.','Los pájaros le traen comida.','Nadie sabe qué es. Mide como un armario.','Ha parpadeado. No. Sí. No.','¿Antes miraba para allá?'];
return{PEZ,CASO,SONAMBULO,SOBRES,LLUVIA,ABEJA,TOPO,OCTAVIA,TEMP,HALLAZGO,POZO,ESPANTA,LECHE,PETICION,RATA,ORDEN,CLO,GENTE,CASINO,ACERTIJO,NO,MISION}
})();

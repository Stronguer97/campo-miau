# Campo Miau

Una granja de gatos: siembras, crías animales y sirves pedidos. Del género de las granjas de móvil. App de Android sin conexión, en español de España.

## Antes de empezar

1. Lee `universo.md` y `juegos.md` del repositorio privado `universo-sinblanca`, en su rama predeterminada, y mira sus imágenes. Ahí están el mundo, los personajes, el estilo y qué es de cada juego. Si no lo tienes a mano, pide a Gabriel que lo añada al proyecto: no te lo inventes.
2. Lee `docs/backlog.md`: qué está decidido, etapas, alcance e ideas.

Este juego sigue la guía del universo en su commit `2305b29` (31-12-2026).

## Reglas

- No lleva construir una ciudad, cuidar las necesidades del gato ni apostar. Eso es de los otros juegos. Tampoco es una réplica de Stardew Valley: nada de mundo abierto.
- Es una granja de móvil de toda la vida, con huertos, animales, dinero y misiones.
- Los bigotes de este juego son solo suyos: no pasan a otros juegos ni vienen de ellos.
- El gato del jugador usa desde el primer día el formato del apartado 7 de `universo.md`.
- Identificador de la app: `com.stronguer97.campomiau`. Clave de guardado: `campomiau1`. No cambiarlos una vez publicada la primera versión: se perderían las partidas.
- Este repositorio es público, porque la app se actualiza desde él. No subas aquí nada privado, ni copies la guía del universo, ni guardes la clave de firma.
- Se firma con la misma clave que el casino. Está en el secreto `FIRMA` del repositorio. Nunca la pidas por el chat.
- Nunca dinero real, anuncios ni marcas reales.

## Cómo trabajar con Gabriel

- No programa: explica las decisiones en lenguaje llano y breve.
- Decide viendo. Enséñale imágenes o algo que pueda tocar, con varias opciones.
- Pregunta todo junto al principio. Con el visto bueno a una etapa, avanza sin parar a preguntar en cada paso.
- Una etapa cada vez. Si pide algo de otra etapa, apúntalo en el backlog y recuérdaselo.
- De la técnica del casino (Capacitor, PixiJS, APK con GitHub Actions y botón Actualizar) se puede copiar lo que sirva: su repositorio es público.

## Cómo está hecho

- `www/` es el juego entero, sin compilar: `granja.js` (mapa, gestos, gato), `cultivos.js` (esperas, temporada, noche, lluvia y dibujos de cada cultivo), `juego.js` (partida y ventanas), `vecinos.js` (personajes, frases y misiones: solo datos), `negocio.js` (tablón, venta, visitas y misiones), `corral.js` (ratas y gallinas), `obrador.js` (colmenas, topos y cocina), `rarezas.js` (cruces, siesta, pozo, álbum y foto final), `gato.js` (elegir gato, comienzo y aviso diario), `adornos.js` (catálogo, tienda y colocación), `misterios.js` (pez, huellas, buzón y oferta del día), `feria.js` (la feria de viernes a domingo), `secreto.js` (destripa el juego: no se lo cuentes a Gabriel si no pregunta), `sonido.js` y `novedades.js` (historial y actualización).
- En `arte/granja.js`, un mueble con `solo:'solar'` o `solo:'hecho'` es la cara sin construir o construida del mismo sitio. Lo que lleva `obra` da su sombra en una pieza aparte, `sombra_`; y `suelo_q` y `suelo_g` son trozos de suelo con la sombra de lo construido.
- `www/img/` no se edita a mano: sale de la escena 3D de `arte/` con `sh arte/generar.sh`. El icono, con `node arte/icono.js`.
- Prueba antes de publicar: `node pruebas/juego.js [carpeta para capturas]`. Mira también las capturas.
- `?luz=0`, `1` o `2` en la dirección fuerza día, atardecer o noche. `?tem=primavera`, `verano`, `otono` o `invierno` fuerza la temporada. `?llueve=1` o `0`, la lluvia.
- Hay doce juegos de imágenes: cuatro temporadas por tres luces. Todas las piezas miden igual en las doce; si no, `arte/empaquetar.py` avisa.
- Al llegar algo a `main` se publica una versión, salvo que solo cambien documentos, `arte/` o `pruebas/`. **Las novedades que lee Gabriel son el mensaje del commit:** fusiona con squash y escríbelo para quien juega.

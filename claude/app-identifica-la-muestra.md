# App «VISU ROCAS Y MINERALES» (antes «VISU MACHINE»)

Aplicación de repaso de visu para la oposición: muestra la foto de una muestra (fósil, mineral, roca o ser vivo), Rubén escribe el nombre y, al responder, ve una ficha de 6 líneas. Elige cuántas diapositivas hacer, puede pedir pistas y el orden se adapta a sus errores. Además, en «La colección» puede ver todas las muestras con su ficha, sin test. Versión 2 del 8-11-2026 (la primera se llamaba «Identifica la muestra»). El 18-11-2026 se añadieron las pistas, las rondas sin repetir, la prioridad nueva para las que más falla y la colección, y la app pasó a llamarse «VISU ROCAS Y MINERALES».

- Enlace: https://claude.ai/artifact/J5njPuNQmNSBJTwG9ii3f3 (slug 8a5683d6-d399-4156-a56e-2dd3056fa09e)
- Archivos: `index.html` (la app), `deck.js` (la colección), `img/<id>.webp` (fotos depuradas, fondo transparente) y `orig/<id>.<ext>` (fotos originales sin tocar, en el formato en que llegaron, para poder reprocesarlas).
- Capacidades declaradas: `db` y `user` (para guardar las estadísticas en la cuenta). Se conservan al republicar con publish_files; no hace falta volver a declararlas.
- Al republicar, no pasar `title`, para conservar el nombre que tenga (ahora «VISU ROCAS Y MINERALES»).
- Las estadísticas siguen guardándose con las claves del nombre antiguo (`visu-machine`, ver «Estadísticas»): no cambiarlas, o se pierden los datos de Rubén.
- El procedimiento y el script para depurar fotos están en `claude/visu-depurar-foto.md`; las pruebas y el revisor de pistas, en `claude/visu-pruebas.md`; la lista de muestras, en `claude/visu-muestras-001-100.md` (y siguientes, de cien en cien).

## Cómo funciona

- **Inicio:** el nombre en dos líneas («VISU» grande y «ROCAS Y MINERALES» debajo, en dorado), una vitrina con 8 muestras y el botón «Ver la colección» (la vitrina también la abre); después, cuántas diapositivas hacer (20, 30, 40 o 50) con una línea sobre los intentos, las pistas y el orden, y «Mis estadísticas».
- **La colección:** todas las muestras en cuadrícula (2 columnas en el móvil, 5 o más en el ordenador), por grupos y en orden alfabético: rocas ígneas, sedimentarias y metamórficas, minerales y fósiles (y seres vivos u «Otras» si los hubiera). Filtros Todas · Rocas · Minerales · Fósiles con su número y un buscador por nombre que ignora tildes y busca también en los otros nombres. Cada tarjeta lleva la foto, el nombre y el nivel. Al tocarla se abre su ficha: foto grande (se amplía igual que en el test), colección y número de inventario, nombre, «Otros nombres» (solo los distintos de verdad: sin plurales, grafías como ph/f ni variedades que contienen el nombre), las 6 líneas y el nivel y aciertos de Rubén. «Anterior» y «Siguiente» recorren la lista que se esté viendo (de la última se pasa a la primera); en el ordenador, también las flechas, y Escape vuelve. Al volver, la lista sigue donde estaba.
- **Grupo de las rocas:** se deduce de la primera línea de la ficha («Tipo»), con la palabra que salga antes: ígnea, plutónica, volcánica, filoniana, ultrabásica o ultramáfica → ígnea; sedimentaria, organógena, evaporita o detrítica → sedimentaria; metamórfica → metamórfica. Así «roca organógena en el límite con el metamorfismo» (antracita) queda en sedimentarias. Si no se puede deducir, sale en «Otras rocas» y se arregla con el campo `grupo` (ver el formato).
- **Cada diapositiva:** la foto en la vitrina (al tocarla se amplía: pellizcar, doble toque, botones + y −, Escape o «Cerrar»). Campo «Nombre de la muestra» sin autocorrector ni mayúsculas automáticas. 3 intentos (tres agujeros en la etiqueta). Botón «No lo sé», que cuenta como fallo.
- **Pistas:** botón «Pista» junto a los agujeros. Hasta 2 por muestra y cada una gasta un intento (su agujero se pinta en ocre). Solo se puede pedir si después queda al menos un intento para responder: sin fallos, 2 pistas; tras un fallo, 1; tras dos, ninguna. Salen en un recuadro encima del campo: primero la 1 (general) y luego la 2 (más concreta). En el móvil, si el teclado está abierto se queda abierto y la vitrina se encoge (mínimo 96 px); si está cerrado no se abre, para ver la foto grande junto a la pista. Si una tarjeta no tiene pistas, la app usa unas genéricas (colección, inicial y número de letras), pero todas deben llevar las suyas.
- **Comprobación:** ignora mayúsculas, tildes, signos y artículos iniciales (el, la, los…) y acepta las alternativas de cada tarjeta.
- **Nombres científicos y modo examen:** en los seres vivos con nombre científico (`cientifico`), la respuesta buena es el nombre científico; el nombre común se acepta, pero la ficha recuerda que en el examen hay que poner el científico. En el inicio hay un interruptor (**modo examen**) que solo acepta el nombre científico (o el nombre, si la muestra no tiene científico), bien escrito: género con mayúscula inicial y especie en minúscula. Si el género está bien y la especie no, avisa «Género correcto»; si solo falla una letra, «Ojo a la ortografía» (ambos cuentan como intento fallado); todo en mayúsculas vale 0; y el nombre común avisa de que hay que poner el científico. En modo normal se mantiene la comprobación tolerante.
- **Simulacro de examen:** bloque en el inicio con las comunidades de `PERFILES_SIMULACRO` (Madrid 60, Castilla y León 50, Comunidad Valenciana 20, La Rioja 2021/2025); usa el número y el reparto por grupos de la comunidad elegida, sin pistas, y da la nota (a la primera) y la lista de errores al final. Si un grupo aún no tiene muestras suficientes, lo avisa y completa con lo disponible. `PERFILES_SIMULACRO` (en `index.html`, expuesto como `window.PERFILES_SIMULACRO`) es el único sitio que hay que tocar para añadir una comunidad; los datos salen de `claude/visu-total-frecuencias.md` (La Rioja) y de `claude/encargo.md`.
- **Al responder** (acierto o fallo) no pasa sola: muestra la ficha con el nombre, un sello («A la primera», «Al segundo intento», «Al tercer intento», «Con una pista», «Con dos pistas» o «No identificada»), lo que escribió y cuántas pistas pidió, las 6 líneas y el nivel. «Siguiente» o Intro para seguir.
- **Nivel:** cada muestra tiene un nivel de dominio de 0 a 5 (las nuevas empiezan en 0). A la primera, +1; acertada tras fallar o con pistas, −1; sin acertar o «No lo sé», vuelve a 0.
- **Orden:** por rondas. En una sesión no se repite ninguna muestra hasta que han salido todas; entonces empieza otra ronda, que evita las 3 últimas que han salido. Dentro de cada ronda, cada diapositiva se sortea con un peso que crece con la frecuencia de error: e = (falladas + 0,5 · acertadas tras fallar o con pista + 1) / (vistas + 2) y peso = (1 + 8e²) · (1 + 0,1 · (5 − nivel)). Ejemplos: sin ver, 4,5; fallada 1 de 1, 6,8; fallada 8 de 8, 11,2; a la primera 3 de 3, 1,6; a la primera 12 de 12, 1,04. Así las que más falla salen antes y, en sesiones más largas que la colección, se repiten más. Con 36 muestras (3 muy falladas, 3 nuevas y 30 dominadas), en una sesión de 20 cada muy fallada sale el 99,8 % de las veces, de media en la posición 5,4; en una de 50, las muy falladas salen unas 2 veces, las nuevas 1,8 y las dominadas 1,3.
- **Final:** resumen (a la primera, con más intentos, no acertadas), lista para repasar (dice si se pidieron pistas) y «Repasar las falladas» (una pasada, en orden aleatorio, por cada muestra no acertada a la primera). «Terminar» (dos toques) acaba la sesión antes.
- **Estadísticas:** se guardan por usuario en la base de datos del artefacto (`data/users/<id>/visu-machine`) y, como copia, en localStorage (`visu-machine:estadisticas:v1`); al conectar se fusionan muestra a muestra quedándose con el dato más reciente, así que se comparten entre el móvil y el ordenador. Por muestra se guarda {nivel, vistas, primera, luego, falladas, t}; las acertadas con pista cuentan en `luego`. «Mis estadísticas» enseña nivel, % de aciertos y aciertos/veces de cada muestra, ordenadas por el mismo peso del sorteo (arriba, las que más falla, que son las que más le van a salir), y tiene «Reiniciar estadísticas» (con confirmación; también borra las de la cuenta).
- **Diseño:** vitrina de museo en penumbra (fieltro verde oscuro, la pieza iluminada) y la ficha como etiqueta de colección en cartulina. Fuentes Old Standard TT y Atkinson Hyperlegible. En el móvil, al escribir se compacta la vitrina para que la imagen y el campo quepan sobre el teclado; en pantallas anchas, vitrina y etiqueta van en dos columnas.

## Formato de deck.js

```js
window.DECK = {
  titulo: "Muestras de visu",
  tarjetas: [
    {
      id: "trilobites",              // clave de las estadísticas: no cambiarla nunca
      tipo: "fosil",                 // "fosil", "mineral", "roca" o "ser-vivo"
      imagen: "img/trilobites.webp", // foto depurada
      nombre: "Trilobites",          // respuesta principal
      alternativas: ["Trilobite"],   // otras respuestas válidas (opcional)
      // grupo: "ignea",             // solo rocas y solo si no se deduce bien de info[0]: "ignea", "sedimentaria" o "metamorfica"
      pistas: [                      // 2 pistas: la 1, general; la 2, más concreta
        "Fósil de un artrópodo marino del Paleozoico: fíjate en la cabeza, el tórax segmentado y la cola.",
        "Su cuerpo está dividido a lo largo en tres lóbulos y podía enrollarse; en España, Murero (Zaragoza)."
      ],
      info: [                        // ficha: 6 líneas en el orden de su tipo
        "Artrópodo marino de la clase Trilobita, hoy extinguida.",
        "Cámbrico a Pérmico (521–252 Ma); máximo desarrollo en el Cámbrico y el Ordovícico.",
        "Tres lóbulos a lo largo; céfalon, tórax segmentado y pigidio; ojos con lentes de calcita.",
        "Parece una cochinilla, pero solo él tiene el cuerpo dividido en tres lóbulos.",
        "Marino, casi siempre bentónico; mudaba el exoesqueleto y podía enrollarse.",
        "Fósil guía del Paleozoico; en España, Murero (Zaragoza, Cámbrico) y Montes de Toledo (Ordovícico)."
      ]
    }
  ]
};
```

La app pone delante de cada línea el rótulo de su tipo y el nombre de la colección:

- **fosil** (Colección de Paleontología): Grupo · Edad · Rasgos · Diferencias · Vida y ambiente · Interés (fósil guía, yacimientos en España…).
- **mineral** (Colección de Mineralogía): Clase y fórmula · Cristales (sistema y hábito) · Propiedades diagnósticas · Diferencias · Génesis · Usos y yacimientos en España.
- **roca** (Colección de Petrología): Tipo · Composición · Textura · Origen · Diferencias · Usos y afloramientos en España.
- **ser-vivo** (Colección de Biología): Clasificación · Rasgos · Hábitat · Biología · Diferencias · Curiosidad.

Las líneas: cortas, una idea por línea, pensadas para el examen y comprobadas (buscar en la web si hay dudas). El número de inventario de la ficha es la posición de la tarjeta en `tarjetas`, así que las nuevas se añaden al final. La app une número y unidad (521–252 Ma) para que no se partan, también en las pistas.

### Cómo escribir las pistas

- Exactamente 2, de 120 caracteres como máximo cada una (así caben en el móvil con el teclado abierto).
- La 1, general: qué es (tipo de roca, clase de mineral, grupo del fósil) y en qué fijarse en la foto. La 2, más concreta: el rasgo diagnóstico, la edad, una propiedad, un uso o un yacimiento en España, sin llegar a dar la respuesta.
- Nunca el nombre, una alternativa ni palabras de su familia («trilobulado», «granítico», «calizo»…). Se puede nombrar el grupo mayor cuando la respuesta es un género (Perisphinctes: «Es un género concreto de ammonites…»).
- Se apoyan en la ficha, pero sin copiar la línea «Diferencias» si nombra la muestra.
- `revisar_pistas.py` (en `claude/visu-pruebas.md`) comprueba el número, la longitud y que no se escape el nombre ni una alternativa.

## Añadir una muestra nueva

1. Rubén manda la foto con su nombre (en el archivo o en el mensaje) y, si quiere, las formas alternativas que acepta el examen. Puede mandar varias a la vez: se depuran y se escriben una a una, pero se prueban, se publican y se apuntan juntas.
2. Leer el `deck.js` publicado con read_file y list_files para ver lo que hay; conservar todas las tarjetas.
3. Elegir un `id` sencillo sin tildes ni espacios (p. ej. `granito`, `caliza-fosilifera`) y guardar la foto sin tocar en `orig/<id>.<ext>`.
4. Depurarla con el script de `claude/visu-depurar-foto.md` → `img/<id>.webp`, y revisar la vista previa y los bordes ampliados. **Norma de Rubén (18-11-2026): en la foto final no puede quedar nada que no sea la muestra**: ni monedas ni reglas, ni marcas de agua, rótulos, carteles o dedos. Lo que está fuera de la muestra se deja fuera de la caja `--pieza` o se marca con `--no`. Lo que tapa la propia muestra (una moneda encima, por ejemplo) se borra antes de depurar, sobre una copia y nunca en `orig/`, con el método de «Borrar una moneda o una marca encima de la muestra».
5. Escribir la ficha de 6 líneas según su tipo y las 2 pistas, y comprobar los datos en la web; en la respuesta a Rubén, las fuentes.
6. Añadir la tarjeta al final de `tarjetas` con `id`, `tipo`, `imagen`, `nombre`, `alternativas`, `pistas` e `info`. Como alternativas, las variantes evidentes (plural, sin doble consonante, otros nombres de uso común) y las que diga Rubén.
7. Probar con `claude/visu-pruebas.md`: `revisar_pistas.py` tiene que dar «pistas bien», la sesión completa «todo bien» (también comprueba que la roca nueva tenga grupo en la colección) y la captura de la tarjeta nueva (pregunta, pistas, ficha y su ficha en la colección) tiene que verse bien.
8. Republicar con publish_files (modo patch, sin `title`) subiendo `deck.js`, `img/<id>.webp` y `orig/<id>.<ext>`, con el slug de arriba y el base_version actual (list_files antes). Rubén a veces añade muestras desde varios chats a la vez: si publish_files da conflicto, volver a leer el `deck.js` publicado (y el `index.html`, por si cambió), añadir la tarjeta al final de lo que haya, escribir las pistas que falten a las tarjetas que otro chat haya añadido sin ellas, repetir las pruebas y publicar sobre la versión viva.
9. Apuntar la muestra al final de la lista que toca (`claude/visu-muestras-001-100.md`, luego `-101-200`…) con las opciones usadas y lo que convenga repetir. Leer la lista justo antes de escribirla, porque otro chat puede haber apuntado muestras mientras tanto.

## Borrar una moneda o una marca encima de la muestra

Se tapa con un trozo de la misma muestra sacado de otra zona: se elige una zona de textura parecida y sin clastos llamativos, se ajustan el color medio y el contraste al anillo que rodea la moneda y se funde con el borde difuminado. Con la Kimberlita salió mucho mejor que el inpainting de OpenCV, que dejaba una mancha borrosa. Después se comparan a mano la foto original y la retocada, ampliadas, y se depura la copia retocada.

```python
import cv2, numpy as np
im = cv2.imread("orig/<id>.png")                      # el original no se toca: el resultado va a /tmp
cx, cy, ax, ay = 501, 91, 61, 57                      # elipse de la moneda, con margen para el canto y la sombra
dx, dy = -140, 310                                    # desplazamiento hasta la zona que hace de parche
mask = np.zeros(im.shape[:2], np.uint8); cv2.ellipse(mask, (cx, cy), (ax, ay), 0, 0, 360, 255, -1)
src = np.roll(np.roll(im, -dy, 0), -dx, 1).astype(np.float32)          # src(x, y) = im(x + dx, y + dy)
anillo = (cv2.dilate(mask, np.ones((25, 25), np.uint8)) > 0) & (mask == 0)
anillo[:30, :] = False                                 # quitar del anillo lo que no sea muestra (aquí, la baldosa de arriba)
anillo_src = np.roll(np.roll(anillo, dy, 0), dx, 1)
for c in range(3):
    t, s = im[..., c][anillo], im[..., c][anillo_src]
    src[..., c] = (src[..., c] - s.mean()) / max(s.std(), 1) * t.std() + t.mean()
alfa = cv2.GaussianBlur((cv2.dilate(mask, np.ones((9, 9), np.uint8)) > 0).astype(np.float32), (0, 0), 4)[..., None]
cv2.imwrite("/tmp/<id>-limpia.png", np.clip(im * (1 - alfa) + src * alfa, 0, 255).astype(np.uint8))
```

## Cambiar la foto de una muestra

Rubén irá sacando fotos propias de algunas muestras y pedirá sustituir la que hay («cambia la foto de la pizarra por esta»). Se cambia solo la imagen:

1. Se mantienen la misma tarjeta y el mismo `id`, así que se conservan sus estadísticas, su número de inventario y su sitio en la colección. La ficha y las pistas no se tocan, salvo que la foto nueva enseñe algo distinto (otra variedad, otro color): entonces se revisan y se comprueban otra vez.
2. El original anterior no se borra: se sube como `orig/<id>-anterior.<ext>` y el nuevo como `orig/<id>.<ext>`. Si cambia la extensión, se quita el antiguo `orig/<id>.<ext>` con `remove` en publish_files.
3. Depurar la foto nueva con el script, como siempre, y compararla con la anterior: vista previa y bordes ampliados. Si la nueva se ve peor, decírselo a Rubén antes de publicar.
4. `img/<id>.webp` conserva su nombre. Si el móvil sigue enseñando la foto vieja guardada en caché, en `deck.js` se añade `?v=2` (luego 3, 4…) al final de `imagen`; las pruebas ya lo aceptan.
5. Probar con `shot_carta.py <id>` y la sesión completa, publicar `img/<id>.webp` y los dos originales (y `deck.js` si cambió) y anotar el cambio en la entrada de la muestra en la lista (`claude/visu-muestras-…`): fecha, foto de Rubén y opciones del script.

Para las fotos de Rubén: fondo liso y neutro (mejor gris o blanco mate que madera o tela con dibujo), muestra entera con margen alrededor, apoyada y sin dedos delante, luz natural difusa sin sombras duras y bien enfocada. Las que más lo necesitan, según la lista: pizarra, mármol, marga, yeso y obsidiana (dedos o recortes), micraster (un dedo tapa el borde) y granodiorita (en blanco y negro).

## Seguir en otro chat

Todo lo necesario está fuera del chat: la app y las fotos en el artefacto, y el procedimiento en estos documentos del proyecto (este, `claude/visu-depurar-foto.md`, `claude/visu-pruebas.md` y las listas `claude/visu-muestras-…`). En un chat nuevo del proyecto basta con mandar las fotos con sus nombres y decir «añádelas a VISU ROCAS Y MINERALES» (o a «VISU MACHINE», su nombre anterior: es la misma app). El chat lee estos documentos, prepara el script de depuración y las pruebas (unos minutos la primera vez) y sigue igual.

## Tamaño

Cada muestra ocupa unos 0,2 MB en `img/` y el original, si llega en PNG, alrededor de 1 MB. Con cientos de muestras, vigilar si el artefacto empieza a rechazar publicaciones por tamaño. Si pasa, guardar los originales nuevos en JPEG de calidad 95 o fuera del artefacto, y avisar a Rubén antes de cambiarlo.

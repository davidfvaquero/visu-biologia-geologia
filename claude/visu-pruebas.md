# VISU BIOLOGIA Y GEOLOGIA · Pruebas antes de publicar

Pruebas automáticas de la app (adaptación estática de «VISU ROCAS Y MINERALES»; ver
`claude/app-identifica-la-muestra.md`). La app vive en la raíz del proyecto (`index.html`, `deck.js`, `img/`,
`creditos.json`). Se pasan antes de cada publicación.

Los scripts están en **`herramientas/pruebas/`**:

| Script | Qué hace |
| --- | --- |
| `revisar_pistas.py` | Revisa las pistas de `deck.js`: 2 por tarjeta, ≤120 caracteres y sin el nombre ni una alternativa. |
| `test_session.py` | Juega una sesión completa a tamaño móvil (390x760) y recorre la colección, el resumen, las estadísticas y el módulo de guardado. |
| `test_nuevos.py` | Prueba los tipos nuevos y lo añadido: elegir de qué se examina, los 6 rótulos de cada tipo, varias fotos por muestra con su crédito por foto, la colección por reino › grupo › orden y los filtros por grupo, prioridad y comunidad. Saca capturas de móvil **390x844** de un tipo nuevo. |
| `shot_carta.py <id>` | Capturas a tamaño móvil de una tarjeta: inicio, pregunta, pistas, ficha y su ficha en la colección. |
| `test_categorias.py` | Comprueba que la regla de categorías tiene una sola dueña (`montar_deck.py`): la lista `CATEGORIAS` de `index.html` coincide y todas las tarjetas de `deck.js` traen la categoría que da la regla. |
| `test_duplicados.py` | Prueba de `herramientas/validar_lote.py`: da FALLO con una muestra nueva cuyo nombre o científico ya está en `deck.js` y «lote correcto» con un lote limpio. |
| `comprobar_fusion.py` | Comprueba que la fusión de muestras repetidas no perdió ningún id, foto, alternativa ni crédito, contra la foto fija `fusion_antes.json`. |

Las respuestas, las pistas y los grupos salen del propio `deck.js`, así que al añadir muestras no hay que tocar
los scripts.

## Preparación (una vez por chat)

```bash
mkdir -p ~/visu-test/root/fonts ~/visu-test/shots ~/visu-test/lotes && cd ~/visu-test
pip install --break-system-packages playwright   # usa el Chrome del sistema (/usr/bin/google-chrome)
npm install @fontsource/old-standard-tt @fontsource/atkinson-hyperlegible
cp node_modules/@fontsource/old-standard-tt/files/old-standard-tt-latin-{400-normal,400-italic,700-normal}.woff2 root/fonts/
cp node_modules/@fontsource/atkinson-hyperlegible/files/atkinson-hyperlegible-latin-{400-normal,400-italic,700-normal}.woff2 root/fonts/
# root/fonts.css: el contenido de abajo (sustituye a Google Fonts, que el entorno no alcanza)
# root/index.html, root/deck.js, root/creditos.json y root/img/: los archivos de la app
# los scripts de herramientas/pruebas/ y lotes/_prueba/prueba.json: copiados junto a root/
```

Los scripts usan el Chromium propio de Playwright (sin `executable_path`); si falta,
`python3 -m playwright install chromium`. Si en la máquina sí hay Chrome en `/usr/bin/google-chrome`, se puede
volver a añadir `executable_path="/usr/bin/google-chrome"`.

## Ejecutar

```bash
cd ~/visu-test/root && (python3 -m http.server 8765 --bind 127.0.0.1 &) && cd ..
python3 revisar_pistas.py root/deck.js   # «RESULTADO: pistas bien»
python3 test_session.py                  # «RESULTADO: todo bien» (unos minutos): las 332 muestras
python3 test_nuevos.py                   # «RESULTADO: todo bien»: tipos nuevos y filtros
python3 shot_carta.py <id>               # shots/hoja-<id>.png, para mirarla antes de publicar
pkill -f "http.server 8765"
```

Antes de montar un lote: `python3 herramientas/validar_lote.py <lote>` (debe decir «RESULTADO: lote correcto»);
después de montarlo: `python3 herramientas/montar_deck.py <lote>`. El formato del fragmento y las herramientas
están en **`claude/visu-formato-lote.md`**.

Desde la raíz del proyecto, las dos comprobaciones de datos (no necesitan servidor):

```bash
python3 herramientas/pruebas/test_duplicados.py    # «RESULTADO: todo bien»: el validador falla con nombres repetidos
python3 herramientas/pruebas/comprobar_fusion.py   # «RESULTADO: fusión correcta»: la fusión no perdió nada
python3 herramientas/pruebas/test_categorias.py    # «RESULTADO: categorias bien»: una sola regla de categorías
```

`lotes/_prueba/` es la prueba de la app (tres muestras que ya existen en el deck): el validador la rechaza por
nombre repetido y es lo esperado; no se valida ni se monta.

## Qué comprueba `test_session.py` (las 332 muestras)

- que todas las tarjetas tengan sus 2 pistas y que el inicio explique las reglas;
- foco y teclado: sin autocorrector ni mayúsculas, vitrina y campo visibles con el teclado abierto;
- una sesión de 20 con aciertos, segundos intentos, «No lo sé», fallos, respuesta vacía, dos pistas seguidas y
  fallo + pista (intentos gastados, agujeros en ocre, mensajes, botón desactivado, foco), y la ficha de cada una
  (nombre, sello, «Pediste N pistas», 6 líneas, nivel);
- que en esa sesión no se repita ninguna muestra, el zoom, el resumen y «Repasar las falladas», «Mis
  estadísticas», que todo se conserve al recargar y el reinicio;
- las rondas y la prioridad (con 6 muestras y 20 diapositivas, cada tanda las tiene todas sin repetir; las muy
  falladas salen antes: se prueba con un subconjunto de 24 muestras, porque con las 332 el sorteo diluye su peso);
- el nombre (portada y título), la colección: cada muestra una vez, en su grupo (rocas ígneas, sedimentarias y
  metamórficas, minerales, fósiles; ninguna sin clasificar) y en orden alfabético; los filtros; la búsqueda sin
  tildes y por otros nombres; la ficha (foto, 6 líneas, posición, otros nombres), Anterior y Siguiente, la
  ampliación y volver al mismo sitio;
- las pistas más largas con el teclado abierto (390x420 y 360x340) y con el teclado cerrado (360x640);
- en el ordenador: la sesión con una pista, la colección en 5 columnas o más y la ficha en dos columnas;
- el crédito de la foto en la ficha (con `creditos.json` simulado);
- el módulo de guardado (`Almacen.cargar()`/`Almacen.guardar()`) y «Exportar/Importar estadísticas»;
- **S2 — modo examen y nombres científicos** (con `lotes/_prueba/prueba.json`): en un ser vivo con nombre
  científico, el modo examen avisa «Género correcto» si el género está bien y la especie no; «Ojo a la
  ortografía» si solo falla una letra; no admite todo en mayúsculas ni el nombre común (y pide el científico);
  el nombre científico bien escrito se acepta a la primera. En modo normal el nombre común se acepta y la ficha
  recuerda que en el examen hay que poner el científico. En las muestras identificadas solo a género
  (`vorticella-sp`, «Vorticella sp.») basta el género, con `sp.` o sin él, y una especie inventada no dice
  «Género correcto, pero la especie no».
- **S2 — simulacro de examen:** el inicio ofrece las comunidades de `PERFILES_SIMULACRO`, avisa de los grupos
  de los que aún no hay muestras suficientes (y completa con lo disponible), arranca con el número de la
  comunidad sin pistas (`#pedir-pista` oculto) y, al terminar, da la nota («Nota del simulacro: X,X / 10») y la
  lista de errores. También comprueba el inicio a 390x844.

Saca capturas de móvil 390x844; en el proyecto quedan copias reducidas en `claude/capturas-s2/`
(`inicio-390x844.png`, `examen-genero.png`, `examen-mayusculas.png`, `normal-nombre-comun.png`,
`simulacro-inicio.png`, `simulacro-nota.png`).

## Qué comprueba `test_nuevos.py` (tipos nuevos y lo añadido)

- **Inicio:** el menú «¿De qué te examinas?» es corto: «Todo mezclado», «Solo prioridad A» y los **18 grupos
  del encargo** con su número de muestras; se pueden marcar varios y la nota dice cuántas entran. El detalle
  reino › grupo › orden/familia ya no sale en el inicio, solo en La colección. Al elegir un grupo, la sesión
  se limita a él.
- **Tipos nuevos:** la ficha de un tipo nuevo sale con su nombre de colección (p. ej. «Colección de Zoología»)
  y sus **6 rótulos exactos** (Clasificación · Rasgos · Hábitat · Biología · Diferencias · Curiosidad o
  protección); el crédito de la foto, con autor y licencia.
- **Varias fotos:** una muestra con `imagenes: [..]` enseña una de sus fotos y el crédito de **esa** foto.
- **Colección:** los seres vivos se agrupan por reino › grupo › orden/familia; los filtros por prioridad, por
  grupo (filo/clase) y por comunidad dejan solo lo que toca; el buscador sigue igual.
- Deja capturas de móvil 390x844: `shots/nuevo-04-pregunta.png`, `nuevo-05-ficha.png` y `nuevo-03-coleccion.png`.
  En el proyecto quedan copias reducidas en `claude/capturas-s1/` (tipo-nuevo-pregunta.png, tipo-nuevo-ficha.png,
  tipo-nuevo-coleccion.png).

El lote `lotes/_prueba/` (3 tarjetas, con fotos de muestras que ya existen) **no se monta** en el deck final:
`montar_deck.py` solo monta los lotes que se le nombran, y este no se nombra. `test_nuevos.py` lo añade solo
para probar.

## root/fonts.css

```css
@font-face { font-family: "Old Standard TT"; font-style: normal; font-weight: 400; src: url(/fonts/old-standard-tt-latin-400-normal.woff2) format("woff2"); }
@font-face { font-family: "Old Standard TT"; font-style: italic; font-weight: 400; src: url(/fonts/old-standard-tt-latin-400-italic.woff2) format("woff2"); }
@font-face { font-family: "Old Standard TT"; font-style: normal; font-weight: 700; src: url(/fonts/old-standard-tt-latin-700-normal.woff2) format("woff2"); }
@font-face { font-family: "Atkinson Hyperlegible"; font-style: normal; font-weight: 400; src: url(/fonts/atkinson-hyperlegible-latin-400-normal.woff2) format("woff2"); }
@font-face { font-family: "Atkinson Hyperlegible"; font-style: italic; font-weight: 400; src: url(/fonts/atkinson-hyperlegible-latin-400-italic.woff2) format("woff2"); }
@font-face { font-family: "Atkinson Hyperlegible"; font-style: normal; font-weight: 700; src: url(/fonts/atkinson-hyperlegible-latin-700-normal.woff2) format("woff2"); }
```

## Las 6 líneas de la ficha, según el tipo

- **fosil** (Colección de Paleontología): Grupo · Edad · Rasgos · Diferencias · Vida y ambiente · Interés.
- **mineral** (Colección de Mineralogía): Clase y fórmula · Cristales · Propiedades · Diferencias · Génesis · Usos y yacimientos.
- **roca** (Colección de Petrología): Tipo · Composición · Textura · Origen · Diferencias · Usos y afloramientos.
- **ser-vivo** (Colección de Biología, antiguo): Clasificación · Rasgos · Hábitat · Biología · Diferencias · Curiosidad.
- **estructura-geologica** (Colección de Geología): Tipo · Cómo se forma · Rasgos para reconocerla · Diferencias · Ejemplo en España · Interés.
- **espacio** (Colección de Astronomía): Tipo de objeto · Distancia y tamaño · Rasgos en la imagen · Diferencias · Origen y evolución · Curiosidad.
- **planta** (Colección de Botánica): Familia · Rasgos (hoja, flor, fruto) · Hábitat y distribución · Biología · Diferencias · Usos o curiosidad.
- **hongo-liquen** (Colección de Micología): Grupo · Rasgos · Hábitat · Biología · Diferencias · Comestible o tóxico, o interés.
- **animal** (Colección de Zoología): Clasificación · Rasgos · Hábitat · Biología · Diferencias · Curiosidad o protección.
- **histologia** (Colección de Histología): Tejido u órgano · Tinción y aumento · Rasgos que lo identifican · Diferencias · Función · Dónde se encuentra.

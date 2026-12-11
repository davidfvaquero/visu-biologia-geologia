# Revisión final de calidad (thermo-nuclear) · VISU BIOLOGÍA Y GEOLOGÍA

Fecha: 2026-12-11 · Revisor: opus (solo revisa; no se ha cambiado nada salvo este fichero)
Estado revisado: `main` en `6b41c8c` (1556 muestras), `origin/gh-pages` en `3909aa9`, más lo que hay sin commit en la carpeta de trabajo.
Actualizado el 2026-12-12 tras las fases 0 a 3: 1514 muestras, 2641 fotos y `creditos.json` con 27 formas de licencia.

**Leyenda:** 🔴 = arreglar **antes de la próxima publicación** · 🟠 alta · 🟡 media · ⚪ baja.
«Antes de publicar» quiere decir antes de volver a subir `gh-pages`: la web ya está publicada.

## Qué se ha comprobado de verdad

- `herramientas/pruebas/revisar_pistas.py deck.js`: «RESULTADO: pistas bien» (1514 tarjetas).
- `herramientas/guardia_publicadas.py`: «lo publicado esta intacto».
- `test_session.py` y `test_nuevos.py`: los dos dan «RESULTADO: todo bien» (desde la fase 3 se ejecutan solos, sin copias ni servidor aparte).
- Scripts de node propios (en scratch, no en el proyecto) sobre `deck.js`, `creditos.json` e `img/`: duplicados, simulacros, grupos, créditos y fotos sin usar. Las cifras de abajo salen de ahí.
- `gh-pages` tiene 2641 fotos, justo las que usa el deck (212 MB), y ninguna de `img/dudosas/`.

Resumen: la app funciona y las pruebas pasan. Los problemas gordos están en **los datos** (muestras repetidas, taxonomía incoherente), en **un simulacro que cuenta mal** y en que **la misma regla está copiada en varios sitios** (categorías en JS y en Python, carga de `deck.js` en tres scripts, fragmentos de `lotes/` y `deck.js` como dos fuentes de verdad).

## Estado de los 27 hallazgos (2026-12-12)

| # | Hallazgo | Estado |
| --- | --- | --- |
| 1 | Muestras repetidas en `deck.js` + validador | **hecho** (fase 1: 42 ids fusionados, 1556 → 1514) |
| 2 | Simulacro por categoría | **hecho** (fase 1) |
| 3 | Texto falso «otros dispositivos» | **hecho** (fase 1) |
| 4 | `publicar.py` y `LEEME` | **hecho** (fase 1) |
| 5 | PDF de exámenes en repo público | **hecho** (fase 0: 22 PDF fuera, `*.pdf` ignorado); **pendiente** la decisión sobre `img/dudosas/` en el repo público |
| 6 | Modo examen «Género sp.» | **hecho** (fase 2) |
| 7 | Taxonomía incoherente (~500 secciones) | **pendiente** (necesita tabla taxonómica curada; ver «Pendiente») |
| 8 | Regla de categorías copiada en JS y Python | **hecho** (fase 2) |
| 9 | `lotes/` y `deck.js` como dos fuentes | **hecho** (fase 3: lotes montados archivados en `lotes/montados/`; `deck.js` es la única fuente) |
| 10 | `montar_deck.py` sin argumentos | **hecho** (fase 2) |
| 11 | `deck.js` leído de tres formas y `norm()` copiada | **hecho** (fase 3: `herramientas/deck.py` es la única dueña de `cargar()` y `norm()`); `deck.js` sigue sin ser JSON estricto |
| 12 | `normalizar_categorias.py` inservible | **hecho** (fase 2) |
| 13 | Cinco tablas por `tipo` en `index.html` | **hecho** (fase 3: una sola tabla `TIPOS`; `FILTROS`, `NOMBRES_TIPO` y `GEO_TITULO` se derivan) |
| 14 | `c.grupo` ambiguo y origen de rocas por texto | **pendiente** (hay que escribir el `grupo` de 30 rocas; ver «Pendiente») |
| 15 | 40 formas de licencia y créditos sin foto | **hecho parcial** (fase 3: 41 → 27 formas de licencia; fotos huérfanas movidas a `img/dudosas/`); **pendiente** borrar los 153 créditos huérfanos |
| 16 | Respuestas aceptadas demasiado genéricas | **pendiente** (es contenido científico; ver «Pendiente») |
| 17 | `lanzar_lote.py`, `estado.py` y plantillas en el repo | **hecho** (fase 3: movidos a `~/.hermes/scripts/visu/`, con los lanzadores del cron actualizados) |
| 18 | Pruebas que solo funcionan en esta máquina | **hecho** (fase 3: raíz por `Path(__file__)`, fuentes en `herramientas/pruebas/` y servidor propio en un hilo) |
| 19 | Carpeta de trabajo sucia (scripts de una vez) | **hecho** (fase 3: 15 scripts de la raíz fuera y `.gitignore` para `.qa-*`, `.audit*`, `.vision-test`, `_scratch*`, `.inspect_*`) |
| 20 | `base/` repite las 67 fotos | **hecho** (fase 3: `base/img/` borrado; quedan `base/deck.js` y `base/LEEME.md`) |
| 21 | `index.html` de 1750 líneas | **pendiente** (no urgente; no se toca) |
| 22 | Restos en `index.html` | **hecho parcial** (fase 3: fuera `window.PERFILES_SIMULACRO` y `revokeObjectURL`); `pintarSimNota()` sigue armando el simulacro para contar (no urgente) |
| 23 | Simulacro con 3 intentos | **pendiente** (decisión de David) |
| 24 | `lista_a_json.py` exige 1500 filas | **hecho** (fase 3: solo avisa si hay menos de 1500; sale con 0) |
| 25 | `guardia_publicadas.py` hace `fetch` siempre | **hecho** (fase 3: `--sin-red`; `validar_lote.py` lo usa) |
| 26 | 79 `.md` en `claude/` | **hecho** (fase 3: 48 informes de lote movidos a `claude/informes/`) |
| 27 | Fotos pesadas | **pendiente** (no se toca: el encargo pide dejar las 67 originales como están) |

---

## 🔴 Arreglar antes de publicar

### 1. 🔴 Unas 26 muestras repetidas en `deck.js` (mismo ser u objeto con dos ids)

Son las mismas muestras con ids mal escritos, sinónimos o ids cortados. En una sesión puede salir dos veces lo mismo, el total (1556) está inflado y las estadísticas se reparten entre los dos ids.

- Errata en el id: `apismellifera`/`apis-mellifera`, `lucanuscervus`/`lucanus-cervus`, `gonopteryx-rhamni`/`gonepteryx-rhamni`, `scophthalmus-rhomus`/`scophthalmus-rhombus`, `convalaria-majalis`/`convallaria-majalis`, `manjola-jurtina`/`maniola-jurtina`, `carcinus-aesturii`/`carcinus-aestuarii`, `dytsicus-marginalis`/`dytiscus-marginalis`, `eringium-maritimum`/`eryngium-maritimum`, `enantita`/`enargita`, `fallas-normal`/`falla-normal`, `dunite`/`dunita`, `blueschist`/`esquisto-azul`, `greenschist`/`esquisto-verde`, `gneis-neis`/`gneis`, `esquisto-granate`/`esquisto-granatifero`, `yeso-rosa`/`rosa-del-desierto`, `lapiaz-estructural`/`lapiaz`.
- Id cortado (el generador se quedó en «-de»/«-con»): `pelota-de` (se llama «Posidonia oceanica») / `posidonia-oceanica`, `ooteca-de`/`ooteca-de-cucaracha`, `espato-de`/`espato-de-islandia`, `cuarzo-con`/`cuarzo-con-turmalina`.
- Sinónimo taxonómico: `phyllitis-scolopendrium`/`asplenium-scolopendrium`, `laminaria-saccharina`/`saccharina-latissima`, `tellina-tenuis`/`macomangulus-tenuis`, `gelidium-sesquipedale`/`gelidium-corneum`, `liocarcinus-depurator`/`polybius-depurator`, `tellina-donacina`/`moerella-donacina`, `tellina-fabula`/`fabulina-fabula`, `chlamys-varius`/`mimachlamys-varia`, `balanus-perforatus`/`perforatus-perforatus`.
- Revisar uno a uno, porque pueden ser variedades o duplicados: `halita`/`sal-gema`, `esfalerita`/`blenda`/`blenda-acaramelada`, `diabasa`/`dolerita`/`ofita`, `basalto`/`basalto-olivino`/`basalto-olivinico`, `nautiloideos`/`nautiloides`, `blastoideos`/`blastoides`/`pentremites`, `rhynchonella`/`rhynchonella-sp`, `turritella`/`turritella-fosil`/`turritella-sp`, `madera`/`madera-fosil`/`madera-fosilizada`, `calceola`/`calceola-sandalina`, `annularia`/`annularia-stellata`, `didymograptus`/`didymograptus-murchisoni`, `stigmaria-sp`/`estigmaria`.

**Arreglo:** de cada par, dejar el id bien escrito. Pasarle las fotos (`imagenes`) y las alternativas del otro, y quitar el otro de `deck.js`. Los créditos se quedan, porque van por nombre de fichero. Si una foto del id quitado entra en el que se queda, no hay que renombrarla.
**Causa raíz (arreglar a la vez):** `herramientas/validar_lote.py:80-88` solo mira que el **id** no se repita. Hay que añadir un FALLO cuando `norm(nombre)` o `norm(cientifico)` de una muestra del lote ya está en `deck.js` como nombre, científico o alternativa de otra muestra.
**Comprobar:** un script de node que agrupe por `norm(nombre)` y por `norm(cientifico)` tiene que dar 0 grupos con más de un id. Las excepciones válidas (p. ej. `escherichia-coli` y `conjugacion-de-escherichia-coli`, `vespa-velutina` y `nido-de-vespa-velutina`) se apuntan en una lista blanca dentro del validador. Además, `validar_lote.py` debe fallar con un lote de prueba que traiga «Apis mellifera» con otro id.

**Hecho (fase 1, 2026-12-11):**

- Se han fusionado **42 ids** (1556 → 1514 tarjetas). En cada caso queda el id bien escrito, con las fotos y las alternativas del otro; los duplicados salen también de `lotes/*/*.json` para que no vuelvan al remontar. Ninguna foto desaparece: las 2641 siguen en el deck (lo comprueba `herramientas/pruebas/comprobar_fusion.py`, que compara ids, fotos, alternativas y créditos con la foto fija `fusion_antes.json`).
- `herramientas/validar_lote.py` da FALLO si el nombre o el científico normalizados de una muestra nueva ya están en `deck.js` como nombre, científico o alternativa de otra. Lista blanca: `BLANCA` (Escherichia coli/Conjugación, Vespa velutina/Nido). Prueba: `herramientas/pruebas/test_duplicados.py` (falla con un duplicado, pasa con un lote limpio).
- Se han retocado 4 pistas (turritella, saccharina-latissima, macomangulus-tenuis, gelidium-corneum) para que no repitan una alternativa recién incorporada: las marcaba `revisar_pistas.py`.
- Los pares que no se han fusionado, con el motivo, están en «Pendiente».

### 2. 🔴 El simulacro dice que faltan muestras que sí hay: Valencia «Moluscos» 0/1 y La Rioja 2021 «Liquen» 0/4

`index.html:907-946` (perfiles) y `index.html:948-956` (`coincide`): el reparto busca por subcadena en `grupo/orden/reino`, pero los datos usan otros nombres.

- Valencia, «Moluscos» `grupo: ["Mollusca"]`: **0** coincidencias, aunque hay 83 moluscos (grupo `Bivalvia`/`Gastropoda`/`Cephalopoda`).
- La Rioja 2021, «Liquen» `grupo: ["Líquenes"]`: **0** coincidencias. Ningún dato usa «Líquenes».
- La Rioja 2021, «Flores» (`Angiospermas`) coge 143 muestras, árboles incluidos. «Árboles y arbustos» solo coge 19 (gimnospermas) y «Helechos», 8.

El aviso en pantalla («Todavía no hay muestras suficientes de: Moluscos (0/1)») es falso, y el hueco se rellena al azar.
**Arreglo:** que el reparto use la **categoría** (los 18 grupos que ya tiene cada tarjeta: `categoriaDe(c)`) en vez de listas de nombres de taxones. Por ejemplo: `{ etiqueta: "Moluscos", categoria: ["Moluscos"], n: 1 }`, y en `coincide`: `if (ent.categoria && !ent.categoria.includes(categoriaDe(c))) return false;`. Así se borran todas las listas `grupo: [...]` de los perfiles. Para los subgrupos de plantas de La Rioja 2021 (flores, árboles, helechos), hoy no hay ningún campo en los datos que los distinga. Hay dos opciones, y la decide David: (a) juntar «Flores + Árboles + Helechos» en «Plantas 12», y «Liquen» en «Hongos y líquenes 4»; (b) añadir un campo `porte` a las plantas.
**Comprobar:** en el inicio, elegir cada comunidad del simulacro. La nota no debe decir «Todavía no hay muestras suficientes» en ningún perfil. También se puede contar, con un script de node, las coincidencias de cada entrada de reparto: todas deben ser ≥ `n`.

### 3. 🔴 Texto falso en «Mis estadísticas»: «también en tus otros dispositivos»

`index.html:408`: «Se borrarán el nivel y los aciertos de todas las muestras, también en tus otros dispositivos.» Es falso, porque todo se guarda solo en localStorage (`index.html:684-691`).
**Arreglo:** dejarlo en «Se borrarán el nivel y los aciertos de todas las muestras de este navegador.» De paso, quitar lo que sobra de la cuenta que no existe: el comentario «y, si se puede, la cuenta» (`index.html:648`), el CSS `.sync.cuenta` y `.sync.sin-respuesta` (`index.html:188-189`) y la segunda llamada `pintarSync()` (`index.html:1750`, que ya hace `pintarEstadisticas`).
**Comprobar:** `grep -n "otros dispositivos\|cuenta" index.html` no debe dar nada que prometa sincronizar.

### 4. 🔴 El comando de publicar de `LEEME.md` subiría 564 fotos rechazadas y 109 fotos sin usar

`LEEME.md:37-40`: `cp -r img/. /tmp/publicar-visu/img/` copia `img/dudosas/` (564 ficheros) y 109 `.webp` que no usa el deck (fotos de lotes sin montar, por ejemplo `agaricus-arvensis-1.webp`). Lo que se hace en la práctica (`herramientas/plantillas/p.md`) es otra cosa: «img/ SOLO de fotos referenciadas por el deck». Eso lo hace a mano un agente en cada lote, sin un script.
**Arreglo (mínimo):** un script `herramientas/publicar.py` (unas 20 líneas) que lea las fotos de `deck.js`, quite el `?v=…`, y copie solo esas, junto con `index.html`, `deck.js` y `creditos.json`, al clon de `gh-pages`. Luego, `LEEME.md` y `p.md` deben llamar a ese script. Arreglar también la contradicción de `LEEME.md:8` («gh-pages solo contiene la app») con `LEEME.md:17` («revision/ se publica también»).
**Comprobar:** después de publicar, `git ls-tree -r --name-only origin/gh-pages img | wc -l` debe ser igual al número de fotos distintas del deck (hoy 2641), y `git ls-tree -r --name-only origin/gh-pages | grep -c dudosas` debe dar 0.

### 5. 🔴 (decisión de David) La rama `main` es pública, con los PDF de exámenes y las fotos rechazadas

`LEEME.md:9` dice que «La rama `main` … **no se publica**». Es verdad que no sale en Pages, pero el repositorio es **PUBLIC** (`gh repo view` → `visibility: PUBLIC`) y `origin/main` está al día. Cualquiera puede ver en GitHub `claude/visu-docs/*.pdf` (23 exámenes, algunos de academias), `claude/visus-textos/`, `img/dudosas/` (563 ficheros) y las notas internas.
**Arreglo:** que David elija. (a) Hacer privado el repositorio. Ojo: GitHub Pages con repositorio privado necesita un plan de pago. (b) Sacar `claude/visu-docs/` y `claude/visus-textos/` del repositorio y tenerlos solo en local o en otro repositorio privado. Para que desaparezcan del historial habría que reescribirlo. (c) Aceptarlo y corregir la frase de `LEEME.md`.
**Comprobar:** `gh repo view davidfvaquero/visu-biologia-geologia --json visibility`, o `git ls-tree -r --name-only origin/main | grep -c '\.pdf$'`, según lo que se decida.

---

## 🟠 Alta

### 6. 🟠 Modo examen: las 23 muestras con científico «Género sp.» rechazan el género con un mensaje equivocado

`index.html:615-629`: el esperado es `c.cientifico` tal cual, por ejemplo «Vorticella sp.». Si se escribe «Vorticella», la distancia es 3, así que se cuenta como fallo y sale «Género correcto, pero la especie no.». En estas muestras basta con el género. Afecta a `Spirulina sp.`, `Vorticella sp.`, `Giardia sp.`, `Euglena sp.`, `Penicillium sp.`, `Sphagnum sp.`, etc.
**Arreglo:** en `evaluar`, `const esperado = (...).replace(/\s+spp?\.?$/i, "")`. Es una sola línea, y vale aceptar «Vorticella» y «Vorticella sp.» (el segundo se normaliza a «vorticella sp»; también se puede quitar « sp» de `dn`).
**Comprobar:** en modo examen, con `vorticella-sp` en pantalla, escribir «Vorticella» tiene que dar «A la primera». Conviene añadir este caso a `test_nuevos.py`.

**Hecho (fase 2, 2026-12-11):** en `evaluar`, el « sp.»/« spp.» del final no cuenta ni en el esperado ni en lo escrito: «Vorticella» y «Vorticella sp.» dan «A la primera». Una especie inventada ya no recibe el aviso «Género correcto, pero la especie no» (solo se da si el esperado tiene especie). El caso está en `test_session.py` (S2, con `recorte_js(["vorticella-sp"])`).

### 7. 🟠 Taxonomía incoherente: la colección sale en unas 500 secciones y el filtro «Grupo» tiene unos 100 botones

Los campos `grupo` y `orden` no siguen una regla (lo ha sacado la salida de `test_session.py`):

- El mismo grupo escrito de varias formas: `Ascomicetes`/`Ascomicetos`, `Basidiomicetes`/`Basidiomicetos`, `Pteridofitas`/`Helechos`, `Bryophyta`/`Briofitas`/`Briófitos`/`Musgos`, `Bacterias`/`Bacteria`, `Algas pardas`/`Feofitas`, `Algas rojas`/`Rhodofitas`.
- El mismo grupo en reinos distintos: `Clorofitas` en Plantae y en Protoctista, y `Algas pardas` en Plantae y en Chromista.
- Familias puestas como grupo: `Apiaceae`, `Cistaceae`, `Lamiaceae`, `Cupressaceae`, `Cantharellaceae · Cantharellaceae`…
- `orden` mezcla órdenes y familias, así que el mismo orden sale en dos secciones: «Insecta · Lepidoptera 51», «Insecta · Noctuidae 16», «Lepidoptera (Nymphalidae)»…
- La histología está metida en Animalia, con el tejido como grupo. Sale, por ejemplo, «Animalia · Cromosomas · Homo sapiens».

Los datos no cumplen lo que pide el encargo: «reino, grupo (filo o clase) y orden o familia, en orden alfabético».
**Arreglo:** (1) poner en `validar_lote.py` una tabla cerrada de `grupo` válidos por `tipo` (unos 40 valores) y dar FALLO si el grupo no está en ella; (2) un arreglo de una sola vez sobre `deck.js` (y `lotes/`, ver n.º 9) con un diccionario de equivalencias; (3) `orden` = solo el orden (la familia se borra o va en otro campo); (4) para `histologia`, que `seccionDe` (`index.html:1330-1335`) agrupe por el tipo («Histología · Tejido conectivo») y no por el reino.
**Comprobar:** `new Set(deck.tarjetas.map(t => t.grupo)).size` debe bajar de 109 a unos 40. El filtro «Grupo» de La colección debe caber en una o dos pantallas del móvil.

### 8. 🟠 La regla de categorías está copiada en JS y en Python (unas 45 líneas que sobran en la app)

`index.html:499-547` (`CATEGORIAS`, `CAT_POR_TIPO`, `CAT_POR_GRUPO`, `CAT_MICRO`, `categoriaDe`) es copia de `herramientas/montar_deck.py:28-106`. Las 1556 tarjetas ya traen `categoria`, porque la pone `montar_deck.py` y la exige el validador. El código de la app que la deduce no se ejecuta nunca, y si alguien cambia una de las dos copias, dejan de coincidir.
**Arreglo:** que `categoriaDe(c)` quede en `return CATEGORIAS.includes(c.categoria) ? c.categoria : "Otras muestras";` y borrar `CAT_POR_TIPO`, `CAT_POR_GRUPO` y `CAT_MICRO`. Quitar también «(si falta, se deriva de tipo y grupo)» de `deck.js:10`. La única dueña de la regla pasa a ser `montar_deck.py`.
**Comprobar:** `test_nuevos.py` y `test_session.py` siguen dando «todo bien». Los recuentos del menú del inicio (Minerales 114, Rocas 103…) no cambian.

**Hecho (fase 2, 2026-12-11):** `categoriaDe` quedó en una línea (`CATEGORIAS.filter(...)[0] || "Otras muestras"`) y se borraron `CAT_POR_TIPO`, `CAT_POR_GRUPO` y `CAT_MICRO` (unas 45 líneas). La única dueña de la regla es `montar_deck.py`. Prueba nueva: `herramientas/pruebas/test_categorias.py` («categorias bien»): la lista `CATEGORIAS` de `index.html` y la de `montar_deck.py` coinciden, y las 1514 tarjetas traen justo la categoría que da `categoria_de()`.

### 9. 🟠 Dos fuentes de verdad: `lotes/*/*.json` y `deck.js` ya no coinciden (39 tarjetas)

`montar_deck.py:163-168` se salta los ids que ya están, así que los arreglos que se hacen en un fragmento ya montado no llegan nunca al deck. Y los arreglos que se hacen en `deck.js` no vuelven al fragmento. Hoy hay 39 tarjetas distintas entre las dos copias, por ejemplo `helvella-crispa` (pistas, info y comunidades) y `goethita`, `porfido` y `felis-silvestris` (imágenes).
**Arreglo:** decidir que `deck.js` es la única fuente. Después de montar un lote, sus fragmentos se borran o se mueven a `lotes/montados/`, solo para consulta y avisándolo. Que `LEEME.md` diga claro que los arreglos se hacen en `deck.js`.
**Comprobar:** comparar campo a campo las tarjetas de `lotes/0*-*/*.json` con las del deck: 0 diferencias, o ningún fragmento montado que siga en `lotes/`.

### 10. 🟠 `montar_deck.py` sin argumentos monta todos los lotes, también los que no están verificados

`montar_deck.py:132-137` y `:157-160`. La plantilla `p.md` tiene que avisar con «NUNCA `montar_deck.py` sin argumentos», es decir, el comportamiento por defecto es una trampa. El docstring (`:9`) dice además que solo se saltan los lotes con «_», y no es verdad: con argumentos explícitos también monta `_prueba`.
**Arreglo:** que el lote sea obligatorio: `if not lotes: raise SystemExit("Uso: montar_deck.py <lote> [<lote>…]")`, y borrar la rama que lista todos los lotes.
**Comprobar:** `python3 herramientas/montar_deck.py` tiene que terminar con el mensaje de uso y sin tocar `deck.js` (`git diff --quiet deck.js`).

**Hecho (fase 2, 2026-12-11):** el lote es obligatorio: sin argumentos sale con «Uso: montar_deck.py [deck.js] <lote> [<lote>…]» (código 1) antes de leer `deck.js`, y se borró la rama que listaba todos los lotes. El docstring ya dice la verdad (también monta los lotes con «_» si se nombran). `claude/visu-formato-lote.md` ya no anuncia el «sin lote».

---

## 🟡 Media

### 11. 🟡 `deck.js` se lee de tres formas: con `node -e` copiado en tres scripts y con expresiones regulares en otros tres

- `node -e` + `require`: `montar_deck.py:124-127`, `validar_lote.py:45-49` y `pruebas/revisar_pistas.py:34-36`. Son tres copias iguales.
- Expresiones regulares sobre el texto: `normalizar_categorias.py:21-47`, `lanzar_lote.py:11` y `estado.py:18`.
- Para escribir, se trocea el texto buscando `"\n  ]"` (`montar_deck.py:172-177`).
- `norm()` está copiada tres veces en Python (`montar_deck.py:71`, `validar_lote.py:39` y `revisar_pistas.py:28`), y además existe la versión de JS.

La causa es que `deck.js` no es JSON: tiene una cabecera de comentarios y las 67 tarjetas originales llevan las claves sin comillas.
**Arreglo:** generar `deck.js` como `// cabecera\nwindow.DECK = <JSON>;`. Se puede reescribir una sola vez con node: `require` + `JSON.stringify(DECK, null, 2)`. Con eso, un solo `herramientas/deck.py` con `cargar()` (`json.loads(texto.split("window.DECK =", 1)[1].rstrip().rstrip(";"))`), `guardar()` y `norm()` sirve para todos los scripts, y ya no hace falta node en Python ni expresiones regulares.
**Comprobar:** `grep -rn "node\", \"-e\"" herramientas/` debe dar 0 resultados. Las dos pruebas de Playwright y `revisar_pistas.py` deben seguir pasando.

### 12. 🟡 `normalizar_categorias.py` ya no sirve (era una migración de una sola vez)

Todas las tarjetas tienen `categoria`, y el script trabaja con expresiones regulares sobre `deck.js` (`:21-45`).
**Arreglo:** borrar `herramientas/normalizar_categorias.py`.
**Comprobar:** `grep -rn normalizar_categorias` solo debe salir en el historial de git.

**Hecho (fase 2, 2026-12-11):** borrado `herramientas/normalizar_categorias.py` (nadie lo importaba). `grep -rn normalizar_categorias` solo sale en este documento. `claude/visu-formato-lote.md` ya no lo menciona.

### 13. 🟡 Cinco tablas distintas por `tipo` en `index.html`

`TIPOS` (`:487-498`), `articulo` dentro de `pistasDe` (`:634-638`), `GEO_TITULO` (`:1325-1328`), `FILTROS` (`:1336-1340`) y `NOMBRES_TIPO` (`:1341-1346`) llevan la misma clave y repiten nombres. Añadir un tipo obliga a tocar cinco sitios.
**Arreglo:** una sola tabla `TIPOS[tipo] = { coleccion, campos, uno, varios, articulo, filtro }`. `FILTROS`, `NOMBRES_TIPO` y `GEO_TITULO` se sacan de ella con `Object.entries`.
**Comprobar:** las dos pruebas de Playwright siguen pasando. La nota de La colección y los botones de tipo no cambian.

### 14. 🟡 `c.grupo` y `t.grupo` significan cosas distintas, y el origen de las rocas se deduce del texto

`index.html:570-574`: el `grupo` del deck (filo o clase) se guarda como `c.filo`, y `c.grupo` pasa a ser «el tipo, o el origen de la roca». Para las 67 rocas originales, que no traen `grupo`, `grupoDe` (`:580-594`) adivina el origen con una expresión regular sobre la primera línea de la ficha.
**Arreglo:** añadir `"grupo": "ignea|sedimentaria|metamorfica"` a las rocas originales de `deck.js`. Ya se les añadió `categoria`, así que no se rompe la regla de «misma ficha». Después, borrar la deducción por texto y renombrar `c.grupo` como `c.seccion` (o quitarlo y usar `c.filo`).
**Comprobar:** La colección sigue mostrando «Rocas ígneas 44 · Rocas metamórficas 24 · Rocas sedimentarias 35».

### 15. 🟡 Créditos: 40 formas de escribir la licencia y 153 entradas sin foto

- `creditos.json` mezcla `CC BY` (916 sin versión), `CC-BY`, `cc-by`, `cc by 4.0`, `CC BY SA 4.0`, `Attribution`, `dominio publico`, `Dominio público`, `Public domain`… Las BY y BY-SA piden que se indique bien la licencia.
- 153 claves de `creditos.json` no tienen foto en el deck, y en `img/` hay 109 `.webp` que no usa nadie (`img/corte-de-1.webp`, `img/larva-de-1.webp`, `img/escherichia-coli.webp`…). Ojo: `img/fluorita.webp` la usa `lotes/_prueba`, así que no se borra.

**Arreglo:** normalizar con una tabla (por ejemplo «CC BY» → «CC BY 4.0» solo cuando se pueda comprobar en la fuente; si no, dejarlo como «CC BY»), y que `validar_lote.py:114` acepte solo valores de esa lista. Quitar los créditos huérfanos y mover las fotos huérfanas a `img/dudosas/`, o borrarlas.
**Comprobar:** un script que cuente las licencias distintas debe dar unas 12. El número de claves de `creditos.json` sin foto en el deck debe ser 0.

### 16. 🟡 Respuestas aceptadas demasiado genéricas

En 155 casos la misma respuesta vale para varias tarjetas. Además de los duplicados del n.º 1, hay alternativas que no identifican la especie: «alga parda» (`dictyota-dichotoma`, `ascophyllum-nodosum`), «hepática» (`lunularia-cruciata`, `marchantia-polymorpha`), «culantrillo», «mariposa de la col» (las dos *Pieris*), «cangrejo verde» (las dos *Carcinus*) y «babosa de mar», que vale para un nudibranquio y para un pez (`parablennius-gattorugine`).
**Arreglo:** quitar las alternativas que sean de grupo (como «alga parda») y revisar los nombres comunes compartidos. La comprobación de duplicados del n.º 1 también ayuda a encontrarlas.
**Comprobar:** el script de choques de respuestas solo debe dar los casos aceptados a propósito.

### 17. 🟡 `lanzar_lote.py` y `estado.py` son herramientas del kanban, no del proyecto, y van en un repositorio público

- `lanzar_lote.py:19-22` lee `OPENROUTER_API_KEY` de `~/.hermes/profiles/deepseek/.env` solo para imprimir los usos que quedan.
- `lanzar_lote.py:43` vuelve a importar con alias (`import re as _re, subprocess as _sp…`).
- `lanzar_lote.py:35`: si `hermes kanban create` falla, `m` es `None` y el script se cae con media cadena ya creada, porque no es atómico.
- Usa 4 plantillas **sin commit** (`p.md`, `vd.md`, `vf.md`, `vl.md`), así que no funciona en un clon limpio.
- `estado.py` está sin commit y tiene ids de tarjetas escritos a mano (`:9`).

**Arreglo:** pasar `lanzar_lote.py`, `estado.py` y `plantillas/` a `~/.hermes/scripts/visu/`, fuera del repositorio. Si se quedan, hay que hacer commit de las plantillas, quitar la lectura de la clave y comprobar `m` antes de seguir.
**Comprobar:** `git ls-files herramientas/plantillas` incluye las plantillas que usa `lanzar_lote.py`, o bien `lanzar_lote.py` ya no está en el repositorio.

---

## ⚪ Baja

18. ⚪ **Pruebas que solo funcionan en esta máquina.** `pruebas/test_session.py:13-14`, `test_nuevos.py:18-19` y `shot_carta.py:10` usan `open("root/fonts.css")` y el puerto 8765, y hay que copiarlas a `~/visu-test` (`claude/visu-pruebas.md`). El docstring de `test_nuevos.py:3` habla todavía de «332 muestras». *Arreglo:* que los scripts busquen la raíz con `Path(__file__).parents[2]`, que guarden `fonts.css` en `herramientas/pruebas/` y que arranquen ellos mismos `http.server` en un hilo. *Comprobar:* `python3 herramientas/pruebas/test_session.py` funciona desde un clon limpio.
19. ⚪ **Carpeta de trabajo sucia.** Hay 17 scripts de una sola vez con commit en la raíz que nadie usa (`build_lista.py`, `update_frecuencias{,_v2,_v3}.py`, `regenerate_*.py`, `improve_urls.py`…: ninguno sale en docs ni en herramientas). Sin commit hay 25 carpetas `.qa-lote*`, `.audit20/`, `.vision-test/`, `_scratch_names.js`, `.inspect_t831.py`, `.audit_lote4_scope.py` y `__pycache__/`. Hay 2 `.webp` cambiados que no están en el deck (`img/lacerta-viridis-2.webp` y `img/malpolon-monspessulanus-2.webp`) y 2 `.md` cambiados. *Arreglo:* `git rm` de los scripts de la raíz y añadir `/.qa-*/`, `/.audit*`, `/.vision-test/`, `/_scratch*` y `/.inspect_*` a `.gitignore`. *Comprobar:* `git status --short` solo enseña el trabajo en curso.
20. ⚪ **`base/` repite las 67 fotos originales** (las 67 son idénticas a las de `img/`). Git no gasta espacio de más, pero confunde. *Arreglo:* dejar solo `base/LEEME.md` y `base/deck.js` como referencia, o borrar `base/`.
21. ⚪ **`index.html` tiene 1755 líneas** (unas 260 de CSS y unas 1280 de JS en un solo fichero). Sigue siendo legible gracias a las secciones `// ----------`. Si vuelve a crecer, conviene sacar `app.css` y `app.js`. No es urgente.
22. ⚪ **Restos que sobran en `index.html`:** `window.PERFILES_SIMULACRO` (`:947`), que no usa ninguna prueba; `URL.createObjectURL` en cada exportación sin `revokeObjectURL` (`:1687`); y `pintarSimNota()` arma un simulacro entero solo para pintar la nota (`:989`), que vale con una pasada de recuento.
23. ⚪ **Simulacro con 3 intentos.** `pintarResumen` (`:1222-1225`) solo cuenta como acierto «a la primera», pero el simulacro deja intentar 3 veces. En el examen de verdad hay una sola respuesta. Que David decida si el simulacro debe dar 1 solo intento.
24. ⚪ **`lista_a_json.py:96`** devuelve 1 si la lista no tiene exactamente 1500 filas: la cifra está escrita a mano y no sirve como control.
25. ⚪ **`guardia_publicadas.py:16`** hace `git fetch` cada vez que se ejecuta, también desde `validar_lote.py:133`. Así, el validador depende de la red.
26. ⚪ **`claude/` tiene 79 `.md`,** y unos 45 son informes de verificación de cada lote. Conviene moverlos a `claude/informes/` para que se vean los documentos que de verdad sirven (`encargo.md`, `visu-formato-lote.md`, `visu-pruebas.md`, `visu-depurar-foto.md` y `app-*.md`).
27. ⚪ **Fotos pesadas.** 64 de las fotos publicadas pasan de 90 KB (la mayor, `kimberlita.webp`, pesa 351 KB). Casi todas son de las 67 originales, que el encargo pide dejar como están. No se toca.

---

## Fase 3 (2026-12-12): lo que se hizo y cómo se comprobó

- **9. Una sola fuente (`deck.js`).** Los 20 lotes ya montados se movieron con `git mv` a
  `lotes/montados/` (1448 ids, ficheros intactos). En `lotes/` solo quedan `pendientes-foto/` (14 muestras
  sin foto) y `_prueba/` (3), cuyos ids no están en el deck: ningún fragmento montado sigue en `lotes/`.
  `claude/visu-formato-lote.md` y el docstring de `montar_deck.py` dicen que los arreglos se hacen en
  `deck.js`. No se perdió ninguna muestra, foto ni crédito (solo se movieron carpetas).
- **11. Carga y `norm()` en un solo sitio.** Nuevo `herramientas/deck.py` (`cargar()`, `tarjetas()`,
  `norm()`); lo usan `montar_deck.py`, `validar_lote.py`, `pruebas/revisar_pistas.py` y
  `pruebas/comprobar_fusion.py`. En `herramientas/` ya solo queda un `node -e` (dentro de `deck.py`).
  `deck.js` no se ha convertido a JSON estricto: sería un diff de 1,5 MB y se deja para cuando se haga la
  taxonomía (hallazgo 7/14).
- **13. Una tabla `TIPOS`.** `coleccion`, `campos`, `articulo`, `filtro`, `uno`, `varios` y `geotitulo` viven
  en la misma tabla; `FILTROS`, `NOMBRES_TIPO` y `GEO_TITULO` se derivan con `ORDEN_TIPOS`. La nota de La
  colección y los botones no cambian (`test_nuevos.py` y `test_session.py` en verde).
- **15. Licencias y fotos huérfanas.** `creditos.json`: 41 formas → **27** (solo se normaliza mayúsculas,
  guiones y tildes; no se inventa ninguna versión: «CC BY» sigue sin versión). `validar_lote.py` acepta solo
  esas 27. Las **109 fotos** que no usaba nadie se movieron a `img/dudosas/` (10 con nombre repetido, como
  `<nombre>-variante.webp`); `img/` solo tiene ahora fotos del deck más las 10 que usan fragmentos pendientes.
  Ninguna foto se borró.
- **17. Herramientas del kanban fuera del repo.** `lanzar_lote.py`, `estado.py` y `plantillas/` viven en
  `~/.hermes/scripts/visu/`; `lanzar_lote.py` ya no lee `OPENROUTER_API_KEY` y comprueba que `hermes kanban
  create` devolvió un id antes de seguir. Los tres lanzadores del cron (`lanzar_siguiente_lote.py`,
  `lanzar_lote_17.py`, `lanzar_lote_20.py`) apuntan a la ruta nueva.
- **18. Pruebas autocontenidas.** `test_session.py`, `test_nuevos.py` y `shot_carta.py` resuelven la raíz con
  `Path(__file__).parents[2]`, leen `herramientas/pruebas/fonts.css` y arrancan `http.server` en un puerto
  libre (`pruebas/servidor.py`). Las capturas van a `herramientas/pruebas/shots/` (ignorada). Ya no hace
  falta copiar nada a `~/visu-test`.
- **19 y 20. Limpieza.** Fuera 15 scripts de una sola vez de la raíz y `base/img/` (67 fotos idénticas a
  `img/`); `.gitignore` ignora las carpetas de QA/auditoría/scratch.
- **22, 24, 25 y 26.** Fuera `window.PERFILES_SIMULACRO`; `revokeObjectURL` al reexportar;
  `lista_a_json.py` ya no falla por no tener 1500 filas exactas; `guardia_publicadas.py --sin-red` (lo usa
  `validar_lote.py`); los 48 informes de lote están en `claude/informes/`.

Comprobación de la fase: `revisar_pistas.py` «pistas bien» (1514 tarjetas), `test_session.py` y
`test_nuevos.py` «todo bien» (autocontenidos), `test_categorias.py` «categorias bien», `test_duplicados.py`
«todo bien», `comprobar_fusion.py` «fusión correcta» (1514 tarjetas, 2641 fotos antes y después),
`guardia_publicadas.py` con solo los 63 créditos de licencia normalizada (esperado hasta publicar).

---

## Pendiente

### 7. Taxonomía (no se hizo el cambio de datos)

El problema no es solo de ortografía: `deck.js` tiene **104 grupos** y **501 órdenes** distintos, y salen
**539 secciones** «reino · grupo · orden». Un script puede demostrar que un renombrado no pierde ninguna
muestra, foto ni crédito (comparando ids, fotos y `creditos.json` antes/después), pero **no puede demostrar
que la clasificación nueva sea correcta**. Eso exige contenido científico y no se inventa.

Lo que hace falta para hacerlo:

1. Una tabla cerrada de `grupo` válidos por `tipo` (unos 40 valores) revisada por David, distinguiendo filo y
   clase y sin mezclar reinos (p. ej. `Clorofitas` en Plantae y en Protoctista).
2. Un diccionario de equivalencias aprobado (Ascomicetes/Ascomicetos, Pteridofitas/Helechos,
   Bryophyta/Briofitas/Briófitos/Musgos, Algas pardas/Feofitas…), incluidas las familias que hoy están como
   grupo (`Apiaceae`, `Cistaceae`, `Lamiaceae`, `Cupressaceae`, `Cantharellaceae`…).
3. Decidir qué es `orden` (hoy mezcla órdenes y familias: `Lepidoptera`, `Noctuidae`, `Lepidoptera
   (Nymphalidae)`) y si la familia va a otro campo.
4. Migración de una vez sobre `deck.js` (y los fragmentos archivados, solo consulta) con un script que compare
   antes/después ids, fotos, alternativas y créditos.
5. Entonces sí, la tabla cerrada en `validar_lote.py`.

Mientras no exista esa tabla, `validar_lote.py` solo comprueba que el grupo no esté vacío.

### 14. Rocas sin `grupo` explícito

30 de las 96 rocas no traen `grupo` y `grupoDe()` (`index.html`) lo adivina por la primera línea de la ficha
(`ignea`/`sedimentaria`/`metamorfica`, o `roca` si no hay pista). Escribir el grupo de esas 30 obliga a
reescribir `deck.js` (sigue con las 67 tarjetas originales sin comillas en las claves) y a decidir las que hoy
quedan en «Otras rocas». Se deja para la migración a JSON del hallazgo 11. La colección sigue mostrando
«Rocas ígneas 44 · Rocas metamórficas 24 · Rocas sedimentarias 35», así que hoy no se ve roto.

### 15. Créditos huérfanos

Quedan **153 claves de `creditos.json` sin foto en el deck**. No se borran: el encargo prohíbe que
desaparezca ningún crédito y algunas fotos viven en `img/dudosas/` o en `lotes/pendientes-foto/`, por si se
recuperan. Borrarlos necesita una decisión de David y comprobar antes que ninguna foto recuperable los use.

### 16. Alternativas genéricas

Hay unas 155 respuestas que valen para varias tarjetas («alga parda», «hepática», «mariposa de la col»,
«cangrejo verde»…). Quitar alternativas es cambiar contenido científico y hay que revisar una a una cuáles
identifican y cuáles no; no se hace en una limpieza mecánica.

### 22 (resto), 21, 23, 27

- `pintarSimNota()` arma un simulacro entero solo para contar; se puede sustituir por un recuento, pero no es
  urgente y no se toca.
- `index.html` sigue en unas 1700 líneas; separar `app.css`/`app.js` es una tarea aparte.
- El simulacro deja 3 intentos y la nota solo cuenta «a la primera»; decide David si debe haber 1 intento.
- Las 64 fotos de más de 90 KB son casi todas las 67 originales, que el encargo pide no tocar.

### 5. `img/dudosas/` en el repositorio público

Los 22 PDF ya no están en el repo (fase 0), pero `img/dudosas/` (663 ficheros) sigue en `main`, que es
público. Hacer privado el repositorio o sacar esa carpeta es decisión de David; no se ha tocado.

Del hallazgo 1 se han dejado sin fusionar estos pares, a propósito (son muestras distintas, no duplicados):

- `halita` / `sal-gema`: halita es el mineral (categoría Minerales) y sal gema la roca que forma (Rocas).
- `basalto` / `basalto-olivinico`: el segundo es una variedad del primero (con olivino). Los dos ids que sí eran la misma variedad (`basalto-olivino` y `basalto-olivinico`, con foto repetida) se han fusionado.
- `diabasa` (absorbe `dolerita`) / `ofita`: diabasa y dolerita son el mismo tipo de roca; la ofita es la variedad de textura ofítica y se queda aparte.
- `blastoideos` (absorbe `blastoides`) / `pentremites`: Pentremites es un género dentro de la clase Blastoidea.
- `turritella` (absorbe `turritella-fosil`) / `turritella-sp`: el primero es un fósil (Fósiles) y el segundo, un gasterópodo vivo (Moluscos).
- `calceola` / `calceola-sandalina`, `annularia` / `annularia-stellata`, `didymograptus` / `didymograptus-murchisoni`: identificados solo a género frente a la especie concreta; fusionarlos afirmaría la especie de una foto que no la dice.
- `tricomas-de` (`Tricomas de Olea europaea`): id cortado que no venía en la lista del hallazgo 1 y que no es el mismo objeto que `tricoma-peltado` (la estructura frente a los pelos del olivo), aunque comparta la alternativa. Revisar en otra pasada.

Después de la fusión, agrupar las 1514 tarjetas por nombre normalizado deja 99 grupos con más de un id, casi todos alternativas genéricas compartidas entre especies distintas (hallazgo 16), no muestras repetidas.

## Orden recomendado

Los hallazgos 1 a 6, 8 a 13 y 15 (licencias y fotos) y 17 a 20 y 24 a 26 están hechos. Queda, por este orden:

1. Que David decida el n.º 5 (`img/dudosas/` en el repositorio público) y el n.º 23 (intentos del simulacro).
2. El n.º 7 (taxonomía) con la tabla cerrada y el diccionario de equivalencias; de paso, el 14 (grupo de las
   rocas) y la migración de `deck.js` a JSON estricto que pide el 11.
3. El n.º 16 (alternativas genéricas), revisando una a una.
4. Lo de baja prioridad que queda: 15 (créditos huérfanos), 21, 22 (resto) y 27.

## Lo que no se ha revisado

- Si las fichas, las pistas y las comunidades son **correctas en el contenido** (lo comprueban las verificaciones de cada lote). Solo se ha mirado su forma y si hay duplicados.
- Las fotos una a una (lo hacen las verificaciones visuales de cada lote).
- `revision/index.html` (438 líneas) solo se ha mirado por encima: usa `innerHTML` con datos propios (`:251`, `:272` y `:427`). El riesgo es bajo porque `lista.json` lo genera el proyecto.
- `herramientas/depurar_foto.py` solo se ha leído hasta la línea 80, y `claude/visus-datos/` y `claude/visus-textos/` no se han revisado.

# Cuarta revisión de calidad (thermo-nuclear) · VISU BIOLOGÍA Y GEOLOGÍA

Fecha: 2026-12-12 · Revisor: opus. Solo es una revisión: no se ha cambiado nada más que este fichero.
Estado revisado: `main` en `3f89bde` (1511 muestras, 2640 fotos en el deck, 2639 distintas). En GitHub, `main` = `3f89bde` y `gh-pages` = `20736d2` (comprobado con `git ls-remote`). En la carpeta de trabajo siguen 2 `.md` de otros trabajos, `.audit_lote4_scope.py` y `claude/coste-por-lote.txt` sin commit, que no se han tocado.

**Leyenda:** 🔴 = arreglar antes de publicar · 🟠 alta · 🟡 media · ⚪ baja.

## Lo comprobado de verdad

| Comprobación | Resultado |
| --- | --- |
| `herramientas/pruebas/revisar_pistas.py deck.js` | «RESULTADO: pistas bien», 1511 tarjetas |
| `test_session.py` y `test_nuevos.py` (lanzados desde la raíz) | los dos dan «RESULTADO: todo bien», con código 0 (`test_session.py` tarda 2 min 20 s) |
| `guardia_publicadas.py --sin-red` | «lo publicado esta intacto» |
| `test_duplicados.py` / `test_categorias.py` | «todo bien» / «categorias bien» |
| `main` frente a `origin/gh-pages` | `deck.js`, `index.html`, `creditos.json`, `fonts.css` y `revision/lista.json` son el mismo blob. Las 2639 fotos distintas del deck coinciden una a una con `img/` de `gh-pages` (`comm -3` vacío) |
| Todas las fotos del deck | existen, y todas tienen crédito. No hay ids repetidos |
| Fotos repetidas (nuevo) | md5 de cada foto del deck y `enlace` de su crédito: ver N1 y N3 |
| `git diff --stat 211dbce..HEAD -- herramientas index.html` | vacío: desde la 3.ª revisión no ha cambiado el código, solo los datos (`3f89bde`) |

## Arreglos de la 3.ª revisión (🔴/🟠): ARREGLADO / PARCIAL / NO ARREGLADO

| # | Hallazgo | Veredicto | Evidencia (comandos de esta revisión) |
| --- | --- | --- | --- |
| N1 | GitHub sigue sirviendo los PDF y los textos de exámenes de los commits viejos | **ARREGLADO** | El repo se ha creado de nuevo: `gh api repos/davidfvaquero/visu-biologia-geologia` → `created_at` 2026-12-12T11:10:51Z. `curl …/c7ee7712/claude/visu-docs/andalucia-2016-practico.pdf` → **404**, y `curl …/7e38aa6d/claude/visus-textos/003_PDF_precege.txt` → **404**. `gh api …/commits/c7ee7712` → 422 «No commit found»; `gh api …/git/trees/7e38aa6d` y `…/c7ee7712` → 404. `gh api …/events` → vacío. Ya no existe la rama `backup-antes-reescribir-autor`. `git log --all --name-only \| grep -ciE 'visus-textos/\|\.docx$\|\.pdf$'` → 0, también en las ramas `lote-2-*` que se han vuelto a subir. Pages funciona: rama `gh-pages`, estado `built`, y la web da 200 |

Pendientes 🟡/⚪ de la 3.ª revisión. Como `3f89bde` solo toca datos, siguen igual y no se repiten abajo:

| # | Estado comprobado |
| --- | --- |
| N2 `publicar.py`: la guardia va al final | Sin cambios (`publicar.py:59-65`, con `--sin-red`) |
| N3 créditos editados a mano | Sin cambios en las plantillas. Además, `3f89bde` ha vuelto a editar `creditos.json` a mano (ver N2 de abajo) |
| N4 fuentes repetidas en las pruebas | Sin cambios (`herramientas/pruebas/fonts/` y `fonts.css` siguen; los desvíos a `googleapis` también) |
| N5 vitrina, N6 `cargarCreditos`, N7 ids de `RENOMBRADOS`, N8 `shots/` | Sin cambios (`index.html` no ha cambiado) |
| N9 fotos sin usar en `img/` | Siguen las 8 (`felis-silvestris-1`, `goethita-4`, `hepatocito-2`, `martes-foina-2`, `papilio-machaon`, `pirolusita-4`, `porfido-3` y `vorticella-sp-2`), más `fluorita` y `nebulosa-orion`, que usa `_prueba` |

---

## 🟠 Alta

### N1. 🟠 La misma foto sale en dos muestras distintas (7 pares) y `validar_lote.py` no lo detecta

Hasta ahora no se había revisado. Se han comparado el md5 de cada foto del deck y el `enlace` de su crédito en `creditos.json`. Salen 7 pares de **muestras distintas** con la misma foto:

| Muestra A (línea en `deck.js`) | Muestra B (línea en `deck.js`) | Foto compartida |
| --- | --- | --- |
| `filon-de-cuarzo` (:18518) «Filón de cuarzo» | `filon-de` (:35633) «Filón» | el **mismo fichero**, `img/filon-de-cuarzo-1.webp` |
| `dalmanites` (:12267) «Dalmanites limulurus» | `dalmanites-sociales` (:35661) «Dalmanites» | `dalmanites-1` = `dalmanites-sociales-2` (md5 igual) |
| `psammodromus-algirus` (:18026) | `psammodromus-manuelae` (:36648) | `psammodromus-algirus-1` = `psammodromus-manuelae-2` (md5 igual; iNaturalist 502698929) |
| `falla-inversa` (:13273) | `cabalgamiento` (:15818) | **sus 2 fotos**: `Glencoul_Thrust_Fault_Zone…` (`-1` y `-2` de las dos) |
| `tallo-de` (:13611) «Tallo de monocotiledónea» | `pared-celular` (:25297) | `Plant_stem_(255_04)_Cross-section_of_maize_stem.jpg` |
| `abanico-aluvial` (:18572) | `cono-de-deyeccion` (:29029) | `Leh-Manali_Highway,_Peak,_Alluvial_fan…jpg` |
| `didymograptus-murchisoni` (:7748) | `didymograptus` (:35718) | `Didymograptus_fossil_graptolites…(16769139434).jpg` |

Qué pasa:

- El juego enseña una foto y espera **una** respuesta. Con la misma foto, la respuesta correcta de A se da por mala en B (`evaluar`, `index.html:568-598`). Por ejemplo: en `filon-de`, «Filón de cuarzo» cuenta como fallo, y «Psammodromus algirus» cuenta como fallo con la foto de *P. manuelae*.
- Al menos una de las dos fichas de cada par de especies está mal: una foto de iNaturalist no puede ser de *P. algirus* y de *P. manuelae* a la vez.
- `filon-de` tiene además pistas que se contradicen con su ficha. Las pistas dicen «roca ígnea intrusiva» e «inyección de magma» (eso es un dique), y la `info` dice que el filón «no [es] una intrusión de roca ígnea». Y su alternativa es «Dique rocoso».
- Es la misma clase de fallo que el 🔴 de las muestras repetidas de la 1.ª revisión. La fusión (`fbb7fe6`) buscaba nombres repetidos y no fotos repetidas. `validar_lote.py:147-163` mira, de cada foto, si existe, cuánto pesa, cuánto mide y si tiene crédito, pero **no** si ya la usa otra muestra. Así que cada lote nuevo puede volver a meter pares como estos.
- El par `didymograptus` fue una decisión de la 1.ª revisión: no fusionar el género con la especie («fusionarlos afirmaría la especie de una foto que no la dice»). Pero `didymograptus-2` **es** la foto de la especie, así que el motivo no se cumple con esa foto.

**Arreglo:**
1. Datos (necesita criterio científico; puede decidirlo David o una tarjeta de verificación). En cada par, la foto se queda en la muestra que la describe y se quita de la otra. Si a la otra no le queda ninguna foto, pasa a `lotes/pendientes-foto/`, igual que en `3f89bde`. `filon-de` es un duplicado de `filon-de-cuarzo` y además tiene las pistas mal: o se fusiona (con una entrada en `RENOMBRADOS`) o pasa a pendientes.
2. Código (unas 8 líneas). En `validar_lote.py`, construir una vez dos índices de las fotos que ya están en `deck.js` (con la clave quitando `?v=`): md5 → id y `enlace` del crédito → id. En el bucle de `:147`, dar FALLO si el md5 o el `enlace` de una foto nueva ya es de **otro** id, o de otra foto del mismo lote. Añadir el caso a `test_duplicados.py`: un lote con una copia de `img/fluorita.webp` con otro nombre tiene que dar FALLO.

**Comprobar:** un script que agrupe las fotos de `deck.tarjetas()` por md5 y por `creditos[clave]["enlace"]` no da ningún grupo con más de un id. Y `test_duplicados.py` da FALLO con la foto copiada.

---

## 🟡 Media

### N2. 🟡 Retirar una muestra se hace a mano en cuatro sitios, y `3f89bde` lo deja a medias

En `3f89bde` (fotos en duda) se han retirado 3 muestras y 8 fotos sin ninguna herramienta. Han cambiado a mano `deck.js`, `creditos.json`, `img/`, `img/dudosas/`, `lotes/pendientes-foto/*.json` y `claude/fotos-dudosas.json`. Quedan restos:

- `deck.js:16556`, `:24748` y `:31583`: tres líneas en blanco donde estaban `tobamovirus-tabaci`, `cuarcita-arenisca` y `micriglia`. `montar_deck.py:165` inserta texto y no vuelve a escribir el fichero entero, así que esas líneas se quedan.
- `creditos.json`: se borran los créditos de `micriglia-1`, `virus-mosaico-tabaco-1` y `cuarcita-arenisca-2`, pero no el de `ascidia-mentula-1`, cuya foto se ha borrado del todo (no está ni en `img/` ni en `img/dudosas/`). Además, el fichero queda sin salto de línea final.
- Es justo lo que N3 de la 3.ª revisión pedía evitar: escribir `creditos.json` sin `guardar_credito`.

Cada verificación de un lote retira fotos (el lote 20 retiró 30), así que esto se repetirá. Que un cambio en 4 ficheros dependa de hacerlo bien a mano es lo que hace aparecer los restos.

**Arreglo:** un `herramientas/retirar.py <id>|<foto> [--a-pendientes]` de unas 30 líneas, que haga los cuatro pasos juntos:
1. Quitar la foto (o la tarjeta) de `deck.js` con `json` sobre el bloque `window.DECK`, no con un editor.
2. Mover el webp a `img/dudosas/`.
3. Quitar el crédito con `guardar_credito` (de `depurar_foto.py`, el `--quitar` que ya proponía N3 de la 3.ª revisión).
4. Si se pide, añadir la tarjeta a `lotes/pendientes-foto/<categoría>.json`.

Documentarlo en `claude/visu-formato-lote.md` y en las plantillas `vd.md`, `vf.md` y `vl.md`, en lugar de «QUÍTALA tú mismo».

**Comprobar:** `grep -c '^$' deck.js` → 0. Tras `retirar.py <foto>` sobre una copia, `git diff --stat` muestra los 4 ficheros. Ningún crédito queda sin su foto en `img/` o en `img/dudosas/` (para `ascidia-mentula-1`, también).

---

## ⚪ Baja

### N3. ⚪ Fotos repetidas dentro de la misma muestra (3 casos)

Con el mismo md5 salen 3 muestras que enseñan **dos veces la misma foto** en su carrusel: `stigmaria-sp` (`deck.js:4349`, `stigmaria-sp-1` = `estigmaria-2`), `esfalerita` (`:5279`, `esfalerita-3` = `blenda-1`) y `basalto-olivinico` (`:43532`, `basalto-olivinico-1` = `basalto-olivino-2`). Vienen de la fusión de ids repetidos (`fbb7fe6`): pasó las fotos del id borrado (`estigmaria`, `blenda`, `basalto-olivino`) al que se quedaba y no quitó las repetidas. El carrusel enseña 2 fotos y las dos son iguales.

**Arreglo:** quitar `estigmaria-2`, `blenda-1` y `basalto-olivino-2` de su tarjeta, con la herramienta de N2 o a mano (con `img/dudosas/`). La comprobación del md5 de N1 también tiene que mirar las fotos de la misma tarjeta.

**Comprobar:** el mismo script de N1 no da ningún grupo de md5 con más de una foto, aunque sean del mismo id.

### N4. ⚪ Las cifras «1514» de las pruebas y de la documentación ya no son verdad

Ahora hay 1511 muestras, pero lo siguen diciendo `claude/visu-pruebas.md:56` y `:66`, `herramientas/pruebas/test_duplicados.py:9` y `:137` y `herramientas/pruebas/test_nuevos.py:3`. Cada retirada o lote lo vuelve a desfasar.

**Arreglo:** quitar la cifra («todas las muestras del deck»). Si hace falta el número, que lo imprima el script (`len(tarjetas())`).

**Comprobar:** `git grep -n '1514' -- claude/visu-pruebas.md herramientas/` no da nada.

---

## Lo que no se ha revisado

- El contenido científico de las fichas, salvo lo que sale de las fotos repetidas (N1). Tampoco se ha visto cuál de las dos especies de `psammodromus` es la de la foto de iNaturalist: la API no deja buscar por `photo_id` y la página da 403.
- `test_session.py` (774 líneas) y `test_nuevos.py` (214) siguen sin leerse línea a línea. Se han ejecutado y se ha buscado lo que suele romperlas: hay 87 y 16 `wait_for_timeout` fijos, y ningún `except` que se trague errores.
- `claude/visus-datos/` y el resto de `claude/*.md`, salvo `visu-pruebas.md`.
- `depurar_foto.py --commons` (necesita red y Commons). No se ha medido con Lighthouse ni en un móvil real.

VEREDICTO: NO APROBADO (0 🔴, 1 🟠)

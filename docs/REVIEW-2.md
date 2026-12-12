# Segunda revisión final de calidad (thermo-nuclear) · VISU BIOLOGÍA Y GEOLOGÍA

Fecha: 2026-12-12 · Revisor: opus. Solo es una revisión: no se ha cambiado nada más que este fichero.
Estado revisado: `main` en `e841753` (1514 muestras, 2641 fotos) y `origin/gh-pages` en `a8ea7b6`. También lo que hay en la carpeta de trabajo sin commit: 2 `.md` de otros trabajos, que no se han tocado.

**Leyenda:** 🔴 = arreglar **antes de la próxima publicación** · 🟠 alta · 🟡 media · ⚪ baja.

> Nota: al probar `herramientas/lista_a_json.py`, el script reescribió `revision/lista.json` (ver hallazgo N9).
> El fichero se dejó como estaba con `git show HEAD:revision/lista.json > revision/lista.json`, y
> `git diff --quiet` lo confirma.

## Lo comprobado de verdad (comandos y cifras)

| Comprobación | Resultado |
| --- | --- |
| `herramientas/pruebas/revisar_pistas.py deck.js` | «RESULTADO: pistas bien», 1514 tarjetas |
| `test_categorias.py` | «categorias bien»: 18 grupos; la lista de `index.html` y la de `montar_deck.py` coinciden |
| `test_duplicados.py` | «todo bien» (nombre y científico repetidos dan FALLO; un lote limpio pasa) |
| `comprobar_fusion.py` | «fusión correcta»: 1556 → 1514 tarjetas, 2641 fotos antes y después |
| `test_session.py` y `test_nuevos.py` (Playwright, lanzados desde el repo, sin copiar nada) | los dos dan «RESULTADO: todo bien» |
| `guardia_publicadas.py --sin-red` | «lo publicado esta intacto» |
| `montar_deck.py` sin argumentos | sale con el mensaje de uso y código 1; `git diff --quiet deck.js`: no cambia |
| `depurar_foto.py --autotest` | «AUTOTEST OK» (745×745, 15,6 KB, alfa 0-255) |
| Script de node propio sobre `deck.js`, `creditos.json`, `img/`, `lotes/` e `index.html` (en scratch, fuera del proyecto) | cifras de abajo |
| Lotes de prueba en scratch con `validar_lote.py <ruta absoluta>` (no tocan `lotes/`) | ver N1 |
| `git log --all --name-only \| grep -ci '\.pdf$'` | **0** PDF en todo el historial |
| `git grep` de secretos (claves `sk-`, `ghp_`, tokens de bot, claves privadas) en el árbol y en `git log --all -p` | 0 secretos. Solo aparece el código antiguo que *leía* `OPENROUTER_API_KEY` de `~/.hermes`, nunca la clave |
| Autores en el historial | `main` y las ramas `lote-2-*`: todo davidfvaquero, 0 `Co-authored-by`. `gh-pages`: 1 commit de `visu-deepseek <visu@local>` (N13). La rama local `backup-antes-reescribir-autor` (36) no está en el remoto |
| `gh repo view … --json visibility` | `PUBLIC` |

Cifras de los datos (script de node):

- `deck.js`: 1514 tarjetas, 0 ids repetidos y **0 grupos por `norm(nombre)`**. Por `norm(cientifico)` hay 3 grupos, todos aceptables: `escherichia-coli`/`conjugacion-…` y `vespa-velutina`/`nido-…` (lista blanca), y `cariotipo-masculino`/`tejido-sanguineo` (*Homo sapiens*, histología).
- Categorías: las 1514 tarjetas tienen una de las 18 (0 «Otras muestras»).
- Simulacro: todas las entradas de reparto tienen al menos `n` muestras. Valencia «Moluscos» 79/1; La Rioja 2021 «Plantas» 255/12, «Hongos y líquenes» 73/4, «Microorganismos» 33/4. Cada reparto suma su `n` (20, 60 y 50).
- 21 muestras con científico «Género sp.» y ninguna con «sp.» a mitad del nombre.
- Fotos: 2641 distintas y 0 que falten en el disco. `gh-pages` tiene **exactamente** esas 2641 (las dos listas son iguales con `comm`) y ninguna de `img/dudosas/`. Pesan 201,9 MB y 64 pasan de 90 KB.
- `creditos.json`: 2794 claves y 27 formas de licencia. Ninguna foto del deck se queda sin crédito, y ninguna tiene licencia NC, ND ni «todos los derechos». **151** claves no tienen foto en el deck (antes 153). Las 67 «Foto propia del proyecto» no traen enlace (es lo esperado). 11 créditos tienen como autor «desconocido» o «Wikimedia Commons» (N7).
- `lotes/montados/`: 1448 ids, todos en el deck. 76 ya no coinciden con el deck (27 en fotos, 16 en la ficha, 14 en alternativas, 13 en comunidades, 4 en pistas y 2 en el nombre). Es lo esperado, porque son archivo de consulta. `lotes/pendientes-foto/`: 14 muestras, ninguna en el deck.
- Taxonomía: 103 grupos, 500 órdenes y 540 secciones (antes 104/501/539). No ha empeorado.
- Respuestas aceptadas que valen para más de una tarjeta: 96 grupos (antes 99). No ha empeorado.
- Tamaño (bytes / gzip -9): `index.html` 99 266 / 26 447 · `deck.js` 1 937 368 / 478 338 · `creditos.json` 711 123 / 103 457. Las 8 fotos de la vitrina del inicio suman **1241 KB**.

## Arreglos de la 1.ª revisión: ARREGLADO / PARCIAL / NO

| # | Hallazgo | Veredicto | Evidencia |
| --- | --- | --- | --- |
| 1 | Muestras repetidas + validador | **PARCIAL** | Datos: ARREGLADO (0 grupos por nombre; los 3 de científico son aceptables). Validador: tiene huecos, ver N1 |
| 2 | Simulacro por categoría | **ARREGLADO** | Todas las entradas tienen ≥ n; `test_session.py` lo comprueba. Queda una mezcla de `tipo` y `categoria` (N8) |
| 3 | Texto falso «otros dispositivos» | **ARREGLADO** | `grep "otros dispositivos\|cuenta" index.html` solo da «no hay cuenta» (`:610`); el texto es «de este navegador» (`:406`) |
| 4 | `publicar.py` y `LEEME` | **PARCIAL** | Copia bien (gh-pages = 2641 fotos del deck). Pero no borra fotos retiradas, no publica `revision/`, no pasa la guardia y lee `deck.js` con regex (N3) |
| 5 | Material de exámenes en un repo público | **PARCIAL** | 0 PDF en el historial. Siguen `claude/visu-docs/cantabria-2016-visu.docx` y `claude/visus-textos/` (41 ficheros, 217 KB de texto sacado de esos PDF), también en el historial (N2) |
| 6 | Modo examen «Género sp.» | **ARREGLADO** | `index.html:580-596`; caso S2 de `test_session.py` en verde |
| 8 | Regla de categorías duplicada | **ARREGLADO** | `categoriaDe` en una línea (`:509-511`); `test_categorias.py` en verde |
| 9 | Dos fuentes de verdad | **ARREGLADO** | En `lotes/` solo quedan `pendientes-foto/` y `_prueba/`; los montados están archivados y no se vuelven a montar |
| 10 | `montar_deck.py` sin argumentos | **ARREGLADO** | Uso + código 1 y `deck.js` intacto. Ojo: un nombre de lote mal escrito pasa en silencio (N10) |
| 11 | Lectura de `deck.js` y `norm()` | **PARCIAL** | `deck.py` es el único `node -e`. Pero `publicar.py:17-18` vuelve a leer `deck.js` con regex, y `norm()` de Python ≠ `norm()` de la app (N1) |
| 12 | `normalizar_categorias.py` | **ARREGLADO** | Ya no existe |
| 13 | Cinco tablas por tipo | **ARREGLADO** | `TIPOS` única (`:488-499`); `GEO_TITULO`, `FILTROS` y `NOMBRES_TIPO` se derivan (`:1278-1287`) |
| 15 | Licencias y créditos huérfanos | **PARCIAL** (aceptado) | 27 formas; 151 huérfanos. Quedan sinónimos («Public domain» 101 / «Dominio público» 13) y 6 BY/BY-SA sin autor (N7) |
| 17 | Herramientas del kanban fuera del repo | **ARREGLADO** en el repo | Pero `~/.hermes/scripts/visu/lanzar_lote.py` tiene un fallo nuevo (N11) |
| 18 | Pruebas que solo funcionan en esta máquina | **ARREGLADO** | Se han ejecutado desde el repo con su propio servidor |
| 19 | Carpeta de trabajo sucia | **PARCIAL** | `extract_pdf.py` sigue con commit en la raíz; `.audit_lote4_scope.py` y `claude/coste-por-lote.txt` salen sin ignorar (N12) |
| 20 | `base/` repite fotos | **ARREGLADO** | Ya no hay `base/img/` (queda también `base/index.html`, sin importancia) |
| 22 | Restos en `index.html` | **PARCIAL** (aceptado) | Fuera `window.PERFILES_SIMULACRO`; `revokeObjectURL` en `:1629`. Queda `pintarSimNota` |
| 24 | `lista_a_json.py` exige 1500 | **ARREGLADO** | Solo avisa. Pero el JSON con commit no es el que sale del `.md` (N9) |
| 25 | `guardia_publicadas.py` hace `fetch` siempre | **ARREGLADO** | `--sin-red`, y `validar_lote.py:167` lo usa |
| 26 | `claude/` desordenado | **ARREGLADO** | 48 informes en `claude/informes/`; quedan 31 `.md` en `claude/` |

Pendientes aceptados (7, 14, 16, 21, 23, 27 y el resto de 15 y 22): ninguno ha empeorado. Ver «Pendientes».

---

## 🔴 Antes de la próxima publicación

### N1. 🔴 `validar_lote.py` sigue dejando pasar duplicados (y rechaza un caso válido)

`herramientas/validar_lote.py:100-120`. Se comprobó con 4 lotes de prueba en scratch:

| Lote de prueba | Debería | Da |
| --- | --- | --- |
| Dos tarjetas **del mismo lote** con el mismo nombre y distinto id | FALLO | «lote correcto» (rc 0) |
| Una alternativa nueva igual al nombre de una muestra del deck («Nebulosa de Orión») | FALLO | «lote correcto» |
| «La Nebulosa de Orión» (con artículo) | FALLO: la app la normaliza igual que «Nebulosa de Orión» | «lote correcto» |
| Un corte de histología con científico «Homo sapiens» | pasar | FALLO (choca con `cariotipo-masculino`) |

Causas:

- `vistos` (`:92`, `:104-108`) solo guarda ids, no los nombres del propio lote.
- Solo se comprueban `nombre` y `cientifico` (`:111`), no las `alternativas` nuevas.
- `deck.py:17-20` `norm()` no quita los artículos y la de la app sí (`index.html:480-484`, `^(el|la|los|las|un|una…)\s+`). Son dos reglas distintas para «es la misma respuesta».
- El científico de la histología es la especie del tejido, no la muestra, y por eso choca.

Esto importa porque el próximo lote lo escriben **5 agentes a la vez**: dos de ellos pueden traer la misma especie con ids distintos, y el validador no lo ve.

**Arreglo** (unas 10 líneas en `validar_lote.py`):

1. Indexar también las tarjetas del lote según se recorren: `nombres` se amplía con cada `t` ya visto.
2. Comprobar `[nombre, cientifico] + alternativas`.
3. Que `deck.norm()` quite los mismos artículos que la app. Es una línea; dejar en las dos un comentario que diga que deben coincidir.
4. No comparar `cientifico` cuando `tipo == "histologia"`.

**Comprobar:** añadir a `test_duplicados.py` los 4 casos de la tabla. Las 1514 tarjetas actuales deben seguir dando 0 grupos por nombre con la `norm()` nueva (hoy da 0 con la de la app).

### N2. 🔴 (decisión de David) El repo público sigue teniendo el material de exámenes, ahora en texto

`claude/visus-textos/` tiene 41 ficheros (217 KB) con el texto completo extraído de los PDF que se sacaron en la fase 0. Muchos son páginas de la academia (`*_precege.txt`, con su `info@precege.com`). También queda `claude/visu-docs/cantabria-2016-visu.docx`, desde el primer commit (`125949c`). Están en `main` y en todo el historial. Sacar los PDF del historial no sirve de mucho si su contenido sigue publicado en texto. Además, `img/dudosas/` (663 ficheros) sigue en `main`.

**Arreglo:** que David decida qué hacer con los tres bloques: `visus-textos`, el `.docx` y `img/dudosas/`. Las opciones son las del hallazgo 5:

- moverlos a `/home/homelab/visu-docs-local/` y reescribir el historial, como se hizo con los PDF;
- o aceptarlo, y que `LEEME.md:9` lo diga.

`claude/visus-datos/` (los JSON de frecuencias) sí es trabajo propio y puede quedarse.

**Comprobar:** `git log --all --name-only --format= | grep -cE 'visus-textos/|\.docx$'` debe dar 0 (si se sacan).

### N3. 🔴 `publicar.py` no garantiza lo que promete `LEEME.md`

`herramientas/publicar.py:17-29`:

- **No borra** del clon las fotos que el deck ya no usa. Si una foto publicada se retira a `img/dudosas/` (pasa en casi cada lote), se queda publicada. Hoy gh-pages = deck solo porque se limpió a mano.
- **No copia `revision/`**, aunque `LEEME.md:8` y `:17` dicen que se publica. De hecho, el `revision/lista.json` publicado es más antiguo que el de `main` (1500 frente a 1499 filas).
- **No pasa la guardia** (`guardia_publicadas.py`), y `validar_lote.py:167-170` solo la muestra como AVISO. Así que una foto publicada sobrescrita por error (ver N4) llega a Pages sin que nada la pare.
- **Lee `deck.js` con una expresión regular** (`:17-18`) en vez de usar `deck.tarjetas()`. Es la tercera forma de leer `deck.js` que el hallazgo 11 quería eliminar. Cualquier ruta `img/…webp` en un comentario de la cabecera contaría como foto.
- No comprueba que `creditos.json` sea JSON válido, ni que el clon esté en la rama `gh-pages` (solo mira que exista `.git`).

**Arreglo** (unas 12 líneas más):

1. `fotos = {s.split("?")[0] for t in deck.tarjetas() for s in (t.get("imagenes") or [t["imagen"]])}`.
2. Borrar `destino/img/*.webp` que no estén en `fotos`.
3. Copiar también `revision/`.
4. `json.load(open("creditos.json"))` antes de copiar.
5. `git -C destino rev-parse --abbrev-ref HEAD == "gh-pages"`.
6. Ejecutar `guardia_publicadas.py --sin-red` y salir con 1 si falla, salvo con `--retirada-decidida`.

**Comprobar:** en un clon de prueba con una foto de más en `img/`, `publicar.py` la borra. Luego `git -C clon ls-files img | wc -l` debe ser igual al número de fotos del deck, y `git -C clon diff --stat revision/` debe mostrar `lista.json` actualizado.

---

## 🟠 Alta

### N4. 🟠 `depurar_foto.py` puede perder créditos y sobrescribir fotos publicadas

`herramientas/depurar_foto.py:159-179`:

- **Lectura, cambio y escritura de `creditos.json` sin bloqueo ni escritura atómica** (`:171-179`). La plantilla de los escritores (`common.md:29`) dice que varios agentes escriben `creditos.json` *a la vez*. Si dos ejecuciones se cruzan, gana la última y se pierden los créditos de la otra; si el proceso muere a mitad de `json.dump`, el fichero queda roto. El commit `7ac6c2e` («restaura autor y enlace real de 8 fotos») encaja con ese tipo de daño (no se ha comprobado que esa fuera la causa).
- **Sobrescribe `img/<id>.webp` sin avisar** (`:159-160`), aunque la regla del proyecto (`guardia_publicadas.py:8-9`) es no reutilizar nunca el nombre de una foto publicada.
- Por defecto usa `--autor desconocido` y `--licencia "ver enlace"` (`:227-228`), y en Commons `"desconocido"` (`:82`). De ahí salen, probablemente, los 11 autores «desconocido» de N7.
- Reordena todo `creditos.json` (`dict(sorted(...))`, `:179`), mientras que `guardia_publicadas.py --arreglar` (`:38`) lo reescribe sin ordenar. Son dos formatos para el mismo fichero, y cada escritura genera diffs grandes.

**Arreglo:**

1. `fcntl.flock` sobre `creditos.json.lock` alrededor de la lectura y la escritura; escribir en `creditos.json.tmp` y hacer `os.replace`.
2. Si `destino` existe y está en `git ls-tree origin/gh-pages img`, salir con error, salvo con `--forzar`.
3. Que `autor` y `licencia` sean obligatorios, o que fallen si quedan como «desconocido» o «ver enlace» con una licencia BY/BY-SA.
4. Usar el mismo `json.dump(..., indent=2)` sin ordenar que el resto.

**Comprobar:** lanzar 20 `depurar_foto.py --archivo x.png --app <copia>` en paralelo (`&`) y comprobar que `creditos.json` tiene las 20 claves y es JSON válido. Otra prueba: sobre una foto publicada debe fallar sin `--forzar`.

### N5. 🟠 Al fusionar los 42 ids, las estadísticas de esas muestras se perdieron sin avisar

Hasta el commit `3909aa9` se publicaban las 1556 tarjetas, con los ids duplicados (`apismellifera`, `lucanuscervus`, `blueschist`…). Ahora `index.html:614-625` (`sanear`) carga las estadísticas guardadas tal cual: el progreso de esos 42 ids sigue en localStorage, pero ninguna tarjeta lo usa, y la muestra que se queda empieza de cero. Además, `inv` es la posición en el array (`:523`), así que el «Inv. NNN» de las tarjetas que venían detrás de las borradas ha cambiado.

**Arreglo:** el mapa ya existe (`FUSION` en `herramientas/pruebas/comprobar_fusion.py:26-…`). Hay que copiarlo a la app como `const RENOMBRADOS = { apismellifera: "apis-mellifera", … }` y, en `sanear`, mover cada entrada vieja a su id nuevo (si ya hay datos, gana el `t` más reciente, como en `fusionar`). Después, borrar `comprobar_fusion.py` y `fusion_antes.json` (200 KB): son una comprobación de una sola vez, igual que el `normalizar_categorias.py` que se borró. Lo de `inv` se deja, porque no se usa para nada.

**Comprobar:** un caso en `test_session.py` que siembre `localStorage` con `{"muestras":{"apismellifera":{"nivel":3,…}}}` y compruebe que `apis-mellifera` sale con nivel 3.

### N6. 🟠 Carga inicial en el móvil: 1,2 MB de fotos y 0,6 MB de datos antes de poder jugar

- `index.html:769-775`: la vitrina del inicio pinta las 8 primeras tarjetas, que son 8 de las 67 originales, las más pesadas. Suman **1241 KB**, sin `loading="lazy"`, y salen *antes* que el resto de la página.
- `deck.js` llega con `<script>` síncrono (`:468`): 478 KB comprimido y 1,9 MB para el parser.
- `creditos.json` (103 KB comprimido, 711 KB) se descarga al arrancar (`:729`), aunque solo se usa al enseñar una ficha.
- Las Google Fonts (`:8-10`) añaden 2 conexiones a terceros en cada visita. Las fuentes `.woff2` ya están en el repo (`herramientas/pruebas/fonts/`, 126 KB).

**Arreglo mínimo:**

1. Para la vitrina, elegir 8 fotos ligeras, por ejemplo `tarjetas.filter(c => c.prioridad === "A").slice(0, 8)`, o fijar una lista de 8 ids con fotos de menos de 60 KB. Así se pasa de ~1,2 MB a ~0,4 MB.
2. Poner `defer` en `deck.js`. La IIFE ya va detrás, así que basta con moverla a `DOMContentLoaded` o ponerla también en `defer`.
3. Servir las fuentes desde el propio sitio (copiar `fonts.css` y `fonts/` a la raíz y quitar Google). De paso se evita enviar a Google la IP de cada visitante (RGPD).

**Comprobar:** en Chrome DevTools, con «Slow 4G» y tamaño 390×844, la transferencia hasta poder pulsar «20» debe bajar de ~2,0 MB a menos de 1 MB.

---

## 🟡 Media

### N7. 🟡 Créditos: 6 fotos BY/BY-SA sin autor y licencias que son la misma escrita de dos formas

- `creditos.json`: `hepatocito-1` (autor «Wikimedia Commons», CC BY-SA 3.0), y `calliteara-pudibunda-1`, `patella-pellucida-1`, `psiloceras-planorbis-1` y `granulita-1` (autor «desconocido», BY-SA). CC BY y BY-SA **exigen** citar al autor, y Commons siempre lo indica en la página del enlace. Los otros 5 «desconocido» son de dominio público o CC0, y esos no son un problema.
- `validar_lote.py:47-54` acepta como formas distintas «Public domain» (101) y «Dominio público» (13), y también «PD-author» y «Attribution» (2, fotos de la ESA).

**Arreglo:** poner a mano el autor de los 6, sacándolo del `enlace`. Hacer que `validar_lote.py` falle si `autor` es «desconocido» o «Wikimedia Commons» y la licencia empieza por «CC BY». Juntar «Public domain» y «Dominio público» en una sola forma.

**Comprobar:** volver a ejecutar el script de recuento de créditos: 0 créditos BY/BY-SA con autor dudoso y 26 formas de licencia o menos.

### N8. 🟡 El simulacro filtra de dos formas distintas (`tipo` y `categoria`)

`index.html:867-909`. Los perfiles mezclan `tipo: "planta"` (Valencia) con `categoria: ["Plantas"]` (La Rioja 2021) para lo mismo: en las dos salen 255 muestras. `tipo` y `categoria` solo se distinguen en dos casos:

- `tipo: "histologia"` incluye los 33 microorganismos (109 en lugar de 76). En La Rioja 2021, «Citología e histología» va antes que «Microorganismos», así que puede llevarse bacterias.
- `tipo: "animal"` reúne 9 categorías.

`coincide` tiene dos ramas para un mismo concepto.

**Arreglo:** usar solo `categoria` en todos los perfiles: `tipo: "mineral"` pasa a `categoria: ["Minerales"]`, `"histologia"` a `["Histología"]` (o a `["Histología","Microorganismos"]` donde el examen lo junte), y «Animales» a la lista de las 9. En `coincide` queda una sola línea. Que David confirme si «Citología» incluye microorganismos en La Rioja 2025.

**Comprobar:** el script de recuento del simulacro da los mismos números, salvo histología, que en La Rioja 2021 baja a 76. `test_session.py` sigue en verde.

### N9. 🟡 `revision/` está desfasada y no se sabe si sigue sirviendo

- `revision/lista.json`, con commit, no es lo que genera `lista_a_json.py` desde `claude/visu-total-lista.md`. Al ejecutarlo cambia `enantita`: el `.md` dice «Enargita» y el JSON todavía «Enantita». Además, el JSON publicado en gh-pages es aún más antiguo (1500 filas frente a 1499).
- `revision/index.html` (438 líneas, leído entero) funciona: los datos se pintan con `textContent`, y `innerHTML` solo se usa con datos del propio proyecto (`:251`, `:272`, `:427`). Pero renderiza 1500 filas con 3 botones y un campo cada una de golpe (unos 6000 nodos), tiene `createObjectURL` sin `revoke` (`:376`) y pide las fuentes Old Standard/Atkinson sin cargarlas.
- La marca «✓ ya en la app» sale del `.md` y no del deck, así que miente desde que el deck tiene 1514 muestras.

**Arreglo:** primero, decidir si `revision/` sigue haciendo falta. Era la página para que David revisara la lista de 1500 antes de los lotes. Si ya no hace falta, quitarla de gh-pages y del repo (YAGNI). Si se queda: `publicar.py` ejecuta `lista_a_json.py` y copia `revision/` (N3), y `existente` se calcula con los ids de `deck.js`.

**Comprobar:** después de `lista_a_json.py`, `git diff --quiet revision/lista.json`, y `gh-pages:revision/lista.json` = `HEAD:revision/lista.json`.

### N10. 🟡 `montar_deck.py` da por bueno un lote que no existe

`herramientas/montar_deck.py:124-126`: `if not os.path.isdir(d): continue`. Con `montar_deck.py 2001-2010` (errata), el script dice «Nada nuevo que montar» y sale con 0. La plantilla `p.md` manda montar todos los rangos de `{FRAGS}` (los 20 anteriores, que ya están en `lotes/montados/`), así que el integrador ve este mensaje 20 veces y se acostumbra a ignorarlo.

**Arreglo:** `raise SystemExit("No existe el lote %s" % d)`, igual que `validar_lote.py:72-73`. En `lanzar_lote.py`, `FRAGS` pasa a ser solo `rng(N)`.

**Comprobar:** `python3 herramientas/montar_deck.py no-existe` sale con 1 y no toca `deck.js`.

### N11. 🟡 `~/.hermes/scripts/visu/lanzar_lote.py`: el reparto según el uso de ChatGPT no funciona nunca

Está fuera del repo, pero es el flujo de lotes. En `:42` usa `os.path.expanduser` y `os` no se importa (`:4`). El `NameError` lo traga el `except Exception` (`:44`), así que `_sem = 0` y el integrador es siempre `terra`, aunque la semana pase del 75 %. Además, el mensaje de error de `:32` escribe un `\\n` literal, y `json` y `urllib.request` se importan sin usarse. Escribe `claude/coste-por-lote.txt` dentro del repo público (`:53`), y ese fichero no está en `.gitignore`.

**Arreglo:** `import os`; `"\n"` en lugar de `"\\n"`; quitar los imports que sobran; escribir el coste en `~/.hermes/scripts/visu/` o añadirlo a `.gitignore`.

**Comprobar:** `lanzar_lote.py 21 --dry` con `chatgpt_uso.py` dando «semana 80%» debe imprimir `deepseek` como integrador.

### N12. 🟡 `guardia_publicadas.py` da «intacto» si `creditos.json` está roto

`herramientas/guardia_publicadas.py:25-29`: ante un `ValueError`, deja `pc, cc = {}, {}`, compara 0 créditos y dice «lo publicado esta intacto». Justo el fallo que provoca N4 (escrituras cruzadas) es el que la guardia no ve.

**Arreglo:** si falla el JSON local, imprimir «CREDITOS.JSON NO ES JSON VÁLIDO» y salir con 1. Si falla el publicado, avisar.

**Comprobar:** con una copia de `creditos.json` truncada, la guardia sale con 1.

---

## ⚪ Baja

- **N13. ⚪ Un commit de gh-pages no es de davidfvaquero:** `1ad5c9a` («Arreglar colapso de grupo… en revision/») es de `visu-deepseek <visu@local>`. Si importa, se reescribe solo esa rama, como se hizo con `main`. La rama local `backup-antes-reescribir-autor` (36 commits ajenos) no está en el remoto: borrarla cuando ya no haga falta. Las ramas remotas `lote-2-histologia-microorganismos` (ya en `main`) y `lote-2-invertebrados-2` (no está en `main`) sobran.
- **N14. ⚪ Restos en la raíz:** `extract_pdf.py` (con commit, una sola vez, ruta `/home/homelab/...` escrita a mano). `.gitignore:16` ignora `/.audit*/` (carpetas), pero no el fichero `.audit_lote4_scope.py`. Arreglo: `git rm extract_pdf.py` (o moverlo a `herramientas/`) y cambiar la regla por `/.audit*`.
- **N15. ⚪ Ruta de la máquina y nombre de la academia en los documentos:** `/home/homelab/...` aparece en `LEEME.md:9`, `.gitignore:20` y `claude/TAREA-kanban.md:5`. No es un secreto, pero dice el usuario de la máquina. Se puede cambiar por «fuera del repositorio (carpeta local)». No hay correos ni teléfonos personales: solo `info@precege.com`, que va en N2.
- **N16. ⚪ Accesibilidad:** lo básico está bien: `lang="es"`, `:focus-visible`, `aria-pressed` en los chips, `aria-live` en contador y mensajes, `prefers-reduced-motion`, `alt` en la foto de la pregunta y `alt=""` en las miniaturas decorativas. Falta atrapar el foco en el diálogo de zoom (`role="dialog" aria-modal`, `:458`): con Tab se sale al fondo. Y las reglas del inicio (`:286`) llevan «3 intentos» y «2 pistas» escritos a mano, en vez de usar `MAX_INTENTOS` y `MAX_PISTAS`.
- **N17. ⚪ `deck.js` sin versión en la URL:** Pages cachea 10 minutos. Justo después de publicar, un móvil puede usar el `index.html` nuevo con el `deck.js` viejo. Por ahora no rompe nada, porque los campos son compatibles. Si algún día cambia el formato, usar `deck.js?v=<n>`.
- **N18. ⚪ Commits que no dicen todo lo que cambian:** `bc44a8f` («Prueba del simulacro») borra también `normalizar_categorias.py`, que corresponde al hallazgo 12. Es solo para entender el historial.
- **N19. ⚪ `lotes/_prueba` ya no pasa el validador:** dos de sus 3 muestras chocan por nombre con `nebulosa-orion` y `lavandula-stoechas`. `test_duplicados.py` la usa de plantilla y cambia el nombre, así que no rompe nada. Pero `validar_lote.py _prueba`, que es lo que haría alguien nuevo, da FALLO. Arreglo: poner nombres inventados en la plantilla.

---

## Pendientes aceptados: ¿basta el plan de «Pendiente»?

- **7 (taxonomía):** no ha empeorado (103 grupos, 500 órdenes y 540 secciones). El plan de 5 pasos es correcto, pero le faltan dos cosas: un **criterio de terminado** con cifras (p. ej. «≤ 40 grupos, ≤ 120 secciones, el filtro Grupo cabe en 2 pantallas de 390 px») y el punto 4 del hallazgo original, que se ha perdido: que `seccionDe` (`index.html:1280-1285`) agrupe la histología por tejido y no por «Animalia · …». Añadir las dos cosas y basta.
- **14 (30 rocas sin `grupo`):** igual que antes (30 de 96). El plan lo ata a la migración de `deck.js` a JSON, pero no hace falta esperar: son 30 líneas `grupo: "ignea",` en tarjetas que ya tienen `categoria` añadida a mano. Se puede hacer solo, comprobando que La colección sigue mostrando «Rocas ígneas 44 · metamórficas 24 · sedimentarias 35». Hoy ninguna prueba automática lo comprueba: conviene añadirlo a `test_nuevos.py`.
- **15 (151 créditos huérfanos):** el plan basta. Le falta un dato para que David decida: cuántos de los 151 corresponden a fotos que existen en `img/dudosas/` o en `lotes/pendientes-foto/`. Se saca con un script de 5 líneas.
- **16 (respuestas genéricas):** no ha empeorado (96 grupos). «Revisar una a una» no se puede ejecutar si no hay una lista. Falta el paso 0: generar `claude/respuestas-compartidas.md` (respuesta → ids) para que David marque cuáles quitar.
- **21, 23, 27, 22 (resto):** bien así. El 23 sigue siendo una decisión de David.
- **5:** el plan solo habla de `img/dudosas/`. Hay que ampliarlo con `visus-textos/` y el `.docx` (N2).

## Orden recomendado

1. **N1** (validador: duplicados dentro del lote, alternativas, artículos y histología). Hay que hacerlo antes de lanzar el lote 21, porque lo escriben 5 agentes a la vez.
2. **N4** (bloqueo y escritura atómica en `depurar_foto.py`) y **N12** (guardia con JSON roto). Van juntos, porque protegen `creditos.json` mientras se escribe en paralelo.
3. **N3** (`publicar.py`: borrar lo retirado, guardia, `revision/` y lectura con `deck.py`) y **N10**/**N11** (flujo de lotes).
4. **N2**: decisión de David sobre `visus-textos/`, el `.docx` e `img/dudosas/`.
5. **N5** (renombrar las estadísticas de los 42 ids y borrar `comprobar_fusion.py`) y **N6** (vitrina ligera, `defer` y fuentes propias). Se puede publicar junto con el punto 3.
6. **N7, N8, N9**. Después, los pendientes aceptados (7+14 con el criterio de terminado, y 16 con su lista).
7. Lo ⚪ cuando se pase por esos ficheros.

## Lo que no se ha revisado

- El **contenido** científico de las fichas, pistas y comunidades, y las fotos una a una. Eso lo hacen las verificaciones de cada lote.
- `claude/visus-datos/` y `claude/*.md`, salvo `visu-pruebas.md` y la búsqueda de restos con `git grep`. Las plantillas de `~/.hermes/scripts/visu/plantillas/` solo se han buscado con `grep` (referencias a scripts y rutas), y `estado.py` no se ha leído.
- `test_session.py` (759 líneas) y `test_nuevos.py` solo se han ejecutado, no se han leído enteros. `shot_carta.py` no se ha ejecutado.
- El rendimiento se ha calculado con tamaños de fichero, no se ha medido en un móvil real ni con Lighthouse. Tampoco se ha medido el contraste de colores.
- `depurar_foto.py` solo se ha probado con `--autotest`, sin red y sin `--commons`. La concurrencia de N4 sale de leer el código, no de reproducirla.

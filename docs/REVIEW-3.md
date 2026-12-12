# Tercera revisión de calidad (thermo-nuclear) · VISU BIOLOGÍA Y GEOLOGÍA

Fecha: 2026-12-12 · Revisor: opus. Solo es una revisión: no se ha cambiado nada más que este fichero.
Estado revisado: `main` en `4c26fda` (1514 muestras, 2641 fotos; `origin/main` en `715503f`, 5 commits por detrás) y `origin/gh-pages` en `a8ea7b6`. En la carpeta de trabajo hay 2 `.md` de otros trabajos, `.audit_lote4_scope.py` y `claude/coste-por-lote.txt` sin commit, que no se han tocado.

**Leyenda:** 🔴 = arreglar antes de publicar · 🟠 alta · 🟡 media · ⚪ baja.

> Nota: `shot_carta.py` dejó sus capturas en `shots/`, en la raíz del repo (ver N8). Se han borrado y
> `git status` queda como estaba. Las pruebas de `publicar.py` y `depurar_foto.py` se han hecho en scratch
> (un clon de `gh-pages` y una copia de `creditos.json`), no en el proyecto.

## Lo comprobado de verdad

| Comprobación | Resultado |
| --- | --- |
| `herramientas/pruebas/revisar_pistas.py deck.js` | «RESULTADO: pistas bien», 1514 tarjetas |
| `test_session.py` y `test_nuevos.py` (lanzados desde el repo) | los dos dan «RESULTADO: todo bien», con código 0 |
| `guardia_publicadas.py --sin-red` | «lo publicado esta intacto» |
| `test_duplicados.py` / `test_categorias.py` | «todo bien» (con los 4 casos de N1 y 0 grupos de nombre repetido) / «categorias bien» |
| `depurar_foto.py --autotest` | «AUTOTEST OK» |
| `shot_carta.py amatista` (no se había ejecutado nunca) | funciona: fuentes propias cargadas, vitrina con 8 fotos y crédito en la ficha |
| Contraste de los colores de `:root` (fórmula WCAG) | todos ≥ 4,5:1. El peor es ocre sobre cartulina: 4,99 |
| Plantillas `~/.hermes/scripts/visu/plantillas/*.md`, `estado.py` y `lanzar_lote.py` | leídos enteros (ver N3 y la tabla de pendientes) |
| API de GitHub y `raw.githubusercontent.com` sobre los commits de antes de reescribir el historial | **siguen sirviendo los PDF y los textos de exámenes** (N1) |

## Arreglos de la 2.ª revisión (🔴/🟠): ARREGLADO / PARCIAL / NO ARREGLADO

| # | Hallazgo | Veredicto | Evidencia (comandos de esta revisión) |
| --- | --- | --- | --- |
| N1 | `validar_lote.py` deja pasar duplicados | **ARREGLADO** | `validar_lote.py:92`, `:114-134`: indexa el propio lote, compara las alternativas y no compara el científico en histología. `deck.py:17-23` quita los mismos artículos que `index.html:481-484`, con un comentario en los dos sitios. `test_duplicados.py` pasa los 4 casos, y las 1514 tarjetas dan 0 grupos con la `norm()` nueva |
| N2 | Material de exámenes en el repo público | **PARCIAL** | En el repo, arreglado: `git log --all --name-only \| grep -cE 'visus-textos/\|\.docx$'` → 0, `git ls-files` → 0 y `origin/main` = `715503f`, ya reescrito. Pero GitHub sigue sirviendo los commits viejos: `curl …/7e38aa6d/claude/visus-textos/003_PDF_precege.txt` → 200, 2647 bytes; `curl …/c7ee7712/claude/visu-docs/andalucia-2016-practico.pdf` → 200, un PDF de 3 páginas. Se repite como **N1** |
| N3 | `publicar.py` no garantiza lo de `LEEME.md` | **ARREGLADO** | En un clon de `gh-pages` en scratch, con una foto de más con commit: «copiadas 2641 de 2641», «borradas 1 fotos», rc 0. Después, `git ls-files img` da 2641 y el diff muestra `revision/lista.json`, `fonts/` y `fonts.css`. Lee las fotos con `deck.tarjetas()` (`publicar.py:28`), mira la rama (`:23-26`), comprueba el JSON (`:46`) y pasa la guardia (`:59-65`). Queda un detalle de orden, en N2 |
| N4 | `depurar_foto.py` pierde créditos y pisa fotos publicadas | **ARREGLADO** (en el script) | 20 `depurar_foto.py` a la vez (`Popen`, `--modo recorte`) sobre una copia: 0 fallos, de 2794 a 2814 claves, JSON válido y el orden de las claves sin cambiar. Sin `--autor` sale con rc 2. Sobre `amatista` (ya publicada) sin `--forzar`: rc 1 y el hash del webp no cambia. Pero las plantillas siguen mandando editar `creditos.json` a mano: ver N3 |
| N5 | Las estadísticas de los 42 ids fusionados se pierden | **ARREGLADO** | `index.html:615-657` `RENOMBRADOS`, con 42 entradas: es **igual** al `FUSION` del `comprobar_fusion.py` borrado (`git show 2cfe995^:…`). Ninguna clave está en el deck y todos los destinos existen. `sanear` (`:667-671`): gana el `t` más reciente. El caso de `test_session.py:605-618` pasa. `comprobar_fusion.py` y `fusion_antes.json` ya no existen |
| N6 | Carga inicial de 1,2 MB de fotos y 0,6 MB de datos | **ARREGLADO** | La vitrina (`index.html:824-835`) son 8 ids con fotos de 14 a 46 KB: **197 KB** en total, con `loading="lazy"`. `deck.js` va con `defer` (`:466`) y la IIFE con `DOMContentLoaded`. `creditos.json` se pide la primera vez que se pinta un crédito (`:750-757`, `:778`). `fonts.css` y `fonts/` son propios y `index.html` ya no cita `googleapis`. La tarjeta anterior midió 0,62 MB hasta poder pulsar «20» |

Pendientes 🟡/⚪ de la 2.ª revisión: los últimos commits no los tocan y siguen igual (no se repiten abajo):

| # | Estado comprobado |
| --- | --- |
| N7 créditos | Siguen los 6 BY/BY-SA con autor «desconocido» o «Wikimedia Commons». `depurar_foto.py` todavía acepta `--autor "Wikimedia Commons"` con `CC BY-SA 4.0` (rc 0). Siguen las 27 formas de licencia |
| N8 simulacro `tipo`/`categoria` | Sin cambios (`index.html:932-958` sigue con `tipo: "mineral"`, `"planta"` e `"histologia"`) |
| N9 `revision/` | `revision/lista.json` sigue diciendo «Enantita» y el `.md` «Enargita». Ahora `publicar.py` sube `revision/` tal cual, desfasado |
| N10 `montar_deck.py no-existe` | Sigue saliendo con rc 0 y «Nada nuevo que montar» (`montar_deck.py:125`) |
| N11 `lanzar_lote.py` | Sigue usando `os.path.expanduser` sin `import os` (`:4`, `:42`): el integrador es siempre `terra`. Siguen el `\\n` de `:32` y la escritura de `claude/coste-por-lote.txt` en el repo (`:53`), sin ignorar |
| N12 guardia con JSON roto | Sin cambios (`guardia_publicadas.py:25-29`). Ahora pesa menos, porque `publicar.py:46` y `guardar_credito` ya validan el JSON |
| N13, N14, N19 | Siguen las ramas `backup-antes-reescribir-autor`, `lote-2-*` y `extract_pdf.py`. `.audit_lote4_scope.py` y `coste-por-lote.txt` siguen sin ignorar (`git check-ignore` → nada). `validar_lote.py _prueba` sigue dando «2 problemas» |

---

## 🟠 Alta

### N1. 🟠 GitHub sigue sirviendo los PDF y los textos de exámenes de los commits viejos

Fuera del código: es el repositorio `davidfvaquero/visu-biologia-geologia` en GitHub. Reescribir el historial quitó los ficheros de todas las ramas, pero **GitHub no borra los commits que se quedan sueltos**. Además, la API pública de eventos da sus SHA sin necesidad de iniciar sesión:

- `gh api repos/…/events` → los `PushEvent` traen `before`/`head` de los pushes de antes de reescribir (`c7ee7712`, `7e38aa6d`, …).
- `gh api repos/…/git/trees/7e38aa6d?recursive=1` → 64 ficheros entre `visus-textos/`, `.docx` y `.pdf`. En `c7ee7712` hay 22 PDF.
- `curl https://raw.githubusercontent.com/davidfvaquero/visu-biologia-geologia/c7ee7712/claude/visu-docs/andalucia-2016-practico.pdf` → **200**, PDF de 3 páginas. `…/7e38aa6d/claude/visus-textos/003_PDF_precege.txt` → **200**.

Es decir: los PDF de la academia (fase 0) y su texto (N2 de la 2.ª revisión) los puede descargar cualquiera que sepa buscarlos. La comprobación `git log --all | grep -c pdf` = 0 no lo detecta, porque solo mira el repo local.

**Arreglo** (decisión de David; no se arregla con código). Hay dos opciones:

1. **La más directa:** borrar el repo en GitHub y crearlo otra vez con el mismo nombre. Luego `git push origin main gh-pages` desde este clon, ya limpio, y volver a activar Pages en la rama `gh-pages`. Así desaparecen todos los objetos sueltos y los eventos. Se pierden las estrellas, los issues y las URL de los commits, pero el proyecto no los usa (0 PR).
2. Si no se quiere borrar: un formulario a GitHub Support («Remove data from a repository», que pide purgar las *cached views* y los commits sin referencia), con la lista de SHA de `.git/filter-repo/commit-map`.

En los dos casos, empujar antes los 5 commits de `main` y borrar la rama local `backup-antes-reescribir-autor`, que tiene SHA del historial viejo.

**Comprobar:** `curl -s -o /dev/null -w '%{http_code}' https://raw.githubusercontent.com/davidfvaquero/visu-biologia-geologia/c7ee7712/claude/visu-docs/andalucia-2016-practico.pdf` debe dar **404**, y lo mismo con `…/7e38aa6d/claude/visus-textos/003_PDF_precege.txt`.

---

## 🟡 Media

### N2. 🟡 `publicar.py` pasa la guardia al final y contra una copia que puede estar desfasada

`herramientas/publicar.py:30-50` copia y **borra** fotos en el clon, y solo después, en `:59-65`, ejecuta la guardia. Si la guardia falla, el clon queda a medias con `rc 1`. Como el commit se hace a mano, un `git add -A && git commit` rutinario lo publicaría igual. Además, la guardia va con `--sin-red` y compara con la `origin/gh-pages` **local** de este repo, no con el clon recién bajado de GitHub, que es lo que de verdad está publicado. Si alguien ha publicado desde otro sitio sin `git fetch`, la guardia compara con una versión vieja.

**Arreglo:** llevar las líneas `:59-65` justo detrás de la comprobación de la rama (`:26`) y quitar `--sin-red`, para que la guardia haga su propio `git fetch` (una línea). Así no se toca nada del clon si la guardia falla.

**Comprobar:** con una foto publicada cambiada en `img/` y sin `--retirada-decidida`, `publicar.py <clon>` sale con 1 y `git -C <clon> status --short` queda **vacío**.

### N3. 🟡 Las plantillas de los lotes siguen mandando editar `creditos.json` a mano, sin el cerrojo

El arreglo de N4 (`flock` y escritura atómica) solo vale si todos escriben a través de `depurar_foto.py`. Pero:

- `~/.hermes/scripts/visu/plantillas/common.md:16`: «Créditos en `creditos.json` (lee y fusiona; no pises entradas de otros)». Es decir, los 5 escritores en paralelo editan el fichero con sus propias herramientas, sin cerrojo.
- `vd.md:2`, `vf.md:2` y `vl.md:2`: «QUÍTALA tú mismo del fragmento y de `creditos.json`», también a mano.
- `guardia_publicadas.py:38` (`--arreglar`) reescribe `creditos.json` con un `json.dump` sin cerrojo ni `os.replace`.

El daño queda acotado, porque `validar_lote.py:159-161` da FALLO si a una foto le falta el crédito. Pero la carrera que N4 quería cerrar sigue abierta por el camino que más se usa.

**Arreglo:** en `common.md:16`, poner «Los créditos solo se escriben con `herramientas/depurar_foto.py` (nunca a mano)». Para quitar un crédito, añadir a `depurar_foto.py` un `--quitar <clave>` que use `guardar_credito`: unas 5 líneas, con `datos.pop`. Hacer que `guardia_publicadas.py --arreglar` llame también a `guardar_credito` (o al menos que use `.tmp` + `os.replace`).

**Comprobar:** `grep -n "lee y fusiona\|de creditos.json" ~/.hermes/scripts/visu/plantillas/*.md` no da nada, y `grep -n "json.dump" herramientas/*.py` solo aparece en `guardar_credito` (y en `lista_a_json.py`, que es otro fichero).

### N4. 🟡 Fuentes repetidas: las pruebas mantienen una copia propia y un desvío a Google que ya no sirve

Desde `4c26fda`, la app usa `fonts.css` y `fonts/`, en la raíz. Pero `herramientas/pruebas/fonts/` tiene los **mismos 6 `.woff2`** (`md5sum -c` → «La suma coincide» en los 6) y `herramientas/pruebas/fonts.css` es otra copia, con otras rutas. Además, `test_session.py:19`, `:45-46` y `:543`, `test_nuevos.py:24` y `:43-44` y `shot_carta.py:13` y `:26` siguen desviando `fonts.googleapis.com`/`gstatic`, cuando `index.html` ya no pide nada a Google. Es código muerto, y `claude/visu-pruebas.md:29` y `:113` describen el mecanismo viejo. Si un día se cambia una fuente en `fonts/`, las pruebas seguirán con la copia vieja sin avisar.

**Arreglo:** borrar `herramientas/pruebas/fonts.css` y `herramientas/pruebas/fonts/`, y quitar las líneas `FONTS_CSS` y `page.route("https://fonts.…")` de los tres scripts: el servidor de las pruebas ya sirve `fonts.css` desde la raíz. Actualizar `visu-pruebas.md:29` y `:113`. Además, añadir una línea a `test_nuevos.py`: comprobar que ninguna petición sale a un host que no sea el servidor local (`page.on("request")`). Así se blinda que no vuelvan los terceros.

**Comprobar:** `git grep -n "googleapis\|gstatic\|FONTS_CSS" herramientas/` no da nada, y `test_session.py`, `test_nuevos.py` y `shot_carta.py amatista` siguen en verde y con las fuentes con serifa.

---

## ⚪ Baja

### N5. ⚪ La vitrina: lista fija y nota que puede mentir

`index.html:824-830`: `VITRINA_IDS` es una lista de 8 ids escrita a mano. Si se retira alguno, la vitrina enseña 7 o menos, y la nota de `:841` sigue diciendo «8 a la vista». Solo cae a `tarjetas.slice(0, 8)` (las fotos pesadas) si faltan **los 8**. Ninguna prueba comprueba que los 8 ids existan. Además, `cariotipo-masculino` y `clostridium-tetani` son fotos de fondo blanco y desentonan con el fieltro (se ve en `shot_carta`).
**Arreglo:** completar hasta 8 con `tarjetas` que no estén en la lista (`ligeras.concat(tarjetas.filter(c => !VITRINA_IDS.includes(c.id))).slice(0, 8)`) y añadir a `test_categorias.py` un `assert` de que los 8 ids están en el deck.
**Comprobar:** con un deck sin `saturno`, el inicio enseña 8 fotos.

### N6. ⚪ `cargarCreditos` no lo vuelve a intentar si la descarga falla

`index.html:750-757`: `creditosPedidos = true` se pone antes del `fetch`, y el `.catch(() => {})` no lo devuelve a `false`. Si en el móvil se corta la red justo en la primera ficha, ya no sale ningún crédito en toda la visita. Eso choca con las licencias BY/BY-SA, que exigen citar al autor.
**Arreglo:** en el `.catch`, poner `creditosPedidos = false;`.
**Comprobar:** en Playwright, abortar la primera petición a `creditos.json` (`page.route`, una vez) y, en la segunda ficha, el crédito debe salir.

### N7. ⚪ `validar_lote.py` no reserva los ids viejos de `RENOMBRADOS` y compara el científico de las histologías del deck

- `index.html:615-657`: si un lote nuevo usa un id que es clave de `RENOMBRADOS` (`dolerita`, `blenda`, `madera-fosil`…), `sanear` le quita el progreso y se lo pasa a otra muestra. El nombre suele chocar antes, porque es alternativa de la muestra que se quedó, pero el id no se comprueba.
- `validar_lote.py:57-66`: `nombres_deck` sí indexa el científico de las histologías del deck. Una muestra nueva que no sea de histología, con científico «Homo sapiens», chocaría con `cariotipo-masculino`. Es la otra mitad de la regla de `:115`.
**Arreglo:** en `nombres_deck`, la misma condición `if t.get("tipo") != "histologia"` para el científico. Para los ids, que `validar_lote.py` lea las claves de `RENOMBRADOS` de `index.html` (una regex) y dé FALLO si el id coincide.
**Comprobar:** un lote de prueba con id `dolerita` y otro con científico «Homo sapiens» (tipo `animal`) en `test_duplicados.py`: el primero da FALLO y el segundo pasa.

### N8. ⚪ `shot_carta.py` escribe las capturas en `shots/` del directorio actual

`herramientas/pruebas/shot_carta.py:39-71` usa `path=f"shots/…"`, relativo al directorio desde el que se lanza. Si se lanza desde la raíz, como dice `visu-pruebas.md`, crea `shots/` en la raíz del repo, y esa carpeta **no** está ignorada (`.gitignore` solo ignora `/herramientas/pruebas/shots/`). En esta revisión dejó 7 PNG sin commit en la raíz.
**Arreglo:** `SHOTS = Path(__file__).with_name("shots")` y usar `SHOTS / f"…"` en las 8 rutas.
**Comprobar:** `python3 herramientas/pruebas/shot_carta.py amatista` desde la raíz, y luego `git status --short` no muestra `shots/`.

### N9. ⚪ 8 fotos con commit en `img/` que nadie usa

La tarjeta anterior encontró 10 webp en `img/` que no usa el deck. De ellas, `nebulosa-orion` y `fluorita` sí hacen falta: las usan `lotes/_prueba/prueba.json` y `test_nuevos.py:141`. Las otras 8 (`felis-silvestris-1`, `goethita-4`, `hepatocito-2`, `martes-foina-2`, `papilio-machaon`, `pirolusita-4`, `porfido-3` y `vorticella-sp-2`) solo salen en `lotes/montados/` o en ningún sitio, y no están en `gh-pages`. Son restos de fotos retiradas que no llegaron a `img/dudosas/`.
**Arreglo:** moverlas a `img/dudosas/` (o borrarlas), y que `publicar.py` imprima las fotos de `img/` que no usa el deck. Es una línea, con el mismo `fotos` de `:28`.
**Comprobar:** el número de `img/*.webp` es igual al de fotos del deck más las 2 de `_prueba` (2643).

---

## Lo que no se ha revisado

- El contenido científico de las fichas y las fotos una a una (lo hacen las verificaciones de cada lote).
- `claude/visus-datos/` y el resto de `claude/*.md`, salvo `visu-pruebas.md` y `visu-depurar-foto.md`.
- `test_session.py` y `test_nuevos.py` siguen sin leerse enteros. Solo se han leído las partes nuevas (N5) y las de las fuentes (N4).
- `depurar_foto.py --commons` (necesita red y Commons). No se ha medido con Lighthouse ni en un móvil real; la cifra de carga es la de la tarjeta anterior (Playwright con Slow 4G).

VEREDICTO: NO APROBADO (0 🔴, 1 🟠)

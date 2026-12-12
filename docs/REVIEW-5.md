# Quinta revisión de calidad (thermo-nuclear) · VISU BIOLOGÍA Y GEOLOGÍA

Fecha: 2026-12-12 · Revisor: opus. Solo es una revisión: no se ha cambiado nada más que este fichero.
Estado revisado: `main` en `20d7385` (1508 muestras, 2632 fotos en el deck). En GitHub, `main` = `3f89bde` y `gh-pages` = `20736d2` (`git ls-remote`): `20d7385` aún no se ha subido ni publicado. En la carpeta de trabajo siguen 2 `.md` de otros trabajos, `.audit_lote4_scope.py` y `claude/coste-por-lote.txt` sin commit, que no se han tocado.

**Leyenda:** 🔴 = arreglar antes de publicar · 🟠 alta · 🟡 media · ⚪ baja.

## Lo comprobado de verdad

| Comprobación | Resultado |
| --- | --- |
| `herramientas/pruebas/revisar_pistas.py deck.js` | «RESULTADO: pistas bien», 1508 tarjetas |
| `test_session.py` y `test_nuevos.py` (desde la raíz) | los dos «RESULTADO: todo bien», código 0 |
| `guardia_publicadas.py --sin-red` | «lo publicado esta intacto» |
| `test_duplicados.py` / `test_categorias.py` | «todo bien» (con los casos nuevos de fotos) / «categorias bien» |
| Script propio (fuera del repo) sobre `deck.tarjetas()` y `creditos.json` | 2632 fotos, todas existen y todas tienen crédito por su propia clave. Grupos con más de un id: **0** por md5 y **0** por `enlace`. Dentro de la misma muestra: 3 grupos por md5 y 25 por `enlace` (ver N3) |
| `validar_lote.py` con un lote temporal (`lotes/_rev5`, borrado después) que usa `img/cabalgamiento-1.webp` en una muestra nueva | rc 1: «la foto … es la misma que la de la muestra cabalgamiento del deck (md5 igual)» y «(el enlace del crédito igual)». `git status` igual que antes |
| `git show 20d7385 -- index.html` | solo añade `"filon-de": "filon-de-cuarzo"` a `RENOMBRADOS` |
| `grep -c '^$' deck.js` | 3, igual que antes de `20d7385` (la retirada de este commit no deja líneas en blanco nuevas) |

## Arreglos de la 4.ª revisión (🔴/🟠): ARREGLADO / PARCIAL / NO ARREGLADO

| # | Hallazgo | Veredicto | Evidencia (comandos de esta revisión) |
| --- | --- | --- | --- |
| N1 | La misma foto sale en dos muestras distintas (7 pares) y `validar_lote.py` no lo detecta | **ARREGLADO** | Datos: el script propio da 0 grupos con más de un id, por md5 y por `enlace`. `filon-de`, `falla-inversa` y `didymograptus` ya no están en `deck.js`; `filon-de` está en `RENOMBRADOS` (`index.html:658`) y las otras dos en `lotes/pendientes-foto/Estructuras.json` y `Fosiles.json` con su `nota_verificacion`. A `pared-celular`, `cono-de-deyeccion`, `dalmanites-sociales` y `psammodromus-manuelae` les queda 1 foto propia. Código: `validar_lote.py:73-106` (`imagenes_de`, `enlace_de`, `md5_de`, `fotos_usadas`) y `:192-203`. Las dos ramas funcionan: la del deck, con el lote temporal de arriba (2 FALLO); la del propio lote, con `test_duplicados.py` («la foto copiada con otro nombre da FALLO»). `test_duplicados.py` comprueba además que el deck no tiene fotos compartidas por dos ids |

Pendientes 🟡/⚪ de revisiones anteriores (siguen igual y no se repiten abajo, salvo N3):

| # | Estado comprobado |
| --- | --- |
| 4.ª N2: retirar una muestra se hace a mano | Sigue: no existe `herramientas/retirar.py`; `deck.js:16526`, `:24718` y `:31551` siguen en blanco; el crédito de `ascidia-mentula-1` sigue sin foto. Además, las 8 fotos retiradas en `20d7385` se han quedado en `img/` y no en `img/dudosas/` (ahora hay 17 `.webp` sin usar en `img/`, antes 10). No llega a la web: `publicar.py` solo copia las fotos del deck |
| 4.ª N3: fotos repetidas dentro de la misma muestra | **NO ARREGLADO**, y hay más casos: ver N3 |
| 4.ª N4: la cifra «1514» | Sigue en `claude/visu-pruebas.md:56` y `:66`, `test_duplicados.py:9` y `:171` y `test_nuevos.py:3`. `20d7385` tocó `test_duplicados.py` justo debajo de la línea 9 y no la corrigió |
| 3.ª N2-N9 | Sin cambios (`publicar.py:59-65`; desvíos a `fonts.googleapis.com` en `test_session.py:45` y `:543`, `test_nuevos.py:43` y `shot_carta.py:26`; vitrina, `cargarCreditos`, `shots/`) |

---

## 🟡 Media

### N1. 🟡 `test_duplicados.py` no prueba la rama principal del arreglo: foto nueva igual a una del deck

`herramientas/pruebas/test_duplicados.py:143-158`. El caso nuevo copia `img/fluorita.webp`, pero `fluorita.webp` **no está en el deck** (solo la usa `lotes/_prueba`). Por eso el FALLO que se comprueba es el de «la muestra prueba-foto-a **del propio lote**» (`validar_lote.py:199-203`). La rama que compara con las 2632 fotos del deck (`validar_lote.py:195-198`), que es la que para los 7 pares de la 4.ª revisión, no la ejerce ninguna prueba. Funciona (se ha probado aquí con un lote temporal), pero si se rompe nadie se entera hasta después de montar el lote. El fallo es de la propia receta de la 4.ª revisión, que eligió `fluorita.webp`.

**Arreglo:** añadir un caso más (unas 8 líneas, igual que el de la copia): una ficha nueva con `imagenes=["img/cabalgamiento-1.webp"]` (o una copia de ella con otro nombre) y esperar rc 1 y el texto «de la muestra cabalgamiento del deck».

**Comprobar:** `python3 herramientas/pruebas/test_duplicados.py` imprime «bien: …del deck…». Si se cambia `fotos_deck_md5` por `{}` en `validar_lote.py:130` (en una copia), el test da MAL.

### N2. 🟡 «Las fotos de una tarjeta» y «la clave del crédito» están escritas cuatro y tres veces

`20d7385` saca `imagenes_de` a una función, pero la deja en `validar_lote.py` y no en `deck.py`, que es el dueño de «leer el deck». Quedan:

- Las fotos de una tarjeta: `validar_lote.py:73-75`, `publicar.py:28` (`t.get("imagenes") or [t["imagen"]]`: da `KeyError` si una tarjeta no trae ninguna de las dos), `test_session.py:121` y otra vez la lógica dentro de `index.html`.
- La clave del crédito (`split("?")[0].split("/")[-1].rsplit(".", 1)[0]` y luego `creditos.get(clave) or creditos.get(tid)`): `validar_lote.py:80-81` (en `enlace_de`) y otra vez `validar_lote.py:210-211`, en el mismo bucle, para comprobar el crédito. En ese bucle, además, la variable `clave` significa dos cosas: md5/enlace en `:195-203` y nombre del fichero en `:210`. La ruta del fichero también se calcula dos veces (`:86` y `:188`). En la app es `claveCredito` (`index.html:759`).

Si cambia la regla (por ejemplo, otro sufijo como `?v=`), hay que acordarse de todos los sitios. Es la misma clase de problema que la regla de categorías, que ya se arregló con un solo dueño.

**Arreglo:** en `deck.py`, `fotos(t)` y `clave_credito(src)` (unas 6 líneas). `validar_lote.py`, `publicar.py` y `test_session.py` las importan. En `validar_lote.py`, calcular `c = creditos.get(clave_credito(src)) or creditos.get(tid)` una vez por foto y usarlo para el enlace y para la comprobación del crédito; renombrar la `clave` del bucle de índices.

**Comprobar:** `grep -n 'get("imagenes")\|rsplit(".", 1)\[0\]' herramientas/*.py herramientas/pruebas/*.py` solo da `deck.py`. `test_duplicados.py` y `test_session.py` siguen en «todo bien».

### N3. 🟡 La misma foto dos veces en el carrusel de una muestra (7 casos) y el validador no lo mira

Viene de la N3 ⚪ de la 4.ª revisión, que no se ha arreglado, y ahora hay más casos. Sube a 🟡 porque `20d7385` ha hecho la comprobación de fotos repetidas y la salta a propósito dentro de la misma muestra (`validar_lote.py:196`, `if o != tid`, y `:200`, `tid not in indice[clave]`), y `test_duplicados.py:162-169` solo cuenta grupos con más de un id.

- Mismo fichero (md5 igual): `stigmaria-sp` (`stigmaria-sp-1` = `estigmaria-2`), `esfalerita` (`esfalerita-3` = `blenda-1`), `basalto-olivinico` (`basalto-olivinico-1` = `basalto-olivino-2`).
- Mismo fichero de Commons (`enlace` igual, md5 distinto: la misma foto recortada o recomprimida): `lepidolita` (`-1` y `-2`), `esquisto-granatifero` (`-2` y `esquisto-granate-2`), `turritella` (`-1` y `turritella-fosil-1`), `ooteca-de-cucaracha` (`-1` y `ooteca-de-1`). Cuatro de los siete vienen de la fusión de ids (`fbb7fe6`).
- Los otros 18 grupos por `enlace` son observaciones de iNaturalist (`/observations/<n>`), que sí pueden tener varias fotos distintas: no son fallo.

**Arreglo:**
1. Datos: quitar de su tarjeta `estigmaria-2`, `blenda-1`, `basalto-olivino-2`, `lepidolita-2`, `esquisto-granate-2`, `turritella-fosil-1` y `ooteca-de-1` (si no se miran antes y resultan ser vistas distintas).
2. Código: en `validar_lote.py`, dar FALLO también dentro de la misma muestra cuando el md5 se repite, o cuando el `enlace` se repite y no es de `inaturalist.org/observations/`. En `test_duplicados.py`, contar también los grupos de más de una foto con esa misma regla.

**Comprobar:** el script de N1 de la 4.ª revisión, contando fotos y no ids, no da ningún grupo por md5, y por `enlace` solo da observaciones de iNaturalist.

### N4. 🟡 `test_session.py`: un `main()` de 660 líneas y la cabecera copiada en `test_nuevos.py`

Estaba en «Lo que no se ha revisado». `herramientas/pruebas/test_session.py:111-774` es una sola función con 12 bloques separados por comentarios (`# --- sesión de 20 ---` en `:132`, `# --- rondas` en `:327`, …, `# === S2` en `:620`). Un fallo en un bloque deja sin probar los siguientes y no se puede lanzar un solo bloque (la prueba entera tarda más de 2 minutos). Además, `test_nuevos.py:21-59` repite la cabecera de `test_session.py:17-61`: `RAIZ`, `FONTS_CSS`, `PRUEBA`, `fallos`, `check`, `limpiar` y `nuevo` (con el contexto móvil, los desvíos de fuentes y la captura de errores de consola). Ya existe `servidor.py` como módulo común de las pruebas.

**Arreglo:** pasar `check`, `limpiar` y un único `nuevo(browser, w, h, mobile=True, init=None, deck_extra="")` a un `herramientas/pruebas/comun.py` (o a `servidor.py`). `test_nuevos.py` construye su `deck_extra` (quitar + las 3 de prueba) y llama al mismo `nuevo`. Partir `main()` en una función por bloque (`sesion_de_20`, `rondas`, `prioridad`, `coleccion`, …) llamadas desde un `main()` corto, cada una con su propio contexto.

**Comprobar:** `grep -n "^def check\|^def nuevo\|^def limpiar" herramientas/pruebas/*.py` solo da `comun.py`. Ninguna función de `test_session.py` pasa de unas 120 líneas. Los dos tests siguen en «todo bien».

---

## ⚪ Baja

### N5. ⚪ Las 2 muestras que pasan a pendientes no podrán volver tal cual

`lotes/pendientes-foto/Fosiles.json` (`didymograptus`, nombre «Didymograptus») choca con la alternativa «Didymograptus» de `didymograptus-murchisoni` (`deck.js:7756`). `lotes/pendientes-foto/Estructuras.json` (`falla-inversa`) lleva la alternativa «Cabalgamiento», que es el nombre de la muestra `cabalgamiento`. Cuando alguien les busque foto, `validar_lote.py` las rechazará por nombre repetido. Está bien que las rechace, pero su `nota_verificacion` no lo avisa y el que busque la foto no lo sabrá hasta el final.

**Arreglo:** quitar «Cabalgamiento» de las alternativas de `falla-inversa` (un cabalgamiento es un tipo de falla inversa, pero ya es otra muestra). Para `didymograptus`, decir en la nota que hay que quitar «Didymograptus» de las alternativas de `didymograptus-murchisoni` o añadir el par a `BLANCA`. Lo decide quien conozca el temario.

**Comprobar:** un lote con las dos tarjetas de pendientes y una foto cualquiera ya acreditada no da FALLO por nombre en `validar_lote.py`.

---

## Lo que no se ha revisado

- Si la foto de iNaturalist 502698929 es de verdad *Psammodromus algirus*, como dice `20d7385`. La API no deja filtrar por `photo_id` (lo ignora y devuelve observaciones cualquiera) y la página da 403. Tampoco se ha comprobado cuál de las dos fotos de cada par era la buena en los otros 6 pares: se ha comprobado que ya no hay fotos compartidas, no el criterio científico.
- `test_session.py` y `test_nuevos.py` se han leído por su estructura (N4), no cada comprobación una a una.
- `claude/visus-datos/` y el resto de `claude/*.md`, salvo `visu-pruebas.md`.
- `depurar_foto.py --commons` (necesita red). No se ha medido con Lighthouse ni en un móvil real.

VEREDICTO: APROBADO

# VISU BIOLOGÍA Y GEOLOGÍA · Paquete (sitio estático)

Adaptación estática de «VISU ROCAS Y MINERALES» para GitHub Pages.

**Web publicada:** https://davidfvaquero.github.io/visu-biologia-geologia/
**Repositorio:** https://github.com/davidfvaquero/visu-biologia-geologia (público)

Pages sirve la rama `gh-pages`, que solo contiene la app: `index.html`, `deck.js`, `creditos.json`, `fonts.css`, `fonts/` (las tipografías autoalojadas), `img/` (solo las fotos que usa el deck), `revision/` y `.nojekyll`.
Ojo: el repositorio es **público**, así que la rama `main` la ve cualquiera aunque no salga en Pages. Por eso los PDF de exámenes **no están en el repositorio**: viven fuera, en `/home/homelab/visu-docs-local/` (por eso `*.pdf` está en `.gitignore`).

## Qué hay en el proyecto

- `index.html`: la app (una sola página; carga Google Fonts).
- `deck.js`: las muestras. Cada una tiene `id`, `tipo`, foto(s) (`imagen` o `imagenes`), `nombre`, `alternativas`, 2 pistas (`pistas`), la ficha de 6 líneas (`info`) y, opcionales, `prioridad`, `comunidades`, `reino`, `grupo`, `orden`, `cientifico`.
- `img/<id>.webp`: las fotos depuradas, con fondo transparente. Varias fotos por muestra: `<id>-1.webp`, `<id>-2.webp`…
- `creditos.json`: crédito de cada foto, por nombre de fichero sin `.webp`: `{ "<id>-1": { "autor": "…", "licencia": "…", "enlace": "…" } }`. Las fotos sin entrada no muestran crédito.
- `revision/`: página para revisar las muestras (se publica también).
- `herramientas/`: validación y montaje de lotes, y las pruebas automáticas (`herramientas/pruebas/`).
- `claude/`: documentación del proyecto. No se publica.

## Cómo añadir muestras

1. Preparar el lote con el formato de `claude/visu-formato-lote.md`.
2. Comprobar el lote: `python3 herramientas/validar_lote.py <lote>` (debe decir «RESULTADO: lote correcto»).
3. Montar el lote en `deck.js` y `img/`: `python3 herramientas/montar_deck.py <lote>`.
4. Pasar las pruebas: `claude/visu-pruebas.md` (`revisar_pistas.py`, `test_session.py`, `shot_carta.py <id>`).
5. Mirar las fotos antes de publicar (no deben quedar restos del recorte ni nada que no sea la muestra).
6. Publicar (ver abajo).

No hace falta tocar `index.html` ni los scripts de prueba para añadir muestras: todo sale de `deck.js`.

## Cómo publicar un cambio

Los archivos de la app se copian a una copia de `gh-pages` y se suben a esa rama:

```bash
git clone --branch gh-pages https://github.com/davidfvaquero/visu-biologia-geologia.git /tmp/publicar-visu
python3 herramientas/publicar.py /tmp/publicar-visu
cd /tmp/publicar-visu && git add -A && git commit -m "Lote: <descripción>" && git push origin gh-pages
```

`herramientas/publicar.py` copia `index.html`, `deck.js`, `creditos.json`, `fonts.css`, `fonts/`, `revision/` y **solo** las fotos que usa `deck.js` (no copia `img/dudosas/` ni las fotos que ningún deck referencia), y **borra del clon** las fotos que el deck ya no usa. Antes de copiar comprueba que el clon esté en la rama `gh-pages` y que `creditos.json` sea JSON válido; al final pasa `guardia_publicadas.py --sin-red` y no publica si falla (salvo con `--retirada-decidida`). No hace commit ni push: eso va a mano en el clon, como arriba. Si falta alguna foto, la lista y termina con error (no publica a medias).

Después, `gh run list` o `gh api repos/davidfvaquero/visu-biologia-geologia/pages` debe dar `built`. Luego comprobar la URL con el navegador en móvil. Borrar la copia temporal cuando termine.

## Estadísticas

Las estadísticas se guardan **solo en este navegador** (localStorage, clave `visu-machine:estadisticas:v1`). En «Mis estadísticas» están los botones **Exportar estadísticas** e **Importar estadísticas** para pasarlas entre el móvil y el ordenador. Al importar se unen muestra a muestra, quedándose con el dato más reciente.

## Conectar un backend en el futuro

Todo el guardado pasa por un único módulo de la app, `Almacen` (funciones `cargar()` y `guardar()`, en `index.html`). Para una cuenta o una base de datos basta con:

1. Cambiar `Almacen.cargar()` y `Almacen.guardar()` para leer y escribir en el servidor.
2. Al recibir datos remotos: `est = fusionar(est, sanear(remoto))` y `Almacen.guardar(est)`.

No hay que tocar el resto de la app. Detalles en `claude/app-estadisticas-modulo.md`.

## Ver en local

```bash
python3 -m http.server 8000
# abrir http://localhost:8000/index.html
```

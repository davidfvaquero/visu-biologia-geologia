# Módulo de guardado y crédito de las fotos

Dos piezas de la app «VISU BIOLOGÍA Y GEOLOGÍA» que conviene tener aisladas.

## 1. El módulo de guardado (`Almacen`)

En `index.html`, todo el guardado de estadísticas pasa por un único objeto, `Almacen`, con dos funciones:

- `Almacen.cargar()`: devuelve el estado guardado (o uno vacío). Hoy lee `localStorage`.
- `Almacen.guardar(estado)`: guarda el estado. Hoy escribe `localStorage`.

La clave y la estructura son **las de la app original y no se cambian**:

- Clave: `visu-machine:estadisticas:v1`.
- Estado: `{ v: 1, reinicio: <ms>, muestras: { <id>: { nivel, vistas, primera, luego, falladas, t } } }`.

Junto al módulo viven las funciones puras `vacio()`, `sanear()`, `canon()` y `fusionar()`. `fusionar(a, b)` une dos estados **por muestra, ganando el dato más reciente** (`t` mayor); el `reinicio` descarta lo anterior a él. Es la misma fusión que se usa al importar.

**Para conectar una cuenta o un backend en el futuro** basta con:

1. Cambiar `cargar()`/`guardar()` de `Almacen` para leer/escribir en el backend.
2. Al llegar datos remotos, `est = fusionar(est, sanear(remoto))` y `Almacen.guardar(est)`.

No hay que tocar el resto de la app (sesión, fichas, estadísticas, colección). La app original hacía esto con `window.claude` (db + user de claude.ai); esa dependencia se quitó.

## 2. Exportar / importar estadísticas

Botones en «Mis estadísticas»:

- **Exportar estadísticas**: saca el estado completo en JSON (`canon(est)`), en un cuadro para copiar y en un enlace de descarga (`estadisticas-visu.json`).
- **Importar estadísticas**: acepta el código pegado o el fichero JSON; aplica la **misma fusión** (`fusionar`) y vuelve a pintar. Reimportar el mismo fichero no cambia nada. Un texto inválido avisa y no toca los datos.

Sirve para pasar las estadísticas entre el móvil y el ordenador mientras no hay cuenta.

## 3. Crédito de las fotos (`creditos.json`)

Fichero en la raíz: `{ "<id>": { "autor": "…", "licencia": "…", "enlace": "…" } }`. La app lo carga al arrancar y lo muestra en la ficha (en el test y en la colección) como `Foto: <autor> · <licencia>`, con el autor enlazado a `enlace`. Si una muestra no está en el fichero, no se muestra nada (las 67 actuales no tienen crédito todavía y no rompen nada). También se acepta un texto plano en lugar del objeto.

# Depurar las fotos del visu

Procedimiento para convertir una foto descargada en una **foto final** lista para la app: webp con fondo transparente, ~800 px de lado mayor y ~80 KB, más su crédito en `creditos.json`. No se guarda el original descargado.

Lo acompaña el script `herramientas/depurar_foto.py`. Con este documento y el script, cualquier chat nuevo puede repetir el proceso sin más contexto (ver también `claude/app-identifica-la-muestra.md`, apartado «Añadir una muestra nueva», y `claude/encargo.md`, apartado 4).

## 0. Antes de nada: montar el entorno

Hacen falta tres paquetes (una vez por máquina o por chat):

```bash
pip install --break-system-packages Pillow numpy rembg
```

- `Pillow`: leer, recortar, redimensionar y guardar webp.
- `numpy`: cuentas de píxeles en el script.
- `rembg` (trae `onnxruntime`): quitar el fondo de la muestra. La primera vez descarga el modelo `u2net` (~176 MB) a `~/.rembg/`; después va en menos de un segundo por foto.

Si la máquina no tiene salida a internet, no se puede depurar: avisar a David.

## 1. Fuentes permitidas y licencias

Solo se usan fotos cuya licencia permita reutilizar y modificar **acreditando al autor**.

| Fuente | Cómo buscar | Licencias que valen | No valen |
| --- | --- | --- | --- |
| **Wikimedia Commons** | `commons.wikimedia.org` (API con `Special:FilePath` y `action=query`) | CC0, CC BY, CC BY-SA, dominio público | CC BY-NC, CC BY-ND, «fair use» |
| **iNaturalist** | API `api.inaturalist.org/v1/observations?taxon_name=…&photo_license=cc-by` | CC0, CC BY (`photo_license=cc0` o `cc-by`) | `cc-by-nc`, `cc-by-nd`, «all rights reserved» |
| **GBIF** | API `api.gbif.org` (multimedia de cada especie) | las que traiga cada foto (casi siempre vienen de Commons/iNat): **comprobar la licencia en el origen** | las NC/ND |
| **NASA / ESA / ESO** | `images.nasa.gov`, `esahubble.org`, `eso.org` | dominio público (NASA), CC BY 4.0 (ESA/ESO) | — |
| **precege.com** | exámenes prácticos de las comunidades | — (es un recopilatorio de exámenes) | usarlo **solo** para ver enunciados, **no** como fuente de fotos |

**Regla**: en `creditos.json` se apunta siempre el **autor y la licencia exactos** que figuran en la página de origen, y el enlace a esa página. Si una foto no deja clara su licencia, no se usa.

Para Wikimedia Commons, el script rellena los créditos solo con `--commons "File:..."`
(menos el nombre del fichero, todo lo demás es automático).

## 2. El script `herramientas/depurar_foto.py`

```bash
# Mineral, roca o fósil (foto de espécimen): se quita el fondo → transparente
python3 herramientas/depurar_foto.py fluorita --commons "File:Fluorite-Quartz-209867.jpg"

# Cualquier enlace, con los créditos a mano
python3 herramientas/depurar_foto.py <id> --url <enlace-a-la-imagen> \
    --autor "Nombre Apellido" --licencia "CC BY-SA 4.0" --enlace <página-de-origen>

# Ser vivo en su ambiente (ave, planta, insecto…): se conserva el fondo
python3 herramientas/depurar_foto.py papilio-machaon --url <enlace> \
    --autor "F. Pudovikov" --licencia "CC BY" --enlace <página> --modo recorte

# Desde un fichero local (foto de Rubén)
python3 herramientas/depurar_foto.py pizarra --archivo ~/pizarra.png --autor "Rubén" --licencia "propia"

# Comprobar que el script funciona en esta máquina, sin red
python3 herramientas/depurar_foto.py --autotest
```

Opciones útiles:

- `--modo sin_fondo` (por defecto): recorta el fondo de la muestra y lo deja transparente. Para minerales, rocas, fósiles, cortes y objetos.
- `--modo recorte`: **conserva el fondo** y solo encuadra y reduce. Para seres vivos en su ambiente (encargo, apartado 4).
- `--recorte x1,y1,x2,y2`: recorta antes de nada. En fracciones (`0,0,1,0.5` = mitad de arriba) o en píxeles.
- `--lado 800` y `--kb 80`: tamaño y peso objetivo (lo normal es no tocarlos).
- `--app <carpeta>`: carpeta de la app (la que tiene `img/` y `creditos.json`). Por defecto, la raíz del proyecto.
- `--forzar`: permite pisar un `img/<id>.webp` que ya está publicado en `gh-pages`. Sin él el script se niega: lo normal es usar un nombre nuevo (`-2`, `-3`…).
- `--vista`: escribe además `<id>.vista.png` (la foto sobre fondo blanco) para revisarla a ojo. **Se borra al terminar la revisión.**

`--autor` y `--licencia` son **obligatorios** (con `--commons` los rellena el script) y se rechazan los valores de relleno «desconocido» y «ver enlace»: si la página de origen no deja clara la autoría o la licencia, la foto no se usa. Los créditos se apuntan con bloqueo (`creditos.json.lock`) y escritura atómica (`creditos.json.tmp` + `os.replace`), porque varios chats pueden escribir `creditos.json` a la vez; el fichero se guarda tal cual venía, sin reordenar, para que el diff sea solo la línea nueva.

Salida: `img/<id>.webp` y una línea nueva en `creditos.json`:

```json
"fluorita": {
  "autor": "Robert M. Lavinsky",
  "licencia": "CC BY-SA 3.0",
  "enlace": "https://commons.wikimedia.org/wiki/File:Fluorite-Quartz-54392.jpg",
  "url": "https://commons.wikimedia.org/wiki/File:Fluorite-Quartz-54392.jpg"
}
```

La app lee `autor`, `licencia` y `enlace` (así lo hace `index.html`: pinta «Foto: autor · licencia» con el autor enlazado a `enlace`). Se repite el mismo valor en `url` por comodidad y compatibilidad. Si una muestra no está en el fichero, la ficha no muestra crédito y no rompe nada.

El **id** es el de la muestra en `deck.js`: sin tildes ni espacios, en minúsculas (`lince-iberico`, `papilio-machaon`). El script lo normaliza.

## 3. Procedimiento, paso a paso

1. **Elegir la muestra** en la lista aprobada y su `id`.
2. **Buscar la foto** en una fuente permitida (apartado 1). **Comprobar la licencia** en la página de origen. Buscar una foto **de al menos ~1000 px** de lado, con la muestra entera, enfocada y con buen contraste.
3. **Mirar la foto antes de tocarla**: ¿hay moneda, regla, rótulo, marca de agua o dedos? (ver apartado 4).
   - Si el estorbo está **en un borde**, recortarlo: `--recorte`.
   - Si **tapa la muestra**, usar el método del parche (apartado 5) y comparar a mano; si no queda limpio, **descartar** y buscar otra.
4. **Depurar** con el script (apartado 2), con el modo que toque.
5. **Revisar la foto final a ojo** (apartado 6). Si algo no cuadra, corregir o descartar.
6. **Añadir la muestra** a `deck.js` (ver `claude/app-identifica-la-muestra.md`, «Añadir una muestra nueva»): tipo, nombre, alternativas, 2 pistas y la ficha de 6 líneas.
7. **No guardar el original**: el script ya trabaja sobre un temporal que borra. Si se descargó a mano, borrarlo también.
8. Apuntar la muestra en su lista (`claude/visu-total-muestras-….md`) si el lote lo pide.

## 4. Criterios de descarte (lo que nunca puede quedar en la foto final)

En la foto final **solo aparece la muestra**. Si no se puede dejar así, la foto **se descarta** y se busca otra. No se deja nada de esto:

- monedas, reglas o cualquier objeto de escala;
- rótulos, carteles, etiquetas de museo, texto de la propia foto;
- marcas de agua (incluidas las de «©» o de bancos de imágenes);
- dedos, manos, pinzas o reflejos de quien fotografió;
- fondo que no se ha quitado bien (restos, sombras duras, «halo» alrededor);
- otras muestras u objetos de fondo que distraigan;
- la muestra cortada por un borde, o comida por el quitafondos.

Un estorbo **en un borde** se resuelve recortando (`--recorte`); un estorbo **encima de la muestra** se resuelve con el parche (apartado 5) y, si no queda limpio, se descarta.

## 5. Quitar una moneda o una marca encima de la muestra (método del parche)

Cuando el estorbo tapa parte de la muestra, se tapa con un **trozo de la misma muestra** sacado de otra zona de textura parecida (no inpainting, que deja mancha borrosa). El método exacto, con su código, está en `claude/app-identifica-la-muestra.md`, apartado «Borrar una moneda o una marca encima de la muestra».

Pasos:

1. Se trabaja **sobre una copia** (nunca sobre el original; el resultado va a un temporal, `/tmp`).
2. Se copia ese bloque de código, se ajustan la elipse de la moneda (`cx, cy, ax, ay`) y el desplazamiento al parche (`dx, dy`).
3. Se compara a mano el original y el retocado, ampliados; si queda mancha o borde, se ajustan los parámetros o se descarta.
4. Solo entonces se depura la copia retocada con el script, y se revisa como cualquier otra.

## 6. Comprobación visual (antes de dar una foto por buena)

Con `--vista` se genera `<id>.vista.png` (la foto sobre blanco). Mirarla y comprobar:

- el fondo es **transparente/liso** y **uniforme** (sin restos ni halo) en las fotos de espécimen;
- la muestra está **entera**, con un **margen** parecido por los cuatro lados;
- no queda ningún elemento del apartado 4;
- la muestra se **reconoce bien** (no oscura, no desenfocada, no diminuta);
- en las de ser vivo en su ambiente, el ser vivo **se ve claro** aunque se conserve el fondo.

Además, el propio script informa del tamaño final. Se busca **~800 px** de lado mayor y **~80 KB** (por el presupuesto de tamaño, apartado 7). El `.vista.png` **se borra** al terminar.

Comparar con las fotos ya buenas de `base/img/*.webp` cuando haya dudas de estilo.

## 7. Tamaño y presupuesto

- Cada foto final: **~800 px** de lado mayor y **~80 KB**.
- 1500 fotos a ~80 KB ≈ **120 MB** de fotos; el repo con 1500 muestras debe quedar **por debajo de ~300 MB**.
- **No se guardan originales** descargados: basta su enlace. Así el repo no engorda.
- El script ya baja la calidad del webp justo hasta colar en el tope de KB, así que la foto queda en el mayor detalle posible por debajo del presupuesto.

Al depurar muchas fotos seguidas de **Wikimedia Commons**, hacerlo **despacio** (unas pocas por minuto): si se piden demasiadas de golpe, Commons responde **429 «Too many requests»**. El script reintenta con espera, pero si aun así falla, parar un rato y seguir luego.

## 8. Ejemplos ya hechos (prueba de extremo a extremo)

Se probó con tres fotos reales; quedan en `img/` con su crédito:

| id | Fuente / licencia | Modo | Resultado |
| --- | --- | --- | --- |
| `fluorita` | Commons · CC BY-SA 3.0 (Robert M. Lavinsky) | `sin_fondo` | 419×454 px, 45 KB, fondo quitado |
| `nebulosa-orion` | NASA/JPL · dominio público | `recorte` | 800×674 px, 71 KB |
| `papilio-machaon` | iNaturalist · CC BY (Fyodor Pudovikov) | `recorte` | 668×542 px, 71 KB |

Las tres se revisaron a ojo sobre fondo blanco: fondo limpio (la fluorita con el especimen recortado) y sin texto, marca de agua ni estorbo. El `--autotest` del script (imagen sintética, sin red) también pasa: webp con alfa 0–255, ≤800 px, ≤80 KB y crédito correcto.

## 9. Seguir en otro chat

Con este documento y `herramientas/depurar_foto.py` basta. Para cada foto nueva: elegir id, buscar en una fuente permitida, comprobar licencia, mirar que no haya estorbo, depurar con el script, revisar el `.vista.png`, borrarlo y seguir. Los créditos van solos a `creditos.json`; la ficha y las pistas, en `deck.js`, según `claude/app-identifica-la-muestra.md`.

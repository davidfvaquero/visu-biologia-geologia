Aplica la skill ponytail (solucion minima) y responde en estilo caveman. (Los datos y documentos del proyecto van en espanol normal, no caveman.)
Proyecto: /home/homelab/visu-biologia-geologia/ . Lee antes: `claude/encargo.md` (manda), `claude/visu-formato-lote.md` (formato exacto del fragmento y de las fotos), `claude/visu-depurar-foto.md`, `claude/visu-total-lista.md`, `claude/pendientes-foto.md`, y el informe de errores del lote 1 en `claude/verificacion-fotos-lote1-haiku.md` (los fallos de fotos de ese lote no se deben repetir).
Estado: la app esta publicada con {PUB} muestras (67 originales + {LOTES_PREV}). El LOTE {N} son ~100 muestras: primero las que sigan en `lotes/pendientes-foto/*.json` (ya con ficha y pistas) y despues las de prioridad B de `claude/visu-total-lista.md` con mayor columna "Veces" que NO esten ya en `deck.js`, ni en `lotes/*/*.json` (comprueba tambien SINONIMOS: p. ej. Hyla arborea = Hyla molleri); si un grupo se queda sin B suficientes, completa con prioridad C de ese grupo. Fragmentos nuevos en `lotes/{RANGO}/<grupo>.json`. NO editar `deck.js` ni `index.html` (lo integra otra tarjeta). Las 67 originales y las del lote 1 no se tocan.
## Reglas de fotos (aprendidas en el lote 1: haiku/luna descartaron 26 de 170 fotos)
- 2-3 fotos por muestra, de la ESPECIE/ROCA/MINERAL correcta (comprueba el nombre del archivo y la descripcion en Commons/iNaturalist; si dudas de la especie, no la uses). Licencia: CC0, CC BY, CC BY-SA, dominio publico, NASA/ESA/ESO.
- Solo la muestra: SIN rotulos, texto, escalas con numeros, marcas de agua, logos, monedas, reglas, manos/dedos, bordes de papel/mesa/vitrina/acuario, collage de varias piezas ni foto de una foto.
- NO valen dibujos, grabados, ilustraciones, taxidermia, craneos (si piden animal entero), ni fotos donde el animal/planta es diminuto o no se reconoce.
- Resolucion: ~800 px de lado mayor (webp ~80 KB). Minimo 700 px; si el original solo tiene <700 px, usa otra foto.
- Seres vivos: CONSERVAN su fondo natural (NO recortar el sujeto ni fondo transparente/negro). Rocas y minerales: recorte limpio sin restos de fondo (sin lineas finas sueltas).
- Dos fotos de una misma muestra no deben ser casi iguales (misma toma).
- Histologia/microscopia: recorta barras de escala con texto, flechas, anotaciones y logos; si no se puede, otra foto.
- Si no consigues 1 foto limpia y segura, la muestra NO entra en el lote: dejala en `lotes/pendientes-foto/` con el motivo en `claude/pendientes-foto.md`. Mejor menos muestras que fotos dudosas.
## Fichas y pistas
Ficha de 6 lineas segun su tipo (rotulos del encargo, apartado 5), datos comprobados en fuente fiable; si dos fuentes discrepan, redacta solo lo que ambas aceptan (no afirmes lo disputado). Distribucion/rango: usa Flora Iberica, Anthos, GBIF, IUCN, Atlas de Aves/Anfibios/Reptiles de Espana segun el caso. 2 pistas (<=120 caracteres, sin nombre cientifico ni comun ni palabras de su familia). Seres vivos: genero Mayuscula, especie minuscula; nombres cambiados taxonomicamente: id con el nombre actual, el antiguo como alternativa y una linea que lo aclare.
## Resto
Corre `herramientas/validar_lote.py {RANGO}` sobre lo tuyo hasta que pase. Apunta cada muestra en `claude/visu-total-muestras-{RANGO}.md` (lee el archivo justo antes de escribir, otros workers escriben en paralelo: anade al final). Creditos en `creditos.json` (lee y fusiona; no pises entradas de otros). Commits solo con la cuenta davidfvaquero y sin Co-authored-by; fusiona con git pull --rebase si hace falta. Temporales en /tmp/cc-<id> y borrarlos. Un solo ciclo de reparacion: si la verificacion encuentra fallos, el implementador los arregla UNA vez; si vuelve a fallar, el orquestador decide. Perfiles validos: gratis, terra, deepseek (escriben); luna, sol, haiku (verifican). Verificadores distintos del implementador.

## Fotos dudosas (regla de David)
Si una foto es DUDOSA (no claramente mala), muevela a `img/dudosas/` y anade {"foto":"<id-foto>","motivo":"frase corta en espanol llano"} a `claude/fotos-dudosas.json` (lee y fusiona): aparece sola en la pagina de progreso para que David/Ruben decidan. Las claramente malas se borran.
## Aprendido en el lote 2
Trabaja SOLO sobre los ids de tu bloque; antes de escribir comprueba que el id no existe en `deck.js`, `lotes/*/*.json` ni `lotes/pendientes-foto/`. Si dos fuentes discrepan, no afirmes lo disputado. Un nombre cientifico cambiado: id con el nombre actual, el antiguo como alternativa.

## Aprendido en lotes anteriores
- Hojas de contactos de <=8 fotos y comprobacion a tamano completo de las dudosas. Si tu visor no devuelve la imagen, repite con hojas mas pequenas; no suposiciones.
- Antes de redactar, busca sinonimos del nombre en `deck.js`, `lotes/*/*.json` y `claude/visu-total-lista.md` (duplicados por nombre antiguo/actual).

## Trabajo en equipo y bloqueos (leer antes de empezar)
- NO descompongas ni subdividas esta tarjeta: el cupo es el de arriba (~100 muestras en total para TODO el lote, repartidas por grupos; tu grupo son las cantidades indicadas). Si dudas del cupo, manda el de esta tarjeta.
- Otras tarjetas del lote escriben en la misma carpeta y `creditos.json`, `claude/visu-total-muestras-*.md` e `img/` pueden mostrar cambios que no son tuyos: es NORMAL, no bloquees por eso. Haz `git add` solo de TUS rutas (lotes/<rango>/<tu grupo>.json, tus fotos); para `creditos.json` y el `.md` de muestras anade tus entradas (lee el archivo justo antes) y haz commit incluyendo lo que haya: no revertir ni descartar lo ajeno.
- Puedes ejecutar python3 y scripts sin pedir permiso. Un bloqueo needs_input solo si es IMPOSIBLE continuar.
- Puede haber OTRO lote en verificacion o publicacion a la vez que el tuyo: no toques fragmentos de otras carpetas de lotes/ ni deck.js; solo lotes/{RANGO}/ y tus fotos.

- Tras montar el deck, NO ejecutes validar_lote.py sobre ese lote: dara "el id ya esta en deck.js" en todas las fichas y es esperado (valida ANTES de montar). Despues del montaje comprueba solo el recuento del deck y que lo ya publicado no cambio.

## Guardia de lo ya publicado (obligatoria al terminar cualquier tarjeta que toque img/ o creditos.json)
- NUNCA guardes una foto con el nombre de una ya publicada (p. ej. `nepa-cinerea-1.webp`) ni cambies su credito. Si una muestra publicada necesita otra foto, usa un nombre nuevo (-2, -3...).
- Antes de completar tu tarjeta ejecuta `python3 herramientas/guardia_publicadas.py`. Si imprime fotos o creditos PUBLICADOS cambiados que no has cambiado a proposito, ejecuta `python3 herramientas/guardia_publicadas.py --arreglar` (restaura solo eso) y vuelve a comprobar.

# Muestras del lote 1401-1500 (bloque de gratis: Histología y Microorganismos)

## Publicadas en lotes/1401-1500/Histologia.json
- `tecidos-vasculares` — Tejidos vasculares vegetales — Histología — prioridad B — Galicia — 2 fotos (Tilia y Cucurbita, Berkshire Community College, CC0).
- `tricomas-de` — Tricomas de Olea europaea — Histología — prioridad B — Galicia — 1 foto (hoja con tricomas glandulares, Thisisunmesh, CC BY 4.0).

## No publicadas este lote (falta de foto limpia y segura)
- **Histología**: el resto de filas B/C libres no tiene una micrografía limpia ≥700 px sin rótulos, barras de escala ni flechas en Commons. Se dejan fuera (mejor menos muestras que fotos dudosas). Ninguna se añade a `lotes/pendientes-foto/` porque no tienen ficha ni pistas escritas.
- **Microorganismos**: las filas B (escherichia-coli, giardia-sp, etc.) ya están publicadas en lotes anteriores; las filas C (citrobacter, enterobacter, klebsiella, morganella, proteus, providencia, salmonella, serratia, shigella, yersinia) no tienen placa de cultivo limpia sin rotulador/guante/banco, ni micrografía usable. `serratia-marcescens` sigue en `lotes/pendientes-foto/Microorganismos.json` sin foto válida. No entra ninguna muestra de Microorganismos este lote.

## Fotos
Todas en `img/`, ~800 px de lado mayor y ≤90 KB, con crédito individual en `creditos.json`.
`python3 herramientas/validar_lote.py 1401-1500` da «RESULTADO: lote correcto».

## Lote 15 · Plantas, hongos y líquenes (t_71a537fd, gratis)

**2 muestras y 4 fotos** en `lotes/1401-1500/Plantas.json`: Plantas 2, Hongos y líquenes 0.

| id | Grupo | Prioridad | Fotos | Origen de la foto |
| --- | --- | --- | --- | --- |
| petrosedum-rupestre | Plantas | C | 2 | Commons: File:Sedum rupestre Kiev2.jpg (CC0, Аимаина хикари) + File:Petrosedum rupestre kz03.jpg (CC BY-SA 4.0, Krzysztof Ziarnek, Kenraiz) |
| laminaria-hyperborea | Plantas | C | 2 | Commons: File:Forêt sous-marine à Molène (Ifremer 00675-78700 - 31610).jpg (CC BY 4.0, Xavier Caisey) + File:Laminaria hyperborea.jpg (CC BY-SA 3.0, Sergey S. Dukachev) |

- Las filas B y C libres de Plantas y de Hongos y líquenes en `claude/visu-total-lista.md` se revisaron una a una; las que quedaban sin foto limpia y segura se dejaron fuera aplicando la regla "mejor menos muestras que fotos dudosas". Por eso entran 2 plantas y 0 hongos/liquenes en vez de las 14 y 4 aproximadas.
- Sinónimos comprobados contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/`: `Petrosedum rupestre` (antes *Sedum reflexum* / *Sedum rupestre*) y `Laminaria hyperborea` sin cambio taxonómico. Ningún id duplicado.
- Todas las fotos se depuraron a ~800 px de lado mayor y ≤80 KB, modo `recorte` (se conserva el fondo natural), con crédito individual en `creditos.json`. Las vistas `.vista.png` se borraron tras la revisión. Ninguna foto pasó a `img/dudosas/`.

## Lote 15 · Invertebrados (tarjeta t_a01beae7, perfil gratis)

Cupo de la tarjeta: Insectos 10, Otros artrópodos 4, Moluscos 6, Otros invertebrados 4 (~24). Se entregan **24 muestras y 48 fotos**.

`lotes/pendientes-foto/Moluscos.json` contenía `musculus-niger` (B, con ficha y pistas ya escritas, sin foto); se ha publicado aquí con dos fotos nuevas. Los demás pendientes-foto de estos grupos estaban vacíos. El resto se recorrió por filas B y luego C de `claude/visu-total-lista.md` con mayor "Veces" libres, comprobando sinónimos contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/`.

Todos los ids son nuevos (no están en `deck.js`, `lotes/*/*.json` ni `lotes/pendientes-foto/`, salvo `musculus-niger` que venía de pendientes-foto). Fotos de Wikimedia Commons (CC0, CC BY, CC BY-SA, dominio público), depuradas con `herramientas/depurar_foto.py` (modo recorte para seres vivos con fondo natural; modo sin_fondo para conchas de molusco), ~700-800 px de lado mayor y ≤90 KB, con crédito individual en `creditos.json`.

| id | tipo | nombre | prioridad | grupo | fotos |
|----|------|--------|-----------|-------|-------|
| apismellifera | animal | Apis mellifera | C | Insectos | 2 |
| carabus-arvensis | animal | Carabus arvensis | C | Insectos | 2 |
| dytsicus-marginalis | animal | Dytiscus marginalis | C | Insectos | 2 |
| gonopteryx-rhamni | animal | Gonepteryx rhamni | C | Insectos | 2 |
| lucanuscervus | animal | Lucanus cervus | C | Insectos | 2 |
| manjola-jurtina | animal | Maniola jurtina | C | Insectos | 2 |
| vespula-germanica | animal | Vespula germanica | C | Insectos | 2 |
| aphantopus-hyperantus | animal | Aphantopus hyperantus | C | Insectos | 2 |
| coenonympha-hero | animal | Coenonympha hero | C | Insectos | 2 |
| bombus-lapidarius | animal | Bombus lapidarius | C | Insectos | 2 |
| carcinus-aesturii | animal | Carcinus aestuarii | C | Otros artrópodos | 2 |
| eurynome-aspera | animal | Eurynome aspera | C | Otros artrópodos | 2 |
| balanus-perforatus | animal | Balanus perforatus | C | Otros artrópodos | 2 |
| liocarcinus-depurator | animal | Liocarcinus depurator | C | Otros artrópodos | 2 |
| glycimeris-glycimeris | animal | Glycymeris glycymeris | C | Moluscos | 2 |
| musculus-niger | animal | Musculus niger | B | Moluscos | 2 |
| ptaria-hirundo | animal | Pteria hirundo | C | Moluscos | 2 |
| tellina-donacina | animal | Tellina donacina | C | Moluscos | 2 |
| tellina-fabula | animal | Tellina fabula | C | Moluscos | 2 |
| chlamys-varius | animal | Chlamys varia | C | Moluscos | 2 |
| spirastrella-cunctatrix | animal | Spirastrella cunctatrix | C | Otros invertebrados | 2 |
| aplysina-aerophoba | animal | Aplysina aerophoba | C | Otros invertebrados | 2 |
| phallusia-mammillata | animal | Phallusia mammillata | C | Otros invertebrados | 2 |
| styela-plicata | animal | Styela plicata | C | Otros invertebrados | 2 |

Fichas de 6 líneas según el tipo `animal` (Clasificación · Rasgos · Hábitat · Biología · Diferencias · Curiosidad o protección), 2 pistas de ≤120 caracteres sin el nombre ni palabras de su familia, y género con mayúscula / especie con minúscula.

`python3 herramientas/validar_lote.py 1401-1500` da «RESULTADO: lote correcto».

## Lote 15 · Geología, espacio y fósiles (tarjeta t_2baf51d5, perfil gratis)

**24 muestras y 46 fotos** en `lotes/1401-1500/`:
- Minerales 6 (12 fotos)
- Rocas 6 (12 fotos)
- Fósiles 4 (8 fotos)
- Estructuras geológicas y geomorfología 6 (12 fotos)
- Espacio 2 (2 fotos — una por muestra, no se consiguió segunda toma limpia)

| id | Grupo | Prioridad | Fotos |
|----|-------|-----------|-------|
| cuarzo-con | Minerales | B | 2 |
| espato-de | Minerales | B | 2 |
| quiastolita | Minerales | B | 2 |
| yeso-rosa | Minerales | B | 2 |
| aragonito-en | Minerales | B | 2 |
| marcasita-cresta | Minerales | B | 2 |
| basalto-con | Rocas | B | 2 |
| areisca-pedra | Rocas | B | 2 |
| dunite | Rocas | C | 2 |
| greenschist | Rocas | C | 2 |
| gneis-neis | Rocas | B | 2 |
| dolerita | Rocas | B | 2 |
| rhynchonella-sp | Fósiles | B | 2 |
| dalmanites-sociales | Fósiles | B | 2 |
| annularia | Fósiles | B | 2 |
| didymograptus | Fósiles | B | 2 |
| disyunion-columnar | Estructuras y relieve | B | 2 |
| chimeneas-de | Estructuras y relieve | B | 2 |
| flysch-plataforma | Estructuras y relieve | B | 2 |
| valle-en | Estructuras y relieve | B | 2 |
| presa-de | Estructuras y relieve | B | 2 |
| filon-de | Estructuras y relieve | B | 2 |
| cinturon-kuiper | Espacio | C | 1 |
| makemake | Espacio | C | 1 |

Todas las fotos de Wikimedia Commons (CC0, CC BY, CC BY-SA, dominio público), depuradas con `herramientas/depurar_foto.py` (modo `sin_fondo` para rocas, minerales y fósiles), ~800 px de lado mayor y ≤80 KB, con crédito individual en `creditos.json`. Las vistas `.vista.png` se borraron tras la revisión. Ninguna foto pasó a `img/dudosas/`.

Fichas de 6 líneas según el tipo (mineral: Clase y fórmula · Cristales · Propiedades · Diferencias · Génesis · Usos y yacimientos; roca: Tipo · Composición · Textura · Origen · Diferencias · Usos y afloramientos; fósil: Grupo · Edad · Rasgos · Diferencias · Vida y ambiente · Interés; estructura-geológica: Tipo · Cómo se forma · Rasgos para reconocerla · Diferencias · Ejemplo en España · Interés; espacio: Tipo de objeto · Distancia y tamaño · Rasgos en la imagen · Diferencias · Origen y evolución · Curiosidad). 2 pistas de ≤120 caracteres sin el nombre ni palabras de su familia.

`python3 herramientas/validar_lote.py 1401-1500` da «RESULTADO: lote correcto».

Sinónimos comprobados contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/`: ningún id duplicado. `greenschist` sustituye a `conglomerado` (ya en `deck.js`).


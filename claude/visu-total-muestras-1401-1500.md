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

# Reparación factual y de colisiones — lote 2: vertebrados e histología

Alcance: los 14 IDs marcados ERROR en `claude/verificacion-lote2-vertebrados-histologia-luna.md` y el comentario 106 de la tarjeta padre. No se tocaron otras fichas ni fotos. Commit único de reparación, cuenta davidfvaquero.

## Cambios por fila

| ID | Cambio aplicado | Fuente consultada |
|---|---|---|
| `trachinus-draco` | Línea 2: máximo de 30 cm → 53 cm y 1,9 kg (habitual ~25 cm). Línea 3: profundidad «hasta unos 100 m» → 1–150 m (habitual 1–30 m). | FishBase, *Trachinus draco*: https://www.fishbase.se/summary/1363 |
| `belone-belone` | Línea 2: «hasta unos 90 cm» → «hasta ~1 m (máximo registrado 104 cm; habitual 45 cm)». | FishBase, *Belone belone*: https://www.fishbase.se/summary/47 |
| `solea-solea` | Línea 2: máximo de 60 cm → ~70 cm (habitual 15–45 cm). | FAO, *Solea solea*: https://www.fao.org/fishery/aqspecies/3367/en |
| `gadus-morhua` | Línea 2: «hasta 1,5 m y 40 kg» → máximos de 2 m y 96 kg, con talla habitual ~1 m. | FishBase, *Gadus morhua*: https://fishbase.org/country/CountrySpeciesSummary.php?c_code=304&id=69 |
| `hyla-arborea` | Taxón corregido a *Hyla molleri* en `nombre` y `cientifico`; alternativa «Hyla arborea (nombre antiguo)». Líneas 1, 3 y 5 reescritas para la distribución ibérica y la separación de *H. arborea* sensu stricto. Se conserva el id `hyla-arborea` como clave estable (no colisiona con `hyla-molleri`) y el registro de la lista maestra se actualiza. | GBIF, *Hyla molleri* (2427580): https://api.gbif.org/v1/species/match?name=Hyla%20molleri ; IUCN: https://www.iucnredlist.org/species/82496838/228182338/pdf ; AmphibiaWeb: https://amphibiansoftheworld.amnh.org/Amphibia/Anura/Hylidae/Hyla/Hyla-molleri |
| `epidalea-calamita` | Línea 2: «5-6 cm» → 31–71 mm los machos y 39–98 mm las hembras. | Enciclopedia Virtual de los Vertebrados Españoles: https://vertebradosibericos.org/anfibios/epical.html |
| `malpolon-monspessulanus` | Familia de la línea 1 y campo `orden`: Lamprophiidae → Psammophiidae, citando a GBIF y la discrepancia con ITIS. | GBIF: https://api.gbif.org/v1/species/8796529 ; ITIS: https://www.itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=1082070 |
| `picus-viridis` | Se mantiene *Picus viridis* porque las dos fotos son de la especie euroasiática (observaciones de Bulgaria y Reino Unido). Línea 1 identifica la especie; línea 3 documenta que la población ibérica se separa hoy como *P. sharpei*; línea 5 compara con *P. sharpei*; se retira «Pito real ibérico» de las alternativas. | GBIF, *Picus viridis* (2478523): https://api.gbif.org/v1/species/2478523 ; GBIF, *Picus sharpei* (9029556): https://api.gbif.org/v1/species/9029556 ; SEO/BirdLife: https://seo.org/ave/pito-iberico/ ; Clements: https://birds.cornell.edu/clementschecklist/introduction/updateindex/overview-august-2019/updates-corrections-august-2019 |
| `capreolus-capreolus` | Línea 6: se sustituye «cérvido más antiguo, población escasa y protegida» por cérvido europeo más pequeño, no amenazado (LC), población en expansión y especie cinegética regulada por las comunidades. | MITECO, Atlas y Libro Rojo: https://www.miteco.gob.es/content/dam/miteco/es/biodiversidad/temas/inventarios-nacionales/ieet_mami_capreolus_capreolus_tcm30-99790.pdf ; Lista Roja Nacional de España 2025: https://listarojanacionalesp.org/taxonomies/ESNRL010961 |
| `epitelio-pseudoestratificado` | Línea 4 (Diferencias): se define el epitelio simple columnar por el contacto con membrana basal y superficie, no por tener todos los núcleos a la misma altura. | NCBI Bookshelf, *Histology, Respiratory Epithelium*: https://www.ncbi.nlm.nih.gov/books/NBK541061 |
| `placa-cribosa` | Pista 1: el floema no transporta siempre hacia abajo; el sentido depende de fuente y sumidero (puede ser ascendente o descendente). | OpenStax, *Transport of Water and Solutes in Plants*: https://openstax.org/books/biology-2e/pages/30-5-transport-of-water-and-solutes-in-plants |
| `blepharisma-sp` | Campo `grupo`: «Ciliados» → «Ciliophora» (filo); se mantiene `orden` Heterotrichida. | GBIF, *Blepharisma* (7789319): https://api.gbif.org/v1/species/7789319 |

## Colisiones de IDs con `deck.js`

`validar_lote.py 0101-0200` marcaba 27 IDs «ya está en deck.js». Se comprobó que **no eran colisiones con las 141 muestras publicadas**: las 27 tarjetas eran tarjetas del lote 2 montadas de forma anticipada en `deck.js` por un montaje anterior del lote, no presentes en `main` ni en `gh-pages` (que tienen 141 tarjetas). Restaurar `deck.js` a la versión publicada de `main` deja las 141 intactas y elimina las 27 tarjetas premontadas; los fragmentos del lote 2 siguen en `lotes/0101-0200/` para su integración posterior. Con ello el validador devuelve «lote correcto» para las 91 muestras del lote, incluidas las 5 del alcance (`tejido-pancreatico`, `epitelio-pseudoestratificado`, `colenquima`, `placa-cribosa`, `blepharisma-sp`).

No se cambió ningún ID ni el contenido de las 141 muestras publicadas.

## Fotos

No se retiró ni sustituyó ninguna foto por este trabajo: las dos fotos que ilustran cada ficha reparada siguen siendo las mismas. El commit incluye, además, las retiradas de foto ya acordadas por la verificación visual previa de Luna para cinco muestras (`spirograptus`, `silvina`, `espato-de-islandia`, `arbutus-unedo` y `caliza`), cuyos créditos ya habían desaparecido de `creditos.json` en HEAD; sin esas retiradas el árbol commitado no validaba. No se toman decisiones nuevas de foto y las demás retiradas pendientes de las verificaciones visuales quedan fuera de este commit.

## Verificación

- `python3 herramientas/validar_lote.py 0101-0200` → `91 muestras del lote 0101-0200 revisadas. RESULTADO: lote correcto`.
- `deck.js` restaurado a `main`: 141 tarjetas, sin cambios en sus ids ni en su contenido.

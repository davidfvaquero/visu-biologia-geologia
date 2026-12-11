# Verificación mecánica y factual — lote 2: Vertebrados, Histología y Microorganismos

**Alcance:** 25 vertebrados y 5 fichas de Histología/Microorganismos de las tarjetas padre. Fichas y pistas contrastadas; nombres y clasificación cotejados con GBIF. Las correcciones se dejan a DeepSeek; aquí no se modifica ninguna ficha.

## Mecánica

`python3 herramientas/validar_lote.py 0101-0200`: 91 muestras revisadas; 27 problemas, todos por ID presente en `deck.js`. **Cinco** afectan a este alcance: `tejido-pancreatico`, `epitelio-pseudoestratificado`, `colenquima`, `placa-cribosa` y `blepharisma-sp`. Los otros 22 son de otros grupos y quedan fuera de esta revisión. En las 30 fichas del alcance, el validador no señala problemas de pistas/formato, cantidad o tamaño de fotos, rutas, créditos/licencias, huérfanos, prioridad o comunidades. La auditoría visual independiente `t_6220ed96` movió `malpolon-monspessulanus-2` y `chalcides-striatus-1` a `img/dudosas/`; ambas fichas conservan otra foto y constan en `claude/fotos-dudosas.json`. Reejecuté el validador tras esos cambios: persisten solo los 27 fallos de ID.

## Fact-check

| ID | Estado | Detalle y fuente |
|---|---|---|
| `trachinus-draco` | ERROR | Ficha l. 2–3: “hasta 30 cm” y profundidad “hasta 100 m” quedan cortos; FishBase registra máx. 53 cm TL y 1–150 m (habitual 1–30 m). Ajustar tallas y profundidad.[1][32] |
| `belone-belone` | ERROR | Ficha l. 2: “hasta unos 90 cm” no refleja el máximo registrado, 104 cm TL. Cambiar a “hasta ~1 m” o indicar el máximo.[2][33] |
| `solea-solea` | ERROR | Ficha l. 2: máximo indicado de 60 cm; FAO da ~70 cm y 15–45 cm común. Corregir el máximo.[3][34] |
| `zeus-faber` | OK | Nombre aceptado y familia Zeidae en GBIF; FAO confirma 65 cm como máximo, mancha lateral y hábitos demersales.[4][35] |
| `gadus-morhua` | ERROR | Ficha l. 2: “hasta 1,5 m y 40 kg” subestima los máximos publicados (2 m y 96 kg). Cambiar o etiquetar la cifra actual como talla habitual, no máxima.[5][36] |
| `diplodus-sargus` | OK | Nombre y familia Sparidae aceptados; no vi error material en rasgos, hábitat, dieta ni Diferencias.[6] |
| `alytes-obstetricans` | OK | Nombre y familia Alytidae aceptados; no vi error material en ficha o pistas.[7] |
| `bufo-spinosus` | OK | Nombre aceptado; distribución ibérica y LC concuerdan con las fuentes revisadas.[8][44] |
| `hyla-arborea` | ERROR | Registro/comunidades y ficha l. 3: Asturias no corresponde al concepto taxonómico actual de *H. arborea*; IUCN asigna las poblaciones españolas y portuguesas a *Hyla molleri*. No convertirlo sin más en `hyla-molleri`: esa muestra ya existe; sustituir por otra candidata válida o resolver duplicidad.[9][28][29] |
| `epidalea-calamita` | ERROR | Ficha l. 2: 5–6 cm no cubre el rango descrito para hembras (38,8–98 mm). Indicar dimorfismo/rango aproximado y no presentar 5–6 cm como máximo.[10][38] |
| `natrix-astreptophora` | OK | Nombre aceptado por GBIF; Colubridae y rango de distribución son compatibles con la taxonomía y distribución consultadas.[11] |
| `timon-lepidus` | OK | Nombre aceptado; IUCN indica LC y presencia en España. “Vulnerable a la pérdida de hábitat” es amenaza, no categoría UICN.[12][43] |
| `malpolon-monspessulanus` | ERROR | Ficha l. 1: GBIF asigna Psammophiidae; ITIS aún lista Lamprophiidae. Clasificación con desacuerdo entre autoridades: escoger y citar una autoridad taxonómica en la ficha; opción coherente con GBIF: Psammophiidae.[13][42] |
| `vipera-latastei` | OK | Nombre aceptado por GBIF; no vi error material en rasgos, rango o advertencia de mordedura.[14] |
| `chalcides-striatus` | OK | Nombre aceptado por GBIF; no vi error material en rasgos o distribución general.[15] |
| `carduelis-carduelis` | OK | Nombre aceptado por GBIF; pistas y rasgos diagnósticos no muestran error material.[16] |
| `falco-tinnunculus` | OK | Nombre y familia Falconidae aceptados; no vi error material en la descripción o Diferencias.[17] |
| `picus-viridis` | ERROR | Nombre aceptado por GBIF, pero el registro es de Galicia/España: SEO/BirdLife identifica al pito ibérico como *Picus sharpei*, también aceptada por GBIF; el listado Cornell Clements recoge la separación taxonómica. Revisar nombre, distribución y comparación de la ficha con la autoridad escogida.[18][27][52][56] |
| `garrulus-glandarius` | OK | Nombre y familia Corvidae aceptados; rasgos y comparación del parche azul no muestran error material.[19] |
| `bubo-bubo` | OK | Nombre y familia Strigidae aceptados; no vi error material en rasgos, tamaño aproximado o Diferencias.[20] |
| `capreolus-capreolus` | ERROR | Ficha l. 6: “el cérvido más antiguo”, “población española escasa” y “protegida” son engañosos/falsos. MITECO lo describe como el cérvido europeo más pequeño, no amenazado y cinegético; la Lista Roja española 2025 marca LC y tendencia creciente. Cambiar por esos datos.[21][30][31] |
| `genetta-genetta` | OK | Nombre y familia Viverridae aceptados; no vi error material en descripción, distribución o comparación.[22] |
| `cervus-elaphus` | OK | Nombre y familia Cervidae aceptados; rasgos, tamaño aproximado y comparación no muestran error material.[23] |
| `erinaceus-europaeus` | OK | Nombre y familia Erinaceidae aceptados; no vi error material en tamaño, hábitat o comparación.[24] |
| `mustela-nivalis` | OK | Nombre y familia Mustelidae aceptados; no vi error material en rasgos, rango o comparación.[25] |
| `tejido-pancreatico` | ERROR | ID ya está en `deck.js`; mecánico. Las seis líneas no presentan un error factual detectado en esta revisión. |
| `epitelio-pseudoestratificado` | ERROR | ID ya está en `deck.js`. Ficha l. 4 (Diferencias): “el epitelio simple columnar tiene todos los núcleos a la misma altura” es una generalización incorrecta; distinguir por contacto con membrana basal/superficie, no por alineación exacta de núcleos.[41] |
| `colenquima` | ERROR | ID ya está en `deck.js`; mecánico. Las características del colénquima concuerdan con la fuente revisada.[46] |
| `placa-cribosa` | ERROR | ID ya está en `deck.js`. Pista 1: el floema no transporta azúcares siempre “hacia abajo”; el sentido depende de fuente y sumidero, y puede ser ascendente o descendente.[51] |
| `blepharisma-sp` | ERROR | ID ya está en `deck.js`. Campo `grupo`: “Ciliados” no es filo ni clase; GBIF clasifica el género en filo Ciliophora, clase Heterotrichea. Usar uno de esos rangos y citar la autoridad.[26] |

## Próximo paso

No reparé datos ni IDs. Dejé los errores, correcciones propuestas y fuentes en el comentario de la tarjeta. Una tarjeta DeepSeek reparará las fichas/colisiones; otra Luna re-verificará únicamente los IDs marcados ERROR. No revisar los 22 avisos ajenos a este alcance en esta vuelta.

## Sources

[1] https://api.gbif.org/v1/species/2386475
    > ""scientificName":"Trachinus draco Linnaeus, 1758","canonicalName":"Trachinus draco","rank":"SPECIES","status":"ACCEPTED""
[2] https://api.gbif.org/v1/species/2369178
    > ""scientificName":"Belone belone (Linnaeus, 1760)","canonicalName":"Belone belone","rank":"SPECIES","status":"ACCEPTED""
[3] https://api.gbif.org/v1/species/5214139
    > ""scientificName":"Solea solea (Linnaeus, 1758)","canonicalName":"Solea solea","rank":"SPECIES","status":"ACCEPTED""
[4] https://api.gbif.org/v1/species/7744449
    > ""scientificName":"Zeus faber Linnaeus, 1758","canonicalName":"Zeus faber","rank":"SPECIES","status":"ACCEPTED""
[5] https://api.gbif.org/v1/species/8084280
    > ""scientificName":"Gadus morhua Linnaeus, 1758","canonicalName":"Gadus morhua","rank":"SPECIES","status":"ACCEPTED""
[6] https://api.gbif.org/v1/species/5210968
    > ""scientificName":"Diplodus sargus (Linnaeus, 1758)","canonicalName":"Diplodus sargus","rank":"SPECIES","status":"ACCEPTED""
[7] https://api.gbif.org/v1/species/2426612
    > ""scientificName":"Alytes obstetricans (Laurenti, 1768)","canonicalName":"Alytes obstetricans","rank":"SPECIES","status":"ACCEPTED""
[8] https://api.gbif.org/v1/species/9421513
    > ""scientificName":"Bufo spinosus Daudin, 1803","canonicalName":"Bufo spinosus","rank":"SPECIES","status":"ACCEPTED""
[9] https://api.gbif.org/v1/species/2427573
    > ""scientificName":"Hyla arborea (Linnaeus, 1758)","canonicalName":"Hyla arborea","rank":"SPECIES","status":"ACCEPTED""
[10] https://api.gbif.org/v1/species/2422507
    > ""scientificName":"Epidalea calamita (Laurenti, 1768)","canonicalName":"Epidalea calamita","rank":"SPECIES","status":"ACCEPTED""
[11] https://api.gbif.org/v1/species/9313254
    > ""scientificName":"Natrix astreptophora Seoane, 1885","canonicalName":"Natrix astreptophora","rank":"SPECIES","status":"ACCEPTED""
[12] https://api.gbif.org/v1/species/2468542
    > ""scientificName":"Timon lepidus (Daudin, 1802)","canonicalName":"Timon lepidus","rank":"SPECIES","status":"ACCEPTED""
[13] https://api.gbif.org/v1/species/8796529
    > ""scientificName":"Malpolon monspessulanus (Hermann, 1804)","canonicalName":"Malpolon monspessulanus","rank":"SPECIES","status":"ACCEPTED""
[14] https://api.gbif.org/v1/species/5960896
    > ""scientificName":"Vipera latastei Bosca, 1878","canonicalName":"Vipera latastei","rank":"SPECIES","status":"ACCEPTED""
[15] https://api.gbif.org/v1/species/5225191
    > ""scientificName":"Chalcides striatus (Cuvier, 1829)","canonicalName":"Chalcides striatus","rank":"SPECIES","status":"ACCEPTED""
[16] https://api.gbif.org/v1/species/2494686
    > ""scientificName":"Carduelis carduelis (Linnaeus, 1758)","canonicalName":"Carduelis carduelis","rank":"SPECIES","status":"ACCEPTED""
[17] https://api.gbif.org/v1/species/9616058
    > ""scientificName":"Falco tinnunculus Linnaeus, 1758","canonicalName":"Falco tinnunculus","rank":"SPECIES","status":"ACCEPTED""
[18] https://api.gbif.org/v1/species/2478523
    > ""scientificName":"Picus viridis Linnaeus, 1758","canonicalName":"Picus viridis","rank":"SPECIES","status":"ACCEPTED""
[19] https://api.gbif.org/v1/species/5229493
    > ""scientificName":"Garrulus glandarius (Linnaeus, 1758)","canonicalName":"Garrulus glandarius","rank":"SPECIES","status":"ACCEPTED""
[20] https://api.gbif.org/v1/species/5959092
    > ""scientificName":"Bubo bubo (Linnaeus, 1758)","canonicalName":"Bubo bubo","rank":"SPECIES","status":"ACCEPTED""
[21] https://api.gbif.org/v1/species/5220126
    > ""scientificName":"Capreolus capreolus (Linnaeus, 1758)","canonicalName":"Capreolus capreolus","rank":"SPECIES","status":"ACCEPTED""
[22] https://api.gbif.org/v1/species/5219362
    > ""scientificName":"Genetta genetta (Linnaeus, 1758)","canonicalName":"Genetta genetta","rank":"SPECIES","status":"ACCEPTED""
[23] https://api.gbif.org/v1/species/2440958
    > ""scientificName":"Cervus elaphus Linnaeus, 1758","canonicalName":"Cervus elaphus","rank":"SPECIES","status":"ACCEPTED""
[24] https://api.gbif.org/v1/species/5219616
    > ""scientificName":"Erinaceus europaeus Linnaeus, 1758","canonicalName":"Erinaceus europaeus","rank":"SPECIES","status":"ACCEPTED""
[25] https://api.gbif.org/v1/species/5218987
    > ""scientificName":"Mustela nivalis Linnaeus, 1766","canonicalName":"Mustela nivalis","rank":"SPECIES","status":"ACCEPTED""
[26] https://api.gbif.org/v1/species/7789319
    > ""scientificName":"Blepharisma Perty, 1849","canonicalName":"Blepharisma","rank":"GENUS","status":"ACCEPTED""
[27] https://api.gbif.org/v1/species/9029556
    > ""scientificName":"Picus sharpei (H.Saunders, 1872)","canonicalName":"Picus sharpei","rank":"SPECIES","status":"ACCEPTED""
[28] https://www.iucnredlist.org/species/82496838/228182338/pdf
    > "Subpopulations from Spain and Portugal have now been allocated to *H. molleri*."
[29] https://amphibiansoftheworld.amnh.org/Amphibia/Anura/Hylidae/Hyla/Hyla-molleri
    > "Central, western and northern Iberian Peninsula into southwestern France."
[30] https://listarojanacionalesp.org/taxonomies/ESNRL010961
    > "La especie continúa experimentando tanto una expansión territorial como poblacional en España."
    > "Es una especie cinegética regulada a nivel regional (comunidad autónoma)."
[31] https://www.miteco.gob.es/content/dam/miteco/es/biodiversidad/temas/inventarios-nacionales/ieet_mami_capreolus_capreolus_tcm30-99790.pdf
    > "Aunque no es una especie amenazada, el traslado incontrolado de ejemplares con la intención de efectuar repoblaciones puede conducir a la pérdida de las características genéticas y ecológicas propias de las poblaciones autóctonas."
    > "Es el más pequeño de los cérvidos europeos."
    > "Es una especie cinegética que actualmente ha experimentado una revalorización como trofeo de caza."
[32] https://www.fishbase.se/summary/1363
    > "Max length : 53.0 cm TL male/unsexed;"
    > "depth range 1 - 150 m"
[33] https://www.fishbase.se/summary/47
    > "Max length : 104 cm TL male/unsexed;"
[34] https://www.fao.org/fishery/aqspecies/3367/en
    > "About 70 cm; common 15-45 cm."
[35] https://www.fao.org/fishery/aqspecies/2250/en/en
    > "Maximum 65 cm; common to 40 cm."
[36] https://fishbase.org/country/CountrySpeciesSummary.php?c_code=304&id=69
    > "Max length : 200 cm TL male/unsexed;"
[38] https://vertebradosibericos.org/anfibios/epical.html
    > "Sapo de mediana talla aunque con un amplio rango de tamaño (31,3 - 71 mm en machos; 38,8 - 98 mm en hembras)."
[41] https://www.ncbi.nlm.nih.gov/books/NBK541061
    > "all of the component cells are actually attached to one underlying basement membrane. Nuclei appear at varying levels, causing the appearance of stratified epithelium."
[42] https://www.itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=1082070
    > "| | Family | [Lamprophiidae](SingleRpt?search_topic=TSN&search_value=1081278) Fitzinger, 1843 | |"
[43] https://www.iucnredlist.org/species/218293375/137858480/pdf
    > "This European endemic species is listed as Least Concern."
[44] https://www.iucnredlist.org/species/88316046/200190036
    > "Bufo spinosus is listed as Least Concern."
[46] https://pmc.ncbi.nlm.nih.gov/articles/PMC6381709
    > "Collenchyma cells occur widely in eudicotyledons and provide mechanical support for growing organs. At maturity, the cells are elongated and have thick, non-lignified walls."
[51] https://openstax.org/books/biology-2e/pages/30-5-transport-of-water-and-solutes-in-plants
    > "For example, the highest leaves will send photosynthates upward to the growing shoot tip, whereas lower leaves will direct photosynthates downward to the roots. Intermediate leaves will send products in both directions, unlike the flow in the xylem, which is always unidirectional."
[52] https://birds.cornell.edu/clementschecklist/introduction/updateindex/overview-august-2019/updates-corrections-august-2019
    > "now is recognized as a separate species, Iberian Green Woodpecker *Picus sharpei*."
[56] https://seo.org/ave/pito-iberico
    > "Pito ibérico Picus sharpei"

# Verificación mecánica y factual · Lote 2 (luna)

## Resultado

Revisé 61 fichas de los grupos solicitados: Plantas (13), Hongos (7), Geología/Fósiles (19), Invertebrados (22). Los 61 ids son únicos dentro de estos fragmentos; el chequeo de prioridad/comunidades contra `visu-total-lista.md`, créditos, rutas, formato, 6 líneas y 2 pistas no encontró discrepancias. Tras retirar fotos inválidas quedan 133 imágenes referenciadas, 1–3 por ficha; todas existen, miden 700–800 px de lado mayor, pesan ≤90 KB, tienen autor/licencia/URL permitida y no hay archivos de imagen propios huérfanos.

`python3 herramientas/validar_lote.py 0101-0200` aún devuelve 27 fallos de id duplicado contra `deck.js`: 22 son de Invertebrados, listados abajo; los 5 restantes son Histología/Microorganismos, fuera del alcance de esta revisión. Reparación y re-verificación asignadas a tarjetas kanban, bloquean integración.

Retiré `arbutus-unedo-1.webp` (letrero visible; queda `-2`) y fotos bajo 700 px: `caliza-2.webp` (232 px), `spirograptus-2.webp` (436 px), `silvina-2.webp` (652 px), `espato-de-islandia-1.webp` (575 px). Retiré también el huérfano `necora-puber-3.webp`. Actualicé fragmentos, créditos y registro; cada ficha conserva al menos una foto.

## Tabla por muestra

| id | Estado | Detalle y fuente |
|---|---|---|
| adiantum-capillus-veneris | OK | Nombre aceptado; ficha sin contradicción material detectada. GBIF: https://api.gbif.org/v1/species/match?name=Adiantum%20capillus-veneris&strict=true&rank=SPECIES |
| betula-pendula | OK | Nombre aceptado; ficha sin contradicción material detectada. GBIF: https://api.gbif.org/v1/species/match?name=Betula%20pendula&strict=true&rank=SPECIES |
| alnus-glutinosa | OK | Nombre aceptado; ficha sin contradicción material detectada. GBIF: https://api.gbif.org/v1/species/match?name=Alnus%20glutinosa&strict=true&rank=SPECIES |
| juniperus-oxycedrus | OK | Nombre aceptado; ficha sin contradicción material detectada. GBIF: https://api.gbif.org/v1/species/match?name=Juniperus%20oxycedrus&strict=true&rank=SPECIES |
| ruscus-aculeatus | OK | Nombre aceptado; uso venoso tradicional documentado por EMA. GBIF: https://api.gbif.org/v1/species/match?name=Ruscus%20aculeatus&strict=true&rank=SPECIES · EMA: https://www.ema.europa.eu/en/documents/herbal-report/final-assessment-report-ruscus-aculeatus-l-rhizoma-revision-1_en.pdf |
| arbutus-unedo | OK | Nombre aceptado; ficha sin contradicción material detectada. GBIF: https://api.gbif.org/v1/species/match?name=Arbutus%20unedo&strict=true&rank=SPECIES |
| cistus-ladanifer | ERROR | Pista 2, línea 227: dice que rebrota tras incendios. Es regeneradora por semilla; fuego estimula germinación. Corrección pendiente. https://pmc.ncbi.nlm.nih.gov/articles/PMC6473532/ |
| crataegus-monogyna | OK | Nombre aceptado; ficha sin contradicción material confirmada. GBIF: https://api.gbif.org/v1/species/match?name=Crataegus%20monogyna&strict=true&rank=SPECIES |
| sambucus-nigra | OK | Nombre aceptado; ficha sin contradicción material detectada. GBIF: https://api.gbif.org/v1/species/match?name=Sambucus%20nigra&strict=true&rank=SPECIES |
| equisetum-telmateia | OK | Nombre aceptado; ficha sin contradicción material detectada. GBIF: https://api.gbif.org/v1/species/match?name=Equisetum%20telmateia&strict=true&rank=SPECIES |
| ophrys-apifera | OK | Nombre aceptado; autogamia corroborada por Kew POWO. GBIF: https://api.gbif.org/v1/species/match?name=Ophrys%20apifera&strict=true&rank=SPECIES · POWO: https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:647746-1/general-information |
| narcissus-pseudonarcissus | OK | Nombre aceptado; ficha sin contradicción material detectada. GBIF: https://api.gbif.org/v1/species/match?name=Narcissus%20pseudonarcissus&strict=true&rank=SPECIES |
| chondrus-crispus | OK | Nombre aceptado; grupo Rhodophyta según GBIF. https://api.gbif.org/v1/species/match?name=Chondrus%20crispus&strict=true&rank=SPECIES |
| amanita-caesarea | OK | Nombre aceptado; clasificación coincide con GBIF. https://api.gbif.org/v1/species/match?name=Amanita%20caesarea&strict=true&rank=SPECIES |
| coprinus-comatus | ERROR | Línea 67: advertencia absoluta sobre alcohol. Evidencia sobre trazas de coprina en *C. comatus* discrepa; reacción bien documentada en *Coprinopsis atramentaria*. Reescribir sin confundir especies y sin presentar lo disputado como hecho seguro. https://pmc.ncbi.nlm.nih.gov/articles/PMC7754439/ · https://pubmed.ncbi.nlm.nih.gov/1344910/ · https://explore.beatymuseum.ubc.ca/mushroomsup/C_comatus.html |
| macrolepiota-procera | OK | Nombre y clasificación aceptados. GBIF: https://api.gbif.org/v1/species/match?name=Macrolepiota%20procera&strict=true&rank=SPECIES |
| fomes-fomentarius | ERROR | Línea 134: diferencia genérica dice que otras repisas son pardas/rojizas. Comparar con un taxón concreto; *Laetiporus sulphureus* ofrece un contraste comprobable. https://tidcf.nrcan.gc.ca/en/diseases-caused-by-pathogens/factsheet/183 · https://www.mushroomexpert.com/fungionwood/poroid%20fungi/species%20pages/Laetiporus%20sulphureus.htm |
| laetiporus-sulphureus | ERROR | Líneas 164, 168: familia actual GBIF `Laetiporaceae` (no Fomitopsidaceae); la diferencia no puede generalizar que todas las otras repisas son pardas/grises y leñosas: compara concretamente con *Fomes fomentarius*. https://api.gbif.org/v1/species/match?name=Laetiporus%20sulphureus&strict=true&rank=SPECIES · https://www.fs.usda.gov/nrs/pubs/gtr/gtr_nrs79r.pdf |
| rhizocarpon-geographicum | ERROR | Línea 201: patrón negro no exclusivo de esta costra amarilla; *R. lecanorinum* puede parecerse. Diferenciar por areolas/apotecios, sin afirmar unicidad. https://scottishlichens.co.uk/rhizocarpon-geographicum/ |
| evernia-prunastri | OK | Nombre y clasificación aceptados; ficha sin contradicción material detectada. GBIF: https://api.gbif.org/v1/species/match?name=Evernia%20prunastri&strict=true&rank=SPECIES |
| filita | OK | Diferencias/textura compatibles con descripción geológica. https://geo.libretexts.org/Bookshelves/Geology/Mineralogy_(Perkins_et_al.)/08%3A_Metamorphic_Minerals_and_Metamorphic_Rocks/8.03%3A_Metamorphic_Textures/8.3.04%3A_Phyllite |
| eclogita | ERROR | Línea 43: “Sin uso industrial” es demasiado absoluto; usos puntuales como árido, balasto y protección marina están documentados. Decir “uso poco común”. https://onlinelibrary.wiley.com/doi/full/10.1111/gto.12462 |
| turbidita | OK | Secuencia/graduación y formación por corrientes de turbidez compatibles. https://link.springer.com/rwe/10.1007/978-94-007-6644-0_145-1 |
| caliza | ERROR | Línea 86: la dolomía no reacciona solo en polvo; reacciona débilmente con ácido frío y con más vigor en caliente. https://www.geology.com/minerals/acid-test.shtml |
| spirograptus | ERROR | Línea 6: la respuesta principal es el nombre antiguo/incompleto; el fósil de la ficha es *Oktavites spiralis*. Poner nombre actual como respuesta y dejar el antiguo como sinónimo/alternativa. https://fossiilid.info/9508 · https://www.tandfonline.com/doi/full/10.1080/03115518.2016.1177290 |
| rhynchonella | OK | Rasgos de braquiópodo y comisura comprobados. https://brachiopod.treatise.geolex.org/displayInfo.php?genera=Rhynchonella |
| hexagonaria | OK | Coral fósil y comparación comprobados. https://lsa.umich.edu/paleontology/resources/beyond-exhibits/hexagonaria-percarinatum.html |
| neuropteris | ERROR | Línea 81: diferencia con *Pecopteris* demasiado categórica; usar bases cordadas de pinnulas y venas secundarias ramificadas. https://samnoblemuseum.ou.edu/common-fossils-of-oklahoma/plant-fossils/fossils-by-plant-group/fossil-medullosans |
| annularia-stellata | ERROR | Líneas 99, 101: no son “ramas” ni hojas aciculares; es follaje de equisetos calamiteanos, con hojas lineares-lanceoladas/espatuladas en verticilos. https://journals.lib.unb.ca/index.php/ag/article/download/24352/29604?inline=1 · https://digitalatlasofancientlife.org/vc/plantae/equisetophytes-sphenophytes |
| stigmaria-sp | ERROR | Líneas 120, 123: son sistemas radicales de varios licopodios arbóreos, incl. *Lepidodendron* y *Sigillaria*; no la base del tronco. https://www.uky.edu/KGS/fossils/fossil-month-Stigmaria.php |
| esfalerita | ERROR | Pista 1: la exfoliación perfecta es dodecaédrica, no cúbica; distinguir exfoliación de hábito cristalino. https://geo.libretexts.org/Bookshelves/Geology/Mineralogy_(Perkins_et_al.)/14%3A_Mineral_Descriptions/14.03%3A_Sulfide_Minerals/14.3.01%3A_Tetrahedral_Sulfides_and_Arsenides |
| estibina | OK | Fórmula y propiedades principales comprobadas. https://www.mindat.org/min-3782.html |
| marcasita | OK | Fórmula, hábito y propiedades comprobados. https://www.mindat.org/min-2571.html |
| andalucita | ERROR | Línea 81: dureza no distingue andalucita de sillimanita; usar hábito/estructura en esa comparación. https://www.mindat.org/min-217.html |
| silvina | OK | Fórmula y propiedades principales comprobadas. https://mindat.org/min-3850.html |
| espato-de-islandia | OK | Calcita transparente/birrefringencia y propiedades principales comprobadas. https://mindat.org/min-859.html |
| valle-en-u | ERROR | Línea 17: “paredes verticales” exagera; definición segura es paredes escarpadas y fondo ancho/plano. https://pubs.usgs.gov/of/2004/1216/tz/tz.html |
| disyuncion-columnar | ERROR | Pista 1/líneas 38–39: no siempre seis caras ni verticales; principalmente hexagonales, 3–7 lados, perpendiculares a superficie de enfriamiento. https://home.nps.gov/subjects/volcanoes/columnar-jointing.htm |
| lapiaz-estructural | OK | Disolución superficial, surcos y dolinas/simas diferenciados correctamente. https://link.springer.com/rwe/10.1007/978-981-13-2538-0_1252 |
| cicindela-campestris | ERROR | Id ya existe en `deck.js`; excluir del lote. GBIF acepta binomio: https://api.gbif.org/v1/species/match?name=Cicindela%20campestris&strict=true&rank=SPECIES |
| colias-croceus | ERROR | Id ya existe en `deck.js`; excluir del lote. GBIF: https://api.gbif.org/v1/species/match?name=Colias%20croceus&strict=true&rank=SPECIES |
| gonepteryx-cleopatra | ERROR | Id ya existe en `deck.js`; excluir del lote. GBIF: https://www.gbif.org/species/1920709 |
| macroglossum-stellatarum | ERROR | Id duplicado; además línea 134: esfíngidos que liban en vuelo estacionario no son exclusivos de esta especie. https://api.gbif.org/v1/species/match?name=Macroglossum%20stellatarum&strict=true&rank=SPECIES · https://link.springer.com/article/10.1007/s00359-019-01328-2 |
| gryllotalpa-gryllotalpa | ERROR | Id ya existe en `deck.js`; excluir del lote. GBIF: https://api.gbif.org/v1/species/match?name=Gryllotalpa%20gryllotalpa&strict=true&rank=SPECIES |
| oedipoda-caerulescens | ERROR | Id ya existe en `deck.js`; excluir del lote. GBIF: https://api.gbif.org/v1/species/match?name=Oedipoda%20caerulescens&strict=true&rank=SPECIES |
| pyrrhocoris-apterus | ERROR | Id duplicado; además línea 231: alas cortas no son universales; hay morfo macróptero, también incapaz de volar. https://api.gbif.org/v1/species/match?name=Pyrrhocoris%20apterus&strict=true&rank=SPECIES · https://link.springer.com/article/10.1007/bf02515768 |
| vespa-velutina | ERROR | Id ya existe en `deck.js`; excluir del lote. GBIF: https://api.gbif.org/v1/species/match?name=Vespa%20velutina&strict=true&rank=SPECIES |
| graellsia-isabellae | ERROR | Id ya existe en `deck.js`; excluir del lote. GBIF: https://api.gbif.org/v1/species/match?name=Graellsia%20isabellae&strict=true&rank=SPECIES |
| pholcus-phalangioides | ERROR | Id ya existe en `deck.js`; excluir del lote. GBIF: https://api.gbif.org/v1/species/match?name=Pholcus%20phalangioides&strict=true&rank=SPECIES |
| pachygrapsus-marmoratus | ERROR | Id ya existe en `deck.js`; excluir del lote. GBIF: https://api.gbif.org/v1/species/match?name=Pachygrapsus%20marmoratus&strict=true&rank=SPECIES |
| lithobius-forficatus | ERROR | Id ya existe en `deck.js`; excluir del lote. GBIF: https://api.gbif.org/v1/species/match?name=Lithobius%20forficatus&strict=true&rank=SPECIES |
| corystes-cassivelaunus | ERROR | Id duplicado; además línea 128: antenas se juntan y setas se entrelazan, no están fusionadas. https://api.gbif.org/v1/species/match?name=Corystes%20cassivelaunus&strict=true&rank=SPECIES · https://repository.naturalis.nl/pub/504521/BD1972042002003.pdf |
| necora-puber | ERROR | Id duplicado; además línea 161: familia actual Polybiidae (GBIF/WoRMS), no Portunidae. https://api.gbif.org/v1/species/match?name=Necora%20puber&strict=true&rank=SPECIES · https://old.obis.org/taxon/107398 |
| arca-noae | ERROR | Id ya existe en `deck.js`; excluir del lote. GBIF: https://api.gbif.org/v1/species/match?name=Arca%20noae&strict=true&rank=SPECIES |
| tritia-reticulata | ERROR | Id ya existe en `deck.js`; excluir del lote. GBIF: https://api.gbif.org/v1/species/match?name=Tritia%20reticulata&strict=true&rank=SPECIES |
| solen-marginatus | ERROR | Id ya existe en `deck.js`; excluir del lote. GBIF: https://api.gbif.org/v1/species/match?name=Solen%20marginatus&strict=true&rank=SPECIES |
| rumina-decollata | ERROR | Id duplicado; además línea 129: familia actual Achatinidae en GBIF/MolluscaBase, no Subulinidae. https://api.gbif.org/v1/species/match?name=Rumina%20decollata&strict=true&rank=SPECIES · https://www.molluscabase.org/aphia.php?id=1002802&p=taxdetails |
| acanthocardia-aculeata | ERROR | Id ya existe en `deck.js`; excluir del lote. GBIF: https://api.gbif.org/v1/species/match?name=Acanthocardia%20aculeata&strict=true&rank=SPECIES |
| paracentrotus-lividus | ERROR | Id ya existe en `deck.js`; excluir del lote. GBIF: https://api.gbif.org/v1/species/match?name=Paracentrotus%20lividus&strict=true&rank=SPECIES |
| echinaster-sepositus | ERROR | Id duplicado; además línea 56: orden actual Spinulosida, no Valvatida. https://api.gbif.org/v1/species/match?name=Echinaster%20sepositus&strict=true&rank=SPECIES · https://obis.org/taxon/125161 |
| chrysaora-hysoscella | ERROR | Id ya existe en `deck.js`; excluir del lote. GBIF: https://api.gbif.org/v1/species/match?name=Chrysaora%20hysoscella&strict=true&rank=SPECIES |

## Sources / nomenclature
Los nombres binomiales de los grupos biológicos fueron consultados con GBIF Backbone Taxonomy (`/species/match?name=<binomio>&strict=true&rank=SPECIES`); coincidencias revisadas aparecen como ACCEPTED/EXACT. Las filas fósiles/minerales/geológicas remiten a sus fuentes especializadas en el detalle. IDs duplicados se identificaron localmente comparando las fichas del lote con `deck.js` y corriendo el validador oficial.
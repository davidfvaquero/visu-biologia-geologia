# Muestras del lote 1601-1700

## Lote 17 · Plantas, hongos y líquenes (tarjeta t_c3786572, perfil deepseek)

Cupo de la tarjeta: Plantas 14, Hongos y líquenes 4 (~18). Se entregan **18 muestras y 36 fotos**: Plantas 14, Hongos y líquenes 4.

Ninguna fila B libre quedaba en los dos grupos: en Plantas, las 85 filas B estaban ya en `deck.js` (por id o por sinónimo) o eran erratas de especies publicadas (`drosera-rotudifolia`, `vaccinum-mytilus`, `gramínea:-bromus`, `phyllitis-scolopendrium.`) o no eran plantas (`jacinto-de` es el cuarzo jacinto de Compostela; `lingulodinium-polyedra` y `oscillatoria-limosa` son microorganismos). En Hongos y líquenes, las 29 filas B estaban publicadas (`amandinea-punctata`, `ramalina-sp`) salvo `ramalina-delicata` y `garantiana-sp.` (esta es un ammonites, no un hongo). Por eso las 18 muestras entran como prioridad C, completando grupos con especies comunes de visu que faltaban en el `deck`.

| id | tipo | Grupo | Prioridad | Fotos | Origen de las fotos |
| --- | --- | --- | --- | --- | --- |
| olea-europaea | planta | Plantas | C | 2 | iNaturalist: obs. 230803947 (CC0, viridian) y obs. 244036462 (CC0, madmagpie) |
| chamaerops-humilis | planta | Plantas | C | 2 | iNaturalist: obs. 212293511 (CC0, yamiljr) y obs. 402211554 (CC0, concannonjm) |
| nerium-oleander | planta | Plantas | C | 2 | iNaturalist: obs. 36936976 y 242848012 (CC0, giardino61 / ricofish) |
| papaver-rhoeas | planta | Plantas | C | 2 | iNaturalist: obs. 360139007 (CC0, tadpole1tail) y obs. 278531253 (CC0, dominiquebayne) |
| digitalis-purpurea | planta | Plantas | C | 2 | iNaturalist: obs. 123103190 y 185531249 (CC0, pobblebonk / even_kei) |
| posidonia-oceanica | planta | Plantas | C | 2 | iNaturalist: obs. 300120419 y 80947252 (CC BY, vasileiasef / donalddavesne) |
| typha-latifolia | planta | Plantas | C | 2 | iNaturalist: obs. 397319584 y 168416470 (CC0, jacmoy123 / gillydilly) |
| urtica-dioica | planta | Plantas | C | 2 | iNaturalist: obs. 2931575 y 349799114 (CC0, pjd1 / steve_mcwilliam) |
| ulex-europaeus | planta | Plantas | C | 2 | iNaturalist: obs. 358069914 y 159441639 (CC0, cuihenggang / steve_mcwilliam) |
| cytisus-scoparius | planta | Plantas | C | 2 | iNaturalist: obs. 194891568 y 160737234 (CC0, ingolfaskevold / quillipede) |
| castanea-sativa | planta | Plantas | C | 2 | iNaturalist: obs. 35645852 y 243572411 (CC0, steve_mcwilliam / radoslawpuchalka) |
| pistacia-lentiscus | planta | Plantas | C | 2 | iNaturalist: obs. 104402258 y 4853534 (CC0, andrawaag / francescocecere) |
| quercus-faginea | planta | Plantas | C | 2 | iNaturalist: obs. 82065616 y 24993509 (CC0, qgroom / peresol) |
| opuntia-ficus-indica | planta | Plantas | C | 2 | iNaturalist: obs. 261461072 y 312842337 (CC0, stekkelpak / dune_ninja) |
| pseudevernia-furfuracea | hongo-liquen | Hongos y líquenes | C | 2 | iNaturalist: obs. 308511650 y 68047565 (CC0, vesaoikonen / jensu) |
| cetraria-islandica | hongo-liquen | Hongos y líquenes | C | 2 | iNaturalist: obs. 295792533 y 39291620 (CC0, vesaoikonen / reosarevok) |
| peltigera-canina | hongo-liquen | Hongos y líquenes | C | 2 | iNaturalist: obs. 189234755 y 363431994 (CC0, mangoblatt / valentinkempf) |
| tremella-mesenterica | hongo-liquen | Hongos y líquenes | C | 2 | iNaturalist: obs. 102005191 y 201477778 (CC0, ben_deed / westerbraenature) |

- **Pendientes**: `lotes/pendientes-foto/Plantas.json` contenía solo `nitella-flexilis`; se revisaron sus fotos otra vez y todas las disponibles llevan manos, bandejas o barras de escala, así que sigue pendiente. `lotes/pendientes-foto/Hongos.json` estaba vacío.
- **Sinónimos y duplicados comprobados** contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/`: ninguna de las 18 especies ni sus géneros estaban publicadas con otro nombre (`Salvia rosmarinus` ya cubre el romero, `Phyllitis scolopendrium` = `asplenium-scolopendrium` ya publicado, etc.). Ningún id repetido.
- **Nombres**: todos con el nombre aceptado actual; no hay cambios taxonómicos recientes entre las 18.
- **Fotos**: 36 imágenes de iNaturalist (CC0 y CC BY), ~700-800 px de lado mayor y ≤90 KB, con el fondo natural conservado (no se recorta el sujeto en seres vivos). Se revisaron a ojo en hojas de contacto de 12 y a tamaño final; se descartaron las tomas con manos, las duplicadas de la misma observación y las de especie dudosa. Las fotos de `castanea-sativa`, `digitalis-purpurea`, `papaver-rhoeas` y `cetraria-islandica` se guardan como `-3`/`-4` porque los nombres `-1`/`-2` ya figuran en `creditos.json` publicado (sin foto ni tarjeta asociada) y no se deben pisar. Ninguna pasó a `img/dudosas/`.
- `python3 herramientas/validar_lote.py 1601-1700`: sin fallos en estas 18 muestras.

## Lote 17, vertebrados (t_cc75574e, deepseek) — 2026-12-11
- `pollachius-virens` · Peces · Pollachius virens · prioridad C · 2 fotos · iNaturalist (CC0) y Commons (CC BY-SA 3.0).
- `lepidorhombus-boscii` · Peces · Lepidorhombus boscii · prioridad C · 2 fotos · Commons, Ifremer (CC BY 4.0).
- `argentina-silus` · Peces · Argentina silus · prioridad C · 2 fotos · Commons (CC BY 3.0 y CC BY 4.0).
- `aerodramus-fuciphagus` · Aves · Aerodramus fuciphagus · prioridad C · 2 fotos · Commons (CC BY-SA 4.0 y CC BY 2.0).
- `aerodramus-salangane` · Aves · Aerodramus salangana · prioridad C · 2 fotos · iNaturalist (CC0).
- `cecropis-abadia` · Aves · Cecropis abyssinica · prioridad C · 2 fotos · Commons (CC BY-SA 4.0 y CC BY-SA 2.0).
- `crocidura-leucodon` · Mamíferos · Crocidura leucodon · prioridad C · 2 fotos · iNaturalist (CC BY) y Commons (dominio público).
- Todas con ficha de 6 líneas, 2 pistas y crédito individual por foto en `creditos.json`. `python3 herramientas/validar_lote.py 1601-1700` sin fallos en estas 7 muestras.
- No se añaden más por falta de fotos limpias y por agotamiento de las filas libres de estos grupos (detalle en `claude/pendientes-foto.md`, apartado 13).

## Lote 17, invertebrados (t_2e16e1b3, deepseek) — 2026-12-11

| Muestra | Tipo | Grupo | Prioridad | Fotos | Fuente |
|---|---|---|---|---|---|
| orthosia-munda | animal | Insectos | C | 2 | Ben Sale from UK (CC BY 2.0); Rainer Breitling (CC BY 4.0) |
| graphoderus-cinereus | animal | Insectos | C | 2 | Thomas Gyselinck (CC BY 4.0); Viktor Strenada (CC BY 4.0) |
| hydroporus-palustris | animal | Insectos | C | 2 | Dmitry Trutsko (CC BY 4.0); Dmitry Trutsko (CC BY 4.0) |
| hydroporus-memnonius | animal | Insectos | C | 2 | Kim P.-Schmidt (CC BY 4.0); Kim P.-Schmidt (CC BY 4.0) |
| hyphydrus-ovatus | animal | Insectos | C | 2 | Victor Heng (CC BY 4.0); Sean Hartnett (CC BY 4.0) |
| ptilodon-capucina | animal | Insectos | C | 2 | Ben Sale from UK (CC BY 2.0); Nigel Voaden (CC BY 4.0) |
| anatis-ocellata | animal | Insectos | C | 2 | Gino Brignoli (CC BY 4.0); Gergely Nigg (CC BY 4.0) |
| lacanobia-oleracea | animal | Insectos | C | 2 | Ben Sale from UK (CC BY 2.0); Ben Sale from UK (CC BY 2.0) |
| tapinoma-erraticum | animal | Insectos | C | 2 | Konstantin Grebennikov (CC BY 4.0); Luksi_457 (CC0) |
| nido-de-vespa-velutina | animal | Insectos | B | 2 | Tsaag Valren (CC BY-SA 4.0); Tsaag Valren (CC BY-SA 4.0) |
| balanus-sp | animal | Otros artrópodos | B | 2 | Saryu Mae 前 朝琉 (CC BY 4.0); Charla (CC BY 4.0) |
| frontinellina-frutetorum | animal | Otros artrópodos | C | 2 | liesvanrompaey (CC BY 2.0); liesvanrompaey (CC BY 2.0) |
| xenostrobus-pulex | animal | Moluscos | C | 2 | Avenue (CC BY-SA 3.0); Rod Lowther (CC BY 4.0) |
| zygochlamys-delicatula | animal | Moluscos | C | 2 | Javier (CC BY 4.0); Javier (CC BY 4.0) |
| branchiostoma-lanceolatum | animal | Otros invertebrados | B | 2 | Michal Maňas (CC BY 4.0); przese (CC BY 4.0) |
| luidia-sarsi | animal | Otros invertebrados | C | 2 | Bernard Picton (CC BY 4.0); Vsevolod Rudyi (CC BY 4.0) |
| stichastrella-rosea | animal | Otros invertebrados | C | 2 | Bernard Picton (CC BY 4.0); Bernard Picton (CC BY 4.0) |
| eudendrium-ramosum | animal | Otros invertebrados | C | 1 | Parent Géry (Public domain) |

- Los 10 insectos y los 2 artrópodos salen de las filas B/C libres de la lista (Galicia), comprobando sinónimos contra `deck.js` y `lotes/*/*.json`: `Graphoderus cinereus` (fila «graphephorus-cinereus»), `Ptilodon capucina` (fila «glaea-capucina», antiguos nombres como alternativas), `Anatis ocellata` (fila «anatisin-18-punctata») y `Frontinellina frutetorum` (fila «frontinellina-frivaldszkyi»).
- En otros invertebrados, `Eudendrium ramosum` corresponde a la fila «achyra-ramosum» (hidrozoo). `Luidia sarsi` y `Stichastrella rosea` figuran como «Otros artrópodos» en la lista pero son equinodermos y se recolocan, como ya se hizo con otros.
- **No entran** por falta de foto limpia y segura: `chaetopterus-variopedatus` (sigue en `lotes/pendientes-foto/`; las dos fotos de iNaturalist llevan marca de agua), `macropodia-tenuirostris`, `inachus-leptochirus`, `munida-tenella` y `clibanarius-misanthropus` (solo láminas o fotos sin sujeto claro), `turritopsis-nutricula` y `hydroides-norvegicus` (solo grabados antiguos), `crenella-decussata` y `mytilaster-minimus` (cajas de museo con etiquetas) y `perumytilus-purpureus` (sin fotos con licencia).
- `haliotis-lamellosa` se **retira de pendientes**: es sinónimo de `Haliotis tuberculata`, ya publicada en `deck.js` con ese id; no se duplica la especie.
- Fotos: iNaturalist (CC0/CC BY 4.0) y Commons (CC BY 2.0/3.0/4.0, CC BY-SA 4.0 y dominio público), 700-800 px de lado mayor y ≤90 KB, fondo natural conservado en los seres vivos. Se revisaron en hojas de contacto y a tamaño final. Las fotos de `xenostrobus-pulex` y `zygochlamys-delicatula` se guardan como `-3`/`-4` porque los nombres `-1`/`-2` ya figuran en el `creditos.json` publicado (sin foto asociada) y no se deben pisar. Ninguna pasó a `img/dudosas/`.
- `python3 herramientas/validar_lote.py 1601-1700`: sin fallos en estas 18 muestras (los avisos del lote son de otros grupos en curso).

## Lote 17 · Geología, espacio y fósiles (tarjeta t_4edde7e3, perfil deepseek)

Cupo de la tarjeta: Minerales 6, Rocas 6, Fósiles 4, Estructuras 6, Espacio 5 (~27). Se entregan **26 muestras y 44 fotos**: Minerales 6, Rocas 4, Fósiles 4, Estructuras 6, Espacio 5.

Las filas B y C libres de Minerales, Rocas y Fósiles estaban casi todas publicadas ya (por id o sinónimo) o eran erratas/duplicados; se completó con minerales y rocas comunes de visu que faltaban en el `deck`, y con objetos reales con imagen NASA/ESA para Espacio (las filas libres de ese grupo solo tienen recreaciones o puntos sin detalle).

| id | tipo | Grupo | Prioridad | Fotos | Origen de las fotos |
| --- | --- | --- | --- | --- | --- |
| pirolusita-dendritica | mineral | Minerales | B | 1 | Commons: File:Dendrite 01.JPG (CC BY-SA 3.0, Kuebi = Armin Kübelbeck); parche claro recortado |
| cuarzo | mineral | Minerales | C | 2 | Commons: File:Quartz Brésil.jpg y File:Quartz oisan.jpg (CC BY-SA 4.0, Didier Descouens); escala recortada en la 2 |
| grafito | mineral | Minerales | C | 2 | Commons: File:Graphite-208903.jpg y File:Graphite-208904.jpg (CC BY-SA 3.0, Robert M. Lavinsky) |
| calcedonia | mineral | Minerales | C | 2 | Commons: File:Chalcedony (GeoDIL number - 847).jpg (CC0, Shannon Heinle) y File:Purple chalcedony (Ethiopia) 1.jpg (CC BY 2.0, James St. John) |
| calcantita | mineral | Minerales | C | 1 | Commons: File:Chalcanthite-202061.jpg (CC BY-SA 3.0, Robert M. Lavinsky) |
| borax | mineral | Minerales | C | 1 | Commons: File:Borax crystals.jpg (dominio público, Aram Dulyan) |
| corneana | roca | Rocas | C | 1 | Commons: File:Hornfels.jpg (dominio público, User Fed); regla recortada |
| sal-gema | roca | Rocas | C | 2 | Commons: File:Halit (NaCl) - Kopalnia soli Wieliczka, Polska.jpg (CC BY-SA 4.0, Lech Darski) y File:Halite-rock-salt-inowroclaw-poland.jpg (CC BY-SA 4.0, Zbynek Burival) |
| toba-volcanica | roca | Rocas | C | 2 | Commons: File:Guadalupe Tuff.jpg (CC BY-SA 4.0, Ivan Fernanadez 1011) y File:Tuff (GeoDIL number - 463).jpg (CC0, Darla Sondrol) |
| fosforita | roca | Rocas | C | 1 | Commons: File:Peloidal phosphorite Phosphoria Formation Simplot Mine Idaho.jpg (CC BY 2.0, James St. John) |
| asteroideos | fosil | Fósiles | C | 1 | Commons: File:Promopalaeaster fossil starfish (…) 1.jpg (CC BY 2.0, James St. John) |
| diente-de-megalodon | fosil | Fósiles | C | 2 | Commons: File:Megalodon Tooth.jpg (CC BY-SA 4.0, Fred Cherrygarden) y File:Megalodon tooth fossil, Florida, USA.jpg (CC BY-SA 4.0, Adam Kelliher) |
| rudistas | fosil | Fósiles | C | 2 | Commons: File:RudistCretaceousUAE.jpg (dominio público, Wilson44691; barra roja recortada) y File:Sezione di Rudista.jpg (CC BY-SA 4.0, Bramfab) |
| icnitas-dinosaurio | fosil | Fósiles | C | 2 | Commons: File:Caririchnium leonardii (…) 31.jpg y 17.jpg (CC BY 2.0, James St. John) |
| caldera-volcanica | estructura-geologica | Estructuras y relieve | C | 2 | Commons: File:The Santorini Caldera.jpg (CC BY 2.0, Steve Jurvetson) y File:Aniakchak-caldera alaska.jpg (dominio público, NPS) |
| cuello-volcanico | estructura-geologica | Estructuras y relieve | C | 2 | Commons: File:Neck di Motta Sant' Anastasia.jpg (CC BY-SA 4.0, Fiorenzo Fiorenza) y File:Fischer's Tower… (CC BY 4.0, Shadychiri; persona recortada) |
| dique-volcanico | estructura-geologica | Estructuras y relieve | C | 2 | Commons: File:Diabase dyke, Agawa Rock 1.JPG y 2.JPG (CC BY-SA 3.0, Fungus Guy) |
| estratificacion-cruzada | estructura-geologica | Estructuras y relieve | C | 2 | Commons: File:Cross bedding in Aztec Sandstone… (CC BY-SA 2.0, BLM Nevada) y File:Sandstone Cross-bedding (5930953092).jpg (dominio público, Zion N.P.) |
| grietas-desecacion | estructura-geologica | Estructuras y relieve | C | 2 | Commons: File:Mudcracks (Canyon de Chelly…) 1.jpg (CC BY 2.0, James St. John) y File:Desiccation cracks 810-0950 1.jpg (CC BY-SA 4.0, Mozzihh) |
| pliegue-chevron | estructura-geologica | Estructuras y relieve | C | 2 | Commons: File:Chevron folds in Mallorca (2).jpg y (3).jpg (CC BY 2.0, Graeme Churchard) |
| galaxia-de-bode | espacio | Espacio | C | 2 | Commons: File:M81 Bode galaxy in Ursa major.png (CC BY 4.0, Juan lacruz) y File:M81.jpg (CC BY-SA 4.0, Ken Crawford) |
| nebulosa-trifida | espacio | Espacio | C | 2 | Commons: File:Trifid Nebula in visible light (eso1504g).jpg (CC BY 4.0, ESO/Gábor Tóth) y File:ESO-Trifid Nebula.jpg (CC BY 3.0, ESO) |
| nebulosa-de-carina | espacio | Espacio | C | 2 | Commons: File:Carina Nebula by ESO.jpg (CC BY 4.0, ESO) y File:ESO - The Carina Nebula (by).jpg (CC BY 4.0, ESO/IDA/Danish) |
| galaxia-del-escultor | espacio | Espacio | C | 2 | Commons: File:The Sculptor Galaxy, NGC 253 (noao-ngc253).jpg (CC BY 4.0, T.A. Rector/NOAO) y File:Sculptor Galaxy, NGC 253 (noao-ngc-253).jpg (CC BY 4.0, SSRO/PROMPT/CTIO) |
| nebulosa-omega | espacio | Espacio | C | 2 | Commons: File:The star formation region Messier 17.jpg (CC BY 4.0, ESO) y File:Omega Nebula.jpg (dominio público, NASA/ESA/J. Hester) |

- **Pendientes que entran**: `pirolusita-dendritica` (dendritas de manganeso) y `asteroideos` (estrella de mar fósil), con la ficha que ya tenían, ahora con foto limpia. Siguen en `lotes/pendientes-foto/` **`klippe`** (solo paisajes, monedas o esquemas) y **`makemake`** (solo recreaciones artísticas).
- **Rocas**: se quedan en 4 de las 6 pedidas. No había foto limpia de `cataclasita` (clips de museo o micrografías con escala), `peperita` (moneda o paisaje), `aglomerado volcánico`, `skarn` ni `hialoclastita` (grafitis, herramientas o agua); `corneana`, `sal gema`, `toba volcánica` y `fosforita` sí entran.
- **Minerales**: se completó con `cuarzo`, `grafito`, `calcedonia`, `calcantita` y `bórax`, minerales comunes que faltaban; `dolomita` se descartó porque sus fotos no llegan a 700 px tras el recorte.
- **Estructuras**: `caldera volcánica`, `cuello volcánico`, `dique volcánico`, `estratificación cruzada`, `pliegue en chevrón` y `grietas de desecación`. La estratificación gradada se cambió por grietas de desecación porque las fotos disponibles llevaban escala o martillo.
- **Foto dudosa**: ninguna pasó a `img/dudosas/`.
- `python3 herramientas/validar_lote.py 1601-1700`: «lote correcto» en estas muestras.

## Lote 17 · Histología y microorganismos (t_9e5ac6e4)

| Muestra | Tipo | Grupo | Prioridad | Fotos | Fuente y crédito |
| --- | --- | --- | --- | --- | --- |
| pulmon-alveolos | histologia | Histología | C | 3 | Commons: File:Normal lung (5414785258).jpg, File:Normal lung; bronchiole (3627471928).jpg y File:Normal lung (3660695207).jpg (CC BY-SA 2.0, Yale Rosen) |
| ganglio-espinal | histologia | Histología | C | 2 | Commons: File:SFEC-2012-EXP-DOG-SPINAL GANGLION-H&E008.JPG y H&E009.JPG (CC BY-SA 3.0, Merlin-UK) |
| intestino-delgado | histologia | Histología | C | 2 | Commons: File:SFEC-2012-EXP-CAT-JEJUNUM-MASSON001.JPG y MASSON003.JPG (CC BY-SA 3.0, Merlin-UK) |
| medula-espinal-neuronas | histologia | Histología | C | 1 | Commons: File:Multipolárne neuróny, Multipolar neurons - medulla spinalis.jpg (CC BY-SA 4.0, Falty14); viñeta del ocular recortada |
| sustancia-gris-blanca | histologia | Histología | C | 1 | Commons: File:Grey matter and white matter - very high mag.jpg (CC BY-SA 3.0, Nephron) |
| euglena-sp | histologia | Microorganismos | C | 2 | Commons: File:Euglena sp (250 19) Euglena sp. (protozoan).jpg y File:Euglena sp (947 12).jpg (CC BY-SA 3.0, Josef Reischig); barra de 0,1 mm recortada |
| stentor-coeruleus | histologia | Microorganismos | C | 1 | Commons: File:GH13 Stentor coeruleus 20X.tif (CC BY-SA 4.0, ValeSer23) |
| chlamydomonas-sp | histologia | Microorganismos | C | 1 | Commons: File:Chlamydomonas (10000x).jpg (dominio público, Dartmouth Electron Microscope Facility); pie con escala recortado |

- **Lista de Histología**: las filas B y C de `claude/visu-total-lista.md` ya estaban publicadas (con el mismo id o sinónimo) o no tienen foto válida. Quedan fuera por no haber micrografía limpia: `anclaxe-ou`, `aparato-de-golgi`/`dictiosoma`, `atp-sintetasa`, `espliciosoma`, `inmunoglobulina-m`, `polirribosoma`, `ribozima`, `test-indol` (rótulos, esquemas o EM pequeña) y los de tipo molecular (`crispr-cas9`, `tirosina`). Por eso el grupo se completó con cortes clásicos que faltaban en el `deck`: pulmón, ganglio espinal, intestino delgado, médula espinal y sustancia gris/blanca.
- **Microorganismos**: todas las filas B y C de la lista estaban ya publicadas (E. coli, Klebsiella, Serratia, Shigella, Yersinia, Proteus, Citrobacter, Morganella, Enterobacter, ciliados y virus). `Providencia rettgeri` no tiene fotos en Commons y `Vibrio cholerae` solo placas con manos, rotulador o fondo de ventana. Se completó con tres protistas de microscopio: `Euglena sp.`, `Stentor coeruleus` y `Chlamydomonas sp.`.
- **Siguen pendientes** en `lotes/pendientes-foto/Histologia.json`: `desmosomas` (TEM de 640 px o con rótulos TJ/AJ/DS) y `boton-gustativo` (las dos fotos del lote 11 se retiraron en verificación; el resto son dibujos o macro de la lengua).
- **Fotos**: revisadas a tamaño final (hoja de contactos y una a una). Se recortaron la viñeta del ocular de `medula-espinal-neuronas`, las barras de escala de las dos `euglena` y el pie con escala de `chlamydomonas-sp`. Ninguna pasó a `img/dudosas/`.
- `python3 herramientas/validar_lote.py 1601-1700`: «lote correcto».

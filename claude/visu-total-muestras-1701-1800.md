

## Lote 18 · Vertebrados (t_86105cca, deepseek) — 2026-12-11

Cupo de la tarjeta: Peces 6, Anfibios y Reptiles 4, Aves 10, Mamíferos 3 (~23). Se entregan **8 muestras y 13 fotos**: Peces 1, Reptiles 2, Aves 2, Mamíferos 3.

| id | tipo | Grupo | Prioridad | Fotos | Origen de las fotos |
| --- | --- | --- | --- | --- | --- |
| pollachius-virens | animal | Peces | C | 2 | iNaturalist: obs. 104912104 (CC BY-SA, Tony Gilbert) y obs. 220062678 (CC BY, Josiah Londerée) |
| lacerta-viridis | animal | Reptiles | B | 2 | iNaturalist: obs. 15182837 y 279911928 (CC BY, Lennart Hudel / Gleb Barmashenko) |
| acanthodactylus-maculatus | animal | Reptiles | C | 2 | iNaturalist: obs. 257691000 (CC0, karimattouche) y obs. 63959334 (CC0, terolinjama) |
| aerodramus-fuciphagus | animal | Aves | C | 2 | iNaturalist: obs. 347697881 (CC BY, Andrew Holle) y obs. 221422013 (CC BY, avocat) |
| aerodramus-vanikorensis | animal | Aves | C | 2 | iNaturalist: obs. 192140486 (CC BY, Jay Pruett) y obs. 190747707 (CC BY, Forest Botial-Jarvis) |
| rhinolophus-mehelyi | animal | Mamíferos | C | 1 | iNaturalist: obs. 349619108 (CC BY, Sylvain Eichhorn) |
| sorex-coronatus | animal | Mamíferos | C | 1 | iNaturalist: obs. 9209423 (CC0, simontonge) |
| sorex-minutus | animal | Mamíferos | C | 1 | iNaturalist: obs. 87996104 (CC0, gustavociacco) |

- **Pendientes resueltos**: `pollachius-virens` (4.º intento) y `aerodramus-fuciphagus` (3.º), que estaban en `lotes/pendientes-foto/Peces.json` y `Aves.json`, entran por fin con fotos de ejemplares vivos en su medio (banco y peces bajo un embarcadero; salangana en vuelo). Se borran de los ficheros de pendientes.
- **Siguen pendientes**: `sprattus-sprattus` (Peces): las únicas fotos con licencia válida son de ejemplar muerto en mano, sobre un yunque o con regla. `lepidorhombus-boscii` y `argentina-silus` (Peces): solo ejemplares muertos en hielo, bandeja o cubierta. `apus-niansae` (Aves): la única foto de Commons (Zieger M, CC BY 4.0) es un vencejo diminuto en el cielo (unos 120 px en el original), no sirve. Los cuatro siguen con ficha y pistas.
- **Grupos agotados en la lista**: en Anfibios no queda ninguna fila B ni C libre (las cuatro libres son sinónimos ya publicados: `triturus-vulgaris` = `lissotriton-vulgaris`, `lacerta-monticola` = `iberolacerta-monticola`, `bufo-calamita` = `epidalea-calamita`, y `crocodylus-sp.` no es un anfibio). En Aves, las 120 filas B/C están en el `deck` o son erratas de especies ya publicadas (`apus-melba` = `tachymarptis-melba`, `aquila-pomarina` = `clanga-pomarina`, `hirundo-daica`/`cecropis-daica` = `cecropis-daurica`, `bureo-lagopus` = `buteo-lagopus`, `tetrax-tetrao` = `tetrax-tetrax`, `lagopus-mutus` = `lagopus-muta`, `percnopterus-*` = `neophron-percnopterus`, `falco-biroides` = `falco-biarmicus`) o no tienen foto limpia (`aerodramus-maximus`, `a. vanikorensis` ya entra, `caprimulgus-badius`, `riparia-congica`, `phasianus-mongolicus`). En Mamíferos, las libres son mayormente musarañas y topos exóticos sin foto utilizable, salvo las tres elegidas.
- **Peces**: de las 70 filas, 30 siguen libres y son casi todas de aguas profundas (`Cyclothone`, `Gonostoma`, `Bathylagus`, `Nansenia`, `Lepidion`, `Mora`, `Molva`, `Microstoma`…). Se probaron iNaturalist y Commons para 15 de ellas: no hay ni una toma de animal vivo y limpio (solo ejemplares en hielo, cubierta o conservados). Por eso Peces se queda en 1 muestra nueva.
- **Sinónimos y duplicados comprobados** contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/`: ningún id repetido. `lacerta-viridis` no estaba (en la Península vive `lacerta-bilineata`, que sí está publicada) y sus fotos se guardan como `-3`/`-4` porque los nombres `-1`/`-2` ya figuran en `creditos.json` sin tarjeta publicada.
- **Nombres**: todos con el nombre aceptado actual (`Acanthodactylus maculatus`, `Rhinolophus mehelyi`, `Sorex coronatus`, `Sorex minutus`); sin cambios taxonómicos recientes.
- **Fotos**: 13 webp de ~800 px y ≤84 KB, fondo natural conservado; revisadas en hoja de contactos y a tamaño final. Descartadas por manos, ejemplar muerto, ave demasiado pequeña o fondo artificial: `sprattus-sprattus` (3), `lepidorhombus-boscii` (6), `argentina-silus` (3), `gaidropsarus-argentatus` (2), `molva-dypterygia` (1), `coilia-dussumieri` (4), `crocidura-suaveolens` (8), `sorex-minutus` (7 de 10), `sorex-coronatus` (6 de 7), `aerodramus-maximus`, `riparia-congica`, `caprimulgus-badius`, `apus-niansae`, `rhinolophus-mehelyi` (la segunda toma de la misma obs., casi igual). Ninguna pasó a `img/dudosas/`: las descartadas eran claramente malas.
- `python3 herramientas/validar_lote.py 1701-1800`: «lote correcto» en estas 8 muestras.

## Lote 18 · Invertebrados (t_9515f554)

| Muestra | Tipo | Grupo | Prioridad | Fotos | Fuente y crédito |
| --- | --- | --- | --- | --- | --- |
| hydroporus-palustris | animal | Insectos | C | 2 | iNaturalist: obs. 358028593 (CC0, f_biguzzi) y obs. 385540645 (CC BY, zoobiolog) |
| graphoderus-cinereus | animal | Insectos | C | 2 | iNaturalist: obs. 363344534 y 358684604 (CC BY, Viktor Strenada) |
| hydroporus-memnonius | animal | Insectos | C | 2 | iNaturalist: obs. 310721836 (CC BY, Kim P.-Schmidt), dorsal y ventral |
| hyphydrus-ovatus | animal | Insectos | C | 2 | iNaturalist: obs. de Sean Hartnett y Johan Kjær Prehn (CC BY) |
| nido-de-vespa-velutina | animal | Insectos | B | 2 | iNaturalist: obs. 127053973 y 124904986 (CC0, vespawatch) |
| blattella-germanica | animal | Insectos | C | 2 | iNaturalist: obs. 259235450 (CC0, a0959kedi) |
| perla-marginata | animal | Insectos | B | 2 | iNaturalist: obs. 312851313 (CC BY, Jannis Ackermann) y obs. de luluchouette (CC BY) |
| balanus-sp | animal | Otros artrópodos | B | 2 | iNaturalist: obs. de LJ Moore-McClelland y Dmitry Ivanov (CC BY) |
| cribraria-cribraria | animal | Moluscos | C | 2 | iNaturalist: obs. 237425746 (CC BY, Debra Baker), dorso y base |
| perumytilus-purpureus | animal | Moluscos | C | 2 | iNaturalist: obs. 32852597 (CC BY, Sandy Rae) y obs. de Boris Valderrama (CC BY); marca de agua recortada |
| plica-gibbosa | animal | Moluscos | C | 1 | iNaturalist: obs. 10618241 (CC BY, Even Dankowicz) |
| zygochlamys-delicatula | animal | Moluscos | C | 1 | iNaturalist: obs. 26216122 (CC BY, Javier) |
| branchiostoma-lanceolatum | animal | Otros invertebrados | B | 1 | iNaturalist: foto 630426340 (CC BY 4.0, Adi Peter); regla recortada |
| solaster-endeca | animal | Otros invertebrados | C | 2 | iNaturalist: fotos 609672912 (Vsevolod Rudyi) y 637483633 (Sean Vanderluit), CC BY 4.0 |

- **Grupos y cupo**: Insectos 7, Otros artrópodos 1, Moluscos 4, Otros invertebrados 2 (14 muestras). El cupo de la tarjeta era ~10/4/6/4; el resto de filas B y C de esos cuatro grupos ya estaba publicado (a veces con otro id o con errata: `chazara-briseis`, `apamea-lithoxylaea`, `adalia-bipunctata`, `polybius-depurator`, `turritella-sp`, `ascidia-sp`, `nepa-cinerea`…) o no tiene foto con licencia válida y limpia.
- **Sinónimos y duplicados**: comprobados contra `deck.js` y `lotes/*/*.json` por id **y por nombre** (la primera pasada por id falló con `chazara-briseis` y `hipparchia-fidia`, ya publicadas; sus fotos se restauraron con `guardia_publicadas.py --arreglar`). `glycimeris-glycimeris` = `Glycymeris glycymeris` y `haliotis-lamellosa` = `Haliotis tuberculata`, ya publicadas: no se repiten.
- **Nombres**: `Liocarcinus depurator` se publicó como `Polybius depurator`, no se repite. `Perla marginata` (Plecoptera) venía clasificada en Moluscos en la lista y `Solaster endeca` en Otros artrópodos: se colocan en su grupo correcto (Insectos y Otros invertebrados).
- **Fotos descartadas por no ser limpias**: `tapinoma-erraticum` (dedos, etiquetas, hormigas diminutas), `chaetopterus-variopedatus` (tubo irreconocible, marca de agua), `macropodia-tenuirostris`, `inachus-leptochirus` y `turritopsis-nutricula` (solo CC BY-NC o especímenes en frasco con etiqueta), `mytilaster-minimus` y `crenella-decussata` (fotos de lote del museo con etiquetas y tubos), `hydroides-norvegicus` y `lanterna-de-aristoteles` (Commons bloqueado por límite de peticiones al terminar el lote; quedan para otro lote).
- **Fotos dudosas**: ninguna pasó a `img/dudosas/` ni a `claude/fotos-dudosas.json`.
- `python3 herramientas/validar_lote.py 1701-1800`: sin fallos en estas 14 muestras (los avisos que quedan son de otros grupos del mismo lote).

## 14. Lote 18, plantas, hongos y líquenes (t_82debe43, deepseek) — 2026-12-11

Cupo de la tarjeta: Plantas 14, Hongos y líquenes 4 (~18). Se entregan **15 plantas y 4 hongos/líquenes** (19 muestras, 52 fotos) en `lotes/1701-1800/Plantas.json` y `lotes/1701-1800/Hongos.json`, todas de prioridad C, con ficha de 6 líneas y 2 pistas.

| id | Grupo | Fotos | Origen de las fotos |
| --- | --- | --- | --- |
| asphodelus-aestivus | Plantas | 3 | iNaturalist (CC BY) |
| foeniculum-vulgare | Plantas | 3 | iNaturalist (CC0 y CC BY, zebedeugalinha) |
| dipsacus-fullonum | Plantas | 2 | iNaturalist (CC BY) |
| buxus-sempervirens | Plantas | 3 | iNaturalist (CC BY y CC0) |
| spartium-junceum | Plantas | 2 | iNaturalist (CC BY y CC0) |
| populus-nigra | Plantas | 3 | iNaturalist (CC0) |
| juglans-regia | Plantas | 3 | iNaturalist (CC0 y CC BY) |
| ulmus-minor | Plantas | 2 | iNaturalist (CC0 y CC BY) |
| ficus-carica | Plantas | 3 | iNaturalist (CC BY y CC0) |
| malva-sylvestris | Plantas | 3 | iNaturalist (CC BY y CC0) |
| helleborus-foetidus | Plantas | 3 | iNaturalist (CC BY y CC0) |
| polystichum-setiferum | Plantas | 3 | iNaturalist (CC BY) |
| tortula-muralis | Plantas | 3 | iNaturalist (CC BY y CC0) |
| fucus-serratus | Plantas | 3 | iNaturalist (CC0) |
| nitella-flexilis | Plantas | 2 | iNaturalist (CC BY, Ane Hos) |
| suillus-luteus | Hongos y líquenes | 3 | iNaturalist (CC0 y CC BY) |
| tricholoma-terreum | Hongos y líquenes | 3 | iNaturalist (CC BY) |
| marasmius-oreades | Hongos y líquenes | 3 | iNaturalist (CC0 y CC BY) |
| cladonia-pyxidata | Hongos y líquenes | 2 | iNaturalist (CC BY) |

- **Pendiente resuelto**: `nitella-flexilis` (Plantas, C) estaba en `lotes/pendientes-foto/Plantas.json` desde el lote 17. Entra con dos fotos subacuáticas del alga sobre fondo de arena, sin manos ni bandejas (iNaturalist, CC BY). El fichero `lotes/pendientes-foto/Plantas.json` queda **vacío**. `lotes/pendientes-foto/Hongos.json` ya estaba vacío y sigue vacío.
- **Lista agotada en ambos grupos**: las filas B libres de Plantas son siete y todas inservibles (`jacinto-de` es una variedad de cuarzo; `drosera-rotudifolia`, `gramínea:-bromus`, `phyllitis-scolopendrium.` y `vaccinum-mytilus` son erratas de especies ya publicadas; `lingulodinium-polyedra` y `oscillatoria-limosa` son microalgas sin micrografía limpia). En Hongos y líquenes las tres B libres son erratas o nombres no identificables (`emandinea-punctata`, `garantiana-sp.`, `ramalina-delicata`) y no hay ninguna C libre. Por eso las 19 muestras son taxones C del grupo que faltaban en el `deck`, elegidos entre los más habituales en los visus.
- **Sinónimos comprobados** contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/`: ninguno de los 19 ids ni de sus nombres estaba publicado (`Sorbus aria` = `Aria edulis`, ya en el deck, por eso no se usa). Nombres con la grafía aceptada actual.
- **Fotos**: 52 webp de ~800 px y ≤86 KB, fondo natural conservado (seres vivos), revisadas en hojas de contactos de 6 y después a tamaño final. Descartadas por manos, fondos negros o de estudio, ejemplares diminutos, dibujos o tomas casi iguales: `eucalyptus-globulus` (todas eran corteza o hojas sobre fondo negro), `foeniculum-vulgare` (las primeras candidatas solo tenían hojas; se sustituyeron por umbelas, mata y roseta), `asphodelus-aestivus` (4 de 10), `dipsacus-fullonum` (6), `buxus-sempervirens` (2), `spartium-junceum` (5), `ficus-carica` (4), `tortula-muralis` (4), `fucus-serratus` (5), `tricholoma-terreum` (3), `marasmius-oreades` (4), `cladonia-pyxidata` (7, casi todas mostraban otro liquen foliáceo). Ninguna pasó a `img/dudosas/`: las descartadas eran claramente malas.
- `python3 herramientas/validar_lote.py 1701-1800`: «lote correcto» en las 19 muestras.


## Lote 18 · Histología y microorganismos (t_2d0abf17, deepseek) — 2026-12-11

Cupo de la tarjeta: Histología 5, Microorganismos 3 (~8). Se entregan **5 de histología y 3 de microorganismos** (8 muestras, 10 fotos) en `lotes/1701-1800/Histologia.json` y `lotes/1701-1800/Microorganismos.json`. Todas de prioridad C: las filas B y C de la lista para estos dos grupos ya están publicadas (con su id o sinónimo) o no tienen micrografía limpia.

| id | Grupo | Fotos | Origen de las fotos |
| --- | --- | --- | --- |
| estomago | Histología | 2 | Commons: CoRus13 (CC BY-SA 4.0) y Nephron (CC BY-SA 3.0) |
| piel | Histología | 1 | Commons: Mikael Häggström (CC0) |
| traquea | Histología | 2 | Commons: Magscope (CC BY-SA 4.0), detalle y conjunto |
| glandula-submaxilar | Histología | 1 | Commons: Wbensmith (CC BY 3.0) |
| intestino-grueso | Histología | 1 | Commons: Ed Uthman (CC BY-SA 2.0) |
| amoeba-proteus | Microorganismos | 2 | Commons: Cymothoa exigua (CC BY-SA 3.0) y SmallRex (CC BY-SA 4.0) |
| diatomea | Microorganismos | 2 | Commons: Djpmapfer (CC BY-SA 4.0) y Kristian Peters (CC BY-SA 3.0) |
| radiolaria | Microorganismos | 1 | Commons: Frank Fox (CC BY-SA 3.0 de) |

- **Pendientes de estos grupos**: `desmosomas` (Histología, B, Cantabria) sigue en `lotes/pendientes-foto/Histologia.json`, octavo lote. Las dos TEM de Commons siguen midiendo 640×480 (mínimo 700 px) y el resto son esquemas rotulados. `boton-gustativo` (Histología, B, Galicia) también sigue pendiente: las micrografías de botones gustativos de perro (John Alan Elson) llevan la marca de agua «Dog taste buds · 3dham.com» incrustada y las demás son dibujos, macro de lengua o cortes con viñeta.
- **Lista agotada en ambos grupos**: las filas B de Histología libres son ultraestructura o moléculas (`anclaxe-ou`, `aparato-de`, `atp-sintetasa`, `atpasa.-atp`, `axonema`, `espliciosoma.-maduración`, `inmunoglobulina-m`, `polirribosoma`, `ribozima`, `crispr-cas9.`, `tirosina`, `test-indol`) sin micrografía limpia; el resto son duplicados de fichas ya publicadas (`sección-tubo`, `tejido-pancreático`, `musculo-estriado`, `glóbulos-vermellos`, `fotorreceptores.-conos`, `corte-de`, `tecido-muscular`). En Microorganismos, `ebolavirus-sp`, `virus-bacteriófago`, `giardia-sp`, `blepharisma-sp`, `spirulina-sp`, `vorticella-sp` y `conjugación-de` ya están publicados con otro id, y `providencia-rettgeri` y `serratia-marcescens` no tienen foto limpia.
- **Sinónimos comprobados** contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/`: ningún id ni nombre de las 8 muestras estaba publicado. `diatomita` (roca) y `traqueidas` no se confunden con `diatomea` ni `traquea`.
- **Fotos**: revisadas en hojas de contactos y después a tamaño final. Descartadas: esófago (etiquetas 1.1/2.1/8 y logo 20x; viñeta de ocular; puntero negro), estómago con puntero, bazo y timo de Reischig (barra de escala con texto), bazo/timo de Bhuvana Syama y Veeresh (dibujos rotulados), placenta (Reischig con barra; Wellcome es un grabado), cordón umbilical (viñeta), apéndice y endometrio (viñeta), amígdala (corte roto y plegado), hígado de oveja (foto de órgano con números), tráquea Wellcome (grabado), radiolaria de Grobe (SEM con barra y texto) y de Berkshire (campo de restos sin forma reconocible), ameba Fritzmann (viñeta azul). A la tráquea de Magscope se le recortó la barra «500 µm»; a la ameba de Cymothoa, un resto en el borde derecho. Ninguna foto pasó a `img/dudosas/`: las descartadas eran claramente malas.
- `python3 herramientas/validar_lote.py 1701-1800`: «lote correcto».

## Lote 18 · Geología, espacio y fósiles (t_ae8879c2, deepseek) — 2026-12-11

Cupo de la tarjeta: Minerales 6, Rocas 6, Fósiles 4, Estructuras 6, Espacio 5 (~27). Se entregan **19 muestras y 29 fotos**: Minerales 5, Rocas 3, Fósiles 4, Estructuras 3, Espacio 4. Las filas B/C de la lista para estos cinco grupos ya estaban publicadas casi todas (por id o por sinónimo) o no tenían foto limpia, así que la mayoría entra como prioridad C eligiendo tipos de visu que faltaban en el `deck`.

| id | tipo | Grupo | Prioridad | Fotos | Origen de las fotos |
| --- | --- | --- | --- | --- | --- |
| caolinita | mineral | Minerales | C | 2 | Commons: Shannon Heinle, GeoDIL 2357 y 2356 (CC0) |
| actinolita | mineral | Minerales | C | 2 | Commons: Didier Descouens (CC BY-SA 3.0) y Shannon Heinle, GeoDIL 1706 (CC0) |
| piromorfita | mineral | Minerales | C | 1 | Commons: Rob Lavinsky, Pyromorphite-gh2b (CC BY-SA 3.0) |
| carnalita | mineral | Minerales | C | 1 | Commons: Miguelsierra (CC BY-SA) |
| dolomita | mineral | Minerales | B | 2 | Commons: Rob Lavinsky, Dolomite-36949 y Dolomite-es124c (CC BY-SA 3.0) |
| formacion-hierro-bandeado | roca | Rocas | C | 2 | Commons: James St. John, jaspilitas de Temagami (CC BY 2.0) |
| lumaquela | roca | Rocas | C | 2 | Commons: James St. John, coquina de Cayo Costa (CC BY 2.0) |
| calcarenita | roca | Rocas | C | 2 | Commons: James St. John, caliza oolítica de Salem (CC BY-SA 4.0) |
| spirifer | fosil | Fósiles | B | 1 | Commons: Ghedoghedo, Spirifer striatus (CC BY-SA 3.0) |
| phacops | fosil | Fósiles | B | 2 | Commons: Daderot (CC0) y Museo de Gagliole (CC0) |
| productus | fosil | Fósiles | C | 1 | Commons: USGS, Productus crawfordsvillensis (dominio público) |
| tentaculitos | fosil | Fósiles | C | 1 | Commons: James St. John, Tentaculites en caliza (CC BY 2.0) |
| arco-natural | estructura-geologica | Estructuras y relieve | C | 2 | Commons: Cacophony, Landscape Arch (CC BY-SA 3.0) y Jakub Hałun, Dyrhólaey (CC BY 4.0) |
| seta-de-roca | estructura-geologica | Estructuras y relieve | C | 1 | Commons: JosephAmodio, Mushroom Rock de Gozo (CC BY-SA 4.0) |
| diaclasa | estructura-geologica | Estructuras y relieve | C | 2 | Commons: James St. John, calizas diaclasadas de Mammoth Cave (CC BY 2.0) |
| galaxia-molinete | espacio | Espacio | B | 2 | ESA/Hubble heic0602a (CC BY 4.0) y NASA/JPL PIA15630 (dominio público) |
| nebulosa-del-velo | espacio | Espacio | B | 1 | ESA/Hubble heic1520a (CC BY 4.0) |
| nebulosa-de-la-burbuja | espacio | Espacio | B | 1 | ESA/Hubble heic1608a (CC BY 4.0) |
| nebulosa-roseta | espacio | Espacio | B | 1 | NASA/JPL PIA13028 (dominio público) |

- **Pendientes de estos grupos**: siguen en `lotes/pendientes-foto/` `klippe` (Estructuras) y `makemake` (Espacio); no hay fotos limpias de un klippe real ni de Makemake (solo recreaciones artísticas o puntos sin detalle). La entrada `pirolusita-dendritica` era obsoleta (ya publicada en `lotes/1601-1700/`) y se retira.
- **Sinónimos comprobados** contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/`: `dolomita` (mineral) es distinta de `dolomia` (roca); `actinolita` no es `hornblenda`; `galaxia-molinete` no es `galaxia-remolino`; y `tentaculitos` no es `tentaculitos-1` (ese nombre de fichero estaba huérfano en `img/`, sin tarjeta, así que la foto nueva se guarda como `tentaculitos-2.webp`). Ningún id estaba publicado.
- **Fotos descartadas** al revisar las hojas de contactos: caliza litográfica (grabado de cantera y paisaje con edificios), basalto almohadillado (fotos azuladas bajo el agua y afloramiento con hierba, sin recorte limpio), pliegue isoclinal (muestra sobre acículas de pino y roca oscura ilegible), ofiuroideos (losas de museo con alfileres), fusulínidos y flecha litoral (ninguna candidata con licencia válida llegó a 700 px), conodontos (láminas con letras y barras de escala), margocaliza (solo concreciones), espilita (mapa y vitrina), horst y graben (esquemas y paisajes sin falla clara) y molybdenita/rutilo (fotos ambiguas con otros minerales). También se descartaron la segunda foto de piromorfita (matriz negra), la de carnalita sobre fondo negro sin recortar, la de spirifer con ruido de compresión, la de tentaculitos sin fósiles visibles y la segunda del Velo (casi idéntica a la primera).
- Wikimedia Commons devolvió HTTP 429 en `api.php`, `Special:FilePath` y `upload.wikimedia.org` durante casi todo el lote; las fotos se bajaron con `commons.wikimedia.org/w/thumb.php` (sin CDN), que sí funcionó.
- **Ninguna foto pasó a `img/dudosas/`**: las descartadas eran claramente malas.
- `python3 herramientas/validar_lote.py 1701-1800`: «lote correcto».

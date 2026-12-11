# Lote 1901-2000 — muestras

## Lote 20 · Histología y microorganismos (t_3fddffd0, deepseek) — 2026-12-11

Cupo de la tarjeta: Histología 5, Microorganismos 3 (~8). Se entregan **5 muestras y 10 fotos**, todas de Histología; Microorganismos no suma (ver abajo). Las cinco son cortes clásicos que faltaban en `deck.js`, todas de prioridad C, con dos micrografías cada una de Wikimedia Commons.

| id | tipo | Grupo | Prioridad | Fotos | Origen de las fotos |
| --- | --- | --- | --- | --- | --- |
| higado | histologia | Aparato digestivo | C | 2 | Commons: Josef Reischig (CC BY-SA 3.0) |
| rinon-corteza | histologia | Aparato excretor | C | 2 | Commons: Josef Reischig (CC BY-SA 3.0) |
| bazo | histologia | Sistema linfático | C | 2 | Commons: Josef Reischig (CC BY-SA 3.0) |
| timo | histologia | Sistema linfático | C | 2 | Commons: Josef Reischig (CC BY-SA 3.0) y Nephron (CC BY-SA 3.0) |
| arteria-elastica | histologia | Aparato circulatorio | C | 2 | Commons: Otávio Astor Vaz Costa (CC BY 4.0) y Yale Rosen (CC BY-SA 2.0) |

- **Filas B y C de la lista agotadas en los dos grupos.** Las filas B libres de Histología y de Microorganismos están ya publicadas con su id normalizado (`conos-y` → `conos-y-bastones`, `sección-tubo` → `tubo-seminifero`, `tejido-pancreático` → `tejido-pancreatico`, `vorticella-sp.` → `vorticella-sp`, `virus-do` → `tobamovirus-tabaci`, etc.) o son ultraestructura y moléculas sin micrografía limpia. Por eso se completó con cortes clásicos de órgano que no estaban en `deck.js`, como en los lotes 11, 17 y 19.
- **Microorganismos no suma muestras:** el grupo tiene ya 33 muestras publicadas frente a las 25 del encargo. Las dos filas C libres (`providencia-rettgeri` y `serratia-marcescens`) siguen sin foto limpia: las placas de colonias llevan rotulador, guante o borde de placa. Quedan como estaban, ya documentadas en `claude/pendientes-foto.md`.
- **`desmosomas` y `botón-gustativo`** (Histología, B) siguen pendientes, con su ficha y pistas en `lotes/pendientes-foto/Histologia.json`. Las TEM de desmosoma de Commons miden 640×480 (mínimo 700 px) y llevan rótulos TJ/AJ/DS; del botón gustativo solo hay dibujos, macro de lengua y una SEM de papila con barra de 100 µm.
- **Recortes hechos en las fotos:** se quitó la barra de escala con texto de las cuatro micrografías de Reischig (esquina inferior) y se reencodó `timo-1` para no pasar de 80 KB. Las candidatas con rótulos, flechas, viñeta de ocular o barra sobre el tejido (esófago de Guido Fregapani, glándula suprarrenal de Jpogi, diente de Reischig) se descartaron.
- `python3 herramientas/validar_lote.py 1901-2000`: las 5 muestras pasan sin fallos (el recuento global incluye los ficheros de otras tarjetas).

## Lote 20 · Plantas, hongos y líquenes (t_4168ee57, deepseek) — 2026-12-11

Cupo de la tarjeta: Plantas 14, Hongos y líquenes 4 (~18). Se entregan **18 muestras** (14 plantas y 4 hongos/líquenes), todas de prioridad C, con 2-3 fotos cada una (52 fotos) de iNaturalist con licencia CC0 o CC BY. `lotes/pendientes-foto/Plantas.json` y `Hongos.json` estaban vacíos, así que se recorrieron las filas B y C libres de `claude/visu-total-lista.md`: solo quedan erratas o sinónimos ya publicados, algas alimentarias sin especie comprobable y microalgas sin foto limpia, de modo que se completó con especies ibéricas habituales de visu que no estaban en `deck.js` (mismo criterio que en el lote 19).

| id | tipo | Familia | Prioridad | Fotos | Origen de las fotos |
| --- | --- | --- | --- | --- | --- |
| pinus-uncinata | planta | Pinaceae | C | 3 | iNaturalist CC BY (hecklemore, Matt Scott, Antoine Marnat) |
| abies-pinsapo | planta | Pinaceae | C | 3 | iNaturalist CC BY y CC0 (Lukas Schärer, thierrya, Juan Rodríguez) |
| ceratonia-siliqua | planta | Fabaceae | C | 3 | iNaturalist CC BY (Thomas Dreux, Naturalista, Duarte Frade) |
| rubus-ulmifolius | planta | Rosaceae | C | 3 | iNaturalist CC BY y CC0 (Duarte Frade, tadpole1tail, zebedeugalinha) |
| rosa-canina | planta | Rosaceae | C | 3 | iNaturalist CC BY (Patrick Hacker, Sandy Wolkenberg, Ben Deed) |
| viburnum-tinus | planta | Adoxaceae | C | 3 | iNaturalist CC BY (zebedeugalinha, Naturalista) |
| smilax-aspera | planta | Smilacaceae | C | 2 | iNaturalist CC BY (Gianni Del Bufalo, zebedeugalinha) |
| nymphaea-alba | planta | Nymphaeaceae | C | 3 | iNaturalist CC BY (zebedeugalinha, Lukas Zangl, Robert Taylor) |
| platanus-hispanica | planta | Platanaceae | C | 3 | iNaturalist CC BY y CC0 (Julien Lepage, Henry Miller, nartb) |
| acer-monspessulanum | planta | Sapindaceae | C | 2 | iNaturalist CC BY (Naturalista, ubovich) |
| salix-alba | planta | Salicaceae | C | 3 | iNaturalist CC BY y CC0 (Yves Bas, Полина Полежанкина, pete_gateley) |
| prunus-dulcis | planta | Rosaceae | C | 3 | iNaturalist CC BY y CC0 (anna_c56, Mourad Harzallah, Gonzalo Ganda) |
| tamarix-gallica | planta | Tamaricaceae | C | 3 | iNaturalist CC BY y CC0 (Dominic Gentilcore, Benjamin Bender, pete_gateley) |
| juniperus-sabina | planta | Cupressaceae | C | 3 | iNaturalist CC BY (Anis Dris, Felix Seebauer, Иван Пристрем) |
| amanita-citrina | hongo-liquen | Amanitaceae | C | 3 | iNaturalist CC BY (Yves Bas, Roland Godon, Gerry van Tonder) |
| pleurotus-eryngii | hongo-liquen | Pleurotaceae | C | 3 | iNaturalist CC BY y CC0 (Mario, szegedigombasz, Nico Hernandez) |
| ramalina-farinacea | hongo-liquen | Ramalinaceae | C | 3 | iNaturalist CC0 y CC BY (vesaoikonen, cobalt32, Jose Gutierrez Higa) |
| flavoparmelia-caperata | hongo-liquen | Parmeliaceae | C | 3 | iNaturalist CC BY y CC0 (aarongunnar, Cameron Wilkins, walruswatermelon) |

- **Filas B y C agotadas en la lista para estos grupos.** En Plantas las B libres son erratas o sinónimos ya publicados (`drosera-rotudifolia`, `gramínea:-bromus`, `phyllitis-scolopendrium.`, `vaccinum-mytilus`, `callophyllis-laciniata`, `corema-álbum`, `scenedesmus-sp.`, `atrishum-undulatum`) o no son plantas identificables (`lingulodinium-polyedra`, `oscillatoria-limosa`, `jacinto-de`); las C libres son algas alimentarias sin especie comprobable (`arame`, `hijiki`, `kombu`, `nori`, `wakame`, `dulse-palmata`) o microalgas (`mougeotia-sp`); las filas `plantas-complementaria-1…89` no tienen nombre de especie. En Hongos y líquenes, las B libres son sinónimos publicados (`aspergillus-sp`, `penicillium-sp`, `oidium-quercinum` = `erysiphe-alphitoides`, `emandinea-punctata`), una fila a nivel de género (`caloplaca`) o nombres no confirmados (`garantiana-sp.`, `ramalina-delicata`).
- **`isoetes-setacea`** (Plantas, C) se revisó y se descarta: no hay fotos utilizables de la especie (ya documentado en el lote 14).
- **`Tuber melanosporum`** se probó como hongo y se descartó: todas las fotos de Commons e iNaturalist son de mercado, con carteles, platos, cestas o manos; ninguna muestra la trufa limpia en su ambiente.
- **Ninguna muestra queda pendiente por falta de foto** en este lote y ninguna foto ha pasado a `img/dudosas/`. Se descartaron candidatas con manos, bordes de mesa, fondo negro de flash, ramas secas sin sujeto claro o fotos casi iguales.
- **Comprobación de duplicados:** ninguno de los 18 ids existe en `deck.js`, en `lotes/*/*.json` ni en `lotes/pendientes-foto/`, y se comprobaron los sinónimos de la lista (`Pinus mugo subsp. uncinata`, `Prunus amygdalus`, `Platanus hispanica`) antes de redactar.
- `python3 herramientas/validar_lote.py 1901-2000`: las 18 muestras pasan sin fallos (el recuento global incluye los ficheros de otras tarjetas).

## Lote 20 · Vertebrados (t_f0e472b9, deepseek) — 2026-12-11

Cupo de la tarjeta: Peces 6, Anfibios y Reptiles 4, Aves 10, Mamíferos 3 (~23). Se entregan **23 muestras y 46 fotos**, todas de prioridad C, con dos fotos cada una. Las filas B y C libres de la lista para estos grupos están **agotadas**: todas aparecen ya publicadas (por id o sinónimo) o no son especies ibéricas. Por eso se completó con especies ibéricas habituales de visu que no estaban en `deck.js`, como en los lotes 13, 17 y 19.

| id | tipo | Grupo | Prioridad | Fotos | Origen de las fotos |
| --- | --- | --- | --- | --- | --- |
| thalassoma-pavo | animal | Peces | C | 2 | iNaturalist: esant (CC BY-SA); hyacinthus (CC BY) |
| oblada-melanura | animal | Peces | C | 2 | iNaturalist: opisska (CC BY); ruseva (CC BY) |
| symphodus-tinca | animal | Peces | C | 2 | iNaturalist: donalddavesne (CC BY); amfstocker (CC BY) |
| epinephelus-marginatus | animal | Peces | C | 2 | iNaturalist: jeyre (CC BY); michael_bommerer (CC BY) |
| sparisoma-cretense | animal | Peces | C | 2 | iNaturalist: jeanpaulboerekamps (CC0); michael_bommerer (CC BY) |
| sciaena-umbra | animal | Peces | C | 2 | iNaturalist: shaharchaikin (CC BY) |
| triturus-pygmaeus | animal | Anfibios | C | 2 | iNaturalist: opisska (CC BY); wouterbeukema (CC BY) |
| alytes-cisternasii | animal | Anfibios | C | 2 | Commons: Benny Trapp (CC BY 3.0); FOTO-ARDEIDAS (CC BY-SA 3.0) |
| vipera-aspis | animal | Reptiles | C | 2 | iNaturalist: paologiampaoletti (CC0); gillessanmartin (CC BY-SA) |
| coronella-austriaca | animal | Reptiles | C | 2 | iNaturalist: adam1544 (CC BY); brentwhite1213 (CC BY-SA) |
| tachybaptus-ruficollis | animal | Aves | C | 2 | iNaturalist: bko98212 (CC0); ludaalimova (CC BY) |
| podiceps-cristatus | animal | Aves | C | 2 | iNaturalist: nathimble (CC BY); diegodgd (CC BY) |
| phalacrocorax-carbo | animal | Aves | C | 2 | iNaturalist: frank103 (CC BY); diegodgd (CC BY) |
| nycticorax-nycticorax | animal | Aves | C | 2 | iNaturalist: kylenessen (CC0); urusovaalina (CC BY) |
| ardea-purpurea | animal | Aves | C | 2 | iNaturalist: william_stephens (CC BY); oscaryin (CC BY-SA) |
| platalea-leucorodia | animal | Aves | C | 2 | iNaturalist: diegodgd (CC BY); alin244 (CC BY) |
| grus-grus | animal | Aves | C | 2 | Commons: Andreas Eichler (CC BY-SA 4.0) |
| recurvirostra-avosetta | animal | Aves | C | 2 | iNaturalist: urusovaalina (CC BY); christoph_moning (CC BY) |
| cuculus-canorus | animal | Aves | C | 2 | iNaturalist: ram_k (CC BY); chickenparmesan24 (CC BY) |
| luscinia-megarhynchos | animal | Aves | C | 2 | iNaturalist: little-grey-bird (CC BY); rober025 (CC BY) |
| delphinus-delphis | animal | Mamíferos | C | 2 | iNaturalist: chilipossum (CC BY); gavin_skeen (CC BY) |
| marmota-marmota | animal | Mamíferos | C | 2 | iNaturalist: ian_dugdale (CC BY); hungryholobiont (CC BY) |
| dama-dama | animal | Mamíferos | C | 2 | Commons: Fred Twisk (CC BY-SA 4.0); sagesolar (CC BY 4.0) |

- **Filas de la lista agotadas.** En los cinco grupos no queda ninguna fila B ni C libre: el filtro por id y por nombre científico devuelve 0 filas sin publicar. Las que parecían libres son sinónimos ya publicados (`lacerta-lepida` = `timon-lepidus`, `morus-basana`, `bureo-bureo`, `osphranter-rufus`) o especies no ibéricas (pájaros de Asia, reptiles de islas mediterráneas, peces abisales).
- **`lotes/pendientes-foto/`** sigue con `sprattus-sprattus`, `lepidorhombus-boscii`, `argentina-silus` y `pollachius-virens` (Peces), `apus-niansae` (Aves) y `sorex-coronatus` (Mamíferos). Nuevo intento en este lote: en iNaturalist `Pollachius virens` tiene ya 51 fotos con licencia, pero todas son ejemplares muertos sobre cubierta o grava, en mano con regla, en cajón, o un banco azul donde no se distingue el pez; `Apus niansae` sigue con 0 observaciones; los demás siguen por debajo de 10 fotos, todas de ejemplar capturado. Sin foto limpia y segura, no entran.
- **Sustituciones durante la revisión**: `Chromis chromis` y `Perca fluviatilis` se descartaron (solo tomas de cardumen diminuto o peces muertos sobre papel), `Boops boops` (las mejores fotos eran de insectos comiendo un pez) y `Grus grus`, `Dama dama` y `Alytes cisternasii` se resolvieron con Commons porque las primeras candidatas de iNaturalist eran otra especie, un macho de otra subespecie o dos fotos del mismo sapo. `Alytes cisternasii` lleva las dos fotos de Commons porque las diez de iNaturalist con licencia eran el mismo ejemplar de la misma serie.
- **Fotos**: dos por muestra, todas con el fondo natural conservado (seres vivos), sin manos, reglas, rótulos, marcas de agua ni bordes de recipiente. Se revisaron las hojas de contactos de candidatas y luego cada foto final a tamaño completo.
- `python3 herramientas/validar_lote.py 1901-2000` → «lote correcto» (validado antes de montar; el recuento incluye los fragmentos de las otras tarjetas).

## Lote 20 · Invertebrados (t_bbd28bee, deepseek) — 2026-12-11

Cupo de la tarjeta: Insectos 10, Otros artrópodos 4, Moluscos 6, Otros invertebrados 4 (~24). Se entregan **24 muestras y 54 fotos**. Primero se vaciaron las cinco fichas de `lotes/pendientes-foto/` de estos grupos que tenían foto limpia (tapinoma, los dos dytíscidos, Plicatula y el anfioxo) y el resto se completó con especies habituales de visu que no estaban en `deck.js`.

| id | Grupo | Prioridad | Fotos | Nombre |
| --- | --- | --- | --- | --- |
| tapinoma-erraticum | Insectos | C | 2 | Tapinoma erraticum |
| hydroporus-memnonius | Insectos | C | 1 | Hydroporus memnonius |
| hyphydrus-ovatus | Insectos | C | 1 | Hyphydrus ovatus |
| forficula-auricularia | Insectos | C | 2 | Forficula auricularia |
| cicada-orni | Insectos | C | 2 | Cicada orni |
| melolontha-melolontha | Insectos | C | 3 | Melolontha melolontha |
| aeshna-cyanea | Insectos | C | 3 | Aeshna cyanea |
| musca-domestica | Insectos | C | 2 | Musca domestica |
| xylocopa-violacea | Insectos | C | 3 | Xylocopa violacea |
| vespula-vulgaris | Insectos | C | 2 | Vespula vulgaris |
| semibalanus-balanoides | Otros artrópodos | C | 3 | Semibalanus balanoides |
| segestria-florentina | Otros artrópodos | C | 3 | Segestria florentina |
| daphnia-pulex | Otros artrópodos | C | 2 | Daphnia pulex |
| lycosa-tarantula | Otros artrópodos | C | 2 | Lycosa tarantula |
| plica-gibbosa | Moluscos | C | 1 | Plicatula gibbosa |
| nautilus-pompilius | Moluscos | C | 2 | Nautilus pompilius |
| mactra-stultorum | Moluscos | C | 3 | Mactra stultorum |
| ruditapes-decussatus | Moluscos | C | 3 | Ruditapes decussatus |
| patella-vulgata | Moluscos | C | 2 | Patella vulgata |
| helix-pomatia | Moluscos | C | 3 | Helix pomatia |
| branchiostoma-lanceolatum | Otros invertebrados | B | 1 | Branchiostoma lanceolatum |
| cotylorhiza-tuberculata | Otros invertebrados | C | 3 | Cotylorhiza tuberculata |
| serpula-vermicularis | Otros invertebrados | C | 3 | Serpula vermicularis |
| rhizostoma-pulmo | Otros invertebrados | C | 2 | Rhizostoma pulmo |

- **Pendientes resueltas**: `tapinoma-erraticum`, `hydroporus-memnonius`, `hyphydrus-ovatus`, `plica-gibbosa` y `branchiostoma-lanceolatum` salen de `lotes/pendientes-foto/` con foto de iNaturalist; el fichero de los tres grupos queda vacío.
- **Filas de la lista agotadas en los cuatro grupos.** Las filas B libres eran sinónimos ya publicados con su nombre actual (`nepa-cinérea` = `nepa-cinerea`, `balanus-sp.` = `balanus-sp`, `glycimeris-glycimeris`, `haliotis-lamellosa` = `haliotis-tuberculata`, `turritella-sp.`, `aporrhais-pes-pelicani`), erratas de transcripción que corresponden a especies ya en `deck.js` (`adyalia-bipunctata`, `apamea-lithoxylea`, `chazara-brises`, `myrmica-sabinleti`, `gonopteryx-rhamni`, `manjola-jurtina`, `dytsicus-marginalis`) o cosas que no son del grupo (`vibrio-cholerae` es una bacteria; `niños de vespa` es un nido; `tachyglossus`, `ornithorhynchus`, `chelonia`, `mobula`, `lampetra`, `micraster` son vertebrados o fósiles; `esclerénquima`, `tecido óseo`, `amp cíclico`, `tetartoedro` no son animales). Se completó, como en los lotes 11, 17 y 19, con especies ibéricas habituales de visu que no estaban en `deck.js`, todas prioridad C.
- **Descartadas al revisar fotos**: `graphoderus-zonatus` (solo láminas antiguas), `haliotis-lamellosa` (todas las observaciones eran *H. tuberculata tuberculata*, ya publicada), `anemonia-sulcata` (hoy *Anemonia viridis*, ya en `deck.js`), `clibanarius-misanthropus` (las fotos de Commons eran *C. erythropus*, especie distinta y ya publicada), `macropodia-tenuirostris` (solo fotos científicas con escalas y collages), `cancer-pagurus` (ninguna foto limpia: cubierta de barco, manos, ejemplar muerto) y `eriphia-verrucosa` (una sola foto utilizable).
- **Taxonomía actualizada**: `ruditapes-decussatus` (antes *Venerupis decussata*), con el nombre antiguo en `alternativas` y una línea que lo aclara.
- **Fotos**: de iNaturalist con licencia CC0/CC BY/CC BY-SA y una de Commons (dominio público) en el nautilo. Todas conservan el fondo natural, sin manos, reglas, rótulos, marcas de agua ni bordes de recipiente. Cuatro muestras quedan con una sola foto (`hydroporus-memnonius`, `hyphydrus-ovatus`, `plica-gibbosa`, `branchiostoma-lanceolatum`): el resto de candidatas eran ejemplares de museo con etiqueta o escala y se descartaron.
- `python3 herramientas/validar_lote.py 1901-2000` → «lote correcto» (validado antes de montar; el recuento incluye los fragmentos de las otras tarjetas).

## Lote 20 · Geología, espacio y fósiles (t_12e2c5df, deepseek) — 2026-12-11

24 muestras nuevas (prioridad C; las filas B libres de estos grupos ya estaban agotadas) y 47 fotos.

| Muestra | Grupo | Prioridad | Fotos | Nombre |
|---|---|---|---|---|
| augita | Minerales | C | 2 | Augita |
| wulfenita | Minerales | C | 2 | Wulfenita |
| agata | Minerales | C | 2 | Ágata |
| rutilo | Minerales | C | 2 | Rutilo |
| atacamita | Minerales | C | 2 | Atacamita |
| granito-orbicular | Rocas | C | 2 | Granito orbicular |
| caliza-de-crinoideos | Rocas | C | 2 | Caliza de crinoideos |
| monzonita | Rocas | C | 2 | Monzonita |
| caliza-litografica | Rocas | C | 2 | Caliza litográfica |
| granito-grafico | Rocas | C | 2 | Granito gráfico |
| inoceramus | Fósiles | C | 2 | Inoceramus |
| clypeaster | Fósiles | C | 1 | Clypeaster |
| pecopteris | Fósiles | C | 2 | Pecopteris |
| halysites | Fósiles | C | 2 | Halysites |
| polje | Estructuras y relieve | C | 2 | Poljé |
| albufera | Estructuras y relieve | C | 2 | Albufera |
| hoz | Estructuras y relieve | C | 2 | Hoz |
| espejo-de-falla | Estructuras y relieve | C | 2 | Espejo de falla |
| lava-almohadillada | Estructuras y relieve | C | 2 | Lava almohadillada |
| cumulo-m44 | Espacio | C | 2 | Cúmulo del Pesebre (M44) |
| nebulosa-ojo-de-gato | Espacio | C | 2 | Nebulosa Ojo de Gato (NGC 6543) |
| cassiopeia-a | Espacio | C | 2 | Cassiopeia A |
| galaxia-de-barnard | Espacio | C | 2 | Galaxia de Barnard (NGC 6822) |
| cumulo-doble-perseo | Espacio | C | 2 | Cúmulo Doble de Perseo |

- **Pendientes de `lotes/pendientes-foto/`**: siguen `klippe` (Estructuras) y `makemake` (Espacio). De `klippe` solo hay paisajes que no son klippes tectónicos, monedas con ese nombre y esquemas rotulados; de `makemake` únicamente recreaciones artísticas y tomas del objeto como un punto. No entran.
- **Filas B y C de la lista agotadas en los cinco grupos**: las B libres eran transcripciones gallegas o erratas (`escamas placoideas`, `sección estalactita`, `pregamento tumbado`, `manto de desizamiento`, `macla de casiderita`) o sinónimos ya publicados; las C eran marcadores sin nombre (`rocas-complementaria-1…32`) o microfósiles sin foto limpia (acritarcos, conodontos, quitinozoos…). Se completó, como en los lotes 11, 17 y 19, con muestras del temario complementario de cada grupo que faltaban en `deck.js`.
- **Descartadas al revisar fotos**: `espinela` (las dos únicas fotos eran una calcita con espinela y una masa parda irreconocible), `aglomerado-volcanico` (solo había pórfido, no aglomerado), `pizarra-bituminosa` y `caliza-litografica` como espécimen de museo (etiquetas adhesivas con números) y `pliegue-en-cofre` / `manto-de-corrimiento` (sin ninguna foto limpia en Commons).
- **Una sola foto**: `clypeaster`. Las demás piezas de *Clypeaster* en Commons llevan barra de escala o número escrito a tinta; se recortó la anotación de la única foto utilizable y no se añadió una segunda dudosa.
- **Fotos**: 45 de Wikimedia Commons y 2 de colecciones NASA/NOIRLab/ESO con licencia libre. Minerales, rocas y fósiles van recortados con fondo transparente; paisajes, estructuras y objetos del espacio conservan su encuadre. Se comprobó a ojo cada foto final; se repitieron las que tenían etiquetas, reglas, textos o restos de fondo (rutilo-2, atacamita-1, cassiopeia-a-2, galaxia-de-barnard-2, lava-almohadillada-2, cumulo-doble-perseo, caliza-litografica-1, clypeaster-1).
- `python3 herramientas/validar_lote.py 1901-2000` → «lote correcto» (validado antes de montar; el recuento incluye los fragmentos de las otras tarjetas). `guardia_publicadas.py` → «lo publicado está intacto».

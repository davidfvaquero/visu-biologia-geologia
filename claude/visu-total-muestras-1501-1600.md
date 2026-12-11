# Muestras del lote 1501-1600

## Lote 16 · Plantas, hongos y líquenes (tarjeta t_165e2478, perfil deepseek)

Cupo de la tarjeta: Plantas 14, Hongos y líquenes 4 (~18). Se entregan **12 muestras y 27 fotos**: Plantas 11, Hongos y líquenes 1.

Ninguna fila quedaba en `lotes/pendientes-foto/Plantas.json` ni `lotes/pendientes-foto/Hongos.json` (ambos vacíos). Se recorrieron las filas B y C libres de `claude/visu-total-lista.md` de los dos grupos, comprobando sinónimos y erratas contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/`.

| id | tipo | Grupo | Prioridad | Fotos | Origen de las fotos |
| --- | --- | --- | --- | --- | --- |
| alaria-esculenta | planta | Plantas | C | 2 | iNaturalist: obs. 35737716 (CC BY, prokhozhyj) + Commons: File:Dabberlocks (Alaria esculenta) - Port Rexton, Newfoundland 2019-08-14.jpg (CC BY-SA 4.0, Ryan Hodnett) |
| chara-globularis | planta | Plantas | C | 3 | Commons: File:Chara globularis 151981750.jpg, 151981737.jpg y 151981680.jpg (CC BY 4.0, Юлия) |
| equisetum-ramosissimum | planta | Plantas | C | 2 | Commons: File:Equisetum ramosissimum kz05.jpg (CC BY-SA 4.0) y kz10.jpg (CC BY 4.0), Krzysztof Ziarnek, Kenraiz |
| isoetes-histrix | planta | Plantas | C | 3 | iNaturalist: obs. 4373986 (CC BY, pjd1) y obs. 330079681 / 330208326 (CC BY, flaviensaboureau) |
| isoetes-velata | planta | Plantas | C | 1 | Commons: File:Isoetes velata Puech Rebéquier II-2004.JPG (CC BY-SA 3.0, Laurenç MARSOL) |
| mesophyllum-lichenoides | planta | Plantas | C | 2 | iNaturalist: obs. 335115760 y 266960124 (CC0, aqualydon / swimjamie) |
| nitella-flexilis | planta | Plantas | C | 2 | Commons: File:Nitella flexilis sl11.jpg y sl16.jpg (CC BY-SA 4.0, Stefan.lefnaer); barras de escala recortadas |
| nitella-opaca | planta | Plantas | C | 2 | Commons: File:Nitella opaca in Greece 188233896.jpg (CC BY 4.0, Andre Hosper) y File:Nitella opaca in Spain 474152682.jpg (CC BY 4.0, Daniel Castanhal García) |
| palmaria-palmata | planta | Plantas | C | 3 | iNaturalist: obs. 88981229 y 383145802 (CC BY, ianmanning) y obs. 83584842 (CC BY, marilynebdubois) |
| sargassum-fusiforme | planta | Plantas | C | 3 | iNaturalist: obs. 1725706 (CC BY, harumkoh, dos fotos) + Commons: File:ヒジキ Sargassum fusiforme (52401230327).jpg (CC BY 2.0, merec0) |
| zygnema-sp | planta | Plantas | C | 2 | Commons: File:Zygnema.jpg (CC BY-SA 4.0, Klára Plíhalová) y File:Bancsó 2021 Fig 10-11 Zygnema sp.jpg (CC BY 4.0, Sándor Bancsó); barra de escala recortada |
| caloplaca-cerina | hongo-liquen | Hongos y líquenes | B | 2 | Commons: File:Caloplaca cerina 462375440.jpg (CC BY 4.0, Dmitry Ivanov) y File:Caloplaca cerina 67233594.jpg (CC BY 4.0, aarongunnar) |

- **Selección**: las filas B libres de Plantas eran erratas de especies ya publicadas (`drosera-rotudifolia` = *Drosera rotundifolia*, `vaccinum-mytilus` = *Vaccinium myrtillus*, `gramínea:-bromus` = *Bromus sterilis*) o no eran plantas (`jacinto-de` es el cuarzo jacinto de Compostela; `lingulodinium-polyedra` y `oscillatoria-limosa` son microorganismos). `sea-lettuce` es *Ulva lactuca*, ya publicada. Por eso casi todo lo que entra es prioridad C.
- **Hongos y líquenes**: las 50 filas del grupo están publicadas salvo `emandinea-punctata` (*Amandinea punctata*, ya estaba en `deck.js` desde el lote 0601-0700), `ramalina-delicata` (sin fotos en Commons ni iNaturalist), `garantiana-sp.` (es un ammonites, no un hongo) y la fila genérica `caloplaca`, que se cubre aquí con *Caloplaca cerina*. No quedan más líquenes libres con foto.
- **Fuera por falta de foto limpia y segura**: `arame` (*Eisenia bicyclis*), `kombu` (*Saccharina japonica*) y `dulse-palmata` (misma especie que `palmaria-palmata`, publicada) solo tienen fotos de producto seco o de alga no reconocible; `isoetes-setacea` (*Isoetes setaceum*) solo tiene una foto en Commons y no se puede confirmar la especie; `mougeotia-sp`, `zygnema-sp` y `lingulodinium-polyedra` son microalgas cuyas imágenes útiles llevan barras de escala con números. Se aplica la regla «mejor menos muestras que fotos dudosas»: no se añaden a `lotes/pendientes-foto/` porque no tienen ficha ni pistas escritas.
- **Nombres**: `Isoetes velata` se publica así (la lista traía «Isoetes Setacea/Velata» en femenino); en `alternativas` va `Isoetes velatum`. `Caloplaca cerina` lleva `Caloplaca` como alternativa porque la fila de la lista era solo el género. Ningún id duplicado.
- **Fotos**: 27 imágenes de Wikimedia Commons e iNaturalist (CC0, CC BY, CC BY-SA, dominio público), ~700-800 px de lado mayor y ≤90 KB, con fondo natural conservado. Se revisaron a ojo en hojas de contacto (≤8 por hoja) y a tamaño final; se descartaron las que tenían manos, etiquetas, dibujos o ejemplar diminuto, y se recortaron las barras de escala con texto de `nitella-flexilis` y `zygnema-sp`. Ninguna pasó a `img/dudosas/`. Crédito individual en `creditos.json`.
- `python3 herramientas/validar_lote.py 1501-1600`: sin fallos en estas 12 muestras (los fallos que quedan son de fragmentos de otras tarjetas de la misma carpeta, con ids ya montados en `deck.js`).

## Lote 16 · Vertebrados (tarjeta t_29df5e25, perfil deepseek)

Cupo de la tarjeta: Peces 6, Anfibios y Reptiles 4, Aves 10, Mamíferos 3 (~23). Se entregan **21 muestras y 35 fotos**: Peces 5, Reptiles 3, Aves 10, Mamíferos 3.

- **Pendientes**: los 4 peces que quedaban en `lotes/pendientes-foto/Peces.json` (brosme, espadín, carbonero, gallo de cuatro manchas) entran con su ficha y sus pistas; el fichero queda vacío.
- **Sinónimos y erratas comprobados** contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/`: `cottus-bubalis` (= *Taurulus bubalis*), `triturus-vulgaris` (= *Lissotriton vulgaris*), `bufo-calamita` (= *Epidalea calamita*), `lacerta-lepida` (= *Timon lepidus*), `lacerta-monticola` (= *Iberolacerta monticola*), `lacerta-viridis`, `morus-basana`, `bureo-lagopus`, `circus-pygarus`, `hieraaetus-fasciatus`, `tetrax-tetrao`, `lagopus-mutus`, `apus-melba`, `percnopterus-*`, `talpa-talpa`, `felis-pardina`, `equus-africanus` ya estaban publicados, así que todas las filas B de los cuatro grupos estaban agotadas y lo que entra es prioridad C del grupo.
- **Nombres y descartes de especie**: `falco-biroides` (errata de la lista) se publica como **Falco biarmicus**; `caprimulgus-enarratus` como **Gactornis enarratus** (nombre actual, el antiguo queda en `alternativas`). El canguro rojo (`macropus-rufus`, `osphranter-rufus` en la nomenclatura más reciente) se descarta: ya está publicado como `osphranter-rufus` desde el lote 0901-1000, así que la fila está cubierta; en su lugar entra la musaraña común como tercera muestra de Mamíferos. Ningún id duplicado.
- **Fuera por falta de foto limpia y segura**: `Podarcis melissellensis` y `Podarcis plicatus` (sin fotos con licencia válida; las de Commons con ese nombre son de *P. melisellensis*, otra especie), `Psammodromus microdactylus` (su única foto lleva dedos sobre la roca), `Psammodromus jeanneae` (taxonomía discutida), `Acanthodactylus maculatus` (sinónimo de *A. erythrurus*, ya publicado) y los peces `argentina-sphyraena`, `mora-moro`, `molva-dypterygia`, `lepidion-lepidion`, `coilia-dussumieri` (solo otolitos, dibujos, ejemplares con regla o montones de captura). Grupos que quedan por debajo del cupo: Peces 5 de 6 y Reptiles 3 de 4.
- **Fotos**: 35 imágenes de iNaturalist y Wikimedia Commons (CC0, CC BY, CC BY-SA), ~700-800 px de lado mayor y ≤90 KB, con el fondo natural conservado. Revisadas a ojo en hojas de contacto (≤8) y a tamaño final: se descartaron las que tenían manos, reglas, etiquetas, texto o ejemplar diminuto, y se recortaron los dedos de una foto de espadín y el borde de una de carbonero. Varias muestras llevan una sola foto porque no había una segunda toma limpia y distinta.
- `python3 herramientas/validar_lote.py 1501-1600`: sin fallos en estas 21 muestras (los que quedan son de fragmentos de otras tarjetas de la misma carpeta).

| id | Grupo | Prioridad | Fotos |
| --- | --- | --- | --- |
| brosme-brosme | Peces | C | 2 |
| sprattus-sprattus | Peces | C | 1 |
| pollachius-virens | Peces | C | 2 |
| lepidorhombus-boscii | Peces | C | 1 |
| argentina-silus | Peces | C | 1 |
| lacerta-strigata | Reptiles | C | 2 |
| podarcis-raffonei | Reptiles | C | 1 |
| podarcis-gaigeae | Reptiles | C | 1 |
| falco-biarmicus | Aves | C | 2 |
| cypsiurus-parvus | Aves | C | 2 |
| aerodramus-fuciphagus | Aves | C | 2 |
| caprimulgus-jotaka | Aves | C | 2 |
| gactornis-enarratus | Aves | C | 2 |
| caprimulgus-madagascariensis | Aves | C | 2 |
| caprimulgus-affinis | Aves | C | 2 |
| riparia-chinensis | Aves | C | 2 |
| apus-niansae | Aves | C | 1 |
| hirundo-tahitica | Aves | C | 1 |
| sorex-araneus | Mamíferos | C | 2 |
| erinaceus-concolor | Mamíferos | C | 2 |
| rhinolophus-euryale | Mamíferos | C | 2 |

## Lote 16 · Invertebrados (tarjeta t_b6500bd3, perfil deepseek)

Cupo de la tarjeta: Insectos 10, Otros artrópodos 4, Moluscos 6, Otros invertebrados 4 (~24). Se entregan **10 muestras y 12 fotos**: Insectos 5, Moluscos 2, Otros artrópodos 1, Otros invertebrados 2.

- **Pendientes**: `eurynome-aspera`, `branchiostoma-lanceolatum` y `chaetopterus-variopedatus` salen de `lotes/pendientes-foto/` con su ficha y sus pistas ya escritas (se les añaden fotos); sus ficheros de grupo quedan vacíos. Se limpian además tres entradas obsoletas de los mismos ficheros: `glycimeris-glycimeris` y `ptaria-hirundo` (erratas de `glycymeris-glycymeris` y `pteria-hirundo`, ya en `deck.js`) y `liocarcinus-depurator` (publicada como `polybius-depurator`, su nombre actual).
- **Filas B/C libres**: con los grupos ya casi llenos (Insectos 135, Moluscos 72, Otros artrópodos 52, Otros invertebrados 46 en `deck.js`), lo que queda en `claude/visu-total-lista.md` son las filas C de cola. Se comprobaron sinónimos y erratas: `nepa-cinérea` (= `nepa-cinerea`), `apamea-lithoxylea` (= `apamea-lithoxylaea`), `chazara-brises` (= `chazara-briseis`), `myrmica-sabinleti` (= `myrmica-sabuleti`), `dytsicus-marginalis`, `adyalia-bipunctata` (= `adalia-bipunctata`), `vulpes-germanica` (Vespula), `lima-hians` (= `limaria-hians`), `septifer-forskal` (= `septifer-bilocularis`) y `arcanoa` (= `arca-noae`): todas ya montadas. También se descartaron las filas que no son del grupo (`Perla marginata` es un plecóptero, `Vibrio cholerae` una bacteria, `Chelonia mydas` un reptil).
- **Fuera por falta de foto limpia y segura** (mejor menos muestras que fotos dudosas): `hydroporus-palustris`, `hyphydrus-ovatus`, `hydroporus-memnonius`, `graphoderus-zonatus` y `tapinoma-erraticum` (Insectos): en Commons solo hay láminas antiguas y en iNaturalist ejemplares sobre papel blanco, con regla o con etiqueta manuscrita; `crenella-decussata`, `mytilaster-minimus`, `lithophaga-arabica` y `haliotis-lamellosa` como segunda foto (Moluscos): las únicas imágenes son cajas de museo con etiquetas, montajes de varias valvas sobre fondo negro con escala o conchas en la mano; `inachus-leptochirus`, `macropodia-tenuirostris`, `munida-tenella`, `clibanarius-misanthropus` y `balanus-sp.` (Otros artrópodos) y `turritopsis-nutricula`, `hydroides-norvegicus`, `ascidia-sp.`, `cerianthus-sp.` (Otros invertebrados): sin fotos con licencia válida salvo láminas o duplicados de especies ya publicadas. Grupos que quedan por debajo del cupo: Insectos 5 de 10, Otros artrópodos 1 de 4, Moluscos 2 de 6, Otros invertebrados 2 de 4.
- **Nombres**: `hipparchia-fidia` corrige la errata `hipparchia-fidipennis` de la lista. `Haliotis lamellosa` se publica como especie (a veces tratada como forma de *H. tuberculata*) y así se aclara en la ficha. Ningún id duplicado.
- **Fotos**: 12 imágenes de iNaturalist y Wikimedia Commons (CC0, CC BY, CC BY-SA), 800 px de lado mayor y ≤90 KB, fondo natural conservado. Revisadas a ojo en hojas de contacto (≤6) y a tamaño final; se descartaron manos, reglas, etiquetas de museo, montajes, fondos blancos de estudio, marcas de agua y ejemplares diminutos, y se recortó el ejemplar diminuto de `branchiostoma-lanceolatum`. Varias muestras llevan una sola foto porque no había una segunda toma limpia. Ninguna pasó a `img/dudosas/`. Crédito individual en `creditos.json`.
- `python3 herramientas/validar_lote.py 1501-1600`: sin fallos en estas 10 muestras (los que quedan son de fragmentos de otras tarjetas de la misma carpeta).

## Lote 16 · Histología y microorganismos (tarjeta t_72eb12c1, perfil deepseek)

Cupo de la tarjeta: Histología 5, Microorganismos 3 (~8). Se entrega **1 muestra y 2 fotos** (Histología 1; Microorganismos 0).

| id | tipo | Grupo | Prioridad | Fotos | Origen de las fotos |
| --- | --- | --- | --- | --- | --- |
| epitelio-plano-simple | histologia | Histología | C | 2 | Commons: File:Epithelial Tissues Simple Squamous Epithelium (41722161021).jpg y (41722161301).jpg (CC0, Berkshire Community College Bioscience Image Library) |

- **Pendientes de los grupos**: `lotes/pendientes-foto/Histologia.json` tenía `desmosomas` y `botón-gustativo`, y `Microorganismos.json`, una entrada obsoleta de `serratia-marcescens` (ya publicada en los lotes 0701-0800 y 0901-1000), que se borra. Los dos de Histología siguen sin foto válida (ver `claude/pendientes-foto.md`).
- **Filas B y C comprobadas con sinónimos** contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/`: buena parte de las filas B de la lista ya estaban publicadas con otro id o nombre (`sección-tubo` = `tubo-seminifero`, `músculo-cardiaco` = `musculo-cardiaco`, `tejido-pancreático` = `tejido-pancreatico`, `glóbulos-vermellos` = `hematies-falciformes`, `sección-vasos` = `seccion-vasos-conductores`, `sarcómeros` ya en 0801-0900, `posta-de` = `posta-de-aplysia`, `músculo estriado` = `musculo-estriado-esquelético`, `tejido nervioso` = `médula espinal`, etc.).
- **Microorganismos**: el grupo ya tiene 27 muestras publicadas frente a las 25 del encargo. Las tres filas B libres de la lista (`ebolavirus-sp.`, `virus-bacteriófago` y `virus-do mosaico do tabaco`) ya están publicadas como `ebolavirus-sp`, `virus-bacteriofago` y `tobamovirus-tabaci`. La única C libre, `providencia-rettgeri`, no tiene ninguna foto limpia en Commons (todas con rotulador, guantes o banco). No entra ninguna muestra nueva.
- **Fuera por falta de foto limpia y segura** (revisadas en este lote): `desmosomas` (TEM de 640 px o con rótulos TJ/AJ/DS y barra), `botón-gustativo` (viñeta circular, macro de lengua o dibujos), `aparato-de-golgi` (solo figuras rotuladas), `polirribosoma` y `anclaxe-ou` (sin micrografía limpia y sin rótulos), `celula-glial` (figuras o GFDL), `ependima` (solo esquemas y láminas antiguas), `plexo-coroideo` («Choroid plexus (human).jpg», CC0, lleva rótulos en inglés, flechas y barra de escala), `meninges` (esquemas), `sarcómeros` (TEM con banda de escala en el borde inferior; además ya publicado), `epitelio-sensorial` (epitelio olfatorio de Commons en foto por ocular, con viñeta negra y raya de puntero) y `test-indol` (tubos de SIM con etiqueta de la cepa).
- **Fotos**: 2 imágenes de Wikimedia Commons (CC0), 760-800 px de lado mayor y ≤90 KB, revisadas a ojo a tamaño final; sin texto, escalas ni marcas. Crédito individual en `creditos.json`. Ninguna pasó a `img/dudosas/`.
- `python3 herramientas/validar_lote.py 1501-1600`: sin fallos en esta muestra (los fallos que quedan son de fragmentos de otras tarjetas de la misma carpeta).

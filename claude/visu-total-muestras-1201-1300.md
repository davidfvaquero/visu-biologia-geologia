# Muestras del lote 1201-1300 — Plantas, hongos y líquenes (tarjeta t_620d0905)

Cupo de la tarjeta: Plantas 14, Hongos y líquenes 4 (~18). Se entregan **18 muestras y 39 fotos**.

`lotes/pendientes-foto/Plantas.json` y `lotes/pendientes-foto/Hongos.json` estaban **vacíos**: no había
nada que recuperar. Se recorrieron después las filas B de `claude/visu-total-lista.md`: **todas las de
estos dos grupos ya están publicadas**, casi siempre con erratas de la lista (`drosera-rotudifolia` =
*Drosera rotundifolia*, `vaccinum-mytilus` = *Vaccinium myrtillus*, `phyllitis-scolopendrium` =
*Asplenium scolopendrium*, `emandinea-punctata` = *Amandinea punctata*, `armillaria-mellea`, etc.). Las
pocas B que quedaban libres no servían: `asterionella-formosa` y `oscillatoria-limosa` son
microorganismos, `jacinto-de` es cuarzo y `garantiana-sp` no es un ser vivo. En Hongos y líquenes la
lista estaba agotada, así que se completó con especies habituales de visu que no estaban en `deck.js`.
Por eso todo entra como **prioridad C**, según la regla de la tarjeta (B agotadas → C del grupo).

Sinónimos y duplicados comprobados contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/`.
Cuatro nombres han cambiado taxonómicamente: el `id` va con el nombre actual, el antiguo queda como
alternativa y la ficha lo aclara (`spinulum-annotinum`, `hylotelephium-telephium`,
`betonica-officinalis`, `ulva-intestinalis`).

| id | tipo | nombre | prioridad | grupo | fotos |
|----|------|--------|-----------|-------|-------|
| athyrium-filix-femina | planta | Athyrium filix-femina | C | Pteridofitas | 3 |
| gymnocarpium-dryopteris | planta | Gymnocarpium dryopteris | C | Pteridofitas | 2 |
| spinulum-annotinum | planta | Spinulum annotinum | C | Pteridofitas | 2 |
| sphagnum-capillifolium | planta | Sphagnum capillifolium | C | Musgos | 2 |
| sphagnum-magellanicum | planta | Sphagnum magellanicum | C | Musgos | 2 |
| radula-complanata | planta | Radula complanata | C | Hepáticas | 2 |
| hylotelephium-telephium | planta | Hylotelephium telephium | C | Angiospermas | 2 |
| betonica-officinalis | planta | Betonica officinalis | C | Angiospermas | 3 |
| satureja-montana | planta | Satureja montana | C | Angiospermas | 2 |
| lithothamnion-coralioides | planta | Lithothamnion corallioides | C | Algas rojas | 2 |
| phyllophora-crispa | planta | Phyllophora crispa | C | Algas rojas | 2 |
| porphyra-umbilicalis | planta | Porphyra umbilicalis | C | Algas rojas | 2 |
| laminaria-digitata | planta | Laminaria digitata | C | Algas pardas | 2 |
| ulva-intestinalis | planta | Ulva intestinalis | C | Clorofitas | 2 |
| lycoperdon-perlatum | hongo-liquen | Lycoperdon perlatum | C | Basidiomicetes | 2 |
| pleurotus-ostreatus | hongo-liquen | Pleurotus ostreatus | C | Basidiomicetes | 2 |
| trametes-versicolor | hongo-liquen | Trametes versicolor | C | Basidiomicetes | 2 |
| xanthoria-parietina | hongo-liquen | Xanthoria parietina | C | Ascomicetes | 3 |

Fotos de iNaturalist (CC0, CC BY, CC BY-SA) y de Wikimedia Commons (CC BY, CC BY-SA, dominio público),
depuradas con `herramientas/depurar_foto.py` en modo recorte (se conserva el fondo natural: son seres
vivos), ~700-800 px de lado mayor y ≤90 KB, con crédito individual en `creditos.json`.

Criterios aplicados al descartar candidatas (como en los lotes anteriores): nada de manos, dedos, reglas,
texto incrustado, fondos negros recortados, láminas de herbario sobre fondo blanco, micrografías con
escala ni collages. Por eso se dejaron fuera `Chara globularis`, `Pellia epiphylla`, `Frullania dilatata`,
`Isoetes histrix`, `Nitella flexilis`, `Alaria esculenta` y `Laminaria hyperborea`: sus únicas tomas
utilizables eran micrografías con barra de escala, matas diminutas irreconocibles o algas secas sobre papel. `Sphagnum magellanicum` se publica con
una línea que advierte de que en Europa el grupo se ha separado en *S. medium* y *S. divinum* (no se
afirma la especie al detalle).

## Histología y microorganismos (tarjeta t_d1085d28)

Cupo de la tarjeta: **Histología 5, Microorganismos 3 (~8)**. Entran **6 muestras**: 4 de Histología y 2 de
Microorganismos. Se aplicó primero `lotes/pendientes-foto/`: allí solo había tres fichas con pistas y sin foto
(`desmosomas`, `boton-gustativo` y `serratia-marcescens`); de ellas solo la última tenía foto limpia. Después se
recorrieron las filas B (y luego C) de `claude/visu-total-lista.md` del grupo, comprobando sinónimos contra
`deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/`. Casi todas las B estaban ya publicadas con otro id
(`sección-tubo` = `tubo-seminifero`, `sección-axonema` = `seccion-axonema`, `conos-y` = `conos-y-bastones`,
`mesófilo-con` = `mesofilo-con-cloroplastos`, `músculo-cardiaco` = `musculo-cardiaco`, `peridermis-lenticela` =
`lenticela`, `virus-do` = `tobamovirus-tabaci`, etc.), y las B/C que quedaban libres no tienen ninguna foto limpia
en Commons (ver motivos abajo). Por eso el lote se queda corto: **mejor menos muestras que fotos dudosas**.

| id | tipo | nombre | prioridad | grupo | fotos |
|----|------|--------|-----------|-------|-------|
| placa-motora | histologia | Placa motora | B | Tejido muscular | 1 |
| oligodendrocito | histologia | Oligodendrocito | C | Tejido nervioso | 2 |
| micriglia | histologia | Microglía | C | Tejido nervioso | 1 |
| plasmodesmos | histologia | Plasmodesmos | B | Tejido vegetal | 1 |
| serratia-marcescens | histologia | Serratia marcescens | C | Bacterias | 2 |
| shigella-dysenteriae | histologia | Shigella dysenteriae | C | Bacterias | 1 |

Fotos de Wikimedia Commons (CC BY, CC BY-SA, dominio público), depuradas con `herramientas/depurar_foto.py` en
modo recorte (se conserva el campo microscópico), ~700-800 px de lado mayor y ≤90 KB, con crédito individual en
`creditos.json`. En las de microscopía se recortó lo que había en el borde (la marca de agua de una placa de
Serratia) y no se usó ninguna con rótulos, flechas ni barras de escala dentro de la imagen.

Criterios de descarte aplicados a las candidatas: fuera las ilustraciones y esquemas (el botón gustativo solo
tenía dibujos o macro de lengua), los paneles múltiples (las dos de microglía marcada de Syed07 eran collages de
8 viñetas), los TEM con rótulos y barra de escala (`Hepatocito Golgi RER`, `Ultrastructure of choroid
epithelium`), los que llevan texto de aumento y dominio (`Dogtastebuds*`, de 3dham.com) y los que no llegan a
700 px (`Two desmosomes - TEM`, 640×480). `micriglia-1` (células fluorescentes muy dispersas, no se reconoce
bien la microglía) se movió a `img/dudosas/` y quedó anotada en `claude/fotos-dudosas.json`.

Quedan en `lotes/pendientes-foto/` con su ficha y pistas, sin publicar: `desmosomas` (sexto lote seguido: los
TEM de Commons miden 640 px o llevan rótulos TJ/AJ/DS), `boton-gustativo` (solo dibujos, macro de lengua o
micrografías con marca de agua) y los huecos de Microorganismos (`providencia-rettgeri` no tiene ni una foto
libre; el resto de las C ya estaban publicadas).

## Lote 13 · Vertebrados (tarjeta t_e7c87557)

Cupo de la tarjeta: Peces 6, Anfibios y Reptiles 4, Aves 10, Mamíferos 3 (~23). Se entregan **23 muestras
y 46 fotos**: Peces 6, Anfibios 1, Reptiles 3, Aves 10, Mamíferos 3.

En `lotes/pendientes-foto/` de estos grupos solo quedaban cuatro peces (C) y ninguno traía foto. Se
revisaron sus candidatas y **ninguno entra**: `brosme-brosme`, `sprattus-sprattus`, `lepidorhombus-boscii`
y `pollachius-virens` siguen pendientes con su motivo en `claude/pendientes-foto.md`. Las seis muestras de
Peces salen por tanto de la lista (B agotadas → C del grupo).

Las filas B de la lista para vertebrados están **casi todas ya publicadas** (varias con erratas: `morus-basana`
= *Morus bassanus*, `lacerta-lepida` = *Timon lepidus*, `bufo-calamita` = *Epidalea calamita*,
`talpa-talpa` = *Talpa europaea*, `scophthalmus-rhomus` = *Scophthalmus rhombus*, `hyla-arborea` =
*Hyla molleri*). Las que quedaban libres no servían: `carcharodon-megalodon` es un tiburón fósil,
`aspitrigla-cuculus` (= *Chelidonichthys cuculus*) y `taurulus-bubalis` ya se habían descartado en lotes
anteriores, `triturus-vulgaris` no vive en la Península y las C de reptiles y aves eran casi todas especies
exóticas (Aerodramus, Coilia, Podarcis de Malta y del Egeo, Lagopus…). Por eso, siguiendo la regla «B
agotadas → C del grupo», el resto se completó con **especies ibéricas habituales de visu que no estaban en
`deck.js`**: el listado tenía grupos enteros sin representación (ninguna gaviota, garza, cigüeña, flamenco,
martín pescador, abubilla ni abejaruco; ningún espárido, lubina, doncella, pargo, salamanquesa, galápago,
lución, nutria, jabalí ni ardilla). Todo entra como **prioridad C** porque ninguna de esas especies ha caído
en los visus de la lista.

Sinónimos y duplicados comprobados contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/` por id y
por nombre científico. No hay ningún nombre que haya cambiado de género entre las elegidas.

| id | tipo | nombre | prioridad | grupo | fotos |
|----|------|--------|-----------|-------|-------|
| sparus-aurata | animal | Sparus aurata | C | Peces (Sparidae) | 2 |
| dicentrarchus-labrax | animal | Dicentrarchus labrax | C | Peces (Moronidae) | 2 |
| serranus-cabrilla | animal | Serranus cabrilla | C | Peces (Serranidae) | 2 |
| scorpaena-scrofa | animal | Scorpaena scrofa | C | Peces (Scorpaenidae) | 2 |
| coris-julis | animal | Coris julis | C | Peces (Labridae) | 2 |
| pagrus-pagrus | animal | Pagrus pagrus | C | Peces (Sparidae) | 2 |
| salamandra-salamandra | animal | Salamandra salamandra | C | Anfibios (Salamandridae) | 2 |
| tarentola-mauritanica | animal | Tarentola mauritanica | C | Reptiles (Phyllodactylidae) | 2 |
| mauremys-leprosa | animal | Mauremys leprosa | C | Reptiles (Geoemydidae) | 2 |
| anguis-fragilis | animal | Anguis fragilis | C | Reptiles (Anguidae) | 2 |
| phoenicopterus-roseus | animal | Phoenicopterus roseus | C | Aves (Phoenicopteridae) | 2 |
| ciconia-ciconia | animal | Ciconia ciconia | C | Aves (Ciconiidae) | 2 |
| ardea-cinerea | animal | Ardea cinerea | C | Aves (Ardeidae) | 2 |
| larus-michahellis | animal | Larus michahellis | C | Aves (Laridae) | 2 |
| anas-platyrhynchos | animal | Anas platyrhynchos | C | Aves (Anatidae) | 2 |
| alcedo-atthis | animal | Alcedo atthis | C | Aves (Alcedinidae) | 2 |
| upupa-epops | animal | Upupa epops | C | Aves (Upupidae) | 2 |
| merops-apiaster | animal | Merops apiaster | C | Aves (Meropidae) | 2 |
| tyto-alba | animal | Tyto alba | C | Aves (Tytonidae) | 2 |
| athene-noctua | animal | Athene noctua | C | Aves (Strigidae) | 2 |
| sus-scrofa | animal | Sus scrofa | C | Mamíferos (Suidae) | 2 |
| lutra-lutra | animal | Lutra lutra | C | Mamíferos (Mustelidae) | 2 |
| sciurus-vulgaris | animal | Sciurus vulgaris | C | Mamíferos (Sciuridae) | 2 |

Fotos de iNaturalist (CC0 y CC BY) y de Wikimedia Commons (CC BY-SA 2.0, 3.0 y 4.0), depuradas con
`herramientas/depurar_foto.py` en modo recorte (los seres vivos conservan su fondo natural), ~800 px de lado
mayor y ≤90 KB, con crédito individual en `creditos.json` (clave = nombre del fichero de la foto). Se
descartaron dibujos, ejemplares muertos en cubeta, barco, hielo o grava, manos, cajas medidoras, reglas,
marcas de agua y fotogramas de ROV con texto. En `anguis-fragilis-1`, `sus-scrofa-1`, `sus-scrofa-2` y
`sciurus-vulgaris-2` hubo que recortar porque el fondo vegetal no bajaba de 90 KB.

Ninguna foto ha quedado en `img/dudosas/`: las descartadas eran claramente malas (fotos de una foto,
animales en mano, ejemplares atropellados, acuarios y collages).

## Lote 13 · Invertebrados (tarjeta t_a8671a1c)

Cupo de la tarjeta: Insectos 10, Otros artrópodos 4, Moluscos 6, Otros invertebrados 4 (~24). Se entregan
**20 muestras y 36 fotos**: Insectos 10, Otros artrópodos 4, Moluscos 2, Otros invertebrados 4.

En `lotes/pendientes-foto/` de estos grupos quedaban `rhipicephalus-sanguineus` (Otros artrópodos, B),
`chaetopterus-variopedatus` (Otros invertebrados, B) y `musculus-niger` (Moluscos, C). Los dos primeros
entran con su ficha y pistas corregidas; los dos ficheros de pendientes quedan vacíos. `musculus-niger`
**sigue pendiente**: las únicas fotos con licencia válida son ejemplares de museo con etiqueta o dentro de
una cubeta, y en iNaturalist no hay ninguna observación con foto de la especie.

Las filas B de estos grupos están casi todas ya publicadas en lotes anteriores (a menudo con erratas de la
lista: `nepa-cinérea` = *Nepa cinerea*, `balanus-sp` = *Balanus* spp., `glycimeris-glycimeris` =
*Glycymeris glycymeris*, `arca-noae` = *Arca noae*, `perla-marginata` no es un molusco sino un plecóptero).
Las B que quedaban libres no tenían foto limpia, así que se completó con C del grupo, como manda la tarjeta.

Sinónimos y duplicados comprobados contra `deck.js`, `lotes/*/*.json`, `lotes/pendientes-foto/` y
`claude/visu-total-lista.md` por id y por nombre científico normalizado (sin tildes ni guiones). Se
descartaron por duplicado `arca-noae`, `mytilaster-lineatus`, `musculus-discors` y `limaria-hians`, que ya
estaban publicados con otro id. Ninguna de las elegidas ha cambiado de nombre taxonómico.

| id | tipo | nombre | prioridad | grupo | fotos |
|----|------|--------|-----------|-------|-------|
| xestia-c-nigrum | animal | Xestia c-nigrum | C | Insectos (Noctuidae) | 2 |
| cupido-osiris | animal | Cupido osiris | C | Insectos (Lycaenidae) | 3 |
| fabriciana-adippe | animal | Fabriciana adippe | C | Insectos (Nymphalidae) | 2 |
| apamea-sordens | animal | Apamea sordens | C | Insectos (Noctuidae) | 2 |
| eupsilia-transversa | animal | Eupsilia transversa | C | Insectos (Noctuidae) | 2 |
| orthosia-incerta | animal | Orthosia incerta | C | Insectos (Noctuidae) | 2 |
| hygrobia-hermanni | animal | Hygrobia hermanni | C | Insectos (Hygrobiidae) | 2 |
| mesoligia-furuncula | animal | Mesoligia furuncula | C | Insectos (Noctuidae) | 2 |
| tetramorium-caespitum | animal | Tetramorium caespitum | C | Insectos (Formicidae) | 2 |
| lasius-niger | animal | Lasius niger | C | Insectos (Formicidae) | 2 |
| rhipicephalus-sanguineus | animal | Rhipicephalus sanguineus | B | Otros artrópodos (Ixodidae) | 2 |
| munida-sarsi | animal | Munida sarsi | C | Otros artrópodos (Munididae) | 1 |
| anapagurus-laevis | animal | Anapagurus laevis | C | Otros artrópodos (Paguridae) | 1 |
| erigone-atra | animal | Erigone atra | C | Otros artrópodos (Linyphiidae) | 1 |
| modiolula-phaseolina | animal | Modiolula phaseolina | C | Moluscos (Mytilidae) | 2 |
| musculus-costulatus | animal | Musculus costulatus | C | Moluscos (Mytilidae) | 2 |
| chaetopterus-variopedatus | animal | Chaetopterus variopedatus | B | Otros invertebrados (Chaetopteridae) | 2 |
| branchiostoma-lanceolatum | animal | Branchiostoma lanceolatum | B | Otros invertebrados (Branchiostomidae) | 1 |
| brissopsis-lyrifera | animal | Brissopsis lyrifera | C | Otros invertebrados (Brissidae) | 1 |
| henricia-oculata | animal | Henricia oculata | C | Otros invertebrados (Echinasteridae) | 2 |

**Cambio de grupo respecto a la lista.** `brissopsis-lyrifera` y `henricia-oculata` figuran en la lista
como «Otros artrópodos», pero son equinodermos; según el encargo van a **Otros invertebrados** (la
`categoria` se deriva del grupo, `Echinoidea` y `Asteroidea`). Por eso este bloque entrega 3 artrópodos (4
contando el pendiente) y 4 invertebrados. Del mismo modo se usa la `categoria` y no la etiqueta de la lista.

**Moluscos: 2 de 6.** El resto de la lista (B y C) no tiene fotos conformes: `flexopecten-flexuosus`,
`musculus-costulatus` (las demás tomas), `crenella-decussata` y `mytilaster-minimus` solo tienen ejemplares
de museo con regla o cartela, collages o fondos negros; `zygochlamys-delicatula`, `perumytilus-purpureus`
y `xenostrobus-pulex` no tienen citas ibéricas (GBIF: 0 registros en España) y no cuadran con la lista de
Galicia. `haliotis-lamellosa` es la subespecie de *Haliotis tuberculata*, que ya está en `deck.js`. Se
prefiere dejar el grupo corto a meter fotos dudosas.

**Otros artrópodos: 4.** `macropodia-tenuirostris` e `inachus-leptochirus` quedan fuera: solo hay ejemplares
conservados con regla y láminas de microscopio. `munida-sarsi`, `anapagurus-laevis` y `erigone-atra` tienen
una sola foto limpia cada una (las demás son manos, acuarios, fondos blancos de laboratorio o cortes de
microscopio).

**Otros invertebrados: 4.** `hydroides-norvegica` y `turritopsis-nutricula` no entran: de la primera solo
hay láminas de Haeckel y un grabado, y de la segunda una foto de acuario y figuras antiguas. El anfioxo entra
con una foto de ejemplar completo (Commons, CC BY-SA 3.0) recortada con fondo limpio; la de iNaturalist en
arena era demasiado tenue para reconocer el animal.

Fotos de iNaturalist (CC0, CC BY y CC BY-SA) y de Wikimedia Commons (CC BY 4.0, CC BY-SA 3.0 y CC0),
depuradas con `herramientas/depurar_foto.py`. Modo `recorte` (los seres vivos conservan su fondo natural) en
las 17 muestras de animales vivos; modo `sin_fondo` solo en las conchas de *Modiolula* y *Musculus*, que
vienen de fotografía de espécimen, y en el anfioxo. ~800 px de lado mayor y ≤90 KB; crédito individual en
`creditos.json` (clave = nombre del fichero de la foto).

Se descartaron fotos con regla o carta de color, etiquetas de museo, manos y dedos, acuarios y cubetas,
collages de varias piezas, láminas ilustradas, cortes histológicos y animales diminutos o no reconocibles.
Ninguna foto ha quedado en `img/dudosas/`: las descartadas eran claramente malas.


## Lote 13 · Geología, espacio y fósiles (t_916793ab, deepseek)

**26 muestras y 49 fotos** en `lotes/1201-1300/`: Minerales 6, Rocas 6, Fósiles 3, Estructuras y relieve 6,
Espacio 5. Todas con prioridad C (la lista ya tenía publicadas o duplicadas todas las filas B libres de estos
grupos: los huecos de Minerales/Rocas que quedan en `claude/visu-total-lista.md` son variantes de nombres ya
presentes —blenda/esfalerita, pirolusita dendrítica, ortosa, casiterita, arcosa, dunita— o filas
«rocas complementaria N» sin nombre).

- **Minerales (6):** pirrotina, rodocrosita, magnesita, biotita, turmalina (chorlo) y epsomita. Fotos de
  espécimen (Commons CC BY-SA 3.0/4.0, CC BY 2.0 y dominio público), recortadas con `sin_fondo`.
- **Rocas (6):** serpentinita y milonita (metamórficas), granulita (metamórfica), anortosita (ígnea), tilita y
  diatomita (sedimentarias). `tilita` entra con **una sola foto**: la segunda candidata limpia no existía.
- **Fósiles (3):** calymene, foraminíferos y calamites. `dalmanites` se descartó al comprobar que **ya está
  en `deck.js`** (duplicado); en su lugar entra `calymene`. Se revisaron y no entraron `gomphotherium` (solo
  esqueletos de museo con cartelas, cristales y personas), `tentaculitos` (solo ejemplares con etiqueta
  impresa; la única laja limpia no permitía reconocer la concha) y `ostracodos` (láminas de varias figuras
  con letras).
- **Estructuras y relieve (6):** dolina, estalagmita, tómbolo, arista, pico piramidal y valle en V. Las dos
  que seguían pendientes de lotes anteriores (`klippe` y `falla-transcurrente`) se intentaron otra vez y
  siguen fuera: de `klippe` solo hay panorámicas de macizos que no muestran la isla tectónica, y las fallas de
  rumbo siguen siendo fotos con martillo o esquemas. `drumlin`, `flecha litoral` y `turba` tampoco dieron foto
  limpia (búsquedas devueltas como portadas de informes, playas sin forma clara y escaneos de libros).
- **Espacio (5):** Titán, Ío, Ganímedes, nebulosa de la Hélice y cúmulo M13. Las filas C de la lista (Eris,
  Haumea, Makemake, cinturón de Kuiper, nube de Oort) siguen sin imagen real: solo hay recreaciones
  artísticas, que no valen. Se completó con cuerpos y objetos con imagen real (NASA/JPL, ESA, Cassini y
  telescopios terrestres).

Fotos de Wikimedia Commons (NASA/JPL para el espacio), `sin_fondo` en minerales, rocas, fósiles y discos
planetarios; `recorte` en las formas del relieve y en las imágenes de campo (conservan su fondo natural).
~800 px de lado mayor y ≤90 KB, con crédito individual en `creditos.json`.

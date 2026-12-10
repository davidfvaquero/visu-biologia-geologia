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

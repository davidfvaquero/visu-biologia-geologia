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

# Muestras del lote 1101-1200 — Plantas, hongos y líquenes (tarjeta t_8eefeeb2)

Cupo de la tarjeta: Plantas 14, Hongos y líquenes 4 (~18).

Se aplicó primero `lotes/pendientes-foto/` de estos dos grupos: `Plantas.json` y `Hongos.json` estaban
vacíos, así que no había nada que recuperar. Después se recorrieron las filas B de `claude/visu-total-lista.md`
y **casi todas estaban ya publicadas** con otro nombre o con una errata en la lista: `corema-album`,
`drosera-rotudifolia` (= *Drosera rotundifolia*), `gramínea: bromus sterilis`, `phyllitis-scolopendrium`
(= *Asplenium scolopendrium*, y además ya duplicado en el deck), `vaccinum-mytilus` (= *Vaccinium myrtillus*),
`emandinea-punctata` (= *Amandinea punctata*). Las filas B que quedaban libres no tenían fotos utilizables
(`asterionella-formosa`: sin candidatas con licencia y ≥900 px; `jacinto-de`: es cuarzo, no planta;
`lingulodinium-polyedra` y `oscillatoria-limosa`: son protoctistas y cianobacterias, van a Microorganismos).
Por eso, según la regla de la tarjeta, se completó con **prioridad C** del grupo. Sinónimos y duplicados
comprobados contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/` antes de escribir; también se
descartaron dos pares de fotos ya preparadas y sin tarjeta (`salvia-officinalis`, con dedos en el encuadre,
y `stachys-officinalis-2`, que era un montón de semillas).

| id | tipo | nombre | prioridad | grupo | fotos |
|----|------|--------|-----------|-------|-------|
| atrichum-undulatum | planta | Atrichum undulatum | C | Musgos | 2 |
| botrychium-lunaria | planta | Botrychium lunaria | C | Helechos | 2 |
| chara-vulgaris | planta | Chara vulgaris | C | Carófitos | 2 |
| cladophora-glomerata | planta | Cladophora glomerata | C | Clorofitas | 1 |
| conocephalum-conicum | planta | Conocephalum conicum | C | Hepáticas | 2 |
| dactylorhiza-cantabrica | planta | Dactylorhiza cantabrica | B | Angiospermas | 2 |
| dryopteris-dilatata | planta | Dryopteris dilatata | C | Helechos | 2 |
| polypodium-cambricum | planta | Polypodium cambricum | C | Helechos | 2 |
| sphagnum-palustre | planta | Sphagnum palustre | C | Musgos | 2 |
| asplenium-ruta-muraria | planta | Asplenium ruta-muraria | C | Helechos | 2 |
| equisetum-palustre | planta | Equisetum palustre | C | Pteridofitas | 2 |
| equisetum-sylvaticum | planta | Equisetum sylvaticum | C | Pteridofitas | 2 |
| lycopodium-clavatum | planta | Lycopodium clavatum | C | Lycopodiopsida | 2 |
| clinopodium-vulgare | planta | Clinopodium vulgare | C | Angiospermas | 2 |
| ramalina-sp | hongo-liquen | Ramalina sp. | B | Ascomicetos | 2 |
| penicillium-sp | hongo-liquen | Penicillium sp. | B | Ascomicetos | 2 |
| aspergillus-sp | hongo-liquen | Aspergillus sp. | B | Ascomicetos | 2 |

**17 muestras y 33 fotos.** Fotos de Wikimedia Commons con licencia CC0, CC BY, CC BY-SA o dominio público,
depuradas con `herramientas/depurar_foto.py` en modo recorte (fondo natural conservado: son seres vivos),
~800 px de lado mayor y ≤90 KB, con crédito individual en `creditos.json`.

Notas:

- **Plantas: 14, pero todas de prioridad C.** Es lo que queda libre del grupo: primero se agotaron las filas
  B de la lista (revisando sinónimos y erratas) y después se tomaron filas C con foto clara.
- **Hongos y líquenes: 3 en vez de 4.** El grupo tiene 50 muestras en la lista y 45 ya publicadas; las
  cinco filas B libres son `aspergillus-sp.`, `caloplaca` (género), `emandinea-punctata` (*Amandinea
  punctata*, ya publicada), `garantiana-sp.` (nombre no identificable) y `penicillium-sp.`, `ramalina-delicata`
  (la especie no se puede comprobar y no tiene fotos: se entra como *Ramalina* sp.). Las 18 filas C del grupo
  están todas publicadas. No se ha incluido un segundo *Caloplaca* (género) porque `caloplaca-marina` ya está
  en el deck y dos tarjetas del mismo género se confunden entre sí. Entran, pues, los tres que tienen foto
  segura; mejor tres buenas que cuatro con una dudosa.
- **Una sola foto**: `cladophora-glomerata`. La única segunda candidata de la especie (*Cladophora glomerata*)
  era una toma subacuática desenfocada; el resto de fotos de la categoría eran de *Cladophora* sin especie,
  mezcladas con *Chorda filum* o con hoja de herbario y regla.
- **Nombres**: se usa el nombre actual aceptado. *Dactylorhiza cantabrica* (Pedersen, 2006) es especie
  aceptada y endémica de la Cordillera Cantábrica occidental (Vulnerable en España); queda como alternativa su
  sinónimo *D. sambucina* subsp. *cantabrica*. *Clinopodium vulgare* lleva como alternativa su antiguo nombre
  *Satureja vulgaris*. *Ramalina* sp., *Penicillium* sp. y *Aspergillus* sp. se quedan en género, como la lista.
- **Dactylorhiza**: la foto de iNaturalist corresponde a una observación identificada como *D. cantabrica* en
  Galicia; la especie tiene formas rosadas y moradas además de las amarillentas, así que la ficha no afirma un
  color único de flor.
- **Fichas**: 6 líneas con los rótulos del encargo (Familia · Rasgos · Hábitat y distribución · Biología ·
  Diferencias · Usos o curiosidad, y para hongos Grupo · Rasgos · Hábitat · Biología · Diferencias ·
  Comestible o tóxico o interés). Datos cotejados con Flora Iberica/Anthos, GBIF, Kew POWO y bibliografía
  micológica; donde las fuentes discrepan no se afirma lo disputado (p. ej. la posición de *Chara* entre las
  algas verdes y las plantas terrestres se redacta como «emparentada con ambas»).
- **Fotos dudosas**: ninguna se ha mandado a `img/dudosas/`; las que no valían se descartaron antes de
  escribir (fondos negros de estudio, manos, hojas de herbario con etiqueta y regla, collages numerados).

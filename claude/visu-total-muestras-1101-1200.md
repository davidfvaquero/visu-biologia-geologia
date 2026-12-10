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

---

# Lote 1101-1200 — Histología y microorganismos (tarjeta t_d49d2863)

Cupo de la tarjeta: Histología 5, Microorganismos 3 (~8). Se aplicó primero `lotes/pendientes-foto/`:
- `desmosomas` (Histología, B): sigue pendiente. Los únicos TEM de desmosoma en Commons miden 640 px
  (<700 px) o llevan barras de escala y etiquetas TJ/AJ/DS; no hay foto válida. Se queda en
  `lotes/pendientes-foto/Histologia.json`.
- `boton-gustativo` (Histología, B): sigue pendiente. Las dos fotos del lote 11 las retiró la verificación
  (no se distinguía el botón) y en Commons solo hay esquemas y una micrografía SEM de papila caliciforme,
  que es la papila y no el botón. Se queda en `lotes/pendientes-foto/Histologia.json`.
- `serratia-marcescens` (Microorganismos, C): **resuelta**; se retira de `lotes/pendientes-foto/Microorganismos.json`
  (que queda vacío) y entra en `lotes/1101-1200/Microorganismos.json`.

Después se recorrieron las filas B con mayor «Veces» de `claude/visu-total-lista.md` (todas con Veces = 1 en
estos dos grupos); casi todas estaban ya publicadas o no tenían foto limpia (Golgi, ATP sintetasa, placa
motora, polirribosoma, ribozima, inmunoglobulina M, espliceosoma, anclaje del flagelo: solo esquemas o TEM
de 640 px; tricomas, lenticela, pared celular, vasos conductores, tubo seminífero, axonema, profase,
sarcómeros, Purkinje, conos y bastones, larva de Anopheles: ya en el deck). Por eso se completó con
**prioridad C** del grupo, según la tarjeta.

| id | tipo | nombre | prioridad | grupo | fotos |
|----|------|--------|-----------|-------|-------|
| posta-de-aplysia | histologia | Posta de Aplysia | B | Aparato reproductor | 2 |
| cariotipo-masculino | histologia | Cariotipo masculino | B | Cromosomas | 1 |
| colar-de-perlas | histologia | Colar de perlas | B | Cromatina | 1 |
| astrocito | histologia | Astrocito | C | Tejido nervioso | 1 |
| tejido-sanguineo | histologia | Tejido sanguíneo | C | Tejido conectivo | 1 |
| serratia-marcescens | histologia | Serratia marcescens | C | Bacterias | 1 |
| enterobacter-cloacae | histologia | Enterobacter cloacae | C | Bacterias | 2 |
| proteus-vulgaris | histologia | Proteus vulgaris | C | Bacterias | 1 |

**8 muestras y 10 fotos.** Fotos de Wikimedia Commons (CC0, CC BY, CC BY-SA y dominio público), depuradas con
`herramientas/depurar_foto.py` en modo recorte, ~800 px de lado mayor y ≤90 KB, con crédito individual en
`creditos.json`.

Notas:

- **Sinónimos y duplicados** comprobados contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/` antes de
  escribir (por id y por nombre, sin tildes). No se repiten `tubo-seminifero`, `musculo-cardiaco`,
  `tejido-pancreatico`, `conos-y-bastones`, `lenticela`, `pared-celular`, `seccion-vasos`, `larva-de-anopheles`,
  `sarcómeros`, `profase`, ni las bacterias ya publicadas (Shigella, Klebsiella, Proteus mirabilis).
- **Una sola foto** en seis muestras: el resto de candidatas de cada especie o eran la misma toma, o llevaban
  texto, rotulación a mano en la placa, manos con guantes o el borde de la placa de Petri. Mejor una buena
  que dos con una dudosa.
- **Botón gustativo**: la foto SEM de papila caliciforme se descartó por sujeto (papila, no botón) aunque se
  podía recortar la barra de escala de 100 µm.
- **Proteus vulgaris**: se usó el cultivo en agar sangre con crecimiento en oleadas. Las otras dos placas de
  la serie llevaban rotulación a mano en el plástico.
- **Serratia marcescens**: colonias rojas por prodigiosina en agar nutritivo; muchas cepas clínicas no
  pigmentan, y así se dice en la ficha.
- **Enterobacter cloacae**: montaje húmedo a 1600x (bacilos móviles) y colonias en agar CLED.
- **Cariotipo**: cariograma 46,XY del NHGRI (dominio público), sin rótulos ni leyenda.
- **Colar de perlas**: micrografía electrónica de cromatina descondensada de eritrocito de ave (Chris
  Woodcock, dominio público); se recortó la barra de escala con texto de la izquierda.
- **Astrocito**: inmunofluorescencia anti-GFAP (Yann Bernardinelli, CC BY-SA 3.0); el negro es el propio de
  la técnica.
- **Fichas**: 6 líneas con los rótulos de histología del encargo (Tejido u órgano · Tinción y aumento · Rasgos
  que lo identifican · Diferencias · Función · Dónde se encuentra). En las bacterias el orden de líneas sigue
  el mismo esquema que las fichas de microorganismos ya publicadas. Donde las fuentes discrepan no se afirma
  lo disputado.
- **Fotos dudosas**: ninguna enviada a `img/dudosas/`; las descartadas se rechazaron antes de escribir.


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



# Lote 1101-1200 — Invertebrados: insectos, otros artrópodos, moluscos y otros invertebrados (tarjeta t_360995f2)

Cupo de la tarjeta: Insectos 10, Otros artrópodos 4, Moluscos 6, Otros invertebrados 4 (~24).
Entran **16 muestras** (Insectos 10, Otros artrópodos 2, Otros invertebrados 4). Moluscos queda a 0 y
Otros artrópodos a 2: el resto de filas C de esos dos grupos no tiene ninguna foto limpia (ver abajo).

Se aplicó primero `lotes/pendientes-foto/` de estos grupos:
- `xestia-xanthographa` (Insectos, C): **resuelta**; sale de `lotes/pendientes-foto/Insectos.json`
  (queda vacío). Dos fotos de iNaturalist (CC BY, fondo de madera natural).
- `musculus-niger` (Moluscos, C): **sigue pendiente**. Las dos únicas fotos con licencia válida de Commons
  (A. C. Tatarinov, CC0) son la valva dentro de una bolsa de plástico con etiqueta detrás y dos valvas con
  regla de 10 mm. Queda con ficha y pistas en `lotes/pendientes-foto/Moluscos.json`.
- `chaetopterus-variopedatus` (Otros invertebrados, B): **resuelta**; sale de
  `lotes/pendientes-foto/Otros-invertebrados.json` (que queda vacío). Las fotos anteriores de iNaturalist
  eran nocturnas y no se reconocía el tubo; ahora entran dos tomas de día (una de Cádiz) donde se ven los
  tubos de pergamino sobre la arena y entre conchas.
- `branchiostoma-lanceolatum`: ya estaba publicado en el lote 11; no se toca.

Después se recorrieron las filas B (y C cuando las B no tenían foto) de esos grupos en
`claude/visu-total-lista.md`. Casi todas las B de estos grupos son erratas o muestras de otros grupos
(«vibrio-cholerae», «ornithorhynchus-anatinus», «chelonia-mydas», «egagrópila», «hemocianina»…) o ya están
publicadas; las C marinas se habían descartado en los lotes 10 y 11 por manos, cubetas y reglas.

| id | tipo | nombre | prioridad | grupo | fotos |
|----|------|--------|-----------|-------|-------|
| xestia-xanthographa | animal | Xestia xanthographa | C | Insecta | 2 |
| mesapamea-secalis | animal | Mesapamea secalis | C | Insecta | 2 |
| argynnis-aglaja | animal | Argynnis aglaja | C | Insecta | 2 |
| carabus-hortensis | animal | Carabus hortensis | C | Insecta | 2 |
| carterocephalus-palaemon | animal | Carterocephalus palaemon | C | Insecta | 2 |
| lasius-flavus | animal | Lasius flavus | C | Insecta | 2 |
| myrmica-rubra | animal | Myrmica rubra | C | Insecta | 2 |
| noctua-fimbriata | animal | Noctua fimbriata | C | Insecta | 2 |
| pyrgus-armoricanus | animal | Pyrgus armoricanus | C | Insecta | 2 |
| xylocampa-areola | animal | Xylocampa areola | C | Insecta | 2 |
| rhipicephalus-sanguineus | animal | Rhipicephalus sanguineus | B | Arachnida | 2 |
| erigone-dentipalpis | animal | Erigone dentipalpis | C | Arachnida | 2 |
| chaetopterus-variopedatus | animal | Chaetopterus variopedatus | B | Polychaeta | 2 |
| sphaerechinus-granularis | animal | Sphaerechinus granularis | C | Echinoidea | 2 |
| porania-pulvillus | animal | Porania pulvillus | C | Asteroidea | 2 |
| tubipora-musica | animal | Tubipora musica | B | Anthozoa | 2 |

Notas de contenido y de fotos:

- **Nombres disputados**: `argynnis-aglaja` se publica con el nombre clásico de las guías ibéricas y las
  alternativas `Fabriciana aglaja` y `Speyeria aglaja`; GBIF acepta hoy *Speyeria*, pero las guías españolas
  siguen usando *Argynnis* y la ficha lo dice sin dar por bueno un único género.
- **Mesapamea secalis** es indistinguible al ojo de *M. didyma*; la ficha lo advierte en la línea de
  diferencias en vez de afirmar una identificación por externos.
- **Rhipicephalus sanguineus** va en «Otros artrópodos» (arácnido, no insecto) y su ficha lo recuerda.
- **Sphaerechinus granularis** y **Porania pulvillus** están en la lista bajo «Otros artrópodos», pero son
  equinodermos: la categoría del fragmento es «Otros invertebrados» (la que deriva la app del grupo).
- **No entran por falta de foto limpia** (revisadas en este lote): `xenostrobus-pulex` y
  `zygochlamys-delicatula` (especies del hemisferio sur que no cuadran con las citas gallegas; sus fotos sí
  son limpias, pero enseñarían una identificación falsa), `modiolula-phaseolina`, `crenella-decussata`
  (solo cajas de museo con etiquetas manuscritas), `musculus-costulatus` (valvas sobre fondo negro con
  escala), `mytilaster-minimus` y `flexopecten-flexuosus` (H. Zell: varias valvas sobre fondo negro; la otra
  toma de *Flexopecten* lleva un «28mm» impreso), `eurynome-aspera` (solo ejemplares de museo),
  `anapagurus-laevis`, `munida-sarsi`, `macropodia-tenuirostris`, `inachus-leptochirus` y
  `clibanarius-misanthropus` (sin observaciones con licencia válida; *C. misanthropus* es sinónimo de
  *C. erythropus*, ya publicado), `erigone-atra` (preparaciones de microscopio con barras de 1 mm) y
  `turritopsis-nutricula` (solo láminas antiguas y una foto suelta con dudas de especie).
- **Fotos**: 33 WebP (~800 px, ≤90 KB) con licencia CC0/CC BY/CC BY-SA, casi todas de iNaturalist; las de
  *Musculus*, *Tubipora* y *Chaetopterus* de día vienen de Wikimedia Commons. Ninguna foto a `img/dudosas/`:
  las descartadas eran claramente malas (manos, reglas, etiquetas, fondos negros, collages de valvas).
- **Wikimedia Commons** respondió 429 («too many requests») durante más de media sesión, también en
  `upload.wikimedia.org`; se resolvió pidiendo las miniaturas por `commons.wikimedia.org/w/thumb.php`, que
  sí servía los ficheros.

## Vertebrados (tarjeta t_3bfc06ac)

Cupo de la tarjeta: Peces 6, Anfibios y Reptiles 4, Aves 10, Mamíferos 3 (~23). Se entregan **11 muestras**.

Antes de redactar se comprobó cada id contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/`, también por
sinónimos y por nombre vulgar. El resultado es que **casi todo el cupo está ya publicado**: las 3 filas A de Aves
(`vanellus`, `troglodytes`, `fratercula`), las 10 filas A de Mamíferos y las 4 de Anfibios/Reptiles ya estaban en
`lotes/0001-0100` y `lotes/0101-0200`; las filas B libres eran solo `morus-basana` (duplicado de `morus-bassanus`),
`carcharodon-megalodon` (dientes fósiles), `lacerta-monticola`/`triturus-vulgaris` (duplicados de
`iberolacerta-monticola`/`lissotriton-vulgaris`) y `felis-pardina`/`macropus-rufus`/`talpa-talpa`/`equus-africanus`
(duplicados). Las filas C libres de Aves son casi todas exóticas (Aerodramus, Caprimulgus asiáticos, Riparia
africanas) y las de Peces, especies abisales sin una sola foto con licencia (comprobado con el recuento de
observaciones CC0/CC BY ≥1000 px por especie: 0 en Mora, Lepidion, Molva, Argentina, Nansenia, Microstoma…).
Por eso el lote queda corto y se prefiere eso a fotos dudosas.

| id | tipo | nombre | prioridad | grupo | fotos |
|----|------|--------|-----------|-------|-------|
| sprattus-sprattus | animal | Sprattus sprattus | C | Peces | 1 |
| pollachius-virens | animal | Pollachius virens | C | Peces | 1 |
| lepidorhombus-boscii | animal | Lepidorhombus boscii | C | Peces | 1 |
| bufo-viridis | animal | Bufotes viridis | C | Anfibios | 1 |
| lacerta-agilis | animal | Lacerta agilis | C | Reptiles | 1 |
| podarcis-siculus | animal | Podarcis siculus | C | Reptiles | 2 |
| cecropis-daurica | animal | Cecropis daurica | C | Aves | 2 |
| balaena-mysticetus | animal | Balaena mysticetus | B | Mamíferos | 2 |
| martes-cibelina | animal | Martes zibellina | B | Mamíferos | 2 |
| talpa-occidentalis | animal | Talpa occidentalis | C | Mamíferos | 2 |
| erinaceus-roumanicus | animal | Erinaceus roumanicus | C | Mamíferos | 2 |

- **Nombres cambiados**:  `bufo-viridis` responde *Bufotes
  viridis* (antiguo *Bufo viridis*). `cecropis-daurica` responde *Cecropis daurica* (antiguo *Hirundo daurica*).
- **Descartadas por duplicado** (misma especie ya publicada): `lacerta-viridis` (= *Lacerta bilineata*, ya en
  `lacerta-bilineata`), `bufo-calamita` (= *Epidalea calamita*), `hieraaetus-fasciatus`, `apus-melba`,
  `lagopus-mutus`, `lacerta-lepida` (= *Timon lepidus*, ya publicado) y demás filas A ya citadas.
- **No entran por falta de foto limpia**: `crocodylus-sp.` (los candidatos eran un cocodrilo con marca de agua y
  un animal muerto), `sorex-araneus` (todas las fotos eran ejemplares muertos, la mayoría en guante) y las
  especies abisales de Peces (0 fotos con licencia). `brosme-brosme` sigue en
  `lotes/pendientes-foto/` con su motivo.
- **Fotos**: 17 WebP (700-800 px, ≤90 KB), todas CC0/CC BY/CC BY-SA de iNaturalist y Wikimedia Commons. Ninguna
  a `img/dudosas/`: los descartes eran claramente malos (manos, reglas, marcas de agua, animales muertos).


## Geología, espacio y fósiles — tarjeta t_d2c7c520 (2026-12-10)

Cupo de la tarjeta: Minerales 6, Rocas 6, Fósiles 4, Estructuras 6, Espacio 5 (~27).
**Resultado: 20 muestras y 36 fotos.**

Se recuperó primero `lotes/pendientes-foto/`: entran `clorita`, `pirargirita`, `enargita` (Minerales),
`esquisto-verde` (antes `greenschist`), `caliza-oolitica` y `tonalita` (Rocas), `ceratites`, `blastoideos`,
`oncolitos` y `equinoideos` (Fósiles), `cono-de-deyeccion` y `terraza-fluvial` (Estructuras). Después se
completaron filas B/C de la lista: `calaverita`, `petzita` y `hessita` (Minerales), `esquisto` y `lamproita`
(Rocas) y `seccion-estalactita` (Estructuras), y en Espacio `cinturon-asteroides` y `cinturon-de-kuiper`.

| id | tipo | nombre | prioridad | grupo | fotos |
|----|------|--------|-----------|-------|-------|
| clorita | mineral | Clorita | C | Minerales | 2 |
| pirargirita | mineral | Pirargirita | C | Minerales | 2 |
| enargita | mineral | Enargita | C | Minerales | 2 |
| calaverita | mineral | Calaverita | C | Minerales | 2 |
| petzita | mineral | Petzita | C | Minerales | 2 |
| hessita | mineral | Hessita | C | Minerales | 2 |
| esquisto-verde | roca | Esquisto verde | C | Rocas | 2 |
| esquisto | roca | Esquisto | B | Rocas | 2 |
| caliza-oolitica | roca | Caliza oolítica | C | Rocas | 2 |
| tonalita | roca | Tonalita | C | Rocas | 2 |
| lamproita | roca | Lamproita | C | Rocas | 2 |
| ceratites | fosil | Ceratites | C | Fósiles | 2 |
| blastoideos | fosil | Blastoideos | C | Fósiles | 1 |
| oncolitos | fosil | Oncolitos | C | Fósiles | 2 |
| equinoideos | fosil | Equinoideos | C | Fósiles | 1 |
| cono-de-deyeccion | estructura-geologica | Cono de deyección | C | Estructuras y relieve | 2 |
| terraza-fluvial | estructura-geologica | Terraza fluvial | C | Estructuras y relieve | 1 |
| seccion-estalactita | estructura-geologica | Sección de estalactita | B | Estructuras y relieve | 2 |
| cinturon-asteroides | espacio | Cinturón de asteroides | C | Espacio | 1 |
| cinturon-de-kuiper | espacio | Cinturón de Kuiper | C | Espacio | 2 |

- **Duplicados descartados antes de escribir**: `dunita`, `filon-de-cuarzo` y `falla-normal` ya estaban en
  `deck.js` con su propio id (la lista los traía con el nombre escrito de otra forma), así que no se repiten.
- **Fotos del cinturón de asteroides y del cinturón de Kuiper**: se usan imágenes reales de cuerpos de esas
  regiones (asteroide 951 Gaspra, foto de Galileo 1991; Arrokoth, foto de New Horizons 2019), no recreaciones.
- **No entran por falta de foto limpia y segura**: `turba` (solo paisajes de turberas y bloques con personas),
  `anfibolita` (lámina con escala o afloramientos), `klippe` (solo fotos de bosque donde no se ve la estructura),
  `falla-transcurrente` (las únicas fotos llevan escala impresa o personas) y, en Espacio, `eris`, `haumea` y
  `makemake` (no hay imagen resuelta del objeto, solo recreaciones artísticas), `nube-oort` (solo ilustraciones)
  y `sol-sistema` (esquema).
- Fotos de Wikimedia Commons (CC0, CC BY, CC BY-SA, dominio público y NASA/JPL para Espacio), depuradas con
  `herramientas/depurar_foto.py`; minerales, rocas y fósiles en modo `sin_fondo` (especímenes recortados) y las
  formas del relieve y del espacio en modo `recorte`. ~700-800 px de lado mayor y ≤90 KB.
- Ninguna foto a `img/dudosas/`: los descartes eran claramente malos (regla o etiqueta de museo, manos,
  recortes defectuosos, collages o mapas).

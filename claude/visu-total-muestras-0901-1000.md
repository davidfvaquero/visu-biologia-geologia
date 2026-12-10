# Muestras del lote 0901-1000 — Vertebrados (grupo: deepseek)

Cupo de la tarjeta: Peces 6, Anfibios y Reptiles 4, Aves 10, Mamíferos 3 (~23). Primero las muestras que quedaban en `lotes/pendientes-foto/` de estos grupos y después prioridad B y C de `claude/visu-total-lista.md`. Sinónimos y duplicados comprobados contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/` antes de redactar. Fotos CC0/CC BY de iNaturalist, depuradas con `herramientas/depurar_foto.py` en modo recorte (fondo natural conservado), ~800 px y ≤90 KB.

| id | tipo | nombre | prioridad | grupo/lista | fotos | créditos |
|----|------|--------|-----------|-------------|-------|----------|
| pollachius-virens | animal | Pollachius virens | C | Peces | 3 | OK |
| sardinella-maderensis | animal | Sardinella maderensis | C | Peces | 3 | OK |
| sardinella-aurita | animal | Sardinella aurita | C | Peces | 3 | OK |
| brosme-brosme | animal | Brosme brosme | C | Peces | 2 | OK |
| pelobates-fuscus | animal | Pelobates fuscus | C | Anfibios | 3 | OK |
| podarcis-bocagei | animal | Podarcis bocagei | C | Reptiles | 3 | OK |
| psammodromus-hispidus | animal | Psammodromus hispanicus | C | Reptiles | 3 | OK |
| podarcis-carbonelli | animal | Podarcis carbonelli | C | Reptiles | 3 | OK |
| aquila-heliaca | animal | Aquila heliaca | C | Aves | 3 | OK |
| alectoris-chukar | animal | Alectoris chukar | C | Aves | 3 | OK |
| meleagris-gallopavo | animal | Meleagris gallopavo | C | Aves | 2 | OK |
| bonasa-bonasia | animal | Tetrastes bonasia | C | Aves | 3 | OK |
| falco-cherrug | animal | Falco cherrug | C | Aves | 2 | OK |
| falco-rusticolus | animal | Falco rusticolus | C | Aves | 3 | OK |
| gyps-rueppelli | animal | Gyps rueppelli | C | Aves | 3 | OK |
| haliaeetus-albicilla | animal | Haliaeetus albicilla | C | Aves | 2 | OK |
| circus-macrourus | animal | Circus macrourus | C | Aves | 3 | OK |
| aquila-nipalensis | animal | Aquila nipalensis | C | Aves | 3 | OK |
| phascolarctos-cinereus | animal | Phascolarctos cinereus | B | Mamíferos | 3 | OK |
| gorilla-gorilla | animal | Gorilla gorilla | B | Mamíferos | 2 | OK |
| equus-asinus | animal | Equus africanus asinus | B | Mamíferos | 2 | OK |

Notas:

- `bonasa-bonasia` lleva el nombre actual *Tetrastes bonasia* con el antiguo *Bonasa bonasia* en `alternativas` y una línea que lo aclara. `psammodromus-hispidus` lleva *Psammodromus hispanicus* con el antiguo *P. hispidus* como alternativa y línea aclaratoria. `aquila-heliaca` usa el id de la lista (el lote lo traía como `clanga-heliaca`) con *Aquila heliaca* como nombre. `equus-asinus` entra como *Equus africanus asinus* (sinónimo *Equus asinus*), pero su id no coincide con el de la lista (`equus-africanus`): la clave queda pendiente de conciliar.
- Peces: 4 muestras en vez de 6. `sprattus-sprattus` no entra: en iNaturalist solo hay tres fotos y todas llevan mano, regla o el ancla con etiqueta, y la API de Commons estaba limitando peticiones. Se revisaron además `argentina-sphyraena`, `mora-mora`, `molva-dypterygia`, `lepidion-lepidion` y `lepidorhombus-boscii`: sin fotos utilizables (mercado, hielo, manos) o sin ninguna foto con licencia válida. `scophthalmus-rhombus` no se repite: ya estaba publicado en `deck.js` con otro lote.
- Anfibios y Reptiles: 4 muestras en vez de 4 pedidas (1 anfibio y 3 reptiles). `podarcis-hispanicus` no entra: sus dos únicas fotos de iNaturalist son el animal en la mano.
- Aves: los 7 huecos se cubrieron con C del grupo porque el único B libre (`morus-basana`) es *Morus bassanus*, ya publicado como `morus-bassanus`.
- Mamíferos: `talpa-talpa` y `felis-pardina` son duplicados de *Talpa europaea* y *Lynx pardinus*, ya publicados; `plecotus-austriacus` sigue sin foto limpia (murciélagos en mano). Entran `gorilla-gorilla` y `equus-asinus`.
- Ninguna foto ha quedado en `img/dudosas/`: las descartadas eran claramente malas (manos, reglas, cubetas, marcas de agua, collages o animales no reconocibles).

## Lote 10 — invertebrados (grupo: deepseek)

Cupo de la tarjeta: Insectos 10, Otros artrópodos 4, Moluscos 6, Otros invertebrados 4 (~24). Primero las dos muestras que quedaban en `lotes/pendientes-foto/Otros-invertebrados.json` y después prioridad B y C de `claude/visu-total-lista.md` del grupo. Sinónimos y duplicados comprobados contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/`. Fotos CC0/CC BY de iNaturalist (2) y de Wikimedia Commons (2 de *Chaetopterus*), depuradas con `herramientas/depurar_foto.py` en modo recorte (fondo natural conservado), ~800 px y ≤90 KB.

| id | tipo | nombre | prioridad | grupo/lista | fotos | créditos |
|----|------|--------|-----------|-------------|-------|----------|
| carabus-coriaceus | animal | Carabus coriaceus | C | Insectos | 2 | OK |
| carabus-intricatus | animal | Carabus intricatus | C | Insectos | 2 | OK |
| adalia-bipunctata | animal | Adalia bipunctata | C | Insectos | 2 | OK |
| celastrina-argiolus | animal | Celastrina argiolus | C | Insectos | 2 | OK |
| carcharodus-alceae | animal | Carcharodus alceae | C | Insectos | 2 | OK |
| pseudophilotes-panoptes | animal | Pseudophilotes panoptes | C | Insectos | 2 | OK |
| chazara-briseis | animal | Chazara briseis | C | Insectos | 2 | OK |
| plebejus-argus | animal | Plebejus argus | C | Insectos | 2 | OK |
| noctua-pronuba | animal | Noctua pronuba | C | Insectos | 2 | OK |
| mamestra-brassicae | animal | Mamestra brassicae | C | Insectos | 2 | OK |
| anapagurus-hyndmanni | animal | Anapagurus hyndmanni | C | Otros artrópodos | 2 | OK |
| galathea-intermedia | animal | Galathea intermedia | C | Otros artrópodos | 2 | OK |
| neriene-radiata | animal | Neriene radiata | C | Otros artrópodos | 2 | OK |
| microlinyphia-pusilla | animal | Microlinyphia pusilla | C | Otros artrópodos | 2 | OK |
| brachidontes-pharaonis | animal | Brachidontes pharaonis | C | Moluscos | 2 | OK |
| barnea-parva | animal | Barnea parva | C | Moluscos | 1 | OK |
| mytilaster-lineatus | animal | Mytilaster lineatus | C | Moluscos | 2 | OK |
| spondylus-spinosus | animal | Spondylus spinosus | C | Moluscos | 1 | OK |
| xenostrobus-securis | animal | Xenostrobus securis | C | Moluscos | 2 | OK |
| zygochlamys-patagonica | animal | Zygochlamys patagonica | C | Moluscos | 2 | OK |
| branchiostoma-lanceolatum | animal | Branchiostoma lanceolatum | B | Otros invertebrados | 1 | OK |
| chaetopterus-variopedatus | animal | Chaetopterus variopedatus | B | Otros invertebrados | 2 | OK |
| psammechinus-miliaris | animal | Psammechinus miliaris | C | Otros invertebrados | 2 | OK |
| luidia-ciliaris | animal | Luidia ciliaris | C | Otros invertebrados | 2 | OK |

Notas:

- Muestras que entran con una sola foto: `barnea-parva`, `spondylus-spinosus` y `branchiostoma-lanceolatum` (no había una segunda toma limpia y distinta; mejor una que una dudosa).
- `chaetopterus-variopedatus` y `branchiostoma-lanceolatum` salen de `lotes/pendientes-foto/Otros-invertebrados.json`, que queda vacío; se reutilizan las dos fotos del gusano pergamino ya depuradas en el lote 9 (Commons, CC BY) y una foto nueva de anfioxo en arena (iNaturalist, CC BY).
- Duplicados y nombres ya publicados descartados antes de redactar: `dytsicus-marginalis` (ya está `dytiscus-marginalis`), `manjola-jurtina` (`maniola-jurtina`), `apismellifera` (`apis-mellifera`), `lucanuscervus` (`lucanus-cervus`), `gonopteryx-rhamni` (`gonepteryx-rhamni`), `carabus` de otras especies ya publicadas (`galicianus`, `violaceus`, `nemoralis`), `glycimeris-glycimeris`, `turritella-sp.`, `haliotis-lamellosa` (sinónimo de *H. tuberculata*), `perla-marginata` (es un plecóptero), `lima-lima`, `liocarcinus-depurator` (ya publicado como `polybius-depurator`) y `balanus-sp.` (`balanus-balanus`).
- Descartadas por foto (no entran): `macropodia-tenuirostris`, `inachus-leptochirus` y `anapagurus-laevis` (en iNaturalist no hay observaciones con licencia válida); `erigone-atra` (microscopio, mano, ejemplares con escala o rótulo); `flexopecten-flexuosus` (manos, reglas y fondos negros; ya se había descartado en el lote 9); `musculus-costulatus` y `barnea` de Commons (una sola foto útil o láminas de museo con etiqueta); `zygochlamys-delicatula` (solo tres fotos, todas de ejemplares en mano o cubeta); `turritopsis-nutricula` (sin observaciones con licencia válida y nombre en discusión).
- Corregidos de grupo respecto a la lista: `henricia-oculata` se revisó como posible cuarto de otros invertebrados, pero sus fotos son muy parecidas a *Echinaster sepositus*, ya publicado, y se descarta para no duplicar; `psammechinus-miliaris` y `luidia-ciliaris` figuran en la lista bajo Otros artrópodos y son equinodermos, por lo que entran en Otros invertebrados.
- `carabus-coriaceus` y `carabus-intricatus` se eligieron entre los C del grupo (los *Carabus* ya publicados eran otros). Todas las fotos se revisaron por hojas de contactos de 8 y las dudosas a tamaño completo; ninguna ha quedado en `img/dudosas/`.

## Lote 10 — Histología y Microorganismos (grupo: deepseek)

Cupo de la tarjeta: Histología 5, Microorganismos 3 (~8). Entran 6 muestras: no se completó el cupo de Histología porque el resto de candidatas de la lista (cariotipo, plexo coroideo, meninges, ooteca de cucaracha, glía) no tenían ni una foto limpia en Commons (ver notas).

| id | tipo | nombre | prioridad | grupo/lista | fotos | créditos |
|----|------|--------|-----------|-------------|-------|----------|
| tejido-nervioso | histologia | Médula espinal (corte transversal) | C | Histología | 1 | OK |
| pared-celular | histologia | Pared celular vegetal | B | Histología | 2 | OK |
| epitelio-glandular | histologia | Epitelio glandular | C | Histología | 1 | OK |
| serratia-marcescens | histologia | Serratia marcescens | C | Microorganismos | 1 | OK |
| citrobacter-freundii | histologia | Citrobacter freundii | C | Microorganismos | 1 | OK |
| morganella-morganii | histologia | Morganella morganii | C | Microorganismos | 1 | OK |

Notas:

- `serratia-marcescens` sale de `lotes/pendientes-foto/Microorganismos.json` (ese pendiente queda vacío). Se corrigió su ficha: tenían erratas («tissues») y la línea de tinción describía un cultivo en placa en vez de la tinción y el aumento.
- Todo el cupo de Microorganismos B ya estaba publicado (bacterias-gram, ebolavirus, giardia, trypanosoma, blepharisma, clostridium, conjugación, E. coli, spirulina, bacteriófago, marburgo, tobamovirus, vorticella), así que se completó con C. Las placas de Citrobacter y Morganella de Commons se descartaron una por una: a rotulador en la tapa, manos con guante o banco de laboratorio, o marca de agua y rótulo dentro de la imagen (las de Pavel Dušek y de bacteria in photos). Entran micrografías de tinción de Gram limpias.
- Histología: no se repiten `cariotipo-masculino` (todos los cariotipos de Commons llevan los números 1-22 y X/Y dentro), `plexo-coroideo` (la única H&E humana está rotulada en inglés con barra; el resto son piezas patológicas), `meninges` (solo esquemas), `ooteca-de-blatta` (las dos fotos útiles miden 700-739 px y además el servidor de Commons devolvía 429) y `celula-glial`/`astrocito` (figuras rotuladas o licencia GFDL, no admitida).
- Fotos: `tejido-nervioso-1` y `pared-celular-2` son de Josef Reischig (CC BY-SA 3.0) con la barra de escala recortada; `tejido-nervioso-1` mide 800x445 y se ve el corte casi completo. `pared-celular-1` (tallo de rosal, Misiek1962, CC BY 4.0) y `epitelio-glandular-1` (colon, Otávio Astor Vaz Costa, CC BY 4.0) son cortes limpios sin rótulos.
- Cada muestra entra con una sola foto cuando no había una segunda toma limpia y distinta: mejor una foto que una dudosa (misma regla que en los lotes 8 y 9).
- `desmosomas` (Histología, B) sigue sin foto válida y permanece en `lotes/pendientes-foto/Histologia.json`; es el quinto lote seguido. En Commons solo hay dos TEM de 640 px (por debajo del mínimo de 700) y esquemas rotulados.
- Ninguna foto ha quedado en `img/dudosas/`.

## Lote 10 — Plantas, hongos y líquenes (grupo: deepseek)

Cupo de la tarjeta: Plantas 14, Hongos y líquenes 4 (~18). Entran 18 muestras: las 3 que quedaban en `lotes/pendientes-foto/Plantas.json` y `Hongos.json` (una de ellas se retiró por duplicado, ver notas) y el resto de `claude/visu-total-lista.md` del grupo. Sinónimos y duplicados comprobados contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/` antes de redactar. Fotos de Wikimedia Commons (CC0, CC BY, CC BY-SA y dominio público), depuradas con `herramientas/depurar_foto.py` en modo recorte (fondo natural conservado), ~700-800 px de lado mayor y ≤90 KB.

| id | tipo | nombre | prioridad | grupo/lista | fotos | créditos |
|----|------|--------|-----------|-------------|-------|----------|
| pinus-pinea | planta | Pinus pinea | C | Plantas | 2 | OK |
| corallina-officinalis | planta | Corallina officinalis | C | Plantas | 2 | OK |
| fucus-spiralis | planta | Fucus spiralis | C | Plantas | 2 | OK |
| funaria-hygrometrica | planta | Funaria hygrometrica | C | Plantas | 2 | OK |
| bryum-argenteum | planta | Bryum argenteum | C | Plantas | 2 | OK |
| asplenium-adiantum-nigrum | planta | Asplenium adiantum-nigrum | C | Plantas | 2 | OK |
| juniperus-communis | planta | Juniperus communis | C | Plantas | 2 | OK |
| ajuga-reptans | planta | Ajuga reptans | C | Plantas | 2 | OK |
| mentha-spicata | planta | Mentha spicata | C | Plantas | 2 | OK |
| picea-abies | planta | Picea abies | C | Plantas | 2 | OK |
| abies-alba | planta | Abies alba | C | Plantas | 2 | OK |
| erica-scoparia | planta | Erica scoparia | C | Plantas | 2 | OK |
| pelvetia-canaliculata | planta | Pelvetia canaliculata | C | Plantas | 2 | OK |
| scenedesmus-sp | planta | Scenedesmus sp. | B | Plantas | 2 | OK |
| boletus-reticulatus | hongo-liquen | Boletus reticulatus | C | Hongos y líquenes | 2 | OK |
| amanita-rubescens | hongo-liquen | Amanita rubescens | C | Hongos y líquenes | 2 | OK |
| russula-cyanoxantha | hongo-liquen | Russula cyanoxantha | C | Hongos y líquenes | 2 | OK |
| boletus-pinophilus | hongo-liquen | Boletus pinophilus | C | Hongos y líquenes | 2 | OK |

Notas:

- `pinus-pinea` y `boletus-reticulatus` salen de `lotes/pendientes-foto/` (Plantas y Hongos), que quedan **vacíos**. Las fotos anteriores del lote 9 no valían (una con mano sujetando el hongo), así que se buscaron tomas nuevas en Commons; las 4 se revisaron a tamaño completo.
- `callophyllis-laciniata` (pendiente de Plantas) **no entra: es duplicado**. *Metacallophyllis laciniata* ya está publicada en `lotes/0601-0700/Plantas.json` con el nombre actual y *Callophyllis laciniata* como alternativa. Se quitaron del pendiente, y sus dos fotos y créditos provisionales se borraron.
- Prioridad: de las filas B libres de Plantas solo quedaban `asterionella-formosa`, `jacinto-de` (es un mineral), `lingulodinium-polyedra`, `oscillatoria-limosa` y `scenedesmus-sp`; el resto de los B de la lista ya estaban publicados con el nombre bien escrito (`vaccinium-myrtillus`, `bromus-sterilis`, `asplenium-scolopendrium`, `amandinea-punctata`, etc.). Entra `scenedesmus-sp` (B). Se descartaron `asterionella-formosa` (la única foto mide 780 px pero el servidor de Commons bloquea la descarga directa del original), `oscillatoria-limosa` (en Commons solo hay portadas de libros y láminas antiguas) y `lingulodinium-polyedra` (solo bioluminiscencia genérica y una micrografía con fondo negro). Los huecos se cubrieron con C del grupo.
- Hongos y líquenes: todos los B libres eran de microscopía (Aspergillus, Penicillium, Oidium) o líquenes ya publicados; se completó con C de sombrero y poros, con fotos nítidas en su ambiente.
- Todas las fotos se revisaron por hojas de contactos de 8-12 y las dudosas a tamaño completo. Ninguna ha quedado en `img/dudosas/`; las descartadas eran claramente malas (pliegos de herbario con escala, mapas de distribución, manos, láminas antiguas, fondos negros).


## Lote 10 — geología, espacio y fósiles (13 muestras nuevas)

| id | tipo | nombre | prioridad | categoría | fotos | estado |
|---|---|---|---|---|---|---|
| auricalcita | mineral | Auricalcita | C | Minerales | 2 | OK |
| acantita | mineral | Acantita | C | Minerales | 2 | OK |
| willemita | mineral | Willemita | C | Minerales | 1 | OK |
| nefelinita | roca | Nefelinita | C | Rocas | 1 | OK |
| piroxenita | roca | Piroxenita | C | Rocas | 2 | OK |
| sigillaria | fosil | Sigillaria | C | Fósiles | 1 | OK |
| ceratites | fosil | Ceratites | C | Fósiles | 1 | OK |
| pentremites | fosil | Pentremites | C | Fósiles | 1 | OK |
| nautiloideos | fosil | Nautiloideos | C | Fósiles | 1 | OK |
| corales-tabulados | fosil | Corales tabulados | C | Fósiles | 1 | OK |
| estalactita | estructura-geologica | Estalactita | B | Estructuras y relieve | 2 | OK |
| playa | estructura-geologica | Playa | C | Estructuras y relieve | 2 | OK |
| nebulosa-orion | espacio | Nebulosa de Orión | C | Espacio | 2 | OK |

Notas:

- Se revisaron primero los pendientes de foto de estos grupos. Entran `auricalcita`, `willemita`, `nefelinita` y `piroxenita`. `silvana` no entra: las fotos de Commons llevan escala de 1 cm o son micrografías rotuladas. `tonalita` no entra: solo hay texturas en blanco y negro y mapas. `greenschist` vuelve a pendientes:
 el recorte deja una lengüeta clara de plástico bajo la roca y la otra foto de Commons lleva etiqueta
 de museo.
 `acantita` se retoma desde la lista (C) con dos fotos limpias de espécimen (antes se había descartado por recortes con restos de fondo).
- `seccion-estalactita` (pendiente) se publica con el id `estalactita` y ficha de espeleotema; las tomas de cueva no muestran una sección cortada.
- Duplicados retirados de los pendientes: `molybdenita` (= `molibdenita`, publicada), `pregamento-tumbado` (= `pliegue-tumbado`), `cono-deyeccion` (= `abanico-aluvial`), `fallas` (= `falla-normal` y `falla-inversa`) y `equiseto-fosil` (= `annularia-stellata`).
- `tonalita`, `greenschist`, `silvana`, `fallas-transcurrente` (la única foto lleva una escala encima de la roca), `terraza-fluvial`, `klippe`, `cuenca-sedimentaria`, `horizonte-del-suelo` y `meteorizacion` no entran por falta de foto limpia y segura; el cupo del grupo queda corto.
- Espacio: solo entra `nebulosa-orion`. El resto de filas libres del grupo (Eris, Haumea, Makemake, cinturones, nube de Oort, «sistema solar») solo tienen recreaciones artísticas o el objeto como un punto sin detalle.
- Todas las fotos se revisaron en hojas de contactos y a tamaño completo las dudosas. Ninguna queda en `img/dudosas/`: las descartadas eran claramente malas (escalas, etiquetas de museo, micrografías rotuladas, personas, martillos).

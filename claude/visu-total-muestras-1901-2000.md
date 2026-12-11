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

# Verificación lote 20 (Geología, Plantas, Hongos, Invertebrados) — haiku, t_46f66744

Alcance: 66 muestras de mis tarjetas padre (Espacio 5, Estructuras 5, Fósiles 4, Minerales 5, Rocas 5, Plantas 14, Hongos y líquenes 4, Insectos 10, Otros artrópodos 4, Moluscos 6, Otros invertebrados 4). Verificador distinto de los implementadores.

## Mecánica (herramientas/validar_lote.py 1901-2000)

- `validar_lote.py 1901-2000`: lote correcto (93 muestras tras quitar musca-domestica).
- `guardia_publicadas.py`: lo publicado está intacto.
- Ids: ninguno de mis 66 aparece ya en deck.js; sin ids duplicados en el lote.
- Fichas: 6 líneas y 2 pistas en todas; pistas ≤120 caracteres; ninguna pista contiene el nombre ni palabras de la familia (comprobado por script).
- Créditos: todas las fotos tienen autor, licencia y URL; licencias CC0, CC BY, CC BY-SA (2.0/3.0/4.0), CC BY 2.0 de/fr y dominio público.
- Pesos: todas ≤90 KB (máximo 89 KB: plica-gibbosa-1, rhizostoma-pulmo-1, juniperus-sabina-3).
- Resolución: la mayoría ≈800 px en el lado mayor. Avisos (no quitadas, no hay foto mejor): caliza-de-crinoideos-1 (528×219) y -2 (500×350); pleurotus-eryngii-1 (594×568); atacamita-2 (538×673); augita-2 (506×641).
- Prioridad/comunidades contra claude/visu-total-lista.md: solo 4 de mis ids aparecen en la lista. Branchiostoma OK (B, Asturias). Tapinoma, hydroporus y hyphydrus: la lista dice «No ha caído», la ficha dice Galicia (ERROR). Los otros 62 no están en la lista: no comprobable (aviso sistémico).
- Huérfanas: ninguna.

## Acciones de foto (regla del encargo)

- nebulosa-ojo-de-gato: quitada nebulosa-ojo-de-gato-2 (500×279, 10 KB). Queda -1 (800×800). Movida a img/dudosas/.
- musca-domestica: quitadas -1 y -3 (-1: especie no clara, cuerpo rojizo; -3: borrosa, especie no identificable). Sin foto: ficha movida a lotes/pendientes-foto/Insectos.json, con nota. Movidas a img/dudosas/.
- Quitadas también de creditos.json.
- marmota-marmota-1: retirada por t_bf280751 (felino, no marmota). Sin commit en su momento; la incluyo en mi commit para mantener coherencia.

## Fact-check por muestra

Leyenda: OK = sin error; ERROR = dato falso o exagerado (ver reparación); AVISO = no confirmado, no bloquea.

| id | OK/ERROR | detalle y fuente |
|---|---|---|
| cumulo-m44 | OK | ~600–610 ly, ~1000 estrellas, 600–700 Ma, Galileo 1609. Azul-blanco de las A es correcto. Fuente: NASA Messier 44; Wikipedia Beehive Cluster. |
| nebulosa-ojo-de-gato | OK | NGC 6543, planetaria, ~3300 ly, muy ligera. Conocimiento, sin consulta web. Foto -2 quitada (baja resolución). |
| cassiopeia-a | OK | Resto de supernova, ~11 000 ly, ~340 años, fuente de radio más brillante fuera del sistema solar. Conocimiento. |
| galaxia-de-barnard | ERROR | L5 dice «satélite de la Vía Láctea». Es galaxia irregular del Grupo Local a 1,6 Mly. Fuente: ESO eso0938; Wikipedia NGC 6822. |
| cumulo-doble-perseo | ERROR | P2 dice «Los antiguos lo llamaban la espada». Hiparco lo catalogó hacia el 130 a. C. como mancha; la espada es la leyenda. Fuente: Wikipedia Double Cluster. |
| polje | ERROR | L5 dice «En España son pequeños: Aralar y Larra». Zafarraya (Granada, ~25 km²) es de los mayores de la Península. Fuente: MITECO planificación hidrológica Sierra Gorda–Zafarraya; es.wikipedia Polje. |
| albufera | OK | Laguna litoral cerrada por flecha de arena; Albufera de Valencia. Conocimiento. |
| hoz | OK | Aviso: L5 cita «cañón de Ordesa» como hoz; Ordesa es valle glaciar. Terminología, no bloquea. |
| espejo-de-falla | OK | Superficie pulida y estriada en falla. Conocimiento. |
| lava-almohadillada | OK | Lava enfriada bajo el agua; ofiolitas de Galicia (no verificado en fuente). Conocimiento. |
| inoceramus | OK | Aviso: rango «Cretácico, 145–66 Ma» deja fuera apariciones jurásicas. Bivalvo, fósil guía del Cretácico. Conocimiento. |
| clypeaster | OK | Aviso: rango «Eoceno–actualidad» y «ejemplares de visu del Neógeno» no verificados. Conocimiento. |
| pecopteris | OK | Helecho marattiale, Carbonífero 359–299 Ma, Neuropteris y Annularia correctos. Conocimiento. |
| halysites | OK | Coral tabulado silúrico 443–419 Ma, calizas de Gotland. Conocimiento. |
| amanita-citrina | OK | GBIF ACCEPTED (Amanitaceae). Tóxica con bufotenina, olor a patata, cicuta verde = A. phalloides. |
| pleurotus-eryngii | OK | GBIF ACCEPTED (Pleurotaceae). Cultivada, crece en cardo/umbelíferas. |
| ramalina-farinacea | OK | GBIF ACCEPTED (Ramalinaceae). Bioindicador de aire limpio. |
| flavoparmelia-caperata | OK | GBIF ACCEPTED (Parmeliaceae). Soralios, tolera algo de contaminación. |
| tapinoma-erraticum | ERROR | comunidades ["Galicia"] vs lista «No ha caído» (0 veces). Fuente: claude/visu-total-lista.md línea 1008. Nombre GBIF ACCEPTED. |
| hydroporus-memnonius | ERROR | comunidades ["Galicia"] vs lista «No ha caído». Fuente: visu-total-lista.md línea 967. Nombre GBIF ACCEPTED. Aviso: tamaño 4–4,5 mm no verificado. |
| hyphydrus-ovatus | ERROR | comunidades ["Galicia"] vs lista «No ha caído». Fuente: visu-total-lista.md línea 970. Nombre GBIF ACCEPTED. |
| forficula-auricularia | OK | GBIF ACCEPTED (Forficulidae). Mito de las orejas desmentido. |
| cicada-orni | OK | Fauna Europaea: accepted (GBIF la marca «doubtful», no bloquea). Envergadura 2–3 cm. |
| melolontha-melolontha | OK | GBIF ACCEPTED (Scarabaeidae). Larva 3–4 años, láminas antenales. |
| aeshna-cyanea | ERROR | L2 dice «hasta 8 cm de envergadura». Hasta ~11 cm (110 mm), cuerpo ~7 cm. Fuente: en.wikipedia Southern hawker; insectweek.org. |
| musca-domestica | — | Sacada a pendientes-foto (sin fotos válidas). No es error de datos: nombre GBIF ACCEPTED. |
| xylocopa-violacea | OK | GBIF ACCEPTED (Apidae). Galerías en madera muerta, poco agresiva. |
| vespula-vulgaris | OK | GBIF ACCEPTED (Vespidae). Colonia anual; V. germanica con puntos en la cara. |
| augita | OK | Aviso: «basaltos del Teide» dudoso (Teide es fonolítico); Campo de Calatrava sería mejor. Fórmula, exfoliación 90° vs 120° y dureza 5,5–6 correctos. Conocimiento. |
| wulfenita | OK | PbMoO4, dureza 3, densidad 6,5–7, piromorfita verde, crocoíta roja, Red Cloud. Conocimiento. |
| agata | OK | Calcedonia bandeada, dureza 6,5–7. Aviso: «jaspe no forma bandas» matizable. Conocimiento. |
| rutilo | OK | TiO2, maclas en codo, densidad 4,2, casiterita parda y más densa. Conocimiento. |
| atacamita | OK | Cu2Cl(OH)3, dureza 3–3,5, desierto de Atacama. Conocimiento. |
| plica-gibbosa | OK | GBIF ACCEPTED Plicatula gibbosa (Plicatulidae). Aviso: «las dos valvas encajan tan bien...» sin fuente. |
| nautilus-pompilius | OK | GBIF ACCEPTED (Nautilidae, Nautilida). Aviso: «único cefalópodo con concha externa» omite Argonauta (concha secretada, no homóloga). |
| mactra-stultorum | OK | GBIF ACCEPTED (Mactridae). |
| ruditapes-decussatus | OK | GBIF ACCEPTED (Veneridae). Venerupis decussata = sinónimo antiguo. |
| patella-vulgata | OK | GBIF ACCEPTED (Patellidae). |
| helix-pomatia | OK | GBIF ACCEPTED (Helicidae). Hermafrodita, hibernación enterrada. |
| semibalanus-balanoides | OK | GBIF ACCEPTED. Cirrípedo, no molusco. |
| segestria-florentina | OK | GBIF ACCEPTED (Segestriidae). Seis ojos, tubo de seda. |
| daphnia-pulex | OK | GBIF ACCEPTED. Aviso: orden Anomopoda (GBIF pone Diplostraca). Matiz taxonómico. |
| lycosa-tarantula | OK | GBIF ACCEPTED (Lycosidae). Aviso: «unos días» de crías sobre el abdomen (suelen ser 2–3 semanas). |
| branchiostoma-lanceolatum | ERROR | L1 dice familia «Branchiostomidae». Nombre vigente: Branchiostomatidae (GBIF). Lista: OK (B, Asturias). |
| cotylorhiza-tuberculata | OK | GBIF ACCEPTED (Rhizostomeae). Medusa huevo frito. |
| serpula-vermicularis | OK | GBIF ACCEPTED (Serpulidae, Sabellida). |
| rhizostoma-pulmo | OK | GBIF ACCEPTED (Rhizostomatidae). Umbrela hasta 60 cm. |
| pinus-uncinata | OK | GBIF ACCEPTED (Pinaceae). Acículas en pares, escamas ganchudas. |
| abies-pinsapo | ERROR | L5 dice «el abeto blanco... piñas que caen enteras; las del pinsapo se desintegran». Todos los abetos (Abies) se desintegran en el árbol; las que caen enteras son las de Picea. Fuente: treesandshrubsonline.org (Picea); dendrology.org (Pinaceae). |
| ceratonia-siliqua | OK | GBIF ACCEPTED (Fabaceae). Flores sin pétalos, goma de garrofín. |
| rubus-ulmifolius | OK | GBIF ACCEPTED (Rosaceae). |
| rosa-canina | OK | GBIF ACCEPTED (Rosaceae). |
| viburnum-tinus | OK | GBIF ACCEPTED (Viburnaceae; APG: Adoxaceae, aviso nomenclatural). Frutos tóxicos. |
| smilax-aspera | ERROR | L6 dice «el nombre alude a su uso antiguo contra la sarna». Epíteto «aspera» = áspero. La sarna es uso de los frutos. Fuente: es.wikipedia Smilax aspera; asturnatura.com. |
| nymphaea-alba | OK | GBIF ACCEPTED (Nymphaeaceae). |
| platanus-hispanica | OK | GBIF ACCEPTED como «Platanus hispanica» (híbrido). |
| acer-monspessulanum | OK | GBIF ACCEPTED (Sapindaceae). |
| salix-alba | OK | GBIF sin coincidencia (fallo de consulta). Nombre válido por conocimiento. Salicina, origen de la aspirina. |
| prunus-dulcis | OK | GBIF devuelve género (HIGHERRANK), nombre aceptado por conocimiento. Aviso: «uno de los mayores productores» no verificado. |
| tamarix-gallica | OK | GBIF ACCEPTED (Tamaricaceae). |
| juniperus-sabina | OK | GBIF ACCEPTED (Cupressaceae). Tóxica. |
| granito-orbicular | OK | Aviso: «aflora en Chile» no verificado (Kangasala sí es conocido). Conocimiento. |
| caliza-de-crinoideos | OK | Aviso: ambas fotos ≤528 px; -1 es recorte sobre fondo blanco, -2 es superficie con fragmentos. No quito porque no hay otra foto mejor. Conocimiento. |
| monzonita | OK | Cuarzo <5 %, feldespatos casi iguales, Monzoni (Italia). Conocimiento. |
| caliza-litografica | OK | Solnhofen (Baviera), lajas, lagunas tranquilas. Conocimiento. |
| granito-grafico | OK | Aviso: «en Galicia» no verificado. Textura gráfica y pegmatítica correctas. Conocimiento. |

## Pendiente de la reparación (deepseek)

10 fichas con ERROR: abies-pinsapo, smilax-aspera, aeshna-cyanea, cumulo-doble-perseo, galaxia-de-barnard, polje, tapinoma-erraticum, hydroporus-memnonius, hyphydrus-ovatus, branchiostoma-lanceolatum. Detalle y correcciones en el comentario de t_46f66744 y en la tarjeta de reparación.

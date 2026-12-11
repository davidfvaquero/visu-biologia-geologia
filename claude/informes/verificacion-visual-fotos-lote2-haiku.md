# Verificación visual de fotos — lote 2 (haiku, t_cad089d1)

Verificador: haiku. Implementador de las fichas/fotos del lote 2: otros tasks. Revisado: las 188 fotos referenciadas por `lotes/0101-0200/*.json` antes de las quitas de esta pasada (incluye Plantas, Hongos, Insectos, Moluscos, Peces, Anfibios, Reptiles, Aves, Mamíferos, Minerales, Rocas, Estructuras, Fósiles, Histología y Microorganismos).

Método: hojas de contactos (20 fotos por hoja, 340 px) para la pasada general; parejas o cuádruples a 600 px para dudas; fotos sueltas a resolución completa para las dudas grandes. Varias imágenes no se devolvieron a la primera; se repitieron. Las identificaciones de peces, mustélidos y algas son visuales, no de especialista.

## Quitadas en esta pasada (movidas a `img/dudosas/`, registradas en `claude/fotos-dudosas.json`)

| id | foto | motivo | queda |
|---|---|---|---|
| zeus-faber | zeus-faber-2 | Pez moteado con espinas, no parece San Pedro dorado. ID dudosa. | zeus-faber-1 |
| gadus-morhua | gadus-morhua-2 | Pez alargado y delgado, sin rasgos claros de bacalao. ID dudosa. | gadus-morhua-1 |
| arca-noae | arca-noae-1 | Concha sobre tela blanca, fondo no natural. | arca-noae-2 |
| mustela-nivalis | mustela-nivalis-1 | Fondo de hormigón, posible animal cautivo, cola de aspecto armiño. | mustela-nivalis-2 |

Quitadas del fragmento y de `creditos.json`. Además, arca-noae-1 se quitó de `deck.js` (la tarjeta ya estaba montada).

Créditos quitados, para restaurar si David acepta la foto:
- zeus-faber-2: Bernard Picton, CC BY, https://www.inaturalist.org/observations/37069353
- gadus-morhua-2: Nicola Faulks, CC BY, https://www.inaturalist.org/observations/238119124
- arca-noae-1: kostaszontanos, CC BY, https://www.inaturalist.org/photos/356502703
- mustela-nivalis-1: Emad Tahaei, CC BY, https://www.inaturalist.org/observations/149710566

En `claude/fotos-dudosas.json` añadí también las 4 que dejó luna en `img/dudosas/` y no estaban registradas (bubo-bubo-1, chalcides-striatus-1, macroglossum-stellatarum-2, malpolon-monspessulanus-2). `celestina-2` ya estaba y no lo toqué.

## Dudas que se quedan (no quitadas)

- chondrus-crispus-2: color amarillo-oliva, no típico de Chondrus. chondrus-crispus-1 sí encaja. Conviene que alguien con ojo de algas lo confirme.
- valle-en-u-1: la forma en U no se distingue bien. valle-en-u-2 sí.
- gadus-morhua-1 y zeus-faber-1: pez identificable pero la ID no es segura. Son los únicos de sus fichas.
- turbidita-2: foto más de paisaje (playa con estratos) que de muestra de mano.
- pachygrapsus-marmoratus-1: cangrejo pequeño en encuadre sobre roca mojada. Fondo natural, se mantiene por pachygrapsus-marmoratus-2.

## Veredicto por id (resto de la lista)

OK: carduelis-carduelis, falco-tinnunculus, picus-viridis, garrulus-glandarius, bubo-bubo (-2), pholcus-phalangioides, pachygrapsus-marmoratus, lithobius-forficatus, corystes-cassivelaunus, necora-puber, cicindela-campestris, colias-croceus, gonepteryx-cleopatra, macroglossum-stellatarum (-1, -3), gryllotalpa-gryllotalpa, oedipoda-caerulescens, pyrrhocoris-apterus, vespa-velutina, graellsia-isabellae, spirograptus (-1), rhynchonella (-1), hexagonaria, neuropteris (-1), annularia-stellata, stigmaria-sp, trachinus-draco, belone-belone, solea-solea, diplodus-sargus, adiantum-capillus-veneris, betula-pendula, alnus-glutinosa, juniperus-oxycedrus, ruscus-aculeatus, arbutus-unedo (-2), cistus-ladanifer, crataegus-monogyna, sambucus-nigra, equisetum-telmateia, ophrys-apifera, narcissus-pseudonarcissus, alytes-obstetricans, bufo-spinosus, hyla-arborea, epidalea-calamita, natrix-astreptophora, timon-lepidus, malpolon-monspessulanus (-1), vipera-latastei, chalcides-striatus (-2), capreolus-capreolus, genetta-genetta, cervus-elaphus, erinaceus-europaeus, mustela-nivalis (-2), esfalerita, estibina, marcasita, andalucita, silvina (-1), espato-de-islandia (-2), tejido-pancreatico, epitelio-pseudoestratificado, colenquima, placa-cribosa, blepharisma-sp, arca-noae (-2), tritia-reticulata, solen-marginatus, rumina-decollata, acanthocardia-aculeata, filita, eclogita, turbidita (-3), caliza (-1), amanita-caesarea, coprinus-comatus, macrolepiota-procera, fomes-fomentarius, laetiporus-sulphureus, rhizocarpon-geographicum, evernia-prunastri, paracentrotus-lividus, echinaster-sepositus, chrysaora-hysoscella, disyuncion-columnar, lapiaz-estructural.

Nota: las fotos que quedaron fuera del fragmento por verificaciones anteriores de luna (bubo-bubo-1, chalcides-striatus-1, macroglossum-stellatarum-2, malpolon-monspessulanus-2, rhynchonella-2, neuropteris-3, spirograptus-2, silvina-2, espato-de-islandia-1, caliza-2, necora-puber-3, arbutus-unedo-1) no las he vuelto a revisar; ya están en `img/dudosas/` o borradas.

## Comprobación

- `python3 herramientas/validar_lote.py 0101-0200`: 91 muestras, 27 problemas, todos "el id ya está en deck.js" (los mismos de siempre). Ningún fallo de foto, crédito o ruta.
- Cada muestra quitada conserva al menos una foto.
- Cambios sin commit. El repo tiene cambios sin commit de otras tareas (luna) en los mismos ficheros; no he hecho commit ni push para no mezclarlos.

## Sin fichas con dato falso

No vi ningún fallo de ficha que sea de verificación visual, así que no creo tarjeta de reparación ni de reverificación.

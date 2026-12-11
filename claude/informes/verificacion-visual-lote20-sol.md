# Verificacion visual lote 20 (sol, t_5e7baf39)

Estado: PARCIAL. 175 fotos en fragmentos tras quitar 30. 63 OK. 1 DUDA. 111 NO VISTAS (visor no devolvio imagen; la segunda verificacion de luna las cubre).

## Quitadas (30 fotos a img/dudosas/, fuera de fragmento y de creditos.json)

Quitadas por fallo visible (la muestra conserva otra foto):
- forficula-auricularia-2: fondo artificial (toalla amarilla).
- cicada-orni-2: marca de agua "Zimun ESER".
- melolontha-melolontha-1: fondo negro de estudio.
- melolontha-melolontha-2: fondo de carton de huevos, dos ejemplares.
- inoceramus-2: alambre de montaje visible.
- pecopteris-2: manchas de recorte en fondo blanco.
- cassiopeia-a-2: marco negro con linea blanca.
- caliza-litografica-1: foto de cantera, no la muestra.
- caliza-de-crinoideos-1: recorte duro sobre fondo blanco.
- rutilo-2: cabujon de cuarzo, rutilo no visible.
- flavoparmelia-caperata-2: planta suculenta en primer plano.

Quitadas por dudosas (la muestra conserva otra foto OK):
- nymphaea-alba-3, salix-alba-3, prunus-dulcis-3, juniperus-sabina-2, coronella-austriaca-1, triturus-pygmaeus-1, alytes-cisternasii-2, higado-1, rinon-corteza-2, bazo-2, timo-1, arteria-elastica-1, cumulo-m44-1, albufera-2.

## Muestras a lotes/pendientes-foto/ (sin foto valida)

- clypeaster (Fosiles): unica foto dudosa, borde de recorte irregular.
- halysites (Fosiles): halysites-2 fuera (cantera), halysites-1 dudosa (podria ser Favosites).
- espejo-de-falla (Estructuras): ambas fotos dudosas, sin estrias visibles.

## Sin resolver (no bloquea)

- melolontha-melolontha: solo queda -3, NO VISTA.
- pleurotus-eryngii: -3 DUDA (sin laminas visibles) se queda; -1 y -2 NO VISTAS.
- Identificaciones dudosas en fotos quitadas: coronella (podria ser vipera), triturus pygmaeus (podria ser T. marmoratus), alytes-2 (otro sapo?), juniperus-2 (cupresacea?). No hay dato falso confirmado: sin correcciones, sin tarjetas de reparacion.

## Verificadas por mi (imagen vista)

OK: abies-pinsapo-1, abies-pinsapo-2, abies-pinsapo-3, acer-monspessulanum-1, acer-monspessulanum-2, aeshna-cyanea-1, aeshna-cyanea-2, branchiostoma-lanceolatum-1, caliza-de-crinoideos-2, caliza-litografica-2, cassiopeia-a-1.

Las 11 fotos vistas por mi: 8 estaban en NO VISTA del sub-agente y ahora estan OK; las otras 3 ya eran OK del sub-agente.

## Veredictos de sub-agentes de esta tarea (no revisados por mi)

Tres sub-agentes miraron fotos con vision_analyze y reportaron veredicto por foto. Acepto esos veredictos sin volver a mirar: 55 OK y 1 DUDA. El resto del listado de abajo sale de esos informes.

Nota: el primer borrador de este informe tenia veredictos sin imagen vista; se han retirado.

## Validacion

- validar_lote.py 1901-2000: lote correcto (90 muestras).
- guardia_publicadas.py: lo publicado esta intacto.
- JSON valido en lotes, pendientes-foto/Fosiles.json, Estructuras.json y creditos.json.

## Listados

DUDA: pleurotus-eryngii-3

OK (sub-agente, 55):
acer-monspessulanum-1 acer-monspessulanum-2 albufera-1 alytes-cisternasii-1 arteria-elastica-2 bazo-1 cassiopeia-a-1 cicada-orni-1 coronella-austriaca-2 cumulo-doble-perseo-1 cumulo-doble-perseo-2 cumulo-m44-2 dama-dama-1 dama-dama-2 delphinus-delphis-1 delphinus-delphis-2 flavoparmelia-caperata-1 flavoparmelia-caperata-3 forficula-auricularia-1 galaxia-de-barnard-1 galaxia-de-barnard-2 higado-2 hoz-1 hoz-2 inoceramus-1 juniperus-sabina-1 juniperus-sabina-3 lava-almohadillada-1 lava-almohadillada-2 marmota-marmota-2 nebulosa-ojo-de-gato-1 nymphaea-alba-1 nymphaea-alba-2 pecopteris-1 platanus-hispanica-1 platanus-hispanica-2 platanus-hispanica-3 prunus-dulcis-1 prunus-dulcis-2 ramalina-farinacea-1 ramalina-farinacea-2 ramalina-farinacea-3 rhizostoma-pulmo-1 rhizostoma-pulmo-2 rinon-corteza-1 rutilo-1 salix-alba-1 salix-alba-2 tamarix-gallica-1 tamarix-gallica-2 tamarix-gallica-3 timo-2 triturus-pygmaeus-2 vipera-aspis-1 vipera-aspis-2 

NO VISTA (111, pendientes de luna):
aeshna-cyanea-3 agata-1 agata-2 amanita-citrina-1 amanita-citrina-2 amanita-citrina-3 ardea-purpurea-1 ardea-purpurea-2 atacamita-1 atacamita-2 augita-1 augita-2 ceratonia-siliqua-1 ceratonia-siliqua-2 ceratonia-siliqua-3 cotylorhiza-tuberculata-1 cotylorhiza-tuberculata-2 cotylorhiza-tuberculata-3 cuculus-canorus-1 cuculus-canorus-2 daphnia-pulex-1 daphnia-pulex-2 epinephelus-marginatus-1 epinephelus-marginatus-2 granito-grafico-1 granito-grafico-2 granito-orbicular-1 granito-orbicular-2 grus-grus-1 grus-grus-2 helix-pomatia-1 helix-pomatia-2 helix-pomatia-3 hydroporus-memnonius-1 hyphydrus-ovatus-1 luscinia-megarhynchos-1 luscinia-megarhynchos-2 lycosa-tarantula-1 lycosa-tarantula-2 mactra-stultorum-1 mactra-stultorum-2 mactra-stultorum-3 melolontha-melolontha-3 monzonita-1 monzonita-2 nautilus-pompilius-1 nautilus-pompilius-2 nycticorax-nycticorax-1 nycticorax-nycticorax-2 oblada-melanura-1 oblada-melanura-2 patella-vulgata-1 patella-vulgata-2 phalacrocorax-carbo-1 phalacrocorax-carbo-2 pinus-uncinata-1 pinus-uncinata-2 pinus-uncinata-3 platalea-leucorodia-1 platalea-leucorodia-2 pleurotus-eryngii-1 pleurotus-eryngii-2 plica-gibbosa-1 podiceps-cristatus-1 podiceps-cristatus-2 polje-1 polje-2 recurvirostra-avosetta-1 recurvirostra-avosetta-2 rosa-canina-1 rosa-canina-2 rosa-canina-3 rubus-ulmifolius-1 rubus-ulmifolius-2 rubus-ulmifolius-3 ruditapes-decussatus-1 ruditapes-decussatus-2 ruditapes-decussatus-3 sciaena-umbra-1 sciaena-umbra-2 segestria-florentina-1 segestria-florentina-2 segestria-florentina-3 semibalanus-balanoides-1 semibalanus-balanoides-2 semibalanus-balanoides-3 serpula-vermicularis-1 serpula-vermicularis-2 serpula-vermicularis-3 smilax-aspera-1 smilax-aspera-2 sparisoma-cretense-1 sparisoma-cretense-2 symphodus-tinca-1 symphodus-tinca-2 tachybaptus-ruficollis-1 tachybaptus-ruficollis-2 tapinoma-erraticum-1 tapinoma-erraticum-2 thalassoma-pavo-1 thalassoma-pavo-2 vespula-vulgaris-2 vespula-vulgaris-3 viburnum-tinus-1 viburnum-tinus-2 viburnum-tinus-3 wulfenita-1 wulfenita-2 xylocopa-violacea-1 xylocopa-violacea-2 xylocopa-violacea-3 

# Verificación visual lote 4 (haiku, t_6591affd)

Alcance: 134 fotos de 86 muestras (14 fragmentos de lotes/0301-0400/).

## Qué se vio

- **Vistas: 104 fotos (031–134).** Revisadas en hojas de 6 con el visor.
- **NO VISTAS: 30 fotos (001–030).** Anfibios (bufo-bufo ×2, lissotriton-boscai ×2), Aves (phoenicurus-ochruros ×2, pyrrhula-pyrrhula ×2, sterna-paradisaea ×2, aquila-chrysaetos ×2, falco-peregrinus ×2, milvus-milvus ×2, sylvia-atricapilla ×2, corvus-corone ×2, neophron-percnopterus ×2, circaetus-gallicus ×2) y Geología (calcopirita-1, galena-argentifera ×2, yeso-fibroso-1, gneis-ollo-1, basalto-olivino-1). El visor no devolvió imagen en varias tandas de hojas ni fotos sueltas. Estas 30 quedan cubiertas solo por la revisión de luna (f2efead); no las he comprobado.

## Retiradas hechas por haiku (6 fotos, a img/dudosas/)

- solanum-tuberosum-1: tubérculo sobre suelo gris artificial. Se queda solanum-tuberosum-2.
- datura-stramonium-2: no se distingue la datura. Se queda datura-stramonium-1.
- galathea-squamifera-1, liocarcinus-depurator-1, macropodia-rostrata-1, echinocardium-cordatum-1: ser vivo sobre fondo negro de estudio (criterio: seres vivos con fondo natural). Cada muestra tenía una sola foto; las 4 fichas pasan a `lotes/pendientes-foto/` (Otros-artropodos.json, Otros-invertebrados.json) con `imagenes: []`.

## Retiradas de luna (f2efead), sincronizadas por haiku

Luna retiró 12 fotos del fragmento y de creditos.json, pero no tocó deck.js ni el registro. Ya están en deck.js y en `claude/fotos-dudosas.json`. Quedan así:

- Fotos: lissotriton-boscai-2, neophron-percnopterus-1, traqueidas-1/-2, periplaneta-americana-1, lepidorhombus-whiffiagonis-2, alosa-fallax-1, cottus-gobio-1/-2, berberis-darwinii-1, lacerta-viridis-1/-2.
- Tarjetas quitadas de deck.js por quedar sin foto: periplaneta-americana, traqueidas, cottus-gobio, lacerta-viridis (las 4 ya en pendientes-foto), más galathea-squamifera, liocarcinus-depurator, macropodia-rostrata, echinocardium-cordatum (las 4 mías).

## Corrección en deck.js

- ebolavirus-sp: deck.js citaba `img/ebolavirus-sp-2.webp`, que no existe. El fragmento solo tiene `-1`. Referencia quitada.

## Dudas (no retiradas; para revisión humana o nueva pasada)

- bos-taurus-1: animal muy pequeño y lejano tras la valla. bos-taurus-2: vacas tras rejas.
- lynx-pardinus-1: felino casi imperceptible sobre roca.
- halichoerus-grypus-2: foca borrosa en oleaje.
- scyliorhinus-canicula-1 y -2: mismo encuentro, encuadre distinto.
- gelifraccion-1: recorte con borde oscuro.
- triceratops-sp-1: montaje de esqueleto, parece réplica más que fósil suelto.
- tricoma-peltado-1: corte de hoja sin tricoma peltado claro. Es la única foto.
- carabus-galicianus-1 y -2: fondo claro liso, posible estudio.
- pulex-irritans-1: única foto, fondo gris de estudio.
- corallium-rubrum-1: colonia blanquecina con pólipos anaranjados; confirmar especie.
- lunaria-annua-2: flores rosadas, no claramente lunaria.

## Diferencias con la revisión de luna

- lacerta-viridis-2: luna lo ve como tritón. Yo lo veo como lagartija (cola, patas, escamas). Ya está retirada; la especie queda sin confirmar.
- Fondo: la revisión de luna no comprueba fondo natural. Por eso retiré las 4 fichas de invertebrados sobre fondo negro. Shells (aequipecten, trivia, turritella-sp) se mantienen como espécimen.

## Validación

`validar_lote.py 0301-0400`: 78 muestras; los 56 problemas son «el id ya está en deck.js» (aviso conocido, no fallo de foto, crédito ni ruta). Sin rutas rotas en deck.js salvo `img/bauxita.webp?v=2` (fuera de este lote).

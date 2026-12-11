# Lote 1 — muestras y fotos pendientes (2026-12-08)

Decisiones aplicadas de la verificación visual (`claude/informes/verificacion-fotos-lote1-haiku.md`).
Las fichas y pistas se conservan; sólo se han retirado fotos.

## 1. Muestras sin ninguna foto válida → `lotes/pendientes-foto/` (no se publican en el lote 1)

Están en el fragmento con su ficha y pistas completas y `imagenes: []`. Reintentar con foto en el lote 2.

| Muestra | Grupo / fichero | Prioridad | Motivo (fotos retiradas) |
|---|---|---|---|
| capreolus-capreolus | Mamíferos (`Mamiferos.json`) | A | `capreolus-capreolus`: taxidermia en vitrina con cartel; `capreolus-capreolus-1`: animal diminuto en campo nevado |
| genetta-genetta | Mamíferos (`Mamiferos.json`) | A | `genetta-genetta`: foto de una foto impresa (borde y fondo de madera); `genetta-genetta-1`: animal diminuto en el hueco de un tronco |
| natrix-astreptophora | Reptiles (`Reptiles.json`) | A | `natrix-astreptophora`: culebra verde con manchas, no aspecto Natrix (duda de especie); la foto 2 ya se había retirado antes |
| scyliorhinus-canicula | Peces (`Peces.json`) | A | `scyliorhinus-canicula`: fondo negro recortado (los seres vivos conservan su fondo) |
| trachinus-draco | Peces (`Peces.json`) | A | `trachinus-draco`: fondo negro recortado |
| spirograptus | Fósiles (`Fosiles.json`) | A | `spirograptus`: grabado en pizarra, no se distingue el graptolito |
| tejido-pancreatico | Histología (`Histologia.json`) | B | RESUELTA (lote 2, t_bce0d263): 2 fotos CC0 de Commons (acinos + islotes). Antes: `-1` con dibujos, números, flechas y logo 40x; `-2` con viñeta de microscopio |
| epitelio-pseudoestratificado | Histología (`Histologia.json`) | B | RESUELTA (lote 2, t_bce0d263): 2 fotos CC0 de Commons (epitelio ciliado con caliciformes). Antes: `-1` parecía plano estratificado |

## 2. Fotos en duda retiradas del lote y guardadas en `img/dudosas/`

No se publican hasta que David las revise. Si se aceptan: devolver el fichero a `img/`, volver a añadirlo a `imagenes` de su muestra y **re-añadir su crédito a `creditos.json`** (aquí queda el crédito que tenían).

| Foto | Muestra | Motivo | Autor | Licencia | Enlace |
|---|---|---|---|---|---|
| felis-silvestris-1 | felis-silvestris | primer plano; gato montés o doméstico | Michael Gäbler | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Felis_silvestris_silvestris.jpg |
| martes-foina | martes-foina | animal aparentemente muerto sobre pavimento | Nikola Veljković | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Kuna_belica_(Martes_foina)_Beech_marten.jpg |
| celestina-2 | celestina | aspecto de baritina o selenita | Didier Descouens | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:CelestineTunisie.jpg |
| goethita-1 | goethita | acicular negro | Robert M. Lavinsky | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Goethite-162473.jpg |
| pirolusita-1 | pirolusita | rojizo-oscuro con vetas naranjas | Shannon Heinle | CC0 | https://commons.wikimedia.org/wiki/File:Pyrolusite_(GeoDIL_number_-_36).jpg |
| porfido-2 | porfido | aspecto de roca vesicular o toba | Joseph H. Hartman | CC0 | https://commons.wikimedia.org/wiki/File:Rhyolite_Porphyry_(GeoDIL_number_-_53).jpg |
| hepatocito-2 | hepatocito | tejido poco característico | Ed Uthman | CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Ground-Glass_Hepatocytes,_Liver_(6032096639).jpg |
| epitelio-pseudoestratificado-1 | epitelio-pseudoestratificado | parece epitelio plano estratificado, no ciliado | Berkshire Community College Bioscience Image Library | CC0 | https://commons.wikimedia.org/wiki/File:Epithelial_Tissues_Pseudostratified_Columnar_Epithelium_(41783111911).jpg |
| clostridium-tetani-2 | clostridium-tetani | pocos bacilos, poco contraste | CDC/Dr. L. V. Holdeman | Public Domain | https://phil.cdc.gov/Details.aspx?pid=12056 |
| vorticella-sp-2 | vorticella-sp | ciliado grande, no claro | Berkshire Community College Bioscience Image Library | CC0 | https://commons.wikimedia.org/wiki/File:Ciliated_Protozoa_Vorticella_(44716054772).png |

Muestras que quedan con 1 sola foto por esta causa: goethita (goethita-3), pirolusita (pirolusita-3), porfido (porfido-1), hepatocito (hepatocito-1), clostridium-tetani (clostridium-tetani-1), vorticella-sp (vorticella-sp-1), felis-silvestris (felis-silvestris.webp), martes-foina (martes-foina-1).


## 3. Decisiones de David sobre las fotos en duda (8-12-2026, desde la pagina de progreso)
- VALE (restauradas en img/ y en sus muestras): felis-silvestris-1, vorticella-sp-2.
- QUITAR (borradas): martes-foina, goethita-1, pirolusita-1, hepatocito-2, epitelio-pseudoestratificado-1, clostridium-tetani-2, porfido-2.
- SIN RESPONDER: celestina-2 (sigue en img/dudosas/ y en la pagina de progreso).
- **Reponer segunda foto** (quedan con 1 sola foto por estas decisiones; buscar otra limpia y segura en lotes posteriores): martes-foina, goethita, pirolusita, hepatocito, clostridium-tetani, porfido. Y epitelio-pseudoestratificado sigue SIN foto (esta en lotes/pendientes-foto/).

## 5. Lote 2 (prioridad B, vertebrados) — 8-12-2026

- **Resueltas y pasadas a `lotes/0101-0200/`** (con foto nueva válida):
  - `trachinus-draco` → `Peces.json`, 2 fotos de iNaturalist (CC BY).
  - `capreolus-capreolus` → `Mamiferos.json`, 2 fotos (la que ya había, corzo saltando, y una nueva de iNaturalist CC0).
  - `genetta-genetta` → `Mamiferos.json`, **1 foto** válida (gineta trepando, CC BY). La otra candidata llevaba comida y una cesta al lado; se descartó. Se deja con una sola foto antes que meter una dudosa.
  - `natrix-astreptophora` → `Reptiles.json`, 2 fotos de iNaturalist (CC BY), especie confirmada por taxón de iNaturalist.
- **Sigue pendiente**: `scyliorhinus-canicula` (Peces). Tercer intento en el lote 3 (8-12-2026): revisadas otras 10 observaciones de iNaturalist y varias búsquedas en Commons; solo hay cápsulas de huevos, ejemplares muertos en la arena o fotos con manos, cubetas o fondos negros recortados. No entra en el lote; queda con ficha y pistas en `lotes/pendientes-foto/Peces.json`.

## 4. Lote 2 (prioridad B, grupos de geología) — 8-12-2026

- **spirograptus**: resuelta; sale de `lotes/pendientes-foto/` y entra en `lotes/0101-0200/Fosiles.json` con dos fotos nuevas (Commons: Spirograptus spiralis 2, dominio público; Oktavites spiralis cropped, CC BY-SA 4.0).
- **Segunda foto repuesta** para goethita (`goethita-4`), pirolusita (`pirolusita-4`) y porfido (`porfido-3`), ya añadidas a sus `imagenes` en `lotes/0001-0100/`.
- Siguen sin segunda foto: martes-foina, hepatocito, clostridium-tetani (no son de estos grupos; quedan para otros lotes).

## 7. Lote 5 (2026-12-09)

- **desmosomas** (Histología, `lotes/pendientes-foto/Histologia.json`): no se publica en este lote. Motivo: no se consiguió ninguna foto limpia y segura del desmosoma con ≥700 px de lado mayor y sin rótulos, escalas con texto ni marca de agua en Commons (los TEM disponibles miden 640 px o llevan etiquetas TJ/AJ/DS y barra de escala). Se deja pendiente en `lotes/pendientes-foto/` hasta que aparezca una foto válida.
- **aplita**: la foto anterior no era separable de la roca encajante. Resuelta en el lote 6 con una muestra de NASA/JPL; falta una segunda foto segura.
- **virus-mosaico-tabaco** (`lotes/pendientes-foto/Microorganismos.json`): la única imagen era una ilustración/render sobre fondo transparente, no una micrografía aceptable.

## 8. Lote 5, vertebrados parte A (2026-12-09)

- **Resueltas y publicadas** en `lotes/0401-0500/` (salen de `lotes/pendientes-foto/`):
  - `cottus-gobio` → `Peces.json`, 2 fotos de hábitat (Commons CC BY-SA 4.0, iNaturalist CC BY).
  - `lacerta-viridis` → `Reptiles.json`, 2 fotos de Commons CC BY-SA 4.0 (adulto entre vegetación y pareja
    con garganta azul). Se descartaron las 8 observaciones de iNaturalist: todas con el animal en la mano.
- **No entran en este lote** (no hay una sola foto limpia y segura; quedan sin fragmento):
  - `chelidonichthys-cuculus` (Peces, B): todas las fotos son dibujos, ejemplares sobre la cubierta del barco,
    tablas de mercado con etiquetas o manos. Sin toma en el agua.
  - `taurulus-bubalis` (Peces, B): dibujos, ejemplares muertos sobre grava o en bandeja blanca; ninguna toma
    viva en charca de marea con fondo natural.
  - `triturus-vulgaris` (Anfibios, B): descartada por distribución, no por foto. *Lissotriton vulgaris* no vive
    en la Península Ibérica; la cita de la lista procede de un nombre antiguo mal etiquetado y los tritones
    ibéricos (*L. helveticus*, *L. boscai*) ya están publicados.
  - `merluccius-merluccius` (Peces, C): solo mercado, hielo y acuario. Se sustituye por otras especies de pez
    con foto en el hábitat.

## Lote 5 — reparación única de vertebrados

- `cottus-gobio`: vuelve a Peces pendientes; ambas fotos muestran mano o bandeja.
- `lacerta-viridis`: vuelve a Reptiles pendientes; fotos no identificables y distribución fuera de la Península. Revisar selección antes de buscar foto.
- `talpa-europaea`: pasa a Mamíferos pendientes por selección no ibérica; revisar selección antes de buscar foto.
- `macronectes-giganteus`: pasa a Aves pendientes; ninguna de las dos fotos permite confirmar la especie.
- `apus-apus`, `aquila-adalberti` y `circus-aeruginosus` quedan con una sola foto segura; se retiran las otras por duda o marca de agua.

Créditos retirados de fotos que ya no están en el lote (se conservan aquí para trazabilidad):

```json
{
  "apus-apus-4": {
    "autor": "Mourad Harzallah",
    "licencia": "CC BY",
    "enlace": "https://www.inaturalist.org/photos/291724145",
    "url": "https://www.inaturalist.org/photos/291724145"
  },
  "aquila-adalberti-4": {
    "autor": "Diego González Dopico",
    "licencia": "CC BY",
    "enlace": "https://www.inaturalist.org/photos/455675954",
    "url": "https://www.inaturalist.org/photos/455675954"
  },
  "macronectes-giganteus-3": {
    "autor": "Rosario Douglas",
    "licencia": "CC BY",
    "enlace": "https://www.inaturalist.org/photos/463448676",
    "url": "https://www.inaturalist.org/photos/463448676"
  },
  "macronectes-giganteus-4": {
    "autor": "avocat",
    "licencia": "CC BY",
    "enlace": "https://www.inaturalist.org/photos/375412055",
    "url": "https://www.inaturalist.org/photos/375412055"
  },
  "circus-aeruginosus-3": {
    "autor": "Paolo Zucca",
    "licencia": "CC BY",
    "enlace": "https://www.inaturalist.org/photos/12509634",
    "url": "https://www.inaturalist.org/photos/12509634"
  },
  "cottus-gobio-1": {
    "autor": "Hans Hillewaert",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Cottus_gobio_(in_situ).jpg",
    "url": "https://commons.wikimedia.org/wiki/File:Cottus_gobio_(in_situ).jpg",
    "titulo_origen": null
  },
  "cottus-gobio-2": {
    "autor": "G.Garitan",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Chabot_nancy_1005833.jpg",
    "url": "https://commons.wikimedia.org/wiki/File:Chabot_nancy_1005833.jpg",
    "titulo_origen": null
  },
  "lacerta-viridis-1": {
    "autor": "Cristian V.",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:European_green_lizard_(Lacerta_viridis).jpg",
    "url": "https://commons.wikimedia.org/wiki/File:European_green_lizard_(Lacerta_viridis).jpg",
    "titulo_origen": null
  },
  "lacerta-viridis-2": {
    "autor": "Skot",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Je%C5%A1t%C4%9Brka_zelen%C3%A1_(Lacerta_viridis),_PR_Roztock%C3%BD_h%C3%A1j_%E2%80%93_Tich%C3%A9_%C3%BAdol%C3%AD_04.jpg",
    "url": "https://commons.wikimedia.org/wiki/File:Je%C5%A1t%C4%9Brka_zelen%C3%A1_(Lacerta_viridis),_PR_Roztock%C3%BD_h%C3%A1j_%E2%80%93_Tich%C3%A9_%C3%BAdol%C3%AD_04.jpg",
    "titulo_origen": null
  },
  "talpa-europaea-1": {
    "autor": "Photograph by Michael David Hill, 2005. \n\nOriginal uploader was Mikiwikipikidikipedia at en.wikipedia",
    "licencia": "CC BY 2.5",
    "enlace": "https://commons.wikimedia.org/wiki/File:Close-up_of_mole.jpg",
    "url": "https://commons.wikimedia.org/wiki/File:Close-up_of_mole.jpg",
    "titulo_origen": null
  },
  "talpa-europaea-2": {
    "autor": "Pohled 111",
    "licencia": "CC BY-SA 4.0",
    "enlace": "https://commons.wikimedia.org/wiki/File:Krtek_(Vyso%C4%8Dina)_02.jpg",
    "url": "https://commons.wikimedia.org/wiki/File:Krtek_(Vyso%C4%8Dina)_02.jpg"
  }
}
```


## Lote 6 — plantas

- **fumaria-officinalis**: resuelta; sale de `lotes/pendientes-foto/` y entra en `lotes/0501-0600/Plantas.json` con dos fotos de iNaturalist (Thomas Koffel y zebedeugalinha, CC BY) en las que se ven las flores rosadas con espolón y las hojas divididas.

## Lote 6 — histología y microorganismos

- **plasmodesmos**: en Commons solo hay esquemas y dibujos, y fotos por ocular de epidermis de cebolla con aberración cromática en las que no se distinguen los plasmodesmos (estructura ultraestructural). Sin micrografía electrónica limpia, no entra.
- **aparato-de** (aparato de Golgi): las candidatas son figuras de libro con rótulos y flechas, dibujos, o fotos tomadas por el ocular con viñeta y desenfocadas. Ninguna micrografía limpia; no entra.
- **placa-motora**: solo ilustraciones 3D y figuras rotuladas (OpenStax y similares) y preparados patológicos; no aparece una micrografía histológica limpia de la unión neuromuscular.
- **botón-gustativo**: las micrografías ópticas halladas llevan marca de agua y muestran sobre todo músculo de la lengua, y la única microscopía electrónica disponible es de una papila circunvalada con barra de escala de 100 µm, que no muestra los botones gustativos. No entra.
- **polirribosoma**: no se localizó una micrografía electrónica limpia de al menos 700 px; las candidatas son esquemas o figuras rotuladas.
- **desmosomas**: sigue pendiente; las únicas micrografías individuales localizadas en Commons son de 640×480, por debajo del mínimo de 700 px.

## Lote 6 — geología, espacio y fósiles (2026-12-09)

- **crinoides**: resuelta; sale de `lotes/pendientes-foto/` y entra en `lotes/0501-0600/Fosiles.json` con dos fotos de James St. John (CC BY 2.0): un crinoideo del Jurásico de Solnhofen y una caliza con tallos del Carbonífero.
- **terebratula** (Fósiles, B): sigue pendiente. En Commons la categoría *Terebratula* solo tiene grabados antiguos y láminas de museo con texto; las dos fotos candidatas revisadas antes por terra llevaban monedas junto a la concha o muchos ejemplares. Concha fósil de braquiópodo, no vale dibujo ni lámina.
- **otolitos-argyrosomus** (Fósiles, B): sigue pendiente. Las fotos disponibles son de otolitos sueltos sobre fondo de laboratorio, con regla o etiqueta, o de ejemplares diminutos donde no se reconocen los surcos. No hay toma limpia de la sagita de *Argyrosomus regius*.
- Se descartaron por la misma regla: **bivalvos** (la única foto limpia mostraba moldes poco reconocibles), **turba** y **tonalita** (solo había paisajes o bloques sobre el suelo, con fondo). **Laterita** y **grauvaca** se recortaron hasta dejar solo la roca, sin cielo ni hierba, y sí entran.

## Lote 6 — invertebrados (2026-12-09)

- **pagurus-prideaux**: resuelta; sale de `lotes/pendientes-foto/Otros-artropodos.json` y entra en `lotes/0501-0600/Otros-artropodos.json` con dos fotos de Libby Keatley (CC BY, iNaturalist) en las que se ve el ermitaño dentro de su concha.
- **liocarcinus-depurator**: resuelta y publicada como **polybius-depurator** (nombre actual; el antiguo queda como alternativa), con dos fotos CC BY de iNaturalist.
- El pendiente `Otros-artropodos.json` queda vacío. No hay más pendientes de foto en Insectos, Moluscos ni Otros invertebrados.

## Lote 6 — vertebrados (2026-12-09)

- **macronectes-giganteus** (Aves, B, Galicia): resuelta; sale de `lotes/pendientes-foto/Aves.json` y entra en `lotes/0501-0600/Aves.json` con dos fotos de iNaturalist (liamq CC BY-SA, en vuelo; ingvildriska CC BY, sobre el agua). Se descartaron las tomas de Commons con el ave cortada por el borde.
- **talpa-europaea** (Mamíferos, C): resuelta; sale de `lotes/pendientes-foto/Mamiferos.json` y entra en `lotes/0501-0600/Mamiferos.json` con dos fotos de ejemplares vivos de iNaturalist (jo-s y bagli, CC BY). La ficha mantiene la salvedad de que en la Península los topos son *T. occidentalis* y *T. aquitania*.
- **taurulus-bubalis** (Peces, B, Galicia): entra con **una sola foto** (iNaturalist, tuenf, CC BY-SA), tomada en el acuario de Saint-Malo. Las demás candidatas eran dibujos, ejemplares sobre grava o cubetas, o la misma toma duplicada; no había una segunda foto limpia y distinta.
- **sardinella-aurita** (Peces, C): entra con **una sola foto** (iNaturalist, etrusko25, CC BY). El resto de tomas eran manos, reglas, cajones de pescado o llevaban marca de agua.
- **merluccius-merluccius** y **scophthalmus-rhombus** (Peces, C): entran con dos fotos cada una de iNaturalist; el resto de candidatas eran mercado, hielo, manos o acuarios.
- **timon-lepidus**: no entra porque ya estaba en `deck.js`; se sustituye por `podarcis-muralis` (C) con dos fotos de iNaturalist.
- En Peces solo había un B libre con foto utilizable (el escórpano); los otros cinco son C del grupo. `sprattus-sprattus`, `brosme-brosme` y varias especies abisales de la lista se revisaron y se descartaron por falta de fotos limpias.

## Lote 7 — geología, espacio y fósiles (2026-12-09)

- **Resueltas y publicadas** en `lotes/0601-0700/` (salen de `lotes/pendientes-foto/Geologia.json`): `bornita`, `terebratula`, `otolitos-argyrosomus`, `hojas`, `sinclinal-colgado`, `craters` y `mesosiderita`, con sus fichas y pistas de antes y fotos nuevas.
- **Sigue pendiente**: `crinoides` en `lotes/pendientes-foto/Geologia.json` (no es de este bloque).
- **Espacio se queda en 3 muestras** de las 5 pedidas: `craters`, `mesosiderita` y `hierro`. No hay foto limpia y segura de `eris`, `haumea`, `makemake`, `cinturon-asteroides`, `cinturon-kuiper` ni `nube-oort`: en Commons solo hay recreaciones artísticas (que no valen) y tomas del objeto como un punto sin detalle.
- **Muestras que entran con una sola foto** por no haber una segunda toma limpia y distinta: `harzburgita`, `brecha-tectonica`, `terebratula`.
- **Descartadas en este lote por falta de foto válida**: `acantita` (los recortes dejaban restos de fondo), `calcosina` (la segunda foto era casi toda cuarzo) y `covellina-1` (restos del fondo en una esquina). En rocas se revisaron y descartaron `piroxenita`, `nefelinita`, `lherzolita` de museo y `esquistos verdes`: solo había ejemplares con etiqueta, martillo, mano o fondo de madera.
- **Descartadas como forma del relieve**: `falla normal` (las dos fotos de escarpe no se leían bien) y se sustituye por `deslizamiento`; `nube de Oort` y `sol-sistema`, por ser dibujos.
- Ninguna foto ha quedado en `img/dudosas/`: las que no servían eran claramente malas y se han retirado sin publicar.

## Lote 7 — invertebrados (2026-12-09)

- Los `lotes/pendientes-foto/` de Insectos, Moluscos, Otros artrópodos y Otros invertebrados estaban ya vacíos al empezar; todo lo de este bloque sale de la lista de prioridad B y C.
- **conchoderma-virgatum** (Otros artrópodos, B, Galicia): no entra. En Commons solo hay un grabado en dominio público y una foto de percebes sobre un cangrejo en la que no se puede confirmar la especie; en iNaturalist no había ninguna con licencia válida.
- **neptunea-contraria** (Moluscos, B, Galicia): no entra. Las únicas fotos son ejemplares de museo con etiqueta y regla, que no valen según el criterio de fotos.
- **perla-marginata** no es un molusco sino un plecóptero: se descarta del grupo Moluscos. **chthamalus-stellatus**, en cambio, venía como insecto y es un crustáceo: entra en Otros artrópodos. **vibrio-cholerae** es una bacteria y no entra aquí.
- **lima-lima** se descartó: la búsqueda devolvía otros organismos y no había foto limpia de la especie (las de Commons eran montajes de valvas o manos).
- No queda ninguna foto en `img/dudosas/`: las descartadas eran claramente malas (manos, reglas, etiquetas, montajes) y no se han publicado.

## Lote 7 — histología y microorganismos (2026-12-09)

- **Resueltas y publicadas** en `lotes/0601-0700/` desde `lotes/pendientes-foto/Microorganismos.json`: `klebsiella-pneumoniae` (dos fotos de colonias mucosas en MacConkey, Ajay Kumar Chaurasiya, CC BY 4.0 y CC0) y `serratia-marcescens` (**una sola foto**: colonias rojas en agar nutritivo, Brudersohn, CC BY-SA 3.0). El pendiente de Microorganismos queda vacío.
- **desmosomas** (Histología, B, Cantabria): sigue pendiente, tercer lote seguido. Las micrografías electrónicas de Commons son de 640×480 (por debajo del mínimo de 700 px) o llevan rótulos (TJ, AJ, DS, Mv, GJ), flechas y barra de escala dentro de la imagen; ninguna se puede dejar limpia. Queda con ficha y pistas en `lotes/pendientes-foto/Histologia.json`.
- Los cinco huecos de Histología se cubrieron con lo que sí tenía foto limpia: `mesofilo-con-cloroplastos` (B) y `profase` (B), y tres C (`tejido-adiposo`, `epitelio-cilindrico`, `tejido-oseo`). Se revisaron y descartaron por falta de foto válida: `aparato-de-golgi` (solo figuras rotuladas), `botón-gustativo` (campos con viñeta circular o macro de la lengua), `peridermis-lenticela` (solo macro de corteza, no micrografía) y `plasmodesmos`/`polirribosoma` (sin micrografía electrónica limpia).
- En Microorganismos se descartaron por rótulos o manos: las placas de Klebsiella con fecha escrita, las de Serratia con rotulador, `Enterobacter cloacae` (rotulador en la placa) y `Citrobacter freundii` (rotulador); la tercera muestra es `yersinia-enterocolitica` (C) con dos fotos limpias.
- Ninguna foto ha quedado en `img/dudosas/`.

## Lote 8 — histología y microorganismos (2026-12-09)

- **serratia-marcescens** (Microorganismos, C): resuelta; sale de `lotes/pendientes-foto/` y entra en `lotes/0701-0800/Microorganismos.json` con **una sola foto** limpia (placa con colonias rojas, dominio público). Las demás placas llevaban rotulador, cinta o el borde del banco.
- **desmosomas** (Histología, B, Cantabria): sigue pendiente, cuarto lote seguido. Las micrografías TEM de Commons miden 640×480 (por debajo del mínimo de 700 px) o llevan rótulos (TJ, AJ, De, Mv), flechas y barra de escala dentro de la imagen. Ninguna queda limpia; permanece en `lotes/pendientes-foto/Histologia.json` con ficha y pistas.
- Con los B de Histología ya publicados o sin foto válida, los huecos se cubrieron con C con foto limpia: `epitelio-transicional`, `tejido-muscular-liso`, `tejido-linfatico` y `epitelio-escamoso`, más el B `larva-de-anopheles` (una sola foto). Se revisaron y descartaron por rótulos, dibujos o viñeta: papila circunvalada (puntero negro), botón gustativo, células cúbicas y escamoso queratinizado (dibujos).
- En Microorganismos se descartaron por rótulos o manos las placas de Proteus con guante y las de Serratia con rotulador; la segunda foto de Serratia era una placa sobre el banco con cinta dentro.
- `virus-mosaico-tabaco` y `virus-de-marburgo` ya estaban publicados con otros ids (`tobamovirus-tabaci`, `virus-de-marburgo`), así que no se duplican.
- Ninguna foto ha quedado en `img/dudosas/`.

## 9. Lote 8, vertebrados (2026-12-09)

- **pollachius-virens** y **sprattus-sprattus** (Peces, `lotes/pendientes-foto/Peces.json`): resueltos y pasados a `lotes/0701-0800/Peces.json`.
- **sardinella-aurita** (Peces, C): sigue sin foto. Revisadas 81 observaciones de iNaturalist y la categoría de Commons: todas son ejemplares muertos en el suelo, en mano, en cubeta o especímenes con escala y etiqueta. Queda en `lotes/pendientes-foto/` con su ficha.
- **Otras peces C revisadas y descartadas** (no entran en el lote; no hay una sola foto limpia y segura): `argentina-sphyraena` (solo otolitos, dibujos y un ejemplar sobre hormigón rayado), `lepidorhombus-boscii` (ejemplares en hielo o en mano), `molva-dypterygia` (un solo ejemplar muerto en caja con hielo), `brosme-brosme`, `lepidion-lepidion` y `sarda` varias (etiqueta manuscrita, cubierta del barco). Motivo común: no hay tomas del animal vivo en el agua y las de captura llevan manos, hielo, reglas o etiquetas.
- **plecotus-austriacus** (Mamíferos, B): no entra. Todas las fotos de Commons son murciélagos en mano, sobre mesa de laboratorio o ejemplares de museo.
- **hyla-molleri** (Anfibios, B) y **timon-lepidus** (Reptiles, B): son las mismas especies que `hyla-arborea` y `timon-lepidus` ya publicadas en lotes anteriores; se descartan por duplicado.
- **halichoerus-grypus** (Mamíferos, B): ya publicado en el lote 4; se descarta por duplicado.
- **Sorex coronatus** y **Talpa caeca** (Mamíferos, C): sin foto limpia (mapas, dibujos o ejemplares sobre mesa).

## Lote 8 — geología, espacio y fósiles (2026-12-10)

- **Resueltas y publicadas** en `lotes/0701-0800/` (salen de `lotes/pendientes-foto/Geologia.json`): `crinoides` (dos crinoides del Carbonífero de Crawfordsville, James St. John), `terebratula` (*Terebratula ampulla* del Plioceno de Almería, porshunta) y `brecha-tectonica` (brecha de falla con cemento de bartina, Piotr Sosnowski). El pendiente `Geologia.json` queda **vacío**.
- **Espacio no entra en este lote**: la lista solo ofrecía ya publicados (Sol, Luna, planetas, meteoritos, cometas, Ceres, cráteres) o cuerpos de los que únicamente hay recreaciones artísticas o un punto sin detalle (Eris, Haumea, Makemake, cinturón de asteroides, cinturón de Kuiper, nube de Oort y «sistema solar», que es un dibujo). Se queda en 0 de las 5 pedidas.
- **Estructuras**: entran 5 de las 6 pedidas. No había foto limpia y clara de `klippe` (las búsquedas devolvieron acantilados, arcos y hasta una foto de una lata) ni de `pliegue desembozado` (mapas antiguos, un ave y una foto de época). El `manto de deslizamiento` solo tenía imágenes con texto sobreimpreso o coches destruidos, y la `cuenca sedimentaria` no aportaba nada reconocible.
- **Minerales y rocas descartadas por falta de foto limpia**: `anfibolita` ya está publicada (lote 0301-0400) con otro id, así que no se repite; `piroxenita` (los ejemplares limpios eran meteoritos o llevaban etiqueta), `nefelinita` (escalas «1 cm» dentro de la imagen), `tonalita` (solo panorámicas de cantera o un primer plano de textura), `turba` (la búsqueda devolvía auriculares) y `dolerita`/`dunita` (duplicados de `ofita` y `dunita`). Se completó con `basanita`, `lamproita`, `tephrita`, `potasa`, `ilmenita`, `sillimanita`, `tetraedrita`, `proustita`, `bournonita` y `rosasita`.
- Muestras que entran con **una sola foto** por no haber una segunda toma limpia: `brecha-tectonica`, `proustita`, `basanita`, `lamproita`, `terebratula`, `terraza-fluvial` y `playa`.
- Ninguna foto ha quedado en `img/dudosas/`: las descartadas eran claramente malas (etiquetas, escalas, tapas de objetivo, fotos de mapa o de estatua).

## Lote 9 — Histología y microorganismos (2026-12-10)

- **serratia-marcescens** y **proteus-mirabilis**: resueltas y publicadas en `lotes/0801-0900/Histologia.json` con dos fotos de placa cada una (Commons, CC BY-SA y CC BY). El pendiente `lotes/pendientes-foto/Microorganismos.json` queda **vacío**.
- **desmosomas** (Histología, B): sigue sin foto válida. Revisada de nuevo Commons: solo hay dos TEM (`Desmosome - epithelial cell from mammalian lung tissue - TEM.jpg` y `Two desmosomes - TEM.jpg`), ambas de 640 px y bajo el mínimo de 700; el resto son esquemas. Se queda en `lotes/pendientes-foto/Histologia.json`.

## Lote 9 — invertebrados (2026-12-10)

- **dytiscus-marginalis** (Insectos, C): resuelta; sale de `lotes/pendientes-foto/Insectos.json` y entra en `lotes/0801-0900/Insectos.json` con dos fotos CC BY de iNaturalist. Se corrigió una línea de la ficha: la larva respira por espiráculos posteriores, no por un sifón. El pendiente de Insectos queda vacío, igual que los de Moluscos, Otros artrópodos y Otros invertebrados.
- No entran por falta de foto limpia (revisadas y descartadas): `carcinus-aestuarii` (manos, bandejas y sustrato turbio), `diogenes-pugilator` (todas con manos), `spondylus-spinosus` (todas en mano), `flexopecten-flexuosus` (manos, reglas y tela roja), `sphaerechinus-granularis` (tests de museo sobre fondo negro), `tubipora-musica` (solo ejemplares sobre fondo negro), `linyphia-triangularis` (papel cuadriculado y pinzas), `lasius-niger` (una sola toma útil) y `hydroides-norvegicus` (láminas antiguas).
- `ascidia-mentula-1` se movió a `img/dudosas/` (masa roja poco clara, sin sifones visibles) y consta en `claude/fotos-dudosas.json`; la muestra se publica con la foto 2.

## Lote 10 — plantas, hongos y líquenes (2026-12-10)

- `lotes/pendientes-foto/Plantas.json` y `lotes/pendientes-foto/Hongos.json` quedan **vacíos**.
- **pinus-pinea**: resuelta; entra en `lotes/0901-1000/Plantas.json` con dos fotos nuevas de Commons (Krzysztof Ziarnek, CC BY-SA 4.0; Jebulon, CC0). Las del lote 9 se habían retirado.
- **boletus-reticulatus**: resuelta; entra en `lotes/0901-1000/Hongos.json` con dos fotos de George Chernilevsky (dominio público). Se descartó la toma anterior porque una foto llevaba una mano sujetando el hongo.
- **callophyllis-laciniata**: no entra. Es la misma especie que `metacallophyllis-laciniata`, ya publicada en `lotes/0601-0700/Plantas.json` con el nombre actual y el antiguo como alternativa; se retira del pendiente y se borran sus fotos y créditos provisionales.
- No entra `asterionella-formosa` (su única foto de Commons mide 780 px y el servidor bloquea la descarga del original), ni `oscillatoria-limosa` (solo portadas de libros y láminas antiguas), ni `lingulodinium-polyedra` (solo bioluminiscencia genérica y una micrografía con fondo negro).
- Ninguna foto ha quedado en `img/dudosas/`.

## Lote 10 — vertebrados (2026-12-10)

- **Resueltas y publicadas** en `lotes/0901-1000/` (salen de sus ficheros de `lotes/pendientes-foto/`): `pollachius-virens`, `sardinella-maderensis`, `sardinella-aurita` y `brosme-brosme` (Peces); `pelobates-fuscus` (Anfibios); `clanga-heliaca`, `alectoris-chukar` y `meleagris-gallopavo` (Aves); `phascolarctos-cinereus` (Mamíferos). Todas con 2 o 3 fotos CC BY/CC0 de iNaturalist en fondo natural.
- **Sigue pendiente**: `sprattus-sprattus` (Peces). Tercer lote sin foto utilizable: iNaturalist solo devuelve tres observaciones con licencia válida y las tres llevan mano, regla o un ancla con etiqueta adhesiva; la API de Wikimedia Commons respondía 429 («too many requests») durante toda la sesión. Queda con ficha y pistas en `lotes/pendientes-foto/Peces.json`.
- **`podarcis-hispanicus`** (Reptiles, C): no entra; sus dos únicas fotos con licencia válida son el animal en la mano. Se sustituye por `podarcis-carbonelli`.
- Ninguna foto ha quedado en `img/dudosas/`: las descartadas eran claramente malas (manos, reglas, cubetas de pescado, marcas de agua, collages o animales no reconocibles).

## Lote 10 — invertebrados (2026-12-10)

- `branchiostoma-lanceolatum` y `chaetopterus-variopedatus` (Otros invertebrados, B): resueltos y pasados a `lotes/0901-1000/Otros-invertebrados.json`. El anfioxo entra con **una sola foto** en arena (iNaturalist, CC BY); las demás eran el animal sobre placa con carta de color o dentro de un recipiente. El gusano pergamino reutiliza sus dos fotos de tubo ya depuradas en el lote 9. El pendiente `Otros-invertebrados.json` queda **vacío**.
- No entran por falta de foto limpia (revisadas y descartadas en este lote): `flexopecten-flexuosus` (manos, reglas y fondos negros), `macropodia-tenuirostris`, `inachus-leptochirus`, `anapagurus-laevis`, `turritopsis-nutricula` (sin fotos con licencia válida en iNaturalist), `erigone-atra` (microscopio, manos, rótulos y escalas), `musculus-costulatus` (una sola foto) y `zygochlamys-delicatula` (ejemplares en mano o cubeta).
- `henricia-oculata` (estrella de sangre) se descarta para no duplicar a *Echinaster sepositus*, ya publicado: sus fotos son casi indistinguibles. `spondylus-spinosus`, rechazada en el lote 9 por las fotos en mano de Commons, entra aquí con una foto submarina de iNaturalist (animal vivo sobre el arrecife).

## Lote 10 — Histología y microorganismos (2026-12-10)

- **Resuelta y publicada** en `lotes/0901-1000/Microorganismos.json`: `serratia-marcescens` (placas rojas en agar, Brudersohn, CC BY-SA 3.0). El pendiente `Microorganismos.json` queda **vacío**.
- **Sin foto válida, no entran en este lote** (revisadas en este lote, quedan fuera del cupo):
  - `desmosomas` (Histología, B): sigue en `lotes/pendientes-foto/Histologia.json`, quinto lote seguido. Las dos TEM de Commons miden 640 px (mínimo 700) y el resto son esquemas con rótulos (TJ, AJ, DS, Mv).
  - `cariotipo-masculino` (B): todos los cariotipos humanos de Commons llevan impresos los números de los pares y X/Y; no hay ninguno limpio.
  - `plexo-coroideo` (C): la única H&E humana («Choroid plexus (human).jpg», CC0) lleva rótulos en inglés y barra de escala; las demás son patológicas (teratoma, psamomas) o microscopía electrónica rotulada (Mv, J, ER, G).
  - `meninges` (C): solo esquemas de libro.
  - `ooteca-de-blatta` (B): las fotos utilizables miden 700-739 px de lado y el servidor de imágenes de Commons devolvía 429 al pedirlas.
  - `celula-glial`, `astrocito`, `oligodendrocito`, `micriglia` (C): figuras rotuladas o licencia GFDL, no admitida.
  - Placas de `citrobacter-freundii`, `morganella-morganii`, `proteus-vulgaris` y `providencia-rettgeri`: todas las de Commons llevan rotulador en la tapa, manos con guante, banco de laboratorio o marca de agua y rótulo incrustado. Se resolvió con micrografías de tinción de Gram limpias para Citrobacter y Morganella.
- Ninguna foto ha quedado en `img/dudosas/`: las descartadas eran claramente malas (rótulos, barras, viñetas de ocular, manos, marcas de agua).

## Lote 10 — geología, espacio y fósiles (2026-12-10)

- **Resueltas y publicadas** en `lotes/0901-1000/`: `auricalcita` y `willemita` (Minerales), `nefelinita`
  y `piroxenita` (Rocas), `playa` (Geología) y `nebulosa-orion` (Espacio). Los pendientes
  `Espacio.json` y `Fosiles.json` quedan **vacíos**.
- **`seccion-estalactita`**: se publica como `estalactita` (misma muestra, id nuevo y ficha de espeleotema en
  general). Las fotos de cueva no muestran una sección cortada, así que la ficha no habla de corte.
- **Duplicados retirados de los pendientes** (ya estaban publicados con otro id): `molybdenita` (`molibdenita`),
  `pregamento-tumbado` (`pliegue-tumbado`), `cono-deyeccion` (`abanico-aluvial`), `fallas` (`falla-normal` y
  `falla-inversa`) y `equiseto-fosil` (`annularia-stellata`).
- **Siguen pendientes**: `greenschist` (el recorte de la única foto limpia deja una lengüeta de plástico
  bajo la roca; la otra toma es un ejemplar de museo con etiqueta), `silvana` (Minerales; en Commons solo hay escalas de 1 cm impresas o micrografías BSE
  rotuladas), `tonalita` (Rocas; solo texturas en blanco y negro y mapas), `terraza-fluvial` y
  `fallas-transcurrente` (Geología; la única foto de falla lleva una escala apoyada en la roca) y
  `cono-deyeccion` ya no aplica por duplicado.
- **No entran por falta de foto limpia** (revisadas y descartadas): `acantita` de la categoría de museo
  (todas con regla y etiqueta; sí entra con dos fotos de otra búsqueda), `clorita` (regla o lámina delgada),
  `pirargirita` (minerales mezclados, no se confirma la especie), `calaverita` y `petzita` (ejemplares con
  otros minerales encima), `turba` (la búsqueda no devuelve turba), `klippe` (solo riscos del Harz, no son
  klippes tectónicos), `acantilado-muerto`, `horizonte-del-suelo`, `meteorizacion` y `oncolitos` (manos,
  martillos, flores delante o barra de escala).

## Lote 11 — invertebrados (2026-12-10)

- `branchiostoma-lanceolatum` (Otros invertebrados, B, Asturias): resuelta; entra en
  `lotes/1001-1100/Otros-invertebrados.json` con **una sola foto** limpia del animal sobre arena
  (iNaturalist, CC BY). Las demás tomas eran ejemplares en cubeta, sobre papel o con herramienta al lado.
- `chaetopterus-variopedatus` (Otros invertebrados, B, Galicia): **sigue pendiente**. Las dos únicas fotos
  con licencia válida de iNaturalist son de noche y no se reconoce el gusano ni el tubo con seguridad; en
  Commons solo hay grabados antiguos. Queda con ficha y pistas en `lotes/pendientes-foto/Otros-invertebrados.json`.
- No entran por falta de foto limpia o por duplicado: `xenostrobus-pulex` (especie austral, no cuadra con
  la cita gallega), `balanus-sp` (es la misma toma que `balanus-balanus`, ya publicada), `zygochlamys-delicatula`
  (las tres tomas llevan mano o cubeta), `eurynome-aspera` (animal no reconocible), `munida-sarsi` (acuario y
  manos), `erigone-atra` y `erigone-dentipalpis` (preparaciones de microscopio con barras de escala),
  `anapagurus-laevis` y `clibanarius-misanthropus` (sin observaciones con licencia válida),
  `tellina-donacina`/`moerella-donacina` por Commons (manos, valvas sueltas o etiquetas de museo; sí entró con
  una foto de Commons en arena) y `tubipora-musica` (sin fotos con licencia válida).
- Quedan cortos Moluscos (4 de 6), Otros artrópodos (3 de 4) y Otros invertebrados (3 de 4, con el anfioxo):
  el resto de filas C de esos grupos no tenía ninguna foto limpia y segura.
- Ninguna foto ha quedado en `img/dudosas/`: las descartadas eran claramente malas (manos, reglas, etiquetas
  de museo, collages o fondos negros de acuario).

## Lote 11 (t_3fa49a88) · Vertebrados

Resueltos y retirados de `lotes/pendientes-foto/`: `sprattus-sprattus` (1 foto, Ecomare/Commons),
`pollachius-virens` (2), `brosme-brosme` (2, iNaturalist) y `equus-asinus`, publicado como
`equus-africanus-asinus` (3 fotos de Commons). `lotes/pendientes-foto/Peces.json` y `Mamiferos.json`
quedan vacíos. No hay pendientes nuevos de estos grupos.


## Lote 11 · Histología y microorganismos (t_69046ca9)

- **Resueltas y publicadas** en `lotes/1001-1100/`: `boton-gustativo` (2 fotos, serie de John Alan Elson,
  CC BY-SA) y `ooteca-de` (1 foto, Bernard DUPONT, CC BY-SA 2.0). El pendiente `Microorganismos.json` sigue
  vacío; entra `shigella-sp` desde la lista C.
- **Sigue pendiente**: `desmosomas` (Histología, B), sexto lote. Solo hay TEM de 640 px (mínimo 700) y
  esquemas o ilustraciones con rótulos; queda con ficha y pistas en `lotes/pendientes-foto/Histologia.json`.
- **No entran por falta de foto limpia**: `placa-motora` (ilustraciones 3D rotuladas), `aparato-de-golgi`,
  `polirribosoma`, `plasmodesmos`, `cariotipo-masculino` (figuras rotuladas o EM pequeña), `test-indol`
  (guantes, rejilla o rótulo en el tubo), `posta-de` (sin fotos válidas), `enterobacter-cloacae` y
  `proteus-vulgaris` (placas con rotulador o banco) y `providencia-rettgeri` (sin fotos).
- `shigella-dysenteriae` se publica como `shigella-sp` con micrografías de Gram de *S. sonnei* y *S. flexneri*.
- Ninguna foto ha quedado en `img/dudosas/`: las descartadas eran claramente malas (rótulos, marca de agua,
  guantes, placas rotuladas, ilustraciones o fondo de toalla).

## Lote 11 · Geología, espacio y fósiles (t_b10342f8)

Wikimedia Commons respondió **429 «Too many requests»** de forma intermitente durante toda la sesión (API,
miniaturas y `upload.wikimedia.org`), así que no se pudieron bajar fotos utilizables de estas muestras. Todas
quedan con ficha y pistas en `lotes/pendientes-foto/`:

- `clorita` (Minerales): solo aparecen láminas con regla, cortes con barra de escala, esquemas ACF/AFM o un
  cuarzo prase con clorita accesoria.
- `pirargirita` (Minerales): las fotos de la categoría son plata nativa en hilos o cobaltocalcita rosa; la
  única con cristal oscuro lleva caja y etiqueta.
- `turba` (Rocas): solo paisajes de turberas, con personas o maquinaria; ningún bloque de turba limpio.
- `caliza-oolitica` (Rocas): solo láminas delgadas con barra de escala y algún rótulo.
- `blastoideos` (Fósiles): calcos de museo (maquetas), grabados de Haeckel y láminas rotuladas; ningún fósil
  real fotografiado limpio.
- `greenschist`, `tonalita` (Rocas): siguen pendientes del lote 10; ahora solo hay afloramientos, cortes con
  pie manuscrito o rocas con cartela de museo.
- `falla-transcurrente` (Estructuras): la categoría de Commons tiene cuatro fotos y todas son de falla normal
  o con personas.
- `klippe` (Estructuras): solo dos fotos, ambas esquemas rotulados.
- `cono-de-deyeccion` (Estructuras): las fotos disponibles son valles con derrubios, no un cono claro; una de
  ellas es un deslizamiento.

## Lote 12 · Histología y microorganismos (t_d49d2863)

- **`desmosomas`** (Histología, B): sigue pendiente. Los TEM de desmosoma de Commons miden 640 px (por debajo
  del mínimo de 700) o llevan barras de escala y etiquetas TJ/AJ/DS. Sin foto válida.
- **`boton-gustativo`** (Histología, B): sigue pendiente. La verificación del lote 11 retiró sus dos fotos
  (no se distinguía el botón) y en Commons solo hay esquemas y una micrografía SEM de *papila* caliciforme
  (el sujeto es la papila, no el botón).
- **`plasmodesmos`** (Histología, B): sigue sin entrar. La única micrografía real de Commons es una foto
  tomada por el ocular en células de cebolla, con viñeta circular y sin plasmodesmos distinguibles.
- **`serratia-marcescens`** (Microorganismos, C): **resuelta**, publicada en `lotes/1101-1200/Microorganismos.json`;
  se retira de `lotes/pendientes-foto/Microorganismos.json`.
- **Resueltas que el lote 11 dejó fuera y ahora sí tienen foto limpia**: `cariotipo-masculino` (cariograma
  46,XY del NHGRI), `posta-de-aplysia` (dos puestas de huevos, en arena y sobre roca), `enterobacter-cloacae`
  (montaje húmedo y colonias en CLED) y `proteus-vulgaris` (agar sangre con crecimiento en oleadas).

## Lote 12 — invertebrados (2026-12-10, t_360995f2)

- **Resueltas y pasadas a `lotes/1101-1200/`**: `xestia-xanthographa` (Insectos, C) con dos fotos CC BY de
  iNaturalist sobre madera; `chaetopterus-variopedatus` (Otros invertebrados, B) con dos fotos de día
  (iNaturalist CC BY, una de Cádiz) donde se ven los tubos de pergamino sobre arena y entre conchas.
  Los pendientes `Insectos.json` y `Otros-invertebrados.json` quedan vacíos.
- **Sigue pendiente**: `musculus-niger` (Moluscos, C). Las dos únicas fotos con licencia válida de Commons
  son la valva dentro de una bolsa de plástico con etiqueta detrás y dos valvas con regla de 10 mm; no hay
  tercera. La ficha y las pistas se conservan en `lotes/pendientes-foto/Moluscos.json`.
- **No entran por falta de foto limpia** (revisadas en este lote): ver la sección de la tarjeta en
  `claude/visu-total-muestras-1101-1200.md`. Resumen: en Moluscos se descartaron `musculus-costulatus`,
  `mytilaster-minimus`, `flexopecten-flexuosus`, `modiolula-phaseolina` y `crenella-decussata` (fondos negros,
  escalas impresas o cajas de museo) y `xenostrobus-pulex` y `zygochlamys-delicatula` por ser especies del
  hemisferio sur que no cuadran con las citas gallegas; en Otros artrópodos, `anapagurus-laevis`,
  `munida-sarsi`, `macropodia-tenuirostris`, `inachus-leptochirus`, `eurynome-aspera` y
  `clibanarius-misanthropus` (sin fotos con licencia válida o solo ejemplares de museo).
- **Wikimedia Commons** dio 429 («too many requests») en `upload.wikimedia.org` durante buena parte de la
  sesión; las miniaturas se pudieron bajar por `commons.wikimedia.org/w/thumb.php?f=<fichero>&w=<ancho>`.
- Ninguna foto a `img/dudosas/`: las descartadas eran claramente malas (manos, reglas, etiquetas, fondos
  negros, collages de valvas).

## Lote 12 — vertebrados (2026-12-10)

- **Resueltas y publicadas** en `lotes/1101-1200/`: `sprattus-sprattus` (Commons, Ecomare/Oscar Bos, CC BY-SA 4.0),
  `pollachius-virens` (iNaturalist, CC0) y `lepidorhombus-boscii` (Commons, Ifremer/Isabelle Cheret, CC BY 4.0).
- **Sigue pendiente** `brosme-brosme`: revisadas la categoría de Commons y 10 observaciones de iNaturalist
  con licencia válida; todas son ejemplares muertos sobre cubierta, con cartas de color, etiquetas o en mano.
  Queda con su ficha y pistas en `lotes/pendientes-foto/Peces.json`.
- `Anfibios.json`, `Reptiles.json`, `Aves.json` y `Mamiferos.json` estaban vacíos: no había nada que recuperar.



## Lote 12 · Geología, espacio y fósiles (t_d2c7c520)

- **Resueltas y publicadas** en `lotes/1101-1200/`: `clorita`, `pirargirita`, `enargita`, `esquisto verde`
  (id `esquisto-verde`), `caliza-oolitica`, `tonalita`, `ceratites`, `blastoideos`, `oncolitos`,
  `equinoideos`, `cono-de-deyeccion` y `terraza-fluvial`. Salen de `lotes/pendientes-foto/`.
- **Siguen pendientes** (con ficha y pistas, sin foto limpia y segura):
  - `turba` (Rocas): solo paisajes de turberas, bloques con personas o maquinaria.
  - `falla-transcurrente` (Estructuras): las fotos de fallas de rumbo llevan escala impresa, personas o son
    diagramas.
  - `klippe` (Estructuras): solo fotos de bosque donde no se distingue el afloramiento aislado.
- **Fuera de pendientes por duplicado**: `presa-de` y `playa`, ya publicadas como `presa-castor` y `playa`;
  `silvana`, que ya está publicada como `silvanita`.
- **Wikimedia Commons** siguió dando 429 intermitentes en la API y en `upload.wikimedia.org`; las fotos se
  bajaron al final por `commons.wikimedia.org/wiki/Special:FilePath` y por la miniatura de 1280 px.

## Lote 13 · Plantas, hongos y líquenes (t_620d0905)

- `lotes/pendientes-foto/Plantas.json` y `lotes/pendientes-foto/Hongos.json` siguen **vacíos**: no había
  nada que recuperar en este lote.
- Las 18 muestras del lote son nuevas, con foto limpia (2-3 por muestra) y ficha de 6 líneas; están en
  `lotes/1201-1300/Plantas.json` y `lotes/1201-1300/Hongos.json`.
- **No quedó ninguna muestra pendiente por falta de foto**: las candidatas que no valían se descartaron
  antes de escribir la ficha, así que no hay que arrastrarlas. Las rechazadas por criterio de foto fueron
  `Chara globularis`, `Pellia epiphylla`, `Frullania dilatata`, `Isoetes histrix`, `Nitella flexilis`,
  `Alaria esculenta` y `Laminaria hyperborea` (micrografías con escala, matas diminutas o ejemplares secos
  sobre papel). Detalle en `claude/visu-total-muestras-1201-1300.md`.
- Ninguna foto ha quedado en `img/dudosas/`: las descartadas eran claramente malas.

## Lote 13 · Histología y microorganismos (t_d1085d28)

- **Entran 6 muestras** en `lotes/1201-1300/`: Histología `placa-motora` (B), `oligodendrocito` (C),
  `micriglia` (C) y `plasmodesmos` (B); Microorganismos `serratia-marcescens` (C, sale del pendiente) y
  `shigella-dysenteriae` (C).
- **`desmosomas`** (Histología, B): sigue pendiente, sexto lote seguido. En Commons las dos únicas TEM
  (`Two desmosomes - TEM.jpg`, `Desmosome - epithelial cell from mammalian lung tissue - TEM.jpg`) miden
  640×480, por debajo del mínimo de 700 px, y el resto son esquemas con rótulos (TJ, AJ, DS, Mv). Queda con
  ficha y pistas en `lotes/pendientes-foto/Histologia.json`.
- **`boton-gustativo`** (Histología, B, Galicia): sigue pendiente. Solo hay dibujos, macro de la lengua sin
  botones reconocibles y las micrografías de perro de John Alan Elson, que llevan impresos «Dog taste buds 400X»
  y «3dham.com» en el borde; recortando el texto el campo no deja ver un botón con poro.
- **`providencia-rettgeri`** (Microorganismos, C): sigue pendiente. No hay ninguna foto libre de la especie en
  Commons (solo fotos de la comuna de Providencia, en Chile).
- **`micriglia-1`** se movió a `img/dudosas/`: células fluorescentes muy dispersas, la microglía no se reconoce
  con claridad. La muestra se publica con una sola foto (`micriglia-1`, la buena, renumerada).
- Descartadas por rótulos, paneles o tamaño: `aparato-de-golgi` (`Hepatocito Golgi RER`, TEM rotulada),
  `polirribosoma` y `espliciosoma` (sin micrografía limpia), `plexo-coroideo` (H&E con rótulos y flechas),
  `meninges` y `ependima` (solo figuras de artículo) y las dos de microglía marcada de Syed07 (collage de 8
  viñetas).

## Lote 13 · Vertebrados (t_e7c87557)

- **Entran 23 muestras** en `lotes/1201-1300/`: Peces 6, Anfibios 1, Reptiles 3, Aves 10 y Mamíferos 3.
  Detalle, tabla y criterios en `claude/visu-total-muestras-1201-1300.md`.
- De los cuatro peces que quedaban en `lotes/pendientes-foto/Peces.json`, **ninguno entra**; los cuatro
  siguen pendientes con su ficha y pistas. `brosme-brosme` (C): solo hay ejemplares muertos en cubeta, caja
  medidora o sobre la cubierta del barco, y el único vivo es un fotograma de ROV con el pez pálido, borroso y
  con texto de temperatura y profundidad en el borde.
- **`sprattus-sprattus`** (Peces, C): sigue pendiente. En iNaturalist y Commons solo hay ejemplares muertos
  en la orilla, con regla o en la mano, y gaviotas comiéndoselos; no hay una toma viva y limpia.
- **`lepidorhombus-boscii`** (Peces, C): sigue pendiente. Todas las observaciones son ejemplares muertos
  sobre hielo, grava o cubierta; no hay ninguna foto del pez vivo en el fondo.
- **`pollachius-virens`** (Peces, C): sigue pendiente. Las tomas con el pez vivo están dentro de una caja
  medidora, una cubeta o una bolsa transparente; el resto son ejemplares muertos con regla o en la mano.
- **La lista B/C de vertebrados estaba agotada** para estos grupos (ver el informe del lote), así que el
  resto de muestras son especies ibéricas habituales de visu que no estaban en `deck.js`, todas como C.

## Lote 13 · Invertebrados (t_a8671a1c)

- **Entran 20 muestras** en `lotes/1201-1300/`: Insectos 10, Otros artrópodos 4, Moluscos 2 y Otros
  invertebrados 4. Detalle, tabla y criterios en `claude/visu-total-muestras-1201-1300.md`.
- Salen de pendientes `rhipicephalus-sanguineus` (Otros artrópodos, B) y `chaetopterus-variopedatus`
  (Otros invertebrados, B); sus dos ficheros `lotes/pendientes-foto/Otros-artropodos.json` y
  `lotes/pendientes-foto/Otros-invertebrados.json` quedan vacíos.
- **`musculus-niger`** (Moluscos, C) **sigue pendiente**. Las fotos con licencia válida son ejemplares de
  museo de la Naturalis (fondo gris con etiqueta manuscrita o cartela), una cubeta con reflejos y una
  lámina de varias figuras; en iNaturalist ninguna observación con foto de la especie. Se guarda con su
  ficha y pistas en `lotes/pendientes-foto/Moluscos.json`.
- **Moluscos queda en 2 de 6**: `flexopecten-flexuosus`, `crenella-decussata` y `mytilaster-minimus` solo
  tienen ejemplares de museo con regla, cartela, collage o fondo negro; `zygochlamys-delicatula`,
  `perumytilus-purpureus` y `xenostrobus-pulex` no tienen citas en España (GBIF: 0) y `haliotis-lamellosa`
  es subespecie de una especie que ya está en `deck.js`.
- **Otros artrópodos queda en 4** (`macropodia-tenuirostris` e `inachus-leptochirus` no entran: solo hay
  ejemplares conservados con regla y láminas de microscopio). Tres de las cuatro muestras llevan una sola
  foto limpia. **Otros invertebrados, 4**: `hydroides-norvegica` (solo láminas y un grabado) y
  `turritopsis-nutricula` (foto de acuario y figuras antiguas) no entran.
- **Equinodermos recolocados**: `brissopsis-lyrifera` y `henricia-oculata` figuran en la lista como «Otros
  artrópodos», pero van a Otros invertebrados según el encargo. `perla-marginata` sigue siendo un
  plecóptero y no un molusco.


## Lote 13 · Geología, espacio y fósiles (t_916793ab)

- **Siguen pendientes**, con ficha y pistas en `lotes/pendientes-foto/`
  (`Rocas.json` y `Estructuras.json`), tras un intento más en este lote:
  - `turba` (Rocas): las búsquedas de «peat block» devuelven portadas de informes y escaneos de libros;
    los bloques de turba disponibles son paisajes de turbera con personas o maquinaria.
  - `falla-transcurrente` (Estructuras): las fotos de fallas de rumbo siguen llevando martillo, escala
    impresa, personas o son diagramas.
  - `klippe` (Estructuras): solo hay panorámicas de macizos montañosos que no permiten ver el afloramiento
    alóctono aislado.
- No entran en el lote por falta de foto limpia (revisadas y descartadas): `gomphotherium` (esqueletos de
  museo con cartelas y cristales), `tentaculitos` (ejemplares con etiqueta impresa), `ostracodos` (láminas
  con varias figuras y letras), `drumlin`, `flecha litoral`, `trombolitos` y `bisutería`/búsquedas vacías de
  `Eris`, `Haumea`, `Makemake`, `cinturón de Kuiper` y `nube de Oort` (solo recreaciones artísticas).
- `dalmanites` se retiró por duplicado: ya estaba publicado en `deck.js`.


## Lote 14 · Histología y microorganismos (t_b37b31c0)

- **`desmosomas`** (Histología, B, Cantabria): sigue pendiente, séptimo lote seguido. En Commons las TEM
  siguen siendo `Desmosome - epithelial cell from mammalian lung tissue - TEM.jpg` y `Two desmosomes - TEM.jpg`,
  ambas de 640×480 (mínimo 700 px); el resto son esquemas (`Desmosome scheme.png`) o complejos de unión.
  Queda con ficha y pistas en `lotes/pendientes-foto/Histologia.json`.
- **`boton-gustativo`** (Histología, B, Galicia): sigue pendiente. Las búsquedas devuelven dibujos, macro de la
  lengua y láminas antiguas; ninguna micrografía limpia del botón con su poro.
- **`serratia-marcescens`** (Microorganismos, C): sigue pendiente. Las placas de colonias rojas disponibles
  llevan rotulador, guante, banco de laboratorio o el borde de la placa. Ojo: el informe del lote 12 la daba por
  publicada, pero **no está en `deck.js` ni en `lotes/*/*.json`**; se queda en pendientes con su ficha y pistas.
- Las 8 muestras del bloque son nuevas, porque las filas B/C de estos dos grupos están ya publicadas o sin foto
  limpia (detalle en `claude/visu-total-muestras-1301-1400.md`). Ninguna foto pasó a `img/dudosas/`: las
  descartadas eran claramente malas (un dibujo, viñetas de ocular, letra manuscrita, asterisco sobre el tejido).

## Lote 14 · Invertebrados (t_f1f88b67)

- Entran desde `lotes/pendientes-foto/` **`apamea-sordens`**, **`mesoligia-furuncula`** (Insectos; fotos de
  Commons sobre corteza, piedra y cardo) y **`branchiostoma-lanceolatum`** (Otros invertebrados; una sola foto
  en arena, la única limpia). Sus fichas ya estaban escritas y se han respetado.
- **`musculus-niger`** (Moluscos, C): sigue pendiente, cuarto lote. En iNaturalist no hay ninguna observación
  con foto de la especie; en Commons solo hay lotes del Naturalis con etiqueta manuscrita, cartela o cubeta,
  una lámina de figuras, un dibujo antiguo y una foto de valvas con regla y «15 mm». Se queda con ficha y
  pistas en `lotes/pendientes-foto/Moluscos.json`.
- **`chaetopterus-variopedatus`** (Otros invertebrados, B): sigue pendiente. Las dos fotos de iNaturalist son
  sobre placa y en cubeta; en Commons todo son láminas de la «Monograph of the British marine annelids», un
  grabado y una foto submarina con la marca de agua «© Bernard Picton». Se queda en
  `lotes/pendientes-foto/Otros-invertebrados.json`.
- No entran por falta de foto limpia, revisadas y descartadas en este lote: `Nepa cinerea`, `Araneus
  diadematus`, `Clibanarius erythropus`, `Actinia equina`, `Pecten maximus`, `Ostrea edulis`, `Ensis ensis`
  y `Donax trunculus` **por duplicado** (ya estaban publicadas en `deck.js`; se detectaron al validar y se
  repusieron sus fotos y créditos originales con `git checkout`). También `Hyphydrus ovatus`, `Carabus
  arvensis` y `Tapinoma erraticum` (solo ejemplares en bandeja, cubeta o con regla) y `Cancer pagurus`
  (caparazones y pinzas sueltas, o ejemplar sobre cubierta de barco).

## Lote 14 · Vertebrados (t_d536a4b6)

- **Resueltas y fuera de `lotes/pendientes-foto/`** (entran en `lotes/1301-1400/` con las mismas fichas y
  pistas, y fotos nuevas de iNaturalist): `pagrus-pagrus` (Peces, 2 fotos), `salamandra-salamandra`
  (Anfibios, 3), `tyto-alba` (Aves, 2) y `lutra-lutra` (Mamíferos, 3). Los ficheros
  `lotes/pendientes-foto/Anfibios.json`, `Aves.json` y `Mamiferos.json` quedan **vacíos**.
- **Siguen pendientes** en `lotes/pendientes-foto/Peces.json`, con ficha y pistas: `brosme-brosme`,
  `sprattus-sprattus`, `pollachius-virens` y `lepidorhombus-boscii`. Cuarto lote seguido sin foto
  válida: en iNaturalist y Commons solo hay ejemplares muertos sobre cubierta, hielo, grava o cubeta,
  con regla, etiqueta o en la mano.
- **No entran por falta de foto limpia o por duplicado** (revisadas en este lote): `lacerta-lepida` (es
  *Timon lepidus*, ya publicado como `timon-lepidus`) y `meles-meles` (solo huellas, excrementos o un
  ejemplar atropellado). Se sustituyen por `zamenis-longissimus` y `oryctolagus-cuniculus`.
- Ninguna foto ha quedado en `img/dudosas/`: las descartadas eran claramente malas.


## Lote 14 — Plantas y hongos: filas revisadas que no entran (2026-12-10, t_ce3bedca)

Los fragmentos `lotes/pendientes-foto/Plantas.json` y `Hongos.json` estaban **vacíos**: no había
fichas heredadas de estos dos grupos. Se recorrieron las filas B y C libres de `claude/visu-total-lista.md`.

| Fila de la lista | Grupo | Prioridad | Motivo |
|---|---|---|---|
| lingulodinium-polyedra | Plantas | B | en Commons solo hay paisajes de bioluminiscencia (mar y olas): el organismo no se reconoce |
| oscillatoria-limosa | Plantas | B | sin micrografías limpias (solo vistas de conjunto o con barras y rótulos) |
| equisetum-ramosissimum | Plantas | C | solo cortes de tallo con barras de escala 3–10 mm y una foto de hábitat con obra y ladrillos de fondo |
| nitella-flexilis | Plantas | C | todas las fotos llevan barra de escala con texto dentro del encuadre |
| chara-globularis | Plantas | C | sin imágenes utilizables en Commons |
| isoetes-histrix / setacea / velata | Plantas | C | sin imágenes utilizables en Commons |
| drosera-rotudifolia | Plantas | B | errata de *Drosera rotundifolia*, ya publicada (`drosera-rotundifolia`) |
| gramínea: bromus | Plantas | B | es *Bromus sterilis*, ya publicada (`bromus-sterilis`) |
| vaccinum-mytilus | Plantas | B | errata de *Vaccinium myrtillus*, ya publicada (`vaccinium-myrtillus`) |
| jacinto-de | Plantas | B | «Jacinto de Compostela» es una variedad de cuarzo, no una planta |
| caloplaca | Hongos y líquenes | B | fila a nivel de género; ya está *Caloplaca marina* |
| emandinea-punctata | Hongos y líquenes | B | errata de *Amandinea punctata*, ya publicada (`amandinea-punctata`) |
| garantiana-sp. | Hongos y líquenes | B | nombre no identificable (no corresponde a ningún taxón) |
| ramalina-delicata | Hongos y líquenes | B | especie no confirmada en las fuentes consultadas; no se usa para no arriesgar el nombre |

Nota: las filas B y C de **Hongos y líquenes** estaban agotadas (el grupo ya tenía 52 muestras
publicadas frente a las 50 del encargo). Las cuatro de este lote se completaron con taxones C
equivalentes del grupo que faltaban en el deck: *Agaricus campestris*, *Parmelia sulcata*,
*Geastrum triplex* y *Cladonia rangiferina*.

## 9. Lote 14, geología y espacio (t_5b2c9672, deepseek) — 2026-12-10
- **Resueltas y pasadas a `lotes/1301-1400/`**: `epsomita` (Minerales), `turba` (Rocas), `falla-transcurrente` (Estructuras) y `nebulosa-helice` (Espacio).
- **Sigue pendiente `klippe`** (Estructuras): no hay ninguna foto limpia de un klippe real en Commons (los resultados de «klippe» son monedas con ese nombre, paisajes o rocas que no son klippes). Se queda con ficha y pistas.
- **Se añade a pendientes `asteroideos`** (Fósiles): las fotos de Commons son estrellas de mar rotas o placas de crinoideos donde no se reconoce la estrella, o ejemplares de museo con etiqueta.
- Wikimedia devolvió HTTP 429 a las descargas durante más de una hora a mitad del lote; se siguió bajando por `en.wikipedia.org/wiki/Special:FilePath` con esperas largas.

## 10. Lote 15, vertebrados (t_1284f0fb, deepseek) — 2026-12-11
- **Resueltas y publicadas en `lotes/1401-1500/`**: `brosme-brosme`, `sprattus-sprattus`, `pollachius-virens` y `lepidorhombus-boscii` (Peces) y `pica-pica` (Aves). Los ficheros `lotes/pendientes-foto/Peces.json` y `Aves.json` quedan vacíos.
- Motivo de que llevaran varios lotes pendientes: las fotos de captura de estas especies suelen tener manos, reglas, hielo o etiquetas. Se resolvieron con tomas de iNaturalist y de Commons sin manos ni escalas (brosme sobre cubierta, espadín sobre grava, carbonero en acuario, gallo de cuatro manchas en mesa).
- No queda ninguna muestra de estos grupos en `lotes/pendientes-foto/`.

## 11. Lote 16, invertebrados (t_b6500bd3, deepseek) — 2026-12-11
- **Resueltas y publicadas en `lotes/1501-1600/`**: `eurynome-aspera` (Otros artrópodos), `branchiostoma-lanceolatum` y `chaetopterus-variopedatus` (Otros invertebrados). Las tres tenían ficha y pistas en `lotes/pendientes-foto/`; solo faltaban fotos limpias (iNaturalist y Commons, sin manos, reglas ni etiquetas).
- **Entradas obsoletas borradas de `lotes/pendientes-foto/`**: `glycimeris-glycimeris` y `ptaria-hirundo` (erratas de *Glycymeris glycymeris* y *Pteria hirundo*, ya en `deck.js`) y `liocarcinus-depurator` (publicada como `polybius-depurator`, su nombre actual). Los ficheros `Otros-artropodos.json`, `Otros-invertebrados.json` y `Moluscos.json` de pendientes quedan vacíos.
- **Fuera del lote por falta de foto limpia y segura** (no se añaden a `lotes/pendientes-foto/` porque no tienen ficha escrita): `hydroporus-palustris`, `hyphydrus-ovatus`, `hydroporus-memnonius`, `graphoderus-zonatus` y `tapinoma-erraticum` (Insectos): solo láminas antiguas o ejemplares sobre papel blanco, con regla o etiqueta; `crenella-decussata`, `mytilaster-minimus`, `lithophaga-arabica` y una segunda foto de `haliotis-lamellosa` (Moluscos): cajas de museo con etiquetas, montajes de valvas sobre fondo negro con escala o conchas en la mano; `inachus-leptochirus`, `macropodia-tenuirostris`, `munida-tenella`, `clibanarius-misanthropus` (Otros artrópodos) y `turritopsis-nutricula`, `hydroides-norvegicus` (Otros invertebrados): sin fotos con licencia válida.
- Wikimedia Commons devolvió HTTP 429 durante buena parte del lote; las conchas se resolvieron por iNaturalist.

## 12. Lote 16, histología y microorganismos (t_72eb12c1, deepseek) — 2026-12-11
- **Sigue pendiente `desmosomas`** (Histología, B, Cantabria): séptimo lote. Las únicas TEM de Commons miden 640×480 (por debajo del mínimo de 700 px) o llevan rótulos (TJ, AJ, DS, Mv) y barra de escala; el resto son esquemas. Permanece en `lotes/pendientes-foto/Histologia.json`.
- **Sigue pendiente `botón gustativo`** (Histología, B, Galicia): las fotos de Commons son macro de lengua, campos con viñeta circular o dibujos; ninguna micrografía limpia del corpúsculo con poro.
- **`serratia-marcescens`**: la entrada de `lotes/pendientes-foto/Microorganismos.json` era obsoleta (ya publicada en los lotes 0701-0800 y 0901-1000); se borra y el fichero queda vacío.
- **Microorganismos está completo**: 27 muestras publicadas frente a las 25 del encargo; las filas B que quedaban en la lista son las ya publicadas con otro id (`ebolavirus-sp`, `virus-bacteriofago`, `tobamovirus-tabaci`) y la única C libre (`providencia-rettgeri`) no tiene foto limpia.
- **Entra solo `epitelio-plano-simple`** (Histología, C) en `lotes/1501-1600/` con dos fotos CC0. El resto de filas B/C libres de Histología no tienen foto válida (detalle en `claude/visu-total-muestras-1501-1600.md`).

## 11. Lote 16, geología, espacio y fósiles (t_c6daf4bb, deepseek) — 2026-12-11
- **Resueltas y publicadas en `lotes/1501-1600/`**: `epsomita` (Minerales), `dolerita` (Rocas) y `falla-transcurrente` (Estructuras).
- **Duplicados retirados de `lotes/pendientes-foto/`** (ya estaban en `deck.js`, con su ficha y foto propias): `aragonito-en` (`aragonito-en-pina`), `marcasita-cresta` (`marcasita`), `basalto-con` (`basalto-olivino`), `disyuncion-columnar`, `chimeneas-de` (`chimeneas-de-hadas`), `flysch-plataforma` (`flysch`), `valle-en` (`valle-en-u`), `presa-de` (`presa-castor`) y `cinturon-kuiper` (`cinturon-de-kuiper`). `lotes/pendientes-foto/Minerales.json` y `Rocas.json` quedan **vacíos**.
- **Siguen pendientes**, con ficha y pistas: `klippe` (Estructuras; solo hay paisajes, monedas o esquemas) y `makemake` (Espacio; solo recreaciones artísticas). `asteroideos` (Fósiles) sigue pendiente: las fotos de Commons son estrellas rotas, placas de crinoideos o ejemplares de museo con etiqueta.
- **No entran por falta de foto limpia o por carecer de fotos**: en Minerales se descartaron `quiastolita` (las miniaturas de Commons devolvían ficheros rotos) y `marcasita`/`peridotita` (ya publicadas); en Rocas, `sienita` y `pegmatita` ya están publicadas y las candidatas nuevas (`brecha` sedimentaria) solo tenían primeros planos sin espécimen entero.
- Ninguna foto pasó a `img/dudosas/`: las descartadas eran claramente malas (placas con texto, pies, reglas, números pintados, personas en primer plano o fondos sin quitar).

## 12. Lote 17, plantas, hongos y líquenes (t_c3786572, deepseek) — 2026-12-11
- **`nitella-flexilis` sigue pendiente** (Plantas, C). Nuevo intento en iNaturalist: solo 4 observaciones con foto, y todas salen con la planta en la mano o sobre una bandeja blanca; en Commons las únicas toman llevan barras de escala con texto. Permanece en `lotes/pendientes-foto/Plantas.json` con su ficha y pistas.
- **`lotes/pendientes-foto/Hongos.json`** estaba vacío y sigue vacío.
- **No entran a `lotes/pendientes-foto/`** (no tenían ficha): `ramalina-delicata` y `garantiana-sp.` de Hongos y líquenes, y `drosera-rotudifolia`, `vaccinum-mytilus`, `gramínea:-bromus`, `phyllitis-scolopendrium.`, `jacinto-de`, `lingulodinium-polyedra` y `oscillatoria-limosa` de Plantas, porque son erratas de especies ya publicadas, no son plantas o no son identificables.

## 13. Lote 17, vertebrados (t_cc75574e, deepseek) — 2026-12-11
- **Resueltas y pasadas a `lotes/1601-1700/`**: `pollachius-virens`, `lepidorhombus-boscii` y `argentina-silus` (Peces) y `aerodramus-fuciphagus` (Aves). Las cuatro tenían ficha y pistas; solo faltaban fotos limpias. Salen de `lotes/pendientes-foto/Peces.json` y `Aves.json`, que quedan con una entrada cada uno.
- **Siguen pendientes**: `sprattus-sprattus` (Peces): en iNaturalist solo hay siete observaciones con licencia válida y las fotos son de ejemplar en mano, sobre un ancla o con regla; en Commons, láminas antiguas o peces de 400 px. `apus-niansae` (Aves): la única foto es un punto en el cielo.
- **No entran por falta de foto limpia** (sin ficha escrita, no se añaden a pendientes): `molva-dypterygia` y `mora-moro` (Peces; solo ejemplar sobre hielo y resultados de búsqueda de otro tema), `aerodramus-maximus`, `aerodramus-vanikorensis`, `riparia-congica` y `caprimulgus-badius` (Aves; manos, ejemplares de museo con etiqueta y regla, o aves diminutas en vuelo), `crocidura-suaveolens` y `sorex-minutus` (Mamíferos; todas las fotos son de animal muerto en el asfalto, en la mano o con regla).
- **Grupos agotados en la lista**: las filas B y C libres de Peces, Anfibios, Reptiles, Aves y Mamíferos son, casi todas, peces abisales, salanganas asiáticas o musarañas exóticas, y muchas ya están publicadas con su nombre actual (`Timon lepidus`, `Morus bassanus`, `Lynx pardinus`, `Tachymarptis melba`, `Clanga pomarina`, `Cecropis daurica`, `Buteo lagopus`, `Lagopus muta`, `Tetrax tetrax`, `Neophron percnopterus`, `Falco biarmicus`). No se duplican.
- Wikimedia Commons devolvió HTTP 429 durante buena parte del lote; se alternó con iNaturalist.

## 13. Lote 17, invertebrados (t_2e16e1b3, deepseek) — 2026-12-11
- **Entran 18 muestras** en `lotes/1601-1700/`: Insectos 10, Otros artrópodos 2, Moluscos 2 y Otros invertebrados 4. Detalle en `claude/visu-total-muestras-1601-1700.md`.
- Salen de pendientes `orthosia-munda` (Insectos), `branchiostoma-lanceolatum` (Otros invertebrados) y la entrada obsoleta `haliotis-lamellosa` (sinónimo de `Haliotis tuberculata`, ya en `deck.js`). Los ficheros `lotes/pendientes-foto/Insectos.json` y `Moluscos.json` quedan vacíos; `Otros-invertebrados.json` queda solo con `chaetopterus-variopedatus`.
- **Sigue pendiente `chaetopterus-variopedatus`** (Otros invertebrados, B, Galicia): las dos únicas fotos de iNaturalist llevan marca de agua (© Bernard Picton) y el resto son grabados antiguos. Se guarda con ficha y pistas.
- **No entran, sin ficha y sin pasar a pendientes**: `macropodia-tenuirostris`, `inachus-leptochirus`, `munida-tenella` y `clibanarius-misanthropus` (Otros artrópodos; solo láminas, fotos sin sujeto claro o ninguna con licencia), `crenella-decussata` y `mytilaster-minimus` (Moluscos; cajas de museo con etiqueta o conchas en la mano), `perumytilus-purpureus` (sin fotos), `turritopsis-nutricula` y `hydroides-norvegicus` (solo grabados antiguos).
- Los insectos de filas C que el lote 16 descartó (`hydroporus-palustris`, `hydroporus-memnonius`, `hyphydrus-ovatus`, `tapinoma-erraticum`) **sí entran** con fotos nuevas de iNaturalist de ejemplares vivos y limpias (sin regla ni etiqueta), revisadas a tamaño final; se descartó `graphoderus-zonatus` (única observación sin confirmar y tomas con alfiler).
- `xenostrobus-pulex` y `zygochlamys-delicatula` se guardan como `-3`/`-4` porque `-1`/`-2` ya figuran en el `creditos.json` publicado sin foto asociada.


## Lote 17 (tarjeta t_4de7e3 · perfil deepseek)
- **Resueltas y pasadas a `lotes/1601-1700/`**: `pirolusita-dendritica` (Minerales; dendritas sobre caliza,
  Commons `File:Dendrite 01.JPG`) y `asteroideos` (Fósiles; `File:Promopalaeaster fossil starfish…`, CC BY 2.0).
  `lotes/pendientes-foto/Minerales.json` y `Fosiles.json` quedan **vacíos**.
- **Siguen pendientes**, con ficha y pistas: `klippe` (Estructuras; solo paisajes, monedas o esquemas rotulados)
  y `makemake` (Espacio; solo recreaciones artísticas y puntos sin detalle).
- **Rocas descartadas por foto**: `cataclasita` (clips de museo o micrografías con barra de escala), `peperita`
  (moneda o paisaje), `aglomerado volcánico` (afloramientos con gente o grava), `skarn` (número pintado o corte
  con escala) y `hialoclastita` (grafitis, martillo o musgo). `dolomita` (Minerales) queda fuera: sus fotos de
  Commons no llegan a 700 px de lado mayor tras el recorte.

## Lote 17 · Histología y microorganismos (t_9e5ac6e4, deepseek) — 2026-12-11
- **Entran 8 muestras** en `lotes/1601-1700/`: Histología 5 (`pulmon-alveolos`, `ganglio-espinal`,
  `intestino-delgado`, `medula-espinal-neuronas`, `sustancia-gris-blanca`) y Microorganismos 3
  (`euglena-sp`, `stentor-coeruleus`, `chlamydomonas-sp`). Detalle en `claude/visu-total-muestras-1601-1700.md`.
- **`desmosomas`** (B, Cantabria): sigue pendiente, séptimo lote. Solo hay dos TEM en Commons, de 640 px (mínimo 700),
  y el resto son esquemas con rótulos TJ/AJ/DS. Permanece con ficha y pistas en `lotes/pendientes-foto/Histologia.json`.
- **`boton-gustativo`** (B, Galicia): sigue pendiente. Las dos fotos del lote 11 las retiró la verificación y las
  demás son dibujos, macro de la lengua o cortes donde no se distingue el botón. También con ficha y pistas.
- **Lista agotada**: todas las filas B y C de Histología y de Microorganismos de `claude/visu-total-lista.md` ya
  están publicadas (con su id o sinónimo) o no tienen foto limpia: `anclaxe-ou`, `aparato-de-golgi`/`dictiosoma`,
  `atp-sintetasa`, `espliciosoma`, `inmunoglobulina-m`, `polirribosoma`, `ribozima`, `test-indol` (rótulos, esquemas
  o EM pequeña), `crispr-cas9` y `tirosina` (moléculas). En Microorganismos, `Providencia rettgeri` no tiene fotos y
  `Vibrio cholerae` solo placas con manos, rotulador o fondo de ventana. Por eso se completó con cortes clásicos y
  protistas de microscopio que faltaban en el `deck`.
- **Ninguna foto dudosa**: no pasó nada a `img/dudosas/`. Se recortaron la viñeta del ocular de `medula-espinal-neuronas`,
  las barras de 0,1 mm de las dos `euglena` y el pie con escala de `chlamydomonas-sp`.


## 14. Lote 18, vertebrados (t_86105cca, deepseek) — 2026-12-11
- **Resueltas y pasadas a `lotes/1701-1800/`**: `pollachius-virens` (Peces, 4.º intento: banco de adultos en el agua y peces bajo un embarcadero, iNaturalist CC BY-SA y CC BY) y `aerodramus-fuciphagus` (Aves, 3.º intento: dos salanganas en vuelo con el cuerpo bien visible, iNaturalist CC BY). Salen de `lotes/pendientes-foto/Peces.json` y `Aves.json`.
- **Siguen pendientes**: `sprattus-sprattus` (Peces): las tres fotos con licencia de iNaturalist son de ejemplar muerto en mano, sobre un yunque o con regla, y en Commons solo hay láminas y peces de 400 px. `lepidorhombus-boscii` y `argentina-silus` (Peces): únicamente ejemplares muertos en hielo, bandeja o cubierta (Ifremer y particulares). `apus-niansae` (Aves): la única foto de Commons (Zieger M, CC BY 4.0) tiene el vencejo a unos 120 px dentro del original, sin detalle suficiente.
- **No entran, sin ficha y sin pasar a pendientes**: `gaidropsarus-argentatus` y `molva-dypterygia` (Peces; 1-3 fotos de ejemplar en cubierta), `coilia-dussumieri` (Peces; ejemplares muertos sobre barco), `crocidura-suaveolens` (Mamíferos; todas las fotos son de animal muerto o en mano), `aerodramus-maximus` (Aves; solo colonia en cueva con vigas), `riparia-congica` (Aves; aves diminutas en un talud de arena) y `caprimulgus-badius` (Aves; nombre no válido en iNaturalist, no se pudo comprobar especie).
- **Grupos agotados**: Anfibios no tiene ninguna fila B/C libre (las cuatro son sinónimos ya publicados o no son anfibios) y Aves tiene 116 de 120 especies publicadas; el resto de filas B/C son erratas de especies ya presentes. Cobertura y causas en `claude/visu-total-muestras-1701-1800.md`.
- Ninguna foto pasó a `img/dudosas/`: las descartadas eran claramente malas (manos, ejemplar muerto, ave diminuta).

## 6. Lote 18 (invertebrados) — 2026-12-11

- **Resueltas y pasadas a `lotes/1701-1800/`** (ya con fotos): `hydroporus-palustris`, `graphoderus-cinereus`, `hydroporus-memnonius`, `hyphydrus-ovatus` y `nido-de-vespa-velutina` (Insectos); `balanus-sp` (Otros artrópodos); `zygochlamys-delicatula` (Moluscos); `branchiostoma-lanceolatum` (Otros invertebrados). Se borran de los ficheros de pendientes.
- **Siguen pendientes**:
  - `tapinoma-erraticum` (Insectos): las fotos con licencia válida son de hormigas sobre dedos, con etiqueta de museo o tan pequeñas que no se reconocen; ninguna limpia a 700 px.
  - `chaetopterus-variopedatus` (Otros invertebrados): solo hay dos fotos de iNaturalist y el tubo no se distingue (algas, agua turbia y una marca de agua); en Commons solo láminas antiguas.

## 15. Lote 18, plantas, hongos y líquenes (t_82debe43, deepseek) — 2026-12-11
- **`nitella-flexilis`** (Plantas, C): **resuelta**. Sale de `lotes/pendientes-foto/Plantas.json` (que queda vacío) y entra en `lotes/1701-1800/Plantas.json` con dos fotos subacuáticas del alga sobre arena (iNaturalist, CC BY, Ane Hos).
- **No entran y no tenían ficha**: `eucalyptus-globulus` (descartado en este lote: solo corteza y hojas sobre fondo negro), y las filas B libres de la lista, que siguen siendo erratas o microalgas sin foto limpia (`drosera-rotudifolia`, `gramínea:-bromus`, `phyllitis-scolopendrium.`, `vaccinum-mytilus`, `jacinto-de`, `lingulodinium-polyedra`, `oscillatoria-limosa`, `emandinea-punctata`, `garantiana-sp.`, `ramalina-delicata`).
- `lotes/pendientes-foto/Hongos.json` estaba y sigue vacío. Ninguna foto pasó a `img/dudosas/`.


## 14. Lote 18, histología y microorganismos (t_2d0abf17, deepseek) — 2026-12-11

- **`desmosomas`** (Histología, B, Cantabria): sigue pendiente, octavo lote seguido. En Commons las dos TEM
  siguen midiendo 640×480 (mínimo 700 px) y el resto son esquemas con rótulos TJ/AJ/DS. Permanece con ficha y
  pistas en `lotes/pendientes-foto/Histologia.json`.
- **`boton-gustativo`** (Histología, B, Galicia): sigue pendiente. Las micrografías de botones gustativos de
  perro de John Alan Elson llevan la marca de agua «Dog taste buds · 3dham.com» incrustada en la propia foto y
  el resto son dibujos, macro de lengua o cortes con viñeta de ocular. Permanece con ficha y pistas.
- Las demás filas B/C de estos dos grupos están publicadas (con su id o sinónimo) o no tienen micrografía
  limpia; el detalle está en `claude/visu-total-muestras-1701-1800.md`.

## Lote 18 · Geología, espacio y fósiles (t_ae8879c2, deepseek) — 2026-12-11
- **Siguen pendientes**: `klippe` (Estructuras) y `makemake` (Espacio); en el noveno lote no aparecen fotos
  limpias (klippe: paisajes, monedas o esquemas; Makemake: recreaciones artísticas y puntos sin detalle).
- **Entrada obsoleta retirada**: `pirolusita-dendritica` ya se publicó en `lotes/1601-1700/`;
  `lotes/pendientes-foto/Minerales.json` queda vacío.
- **Grupos agotados en la lista**: las filas B y C de Minerales, Rocas, Fósiles, Estructuras y Espacio ya están
  publicadas (por id o sinónimo) o no tienen foto limpia; el detalle de lo descartado está en
  `claude/visu-total-muestras-1701-1800.md`.

## Lote 19 · Vertebrados (t_2b73dabd, deepseek) — 2026-12-11
- **Siguen pendientes, sin foto limpia**: `sprattus-sprattus`, `lepidorhombus-boscii` y `argentina-silus`
  (Peces): en iNaturalist solo hay tres observaciones de cada una y todas son ejemplares muertos en mano,
  sobre un ancla, sobre hielo o en bandeja; `pollachius-virens` (Peces): cadáveres sobre cubierta y una foto
  de banco sin detalle; `apus-niansae` (Aves): sin observaciones con licencia válida (la única foto de Commons
  es un punto en el cielo); `sorex-coronatus` (Mamíferos): los cuatro ejemplares con licencia están muertos
  sobre asfalto, arena o papel de cocina.
- **No entran, sin añadirse a pendientes**: `esox-lucius` (Peces; una sola foto con el pez a medias),
  `meles-meles` en cámara trampa (se resolvió con foto de Commons), varias fotos de estornino y de curruca con
  marca de agua, y una urraca y una grajilla posadas en paneles u objetos artificiales.
- **Grupos agotados en la lista**: las filas B/C libres de Peces, Anfibios, Reptiles, Aves y Mamíferos son
  sinónimos ya publicados con su nombre actual o especies no ibéricas; el detalle está en
  `claude/visu-total-muestras-1801-1900.md`.

## Lote 19 · Invertebrados (t_ad33bdbe, deepseek) — 2026-12-11
- **Siguen pendientes, sin foto limpia** (con ficha y pistas): `tapinoma-erraticum`, `hydroporus-memnonius` y `hyphydrus-ovatus` (Insectos): en iNaturalist solo hay hormigas sobre dedos y escarabajos en bandeja o cubeta blanca, sobre hielo con hilo o vistos al microscopio; `plicatula-gibbosa` (Moluscos): todas las observaciones con licencia están en la palma de la mano; `branchiostoma-lanceolatum` (Otros invertebrados): solo ejemplares en cubeta, placa de Petri o junto a una regla de colores.
- **Salen de pendientes y entran en `lotes/1801-1900/`**: `graphoderus-cinereus` (Insectos, una foto en el agua), `zygochlamys-delicatula` (Moluscos, dos conchas sobre arena) y `chaetopterus-variopedatus` (Otros invertebrados, dos tubos vivos en el fondo marino).
- **Grupos agotados en la lista**: las filas B/C libres de Insectos, Otros artrópodos, Moluscos y Otros invertebrados son sinónimos ya publicados, erratas del PDF de partida, fichas de otros grupos o especies sin foto con licencia válida; el detalle está en `claude/visu-total-muestras-1801-1900.md`.

## Lote 19 · Plantas, hongos y líquenes (t_f1819d80, deepseek) — 2026-12-11
- `lotes/pendientes-foto/Plantas.json` y `lotes/pendientes-foto/Hongos.json` estaban **vacíos** y siguen vacíos: no había fichas que recuperar.
- Las filas B y C libres de la lista están agotadas: son erratas o sinónimos ya publicados (`drosera-rotudifolia`, `gramínea:-bromus`, `vaccinum-mytilus`, `phyllitis-scolopendrium.`, `callophyllis-laciniata`, `convalaria-majalis`, `eringium-maritimum`, `emandinea-punctata`, `ramalina-delicata`, `garantiana-sp.`, `caloplaca`), no son plantas (`lingulodinium-polyedra`, `oscillatoria-limosa`) o son algas sin especie comprobable (`aramé`, `hijiki`, `kombu`, `nori`, `wakame`, `dulse`) o sinónimos (`sea-lettuce` = `ulva-lactuca`). `jacinto-de` es cuarzo, no una planta. Las filas `plantas-complementaria-1…89` no tienen nombre de especie.
- Se añaden 14 plantas y 4 hongos como prioridad C, especies ibéricas habituales de visu que no estaban en `deck.js` (detalle en `claude/visu-total-muestras-1801-1900.md`).
- **Ninguna muestra queda pendiente por falta de foto** en este lote y ninguna foto pasó a `img/dudosas/`.

## Lote 19 · Histología y microorganismos (t_b29f0738, deepseek) — 2026-12-11
- **desmosomas** (Histología, B, Cantabria): sigue pendiente, quinto lote. La única micrografía TEM individual de Commons («Two desmosomes - TEM») mide 640×480, por debajo del mínimo de 700 px; el resto son esquemas o TEM rotuladas (TJ, AJ, DS) con barra de escala. Permanece en `lotes/pendientes-foto/Histologia.json`.
- **botón-gustativo** (Histología, B, Galicia): sigue pendiente. Solo hay figuras rotuladas y la SEM de una papila circunvalada con barra de 100 µm, que no muestra los botones gustativos.
- **Filas B y C libres del grupo agotadas**: las B son ultraestructura o molécula sin micrografía limpia (Golgi, ATP sintetasa, polirribosoma, ribozima, CRISPR, inmunoglobulina M…) o repiten fichas ya publicadas; las C restantes (plexo coroideo, meninges, epéndimo, epitelio sensorial) solo tienen imágenes con rótulos, flechas, viñeta o puntero. Detalle en `claude/visu-total-muestras-1801-1900.md`.
- **Salen de pendientes y entran en `lotes/1801-1900/Histologia.json`**: `ooteca-de-cucaracha` (B) con una foto de Commons (Bernard Dupont, CC BY-SA 2.0).
- **Microorganismos no suma muestras**: sus 13 filas B ya están publicadas y `providencia-rettgeri` (C) no tiene foto con licencia válida; la placa de *Serratia marcescens* que quedaba ya está marcada como dudosa de lotes anteriores y no se reutiliza.
- Ninguna foto nueva ha quedado en `img/dudosas/`: las descartadas eran claramente malas (rótulos, reglas, puntadores, viñetas).

- **Lote 19 (geología, espacio y fósiles, t_fd45a073)**: entra `nebulosa-roseta` (dos fotos de NOIRLab/NSF/AURA, CC BY 4.0) y sale de pendientes. **Siguen pendientes** `klippe` (Estructuras; no hay foto limpia de un klippe tectónico en Commons) y `makemake` (Espacio; solo tomas del objeto como un punto). Las filas B/C libres del resto de los grupos eran sinónimos ya publicados, erratas o microfósiles sin foto limpia; el detalle va en `claude/visu-total-muestras-1801-1900.md`.

## Lote 20 · Plantas, hongos y líquenes (t_4168ee57, deepseek) — 2026-12-11

- `lotes/pendientes-foto/Plantas.json` y `Hongos.json` estaban **vacíos** y siguen vacíos: no había fichas que recuperar.
- Las filas B y C libres de la lista están agotadas para estos grupos: son erratas o sinónimos ya publicados (`drosera-rotudifolia`, `gramínea:-bromus`, `phyllitis-scolopendrium.`, `vaccinum-mytilus`, `callophyllis-laciniata`, `corema-álbum`, `scenedesmus-sp.`, `atrishum-undulatum`, `aspergillus-sp`, `penicillium-sp`, `oidium-quercinum`, `emandinea-punctata`, `caloplaca`, `garantiana-sp.`, `ramalina-delicata`), algas alimentarias sin especie comprobable (`arame`, `hijiki`, `kombu`, `nori`, `wakame`, `dulse-palmata`), microalgas sin foto limpia (`mougeotia-sp`, `lingulodinium-polyedra`, `oscillatoria-limosa`) o filas sin nombre de especie (`plantas-complementaria-1…89`). `jacinto-de` es cuarzo, no una planta.
- `isoetes-setacea` (C) sigue sin fotos utilizables, como ya se documentó en el lote 14.
- `Tuber melanosporum` se probó como hongo del lote y se descarta: solo hay fotos de mercado (carteles, platos, cestas y manos).
- Se entregan 14 plantas y 4 hongos/líquenes de prioridad C como especies ibéricas habituales de visu que faltaban en `deck.js` (detalle en `claude/visu-total-muestras-1901-2000.md`). Ninguna foto pasó a `img/dudosas/`.

## Lote 20 · Vertebrados (t_f0e472b9, deepseek) — 2026-12-11

- **Siguen pendientes, sin foto limpia y segura**: `sprattus-sprattus`, `lepidorhombus-boscii`,
  `argentina-silus` y `pollachius-virens` (Peces), `apus-niansae` (Aves) y `sorex-coronatus`
  (Mamíferos). No se añaden entradas nuevas.
- `pollachius-virens`: nuevo intento con las 51 fotos con licencia de iNaturalist (antes solo había
  tres observaciones). Todas son ejemplares muertos sobre cubierta o grava, peces en mano con regla,
  en cajón o un banco azul donde no se distingue el animal. Sigue pendiente.
- `apus-niansae`: siguen 0 observaciones con licencia válida en iNaturalist; en Commons, la única foto
  es un punto en el cielo. `sprattus-sprattus`, `lepidorhombus-boscii`, `argentina-silus` y
  `sorex-coronatus`: menos de diez fotos con licencia y todas de ejemplar capturado o muerto.
- No hay pendientes nuevos: el resto de muestras del lote son especies nuevas que sí tenían foto limpia.

## Lote 20 · Geología, espacio y fósiles (t_12e2c5df, deepseek) — 2026-12-11

- **Siguen pendientes `klippe` (Estructuras) y `makemake` (Espacio)**, como en los lotes anteriores.
  De `klippe` no hay ninguna foto limpia de un klippe tectónico: los resultados de «klippe» en Commons
  son paisajes que no lo son, monedas con ese nombre y esquemas rotulados. De `makemake` solo hay
  recreaciones artísticas (no valen) y tomas del objeto como un punto sin detalle.
- No hay pendientes nuevos: las muestras descartadas del lote (espinela, aglomerado-volcanico,
  pizarra-bituminosa, pliegue-en-cofre, manto-de-corrimiento) no tenían ficha previa y no se dejan en
  `lotes/pendientes-foto/`. El detalle va en `claude/visu-total-muestras-1901-2000.md`.

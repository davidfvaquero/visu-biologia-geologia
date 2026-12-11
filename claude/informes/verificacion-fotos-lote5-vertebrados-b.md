# Verificación de fotos y fichas — lote 5 (aves)

Tarea: t_b58a39a8 (verificador haiku). Commit revisado: c3b9848.

**Alcance:** el orquestador cambió el reparto. Se verifica `lotes/0401-0500/Aves.json` (10 muestras, 20 fotos), no `vertebrados-b.json`, que no existe en este lote.

**Resultado: NO APROBADO.** 16 fotos OK, 1 fallo, 3 dudosas (movidas a `img/dudosas/`).

## 1. Fallos (para el implementador, una sola reparación)

| id | foto | motivo | arreglo sugerido |
| --- | --- | --- | --- |
| circus-aeruginosus | circus-aeruginosus-3 | Marca de agua de Instagram («instagram: theworldofpaolo») en el borde derecho, en vertical. Norma: sin marcas de agua. | Recortar el borde derecho (unos 20 px) y regenerar a ~800 px, ≤ 90 KB. La especie y el sujeto están bien. |

## 2. Dudosas movidas a `img/dudosas/`

Registradas en `claude/fotos-dudosas.json` (entradas nuevas al final). **No he tocado `Aves.json` ni `creditos.json`**: siguen apuntando a estos ficheros, así que `validar_lote.py` fallará hasta que el orquestador decida.

| id | foto | motivo |
| --- | --- | --- |
| apus-apus | apus-apus-4 | Probable *Apus pallidus* (vencejo pálido), no *Apus apus*: plumaje pardo claro y garganta blanca amplia. El común es casi negro parduzco (IEPNB, Blasco-Zumeta). |
| aquila-adalberti | aquila-adalberti-4 | Ave lejana y oscura sobre cielo, sin rasgos que permitan confirmar *Aquila adalberti* frente a otra águila. |
| macronectes-giganteus | macronectes-giganteus-4 | Juvenil o subadulto mosqueado; la punta del pico no se ve, así que no se puede separar *giganteus* de *halli*. |

Consecuencia: *apus-apus* queda con 1 foto (apus-apus-3); *aquila-adalberti* con 1 (aquila-adalberti-3); *macronectes-giganteus* con 1 (macronectes-giganteus-3). Si se quiere mantener la muestra con 2 fotos, hace falta una foto nueva.

## 3. Observaciones (no son fallos)

- **macronectes-giganteus-3:** pico pálido, punta verdosa no apreciable a 800 px. Es compatible con *giganteus* en fase oscura, pero no queda confirmado. La línea 5 de la ficha depende de esa diferencia. Confirmar en iNaturalist.
- **Línea 5 «Diferencias»:** en 9 de 10 fichas describe rasgos y no compara con una especie parecida (solo macronectes compara bien). El encargo pide «Diferencias». Decide el orquestador si se corrige.
- **Autor «Autor no indicado» (CC0):** apus-apus-3, aquila-fasciata-4, circus-aeruginosus-4 y hirundo-rustica-3. La licencia vale; no hay autor que acreditar.
- **Huérfanos en `img/`:** `macronectes-giganteus-1/2` y `hirundo-rustica-1/2` existen en `img/` y en `creditos.json`, pero ningún fragmento los usa. No se han tocado.

## 4. Comprobaciones hechas

- **Especie (por vista de la foto):** OK en aegypius-monachus (3, 4), alectoris-rufa (3, 4), apus-apus-3, aquila-adalberti-3, aquila-fasciata (3, 4), circus-aeruginosus-4, gypaetus-barbatus (3, 4), gyps-fulvus (3, 4), hirundo-rustica (3, 4), macronectes-giganteus-3. Las dudosas están arriba.
- **Licencias:** todas CC BY o CC0. Enlaces a iNaturalist en `creditos.json`.
- **Tamaño:** lado mayor de 800 px en las 20 (hirundo-rustica-3: 752×800). Peso entre 9 y 85 KB.
- **Fondo y sujeto:** natural, sin manos, bordes de vitrina, dibujos ni taxidermia, salvo la marca de agua de circus-aeruginosus-3.
- **Fotos de una misma muestra:** distintas entre sí en todas las muestras.
- **Fichas:** 6 líneas cada una, en el orden de rótulos de `animal` (Clasificación · Rasgos · Hábitat · Biología · Diferencias · Curiosidad o protección).
- **Pistas:** 2 por muestra, todas ≤ 120 caracteres (la más larga, unos 90). Ninguna dice el nombre científico ni común ni palabras de la familia.
- **Datos contrastados:**
  - *Aegypius monachus* «vulnerable en España»: correcto según el Catálogo Español (RD 139/2011, Vulnerable); el Libro Rojo 2021 lo pone en NT.
  - *Macronectes*: punta verde oliva en *giganteus* frente a rosada en *halli*: correcto (ABSA, MMA Chile).
  - *Aquila fasciata* (antes *Hieraaetus fasciatus*), alternativas «Águila perdicera» y «Hieraaetus fasciatus»: correcto.
  - *Circus aeruginosus* «Aguilucho lagunero occidental», *Hirundo rustica* «Golondrina común», *Gypaetus barbatus* «Quebrantahuesos», *Gyps fulvus* «Buitre leonado»: correctos.
- **Duplicados:** ninguna de las 10 muestras (ids, nombres, científicos ni alternativas) aparece en `deck.js` ni en `lotes/*/*.json`. Tampoco se repiten respecto a los otros lotes de aves (0201-0300 y 0301-0400).

## 5. Limitaciones

- **iNaturalist no se pudo consultar.** La web devuelve un desafío de Cloudflare («Just a moment…»), y el extractor web dio timeout. La identificación se hizo mirando la foto y con búsquedas en fuentes de referencia (SEO/BirdLife, IEPNB, Blasco-Zumeta, ABSA, MMA Chile). No hay comprobación del ID del observador. Por eso las dudas de especie quedan abiertas.
- **Nada committeado.** Los cambios de esta verificación (3 ficheros movidos a `img/dudosas/` y `claude/fotos-dudosas.json`) quedan en el árbol de trabajo para que el orquestador decida y commitee.


## Reparación única aplicada

Se retiran del lote `cottus-gobio`, `lacerta-viridis`, `talpa-europaea` y `macronectes-giganteus`; sus fichas quedan en pendientes. Se retiran las fotos dudosas de `apus-apus` y `aquila-adalberti` y la foto con marca de `circus-aeruginosus`: cada una conserva una foto revisada. Las dudas y limitaciones originales de esta revisión no desaparecen. Detalle y créditos retirados en `claude/pendientes-foto.md`.

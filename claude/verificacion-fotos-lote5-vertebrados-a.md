# Verificación de fichas y fotos — lote 5, vertebrados A

**Resultado: NO APROBADO.** Alcance real: 13 fichas de `Peces.json`, `Anfibios.json`, `Reptiles.json` y `Mamiferos.json` (el fragmento `vertebrados-a.json` no existe). Contrasté los archivos presentes, créditos, registro de fotos dudosas y validador actual. Los fallos ciertos van abajo; el estado no permite aprobar el lote.

## Fallos por muestra

| id | foto | motivo |
|---|---|---|
| `cottus-gobio` | `cottus-gobio-1.webp`, `cottus-gobio-2.webp` | Fallo visual ya registrado: una foto tiene una mano sujetando el pez; la otra lo muestra en bandeja con restos ajenos. Ambas están también en `img/dudosas/` y en `claude/fotos-dudosas.json`; son claramente incompatibles con la regla de foto limpia. Las fichas todavía las referencian. Muestra a retirar o fotos a sustituir. |
| `lacerta-viridis` | `lacerta-viridis-1.webp`, `lacerta-viridis-2.webp` | Identificación no fiable, ya registrada en `claude/fotos-dudosas.json`: la primera no muestra un lagarto identificable; la segunda se ha descrito como tritón/lagartija, no confirmable como la especie. No aptas para identificar *Lacerta viridis*. |
| `lacerta-viridis` | — (ficha) | La ficha afirma expresamente que *L. viridis* no vive en la Península y que el lagarto verde ibérico es *L. bilineata*. Es contradictorio incluirla en este lote de visu ibérico; seleccionar una especie presente o justificar un examen concreto. |
| `talpa-europaea` | — (ficha) | La distribución excluye la Península y dice que los topos ibéricos son *Talpa occidentalis* y *T. aquitania*. No corresponde como muestra de fauna ibérica del lote; revisar selección/nombre. |

## Comprobaciones automáticas

- `python3 herramientas/validar_lote.py 0401-0500`: **95 muestras, 3 problemas**, todos en Aves, por fotos ausentes `apus-apus-4`, `aquila-adalberti-4`, `macronectes-giganteus-4`. No son fallos de este bloque A, pero impiden que el lote global pase en este momento.
- Revisadas las 13 fichas presentes en los cuatro JSON: 6 líneas `info` y 2 pistas en cada una. No modifiqué las fichas ni los archivos de fotos.
- Licencias visibles para fotos referenciadas en los créditos: CC BY/CC-BY; permitidas. Las dimensiones, descripciones de origen y diferencias de toma del resto de las 26 imágenes no quedan certificadas aquí: no tuve evidencia visual directa verificable de todas ellas ni lectura individual de cada página de Commons/iNaturalist. No interpreto el validador como aprobación de esos criterios.

## Dudas y regla de David

Las cuatro fotos de `cottus-gobio` y `lacerta-viridis` ya están en `img/dudosas/` y tienen entrada en `claude/fotos-dudosas.json`; no añadí entradas duplicadas ni moví nada. Se registran motivos existentes, no nuevas dudas. El implementador debe reparar una sola vez; si reaparece un fallo, decide el orquestador.


## Reparación única aplicada

Se retiran del lote `cottus-gobio`, `lacerta-viridis`, `talpa-europaea` y `macronectes-giganteus`; sus fichas quedan en pendientes. Se retiran las fotos dudosas de `apus-apus` y `aquila-adalberti` y la foto con marca de `circus-aeruginosus`: cada una conserva una foto revisada. Las dudas y limitaciones originales de esta revisión no desaparecen. Detalle y créditos retirados en `claude/pendientes-foto.md`.

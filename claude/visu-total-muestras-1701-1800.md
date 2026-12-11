

## Lote 18 · Vertebrados (t_86105cca, deepseek) — 2026-12-11

Cupo de la tarjeta: Peces 6, Anfibios y Reptiles 4, Aves 10, Mamíferos 3 (~23). Se entregan **8 muestras y 13 fotos**: Peces 1, Reptiles 2, Aves 2, Mamíferos 3.

| id | tipo | Grupo | Prioridad | Fotos | Origen de las fotos |
| --- | --- | --- | --- | --- | --- |
| pollachius-virens | animal | Peces | C | 2 | iNaturalist: obs. 104912104 (CC BY-SA, Tony Gilbert) y obs. 220062678 (CC BY, Josiah Londerée) |
| lacerta-viridis | animal | Reptiles | B | 2 | iNaturalist: obs. 15182837 y 279911928 (CC BY, Lennart Hudel / Gleb Barmashenko) |
| acanthodactylus-maculatus | animal | Reptiles | C | 2 | iNaturalist: obs. 257691000 (CC0, karimattouche) y obs. 63959334 (CC0, terolinjama) |
| aerodramus-fuciphagus | animal | Aves | C | 2 | iNaturalist: obs. 347697881 (CC BY, Andrew Holle) y obs. 221422013 (CC BY, avocat) |
| aerodramus-vanikorensis | animal | Aves | C | 2 | iNaturalist: obs. 192140486 (CC BY, Jay Pruett) y obs. 190747707 (CC BY, Forest Botial-Jarvis) |
| rhinolophus-mehelyi | animal | Mamíferos | C | 1 | iNaturalist: obs. 349619108 (CC BY, Sylvain Eichhorn) |
| sorex-coronatus | animal | Mamíferos | C | 1 | iNaturalist: obs. 9209423 (CC0, simontonge) |
| sorex-minutus | animal | Mamíferos | C | 1 | iNaturalist: obs. 87996104 (CC0, gustavociacco) |

- **Pendientes resueltos**: `pollachius-virens` (4.º intento) y `aerodramus-fuciphagus` (3.º), que estaban en `lotes/pendientes-foto/Peces.json` y `Aves.json`, entran por fin con fotos de ejemplares vivos en su medio (banco y peces bajo un embarcadero; salangana en vuelo). Se borran de los ficheros de pendientes.
- **Siguen pendientes**: `sprattus-sprattus` (Peces): las únicas fotos con licencia válida son de ejemplar muerto en mano, sobre un yunque o con regla. `lepidorhombus-boscii` y `argentina-silus` (Peces): solo ejemplares muertos en hielo, bandeja o cubierta. `apus-niansae` (Aves): la única foto de Commons (Zieger M, CC BY 4.0) es un vencejo diminuto en el cielo (unos 120 px en el original), no sirve. Los cuatro siguen con ficha y pistas.
- **Grupos agotados en la lista**: en Anfibios no queda ninguna fila B ni C libre (las cuatro libres son sinónimos ya publicados: `triturus-vulgaris` = `lissotriton-vulgaris`, `lacerta-monticola` = `iberolacerta-monticola`, `bufo-calamita` = `epidalea-calamita`, y `crocodylus-sp.` no es un anfibio). En Aves, las 120 filas B/C están en el `deck` o son erratas de especies ya publicadas (`apus-melba` = `tachymarptis-melba`, `aquila-pomarina` = `clanga-pomarina`, `hirundo-daica`/`cecropis-daica` = `cecropis-daurica`, `bureo-lagopus` = `buteo-lagopus`, `tetrax-tetrao` = `tetrax-tetrax`, `lagopus-mutus` = `lagopus-muta`, `percnopterus-*` = `neophron-percnopterus`, `falco-biroides` = `falco-biarmicus`) o no tienen foto limpia (`aerodramus-maximus`, `a. vanikorensis` ya entra, `caprimulgus-badius`, `riparia-congica`, `phasianus-mongolicus`). En Mamíferos, las libres son mayormente musarañas y topos exóticos sin foto utilizable, salvo las tres elegidas.
- **Peces**: de las 70 filas, 30 siguen libres y son casi todas de aguas profundas (`Cyclothone`, `Gonostoma`, `Bathylagus`, `Nansenia`, `Lepidion`, `Mora`, `Molva`, `Microstoma`…). Se probaron iNaturalist y Commons para 15 de ellas: no hay ni una toma de animal vivo y limpio (solo ejemplares en hielo, cubierta o conservados). Por eso Peces se queda en 1 muestra nueva.
- **Sinónimos y duplicados comprobados** contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/`: ningún id repetido. `lacerta-viridis` no estaba (en la Península vive `lacerta-bilineata`, que sí está publicada) y sus fotos se guardan como `-3`/`-4` porque los nombres `-1`/`-2` ya figuran en `creditos.json` sin tarjeta publicada.
- **Nombres**: todos con el nombre aceptado actual (`Acanthodactylus maculatus`, `Rhinolophus mehelyi`, `Sorex coronatus`, `Sorex minutus`); sin cambios taxonómicos recientes.
- **Fotos**: 13 webp de ~800 px y ≤84 KB, fondo natural conservado; revisadas en hoja de contactos y a tamaño final. Descartadas por manos, ejemplar muerto, ave demasiado pequeña o fondo artificial: `sprattus-sprattus` (3), `lepidorhombus-boscii` (6), `argentina-silus` (3), `gaidropsarus-argentatus` (2), `molva-dypterygia` (1), `coilia-dussumieri` (4), `crocidura-suaveolens` (8), `sorex-minutus` (7 de 10), `sorex-coronatus` (6 de 7), `aerodramus-maximus`, `riparia-congica`, `caprimulgus-badius`, `apus-niansae`, `rhinolophus-mehelyi` (la segunda toma de la misma obs., casi igual). Ninguna pasó a `img/dudosas/`: las descartadas eran claramente malas.
- `python3 herramientas/validar_lote.py 1701-1800`: «lote correcto» en estas 8 muestras.

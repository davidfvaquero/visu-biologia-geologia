## Lote 19 · Vertebrados (t_2b73dabd, deepseek) — 2026-12-11

Cupo de la tarjeta: Peces 6, Anfibios y Reptiles 4, Aves 10, Mamíferos 3 (~23). Se entregan **23 muestras y 56 fotos**: Peces 6, Anfibios 3, Reptiles 1, Aves 10, Mamíferos 3. Todas de prioridad C (ninguna fila A/B libre) y con 2 o 3 fotos de iNaturalist en fondo natural.

| id | tipo | Grupo | Prioridad | Fotos | Origen de las fotos |
| --- | --- | --- | --- | --- | --- |
| scomber-scombrus | animal | Peces | C | 2 | iNaturalist: Jonathan Layman y Robert Blackmore (CC BY) |
| mullus-surmuletus | animal | Peces | C | 2 | iNaturalist: Bernard Picton y Donald Davesne (CC BY) |
| salmo-trutta | animal | Peces | C | 3 | iNaturalist: Donald Davesne y mnauky (CC BY) |
| anguilla-anguilla | animal | Peces | C | 2 | iNaturalist: Nicola Crockford y Tomas Broucek (CC BY) |
| chelidonichthys-lucerna | animal | Peces | C | 3 | iNaturalist: poblado_verde_en_acción y Julien Renoult (CC BY) |
| diplodus-vulgaris | animal | Peces | C | 2 | iNaturalist: Donald Davesne y jeyre (CC BY) |
| pelophylax-perezi | animal | Anfibios | C | 3 | iNaturalist: Vítor Jorge, Frank Sengpiel y Ruben Moutinho (CC BY) |
| pleurodeles-waltl | animal | Anfibios | C | 2 | iNaturalist: Diego González Dopico (CC BY) |
| rana-temporaria | animal | Anfibios | C | 3 | iNaturalist: Marcello Manara, Lera Miles (CC BY) y una CC0 |
| natrix-natrix | animal | Reptiles | C | 2 | iNaturalist: franciscodocampo y Ole N. (CC BY) |
| asio-otus | animal | Aves | C | 3 | iNaturalist: Dean Hester, Christoph Moning (CC BY) y una CC0 |
| fringilla-coelebs | animal | Aves | C | 3 | iNaturalist: Donald Davesne, Павел Кунгуров (CC BY) y una CC0 |
| egretta-garzetta | animal | Aves | C | 2 | iNaturalist: SteveM4560 y Joeb (CC BY) |
| motacilla-alba | animal | Aves | C | 2 | iNaturalist: Вячеслав Юсупов (CC BY) y una CC0 |
| anas-crecca | animal | Aves | C | 3 | iNaturalist: Ирина Хохрякова, Laura Liedtke (CC BY) y una CC0 |
| fulica-atra | animal | Aves | C | 2 | iNaturalist: Terra Occ y Diego González Dopico (CC BY) |
| sturnus-unicolor | animal | Aves | C | 2 | iNaturalist: Bruno Peixoto y euqirneto (CC BY) |
| coloeus-monedula | animal | Aves | C | 3 | iNaturalist: Radu Teodoreanu, Gergely Nigg (CC BY) y una CC0 |
| curruca-melanocephala | animal | Aves | C | 3 | iNaturalist: Karim Haddad, Yves Bas y Donald Davesne (CC BY) |
| otis-tarda | animal | Aves | C | 3 | iNaturalist: Patrick Hacker, Shane Austin (CC BY) y una CC0 |
| meles-meles | animal | Mamíferos | C | 2 | iNaturalist: Mark Wilkinson (CC BY) y Commons: Charles J. Sharp (CC BY-SA 4.0) |
| lepus-granatensis | animal | Mamíferos | C | 2 | iNaturalist: una CC0 y euqirneto (CC BY) |
| herpestes-ichneumon | animal | Mamíferos | C | 2 | iNaturalist: Paulo Martins (CC BY-SA) y Karen Eichholz (CC BY) |

- **Lista agotada en los cinco grupos.** Tras vaciar `lotes/pendientes-foto/`, las filas B/C libres de Peces, Anfibios, Reptiles, Aves y Mamíferos eran sinónimos ya publicados con su nombre actual (`Timon lepidus`, `Tachymarptis melba`, `Aquila fasciata`, `Circus pygargus`, `Clanga pomarina`, `Cecropis daurica`, `Buteo lagopus`, `Lagopus muta`, `Tetrax tetrax`, `Neophron percnopterus`, `Falco biarmicus`, `Morus bassanus`, `Lynx pardinus`, `Galemys pyrenaicus`) o especies no ibéricas de listas taxonómicas (Cyclothone, Gonostoma, Aerodramus, Podarcis griegos y norteafricanos, Crocidura de Cerdeña…). Como en los lotes 11 y 17, se completó con especies ibéricas habituales de visu que no estaban en `deck.js`, todas como prioridad C.
- **Taxonomía actualizada:** `coloeus-monedula` (antes Corvus monedula) y `curruca-melanocephala` (antes Sylvia melanocephala); el nombre antiguo queda en `alternativas` y una línea de la ficha lo aclara. Los ficheros de foto se renombraron con el id actual.
- **Pendientes que siguen sin foto** (con su ficha y pistas en `lotes/pendientes-foto/`): `sprattus-sprattus`, `lepidorhombus-boscii`, `argentina-silus` y `pollachius-virens` (Peces), `apus-niansae` (Aves) y `sorex-coronatus` (Mamíferos). Motivo común: solo hay ejemplares muertos en mano, sobre hielo, cubeta o cubierta, con regla; en `apus-niansae` la única foto es un punto en el cielo y en `sorex-coronatus` todos los ejemplares están muertos sobre asfalto o papel.
- **Fotos descartadas al revisar las hojas de contactos:** peces sobre hielo, en cubetas o con manos (lucio, boga, caballa), gaviotas comiéndose un pez, un cormorán con una anguila en el pico, tejones de cámara trampa con barra de datos, un estornino muerto, una urraca sobre un panel informativo, un ave con una colilla en el pico, varios ejemplares leucísticos y fotos con marca de agua.
- **Ninguna foto pasó a `img/dudosas/`**: las descartadas eran claramente malas.
- `python3 herramientas/validar_lote.py 1801-1900`: las 23 muestras de esta tarjeta pasan sin fallos (el recuento global del lote incluye los ficheros de otras tarjetas que aún se están escribiendo).

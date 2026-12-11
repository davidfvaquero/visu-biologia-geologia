# Verificacion visual lote 19 (haiku, verificador)

Estado: PARCIAL. Visor devolvio imagen en ~1 de cada 4 llamadas. Solo cuento VISTA si llego output_image.

## Cambios aplicados
- `coloeus-monedula-3` QUITADA: sujeto no es grajilla (cara desnuda rosada, tipo corvido). Foto movida a `img/dudosas/coloeus-monedula-3.webp`. Retirada de `lotes/1801-1900/Aves.json` y de `creditos.json`. Quedan `coloeus-monedula-1` y `-2` (NO VISTAS, ver abajo).

## Vistas (imagen recibida)
| id | foto | veredicto |
|---|---|---|
| egretta-garzetta | -1, -2 | OK |
| motacilla-alba | -1, -2 | OK |
| anas-crecca | -1, -2, -3 | OK |
| pleurodeles-waltl | -1, -2 | OK (ID visual) |
| rana-temporaria | -1 | OK |
| curruca-melanocephala | -1, -2 | OK |
| fulica-atra | -1, -2 | OK |
| coloeus-monedula | -3 | QUITAR (ver arriba) |

## NO VISTAS (sin imagen tras reintentos)
Las 125 restantes del lote: todas las fotos de Anfibios (pelophylax-perezi 1-3, rana-temporaria 2-3), Aves (resto), Espacio, Estructuras, Fosiles, Histologia, Hongos, Insectos, Mamiferos, Minerales, Moluscos, Otros-artropodos, Otros-invertebrados, Peces, Plantas, Rocas, y coloeus-monedula 1-2. Pendientes para segunda verificacion.

## Descartado
Hojas de contacto (6-9 fotos): ninguna devolvio imagen. Veredictos escritos sobre ellas NO son validos y se retiran. Tambien quedan retirados los hallazgos que anote de hojas o de miniaturas sin imagen (marca de agua "Bernard Picton" en chaetopterus, toalla en scomber-1, fondo negro en enantita-1, halo en ofiuroideos-2). No se ha tocado ninguna de esas fotos.

## Notas
- `Reptiles.json` vacio (`[]`): la muestra natrix-natrix se retiro en 5000f56. Lote declara 1 reptil y no lo tiene.
- Identificaciones son visuales de aficionado, no verificacion taxonomica.

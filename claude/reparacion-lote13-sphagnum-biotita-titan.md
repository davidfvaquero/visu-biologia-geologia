# Reparación factual — lote 13: `sphagnum-magellanicum`, `biotita`, `titan`

Alcance: los tres hallazgos del comentario de la tarjeta de verificación `t_c72dc33b` (luna). Solo se
editó una línea de `info` por ficha; no se tocaron otras líneas, pistas, ids, prioridades ni fotos.
Tarjeta de reparación: `t_d22a7802`.

## Cambios por fila

| ID | Línea | Antes | Ahora | Fuente |
|---|---|---|---|---|
| `sphagnum-magellanicum` | `info[3]` (Hábitat y distribución, tercera línea) | «Turberas de aguas ácidas y pobres; Pirineos y Cordillera Cantábrica.» | «Turberas ácidas y pobres; la especie estricta es del sur de Chile y Argentina (Tierra del Fuego), no de Europa: los esfagnos rojos europeos son *S. divinum* y *S. medium*.» | Hassel *et al.* (2018), *Sphagnum divinum* y *S. medium* frente a *S. magellanicum*: https://tandfonline.com/doi/full/10.1080/03736687.2018.1474424 ; Kyrkjeeide/Norris *et al.*, estructura genética del complejo en Europa (The Bryologist 128(3)): https://bioone.org/journals/the-bryologist/volume-128/issue-3/0007-2745-128.3.474/Genetic-structure-of-the-Sphagnum-magellanicum-Sphagnaceae-complex-in-Europe/10.1639/0007-2745-128.3.474.short ; copia abierta: https://repository.ubn.ru.nl/bitstream/handle/2066/324044/324044.pdf |
| `biotita` | `info[1]` (Clase y fórmula, primera línea) | «Filosilicato (mica): K(Mg,Fe)3AlSi3O10(OH)2.» | «Filosilicato (mica): subgrupo de micas trioctaédricas potásicas, no una especie única; fórmula aproximada K(Mg,Fe)3(AlSi3O10)(OH,F)2, variable entre flogopita (Mg) y annita (Fe).» | Mindat, *Biotite* (Mindat ID 677): https://mindat.org/min-677.html ; Rieder *et al.* (1998), «Nomenclature of the micas», *American Mineralogist*: http://minsocam.org/msa/ima/ima98(10).pdf |
| `titan` | `info[4]` (Diferencias, cuarta línea) | «Tiene atmósfera densa de nitrógeno; los demás satélites helados carecen de ella.» | «Tiene una atmósfera densa de nitrógeno (unos 95 %), excepcional entre las lunas; otras, como Ganímedes, solo tienen exosferas tenues.» | NASA Science, *Titan: Facts*: https://science.nasa.gov/saturn/moons/titan/facts/ ; NASA Science, *Ganymede: Facts* (exosfera fina de oxígeno): https://science.nasa.gov/jupiter/moons/ganymede/facts/ |

### Detalle

- **`sphagnum-magellanicum`.** El complejo se dividió: *S. magellanicum* s. str. queda restringido al sur
  de Chile y Argentina (descrito de Tierra del Fuego); los registros europeos que llevaban ese nombre son
  *S. divinum* y *S. medium* (ambos presentes en el norte de España y el Pirineo). La línea 5 de la ficha ya
  recogía esa separación; ahora la línea 3 no atribuye a la especie estricta una distribución europea.
  No se cambió `nombre`, `cientifico`, `alternativas` ni el id: el nombre de la ficha es la clave estable de
  la lista maestra y las dos fotos (iNaturalist, John Brew) no están identificadas a nivel de especie
  estricta; si se quisiera renombrar la muestra a *S. divinum*/*S. medium*, es una decisión aparte que afecta
  a la lista maestra y a las pistas.
- **`biotita`.** Mindat: «A K-rich subgroup of the trioctahedral mica group», y el subcomité CNMMN de
  nomenclatura de micas (1998/1999) recomienda usar el nombre para la serie annita–flogopita y
  siderofilita–eastonita, por lo que **no es un nombre de especie**. La fórmula «K(Mg,Fe)3AlSi3O10(OH)2»
  se presentaba como fija; ahora se marca como aproximada y variable (Fe-Mg, con F por OH).
- **`titan`.** NASA: Titán es la única luna con una atmósfera densa/sustancial; Ganímedes tiene una
  «thin oxygen atmosphere» (exosfera) detectada con Hubble. La frase anterior («los demás satélites helados
  carecen de ella») era falsa en sentido estricto y se sustituye sin cambiar el resto de la línea.

## Fuera de alcance (no editado)

Detectado al revisar `titan`: `info[1]` dice «A unos 1.200 millones de km del Sol». La distancia de Saturno
—y por tanto de Titán— al Sol es de unos 1.430 millones de km (9,5 UA); 1,2 millones de km es la distancia
de Titán a Saturno, no al Sol. No se toca porque la tarjeta limita la reparación a los tres hallazgos;
queda anotado para el ciclo de reverificación (`t_c9d5205c`) o para una tarjeta aparte.

## Verificación

- `python3 herramientas/validar_lote.py 1201-1300` → `93 muestras del lote 1201-1300 revisadas. RESULTADO: lote correcto`.
- Sin cambios en fotos, créditos, `deck.js` ni en otras fichas del lote.

# Formato de un lote de muestras

Cómo se escribe una muestra nueva para la app (la de la raíz del proyecto: `index.html`, `deck.js`, `img/`,
`creditos.json`). Un **lote** es una carpeta `lotes/<lote>/` con uno o varios ficheros `.json`; cada fichero es
una **lista** de muestras. `herramientas/montar_deck.py` los une en `deck.js`.

`deck.js` es la **única fuente de verdad**: después de montar un lote, su carpeta se mueve a
`lotes/montados/<lote>/`, que queda solo para consulta. Los arreglos de una muestra ya montada se hacen en
`deck.js` (no en el fragmento). Los lotes cuyo nombre empieza por `_` (p. ej. `lotes/_prueba/`) **no se montan**:
son pruebas.

Antes de escribir una muestra, leer `claude/visu-depurar-foto.md` (cómo se consigue y se depura la foto) y
`claude/encargo.md` (apartado 5, las 6 líneas de cada tipo y las normas de las pistas).

## 1. Las muestras de un lote

`lotes/0001-0100/Aves.json`:

```json
[
  {
    "id": "papilio-machaon",
    "tipo": "animal",
    "categoria": "Insectos",
    "imagenes": ["img/papilio-machaon-1.webp", "img/papilio-machaon-2.webp"],
    "nombre": "Papilio machaon",
    "alternativas": ["Macaón", "Macáon", "Mariposa macaón"],
    "prioridad": "A",
    "comunidades": ["La Rioja", "Madrid"],
    "reino": "Animalia",
    "grupo": "Insecta",
    "orden": "Lepidoptera",
    "cientifico": "Papilio machaon",
    "pistas": [
      "Insecto de alas amarillas con bandas negras y dos colas en las alas posteriores.",
      "En las alas de atrás lleva dos manchas rojas con ojo; su oruga vive en hinojos y zanahorias."
    ],
    "info": [
      "Insecto lepidóptero (mariposa diurna), familia Papilionidae.",
      "Alas amarillas con bandas y manchas negras; en las posteriores, ocelos rojos y dos colas.",
      "Prados, claros y herbazales con umbelíferas, de abril a septiembre; común en toda España.",
      "Dos o tres generaciones al año; la oruga come hinojo, zanahoria o ruda y crisalida en tallos o el suelo.",
      "Sus colas y ocelos imitan una cara para ahuyentar; otras papiliónidas no tienen ese patrón.",
      "Común y no amenazada; en algunos países del norte está protegida."
    ]
  }
]
```

### Campos

| Campo | ¿Obligatorio? | Qué es |
| --- | --- | --- |
| `id` | sí | Clave de la muestra y de sus estadísticas. Minúsculas, números y guiones; **sin tildes ni espacios** (`lince-iberico`). No puede repetirse en el lote ni estar ya en `deck.js`. |
| `tipo` | sí | Uno de: `fosil`, `mineral`, `roca`, `ser-vivo`, `estructura-geologica`, `espacio`, `planta`, `hongo-liquen`, `animal`, `histologia`. Decide los rótulos de la ficha y la colección. |
| `categoria` | no (se deriva) | Uno de los **18 grupos del encargo**: `Minerales`, `Rocas`, `Estructuras y relieve`, `Espacio`, `Fósiles`, `Plantas`, `Hongos y líquenes`, `Insectos`, `Otros artrópodos`, `Moluscos`, `Otros invertebrados`, `Peces`, `Anfibios`, `Reptiles`, `Aves`, `Mamíferos`, `Histología`, `Microorganismos`. Es la opción del menú del inicio. Si no viene, `montar_deck.py` la deriva del tipo y del grupo (abajo). |
| `imagen` | una de las dos | Una foto: `img/<id>.webp`. |
| `imagenes` | una de las dos | **Varias** fotos: `["img/<id>-1.webp", "img/<id>-2.webp", ...]`. En cada diapositiva sale una al azar; la primera es la de la miniatura. Compatible con `imagen`. |
| `nombre` | sí | Respuesta principal (en seres vivos, el nombre científico). |
| `alternativas` | no | Otras respuestas válidas (nombre común, plurales, sinónimos usuales). |
| `pistas` | sí | **2**, de 120 caracteres como máximo; la 1 general y la 2 más concreta. Ninguna dice el nombre ni una alternativa ni palabras de su familia. |
| `info` | sí | Ficha de **6 líneas**, en el orden de los rótulos de su tipo (abajo). Una idea por línea. |
| `prioridad` | sí | `A`, `B` o `C` (cuántas veces ha caído en los visus). |
| `comunidades` | no | Comunidades donde ha caído: `["Madrid", "La Rioja", ...]`. |
| `reino` | seres vivos | Reino (`Animalia`, `Plantae`, `Fungi`, `Protoctista`...). |
| `grupo` | según el tipo | **Seres vivos:** filo o clase (`Aves`, `Insecta`, `Angiospermas`...). **Rocas:** su origen (`ignea`, `sedimentaria` o `metamorfica`). |
| `orden` | no | Orden o familia (`Lepidoptera`, `Lamiaceae`...). |
| `cientifico` | seres vivos | Nombre científico completo (género con mayúscula y especie en minúscula). |

La colección agrupa por **reino › grupo › orden/familia** (en orden alfabético). Los tipos geológicos se agrupan
por su tipo y las rocas por su origen. En el inicio, el menú «¿De qué te examinas?» ofrece **Todo mezclado**,
**Solo prioridad A** y los **18 grupos del encargo** con su número de muestras (se pueden marcar varios); el
detalle reino › grupo › orden queda solo en La colección.

### De dónde sale `categoria`

No hay que escribirla: `herramientas/montar_deck.py` la pone en la tarjeta nueva. Si el fragmento trae
`categoria`, se respeta (se aceptan tildes y mayúsculas); si no, se deriva así:

| `tipo` o `grupo` | `categoria` |
| --- | --- |
| `mineral` / `roca` / `estructura-geologica` / `espacio` / `fosil` / `planta` / `hongo-liquen` | Minerales / Rocas / Estructuras y relieve / Espacio / Fósiles / Plantas / Hongos y líquenes |
| `histologia` o `ser-vivo` con reino `Bacteria`, `Protoctista`… (bacterias, cianobacterias, ciliados, virus) | Microorganismos |
| `histologia` de tejidos y órganos | Histología |
| `animal` con grupo `Insecta` | Insectos |
| `animal` con grupo `Arachnida`, `Crustacea`, `Malacostraca`, `Myriapoda`… | Otros artrópodos |
| `animal` con grupo `Mollusca`, `Bivalvia`, `Gastropoda`, `Cephalopoda`… | Moluscos |
| `animal` con grupo `Anthozoa`, `Polychaeta`, `Asteroidea`, `Porifera`… | Otros invertebrados |
| `animal` con grupo `Actinopterygii`, `Chondrichthyes`… | Peces |
| `animal` con grupo `Amphibia` / `Reptilia` / `Aves` / `Mammalia` | Anfibios / Reptiles / Aves / Mamíferos |

Si un animal trae un grupo que no está en la tabla, `montar_deck.py` se para con un aviso: se añade
`categoria` a mano en el fragmento (o se amplía `POR_GRUPO` en la herramienta). Todas las tarjetas de
`deck.js` tienen ya su `categoria`, puesta con esa regla; la app la lee tal cual y no la deduce.

### Las 6 líneas, según el tipo

- **fosil** (Colección de Paleontología): Grupo · Edad · Rasgos · Diferencias · Vida y ambiente · Interés.
- **mineral** (Colección de Mineralogía): Clase y fórmula · Cristales · Propiedades · Diferencias · Génesis · Usos y yacimientos.
- **roca** (Colección de Petrología): Tipo · Composición · Textura · Origen · Diferencias · Usos y afloramientos.
- **ser-vivo** (Colección de Biología, antiguo): Clasificación · Rasgos · Hábitat · Biología · Diferencias · Curiosidad.
- **estructura-geologica** (Colección de Geología): Tipo · Cómo se forma · Rasgos para reconocerla · Diferencias · Ejemplo en España · Interés.
- **espacio** (Colección de Astronomía): Tipo de objeto · Distancia y tamaño · Rasgos en la imagen · Diferencias · Origen y evolución · Curiosidad.
- **planta** (Colección de Botánica): Familia · Rasgos (hoja, flor, fruto) · Hábitat y distribución · Biología · Diferencias · Usos o curiosidad.
- **hongo-liquen** (Colección de Micología): Grupo · Rasgos · Hábitat · Biología · Diferencias · Comestible o tóxico, o interés.
- **animal** (Colección de Zoología): Clasificación · Rasgos · Hábitat · Biología · Diferencias · Curiosidad o protección.
- **histologia** (Colección de Histología): Tejido u órgano · Tinción y aumento · Rasgos que lo identifican · Diferencias · Función · Dónde se encuentra.

### Un ejemplo por cada tipo nuevo

**estructura-geologica** — `lotes/0001-0100/Estructuras.json`:

```json
[
  {
    "id": "pliegue-anticlinal",
    "tipo": "estructura-geologica",
    "imagenes": ["img/pliegue-anticlinal-1.webp", "img/pliegue-anticlinal-2.webp"],
    "nombre": "Pliegue anticlinal",
    "alternativas": ["Anticlinal"],
    "prioridad": "A",
    "comunidades": ["La Rioja"],
    "pistas": [
      "Los estratos, antes planos, ahora forman un arco; fíjate en la forma de la roca.",
      "En el centro aflora lo más antiguo; el buzamiento se aleja del eje. En el Pirineo abunda."
    ],
    "info": [
      "Estructura tectónica: pliegue en el que los materiales forman un arco convexo hacia arriba.",
      "Al comprimirse lateralmente, los estratos se doblan sin romperse (deformación dúctil).",
      "Estratos que se curvan hacia arriba; en el núcleo, los más antiguos; los flancos buzan al alejarse del eje.",
      "En el sinclinal el arco es cóncavo y el núcleo es el más moderno; en la falla, los bloques se desplazan.",
      "En España, pliegues alpinos del Pirineo y de la Cordillera Cantábrica; también en el Prebético."
    ]
  }
]
```

**espacio** — `lotes/0001-0100/Espacio.json`:

```json
[
  {
    "id": "nebulosa-orion",
    "tipo": "espacio",
    "imagenes": ["img/nebulosa-orion-1.webp", "img/nebulosa-orion-2.webp"],
    "nombre": "Nebulosa de Orión",
    "alternativas": ["Nebulosa de Orion", "M42"],
    "prioridad": "B",
    "comunidades": ["Madrid"],
    "pistas": [
      "Mancha difusa y luminosa en la espada de un cazador celeste, visible a simple vista.",
      "Vivero de estrellas a unos 1.300 años luz; en su centro brillan las jóvenes del Trapecio."
    ],
    "info": [
      "Nebulosa de emisión y reflexión: una región de formación de estrellas.",
      "A unos 1.344 años luz del Sol; mide unos 24 años luz de ancho.",
      "Mancha difusa con tonos rosados y azulados; en el centro, el cúmulo del Trapecio.",
      "No es un punto (estrella) ni un disco (planeta): es difusa, con brillo propio y reflejado.",
      "Nube de gas y polvo iluminada y esculpida por las estrellas jóvenes nacidas en ella.",
      "Se ve a simple vista en la espada de Orión; el Hubble fotografía en ella los «pilares» de gas."
    ]
  }
]
```

**planta** — `lotes/0001-0100/Plantas.json`:

```json
[
  {
    "id": "lavandula-stoechas",
    "tipo": "planta",
    "imagenes": ["img/lavandula-stoechas-1.webp", "img/lavandula-stoechas-2.webp"],
    "nombre": "Lavandula stoechas",
    "alternativas": ["Cantueso", "Lavanda estoecas"],
    "prioridad": "B",
    "comunidades": ["La Rioja", "Madrid"],
    "reino": "Plantae",
    "grupo": "Angiospermas",
    "orden": "Lamiaceae",
    "cientifico": "Lavandula stoechas",
    "pistas": [
      "Mata aromática de flores moradas en espiga, con un penacho de brácteas en la punta.",
      "Crece en matorrales secos del Mediterráneo; de ella se sacan aceite esencial y miel."
    ],
    "info": [
      "Lamiáceas (Lamiaceae), la familia de la lavanda y el romero.",
      "Mata o arbusto de hojas lineales y grisáceas; flores moradas en espiga, con brácteas estériles en penacho.",
      "Matorrales secos y soleados del Mediterráneo; común en casi toda la Península y las islas.",
      "Perenne y aromática; florece en primavera; sus aceites atraen a las abejas.",
      "El cantueso lleva el penacho de brácteas en la punta; la lavanda común (L. angustifolia) no.",
      "Aromática y medicinal (infusiones); da perfumes y mieles monoflorales."
    ]
  }
]
```

**hongo-liquen** — `lotes/0001-0100/Hongos.json`:

```json
[
  {
    "id": "xanthoria-parietina",
    "tipo": "hongo-liquen",
    "imagenes": ["img/xanthoria-parietina-1.webp", "img/xanthoria-parietina-2.webp"],
    "nombre": "Xanthoria parietina",
    "alternativas": ["Liquen de las paredes", "Liquen naranja"],
    "prioridad": "C",
    "comunidades": ["Madrid"],
    "reino": "Fungi",
    "grupo": "Ascomicetes",
    "orden": "Teloschistaceae",
    "cientifico": "Xanthoria parietina",
    "pistas": [
      "Costra anaranjada que crece sobre rocas y cortezas, sobre todo cerca del mar.",
      "Liquen foliáceo con lóbulos redondeados; el color lo da un pigmento, no una flor."
    ],
    "info": [
      "Liquen (asociación de un hongo ascomicete y un alga verde), no un hongo solo.",
      "Talo foliáceo, anaranjado vivo, pegado a rocas, muros y cortezas.",
      "Muy común en zonas costeras y soleadas, tolerante a la contaminación.",
      "El hongo aporta agua y sales y el alga fabrica alimento por fotosíntesis.",
      "Otras costras naranjas son más finas; la Xanthoria tiene lóbulos anchos y apretados.",
      "Bioindicador: abunda donde hay nitrógeno (excrementos de aves, contaminación)."
    ]
  }
]
```

**animal** — el ejemplo de arriba (`papilio-machaon`).

**histologia** — `lotes/0001-0100/Histologia.json`:

```json
[
  {
    "id": "sangre-extendido",
    "tipo": "histologia",
    "imagenes": ["img/sangre-extendido-1.webp", "img/sangre-extendido-2.webp"],
    "nombre": "Extendido de sangre",
    "alternativas": ["Frotis sanguíneo", "Sangre periférica"],
    "prioridad": "A",
    "comunidades": ["Castilla y León"],
    "reino": "Animalia",
    "grupo": "Tejido conectivo",
    "orden": "Sangre",
    "pistas": [
      "Células sueltas y dispersas sobre un fondo claro, con muchas manchas rosadas sin núcleo.",
      "Las más numerosas son discos sin núcleo; las menos, redondas y con núcleo azul oscuro."
    ],
    "info": [
      "Tejido conectivo líquido: la sangre.",
      "Tinción de Giemsa o Wright; aumento de unos 400x (40x del objetivo).",
      "Hematíes rosados y sin núcleo; leucocitos con núcleo violeta; plaquetas pequeñas y sueltas.",
      "El tejido epitelial forma capas juntas; aquí las células están sueltas en un líquido.",
      "Transporta oxígeno (hematíes), defiende (leucocitos) y coagula (plaquetas).",
      "En el interior de los vasos sanguíneos de todo el cuerpo."
    ]
  }
]
```

## 2. Las fotos y el crédito

- Las fotos van en `img/`, en **WebP**, de unos **800 px** de lado mayor y unos **80 KB** (nunca más de ~90 KB).
  Una muestra con varias fotos: `img/<id>-1.webp`, `img/<id>-2.webp`, `img/<id>-3.webp`; una sola: `img/<id>.webp`.
- **No se guardan los originales**: solo su enlace. La foto se consigue y se depura con `claude/visu-depurar-foto.md`
  y `herramientas/depurar_foto.py` (fuentes con licencia: Wikimedia Commons, iNaturalist CC0/CC BY, GBIF, NASA/ESA/ESO).
- El crédito va en `creditos.json`, con la **clave del fichero de la foto sin extensión** (así cada foto de una
  muestra puede llevar su propio autor). Si una foto no tiene clave propia, se usa el `id` de la muestra:

```json
{
  "papilio-machaon-1": {
    "autor": "Fyodor Pudovikov",
    "licencia": "CC BY",
    "enlace": "https://www.inaturalist.org/photos/280989662",
    "url": "https://www.inaturalist.org/photos/280989662"
  }
}
```

La app pinta «Foto: autor · licencia» con el autor enlazado a `enlace`. Si una foto no está en `creditos.json`,
la ficha no muestra crédito (y `validar_lote.py` lo marca como fallo).

## 3. Montar el lote en la app

```bash
# 1) Validar el lote (ids, fichas, pistas, fotos, créditos, prioridad y grupo)
python3 herramientas/validar_lote.py 0001-0100        # debe decir «RESULTADO: lote correcto»

# 2) Montar los fragmentos en deck.js (añade las nuevas al final, no toca las que ya están; idempotente)
python3 herramientas/montar_deck.py 0001-0100
# no hay «sin lote»: sin argumentos sale con el uso y no toca deck.js
```

`montar_deck.py` **no reordena** los ids ni toca las muestras que ya están: las nuevas se añaden al final, en
orden (lote, fichero, posición). Volver a lanzarlo no cambia nada si los ids ya están. A cada tarjeta nueva le
añade su `categoria` derivada del tipo y del grupo (ver arriba).

Tras montar, correr las pruebas de `claude/visu-pruebas.md` antes de publicar.

## 4. Seguir en otro chat

Con este documento y las herramientas basta: crear `lotes/<lote>/<grupo>.json` con las muestras (formato de
arriba), dejar las fotos en `img/` y sus créditos en `creditos.json`, pasar `validar_lote.py` y `montar_deck.py`,
y probar. Las 67 muestras que ya hay no se tocan.

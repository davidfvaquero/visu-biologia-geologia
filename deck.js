// Colección de VISU BIOLOGIA Y GEOLOGIA.
// Cada tarjeta:
//   id           clave fija para las estadísticas (no cambiarla una vez creada)
//   tipo         decide los rótulos de la ficha y la colección. Uno de:
//                fosil, mineral, roca, ser-vivo, estructura-geologica, espacio, planta, hongo-liquen, animal, histologia
//   categoria    uno de los 18 grupos del encargo (Minerales, Rocas, Estructuras y relieve, Espacio,
//                Fósiles, Plantas, Hongos y líquenes, Insectos, Otros artrópodos, Moluscos, Otros
//                invertebrados, Peces, Anfibios, Reptiles, Aves, Mamíferos, Histología, Microorganismos).
//                Es lo que ofrece el menú del inicio; el detalle reino › grupo › orden se queda en La colección.
//                Lo rellena herramientas/montar_deck.py (si falta, se deriva de tipo y grupo).
//   imagen       foto depurada en img/ (WebP); o varias con `imagenes: [..]` (sale una al azar en cada diapositiva)
//   nombre       respuesta principal; alternativas: otras respuestas válidas
//   pistas       2 pistas que el usuario puede pedir (cada una gasta un intento): la 1, general
//                (qué es y en qué fijarse); la 2, más concreta. Nunca el nombre ni una alternativa.
//   info         ficha de 6 líneas, en el orden de los rótulos de su tipo (ver claude/visu-formato-lote.md)
//   prioridad    (opcional) "A", "B" o "C" (cuántas veces ha caído en los visus)
//   comunidades  (opcional) lista de comunidades donde ha caído: ["Madrid", "La Rioja", ...]
//   reino        (opcional) reino, para seres vivos: "Animalia", "Plantae", "Fungi"...
//   grupo        (opcional) filo o clase para seres vivos ("Aves", "Arthropoda"...);
//                en las rocas, su origen: "ignea", "sedimentaria" o "metamorfica"
//   orden        (opcional) orden o familia, para seres vivos
//   cientifico   (opcional) nombre científico completo (género y especie), para seres vivos
window.DECK = {
  titulo: "Muestras de visu",
  tarjetas: [
    {
      id: "trilobites",
      tipo: "fosil",
      "categoria": "Fósiles",
      imagen: "img/trilobites.webp",
      nombre: "Trilobites",
      alternativas: ["Trilobite"],
      pistas: [
        "Fósil de un artrópodo marino del Paleozoico: fíjate en la cabeza, el tórax segmentado y la cola.",
        "Su cuerpo está dividido a lo largo en tres lóbulos y podía enrollarse; en España, Murero (Zaragoza)."
      ],
      info: [
        "Artrópodo marino de la clase Trilobita, hoy extinguida.",
        "Cámbrico a Pérmico (521–252 Ma); máximo desarrollo en el Cámbrico y el Ordovícico.",
        "Tres lóbulos a lo largo; céfalon, tórax segmentado y pigidio; ojos con lentes de calcita.",
        "Parece una cochinilla, pero solo él tiene el cuerpo dividido en tres lóbulos.",
        "Marino, casi siempre bentónico; mudaba el exoesqueleto y podía enrollarse.",
        "Fósil guía del Paleozoico; en España, Murero (Zaragoza, Cámbrico) y Montes de Toledo (Ordovícico)."
      ]
    },
    {
      id: "ammonites",
      tipo: "fosil",
      "categoria": "Fósiles",
      imagen: "img/ammonites.webp",
      nombre: "Ammonites",
      alternativas: ["Amonites", "Ammonite", "Amonite", "Ammonoideo", "Amonoideo"],
      pistas: [
        "Fósil de un molusco cefalópodo marino: concha enrollada en espiral plana, con costillas y tabicada por dentro.",
        "Fósil guía del Mesozoico, extinguido a la vez que los dinosaurios; sus tabiques dejan suturas plegadas."
      ],
      info: [
        "Molusco cefalópodo de la subclase Ammonoidea, hoy extinguida.",
        "Devónico a Cretácico (409–66 Ma); apogeo en el Jurásico y el Cretácico.",
        "Concha planispiral tabicada y con costillas; sutura goniatítica, ceratítica o ammonítica.",
        "El nautilo tiene sutura simple y sifón central; el gasterópodo, concha sin tabiques.",
        "Marino nectónico; flotaba gracias al gas de las cámaras, como el nautilo actual.",
        "Fósil guía del Mesozoico; marca el GSSP del Aaleniense en Fuentelsaz (Guadalajara)."
      ]
    },
    {
      id: "nummulites",
      tipo: "fosil",
      "categoria": "Fósiles",
      imagen: "img/nummulites.webp",
      nombre: "Nummulites",
      alternativas: ["Numulites", "Nummulite", "Numulite"],
      pistas: [
        "Fósil de un organismo unicelular gigante (foraminífero) con concha calcárea en forma de moneda o lenteja.",
        "Fósil guía del Eoceno: en sección, espiral de muchas vueltas. Forma las calizas de las pirámides de Guiza."
      ],
      info: [
        "Foraminífero (protista unicelular) bentónico y gigante, familia Nummulitidae.",
        "Paleoceno superior a Oligoceno; apogeo en el Eoceno.",
        "Concha calcárea de moneda o lenteja; en sección, espiral de muchas vueltas y cámaras.",
        "Alveolina es fusiforme; Orbitolina, cónica (Cretácico); el artejo de crinoide, con canal central.",
        "Bentónico de mares cálidos, someros y luminosos del Tetis; vivía con algas simbiontes.",
        "Fósil guía del Eoceno; calizas numulíticas en el Pirineo (Guara) y en las pirámides de Guiza."
      ]
    },
    {
      id: "belemnites",
      tipo: "fosil",
      "categoria": "Fósiles",
      imagen: "img/belemnites.webp",
      nombre: "Belemnites",
      alternativas: ["Belemnite", "Belemnita", "Belemnoideo"],
      pistas: [
        "Fósil de un cefalópodo pariente de calamares y sepias; suele quedar solo una pieza maciza con forma de bala.",
        "Esa pieza, el rostro, era de calcita y hacía de contrapeso; en sección tiene fibras radiales y anillos."
      ],
      info: [
        "Molusco cefalópodo coleoideo del orden Belemnitida, extinguido; pariente de calamares y sepias.",
        "Triásico superior a Cretácico (234–66 Ma); muy abundante en el Jurásico y el Cretácico.",
        "Suele quedar el rostro de calcita, en forma de bala; en sección, fibras radiales y anillos.",
        "El ortoceras también es recto, pero está tabicado y tiene sifón; el rostro es macizo.",
        "Nadador marino parecido al calamar, con diez brazos con ganchos; el rostro hacía de contrapeso.",
        "Fósil guía del Mesozoico; da nombre al patrón isotópico PDB; abunda en el Jurásico de Asturias."
      ]
    },
    {
      id: "graptolitos",
      tipo: "fosil",
      "categoria": "Fósiles",
      imagen: "img/graptolitos.webp",
      nombre: "Graptolitos",
      alternativas: ["Graptolito", "Graptolites", "Graptolite", "Graptoloideo"],
      pistas: [
        "Fósil de colonias marinas planctónicas del Paleozoico: ramitas finas con dientes de sierra sobre roca negra.",
        "Su nombre significa «escrito en la piedra»; fósil guía del Ordovícico y el Silúrico (pizarras de Almadén)."
      ],
      info: [
        "Hemicordados coloniales (pterobranquios); el actual Rhabdopleura es un graptolito vivo.",
        "Cámbrico medio a Carbonífero; los planctónicos (graptoloideos), del Ordovícico al Devónico inferior.",
        "Rabdosoma de ramas finas con tecas en diente de sierra; su nombre significa «escrito en la piedra».",
        "Las dendritas de manganeso se ramifican como helechos y no tienen tecas: son pseudofósiles.",
        "Colonias marinas filtradoras, casi todas planctónicas; se fosilizan en lodos negros sin oxígeno.",
        "Fósil guía del Ordovícico y Silúrico, con biozonas de menos de 1 Ma; pizarras de Almadén o el Pirineo."
      ]
    },
    {
      id: "micraster",
      tipo: "fosil",
      "categoria": "Fósiles",
      imagen: "img/micraster.webp",
      nombre: "Micraster",
      alternativas: [],
      pistas: [
        "Fósil de un erizo de mar irregular con forma de corazón: fíjate en los cuatro pétalos y el surco delantero.",
        "Del Cretácico superior; ejemplo clásico de evolución gradual en la creta inglesa y abundante en Navarra."
      ],
      info: [
        "Equinodermo: erizo de mar irregular (equinoideo espatangoide), un «erizo corazón».",
        "Cretácico superior a Paleoceno; muy abundante en el Coniaciense y el Santoniense.",
        "Caparazón acorazonado y bilateral; cuatro pétalos y un surco anterior que acaba en una escotadura.",
        "Los erizos regulares son redondos y pentarradiados; Echinocorys tiene forma de casco y no tiene surco.",
        "Vivía enterrado en fango calcáreo; el surco frontal llevaba agua con alimento hasta la boca.",
        "Ejemplo clásico de evolución gradual en la creta inglesa; abunda en el Cretácico superior de Navarra."
      ]
    },
    {
      id: "lepidodendron",
      tipo: "fosil",
      "categoria": "Fósiles",
      imagen: "img/lepidodendron.webp",
      nombre: "Lepidodendron",
      alternativas: ["Lepidodendro"],
      pistas: [
        "Fósil vegetal: corteza de un árbol gigante de los pantanos del Carbonífero, pariente de los licopodios.",
        "Cicatrices de hojas rómbicas en espiral, como piel de serpiente; Sigillaria las tiene hexagonales y en filas."
      ],
      info: [
        "Licófito arborescente (orden Lepidodendrales), pariente gigante de los licopodios e Isoetes actuales.",
        "Carbonífero (359–299 Ma), sobre todo el superior; en algunas regiones llegó al Pérmico.",
        "Corteza con cojinetes foliares rómbicos, más altos que anchos y en espiral: «piel de serpiente».",
        "Sigillaria tiene cicatrices hexagonales en filas verticales; Calamites, costillas con nudos.",
        "Árbol de hasta 40 m de los pantanos tropicales; raíces Stigmaria y esporas en conos.",
        "Formó gran parte de la hulla del Carbonífero; en España, cuencas hulleras de Asturias y León."
      ]
    },
    {
      id: "pizarra",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/pizarra.webp",
      nombre: "Pizarra",
      alternativas: ["Pizarras"],
      pistas: [
        "Roca metamórfica de grado bajo, de grano muy fino, oscura y mate: fíjate en cómo se separa en lajas.",
        "Viene de lutitas y se usa en tejados; España es el primer productor mundial (Valdeorras, La Cabrera)."
      ],
      info: [
        "Roca metamórfica foliada de grado bajo.",
        "Sericita, clorita y cuarzo; la materia carbonosa la oscurece y puede llevar pirita.",
        "Grano muy fino y mate; se parte en lajas planas y finas (pizarrosidad).",
        "Metamorfismo regional de bajo grado de lutitas, con presión dirigida durante una orogenia.",
        "La lutita es más blanda y terrosa; la filita tiene brillo satinado, y el esquisto, micas visibles.",
        "Tejados y solados; España es el primer productor mundial (Valdeorras, Ourense; La Cabrera, León)."
      ]
    },
    {
      id: "heteraster",
      tipo: "fosil",
      "categoria": "Fósiles",
      imagen: "img/heteraster.webp",
      nombre: "Heteraster",
      alternativas: [],
      pistas: [
        "Fósil de un erizo de mar irregular y acorazonado del Cretácico inferior: fíjate en el ambulacro delantero.",
        "Sus poros frontales alternan cortos y largos; abunda en el Maestrazgo (Morella), donde lo llaman «corets»."
      ],
      info: [
        "Equinodermo: erizo de mar irregular espatangoide (familia Toxasteridae), ya extinguido.",
        "Cretácico inferior: del Hauteriviense al Cenomaniense inicial; máximo en el Aptiense–Albiense.",
        "Caparazón acorazonado; ambulacro frontal con poros cortos y largos alternos, único entre espatangoides.",
        "Toxaster, su antecesor, tiene un solo tipo de poros frontales; Micraster es del Cretácico superior.",
        "Vivía enterrado en fondos someros y cálidos; comía sedimento y los poros largos servían para respirar.",
        "Abundantísimo en el Barremiense–Aptiense del Maestrazgo (Morella, Castellón), donde lo llaman «corets»."
      ]
    },
    {
      id: "marmol",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/marmol.webp",
      nombre: "Mármol",
      alternativas: ["Mármoles"],
      pistas: [
        "Roca metamórfica no foliada, de aspecto sacaroideo (como un terrón de azúcar), con vetas de colores.",
        "Calcita recristalizada: hace efervescencia con HCl y la raya una navaja. En España, Macael (Almería)."
      ],
      info: [
        "Roca metamórfica no foliada; en el comercio, «mármol» es también cualquier caliza que se pule.",
        "Calcita (a veces dolomita); las impurezas (grafito, micas, óxidos) le dan vetas y colores.",
        "Granoblástica sacaroidea, como un terrón de azúcar: cristales entrelazados y sin orientación.",
        "Recristalización de calizas o dolomías por metamorfismo regional o de contacto; borra los fósiles.",
        "Hace efervescencia con HCl y lo raya una navaja (la cuarcita, no); la caliza es mate y puede tener fósiles.",
        "Escultura y ornamentación; en España, Macael (sierra de los Filabres, Almería): Patio de los Leones."
      ]
    },
    {
      id: "caliza-fosilifera",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/caliza-fosilifera.webp",
      nombre: "Caliza fosilífera",
      alternativas: ["Calizas fosilíferas", "Caliza bioclástica", "Caliza organógena", "Caliza con gasterópodos", "Caliza de gasterópodos"],
      pistas: [
        "Roca sedimentaria carbonatada: fíjate en los restos de conchas que se ven a simple vista.",
        "Hace efervescencia con HCl y gran parte son conchas (aquí, caracoles); el Crema Marfil de Pinoso es de este tipo."
      ],
      info: [
        "Roca sedimentaria carbonatada organógena: buena parte son restos de seres vivos.",
        "Calcita: bioclastos (conchas, esqueletos) en matriz de micrita o unidos por cemento de esparita.",
        "Bioclástica, con fósiles a simple vista (aquí, gasterópodos); según Folk, biomicrita o bioesparita.",
        "Acumulación de conchas en mares someros o lagos; después, compactación y cementación (diagénesis).",
        "Hace efervescencia con HCl (la dolomía, no); si casi todo son conchas, se llama lumaquela.",
        "Construcción, cal y cemento; el «mármol» Crema Marfil (Pinoso, Alicante) es una caliza fosilífera."
      ]
    },
    {
      id: "marga",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/marga.webp",
      nombre: "Marga",
      alternativas: ["Margas"],
      pistas: [
        "Roca sedimentaria de grano muy fino, terrosa y mate, a medio camino entre dos rocas muy comunes.",
        "Entre un 35 y un 65 % de carbonato, y el resto, arcilla: hace efervescencia con HCl y deja barro."
      ],
      info: [
        "Roca sedimentaria mixta, de transición entre las calizas y las arcillas.",
        "Calcita y minerales de la arcilla: entre un 35 y un 65 % de carbonato cálcico.",
        "Grano muy fino, terrosa y mate; poco compacta, se deshace en agua y se vuelve plástica.",
        "Decantación de lodos calcáreos y arcillosos en mares o lagos tranquilos.",
        "Hace efervescencia con HCl y deja barro; la caliza no deja residuo y la arcilla apenas reacciona.",
        "Cemento, ladrillos y cerámica; en España, las margas azules del Guadalquivir (Mioceno–Plioceno)."
      ]
    },
    {
      id: "brecha",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/brecha.webp",
      nombre: "Brecha",
      alternativas: ["Brechas"],
      pistas: [
        "Roca sedimentaria detrítica de grano grueso: fíjate en la forma de los cantos.",
        "Cantos angulosos, de aristas vivas, porque viajaron poco; si fueran redondeados, sería un conglomerado."
      ],
      info: [
        "Roca sedimentaria detrítica de grano grueso (rudita): fragmentos de más de 2 mm.",
        "Cantos de una sola roca (monogénica) o de varias (poligénica), unidos por matriz fina y cemento.",
        "Clástica: cantos angulosos, de aristas vivas, y mal clasificados (de tamaños muy distintos).",
        "Poco transporte: derrubios al pie de escarpes, brechas de falla (tectónicas) o de colapso kárstico.",
        "El conglomerado (pudinga) tiene los cantos redondeados, señal de mucho más transporte.",
        "Roca ornamental: el «mármol» Marrón Imperial (Yecla y Jumilla, Murcia) es una dolomía brechoide."
      ]
    },
    {
      id: "antracita",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/antracita.webp",
      nombre: "Antracita",
      alternativas: ["Antracitas"],
      pistas: [
        "Roca organógena negra formada a partir de restos vegetales: un combustible fósil.",
        "El carbón de mayor rango (86–97 % de C): brillo semimetálico y no mancha los dedos, a diferencia de la hulla."
      ],
      info: [
        "Carbón mineral de mayor rango: roca organógena en el límite con el metamorfismo de bajo grado.",
        "Entre un 86 y un 97 % de carbono y muy pocas materias volátiles; procede de restos vegetales.",
        "Negra, dura y compacta, con brillo semimetálico; no mancha los dedos al frotarla.",
        "Carbonificación de vegetales enterrados en pantanos: turba → lignito → hulla → antracita.",
        "La hulla (75–80 % de C) tiene brillo mate o graso y mancha los dedos; el lignito es pardo y blando.",
        "Combustible de mucho calor y poco humo; en España se extrajo en León (El Bierzo) y Palencia hasta 2018."
      ]
    },
    {
      id: "pumita",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/pumita.webp",
      nombre: "Pumita",
      alternativas: ["Pumitas", "Piedra pómez", "Pómez", "Pumicita"],
      pistas: [
        "Roca volcánica vítrea y muy porosa, formada en erupciones explosivas.",
        "Tiene más huecos que roca y flota en el agua; se usa como abrasivo. En España, la de Granadilla (Tenerife)."
      ],
      info: [
        "Roca volcánica (ígnea extrusiva) vítrea; también se considera un piroclasto.",
        "Vidrio volcánico rico en sílice: suele tener composición de riolita o dacita.",
        "Vítrea y muy vesicular, con más huecos que roca; tan ligera que flota en el agua.",
        "Espuma de magma rico en gases que se enfría de golpe en erupciones explosivas.",
        "La escoria basáltica es más densa, con poros mayores y redondeados, y se hunde; la obsidiana no tiene poros.",
        "Abrasivo, hormigón ligero y puzolana para cemento; en España, la pómez de Granadilla (Tenerife)."
      ]
    },
    {
      id: "sienita",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/sienita.webp",
      nombre: "Sienita",
      alternativas: ["Sienitas"],
      pistas: [
        "Roca plutónica de grano grueso, con todos los cristales visibles: fíjate en el feldespato rosado.",
        "Parece un granito, pero casi no tiene cuarzo (menos del 5 %): domina el feldespato potásico (ortosa)."
      ],
      info: [
        "Roca plutónica intermedia; su nombre viene de Siene (Asuán), aunque la piedra de allí es un granito.",
        "Feldespato potásico (ortosa) dominante, poca plagioclasa, anfíbol o biotita y casi nada de cuarzo (<5 %).",
        "Fanerítica (granuda) y holocristalina, de grano medio a grueso: se ven todos los cristales.",
        "Cristalización lenta de un magma en profundidad, a menudo dentro de un magmatismo alcalino.",
        "El granito tiene mucho cuarzo (más del 20 %); la diorita lleva plagioclasa en vez de ortosa.",
        "Roca ornamental; en España, sienitas y cuarzosienitas del complejo de Barcarrota (Badajoz)."
      ]
    },
    {
      id: "yeso",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/yeso.webp",
      nombre: "Yeso",
      alternativas: ["Yesos", "Aljez", "Algez", "Yeso sacaroideo", "Roca de yeso"],
      pistas: [
        "Roca sedimentaria química (evaporita), blanca y de aspecto sacaroideo.",
        "Se raya con la uña (dureza 2) y no hace efervescencia con HCl; con ella se fabrica la escayola."
      ],
      info: [
        "Roca sedimentaria química (evaporita), formada casi solo por el mineral yeso.",
        "Sulfato cálcico dihidratado (CaSO₄·2H₂O), del sistema monoclínico.",
        "Cristalina; esta es sacaroidea, pero también hay yeso alabastrino, fibroso y selenítico.",
        "Precipita al evaporarse aguas ricas en sulfato en mares someros o lagos de clima árido.",
        "Se raya con la uña (dureza 2) y no hace efervescencia con HCl, a diferencia de la caliza y el mármol.",
        "Escayola, placas y retardante del cemento; España es el primer productor europeo (Sorbas, Almería)."
      ]
    },
    {
      id: "arenisca",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/arenisca.webp",
      nombre: "Arenisca",
      alternativas: ["Areniscas", "Arenita", "Psamita", "Arenisca roja"],
      pistas: [
        "Roca sedimentaria detrítica de grano medio, áspera al tacto, con los granos visibles a simple vista.",
        "Granos del tamaño de la arena unidos por un cemento; el rojo lo dan películas de hematites (rodeno)."
      ],
      info: [
        "Roca sedimentaria detrítica (arenita): granos de tamaño arena, entre 1/16 y 2 mm.",
        "Granos de cuarzo, feldespato o fragmentos de roca, con cemento silíceo, calcáreo o ferruginoso.",
        "Clástica: granos visibles y ásperos al tacto; el color rojo lo dan películas de hematites.",
        "Arenas de ríos, playas, deltas o dunas, compactadas y cementadas durante la diagénesis.",
        "Arcosa: más del 25 % de feldespato; grauvaca: mucha matriz arcillosa; la cuarcita rompe atravesando los granos.",
        "Sillería y piedras de afilar; en España, el rodeno (Buntsandstein, Triásico) de la sierra de Albarracín."
      ]
    },
    {
      id: "cuarcita",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/cuarcita.webp",
      nombre: "Cuarcita",
      alternativas: ["Cuarcitas", "Metacuarcita"],
      pistas: [
        "Roca metamórfica no foliada, dura y de brillo vítreo, formada casi solo por un mineral.",
        "Raya el vidrio y no hace efervescencia con HCl; viene de areniscas de cuarzo recristalizadas."
      ],
      info: [
        "Roca metamórfica no foliada; también se llama cuarcita a areniscas de cuarzo muy cementadas (ortocuarcitas).",
        "Casi solo cuarzo; puede llevar algo de moscovita, feldespato u óxidos de hierro, que la tiñen.",
        "Granoblástica sacaroidea, de brillo vítreo; la fractura atraviesa los granos y deja bordes cortantes.",
        "Metamorfismo regional o de contacto de areniscas ricas en cuarzo, que recristalizan.",
        "Raya el vidrio y no hace efervescencia con HCl (el mármol, sí); la arenisca rompe entre los granos.",
        "Forma crestas: en España, la Cuarcita Armoricana (Ordovícico) de Villuercas y Montes de Toledo, con Cruziana."
      ]
    },
    {
      id: "gneis",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/gneis.webp",
      nombre: "Gneis",
      alternativas: ["Gneises", "Neis", "Gneiss", "Gneis bandeado"],
      pistas: [
        "Roca metamórfica foliada de grado medio a alto: fíjate en las bandas claras y oscuras.",
        "Tiene los minerales del granito (cuarzo, feldespato, micas) en bandas; un ejemplo es el «Ollo de Sapo»."
      ],
      info: [
        "Roca metamórfica foliada de grado medio a alto.",
        "Cuarzo y feldespatos, como el granito, con biotita o moscovita; a veces anfíbol, granate o sillimanita.",
        "Grano medio a grueso, en bandas claras (cuarzo y feldespato) y oscuras (biotita); el glandular tiene «ojos» de feldespato.",
        "Metamorfismo regional de grado medio-alto de granitos (ortogneis) o de rocas sedimentarias, sobre todo pelíticas (paragneis).",
        "El granito no tiene bandas; el esquisto, más rico en micas, se parte en lajas de menos de 1 cm, y el gneis, en trozos mayores.",
        "Mampostería y roca ornamental; en España, gneis glandular «Ollo de Sapo» (del Cantábrico a Guadalajara) y de Guadarrama."
      ]
    },
    {
      id: "gabro",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/gabro.webp",
      nombre: "Gabro",
      alternativas: ["Gabros", "Gabbro"],
      pistas: [
        "Roca plutónica básica, oscura y de grano medio a grueso: fíjate en los cristales claros de plagioclasa.",
        "Tiene la composición del basalto, pero con cristales visibles; forma la parte baja de la corteza oceánica."
      ],
      info: [
        "Roca plutónica básica (máfica); su nombre viene de Gabbro, un pueblo de la Toscana.",
        "Plagioclasa cálcica (labradorita o bytownita) y piroxeno (augita); a veces olivino u hornblenda; casi nada de cuarzo (<5 %).",
        "Fanerítica (granuda) y holocristalina, de grano medio a grueso; oscura, con los cristales claros de plagioclasa.",
        "Cristalización lenta y en profundidad de un magma basáltico; forma la parte baja de la corteza oceánica.",
        "Equivale al basalto (grano fino) y a la dolerita (grano medio, en diques); la diorita es más clara y el granito tiene cuarzo.",
        "Roca ornamental vendida como «granito negro»; en España, ofiolita del Careón (Galicia) y mina de níquel de Aguablanca (Badajoz)."
      ]
    },
    {
      id: "granito",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/granito.webp",
      nombre: "Granito",
      alternativas: ["Granitos"],
      pistas: [
        "Roca plutónica ácida de grano grueso: se ven cristales grises, blancos o rosados y negros.",
        "Cuarzo, feldespato y mica; es la piedra de El Escorial y abunda en el Sistema Central y Galicia."
      ],
      info: [
        "Roca plutónica ácida (félsica); su nombre viene del latín granum, «grano», por su aspecto granudo.",
        "Cuarzo (20–60 %), feldespato potásico (ortosa o microclina) y plagioclasa, con biotita y a veces moscovita (granito de dos micas).",
        "Fanerítica (granuda) y holocristalina, de grano medio a grueso; a veces porfídica, con megacristales de feldespato.",
        "Cristalización lenta y en profundidad de un magma ácido, a menudo por fusión de la corteza en una orogenia; forma batolitos.",
        "La riolita es su equivalente volcánico; la sienita casi no tiene cuarzo, y el gneis tiene los minerales en bandas.",
        "Sillería y roca ornamental (El Escorial, con granito de Guadarrama); en España, Sistema Central y Galicia (Rosa Porriño)."
      ]
    },
    {
      id: "peridotita",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/peridotita.webp",
      nombre: "Peridotita",
      alternativas: ["Peridotitas", "Peridotita con granate", "Peridotita granatífera"],
      pistas: [
        "Roca ultrabásica muy densa y de grano grueso: es la roca principal del manto superior.",
        "Más del 40 % de olivino verde, a veces con granate; en España aflora en Ronda y Sierra Bermeja (Málaga)."
      ],
      info: [
        "Roca ultrabásica (ultramáfica), la principal del manto superior; su nombre viene del peridoto, el olivino de joyería.",
        "Más del 40 % de olivino, con piroxenos (lherzolita, harzburgita); a veces espinela o granate; casi sin feldespato ni cuarzo.",
        "Fanerítica y holocristalina, de grano grueso y muy densa; verde oscura o negra, y parda o rojiza por fuera si se altera.",
        "Viene del manto: sube en macizos por la tectónica o como xenolitos en basaltos; también se forma acumulando olivino en cámaras magmáticas.",
        "El gabro lleva plagioclasa (motas claras); la serpentinita, su alteración con agua, es verde, suave y de brillo céreo.",
        "Cromo (cromita) y olivino refractario; en España, Ronda y Sierra Bermeja (Málaga), el mayor afloramiento de manto subcontinental del mundo."
      ]
    },
    {
      id: "diorita",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/diorita.webp",
      nombre: "Diorita",
      alternativas: ["Dioritas"],
      pistas: [
        "Roca plutónica intermedia de grano medio, moteada en blanco y negro («sal y pimienta»).",
        "Plagioclasa blanca y hornblenda negra, casi sin cuarzo; es el equivalente plutónico de la andesita."
      ],
      info: [
        "Roca plutónica intermedia (52–63 % de sílice); su equivalente volcánico es la andesita.",
        "Plagioclasa intermedia (andesina, An < 50) y hornblenda, con algo de biotita o piroxeno; cuarzo < 5 % (con más, cuarzodiorita).",
        "Fanerítica (granuda) y holocristalina, de grano medio; moteada en blanco y negro («sal y pimienta»).",
        "Cristalización lenta y en profundidad de un magma intermedio, típico de zonas de subducción y márgenes continentales.",
        "El gabro es más oscuro, con plagioclasa cálcica gris y piroxeno; el granito tiene cuarzo y feldespato potásico, a menudo rosado.",
        "Roca ornamental (estatuas de Gudea, Mesopotamia); en España, plutones variscos de Ossa-Morena, como Santa Olalla del Cala (Huelva)."
      ]
    },
    {
      id: "basalto",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/basalto.webp",
      nombre: "Basalto",
      alternativas: ["Basaltos", "Basalto olivínico"],
      pistas: [
        "Roca volcánica básica, negra y de grano muy fino: la más común del planeta.",
        "Forma casi toda la corteza oceánica; los granos verdes son olivino. Columnas en Castellfollit de la Roca."
      ],
      info: [
        "Roca volcánica básica (máfica), la más común del planeta: forma casi toda la corteza oceánica.",
        "Plagioclasa cálcica y piroxeno (augita), a menudo con olivino verde y magnetita; 45–52 % de sílice y casi nunca cuarzo.",
        "Afanítica (grano muy fino), negra o gris oscura; a veces porfídica (olivino), vesicular o amigdaloide; disyunción columnar.",
        "Enfriamiento rápido en superficie de una lava basáltica muy fluida: dorsales (lavas almohadilladas), puntos calientes y rifts.",
        "El gabro tiene la misma composición pero cristales visibles; la andesita es más gris y clara, y la escoria está llena de huecos.",
        "Áridos, balasto, adoquines y lana de roca; en España, Canarias, Campo de Calatrava y La Garrotxa (columnas de Castellfollit de la Roca)."
      ]
    },
    {
      id: "andesita",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/andesita.webp",
      nombre: "Andesita",
      alternativas: ["Andesitas", "Andesita anfibólica", "Andesita de hornblenda"],
      pistas: [
        "Roca volcánica intermedia y porfídica: cristales oscuros y alargados en una pasta clara de grano fino.",
        "Típica de los volcanes de las zonas de subducción; su equivalente plutónico es la diorita. Cabo de Gata."
      ],
      info: [
        "Roca volcánica (ígnea extrusiva) intermedia; su nombre viene de los Andes, donde abunda.",
        "Plagioclasa intermedia (andesina) con piroxeno u hornblenda, a veces biotita; menos del 20 % de cuarzo.",
        "Porfídica: fenocristales de plagioclasa y de anfíbol o piroxeno oscuros en una pasta de grano fino; gris, parda o rojiza.",
        "Enfriamiento rápido en superficie de un magma intermedio; típica de los volcanes de las zonas de subducción (Andes, arcos de islas).",
        "Su equivalente plutónico es la diorita; el basalto es más oscuro, y la dacita y la riolita tienen más cuarzo.",
        "Mampostería y firmes de carreteras; en España, domos y coladas del volcanismo mioceno de Cabo de Gata (Almería)."
      ]
    },
    {
      id: "riolita",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/riolita.webp",
      nombre: "Riolita",
      alternativas: ["Riolitas", "Liparita"],
      pistas: [
        "Roca volcánica ácida, clara (gris rosada) y de grano fino.",
        "Es el equivalente volcánico del granito, con más del 70 % de sílice; en España, Cabo de Gata y Huelva."
      ],
      info: [
        "Roca volcánica ácida (félsica), el equivalente volcánico del granito; del griego rhyax, «arroyo».",
        "Fenocristales de cuarzo y feldespato alcalino (sanidina), con algo de plagioclasa sódica y biotita; más del 70 % de sílice.",
        "Afanítica o porfídica, clara (blanca, gris o rosada), a menudo fluidal (en bandas); sus formas vítreas son la obsidiana y la pumita.",
        "Enfriamiento rápido de un magma ácido, muy viscoso y rico en gases: forma domos y coladas cortas o erupciones explosivas (ignimbritas).",
        "El granito tiene la misma composición pero cristales visibles; la andesita es más gris y oscura, y la traquita casi no tiene cuarzo.",
        "Áridos y empedrados; en España, Cabo de Gata (Almería) y la Faja Pirítica de Huelva, donde aloja los sulfuros masivos de Riotinto."
      ]
    },
    {
      id: "obsidiana",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/obsidiana.webp",
      nombre: "Obsidiana",
      alternativas: ["Obsidianas"],
      pistas: [
        "Roca volcánica sin cristales: negra, brillante como el vidrio y con fractura concoide.",
        "Es vidrio volcánico de bordes cortantes; los guanches hacían con ella cuchillos (tabonas) en el Teide."
      ],
      info: [
        "Roca volcánica vítrea: vidrio natural sin cristales (mineraloide); según Plinio, debe su nombre al romano Obsidio.",
        "Vidrio rico en sílice (70 % o más de SiO₂), casi siempre de composición riolítica; la del Teide es fonolítica.",
        "Vítrea, sin cristales visibles; negra y brillante, translúcida en lajas finas y con fractura concoide de bordes cortantes.",
        "Enfriamiento muy rápido de una lava ácida y viscosa: la viscosidad impide que se formen cristales; suele ir con la pumita.",
        "La pumita es el mismo vidrio lleno de vesículas; la antracita pesa menos y tiene brillo semimetálico; el basalto es mate.",
        "Herramientas prehistóricas, espejos y hoy bisturís; en España, Tenerife: las tabonas de los guanches (Las Cañadas del Teide)."
      ]
    },
    {
      id: "pegmatita",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/pegmatita.webp",
      nombre: "Pegmatita",
      alternativas: ["Pegmatitas", "Pegmatita granítica"],
      pistas: [
        "Roca ígnea filoniana con cristales gigantes, de más de 1 cm y a veces de metros.",
        "Composición de granito, pero en cristales enormes y a veces con turmalina o berilo; forma diques."
      ],
      info: [
        "Roca ígnea filoniana de grano muy grueso (cristales de más de 1 cm, a veces de metros); casi siempre de composición granítica.",
        "Cuarzo, feldespato potásico y plagioclasa sódica, con moscovita o biotita; a menudo turmalina, berilo, granate o minerales de litio.",
        "Pegmatítica: cristales gigantes y de tamaño irregular; a veces gráfica (cuarzo incluido en el feldespato) y zonada, con núcleo de cuarzo.",
        "Cristaliza de los últimos fundidos de un magma granítico, ricos en agua y elementos raros; forma diques y bolsadas junto al granito.",
        "El granito tiene cristales de pocos milímetros y de tamaño parecido; la aplita, del mismo origen, es de grano fino y aspecto azucarado.",
        "Feldespato y cuarzo para cerámica y vidrio, litio, estaño, tantalio y gemas; en España, La Fregeneda (Salamanca) y Lalín (Pontevedra)."
      ]
    },
    {
      id: "fonolita",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/fonolita.webp",
      nombre: "Fonolita",
      alternativas: ["Fonolitas"],
      pistas: [
        "Roca volcánica alcalina, oscura y porfídica: fíjate en los grandes cristales tabulares claros.",
        "Sin cuarzo y con feldespatoides (nefelina); se parte en lajas que suenan al golpearlas. Abunda en el Teide."
      ],
      info: [
        "Roca volcánica alcalina y subsaturada en sílice, equivalente de la sienita nefelínica; del griego phoné, «sonido».",
        "Feldespato alcalino (sanidina) y feldespatoides (nefelina, leucita o haüyna), con piroxeno o anfíbol sódicos; nunca cuarzo.",
        "Afanítica o porfídica, con fenocristales de sanidina; gris, verdosa o negra si es vítrea; se parte en lajas que suenan al golpearlas.",
        "Diferenciación de magmas alcalinos en islas oceánicas y rifts; muy viscosa, forma domos y coladas gruesas de poco recorrido.",
        "La traquita no tiene feldespatoides y suele ser más clara; la andesita porfídica tiene fenocristales de plagioclasa (con estrías).",
        "Piedra de construcción y áridos; en España, sobre todo en Canarias: Teide (Lavas Negras, Montaña Blanca) y coladas de Gran Canaria."
      ]
    },
    {
      id: "cruziana",
      tipo: "fosil",
      "categoria": "Fósiles",
      imagen: "img/cruziana.webp",
      nombre: "Cruziana",
      alternativas: ["Cruzianas", "Bilobites", "Pista de trilobites", "Huella de trilobites", "Rastro de trilobites"],
      pistas: [
        "Icnofósil: no es el animal, sino la huella que dejó al moverse por un fondo de arena.",
        "Pista de dos lóbulos con estrías en espiga de un artrópodo paleozoico; típica de la Cuarcita Armoricana."
      ],
      info: [
        "Icnofósil (la huella, no el animal), atribuido sobre todo a trilobites; d'Orbigny (1842) lo dedicó al mariscal boliviano Santa Cruz.",
        "Paleozoico, sobre todo Cámbrico y Ordovícico; tras la extinción de los trilobites (Pérmico) la hicieron otros artrópodos.",
        "Cordón alargado de dos lóbulos con estrías oblicuas en espiga, marcadas por las patas; suele verse en relieve en la base de los estratos.",
        "Rusophycus, la huella de reposo, es corta, casi tan ancha como larga; otras pistas, como Planolites, son lisas y sin dos lóbulos.",
        "Marino somero, en fondos de arena; registra cómo el trilobites removía el sedimento buscando alimento.",
        "Fósil guía del Ordovícico inferior (Cuarcita Armoricana); en España, Geoparque Villuercas-Ibores-Jara (Cáceres) y Cabañeros."
      ]
    },
    {
      id: "perisphinctes",
      tipo: "fosil",
      "categoria": "Fósiles",
      imagen: "img/perisphinctes.webp",
      nombre: "Perisphinctes",
      alternativas: ["Perisphintes", "Perisfinctes", "Perisfintes"],
      pistas: [
        "Es un género concreto de ammonites, del Jurásico Superior: concha evoluta, de ombligo ancho.",
        "Costillas finas que se bifurcan o trifurcan y cruzan el vientre, sin quilla; fósil guía del Oxfordiense."
      ],
      info: [
        "Cefalópodo ammonoideo (orden Ammonitida, familia Perisphinctidae), hoy extinguido.",
        "Jurásico Superior; sobre todo Oxfordiense (hace unos 160 Ma).",
        "Concha planispiral evoluta, de ombligo ancho, con costillas radiales finas que se bifurcan o trifurcan hacia el borde.",
        "Sin quilla: las costillas cruzan el vientre, a diferencia de Hildoceras o Arietites; el Nautilus es liso e involuto.",
        "Nadador marino de plataforma; regulaba la flotación con las cámaras de gas de la concha.",
        "Fósil guía del Oxfordiense; en España, abundante en la Cordillera Ibérica (Ricla y Tosos, Zaragoza)."
      ]
    },
    {
      id: "limonita",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/limonita.webp",
      nombre: "Limonita",
      alternativas: ["Limonitas"],
      pistas: [
        "Mineraloide de hierro sin cristales (oxihidróxidos): masas terrosas de color amarillo a pardo.",
        "Da raya pardo amarillenta (el hematites, rojiza); se forma al oxidarse la pirita y se usa como ocre."
      ],
      info: [
        "Óxidos e hidróxidos: FeO(OH)·nH₂O, mezcla de oxihidróxidos de hierro (sobre todo goethita); es un mineraloide.",
        "Amorfa, sin cristales: masas terrosas, costras, concreciones botroidales o estalactíticas y pseudomorfos de pirita.",
        "Amarilla a pardo oscura; raya pardo amarillenta; brillo terroso o sedoso; dureza 4–5,5; densidad 2,7–4,3.",
        "El hematites da raya rojiza y la magnetita, raya negra y atrae al imán; la limonita, raya pardo amarillenta.",
        "Oxidación e hidratación superficial de minerales de hierro (pirita, siderita): monteras de hierro (gossan) y pantanos.",
        "Mena de hierro pobre y pigmento (ocre); en España, la montera de hierro (gossan) de Riotinto (Huelva)."
      ]
    },
    {
      id: "bauxita",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/bauxita.webp?v=2",
      nombre: "Bauxita",
      alternativas: ["Bauxitas"],
      pistas: [
        "Roca sedimentaria residual, ligera, terrosa o con granos redondeados; su color depende del hierro.",
        "Se forma por meteorización intensa en clima tropical; es la principal mena de aluminio."
      ],
      info: [
        "Roca sedimentaria residual; su nombre viene de Les Baux, en Provenza (Francia), donde se describió en 1821.",
        "Hidróxidos de aluminio (gibbsita, boehmita, diásporo) con óxidos de hierro, caolinita y anatasa; más del 40 % de Al₂O₃.",
        "Pisolítica (granos redondeados), terrosa o nodular; ligera (densidad 2,3–2,7); blanca, gris o roja según el hierro.",
        "Meteorización química intensa, en clima tropical húmedo, de rocas con aluminio: bauxitas lateríticas y kársticas.",
        "La laterita es parecida pero más rica en hierro; la limonita pesa más y da raya pardo amarillenta.",
        "Principal mena de aluminio (alúmina) y fuente de galio; en España, bauxitas kársticas del Cretácico de Teruel (Fuentespalda)."
      ]
    },
    {
      id: "aragonito",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/aragonito.webp",
      nombre: "Aragonito",
      alternativas: ["Aragonita", "Aragonitos"],
      pistas: [
        "Mineral de la clase de los carbonatos, de brillo vítreo, que hace efervescencia con HCl.",
        "Polimorfo rómbico de la calcita, sin su exfoliación; forma maclas que parecen prismas hexagonales."
      ],
      info: [
        "Carbonatos: CaCO₃, polimorfo de la calcita; su nombre viene de Molina de Aragón (Guadalajara).",
        "Rómbico; maclas cíclicas en prismas pseudohexagonales; también acicular, fibroso o coraloide (flos ferri).",
        "Incoloro, blanco, gris, pardo o violeta; brillo vítreo; dureza 3,5–4; densidad 2,9; efervesce con HCl.",
        "La calcita, de igual fórmula, es más blanda (3), menos densa y tiene exfoliación romboédrica perfecta.",
        "En arcillas y yesos del Keuper (Triásico), espeleotemas y fuentes termales, y en conchas, perlas y corales.",
        "Coleccionismo; en España, maclas de Molina de Aragón (Guadalajara), localidad tipo, y de Minglanilla (Cuenca)."
      ]
    },
    {
      id: "pirita",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/pirita.webp",
      nombre: "Pirita",
      alternativas: ["Piritas"],
      pistas: [
        "Mineral de la clase de los sulfuros, de brillo metálico y color amarillo latón.",
        "Cubos de caras estriadas que rayan el vidrio, con raya negra verdosa; famosos los de Navajún (La Rioja)."
      ],
      info: [
        "Sulfuros: FeS₂ (disulfuro de hierro); del griego pyr, «fuego», por las chispas al golpearla; «el oro de los tontos».",
        "Cúbico; cubos con caras estriadas, piritoedros (dodecaedros pentagonales) y octaedros, a menudo maclados.",
        "Amarillo latón, brillo metálico, raya negra verdosa; dureza 6–6,5 (raya el vidrio); densidad 5.",
        "El oro es blando, maleable y de raya amarilla; la calcopirita es más blanda (3,5–4); la marcasita es rómbica.",
        "Muy común: hidrotermal, sedimentaria (ambientes reductores) y metamórfica; al oxidarse pasa a limonita.",
        "Ácido sulfúrico; en España, cubos de Navajún y Ambasaguas (La Rioja) y sulfuros masivos de la Faja Pirítica (Huelva)."
      ]
    },
    {
      id: "granodiorita",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/granodiorita.webp",
      nombre: "Granodiorita",
      alternativas: ["Granodioritas"],
      pistas: [
        "Roca plutónica de grano medio a grueso, gris claro moteada de negro: parece un granito, pero más oscura.",
        "Más plagioclasa que feldespato potásico, con biotita y hornblenda; la piedra de Rosetta y el Aneto son de esta roca."
      ],
      info: [
        "Roca plutónica de ácida a intermedia; su nombre une granito y diorita (G. F. Becker, 1893, en Sierra Nevada, EE. UU.).",
        "Cuarzo (más del 20 %) y feldespatos, de los que el 65–90 % es plagioclasa; más biotita y hornblenda que el granito.",
        "Fanerítica (granuda) y holocristalina, de grano medio a grueso; gris moteada, a menudo con enclaves oscuros de grano fino.",
        "Cristaliza lenta y profundamente en arcos y orógenos y forma batolitos; la corteza continental superior tiene, de media, su composición.",
        "El granito tiene más feldespato potásico (a menudo rosado) y es más claro; la tonalita casi no tiene; su equivalente volcánico es la dacita.",
        "Áridos y «granito» comercial; la piedra de Rosetta es de granodiorita. En España, batolitos de la Maladeta (Aneto) y Los Pedroches (Córdoba)."
      ]
    },
    {
      id: "diabasa",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/diabasa.webp",
      nombre: "Diabasa",
      alternativas: ["Diabasas", "Dolerita", "Doleritas", "Ofita", "Ofitas", "Microgabro"],
      pistas: [
        "Roca ígnea básica de grano fino a medio, gris oscura moteada de blanco: se forma en diques y sills.",
        "Tiene la composición del basalto y del gabro, con textura ofítica; en España forma el gran dique de Plasencia."
      ],
      info: [
        "Roca filoniana (subvolcánica) básica, también llamada dolerita o microgabro; en España, las del Triásico se llaman ofitas.",
        "Plagioclasa cálcica (labradorita) y piroxeno (augita), con algo de olivino, magnetita o ilmenita: la composición de un basalto.",
        "Holocristalina, de grano fino a medio; textura ofítica: listones de plagioclasa englobados en grandes cristales de augita.",
        "Magma basáltico que se enfría a poca profundidad en diques y sills: más deprisa que el gabro y más despacio que el basalto.",
        "El gabro es de grano grueso y plutónico; el basalto, de grano muy fino y volcánico; la diorita es más clara y tiene hornblenda.",
        "Balasto, adoquines y áridos; las «piedras azules» de Stonehenge son dolerita. En España, dique de Plasencia (500 km) y ofitas del Pirineo."
      ]
    },
    {
      id: "lapilli",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/lapilli.webp",
      nombre: "Lapilli",
      alternativas: ["Lapillis", "Lapillus", "Lapillo", "Lapilo", "Picón", "Rofe"],
      pistas: [
        "Fragmentos volcánicos sueltos, de unos milímetros a pocos centímetros, porosos y negros o rojizos.",
        "Piroclastos más grandes que la ceniza y más pequeños que las bombas; en Canarias cubren los campos de La Geria."
      ],
      info: [
        "Piroclasto (tefra) de 2 a 64 mm lanzado en erupciones explosivas; del latín lapilli, «piedrecitas».",
        "Sobre todo escoria basáltica (vidrio con cristales de olivino o piroxeno); también pumita o trozos de roca arrancados del conducto.",
        "Fragmentos sueltos, vesiculares (llenos de poros) y angulosos; negros, o rojizos si el hierro se oxidó en caliente.",
        "El magma se rompe al salir y los trozos se enfrían en el aire y caen cerca del cráter: forman conos de piroclastos y capas de tefra.",
        "La ceniza mide menos de 2 mm, y las bombas y los bloques, más de 64 mm; la pumita es clara y flota. Consolidado, forma toba de lapilli.",
        "En Canarias, picón o rofe: enarenados que guardan la humedad (viñas de La Geria, Lanzarote); en la Península, Olot y Campo de Calatrava."
      ]
    },
    {
      id: "norita",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/norita.webp",
      nombre: "Norita",
      alternativas: ["Noritas"],
      pistas: [
        "Roca plutónica básica de grano medio a grueso, moteada en gris oscuro y blanco: parece un gabro.",
        "Su piroxeno es rómbico (hiperstena), no augita, y su nombre recuerda a Noruega. Abunda en Bushveld (Sudáfrica)."
      ],
      info: [
        "Roca plutónica básica, una variedad de gabro con ortopiroxeno; su nombre, de Norge («Noruega»), lo puso el geólogo J. Esmark.",
        "Plagioclasa cálcica (labradorita a bytownita) y ortopiroxeno (hiperstena o enstatita), con algo de clinopiroxeno, olivino o biotita.",
        "Fanerítica (granuda) y holocristalina, de grano medio a grueso; moteada en gris oscuro y blanco, a veces bandeada.",
        "Cristaliza despacio de magmas basálticos en intrusiones estratificadas (Bushveld, Stillwater); también en la Luna y en Sudbury.",
        "A simple vista casi no se distingue del gabro, que tiene clinopiroxeno (augita): hace falta el microscopio.",
        "Roca ornamental («granito negro») y roca de mena: platino en Bushveld y níquel en Sudbury; en España, Cortegana (Huelva), con Ni-Cu."
      ]
    },
    {
      id: "kimberlita",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/kimberlita.webp",
      nombre: "Kimberlita",
      alternativas: ["Kimberlitas"],
      pistas: [
        "Roca ígnea ultrabásica muy rara, oscura y verde azulada, con fragmentos claros de otras rocas: viene del manto.",
        "Rellena chimeneas volcánicas con forma de zanahoria y es la principal roca madre de los diamantes."
      ],
      info: [
        "Roca ígnea ultrabásica y potásica, muy rica en CO₂ y agua; su nombre viene de Kimberley (Sudáfrica), donde se reconoció en 1870.",
        "Olivino (a menudo serpentinizado) y flogopita, con carbonatos, ilmenita, granate piropo y diópsido; a veces, diamante.",
        "Inequigranular porfídica: macrocristales y xenolitos del manto en una matriz fina, verde azulada («blue ground»), amarilla si se altera.",
        "Magma de 150–450 km de profundidad que sube muy deprisa y estalla: forma chimeneas con forma de zanahoria (diatremas) en cratones antiguos.",
        "La peridotita es de grano grueso y sin matriz; el basalto no trae xenolitos del manto; la lamproíta, también diamantífera, tiene leucita y sanidina.",
        "Principal fuente de diamantes (Kimberley, Mir en Siberia); en España no se conocen, pero sí lamproítas en Cancarix (Albacete) y Jumilla (Murcia)."
      ]
    },
    {
      id: "lignito",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/lignito.webp",
      nombre: "Lignito",
      alternativas: ["Lignitos"],
      pistas: [
        "Roca sedimentaria orgánica, parda oscura o negra, mate y ligera: un combustible fósil de poca calidad.",
        "Va entre la turba y la hulla, con mucha agua y raya parda; alimentaba las térmicas de As Pontes y Teruel."
      ],
      info: [
        "Roca sedimentaria organógena: carbón de rango bajo, el siguiente a la turba; también se llama carbón pardo.",
        "60–75 % de carbono, con mucha agua (30–70 %) y muchos volátiles; poder calorífico bajo, de 10 a 20 MJ/kg.",
        "Pardo oscuro a negro y mate, desmenuzable, a veces con la estructura de la madera a la vista; raya parda.",
        "Turba enterrada y compactada (carbonificación) en pantanos y lagos; sobre todo del Mesozoico y del Cenozoico.",
        "La turba es esponjosa y fibrosa; la hulla es negra y brillante, con raya negra; la antracita tiene brillo casi metálico.",
        "Centrales térmicas: As Pontes y Meirama (A Coruña, hoy lagos) y Andorra-Utrillas (Teruel). El azabache asturiano se tuvo por un lignito."
      ]
    },
    {
      id: "hulla",
      tipo: "roca",
      "categoria": "Rocas",
      imagen: "img/hulla.webp",
      nombre: "Hulla",
      alternativas: ["Hullas"],
      pistas: [
        "Roca sedimentaria orgánica negra, con bandas brillantes y mates, que mancha los dedos.",
        "Combustible fósil sobre todo del Carbonífero, entre el lignito y la antracita; de ella se saca el coque."
      ],
      info: [
        "Roca sedimentaria organógena: carbón de rango medio (bituminoso), entre el lignito y la antracita.",
        "70–85 % de carbono y 15–30 % de volátiles; poder calorífico alto, de 27 a 34 MJ/kg.",
        "Negra, con bandas brillantes y mates; se rompe en bloques, mancha los dedos y da raya negra.",
        "Restos de los bosques pantanosos del Carbonífero y del Pérmico (Lepidodendron, helechos) enterrados y carbonificados.",
        "El lignito es pardo, mate y con raya parda; la antracita tiene brillo semimetálico, es más dura y no mancha.",
        "Coque para la siderurgia y centrales térmicas; en España, Asturias (Nalón y Caudal), León, Palencia, Puertollano y el Guadiato, hasta 2018."
      ]
    },
    {
      id: "opalo",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/opalo.webp",
      nombre: "Ópalo",
      alternativas: ["Ópalos", "Ópalo noble", "Ópalo precioso"],
      pistas: [
        "Mineraloide sin cristales, de sílice con agua, translúcido y con destellos de colores que cambian al moverlo.",
        "Más blando que el cuarzo (5,5–6,5); casi todo el de calidad gema viene de Australia y de Etiopía."
      ],
      info: [
        "Mineraloide del grupo de la sílice (tectosilicatos): SiO₂·nH₂O, con un 3–21 % de agua (lo normal, 6–10 %).",
        "No forma cristales: es amorfo (o de cristobalita y tridimita muy desordenadas); masas, nódulos y rellenos de huecos.",
        "Dureza 5,5–6,5, densidad 1,9–2,3 y fractura concoide; el noble da juego de colores por difracción en esferas de sílice.",
        "El cuarzo es cristalino, más duro (7) y más denso (2,65); la calcedonia y el ópalo común no tienen juego de colores.",
        "Gel de sílice depositado a baja temperatura en grietas de rocas volcánicas o sedimentarias; también lo forman diatomeas y radiolarios.",
        "Gema: Australia ha dado cerca del 95 % del ópalo noble y Etiopía (Welo) crece. En España, ópalo común en Cabo de Gata y Cerro Almodóvar (Madrid)."
      ]
    },
    {
      id: "halita",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/halita.webp",
      nombre: "Halita",
      alternativas: ["Sal gema", "Sal común", "Sal"],
      pistas: [
        "Mineral blando, incoloro o blanco, que se disuelve en agua y tiene un sabor inconfundible.",
        "Cristales cúbicos con exfoliación perfecta en cubos; aparece en evaporitas junto al yeso y la silvina."
      ],
      info: [
        "Clase haluros: NaCl (cloruro sódico). Es el mineral de evaporita por excelencia.",
        "Sistema cúbico: cubos, a veces con caras hundidas en tolva; también masas granudas y fibrosas.",
        "Dureza 2–2,5, densidad 2,16, brillo vítreo y raya blanca; exfoliación cúbica perfecta, sabor salado y muy soluble.",
        "La silvina (KCl) sabe amarga; el yeso se raya con la uña y no sabe salado; la calcita hace efervescencia con HCl.",
        "Precipita al evaporarse agua marina o de lagos salados; enterrada fluye y asciende formando diapiros.",
        "Industria química (cloro, sosa), sal de mesa y de deshielo. En España: Cardona, Remolinos y el diapiro de Pinoso, que surte a Torrevieja."
      ]
    },
    {
      id: "azufre",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/azufre.webp",
      nombre: "Azufre",
      alternativas: ["Azufre nativo"],
      pistas: [
        "Elemento químico que aparece puro en la naturaleza: amarillo vivo, blando, ligero y de brillo resinoso.",
        "Funde a unos 115 °C y arde con llama azul dando un gas asfixiante; cristales famosos de Conil (Cádiz)."
      ],
      info: [
        "Clase elementos nativos (no metal): S, en anillos de ocho átomos (S₈).",
        "Sistema rómbico: cristales bipiramidales; también masas, costras y agregados terrosos.",
        "Amarillo, brillo resinoso a adamantino, dureza ≈2 y densidad 2,07; funde a 113–115 °C y arde con llama azul dando SO₂.",
        "La pirita es metálica y dura (6–6,5); el oropimente, amarillo anaranjado, se exfolia en láminas flexibles.",
        "En fumarolas volcánicas y en sedimentos por reducción bacteriana del yeso, como en las margas del Mioceno.",
        "Ácido sulfúrico, fertilizantes, pólvora y fungicidas. En España: Conil de la Frontera, Hellín (Las Minas), Libros (Teruel) y Lorca."
      ]
    },
    {
      id: "sepiolita",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/sepiolita.webp",
      nombre: "Sepiolita",
      alternativas: ["Espuma de mar"],
      pistas: [
        "Arcilla blanca, mate, muy ligera y porosa, que se raya con la uña; las masas secas pueden flotar en agua.",
        "Silicato de magnesio fibroso y sin aluminio; España es el primer productor mundial y se usa en arenas para gatos."
      ],
      info: [
        "Filosilicato (arcilla fibrosa, grupo paligorskita-sepiolita): Mg₄Si₆O₁₅(OH)₂·6H₂O, sin aluminio.",
        "Sistema rómbico, pero en fibras microscópicas (< 2 µm); forma masas nodulares, terrosas o compactas.",
        "Dureza ≈2, mate, opaca y de raya blanca; muy porosa y absorbente: las masas secas flotan en el agua.",
        "La creta (CaCO₃) hace efervescencia con HCl; el caolín es laminar y con aluminio; el talco es untuoso al tacto.",
        "Precipita en lagos salinos y alcalinos ricos en Mg de cuencas terciarias (Mioceno); también por alteración de serpentinas.",
        "Absorbentes, arenas para mascotas y pipas («espuma de mar»). España es primer productor mundial: Vicálvaro (Madrid) y Orera (Calatayud)."
      ]
    },
    {
      id: "amianto",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/amianto.webp",
      nombre: "Amianto",
      alternativas: ["Asbesto", "Amiantos", "Asbestos"],
      pistas: [
        "Mineral que se separa en fibras finas y flexibles, como hilos; resiste el fuego y se usó como aislante.",
        "Su variedad blanca es el crisotilo, una serpentina; se usó en el fibrocemento y está prohibido en España desde 2002."
      ],
      info: [
        "Nombre comercial de 6 silicatos fibrosos: el crisotilo (serpentina, filosilicato) y cinco anfíboles (inosilicatos).",
        "Fibras curvas en el crisotilo (blanco) y rectas en los anfíboles: crocidolita (azul), amosita (marrón), actinolita, tremolita y antofilita.",
        "Fibras flexibles que se deshilachan; incombustible y aislante. No lo rasques ni lo rompas: libera fibras respirables.",
        "La serpentina y los anfíboles no fibrosos no son amianto; el yeso fibroso es blando y se raya con la uña.",
        "Metamórfico: se forma en la alteración hidrotermal de rocas ultrabásicas (serpentinización de peridotitas).",
        "Fibrocemento («uralita»), aislantes y frenos. España importó 2,5 Mt (1906–2002) y lo prohibió en 2002: causa mesotelioma."
      ]
    },
    {
      id: "olivino",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/olivino.webp",
      nombre: "Olivino",
      alternativas: ["Olivina", "Peridoto"],
      pistas: [
        "Silicato verde amarillento, vítreo y duro (raya el vidrio), en granos como azúcar verde dentro de rocas oscuras.",
        "Nesosilicato de Mg y Fe típico del manto, de basaltos y de gabros; nunca va con cuarzo y su variedad gema es verde."
      ],
      info: [
        "Nesosilicato: (Mg,Fe)₂SiO₄, serie de la forsterita (Mg₂SiO₄) a la fayalita (Fe₂SiO₄); casi siempre rico en Mg.",
        "Sistema rómbico: los cristales prismáticos son raros; lo normal son granos y agregados granudos (nódulos).",
        "Verde oliva, brillo vítreo, raya blanca, dureza 6,5–7 y densidad 3,2–3,4; sin exfoliación clara y con fractura concoide.",
        "Los piroxenos son más oscuros y se exfolian casi a 90°; la epidota, verde pistacho, sí aparece con cuarzo.",
        "Cristaliza pronto en magmas básicos y forma las peridotitas del manto, estable hasta unos 410 km; también en meteoritos.",
        "Gema (peridoto), arenas de fundición y refractarios. En España, nódulos de dunita y harzburgita en los basaltos de Lanzarote."
      ]
    },
    {
      id: "hornblenda",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/hornblenda.webp",
      nombre: "Hornblenda",
      alternativas: ["Hornblendas", "Anfíbol", "Anfíboles"],
      pistas: [
        "Prismas negros o verde muy oscuro, alargados y brillantes, dentro de rocas ígneas intermedias y metamórficas.",
        "Inosilicato de cadena doble con dos exfoliaciones a 56° y 124°; esta muestra viene de las volcánicas de Almería."
      ],
      info: [
        "Inosilicato de cadena doble (grupo de los anfíboles): Ca₂(Mg,Fe,Al)₅(Al,Si)₈O₂₂(OH)₂; es una serie, no una sola especie.",
        "Sistema monoclínico: prismas alargados de sección rómbica o hexagonal; también granos y masas fibrosas.",
        "Negra a verde oscura, brillo vítreo, dureza 5–6 y densidad 2,9–3,4; dos exfoliaciones que se cortan a 56° y 124°.",
        "La augita (piroxeno) da prismas cortos con exfoliación casi a 90°; la biotita se separa en láminas; la turmalina no se exfolia.",
        "Común en rocas ígneas intermedias (dioritas, andesitas, dacitas) y en metamórficas (anfibolitas, gneises y esquistos).",
        "Sin uso industrial: es un mineral formador de rocas. En España, fenocristales en las dacitas y andesitas de Cabo de Gata (Almería)."
      ]
    },
    {
      id: "amatista",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/amatista.webp",
      nombre: "Amatista",
      alternativas: ["Amatistas"],
      pistas: [
        "Cristal violeta, transparente y muy duro (raya el vidrio), en prismas hexagonales acabados en punta.",
        "Variedad de cuarzo teñida por hierro y radiación natural; calentada amarillea, y tapiza geodas de Brasil y Uruguay."
      ],
      info: [
        "Clase silicatos (tectosilicato): SiO₂. Es la variedad violeta del cuarzo.",
        "Sistema trigonal: prismas hexagonales con punta romboédrica, a menudo en drusas que tapizan geodas.",
        "Dureza 7, densidad 2,65, brillo vítreo, sin exfoliación y fractura concoide; el color lo dan el Fe³⁺ y la radiación natural.",
        "La fluorita violeta es más blanda (4) y se exfolia en octaedros; el cuarzo hialino es incoloro; calentada, la amatista da citrino.",
        "Crece a baja temperatura en filones hidrotermales y en geodas de coladas basálticas, como las del sur de Brasil y Uruguay.",
        "Gema semipreciosa y geodas de colección. Grandes yacimientos en Brasil, Uruguay (Artigas), Zambia, los Urales e India."
      ]
    },
    {
      id: "talco",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/talco.webp",
      nombre: "Talco",
      alternativas: ["Esteatita", "Jaboncillo"],
      pistas: [
        "El mineral más blando de la escala de Mohs: se raya con la uña y es untuoso, como el jabón, al tacto.",
        "Filosilicato de magnesio que, molido, da unos polvos blancos para la piel; se explota en Puebla de Lillo (León)."
      ],
      info: [
        "Filosilicato de magnesio (tipo 2:1): Mg₃Si₄O₁₀(OH)₂.",
        "Sistema monoclínico, pero casi nunca en cristales: masas hojosas, escamosas o compactas (esteatita).",
        "Dureza 1 (patrón de Mohs), se raya con la uña y es graso al tacto; brillo nacarado a céreo; blanco, verde o amarillento.",
        "El yeso (dureza 2) no es untuoso; la moscovita da láminas elásticas; la clorita es verde y sus láminas no son elásticas.",
        "Metamórfico: por alteración hidrotermal de rocas ultrabásicas (serpentinas, peridotitas) y por metamorfismo de dolomías con sílice.",
        "Polvos de talco, cosmética, papel, cerámica y pinturas; jaboncillo de sastre. En España, minas de Puebla de Lillo (León)."
      ]
    },
    {
      id: "moscovita",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/moscovita.webp",
      nombre: "Moscovita",
      alternativas: ["Muscovita", "Moscovitas", "Mica blanca"],
      pistas: [
        "Se separa con la uña en láminas finísimas, transparentes y elásticas, que recuperan su forma al doblarlas.",
        "Filosilicato de K y Al de granitos y pegmatitas; se usó como «vidrio» de ventanas y como aislante eléctrico."
      ],
      info: [
        "Filosilicato del grupo de las micas: KAl₂(AlSi₃O₁₀)(OH)₂, la mica blanca o potásica.",
        "Sistema monoclínico: láminas o «libros» de contorno pseudohexagonal; en escamas finísimas se llama sericita.",
        "Incolora a plateada, brillo nacarado a vítreo, dureza 2–2,5; exfoliación basal perfecta en láminas flexibles y elásticas.",
        "La biotita es negra; la clorita es verde y sus láminas no son elásticas; el talco y la pirofilita son más blandos y untuosos.",
        "En granitos, pegmatitas y rocas metamórficas (esquistos, gneises); también se forma al alterarse los feldespatos.",
        "Aislante eléctrico y térmico e ignífugos; fue el «vidrio de Moscovia». En España, en granitos de dos micas y pegmatitas del Macizo Ibérico."
      ]
    },
    {
      id: "azurita",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/azurita.webp",
      nombre: "Azurita",
      alternativas: ["Azuritas", "Chesilita"],
      pistas: [
        "Mineral de un azul intenso, blando, que hace efervescencia con HCl; suele ir con otro carbonato verde.",
        "Carbonato básico de cobre de la zona de oxidación; molido, fue un pigmento azul de la pintura antigua."
      ],
      info: [
        "Clase carbonatos: Cu₃(CO₃)₂(OH)₂, carbonato básico de cobre.",
        "Sistema monoclínico: cristales prismáticos o tabulares; también masas, costras terrosas y nódulos.",
        "Azul intenso, brillo vítreo, raya azul clara, dureza 3,5–4 y densidad 3,7–3,9; efervescencia con HCl diluido.",
        "La malaquita es verde y a menudo la sustituye; el lapislázuli y la sodalita son silicatos, más duros y sin efervescencia.",
        "Mineral secundario de la zona de oxidación de los yacimientos de cobre, al alterarse los sulfuros con aguas carbonatadas.",
        "Mena menor de cobre, piedra ornamental y pigmento azul desde la Antigüedad; con el tiempo puede verdear al pasar a malaquita."
      ]
    },
    {
      id: "magnetita",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/magnetita.webp",
      nombre: "Magnetita",
      alternativas: ["Magnetitas", "Piedra imán"],
      pistas: [
        "Mineral negro, pesado y de brillo metálico, con raya negra, que atrae limaduras de hierro y desvía la brújula.",
        "Óxido de hierro (Fe₃O₄) en octaedros, la mena más rica de ese metal; forma arenas negras en algunas playas."
      ],
      info: [
        "Clase óxidos (grupo de la espinela): Fe₃O₄, es decir, Fe²⁺Fe³⁺₂O₄.",
        "Sistema cúbico: octaedros y a veces dodecaedros; también masas granudas y arenas negras.",
        "Negra, brillo metálico, raya negra, dureza 5,5–6,5 y densidad 5,2; muy magnética y sin exfoliación.",
        "El oligisto (hematites) da raya rojiza y no es magnético; la ilmenita lo es poco; la cromita da raya parda.",
        "Accesorio en rocas ígneas; en skarns y yacimientos de contacto; también detrítica, en arenas negras.",
        "Mena de hierro (72 % de Fe). En España: Cala (Huelva) y los montes de León (Molinaseca, Albares y Rabanal del Camino)."
      ]
    },
    {
      id: "cinabrio",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/cinabrio.webp",
      nombre: "Cinabrio",
      alternativas: ["Cinabarita", "Bermellón"],
      pistas: [
        "Mineral rojo escarlata a pardo rojizo, blando y muy pesado (densidad 8,1), con raya roja.",
        "Sulfuro de un metal líquido; la mayor mina del mundo de ese metal está en Ciudad Real."
      ],
      info: [
        "Clase sulfuros: HgS (sulfuro de mercurio), con cerca de un 86 % de Hg.",
        "Sistema trigonal: cristales romboédricos o tabulares, raros; lo normal son masas granudas, costras e impregnaciones.",
        "Rojo cochinilla a pardo rojizo, raya roja escarlata, brillo adamantino a mate, dureza 2–2,5 y densidad 8,1.",
        "El rejalgar es más ligero (3,5) y da raya anaranjada; la hematites es más dura (5–6) y da raya rojo pardo.",
        "Hidrotermal de baja temperatura: filones cerca de rocas volcánicas y fuentes termales; en Almadén, ligado a volcanismo paleozoico.",
        "Única mena de mercurio y pigmento bermellón. Almadén (Ciudad Real), explotada más de 2000 años, dio un tercio del mercurio mundial."
      ]
    },
    {
      id: "galena",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/galena.webp",
      nombre: "Galena",
      alternativas: ["Galenas"],
      pistas: [
        "Mineral gris plomo, de brillo metálico y muy pesado, que se rompe en cubitos perfectos.",
        "Sulfuro de plomo, a menudo con plata; en España se explotó en Linares-La Carolina (Jaén)."
      ],
      info: [
        "Clase sulfuros: PbS (sulfuro de plomo), con un 86,6 % de Pb.",
        "Sistema cúbico: cubos y cubo-octaedros; también masas granudas. Tiene la misma estructura que la halita.",
        "Gris plomo, brillo metálico, raya gris oscura, dureza 2,5 y densidad 7,5 (muy pesada); exfoliación cúbica perfecta.",
        "La blenda tiene brillo resinoso y exfoliación en seis direcciones; la estibina da prismas alargados; la pirita es amarilla y dura.",
        "Hidrotermal: en filones con blenda, pirita, cuarzo y barita, y en sustituciones de calizas y dolomías.",
        "Única mena de plomo y a veces de plata (baterías, blindaje frente a rayos X). En España, distrito de Linares-La Carolina (Jaén)."
      ]
    },
    {
      id: "rosa-del-desierto",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/rosa-del-desierto.webp",
      nombre: "Rosa del desierto",
      alternativas: ["Rosas del desierto"],
      pistas: [
        "Agregado de cristales en láminas curvas, como pétalos, de color arena; se raya con la uña.",
        "Yeso o baritina en lentejas que crecen dentro de la arena de zonas áridas; típica del Sáhara."
      ],
      info: [
        "Clase sulfatos: yeso (CaSO₄·2H₂O) o baritina (BaSO₄) con muchos granos de arena incluidos.",
        "Cristales lenticulares aplanados que se abren en rosetas, como pétalos; las de yeso son monoclínicas.",
        "Color arena y tacto áspero por los granos de cuarzo; las de yeso, dureza 2 y densidad ≈2,3; las de baritina pesan más (4,5).",
        "El yeso en punta de flecha forma maclas sin arena; la rosa de baritina es más pesada; la calcita hace efervescencia con HCl.",
        "Evaporita: crece dentro de la arena de cuencas áridas cuando se evapora el agua salina del subsuelo y precipita el sulfato.",
        "Pieza de colección y decorativa. Las de yeso vienen sobre todo del Sáhara (Túnez, Argelia); las de baritina, de Oklahoma (Noble)."
      ]
    },
    {
      id: "siderita",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/siderita.webp",
      nombre: "Siderita",
      alternativas: ["Sideritas", "Siderosa", "Chalibita"],
      pistas: [
        "Carbonato pardo amarillento, de brillo nacarado y exfoliación en romboedros; pesa más que la calcita.",
        "Solo hace efervescencia con HCl en caliente; fue la mena del hierro de Bilbao y se altera a limonita."
      ],
      info: [
        "Clase carbonatos (grupo de la calcita): FeCO₃, carbonato de hierro(II).",
        "Sistema trigonal: romboedros, a menudo de caras curvas; también masas exfoliables, granudas o botroidales.",
        "Pardo amarillento a pardo oscuro, brillo vítreo a nacarado, raya blanca, dureza 3,5–4,5 y densidad 3,8–3,96; exfoliación perfecta.",
        "La calcita es más ligera (2,7) y efervesce en frío; la dolomita es más clara y ligera; la limonita es terrosa y da raya parda.",
        "En filones hidrotermales con galena, blenda, baritina y fluorita, y sedimentaria en arcillas y carbones pobres en oxígeno.",
        "Mena de hierro (48 % de Fe). En España, las minas del anticlinal de Bilbao, en calizas arrecifales del Cretácico inferior."
      ]
    },
    {
      id: "cobre",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/cobre.webp",
      nombre: "Cobre",
      alternativas: ["Cobre nativo"],
      pistas: [
        "Metal rojizo, maleable y muy pesado (densidad 8,9), que se recubre de una pátina oscura o verde.",
        "Elemento que aparece puro: da raya roja brillante y se dobla sin romperse; su nombre viene de Chipre."
      ],
      info: [
        "Clase elementos nativos (metales): Cu, a veces con algo de plata, arsénico o hierro.",
        "Sistema cúbico: cristales raros (cubos, dodecaedros); lo normal son masas, láminas y formas dendríticas.",
        "Rojo cobrizo con pátina negra o verde, brillo metálico, raya roja brillante, dureza 2,5–3 y densidad 8,9; dúctil y maleable.",
        "El oro es amarillo y mucho más denso (19,3); la calcopirita es amarillo latón y frágil; la cuprita es roja pero frágil.",
        "En la zona de cementación de los yacimientos de cobre y en coladas basálticas alteradas, como las de Keweenaw (Michigan).",
        "Mena histórica de cobre, usado desde la Prehistoria; hoy el cobre se saca sobre todo de sulfuros como la calcopirita."
      ]
    },
    {
      id: "apatito",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/apatito.webp",
      nombre: "Apatito",
      alternativas: ["Apatita", "Apatitos"],
      pistas: [
        "Mineral verde amarillento, vítreo y translúcido, en prismas hexagonales; es el patrón 5 de la escala de Mohs.",
        "Fosfato de calcio, el mismo mineral de huesos y dientes; materia prima de los abonos fosfatados."
      ],
      info: [
        "Clase fosfatos: Ca₅(PO₄)₃(F,Cl,OH); serie de fluorapatito, cloroapatito e hidroxiapatito.",
        "Sistema hexagonal: prismas hexagonales cortos o largos, a veces tabulares; también masas granudas.",
        "Verde, amarillo, azul o violeta, brillo vítreo a céreo, raya blanca, dureza 5 y densidad 3,2; exfoliación imperfecta.",
        "El berilo (7,5–8) y el cuarzo (7) rayan el vidrio; el apatito, no, y se raya con una navaja.",
        "Accesorio en casi todas las rocas ígneas; en pegmatitas y carbonatitas; sedimentario en fosforitas y biológico en huesos.",
        "Fosfatos para abonos y ácido fosfórico. En España, el apatito de Logrosán (Cáceres) se conoce desde la Antigüedad."
      ]
    },
    {
      id: "corindon",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/corindon.webp",
      nombre: "Corindón",
      alternativas: ["Corindones"],
      pistas: [
        "Mineral durísimo (9 en la escala de Mohs), denso y de brillo vítreo a adamantino; solo lo raya el diamante.",
        "Óxido de aluminio; sus variedades gema son el rubí (rojo, por el cromo) y el zafiro (de otros colores)."
      ],
      info: [
        "Clase óxidos (grupo de la hematites): Al₂O₃, óxido de aluminio con trazas de Fe, Ti, Cr o V.",
        "Sistema trigonal: prismas hexagonales en barril o bipirámides; también masas granudas (esmeril).",
        "Dureza 9 (patrón de Mohs), densidad 3,95–4,1, brillo adamantino a vítreo, raya blanca; sin exfoliación, con partición.",
        "La espinela (8) es cúbica y menos dura; la turmalina (7–7,5) y el berilo (7,5–8) son más ligeros y se rayan con él.",
        "En rocas pobres en sílice (sienitas, pegmatitas), mármoles y rocas metamórficas ricas en aluminio; se concentra en placeres.",
        "Abrasivo (esmeril, lijas) y gemas: rubí y zafiro. Las gravas gemíferas más ricas están en Birmania, Sri Lanka e India."
      ]
    },
    {
      id: "baritina",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/baritina.webp",
      nombre: "Baritina",
      alternativas: ["Barita", "Baritinas", "Espato pesado"],
      pistas: [
        "Mineral blanco, en tablas de brillo vítreo, que sorprende por lo que pesa (densidad 4,5); no hace efervescencia.",
        "Sulfato de bario; molido, espesa los lodos de perforación y sirve de contraste en radiografías digestivas."
      ],
      info: [
        "Clase sulfatos: BaSO₄ (sulfato de bario).",
        "Sistema rómbico: cristales tabulares, a veces en crestas o rosas; también masas laminares, granudas o fibrosas.",
        "Incolora, blanca, amarilla o rojiza, brillo vítreo a nacarado, raya blanca, dureza 3–3,5 y densidad 4,5; buena exfoliación.",
        "La calcita hace efervescencia con HCl y pesa menos (2,7); a la llama, la celestina da rojo y la baritina verde pálido.",
        "Ganga de filones hidrotermales (con galena, blenda y fluorita) y en depósitos sedimentarios; también forma rosas del desierto.",
        "Lodos de perforación (cerca del 40 % del lodo), contraste en radiología, pinturas (blanco fijo) y blindaje frente a rayos X."
      ]
    },
    {
      id: "topacio",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/topacio.webp",
      nombre: "Topacio",
      alternativas: ["Topacios"],
      pistas: [
        "Silicato muy duro (8 en la escala de Mohs) y denso, con una exfoliación basal perfecta; raya el cuarzo.",
        "Nesosilicato de aluminio con flúor, de pegmatitas y greisen junto a casiterita y fluorita; es una gema."
      ],
      info: [
        "Nesosilicato: Al₂SiO₄(F,OH)₂, silicato de aluminio con flúor.",
        "Sistema rómbico: prismas estriados a lo largo con terminaciones piramidales; también masas granudas.",
        "Incoloro, amarillo, azul, rosa o pardo; brillo vítreo, raya blanca, dureza 8 y densidad 3,4–3,6; exfoliación basal perfecta.",
        "El cuarzo (7) no se exfolia y lo raya el topacio; el berilo es más ligero (2,7); el corindón (9) raya al topacio.",
        "Neumatolítico-hidrotermal: en pegmatitas, greisen, filones de cuarzo de alta temperatura y huecos de granitos y riolitas.",
        "Gema; el amarillo o pardo se vuelve rosa al calentarlo. En España, en el Macizo Hespérico: Valle de la Serena y Mérida (Badajoz)."
      ]
    },
    {
      id: "blenda-acaramelada",
      tipo: "mineral",
      "categoria": "Minerales",
      imagen: "img/blenda-acaramelada.webp",
      nombre: "Blenda acaramelada",
      alternativas: ["Blenda", "Blendas", "Esfalerita", "Esfalerita acaramelada"],
      pistas: [
        "Sulfuro de brillo resinoso a adamantino, color miel o pardo, con exfoliación perfecta en seis direcciones.",
        "Variedad pobre en hierro de la principal mena de cinc; las más famosas, transparentes, son de Áliva (Cantabria)."
      ],
      info: [
        "Clase sulfuros: ZnS (sulfuro de cinc); variedad con poco hierro de la blenda o esfalerita.",
        "Sistema cúbico: tetraedros y dodecaedros, a menudo maclados; también masas exfoliables y granudas.",
        "Miel a pardo rojizo, brillo resinoso a adamantino, raya pardo clara, dureza 3,5–4 y densidad 3,9–4,1; exfoliación dodecaédrica.",
        "La marmatita (rica en hierro) es negra y casi metálica; la galena es gris y pesa más (7,5); la siderita es un carbonato.",
        "Hidrotermal: en filones con galena y en yacimientos tipo Mississippi Valley en calizas y dolomías, como los de Picos de Europa.",
        "Principal mena de cinc (galvanizado, latón). En España, Áliva (Picos de Europa, Cantabria), célebre por esta variedad, y Reocín."
      ]
    },
    {
      id: "orthoceras",
      tipo: "fosil",
      "categoria": "Fósiles",
      imagen: "img/orthoceras.webp",
      nombre: "Orthoceras",
      alternativas: ["Ortoceras", "Ortocerátido", "Ortoceratido", "Ortocerátidos"],
      pistas: [
        "Cefalópodo de concha recta y cónica, dividida por tabiques transversales y atravesada por un tubo central.",
        "Nautiloideo paleozoico; las placas pulidas de caliza negra con sus secciones vienen de Erfoud (Marruecos)."
      ],
      info: [
        "Cefalópodo nautiloideo (orden Orthocerida), hoy extinguido.",
        "El género, del Ordovícico; las placas pulidas de Marruecos son del Silúrico-Devónico (unos 420–370 Ma).",
        "Concha recta y cónica (ortocono) dividida por septos en cámaras y atravesada por un sifúnculo central.",
        "El belemnites es un rostro macizo, sin cámaras; los ammonoideos tienen la concha enrollada y el sifón en el borde.",
        "Depredador marino; regulaba la flotación con el gas y el líquido de las cámaras a través del sifúnculo.",
        "Muy común en calizas del Anti-Atlas (Erfoud, Marruecos), que se pulen en placas; en ellas el género real suele ser otro."
      ]
    },
    {
      id: "goniatites",
      tipo: "fosil",
      "categoria": "Fósiles",
      imagen: "img/goniatites.webp",
      nombre: "Goniatites",
      alternativas: ["Goniatite", "Goniatítido", "Goniatitido", "Goniatítidos"],
      pistas: [
        "Ammonoideo paleozoico de concha globosa e involuta; sus tabiques dejan una sutura en zigzag de lóbulos angulosos.",
        "Fósil guía del Carbonífero inferior; los pulidos de este tipo llegan sobre todo del Anti-Atlas de Marruecos."
      ],
      info: [
        "Cefalópodo ammonoideo (orden Goniatitida, familia Goniatitidae), hoy extinguido.",
        "El orden, del Devónico medio (unos 390 Ma) al Pérmico; el género Goniatites, del Carbonífero inferior.",
        "Concha planispiral globosa e involuta, de ombligo estrecho; sutura goniatítica, con lóbulos y sillas angulosos sin festonear.",
        "Los ammonites del Mesozoico tienen suturas muy recortadas; los ceratites, lóbulos dentados; el nautilo, suturas casi rectas.",
        "Nadador marino de mares epicontinentales, más abundante en los ambientes profundos de cuenca.",
        "Fósil guía del Carbonífero; sus especies permiten correlacionar el Anti-Atlas de Marruecos con la Cordillera Cantábrica."
      ]
    },
    {
      "id": "triturus-marmoratus",
      "tipo": "animal",
      "categoria": "Anfibios",
      "imagenes": [
        "img/triturus-marmoratus.webp",
        "img/triturus-marmoratus-1.webp"
      ],
      "nombre": "Triturus marmoratus",
      "alternativas": [
        "Tritón jaspeado",
        "Tritón marmolado",
        "Tritón verdoso"
      ],
      "prioridad": "A",
      "comunidades": [
        "Asturias",
        "Castilla y León",
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Amphibia",
      "orden": "Caudata",
      "cientifico": "Triturus marmoratus",
      "pistas": [
        "Anfibio urodelo de dorso verde con manchas negras irregulares: fíjate en la cola comprimida lateralmente.",
        "En época de cría el macho desarrolla una cresta dorsal dentada continua desde la cabeza hasta la cola."
      ],
      "info": [
        "Anfibio urodelo de la familia Salamandridae, orden Caudata.",
        "Dorso verde brillante con manchas negras irregulares (marmoleo); vientre oscuro con puntos blancos; cola comprimida lateralmente; en fase acuática, cresta dorsal dentada en el macho.",
        "Charcas, lagunas y arroyos de montaña en el noroeste ibérico; bosque atlántico y zonas de transición mediterránea.",
        "Fase terrestre y acuática anual; carnívoro (invertebrados, larvas); desova en primavera, huevos envueltos individualmente en hojas de plantas sumergidas.",
        "El tritón pirenaico (Calotriton asper) carece de marmoleo y tiene piel granulosa; el tritón ibérico (Lissotriton boscai) es menor y tiene una banda lateral naranja.",
        "Endémico de la mitad norte peninsular (Galicia, Asturias, Castilla y León, norte de Portugal) y del suroeste de Francia; preocupación menor (LC) para la UICN, pero sensible a la pérdida de humedales y a la introducción de peces; incluido en el anexo IV de la Directiva Hábitats."
      ]
    },
    {
      "id": "chioglossa-lusitanica",
      "tipo": "animal",
      "categoria": "Anfibios",
      "imagenes": [
        "img/chioglossa-lusitanica-1.webp"
      ],
      "nombre": "Chioglossa lusitanica",
      "alternativas": [
        "Salamandra rabilarga",
        "Salamandra de cola larga",
        "Saramaganta"
      ],
      "prioridad": "A",
      "comunidades": [
        "Asturias",
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Amphibia",
      "orden": "Caudata",
      "cientifico": "Chioglossa lusitanica",
      "pistas": [
        "Anfibio urodelo dorado con manchas negras y apéndice caudal muy largo; ojos prominentes.",
        "Endémica del noroeste ibérico; riachuelos de montaña con ribera arbórea densa."
      ],
      "info": [
        "Anfibio urodelo de la familia Salamandridae, género monotípico Chioglossa.",
        "Cuerpo delgado, dorso dorado o cobrizo con manchas negras redondeadas; cola muy larga (hasta 1,5 veces el cuerpo); ojos prominentes; piel lisa y brillante.",
        "Riachuelos permanentes de montaña con ribera arbórea (alisedas, robleales) en Galicia, norte de Portugal y oeste de Asturias/León; hasta 1500 m.",
        "Semacuática; larvas con branquias externas en agua; adultos nocturnos, se alimentan de invertebrados; desovan en verano, huevos aislados bajo piedras.",
        "Único representante de su género; las salamandras (Salamandra) son mayores, macizas y tienen parotoides; los tritones (Triturus, Lissotriton) tienen cola comprimida y cresta en el macho.",
        "Especie emblemática del noroeste ibérico; vulnerable por pérdida de riberas, contaminación y cambio climático; Annex II/IV Directiva Hábitats."
      ]
    },
    {
      "id": "vanellus-vanellus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/vanellus-vanellus.webp",
        "img/vanellus-vanellus-1.webp"
      ],
      "nombre": "Vanellus vanellus",
      "alternativas": [
        "Avefría",
        "Avefría europea"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Charadriiformes",
      "cientifico": "Vanellus vanellus",
      "pistas": [
        "Ave zancuda de dorso verde metálico y copete largo y fino: fíjate en el contraste blanco-negro del vientre y la cara.",
        "Vuela con aletas anchas y redondeadas, emitiendo un 'qui-qui' característico; anida en el suelo de prados y cultivos."
      ],
      "info": [
        "Ave caradriforme de la familia Charadriidae, orden Charadriiformes.",
        "Dorso verde metálico con reflejos violáceos; cara, garganta y pecho negro; vientre blanco; copete largo, fino y curvado hacia atrás; alas anchas y redondeadas en vuelo.",
        "Prados húmedos, pastizales, cultivos de cereal, humedales y estuarios; invernante y reproductor en la Península; común en el norte y mesetas.",
        "Insectívora (larvas, gusanos, coleópteros); anida en depresión del suelo; puesta de 4 huevos; pollos nidífugos; gregaria fuera de cría.",
        "El chorlitejo grande (Charadrius hiaticula) es menor, carece de copete y tiene collar negro simple; la agachadiza (Gallinago) tiene pico larguísimo y vuelo en zigzag.",
        "Ave de los campos agrícolas; declive por intensificación agraria y drenaje de humedales; especie cinegética en algunas comunidades; Annex II Directiva Aves."
      ]
    },
    {
      "id": "troglodytes-troglodytes",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/troglodytes-troglodytes.webp"
      ],
      "nombre": "Troglodytes troglodytes",
      "alternativas": [
        "Chochín",
        "Chochín común",
        "Reyezuelo"
      ],
      "prioridad": "A",
      "comunidades": [
        "Asturias",
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Passeriformes",
      "cientifico": "Troglodytes troglodytes",
      "pistas": [
        "Passeriforme minúsculo pardo rojizo, cola muy corta y erecta; canto explosivo para su tamaño.",
        "Se mueve como un ratón entre maleza; nido esférico en huecos, muros y raíces."
      ],
      "info": [
        "Ave paseriforme de la familia Troglodytidae, orden Passeriformes.",
        "Cuerpo diminuto (9–10 cm), pardo rojizo con barrado fino en alas, cola y flancos; cola muy corta, mantenida erecta; pico fino y ligeramente curvado; lista superciliar pálida tenue.",
        "Bosques caducifolios, riberas, setos, jardines, matorrales; desde el nivel del mar hasta alta montaña; toda la Península y Baleares; ausente de Canarias; en España, subespecies troglodytes y kabylorum.",
        "Insectívora activa (arañas, insectos, larvas); muy territorial; canto explosivo y complejo, audible a gran distancia; nido esférico de musgo y hojas en cavidades; 5-8 huevos; 2 puestas.",
        "El reyezuelo (Regulus) es aún menor, tiene lista superciliar marcada y lista coronal amarilla/naranja; el acentor (Prunella) es mayor, grisáceo y pico más robusto.",
        "Ave común y sedentaria; indicadora de estructura de sotobosque; muy vulnerable a inviernos crudos; protegida por Directiva Aves."
      ]
    },
    {
      "id": "fratercula-arctica",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/fratercula-arctica.webp",
        "img/fratercula-arctica-1.webp"
      ],
      "nombre": "Fratercula arctica",
      "alternativas": [
        "Frailecillo",
        "Frailecillo atlántico",
        "Papagayo de mar"
      ],
      "prioridad": "A",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Charadriiformes",
      "cientifico": "Fratercula arctica",
      "pistas": [
        "Ave marina de pico grande, triangular y multicolor; cara blanca y plumaje negro y blanco.",
        "Vuela con aleteo rápido y zambulle para pescar lanzas que lleva en fila en el pico."
      ],
      "info": [
        "Ave caradriforme de la familia Alcidae, orden Charadriiformes.",
        "Pico grande, comprimido lateralmente, con estrías rojas, amarillas y azul grisáceo (en época nupcial); cara blanca; partes superiores negras y ventrales blancas; patas naranjas; alas cortas para zambullida.",
        "Acantilados e islas costeras del Atlántico norte; en España es visitante no reproductor, sobre todo invernante en alta mar y en paso.",
        "Piscívora (lanzas, sardinas, caballas); zambulle hasta 60 m; lleva múltiples presas en el pico gracias a la lengua espinosa y el paladar rugoso; nido en grietas y madrigueras; 1 huevo.",
        "El arao común (Uria aalge) tiene pico fino y recto, carece de colorido facial; el alca (Alca torda) tiene pico robusto con línea blanca transversal; los pingüinos (Spheniscidae) son del hemisferio sur.",
        "Especie emblemática de acantilados atlánticos; vulnerable a contaminación por hidrocarburos, captura accidental y cambio climático (desplazamiento de lanzas); Annex I Directiva Aves."
      ]
    },
    {
      "id": "cumulo",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/cumulo-1.webp",
        "img/cumulo-2.webp"
      ],
      "nombre": "Cúmulo globular",
      "alternativas": [
        "Cúmulo estelar"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Concentración esférica de miles de estrellas, muy densa y brillante en el centro.",
        "En la Vía Láctea hay unos 150; el de Hércules (M13) se ve con prismáticos."
      ],
      "info": [
        "Cúmulo globular: una concentración esférica de miles de estrellas.",
        "A decenas de miles de años luz; contiene de 10.000 a varios millones de estrellas.",
        "Mancha esférica muy brillante y densa en el centro, hecha de miles de puntos.",
        "Se distingue del cúmulo abierto (más disperso y con estrellas jóvenes) y de las galaxias.",
        "Estrellas viejas nacidas juntas al principio de la galaxia; orbitan el halo galáctico.",
        "Al de Hércules (M13) se dirigió en 1974 el mensaje de Arecibo, buscando vida."
      ]
    },
    {
      "id": "lava-cordada",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/lava-cordada-1.webp",
        "img/lava-cordada-3.webp"
      ],
      "nombre": "Lava cordada",
      "alternativas": [
        "Pahoehoe"
      ],
      "prioridad": "A",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Superficie volcánica arrugada en pliegues y cordones redondeados, como cuerdas.",
        "Se forma cuando una colada muy fluida arruga su costra al fluir y enfriarse."
      ],
      "info": [
        "Estructura superficial de las coladas volcánicas (tipo de lava fluida).",
        "Al correr la colada, la capa superficial ya solidificada se arruga y se pliega en cordones.",
        "Superficie lisa con cordones, arrugas y pliegues redondeados, como cuerdas.",
        "Se distingue de la lava escoriácea (aa), rugosa y con bloques sueltos.",
        "En España: coladas basálticas de los volcanes de La Palma y El Hierro (Canarias).",
        "Indica lavas muy fluidas y pobres en gas, de erupciones tranquilas."
      ]
    },
    {
      "id": "circo-glaciar",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/circo-glaciar-1.webp",
        "img/circo-glaciar-2.webp",
        "img/circo-glaciar-3.webp"
      ],
      "nombre": "Circo glaciar",
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Anfiteatro de paredes escarpadas al pie de una montaña, con fondo plano y un lago.",
        "Lo excavó el hielo de una lengua antigua; es típico de la alta montaña."
      ],
      "info": [
        "Forma de erosión glaciar (modelado de alta montaña).",
        "El hielo de una lengua glaciar excava una depresión semicircular al arrancar la roca.",
        "Anfiteatro de paredes escarpadas con fondo plano, a menudo ocupado por un lago (ibón).",
        "Se distingue del valle en U (artesa, alargado) y de los barrancos (erosión fluvial).",
        "En España: los del Pirineo aragonés y catalán (ibones) y de los Picos de Europa.",
        "Testimonia la presencia de glaciares durante las glaciaciones cuaternarias."
      ]
    },
    {
      "id": "gryphaea",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/gryphaea-2.webp",
        "img/gryphaea-3.webp"
      ],
      "nombre": "Gryphaea",
      "alternativas": [
        "Ostra del diablo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Andalucía"
      ],
      "pistas": [
        "Fósil marino con una valva gruesa y muy curvada, como un cuerno enrollado.",
        "Bivalvo del Jurásico recostado en el fondo; su valva curvada se llama «copa del demonio»."
      ],
      "info": [
        "Bivalvo (ostra fósil) del grupo de los moluscos.",
        "Jurásico (unos 200–145 millones de años).",
        "Valva izquierda grande y gruesa, curvada como un cuerno; la derecha, plana, hace de tapa.",
        "Su fuerte curvatura la distingue de Ostrea (más plana) y de otros bivalvos.",
        "Vivía en fondos marinos someros, recostada sobre el sustrato.",
        "Fósil-guía del Jurásico (Lías); se la llama «ostra del diablo» por su forma."
      ]
    },
    {
      "id": "musculo-estriado",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/musculo-estriado-1.webp",
        "img/musculo-estriado-2.webp"
      ],
      "nombre": "Músculo estriado esquelético",
      "alternativas": [
        "Músculo esquelético",
        "Fibra muscular estriada"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Tejido muscular",
      "orden": "Músculo estriado",
      "pistas": [
        "Estructuras largas y cilíndricas con bandas transversales alternas claras y oscuras.",
        "Los núcleos son múltiples y quedan en el borde, no en el centro."
      ],
      "info": [
        "Tejido muscular estriado esquelético, voluntario.",
        "Tinción de hematoxilina-eosina; aumento de unos 400x.",
        "Elementos multinucleados con sarcómeros que dan bandas claras y oscuras.",
        "El músculo cardíaco también es estriado, pero tiene un núcleo central y discos intercalares.",
        "Contracción rápida y fuerte para el movimiento voluntario del esqueleto.",
        "Unido a los huesos por tendones en todo el cuerpo."
      ]
    },
    {
      "id": "musculo-cardiaco",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/musculo-cardiaco-1.webp",
        "img/musculo-cardiaco-2.webp"
      ],
      "nombre": "Músculo cardíaco",
      "alternativas": [
        "Miocardio",
        "Fibra muscular cardíaca"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Tejido muscular",
      "orden": "Músculo cardíaco",
      "pistas": [
        "Estructuras ramificadas con bandas y un núcleo central; se unen extremo con extremo.",
        "Entre ellas se ven líneas oscuras transversales: los discos intercalares."
      ],
      "info": [
        "Tejido muscular estriado cardíaco, involuntario.",
        "Tinción de hematoxilina-eosina; aumento de unos 400x.",
        "Elementos uninucleados, ramificados, con bandas y discos intercalares que los unen.",
        "El músculo esquelético tiene núcleos periféricos y no se ramifica ni tiene discos intercalares.",
        "Contracción rítmica e involuntaria que bombea la sangre.",
        "Pared del corazón (miocardio)."
      ]
    },
    {
      "id": "hepatocito",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/hepatocito-1.webp"
      ],
      "nombre": "Hepatocito",
      "alternativas": [
        "Célula hepática",
        "Célula del hígado"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Tejido epitelial",
      "orden": "Glándulas digestivas",
      "pistas": [
        "Elementos poligonales grandes con núcleo redondo central y citoplasma granuloso eosinófilo.",
        "Se disponen en cordones que rodean sinusoides; a veces se ven conductos biliares entre ellos."
      ],
      "info": [
        "Elemento epitelial principal del hígado (parénquima hepático).",
        "Tinción de hematoxilina-eosina; aumento de unos 400x.",
        "Elementos grandes, poligonales, núcleo central, citoplasma abundante y eosinófilo; a veces binucleados.",
        "Los del páncreas exocrino son piramidales y forman acinos con centro claro (zigomógenos).",
        "Metabolismo, detoxificación, síntesis de proteínas plasmáticas, secreción de bilis.",
        "Hígado, organizados en lobulillos alrededor de la vena central."
      ]
    },
    {
      "id": "seccion-vasos",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/seccion-vasos-1.webp",
        "img/seccion-vasos-2.webp"
      ],
      "nombre": "Sección de vasos conductores (xilema y floema)",
      "alternativas": [
        "Haz vascular",
        "Xilema y floema en sección"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Plantae",
      "grupo": "Tejido vascular",
      "orden": "Haz vascular",
      "pistas": [
        "Dos grupos de elementos juntos: uno con lumen grande y paredes gruesas, otro con elementos pequeños vivos.",
        "Uno queda hacia el centro del tallo; el otro, hacia la corteza."
      ],
      "info": [
        "Haz vascular colateral en tallo de dicotiledónea.",
        "Tinción de safranina-fast green; aumento de unos 100-200x.",
        "Uno: vasos y traqueidas de lumen ancho y paredes rojas (lignina); otro: tubos cribosos y acompañantes.",
        "En las monocotiledóneas los haces están dispersos, no en anillo; en la raíz, ambos alternan.",
        "Transporte de agua y minerales y de fotosintetizados.",
        "Tallos y raíces de plantas vasculares."
      ]
    },
    {
      "id": "lobaria-pulmonaria",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/lobaria-pulmonaria-1.webp",
        "img/lobaria-pulmonaria-2.webp"
      ],
      "nombre": "Lobaria pulmonaria",
      "alternativas": [
        "Liquen pulmonar",
        "Liquen de roble"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Castilla y León"
      ],
      "reino": "Fungi",
      "grupo": "Ascomicetes",
      "orden": "Lobariaceae",
      "cientifico": "Lobaria pulmonaria",
      "pistas": [
        "Costra verde y arrugada que crece sobre cortezas y rocas de bosques húmedos.",
        "Su superficie tiene surcos y hoyos irregulares; por el envés es pálida y afieltrada."
      ],
      "info": [
        "Es un liquen foliáceo (hongo ascomicete asociado a un alga verde), familia Lobariaceae.",
        "Talo ancho, lobulado, de color verde oliva, con surcos y hoyos que le dan aspecto de encaje.",
        "Cortezas y rocas de bosques húmedos y limpios; en declive por la contaminación.",
        "Crece muy despacio; se reproduce por esporas y fragmentos; exige aire puro y mucha humedad.",
        "Sus surcos y hoyos y su gran tamaño la distinguen de otros líquenes foliáceos.",
        "Bioindicadora de bosques maduros y aire limpio; casi ha desaparecido en zonas contaminadas."
      ]
    },
    {
      "id": "fistulina-hepatica",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/fistulina-hepatica-1.webp",
        "img/fistulina-hepatica-2.webp"
      ],
      "nombre": "Fistulina hepatica",
      "alternativas": [
        "Lengua de buey",
        "Hongo bistec"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Galicia"
      ],
      "reino": "Fungi",
      "grupo": "Basidiomicetes",
      "orden": "Fistulinaceae",
      "cientifico": "Fistulina hepatica",
      "pistas": [
        "Seta roja y carnosa que sale de troncos viejos de castaño y de roble.",
        "Al cortarla suelta un jugo rojo como sangre, y su carne recuerda a un filete."
      ],
      "info": [
        "Es un hongo basidiomicete, de la familia Fistulinaceae.",
        "Cuerpo rojo sangre, carnoso y algo gelatinoso, en forma de lengua o riñón, sin pie.",
        "Sobre troncos y tocones de castaños y robles, sobre todo en el norte.",
        "Parásito o saprófito de la madera; provoca una pudrición parda; sale en verano y otoño.",
        "Su color rojo y el jugo sanguíneo al cortarla lo hacen inconfundible.",
        "Comestible de joven (algo ácido); daña los castaños; apreciado en Galicia."
      ]
    },
    {
      "id": "lepista-nuda",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/lepista-nuda-1.webp",
        "img/lepista-nuda-2.webp"
      ],
      "nombre": "Lepista nuda",
      "alternativas": [
        "Pie azul",
        "Hongo lila"
      ],
      "prioridad": "A",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Fungi",
      "grupo": "Basidiomicetes",
      "orden": "Tricholomataceae",
      "cientifico": "Lepista nuda",
      "pistas": [
        "Seta de color violeta con láminas apretadas, que crece en corros por el bosque.",
        "Sus láminas son violetas y el sombrero pasa de violáceo a parduzco; huele a fruta."
      ],
      "info": [
        "Es un hongo basidiomicete, de la familia Tricholomataceae.",
        "Sombrero violáceo que se vuelve pardo; láminas apretadas, también violetas; pie fibroso.",
        "Suelos con hojarasca y restos, jardines y bosques; en corros; otoño e invierno.",
        "Saprófito; descompone la hojarasca y tolera bien las heladas.",
        "Otras setas violeta (p. ej. Cortinarius) tienen cortina y esporada parda; esta no.",
        "Comestible tras cocinarla; cruda puede sentar mal; se confunde con alguna tóxica."
      ]
    },
    {
      "id": "thaumetopoea-pityocampa",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/thaumetopoea-pityocampa-1.webp",
        "img/thaumetopoea-pityocampa-2.webp"
      ],
      "nombre": "Thaumetopoea pityocampa",
      "alternativas": [
        "Procesionaria del pino",
        "Oruga procesionaria"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Thaumetopoea pityocampa",
      "pistas": [
        "Mariposa nocturna parda; sus larvas peludas bajan del árbol en fila, una tras otra, al final del invierno.",
        "Sus nidos de seda, blancos, cuelgan de las copas; el roce con los pelos de las larvas causa urticaria."
      ],
      "info": [
        "Insecto lepidóptero (mariposa nocturna), familia Thaumetopoeidae.",
        "Mariposa parda; su larva es peluda, con pelos urticantes, y avanza en fila formando una hilera.",
        "Pinares de pino carrasco, piñonero y laricio; muy común en la España mediterránea.",
        "Una generación al año; las larvas bajan del árbol a finales del invierno y se entierran para crisalidar.",
        "Sus nidos de seda blancos, colgados del árbol, y la fila de larvas no se ven en otras orugas.",
        "Sus pelos urticantes provocan alergias; las mariposas adultas vuelan en verano."
      ]
    },
    {
      "id": "pieris-rapae",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/pieris-rapae-1.webp",
        "img/pieris-rapae-2.webp"
      ],
      "nombre": "Pieris rapae",
      "alternativas": [
        "Blanquita de la col",
        "Mariposa de la col"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Pieris rapae",
      "pistas": [
        "Alas blancas con la punta negra; revolotea sobre coles y berzas en huertos y jardines.",
        "En reposo, el reverso verdoso la camufla entre las hojas; su oruga verde taladra las hortalizas."
      ],
      "info": [
        "Insecto lepidóptero diurno (mariposa), familia Pieridae.",
        "Alas blancas con el ápice negro; uno o dos puntos negros en el ala anterior y tono verdoso por debajo.",
        "Huertos, cultivos, jardines y prados de toda España; muy común cerca del ser humano.",
        "Varias generaciones al año; la oruga verde se alimenta de coles, berzas y otras crucíferas.",
        "Menor y con menos venas negras que la mariposa de la col (Pieris brassicae), de mayor tamaño.",
        "Es una de las mariposas más comunes del mundo y una plaga menor de las hortalizas."
      ]
    },
    {
      "id": "rosalia-alpina",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/rosalia-alpina-1.webp",
        "img/rosalia-alpina-2.webp"
      ],
      "nombre": "Rosalia alpina",
      "alternativas": [
        "Rosalía",
        "Escarabajo alpino"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Coleoptera",
      "cientifico": "Rosalia alpina",
      "pistas": [
        "Insecto de color gris azulado con manchas negras y antenas larguísimas, con anillos claros y oscuros.",
        "Sus larvas crecen varios años en la madera muerta de las hayas; el adulto vive en hayedos del norte."
      ],
      "info": [
        "Insecto coleóptero (escarabajo), familia Cerambycidae (longicornios).",
        "Color gris azulado con manchas negras aterciopeladas y antenas muy largas con anillos.",
        "Hayedos maduros del norte de España; los adultos se ven en troncos y flores en verano.",
        "La larva vive tres o cuatro años en la madera muerta de hayas; el adulto apenas dura unas semanas.",
        "Ningún otro escarabajo español reúne ese color azul grisáceo con unas antenas tan largas.",
        "Especie vulnerable (UICN) y protegida; depende de los hayedos viejos con madera muerta."
      ]
    },
    {
      "id": "apodemus-sylvaticus",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/apodemus-sylvaticus.webp",
        "img/apodemus-sylvaticus-1.webp"
      ],
      "nombre": "Apodemus sylvaticus",
      "alternativas": [
        "Ratón de campo",
        "Ratón silvestre"
      ],
      "prioridad": "A",
      "comunidades": [
        "Asturias",
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Rodentia",
      "cientifico": "Apodemus sylvaticus",
      "pistas": [
        "Roedor pequeño, pelaje pardo amarillento, vientre blanco nítido y cola más larga que el cuerpo.",
        "Salta y trepa con agilidad; almacena semillas; presa base de depredadores nocturnos."
      ],
      "info": [
        "Mamífero roedor de la familia Muridae, orden Rodentia.",
        "Cuerpo pequeño (8-10 cm), pelaje pardo amarillento dorsal, vientre blanco puro delimitado netamente; ojos y orejas grandes; cola más larga que cabeza+cuerpo, ligeramente bicolor.",
        "Bosques, matorrales, cultivos, jardines, edificios rurales; toda la Península, Baleares y Canarias; desde el nivel del mar hasta alta montaña.",
        "Nocturno, omnívoro (semillas, frutos, invertebrados, hongos); excava madrigueras simples; almacena alimentos; reproducción continua si hay alimento; 3-8 crías por camada; presa clave de lechuzas, mustélidos y zorros.",
        "El ratón casero (Mus musculus) tiene vientre grisáceo, orejas menores y olor fuerte; el topillo (Microtus) tiene cola corta, orejas ocultas y hocico romo; Apodemus flavicollis tiene collar amarillo en el cuello.",
        "Ubicuo y abundante; ingeniero de ecosistemas (dispersión de semillas, presa base); plaga puntual en cultivos y almacenes; no amenazado."
      ]
    },
    {
      "id": "canis-lupus",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/canis-lupus.webp",
        "img/canis-lupus-1.webp"
      ],
      "nombre": "Canis lupus",
      "alternativas": [
        "Lobo",
        "Lobo ibérico",
        "Lobo gris"
      ],
      "prioridad": "A",
      "comunidades": [
        "Asturias",
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Carnivora",
      "cientifico": "Canis lupus signatus",
      "pistas": [
        "Cánido grande, pelaje pardo ceniciento, cola tupida y mirada frontal; marcas faciales oscuras y orejas erguidas.",
        "Vive en manada jerarquizada; aúlla para cohesionar grupo y marcar territorio; depredador tope."
      ],
      "info": [
        "Mamífero carnívoro de la familia Canidae, orden Carnivora; subespecie ibérica C. l. signatus.",
        "Cuerpo robusto, pelaje denso gris pardo con tonos ocre; cabeza ancha, hocico alargado, orejas erguidas y triangulares; cola tupida caída; patas largas; huella simétrica con 4 dedos y uñas visibles.",
        "Sierras, montañas y mesetas con cobertura forestal y ungulados; noroeste peninsular (Galicia, Asturias, Castilla y León, Cantabria) y Sierra Morena; en expansión hacia el sur y este.",
        "Social, manada familiar (pareja alfa + crías); caza cooperativa de ciervos, corzos y jabalíes; territorio 100-500 km²; celo en febrero-marzo; 4-7 lobatos; dispersión juvenil a los 1-2 años.",
        "El perro (Canis familiaris) es domesticado, gran variabilidad morfológica, no forma manadas funcionales; el zorro (Vulpes vulpes) es menor, cola muy tupida, pupilas verticales y huella asimétrica.",
        "Especie emblemática de la fauna ibérica; conflicto ganadero histórico; protegida estrictamente (Annex II/IV Hábitats, LESRPE); planes de conservación y gestión de daños."
      ]
    },
    {
      "id": "globicephala-melas",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/globicephala-melas.webp"
      ],
      "nombre": "Globicephala melas",
      "alternativas": [
        "Calderón común",
        "Ballena piloto",
        "Calderón de aleta larga"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Cetacea",
      "cientifico": "Globicephala melas",
      "pistas": [
        "Cetáceo negro, cabeza bulbosa (melón) y dorsal baja y redondeada muy adelante; mancha gris en forma de ancla.",
        "Muy social, grupos familiares estables; zambulle profundo tras calamares; varamientos frecuentes en costas gallegas."
      ],
      "info": [
        "Mamífero cetáceo odontoceto de la familia Delphinidae, orden Cetacea.",
        "Cuerpo robusto, negro brillante; cabeza globosa (melón prominente) sin pico diferenciado; aleta dorsal baja, ancha, falciforme, insertada en el tercio anterior; mancha gris ventral en forma de ancla; aletas pectorales largas (1/5 del cuerpo).",
        "Aguas profundas de talud y cuenca oceánica del Atlántico norte; en España, frecuente en aguas gallegas, cantábricas y del golfo de Vizcaya; sigue masas de calamar.",
        "Altamente social, grupos matrilineales de 10-50 individuos (a veces centenares); zambulle a 600-1000 m tras cefalópodos; comunicación acústica compleja; vivíparo, 1 cría cada 3-5 años.",
        "El calderón tropical (Globicephala macrorhynchus) tiene aletas pectorales más cortas y melón menos abultado; la orca (Orcinus orca) tiene aleta dorsal alta y recta (machos) y patrón negro-blanco contrastado.",
        "Especie de varamientos masivos enigmáticos; sensible a ruido submarino (sonares, sísmica) y captura accidental; Annex II/IV Hábitats; Annex I CITES."
      ]
    },
    {
      "id": "macaca-sylvanus",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/macaca-sylvanus.webp",
        "img/macaca-sylvanus-1.webp"
      ],
      "nombre": "Macaca sylvanus",
      "alternativas": [
        "Mono de Gibraltar",
        "Macaque de Berbería",
        "Mono magot"
      ],
      "prioridad": "A",
      "comunidades": [
        "Asturias",
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Primates",
      "cientifico": "Macaca sylvanus",
      "pistas": [
        "Primate terrestre sin cola, pelaje pardo amarillento y cara rosada desnuda; bolsas mejillares para guardar comida.",
        "Único primate no humano libre en Europa (Peñón); grupos matrilineales; aseo mutuo para reforzar lazos."
      ],
      "info": [
        "Mamífero primate de la familia Cercopithecidae, orden Primates.",
        "Cuerpo robusto, pelaje denso pardo grisáceo a amarillento; cara rosada desnuda; ausencia total de cola (apenas tubérculo); bolsas mejillares; manos y pies prensiles con uñas planas.",
        "Bosques de encina, alcornocal y pinar mediterráneo de Marruecos, Argelia y Gibraltar (población introducida pero naturalizada); roquedos y zonas abiertas adyacentes.",
        "Diurno, terrestre y arborícola; omnívoro (frutos, semillas, raíces, invertebrados, pequeños vertebrados); grupos multimacho-multifembra (20-80) con jerarquía matrilineal; aseo social intenso; 1 cría tras 5-6 meses gestación.",
        "Los macacos de Gibraltar son la única población europea; los babuinos (Papio) tienen hocico alargado, cola larga y callosidades isquiáticas; los langures (Semnopithecus) son asiáticos y tienen cola larga.",
        "En Gibraltar, población gestionada (control de natalidad, alimentación suplementaria); en norte de África, en peligro por pérdida de hábitat y captura; Annex II/IV Hábitats; CITES II."
      ]
    },
    {
      "id": "eliomys-quercinus",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/eliomys-quercinus-1.webp"
      ],
      "nombre": "Eliomys quercinus",
      "alternativas": [
        "Lirón careto",
        "Lirón de jardín",
        "Ratón de las avellanas"
      ],
      "prioridad": "A",
      "comunidades": [
        "Asturias",
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Rodentia",
      "cientifico": "Eliomys quercinus",
      "pistas": [
        "Roedor mediano, pelaje grisáceo con máscara negra alrededor de los ojos y cola con penacho terminal.",
        "Hiberna varios meses; trepa y salta entre ramas; omnívoro oportunista; chirridos agudos si molestado."
      ],
      "info": [
        "Mamífero roedor de la familia Gliridae, orden Rodentia.",
        "Cuerpo 10-15 cm, pelaje gris pardo dorsal, flancos rojizos, vientre blanco; máscara negra conspicua alrededor de ojos; cola larga con penacho terminal bicolor (pelo negro y blanco); orejas grandes y redondeadas.",
        "Bosques caducifolios, coniferas, matorrales, huertos, muros de piedra, edificios rurales; norte y centro peninsular, ausente en sureste árido y Baleares/Canarias; hasta 2000 m.",
        "Nocturno, arborícola y terrófilo; hiberna (octubre-abril) en nidos esféricos o grietas; omnívoro (frutos, semillas, invertebrados, huevos, carroña); 2-8 crías en primavera; longevidad 3-5 años.",
        "El lirón gris (Glis glis) es mayor, pelaje gris uniforme, carece de máscara facial y cola sin penacho; la musaraña (Crocidura) tiene hocico alargado, dientes rojizos y no es roedor.",
        "Común pero discreto; indicador de madurez forestal; plaga menor en frutales; protegido por Convenio de Berna (Annex III); Annex IV Hábitats en algunas regiones."
      ]
    },
    {
      "id": "felis-silvestris",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/felis-silvestris.webp"
      ],
      "nombre": "Felis silvestris",
      "alternativas": [
        "Gato montés",
        "Gato silvestre",
        "Gato montés europeo"
      ],
      "prioridad": "A",
      "comunidades": [
        "Castilla y León",
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Carnivora",
      "cientifico": "Felis silvestris silvestris",
      "pistas": [
        "Felino mediano, pelaje atigrado grisáceo con raya dorsal negra y cola anillada de punta negra; complexión robusta.",
        "Cráneo más ancho y robusto; bosques maduros y matorrales; evita zonas humanizadas; hibridación con doméstico."
      ],
      "info": [
        "Mamífero carnívoro de la familia Felidae, orden Carnivora; subespecie europea F. s. silvestris.",
        "Pelaje gris pardo con atigrado difuso, raya dorsal negra continua desde cuello a base de cola; cola gruesa con 3-5 anillos negros y punta negra; patas robustas; cráneo ancho, mandíbula potente; talla mayor que gato doméstico.",
        "Bosques caducifolios y mediterráneos maduros con claros, matorrales densos, roquedos; norte y centro peninsular, Sierra Morena; evita áreas agrícolas intensivas y urbanas; hasta 2000 m.",
        "Solitario, territorial, crepuscular/nocturno; especialista en micromamíferos (topillos, ratones); complementa con conejos, aves, reptiles; 2-5 crías en primavera; longevidad 10-12 años.",
        "El gato doméstico (Felis catus) es menor, pelaje muy variable, cola fina y punta no necesariamente negra, cráneo más estrecho; hibridación frecuente amenaza la pureza genética; el lince (Lynx pardinus) es mucho mayor, penacho auricular, barbas laterales y cola muy corta.",
        "Especie emblemática de bosque mediterráneo; amenazada por hibridación, atropellos, persecución y fragmentación; Annex II/IV Hábitats; incluida en el LESRPE (protección estatal)."
      ]
    },
    {
      "id": "martes-foina",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/martes-foina-1.webp"
      ],
      "nombre": "Martes foina",
      "alternativas": [
        "Marta de collar",
        "Comadreja de collar",
        "Fouina"
      ],
      "prioridad": "A",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Carnivora",
      "cientifico": "Martes foina",
      "pistas": [
        "Mustélido esbelto, pelaje pardo grisáceo con gola blanca bifurcada en el pecho; orejas redondeadas y cola tupida.",
        "Más antropófila que su congéner; entra en graneros y desvanes; omnívora oportunista; gritos agudos si acorralada."
      ],
      "info": [
        "Mamífero carnívoro de la familia Mustelidae, orden Carnivora.",
        "Cuerpo alargado, patas cortas; pelaje pardo grisáceo (más claro que la marta); gola blanca conspicua, a menudo bifurcada en dos brazos hacia los hombros; orejas redondeadas con borde blanco; cola tupida; planta de pies desnuda.",
        "Mosaico de bosque, matorral, cultivos, zonas periurbanas, roquedos; toda la Península salvo suroeste extremo; desde el nivel del mar hasta 2000 m; más tolerante a hábitat abierto que la marta.",
        "Nocturna, solitaria, trepa bien; omnívora oportunista (micromamíferos, frutos, invertebrados, aves, carroña, basura); 2-4 crías en primavera; longevidad 10-12 años; territorial, marca con glándulas anales.",
        "La marta (Martes martes) tiene gola amarilla/naranja indistinguible, orejas puntiagudas, planta de pies peluda y prefiere bosque maduro; el tejón (Meles meles) es corpulento, cara blanca con franjas negras y cola corta.",
        "Común y adaptable; conflicto puntual en granjas avícolas y colmenares; especie cinegética en algunas comunidades; Annex V Hábitats; indicadora de conectividad de hábitats."
      ]
    },
    {
      "id": "megaptera-novaeangliae",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/megaptera-novaeangliae.webp",
        "img/megaptera-novaeangliae-1.webp"
      ],
      "nombre": "Megaptera novaeangliae",
      "alternativas": [
        "Ballena jorobada",
        "Yubarta",
        "Ballena cantora"
      ],
      "prioridad": "A",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Cetacea",
      "cientifico": "Megaptera novaeangliae",
      "pistas": [
        "Gran misticeto, aletas pectorales enormes (1/3 del cuerpo) y cabeza con tubérculos; salto y canto complejo.",
        "Migra miles de km entre áreas de alimentación y cría; alimentación por red de burbujas cooperativa."
      ],
      "info": [
        "Mamífero cetáceo misticeto de la familia Balaenopteridae, orden Cetacea.",
        "Cuerpo robusto, negro dorsalmente, blanco ventralmente variable; aletas pectorales extremadamente largas (hasta 1/3 del cuerpo) con bordes festoneados; cabeza ancha con tubérculos sensoriales; aleta dorsal baja y variable; surcos ventrales anchos (14-35).",
        "Cosmopolita; en Atlántico norte, alimentación en aguas subpolares (Islandia, Noruega, Groenlandia) y cría en Caribe/Cabo Verde; en España, paso migratorio por aguas gallegas y cantábricas (invierno-primavera).",
        "Filtrador de krill y peces pequeños (arenques, lanzas); técnica de red de burbujas cooperativa; canto complejo y aprendido de los machos en áreas de cría; migración de hasta 8000 km; 1 cría cada 2-3 años.",
        "La ballena azul (Balaenoptera musculus) es mayor, gris azulado, aleta dorsal minúscula y soplo altísimo; la ballena de aleta (B. physalus) tiene asimetría de color en la cabeza y aleta dorsal más falciforme.",
        "Recuperación notable tras moratoria ballenera; amenazas: enmalle en artes, colisiones, ruido submarino, cambio climático (krill); Annex I CITES, Annex II/IV Hábitats, CMS."
      ]
    },
    {
      "id": "escherichia-coli",
      "tipo": "histologia",
      "categoria": "Microorganismos",
      "imagenes": [
        "img/escherichia-coli-1.webp",
        "img/escherichia-coli-2.webp"
      ],
      "nombre": "Escherichia coli",
      "alternativas": [
        "E. coli",
        "Colibacilo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Bacteria",
      "grupo": "Bacterias",
      "orden": "Enterobacterales",
      "cientifico": "Escherichia coli",
      "pistas": [
        "Bastoncillos diminutos, solos o en parejas, teñidos de rosa tras tinción diferencial.",
        "Crece en placas rojas brillantes en medio MacConkey; fermenta lactosa y produce gas."
      ],
      "info": [
        "Bacteria Gram negativa, bacilo facultativo anaerobio, familia Enterobacteriaceae.",
        "Tinción de Gram; aumento de 1000x (inmersión en aceite).",
        "Bastoncillos rectos de 1-2 µm, Gram negativos (rosa), no esporulados, flagelados (móviles).",
        "Salmonella y Shigella no fermentan lactosa en MacConkey (colonias incoloras); este sí.",
        "Comensal del intestino humano; cepas patógenas causan diarrea, infecciones urinarias, sepsis.",
        "Intestino grueso de humanos y animales de sangre caliente; agua y alimentos contaminados."
      ]
    },
    {
      "id": "spirulina-sp",
      "tipo": "histologia",
      "categoria": "Microorganismos",
      "imagenes": [
        "img/spirulina-sp-1.webp",
        "img/spirulina-sp-2.webp"
      ],
      "nombre": "Spirulina sp.",
      "alternativas": [
        "Arthrospira",
        "Espirulina",
        "Cianobacteria espiral"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Bacteria",
      "grupo": "Cianobacterias",
      "orden": "Spirulinales",
      "cientifico": "Spirulina sp.",
      "pistas": [
        "Filamentos helicoidales azul-verdosos, de anchura constante, que giran sobre sí mismos.",
        "No tienen heterocistos; los filamentos se mueven por rotación y deslizamiento."
      ],
      "info": [
        "Cianobacteria (alga verdeazul) filamentososa, helicoidal, no heterocística.",
        "Microscopía de campo claro o contraste de fase; aumento de 400-1000x.",
        "Filamentos (tricomas) en espiral regular, 3-12 µm de ancho; clorofila a y ficocianina.",
        "Oscillatoria es recta, no helicoidal; Anabaena tiene heterocistos para fijar nitrógeno.",
        "Fotosíntesis oxigénica; biomasa rica en proteínas, usada como suplemento alimenticio.",
        "Aguas alcalinas, salobres y calientes de lagos tropicales y subtropicales (ej. lago Chad, Texcoco)."
      ]
    },
    {
      "id": "vorticella-sp",
      "tipo": "histologia",
      "categoria": "Microorganismos",
      "imagenes": [
        "img/vorticella-sp-1.webp"
      ],
      "nombre": "Vorticella sp.",
      "alternativas": [
        "Vorticela",
        "Ciliado pedunculado",
        "Campanilla"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Protoctista",
      "grupo": "Ciliados",
      "orden": "Sessilida",
      "cientifico": "Vorticella sp.",
      "pistas": [
        "Elemento en forma de copa sobre un tallo contráctil que se enrosca como un resorte.",
        "El borde de la copa tiene un doble anillo de cilios que crea corriente para atraer bacterias."
      ],
      "info": [
        "Protozoo ciliado sésil, orden Sessilida, familia Vorticellidae.",
        "Microscopía de campo claro o contraste de fase; aumento de 200-400x.",
        "Zooide acampanado con peristoma ciliado; pedúnculo contráctil con espasmonema (se contrae en espiral).",
        "Carchesium forma colonias ramificadas; este es solitario (uno por pedúnculo).",
        "Filtra bacterias y partículas con la corriente ciliada; se contrae ante estímulos.",
        "Aguas dulces estancadas o lentas, fijada a plantas, algas o sustratos sumergidos."
      ]
    },
    {
      "id": "clostridium-tetani",
      "tipo": "histologia",
      "categoria": "Microorganismos",
      "imagenes": [
        "img/clostridium-tetani-1.webp"
      ],
      "nombre": "Clostridium tetani",
      "alternativas": [
        "Bacilo tetánico",
        "Clostridio tetánico"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Bacteria",
      "grupo": "Bacterias",
      "orden": "Clostridiales",
      "cientifico": "Clostridium tetani",
      "pistas": [
        "Bastoncillos Gram positivos con espora terminal que les da forma de raqueta.",
        "Anaerobio estricto; la espora resiste calor y desinfectantes; produce neurotoxina."
      ],
      "info": [
        "Bacteria Gram positiva, anaerobio estricto, esporulador, familia Clostridiaceae.",
        "Tinción de Gram; aumento de 1000x (inmersión en aceite).",
        "Bastoncillos delgados, Gram positivos (violeta), espora subterminal/terminal que abulta (forma raqueta).",
        "Clostridium botulinum tiene espora subterminal y forma de raqueta más ancha; C. perfringens no esporula en cultivo rutinario.",
        "Produce tetanospasmina (neurotoxina) que bloquea la inhibición GABA/glicina → espasmos y rigidez.",
        "Suelo, intestino de herbívoros, heces; entra por heridas contaminadas (tétanos)."
      ]
    },
    {
      "id": "virus-bacteriofago",
      "tipo": "histologia",
      "categoria": "Microorganismos",
      "imagenes": [
        "img/virus-bacteriofago-1.webp",
        "img/virus-bacteriofago-2.webp"
      ],
      "nombre": "Tequatrovirus T4",
      "alternativas": [
        "Fago T4",
        "Virus de bacterias",
        "Bacteriófago colifago"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Heunggongvirae",
      "grupo": "Caudoviricetes",
      "orden": "Pantevenvirales",
      "cientifico": "Tequatrovirus T4",
      "pistas": [
        "Partícula compleja: cabeza icosaédrica, cola contráctil con placa basal y fibras largas.",
        "Solo se ve al microscopio electrónico; la cola se contrae como una jeringa al infectar."
      ],
      "info": [
        "Virus que infecta bacterias (Escherichia coli); reino Heunggongvirae (realm Duplodnaviria), clase Caudoviricetes, orden Pantevenvirales, familia Straboviridae.",
        "Microscopía electrónica de transmisión; aumento de 50000-100000x.",
        "Cabeza icosaédrica (cápside) con ADN ds; cola contráctil, placa basal, 6 fibras de cola para adsorción.",
        "Los fagos filamentosos (M13) son hilos flexibles; los fagos con cola corta (Podoviridae) no tienen cola contráctil.",
        "Ciclo lítico: adsorbe, inyecta ADN, replica, lisa la bacteria y libera ~100-200 viriones nuevos.",
        "Entornos con bacterias huésped: intestino, aguas residuales, suelo, alimentos."
      ]
    },
    {
      "id": "malaquita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/malaquita-1.webp",
        "img/malaquita-2.webp",
        "img/malaquita-3.webp"
      ],
      "nombre": "Malaquita",
      "prioridad": "A",
      "comunidades": [
        "Andalucía",
        "Galicia"
      ],
      "pistas": [
        "Mineral verde de brillo sedoso que tapiza las rocas en bolitas o costras redondeadas.",
        "Piedra verde que da efervescencia con los ácidos; aparece donde se alteran los minerales de cobre."
      ],
      "info": [
        "Carbonato de cobre hidratado, Cu2CO3(OH)2; clase de los carbonatos.",
        "Cristales monoclínicos finos y aciculares; suele formar agregados botrioidales o fibrosos.",
        "Verde vivo; brillo sedoso o adamantino; dureza 3,5–4; raya verde clara; efervesce con ácidos.",
        "Se distingue de la azurita (azul) y de la crisocola por su intenso color verde y su raya verde.",
        "Mineral secundario: se forma en la zona de oxidación de los yacimientos de cobre.",
        "Mena secundaria de cobre; buenos ejemplares en el Congo, Tsumeb (Namibia) y los Urales."
      ]
    },
    {
      "id": "celestina",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/celestina-1.webp",
        "img/celestina-3.webp"
      ],
      "nombre": "Celestina",
      "prioridad": "A",
      "comunidades": [
        "Andalucía",
        "Cantabria"
      ],
      "pistas": [
        "Cristales azulados pálidos y pesados que tapizan geodas, a menudo junto al azufre.",
        "Da color rojo a la llama; es un sulfato de un metal poco común, usado en pantallas y señales."
      ],
      "info": [
        "Sulfato de estroncio, SrSO4; clase de los sulfatos.",
        "Cristales rómbicos tabulares o prismáticos; también masiva o fibrosa, en geodas.",
        "Incolora o azulada; brillo vítreo; dureza 3–3,5; densidad alta (3,9–4,0); colora la llama de rojo.",
        "Se distingue de la baritina y del yeso por su tinte azul pálido y su peso (lleva estroncio).",
        "De origen sedimentario-evaporítico: precipita junto a yeso, halita y azufre; también en filones.",
        "Mena de estroncio (fuegos artificiales, imanes); en Madagascar, Sicilia y Montevive (Granada)."
      ]
    },
    {
      "id": "fluorita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/fluorita-1.webp",
        "img/fluorita-2.webp",
        "img/fluorita-3.webp"
      ],
      "nombre": "Fluorita",
      "prioridad": "A",
      "comunidades": [
        "Andalucía",
        "Galicia"
      ],
      "pistas": [
        "Cristales cúbicos de colores vivos que a veces brillan con luz ultravioleta.",
        "Se parte en trozos con forma de doble pirámide; es el mineral de un elemento que llevan las pastas de dientes."
      ],
      "info": [
        "Fluoruro de calcio, CaF2; clase de los haluros.",
        "Cristales cúbicos, a veces octaédricos, con exfoliación perfecta en octaedros.",
        "Muy variada de color (verde, violeta, azul, amarilla); dureza 4; a menudo fluorescente con luz UV.",
        "Se distingue de la calcita y del cuarzo por su dureza 4 y su exfoliación en octaedros.",
        "De origen hidrotermal: rellena filones y cavidades con galena, blenda y baritina.",
        "Fuente de flúor, fundente en siderurgia y vidrio; se talla como gema; en Asturias (La Collada, Berbes)."
      ]
    },
    {
      "id": "hematites",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/hematites-1.webp",
        "img/hematites-2.webp",
        "img/hematites-3.webp"
      ],
      "nombre": "Hematites",
      "alternativas": [
        "Oligisto",
        "Especularita"
      ],
      "prioridad": "A",
      "comunidades": [
        "Andalucía",
        "Galicia"
      ],
      "pistas": [
        "Mineral oscuro, a veces en bolitas brillantes, que deja una raya roja al rozarlo.",
        "Su raya es roja y no atrae al imán; es la mena principal de un metal muy usado en construcción."
      ],
      "info": [
        "Óxido de hierro, Fe2O3; clase de los óxidos.",
        "Cristales romboédricos (especularita); también masiva, botrioidal u oolítica.",
        "Gris metálico a rojo oscuro; brillo metálico; dureza 5–6,5; raya roja.",
        "Se distingue de la magnetita por su raya roja y por no ser magnética.",
        "Se forma en ambientes sedimentarios (hierro bandeado), hidrotermales y metamórficos.",
        "Principal mena de hierro; se usa también como pigmento rojo (ocre)."
      ]
    },
    {
      "id": "lepidolita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/lepidolita-1.webp",
        "img/lepidolita-2.webp",
        "img/lepidolita-3.webp"
      ],
      "nombre": "Lepidolita",
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Galicia"
      ],
      "pistas": [
        "Mineral de color lila que se separa en láminas finas y brillantes, típico de las pegmatitas.",
        "De él se extrae el metal ligero de las baterías; su color lo distingue de las demás micas."
      ],
      "info": [
        "Mica lilinífera: filosilicato de litio y aluminio, K(Li,Al)3(Al,Si)4O10(F,OH)2.",
        "Masas escamosas y hojosas, de color lila o rosado.",
        "Exfoliación basal perfecta en láminas finas y flexibles; brillo perlado; dureza 2,5–4.",
        "Se distingue de la moscovita y de la biotita por su color lila o rosado.",
        "Se forma en pegmatitas, junto al cuarzo, feldespato y turmalina.",
        "Mena de litio (baterías y vidrios); también se colecciona por su color."
      ]
    },
    {
      "id": "estaurolita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/estaurolita-1.webp",
        "img/estaurolita-2.webp"
      ],
      "nombre": "Estaurolita",
      "prioridad": "A",
      "comunidades": [
        "Cantabria"
      ],
      "pistas": [
        "Mineral pardo que forma cristales en forma de aspa dentro de rocas metamórficas.",
        "Es un silicato duro y sin exfoliación que aparece en esquistos, a menudo maclado en cruz."
      ],
      "info": [
        "Nesosilicato de hierro y aluminio; clase de los silicatos.",
        "Cristales prismáticos, a menudo maclados en aspa (cruz de San Andrés).",
        "Pardo rojizo a pardo oscuro; brillo vítreo a resinoso; dureza 7–7,5.",
        "Sus maclas en aspa, casi únicas, la distinguen de la andalucita y del granate.",
        "Mineral metamórfico: se forma en esquistos por metamorfismo regional.",
        "Sin uso industrial; es un buen indicador de metamorfismo y se busca por sus maclas."
      ]
    },
    {
      "id": "goethita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/goethita-3.webp"
      ],
      "nombre": "Goethita",
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "pistas": [
        "Mineral terroso pardo o negruzco, a veces en bolitas, típico de zonas oxidadas.",
        "Su raya es parda-amarilla; es un hidróxido de hierro, base de la limonita y de los ocres."
      ],
      "info": [
        "Hidróxido de hierro, FeO(OH); clase de los óxidos-hidróxidos.",
        "Masiva, terrosa o botrioidal; también en cristales aciculares.",
        "Pardo a negro; raya parda-amarilla; brillo mate o sedoso; dureza 5–5,5.",
        "Se distingue de la hematites (raya roja) por su raya parda-amarilla.",
        "Mineral de alteración: se forma al oxidarse otros minerales de hierro; también sedimentario.",
        "Mena de hierro y pigmento ocre; es el componente principal de la limonita."
      ]
    },
    {
      "id": "pirolusita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/pirolusita-3.webp"
      ],
      "nombre": "Pirolusita",
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "pistas": [
        "Mineral negro terroso o en ramificaciones de árbol (dendritas) sobre las rocas.",
        "Su raya es negra; es la mena principal de un metal usado en aceros, pilas y vidrios."
      ],
      "info": [
        "Óxido de manganeso, MnO2; clase de los óxidos.",
        "Masiva, terrosa o botrioidal; también en cristales prismáticos.",
        "Negra; raya negra; brillo metálico a mate; dureza 2 (terrosa) a 6,5 (cristales).",
        "Muy blanda en su forma terrosa; su raya negra y sus dendritas la distinguen.",
        "De origen sedimentario e hidrotermal; forma dendritas y nódulos en las rocas.",
        "Mena principal de manganeso (pilas, acero, vidrio); da el negro a muchos pigmentos."
      ]
    },
    {
      "id": "pholas-dactylus",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/pholas-dactylus-1.webp"
      ],
      "nombre": "Pholas dactylus",
      "alternativas": [
        "Almeja brava",
        "Barrena",
        "Folas"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Myida",
      "cientifico": "Pholas dactylus",
      "pistas": [
        "Vive dentro de un agujero que taladra en la roca blanda; su concha es blanca y erizada de estrías.",
        "En la oscuridad emite una luz azul verdosa; es muy sensible a la luz y se retrae al descubrirla."
      ],
      "info": [
        "Molusco bivalvo perforador de la familia Pholadidae.",
        "Concha oval, blanca y alargada, con la superficie erizada de estrías; llega a los 15 cm.",
        "Perfora rocas blandas, areniscas y madera sumergida del Mediterráneo y del Atlántico.",
        "Vive dentro de la galería que excava; filtra el agua con sus sifones y es muy sensible a la luz.",
        "Su concha erizada y la hendidura para el pie la separan de las demás almejas.",
        "Es bioluminiscente: brilla en la oscuridad con una luz azul verdosa."
      ]
    },
    {
      "id": "felimare-cantabrica",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/felimare-cantabrica-1.webp",
        "img/felimare-cantabrica-2.webp"
      ],
      "nombre": "Felimare cantabrica",
      "alternativas": [
        "Babosa de mar",
        "Hypselodoris cantabrica"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Gastropoda",
      "orden": "Nudibranchia",
      "cientifico": "Felimare cantabrica",
      "pistas": [
        "Molusco sin concha, de color azul vivo con líneas amarillas; repta sobre las rocas del fondo.",
        "Respira por penachos que asoman del dorso y se alimenta de esponjas."
      ],
      "info": [
        "Molusco gasterópodo nudibranquio de la familia Chromodorididae.",
        "Cuerpo azul con líneas amarillas y manchas blancas; sin concha externa, con rinóforos y branquias.",
        "Fondos rocosos y praderas marinas del Cantábrico y del Atlántico ibérico.",
        "Se alimenta de esponjas; es hermafrodita y pone cintas de huevos.",
        "Su dibujo azul con líneas amarillas la distingue de otras babosas de mar.",
        "Antes se llamaba Hypselodoris cantabrica; su nombre alude a Cantabria."
      ]
    },
    {
      "id": "loligo-vulgaris",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/loligo-vulgaris-1.webp",
        "img/loligo-vulgaris-2.webp"
      ],
      "nombre": "Loligo vulgaris",
      "alternativas": [
        "Calamar común",
        "Calamar europeo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Cephalopoda",
      "orden": "Loliginidae",
      "cientifico": "Loligo vulgaris",
      "pistas": [
        "Cefalópodo alargado con dos aletas en forma de rombo en la punta y diez brazos con ventosas.",
        "Nada en bancos, cambia de color y suelta tinta oscura para escapar de los depredadores."
      ],
      "info": [
        "Molusco cefalópodo de la familia Loliginidae.",
        "Cuerpo cilíndrico con aletas romboidales en la punta y diez brazos con ventosas; manto de hasta 40 cm.",
        "Aguas costeras del Atlántico nororiental y del Mediterráneo, desde la superficie hasta unos 500 m.",
        "Nada en grupos, cambia de color y expulsa tinta para huir; captura peces y crustáceos.",
        "Sus aletas romboidales, que ocupan dos tercios del manto, lo separan de sepias y pulpos.",
        "Es una de las especies de cefalópodos más pescadas y consumidas."
      ]
    },
    {
      "id": "haliotis-tuberculata",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/haliotis-tuberculata-1.webp",
        "img/haliotis-tuberculata-2.webp"
      ],
      "nombre": "Haliotis tuberculata",
      "alternativas": [
        "Oreja de mar",
        "Señorina",
        "Abulón"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Gastropoda",
      "orden": "Haliotidae",
      "cientifico": "Haliotis tuberculata",
      "pistas": [
        "Su concha plana, con una fila de agujeros por los que asoman tentáculos, tiene el interior nacarado.",
        "Vive agarrada a las rocas del fondo y raspa las algas con una lengua áspera."
      ],
      "info": [
        "Molusco gasterópodo marino de la familia Haliotidae.",
        "Concha plana en espiral con una hilera de agujeros por donde asoman los tentáculos; interior nacarado.",
        "Fondos rocosos y praderas marinas del Atlántico nororiental y del Mediterráneo, hasta 25 m.",
        "Herbívoro; raspa las algas del fondo con su rádula y se fija a la roca con un pie musculoso.",
        "La hilera de orificios de la concha es exclusiva de las orejas de mar.",
        "Su concha se usa como adorno y su cultivo está en expansión."
      ]
    },
    {
      "id": "araneus-diadematus",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/araneus-diadematus-1.webp",
        "img/araneus-diadematus-2.webp"
      ],
      "nombre": "Araneus diadematus",
      "alternativas": [
        "Araña de la cruz",
        "Araña de jardín"
      ],
      "prioridad": "A",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Arachnida",
      "orden": "Araneae",
      "cientifico": "Araneus diadematus",
      "pistas": [
        "Teje una tela circular entre las ramas; el abdomen es pardo-anaranjado con manchas blancas en aspa.",
        "No es peligrosa; chupa los insectos que caen en su red y muere al terminar la puesta."
      ],
      "info": [
        "Arácnido (araña) de la familia Araneidae, las que tejen telas orbiculares.",
        "Abdomen globoso pardo-anaranjado con una cruz de manchas blancas en el dorso.",
        "Setos, jardines y bosques de toda Europa; tiende su tela circular entre ramas y muros.",
        "Espera en el centro o al borde de la tela; captura insectos voladores y muere tras la puesta.",
        "La cruz blanca del dorso la distingue de otras arañas de aspecto parecido.",
        "No es peligrosa para el ser humano; su seda es muy elástica y resistente."
      ]
    },
    {
      "id": "argiope-bruennichi",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/argiope-bruennichi-1.webp",
        "img/argiope-bruennichi-2.webp"
      ],
      "nombre": "Argiope bruennichi",
      "alternativas": [
        "Araña tigre",
        "Araña avispa"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Arachnida",
      "orden": "Araneae",
      "cientifico": "Argiope bruennichi",
      "pistas": [
        "Cuelga de una red entre hierbas altas; su abdomen tiene franjas amarillas, negras y blancas.",
        "En el centro de la tela dibuja un zigzag blanco; la hembra es mucho mayor que el macho."
      ],
      "info": [
        "Arácnido (araña) de la familia Araneidae, tejedora de telas orbiculares.",
        "Abdomen con bandas amarillas, negras y blancas, como una avispa; patas rayadas.",
        "Herbazales altos, juncos y bordes de cultivo; frecuente en toda la Península en verano.",
        "Teje una tela con un zigzag blanco (estabilimento) en el centro; la hembra es mucho mayor que el macho.",
        "Sus franjas de avispa y el zigzag de la tela la separan de otras arañas de jardín.",
        "Su picadura apenas molesta; el zigzag quizá atrae insectos o avisa a las aves."
      ]
    },
    {
      "id": "carcinus-maenas",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/carcinus-maenas-1.webp",
        "img/carcinus-maenas-2.webp"
      ],
      "nombre": "Carcinus maenas",
      "alternativas": [
        "Cangrejo verde",
        "Cangrejo común"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Castilla y León",
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Malacostraca",
      "orden": "Decapoda",
      "cientifico": "Carcinus maenas",
      "pistas": [
        "Caparazón oscuro, más ancho que largo; vive en las charcas de la orilla, entre las piedras.",
        "Tiene tres lóbulos redondeados entre los ojos y cinco dientes a cada lado del caparazón."
      ],
      "info": [
        "Crustáceo decápodo (cangrejo) de la familia Carcinidae.",
        "Caparazón verde oscuro, más ancho que largo, con cinco dientes a cada lado y pinzas fuertes.",
        "Charcas y fondos de la zona intermareal y somera de las costas atlánticas; aguanta salinidades variables.",
        "Omnívoro y carroñero; se alimenta de moluscos, gusanos y peces pequeños.",
        "Su frente con tres lóbulos redondeados entre los ojos es muy típica frente a otros cangrejos.",
        "Originario del Atlántico europeo, se ha vuelto invasor en América, África y Australia."
      ]
    },
    {
      "id": "squilla-mantis",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/squilla-mantis-1.webp"
      ],
      "nombre": "Squilla mantis",
      "alternativas": [
        "Galera",
        "Cigala mantis"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Malacostraca",
      "orden": "Stomatopoda",
      "cientifico": "Squilla mantis",
      "pistas": [
        "Crustáceo alargado, amarillento con bordes azules; vive en galerías del fondo marino.",
        "Sus patas delanteras, dentadas y plegables, atrapan presas de un golpe; los ojos van sobre pedúnculos."
      ],
      "info": [
        "Crustáceo estomatópodo de la familia Squillidae.",
        "Cuerpo alargado amarillento o salmón con bordes azules; el segundo par de patas es raptor y dentado.",
        "Fondos fangosos y pedregosos del Mediterráneo y del Atlántico nororiental; vive en galerías.",
        "Depredador; captura gusanos, moluscos y peces con sus pinzas raptoras.",
        "Sus ojos sobre pedúnculos móviles y sus patas delanteras de navaja no aparecen en otros crustáceos.",
        "Se pesca en gran cantidad aunque tiene poca carne; su nombre común es galera."
      ]
    },
    {
      "id": "buthus-occitanus",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/buthus-occitanus-1.webp",
        "img/buthus-occitanus-2.webp"
      ],
      "nombre": "Buthus occitanus",
      "alternativas": [
        "Escorpión común",
        "Alacrán"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Arachnida",
      "orden": "Scorpiones",
      "cientifico": "Buthus occitanus",
      "pistas": [
        "Arácnido amarillento con pinzas finas y una cola que acaba en aguijón; vive bajo las piedras.",
        "Es nocturno y caza insectos; su picadura duele pero no suele ser grave."
      ],
      "info": [
        "Arácnido escorpión de la familia Buthidae.",
        "Cuerpo amarillento u ocre, pinzas delgadas y cola acabada en un aguijón con veneno.",
        "Zonas secas y pedregosas, bajo piedras; en la Península ocupa sobre todo el área levantina y alcanza el suroeste de Francia.",
        "Nocturno y depredador; caza insectos y otros invertebrados y no teje telas.",
        "Sus pinzas finas y su cola con aguijón curvado lo separan de arañas y otros artrópodos.",
        "Su picadura es dolorosa y, aunque no suele ser grave, puede ser peligrosa para menores de cinco años, personas mayores o alérgicas; conviene no manipularlo."
      ]
    },
    {
      "id": "actinia-equina",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/actinia-equina-1.webp",
        "img/actinia-equina-2.webp"
      ],
      "nombre": "Actinia equina",
      "alternativas": [
        "Tomate de mar",
        "Actinia roja"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Anthozoa",
      "orden": "Actiniaria",
      "cientifico": "Actinia equina",
      "pistas": [
        "Animal cilíndrico rojo con tentáculos que recoge al bajar la marea; vive pegado a las rocas.",
        "Con los tentáculos extendidos parece una flor; al tocarla los esconde y queda como una bola."
      ],
      "info": [
        "Cnidario (anémona de mar) de la familia Actiniidae.",
        "Cuerpo cilíndrico rojo con puntos azules en el borde; tentáculos retráctiles.",
        "Rocas y grietas de la zona intermareal, de 0 a 20 m; aguanta la bajamar con los tentáculos recogidos.",
        "Carnívora; paraliza a sus presas con los cnidocitos de los tentáculos y las lleva a la boca.",
        "Cerrada parece un tomate rojo; otras anémonas son mayores o de otros colores.",
        "Su picadura apenas se nota en la piel humana."
      ]
    },
    {
      "id": "arenicola-marina",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/arenicola-marina-1.webp"
      ],
      "nombre": "Arenicola marina",
      "alternativas": [
        "Gusano de arena",
        "Gusano rojo",
        "Arenícola"
      ],
      "prioridad": "A",
      "comunidades": [
        "Castilla y León",
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Polychaeta",
      "orden": "Arenicolidae",
      "cientifico": "Arenicola marina",
      "pistas": [
        "Vive enterrado en la orilla, dentro de un tubo en forma de U; es rojizo y anillado.",
        "Traga la tierra y deja en la superficie montoncitos de sedimento retorcidos."
      ],
      "info": [
        "Anélido poliqueto de la familia Arenicolidae.",
        "Cuerpo cilíndrico y anillado, rojizo, con penachos branquiales; mide entre 12 y 20 cm.",
        "Arena y fango del intermareal, donde excava una galería en forma de U.",
        "Traga sedimento y digiere los restos orgánicos; deja montoncitos de arena en la superficie.",
        "Sus galerías en U y los montículos de arena delatan su presencia aunque no se le vea.",
        "Es un cebo de pesca muy apreciado."
      ]
    },
    {
      "id": "eulalia-viridis",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/eulalia-viridis-1.webp"
      ],
      "nombre": "Eulalia viridis",
      "alternativas": [
        "Gusano verde"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Polychaeta",
      "orden": "Phyllodocida",
      "cientifico": "Eulalia viridis",
      "pistas": [
        "Animal marino alargado y de color esmeralda, con los lados en forma de hoja; se esconde en grietas.",
        "Repta rápido por las rocas y atrapa pequeños invertebrados con una trompa que saca de golpe."
      ],
      "info": [
        "Anélido poliqueto de la familia Phyllodocidae.",
        "Cuerpo alargado de color verde brillante, con muchos segmentos y parápodos en forma de hoja.",
        "Grietas y huecos de rocas del litoral del Atlántico nororiental; citada también en el Mediterráneo.",
        "Depredador; se desplaza rápido y captura pequeños invertebrados con la trompa.",
        "Su color verde intenso y sus parápodos foliáceos lo distinguen de otros poliquetos.",
        "La amplísima distribución que se le atribuía está hoy en revisión."
      ]
    },
    {
      "id": "asterias-rubens",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/asterias-rubens-1.webp",
        "img/asterias-rubens-2.webp"
      ],
      "nombre": "Asterias rubens",
      "alternativas": [
        "Estrella de mar común"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Asteroidea",
      "orden": "Forcipulatida",
      "cientifico": "Asterias rubens",
      "pistas": [
        "Equinodermo de cinco brazos anaranjados cubiertos de espinas; vive en fondos de roca y grava.",
        "Se alimenta de moluscos y puede sacar el estómago para digerirlos; regenera los brazos perdidos."
      ],
      "info": [
        "Equinodermo de la clase Asteroidea, familia Asteriidae.",
        "Cinco brazos acabados en punta, anaranjados o pardos, cubiertos de espinas calcáreas.",
        "Fondos rocosos y de grava de las costas atlánticas europeas, hasta 200 m.",
        "Depredador de moluscos; saca el estómago para digerir a la presa y regenera los brazos perdidos.",
        "Sus cinco brazos puntiagudos con espinas y su tamaño (10 a 30 cm) la separan de otras estrellas.",
        "Es la estrella de mar más común del Atlántico nororiental."
      ]
    },
    {
      "id": "sardina-pilchardus",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/sardina-pilchardus.webp",
        "img/sardina-pilchardus-1.webp"
      ],
      "nombre": "Sardina pilchardus",
      "alternativas": [
        "Sardina",
        "Sardina europea",
        "Sardina común"
      ],
      "prioridad": "A",
      "comunidades": [
        "Asturias",
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Clupeiformes",
      "cientifico": "Sardina pilchardus",
      "pistas": [
        "Pez plateado y alargado de dorso verdoso: fíjate en la fila de manchas oscuras a lo largo del flanco.",
        "Vive en bancos costeros y es clave en la pesca; su opérculo tiene estrías radiadas características."
      ],
      "info": [
        "Pez teleósteo de la familia Clupeidae, orden Clupeiformes.",
        "Cuerpo fusiforme y comprimido, plateado con dorso verdoso y una serie de manchas oscuras en el flanco.",
        "Aguas costeras y pelágicas, forma bancos enormes; desde el Atlántico nororiental hasta el Mediterráneo y el Mar Negro.",
        "Se alimenta de plancton (copépodos, krill); desova en primavera-verano; vida media corta (pocos años).",
        "La anchoa (Engraulis) es más alargada y carece de manchas en el flanco; el arenque (Clupea) es mayor y tiene la boca más terminal.",
        "Especie clave en la red trófica y en la pesca comercial; fluctuaciones poblacionales ligadas a regímenes climáticos."
      ]
    },
    {
      "id": "lophius-piscatorius",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/lophius-piscatorius-1.webp"
      ],
      "nombre": "Lophius piscatorius",
      "alternativas": [
        "Rape",
        "Rape blanco",
        "Peixe sapo",
        "Juliana"
      ],
      "prioridad": "A",
      "comunidades": [
        "Asturias",
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Lophiiformes",
      "cientifico": "Lophius piscatorius",
      "pistas": [
        "Pez de cabeza enorme y boca gigante con dientes hacia atrás: fíjate en el 'cebo' sobre el hocico.",
        "Vive en el fondo marino camuflado; la primera espina dorsal modificada funciona como caña de pescar."
      ],
      "info": [
        "Teleósteo de la familia Lophiidae, orden Lophiiformes.",
        "Cabeza enorme, aplanada y ancha, con boca oblicua armada de dientes recurvados; primer radio dorsal transformado en illicium con esca bioluminiscente.",
        "Fondos arenosos o fangosos de la plataforma y talud (20–1000 m); Atlántico nororiental, Mediterráneo y Mar Negro.",
        "Depredador de emboscada: atrae presas con el illicium y las engulle de un golpe; desova en primavera en gelatinosas masas flotantes.",
        "El rape negro (Lophius budegassa) tiene el peritoneo negro y el illicium más corto; otros lophiiformes tienen el cuerpo más alargado.",
        "Muy valorado en gastronomía (cola de rape); gestionado por cuotas; vulnerable a la sobrepesca por su crecimiento lento y madurez tardía."
      ]
    },
    {
      "id": "osmunda-regalis",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/osmunda-regalis-1.webp",
        "img/osmunda-regalis-2.webp"
      ],
      "nombre": "Osmunda regalis",
      "alternativas": [
        "Helecho real",
        "Osmunda"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Castilla y León",
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Pteridofitas",
      "orden": "Osmundaceae",
      "cientifico": "Osmunda regalis",
      "pistas": [
        "Planta vascular sin flores, de frondes grandes, que vive en suelos encharcados.",
        "Lo más llamativo son los penachos de esporangios marrones del ápice, como flores secas."
      ],
      "info": [
        "Familia Osmundaceae; es un helecho de gran porte (hasta 1,5 o 2 m).",
        "Frondes grandes, bipinnadas, verde claro; los esporangios forman penachos marrones en la punta.",
        "Bosques húmedos, orillas de arroyos y turberas; oeste peninsular y zonas frescas.",
        "Perenne; se reproduce por esporas; los penachos fértiles apicales parecen flores mustias.",
        "Su gran tamaño y las frondes fértiles en el ápice la separan de los demás helechos.",
        "Ornamental; en regresión por pérdida de humedales y protegida en varias comunidades."
      ]
    },
    {
      "id": "lunularia-cruciata",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/lunularia-cruciata-1.webp"
      ],
      "nombre": "Lunularia cruciata",
      "alternativas": [
        "Hepática",
        "Lunularia"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Castilla y León",
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Hepáticas",
      "orden": "Lunulariaceae",
      "cientifico": "Lunularia cruciata",
      "pistas": [
        "Planta pequeña y rastrera, verde, que forma tapices en suelos húmedos y macetas.",
        "En su cara superior lleva unas copitas con yemas; no tiene vasos ni flores."
      ],
      "info": [
        "Hepática (briófito) de la familia Lunulariaceae.",
        "Talo verde y rastrero, lobulado; en la cara superior, copitas (conceptáculos) con yemas.",
        "Suelos húmedos y sombreados, paredes, macetas e invernaderos; muy común.",
        "Se reproduce por esporas y, sobre todo, por yemas que la lluvia lanza desde las copitas.",
        "Otras hepáticas talosas (p. ej. Marchantia) tienen poros y sombrillas; esta no.",
        "Indicadora de humedad; aparece como 'mala hierba' en macetas y viveros."
      ]
    },
    {
      "id": "asplenium-trichomanes",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/asplenium-trichomanes-1.webp",
        "img/asplenium-trichomanes-2.webp"
      ],
      "nombre": "Asplenium trichomanes",
      "alternativas": [
        "Culantrillo",
        "Asplenium"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Pteridofitas",
      "orden": "Aspleniaceae",
      "cientifico": "Asplenium trichomanes",
      "pistas": [
        "Planta vascular pequeña de rocas y paredes, con frondes estrechas de tallo oscuro.",
        "Las frondes salen en manojos; el nervio central es negro y brillante, con hojitas redondeadas."
      ],
      "info": [
        "Familia Aspleniaceae; es un helecho pequeño y perenne.",
        "Frondes estrechas y pinnadas, con el raquis (nervio central) negro y brillante y folíolos redondeados.",
        "Grietas de rocas, paredes y muros viejos, a menudo calizos; común en toda España.",
        "Se reproduce por esporas, en soros alargados en el envés de los folíolos.",
        "El raquis oscuro y brillante la distingue de otros culantrillos de tallo verde.",
        "Ornamental en jardines de rocalla; usada en medicina popular."
      ]
    },
    {
      "id": "briza-minor",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/briza-minor-1.webp",
        "img/briza-minor-2.webp"
      ],
      "nombre": "Briza minor",
      "alternativas": [
        "Caracolillo",
        "Gramínea"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Castilla y León"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Poaceae",
      "cientifico": "Briza minor",
      "pistas": [
        "Hierba anual esbelta, de tallos finos y hojas estrechas, en prados y bordes.",
        "Sus flores cuelgan de ramitas capilares y tiemblan con el viento; parecen gotitas."
      ],
      "info": [
        "Familia Poaceae (gramíneas).",
        "Hierba anual delgada; espiguillas pequeñas, triangulares, colgantes de pedicelos finísimos.",
        "Herbazales y pastizales secos; distribución dispersa en la Península Ibérica.",
        "Anual; florece en primavera; las espiguillas se agitan con la brisa y parecen gotas.",
        "Como Briza media, pero más pequeña y esbelta, y con las espiguillas más triangulares.",
        "Sin interés agrícola; planta de prados y forraje ocasional."
      ]
    },
    {
      "id": "ceterach-officinarum",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/ceterach-officinarum-1.webp",
        "img/ceterach-officinarum-2.webp"
      ],
      "nombre": "Ceterach officinarum",
      "alternativas": [
        "Doradilla",
        "Asplenium ceterach"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Castilla y León"
      ],
      "reino": "Plantae",
      "grupo": "Pteridofitas",
      "orden": "Aspleniaceae",
      "cientifico": "Ceterach officinarum",
      "pistas": [
        "Planta vascular pequeña de muros y rocas secas, con las frondes pegadas a la piedra.",
        "Por el haz es verde; por el envés está cubierta de escamas doradas o rojizas."
      ],
      "info": [
        "Familia Aspleniaceae (helecho); hoy se llama Asplenium ceterach.",
        "Frondes lobuladas de 5 a 20 cm, con el haz verde y el envés cubierto de escamas doradas.",
        "Grietas de muros, rocas y tapias soleadas; muy resistente a la sequía.",
        "Revive con la lluvia: las frondes se enrollan en seco y se despliegan al humedecerse.",
        "El envés escamoso y dorado la distingue de los demás helechos de muro.",
        "Usada en medicina popular como diurética; ornamental en muros y rocallas."
      ]
    },
    {
      "id": "cymbalaria-muralis",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/cymbalaria-muralis-1.webp",
        "img/cymbalaria-muralis-2.webp"
      ],
      "nombre": "Cymbalaria muralis",
      "alternativas": [
        "Hierba del muro",
        "Cimbalaria"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Plantaginaceae",
      "cientifico": "Cymbalaria muralis",
      "pistas": [
        "Planta rastrera de paredes viejas, con hojas redondas y flores pequeñas violáceas.",
        "Sus flores recuerdan a la boca de un dragón y el fruto va a esconderse en las grietas."
      ],
      "info": [
        "Familia Plantaginaceae (antes, escrofulariáceas).",
        "Hojas redondeadas y lobuladas, de nervios claros; flores violáceas con mancha amarilla.",
        "Paredes, tapias y rocas húmedas y sombreadas; común en toda España.",
        "Rastrera y perenne; tras la flor, el pedúnculo esconde el fruto en una grieta.",
        "Sus flores con espolón y labio inferior amarillo la diferencian de otras plantas de pared.",
        "Ornamental; medicinal antiescorbútica en la tradición popular."
      ]
    },
    {
      "id": "dictyota-dichotoma",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/dictyota-dichotoma-1.webp",
        "img/dictyota-dichotoma-2.webp"
      ],
      "nombre": "Dictyota dichotoma",
      "alternativas": [
        "Alga parda",
        "Dictyota"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Castilla y León"
      ],
      "reino": "Chromista",
      "grupo": "Algas pardas",
      "orden": "Dictyotaceae",
      "cientifico": "Dictyota dichotoma",
      "pistas": [
        "Mata de cintas planas y ramificadas, de color pardo amarillento, en charcos de la orilla.",
        "Cada cinta se divide en dos por igual (en horquilla), con el borde algo dentado."
      ],
      "info": [
        "Alga parda (clase Phaeophyceae, familia Dictyotaceae).",
        "Talo plano y membranoso, en cintas que se bifurcan en horquilla (dicotómicas).",
        "Zona intermareal y submareal somera de costas rocosas; Atlántico y Mediterráneo.",
        "Se fija por rizoides; se reproduce por esporas; el color pardo lo da la fucoxantina.",
        "Su ramificación dicotómica la distingue de otras algas pardas de cinta.",
        "Sin gran uso; bioindicadora de aguas limpias en la costa."
      ]
    },
    {
      "id": "lagurus-ovatus",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/lagurus-ovatus-1.webp",
        "img/lagurus-ovatus-2.webp"
      ],
      "nombre": "Lagurus ovatus",
      "alternativas": [
        "Cola de liebre",
        "Lagurus"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Poaceae",
      "cientifico": "Lagurus ovatus",
      "pistas": [
        "Planta de bordes arenosos con una espiga blanda y peluda, como un pequeño copo.",
        "Su inflorescencia es ovalada y suave al tacto, blanco verdosa; tierna y sedosa."
      ],
      "info": [
        "Familia Poaceae (gramíneas).",
        "Hierba anual; inflorescencia ovalada, peluda y sedosa, blanco verdosa.",
        "Arenales, dunas y bordes de camino secos; litoral y zonas cálidas.",
        "Anual; florece en primavera; las inflorescencias secas se usan en ramos.",
        "Su espiga ovalada y lanuda la distingue de las demás gramíneas de duna.",
        "Ornamental en floristería seca; es propia de arenales costeros."
      ]
    },
    {
      "id": "sorbus-aria",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/sorbus-aria-1.webp",
        "img/sorbus-aria-2.webp"
      ],
      "nombre": "Aria edulis",
      "alternativas": [
        "Mostajo",
        "Sorbus aria (sinónimo)"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Castilla y León"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Rosaceae",
      "cientifico": "Aria edulis",
      "pistas": [
        "Árbol o arbusto de montaña, con hojas verdes por el haz y blancas por el envés.",
        "Da unos frutitos rojos; la hoja tiene lóbulos y dientes marcados, y es muy peluda."
      ],
      "info": [
        "Familia Rosaceae; antes clasificada como Sorbus aria (sinónimo).",
        "Hojas simples, ovales, con lóbulos y dientes; haz verde y envés blanco y afieltrado.",
        "Bosques de montaña y encinares frescos del norte; también en sierras del resto.",
        "Perenne; flores blancas en corimbo y frutos rojo-anaranjados, nunca azules.",
        "El envés blanco y la hoja lobulada la distinguen de otros mostajos y serbales.",
        "Madera dura; ornamental y melífera; sus frutos son comestibles, aunque poco sabrosos."
      ]
    },
    {
      "id": "taxus-baccata",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/taxus-baccata-1.webp",
        "img/taxus-baccata-2.webp"
      ],
      "nombre": "Taxus baccata",
      "alternativas": [
        "Tejo",
        "Tejo común"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Gimnospermas",
      "orden": "Taxaceae",
      "cientifico": "Taxus baccata",
      "pistas": [
        "Árbol longevo y de sombra, con hojas aciculares verde oscuro y madera rojiza.",
        "Sus semillas van dentro de una envuelta carnosa roja; todo lo demás es muy tóxico."
      ],
      "info": [
        "Familia Taxaceae; es una conífera (gimnosperma) sin piñas leñosas.",
        "Acículas planas y blandas en dos filas; la semilla va rodeada de un arilo rojo carnoso.",
        "Bosques húmedos y umbríos; muy común en el norte y presente en sierras y santuarios.",
        "Dioico (pies macho y hembra); muy longevo, más de 1000 años; crece muy despacio.",
        "Otras coníferas tienen piñas; aquí la semilla va en un arilo rojo con forma de copa.",
        "Muy tóxico salvo el arilo; ornamental, y de él se obtiene el taxol (quimioterapia)."
      ]
    },
    {
      "id": "woodwardia-radicans",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/woodwardia-radicans-1.webp",
        "img/woodwardia-radicans-2.webp"
      ],
      "nombre": "Woodwardia radicans",
      "alternativas": [
        "Woodwardia"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Pteridofitas",
      "orden": "Blechnaceae",
      "cientifico": "Woodwardia radicans",
      "pistas": [
        "Planta vascular grande de barrancos húmedos y sombríos, con frondes largas y colgantes.",
        "En la punta de la fronde, si toca suelo húmedo, forma una nueva planta."
      ],
      "info": [
        "Familia Blechnaceae; es un helecho de gran tamaño (frondes de 1 a 2 m).",
        "Frondes grandes, bipinnadas, con la punta alargada que enraíza y forma plántulas.",
        "Barrancos y bosques muy húmedos y sombríos (laurisilva); Macaronesia y puntos del sur peninsular.",
        "Perenne; se reproduce por esporas y por los bulbillos de la punta de la fronde.",
        "La punta de la fronde que enraíza la distingue de otros helechos grandes.",
        "Relicto de laurisilva; está protegida y es ornamental en jardines húmedos."
      ]
    },
    {
      "id": "ascophyllum-nodosum",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/ascophyllum-nodosum-1.webp",
        "img/ascophyllum-nodosum-2.webp"
      ],
      "nombre": "Ascophyllum nodosum",
      "alternativas": [
        "Alga parda"
      ],
      "prioridad": "A",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Chromista",
      "grupo": "Algas pardas",
      "orden": "Fucaceae",
      "cientifico": "Ascophyllum nodosum",
      "pistas": [
        "Cinta verde parduzca y ramificada que vive pegada a las rocas de la orilla.",
        "Lleva a lo largo del tallo unas vejigas ovales que le sirven de flotador."
      ],
      "info": [
        "Alga parda (clase Phaeophyceae, familia Fucaceae).",
        "Talo ramificado en cintas, verde oliva o parduzco, con vejigas (flotadores) ovales.",
        "Zona intermareal de costas rocosas del Atlántico norte; abundante en Galicia.",
        "Se fija por un disco; se reproduce por gametos; crece despacio y vive muchos años.",
        "Otras fucáceas (Fucus) no llevan las vejigas en serie a lo largo del talo.",
        "Se recoge para fertilizantes y para extraer alginatos."
      ]
    },
    {
      "id": "linaria-triornithophora",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/linaria-triornithophora-1.webp",
        "img/linaria-triornithophora-2.webp"
      ],
      "nombre": "Linaria triornithophora",
      "alternativas": [
        "Pajarita",
        "Linaria"
      ],
      "prioridad": "A",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Plantaginaceae",
      "cientifico": "Linaria triornithophora",
      "pistas": [
        "Planta herbácea de tallos erguidos, con flores moradas de dos labios y espolón.",
        "Sus flores se agrupan de tres en tres y tienen un espolón largo y curvado."
      ],
      "info": [
        "Familia Plantaginaceae (antes, escrofulariáceas).",
        "Hojas lineales; flores grandes, rosado-moradas, con dos labios y un espolón largo y curvo.",
        "Claros y suelos frescos del noroeste peninsular (Galicia, Asturias, norte de Portugal).",
        "Perenne; florece en primavera y verano; la polinizan los abejorros.",
        "Sus flores en grupos de tres, con espolón curvo, la distinguen de otras linarias.",
        "Endémica del noroeste ibérico; ornamental por sus llamativas flores."
      ]
    },
    {
      "id": "marchantia-polymorpha",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/marchantia-polymorpha-1.webp"
      ],
      "nombre": "Marchantia polymorpha",
      "alternativas": [
        "Hepática",
        "Marchantia"
      ],
      "prioridad": "A",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Hepáticas",
      "orden": "Marchantiaceae",
      "cientifico": "Marchantia polymorpha",
      "pistas": [
        "Forma tapices verdes y rastreros sobre suelos húmedos, quemados o junto al agua.",
        "En las copitas de la superficie lleva yemas; en algunos pies alza unas sombrillas."
      ],
      "info": [
        "Hepática (briófito) talosa, de la familia Marchantiaceae.",
        "Talo verde, plano y dicotómico, con nervio central; en la cara superior, copitas con yemas.",
        "Suelos húmedos y desnudos, bordes de agua, invernaderos y terrenos quemados.",
        "Se reproduce por esporas (en pedúnculos con forma de sombrilla) y por yemas de las copitas.",
        "Sus copitas con yemas y el nervio central la distinguen de otras hepáticas talosas.",
        "Muy usada en investigación; indicadora de humedad y de suelos alterados."
      ]
    },
    {
      "id": "pseudotsuga-menziesii",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/pseudotsuga-menziesii-1.webp",
        "img/pseudotsuga-menziesii-2.webp"
      ],
      "nombre": "Pseudotsuga menziesii",
      "alternativas": [
        "Abeto de Douglas",
        "Pino de Oregón"
      ],
      "prioridad": "A",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Gimnospermas",
      "orden": "Pinaceae",
      "cientifico": "Pseudotsuga menziesii",
      "pistas": [
        "Conífera alta de acículas blandas y piñas que cuelgan, con escamas que sobresalen.",
        "Entre las escamas de la piña asoman unas lengüetas de tres puntas, como pequeñas colas."
      ],
      "info": [
        "Familia Pinaceae (conífera); es originaria del oeste de Norteamérica.",
        "Acículas blandas y aplanadas, con dos bandas claras en el envés; piñas colgantes.",
        "Plantada en repoblaciones y parques del norte; necesita clima húmedo.",
        "Perenne y de crecimiento rápido; su madera es muy apreciada; introducida en Europa.",
        "Las brácteas de tres puntas que asoman entre las escamas de la piña la hacen inconfundible.",
        "Muy usada en silvicultura; da una de las mejores maderas para construcción."
      ]
    },
    {
      "id": "chalcides-bedriagai",
      "tipo": "animal",
      "categoria": "Reptiles",
      "imagenes": [
        "img/chalcides-bedriagai-1.webp"
      ],
      "nombre": "Chalcides bedriagai",
      "alternativas": [
        "Escíncido de Bedriaga",
        "Lución de Bedriaga",
        "Chalcides"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Reptilia",
      "orden": "Squamata",
      "cientifico": "Chalcides bedriagai",
      "pistas": [
        "Reptil de cuerpo alargado, patas muy cortas y escamas lisas brillantes: fíjate en el dorso cobrizo con franjas oscuras.",
        "Vive en biotopos variados con sustrato suelto, hojarasca o piedras; se mueve como una serpiente."
      ],
      "info": [
        "Reptil escamoso de la familia Scincidae, orden Squamata.",
        "Cuerpo cilíndrico y alargado, extremidades muy reducidas (4-5 dedos); escamas lisas, brillantes, dorsales cobrizas con 2-4 franjas longitudinales oscuras; vientre claro.",
        "Endemismo ibérico extendido por la Península salvo la franja septentrional; prados, matorrales, dunas y sustratos sueltos con hojarasca o piedras.",
        "Fosorial y criptico; se desplaza serpentear entre la vegetación; se alimenta de pequeños invertebrados; ovovivíparo (2-8 crías).",
        "El lución ibérico (Chalcides striatus) tiene franjas más finas y vive en zonas más secas y mediterráneas; la culebra lisa (Coronella) carece de patas y tiene escamas quilladas.",
        "Endémica de la Península Ibérica; sensible a la fragmentación de hábitat y a la intensificación agrícola; Annex IV Directiva Hábitats."
      ]
    },
    {
      "id": "lacerta-schreiberi",
      "tipo": "animal",
      "categoria": "Reptiles",
      "imagenes": [
        "img/lacerta-schreiberi.webp",
        "img/lacerta-schreiberi-1.webp"
      ],
      "nombre": "Lacerta schreiberi",
      "alternativas": [
        "Lagarto verdinegro",
        "Lagarto de Schreiber",
        "Lagarto serrano"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Reptilia",
      "orden": "Squamata",
      "cientifico": "Lacerta schreiberi",
      "pistas": [
        "Reptil robusto, verde brillante con manchas negras; cabeza ancha y ojos claros; en celo luce azul intenso.",
        "Vive en zonas de montaña con agua y vegetación densa; macho desarrolla coloración azul intensa en época reproductiva."
      ],
      "info": [
        "Reptil escamoso de la familia Lacertidae, orden Squamata.",
        "Cuerpo robusto, verde brillante con manchas o retículo negro; en celo el macho presenta la cabeza de azul intenso (garganta y mejillas); cola larga; escamas dorsales quilladas.",
        "Zonas de montaña húmeda (600–2000 m): prados, brezales, roquedos cerca de agua; Sistema Central, Montes de León, Cantábrica occidental, Galicia.",
        "Diurno, termorregulador; se alimenta de invertebrados y pequeños vertebrados; ovíparo (4-22 huevos); hiberna en grietas rocosas.",
        "El lagarto ocelado (Timon lepidus) es mayor, tiene ocelos azules en los flancos y vive en zonas más bajas y secas; el lagarto verde (Lacerta viridis) carece de garganta azul y vive al este de su área.",
        "Endémico del noroeste y centro-oeste ibérico; vulnerable por pérdida de prados de montaña y cambio climático; Annex II/IV Directiva Hábitats."
      ]
    },
    {
      "id": "vipera-seoanei",
      "tipo": "animal",
      "categoria": "Reptiles",
      "imagenes": [
        "img/vipera-seoanei.webp",
        "img/vipera-seoanei-1.webp"
      ],
      "nombre": "Vipera seoanei",
      "alternativas": [
        "Víbora de Seoane",
        "Víbora cantábrica",
        "Víbora del norte"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Reptilia",
      "orden": "Squamata",
      "cientifico": "Vipera seoanei",
      "pistas": [
        "Serpiente venenosa de montaña con zigzag dorsal oscuro y pupila vertical; cabeza triangular bien diferenciada.",
        "Vive en prados y brezales de montaña atlántica; veneno hemotóxico pero rara vez mortal para humanos."
      ],
      "info": [
        "Reptil escamoso de la familia Viperidae, orden Squamata.",
        "Cuerpo robusto, color variable (gris, pardo, rojizo) con zigzag dorsal oscuro continuo o fragmentado; cabeza triangular distinta del cuello; pupila vertical; escamas quilladas.",
        "Prados, brezales, roquedos y bordes de bosque en montaña atlántica (500–2000 m); Cordillera Cantábrica, Galicia, oeste de Pirineos, norte de Portugal.",
        "Depredadora de micromamíferos (topillos, ratones); vivípara (3-12 crías); hiberna en grupo en grietas; termorregula expuesta al sol.",
        "La víbora áspid (Vipera aspis) tiene el hocico más levantado y vive en zonas más secas y mediterráneas; la culebra de collar (Natrix) tiene pupila redonda, collar nucal y carece de zigzag dorsal definido.",
        "Especie cantábrica; sensible a la intensificación ganadera y a la persecución; Annex IV Directiva Hábitats; veneno de interés farmacológico."
      ]
    },
    {
      "id": "porfido",
      "tipo": "roca",
      "categoria": "Rocas",
      "imagenes": [
        "img/porfido-1.webp"
      ],
      "nombre": "Pórfido",
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Galicia"
      ],
      "grupo": "ignea",
      "pistas": [
        "Roca ígnea con cristales grandes, visibles a simple vista, sobre una pasta fina.",
        "Se forma en dos etapas: los cristales crecen despacio y luego la pasta se enfría de golpe."
      ],
      "info": [
        "Roca ígnea (volcánica o subvolcánica) con textura porfídica.",
        "Matriz microcristalina con fenocristales de feldespato y, a veces, cuarzo.",
        "Textura porfídica: cristales grandes (fenocristales) sobre un fondo fino.",
        "Se forma en dos etapas: cristalización lenta en profundidad y enfriamiento rápido al subir.",
        "Se distingue del granito (todo cristales gruesos) por su matriz fina o vítrea.",
        "Usada como árido y piedra decorativa; el pórfido rojo imperial se explotó en Egipto."
      ]
    },
    {
      "id": "alytes-obstetricans",
      "tipo": "animal",
      "categoria": "Anfibios",
      "imagenes": [
        "img/alytes-obstetricans-1.webp",
        "img/alytes-obstetricans-2.webp"
      ],
      "nombre": "Alytes obstetricans",
      "alternativas": [
        "Sapo partero",
        "Sapo partero común",
        "Sapo partero ibérico"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Amphibia",
      "orden": "Alytidae",
      "cientifico": "Alytes obstetricans",
      "pistas": [
        "Anfibio rechoncho de ojos saltones; el macho acarrea los huevos en las patas.",
        "Canta de noche junto a fuentes y arroyos; es pequeño y de piel granulosa."
      ],
      "info": [
        "Anfibio anuro de la familia Alytidae, pequeño y rechoncho.",
        "Unos 5 cm; ojos saltones con pupila vertical, piel granulosa y dos hileras de verrugas en los costados.",
        "Arroyos lentos, fuentes y charcas de Europa occidental; en España, sobre todo el norte.",
        "El macho lleva los huevos enroscados en las patas traseras hasta que eclosionan; canta de noche.",
        "Los sapos comunes tienen piel más gruesa y no cargan huevos; las ranas tienen patas largas y saltan.",
        "Especie protegida; sufre por la pérdida de charcas y por la quitridiomicosis."
      ]
    },
    {
      "id": "bufo-spinosus",
      "tipo": "animal",
      "categoria": "Anfibios",
      "imagenes": [
        "img/bufo-spinosus-1.webp",
        "img/bufo-spinosus-2.webp"
      ],
      "nombre": "Bufo spinosus",
      "alternativas": [
        "Sapo común",
        "Sapo común ibérico"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Amphibia",
      "orden": "Bufonidae",
      "cientifico": "Bufo spinosus",
      "pistas": [
        "Anfibio grande y verrugoso, de glándulas abultadas detrás de los ojos.",
        "Sale de noche por huertos y bosques húmedos; sus glándulas irritan si se tocan."
      ],
      "info": [
        "Anfibio anuro de la familia Bufonidae, el sapo grande de la península ibérica.",
        "Hasta 22 cm en las hembras; piel con pústulas y glándulas parótidas grandes; color grisáceo, oliváceo o pardo.",
        "Bosques, huertos y matorrales húmedos de España, Portugal, Francia occidental y el Magreb.",
        "Sale de noche y come insectos, babosas y lombrices; se reproduce en charcas entre febrero y marzo.",
        "Se separó del sapo común centroeuropeo (Bufo bufo) por su mayor tamaño, parótidas más grandes y más pústulas.",
        "Sus glándulas segregan bufotoxina, irritante si se toca; no produce verrugas a las personas."
      ]
    },
    {
      "id": "hyla-arborea",
      "tipo": "animal",
      "categoria": "Anfibios",
      "imagenes": [
        "img/hyla-arborea-1.webp",
        "img/hyla-arborea-2.webp"
      ],
      "nombre": "Hyla molleri",
      "alternativas": [
        "Ranita de San Antonio",
        "Ranita arbórea",
        "Ranita verde",
        "Hyla arborea (nombre antiguo)"
      ],
      "prioridad": "B",
      "comunidades": [
        "Asturias",
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Amphibia",
      "orden": "Hylidae",
      "cientifico": "Hyla molleri",
      "pistas": [
        "Anfibio brillante de color esmeralda que trepa por juncos con discos en los dedos.",
        "Su canto se oye lejos y aumenta cuando hay humedad; ojos dorados."
      ],
      "info": [
        "Anfibio anuro de la familia Hylidae; la ranita de San Antonio ibérica, antes considerada Hyla arborea.",
        "4,5-5 cm; verde brillante, ojos dorados y discos adhesivos en los dedos que le permiten trepar.",
        "Setos, juncos y vegetación junto al agua en la península ibérica y el sur de Francia; en Asturias es la única ranita verde arborícola.",
        "Canta con saco vocal, come insectos y cambia de color según la humedad y la luz.",
        "La ranita meridional (Hyla meridionalis) es casi igual pero no llega al norte; Hyla arborea sensu stricto vive en Europa central y no en la Península.",
        "Se la llama higrómetro biológico porque canta más cuando hay humedad."
      ]
    },
    {
      "id": "epidalea-calamita",
      "tipo": "animal",
      "categoria": "Anfibios",
      "imagenes": [
        "img/epidalea-calamita-1.webp",
        "img/epidalea-calamita-2.webp"
      ],
      "nombre": "Epidalea calamita",
      "alternativas": [
        "Sapo corredor",
        "Sapo corredor meridional"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Amphibia",
      "orden": "Bufonidae",
      "cientifico": "Epidalea calamita",
      "pistas": [
        "Anfibio rechoncho con una fina línea amarilla en mitad del lomo.",
        "Corre en vez de saltar por arenas y caminos; ojos verdosos."
      ],
      "info": [
        "Anfibio anuro de la familia Bufonidae, único del género Epidalea.",
        "31-71 mm los machos y 39-98 mm las hembras; verrugoso, con una línea amarilla o verde clara a lo largo del dorso y ojos verdosos.",
        "Suelos arenosos, dunas y zonas abiertas de Europa occidental; común en España.",
        "Corre más que salta, caza insectos de noche y cría en charcas temporales; aguanta bastante sequedad.",
        "El sapo común no tiene esa línea dorsal y salta; el sapo de espuelas tampoco corre.",
        "En regresión en algunos países por pérdida de charcas; en España sigue siendo abundante."
      ]
    },
    {
      "id": "carduelis-carduelis",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/carduelis-carduelis-1.webp",
        "img/carduelis-carduelis-2.webp"
      ],
      "nombre": "Carduelis carduelis",
      "alternativas": [
        "Jilguero",
        "Jilguero europeo",
        "Cardelina",
        "Colorín"
      ],
      "prioridad": "B",
      "comunidades": [
        "Asturias"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Fringillidae",
      "cientifico": "Carduelis carduelis",
      "pistas": [
        "Ave pequeña con la cara roja y una banda amarilla en las alas negras.",
        "Come semillas de cardos y visita huertos y jardines."
      ],
      "info": [
        "Ave paseriforme de la familia Fringillidae, granívora.",
        "12-13 cm; cara roja, cabeza negra y blanca, alas negras con banda amarilla y obispillo blanco.",
        "Sotos, huertos, parques y campos de toda Europa, norte de África y Asia occidental.",
        "Come semillas de cardos y otras plantas; nidifica en árboles y arbustos; residente en España.",
        "El verdecillo es más verdoso y sin cara roja; el pardillo tiene la cabeza gris.",
        "Muy apreciado como ave de jaula por su canto; protegido y no amenazado."
      ]
    },
    {
      "id": "falco-tinnunculus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/falco-tinnunculus-1.webp",
        "img/falco-tinnunculus-2.webp"
      ],
      "nombre": "Falco tinnunculus",
      "alternativas": [
        "Cernícalo vulgar",
        "Cernícalo",
        "Cernícalo común"
      ],
      "prioridad": "B",
      "comunidades": [
        "Asturias"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Falconidae",
      "cientifico": "Falco tinnunculus",
      "pistas": [
        "Rapaz pequeña que se queda suspendida en el aire mirando el suelo.",
        "Macho con cabeza gris y dorso bermejo manchado; anida en edificios."
      ],
      "info": [
        "Ave rapaz diurna de la familia Falconidae, de tamaño pequeño.",
        "34-38 cm; dorso bermejo con manchas negras, cabeza gris azulada en el macho y cola larga.",
        "Campos, ciudades y acantilados de Europa, África y Asia; común en toda España.",
        "Caza ratones, topillos e insectos; hace el 'cernido' quedándose suspendido en el aire.",
        "El cernícalo primilla es más pálido, sin manchas en el dorso, y es migrador.",
        "Anida en huecos de edificios y cortados; está protegido, aunque no amenazado."
      ]
    },
    {
      "id": "picus-viridis",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/picus-viridis-1.webp",
        "img/picus-viridis-2.webp"
      ],
      "nombre": "Picus viridis",
      "alternativas": [
        "Pito real",
        "Pito real euroasiático",
        "Carpintero verde"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Picidae",
      "cientifico": "Picus viridis",
      "pistas": [
        "Ave de plumaje verdoso con la coronilla roja y un grito que suena a relincho.",
        "Busca hormigas en el suelo y en troncos con su lengua larga."
      ],
      "info": [
        "Ave piciforme de la familia Picidae; el pito real euroasiático (Picus viridis).",
        "30-36 cm; verde con obispillo amarillo, coronilla roja y antifaz negro.",
        "Bosques, sotos, parques y jardines de Europa templada y oeste de Asia; en la península ibérica la población se separa hoy como Picus sharpei.",
        "Prospecta hormigueros con su lengua larga y pegajosa; su canto suena a relincho.",
        "El pito ibérico (Picus sharpei) tiene la cara más oscura y la bigotera negra; el picapinos es blanco y negro con rojo.",
        "Es el carpintero más común de Europa; no está amenazado."
      ]
    },
    {
      "id": "garrulus-glandarius",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/garrulus-glandarius-1.webp",
        "img/garrulus-glandarius-2.webp"
      ],
      "nombre": "Garrulus glandarius",
      "alternativas": [
        "Arrendajo",
        "Arrendajo euroasiático",
        "Gayo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Corvidae",
      "cientifico": "Garrulus glandarius",
      "pistas": [
        "Ave rosada con una mancha azul rayada en el ala; entierra bellotas.",
        "Vive en bosques y come frutos, insectos y huevos."
      ],
      "info": [
        "Ave paseriforme de la familia Corvidae, pariente de urracas y cuervos.",
        "32-35 cm; color rosado-pardo, obispillo blanco y una llamativa placa azul rayada en el ala.",
        "Bosques templados y mediterráneos de Europa, norte de África y Asia; común en España.",
        "Esconde bellotas y avellanas en otoño y dispersa robles; come insectos, frutos y huevos.",
        "La urraca es blanca y negra con cola larga; el arrendajo tiene la placa azul inconfundible.",
        "Su costumbre de enterrar semillas lo convierte en un gran sembrador de robledales."
      ]
    },
    {
      "id": "bubo-bubo",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/bubo-bubo-2.webp"
      ],
      "nombre": "Bubo bubo",
      "alternativas": [
        "Búho real",
        "Búho real europeo",
        "Gran duque"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Strigidae",
      "cientifico": "Bubo bubo",
      "pistas": [
        "Ave nocturna enorme, con penachos en la cabeza y ojos naranjas.",
        "Caza de noche conejos y ratas; vive en roquedos y montañas."
      ],
      "info": [
        "Ave estrigiforme de la familia Strigidae, uno de los búhos mayores.",
        "60-70 cm y hasta 1,8 m de envergadura; penachos de plumas, ojos naranjas y plumaje pardo rayado.",
        "Sierras, cortados y bosques de Eurasia; en España, sobre todo en montañas y roquedos.",
        "Caza de noche conejos, ratas, erizos y otras aves; anida en repisas y cuevas.",
        "El búho chico es mucho menor y sin penachos; el cárabo tiene los ojos negros.",
        "Especie protegida; sufrió persecución y aún muere electrocutado en tendidos eléctricos."
      ]
    },
    {
      "id": "valle-en-u",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/valle-en-u-1.webp",
        "img/valle-en-u-2.webp"
      ],
      "nombre": "Valle en U",
      "alternativas": [
        "Valle glaciar",
        "Valle de artesa"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Perfil transversal con fondo ancho y plano y paredes escarpadas.",
        "Lo excavó el hielo al deslizarse; su fondo no es estrecho como el de un río."
      ],
      "info": [
        "Forma de relieve glaciar: valle excavado por un glaciar.",
        "El hielo arranca y pule el fondo y las paredes al deslizarse cuesta abajo.",
        "Perfil transversal en U: fondo plano y ancho, paredes escarpadas, hombreras en los flancos.",
        "Se distingue del valle fluvial, que es estrecho y en V.",
        "En España, Ordesa y los valles altos del Pirineo, Picos de Europa y Gredos.",
        "Indica glaciaciones antiguas y ayuda a leer el paisaje de montaña."
      ]
    },
    {
      "id": "disyuncion-columnar",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/disyuncion-columnar-1.webp",
        "img/disyuncion-columnar-2.webp"
      ],
      "nombre": "Disyunción columnar",
      "alternativas": [
        "Columnas de basalto",
        "Órganos basálticos",
        "Prismas basálticos"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Bloques de tres a siete caras, casi siempre hexagonales, encajados en un acantilado de lava.",
        "Se forman al enfriarse y contraerse la lava de una colada."
      ],
      "info": [
        "Estructura volcánica propia de rocas como el basalto.",
        "Al enfriarse la lava, se contrae y se agrieta en prismas perpendiculares a la superficie.",
        "Columnas prismáticas de 3 a 7 caras, casi siempre hexagonales, encajadas y alineadas.",
        "Se distingue de la estratificación sedimentaria porque las columnas son perpendiculares a la superficie de enfriamiento y cortan la roca.",
        "Castellfollit de la Roca (Girona) y las islas Canarias muestran columnas de basalto.",
        "Explica la forma de acantilados y de los llamados órganos basálticos."
      ]
    },
    {
      "id": "lapiaz-estructural",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/lapiaz-estructural-2.webp",
        "img/lapiaz-estructural-3.webp"
      ],
      "nombre": "Lapiaz",
      "alternativas": [
        "Lapiaz estructural",
        "Karren",
        "Pavimento calizo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Superficie de roca clara cortada por surcos y crestas paralelas.",
        "El agua de lluvia la ha disuelto siguiendo las grietas de la roca."
      ],
      "info": [
        "Forma de relieve kárstica de disolución superficial.",
        "El agua de lluvia disuelve la roca siguiendo diaclasas y planos de estratificación.",
        "Surcos y crestas (lenares) separados por fisuras anchas.",
        "Se distingue de una dolina, que es una depresión cerrada, y de una sima, que es un pozo vertical.",
        "El Burren (Irlanda) es el ejemplo clásico; en España, el Torcal de Antequera y el karst de Larra.",
        "Indica un macizo de roca soluble con lluvia abundante."
      ]
    },
    {
      "id": "spirograptus",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/spirograptus-1.webp"
      ],
      "nombre": "Oktavites spiralis",
      "alternativas": [
        "Spirograptus spiralis",
        "Spirograptus",
        "Graptolito"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria"
      ],
      "pistas": [
        "Fósil con forma de concha arrollada y bordes aserrados, aplastado en pizarras oscuras.",
        "Colonia marina flotante del Silúrico; sirve para datar esas rocas."
      ],
      "info": [
        "Graptolito: hemicordado colonial marino; Spirograptus spiralis es el nombre antiguo de Oktavites spiralis.",
        "Silúrico (unos 430 millones de años).",
        "Colonia enrollada en espiral, con hileras de tecas aserradas en una banda.",
        "Se distingue de otros graptolitos de varilla (Monograptus) por su forma en espiral.",
        "Vivía flotando en mares abiertos; se conserva aplastado en pizarras.",
        "Fósil-guía del Silúrico: sirve para datar las rocas."
      ]
    },
    {
      "id": "rhynchonella",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/rhynchonella-1.webp"
      ],
      "nombre": "Rhynchonella",
      "alternativas": [
        "Rhynchonella sp.",
        "Rincónela"
      ],
      "prioridad": "B",
      "comunidades": [
        "Andalucía"
      ],
      "pistas": [
        "Concha de dos valvas, redondeada y con costillas radiales marcadas.",
        "El borde donde se juntan las valvas hace zigzag; vivió fija al fondo marino."
      ],
      "info": [
        "Braquiópodo articulado, orden Rhynchonellida.",
        "Típico del Jurásico (el orden va del Ordovícico a la actualidad).",
        "Concha de dos valvas con costillas radiales y comisura frontal en zigzag.",
        "Se distingue de Terebratula por las costillas y el borde ondulado; de un bivalvo, por la simetría de las valvas.",
        "Vivía fijo al fondo marino por un pedúnculo, en mares someros.",
        "Muy común en las calizas jurásicas de las cordilleras alpinas."
      ]
    },
    {
      "id": "hexagonaria",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/hexagonaria-1.webp",
        "img/hexagonaria-2.webp"
      ],
      "nombre": "Hexagonaria",
      "alternativas": [
        "Coral hexagonaria",
        "Piedra de Petoskey"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "pistas": [
        "Fósil con la superficie dividida en celdas de seis lados, como un panal.",
        "Colonial y de agua cálida; en pulido se ven los tabiques radiales de cada celda."
      ],
      "info": [
        "Cnidario rugoso colonial (coral).",
        "Devónico, unos 390-380 millones de años.",
        "Cálices de seis lados pegados unos a otros, con tabiques radiales en estrella.",
        "Se distingue de Favosites porque sus celdas son mayores y llevan tabiques radiales visibles.",
        "Vivía en arrecifes marinos cálidos y poco profundos.",
        "Es la «piedra de Petoskey», emblema del estado de Michigan."
      ]
    },
    {
      "id": "neuropteris",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/neuropteris-1.webp"
      ],
      "nombre": "Neuropteris",
      "alternativas": [
        "Helecho con semilla",
        "Fronde de neuropteris"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Impresión de fronda con hojitas alargadas y redondeadas en pizarras oscuras.",
        "Planta de los bosques pantanosos que dieron el carbón, hace unos 300 millones de años."
      ],
      "info": [
        "Pteridosperma: planta vascular con semillas, de aspecto de helecho.",
        "Carbonífero, unos 320-300 millones de años.",
        "Fronde con pinnas alargadas y de punta redondeada, con nervio medio marcado.",
        "Se distingue de Pecopteris por las pínnulas de base cordada y por las venas secundarias que se bifurcan.",
        "Crecía en bosques pantanosos que dieron las capas de carbón.",
        "Fósil frecuente en las pizarras de las cuencas hulleras."
      ]
    },
    {
      "id": "annularia-stellata",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/annularia-stellata-1.webp",
        "img/annularia-stellata-2.webp",
        "img/annularia-stellata-3.webp"
      ],
      "nombre": "Annularia stellata",
      "alternativas": [
        "Annularia",
        "Equiseto fósil"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "pistas": [
        "Impresión de hojas finas soldadas en estrella alrededor de un tallo.",
        "Vivía en zonas húmedas del Carbonífero, junto a grandes tallos articulados."
      ],
      "info": [
        "Follaje fósil de equisetos calamiteanos (Sphenophyta).",
        "Carbonífero superior, unos 300 millones de años.",
        "Verticilos de hojas lineares-lanceoladas a espatuladas, soldadas en la base y dispuestas en estrella.",
        "Se distingue de otros equisetos fósiles por las estrellas de hojas soldadas y sus tallos articulados.",
        "Vivía en zonas húmedas y pantanosas junto a los grandes Calamites.",
        "Fósil abundante en las pizarras carboníferas de León y Asturias."
      ]
    },
    {
      "id": "stigmaria-sp",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/stigmaria-sp-1.webp",
        "img/stigmaria-sp-2.webp"
      ],
      "nombre": "Stigmaria",
      "alternativas": [
        "Stigmaria sp.",
        "Raíz de Lepidodendron"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "pistas": [
        "Fósil cilíndrico con cicatrices redondas en espiral, marcadas en la roca.",
        "Eran las raíces de un árbol de los bosques del Carbonífero; aparece bajo las capas de carbón."
      ],
      "info": [
        "Sistema radical fósil de licopodios arbóreos como Lepidodendron y Sigillaria.",
        "Carbonífero, unos 320-300 millones de años.",
        "Rizoma cilíndrico y tumbado, con cicatrices redondas en espiral donde salían las raicillas.",
        "Se distingue de un tallo por sus cicatrices dispersas y sin hojas; son raíces, no la base del tronco.",
        "Vivía en suelos fangosos de bosques pantanosos.",
        "Aparece en el suelo fósil bajo las capas de carbón."
      ]
    },
    {
      "id": "tejido-pancreatico",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/tejido-pancreatico-1.webp",
        "img/tejido-pancreatico-2.webp"
      ],
      "nombre": "Tejido pancreático",
      "alternativas": [
        "Páncreas exocrino y endocrino",
        "Islote de Langerhans",
        "Glándula pancreática"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Tejido epitelial",
      "orden": "Glándula mixta",
      "pistas": [
        "Corte con dos poblaciones: grumos basófilos y nódulos pálidos redondeados entre ellos.",
        "Los gránulos apicales se tiñen fuerte; los nódulos claros albergan células productoras de hormonas."
      ],
      "info": [
        "Glándula mixta: páncreas exocrino (acinos serosos) y endocrino (islotes de Langerhans).",
        "Corte teñido con hematoxilina-eosina; objetivo de 40x.",
        "Acinos serosos basófilos con gránulos apicales; islotes de Langerhans pálidos y redondeados entre los acinos; conductos con epitelio cúbico.",
        "La parótida es una glándula totalmente exocrina y serosa; el tiroides forma folículos con coloide, no acinos.",
        "El componente exocrino secreta enzimas digestivas (amilasa, lipasa, tripsinógeno); el endocrino, insulina y glucagón.",
        "Glándula retroperitoneal, detrás del estómago; su conducto principal desemboca en el duodeno."
      ]
    },
    {
      "id": "epitelio-pseudoestratificado",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/epitelio-pseudoestratificado-1.webp",
        "img/epitelio-pseudoestratificado-2.webp"
      ],
      "nombre": "Epitelio pseudoestratificado ciliado traqueal",
      "alternativas": [
        "Epitelio respiratorio",
        "Epitelio traqueal"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Tejido epitelial",
      "orden": "Epitelio pseudoestratificado",
      "pistas": [
        "Todos los elementos tocan la membrana basal pero no todos llegan a la superficie; hay cilios arriba.",
        "Núcleos a distintas alturas dan aspecto de capas, pero es una sola capa."
      ],
      "info": [
        "Epitelio pseudoestratificado columnar ciliado con elementos caliciformes.",
        "Tinción de hematoxilina-eosina o PAS; aumento de unos 400x.",
        "Elementos basales, columnares ciliados y caliciformes; núcleos escalonados; cilios en el borde libre.",
        "En el simple columnar todas las células apoyan en la basal y llegan a la superficie; aquí todas tocan la basal pero solo algunas alcanzan la luz.",
        "Protege y limpia la vía aérea: los cilios mueven el moco con partículas hacia la faringe.",
        "Tráquea y bronquios principales."
      ]
    },
    {
      "id": "colenquima",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/colenquima-1.webp"
      ],
      "nombre": "Colénquima",
      "alternativas": [
        "Tejido colenquimático",
        "Soporte vegetal flexible"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Plantae",
      "grupo": "Tejido vegetal",
      "orden": "Colenquima",
      "pistas": [
        "Sostén suave de tallos y hojas jóvenes que aún crecen y se alargan.",
        "Sus células engrosan las paredes en las esquinas como refuerzo."
      ],
      "info": [
        "Tejido vegetal de soporte mecánico flexible en órganos jóvenes y en crecimiento.",
        "Tinción safranina-fast green o verde claro; aumento de 100 a 400x.",
        "Células alargadas vivas con paredes primarias engrosadas en las esquinas, sin lignificar.",
        "El esclerénquima tiene paredes lignificadas y células muertas; el parénquima no engrosa las esquinas.",
        "Sostiene tallos y hojas jóvenes sin impedir su crecimiento ni su elongación.",
        "Corteza y ribetes de tallos y pecíolos de hierbas y plantas herbáceas jóvenes."
      ]
    },
    {
      "id": "placa-cribosa",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/placa-cribosa-1.webp"
      ],
      "nombre": "Placa cribosa de floema",
      "alternativas": [
        "Tubo criboso",
        "Floema en sección"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Plantae",
      "grupo": "Tejido vascular",
      "orden": "Placa cribosa",
      "pistas": [
        "Dos tejidos conductores juntos: uno lleva agua hacia arriba; el otro, azúcares según la fuente y el sumidero.",
        "Uno queda hacia el centro del tallo; el otro, hacia la corteza."
      ],
      "info": [
        "Haz vascular colateral en tallo de dicotiledónea; el floema es el tejido conductor del floema.",
        "Tinción de safranina-fast green; aumento de unos 100-200x.",
        "Tubos cribos con placas cribas perforadas y células acompañantes junto al xilema.",
        "En el tallo, el floema queda hacia afuera (corteza) y el xilema hacia dentro (centro).",
        "Transporte de fotosintetizados (azúcares y aminoácidos) desde las hojas a órganos de reserva.",
        "Tallos, hojas y frutos de plantas vasculares con floema funcional."
      ]
    },
    {
      "id": "amanita-caesarea",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/amanita-caesarea-1.webp",
        "img/amanita-caesarea-2.webp"
      ],
      "nombre": "Amanita caesarea",
      "alternativas": [
        "Oronja",
        "Huevo de rey",
        "Amanita de los césares"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Fungi",
      "grupo": "Basidiomicetos",
      "orden": "Amanitaceae",
      "cientifico": "Amanita caesarea",
      "pistas": [
        "Seta de sombrero naranja brillante, láminas y pie amarillos, y una bolsa blanca en la base.",
        "Nace envuelta en una bolsa blanca; crece en encinares y alcornocales en verano y otoño."
      ],
      "info": [
        "Basidiomiceto del orden Agaricales, familia Amanitaceae.",
        "Sombrero anaranjado liso, láminas amarillas, pie amarillo con anillo y volva blanca en saco; carne blanca.",
        "Bosques mediterráneos de encina, alcornoque y castaño; verano y otoño, más común en el sur y el oeste.",
        "Micorrizógeno; el carpóforo sale de un «huevo» y se expande; esporas blancas.",
        "La falsa oronja (A. muscaria) tiene láminas blancas, verrugas en el sombrero y volva con escamas.",
        "Excelente comestible muy apreciado, siempre que se confirme la determinación."
      ]
    },
    {
      "id": "coprinus-comatus",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/coprinus-comatus-1.webp",
        "img/coprinus-comatus-2.webp"
      ],
      "nombre": "Coprinus comatus",
      "alternativas": [
        "Matacandil",
        "Barbuda",
        "Coprino blanco"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Fungi",
      "grupo": "Basidiomicetos",
      "orden": "Agaricaceae",
      "cientifico": "Coprinus comatus",
      "pistas": [
        "Seta blanca alargada con escamas, que al madurar se ennegrece y se deshace en tinta.",
        "Sale en grupos en céspedes y bordes de camino, sobre suelos ricos en materia orgánica."
      ],
      "info": [
        "Basidiomiceto del orden Agaricales, familia Agaricaceae.",
        "Sombrero cilíndrico blanco cubierto de escamas; láminas apretadas que pasan de blancas a negras; pie con anillo.",
        "Céspedes, bordes de caminos, jardines y suelos nitrogenados; común en toda España.",
        "Saprófito; madura por autodigestión (delicuescencia) que convierte el sombrero en tinta negra.",
        "Otros coprinos grises tienen el sombrero más delgado y acanalado desde el principio.",
        "Buen comestible de joven, antes de que ennegrezca; la reacción con alcohol está bien documentada en Coprinopsis atramentaria, pero en esta especie la evidencia es discrepante."
      ]
    },
    {
      "id": "macrolepiota-procera",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/macrolepiota-procera-1.webp",
        "img/macrolepiota-procera-2.webp"
      ],
      "nombre": "Macrolepiota procera",
      "alternativas": [
        "Parasol",
        "Seta de parasol",
        "Matacandiles grandes"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Fungi",
      "grupo": "Basidiomicetos",
      "orden": "Agaricaceae",
      "cientifico": "Macrolepiota procera",
      "pistas": [
        "Sombrero de escamas pardas concéntricas sobre fondo claro, con pie largo jaspeado y anillo doble.",
        "Crece en prados y claros, sola o en corro, en verano y otoño."
      ],
      "info": [
        "Basidiomiceto del orden Agaricales, familia Agaricaceae.",
        "Sombrero de hasta 30 cm con escamas pardas concéntricas; láminas blancas; pie atigrado con anillo doble y bulbo.",
        "Prados, claros de bosque y bordes de caminos; frecuente en la Península.",
        "Saprófito; el sombrero se abre como un paraguas al madurar y puede soltar esporas blancas.",
        "Las lepiotas pequeñas (L. brunneoincarnata) son tóxicas y no tienen el pie atigrado.",
        "Excelente comestible; solo se come el sombrero, y nunca si no hay seguridad total."
      ]
    },
    {
      "id": "fomes-fomentarius",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/fomes-fomentarius-1.webp",
        "img/fomes-fomentarius-2.webp"
      ],
      "nombre": "Fomes fomentarius",
      "alternativas": [
        "Yesquero",
        "Hongo de yesca",
        "Fomes"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Fungi",
      "grupo": "Basidiomicetos",
      "orden": "Polyporaceae",
      "cientifico": "Fomes fomentarius",
      "pistas": [
        "Repisa leñosa gris en forma de casco, con bandas, pegada al tronco como un escalón.",
        "Crece sobre hayas y abedules; su carne seca servía para encender el fuego."
      ],
      "info": [
        "Basidiomiceto del orden Polyporales, familia Polyporaceae.",
        "Carpóforo perenne, duro como la madera, en forma de casco o pezuña, gris con bandas concéntricas; poros en la cara inferior.",
        "Troncos y tocones de haya, abedul y otras frondosas; norte peninsular.",
        "Parásito y saprófito del leño: produce pudrición blanca en el interior del árbol.",
        "Frente a la repisa amarilla y carnosa de Laetiporus sulphureus, este conk es duro, gris y perenne.",
        "De su carne se hacía la yesca para encender fuego; no es comestible por su dureza."
      ]
    },
    {
      "id": "laetiporus-sulphureus",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/laetiporus-sulphureus-1.webp",
        "img/laetiporus-sulphureus-2.webp"
      ],
      "nombre": "Laetiporus sulphureus",
      "alternativas": [
        "Pollo del bosque",
        "Políporo azufrado",
        "Seta de azufre"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Fungi",
      "grupo": "Basidiomicetos",
      "orden": "Laetiporaceae",
      "cientifico": "Laetiporus sulphureus",
      "pistas": [
        "Repisas amarillas apiladas como tejas sobre troncos de roble o castaño.",
        "Su carne blanda recuerda a la de un ave; provoca pudrición parda en la madera."
      ],
      "info": [
        "Basidiomiceto del orden Polyporales, familia Laetiporaceae.",
        "Carpóforos en repisas imbricadas de color amarillo azufre a anaranjado; poros amarillos; carne blanca y blanda.",
        "Troncos vivos o muertos de quercíneas y castaño; oeste y norte peninsular.",
        "Parásito de la madera que causa pudrición parda; aparece en verano y otoño.",
        "Frente al conk duro, gris y perenne de Fomes fomentarius, estas repisas son amarillas y carnosas.",
        "Comestible de joven, aunque puede provocar molestias digestivas en algunas personas."
      ]
    },
    {
      "id": "rhizocarpon-geographicum",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/rhizocarpon-geographicum-1.webp",
        "img/rhizocarpon-geographicum-2.webp"
      ],
      "nombre": "Rhizocarpon geographicum",
      "alternativas": [
        "Liquen mapa",
        "Liquen geográfico"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Fungi",
      "grupo": "Ascomicetos",
      "orden": "Rhizocarpaceae",
      "cientifico": "Rhizocarpon geographicum",
      "pistas": [
        "Costra amarillo verdosa sobre roca, dividida en parcelas por líneas negras que dibujan fronteras.",
        "Vive en rocas silíceas desnudas de montaña y crece tan despacio que sirve para datar superficies."
      ],
      "info": [
        "Liquen crustáceo formado por un hongo ascomicete y un alga verde.",
        "Talo areolado amarillo verdoso con un protalo negro entre las areolas; apotecios negros hundidos.",
        "Rocas silíceas desnudas, sobre todo en montaña y zonas frías; norte y sistemas montañosos.",
        "Crece muy lentamente (décimas de milímetro al año); se reproduce por esporas y por fragmentos.",
        "Otras costras amarillas, como R. lecanorinum, también muestran líneas negras; aquí las areolas son pequeñas y angulosas y los apotecios negros quedan hundidos entre ellas.",
        "Se usa en liquenometría para datar morrenas y superficies rocosas recientes."
      ]
    },
    {
      "id": "evernia-prunastri",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/evernia-prunastri-1.webp",
        "img/evernia-prunastri-2.webp"
      ],
      "nombre": "Evernia prunastri",
      "alternativas": [
        "Musgo de roble",
        "Liquen de las ramas",
        "Evernia"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Fungi",
      "grupo": "Ascomicetos",
      "orden": "Parmeliaceae",
      "cientifico": "Evernia prunastri",
      "pistas": [
        "Talo colgante y aplanado, verde grisáceo por un lado y blanco por el otro, sobre corteza.",
        "Su olor dulce y terroso se ha usado en perfumería durante siglos."
      ],
      "info": [
        "Liquen folioso-fruticuloso de hongo ascomicete y alga verde, familia Parmeliaceae.",
        "Talo ramificado y aplanado, verde grisáceo por arriba y blanco por debajo; soredios en los bordes.",
        "Ramas y troncos de árboles, en bosques y setos; común en zonas húmedas de la Península.",
        "Simbiosis de hongo y alga; se propaga sobre todo por soredios que arrastra el viento.",
        "Ramalina y Pseudevernia tienen las dos caras del mismo color o el talo más rígido.",
        "Base de perfumes (el llamado musgo de roble); también bioindicador de calidad del aire."
      ]
    },
    {
      "id": "cicindela-campestris",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/cicindela-campestris-1.webp",
        "img/cicindela-campestris-2.webp",
        "img/cicindela-campestris-3.webp"
      ],
      "nombre": "Cicindela campestris",
      "alternativas": [
        "Escarabajo tigre"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Coleoptera",
      "cientifico": "Cicindela campestris",
      "pistas": [
        "Verde metálico con manchas blancas, patas largas y mandíbulas grandes; caza al sol en senderos de tierra.",
        "Corre en tramos cortos y levanta el vuelo al acercarte; su larva espera escondida en un pozo de arena."
      ],
      "info": [
        "Coleóptero carábido (Cicindelinae), familia Carabidae.",
        "Unos 12-15 mm; élitros verde metálico con manchas blancas, patas largas y ojos grandes.",
        "Suelos arenosos, brezales, caminos y claros secos; de primavera a verano en casi toda Europa.",
        "Depredador: caza al acecho o corriendo; la larva vive en una galería vertical y atrapa lo que pasa.",
        "Otros Cicindela tienen otro dibujo; los carábidos grandes no vuelan tan a menudo ni al sol.",
        "Indicador de hábitats arenosos bien conservados; no está amenazada en España."
      ]
    },
    {
      "id": "colias-croceus",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/colias-croceus-1.webp",
        "img/colias-croceus-2.webp",
        "img/colias-croceus-3.webp"
      ],
      "nombre": "Colias croceus",
      "alternativas": [
        "Colias crocea",
        "Mariposa amarilla",
        "Colias común"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Colias croceus",
      "pistas": [
        "Anaranjada con borde negro y una mancha pálida en el centro; aparece en cualquier época del año.",
        "Cruza el mar desde el norte de África; su oruga se cría en alfalfa, tréboles y otras leguminosas."
      ],
      "info": [
        "Lepidóptero piérido (Pieridae); también citada como Colias crocea.",
        "Alas anaranjadas con borde negro y mancha clara; las hembras pueden ser pálidas (forma helice).",
        "Prados, cultivos y bordes de camino; común en toda la Península, Baleares y Canarias.",
        "Es migradora: llega cada año desde el Mediterráneo y el norte de África y aquí hace varias generaciones.",
        "La limonera (Gonepteryx) es amarilla y con alas en forma de hoja; esta tiene el borde negro ancho.",
        "Una de las mariposas diurnas más comunes de España; no está amenazada."
      ]
    },
    {
      "id": "gonepteryx-cleopatra",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/gonepteryx-cleopatra-1.webp",
        "img/gonepteryx-cleopatra-2.webp",
        "img/gonepteryx-cleopatra-3.webp"
      ],
      "nombre": "Gonepteryx cleopatra",
      "alternativas": [
        "Cleopatra",
        "Limonera cleopatra"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Gonepteryx cleopatra",
      "pistas": [
        "Alas con forma de hoja, verde-amarillentas; el macho luce un lavado anaranjado en la parte alta.",
        "Pasa el invierno como adulto entre la hiedra; su oruga se cría en aladiernos y espinos."
      ],
      "info": [
        "Lepidóptero piérido (Pieridae), pariente de la limonera común.",
        "Alas en forma de hoja con venas marcadas y un pequeño pico; el macho tiene naranja en el ala anterior.",
        "Matorral y bosque mediterráneo; Península, Baleares y algunas islas; falta en el norte húmedo.",
        "Inverna como adulto y vuela casi todo el año; la oruga come hojas de Rhamnus.",
        "La limonera común (G. rhamni) no tiene el naranja del macho; el color y la forma la delatan.",
        "Especie mediterránea común; sin protección especial."
      ]
    },
    {
      "id": "macroglossum-stellatarum",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/macroglossum-stellatarum-1.webp",
        "img/macroglossum-stellatarum-3.webp"
      ],
      "nombre": "Macroglossum stellatarum",
      "alternativas": [
        "Esfinge colibrí",
        "Colibrí"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Macroglossum stellatarum",
      "pistas": [
        "Se queda quieto en el aire ante una flor y chupa el néctar con una trompa larguísima, a pleno día.",
        "Alas delanteras pardas y traseras anaranjadas; entra y sale de los jardines a toda velocidad."
      ],
      "info": [
        "Lepidóptero esfíngido (Sphingidae), de hábitos diurnos.",
        "Cuerpo robusto y peludo; ala anterior parda con líneas, ala posterior naranja; probóscide muy larga.",
        "Jardines, claros y ribazos con flores; en toda la Península y Baleares, más rara en el norte.",
        "Vuela en ciernes (hovering) y liba sin posarse; la oruga vive en galios y otras rubiáceas.",
        "El vuelo estacionario ante la flor es común en otros esfíngidos, no exclusivo de esta especie.",
        "Es migradora y en invierno se refugia en cuevas y edificios; inconfundible en vuelo."
      ]
    },
    {
      "id": "gryllotalpa-gryllotalpa",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/gryllotalpa-gryllotalpa-1.webp",
        "img/gryllotalpa-gryllotalpa-2.webp"
      ],
      "nombre": "Gryllotalpa gryllotalpa",
      "alternativas": [
        "Alacrán cebollero",
        "Grillo topo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Orthoptera",
      "cientifico": "Gryllotalpa gryllotalpa",
      "pistas": [
        "Vive bajo tierra en suelos húmedos; las patas delanteras son anchas y dentadas, como palas.",
        "De noche se oye su canto ronco desde las galerías; roe raíces en huertas y céspedes."
      ],
      "info": [
        "Ortóptero de la familia Gryllotalpidae.",
        "Cuerpo alargado y aterciopelado, 4-5 cm; patas anteriores fosoras muy anchas y antenas cortas.",
        "Suelos blandos y húmedos, huertos, jardines y vegas; en toda la Península salvo lo más seco.",
        "Excava galerías superficiales; el macho canta en primavera desde la boca del túnel.",
        "Los grillos comunes tienen patas saltadoras grandes; este las tiene convertidas en palas.",
        "Puede dañar cultivos y céspedes; no es una especie protegida."
      ]
    },
    {
      "id": "oedipoda-caerulescens",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/oedipoda-caerulescens-1.webp",
        "img/oedipoda-caerulescens-2.webp"
      ],
      "nombre": "Oedipoda caerulescens",
      "alternativas": [
        "Langosta de alas azules",
        "Oedipoda"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Orthoptera",
      "cientifico": "Oedipoda caerulescens",
      "pistas": [
        "Salta desde el suelo pedregoso y, al volar, descubre un destello azul con una banda oscura.",
        "Su color gris imita la piedra; el macho emite chirridos frotando las patas en terrenos secos."
      ],
      "info": [
        "Ortóptero de la familia Acrididae, subfamilia Oedipodinae.",
        "Gris o parda con bandas oscuras; ala posterior azul con banda negra, visible solo en vuelo.",
        "Terrenos secos, pedregosos y con poca hierba; común en la España mediterránea.",
        "Se mimetiza en el suelo; vuela pocos metros y vuelve a posarse; fitófaga.",
        "Oedipoda germanica tiene la segunda ala roja; el resto de saltamontes no muestra ese azul.",
        "El color de las alas es un carácter clásico de identificación en el campo."
      ]
    },
    {
      "id": "pyrrhocoris-apterus",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/pyrrhocoris-apterus-1.webp",
        "img/pyrrhocoris-apterus-2.webp"
      ],
      "nombre": "Pyrrhocoris apterus",
      "alternativas": [
        "Zapatero",
        "San Antón",
        "Chinche rojinegra"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Hemiptera",
      "cientifico": "Pyrrhocoris apterus",
      "pistas": [
        "Rojo y negro, casi siempre en grupos apretados al pie de troncos y muros soleados.",
        "Come semillas caídas de tilos y malvas; los jóvenes son rojos con manchas y sin alas."
      ],
      "info": [
        "Hemíptero de la familia Pyrrhocoridae.",
        "Unos 10 mm, rojo vivo con manchas negras; normalmente braquíptero, aunque existen ejemplares macrópteros, y ninguno vuela.",
        "Bases de árboles, muros, bordillos y aceras; muy común en toda la Península.",
        "Se alimenta de semillas y de restos; forma agregaciones y se reproduce en primavera.",
        "Otras chinches rojinegras son más grandes o vuelan; esta agrupa y apenas se mueve.",
        "Es un insecto urbano inofensivo, muy usado para estudiar el comportamiento gregario."
      ]
    },
    {
      "id": "vespa-velutina",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/vespa-velutina-1.webp",
        "img/vespa-velutina-2.webp"
      ],
      "nombre": "Vespa velutina",
      "alternativas": [
        "Avispón asiático",
        "Avispa asiática"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Hymenoptera",
      "cientifico": "Vespa velutina",
      "pistas": [
        "Cuerpo oscuro con una banda amarilla ancha; cuelga un nido de papel en árboles y aleros.",
        "Llegó del sudeste de Asia; caza abejas a la entrada de las colmenas y es una especie invasora."
      ],
      "info": [
        "Himenóptero de la familia Vespidae, subespecie nigrithorax.",
        "Tórax casi negro, abdomen con una banda amarilla ancha y patas amarillas; reina de 3 cm.",
        "Nidos en árboles, tejados y setos; ya establecida en el norte y oeste peninsular.",
        "Depreda abejas melíferas ante las colmenas; funda la colonia una reina en primavera.",
        "La avispa común (Vespula) tiene dibujo amarillo más roto; el avispón europeo es más rojizo.",
        "Especie exótica invasora en España desde 2010; conviene avisar de sus nidos."
      ]
    },
    {
      "id": "graellsia-isabellae",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/graellsia-isabellae-1.webp",
        "img/graellsia-isabellae-2.webp",
        "img/graellsia-isabellae-3.webp"
      ],
      "nombre": "Graellsia isabellae",
      "alternativas": [
        "Actias isabellae",
        "Mariposa luna española",
        "Isabelina"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Graellsia isabellae",
      "pistas": [
        "Alas verdosas con ocelos y largas colas; vuela al anochecer en pinares de montaña.",
        "Los adultos no comen y viven pocos días; sus orugas se crían en pinos de zonas altas."
      ],
      "info": [
        "Lepidóptero satúrnido (Saturniidae); también citada como Actias isabellae.",
        "Alas verde pálido con bandas y ocelos, colas largas en las posteriores; envergadura de 7-9 cm.",
        "Pinares de montaña del centro y este de la Península (Sistema Central, Pirineo, Cuenca).",
        "Vuela en abril-junio; el adulto no se alimenta y vive pocos días; la oruga come acículas de pino.",
        "Ninguna otra mariposa europea tiene colas tan largas y ese color verdoso.",
        "Es una de las mariposas más apreciadas de Europa y está protegida por ley."
      ]
    },
    {
      "id": "capreolus-capreolus",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/capreolus-capreolus-1.webp",
        "img/capreolus-capreolus-2.webp"
      ],
      "nombre": "Capreolus capreolus",
      "alternativas": [
        "Corzo",
        "Corzo europeo",
        "Ciervo corzo"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria",
        "Castilla y León",
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Cervidae",
      "cientifico": "Capreolus capreolus",
      "pistas": [
        "Mamífero pequeño de bosque, con cuernos cortos de tres puntas.",
        "Su grupa tiene una mancha blanca; vive en el norte de España."
      ],
      "info": [
        "Mamífero artiodáctilo de la familia Cervidae, el cérvido más pequeño de Europa.",
        "60-75 cm de alzada y 20-30 kg; pardo rojizo en verano, gris en invierno, con mancha blanca en la grupa.",
        "Bosques y bordes de bosque de Europa y Asia Menor; en España, Cordillera Cantábrica y Pirineos.",
        "Solitario o en pequeños grupos; come hierba, hojas y brotes; los machos tienen cuernos de tres puntas.",
        "El ciervo es mucho mayor y con astas ramificadas; el gamo tiene la grupa manchada.",
        "Es el cérvido más pequeño de Europa; no está amenazado (LC), su población crece y se expande en España y es especie cinegética regulada por las comunidades."
      ]
    },
    {
      "id": "genetta-genetta",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/genetta-genetta.webp"
      ],
      "nombre": "Genetta genetta",
      "alternativas": [
        "Gineta",
        "Jineta",
        "Gato almizclero"
      ],
      "prioridad": "A",
      "comunidades": [
        "Asturias",
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Viverridae",
      "cientifico": "Genetta genetta",
      "pistas": [
        "Carnívoro alargado, manchado, con cola anillada y hábitos nocturnos.",
        "Trepa bien y come roedores, aves e insectos; vive en bosques ibéricos."
      ],
      "info": [
        "Mamífero carnívoro de la familia Viverridae, el único vivérrido europeo.",
        "Cuerpo alargado de 40-55 cm más 40-50 cm de cola anillada; manchas oscuras y hocico puntiagudo.",
        "Bosques y matorrales de la península ibérica, Baleares, sur de Francia y norte de Italia; también África.",
        "Nocturna y trepadora; come roedores, aves, insectos y frutos.",
        "El gato montés es más rechoncho y sin cola anillada; la garduña tiene la garganta blanca.",
        "Probablemente introducida por el hombre en Europa; no está amenazada."
      ]
    },
    {
      "id": "cervus-elaphus",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/cervus-elaphus-1.webp",
        "img/cervus-elaphus-2.webp"
      ],
      "nombre": "Cervus elaphus",
      "alternativas": [
        "Ciervo",
        "Ciervo rojo",
        "Ciervo común",
        "Venado"
      ],
      "prioridad": "B",
      "comunidades": [
        "Asturias"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Cervidae",
      "cientifico": "Cervus elaphus",
      "pistas": [
        "Mamífero grande de bosque; los machos renuevan cada año unas astas ramificadas.",
        "En otoño los machos berrean; vive en montañas y dehesas."
      ],
      "info": [
        "Mamífero artiodáctilo de la familia Cervidae, el ciervo rojo.",
        "Hasta 2 m de cuerpo y 200 kg; pardo rojizo en verano y gris en invierno; astas ramificadas en los machos.",
        "Bosques de Europa, Asia occidental y Magreb; en España, montañas del norte, centro y sur.",
        "Herbívoro; la berrea ocurre en septiembre y octubre; los machos renuevan las astas cada año.",
        "El gamo tiene la cola más larga y astas con palas; el corzo es mucho menor y con cuernos de tres puntas.",
        "Es una especie cinegética clave; sus poblaciones se gestionan por cotos de caza."
      ]
    },
    {
      "id": "erinaceus-europaeus",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/erinaceus-europaeus-1.webp",
        "img/erinaceus-europaeus-2.webp"
      ],
      "nombre": "Erinaceus europaeus",
      "alternativas": [
        "Erizo",
        "Erizo común",
        "Erizo europeo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Erinaceidae",
      "cientifico": "Erinaceus europaeus",
      "pistas": [
        "Mamífero pequeño cubierto de púas que se enrolla en bola.",
        "Sale de noche a comer insectos y caracoles; hiberna en invierno."
      ],
      "info": [
        "Mamífero eulipotiflo de la familia Erinaceidae, el erizo europeo.",
        "20-30 cm y hasta 1 kg; dorso cubierto de miles de púas rígidas y hocico móvil.",
        "Bosques, setos, parques y jardines de Europa occidental; en España, sobre todo el norte.",
        "Nocturno; come insectos, caracoles y frutos; hiberna de noviembre a marzo.",
        "El erizo moruno (Atelerix algirus) es menor y vive en el sur; el de orejas largas tiene orejas grandes.",
        "Se enrolla en bola como defensa; sufre atropellos y pérdida de setos."
      ]
    },
    {
      "id": "mustela-nivalis",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/mustela-nivalis-1.webp",
        "img/mustela-nivalis-2.webp"
      ],
      "nombre": "Mustela nivalis",
      "alternativas": [
        "Comadreja",
        "Comadreja común",
        "Comadreja menor"
      ],
      "prioridad": "B",
      "comunidades": [
        "Asturias"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Mustelidae",
      "cientifico": "Mustela nivalis",
      "pistas": [
        "Carnívoro diminuto de cuerpo alargado y cola corta.",
        "Entra en las galerías de los topillos para cazarlos."
      ],
      "info": [
        "Mamífero carnívoro de la familia Mustelidae, el carnívoro más pequeño.",
        "16-25 cm de cuerpo y cola corta; pardo en verano y blanco en invierno en el norte; vientre blanco.",
        "Campos, setos y matorrales de Eurasia y Norteamérica; común en toda España.",
        "Caza topillos y ratones metiéndose en sus galerías; no hace madrigueras propias.",
        "El armiño es algo mayor y tiene la punta de la cola negra; la comadreja no.",
        "Controla poblaciones de roedores; no está amenazada."
      ]
    },
    {
      "id": "blepharisma-sp",
      "tipo": "histologia",
      "categoria": "Microorganismos",
      "imagenes": [
        "img/blepharisma-1.webp"
      ],
      "nombre": "Blepharisma sp.",
      "alternativas": [
        "Blepharisma",
        "Ciliado rosado",
        "Ciliado heterotríquido"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Protoctista",
      "grupo": "Ciliophora",
      "orden": "Heterotrichida",
      "cientifico": "Blepharisma sp.",
      "pistas": [
        "Protozoo alargado de tono rosa con un cinturón de cilios en un solo lado.",
        "Su tono rosa lo distingue de otros protistas transparentes del agua."
      ],
      "info": [
        "Protozoo ciliado del orden Heterotrichida, género Blepharisma, familia Blepharismidae.",
        "Microscopio de luz o contraste de fase; aumento de 100 a 400x.",
        "Cuerpo alargado con cinturón de membranelas ciliadas en un lado y pigmento rosado (blefarismina).",
        "Paramecio tiene forma de zapato oval y no presenta el pigmento rosado característico.",
        "Se alimenta de bacterias y partículas en suspensión que filtra con sus cilios.",
        "Aguas estancadas, charcas y charcos con materia orgánica en descomposición."
      ]
    },
    {
      "id": "esfalerita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/esfalerita-1.webp",
        "img/esfalerita-2.webp",
        "img/esfalerita-3.webp"
      ],
      "nombre": "Esfalerita",
      "alternativas": [
        "Blenda",
        "Blenda acaramelada",
        "Sulfuro de zinc"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "pistas": [
        "Cristales de color miel o parduzco, con brillo resinoso y exfoliación dodecaédrica.",
        "Es la mena principal de un metal que se usa para galvanizar el acero."
      ],
      "info": [
        "Sulfuro: ZnS (sulfuro de zinc); clase de los sulfuros.",
        "Cristales cúbicos y tetraédricos, a menudo en agregados; maclas frecuentes.",
        "Dureza 3,5-4; exfoliación perfecta; brillo adamantino a resinoso; del miel al negro.",
        "Se distingue de la galena por el brillo no metálico y el color; la galena es gris-plomo y muy densa.",
        "Se forma en filones hidrotermales, junto a galena y pirita.",
        "Mena principal de zinc; yacimiento clásico de Reocín (Cantabria)."
      ]
    },
    {
      "id": "estibina",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/estibina-1.webp",
        "img/estibina-2.webp",
        "img/estibina-3.webp"
      ],
      "nombre": "Estibina",
      "alternativas": [
        "Antimonita",
        "Sulfuro de antimonio"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "pistas": [
        "Agujas grises de brillo metálico, agrupadas en haces, muy blandas y pesadas.",
        "Es la mena de un metal que se usa en aleaciones y en retardantes de llama."
      ],
      "info": [
        "Sulfuro: Sb2S3 (sulfuro de antimonio).",
        "Cristales prismáticos y aciculares, a veces en haces radiados; maclas.",
        "Dureza 2; exfoliación perfecta; brillo metálico; gris-plomo, a veces con irisaciones.",
        "Se distingue de la galena por su dureza muy baja y por sus cristales en agujas.",
        "Se forma en filones hidrotermales de baja temperatura.",
        "Mena de antimonio, usado en aleaciones y como retardante de llama."
      ]
    },
    {
      "id": "marcasita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/marcasita-1.webp",
        "img/marcasita-3.webp"
      ],
      "nombre": "Marcasita",
      "alternativas": [
        "Marcasita cresta de gallo",
        "Pirita blanca"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "pistas": [
        "Cristales de color bronce pálido en forma de tabla o de punta de flecha.",
        "Se altera y se deshace en polvo; tiene la misma composición que un cubo amarillo famoso."
      ],
      "info": [
        "Sulfuro: FeS2, la forma ortorrómbica de la pirita.",
        "Cristales tabulares y aciculares, a menudo en agregados en «cresta de gallo».",
        "Dureza 6-6,5; brillo metálico; color bronce pálido amarillento; se altera a limonita.",
        "Se distingue de la pirita por la forma de tabla y por ser menos estable, y por su color más pálido.",
        "Se forma en ambientes sedimentarios e hidrotermales de baja temperatura.",
        "Mena menor de azufre; aparece en calizas y pizarras, como en Reocín."
      ]
    },
    {
      "id": "andalucita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/andalucita-1.webp",
        "img/andalucita-2.webp",
        "img/andalucita-3.webp"
      ],
      "nombre": "Andalucita",
      "alternativas": [
        "Quiastolita",
        "Andalucita quiastolita"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "pistas": [
        "Prismas pardos o rosados que, cortados, muestran una cruz oscura de inclusiones.",
        "Mineral de aluminio típico de rocas metamórficas de contacto; es muy refractario."
      ],
      "info": [
        "Nesosilicato: Al2SiO5; clase de los silicatos.",
        "Cristales prismáticos casi cuadrados; la variedad quiastolita lleva inclusiones de grafito en cruz.",
        "Dureza 7-7,5; exfoliación buena; color rosado, pardo o gris; la cruz se ve al cortarla.",
        "Se distingue de la cianita y la sillimanita, de igual composición, por su hábito: prisma casi cuadrado frente a los cristales alargados o tabulares de aquellas.",
        "Se forma en el metamorfismo de contacto de rocas arcillosas.",
        "Material refractario y gema; la variedad con cruz aparece en pizarras de Galicia y Zamora."
      ]
    },
    {
      "id": "silvina",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/silvina-1.webp"
      ],
      "nombre": "Silvina",
      "alternativas": [
        "Cloruro de potasio",
        "Silvita"
      ],
      "prioridad": "B",
      "comunidades": [
        "Andalucía"
      ],
      "pistas": [
        "Cubos incoloros o algo rosados, muy blandos, solubles y de sabor amargo.",
        "Se extrae de salmueras evaporadas y sirve para fabricar abonos."
      ],
      "info": [
        "Haluro: KCl (cloruro de potasio).",
        "Cristales cúbicos, a menudo en agregados granudos.",
        "Dureza 2; exfoliación cúbica perfecta; muy soluble; sabor salado-amargo.",
        "Se distingue de la halita por el sabor amargo y porque la halita es NaCl.",
        "Se forma por evaporación de salmueras en cuencas cerradas.",
        "Mena de potasio para fertilizantes; aparece con halita y carnalita."
      ]
    },
    {
      "id": "espato-de-islandia",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/espato-de-islandia-2.webp"
      ],
      "nombre": "Espato de Islandia",
      "alternativas": [
        "Calcita transparente",
        "Espato calizo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Romboedros incoloros que, al mirar a través, duplican lo que hay detrás.",
        "Variedad óptica de un carbonato de calcio; se usó en los primeros polarizadores."
      ],
      "info": [
        "Carbonato: CaCO3; variedad transparente de la calcita.",
        "Romboedros incoloros y muy transparentes, de caras planas.",
        "Dureza 3; exfoliación romboédrica perfecta; birrefringencia muy fuerte, dobla las imágenes.",
        "Se distingue del cuarzo por su exfoliación y su dureza baja; el cuarzo no tiene exfoliación.",
        "Se forma en cavidades hidrotermales y en calizas.",
        "Se usa en óptica; el nombre le viene de los yacimientos de Islandia."
      ]
    },
    {
      "id": "arca-noae",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/arca-noae-1.webp",
        "img/arca-noae-2.webp"
      ],
      "nombre": "Arca noae",
      "alternativas": [
        "Arca de Noé",
        "Arca"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Arcida",
      "cientifico": "Arca noae",
      "pistas": [
        "Concha alargada y trapezoidal, con costillas radiales fuertes y un ligero surco central.",
        "Se fija a las grietas de rocas someras con filamentos; su carne es comestible."
      ],
      "info": [
        "Bivalvo de la familia Arcidae.",
        "Concha gruesa, alargada, con 25-30 costillas radiales y perióstraco pardo; hasta 8 cm.",
        "Rocas, cuevas y grietas del Mediterráneo y del Atlántico próximo.",
        "Filtradora; se sujeta con el biso a las paredes de las grietas.",
        "Otras arcas tienen la concha más triangular; esta es la de mayor tamaño y costillas marcadas.",
        "Es comestible y aparece en yacimientos arqueológicos mediterráneos."
      ]
    },
    {
      "id": "tritia-reticulata",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/tritia-reticulata-1.webp",
        "img/tritia-reticulata-2.webp",
        "img/tritia-reticulata-3.webp"
      ],
      "nombre": "Tritia reticulata",
      "alternativas": [
        "Nassarius reticulatus",
        "Caracol reticulado",
        "Buccino"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Gastropoda",
      "orden": "Neogastropoda",
      "cientifico": "Tritia reticulata",
      "pistas": [
        "Concha pequeña y cónica con relieve en cuadrícula; sale de la arena al olor de carroña.",
        "Es carroñera de fondos blandos y pone cápsulas de huevos; común en el Atlántico y el Mediterráneo."
      ],
      "info": [
        "Gasterópodo marino de la familia Nassariidae; antes Nassarius reticulatus.",
        "Concha de 2-3 cm, cónica y alargada, con costillas y estrías que forman retícula.",
        "Arena y fango de la orilla y fondos someros; costas atlánticas y mediterráneas.",
        "Carroñera: detecta la carroña por el olfato y sale rápidamente de la arena.",
        "Otros buccinos son mayores y con espiral más corta; la retícula lo distingue.",
        "Sus cápsulas de huevos se acumulan en masas sobre el sustrato."
      ]
    },
    {
      "id": "solen-marginatus",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/solen-marginatus-1.webp",
        "img/solen-marginatus-2.webp"
      ],
      "nombre": "Solen marginatus",
      "alternativas": [
        "Navaja",
        "Muergo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Adapedonta",
      "cientifico": "Solen marginatus",
      "pistas": [
        "Concha recta y rectangular, con una ranura junto al borde; se entierra vertical en la arena.",
        "Se hunde a gran velocidad al notar vibraciones; muy buscada por mariscadores."
      ],
      "info": [
        "Bivalvo de la familia Solenidae.",
        "Concha larga y estrecha, de hasta 15 cm, con un surco oblicuo junto al extremo anterior.",
        "Arena y arena fangosa de la orilla y fondos someros; Atlántico y Mediterráneo.",
        "Vive enterrada en vertical y sube a la superficie a filtrar; se entierra con el pie.",
        "Otras navajas (Ensis) son más curvadas y estrechas; esta es recta y con surco marcado.",
        "Muy apreciada gastronómicamente; se marisca con sal y con tubo."
      ]
    },
    {
      "id": "rumina-decollata",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/rumina-decollata-1.webp",
        "img/rumina-decollata-2.webp",
        "img/rumina-decollata-3.webp"
      ],
      "nombre": "Rumina decollata",
      "alternativas": [
        "Caracol degollado",
        "Caracol truncado"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Gastropoda",
      "orden": "Stylommatophora",
      "cientifico": "Rumina decollata",
      "pistas": [
        "Concha cónica cuya punta se rompe al crecer, así que queda sin punta y blanquecina.",
        "Es depredador de babosas y de otros moluscos; abunda en huertos y jardines del Mediterráneo."
      ],
      "info": [
        "Gasterópodo terrestre de la familia Achatinidae.",
        "Concha cónica alargada de 3-4 cm; al madurar pierde las vueltas apicales (decollación).",
        "Suelos calizos, huertos, jardines y matorral; común en el Mediterráneo y en expansión.",
        "Depredador: sigue el rastro de otros caracoles y los ataca con la rádula.",
        "Otros caracoles cónicos conservan la punta entera; este la pierde de adulto.",
        "Se ha usado como control biológico de caracoles plaga en agricultura."
      ]
    },
    {
      "id": "acanthocardia-aculeata",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/acanthocardia-aculeata-1.webp",
        "img/acanthocardia-aculeata-2.webp"
      ],
      "nombre": "Acanthocardia aculeata",
      "alternativas": [
        "Berberecho espinoso",
        "Corruco"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Cardiida",
      "cientifico": "Acanthocardia aculeata",
      "pistas": [
        "Concha redondeada, en forma de corazón, con costillas radiales erizadas de púas.",
        "Vive enterrada en arena y fango; sus púas la separan de las demás almejas redondeadas."
      ],
      "info": [
        "Bivalvo de la familia Cardiidae.",
        "Concha globosa de hasta 8 cm con unas 20 costillas radiales armadas de espinas.",
        "Arena y fango de fondos someros del Atlántico y el Mediterráneo.",
        "Filtradora y enterrada; se alimenta de plancton y partículas del sedimento.",
        "El berberecho común (Cerastoderma edule) es menor y de costillas lisas, sin púas.",
        "Es comestible aunque menos apreciada que el berberecho común."
      ]
    },
    {
      "id": "pholcus-phalangioides",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/pholcus-phalangioides-1.webp",
        "img/pholcus-phalangioides-2.webp"
      ],
      "nombre": "Pholcus phalangioides",
      "alternativas": [
        "Araña de patas largas",
        "Araña de bodega"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Arachnida",
      "orden": "Araneae",
      "cientifico": "Pholcus phalangioides",
      "pistas": [
        "Cuelga boca abajo en telas irregulares de techos y rincones; cuerpo mínimo y zancas finísimas.",
        "Se come a otros arácnidos, incluso mayores que ella, y tiembla en la red cuando la molestan."
      ],
      "info": [
        "Arácnido de la familia Pholcidae.",
        "Cuerpo de 7-10 mm con zancas hasta cinco veces más largas; cefalotórax con dibujo oscuro.",
        "Interior de casas, bodegas, garajes y cuevas; cosmopolita, en toda España.",
        "Teje telas irregulares y cuelga cabeza abajo; captura presas envolviéndolas con seda.",
        "Otras arañas de cueva tienen patas más cortas y cuerpo mayor; esta es la de zancas extremas.",
        "Inofensiva para las personas; su presencia reduce otros insectos y arañas en casa."
      ]
    },
    {
      "id": "pachygrapsus-marmoratus",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/pachygrapsus-marmoratus-1.webp",
        "img/pachygrapsus-marmoratus-2.webp"
      ],
      "nombre": "Pachygrapsus marmoratus",
      "alternativas": [
        "Cangrejo marmóreo",
        "Cangrejo corredor"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Malacostraca",
      "orden": "Decapoda",
      "cientifico": "Pachygrapsus marmoratus",
      "pistas": [
        "Caparazón cuadrado con líneas transversales y manchas; corre rápido entre las rocas de la orilla.",
        "Vive en la franja que moja la marea y se esconde en grietas; común en costas atlánticas y mediterráneas."
      ],
      "info": [
        "Crustáceo decápodo de la familia Grapsidae.",
        "Caparazón casi cuadrado, con estrías transversales y moteado; pinzas cortas y patas robustas.",
        "Rocas de la zona intermareal, en charcas y grietas; toda la costa peninsular y Baleares.",
        "Se mueve lateralmente muy rápido y se refugia al bajar la marea; come algas y restos.",
        "Otros cangrejos de roca son más anchos que largos; este tiene el caparazón cuadrado y estriado.",
        "Muy abundante y tolerante al oleaje; no tiene interés comercial."
      ]
    },
    {
      "id": "lithobius-forficatus",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/lithobius-forficatus-1.webp",
        "img/lithobius-forficatus-2.webp",
        "img/lithobius-forficatus-3.webp"
      ],
      "nombre": "Lithobius forficatus",
      "alternativas": [
        "Ciempiés",
        "Escolopendra pequeña"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Chilopoda",
      "orden": "Lithobiomorpha",
      "cientifico": "Lithobius forficatus",
      "pistas": [
        "Alargado y aplanado, castaño, con un par de patas por segmento y antenas largas.",
        "Caza bajo piedras y cortezas en sitios húmedos; su picadura duele pero no es peligrosa."
      ],
      "info": [
        "Miriápodo de la clase Chilopoda, familia Lithobiidae.",
        "Hasta 3 cm, cuerpo aplanado con 15 pares de patas en el adulto y antenas largas.",
        "Bajo piedras, troncos y hojarasca húmeda; en toda Europa y buena parte de España.",
        "Depredador nocturno: paraliza presas con el par de patas venenosas de la cabeza.",
        "Los milpiés (Julida) son cilíndricos y con muchas más patas; este es plano y rápido.",
        "Inofensivo salvo molestia; su presencia indica suelo húmedo con materia orgánica."
      ]
    },
    {
      "id": "corystes-cassivelaunus",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/corystes-cassivelaunus-1.webp",
        "img/corystes-cassivelaunus-2.webp",
        "img/corystes-cassivelaunus-3.webp"
      ],
      "nombre": "Corystes cassivelaunus",
      "alternativas": [
        "Cangrejo enmascarado"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Malacostraca",
      "orden": "Decapoda",
      "cientifico": "Corystes cassivelaunus",
      "pistas": [
        "Caparazón ovalado, más largo que ancho, y dos antenas largas que se juntan formando un tubo.",
        "Se entierra en arena de fondos someros y solo asoma el tubo; sus pinzas son pequeñas."
      ],
      "info": [
        "Crustáceo decápodo de la familia Corystidae.",
        "Caparazón ovalado y alargado con el borde espinoso; antenas muy largas que se juntan y cuyas setas se entrelazan formando un tubo.",
        "Arena y arena fangosa de fondos someros; Atlántico nororiental y Mediterráneo occidental, más escaso.",
        "Se entierra hacia atrás dejando el tubo de antenas fuera para respirar; come pequeños invertebrados.",
        "Otros cangrejos nadadores tienen el caparazón más ancho; este destaca por el tubo y la forma oval.",
        "Su tubo respiratorio es un ejemplo típico de adaptación a la vida enterrada."
      ]
    },
    {
      "id": "necora-puber",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/necora-puber-1.webp",
        "img/necora-puber-2.webp"
      ],
      "nombre": "Necora puber",
      "alternativas": [
        "Nécora",
        "Cangrejo de mar",
        "Andarica"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Malacostraca",
      "orden": "Decapoda",
      "cientifico": "Necora puber",
      "pistas": [
        "Caparazón aterciopelado oscuro y ojos rojos; las últimas patas acaban en pala para nadar.",
        "Vive entre rocas de la costa atlántica; es agresiva y muy apreciada en la cocina."
      ],
      "info": [
        "Crustáceo decápodo de la familia Polybiidae.",
        "Caparazón marrón-rojizo con fina pelusa, ojos rojos y último par de patas en pala natatoria.",
        "Fondos rocosos y de algas del Atlántico y el Cantábrico, desde la orilla hasta unos 70 m.",
        "Es nadadora y muy agresiva; se alimenta de algas, moluscos y restos.",
        "El cangrejo verde (Carcinus) es más liso y verdoso; esta tiene pelusa y ojos rojos.",
        "Especie de gran valor comercial; se captura con nasas y en marisqueo."
      ]
    },
    {
      "id": "paracentrotus-lividus",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/paracentrotus-lividus-1.webp",
        "img/paracentrotus-lividus-2.webp",
        "img/paracentrotus-lividus-3.webp"
      ],
      "nombre": "Paracentrotus lividus",
      "alternativas": [
        "Erizo de mar",
        "Erizo común",
        "Erizo de mar común"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Echinoidea",
      "orden": "Camarodonta",
      "cientifico": "Paracentrotus lividus",
      "pistas": [
        "Cuerpo redondeado cubierto de espinas oscuras, moradas o verdosas; raspa algas de las rocas.",
        "Vive en fondos someros y charcas de marea; sus gónadas se comen y se pesca mucho."
      ],
      "info": [
        "Equinodermo de la clase Echinoidea, familia Parechinidae.",
        "Caparazón globoso de 5-7 cm con espinas robustas violáceas o verdosas y pies ambulacrales.",
        "Fondos rocosos someros y praderas de posidonia; Atlántico y Mediterráneo.",
        "Herbívoro: raspa algas con el aparato masticador (linterna de Aristóteles).",
        "Otros erizos son menores o con espinas finas y largas; este es macizo y oscuro.",
        "Sus gónadas son muy apreciadas; la sobreexplotación obliga a vedas en algunas zonas."
      ]
    },
    {
      "id": "echinaster-sepositus",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/echinaster-sepositus-1.webp",
        "img/echinaster-sepositus-2.webp",
        "img/echinaster-sepositus-3.webp"
      ],
      "nombre": "Echinaster sepositus",
      "alternativas": [
        "Estrella roja",
        "Estrella de mar roja"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Asteroidea",
      "orden": "Spinulosida",
      "cientifico": "Echinaster sepositus",
      "pistas": [
        "Cinco brazos gruesos de color rojo anaranjado, sobre rocas y praderas marinas.",
        "Regenera los brazos perdidos; come pequeños invertebrados y carroña del fondo."
      ],
      "info": [
        "Equinodermo de la clase Asteroidea, familia Echinasteridae.",
        "Estrella de 10-15 cm con cinco brazos cilíndricos y superficie rugosa, rojo-anaranjada.",
        "Fondos rocosos y praderas de fanerógamas marinas; Mediterráneo y Atlántico oriental.",
        "Depredador y carroñero; se reproduce sexualmente y regenera brazos perdidos.",
        "Otras estrellas mediterráneas son moradas o con placas marcadas; esta es de un rojo intenso y sin placas llamativas.",
        "Su color rojo intenso se debe a pigmentos carotenoides de la dieta."
      ]
    },
    {
      "id": "chrysaora-hysoscella",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/chrysaora-hysoscella-1.webp",
        "img/chrysaora-hysoscella-2.webp",
        "img/chrysaora-hysoscella-3.webp"
      ],
      "nombre": "Chrysaora hysoscella",
      "alternativas": [
        "Aguamal",
        "Aguamar",
        "Medusa brújula"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Scyphozoa",
      "orden": "Semaeostomeae",
      "cientifico": "Chrysaora hysoscella",
      "pistas": [
        "Campana translúcida con dibujos oscuros en uve y tentáculos largos; flota en la columna de agua.",
        "En verano aparece en aguas costeras y su picadura escuece; no es mortal."
      ],
      "info": [
        "Cnidario de la clase Scyphozoa, familia Pelagiidae.",
        "Umbrela de 15-30 cm con 16 bandas pardas en uve y tentáculos finos y largos.",
        "Aguas costeras del Atlántico y el Mediterráneo, sobre todo en verano y otoño.",
        "Depreda plancton y pequeños peces con los tentáculos; alterna pólipo y medusa.",
        "La medusa común (Aurelia) no tiene las bandas en uve; la carabela es una colonia con vela.",
        "Su picadura es dolorosa; se recomienda no tocarla y avisar a socorristas."
      ]
    },
    {
      "id": "trachinus-draco",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/trachinus-draco-1.webp",
        "img/trachinus-draco-2.webp"
      ],
      "nombre": "Trachinus draco",
      "alternativas": [
        "Pez araña",
        "Araña de mar",
        "Faneca brava",
        "Escarapote"
      ],
      "prioridad": "A",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Trachinidae",
      "cientifico": "Trachinus draco",
      "pistas": [
        "Pez de arena con una aleta dorsal corta y negra; sus espinas escuecen mucho.",
        "Se entierra en el fondo dejando fuera los ojos; no lo pises en la orilla."
      ],
      "info": [
        "Pez óseo de la familia Trachinidae, de cuerpo alargado y comprimido.",
        "Hasta 53 cm y 1,9 kg como máximos (habitual unos 25 cm); pardo verdoso con manchas, primera dorsal corta y negra con 5-7 espinas venenosas.",
        "Fondos arenosos y fangosos del Atlántico oriental, Cantábrico y Mediterráneo, de 1 a 150 m (habitual 1-30 m).",
        "Vive enterrado en la arena, con los ojos y el dorso asomando; caza peces y crustáceos al acecho.",
        "La araña blanca (Trachinus vipera) es menor y tiene la dorsal más corta; otros peces de arena no tienen dorsal negra venenosa.",
        "Su pinchazo es muy doloroso; conviene no pisar la arena descalzo ni tocarlo al sacarlo de la red."
      ]
    },
    {
      "id": "belone-belone",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/belone-belone-1.webp",
        "img/belone-belone-2.webp"
      ],
      "nombre": "Belone belone",
      "alternativas": [
        "Aguja",
        "Pez aguja",
        "Ahulla",
        "Aguja de mar"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Belonidae",
      "cientifico": "Belone belone",
      "pistas": [
        "Cuerpo larguísimo y plateado, con mandíbulas alargadas como un pico.",
        "Nada cerca de la superficie; sus espinas son de color verde."
      ],
      "info": [
        "Pez óseo beloniforme de la familia Belonidae, de cuerpo muy alargado y mandíbulas en pico.",
        "Hasta ~1 m (máximo registrado 104 cm; habitual 45 cm); dorso azul verdoso y vientre plateado; sus espinas son verdosas por la biliverdina.",
        "Aguas templadas del Atlántico oriental, Mediterráneo, mar Negro y del Norte; nada en superficie.",
        "Depredador veloz que captura pequeños peces; desova en primavera y verano entre algas.",
        "Se distingue de sardinas y caballas por el pico largo y el cuerpo casi cilíndrico.",
        "Sus huesos verdosos deben el color a un pigmento biliar inocuo; es apreciado en cocina y pesca deportiva."
      ]
    },
    {
      "id": "solea-solea",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/solea-solea-1.webp",
        "img/solea-solea-2.webp"
      ],
      "nombre": "Solea solea",
      "alternativas": [
        "Lenguado",
        "Lenguado común",
        "Solla"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Soleidae",
      "cientifico": "Solea solea",
      "pistas": [
        "Pez plano y ovalado que descansa sobre un costado en el fondo arenoso.",
        "Sus dos ojos miran al mismo lado y la boca está torcida; se entierra de día."
      ],
      "info": [
        "Pez plano de la familia Soleidae (Pleuronectiformes); los dos ojos quedan en el lado derecho.",
        "Hasta ~70 cm (habitual 15-45 cm); cuerpo ovalado y aplanado, pardo verdoso con manchas; el lado ciego es blanco.",
        "Fondos arenosos y fangosos del Atlántico oriental y el Mediterráneo, desde la orilla hasta unos 100 m.",
        "De día se entierra en la arena y de noche caza pequeños invertebrados; el ojo izquierdo migra al derecho en la larva.",
        "Otros lenguados tienen la boca mayor o los ojos al revés; el rodaballo es mucho más ancho.",
        "Muy apreciado en gastronomía; se pesca con redes de arrastre y de enmalle."
      ]
    },
    {
      "id": "zeus-faber",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/zeus-faber-1.webp"
      ],
      "nombre": "Zeus faber",
      "alternativas": [
        "Pez de San Pedro",
        "San Pedro",
        "Gallo de San Pedro"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Zeidae",
      "cientifico": "Zeus faber",
      "pistas": [
        "Pez alto y comprimido, con una mancha oscura redonda en el costado.",
        "Tiene espinas largas en la aleta dorsal y la boca sobresale para aspirar presas."
      ],
      "info": [
        "Pez óseo zeiforme de la familia Zeidae, de cuerpo alto y comprimido.",
        "Hasta 65 cm; verde oliva con una gran mancha oscura ribeteada de amarillo en el costado.",
        "Fondos y aguas profundas del Atlántico oriental y el Mediterráneo, desde unos 5 hasta 400 m.",
        "Caza al acecho peces y calamares; su boca protráctil absorbe la presa.",
        "La mancha redonda del costado y el perfil alto lo separan de otros peces de fondo.",
        "La leyenda dice que la mancha son las huellas de los dedos de San Pedro; es apreciado en la cocina."
      ]
    },
    {
      "id": "gadus-morhua",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/gadus-morhua-1.webp"
      ],
      "nombre": "Gadus morhua",
      "alternativas": [
        "Bacalao",
        "Bacalao común",
        "Bacalao del Atlántico"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Gadidae",
      "cientifico": "Gadus morhua",
      "pistas": [
        "Pez alargado con tres aletas en el lomo y un filamento en la barbilla.",
        "Vive en mares fríos del norte; de él sale el pescado salado más famoso."
      ],
      "info": [
        "Pez óseo gadiforme de la familia Gadidae, del Atlántico norte.",
        "Hasta 2 m y 96 kg como máximos (talla habitual ~1 m); pardo verdoso con manchas, tres aletas dorsales y un barbillón en el mentón.",
        "Aguas frías del Atlántico norte y ártico; en el Cantábrico y Galicia aparece en invierno.",
        "Depredador oportunista de arenques, sardinas y crustáceos; migra y desova en bancos.",
        "El abadejo y la faneca tienen también tres dorsales, pero sin barbillón tan marcado y de menor talla.",
        "Base del bacalao salado y del pilpil; su pesca ha marcado la historia del Atlántico."
      ]
    },
    {
      "id": "diplodus-sargus",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/diplodus-sargus-1.webp",
        "img/diplodus-sargus-2.webp"
      ],
      "nombre": "Diplodus sargus",
      "alternativas": [
        "Sargo",
        "Sargo común",
        "Sargo blanco"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Sparidae",
      "cientifico": "Diplodus sargus",
      "pistas": [
        "Pez plateado y alto, con bandas verticales oscuras y una mancha en la cola.",
        "Come moluscos y algas en fondos rocosos del Mediterráneo."
      ],
      "info": [
        "Pez óseo espárido de la familia Sparidae, común en el Mediterráneo.",
        "Hasta 45 cm; cuerpo alto y plateado con bandas verticales oscuras y una mancha negra en la base de la cola.",
        "Fondos rocosos y praderas de posidonia del Atlántico oriental y el Mediterráneo, hasta unos 50 m.",
        "Come moluscos, crustáceos y algas; los juveniles viven en charcas y praderas someras.",
        "El sargo real (Diplodus cervinus) tiene el hocico más puntiagudo; la dorada es más ancha y sin bandas.",
        "Muy buscado por pescadores deportivos y en la cocina; abundante y no amenazado."
      ]
    },
    {
      "id": "adiantum-capillus-veneris",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/adiantum-capillus-veneris-1.webp",
        "img/adiantum-capillus-veneris-2.webp"
      ],
      "nombre": "Adiantum capillus-veneris",
      "alternativas": [
        "Culantrillo de pozo",
        "Culantrillo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Plantae",
      "grupo": "Pteridofitas",
      "orden": "Pteridaceae",
      "cientifico": "Adiantum capillus-veneris",
      "pistas": [
        "Helecho pequeño de frondes finísimas; al mojarse, el agua resbala sin empapar la hoja.",
        "Vive en grietas húmedas de paredones calizos y junto a fuentes; hojas divididas en abanicos."
      ],
      "info": [
        "Pteridáceas (Pteridaceae), familia de helechos con esporangios al borde de la hoja.",
        "Frondes finas, dos o tres veces divididas, con foliolos en abanico de borde dentado; raquis oscuro.",
        "Roquedos calizos sombreados, grietas, fuentes y muros húmedos; en casi toda la Península, Baleares y Canarias.",
        "Helecho con rizoma rastrero; se reproduce por esporas reunidas en soros marginales, sin indusio verdadero, ocultos bajo el borde doblado.",
        "Otros helechos de pared tienen frondes enteras o poco divididas; este los divide en segmentos acuñados.",
        "Muy usado en jardinería de interior y en infusión como expectorante suave."
      ]
    },
    {
      "id": "betula-pendula",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/betula-pendula-1.webp",
        "img/betula-pendula-2.webp"
      ],
      "nombre": "Betula pendula",
      "alternativas": [
        "Abedul",
        "Abedul común",
        "Abedul péndulo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Betulaceae",
      "cientifico": "Betula pendula",
      "pistas": [
        "Árbol de tronco blanco que se desprende en tiras de papel y ramillas colgantes.",
        "Hojas romboidales de borde aserrado y amentos largos que cuelgan; pierde la hoja en invierno."
      ],
      "info": [
        "Betuláceas (Betulaceae), familia de árboles de flor unisexual en amentos.",
        "Corteza blanca papirácea con fisuras negras; hojas romboidales, glabras y aserradas; amentos péndulos.",
        "Suelos frescos y ácidos, bordes de turberas y claros de montaña; norte peninsular y Pirineos, escaso en el resto.",
        "Caducifolio y monoico; floración temprana antes de las hojas; polinización por viento y semillas aladas.",
        "El abedul pubescente (B. pubescens) tiene hojas más redondeadas y pelosas y ramas no colgantes.",
        "Madera clara y ligera; su corteza se usó para curtir y como yesca, y es especie pionera tras incendios."
      ]
    },
    {
      "id": "alnus-glutinosa",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/alnus-glutinosa-1.webp",
        "img/alnus-glutinosa-2.webp"
      ],
      "nombre": "Alnus glutinosa",
      "alternativas": [
        "Aliso",
        "Aliso negro",
        "Alno"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Betulaceae",
      "cientifico": "Alnus glutinosa",
      "pistas": [
        "Árbol de ribera con hojas redondeadas, escotadas en la punta y pegajosas de jóvenes.",
        "Sus raíces viven encharcadas y fijan nitrógeno; las piñas leñosas pequeñas quedan todo el invierno."
      ],
      "info": [
        "Betuláceas (Betulaceae); pariente del abedul, con amentos y frutos en conos leñosos.",
        "Hojas orbiculares, algo escotadas en el ápice, dentadas y viscosas; corteza parda agrietada; conos femeninos pequeños.",
        "Orillas de ríos y arroyos, suelos encharcados y alisedas; común en la Península salvo el sureste más árido.",
        "Caducifolio y monoico; fija nitrógeno atmosférico gracias a bacterias del género Frankia en sus raíces.",
        "El avellano tiene hojas puntiagudas y amentos masculinos en racimos colgantes largos.",
        "Su madera aguanta bajo el agua: se usó en pilotes y entibaciones; sus raíces sujetan las márgenes."
      ]
    },
    {
      "id": "juniperus-oxycedrus",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/juniperus-oxycedrus-1.webp",
        "img/juniperus-oxycedrus-2.webp"
      ],
      "nombre": "Juniperus oxycedrus",
      "alternativas": [
        "Enebro rojo",
        "Cade",
        "Enebro de la miera"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Plantae",
      "grupo": "Gimnospermas",
      "orden": "Cupressaceae",
      "cientifico": "Juniperus oxycedrus",
      "pistas": [
        "Arbusto pinchudo de hojas rígidas con dos bandas blancas por debajo y bolitas rojizas.",
        "Vive en matorrales secos y calizos; de su leña se destila un aceite oscuro de olor fuerte."
      ],
      "info": [
        "Cupresáceas (Cupressaceae), conífera de hojas aciculares y conos carnosos.",
        "Hojas aciculares rígidas y punzantes con dos bandas estomáticas blancas en el envés; gálbulos esféricos rojizos.",
        "Matorrales secos, encinares y pinares sobre suelos calizos; casi toda la Península y Baleares.",
        "Arbusto o arbolillo dioico y perennifolio; los conos femeninos carnosos maduran al segundo año.",
        "El enebro común (J. communis) tiene una sola banda blanca en la hoja y gálbulos azulados.",
        "De su madera se obtiene por destilación la miera, usada para curar heridas del ganado."
      ]
    },
    {
      "id": "ruscus-aculeatus",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/ruscus-aculeatus-1.webp",
        "img/ruscus-aculeatus-2.webp"
      ],
      "nombre": "Ruscus aculeatus",
      "alternativas": [
        "Rusco",
        "Arrayán salvaje",
        "Brusco"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Asparagaceae",
      "cientifico": "Ruscus aculeatus",
      "pistas": [
        "Arbustillo de hojas falsas ovales que acaban en punta dura; parece no tener hojas de verdad.",
        "En primavera da flores verdosas diminutas en el centro de esas hojas y luego bayas rojas."
      ],
      "info": [
        "Asparagáceas (Asparagaceae), antes entre las liliáceas.",
        "Tallos verdes y cladodios ovales con punta espinosa; flores pequeñas verdosas y bayas rojas.",
        "Sotobosques y matorrales mediterráneos sombreados; Península y Baleares.",
        "Perenne y dioico, con rizoma; los cladodios son tallos aplanados que hacen de hoja.",
        "El arrayán verdadero (Myrtus) tiene hojas reales y flores blancas con muchos estambres.",
        "Ornamental y medicinal: sus rizomas se usan en preparados para la circulación venosa."
      ]
    },
    {
      "id": "arbutus-unedo",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/arbutus-unedo-2.webp"
      ],
      "nombre": "Arbutus unedo",
      "alternativas": [
        "Madroño",
        "Madroñera"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Ericaceae",
      "cientifico": "Arbutus unedo",
      "pistas": [
        "Arbolillo de hoja perenne y coriácea con campanillas blancas y frutos redondos rojos rugosos.",
        "Florece en otoño mientras aún cuelgan los frutos del año anterior; vive en suelos ácidos."
      ],
      "info": [
        "Ericáceas (Ericaceae), la familia del brezo y la gayuba.",
        "Hojas lanceoladas, coriáceas y aserradas; flores blancas acampanadas en panículas; frutos rojos con verrugas.",
        "Bosques y matorrales sobre sustratos silíceos, sobre todo en el oeste y el sur; también Baleares.",
        "Perennifolio; florece en otoño y el fruto tarda un año en madurar, por eso coinciden flores y frutos.",
        "El labiérnago (Phillyrea) tiene hojas parecidas pero frutos negruzcos pequeños.",
        "Frutos comestibles en mermeladas y licores; su nombre latino sugiere que basta uno, por su sabor."
      ]
    },
    {
      "id": "cistus-ladanifer",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/cistus-ladanifer-1.webp",
        "img/cistus-ladanifer-2.webp"
      ],
      "nombre": "Cistus ladanifer",
      "alternativas": [
        "Jara pringosa",
        "Jara",
        "Estepa"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Cistaceae",
      "cientifico": "Cistus ladanifer",
      "pistas": [
        "Arbusto de hojas alargadas y pegajosas, con flores blancas grandes y una mancha roja en la base.",
        "Toda la planta huele a resina; invade suelos ácidos y sus semillas germinan tras el fuego."
      ],
      "info": [
        "Cistáceas (Cistaceae), familia de jaras y estepas.",
        "Hojas lanceoladas, viscosas y aromáticas; flores blancas de pétalos arrugados con mancha granate en la uña.",
        "Matorrales y claros sobre suelos ácidos; oeste y centro peninsular, rara en Baleares.",
        "Arbusto perennifolio; florece en primavera, polinizado por abejas; sus semillas duras germinan tras el fuego.",
        "La jara blanca (C. monspeliensis) tiene flores pequeñas y hojas estrechas sin mancha.",
        "Del láudano que segregan sus hojas salen perfumes; da mieles oscuras muy apreciadas."
      ]
    },
    {
      "id": "crataegus-monogyna",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/crataegus-monogyna-1.webp",
        "img/crataegus-monogyna-2.webp"
      ],
      "nombre": "Crataegus monogyna",
      "alternativas": [
        "Espino albar",
        "Majuelo",
        "Espino blanco"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Rosaceae",
      "cientifico": "Crataegus monogyna",
      "pistas": [
        "Arbusto de ramas leñosas con pinchos, flores de cinco pétalos en ramillete y bayas rojas.",
        "Forma setos impenetrables; sus hojas están divididas en lóbulos y huelen a almendra en flor."
      ],
      "info": [
        "Rosáceas (Rosaceae), la familia del manzano y la zarza.",
        "Hojas lobuladas, lampiñas; flores blancas con cinco pétalos en corimbos; frutos rojos con un hueso.",
        "Setos, bordes de bosque y matorrales; común en casi toda la Península y Baleares.",
        "Caducifolio y espinoso; floración primaveral muy olorosa, polinizada por insectos; frutos dispersados por aves.",
        "El azeri (C. laevigata) tiene hojas apenas lobuladas y dos estilos por flor.",
        "Sus flores y hojas se usan en infusión para la tensión; planta clásica de setos vivos."
      ]
    },
    {
      "id": "sambucus-nigra",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/sambucus-nigra-1.webp",
        "img/sambucus-nigra-2.webp"
      ],
      "nombre": "Sambucus nigra",
      "alternativas": [
        "Saúco",
        "Saúco negro",
        "Sabuco"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Adoxaceae",
      "cientifico": "Sambucus nigra",
      "pistas": [
        "Arbusto de hojas compuestas y flores blancas en sombrilla plana, con fuerte olor dulce.",
        "Sus bolitas negras cuelgan en racimos; el corazón del tallo es blando y blanco."
      ],
      "info": [
        "Adoxáceas (Adoxaceae), antes entre las caprifoliáceas.",
        "Hojas compuestas con 5-7 foliolos aserrados; flores blancas en corimbos; bayas negras en racimos.",
        "Bosques húmedos, setos, orillas y escombreras; común en la Península y Baleares.",
        "Caducifolio; floración primaveral de olor intenso, polinizada por insectos; las aves dispersan las semillas.",
        "El yezgo (S. ebulus) es herbáceo, con tallos verdes y flores en corimbos más erguidos.",
        "Las flores se usan para bebidas y buñuelos; los frutos, cocinados, y crudos son tóxicos."
      ]
    },
    {
      "id": "equisetum-telmateia",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/equisetum-telmateia-1.webp",
        "img/equisetum-telmateia-2.webp"
      ],
      "nombre": "Equisetum telmateia",
      "alternativas": [
        "Cola de caballo mayor",
        "Equiseto mayor"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Pteridofitas",
      "orden": "Equisetaceae",
      "cientifico": "Equisetum telmateia",
      "pistas": [
        "Tallos verdes huecos, articulados y con verticilos de ramillas; parece un pino en miniatura.",
        "Crece en suelos muy húmedos; en primavera saca un tallo pálido acabado en una maza de esporas."
      ],
      "info": [
        "Equisetáceas (Equisetaceae), único género vivo de los equisetofitos.",
        "Tallos estériles verdes, estriados y articulados, con ramillas en verticilos; tallos fértiles parduzcos con estróbilo.",
        "Suelos húmedos y rezumantes, fuentes, taludes y bordes de arroyo; frecuente en la Península.",
        "Pteridofito con dos tipos de tallo; se reproduce por esporas y se extiende por un rizoma profundo.",
        "Otras colas de caballo tienen ramillas más finas y tallos con menos costillas marcadas.",
        "Antiguamente se usaba para pulir metales por su sílice; hoy es ornamental y medicinal."
      ]
    },
    {
      "id": "ophrys-apifera",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/ophrys-apifera-1.webp",
        "img/ophrys-apifera-2.webp"
      ],
      "nombre": "Ophrys apifera",
      "alternativas": [
        "Orquídea abeja",
        "Abejera",
        "Ophrys abeja"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Orchidaceae",
      "cientifico": "Ophrys apifera",
      "pistas": [
        "Planta de flor llamativa cuyo pétalo inferior, aterciopelado y pardo, imita un insecto peludo.",
        "Florece en prados calizos a finales de primavera; se fecunda a sí misma sin ayuda de insectos."
      ],
      "info": [
        "Orquidáceas (Orchidaceae), la familia más diversa de plantas con flor.",
        "Labelo pardo aterciopelado con pelos y manchas que imita una abeja; sépalos rosados; hojas basales lanceoladas.",
        "Prados, claros y matorrales calizos; Península y Baleares, más escasa en el noroeste.",
        "Geófita con dos tubérculos; es autógama: el polinio cae sobre el estigma sin intervención de insectos.",
        "Otras abejeras dependen de insectos y su labelo y época de floración son distintos.",
        "El labelo imita a una hembra de abeja para atraer machos, aunque esta especie ya no los necesita."
      ]
    },
    {
      "id": "narcissus-pseudonarcissus",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/narcissus-pseudonarcissus-1.webp",
        "img/narcissus-pseudonarcissus-2.webp"
      ],
      "nombre": "Narcissus pseudonarcissus",
      "alternativas": [
        "Narciso trompeta",
        "Narciso silvestre",
        "Trompeta de campo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Amaryllidaceae",
      "cientifico": "Narcissus pseudonarcissus",
      "pistas": [
        "Flor de primavera con corona central amarilla y pétalos pálidos, sobre un tallo sin hojas.",
        "Sale de un bulbo en prados húmedos de montaña; toda la planta es venenosa."
      ],
      "info": [
        "Amarilidáceas (Amaryllidaceae), familia de plantas bulbosas.",
        "Flor solitaria con corona en trompeta y tépalos pálidos; hojas lineales y retorcidas; bulbo con túnicas.",
        "Prados, claros y bosques húmedos de montaña; norte peninsular y zonas frescas del interior.",
        "Bulbosa y perenne; florece al principio de la primavera; contiene alcaloides tóxicos como la licorina.",
        "El narciso de los poetas (N. poeticus) tiene corona corta y plana, no en trompeta.",
        "Muy cultivado como ornamental; tóxico para el ganado y confundible con cebollas silvestres."
      ]
    },
    {
      "id": "chondrus-crispus",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/chondrus-crispus-1.webp",
        "img/chondrus-crispus-2.webp"
      ],
      "nombre": "Chondrus crispus",
      "alternativas": [
        "Musgo de Irlanda",
        "Alga carragenina",
        "Chondrus"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Algas rojas",
      "orden": "Gigartinaceae",
      "cientifico": "Chondrus crispus",
      "pistas": [
        "Talo cartilaginoso de charcas de marea, ramificado en abanico, rojizo o amarillento.",
        "Al hervirlo suelta una gelatina que se usa para espesar helados y medicinas."
      ],
      "info": [
        "Gigartináceas (Gigartinaceae), algas rojas de talo cartilaginoso.",
        "Talo aplanado y ramificado dicotómicamente, púrpura rojizo o verdoso si está al sol; extremos curvados.",
        "Charcas y rocas del intermareal atlántico; costas de Galicia, Asturias y Cantabria.",
        "Alga roja con alternancia de generaciones; acumula carragenina en la pared celular.",
        "Otras algas rojas ramificadas son más finas o tienen el talo cilíndrico, no acintado.",
        "Fuente de carragenina, espesante alimentario; en Irlanda se tomaba cocida con leche."
      ]
    },
    {
      "id": "natrix-astreptophora",
      "tipo": "animal",
      "categoria": "Reptiles",
      "imagenes": [
        "img/natrix-astreptophora-1.webp",
        "img/natrix-astreptophora-2.webp"
      ],
      "nombre": "Natrix astreptophora",
      "alternativas": [
        "Culebra de collar",
        "Culebra de collar mediterránea",
        "Natrix natrix",
        "Culebra de agua"
      ],
      "prioridad": "A",
      "comunidades": [
        "Asturias",
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Reptilia",
      "orden": "Colubridae",
      "cientifico": "Natrix astreptophora",
      "pistas": [
        "Serpiente verdosa de ribera, con una banda clara detrás de la cabeza.",
        "Nada y bucea; inofensiva, come anfibios y peces pequeños."
      ],
      "info": [
        "Reptil escamoso de la familia Colubridae; hasta hace poco se incluía en Natrix natrix.",
        "Hasta 1 m; verde olivácea con manchas oscuras y una banda clara a modo de collar detrás de la cabeza.",
        "Península ibérica, sur de Francia y costa del Magreb; ligada a cursos de agua y humedales.",
        "Nada y bucea bien; come anfibios y peces pequeños; no es venenosa.",
        "Antes se consideraba una subespecie de la culebra de collar centroeuropea; hoy es especie propia.",
        "Inofensiva; se defiende fingiéndose muerta y liberando un líquido fétido."
      ]
    },
    {
      "id": "timon-lepidus",
      "tipo": "animal",
      "categoria": "Reptiles",
      "imagenes": [
        "img/timon-lepidus-1.webp",
        "img/timon-lepidus-2.webp"
      ],
      "nombre": "Timon lepidus",
      "alternativas": [
        "Lagarto ocelado",
        "Lacerta lepida",
        "Lagarto ocelado ibérico"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Reptilia",
      "orden": "Lacertidae",
      "cientifico": "Timon lepidus",
      "pistas": [
        "Reptil robusto y verde, con dos filas de manchas azules redondas en los costados.",
        "El mayor de su grupo en Europa; toma el sol en muros y matorrales."
      ],
      "info": [
        "Reptil escamoso de la familia Lacertidae; durante décadas se llamó Lacerta lepida.",
        "Hasta 60-70 cm con la cola; robusto, verde o pardo, con dos franjas de ocelos azules en los costados.",
        "Matorral mediterráneo, encinares y muros de España, Portugal y suroeste de Francia.",
        "Caza insectos, caracoles, pequeños roedores y huevos; hiberna de noviembre a febrero.",
        "El nombre antiguo Lacerta lepida ya no se usa: hoy se clasifica en el género Timon.",
        "Es el lagarto mayor de Europa; especie protegida y vulnerable a la pérdida de matorral."
      ]
    },
    {
      "id": "malpolon-monspessulanus",
      "tipo": "animal",
      "categoria": "Reptiles",
      "imagenes": [
        "img/malpolon-monspessulanus-1.webp"
      ],
      "nombre": "Malpolon monspessulanus",
      "alternativas": [
        "Culebra bastarda",
        "Culebra de Montpellier"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Reptilia",
      "orden": "Psammophiidae",
      "cientifico": "Malpolon monspessulanus",
      "pistas": [
        "Reptil muy largo y oliváceo, con 'cejas' de escamas salientes.",
        "El mayor de Europa; caza lagartos y roedores y no es peligrosa."
      ],
      "info": [
        "Reptil escamoso de la familia Psammophiidae (según GBIF; ITIS aún la incluye en Lamprophiidae); venenosa opistoglifa.",
        "Los machos superan los 2 m; color oliváceo o pardo y escamas supraoculares salientes que forman 'cejas'.",
        "Matorrales secos, cultivos y dunas de la península ibérica, sur de Francia y norte de África.",
        "Caza lagartos, roedores y otras serpientes; inocula el veneno con dientes situados al fondo de la boca.",
        "La culebra de escalera tiene dibujo en escalera y no esas cejas; la de collar es menor y acuática.",
        "Es la serpiente mayor de Europa; no es peligrosa, aunque una mordedura puede dar envenenamiento leve."
      ]
    },
    {
      "id": "vipera-latastei",
      "tipo": "animal",
      "categoria": "Reptiles",
      "imagenes": [
        "img/vipera-latastei-1.webp",
        "img/vipera-latastei-2.webp"
      ],
      "nombre": "Vipera latastei",
      "alternativas": [
        "Víbora hocicuda",
        "Víbora de Lataste",
        "Vipera latasti"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Reptilia",
      "orden": "Viperidae",
      "cientifico": "Vipera latastei",
      "pistas": [
        "Serpiente de cuerpo grueso, hocico levantado y dibujo en zigzag.",
        "Vive en matorrales secos; su mordedura requiere asistencia médica."
      ],
      "info": [
        "Reptil escamoso de la familia Viperidae, la víbora más común en la península ibérica.",
        "Hasta 70 cm; hocico levantado, cuerpo grueso con zigzag dorsal y escamas aquilladas.",
        "Matorrales y bosques secos de casi toda la Península, salvo el extremo norte y los Pirineos; también el Magreb.",
        "Vivípara; caza pequeños roedores y lagartijas al acecho y no es agresiva.",
        "La víbora áspid y la de Seoane tienen el hocico menos levantado; la culebra verdiamarilla no tiene zigzag.",
        "Su veneno es el menos tóxico de las tres víboras españolas, pero su mordedura exige atención médica."
      ]
    },
    {
      "id": "chalcides-striatus",
      "tipo": "animal",
      "categoria": "Reptiles",
      "imagenes": [
        "img/chalcides-striatus-2.webp"
      ],
      "nombre": "Chalcides striatus",
      "alternativas": [
        "Eslizón tridáctilo",
        "Eslizón tridáctilo ibérico"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Reptilia",
      "orden": "Scincidae",
      "cientifico": "Chalcides striatus",
      "pistas": [
        "Reptil de cuerpo cilíndrico y brillante, con patas casi invisibles.",
        "Solo tiene tres dedos; se desliza entre la hierba como si no tuviera patas."
      ],
      "info": [
        "Reptil escamoso de la familia Scincidae, un eslizón de patas diminutas.",
        "Hasta 30 cm con la cola; cuerpo cilíndrico, escamas lisas y brillantes, con líneas oscuras longitudinales.",
        "Praderas, matorral y bordes de bosque de casi toda España y Portugal; también sur de Francia e Italia.",
        "Vivípara; se mueve entre la hierba como una serpiente y come insectos y arañas.",
        "El eslizón ibérico (Chalcides bedriagai) es menor y tiene cinco dedos; este solo tiene tres.",
        "Sus patas cortas son una adaptación a la vida entre la hojarasca; no es una serpiente."
      ]
    },
    {
      "id": "filita",
      "tipo": "roca",
      "categoria": "Rocas",
      "imagenes": [
        "img/filita-1.webp",
        "img/filita-2.webp"
      ],
      "nombre": "Filita",
      "alternativas": [
        "Filitas",
        "Pizarra filítica"
      ],
      "prioridad": "B",
      "comunidades": [
        "Andalucía"
      ],
      "grupo": "metamorfica",
      "pistas": [
        "Roca de grano finísimo con brillo sedoso que se parte en láminas delgadas y onduladas.",
        "Grano finísimo y foliación ondulada: el escalón intermedio antes de los esquistos de grano grueso."
      ],
      "info": [
        "Roca metamórfica, de grado bajo a medio.",
        "Cuarzo y micas finas (sericita, moscovita), con algo de clorita.",
        "Foliación fina y brillo sedoso; grano tan fino que no se ven cristales a simple vista.",
        "Procede de pizarras y arcillas transformadas por presión y temperatura.",
        "Se distingue de la pizarra por el brillo sedoso y de los esquistos por el tamaño de grano, mucho menor.",
        "Piedra de construcción y tejados; abunda en el Macizo Ibérico."
      ]
    },
    {
      "id": "eclogita",
      "tipo": "roca",
      "categoria": "Rocas",
      "imagenes": [
        "img/eclogita-1.webp",
        "img/eclogita-2.webp"
      ],
      "nombre": "Eclogita",
      "alternativas": [
        "Eclogita de granate",
        "Roca de granate y omfacita"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "grupo": "metamorfica",
      "pistas": [
        "Roca verde con granates rojizos, muy densa y sin feldespato visible.",
        "Se forma a gran profundidad, donde la presión es altísima; típica de zonas de subducción."
      ],
      "info": [
        "Roca metamórfica de alta presión.",
        "Granate (almandino) y piroxeno (omfacita), sin feldespato.",
        "Textura granoblástica y masiva; granates rojizos sobre fondo verde.",
        "Se forma en la corteza profunda y en zonas de subducción.",
        "Se distingue de otras rocas verdes con granate por la ausencia de feldespato y su gran densidad.",
        "Uso industrial poco común (árido, balasto o escollera); aparece en Noruega, los Alpes y macizos de alta presión."
      ]
    },
    {
      "id": "turbidita",
      "tipo": "roca",
      "categoria": "Rocas",
      "imagenes": [
        "img/turbidita-2.webp",
        "img/turbidita-3.webp"
      ],
      "nombre": "Turbidita",
      "alternativas": [
        "Secuencia turbidítica",
        "Ritmita turbidítica"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "grupo": "sedimentaria",
      "pistas": [
        "Capas repetidas de arena y lodo, con el grano más grueso abajo y más fino arriba.",
        "Se depositó por avalanchas de sedimento que bajan por el talud marino."
      ],
      "info": [
        "Roca sedimentaria detrítica.",
        "Alternancia de arenisca y lutita en secuencias repetidas.",
        "Gradación: grano grueso abajo y fino arriba en cada capa, con base neta.",
        "Se forma por corrientes de turbidez que bajan por el talud continental.",
        "Se distingue de una serie tranquila de capas por la gradación y la repetición rítmica.",
        "Sin uso; marca la evolución de cuencas marinas profundas."
      ]
    },
    {
      "id": "caliza",
      "tipo": "roca",
      "categoria": "Rocas",
      "imagenes": [
        "img/caliza-1.webp"
      ],
      "nombre": "Caliza",
      "alternativas": [
        "Roca caliza",
        "Caliza fosilífera"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "grupo": "sedimentaria",
      "pistas": [
        "Roca clara que da efervescencia con un ácido y suele llevar fósiles marinos.",
        "Es la roca del karst: se disuelve con el agua y forma cuevas y simas."
      ],
      "info": [
        "Roca sedimentaria carbonatada.",
        "Calcita (CaCO3), con restos fósiles y algo de arcilla.",
        "Textura micrítica o bioclástica; grano fino o con fósiles y oolitos.",
        "Se forma por precipitación química y por acumulación de restos de organismos marinos.",
        "Se distingue de la dolomía en que reacciona con ácido frío; la dolomía lo hace débilmente en frío y con más vigor en caliente, y pulverizarla hace más visible la reacción.",
        "Cemento, construcción y fábrica de cal; forma el karst (Torcal, Picos de Europa)."
      ]
    },
    {
      "id": "lissotriton-helveticus",
      "tipo": "animal",
      "categoria": "Anfibios",
      "imagenes": [
        "img/lissotriton-helveticus-1.webp",
        "img/lissotriton-helveticus-2.webp"
      ],
      "nombre": "Lissotriton helveticus",
      "alternativas": [
        "Tritón palmeado",
        "Tritón de patas palmeadas"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Amphibia",
      "orden": "Caudata",
      "cientifico": "Lissotriton helveticus",
      "pistas": [
        "Anfibio pequeño de cola aplanada; en primavera el macho muestra una membrana entre los dedos traseros.",
        "Vive en charcas y fuentes frías del norte; de día se esconde bajo hojas y piedras."
      ],
      "info": [
        "Anfibio urodelo de la familia Salamandridae.",
        "Unos 8-9 cm; dorso pardo con manchas oscuras, vientre claro y, en celo, membrana palmeada y cresta baja en el macho.",
        "Charcas, abrevaderos y cursos lentos con vegetación, en la mitad norte de la Península y Europa occidental.",
        "Acuático en primavera y terrestre el resto del año; come insectos, larvas y pequeños crustáceos.",
        "El tritón jaspeado (Triturus marmoratus) es mayor, verde con manchas y tiene cresta alta; el palmeado es más pequeño y pardo.",
        "Prefiere masas de agua sin peces; no es un indicador fiable de agua limpia y sus descensos son locales, por pérdida de puntos de agua y contaminación."
      ]
    },
    {
      "id": "pelophylax-ridibundus",
      "tipo": "animal",
      "categoria": "Anfibios",
      "imagenes": [
        "img/pelophylax-ridibundus-1.webp",
        "img/pelophylax-ridibundus-2.webp"
      ],
      "nombre": "Pelophylax ridibundus",
      "alternativas": [
        "Rana verde común",
        "Rana verde centroeuropea"
      ],
      "prioridad": "B",
      "comunidades": [
        "Asturias"
      ],
      "reino": "Animalia",
      "grupo": "Amphibia",
      "orden": "Anura",
      "cientifico": "Pelophylax ridibundus",
      "pistas": [
        "Anfibio de piel moteada y dos pliegues claros a lo largo del dorso; salta al agua al oír pasos.",
        "Es el mayor anuro de Europa; croa con fuerza en aguas permanentes y come insectos y peces pequeños."
      ],
      "info": [
        "Anfibio anuro de la familia Ranidae.",
        "Hasta 15 cm; color verde con manchas negras, pliegues dorsolaterales marcados y tímpano visible.",
        "Aguas permanentes con vegetación: ríos lentos, embalses, charcas y acequias.",
        "Muy acuática, se sumerge al menor ruido; se alimenta de invertebrados, peces pequeños y otros anfibios.",
        "En la Península la especie autóctona de este grupo es Pelophylax perezi, muy parecida; P. ridibundus se cita como introducida.",
        "Su croar fuerte y repetido domina las noches de primavera y verano."
      ]
    },
    {
      "id": "coronella-girondica",
      "tipo": "animal",
      "categoria": "Reptiles",
      "imagenes": [
        "img/coronella-girondica-1.webp",
        "img/coronella-girondica-2.webp"
      ],
      "nombre": "Coronella girondica",
      "alternativas": [
        "Culebra lisa meridional",
        "Culebra de Gironda"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Reptilia",
      "orden": "Squamata",
      "cientifico": "Coronella girondica",
      "pistas": [
        "Serpiente pequeña de escamas brillantes y tacto pulido, parda con manchas oscuras y vientre ajedrezado.",
        "No es venenosa; caza lagartijas y crías de ratón al atardecer entre matorrales secos."
      ],
      "info": [
        "Reptil escamoso de la familia Colubridae.",
        "Unos 60-80 cm; dorso pardo o grisáceo con manchas y bandas oscuras, escamas lisas y vientre con manchas en damero.",
        "Matorrales secos, pinares, roquedos y muros del sur, este y centro de la Península y del norte de África.",
        "Crepuscular y discreta; se alimenta sobre todo de lagartijas y pequeñas crías de roedores.",
        "La culebra lisa europea (Coronella austriaca) vive más al norte y tiene un dibujo dorsal distinto.",
        "Es inofensiva: al sentirse amenazada se enrosca y esconde la cabeza en lugar de atacar."
      ]
    },
    {
      "id": "hemorrhois-hippocrepis",
      "tipo": "animal",
      "categoria": "Reptiles",
      "imagenes": [
        "img/hemorrhois-hippocrepis-1.webp",
        "img/hemorrhois-hippocrepis-2.webp"
      ],
      "nombre": "Hemorrhois hippocrepis",
      "alternativas": [
        "Culebra de herradura",
        "Culebra herradura"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Reptilia",
      "orden": "Squamata",
      "cientifico": "Hemorrhois hippocrepis",
      "pistas": [
        "Serpiente grande y rápida, parda amarillenta con manchas oscuras redondeadas repartidas por el dorso.",
        "Trepa bien y nada; inofensiva, come roedores y aves en matorrales y ruinas del sur."
      ],
      "info": [
        "Reptil escamoso de la familia Colubridae.",
        "Hasta 1,85 m; dorso pardo amarillento con manchas oscuras subcirculares y una marca de herradura en la cabeza y la nuca.",
        "Matorral mediterráneo, cultivos, ruinas y muros del sur y este de la Península, Baleares y norte de África.",
        "Diurna y muy ágil: trepa a arbustos, nada y persigue roedores, aves y lagartos.",
        "La culebra de escalera tiene dos líneas longitudinales claras y no esas manchas redondeadas.",
        "Es inofensiva para las personas, aunque su dibujo recuerda al de las víboras y asusta."
      ]
    },
    {
      "id": "actitis-hypoleucos",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/actitis-hypoleucos-1.webp",
        "img/actitis-hypoleucos-2.webp"
      ],
      "nombre": "Actitis hypoleucos",
      "alternativas": [
        "Andarríos chico",
        "Andarrios chico"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Charadriiformes",
      "cientifico": "Actitis hypoleucos",
      "pistas": [
        "Ave de ribera pequeña, parda por arriba y blanca por abajo, que balancea la cola sin parar.",
        "Vuela rasa sobre el agua con las alas rígidas; come insectos en orillas de ríos y embalses."
      ],
      "info": [
        "Ave del orden Charadriiformes, familia Scolopacidae.",
        "18-20 cm; dorso pardo grisáceo, vientre blanco y lados del pecho manchados; cola larga que mueve arriba y abajo.",
        "Orillas de ríos, embalses, lagunas y costas; cría de forma dispersa en la Península, sobre todo en el norte, e inverna aquí y en África.",
        "Se alimenta de insectos, larvas y pequeños invertebrados que picotea en el barro y entre las piedras.",
        "El andarríos grande es mayor, más oscuro y tiene una lista blanca en el ala.",
        "Es un migrador transahariano que recorre miles de kilómetros cada año."
      ]
    },
    {
      "id": "caprimulgus-europaeus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/caprimulgus-europaeus-1.webp",
        "img/caprimulgus-europaeus-2.webp"
      ],
      "nombre": "Caprimulgus europaeus",
      "alternativas": [
        "Chotacabras europeo",
        "Chotacabras gris"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Caprimulgiformes",
      "cientifico": "Caprimulgus europaeus",
      "pistas": [
        "Ave nocturna de plumaje que imita la corteza, ojos enormes y boca muy ancha; se posa en el suelo o en ramas.",
        "Caza insectos al vuelo al anochecer, canta un zumbido continuo y pasa el invierno en África."
      ],
      "info": [
        "Ave del orden Caprimulgiformes, familia Caprimulgidae.",
        "26-28 cm; plumaje críptico pardo grisáceo con finas barras, pico muy corto y ancho y, solo en el macho, manchas blancas en alas y cola.",
        "Pinares, brezales, dehesas y claros de bosque; cría en Europa y pasa el invierno al sur del Sahara.",
        "Insectívora aérea: caza polillas y escarabajos al vuelo al anochecer y al amanecer.",
        "El chotacabras cuellirrojo tiene un collar rojizo y alas más redondeadas.",
        "Se posa a lo largo de las ramas y su canto parece el motor lejano de una moto."
      ]
    },
    {
      "id": "scolopax-rusticola",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/scolopax-rusticola-1.webp",
        "img/scolopax-rusticola-2.webp"
      ],
      "nombre": "Scolopax rusticola",
      "alternativas": [
        "Becada",
        "Chocha perdiz"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Charadriiformes",
      "cientifico": "Scolopax rusticola",
      "pistas": [
        "Ave rechoncha de bosque, con pico largo y recto y plumaje pardo rojizo que la esconde entre las hojas.",
        "Sale al atardecer a sondear el suelo blando en busca de gusanos; vuela en zigzag entre los árboles."
      ],
      "info": [
        "Ave del orden Charadriiformes, familia Scolopacidae.",
        "Unos 35 cm; cuerpo robusto, pico largo y recto, ojos muy laterales y plumaje críptico pardo rojizo con barras.",
        "Bosques húmedos con sotobosque y suelos blandos; cría en el norte de Europa y en invierno llega a la Península.",
        "Crepuscular y solitaria: sondea el suelo con el pico flexible en busca de lombrices e insectos.",
        "La agachadiza común es menor, vive en marismas y tiene listas claras en el dorso.",
        "Su vuelo en zigzag y su camuflaje la hacen difícil de ver; es muy apreciada por la caza."
      ]
    },
    {
      "id": "accipiter-gentilis",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/accipiter-gentilis-1.webp",
        "img/accipiter-gentilis-2.webp"
      ],
      "nombre": "Astur gentilis",
      "alternativas": [
        "Azor",
        "Azor común",
        "Accipiter gentilis"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Accipitriformes",
      "cientifico": "Astur gentilis",
      "pistas": [
        "Rapaz de alas cortas y redondeadas y cola larga, con ceja clara y ojos amarillos.",
        "Caza al acecho entre los árboles, lanzándose por sorpresa sobre aves y conejos."
      ],
      "info": [
        "Ave del orden Accipitriformes, familia Accipitridae.",
        "La hembra mide hasta 60 cm y el macho bastante menos; alas cortas y redondeadas, cola larga y ceja blanca marcada.",
        "Bosques, campiñas arboladas y sierras de Europa y Asia templadas; el azor de Norteamérica es hoy otra especie (Astur atricapillus).",
        "Caza por sorpresa entre la vegetación; come aves, conejos y ardillas y defiende un territorio amplio.",
        "El gavilán es menor, con patas más finas y vuelo más ligero.",
        "Presenta dimorfismo inverso: la hembra es bastante mayor que el macho."
      ]
    },
    {
      "id": "branta-leucopsis",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/branta-leucopsis-1.webp",
        "img/branta-leucopsis-2.webp"
      ],
      "nombre": "Branta leucopsis",
      "alternativas": [
        "Barnacla cariblanca",
        "Ganso cariblanco"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Anseriformes",
      "cientifico": "Branta leucopsis",
      "pistas": [
        "Ave acuática pequeña con la cara blanca y el cuello negro, que en invierno llega del Ártico.",
        "Come hierba en prados y marismas y vuela en bandadas en forma de uve."
      ],
      "info": [
        "Ave del orden Anseriformes, familia Anatidae.",
        "Unos 60-70 cm; cara y frente blancas, cuello y pecho negros, dorso gris y vientre blanco.",
        "Cría en el Ártico (Groenlandia, Svalbard y Siberia) e inverna en costas y prados del norte de Europa.",
        "Herbívora: pasta en prados y marismas; muy gregaria, forma bandadas ruidosas.",
        "La barnacla carinegra tiene la cara y el cuello negros y una mancha blanca en el flanco.",
        "En la Península es una rareza; su llegada se sigue con interés por los observadores de aves."
      ]
    },
    {
      "id": "chroicocephalus-ridibundus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/chroicocephalus-ridibundus-1.webp",
        "img/chroicocephalus-ridibundus-2.webp"
      ],
      "nombre": "Chroicocephalus ridibundus",
      "alternativas": [
        "Gaviota reidora",
        "Gaviota común"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Charadriiformes",
      "cientifico": "Chroicocephalus ridibundus",
      "pistas": [
        "Ave marina de río y humedal, con capucha marrón oscura en verano y pico y patas rojos.",
        "Oportunista: sigue los arados y rebusca en basureros; cría en colonias ruidosas."
      ],
      "info": [
        "Ave del orden Charadriiformes, familia Laridae.",
        "34-37 cm; capucha marrón oscura en verano (blanca en invierno), pico y patas rojos, alas grises con borde blanco.",
        "Humedales, ríos, puertos y ciudades de Europa y Asia; en Iberia es común en invierno.",
        "Omnívora y oportunista: come insectos, gusanos, peces muertos y restos; nidifica en colonias.",
        "La gaviota cabecinegra tiene capucha negra y el pico más fino y oscuro.",
        "Sigue los arados y las cosechadoras para atrapar gusanos que quedan al descubierto."
      ]
    },
    {
      "id": "coccothraustes-coccothraustes",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/coccothraustes-coccothraustes-1.webp",
        "img/coccothraustes-coccothraustes-2.webp"
      ],
      "nombre": "Coccothraustes coccothraustes",
      "alternativas": [
        "Picogordo",
        "Picogordo común"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Passeriformes",
      "cientifico": "Coccothraustes coccothraustes",
      "pistas": [
        "Pájaro robusto de bosque, pardo anaranjado, con un pico muy grueso y cónico.",
        "Rompe con el pico los huesos de cerezas y aceitunas; en invierno va en pequeños grupos."
      ],
      "info": [
        "Ave del orden Passeriformes, familia Fringillidae.",
        "17-18 cm; cuerpo rechoncho, cabeza grande, pico muy grueso y oscuro, plumaje pardo anaranjado y panel blanco en el ala.",
        "Bosques caducifolios, frutales y parques de Europa y Asia templadas.",
        "Se alimenta de semillas y huesos de frutos que parte con el pico; en invierno se reúne en pequeños bandos.",
        "El verderón común es más pequeño, verde y con el pico menos robusto.",
        "Su pico ejerce una presión enorme, capaz de abrir huesos de cereza y de oliva."
      ]
    },
    {
      "id": "erithacus-rubecula",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/erithacus-rubecula-1.webp",
        "img/erithacus-rubecula-2.webp"
      ],
      "nombre": "Erithacus rubecula",
      "alternativas": [
        "Petirrojo europeo",
        "Petirrojo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Passeriformes",
      "cientifico": "Erithacus rubecula",
      "pistas": [
        "Pájaro pequeño de pecho y cara naranjas, dorso pardo y ojos negros grandes.",
        "Muy territorial y confiado; canta casi todo el año desde ramas bajas y matorrales."
      ],
      "info": [
        "Ave del orden Passeriformes, familia Muscicapidae.",
        "12-14 cm; cara y pecho anaranjados, dorso pardo oliváceo, vientre blanco y ojos negros y redondos.",
        "Bosques, setos, jardines y parques de Europa; en Iberia es común en invierno y en el norte todo el año.",
        "Insectívoro y muy activo: busca insectos, arañas y frutos en el suelo y entre la hojarasca.",
        "El ruiseñor es pardo, sin naranja en el pecho, y mayor.",
        "Canta en invierno, cuando casi ningún otro pájaro lo hace, y se acerca mucho a las personas que remueven la tierra."
      ]
    },
    {
      "id": "morus-bassanus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/morus-bassanus-1.webp",
        "img/morus-bassanus-2.webp"
      ],
      "nombre": "Morus bassanus",
      "alternativas": [
        "Alcatraz atlántico",
        "Alcatraz común"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Suliformes",
      "cientifico": "Morus bassanus",
      "pistas": [
        "Ave marina grande y blanca con las puntas de las alas negras y la cabeza amarillenta.",
        "Se lanza en picado desde gran altura para atrapar peces; cría en acantilados del norte."
      ],
      "info": [
        "Ave del orden Suliformes, familia Sulidae.",
        "90-100 cm y hasta 1,8 m de envergadura; blanca con puntas de alas negras, cabeza amarillenta y pico azulado.",
        "Mar abierto del Atlántico norte; cría en acantilados de Escocia, Irlanda, Islandia y Canadá, y en España solo se ve de paso o invernando.",
        "Pescadora: se zambulle en picado desde 20-30 m y persigue peces bajo el agua.",
        "El cormorán es negro y nada en superficie; la gaviota no se zambulle en picado desde tanta altura.",
        "Alcanza unos 100 km/h al entrar en el agua y puede bucear hasta decenas de metros."
      ]
    },
    {
      "id": "regulus-ignicapilla",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/regulus-ignicapilla-1.webp",
        "img/regulus-ignicapilla-2.webp"
      ],
      "nombre": "Regulus ignicapilla",
      "alternativas": [
        "Reyezuelo listado",
        "Reyezuelo de cabeza rayada"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Passeriformes",
      "cientifico": "Regulus ignicapilla",
      "pistas": [
        "Pájaro minúsculo verde oliva con ceja blanca; el macho luce cresta naranja orlada de negro.",
        "Se mueve sin parar entre las ramas altas de los pinos, comiendo insectos y arañas."
      ],
      "info": [
        "Ave del orden Passeriformes, familia Regulidae.",
        "Unos 9 cm; verde oliva por arriba, blanco por abajo, lista superciliar blanca y cresta naranja con borde negro en el macho (amarilla en la hembra).",
        "Pinares y bosques de coníferas y mixtos del sur de Europa y norte de África.",
        "Insectívoro muy activo: recorre las ramas y captura insectos y arañas, a menudo en vuelo corto.",
        "El reyezuelo sencillo tiene la cresta amarilla y la ceja menos marcada.",
        "Es uno de los pájaros más pequeños de Europa, con apenas 5-7 gramos de peso."
      ]
    },
    {
      "id": "jupiter",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/jupiter-1.webp",
        "img/jupiter-2.webp"
      ],
      "nombre": "Júpiter",
      "alternativas": [
        "Jupiter",
        "Planeta Júpiter"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "El mayor del sistema solar; franjas de nubes y una gran tormenta rojiza en su cara.",
        "Gira tan rápido que un día dura diez horas y tiene decenas de lunas heladas."
      ],
      "info": [
        "Planeta gigante gaseoso, el mayor del sistema solar.",
        "A unos 778 millones de km del Sol; 143.000 km de diámetro, once veces la Tierra.",
        "Bandas claras y oscuras paralelas al ecuador y la Gran Mancha Roja, un anticiclón.",
        "Es gaseoso y con muchas lunas; Saturno es algo menor y tiene anillos helados.",
        "Se formó de gas y hielo hace 4.600 millones de años; rota en unas diez horas.",
        "La Gran Mancha Roja es una tormenta mayor que la Tierra, activa desde hace siglos."
      ]
    },
    {
      "id": "saturno",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/saturno-1.webp"
      ],
      "nombre": "Saturno",
      "alternativas": [
        "Planeta Saturno"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Gigante pálido rodeado por anillos finos, visibles con un telescopio pequeño.",
        "Es menos denso que el agua y su luna mayor, Titán, tiene atmósfera densa."
      ],
      "info": [
        "Planeta gigante gaseoso con el sistema de anillos más llamativo.",
        "A unos 1.430 millones de km del Sol; 120.500 km de diámetro sin los anillos.",
        "Disco pálido y amarillento rodeado por anillos finos y concéntricos.",
        "Júpiter es mayor y no tiene anillos tan visibles; Urano los tiene oscuros y delgados.",
        "Los anillos son hielo y polvo de lunas rotas, y se van oscureciendo con el tiempo.",
        "Sus anillos se ven desde la Tierra con un telescopio modesto; de canto casi desaparecen."
      ]
    },
    {
      "id": "marte",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/marte-1.webp"
      ],
      "nombre": "Marte",
      "alternativas": [
        "Planeta Marte",
        "Planeta rojo"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Suelo rojizo con piedras y polvo; el color viene del óxido de hierro.",
        "Tuvo ríos y lagos; hoy es frío y seco y guarda el mayor volcán conocido."
      ],
      "info": [
        "Planeta rocoso, el cuarto desde el Sol.",
        "A unos 228 millones de km del Sol; 6.800 km de diámetro y gravedad de un tercio.",
        "Suelo rojizo con piedras, dunas y cielo rosado; grandes volcanes y cañones.",
        "La Tierra tiene atmósfera densa y agua líquida; Marte, aire tenue y hielo.",
        "Se formó como los demás rocosos; perdió su atmósfera y hoy es frío y seco.",
        "El óxido de hierro le da el color; el monte Olimpo es el mayor volcán conocido."
      ]
    },
    {
      "id": "meteorito",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/meteorito-1.webp",
        "img/meteorito-2.webp"
      ],
      "nombre": "Meteorito",
      "alternativas": [
        "Meteorito rocoso",
        "Condrita"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Trozo de roca del espacio que cae y llega al suelo; a veces deja un cráter.",
        "Su corteza oscura y sus hoyos delatan el calor del choque con la atmósfera."
      ],
      "info": [
        "Fragmento de roca o de hierro del espacio que alcanza la superficie terrestre.",
        "Restos de asteroides, de la Luna o de Marte; van de micrometeoritos (10 μm-2 mm) a fragmentos de metros.",
        "Corteza de fusión oscura, hoyos en la superficie y aspecto pétreo o metálico.",
        "El meteoroide es la roca en el espacio; el meteoro es el trazo luminoso al entrar.",
        "Chocan a gran velocidad, se calientan y se fragmentan; los mayores dejan cráter.",
        "Se analizan para datar el sistema solar; algunos guardan agua y materia orgánica."
      ]
    },
    {
      "id": "tektita",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/tektita-1.webp",
        "img/tektita-2.webp"
      ],
      "nombre": "Tektita",
      "alternativas": [
        "Indochinita",
        "Moldavita"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Pieza de vidrio negro nacida al fundirse el suelo en un gran choque cósmico.",
        "Se talla como un vidrio volcánico, pero su origen no es un volcán sino un impacto."
      ],
      "info": [
        "Vidrio natural formado por el impacto de un gran asteroide.",
        "De pocos centímetros; las asiáticas tienen entre 700.000 y 800.000 años.",
        "Piezas negras, redondeadas o alargadas, con hoyos y superficie lisa.",
        "El vidrio volcánico no viene de un impacto y suele ser más brillante y ligero.",
        "Se forma al fundirse y salpicar la roca del suelo durante el choque.",
        "Las moldavitas de Bohemia son verdes y se usan en joyería."
      ]
    },
    {
      "id": "bloque-erratico",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/bloque-erratico-1.webp",
        "img/bloque-erratico-2.webp"
      ],
      "nombre": "Bloque errático",
      "alternativas": [
        "Piedra errática"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "pistas": [
        "Roca enorme y aislada que descansa sobre un terreno que no es el suyo.",
        "La dejó un glaciar al fundirse el hielo; viajó kilómetros sobre la lengua de hielo."
      ],
      "info": [
        "Forma del relieve glacial: bloque errático.",
        "El hielo arranca la roca, la transporta y la abandona al fundirse el glaciar.",
        "Bloque grande y aislado, de un tipo de roca distinto al suelo que lo rodea.",
        "No es una piedra caballera: esa se apoya en equilibrio sobre roca del mismo sitio.",
        "Ejemplos en el Pirineo y en la Cordillera Cantábrica, junto a antiguos glaciares.",
        "Prueba que allí hubo hielo; su composición indica de qué montaña vino."
      ]
    },
    {
      "id": "chimeneas-de-hadas",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/chimeneas-de-hadas-1.webp",
        "img/chimeneas-de-hadas-2.webp"
      ],
      "nombre": "Chimeneas de hadas",
      "alternativas": [
        "Hoodoo",
        "Cheminée de fée",
        "Chimenea de tierra"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Columnas de roca blanda coronadas por un bloque duro que las protege.",
        "La lluvia excava la base y el sombrero defiende la punta; quedan agujas altas."
      ],
      "info": [
        "Forma de erosión: chimeneas de hadas (hoodoos).",
        "La lluvia y el viento excavan la roca blanda bajo un bloque duro que hace de sombrero.",
        "Columnas o agujas de roca con un bloque más resistente en la punta.",
        "El lapiaz son surcos en la roca; aquí quedan columnas aisladas con capucha.",
        "Ejemplos en la Ciudad Encantada (Cuenca) y en el Desierto de las Bardenas.",
        "El sombrero protege del golpe del agua; cuando cae, la columna se destruye rápido."
      ]
    },
    {
      "id": "morrena",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/morrena-2.webp"
      ],
      "nombre": "Morrena",
      "alternativas": [
        "Morrena lateral",
        "Morrena terminal",
        "Morrena de fondo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Loma alargada de piedras y barro que deja un glaciar al retirarse.",
        "Marca hasta dónde llegó el hielo; sus cantos están sueltos y sin orden."
      ],
      "info": [
        "Depósito glacial: morrena.",
        "El glaciar empuja y arrastra piedras y barro que deja al retirarse.",
        "Loma alargada y curva de cantos sueltos, sin estratificar.",
        "El till es el material; la morrena es la forma que toma al depositarse.",
        "Ejemplos en el Pirineo (Ordesa), en los Picos de Europa y en los lagos de Sanabria.",
        "Su posición marca el frente del hielo y ayuda a reconstruir glaciares antiguos."
      ]
    },
    {
      "id": "tafoni",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/tafoni-1.webp",
        "img/tafoni-2.webp"
      ],
      "nombre": "Tafoni",
      "alternativas": [
        "Tafone",
        "Alveolos de meteorización",
        "Alveolo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "pistas": [
        "Cuevas redondeadas y alineadas que dejan la roca como un panal.",
        "La sal cristaliza dentro de la piedra y la desmenuza; el viento barre los huecos."
      ],
      "info": [
        "Meteorización: tafoni (alveolos).",
        "La sal cristaliza dentro de la roca y la desmenuza; el viento limpia los huecos.",
        "Cavidades redondeadas y alineadas que dejan la roca con aspecto de panal.",
        "El lapiaz se forma por disolución de la caliza; aquí la roca es granítica y salada.",
        "Ejemplos en las costas graníticas de Galicia y en los berrocales de Guadarrama.",
        "Indican ambientes costeros o desérticos con sales; delatan humedad y viento."
      ]
    },
    {
      "id": "pliegue-anticlinal",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/pliegue-anticlinal-1.webp"
      ],
      "nombre": "Pliegue anticlinal",
      "alternativas": [
        "Anticlinal"
      ],
      "prioridad": "C",
      "comunidades": [
        "La Rioja"
      ],
      "pistas": [
        "Los estratos, antes planos, se doblan en arco hacia arriba.",
        "En su núcleo aflora lo más antiguo; las capas se inclinan alejándose del eje."
      ],
      "info": [
        "Estructura tectónica: pliegue anticlinal.",
        "La compresión lateral dobla los estratos sin romperlos (deformación dúctil).",
        "Estratos en arco hacia arriba; en el núcleo, los más antiguos; los flancos buzan fuera.",
        "En el sinclinal el arco es cóncavo y el núcleo es el más moderno.",
        "Ejemplos en el Pirineo, la Cordillera Cantábrica y el Prebético.",
        "Guía la búsqueda de petróleo y gas: se acumulan en la cresta del pliegue."
      ]
    },
    {
      "id": "discordancia",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/discordancia-1.webp",
        "img/discordancia-2.webp"
      ],
      "nombre": "Discordancia angular",
      "alternativas": [
        "Discordancia",
        "Unconformity",
        "Discordancia erosiva"
      ],
      "prioridad": "C",
      "comunidades": [
        "Navarra"
      ],
      "pistas": [
        "Capas inclinadas cortadas en plano y cubiertas por otras horizontales encima.",
        "Delata un tiempo sin sedimento: lo de abajo se plegó, se erosionó y luego se cubrió."
      ],
      "info": [
        "Estructura sedimentaria: discordancia angular.",
        "Unos estratos se pliegan y se erosionan; después se depositan otros encima.",
        "Capas inclinadas cortadas por una superficie plana y cubiertas por capas horizontales.",
        "En la paraconformidad las capas son paralelas; aquí el corte en ángulo es evidente.",
        "Ejemplos en los acantilados de Zumaia y en el Sistema Ibérico.",
        "Cada discordancia es un trozo de historia que falta: erosión sin registro."
      ]
    },
    {
      "id": "ostrea",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/ostrea-1.webp",
        "img/ostrea-2.webp"
      ],
      "nombre": "Ostrea",
      "alternativas": [
        "Ostra",
        "Ostra fósil",
        "Ostreidae"
      ],
      "prioridad": "B",
      "comunidades": [
        "Andalucía"
      ],
      "pistas": [
        "Concha gruesa y rugosa con láminas en capas, una valva encajada en la otra.",
        "Vive pegada a las rocas en bancos de agua salada; en el plato es un manjar."
      ],
      "info": [
        "Bivalvo marino: orden Ostreida, familia Ostreidae.",
        "Del Jurásico a la actualidad; muy abundante en yacimientos del Neógeno.",
        "Valvas gruesas e irregulares, con láminas concéntricas; una suele estar pegada al sustrato.",
        "La Gryphaea fósil tiene la valva inferior muy arqueada en gancho; aquí es plana.",
        "Vivía en bancos sobre fondos someros, fijada a conchas o a rocas.",
        "Fósil frecuente en el Neógeno mediterráneo y especie comestible muy apreciada."
      ]
    },
    {
      "id": "calceola-sandalina",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/calceola-sandalina-1.webp"
      ],
      "nombre": "Calceola sandalina",
      "alternativas": [
        "Calceola"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Fósil con forma de zueco, con una tapadera que cerraba su cavidad.",
        "Vivió en mares cálidos del Devónico; es típico de los yacimientos del Eifel."
      ],
      "info": [
        "Coral rugoso: Cnidaria, Anthozoa, orden Rugosa.",
        "Devónico, hace unos 390 millones de años.",
        "Corallito triangular y aplanado, con un opérculo que cerraba la cavidad.",
        "Ningún otro coral de su grupo lleva tapa; los demás cuernos de coral no la tienen.",
        "Vivía en mares cálidos y someros, sobre fondos de arena y fango.",
        "Fósil guía del Devónico; yacimientos clásicos en el Eifel y en el Atlas marroquí."
      ]
    },
    {
      "id": "diceras-bubalinum",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/diceras-bubalinum-1.webp"
      ],
      "nombre": "Diceras",
      "alternativas": [
        "Diceras arietinum",
        "Rudista"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Concha de dos valvas gruesas y retorcidas, como cuernos enroscados.",
        "Formaba arrecifes en mares cálidos del Jurásico junto a otros bivalvos gigantes."
      ],
      "info": [
        "Bivalvo rudista: Mollusca, Bivalvia, grupo de los rudistas.",
        "Jurásico superior, hace unos 150 millones de años.",
        "Dos valvas gruesas y arrolladas en espiral, con aspecto de cuerno retorcido.",
        "Los rudistas con forma de cono (Hippurites) no se enroscan; aquí la concha gira.",
        "Formaba arrecifes en mares cálidos y someros del Tethys.",
        "Fósil característico del Jurásico marino; abunda en los Alpes y en el Atlas."
      ]
    },
    {
      "id": "didymograptus-murchisoni",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/didymograptus-murchisoni-1.webp"
      ],
      "nombre": "Didymograptus murchisoni",
      "alternativas": [
        "Didymograptus"
      ],
      "prioridad": "B",
      "comunidades": [
        "Andalucía"
      ],
      "pistas": [
        "Dos varillas finas en forma de Y sobre pizarra oscura, resto de una colonia flotante.",
        "Sirve para datar pizarras del Ordovícico; vivía en el plancton marino."
      ],
      "info": [
        "Graptolito: hemicordado planctónico del orden Graptoloidea.",
        "Ordovícico, hace unos 470 millones de años.",
        "Dos ramas finas y alargadas en forma de Y, conservadas sobre pizarra oscura.",
        "Otros graptolitos tienen una sola rama o dientes de sierra; este se abre en dos brazos.",
        "Flotaba en el plancton de mares abiertos y sus colonias caían al fondo.",
        "Fósil guía del Ordovícico; permite datar pizarras sin otros restos."
      ]
    },
    {
      "id": "estromatolitos",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/estromatolitos-1.webp",
        "img/estromatolitos-2.webp"
      ],
      "nombre": "Estromatolitos",
      "alternativas": [
        "Estromatolito",
        "Stromatolite"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Láminas finas y onduladas apiladas, como coliflores de piedra de hace miles de millones de años.",
        "Las construyeron cianobacterias en aguas someras; están entre los fósiles más antiguos."
      ],
      "info": [
        "Fósil: estromatolito, estructura construida por cianobacterias.",
        "Arcaico a la actualidad; los de Australia superan los 3.400 millones de años.",
        "Láminas finas, cóncavas y apiladas en domos o columnas.",
        "El oncolito forma capas concéntricas esféricas; aquí las láminas son planas y onduladas.",
        "Crecían en aguas someras, donde la bacteria atrapaba granos de sedimento.",
        "Son la prueba más antigua de vida en la Tierra; hoy se forman en Australia y Brasil."
      ]
    },
    {
      "id": "conos-y-bastones",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/conos-y-bastones-1.webp",
        "img/conos-y-bastones-2.webp"
      ],
      "nombre": "Conos y bastones de la retina",
      "alternativas": [
        "Fotorreceptores",
        "Retina neurosensorial",
        "Segmentos externos de los fotorreceptores"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Tejido nervioso",
      "orden": "Retina",
      "pistas": [
        "En la pared posterior del globo ocular: células alargadas en empalizada y el extremo cargado de discos.",
        "Las más numerosas trabajan con poca luz y su extremo es cilíndrico; las otras, más cortas, distinguen colores."
      ],
      "info": [
        "Retina neurosensorial: capa de fotorreceptores del ojo.",
        "Corte teñido con hematoxilina-eosina; aumento alto, sin cifra exacta confirmada en la microfotografía.",
        "Segmentos externos alargados y apretados como una empalizada, con discos de membrana: en los bastones están separados de la membrana celular y en los conos son pliegues unidos a ella; núcleos en varias capas por encima.",
        "Los conos son más cortos y de punta cónica, y responden al color con luz intensa; los bastones son más numerosos y alargan su segmento externo cilíndrico para ver con poca luz.",
        "Fotorrecepción: convierten la luz en una señal nerviosa que sale por el nervio óptico.",
        "En la retina, junto al epitelio pigmentario de la pared posterior del globo ocular."
      ]
    },
    {
      "id": "celula-de-purkinje",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/celula-de-purkinje-1.webp",
        "img/celula-de-purkinje-2.webp"
      ],
      "nombre": "Célula de Purkinje",
      "alternativas": [
        "Neurona de Purkinje",
        "Purkinje"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Tejido nervioso",
      "orden": "Cerebelo",
      "pistas": [
        "Soma grande y en pera, con un abanico de ramas en un plano, como un árbol podado.",
        "Una hilera de somas entre dos capas de un órgano que coordina el equilibrio y el movimiento."
      ],
      "info": [
        "Neurona de la corteza del cerebelo, con soma grande y árbol dendrítico plano y muy ramificado.",
        "Una foto es una tinción argéntica, que revela el árbol dendrítico; la otra, un corte teñido con azul de luxol y violeta de cresilo, en el que destacan sobre todo los somas; 400x según la fuente.",
        "Soma voluminoso en pera en la hilera media de la corteza; dendritas que suben a la capa molecular y axón que baja a la granular.",
        "Las células granulares son pequeñas y muy numerosas; las neuronas de la corteza cerebral no tienen el árbol dendrítico tan plano y en abanico.",
        "Es la única salida de la corteza cerebelosa: integra las señales y las envía a los núcleos profundos para coordinar el movimiento.",
        "En la corteza del cerebelo, en una hilera entre la capa molecular y la granular."
      ]
    },
    {
      "id": "tubo-seminifero",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/tubo-seminifero-1.webp",
        "img/tubo-seminifero-2.webp"
      ],
      "nombre": "Tubo seminífero",
      "alternativas": [
        "Túbulo seminífero",
        "Sección de testículo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Tejido epitelial",
      "orden": "Espermatogénesis",
      "pistas": [
        "Cortes redondos u ovalados con una luz en el centro y muchas capas de células en su pared.",
        "En su pared maduran células que acaban con cola; entre uno y otro hay tejido que fabrica hormonas masculinas."
      ],
      "info": [
        "Túbulo del testículo tapizado por el epitelio seminífero.",
        "Hematoxilina-eosina; aumento bajo o medio, de 100 a 200x.",
        "Contorno redondeado con luz central; varias capas de células desde la basal hasta espermátidas y espermatozoides en la luz; células de Sertoli intercaladas.",
        "El conducto del epidídimo tiene un contorno irregular y estereocilios; el ovario muestra folículos, no túbulos.",
        "Produce espermatozoides de forma continua; las células de Leydig del intersticio fabrican testosterona.",
        "En los lobulillos del testículo."
      ]
    },
    {
      "id": "tejido-cartilaginoso",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/tejido-cartilaginoso-1.webp",
        "img/tejido-cartilaginoso-2.webp"
      ],
      "nombre": "Tejido cartilaginoso hialino",
      "alternativas": [
        "Cartílago hialino",
        "Tejido cartilaginoso"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Tejido conectivo",
      "orden": "Cartílago",
      "pistas": [
        "Matriz lisa y uniforme con células metidas en huecos, muchas veces en parejas o en grupos.",
        "Recubre las superficies articulares y da forma a la tráquea; no tiene vasos ni nervios propios."
      ],
      "info": [
        "Tejido conectivo de sostén: cartílago hialino.",
        "Hematoxilina-eosina; aumento de 100 a 200x.",
        "Matriz homogénea, rosada o basófila, con condrocitos en lagunas, a menudo en grupos isógenos; hay pericondrio en el borde, salvo en el cartílago articular, que carece de él.",
        "El cartílago elástico tiene fibras elásticas en la matriz y el fibroso, haces de colágeno; el hueso muestra osteocitos y conductos.",
        "Reparte las cargas y amortigua: se deforma de forma reversible bajo presión y recupera su forma; su matriz permite el crecimiento del esqueleto.",
        "Superficies articulares, tráquea, bronquios, nariz y cartílagos costales."
      ]
    },
    {
      "id": "raiz-secundaria",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/raiz-secundaria-1.webp",
        "img/raiz-secundaria-2.webp"
      ],
      "nombre": "Raíz secundaria de dicotiledónea",
      "alternativas": [
        "Raíz con crecimiento secundario",
        "Corte transversal de raíz leñosa"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Tejido vegetal",
      "orden": "Raíz",
      "pistas": [
        "Anillos concéntricos con radios claros; lo leñoso ocupa el centro y lo conductor fino, el borde.",
        "Órgano subterráneo; al engrosarse gana capas de leño y de líber y se cubre de súber."
      ],
      "info": [
        "Órgano vegetal: raíz de dicotiledónea con crecimiento secundario.",
        "Corte transversal teñido con safranina-fast green; aumento bajo, de 40 a 100x.",
        "Contorno circular; súber y felógeno por fuera, floema, cambium y xilema secundario con radios medulares; el xilema ocupa el centro.",
        "La raíz primaria joven muestra el xilema en estrella y endodermis; el tallo, haces vasculares en anillo y médula central.",
        "Fija la planta y absorbe agua y sales; el cambium añade leño y líber y engrosa la raíz.",
        "Bajo el suelo, en plantas leñosas y en raíces viejas de herbáceas."
      ]
    },
    {
      "id": "clathrus-ruber",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/clathrus-ruber-1.webp",
        "img/clathrus-ruber-2.webp",
        "img/clathrus-ruber-3.webp"
      ],
      "nombre": "Clathrus ruber",
      "alternativas": [
        "Clathrus",
        "Hongo rejilla"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Fungi",
      "grupo": "Basidiomicetes",
      "orden": "Phallaceae",
      "cientifico": "Clathrus ruber",
      "pistas": [
        "Cuerpo fructífero rojo y esponjoso, con mallas anchas, que sale de un huevo blanco semienterrado.",
        "Huele a carne podrida y atrae moscas, que se llevan las esporas; no se come."
      ],
      "info": [
        "Faláceas (Phallaceae), hongos basidiomicetes de olores fuertes y esporas en una gleba.",
        "Receptáculo rojo, esponjoso y reticulado, de hasta 15 cm; gleba verde oscura y maloliente en la cara interna.",
        "Suelos ricos en materia orgánica, jardines, bosques y matorrales del Mediterráneo; en España sobre todo en el este y el sur.",
        "Saprófito; nace de un huevo blanco; las moscas dispersan las esporas atraídas por el olor.",
        "Otros faláceos tienen forma de falo o de estrella; aquí es una rejilla cerrada.",
        "No comestible por su olor y textura; es llamativo y aparece de forma irregular."
      ]
    },
    {
      "id": "claviceps-purpurea",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/claviceps-purpurea-1.webp",
        "img/claviceps-purpurea-2.webp"
      ],
      "nombre": "Claviceps purpurea",
      "alternativas": [
        "Cornezuelo",
        "Cornezuelo del centeno",
        "Claviceps"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Fungi",
      "grupo": "Ascomicetes",
      "orden": "Clavicipitaceae",
      "cientifico": "Claviceps purpurea",
      "pistas": [
        "Sustituye los granos del cereal por cuerpos negros, duros y alargados, que sobresalen de las glumas.",
        "De ella salieron fármacos; intoxicó a pueblos enteros durante la Edad Media."
      ],
      "info": [
        "Clavicipitáceas (Clavicipitaceae), hongos ascomicetes parásitos de gramíneas.",
        "Esclerocio púrpura oscuro y alargado que reemplaza el grano; en primavera brota con cabezuelas y peritecios.",
        "Espigas de centeno, trigo y gramíneas silvestres; frecuente en zonas cerealistas húmedas.",
        "Parásito que infecta la flor y forma un esclerocio resistente, que germina tras el invierno.",
        "Los carbones (Ustilago) dan polvo negro; aquí el daño es un cuerpo duro y saliente.",
        "Produce alcaloides del cornezuelo, tóxicos (ergotismo) y base de fármacos como la ergometrina."
      ]
    },
    {
      "id": "sparassis-crispa",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/sparassis-crispa-1.webp",
        "img/sparassis-crispa-2.webp",
        "img/sparassis-crispa-3.webp"
      ],
      "nombre": "Sparassis crispa",
      "alternativas": [
        "Seta coliflor",
        "Sparassis",
        "Coliflor de los pinos"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Fungi",
      "grupo": "Basidiomicetes",
      "orden": "Sparassidaceae",
      "cientifico": "Sparassis crispa",
      "pistas": [
        "Masa redondeada, amarillenta y rizada, con lóbulos apretados como fideos, al pie de coníferas.",
        "Puede pesar varios kilos; se come joven, aunque resulta dura y correosa."
      ],
      "info": [
        "Esparasidáceas (Sparassidaceae), hongos basidiomicetes de cuerpo globoso y carníoso.",
        "Carpóforo globular de lóbulos foliáceos y ondulados, crema-amarillento; himenio liso en las dos caras de los lóbulos.",
        "Pinares y bosques de coníferas; en España en pinares del norte y de montaña.",
        "Parásito de raíces y saprófito de la madera de coníferas, sobre todo de pinos; provoca pudrición parda.",
        "La grifola (Grifola frondosa) es gris-parda y crece al pie de planifolios, sobre todo robles.",
        "Comestible de joven, apreciada en algunos sitios; de adulta se endurece y pierde calidad."
      ]
    },
    {
      "id": "lasallia-pustulata",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/lasallia-pustulata-1.webp",
        "img/lasallia-pustulata-2.webp"
      ],
      "nombre": "Lasallia pustulata",
      "alternativas": [
        "Lasallia",
        "Liquen ampollado"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Fungi",
      "grupo": "Ascomicetes",
      "orden": "Umbilicariaceae",
      "cientifico": "Lasallia pustulata",
      "pistas": [
        "Talo pardo grisáceo, pegado a la roca por un punto central y cubierto de abultamientos redondeados.",
        "Vive en roquedos silíceos al sol; sus abultamientos guardan agua y resisten la sequía."
      ],
      "info": [
        "Umbilicariáceas (Umbilicariaceae), líquenes foliáceos fijos por un único punto.",
        "Talo umbilicado, pardo o grisáceo, con pústulas en el haz y negras en el envés; apotecios negros.",
        "Rocas silíceas expuestas al sol, del nivel del mar a la montaña; en España en el oeste y en cordilleras.",
        "Liquen (hongo ascomicete y alga verde); se fija por un ombligo central y crece muy despacio.",
        "Las especies de Umbilicaria tienen el talo liso o rugoso, sin los abultamientos redondeados.",
        "Bioindicador de roca silícea y aire limpio; algunas especies del grupo se usaron para teñir."
      ]
    },
    {
      "id": "aporia-crataegi",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/aporia-crataegi-1.webp",
        "img/aporia-crataegi-2.webp"
      ],
      "nombre": "Aporia crataegi",
      "alternativas": [
        "Blanca del espino",
        "Mariposa del espino"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera (Pieridae)",
      "cientifico": "Aporia crataegi",
      "pistas": [
        "Alas de color marfil con todas las venas marcadas en negro; vuela lenta y planea.",
        "Sus orugas viven en grupo y comen hojas de majuelo y endrino, arbustos con pinchos."
      ],
      "info": [
        "Mariposa diurna (Lepidoptera, Pieridae), emparentada con las blancas de la col.",
        "Alas blancas con nervios negros muy marcados y borde oscuro; envergadura de 6 a 7 cm.",
        "Prados, setos y bosques abiertos con majuelos y prunos; norte y montañas de la Península.",
        "Una generación al año, de mayo a julio; la oruga vive en colonias sobre espino y endrino.",
        "Otras piérides llevan manchas negras o el reverso amarillento; esta es blanca con nervios.",
        "No está amenazada, pero en el norte de Europa ha retrocedido al perderse los setos."
      ]
    },
    {
      "id": "clytus-arietis",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/clytus-arietis-1.webp",
        "img/clytus-arietis-2.webp"
      ],
      "nombre": "Clytus arietis",
      "alternativas": [
        "Escarabajo avispa",
        "Longicornio avispa"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Coleoptera (Cerambycidae)",
      "cientifico": "Clytus arietis",
      "pistas": [
        "Cuerpo negro con bandas amarillas y patas rojizas; el dibujo imita a un himenóptero.",
        "Sus larvas taladran ramas muertas de roble y haya; los adultos liban flores en mayo."
      ],
      "info": [
        "Coleóptero de la familia Cerambycidae; forma parte de los longicornios con dibujo de aviso.",
        "Élitros negros con bandas amarillas, patas rojizas y antenas cortas; mide 9 a 15 mm.",
        "Bosques, setos y jardines con madera muerta; común en casi toda Europa y la Península.",
        "La larva es xilófaga en ramas muertas; el adulto vuela de mayo a julio y visita umbelíferas.",
        "Los demás longicornios llevan antenas larguísimas; este las tiene cortas y el dibujo de aviso.",
        "Si se le molesta, imita los movimientos y el zumbido de una avispa."
      ]
    },
    {
      "id": "melitaea-phoebe",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/melitaea-phoebe-1.webp",
        "img/melitaea-phoebe-2.webp"
      ],
      "nombre": "Melitaea phoebe",
      "alternativas": [
        "Doncella mayor",
        "Damer"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera (Nymphalidae)",
      "cientifico": "Melitaea phoebe",
      "pistas": [
        "Anaranjada con dibujo ajedrezado negro; la más grande de su género en la Península.",
        "Dos vuelos al año; las orugas se crían en grupo en nidos de seda sobre cardos y llantén."
      ],
      "info": [
        "Mariposa diurna (Nymphalidae), del grupo de las doncellas (Melitaea).",
        "Anaranjada con dibujo ajedrezado negro y lúnulas claras; hasta 5,5 cm de envergadura.",
        "Herbazales, prados y claros desde el nivel del mar hasta unos 2.600 m; Península y sur de Europa.",
        "Bivoltina, de abril a septiembre; la oruga es gregaria en nidos de seda y come Centaurea y Plantago.",
        "Muy parecida a Melitaea cinxia y M. trivia, y al complejo phoebe/pseudornata: se separan por el reverso.",
        "Los adultos chupan sales de suelos húmedos, a veces en grupos con otras mariposas."
      ]
    },
    {
      "id": "myrmeleon-formicarius",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/myrmeleon-formicarius-1.webp",
        "img/myrmeleon-formicarius-2.webp"
      ],
      "nombre": "Myrmeleon formicarius",
      "alternativas": [
        "Hormiga león",
        "Hormigaleón"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Neuroptera (Myrmeleontidae)",
      "cientifico": "Myrmeleon formicarius",
      "pistas": [
        "Alas largas y transparentes con manchas; antenas cortas que acaban en maza.",
        "Su larva cava embudos en arena suelta y atrapa a los insectos que resbalan al fondo."
      ],
      "info": [
        "Neuróptero de la familia Myrmeleontidae, las llamadas hormigas león.",
        "Adulto de alas largas y transparentes con manchas, plegadas como tejado; 3,5 a 4,5 cm de envergadura.",
        "Suelos arenosos, dunas y zonas secas con arena suelta; Europa y casi toda la Península.",
        "La larva cava un embudo y captura presas que caen; el adulto es crepuscular y come insectos pequeños.",
        "Parece una libélula, pero vuela flojo, lleva antenas en maza y pliega las alas en tejado.",
        "La larva anda hacia atrás y no puede trepar por arena fina y suelta."
      ]
    },
    {
      "id": "stomoxys-calcitrans",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/stomoxys-calcitrans-1.webp",
        "img/stomoxys-calcitrans-2.webp"
      ],
      "nombre": "Stomoxys calcitrans",
      "alternativas": [
        "Mosca de los establos",
        "Mosca picadora"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Diptera (Muscidae)",
      "cientifico": "Stomoxys calcitrans",
      "pistas": [
        "Díptero gris con bandas en el abdomen y trompa rígida hacia delante; se posa con la cabeza alta.",
        "Macho y hembra chupan sangre; cría en estiércol y paja húmeda de cuadras y granjas."
      ],
      "info": [
        "Díptero de la familia Muscidae, emparentado con la mosca doméstica.",
        "Gris con abdomen a bandas y manchas; probóscide rígida y dirigida hacia delante; 5 a 7 mm.",
        "Establos, cuadras y granjas; distribución cosmopolita, muy ligada al ganado.",
        "Los dos sexos pican y chupan sangre; la larva se cría en estiércol y restos vegetales húmedos.",
        "La mosca doméstica no pica y tiene la trompa blanda; esta pica y se posa con la cabeza erguida.",
        "Es vector de anaplasmosis, carbunco y otras enfermedades del ganado."
      ]
    },
    {
      "id": "iris-oratoria",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/iris-oratoria-1.webp",
        "img/iris-oratoria-2.webp"
      ],
      "nombre": "Iris oratoria",
      "alternativas": [
        "Mantis mediterránea",
        "Mantis del Mediterráneo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Mantodea (Eremiaphilidae)",
      "cientifico": "Iris oratoria",
      "pistas": [
        "Verde o parda, con el vientre manchado de rojo en un segmento; caza al acecho entre matorrales.",
        "La hembra tiene las alas más cortas que el abdomen y al abrirlas muestra dos ocelos oscuros."
      ],
      "info": [
        "Insecto mantodeo (familia Eremiaphilidae), distinto de la mantis religiosa europea (Mantidae).",
        "Verde, rara vez parda; hasta 6,5 cm; hembra con alas cortas y mancha rojiza bajo el cuarto segmento.",
        "Matorral seco y xerotérmico del Mediterráneo; presente en la España mediterránea.",
        "Depredadora al acecho de insectos; pone la ooteca en otoño y los huevos pasan el invierno.",
        "Al abrir las alas muestra ocelos violeta-pardos que la religiosa no tiene; sus cercos son más cortos.",
        "Es mediterránea y se ha introducido en California; abre las alas para asustar."
      ]
    },
    {
      "id": "nepa-cinerea",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/nepa-cinerea-1.webp",
        "img/nepa-cinerea-2.webp"
      ],
      "nombre": "Nepa cinerea",
      "alternativas": [
        "Escorpión de agua",
        "Chinche acuática"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Hemiptera (Nepidae)",
      "cientifico": "Nepa cinerea",
      "pistas": [
        "Cuerpo plano y oval, pardo, con patas delanteras de pinza y un tubo largo en la cola.",
        "Vive en charcas y acequias con hojarasca; respira con ese tubo y vuela a otras lagunas."
      ],
      "info": [
        "Hemíptero acuático de la familia Nepidae; no es un escorpión ni tiene aguijón.",
        "Cuerpo plano y ovalado, pardo, de unos 2 cm; patas delanteras raptoras y sifón respiratorio largo.",
        "Aguas quietas con hojarasca: charcas, acequias y remansos de ríos.",
        "Acecha inmóvil y captura larvas e insectos acuáticos; respira con el sifón sin salir del agua.",
        "No pica con la cola: el tubo es para respirar. La ninfa es parecida pero no tiene alas.",
        "Puede volar y colonizar charcas nuevas; su picadura con la trompa duele mucho."
      ]
    },
    {
      "id": "pyrochroa-coccinea",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/pyrochroa-coccinea-1.webp",
        "img/pyrochroa-coccinea-2.webp"
      ],
      "nombre": "Pyrochroa coccinea",
      "alternativas": [
        "Escarabajo cardenal",
        "Cardenal"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Coleoptera (Pyrochroidae)",
      "cientifico": "Pyrochroa coccinea",
      "pistas": [
        "Élitros de rojo intenso con cabeza, antenas y patas negras; antenas en forma de sierra.",
        "Sus larvas cazan bajo la corteza de troncos muertos; los adultos se ven en primavera."
      ],
      "info": [
        "Coleóptero de la familia Pyrochroidae; no es una chinche ni una mariquita.",
        "Élitros rojo vivo; cabeza, pronoto, patas y antenas negras; antenas aserradas; 14 a 18 mm.",
        "Bosques húmedos con madera muerta; en la Península, sobre todo en la mitad norte.",
        "La larva es depredadora bajo la corteza de troncos muertos; el adulto aparece en primavera.",
        "Pyrrhocoris apterus también es rojo y negro, pero es una chinche de cuerpo blando y sin élitros.",
        "Su color rojo avisa de que sabe mal: segrega una sustancia repelente."
      ]
    },
    {
      "id": "zygaena-filipendulae",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/zygaena-filipendulae-1.webp",
        "img/zygaena-filipendulae-2.webp"
      ],
      "nombre": "Zygaena filipendulae",
      "alternativas": [
        "Gitanilla",
        "Gitanilla de seis puntos",
        "Pólibo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera (Zygaenidae)",
      "cientifico": "Zygaena filipendulae",
      "pistas": [
        "Alas negras con brillo metálico y manchas rojas; vuela de día y lleva antenas en maza.",
        "La oruga verde con manchas negras come loto y otras leguminosas; el adulto es tóxico."
      ],
      "info": [
        "Polilla de la familia Zygaenidae, de vuelo diurno; no es una mariposa diurna verdadera.",
        "Alas negras con brillo y seis manchas rojas; antenas en maza; 3 a 4 cm de envergadura.",
        "Prados, taludes y claros con loto corniculado; Europa hasta el sur de Escandinavia.",
        "Vuela de día en junio y agosto; la oruga verde con puntos negros come leguminosas.",
        "Otras especies del género llevan cinco manchas; las doncellas son anaranjadas, no negras.",
        "Acumula glucósidos cianogénicos de la planta y resulta tóxica para los pájaros."
      ]
    },
    {
      "id": "coccinella-septempunctata",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/coccinella-septempunctata-1.webp",
        "img/coccinella-septempunctata-2.webp"
      ],
      "nombre": "Coccinella septempunctata",
      "alternativas": [
        "Mariquita de siete puntos",
        "Mariquita"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Coleoptera (Coccinellidae)",
      "cientifico": "Coccinella septempunctata",
      "pistas": [
        "Élitros rojos salpicados de negro; el pronoto es oscuro con dos manchas claras.",
        "Adultos y larvas devoran pulgones en huertos y cultivos; inverna en grupos."
      ],
      "info": [
        "Coleóptero de la familia Coccinellidae; la mariquita más común de Europa.",
        "Élitros rojos con siete puntos negros y pronoto negro con dos manchas blancas; 5 a 8 mm.",
        "Prados, huertos, jardines y cultivos de toda la Península.",
        "Adultos y larvas comen pulgones; varias generaciones al año e invernada en grupos al abrigo.",
        "Otras especies tienen más puntos o son amarillas; el número siete es diagnóstico.",
        "Se emplea en control biológico: una larva puede comer cientos de pulgones."
      ]
    },
    {
      "id": "vulpes-vulpes",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/vulpes-vulpes-1.webp",
        "img/vulpes-vulpes-2.webp"
      ],
      "nombre": "Vulpes vulpes",
      "alternativas": [
        "Zorro rojo",
        "Zorro común",
        "Zorro"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Carnivora",
      "cientifico": "Vulpes vulpes",
      "pistas": [
        "Cánido de pelaje rojizo, orejas grandes y puntiagudas y cola muy poblada con la punta blanca.",
        "Nocturno y oportunista; come ratones, frutos y carroña y se acerca a pueblos y ciudades."
      ],
      "info": [
        "Mamífero carnívoro de la familia Canidae.",
        "Unos 60-75 cm de cuerpo más 35-45 cm de cola; pelaje rojizo, hocico estrecho, orejas grandes y pupilas verticales.",
        "Muy adaptable: bosques, matorrales, campiñas, dunas y también ciudades de casi todo el hemisferio norte.",
        "Oportunista y crepuscular o nocturno; come roedores, conejos, aves, insectos, frutos y restos.",
        "El lobo es mucho mayor, gris y con la cola menos poblada y sin punta blanca.",
        "Vive en pareja o solo; la camada típica es de 4-6 crías, aunque se han registrado hasta 10 en una misma madriguera."
      ]
    },
    {
      "id": "rupicapra-rupicapra",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/rupicapra-rupicapra-1.webp",
        "img/rupicapra-rupicapra-2.webp"
      ],
      "nombre": "Rupicapra rupicapra",
      "alternativas": [
        "Rebeco",
        "Sarrio",
        "Gamuza"
      ],
      "prioridad": "B",
      "comunidades": [
        "Asturias"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Artiodactyla",
      "cientifico": "Rupicapra rupicapra",
      "pistas": [
        "Bóvido ágil de montaña, pardo, con cuernos cortos negros curvados hacia atrás en ambos sexos.",
        "Trepa por roquedos y pastos de altura y en invierno baja a cotas más bajas buscando alimento."
      ],
      "info": [
        "Mamífero artiodáctilo de la familia Bovidae.",
        "Unos 70-80 cm de alzada; pelaje pardo con línea dorsal oscura y cuernos cortos negros curvados en gancho.",
        "Montañas altas de Europa: Alpes, Cárpatos y Balcanes, entre el límite del bosque y los pastos rocosos.",
        "Excelente trepador; se alimenta de hierbas, brotes y líquenes y forma pequeños grupos separados por sexos.",
        "La cabra montés (Capra pyrenaica) tiene cuernos largos y estriados y es más robusta.",
        "En la Península el rebeco es Rupicapra pyrenaica; R. rupicapra vive en Alpes y Balcanes, y la taxonomía varía: el rebeco de los Apeninos (R. pyrenaica ornata) se ha incluido a veces en R. rupicapra."
      ]
    },
    {
      "id": "orcinus-orca",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/orcinus-orca-1.webp",
        "img/orcinus-orca-2.webp"
      ],
      "nombre": "Orcinus orca",
      "alternativas": [
        "Orca",
        "Ballena asesina"
      ],
      "prioridad": "B",
      "comunidades": [
        "Asturias"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Cetacea",
      "cientifico": "Orcinus orca",
      "pistas": [
        "Cetáceo grande, negro con una mancha blanca junto al ojo y el vientre blanco, y aleta dorsal muy alta.",
        "Caza en grupo con estrategias complejas; en Gibraltar persigue grandes peces migratorios."
      ],
      "info": [
        "Mamífero cetáceo odontoceto de la familia Delphinidae.",
        "Tamaños máximos, no un rango típico: hembras hasta 8,5 m y machos hasta 9,5 m, con un máximo registrado de 9,8 m; cuerpo negro con mancha blanca postocular, vientre blanco y aleta dorsal alta y triangular.",
        "Océanos de todo el mundo, sobre todo en aguas frías y templadas; la población del estrecho de Gibraltar es estacionalmente residente.",
        "Depredador social: vive en grupos matrilineales y caza peces, focas y otros cetáceos coordinadamente.",
        "El calderón común es negro, con la cabeza redondeada y sin mancha blanca junto al ojo.",
        "La población del estrecho se especializa en la captura de atunes y es objeto de seguimiento científico."
      ]
    },
    {
      "id": "bacterias-gram",
      "tipo": "histologia",
      "categoria": "Microorganismos",
      "imagenes": [
        "img/bacterias-gram-1.webp",
        "img/bacterias-gram-2.webp"
      ],
      "nombre": "Bacterias Gram positivas y Gram negativas",
      "alternativas": [
        "Tinción de Gram",
        "Gram positivas y gram negativas"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Bacteria",
      "grupo": "Bacteria",
      "orden": "Tinción de Gram",
      "pistas": [
        "Extendido al microscopio con puntos y bastones de dos colores: unos azulados y otros rosados.",
        "El color depende del grosor de la pared celular; sirve para elegir antibiótico."
      ],
      "info": [
        "Extendido bacteriano teñido para separar dos grandes grupos según su pared.",
        "Tinción de Gram (cristal violeta, yodo, alcohol y safranina); aumento de 1000x con inmersión.",
        "Las Gram positivas quedan azul-violeta (pared gruesa de peptidoglicano); las Gram negativas, rosadas (pared fina con membrana externa).",
        "La tinción no identifica especies: la forma (cocos, bacilos) y el color separan grupos, no géneros.",
        "La estructura de la pared decide la retención del colorante y la respuesta a los antibióticos.",
        "En extendidos de muestras clínicas o ambientales: esputo, orina, agua, suelo."
      ]
    },
    {
      "id": "giardia-sp",
      "tipo": "histologia",
      "categoria": "Microorganismos",
      "imagenes": [
        "img/giardia-sp-1.webp",
        "img/giardia-sp-2.webp"
      ],
      "nombre": "Giardia sp.",
      "alternativas": [
        "Giardia",
        "Giardia lamblia",
        "Giardia duodenalis",
        "Giardia intestinalis"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Protoctista",
      "grupo": "Metamonada",
      "orden": "Diplomonadida",
      "cientifico": "Giardia sp.",
      "pistas": [
        "Microorganismo con forma de lágrima, dos núcleos y varios flagelos; vive pegado a la pared del tubo digestivo.",
        "Sus quistes llegan con agua contaminada y provocan diarreas; se busca al microscopio en heces."
      ],
      "info": [
        "Protozoo flagelado parásito del intestino delgado (orden Diplomonadida).",
        "Tinción de Giemsa o microscopía de contraste de fases y electrónica; aumento de 400 a 1000x.",
        "Trofozoíto en forma de pera con dos núcleos, dos axonemas, disco adhesivo ventral y varios flagelos.",
        "Los quistes son ovalados y con pared; el trofozoíto tiene simetría bilateral y dos núcleos bien visibles.",
        "Se adhiere a la mucosa, se multiplica y causa diarrea; se transmite por quistes en agua o alimentos.",
        "Intestino delgado de mamíferos, incluido el ser humano."
      ]
    },
    {
      "id": "trypanosoma-evansi",
      "tipo": "histologia",
      "categoria": "Microorganismos",
      "imagenes": [
        "img/trypanosoma-evansi-1.webp"
      ],
      "nombre": "Trypanosoma evansi",
      "alternativas": [
        "Tripanosoma",
        "Surra"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Protoctista",
      "grupo": "Kinetoplastea",
      "orden": "Trypanosomatida",
      "cientifico": "Trypanosoma evansi",
      "pistas": [
        "Alargado y curvado, con un flagelo que recorre el cuerpo y acaba libre; vive en el plasma.",
        "Enferma a caballos y camellos; lo pasan moscas que chupan sangre."
      ],
      "info": [
        "Protozoo flagelado de la sangre y los tejidos (orden Trypanosomatida); causa la surra en animales.",
        "Extendido de sangre teñido con Giemsa; aumento de 1000x con inmersión.",
        "Cuerpo alargado y curvado con núcleo central, cinetoplasto pequeño y flagelo ondulante libre en un extremo.",
        "Trypanosoma brucei, que causa la enfermedad del sueño, es morfológicamente casi igual; la especie se confirma por el hospedador y pruebas moleculares.",
        "Vive en el plasma, se multiplica por fisión y cambia su cubierta para escapar del sistema inmune.",
        "Sangre de caballos, camélidos, perros y otros mamíferos; lo transmiten moscas tabánidas."
      ]
    },
    {
      "id": "cuarzo-ahumado",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/cuarzo-ahumado-1.webp",
        "img/cuarzo-ahumado-2.webp"
      ],
      "nombre": "Cuarzo ahumado",
      "alternativas": [
        "Cuarzo fumado",
        "Cuarzo morión",
        "Smoky quartz"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "pistas": [
        "Prisma hexagonal con punta piramidal; el color va del gris claro al pardo oscuro.",
        "Se oscurece de forma natural por radiación; tiene dureza 7 y fractura como el vidrio."
      ],
      "info": [
        "Tectosilicato: óxido de silicio (SiO2); variedad gris o parda del cuarzo.",
        "Cristales prismáticos hexagonales con pirámide terminal; también en masas.",
        "Dureza 7, sin exfoliación, fractura concoidal y brillo vítreo.",
        "La amatista es violeta, la calcedonia es masiva y opaca; aquí el tono es gris o pardo.",
        "Cristaliza en pegmatitas y filones hidrotermales; el color lo crea la radiación natural.",
        "Se usa poco en joyería; buenos ejemplares en Suiza, Brasil y los Urales."
      ]
    },
    {
      "id": "ortosa",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/ortosa-1.webp",
        "img/ortosa-2.webp"
      ],
      "nombre": "Ortosa",
      "alternativas": [
        "Ortoclasa",
        "Feldespato potásico",
        "Feldespato ortosa"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "pistas": [
        "Cristal tabular de tono rosado que se exfolia en dos planos casi perpendiculares.",
        "Es uno de los minerales esenciales del granito y se altera a arcilla blanca."
      ],
      "info": [
        "Tectosilicato: feldespato potásico, KAlSi3O8.",
        "Cristales tabulares o prismáticos, a menudo maclados según la ley de Carlsbad.",
        "Dureza 6, dos exfoliaciones casi perpendiculares, brillo vítreo; rosa, blanca o amarillenta.",
        "La plagioclasa tiene exfoliación oblicua y vetas de crecimiento; la microclina se separa al microscopio.",
        "Mineral esencial de granitos, sienitas y pegmatitas; se altera a caolinita.",
        "Se usa en cerámica y porcelana; cristales notables en Brasil y Madagascar."
      ]
    },
    {
      "id": "prehnita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/prehnita-1.webp"
      ],
      "nombre": "Prehnita",
      "alternativas": [
        "Prehnita"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Racimos reniformes de color verde pálido tapizando cavidades de roca volcánica.",
        "Dureza 6, brillo perlado, tacto algo áspero; suele acompañar a las zeolitas."
      ],
      "info": [
        "Silicato (filosilicato): Ca2Al(AlSi3O10)(OH)2, del grupo de la prehnita.",
        "Cristales tabulares o agregados botrioidales, incoloros o verde pálido.",
        "Dureza 6-6,5, una exfoliación marcada, brillo vítreo a perlado y fractura irregular.",
        "Se distingue de la calcita por no efervescer y de la apofilita por el agregado en racimo.",
        "Mineral hidrotermal de baja temperatura en cavidades de basaltos y diques.",
        "Apreciada como gema de colección; buenos ejemplos en Australia, Escocia e India."
      ]
    },
    {
      "id": "serpentina",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/serpentina-1.webp",
        "img/serpentina-2.webp"
      ],
      "nombre": "Serpentina",
      "alternativas": [
        "Serpentina (antigorita)"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Bloque verde y untuoso, blando, con vetas claras que recuerdan una piel de ofidio.",
        "Nace al alterarse rocas ultrabásicas ricas en magnesio y se talla como piedra ornamental."
      ],
      "info": [
        "Filosilicato: grupo de la serpentina, Mg3Si2O5(OH)4 en la antigorita.",
        "Casi siempre masiva u hojosa, en tonos verdes con vetas blancas; rara vez en cristales.",
        "Dureza 2,5-4, brillo graso o sedoso y tacto jabonoso.",
        "Es más blanda y untuosa que el clorito y no tiene la fibra recta del crisotilo.",
        "Se forma por alteración hidrotermal de peridotitas y dunitas.",
        "Mena de magnesio y roca ornamental; en España, en Galicia y en Sierra Bermeja."
      ]
    },
    {
      "id": "yeso-alabastrino",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/yeso-alabastrino-1.webp",
        "img/yeso-alabastrino-2.webp"
      ],
      "nombre": "Yeso alabastrino",
      "alternativas": [
        "Alabastro yesoso",
        "Alabastro de yeso"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "pistas": [
        "Bloque blanco y translúcido, tan blando que se raya con la uña.",
        "Se talló desde la Antigüedad para vasos y ventanas; precipita al secarse lagunas."
      ],
      "info": [
        "Sulfato hidratado: CaSO4·2H2O, en su variedad masiva y translúcida.",
        "Masivo, sin caras visibles; blanco, crema o con bandas, translúcido.",
        "Dureza 2 (se raya con la uña), brillo céreo y exfoliación fácil.",
        "La calcita efervesce con ácido y es más dura; el alabastro calcáreo es más resistente.",
        "Precipita por evaporación en lagunas y cuevas, o recristaliza en arcillas.",
        "Escultura y decoración desde la Antigüedad; canteras en Almería, Zaragoza y Toledo."
      ]
    },
    {
      "id": "macla-cruz",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/macla-cruz-1.webp",
        "img/macla-cruz-2.webp"
      ],
      "nombre": "Macla en cruz de estaurolita",
      "alternativas": [
        "Cruz de San Andrés",
        "Estaurolita maclada",
        "Macla de estaurolita"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Dos prismas pardos que se juntan en ángulo recto y parecen un símbolo religioso.",
        "Aparece en esquistos metamórficos y es tan dura que aguanta el transporte en arenas."
      ],
      "info": [
        "Silicato (neosilicato): estaurolita, silicato de hierro y aluminio, en macla de penetración.",
        "Dos prismas que se cruzan en cruz recta (90°) o en aspa (unos 60°).",
        "Dureza 7-7,5, brillo vítreo apagado y color pardo rojizo; muy resistente a la meteorización.",
        "La andalucita y la cianita no forman ese cruce; la cruz es exclusiva de la macla.",
        "Se forma en el metamorfismo regional de grado medio, en esquistos micáceos.",
        "Mineral índice del metamorfismo; buenos ejemplares en Galicia, Suiza y Nuevo México."
      ]
    },
    {
      "id": "argonauta-argo",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/argonauta-argo-1.webp",
        "img/argonauta-argo-2.webp"
      ],
      "nombre": "Argonauta argo",
      "alternativas": [
        "Argonauta",
        "Pulpo de papel",
        "Nautilo de papel"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Cephalopoda",
      "orden": "Octopoda (Argonautidae)",
      "cientifico": "Argonauta argo",
      "pistas": [
        "La hembra lleva una concha blanca y muy fina, con una quilla de tubérculos.",
        "Es un cefalópodo de mar abierto; usa esa concha como cámara donde guarda los huevos."
      ],
      "info": [
        "Cefalópodo octópodo de la familia Argonautidae, emparentado con los pulpos.",
        "Hembra de 20 a 30 cm con una concha blanca y papirácea, de paredes finas y quilla tuberculada.",
        "Mar abierto templado y cálido: Mediterráneo, Atlántico y otros mares cálidos.",
        "La hembra fabrica la concha con dos brazos dorsales especializados y la usa como cámara de cría; el macho es diminuto.",
        "No es un caracol: la concha no está unida al cuerpo, no tiene espira cerrada y el animal es un pulpo.",
        "La concha flota y a veces llega vacía a la playa; de ahí el nombre de pulpo de papel."
      ]
    },
    {
      "id": "anomia-ephippium",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/anomia-ephippium-1.webp",
        "img/anomia-ephippium-2.webp"
      ],
      "nombre": "Anomia ephippium",
      "alternativas": [
        "Ostra zapato",
        "Anomia",
        "Silla de montar"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Pectinida (Anomiidae)",
      "cientifico": "Anomia ephippium",
      "pistas": [
        "Concha fina e irregular, casi redonda, blanca o anaranjada, con una muesca junto al umbo.",
        "Se fija a piedras y a otras conchas con un biso calcificado que sale por la muesca."
      ],
      "info": [
        "Bivalvo de la familia Anomiidae; no es una ostra verdadera.",
        "Concha fina, irregular y casi circular, de color variable (blanca, amarilla o naranja), con muesca bisal.",
        "Fijada a rocas, piedras y conchas, del intermareal a unos 50 m; Mediterráneo y Atlántico.",
        "Se sujeta con un biso calcificado que atraviesa la muesca de la valva inferior; filtra plancton.",
        "La ostra (Ostrea) es más gruesa y asimétrica; esta es fina, translúcida y con la muesca.",
        "Su nombre latino alude a una silla de montar, por la forma de la valva."
      ]
    },
    {
      "id": "aporrhais-pes-pelicani",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/aporrhais-pes-pelicani-1.webp",
        "img/aporrhais-pes-pelicani-2.webp"
      ],
      "nombre": "Aporrhais pespelecani",
      "alternativas": [
        "Pie de pelícano",
        "Aporrhais"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Gastropoda",
      "orden": "Littorinimorpha (Aporrhaidae)",
      "cientifico": "Aporrhais pespelecani",
      "pistas": [
        "Concha con espira alta y varias prolongaciones en forma de dedo en el borde del labio.",
        "Vive enterrada en arena y fango y sale a comer restos; los dedos guían sus sifones."
      ],
      "info": [
        "Gasterópodo marino de la familia Aporrhaidae.",
        "Concha de espira alta y tres o cuatro prolongaciones digitadas; 4 a 6 cm; crema o parda.",
        "Fondos de arena y fango, de la orilla a unos 100 m; Mediterráneo y Atlántico oriental.",
        "Se entierra en el sedimento y sale a comer detritos; los dedos del labio canalizan los sifones.",
        "Otros caracoles marinos no tienen esas prolongaciones en el labio; la forma es inconfundible.",
        "Su nombre latino significa pie de pelícano, por la forma de la abertura."
      ]
    },
    {
      "id": "cepaea-hortensis",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/cepaea-hortensis-1.webp",
        "img/cepaea-hortensis-2.webp"
      ],
      "nombre": "Cepaea hortensis",
      "alternativas": [
        "Caracol de labio blanco",
        "Caracol de las huertas"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Gastropoda",
      "orden": "Stylommatophora (Helicidae)",
      "cientifico": "Cepaea hortensis",
      "pistas": [
        "Concha globosa amarilla o con bandas pardas; el borde de la abertura es de color claro.",
        "Vive en bosques húmedos y setos; en la Península aparece en el Pirineo y en La Rioja."
      ],
      "info": [
        "Gasterópodo pulmonado terrestre de la familia Helicidae.",
        "Concha globosa de 2 a 2,5 cm, amarilla o con bandas pardas; el labio de la abertura es blanco.",
        "Bosques húmedos, setos y prados; en la Península solo en el Pirineo, el Sistema Ibérico y La Rioja.",
        "Hermafrodita; se aparea con dardos calcáreos y pone huevos en el suelo húmedo.",
        "Cepaea nemoralis tiene el labio pardo oscuro y está mucho más extendida.",
        "Su concha se usó para estudiar la selección natural por el color y las bandas."
      ]
    },
    {
      "id": "stramonita-haemastoma",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/stramonita-haemastoma-1.webp",
        "img/stramonita-haemastoma-2.webp"
      ],
      "nombre": "Stramonita haemastoma",
      "alternativas": [
        "Cañaílla",
        "Busano",
        "Púrpura"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Gastropoda",
      "orden": "Neogastropoda (Muricidae)",
      "cientifico": "Stramonita haemastoma",
      "pistas": [
        "Concha gruesa y nudosa, gris o parda, con la boca teñida de naranja o rosa.",
        "Depredador de la orilla: perfora bivalvos y cirrípedos y suelta un tinte violáceo."
      ],
      "info": [
        "Gasterópodo marino de la familia Muricidae; un caracol depredador.",
        "Concha gruesa y rugosa con nódulos, gris o parda, y abertura anaranjada o rosada; 4 a 8 cm.",
        "Rocas del intermareal y del submareal somero; Mediterráneo y Atlántico oriental.",
        "Perfora o abre bivalvos y bellotas de mar; segrega un tinte violáceo de la glándula branquial.",
        "Otros murícidos, como Murex o Hexaplex, llevan espinas largas; esta es maciza y sin espinas.",
        "De murícidos así se obtenía la púrpura de Tiro, el tinte de los emperadores romanos."
      ]
    },
    {
      "id": "glaucus-atlanticus",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/glaucus-atlanticus-1.webp",
        "img/glaucus-atlanticus-2.webp"
      ],
      "nombre": "Glaucus atlanticus",
      "alternativas": [
        "Dragón azul",
        "Babosa de mar azul"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Gastropoda",
      "orden": "Nudibranchia (Glaucidae)",
      "cientifico": "Glaucus atlanticus",
      "pistas": [
        "Flota boca abajo sobre el mar; dorso plateado y dedos laterales oscuros con puntas.",
        "Come carabelas y veleros y guarda sus células urticantes para defenderse."
      ],
      "info": [
        "Molusco nudibranquio pelágico de la familia Glaucidae.",
        "Hasta 3 o 4 cm; dorso azul plateado y vientre claro; ceratas azul oscuro con puntas.",
        "Mar abierto de aguas cálidas y templadas; flota en la superficie.",
        "Flota boca abajo sobre la tensión superficial; come carabelas y veleros y guarda sus cnidocitos.",
        "Otros nudibranquios viven en el fondo y no flotan; este pasa la vida en superficie.",
        "Almacena las células urticantes de su presa y su contacto puede doler más que la carabela."
      ]
    },
    {
      "id": "munidopsis-polymorpha",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/munidopsis-polymorpha-1.webp",
        "img/munidopsis-polymorpha-2.webp"
      ],
      "nombre": "Munidopsis polymorpha",
      "alternativas": [
        "Cangrejo ciego de Lanzarote",
        "Jameito"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Malacostraca",
      "orden": "Decapoda (Munidopsidae)",
      "cientifico": "Munidopsis polymorpha",
      "pistas": [
        "Crustáceo diminuto, blanco y sin ojos, con quelípedos y antenas muy largas.",
        "Solo vive en los tubos volcánicos inundados de una isla canaria; come detritos."
      ],
      "info": [
        "Crustáceo decápodo de la familia Munidopsidae, emparentado con cangrejos de aguas profundas.",
        "Diminuto (1 a 2 cm), blanco, sin pigmento ni ojos; quelípedos y antenas largas.",
        "Exclusivo de los tubos volcánicos inundados de Lanzarote: Jameos del Agua y Túnel de la Atlántida.",
        "Detritívoro; vive y se reproduce en agua salada estancada y sin luz.",
        "Los demás cangrejos de la isla son costeros y tienen ojos; este es pálido y sin ellos.",
        "Endemismo exclusivo de Lanzarote, uno de los animales de cueva más conocidos del mundo."
      ]
    },
    {
      "id": "scyllarus-arctus",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/scyllarus-arctus-1.webp",
        "img/scyllarus-arctus-2.webp"
      ],
      "nombre": "Scyllarus arctus",
      "alternativas": [
        "Cigarra de mar",
        "Langosta chata"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Malacostraca",
      "orden": "Decapoda (Scyllaridae)",
      "cientifico": "Scyllarus arctus",
      "pistas": [
        "Cuerpo aplanado, pardo rojizo, con antenas convertidas en placas anchas y sin pinzas.",
        "Se esconde de día en grietas y cuevas y sale de noche a comer moluscos y restos."
      ],
      "info": [
        "Crustáceo decápodo de la familia Scyllaridae; una langosta chata y sin grandes pinzas.",
        "Cuerpo aplanado y pardo rojizo; antenas en forma de placas anchas; 10 a 15 cm.",
        "Fondos rocosos y praderas del Mediterráneo y del Atlántico oriental, de la orilla a unos 50 m.",
        "De día se esconde en cuevas y grietas; de noche sale a comer moluscos y restos.",
        "No tiene las antenas largas y espinosas de la langosta común ni las pinzas del bogavante.",
        "Es comestible pero escasa; su forma recuerda a una piedra o a un crustáceo muerto."
      ]
    },
    {
      "id": "pagurus-bernhardus",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/pagurus-bernhardus-1.webp",
        "img/pagurus-bernhardus-2.webp"
      ],
      "nombre": "Pagurus bernhardus",
      "alternativas": [
        "Cangrejo ermitaño",
        "Ermitaño"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Malacostraca",
      "orden": "Decapoda (Paguridae)",
      "cientifico": "Pagurus bernhardus",
      "pistas": [
        "Abdomen blando y curvado que protege dentro de una concha; la pinza derecha es mayor.",
        "Cambia de concha al crecer y a veces lleva anémonas encima que le defienden."
      ],
      "info": [
        "Crustáceo decápodo de la familia Paguridae; el ermitaño común del Atlántico.",
        "Cuerpo blando y asimétrico dentro de una concha de gasterópodo; pinza derecha grande, usada de tapón.",
        "Zona intermareal y submareal rocosa del Atlántico nororiental y del Mediterráneo.",
        "Cambia de concha al crecer; come carroña y detritos; a veces lleva anémonas sobre la concha.",
        "Los demás cangrejos tienen caparazón duro; este tiene el abdomen blando y curvado.",
        "La anémona que transporta le protege y aprovecha los restos de su comida."
      ]
    },
    {
      "id": "perforatus-perforatus",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/perforatus-perforatus-1.webp",
        "img/perforatus-perforatus-2.webp"
      ],
      "nombre": "Perforatus perforatus",
      "alternativas": [
        "Balanus perforatus",
        "Bellota de mar",
        "Bellota de mar común"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Crustacea",
      "orden": "Balanomorpha (Balanidae)",
      "cientifico": "Perforatus perforatus",
      "pistas": [
        "Concha cónica de placas violáceas que forma bandas apretadas en las rocas de la orilla.",
        "Filtra con cirros cuando sube la marea y cierra al quedarse al descubierto."
      ],
      "info": [
        "Crustáceo cirrípedo de la familia Balanidae; emparentado con los cangrejos, no con los moluscos.",
        "Concha cónica de placas, violácea o parda, con base porosa; 1 a 2 cm; vive en bandas densas.",
        "Rocas del intermareal bajo y de la rompiente; Mediterráneo y Atlántico oriental.",
        "Filtra con los cirros cuando la marea lo cubre; es hermafrodita y vive en grupos densos.",
        "Balanus balanus es mayor y de superficie lisa; Chthamalus es más pequeño y gris.",
        "Su concha son placas que crecen con el animal; al bajar la marea cierra y guarda agua."
      ]
    },
    {
      "id": "velella-velella",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/velella-velella-1.webp",
        "img/velella-velella-2.webp"
      ],
      "nombre": "Velella velella",
      "alternativas": [
        "Velero",
        "Barquito de San Pedro",
        "Velella"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Hydrozoa",
      "orden": "Anthoathecata (Porpitidae)",
      "cientifico": "Velella velella",
      "pistas": [
        "Disco azul con cámara de aire y una cresta triangular que hace de vela sobre el agua.",
        "Es una colonia que deriva con el viento; en primavera miles varan en la costa."
      ],
      "info": [
        "Cnidario hidrozoo colonial de la familia Porpitidae; no es una medusa.",
        "Disco azul de 4 a 7 cm con cámara de aire y vela triangular; debajo, los pólipos.",
        "Superficie del mar en aguas templadas y cálidas de todo el mundo.",
        "Colonia flotante que deriva con el viento; cada vela orienta la colonia a un lado u otro.",
        "La medusa nada y tiene tentáculos largos; esta flota y su cuerpo es una colonia.",
        "En primavera, miles varan en las playas mediterráneas y atlánticas."
      ]
    },
    {
      "id": "spongia-officinalis",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/spongia-officinalis-1.webp",
        "img/spongia-officinalis-2.webp"
      ],
      "nombre": "Spongia officinalis",
      "alternativas": [
        "Esponja de baño",
        "Esponja común"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Porifera",
      "orden": "Dictyoceratida (Spongiidae)",
      "cientifico": "Spongia officinalis",
      "pistas": [
        "Masa negra o parda, rugosa, con ósculos grandes; elástica al apretarla y sin espículas duras.",
        "Filtra el agua por los poros; se pescó siglos para el aseo y hoy escasea."
      ],
      "info": [
        "Esponja del filo Porifera (clase Demospongiae); la esponja comercial clásica.",
        "Masa negra o parda, rugosa, con ósculos grandes; esqueleto de fibras de espongina, sin espículas duras.",
        "Fondos rocosos y con poca luz del Mediterráneo y del Atlántico oriental, de 1 a 100 m.",
        "Filtra el agua por los poros y retiene partículas; es hermafrodita y se regenera.",
        "Otras esponjas tienen espículas de sílice o caliza y son frágiles; esta es elástica y compresible.",
        "Se pescó durante siglos para el baño; hoy escasea y está protegida en muchas zonas."
      ]
    },
    {
      "id": "eunicella-verrucosa",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/eunicella-verrucosa-1.webp",
        "img/eunicella-verrucosa-2.webp"
      ],
      "nombre": "Eunicella verrucosa",
      "alternativas": [
        "Gorgonia rosa",
        "Abanico de mar"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Anthozoa",
      "orden": "Malacalcyonacea (Eunicellidae)",
      "cientifico": "Eunicella verrucosa",
      "pistas": [
        "Colonia ramificada en un solo plano, de tonos claros, con verrugas donde salen los pólipos.",
        "Filtra plancton; crece muy despacio y está amenazada por los arrastres y las anclas."
      ],
      "info": [
        "Cnidario antozoo colonial de la familia Eunicellidae; un coral blando.",
        "Colonia ramificada en un plano, de rosa a blanca, con verrugas y pólipos; hasta 50 cm.",
        "Fondos rocosos de 10 a 100 m del Atlántico nororiental y del Mediterráneo occidental.",
        "Filtra plancton con los pólipos; crece muy despacio y puede vivir décadas.",
        "Otras gorgonias, como Paramuricea, son más oscuras y ramificadas en varias direcciones.",
        "Está catalogada como Vulnerable por la UICN: los arrastres y las anclas destruyen sus colonias."
      ]
    },
    {
      "id": "ophioderma-longicaudum",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/ophioderma-longicaudum-1.webp",
        "img/ophioderma-longicaudum-2.webp"
      ],
      "nombre": "Ophioderma longicaudum",
      "alternativas": [
        "Ofiura",
        "Estrella quebradiza"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Ophiuroidea",
      "orden": "Ophiacanthida (Ophiodermatidae)",
      "cientifico": "Ophioderma longicaudum",
      "pistas": [
        "Disco central pequeño con cinco brazos largos y delgados que mueve para desplazarse.",
        "Se esconde en grietas de día y sale de noche; pierde brazos para escapar y los regenera."
      ],
      "info": [
        "Equinodermo de la clase Ophiuroidea, emparentado con las estrellas de mar.",
        "Disco central pequeño y cinco brazos largos y delgados de hasta 15 cm; pardo o rojizo.",
        "Fondos rocosos y arenosos, en grietas y bajo piedras; Mediterráneo y Atlántico oriental.",
        "Sale de noche a comer detritos y pequeños animales; se desplaza moviendo los brazos.",
        "La estrella de mar tiene brazos gruesos unidos al disco; esta los tiene finos y muy móviles.",
        "Pierde un brazo para escapar del depredador y lo regenera; de ahí su otro nombre."
      ]
    },
    {
      "id": "balistes-capriscus",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/balistes-capriscus-1.webp",
        "img/balistes-capriscus-2.webp"
      ],
      "nombre": "Balistes capriscus",
      "alternativas": [
        "Pez ballesta",
        "Gallo de mar",
        "Ballesta"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Tetraodontiformes",
      "cientifico": "Balistes capriscus",
      "pistas": [
        "Pez de cuerpo alto y comprimido, con una espina gruesa delante de la aleta dorsal que puede erizar.",
        "Sopla agua sobre la arena para descubrir erizos y dólares de arena; nada batiendo la segunda dorsal y la anal."
      ],
      "info": [
        "Pez teleósteo del orden Tetraodontiformes, familia Balistidae (los peces ballesta).",
        "Cuerpo alto y comprimido, piel gruesa con escamas duras, dos dorsales y una espina eréctil delante de la primera.",
        "Fondos rocosos, praderas marinas y pecios del Atlántico oriental y el Mediterráneo, hasta unos 100 m.",
        "Suele nadar batiendo la segunda dorsal y la anal; come moluscos, crustáceos y erizos y sopla agua para descubrirlos.",
        "El pez luna (Mola mola) tiene el cuerpo mucho más corto y redondeado y carece de espina dorsal libre.",
        "Puede morder y emitir sonidos; es apreciado en pesca deportiva y su carne se consume en algunas zonas."
      ]
    },
    {
      "id": "engraulis-encrasicolus",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/engraulis-encrasicolus-1.webp",
        "img/engraulis-encrasicolus-2.webp"
      ],
      "nombre": "Engraulis encrasicolus",
      "alternativas": [
        "Boquerón",
        "Anchoa",
        "Bocarte"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Clupeiformes",
      "cientifico": "Engraulis encrasicolus",
      "pistas": [
        "Pez pequeño y alargado, plateado con el lomo azul, que va en bancos enormes cerca de la costa.",
        "Su boca llega más atrás que la de los peces con los que se confunde; es la base de la pesca de cerco."
      ],
      "info": [
        "Pez teleósteo del orden Clupeiformes, familia Engraulidae.",
        "Cuerpo alargado y fusiforme de unos 12-15 cm (hasta 20 cm), plateado con banda dorsal azulada y boca grande.",
        "Aguas costeras y de plataforma del Atlántico oriental y el Mediterráneo; forma grandes bancos.",
        "Planctófago: filtra copépodos y larvas; desova en primavera y verano y vive pocos años.",
        "La sardina tiene el hocico más corto, manchas en el flanco y no alcanza ese tamaño de boca.",
        "Especie clave de la cadena trófica marina y muy pescada para consumo fresco y salazón."
      ]
    },
    {
      "id": "thunnus-alalunga",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/thunnus-alalunga-1.webp",
        "img/thunnus-alalunga-2.webp"
      ],
      "nombre": "Thunnus alalunga",
      "alternativas": [
        "Atún blanco",
        "Albacora",
        "Bonito del norte"
      ],
      "prioridad": "B",
      "comunidades": [
        "Asturias"
      ],
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Scombriformes",
      "cientifico": "Thunnus alalunga",
      "pistas": [
        "Gran nadador oceánico de cuerpo fusiforme, con aletas pectorales larguísimas que rebasan la segunda dorsal.",
        "Su carne es clara; cruza el Atlántico y el Mediterráneo en largas migraciones y come peces y calamares."
      ],
      "info": [
        "Pez teleósteo del orden Scombriformes, familia Scombridae (los túnidos).",
        "Cuerpo fusiforme y plateado, con pínulas tras la dorsal y la anal y pectorales larguísimas.",
        "Océano abierto templado y tropical, incluido el Mediterráneo; puede sumergirse varios cientos de metros.",
        "Gregario y migrador: recorre miles de kilómetros y se alimenta de peces, calamares y crustáceos.",
        "El atún rojo tiene las pectorales cortas y es mucho mayor; el listado muestra rayas en el vientre.",
        "Longevo: FishBase registra hasta 9 años y hay estimaciones teóricas de 15; muy pescado con palangre y cebo vivo, es el «bonito del norte» de las conserveras."
      ]
    },
    {
      "id": "petromyzon-marinus",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/petromyzon-marinus-1.webp",
        "img/petromyzon-marinus-2.webp"
      ],
      "nombre": "Petromyzon marinus",
      "alternativas": [
        "Lamprea marina",
        "Lamprea de mar"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Petromyzontida",
      "orden": "Petromyzontiformes",
      "cientifico": "Petromyzon marinus",
      "pistas": [
        "Animal anguiforme sin mandíbulas: su boca es una ventosa redonda con dientes córneos.",
        "Parásito de peces; remonta los ríos para desovar y muere después de la puesta."
      ],
      "info": [
        "Agnato (vertebrado sin mandíbulas) del orden Petromyzontiformes: no pertenece a los condrictios (Chondrichthyes, los tiburones y rayas) ni es un pez óseo, aunque su esqueleto es cartilaginoso.",
        "Cuerpo anguiforme de hasta 1 m, sin aletas pares, con siete aberturas branquiales a cada lado y boca en ventosa.",
        "Ríos y costas del Atlántico norte y del Mediterráneo occidental; pasa de 1 a 3 años en el mar y sube a los ríos.",
        "Se fija a peces con la ventosa, raspa tejidos y chupa sangre; al desovar remonta la corriente y muere tras la freza.",
        "La anguila tiene mandíbulas, aletas pectorales y no posee ventosa bucal.",
        "Está protegida en varios países europeos; en Galicia se cocina en empanada y es un plato tradicional."
      ]
    },
    {
      "id": "parablennius-gattorugine",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/parablennius-gattorugine-1.webp",
        "img/parablennius-gattorugine-2.webp"
      ],
      "nombre": "Parablennius gattorugine",
      "alternativas": [
        "Babosa de mar",
        "Blanquita",
        "Cabruza"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Blenniiformes",
      "cientifico": "Parablennius gattorugine",
      "pistas": [
        "Pez alargado de fondos rocosos, con dos penachos ramificados sobre los ojos y sin escamas.",
        "Vive entre grietas y charcos de la orilla, en el piso intermareal batido por las olas."
      ],
      "info": [
        "Pez teleósteo del orden Blenniiformes, familia Blenniidae.",
        "Hasta 30 cm, cuerpo alargado sin escamas, piel viscosa, color pardo rojizo con manchas y cirros ramificados sobre los ojos.",
        "Fondos rocosos, grietas y praderas del litoral somero del Atlántico oriental y el Mediterráneo.",
        "Omnívoro y territorial; se alimenta de algas y pequeños invertebrados y el macho cuida los huevos en una grieta.",
        "Otras blenias tienen cirros simples o carecen de ellos; su patrón de manchas también es distinto.",
        "Tolera bien las variaciones de salinidad y temperatura y aguanta fuera del agua si mantiene la piel húmeda."
      ]
    },
    {
      "id": "aspitrigla-cuculus",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/aspitrigla-cuculus-1.webp"
      ],
      "nombre": "Chelidonichthys cuculus",
      "alternativas": [
        "Aspitrigla cuculus",
        "Rubio",
        "Rubio menor"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Scorpaeniformes",
      "cientifico": "Chelidonichthys cuculus",
      "pistas": [
        "Pez de cabeza grande y acorazada cuyos radios de las pectorales parecen patas para andar por el fondo.",
        "Rosado por arriba y rojo vivo por abajo; gruñe con la vejiga natatoria al sacarlo del agua."
      ],
      "info": [
        "Pez teleósteo del orden Scorpaeniformes, familia Triglidae; antes se llamaba Aspitrigla cuculus.",
        "Cabeza grande con placas óseas, cuerpo rosado y vientre rojizo, y tres radios pectorales libres y gruesos.",
        "Fondos de arena, grava y roca entre 15 y 400 m (lo habitual, 30-250 m) del Atlántico oriental y el Mediterráneo.",
        "Recorre el fondo apoyado en esos radios, revuelve la arena y come crustáceos y peces pequeños.",
        "El rubio común (Chelidonichthys lucerna) es mayor y tiene pectorales muy grandes de color azul oscuro.",
        "Produce sonidos con la vejiga natatoria y es habitual en lonjas y mercados."
      ]
    },
    {
      "id": "cercis-siliquastrum",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/cercis-siliquastrum-1.webp",
        "img/cercis-siliquastrum-2.webp"
      ],
      "nombre": "Cercis siliquastrum",
      "alternativas": [
        "Árbol del amor",
        "Árbol de Judas",
        "Cercis"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Fabaceae",
      "cientifico": "Cercis siliquastrum",
      "pistas": [
        "Las flores rosadas brotan en racimos directamente del tronco y de las ramas viejas, antes que la hoja.",
        "Hojas redondeadas con forma de corazón; en otoño cuelgan legumbres planas y rojizas."
      ],
      "info": [
        "Fabáceas (Fabaceae), la familia de las leguminosas, con fruto en legumbre.",
        "Hojas orbiculares, acorazonadas en la base y enteras; flores rosadas en racimos; legumbres planas y rojizas.",
        "Sureste de Europa y Asia occidental; en España se cultiva y se asilvestra en jardines, paseos y ribazos.",
        "Caducifolio; florece de marzo a mayo antes de sacar las hojas; lo polinizan las abejas.",
        "Otros frutales de flor rosada (almendro, melocotonero) florecen en las ramillas, no en el tronco.",
        "Ornamental muy plantado; sus flores se comen en ensalada y el nombre popular alude a Judas."
      ]
    },
    {
      "id": "cornus-sanguinea",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/cornus-sanguinea-1.webp",
        "img/cornus-sanguinea-2.webp",
        "img/cornus-sanguinea-3.webp"
      ],
      "nombre": "Cornus sanguinea",
      "alternativas": [
        "Cornejo",
        "Cornejo sanguíneo",
        "Sanguiño"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Cornaceae",
      "cientifico": "Cornus sanguinea",
      "pistas": [
        "Arbusto de ramas rojizas en invierno y hojas opuestas con nervios que curvan hacia la punta.",
        "Flores blancas pequeñas en ramillete y bolitas negras azuladas que maduran en otoño."
      ],
      "info": [
        "Cornáceas (Cornaceae), familia de arbustos y arbolillos de hojas opuestas.",
        "Hojas ovadas con 3-5 pares de nervios curvos; flores blancas en corimbos; bayas negruzcas.",
        "Setos, bordes de bosque y riberas frescas de Europa; en España sobre todo en el norte y el centro.",
        "Caducifolio; floración primaveral polinizada por insectos; las aves dispersan las semillas.",
        "El cornejo macho (C. mas) es caducifolio y da flores amarillas antes que las hojas.",
        "Forma setos vivos; su madera, dura y flexible, sirvió para mangos y husos."
      ]
    },
    {
      "id": "araucaria-araucana",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/araucaria-araucana-1.webp",
        "img/araucaria-araucana-2.webp",
        "img/araucaria-araucana-3.webp"
      ],
      "nombre": "Araucaria araucana",
      "alternativas": [
        "Araucaria",
        "Pino araucano",
        "Pehuén",
        "Pino de Chile"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Gimnospermas",
      "orden": "Araucariaceae",
      "cientifico": "Araucaria araucana",
      "pistas": [
        "Conífera de tronco columnar cuyas ramas se cubren de escamas rígidas y punzantes.",
        "Sus semillas grandes y comestibles se tuestan; es el emblema vegetal de un país andino."
      ],
      "info": [
        "Araucariáceas (Araucariaceae), coníferas antiguas de hojas escuamiformes.",
        "Hojas triangulares, coriáceas y punzantes, imbricadas y persistentes muchos años; tronco recto y copa piramidal.",
        "Bosques de montaña de los Andes de Chile y Argentina; en España se planta en jardines y parques, sobre todo del norte.",
        "Dioica y perennifolia; los conos femeninos tardan dos o tres años en madurar y las semillas, grandes y sin ala, las dispersan animales.",
        "La araucaria de Norfolk (A. heterophylla) tiene hojas blandas y copa más ancha.",
        "Especie protegida y amenazada por los incendios; su piñón fue alimento básico de los mapuches."
      ]
    },
    {
      "id": "aquilegia-vulgaris",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/aquilegia-vulgaris-1.webp",
        "img/aquilegia-vulgaris-2.webp",
        "img/aquilegia-vulgaris-3.webp"
      ],
      "nombre": "Aquilegia vulgaris",
      "alternativas": [
        "Colombina",
        "Aquilegia",
        "Aguileña"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Ranunculaceae",
      "cientifico": "Aquilegia vulgaris",
      "pistas": [
        "Flor colgante de cinco pétalos, cada uno con un largo espolón curvado por detrás.",
        "Hojas divididas en foliolos redondeados; vive en bosques frescos y prados de montaña."
      ],
      "info": [
        "Ranunculáceas (Ranunculaceae), familia de plantas de flores vistosas y jugos acres.",
        "Flores azul-violáceas, rosadas o blancas con cinco espolones nectaríferos; hojas biternadas de foliolos redondeados.",
        "Bosques, claros y prados húmedos de Europa; en España en montañas del norte y del este.",
        "Perenne; florece en primavera y la polinizan abejorros de lengua larga, que alcanzan el néctar del espolón.",
        "Otras aguileñas tienen flores más pequeñas o espolones más cortos y hojas distintas.",
        "Muy cultivada como ornamental; contiene alcaloides y se tomó en infusión, pero es tóxica."
      ]
    },
    {
      "id": "atropa-belladonna",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/atropa-belladonna-1.webp",
        "img/atropa-belladonna-2.webp",
        "img/atropa-belladonna-3.webp"
      ],
      "nombre": "Atropa belladonna",
      "alternativas": [
        "Belladona",
        "Belladona común",
        "Atropa"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Solanaceae",
      "cientifico": "Atropa belladonna",
      "pistas": [
        "Hierba de flores acampanadas pardas o moradas y bayas negras brillantes, muy venenosa entera.",
        "Hojas ovales y enteras; medra en claros y bordes de bosque sobre suelos calizos."
      ],
      "info": [
        "Solanáceas (Solanaceae), la familia de la patata y el tomate, con alcaloides.",
        "Flores solitarias acampanadas, pardas por fuera y verdosas por dentro; bayas negras del tamaño de una cereza.",
        "Claros, bordes de bosque y pastos de montaña de Europa y Asia occidental; en España en Pirineos y cordilleras del norte.",
        "Perenne; floración estival; contiene atropina y escopolamina, que bloquean la acetilcolina.",
        "Otras solanáceas tienen flores en ramillete o frutos rojos; aquí la flor es solitaria y acampanada.",
        "Mortal si se ingiere; de ella se obtiene la atropina, usada en oftalmología y como antídoto."
      ]
    },
    {
      "id": "daucus-carota",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/daucus-carota-1.webp",
        "img/daucus-carota-2.webp"
      ],
      "nombre": "Daucus carota",
      "alternativas": [
        "Zanahoria silvestre",
        "Zanahoria brava",
        "Daucus"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Apiaceae",
      "cientifico": "Daucus carota",
      "pistas": [
        "Umbelas blancas en forma de paraguas, a menudo con una sola florecilla púrpura en el centro.",
        "Hojas muy divididas y finas; es la pariente directa de una hortaliza de raíz naranja."
      ],
      "info": [
        "Apiáceas (Apiaceae), la familia del hinojo y el perejil, de flores en umbela.",
        "Hojas tripinnadas de foliolos finos; umbelas blancas con brácteas divididas; fruto en dos mericarpos con púas.",
        "Prados, cunetas y herbazales de Europa y Asia occidental; común en casi toda la Península y Baleares.",
        "Bienal; florece el segundo año y la polinizan moscas y escarabajos atraídos por la flor oscura central.",
        "La cicuta (Conium maculatum) tiene umbelas parecidas pero tallo manchado y olor desagradable.",
        "Es el antecesor de la hortaliza cultivada; la raíz joven es comestible y las semillas aromatizan licores."
      ]
    },
    {
      "id": "drosera-rotundifolia",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/drosera-rotundifolia-1.webp",
        "img/drosera-rotundifolia-2.webp"
      ],
      "nombre": "Drosera rotundifolia",
      "alternativas": [
        "Rocío del sol",
        "Drosera",
        "Rocío del sol de hojas redondas"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Droseraceae",
      "cientifico": "Drosera rotundifolia",
      "pistas": [
        "Roseta pegada al suelo, con limbos casi circulares cubiertos de pelillos rojos y gotas brillantes.",
        "Atrapa y digiere insectos; vive en turberas ácidas y encharcadas entre el esfagno."
      ],
      "info": [
        "Droseráceas (Droseraceae), familia de plantas carnívoras de hojas glandulosas.",
        "Hojas en roseta basal, redondeadas, con tentáculos rojos que segregan mucílago; flores blancas en un escapo.",
        "Turberas y suelos ácidos encharcados de Europa y Norteamérica; en España, escasa, en montañas húmedas.",
        "Perenne; las hojas atrapan insectos y los digieren con enzimas; forma yemas de invierno.",
        "Otras especies del género tienen hojas alargadas o más estrechas; esta las tiene redondas.",
        "Indicadora de turberas bien conservadas; en algunos países está protegida."
      ]
    },
    {
      "id": "eryngium-maritimum",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/eryngium-maritimum-1.webp",
        "img/eryngium-maritimum-2.webp",
        "img/eryngium-maritimum-3.webp"
      ],
      "nombre": "Eryngium maritimum",
      "alternativas": [
        "Cardo marino",
        "Cardo de mar",
        "Eryngium"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Apiaceae",
      "cientifico": "Eryngium maritimum",
      "pistas": [
        "Planta de hojas azuladas, duras y espinosas, dispuestas en abanico sobre la arena de playa.",
        "Cabezuelas globosas de flores pálidas rodeadas de brácteas pinchudas; vive en dunas."
      ],
      "info": [
        "Apiáceas (Apiaceae), aunque por su aspecto parezca un cardo, con flores en cabezuela.",
        "Hojas coriáceas, glaucas, con dientes espinosos; capítulos azulados con brácteas y bractéolas rígidas.",
        "Dunas y arenales costeros del Atlántico y del Mediterráneo; en España en casi todo el litoral.",
        "Perenne y rizomatosa; florece en verano; su cutícula cerosa y sus espinas la protegen de la arena y el viento.",
        "Otros cardos marinos tienen hojas verdes y flores en capítulo con lígulas; aquí el capítulo es globoso.",
        "En dunas fija la arena y es especie protegida; antaño se confitaban sus raíces."
      ]
    },
    {
      "id": "helichrysum-stoechas",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/helichrysum-stoechas-1.webp",
        "img/helichrysum-stoechas-2.webp",
        "img/helichrysum-stoechas-3.webp"
      ],
      "nombre": "Helichrysum stoechas",
      "alternativas": [
        "Siempreviva",
        "Perpetua",
        "Helichrysum"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Asteraceae",
      "cientifico": "Helichrysum stoechas",
      "pistas": [
        "Matilla de hojas estrechas y blanquecinas, con cabezuelas amarillas que no se marchitan.",
        "Aromática y de ramas grises; crece en matorrales secos y soleados, a menudo junto al litoral."
      ],
      "info": [
        "Asteráceas (Asteraceae), familia de la margarita, con flores en capítulo.",
        "Hojas lineales cubiertas de pelos blancos; capítulos amarillos agrupados en corimbo; brácteas secas y papiráceas.",
        "Matorrales secos, tomillares y arenales del Mediterráneo occidental; centro, este y sur de la Península y Baleares.",
        "Perenne; florece de primavera a verano; sus aceites esenciales atraen insectos y repelen herbívoros.",
        "Otras asteráceas amarillas tienen hojas verdes y capítulos con lígulas visibles.",
        "Aromática medicinal en infusiones; sus capítulos duran secos y se usan en ramos y popurríes."
      ]
    },
    {
      "id": "briza-media",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/briza-media-1.webp",
        "img/briza-media-2.webp"
      ],
      "nombre": "Briza media",
      "alternativas": [
        "Grama temblona",
        "Briza"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Poaceae",
      "cientifico": "Briza media",
      "pistas": [
        "Hierba de espiguillas colgantes con forma de corazón que se mueven con el aire.",
        "Forma matas sueltas en prados y pastos; sus espigas son verdes y luego pajizas."
      ],
      "info": [
        "Poáceas (Poaceae), la familia de los cereales y las gramíneas.",
        "Espiguillas ovoides y acorazonadas, colgantes de un raquis fino; hojas planas y glaucas; panícula abierta.",
        "Prados, pastos y claros sobre suelos calizos de Europa; en España en el norte y las montañas del centro.",
        "Perenne y cespitosa; polinización por el viento; las espiguillas oscilan con la brisa y sueltan las semillas.",
        "La briza mayor tiene espiguillas mucho mayores y más triangulares.",
        "Forraje pobre; sus espiguillas secas se usan en ramos de flores secas."
      ]
    },
    {
      "id": "davallia-canariensis",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/davallia-canariensis-1.webp",
        "img/davallia-canariensis-2.webp"
      ],
      "nombre": "Davallia canariensis",
      "alternativas": [
        "Helecho canario",
        "Davallia"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Pteridofitas",
      "orden": "Davalliaceae",
      "cientifico": "Davallia canariensis",
      "pistas": [
        "Frondes triangulares, finamente divididas y correosas, sobre un rizoma grueso cubierto de pelos.",
        "Trepa por rocas sombrías y troncos de la Macaronesia y del suroeste peninsular."
      ],
      "info": [
        "Davaliáceas (Davalliaceae), familia de pteridofitos de rizoma escamoso.",
        "Frondes tripinnadas, triangulares y coriáceas; rizoma rastrero, grueso y lanoso; soros en el borde de los foliolos.",
        "Roquedos y troncos sombríos y húmedos de Canarias, Madeira y el suroeste de la Península.",
        "Perenne; se reproduce por esporas y se extiende por el rizoma, que trepa por la roca.",
        "Otros pteridofitos de roca tienen frondes enteras o poco divididas y rizoma fino, sin la capa lanosa.",
        "Ornamental de interior y de sombra; se conoce como pata de liebre por el rizoma peludo."
      ]
    },
    {
      "id": "cystopteris-fragilis",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/cystopteris-fragilis-1.webp",
        "img/cystopteris-fragilis-2.webp"
      ],
      "nombre": "Cystopteris fragilis",
      "alternativas": [
        "Helecho frágil",
        "Cystopteris"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Pteridofitas",
      "orden": "Cystopteridaceae",
      "cientifico": "Cystopteris fragilis",
      "pistas": [
        "Frondes pequeñas, tiernas y muy divididas, de tallo quebradizo, en grietas sombrías.",
        "Soros redondos cubiertos por una fina membrana; medra entre piedras, muros y rocas calizas."
      ],
      "info": [
        "Cistopteridáceas (Cystopteridaceae), familia de pteridofitos de soros redondos con indusio.",
        "Frondes lanceoladas, dos o tres veces divididas, de textura fina; pecíolo frágil; soros pequeños y redondos.",
        "Grietas de roca, muros, taludes y bosques sombreados; cosmopolita y común en la Península y Baleares.",
        "Perenne de vida corta; se reproduce por esporas; desaparece en verano en sitios secos y rebrota con la humedad.",
        "Otros pteridofitos pequeños de roca tienen soros alargados o frondes menos divididas.",
        "No tiene uso medicinal; delata humedad y sombra en muros y roquedos."
      ]
    },
    {
      "id": "grimmia-pulvinata",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/grimmia-pulvinata-1.webp",
        "img/grimmia-pulvinata-2.webp",
        "img/grimmia-pulvinata-3.webp"
      ],
      "nombre": "Grimmia pulvinata",
      "alternativas": [
        "Grimmia",
        "Musgo de cojín",
        "Musgo pulvinado"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Plantae",
      "grupo": "Bryophyta",
      "orden": "Grimmiaceae",
      "cientifico": "Grimmia pulvinata",
      "pistas": [
        "Almohadillas semiesféricas verde-grisáceas sobre piedras y muros, con pelos blancos en las puntas.",
        "Aguanta sequías largas; sus cápsulas salen sobre un pedicelo curvado y quedan ocultas entre las hojas."
      ],
      "info": [
        "Grimmiáceas (Grimmiaceae), familia de briofitos de roca y ambientes secos.",
        "Cojines hemisféricos, densos; hojas con un largo pelo hialino en el ápice; cápsulas ovoides sobre seta corta y curva.",
        "Rocas, muros, tejados y hormigón de todo el mundo; abundantísima en la Península y Baleares.",
        "Perenne y poiquilohídrica: se seca y revive con la humedad; se reproduce por esporas.",
        "Otras especies del género forman cojines sin el pelo blanco tan marcado o con cápsulas erguidas.",
        "Coloniza muros y rocas desnudas; tolera la contaminación y sirve para estudiar la humedad ambiental."
      ]
    },
    {
      "id": "himanthalia-elongata",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/himanthalia-elongata-1.webp",
        "img/himanthalia-elongata-2.webp",
        "img/himanthalia-elongata-3.webp"
      ],
      "nombre": "Himanthalia elongata",
      "alternativas": [
        "Alga de cintas",
        "Espagueti de mar",
        "Himanthalia"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Algas pardas",
      "orden": "Himanthaliaceae",
      "cientifico": "Himanthalia elongata",
      "pistas": [
        "En la franja de marea, un botón pequeño del que salen tiras largas, estrechas, pardas y flexibles.",
        "Se recoge en el noroeste para comer; sus tiras se cuecen como pasta."
      ],
      "info": [
        "Himantaliáceas (Himanthaliaceae), feofíceas propias del Atlántico.",
        "Talo en dos fases: un botón o disco de fijación y unas cintas largas y dicótomas que llevan los órganos reproductores.",
        "Rocas del intermareal batido del Atlántico; costas de Galicia, Asturias, Cantabria, País Vasco y Portugal.",
        "Alga parda de ciclo típicamente bienal; el botón se forma el primer año y las cintas reproductoras, el segundo, en invierno y primavera.",
        "Otras feofíceas tienen talo acintado ramificado desde la base, sin el botón que forma las cintas.",
        "Se cosecha con licencia y se vende fresca o seca; es un recurso pesquero en Galicia."
      ]
    },
    {
      "id": "dolomia",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "sedimentaria",
      "imagenes": [
        "img/dolomia-1.webp",
        "img/dolomia-2.webp"
      ],
      "nombre": "Dolomía",
      "alternativas": [
        "Dolomita (roca)",
        "Dolostona"
      ],
      "prioridad": "B",
      "comunidades": [
        "Andalucía"
      ],
      "pistas": [
        "Roca carbonatada de grano fino, parda o gris, que forma bancos espesos y duros.",
        "Solo reacciona con el ácido si se pulveriza; de ahí que su polvo se llame harina."
      ],
      "info": [
        "Roca sedimentaria carbonatada: dolomía.",
        "Más de la mitad de dolomita, CaMg(CO3)2, con algo de calcita, cuarzo o yeso.",
        "Grano fino, masiva o en bancos; a veces porosa por disolución.",
        "Se forma al sustituir la caliza por magnesio (dolomitización) o por precipitación directa.",
        "La caliza efervesce con el ácido y es más blanda; la dolomía apenas reacciona en bloque.",
        "Árido, fundente y piedra de construcción; aflora en la Cordillera Bética y en los Pirineos."
      ]
    },
    {
      "id": "esquisto-micaceo",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "metamorfica",
      "imagenes": [
        "img/esquisto-micaceo-1.webp",
        "img/esquisto-micaceo-2.webp"
      ],
      "nombre": "Esquisto micáceo",
      "alternativas": [
        "Esquisto de mica",
        "Micaesquisto"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "pistas": [
        "Roca brillante que se parte en hojas finas, como un libro de láminas.",
        "Sus láminas son escamas brillantes y cuarzo; al frotarla suelta destellos."
      ],
      "info": [
        "Roca metamórfica: esquisto micáceo, de grado medio.",
        "Cuarzo y micas (moscovita y biotita), con clorita y a veces granate.",
        "Esquistosidad fina: hojas brillantes que se separan en láminas.",
        "Procede de lutitas y arcillas deformadas por presión y calor dirigidos.",
        "La filita es más sedosa y de grano menor; el gneis alterna bandas claras y oscuras.",
        "Poco usada como piedra de obra; muy abundante en el Macizo Ibérico y el Sistema Central."
      ]
    },
    {
      "id": "esquisto-granatifero",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "metamorfica",
      "imagenes": [
        "img/esquisto-granatifero-1.webp",
        "img/esquisto-granatifero-2.webp"
      ],
      "nombre": "Esquisto granatífero",
      "alternativas": [
        "Esquisto con granates",
        "Esquisto de granate"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "pistas": [
        "Láminas brillantes con bolitas rojizas y duras incrustadas, como granos de mijo.",
        "Se separa en hojas y las bolitas rayan el vidrio por su gran dureza."
      ],
      "info": [
        "Roca metamórfica: esquisto con granates, de grado medio a alto.",
        "Micas y cuarzo con granate almandino; puede llevar estaurolita o cianita.",
        "Granates rojizos en relieve sobre una matriz micácea muy brillante.",
        "Nace de pelitas ricas en alúmina sometidas a más calor que un esquisto normal.",
        "El esquisto micáceo común no tiene granates; aquí se ven a simple vista.",
        "Indica condiciones del metamorfismo; aparece en Galicia y en la sierra de Guadarrama."
      ]
    },
    {
      "id": "travertino",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "sedimentaria",
      "imagenes": [
        "img/travertino-1.webp"
      ],
      "nombre": "Travertino",
      "alternativas": [
        "Toba calcárea",
        "Travertino calcáreo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "pistas": [
        "Piedra clara y esponjosa, llena de agujeros alargados y bandas.",
        "Se forma donde el agua cargada de calcio pierde gas y suelta carbonato."
      ],
      "info": [
        "Roca sedimentaria carbonatada: travertino, una toba calcárea.",
        "Calcita con huecos, moldes de plantas e impurezas de hierro.",
        "Bandas claras y porosas, con oquedades alargadas y aspecto esponjoso.",
        "Precipita el carbonato al perder CO2 aguas ricas en calcio, en fuentes y cascadas.",
        "La caliza es compacta y sin poros; el mármol está cristalizado y no tiene huecos.",
        "Piedra decorativa y de construcción; se forma en fuentes y ríos calcáreos de la Península."
      ]
    },
    {
      "id": "pudinga",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "sedimentaria",
      "imagenes": [
        "img/pudinga-1.webp",
        "img/pudinga-2.webp"
      ],
      "nombre": "Pudinga",
      "alternativas": [
        "Conglomerado",
        "Pudding stone"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "pistas": [
        "Piedras redondeadas de colores, del tamaño de garbanzos, pegadas en una pasta.",
        "Los cantos están gastados por el roce: viajaron mucho antes de cementarse."
      ],
      "info": [
        "Roca sedimentaria detrítica: pudinga, un conglomerado de cantos redondeados.",
        "Cantos de rocas variadas, de más de 2 mm, unidos por una matriz arenosa o calcárea.",
        "Grano grueso; los cantos se ven a simple vista y a veces se desprenden.",
        "Se consolida a partir de gravas de ríos y playas, tras mucho transporte.",
        "La brecha tiene cantos angulosos; en la pudinga están redondeados por el roce.",
        "Árido y piedra de construcción; aparece en abanicos aluviales y terrazas fluviales."
      ]
    },
    {
      "id": "bufo-bufo",
      "tipo": "animal",
      "categoria": "Anfibios",
      "imagenes": [
        "img/bufo-bufo-1.webp",
        "img/bufo-bufo-2.webp"
      ],
      "nombre": "Bufo bufo",
      "alternativas": [
        "Sapo común",
        "Sapo europeo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Asturias"
      ],
      "reino": "Animalia",
      "grupo": "Amphibia",
      "orden": "Anura",
      "cientifico": "Bufo bufo",
      "pistas": [
        "Anfibio de piel verrugosa y pardo-grisáceo que camina más que salta; croa en charcas en primavera.",
        "Glándulas venenosas en los hombros (parotoides); pasa el día escondido bajo piedras y troncos."
      ],
      "info": [
        "Anfibio anuro de la familia Bufonidae.",
        "Hasta 15 cm; piel seca, verrugosa y pardo-grisácea; glándulas parotoides prominentes detrás de los ojos.",
        "Bosques, prados, jardines y parques de casi toda Europa; necesita charcas o estanques para reproducirse.",
        "Nocturno y terrestre fuera de la época de cría; se alimenta de insectos, gusanos y caracoles.",
        "El sapo de espuelas (Pelobates cultripes) tiene pupila vertical y espolones en las patas traseras; el sapo común, no.",
        "Protegido por normativa europea; frecuente atropello en migraciones de primavera hacia los puntos de agua."
      ]
    },
    {
      "id": "lissotriton-boscai",
      "tipo": "animal",
      "categoria": "Anfibios",
      "imagenes": [
        "img/lissotriton-boscai-1.webp",
        "img/lissotriton-boscai-2.webp"
      ],
      "nombre": "Lissotriton boscai",
      "alternativas": [
        "Tritón ibérico",
        "Tritón de Bosca"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Amphibia",
      "orden": "Caudata",
      "cientifico": "Lissotriton boscai",
      "pistas": [
        "Pequeño anfibio de cola aplanada y piel lisa; el macho en celo muestra membranas entre los dedos traseros.",
        "Vive solo en la mitad oeste de la Península; charcas y fuentes frías del norte y oeste."
      ],
      "info": [
        "Anfibio urodelo de la familia Salamandridae.",
        "Unos 8-9 cm; dorso pardo o verdoso con manchas oscuras; vientre naranja o amarillo con manchas oscuras o patrón variable; macho en celo con cresta baja y membranas palmeadas.",
        "Charcas, abrevaderos y cursos lentos con vegetación del norte y oeste de la Península Ibérica.",
        "Acuático en primavera y terrestre el resto del año; come insectos, larvas y pequeños crustáceos.",
        "El tritón jaspeado (Triturus marmoratus) es mayor, verde con manchas oscuras y cresta alta en el macho; el ibérico es más pequeño y pardo.",
        "Endemismo ibérico protegido; vulnerable a la pérdida de puntos de agua y la introducción de peces en charcas."
      ]
    },
    {
      "id": "phoenicurus-ochruros",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/phoenicurus-ochruros-1.webp",
        "img/phoenicurus-ochruros-2.webp"
      ],
      "nombre": "Phoenicurus ochruros",
      "alternativas": [
        "Colirrojo tizón"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Passeriformes",
      "cientifico": "Phoenicurus ochruros",
      "pistas": [
        "Pájaro pequeño de cola rojiza que mueve constantemente; macho negro oscuro y cola rojiza.",
        "Se posa en tejados, muros y rocas; se le oye cantar desde puntos altos en primavera."
      ],
      "info": [
        "Ave paseriforme de la familia Muscicapidae (los papamoscas y afines).",
        "Unos 14 cm; macho negro oscuro con cola rojiza y mancha blanca en las alas; hembra parda con cola roja.",
        "Zonas rocosas, acantilados, pueblos y ciudades; nidifica en grietas de muros y edificios.",
        "Insectívoro; caza insectos en vuelo y en el suelo; migración parcial en las poblaciones del norte.",
        "El colirrojo real (Phoenicurus phoenicurus) tiene la cara y el pecho naranja rojizo; el tizón, negro.",
        "Común y extendido; no amenazado; se ha adaptado bien a entornos urbanos."
      ]
    },
    {
      "id": "pyrrhula-pyrrhula",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/pyrrhula-pyrrhula-1.webp",
        "img/pyrrhula-pyrrhula-2.webp"
      ],
      "nombre": "Pyrrhula pyrrhula",
      "alternativas": [
        "Pincho real",
        "Camachuelo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Passeriformes",
      "cientifico": "Pyrrhula pyrrhula",
      "pistas": [
        "Pájaro regordete de pico corto y grueso; macho con pecho rojo y cara negra.",
        "Vive en bosques y parques; su canto es un silbido suave y melancólico."
      ],
      "info": [
        "Ave paseriforme de la familia Fringillidae (los pinzones).",
        "Unos 15-18 cm; macho con cabeza y nuca negras, mejillas y pecho rojizos, lomo gris y pico corto y grueso.",
        "Bosques de coníferas y mixtos, parques y jardines con arbustos de Europa y Asia templada.",
        "Se alimenta de semillas, brotes y bayas; su pico grueso rompe semillas duras; cría en arbustos o árboles.",
        "El pinzón vulgar (Fringilla coelebs) es más esbelto, con barras blancas en las alas y sin cara negra.",
        "Común y estable; no amenazado; frecuente en comederos de jardín en invierno."
      ]
    },
    {
      "id": "sterna-paradisaea",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/sterna-paradisaea-1.webp",
        "img/sterna-paradisaea-2.webp"
      ],
      "nombre": "Sterna paradisaea",
      "alternativas": [
        "Charrán ártico",
        "Gaviota ártica"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Charadriiformes",
      "cientifico": "Sterna paradisaea",
      "pistas": [
        "Ave marina pequeña de pico rojo y cola larga y bifurcada; recorre enormes distancias en sus migraciones.",
        "Cría en el extremo norte y pasa el invierno en el extremo sur del planeta."
      ],
      "info": [
        "Ave caradriforme de la familia Laridae (las gaviotas y charranes).",
        "Unos 33-39 cm; cuerpo blanco y gris claro, pico y patas rojos, cola muy larga y profundamente bifurcada.",
        "Nidifica en el Ártico circumpolar e inverna en el mar alrededor de la Antártida; migración transoceánica.",
        "Pesca pequeños peces y crustáceos en superficie; anida en colonias en costas y tundra.",
        "El charrán común (Sterna hirundo) es más grande, con pico rojo pero cola menos bifurcada y alas más anchas.",
        "Realiza la migración más larga de cualquier animal: hasta 70.000 km al año; no amenazado globalmente."
      ]
    },
    {
      "id": "aquila-chrysaetos",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/aquila-chrysaetos-1.webp",
        "img/aquila-chrysaetos-2.webp"
      ],
      "nombre": "Aquila chrysaetos",
      "alternativas": [
        "Águila real",
        "Águila dorada"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Accipitriformes",
      "cientifico": "Aquila chrysaetos",
      "pistas": [
        "Gran ave rapaz de alas largas y anchas, con dorso marrón dorado en la nuca; caza presas medianas.",
        "Vive en montañas y zonas abiertas; construye nidos enormes en riscos o árboles altos."
      ],
      "info": [
        "Ave rapaz de la familia Accipitridae.",
        "Hasta 90 cm de longitud y 1,9-2,3 m de envergadura; plumaje marrón oscuro con reflejos dorados en la nuca; cola larga y ancha.",
        "Montañas, zonas rocosas y abiertas de Europa, Asia y América del Norte; en España, sierras y sistemas montañosos.",
        "Depredador de conejos, liebres, marmotas y aves medianas; caza en vuelo planeado o posado en riscos.",
        "El buitre leonado (Gyps fulvus) es más grande, con cabeza calva y cuello plumoso; el águila real tiene cabeza plumada.",
        "Protegido y en recuperación; amenazado por envenenamiento, electrocución y molestias en la cría."
      ]
    },
    {
      "id": "falco-peregrinus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/falco-peregrinus-1.webp",
        "img/falco-peregrinus-2.webp"
      ],
      "nombre": "Falco peregrinus",
      "alternativas": [
        "Halcón peregrino",
        "Halcon pilgrim"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Falconiformes",
      "cientifico": "Falco peregrinus",
      "pistas": [
        "Rapaz de espalda gris azulada y bigote negro; el ave más rápida en su picado en busca de presas.",
        "Nidifica en acantilados y edificios altos; caza otras aves en vuelo."
      ],
      "info": [
        "Ave rapaz de la familia Falconidae.",
        "Unos 40-50 cm; espalda gris azulada, barriga blanca con barras negras, bigote negro característico y alas largas y puntiagudas.",
        "Cosmopolita; acantilados, costas y ciudades con edificios altos; en España, norte y este de la Península.",
        "Caza aves en vuelo con picados vertiginosos de más de 300 km/h; anida en salientes de roca o edificios.",
        "El halcón común (Falco tinnunculus) es más pequeño, con cola rojiza y castaña y sin bigote negro tan marcado.",
        "Recuperado tras el descenso por pesticidas; protegido; sensible a molestias en la época de cría."
      ]
    },
    {
      "id": "milvus-milvus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/milvus-milvus-1.webp",
        "img/milvus-milvus-2.webp"
      ],
      "nombre": "Milvus milvus",
      "alternativas": [
        "Milan real",
        "Milano"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Accipitriformes",
      "cientifico": "Milvus milvus",
      "pistas": [
        "Rapaz de cola profundamente bifurcada y plumaje rufo; vuela planeando con alas en forma de V.",
        "Carroñero y depredador oportunista; frecuenta vertederos y campiña abierta."
      ],
      "info": [
        "Ave rapaz de la familia Accipitridae.",
        "Unos 60-70 cm; plumaje rufo pardo, cabeza grisácea y cola larga, profundamente bifurcada en vuelo.",
        "Europa y norte de África; en España, norte y centro de la Península y Baleares; zonas abiertas con árboles.",
        "Carroñero y cazador oportunista: carroña, pequeños vertebrados, insectos y desechos; anida en árboles.",
        "El milano negro (Milvus migrans) es más oscuro, con cola menos bifurcada y cabeza más oscura; el real es más rufo.",
        "Globalmente en Preocupación Menor (LC), pero en España está catalogado En Peligro de Extinción; en declive por envenenamiento y pérdida de hábitat."
      ]
    },
    {
      "id": "sylvia-atricapilla",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/sylvia-atricapilla-1.webp",
        "img/sylvia-atricapilla-2.webp"
      ],
      "nombre": "Sylvia atricapilla",
      "alternativas": [
        "Curruca capirotada",
        "Curruca de cabeza negra"
      ],
      "prioridad": "B",
      "comunidades": [
        "Asturias"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Passeriformes",
      "cientifico": "Sylvia atricapilla",
      "pistas": [
        "Pájaro pequeño de canto melodioso; el macho lleva la coronilla oscura y el cuerpo gris.",
        "Vive en bosques y matorrales con arbustos; se alimenta de insectos y bayas."
      ],
      "info": [
        "Ave paseriforme de la familia Sylviidae (las currucas).",
        "Unos 13-15 cm; macho con cabeza negra, cara gris y cuerpo gris oliváceo; hembra con cabeza marrón.",
        "Bosques, matorrales, parques y jardines de Europa, Asia occidental y África septentrional.",
        "Insectívoro en verano y frugívoro en otoño e invierno; canta desde lo alto de arbustos; migra en el norte.",
        "La curruca común (Sylvia communis) tiene la cabeza gris en el macho, no negra, y una zona blanca en las plumas exteriores de la cola.",
        "Común y extendido; no amenazado; poblaciones estables en Europa."
      ]
    },
    {
      "id": "corvus-corone",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/corvus-corone-1.webp",
        "img/corvus-corone-2.webp"
      ],
      "nombre": "Corvus corone",
      "alternativas": [
        "Corneja negra"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Passeriformes",
      "cientifico": "Corvus corone",
      "pistas": [
        "Pájaro grande y totalmente negro, inteligente y gregario; grazna fuerte y áspero.",
        "Omnívoro y oportunista; vive en campos, pueblos y ciudades de toda Europa."
      ],
      "info": [
        "Ave paseriforme de la familia Corvidae (los cuervos y urracas).",
        "Unos 45-47 cm; plumaje íntegramente negro con brillo azulado o verdoso, pico fuerte y negro, cola cuadrada.",
        "Campos abiertos, bosques, parques y zonas urbanas de Europa y Asia occidental; residente todo el año.",
        "Omnívoro muy oportunista: carroña, insectos, pequeños vertebrados, huevos, semillas y desechos humanos.",
        "El cuervo (Corvus corax) es mucho mayor, con pico más fuerte y cuneiforme y cola en cuña; la corneja es más pequeña.",
        "Común y no amenazado; muy adaptable a entornos modificados por el ser humano."
      ]
    },
    {
      "id": "neophron-percnopterus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/neophron-percnopterus-1.webp",
        "img/neophron-percnopterus-2.webp"
      ],
      "nombre": "Neophron percnopterus",
      "alternativas": [
        "Alimoche común",
        "Buitre egipcio"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Accipitriformes",
      "cientifico": "Neophron percnopterus",
      "pistas": [
        "Ave carroñera pequeña de plumaje blanco y cara amarilla; cola en cuña y vuelo ágil sobre campiña abierta.",
        "Se alimenta de carroña y huevos; usa piedras para romper avestruces u otros huevos grandes."
      ],
      "info": [
        "Ave rapaz de la familia Accipitridae.",
        "Unos 60 cm; plumaje blanco con alas negras en la punta, cara amarilla sin plumas y cola en cuña; pico ligeramente curvado.",
        "Zonas abiertas con acantilados y roquedos de Europa, África y Asia; en España, peninsular y Baleares; migra a África.",
        "Oroñero de carroña, huevos y pequeños animales; famoso por usar piedras para romper huevos de avestruz.",
        "El buitre leonado (Gyps fulvus) es mucho mayor, sin cara amarilla desnuda y cola corta; el alimoche es más pequeño y blanco.",
        "Globalmente En Peligro (EN); en España es Vulnerable en el territorio peninsular y En Peligro la subespecie canaria; amenazado por envenenamiento, electrocución y pérdida de hábitat."
      ]
    },
    {
      "id": "circaetus-gallicus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/circaetus-gallicus-1.webp",
        "img/circaetus-gallicus-2.webp"
      ],
      "nombre": "Circaetus gallicus",
      "alternativas": [
        "Culebrera europea",
        "Águila culebrera"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Accipitriformes",
      "cientifico": "Circaetus gallicus",
      "pistas": [
        "Rapaz de cabeza grande y plumaje pardo claro por abajo con bandas oscuras; especialista en serpientes.",
        "Vuela planeando sobre campiña abierta y matorral en busca de reptiles."
      ],
      "info": [
        "Ave rapaz de la familia Accipitridae.",
        "Unos 62-67 cm; cabeza grande y redondeada, plumaje pardo claro por abajo con barras oscuras, alas largas y anchas.",
        "Zonas abiertas con matorral, encinares y zonas de transición de Europa, África y Asia; en España, peninsular.",
        "Se alimenta casi exclusivamente de serpientes y otros reptiles; caza en vuelo planeado o posado en postes.",
        "El aguilucho lagunero (Circus aeruginosus) es más esbelto, con cola larga y alas en diedro; la culebrera tiene cabeza grande y cuello corto.",
        "Protegido; poblaciones estables o en leve recuperación; sensible a la molestia en la cría y al envenenamiento."
      ]
    },
    {
      "id": "seccion-axonema",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/seccion-axonema-1.webp"
      ],
      "nombre": "Sección axonema de cilio o flagelo",
      "alternativas": [
        "Axonema",
        "Cilio en sección",
        "Flagelo en sección"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Eukaryota",
      "grupo": "Cilio y flagelo",
      "orden": "Axonema",
      "pistas": [
        "Microtubos en anillo: nueve dobletes alrededor de un par central, en corte transversal.",
        "Organelo de movimiento celular con par central y dobletes periféricos en corte transversal."
      ],
      "info": [
        "Corte transversal de axonema 9+2: el 9+2 es la arquitectura típica de cilios y flagelos motiles de células eucariotas, no un orgánulo exclusivo de protoctistas.",
        "Microscopía electrónica de transmisión; aumento de varios miles de x.",
        "Nueve dobletes de microtubos en anillo alrededor de dos microtubos centrales; nexinas y brazos de dineína.",
        "El cilio primario suele presentar axonema 9+0, sin par central; un anillo incompleto no es un axonema 9+2.",
        "Estructura celular que genera el movimiento de cilios y flagelos por deslizamiento de microtubos.",
        "Cilios y flagelos de células eucariotas de muchos grupos: epitelios respiratorios, espermatozoides y protistas."
      ]
    },
    {
      "id": "tricoma-peltado",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/tricoma-peltado-1.webp"
      ],
      "nombre": "Tricoma peltado",
      "alternativas": [
        "Tricoma",
        "Pelo vegetal"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Plantae",
      "grupo": "Tejido vegetal",
      "orden": "Epidermis",
      "pistas": [
        "Estructura epidérmica con tallo corto y cabeza ancha en forma de disco o paraguas.",
        "Se encuentra en hojas de olivo y otras plantas; reduce la pérdida de agua."
      ],
      "info": [
        "Pelo vegetal pluricelular de la epidermis, con cabeza en forma de disco o escudo sobre un tallo.",
        "Microscopio de luz o contraste de fase; aumento de 100 a 400x.",
        "Cabeza ancha y plana unida por un corto tallo a la epidermis; el del olivo es no glandular, sin capacidad secretora.",
        "El tricoma simple es un solo pelo alargado; el glandular tiene una cabeza secretora distinta.",
        "Protege contra herbívoros, reduce la transpiración y refleja la luz; los tricomas glandulares, distintos, secretan sustancias aromáticas.",
        "Epidermis de hojas y tallos de plantas como el olivo y otras especies mediterráneas."
      ]
    },
    {
      "id": "helvella-crispa",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/helvella-crispa-1.webp",
        "img/helvella-crispa-2.webp"
      ],
      "nombre": "Helvella crispa",
      "alternativas": [
        "Lorchel blanca",
        "Helvella",
        "Silla de montar blanca"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León",
        "Cataluña"
      ],
      "reino": "Fungi",
      "grupo": "Ascomicetos",
      "orden": "Helvellaceae",
      "cientifico": "Helvella crispa",
      "pistas": [
        "Seta de color crema de sombrero lobulado y plegado, con el pie surcado.",
        "Crece en bosques de hayas en primavera y otoño; hay que cocerla antes de comerla."
      ],
      "info": [
        "Ascomiceto del orden Pezizales, familia Helvellaceae.",
        "Seta de color blanco crema, con sombrero lobulado y plegado, y pie surcado; carne fina y quebradiza.",
        "Bosques de frondosas, especialmente hayedos, en suelo rico en materia orgánica; primavera y otoño.",
        "Saprófita de madera en descomposición; el sombrero es hueco y el pie está surcado longitudinalmente.",
        "El helvella de cuerno (H. lacunosa) es más oscuro y de pie más delgado; esta es blanca y robusta.",
        "Comestible tras cocción; cruda es tóxica por giromitrina."
      ]
    },
    {
      "id": "usnea-florida",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/usnea-florida-1.webp",
        "img/usnea-florida-2.webp"
      ],
      "nombre": "Usnea florida",
      "alternativas": [
        "Barba de viejo",
        "Usnea",
        "Lentejuela"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia",
        "Asturias"
      ],
      "reino": "Fungi",
      "grupo": "Ascomicetos",
      "orden": "Parmeliaceae",
      "cientifico": "Usnea florida",
      "pistas": [
        "Líquen colgante y filiforme, gris-verdoso, que cuelga de ramas de árboles.",
        "Bioindicador de aire limpio; crece muy lentamente y es sensible a la contaminación."
      ],
      "info": [
        "Líquen folioso-fruticuloso de hongo ascomicete y alga verde, familia Parmeliaceae.",
        "Talo colgante y filiforme, gris-verdoso, con soros en los bordes de las ramas; sin corteza bien definida.",
        "Ramas y troncos de árboles en bosques húmedos y de aire limpio; común en el norte peninsular.",
        "Simbiosis de hongo y alga; crece muy lentamente y se reproduce por fragmentos y soredios.",
        "Usnea barbata tiene el talo más rígido y con una cuerda central visible; esta es más flexible.",
        "Bioindicador de calidad del aire; usado tradicionalmente por sus propiedades antibióticas."
      ]
    },
    {
      "id": "morchella-conica",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/morchella-conica-1.webp",
        "img/morchella-conica-2.webp"
      ],
      "nombre": "Morchella conica",
      "alternativas": [
        "Morilla cónica",
        "Morchella",
        "Morilla de cono"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León",
        "Aragón"
      ],
      "reino": "Fungi",
      "grupo": "Ascomicetos",
      "orden": "Morchellaceae",
      "cientifico": "Morchella conica",
      "pistas": [
        "Seta de sombrero cónico y hueco, con hoyuelos, que aparece en primavera.",
        "Excelente comestible tras cocción; cruda es tóxica y no se debe comer."
      ],
      "info": [
        "Ascomiceto del orden Pezizales, familia Morchellaceae.",
        "Seta de sombrero cónico con hoyuelos y hoyuelos, hueca por dentro, y pie blanquecino; esporas en ascos.",
        "Bosques, claros y lugares quemados, en primavera; aparece tras incendios o en suelos perturbados.",
        "Saprófita o simbionte; el sombrero es cónico y alargado, más que redondeado.",
        "La morilla común (M. esculenta) tiene el sombrero más redondeado; esta es más cónica y alargada.",
        "Excelente comestible tras cocción; cruda es tóxica."
      ]
    },
    {
      "id": "fuligo-septica",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/fuligo-septica-1.webp",
        "img/fuligo-septica-2.webp"
      ],
      "nombre": "Fuligo septica",
      "alternativas": [
        "Leche de luna",
        "Escama de bruja",
        "Fuligo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia",
        "Castilla y León"
      ],
      "reino": "Protoctista",
      "grupo": "Micozoos",
      "orden": "Physaraceae",
      "cientifico": "Fuligo septica",
      "pistas": [
        "Masas amarillentas y espumosas que se mueven sobre troncos y mantillo tras la lluvia.",
        "No es un hongo sino un moho limoso; aparece y desaparece en pocos días."
      ],
      "info": [
        "Moho limoso (Myxomycetes), orden Physarales; no es un hongo verdadero.",
        "Masas amarillentas o blancas, espumosas y gelatinosas, que se mueven lentamente sobre materia orgánica.",
        "Troncos podridos, mantillo y césped, especialmente tras lluvias; común en toda España.",
        "Amoebozoo que se alimenta de bacterias y esporas; forma esporangios para reproducirse por esporas.",
        "No es un hongo: es un micozoo sin paredes de quitina en su fase móvil y se desplaza como ameba.",
        "Curiosidad natural; aparece tras la lluvia y desaparece en pocos días; no tiene uso alimentario."
      ]
    },
    {
      "id": "dasypogon-diadema",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/dasypogon-diadema-1.webp",
        "img/dasypogon-diadema-2.webp"
      ],
      "nombre": "Dasypogon diadema",
      "alternativas": [
        "Mosca lobo",
        "Asilidae"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Diptera",
      "cientifico": "Dasypogon diadema",
      "pistas": [
        "Vuela y captura otros insectos en pleno aire usando sus patas fuertes y cuerpo peludo.",
        "Tiene una depresión entre los ojos grandes y un pico corto para perforar a sus presas."
      ],
      "info": [
        "Díptero braquísero de la familia Asilidae, moscas lobo o asesinas.",
        "Cuerpo grande y velludo, cabeza con depresión entre ojos y pico corto; patas fuertes con cerdas.",
        "Prados abiertos, claros de bosque y zonas soleadas de Europa; espera presas sobre vegetación.",
        "Depredador voraz de otros insectos (moscas, abejas, avispas) que captura en vuelo e inyecta enzimas digestivas.",
        "Se distingue de otros dípteros por tamaño, vellosidad y pico corto entre ojos enormes.",
        "No pica a humanos; ayuda a controlar poblaciones de insectos en el ecosistema."
      ]
    },
    {
      "id": "carabus-galicianus",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/carabus-galicianus-1.webp",
        "img/carabus-galicianus-2.webp"
      ],
      "nombre": "Carabus galicianus",
      "alternativas": [
        "Escarabajo terrestre gallego",
        "Carábido de Galicia"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Coleoptera",
      "cientifico": "Carabus galicianus",
      "pistas": [
        "Insecto grande y metálico verde o azul, propio del noroeste de la Península.",
        "Sin alas funcionales; corre por el suelo de bosques y matorrales del noroeste."
      ],
      "info": [
        "Coleóptero carábido de la familia Carabidae, género Carabus, propio de Galicia.",
        "Escarabajo grande (20-30 mm), de color metálico verde-azulado, sin alas desarrolladas; patas fuertes para correr.",
        "Bosques de robles, castaños y matorrales del noroeste de España; suelo con hojarasca.",
        "Depredador nocturno de otros invertebrados (caracoles, gusanos, insectos); adulto y larva cazan en el suelo.",
        "Otros Carabus son más grandes o de otros colores; este es endémico del noroeste peninsular.",
        "Indicador de bosques bien conservados; su presencia señala hábitats de calidad."
      ]
    },
    {
      "id": "graphosoma-lineatum",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/graphosoma-lineatum-1.webp",
        "img/graphosoma-lineatum-2.webp"
      ],
      "nombre": "Graphosoma lineatum",
      "alternativas": [
        "Pepinillo",
        "Chinche de rayas",
        "Graphosoma italicum"
      ],
      "prioridad": "B",
      "comunidades": [
        "Madrid",
        "La Rioja"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Hemiptera",
      "cientifico": "Graphosoma lineatum",
      "pistas": [
        "Insecto escudo rojo con marcas negras al longo del cuerpo; forma de escudo amplio y plano.",
        "Vive sobre plantas de umbelíferas (hinojo, zanahoria, apio) en verano."
      ],
      "info": [
        "Hemíptero de la familia Pentatomidae, chinches escudo con forma de escudo y olor característico.",
        "Cuerpo rojo brillante con marcas negras en tórax y élitros; forma de escudo amplio y plano.",
        "Matorrales, prados y bordes de camino con umbelíferas en el sur y centro de Europa.",
        "Se alimenta de savia de plantas; chupa con su pico los tallos y frutos de las umbelíferas.",
        "Sus colores avisan de mal sabor (aposematismo); otras chinches escudo son verdes o marrones.",
        "No es peligroso para el ser humano; su olor defensivo es desagradable pero no tóxico."
      ]
    },
    {
      "id": "pulex-irritans",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/pulex-irritans-1.webp"
      ],
      "nombre": "Pulex irritans",
      "alternativas": [
        "Pulga humana",
        "Pulga"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Siphonaptera",
      "cientifico": "Pulex irritans",
      "pistas": [
        "Insecto pequeño sin alas y de salto poderoso; parasita de mamíferos y aves.",
        "Cuerpo marrón oscuro comprimido lateralmente; patas traseras enormes para saltar entre pelos."
      ],
      "info": [
        "Insecto de la familia Pulicidae, ectoparásito hematófago de mamíferos y aves.",
        "Cuerpo de 1-4 mm, marrón oscuro, comprimido lateralmente, sin alas; patas traseras muy largas para saltar.",
        "Cosmopolita; vive en el pelaje de mamíferos (perros, cerdos, humanos) y en sus nidos o lechos.",
        "Se alimenta de sangre; sus picaduras causan picazón y pueden transmitir patógenos.",
        "Más grande que otras pulgas domésticas; sus saltos son proporcionalmente mayores que los de cualquier otro animal.",
        "Su saliva causa reacciones alérgicas en algunos huéspedes; controlada con antiparasitarios e higiene."
      ]
    },
    {
      "id": "scarabaeus-sp",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/scarabaeus-sp-1.webp"
      ],
      "nombre": "Scarabaeus sp.",
      "alternativas": [
        "Escarabajo del estiércol",
        "Escarabajo pelotero"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Coleoptera",
      "cientifico": "Scarabaeus sp.",
      "pistas": [
        "Insecto negro y brillante que forma bolas de excremento animal y las rueda con patas traseras.",
        "Habita en prados y pastizales con ganado; entierra el excremento para abonar el suelo."
      ],
      "info": [
        "Coleóptero de la familia Scarabaeidae, escarabajos peloteros que entierran estiércol.",
        "Cuerpo negro y brillante, de 15-30 mm, patas delanteras con dientes para cavar; antenas en abanico.",
        "Prados, pastizales y zonas abiertas con mamíferos herbívoros; Europa y Mediterráneo.",
        "Se alimenta de estiércol; forma bolas que entierra para alimentar a sus larvas, abonando y aireando el suelo.",
        "Se diferencia de otros escarabeidos por hacer bolas de estiércol y su cuerpo negro sin pubescencia.",
        "En el antiguo Egipto era símbolo de resurrección y renacimiento (escarabajo sagrado)."
      ]
    },
    {
      "id": "bombus-terrestris",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/bombus-terrestris-1.webp"
      ],
      "nombre": "Bombus terrestris",
      "alternativas": [
        "Abejorro terrestre",
        "Abejorro de cola amarilla"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Hymenoptera",
      "cientifico": "Bombus terrestris",
      "pistas": [
        "Insecto grande y peludo con bandas de colores claros; vive en colonias bajo tierra.",
        "Polinizador clave de tomates, arándanos y flores silvestres; vibra las flores para soltar polen."
      ],
      "info": [
        "Himénoptero de la familia Apidae, abejorro social de colonias anuales con reina, obreras y zánganos.",
        "Cuerpo grande y peludo de 15-22 mm, negro con dos bandas amarillas y cola blanca; zumbido característico.",
        "Prados, jardines y campos de toda Europa; nidos bajo tierra en madrigueras de roedores o bajo losas.",
        "Se alimenta de néctar y polen; poliniza con «vibración» (sonicación) flores como tomate y arándano.",
        "Más grande y peludo que las abejas melíferas; la cola blanca lo distingue de otros abejorros de cola rojiza.",
        "Importante polinizador comercial en invernaderos; sus poblaciones están en declive por pesticidas y pérdida de hábitat."
      ]
    },
    {
      "id": "brintesia-circe",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/brintesia-circe-1.webp"
      ],
      "nombre": "Brintesia circe",
      "alternativas": [
        "Satyrido grande",
        "Mariposa parda con banda blanca"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Brintesia circe",
      "pistas": [
        "Insecto alado con manchas oscuras en alas anteriores y ocelos en posteriores.",
        "Vuela en verano por matorrales y bordes de bosque del sur de Europa; vuelo rápido y errático."
      ],
      "info": [
        "Lepidóptero de la familia Nymphalidae, subfamilia Satyrinae, mariposas pardas o satíridas.",
        "Mariposa de 50-60 mm de envergadura, alas pardas con banda blanca ancha en anteriores y ocelos en posteriores.",
        "Matorrales, bordes de bosque y claros del sur de Europa y norte de África; vuela en verano.",
        "La oruga se alimenta de gramíneas; el adulto chupa néctar de flores y a veces savia de árboles heridos.",
        "Se distingue de otras satíridas por su tamaño grande y banda blanca en alas anteriores.",
        "No está amenazada; es común en hábitats mediterráneos y de bosque abierto."
      ]
    },
    {
      "id": "calliteara-pudibunda",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/calliteara-pudibunda-1.webp"
      ],
      "nombre": "Calliteara pudibunda",
      "alternativas": [
        "Palomilla tusa pálida",
        "Oruga peluda de haya"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Calliteara pudibunda",
      "pistas": [
        "Polilla de alas claras y cuerpo velludo; su larva tiene cuatro grupos de cerdas en el lomo.",
        "La larva se alimenta de hojas de varios árboles caducifolios como el roble."
      ],
      "info": [
        "Lepidóptero de la familia Erebidae, subfamilia Lymantriinae, polillas de tussocks u orugas peludas.",
        "Polilla de alas pálidas (amarillento-beige) con cuerpo y patas muy peludos; antenas del macho plumosas.",
        "Bosques de caducifolios (haya, roble, abedul), parques y jardines de Europa; vuelo nocturno en primavera y verano.",
        "La oruga es muy peluda con cuatro mechones de cerdas negras en el dorso; se alimenta de hojas de muchos árboles.",
        "Se reconoce por su color pálido y pelaje abundante; otras polillas de la familia son más oscuras.",
        "Los pelos de la oruga pueden causar irritación en la piel humana; no es plaga grave excepto en masas."
      ]
    },
    {
      "id": "ebolavirus-sp",
      "tipo": "histologia",
      "categoria": "Microorganismos",
      "imagenes": [
        "img/ebolavirus-sp-1.webp"
      ],
      "nombre": "Virus del Ébola",
      "alternativas": [
        "Ebola",
        "Filovirus"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Heunggongvirae",
      "grupo": "Monjiviricetes",
      "orden": "Mononegavirales",
      "cientifico": "Orthoebolavirus sp.",
      "pistas": [
        "Particula filiforme, en forma de hilo o de lazo, solo visible al microscopio electronico.",
        "Provoca fiebre hemorragica grave; se transmite por contacto con fluidos corporales."
      ],
      "info": [
        "Virus de la familia Filoviridae, orden Mononegavirales, forma filiforme o en lazo.",
        "Microscopía electron de transmision; aumento de decenas de miles de x.",
        "Particula filamentosa de hasta 1400 nm con nucleocapside en espiral y envoltura lipoproteica.",
        "El virus del Marburg es tambien filovirus pero tiene morfologia y antigenicidad distintas.",
        "Infecta celulas del hospedador, replica su ARN y causa fiebre hemorragica viral.",
        "Se transmite por contacto con fluidos corporales de personas infectadas o animales reserva."
      ]
    },
    {
      "id": "patella-pellucida",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/patella-pellucida-1.webp"
      ],
      "nombre": "Patella pellucida",
      "alternativas": [
        "Lapa de rayos azules",
        "Lapa azul"
      ],
      "prioridad": "B",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Gastropoda",
      "orden": "Patellogastropoda",
      "cientifico": "Patella pellucida",
      "pistas": [
        "Molusco con concha cónica pequeña y líneas brillantes; vive sobre algas del litoral.",
        "Concha translúcida y brillante con marcas de color; se alimenta de algas en la zona intermareal."
      ],
      "info": [
        "Gasterópodo marino de la familia Patellidae, las lapas o lapas de concha cónica.",
        "Concha pequeña (2-3 cm), cónica, translúcida y brillante con líneas iridiscentes radiantes; pie grande y musculoso.",
        "Zona intermareal de costas rocosas del Atlántico nororiental; vive exclusivamente sobre algas pardas como Laminaria.",
        "Herbívoro; raspa algas y microalgas de la superficie de las frondas con su rádula.",
        "Más pequeña y con líneas de color que otras lapas; la lapa común es mayor y gris, sin líneas de color.",
        "Su concha es frágil y se rompe fácilmente; es sensible a la contaminación y se usa como bioindicador."
      ]
    },
    {
      "id": "pinna-fragilis",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/pinna-fragilis-1.webp"
      ],
      "nombre": "Pinna fragilis",
      "alternativas": [
        "Nácara frágil",
        "Pinna común"
      ],
      "prioridad": "B",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Pteriida",
      "cientifico": "Atrina fragilis",
      "pistas": [
        "Molusco bivalvo grande con concha alargada, puntiaguda y delicada; se entierra verticalmente en fondos blandos del mar.",
        "Produce hilos de seda marina para anclarse; la concha es delicada y se rompe con facilidad."
      ],
      "info": [
        "Bivalvo marino de la familia Pinnidae, las nácaras o pinnas; Atrina fragilis es el nombre actual.",
        "Concha grande (30-50 cm), alargada, triangular y muy frágil, de color pardo oscuro; se entierra verticalmente en el sedimento.",
        "Fondos blandos (arena y fango) del Mediterráneo y el Atlántico occidental; desde el litoral hasta profundidades moderadas.",
        "Filtroador; se alimenta de partículas orgánicas suspendidas en el agua que filtra con sus branquias.",
        "Más grande y frágil que otras pinnas; su nombre cambió de Pinna fragilis a Atrina fragilis por revisión taxonómica.",
        "Poblaciones en declive por pesca, anclaje y degradación de hábitats; protegida en algunas zonas del Mediterráneo."
      ]
    },
    {
      "id": "pteria-hirundo",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/pteria-hirundo-1.webp"
      ],
      "nombre": "Pteria hirundo",
      "alternativas": [
        "Ostra alada",
        "Pteria"
      ],
      "prioridad": "B",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Pteriida",
      "cientifico": "Pteria hirundo",
      "pistas": [
        "Molusco bivalvo con concha alargada y extensiones laterales; vive anclado en fondos marinos someros.",
        "Concha con extensiones laterales que le dan forma de ave en vuelo; se fija con hilos de byssus."
      ],
      "info": [
        "Bivalvo marino de la familia Pteriidae, las ostras aladas; concha irregular con extensiones aladas laterales.",
        "Concha alargada con «alas» en ambos extremos y superficie escamosa; se ancla al sustrato con byssus (hilos proteicos).",
        "Fondos rocosos y de arena del Mediterráneo y el Atlántico oriental; zona infralitoral hasta unos 100 m de profundidad.",
        "Filtroador; se alimenta de plancton y partículas orgánicas que filtra del agua con sus branquias.",
        "Se diferencia de las ostras verdaderas (Ostreidae) por su concha alada y su forma más alargada e irregular.",
        "No es de interés comercial importante; se encuentra ocasionalmente en redes de pesca de arrastre."
      ]
    },
    {
      "id": "aequipecten-opercularis",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/aequipecten-opercularis-1.webp"
      ],
      "nombre": "Aequipecten opercularis",
      "alternativas": [
        "Vieira pequeña",
        "Volandeira",
        "Escalopa"
      ],
      "prioridad": "B",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Pectinida",
      "cientifico": "Aequipecten opercularis",
      "pistas": [
        "Bivalvo con concha en forma de abanico y radios marcados; nada abriendo y cerrando las valvas.",
        "De valor comercial; se pesca para consumo humano en Europa; su carne es blanca y apreciada."
      ],
      "info": [
        "Bivalvo marino de la familia Pectinidae, las vieiras o estacas; concha en forma de abanico con radios.",
        "Concha redondeada en forma de abanico de 5-8 cm, con radios marcados y oreletas desiguales en el umbo; colores variables.",
        "Fondos arenosos y fangosos del Atlántico nororiental, el Canal de la Mancha y el Mar del Norte; hasta unos 200 m.",
        "Filtroador de plancton; puede nadar a corto plazo abriendo y cerrando las valvas para escapar de depredadores.",
        "Más pequeña que la vieira grande (Pecten maximus) y con radios más marcados; es una especie comercial importante.",
        "Su población se gestiona con tallas mínimas y veda en zonas de reproducción para asegurar la sostenibilidad pesquera."
      ]
    },
    {
      "id": "trivia-monacha",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/trivia-monacha-1.webp"
      ],
      "nombre": "Trivia monacha",
      "alternativas": [
        "Cauri europeo",
        "Cauri manchado"
      ],
      "prioridad": "B",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Gastropoda",
      "orden": "Littorinimorpha",
      "cientifico": "Trivia monacha",
      "pistas": [
        "Caracol marino pequeño con concha brillante y lisa, sin espirales visibles, de color pardo con puntos oscuros.",
        "Vive en costas rocosas del Atlántico; se alimenta de ascidias y otros invertebrados sésiles."
      ],
      "info": [
        "Gasterópodo marino de la familia Triviidae, los cauris europeos; concha brillante y esmaltada.",
        "Concha pequeña (1-2 cm), lisa y brillante, de color pardo o rosado con manchas oscuras; espiral no visible externamente.",
        "Costas rocosas del Atlántico nororiental, desde Noruega hasta Senegal, y el Mediterráneo; bajo piedras en el intermareal.",
        "Se alimenta de ascidias y otros invertebrados marinos sésiles; la manto cubre la concha manteniéndola brillante.",
        "Más pequeña que el cauri tigre y con manchas menos llamativas; su concha es esmaltada por el manto.",
        "No es de interés comercial; es apreciada por coleccionistas de conchas por su brillo y forma."
      ]
    },
    {
      "id": "turritella-sp",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/turritella-sp-1.webp"
      ],
      "nombre": "Turritella sp.",
      "alternativas": [
        "Caracol torre",
        "Caracol rosca"
      ],
      "prioridad": "B",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Gastropoda",
      "orden": "Littorinimorpha",
      "cientifico": "Turritella sp.",
      "pistas": [
        "Gasterópodo marino con concha alta y alargada en espiral, como una columna; vive enterrado en arenas marinas.",
        "Concha con muchas vueltas y surcos; se entierra en fondos arenosos y se alimenta filtrando el agua."
      ],
      "info": [
        "Gasterópodo marino de la familia Turritellidae, con concha alta, alargada y en espiral como una torre.",
        "Concha alta y alargada de 2-5 cm con muchas vueltas y surcos espirales; abertura ovalada y sifón corto.",
        "Fondos arenosos y fangosos marinos de todo el mundo; entrañada en la arena, solo la cabeza y el pie sobresalen.",
        "Filtroador; se alimenta de partículas orgánicas y microrganismos que filtra del agua mientras está enterrada.",
        "Se distingue de otros gasterópodos marinos por su concha alta en espiral con muchas vueltas y surcos marcados.",
        "Sus conchas fósiles son comunes en depósitos marinos antiguos; algunas especies forman «turritelas» en rocas sedimentarias."
      ]
    },
    {
      "id": "anemonia-viridis",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/anemonia-viridis-1.webp"
      ],
      "nombre": "Anemonia viridis",
      "alternativas": [
        "Anémona de aguamarina",
        "Anémona de aguamala",
        "Actinia viridis"
      ],
      "prioridad": "B",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Anthozoa",
      "orden": "Actiniaria",
      "cientifico": "Anemonia viridis",
      "pistas": [
        "Cnidario marino con tentáculos verdes y puntiagudos; vive fijo en rocas del Mediterráneo y Atlántico.",
        "Al extender los tentáculos parece una flor; al tocarlos los recoge y queda como una bola gelatinosa."
      ],
      "info": [
        "Cnidario de la familia Actiniidae, anémona de mar con tentáculos verdes y puntiagudos.",
        "Cuerpo cilíndrico fijado al sustrato con disco basal; tentáculos verdes y puntiagudos con cnidocitos urticantes.",
        "Rocas y paredes de la zona intermareal y somera del Mediterráneo y el Atlántico europeo; aguanta la bajamar con tentáculos recogidos.",
        "Carnívora; captura pequeños peces e invertebrados con los cnidocitos de sus tentáculos y los lleva a la boca central.",
        "Sus tentáculos verdes y puntiagudos la distinguen de otras anémonas de tentáculos más cortos o de otros colores.",
        "Su picadura es urticante pero no peligrosa para el ser humano; causa picazón y enrojecimiento leve."
      ]
    },
    {
      "id": "clavelina-lepadiformis",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/clavelina-lepadiformis-1.webp"
      ],
      "nombre": "Clavelina lepadiformis",
      "alternativas": [
        "Ampolla de mar",
        "Ascidia bombillo",
        "Tunicado de bombilla"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Ascidiacea",
      "orden": "Enterogona",
      "cientifico": "Clavelina lepadiformis",
      "pistas": [
        "Colonia marina transparente con forma de pequeña bolsa; vive en grupos sobre rocas y algas del litoral.",
        "Cada individuo tiene dos sifones visibles y el cuerpo es translúcido, casi como vidrio de colores pálidos."
      ],
      "info": [
        "Tunicado (cordado marino) de la familia Clavelinidae, forma colonias de individuos translúcidos tipo ampolla.",
        "Colonia de zooides individuales de 2-4 cm, transparentes como vidrio, con forma de pequeña ampolla; dos sifones por individuo.",
        "Rocas, algas y estructuras sumergidas del litoral del Atlántico nororiental y el Mediterráneo; desde la superficie hasta unos 20 m.",
        "Filtroador; aspira agua por el sifón inhalante, filtra partículas orgánicas con su branquio y expulsa por el sifón exhalante.",
        "Se distingue de otras ascidias por su cuerpo transparente y forma de ampolla; vive en colonias, no es solitaria.",
        "Es una especie pionera que coloniza rápidamente superficies sumergidas; a veces es considerada biofouling en embarcaciones."
      ]
    },
    {
      "id": "corallium-rubrum",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/corallium-rubrum-1.webp"
      ],
      "nombre": "Corallium rubrum",
      "alternativas": [
        "Coral rojo",
        "Coral de joyería"
      ],
      "prioridad": "B",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Anthozoa",
      "orden": "Alcyonacea",
      "cientifico": "Corallium rubrum",
      "pistas": [
        "Cnidario colonial que forma ramas de color intenso; su esqueleto de calcita se usa para adornos desde la antigüedad.",
        "Vive en fondos rocosos oscuros del Mediterráneo, en cuevas y sobrehangs lejos de la luz directa del sol."
      ],
      "info": [
        "Cnidario anthozoo de la familia Coralliidae, el coral rojo precioso del Mediterráneo; colonia de pólipos con esqueleto de calcita.",
        "Colonia de pólipos pequeños con tentáculos blancos; el esqueleto es de color rojo intenso a rojo rosado, duro y ramificado.",
        "Fondos rocosos oscuros del Mediterráneo, en cuevas, oquedades y sobrehangs lejos de la luz directa; 10-300 m de profundidad.",
        "Sus pólipos capturan plancton del agua con sus tentáculos; crece muy lentamente (unos pocos mm al año).",
        "Se distingue de otros corales por su esqueleto rojo intenso usado en joyería; no tiene zooxantelas (no depende de la luz).",
        "Muy explotada históricamente para joyería; poblaciones en declive y protegida en varias áreas marinas del Mediterráneo."
      ]
    },
    {
      "id": "lepidorhombus-whiffiagonis",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/lepidorhombus-whiffiagonis-1.webp",
        "img/lepidorhombus-whiffiagonis-2.webp"
      ],
      "nombre": "Lepidorhombus whiffiagonis",
      "alternativas": [
        "Rabo de gallo",
        "Cornábre",
        "Rapante"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Pleuronectiformes",
      "cientifico": "Lepidorhombus whiffiagonis",
      "pistas": [
        "Plano de fondo marino, con ambos ojos en el lado izquierdo y boca grande con dientes agudos.",
        "Color pardo pardusco sobre arena y grava; vive en fondos blandos de la plataforma continental."
      ],
      "info": [
        "Pez teleósteo del orden Pleuronectiformes, familia Scophthalmidae (los lenguados de mar).",
        "Cuerpo aplanado, asimétrico, con ambos ojos situados en el lado izquierdo; boca grande y dientes afilados.",
        "Fondos de arena, grava y fango entre 100 y 700 m del Atlántico noreste y el Mediterráneo occidental.",
        "Depredador de peces pequeños, crustáceos y cefalópodos; caza emboscada sobre el fondo blando.",
        "El rodaballo (Scophthalmus maximus) tiene el cuerpo más romo y los ojos en el lado izquierdo también, pero con escamas óseas en la cabeza.",
        "Especie muy apreciada en gastronomía y pesquería comercial; su stock está muy explotado en algunas zonas."
      ]
    },
    {
      "id": "alosa-fallax",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/alosa-fallax-1.webp",
        "img/alosa-fallax-2.webp"
      ],
      "nombre": "Alosa fallax",
      "alternativas": [
        "Sábalo",
        "Alosa",
        "Sábalo del Atlántico"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Clupeiformes",
      "cientifico": "Alosa fallax",
      "pistas": [
        "Pez plateado y alargado con una mancha oscura tras las branquias; sube los ríos en primavera para desovar.",
        "Forma bancos en aguas costeras y de estuario; es migrador entre el mar y los cursos dulces."
      ],
      "info": [
        "Pez teleósteo del orden Clupeiformes, familia Alosidae (los sábalos y alosas).",
        "Cuerpo fusiforme y plateado de hasta 50 cm, con una mancha oscura tras la cubierta branquial y quilla ventral.",
        "Atlántico noreste, Mediterráneo y mares adyacentes; migra entre el mar y los ríos dulces para reproducirse.",
        "Se alimenta de plancton, pequeños crustáceos y larvas de peces; desova en primavera en tramos bajos de ríos.",
        "La sardina (Sardina pilchardus) es más pequeña, no remonta ríos y carece de quilla ventral tan marcada.",
        "Pescado comercial tradicional; globalmente en Preocupación Menor (UICN LC), pero muchas poblaciones locales están en declive por presas, contaminación y sobrepesca."
      ]
    },
    {
      "id": "scyliorhinus-canicula",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/scyliorhinus-canicula-1.webp",
        "img/scyliorhinus-canicula-2.webp"
      ],
      "nombre": "Scyliorhinus canicula",
      "alternativas": [
        "Pintarroja",
        "Gata"
      ],
      "prioridad": "A",
      "comunidades": [
        "Asturias",
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Chondrichthyes",
      "orden": "Carcharhiniformes",
      "cientifico": "Scyliorhinus canicula",
      "pistas": [
        "Pequeño tiburón de fondo con manchas oscuras sobre piel clara y dos aletas dorsales situadas muy atrás.",
        "Pone cápsulas huevas con filamentos ('merceditas') que se enredan en algas y rocas del fondo."
      ],
      "info": [
        "Elasmobranquio de la familia Scyliorhinidae, orden Carcharhiniformes; no es un pez óseo.",
        "Cuerpo esbelto con manchas marrón oscuras sobre fondo claro; piel áspera (dentículos dérmicos); dos dorsales pequeñas y atrasadas.",
        "Fondos arenosos o fangosos de la plataforma continental (20-400 m); Atlántico nororiental y Mediterráneo.",
        "Depredador nocturno de crustáceos, moluscos y peces pequeños; ovíparo, pone cápsulas con filamentos enrollados.",
        "El alitán (Scyliorhinus stellaris) es mayor, con manchas mayores; la musola (Mustelus) carece de manchas y tiene dorsales más grandes.",
        "Común en capturas accesorias; se usa en investigación y como cebo; no amenazada globalmente (UICN: menor preocupación)."
      ]
    },
    {
      "id": "fraxinus-excelsior",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/fraxinus-excelsior-1.webp",
        "img/fraxinus-excelsior-2.webp"
      ],
      "nombre": "Fraxinus excelsior",
      "alternativas": [
        "Fresno",
        "Fresno común",
        "Fresno de hoja ancha"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León",
        "Aragón"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Oleaceae",
      "cientifico": "Fraxinus excelsior",
      "pistas": [
        "Árbol de ribera con follaje compuesto y frutos alados que cuelgan en racimos.",
        "Florece antes de sacar el follaje; su madera blanca y elástica sirve para herramientas y muebles."
      ],
      "info": [
        "Oleáceas (Oleaceae), la familia del olivo y el jazmín.",
        "Hojas compuestas imparipinnadas de 7-13 folíolos aserrados; samaras aladas que cuelgan en racimos.",
        "Riberas, bosques húmedos y claros de Europa; en España en el norte y el centro, hasta 2000 m.",
        "Caducifolio; florece antes de las hojas en primavera; polinización por el viento y semillas aladas.",
        "El arce (Acer) tiene hojas opuestas pero palmeadas y frutos en sámara doble; el fresno tiene folíolos aserrados.",
        "Madera blanca, elástica y resistente, usada en herramientas y muebles; muy apreciada en ebanistería."
      ]
    },
    {
      "id": "quercus-rubra",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/quercus-rubra-1.webp",
        "img/quercus-rubra-2.webp"
      ],
      "nombre": "Quercus rubra",
      "alternativas": [
        "Roble americano",
        "Roble rojo",
        "Quercus"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia",
        "Asturias"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Fagaceae",
      "cientifico": "Quercus rubra",
      "pistas": [
        "Árbol de hojas lobuladas con puntas afiladas y bellotas de copa poco profunda.",
        "Sus hojas se vuelven rojas en otoño; es un árbol del este muy plantado aquí."
      ],
      "info": [
        "Fagáceas (Fagaceae), la familia de los robles, castaños y encinas.",
        "Hojas lobuladas con puntas afiladas y sin pelos; bellotas con copa poco profunda y escamas apretadas.",
        "Bosques mixtos del este de Norteamérica; en España se planta en jardines y repoblaciones del norte.",
        "Caducifolio; hojas rojas en otoño; bellotas maduran en dos años; polinización por el viento.",
        "El roble común (Q. robur) tiene lóbulos redondeados y copa de la bellota más larga; el roble americano es más puntiagudo.",
        "Madera apreciada en carpintería y tonelería; se planta como ornamental por su color otoñal."
      ]
    },
    {
      "id": "centaurea-aspera",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/centaurea-aspera-1.webp",
        "img/centaurea-aspera-2.webp"
      ],
      "nombre": "Centaurea aspera",
      "alternativas": [
        "Cardina",
        "Aza",
        "Centaurea"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla-La Mancha",
        "Andalucía"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Asteraceae",
      "cientifico": "Centaurea aspera",
      "pistas": [
        "Planta de tallos ásperos con capítulos púrpura y brácteas espinosas en matorrales secos.",
        "Florece en primavera y verano; sus flores atraen a abejas y mariposas."
      ],
      "info": [
        "Asteráceas (Asteraceae), la familia de las margaritas y los cardos.",
        "Planta de tallos y hojas ásperos; capítulos con flores púrpura y brácteas con punta espinosa.",
        "Matorrales secos, pastizales y bordes de camino del Mediterráneo; centro, este y sur de la Península.",
        "Anual o bienal; florece en primavera y verano; polinizada por insectos.",
        "Otros cardos tienen capítulos con lígulas o flores amarillas; aquí las flores son púrpura y los tallos ásperos.",
        "Planta silvestre sin uso culinario habitual; sus cabezas florales atraen a abejas y mariposas."
      ]
    },
    {
      "id": "lathraea-clandestina",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/lathraea-clandestina-1.webp",
        "img/lathraea-clandestina-2.webp"
      ],
      "nombre": "Lathraea clandestina",
      "alternativas": [
        "Tozalea",
        "Lathraea",
        "Orobanche"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia",
        "Asturias"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Orobanchaceae",
      "cientifico": "Lathraea clandestina",
      "pistas": [
        "Planta sin clorofila de flores purpúreas, oculta bajo tierra en riberas húmedas.",
        "Parásita de raíces de álamos y sauces; florece en primavera sin brotes verdes visibles."
      ],
      "info": [
        "Orobancháceas (Orobanchaceae), plantas parásitas de raíces de otros vegetales.",
        "Planta sin clorofila, de flores purpúreas ocultas bajo tierra o entre la hojarasca.",
        "Bosques y riberas húmedas de Europa occidental; norte y oeste de la Península.",
        "Parásita de raíces de álamos y sauces; florece en primavera antes que aparezcan los brotes aéreos.",
        "La dentaria (Lathraea squamaria) es más clara y parásita de avellano; esta es más oscura y de ribera.",
        "Planta micológica curiosidad; no tiene uso alimentario ni medicinal conocido."
      ]
    },
    {
      "id": "phlomis-lychnitis",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/phlomis-lychnitis-1.webp",
        "img/phlomis-lychnitis-2.webp"
      ],
      "nombre": "Phlomis lychnitis",
      "alternativas": [
        "Cándamo",
        "Phlomis",
        "Lámpara"
      ],
      "prioridad": "B",
      "comunidades": [
        "Andalucía",
        "Murcia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Lamiaceae",
      "cientifico": "Phlomis lychnitis",
      "pistas": [
        "Planta aromática de flores amarillas en verticilos y tallos cuadrados en matorrales.",
        "Florece en verano; sus hojas se usaban en infusiones digestivas tradicionales."
      ],
      "info": [
        "Lamiáceas (Lamiaceae), la familia de la menta y el romero.",
        "Planta de tallos cuadrados y hojas opuestas; flores amarillas en verticilanos densos.",
        "Matorrales y claros del Mediterráneo; sur y este de la Península y Baleares.",
        "Perenne; florece en verano; polinizada por abejas; aromática.",
        "El cándamo común (P. tuberosa) tiene flores en el tallo inferior y tubérculos; aquí son en la parte superior.",
        "Planta medicinal tradicional; sus hojas se usaban en infusiones digestivas."
      ]
    },
    {
      "id": "rhamnus-alaternus",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/rhamnus-alaternus-1.webp",
        "img/rhamnus-alaternus-2.webp"
      ],
      "nombre": "Rhamnus alaternus",
      "alternativas": [
        "Aladierno",
        "Aladierno macho",
        "Rhamnus"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cataluña",
        "Comunidad Valenciana"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Rhamnaceae",
      "cientifico": "Rhamnus alaternus",
      "pistas": [
        "Arbusto de hojas brillantes y bayas negras en matorrales mediterráneos.",
        "Sus bayas son tóxicas para el hombre; la madera servía para hacer carbón de fusil."
      ],
      "info": [
        "Rhamnáceas (Rhamnaceae), la familia de las espinacas y los espinos cervales.",
        "Arbusto de hojas opuestas, coriáceas y brillantes; bayas negras que maduran en otoño.",
        "Matorrales y bosques mediterráneos; sur, este y sur de la Península y Baleares.",
        "Perennifolio; florece en primavera; las aves dispersan las semillas de las bayas.",
        "El aladierno macho (R. alaternus) y hembra se distinguen por flores; el espino cerval (R. cathartica) tiene espinas y bayas en grupos.",
        "Sus bayas son tóxicas para el hombre; la madera se usó para hacer carbón de fusil."
      ]
    },
    {
      "id": "sideritis-hyssopifolia",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/sideritis-hyssopifolia-1.webp",
        "img/sideritis-hyssopifolia-2.webp"
      ],
      "nombre": "Sideritis hyssopifolia",
      "alternativas": [
        "Té de montaña",
        "Sideritis",
        "Manto de la Virgen"
      ],
      "prioridad": "B",
      "comunidades": [
        "Andalucía",
        "Castilla-La Mancha"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Lamiaceae",
      "cientifico": "Sideritis hyssopifolia",
      "pistas": [
        "Planta de cumbres de hojas pequeñas y flores blancas en cabezuelas densas.",
        "Aromática y resistente a la sequía; se usa para hacer infusiones y tés."
      ],
      "info": [
        "Lamiáceas (Lamiaceae), la familia de la menta y la salvia.",
        "Planta de hojas pequeñas y flores blancas o amarillas en cabezuelas densas.",
        "Rocalledas y matorrales secos de montaña del sur de España.",
        "Perenne; florece en primavera y verano; aromática y resistente a la sequía.",
        "Otras sideritis tienen flores más grandes o hojas más anchas; esta es de hojas pequeñas y montana.",
        "Se usa para hacer infusiones y tés de montaña; planta aromática tradicional."
      ]
    },
    {
      "id": "solanum-tuberosum",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/solanum-tuberosum-2.webp"
      ],
      "nombre": "Solanum tuberosum",
      "alternativas": [
        "Patata",
        "Papa",
        "Solanum"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia",
        "Castilla y León"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Solanaceae",
      "cientifico": "Solanum tuberosum",
      "pistas": [
        "Planta de flores blancas o violetas que produce tubérculos comestibles bajo tierra.",
        "Alimento básico cultivado en todo el mundo; sus partes verdes son tóxicas."
      ],
      "info": [
        "Solanáceas (Solanaceae), la familia del tomate y el pimiento.",
        "Planta de hojas compuestas y flores blancas o violetas; tubérculos comestibles bajo tierra.",
        "Originaria de los Andes; cultivada en todo el mundo, incluida España.",
        "Anual cultivada; florece en verano; los tubérculos son tallos subterráneos que almacenan reservas.",
        "El tomate (S. lycopersicum) da frutos rojos comestibles; aquí el órgano útil es el tubérculo bajo tierra.",
        "Alimento básico en todo el mundo; sus hojas y frutos verdes son tóxicos por la solanina."
      ]
    },
    {
      "id": "vicia-sativa",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/vicia-sativa-1.webp",
        "img/vicia-sativa-2.webp"
      ],
      "nombre": "Vicia sativa",
      "alternativas": [
        "Veza",
        "Arveja",
        "Vicia"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León",
        "Aragón"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Fabaceae",
      "cientifico": "Vicia sativa",
      "pistas": [
        "Planta trepadora de flores rosadas y vainas con semillas en prados y bordes.",
        "Fija nitrógeno en el suelo; se usa como forraje y abono verde tradicional."
      ],
      "info": [
        "Fabáceas (Fabaceae), la familia de las legumbres.",
        "Planta trepadora con zarcillos y flores rosadas o púrpura; vainas con semillas.",
        "Prados, cultivos y bordes de camino de Europa; común en casi toda la Península.",
        "Anual; florece en primavera; fija nitrógeno en el suelo gracias a bacterias.",
        "La veza común (V. sativa) tiene flores solitarias o en pares; otras vécias tienen flores en racimos más largos.",
        "Forraje para el ganado y abono verde; sus semillas se usaban en tiempos de escasez."
      ]
    },
    {
      "id": "armeria-maritima",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/armeria-maritima-1.webp",
        "img/armeria-maritima-2.webp"
      ],
      "nombre": "Armeria maritima",
      "alternativas": [
        "Clavelina de mar",
        "Armeria",
        "Clavel de mar"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia",
        "País Vasco"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Plumbaginaceae",
      "cientifico": "Armeria maritima",
      "pistas": [
        "Planta de roseta con flores rosadas en cabezuelas sobre dunas y acantilados salinos.",
        "Tolerancia a la salinidad y el viento marino; se usa en jardines rocosos."
      ],
      "info": [
        "Plumbagináceas (Plumbaginaceae), familia de plantas de suelos salinos.",
        "Planta de roseta de hojas estrechas y flores rosadas en cabezuelas sobre tallos altos.",
        "Dunas, acantilados y suelos salinos del litoral; costa de toda España.",
        "Perenne; florece en primavera y verano; tolera la salinidad y el viento marino.",
        "Otras armerias son de montaña o interior; esta es la del litoral salino.",
        "Planta ornamental de jardines rocosos; fija dunas y suelos salinos."
      ]
    },
    {
      "id": "berberis-darwinii",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/berberis-darwinii-1.webp",
        "img/berberis-darwinii-2.webp"
      ],
      "nombre": "Berberis darwinii",
      "alternativas": [
        "Espino de Darwin",
        "Berberis",
        "Agracejo de Darwin"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia",
        "Asturias"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Berberidaceae",
      "cientifico": "Berberis darwinii",
      "pistas": [
        "Arbusto de flores naranjas y bayas azules, naturalizado en el norte.",
        "Sus bayas son comestibles y se usan en mermeladas; forma setos impenetrables."
      ],
      "info": [
        "Berberidáceas (Berberidaceae), familia de los espinos y la agracejo.",
        "Arbusto espinoso de hojas pequeñas y brillantes; flores naranjas en racimos y bayas azules.",
        "Originario de Chile y Argentina; naturalizado en bosques y setos del norte de España.",
        "Perennifolio; florece en primavera; las bayas son comestibles y las dispersan las aves.",
        "El agracejo común (B. vulgaris) tiene flores amarillas y bayas rojas; esta tiene flores naranjas y bayas azules.",
        "Ornamental de setos espinosos; sus bayas son comestibles y se hacen mermeladas."
      ]
    },
    {
      "id": "corema-album",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/corema-album-1.webp",
        "img/corema-album-2.webp"
      ],
      "nombre": "Corema album",
      "alternativas": [
        "Camarina",
        "Corema",
        "Uva de mar"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Ericaceae",
      "cientifico": "Corema album",
      "pistas": [
        "Arbusto de dunas costeras con bayas blancas y hojas pequeñas y perennes.",
        "Sus bayas blancas son comestibles y de sabor dulce; crece en la costa atlántica."
      ],
      "info": [
        "Ericáceas (Ericaceae), la familia del brezo y el madroño.",
        "Arbusto de hojas pequeñas y bayas blancas que maduran en verano; de hoja perenne.",
        "Dunas y pinares de la costa atlántica de Portugal y Galicia.",
        "Perennifolio; florece en primavera; las bayas blancas son comestibles y las dispersan las aves.",
        "El madroño (Arbutus unedo) es más grande y da bayas rojas; esta es un arbusto bajo de dunas.",
        "Bayas blancas comestibles con sabor dulce; planta protegida en algunas zonas."
      ]
    },
    {
      "id": "datura-stramonium",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/datura-stramonium-1.webp"
      ],
      "nombre": "Datura stramonium",
      "alternativas": [
        "Estramonio",
        "Datura",
        "Manzana de espinas"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla-La Mancha",
        "Andalucía"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Solanaceae",
      "cientifico": "Datura stramonium",
      "pistas": [
        "Planta de flores blancas en trompeta y frutos espinosos, muy tóxica.",
        "Crece en baldíos y bordes de camino; contiene alcaloides peligrosos como la atropina."
      ],
      "info": [
        "Solanáceas (Solanaceae), la familia de la belladona y el tabaco.",
        "Planta de hojas grandes y flores blancas en trompeta; frutos espinosos con semillas.",
        "Tierras de cultivo, baldíos y bordes de camino; común en toda la Península.",
        "Anual; florece en verano; muy tóxica por alcaloides como la atropina.",
        "El bebedero (D. ferox) tiene frutos más erizados y flores más pequeñas; esta es la más común.",
        "Muy tóxica; se usó en medicina tradicional y como alucinógeno, con peligro de muerte."
      ]
    },
    {
      "id": "lunaria-annua",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/lunaria-annua-1.webp",
        "img/lunaria-annua-2.webp"
      ],
      "nombre": "Lunaria annua",
      "alternativas": [
        "Moneda de la luna",
        "Lunaria",
        "Judas penitente"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León",
        "País Vasco"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Brassicaceae",
      "cientifico": "Lunaria annua",
      "pistas": [
        "Planta de flores violetas y frutos planos y translúcidos como dinero en bosques.",
        "Bienal de primavera; sus frutos secos se usan en ramos de flores secas."
      ],
      "info": [
        "Brassicáceas (Brassicaceae), la familia de las crucíferas.",
        "Planta de flores violetas o blancas y frutos planos y translúcidos como monedas.",
        "Bosques y setos de Europa; en España en el norte y el centro.",
        "Bienal; florece en primavera; los frutos secos quedan translúcidos y se usan en ramos secos.",
        "Otras crucíferas tienen frutos en silicios normales; aquí los frutos son planos y translúcidos.",
        "Ornamental por sus frutos translúcidos; se usa en ramos de flores secas."
      ]
    },
    {
      "id": "bos-taurus",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/bos-taurus-1.webp",
        "img/bos-taurus-2.webp"
      ],
      "nombre": "Bos taurus",
      "alternativas": [
        "Vaca",
        "Ganado vacuno",
        "Buey"
      ],
      "prioridad": "B",
      "comunidades": [
        "Asturias"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Artiodactyla",
      "cientifico": "Bos taurus",
      "pistas": [
        "Mamífero grande de pezuñas hendidas, criado por el hombre para carne, leche y trabajo; rumiante.",
        "El macho y la hembra pueden tener cuernos, según la raza; vive en manadas en pastos y establos."
      ],
      "info": [
        "Mamífero artiodáctilo de la familia Bovidae, especie doméstica descendiente del uro (Bos primigenius).",
        "Hasta 150 cm a la cruz y 600-1000 kg; cuerpo robusto, pezuñas hendidas, rumiante con un estómago de cuatro compartimentos; cuernos según raza.",
        "Domesticado en todo el mundo; vive en granjas, pastos y dehesas; origen en el suroeste de Asia hace unos 10.000 años.",
        "Herbívoro rumiante: come hierba y forraje, lo regurgita y lo remastica; tiene una cría por parto tras unos 9 meses de gestación.",
        "El bisonte (Bison bonasus) es salvaje, más peludo y con joroba; el bovino doméstico es más manso y variado en razas.",
        "Especie doméstica no amenazada; razas tradicionales son objeto de conservación por su valor genético y cultural."
      ]
    },
    {
      "id": "lynx-pardinus",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/lynx-pardinus-1.webp",
        "img/lynx-pardinus-2.webp"
      ],
      "nombre": "Lynx pardinus",
      "alternativas": [
        "Lince ibérico",
        "Lince español"
      ],
      "prioridad": "B",
      "comunidades": [
        "Asturias"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Carnivora",
      "cientifico": "Lynx pardinus",
      "pistas": [
        "Felino mediano de orejas con mechones negros, cara ensanchada por patillas y cola corta con punta negra.",
        "Vive solo en la Península; se alimenta casi exclusivamente de conejos en matorral mediterráneo."
      ],
      "info": [
        "Mamífero carnívoro de la familia Felidae, endemismo de la Península Ibérica.",
        "Hasta 100 cm de cuerpo y 15 kg; pelaje leonado o grisáceo con manchas oscuras, orejas con mechones negros, patillas faciales y cola corta con punta negra.",
        "Matorral mediterráneo con claros y pastizales de Sierra Morena, Doñana y zonas de Castilla-La Mancha y Extremadura.",
        "Especialista en conejo europeo (más del 80 % de su dieta); solitario y territorial; cría 1-4 crías en madrigueras ocultas.",
        "El lince boreal (Lynx lynx) es más grande, vive en bosques de Europa central y norte, y no tiene manchas tan marcadas.",
        "En Peligro Crítico en 2002 y 2008, En Peligro desde 2015 y Vulnerable desde 2024; recuperación gracias a programas de cría en cautividad y reintroducción."
      ]
    },
    {
      "id": "halichoerus-grypus",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/halichoerus-grypus-1.webp",
        "img/halichoerus-grypus-2.webp"
      ],
      "nombre": "Halichoerus grypus",
      "alternativas": [
        "Foca gris",
        "Foca común gris"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Carnivora",
      "cientifico": "Halichoerus grypus",
      "pistas": [
        "Pinnipedia grande de cabeza alargada y perfil recto; el macho es mucho mayor que la hembra.",
        "Vive en costas del Atlántico norte; cría en playas y roquedos en otoño e invierno."
      ],
      "info": [
        "Mamífero carnívoro de la familia Phocidae (las focas verdaderas, sin oreja externa).",
        "Hasta 230 cm y 300 kg el macho; cuerpo fusiforme sin orejas externas, cabeza alargada con perfil romano y nariz recta; pelaje gris con manchas.",
        "Costas del Atlántico norte, desde Canadá hasta el noroeste de Europa; en España solo hay registros de ejemplares dispersantes en Galicia, no colonias reproductoras.",
        "Cría en playas y roquedos del Atlántico norte entre septiembre y enero; se alimenta de peces y cefalópodos; pasa tiempo en tierra para descansar y mudar.",
        "La foca común (Phoca vitulina) es más pequeña, con cabeza redondeada y frente pronunciada; la gris es mayor y de nariz recta.",
        "Recuperada tras la caza histórica; protegida; amenazada por contaminación, redes de pesca y molestias en playas de cría."
      ]
    },
    {
      "id": "calcopirita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/calcopirita-1.webp"
      ],
      "nombre": "Calcopirita",
      "alternativas": [],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Mineral amarillo latón, blando, que se empaña con colores de arcoíris.",
        "Sulfuro de cobre y hierro; es la mena más importante de cobre."
      ],
      "info": [
        "Sulfuro de cobre y hierro (CuFeS2), clase sulfuros.",
        "Cristales tetragonales, con frecuencia masiva o en agregados granudos.",
        "Dureza 3,5-4; densidad 4,2; brillo metálico; color amarillo latón; raya verde negruzca.",
        "La pirita es más dura y más pálida; la bornita es más rojiza; el oro es más blando.",
        "Hidrotermal, en filones y en pórfidos cupríferos.",
        "Mena principal de cobre; Riotinto (Huelva) y los yacimientos de Chile."
      ]
    },
    {
      "id": "galena-argentifera",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/galena-argentifera-1.webp",
        "img/galena-argentifera-2.webp"
      ],
      "nombre": "Galena argentífera",
      "alternativas": [
        "Galena"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Cubos metálicos muy pesados, de exfoliación perfecta, que se rayan con la uña.",
        "Sulfuro de plomo; suele llevar plata y aparece en filones junto a la esfalerita."
      ],
      "info": [
        "Sulfuro de plomo (PbS), clase sulfuros.",
        "Cristales cúbicos, con aristas vivas y superficies brillantes.",
        "Dureza 2,5; densidad 7,5 (muy pesada); exfoliación perfecta en cubos; brillo metálico.",
        "La esfalerita es más clara y no exfolia en cubos; la galena argentífera puede llevar plata en solución sólida o como inclusiones de sulfosales.",
        "Se forma en filones hidrotermales con esfalerita, pirita y cuarzo.",
        "Es la mena principal de plomo y de plata; yacimientos de Linares-La Carolina (Jaén) y Cartagena."
      ]
    },
    {
      "id": "yeso-fibroso",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/yeso-fibroso-1.webp"
      ],
      "nombre": "Yeso fibroso",
      "alternativas": [
        "Yeso (satin spar)",
        "Satin spar"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Agregado de fibras paralelas, sedoso y tan blando que se raya con la uña.",
        "Sulfato cálcico hidratado; forma evaporitas y sirve para fabricar escayola."
      ],
      "info": [
        "Sulfato cálcico hidratado (CaSO4·2H2O), clase sulfatos.",
        "Hábito fibroso en agregados paralelos de brillo sedoso; también masivo o en puntas.",
        "Dureza 2 (se raya con la uña); densidad 2,3; exfoliación perfecta; ligeramente soluble en agua.",
        "La anhidrita (CaSO4) es más dura y no lleva agua; el alabastro es la variedad masiva.",
        "Se forma por evaporación de aguas ricas en sulfatos y por deshidratación de la anhidrita.",
        "Se usa en construcción (yeso, escayola) y como fertilizante; yesos de Sorbas (Almería) y de Galicia."
      ]
    },
    {
      "id": "gneis-ollo",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "metamorfica",
      "imagenes": [
        "img/gneis-ollo-1.webp"
      ],
      "nombre": "Gneis ollo de sapo",
      "alternativas": [
        "Ollo de sapo",
        "Gneis ojo de sapo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Roca bandeada con grandes ojos de feldespato; muy típica de Galicia.",
        "Metamorfismo de alto grado sobre granitos antiguos; su foliación gruesa la separa del esquisto."
      ],
      "info": [
        "Roca metamórfica (ortogneis).",
        "Cuarzo, feldespato potásico, plagioclasa y biotita, con megacristales de feldespato.",
        "Textura bandeada (foliación gnéisica) con grandes ojos ovalados de feldespato.",
        "El esquisto tiene foliación fina y menos feldespato; el granito no está bandeado.",
        "Metamorfismo de alto grado de granitos y riolitas del Cámbrico-Ordovícico.",
        "Piedra de construcción; afloramientos en Galicia y Zamora (formación Ollo de Sapo)."
      ]
    },
    {
      "id": "basalto-olivino",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "ignea",
      "imagenes": [
        "img/basalto-olivino-1.webp",
        "img/basalto-olivino-2.webp"
      ],
      "nombre": "Basalto con olivino",
      "alternativas": [
        "Basalto olivínico"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Roca oscura y densa con granos verdes y pequeñas vacuolas.",
        "Lava básica enfriada deprisa; el mismo magma, enfriado despacio, da gabro."
      ],
      "info": [
        "Roca ígnea volcánica (básica).",
        "Plagioclasa cálcica, piroxeno y olivino, a veces en nódulos verdes.",
        "Textura afanítica o porfídica, con vacuolas y granos de olivino.",
        "El gabro tiene la misma composición pero textura gruesa; la andesita es más ácida.",
        "Enfriamiento rápido de lavas máficas en erupciones fisurales o centrales.",
        "Áridos y roca ornamental; afloramientos en Canarias, Olot (Girona) y la isla de Pascua."
      ]
    },
    {
      "id": "arcosa",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "sedimentaria",
      "imagenes": [
        "img/arcosa-1.webp"
      ],
      "nombre": "Arcosa",
      "alternativas": [
        "Arenisca arcósica"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Arena gruesa con mucho feldespato, que se deshace con los dedos.",
        "Sedimento detrítico poco maduro, formado al erosionarse un granito cercano."
      ],
      "info": [
        "Roca sedimentaria detrítica.",
        "Cuarzo y feldespato (más del 25 %), con mica y cemento.",
        "Textura arenosa de grano grueso, con granos angulosos y mal clasificados.",
        "La arenisca común tiene poco feldespato; el granito es ígneo y no está cementado.",
        "Meteorización física de granitos y sedimentación rápida y cercana.",
        "Áridos y construcción; afloramientos en el Sistema Central y en Galicia."
      ]
    },
    {
      "id": "anfibolita",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "metamorfica",
      "imagenes": [
        "img/anfibolita-1.webp",
        "img/anfibolita-2.webp"
      ],
      "nombre": "Anfibolita",
      "alternativas": [],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Roca verde oscura y masiva, de brillo vítreo, con prismas verdes y plagioclasa.",
        "Metamorfismo de rocas básicas; se reconoce por su color y su brillo."
      ],
      "info": [
        "Roca metamórfica.",
        "Hornblenda (anfíbol) y plagioclasa, con algo de cuarzo y granate.",
        "Textura granoblástica, masiva, verde oscura y con brillo vítreo.",
        "El esquisto verde lleva clorita y es más foliado; el basalto no está recristalizado.",
        "Metamorfismo regional de grado medio de basaltos y de sedimentos.",
        "Áridos y piedra de construcción; afloramientos en Galicia y Sierra Morena."
      ]
    },
    {
      "id": "toba-caliza",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "sedimentaria",
      "imagenes": [
        "img/toba-caliza-1.webp"
      ],
      "nombre": "Toba caliza",
      "alternativas": [
        "Toba calcárea",
        "Tufa"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Roca porosa y ligera con huecos de tallos y hojas, formada en manantiales.",
        "Carbonato precipitado al perder CO2 el agua; los biofilms de algas ayudan. Se corta fácil."
      ],
      "info": [
        "Roca sedimentaria bioquímica.",
        "Carbonato cálcico, con restos de plantas y algas.",
        "Textura porosa y cavernosa, con moldes de tallos y hojas.",
        "El travertino es más bandeado; la caliza es compacta y no tiene esos huecos.",
        "Precipitación de carbonato al desgasificarse el CO2 de aguas ricas en calcio; los biofilms de algas contribuyen.",
        "Construcción; afloramientos en Galicia, Cuenca y Baleares."
      ]
    },
    {
      "id": "dalmanites",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/dalmanites-1.webp"
      ],
      "nombre": "Dalmanites limulurus",
      "alternativas": [
        "Dalmanites"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Artrópodo marino del Paleozoico con ojos grandes y una espina en la cola.",
        "Vivió en mares del Silúrico; sus ojos tenían lentes de calcita."
      ],
      "info": [
        "Trilobites (artrópodos), género Dalmanites.",
        "Silúrico.",
        "Cefalón con espinas genales, ojos grandes y pigidio con espina caudal.",
        "Otros trilobites como Calymene se enrollan y no tienen esa espina caudal larga.",
        "Vida bentónica en mares someros; se encuentra en pizarras y calizas.",
        "Fósil guía del Silúrico; sus ojos son un ejemplo clásico de lentes minerales."
      ]
    },
    {
      "id": "triceratops-sp",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/triceratops-sp-1.webp"
      ],
      "nombre": "Triceratops sp.",
      "alternativas": [
        "Triceratops"
      ],
      "prioridad": "B",
      "comunidades": [
        "Asturias"
      ],
      "pistas": [
        "Dinosaurio herbívoro con tres cuernos y un gran collar óseo.",
        "Del final del Cretácico en Norteamérica; uno de los últimos dinosaurios."
      ],
      "info": [
        "Dinosaurios ornitisquios (ceratopsios).",
        "Cretácico Superior (Maastrichtiense).",
        "Cráneo con dos cuernos sobre los ojos, uno nasal y un collar óseo; pico córneo.",
        "Torosaurus tenía un collar aún más largo; Styracosaurus, muchos cuernos.",
        "Herbívoro de llanuras de lo que hoy es Norteamérica; sus restos suelen hallarse aislados, no en manadas.",
        "Uno de los últimos dinosaurios no avianos; fósiles en Montana y Dakota del Sur."
      ]
    },
    {
      "id": "turritella-fosil",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/turritella-fosil-1.webp"
      ],
      "nombre": "Turritella",
      "alternativas": [
        "Turritella sp.",
        "Torre de mar"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Concha marina alargada en espiral, con muchas vueltas y costillas.",
        "Molusco gasterópodo fósil frecuente en margas y calizas del Neógeno."
      ],
      "info": [
        "Gasterópodos (moluscos).",
        "Cretácico a la actualidad; muy frecuente en el Neógeno.",
        "Concha turriculada, alargada, con muchas vueltas y costillas espirales.",
        "Otros gasterópodos son más globosos; los ammonites se enrollan en plano.",
        "Vida marina en fondos arenosos y fangosos poco profundos.",
        "Fósil común en calizas y margas neógenas de Andalucía y Cataluña."
      ]
    },
    {
      "id": "psiloceras-planorbis",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/psiloceras-planorbis-1.webp"
      ],
      "nombre": "Psiloceras planorbis",
      "alternativas": [
        "Planorbis"
      ],
      "prioridad": "B",
      "comunidades": [
        "Andalucía"
      ],
      "pistas": [
        "Concha enrollada lisa y discoidal que marca el inicio del Jurásico.",
        "Vueltas que apenas se tocan; fósil guía del Lías."
      ],
      "info": [
        "Cefalópodos ammonoideos.",
        "Hettangiense (Jurásico Inferior).",
        "Concha discoidal evoluta, con vueltas lisas y costillas finas cerca del ombligo.",
        "Las ammonites del Jurásico Medio llevan costillas fuertes; no confundir con el caracol del género Planorbis.",
        "Nadador marino de plataforma; muy abundante en las calizas del Lías.",
        "Fósil guía del inicio del Jurásico; su nombre de especie significa «en forma de planorbis»."
      ]
    },
    {
      "id": "gelifraccion",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/gelifraccion-1.webp",
        "img/gelifraccion-2.webp"
      ],
      "nombre": "Gelifracción",
      "alternativas": [
        "Gelifracción (meteorización por hielo)"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "El agua se cuela en las grietas, se hiela y parte la roca en bloques.",
        "Propia de alta montaña; deja canchales de bloques angulosos y piedras partidas."
      ],
      "info": [
        "Meteorización física (mecánica).",
        "El agua de las grietas se congela, aumenta de volumen y ejerce presión hasta romper la roca.",
        "Bloques angulosos, canchales de derrubios y piedras partidas.",
        "La termoclastia es por cambios de temperatura y la haloclastia por sales; los suelos poligonales se deben a crioturbación.",
        "Clima periglaciar y de alta montaña, con ciclos de hielo y deshielo.",
        "Pirineos, Picos de Europa y cumbres de Sierra Nevada."
      ]
    },
    {
      "id": "flysch",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/flysch-1.webp"
      ],
      "nombre": "Flysch",
      "alternativas": [],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Alternancia rítmica de areniscas y margas en capas inclinadas junto al mar.",
        "Corrientes de turbidez del fondo marino; en Zumaia marca el límite Cretácico-Paleógeno."
      ],
      "info": [
        "Facies sedimentaria marina (sucesión turbidítica), no una estructura tectónica.",
        "Alternancia rítmica de areniscas y margas depositadas por corrientes de turbidez.",
        "Capas alternas, inclinadas y a veces deformadas, en acantilados y playas.",
        "La molasa es posterior a la orogenia; una discordancia no es una alternancia rítmica.",
        "Relleno de cuencas marinas profundas durante la colisión alpina.",
        "Costa de Zumaia-Deba (Guipúzcoa); el límite K-Pg es visible en sus capas."
      ]
    },
    {
      "id": "piedras-caballeras",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/piedras-caballeras-1.webp",
        "img/piedras-caballeras-2.webp"
      ],
      "nombre": "Piedras caballeras",
      "alternativas": [],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Bloque redondeado que se sostiene en equilibrio sobre otro más pequeño.",
        "Modelado de granito en bolos; abundan en La Pedriza."
      ],
      "info": [
        "Forma de relieve granítica.",
        "Bloques de granito redondeados por la meteorización y colocados en equilibrio.",
        "Bloque grande sobre otro menor, con superficies redondeadas y grietas de descamación.",
        "Los berrocales son campos de bolos; el tor es un apilamiento in situ.",
        "Meteorización en dos etapas: alteración en profundidad y posterior descalce.",
        "La Pedriza (Madrid) y los berrocales graníticos de Galicia, entre otros relieves."
      ]
    },
    {
      "id": "glaciar",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/glaciar-1.webp"
      ],
      "nombre": "Glaciar",
      "alternativas": [
        "Lengua glaciar"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Río de hielo que baja por un valle en U y deja morrenas.",
        "En España quedan en el Pirineo; su fusión alimenta lagos y ríos."
      ],
      "info": [
        "Agente y forma de relieve glaciar (lengua glaciar).",
        "Masa de hielo que fluye por gravedad y erosiona el valle.",
        "Valle en U, morrenas laterales y frontales, estrías y lagos proglaciares.",
        "El circo es la cubeta de cabecera; un río aluvial no excava un valle en U.",
        "Se forma donde la acumulación de nieve supera la fusión durante años.",
        "Glaciares pirenaicos (Aneto, Monte Perdido); en el mundo, Athabasca (Canadá)."
      ]
    },
    {
      "id": "rasa-mareal",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/rasa-mareal-1.webp"
      ],
      "nombre": "Rasa mareal",
      "alternativas": [],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Plataforma rocosa casi plana al pie de un acantilado, barrida por las olas.",
        "Se forma al retroceder el acantilado; en Zumaia y en el cabo de Peñas."
      ],
      "info": [
        "Forma de relieve costera (plataforma de abrasión).",
        "Superficie rocosa aplanada por el oleaje al retroceder el acantilado.",
        "Plataforma casi horizontal con charcas, bloques y surcos, al pie del acantilado.",
        "La terraza marina es un nivel elevado; la playa es de sedimento suelto.",
        "Erosión marina durante periodos de estabilidad del nivel del mar.",
        "Costa de Zumaia-Deba y cabo de Peñas (Asturias)."
      ]
    },
    {
      "id": "condrita",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/condrita-1.webp"
      ],
      "nombre": "Condrita",
      "alternativas": [],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Meteorito rocoso con bolitas redondas y una costra oscura de fusión.",
        "Viene de asteroides no diferenciados; es el tipo más común de meteorito."
      ],
      "info": [
        "Meteorito rocoso (condrita).",
        "Del cinturón de asteroides; tamaños de centímetros a metros.",
        "Cóndrulos esféricos, córtex de fusión oscuro y minerales como olivino y piroxeno.",
        "La acondrita no tiene cóndrulos; los meteoritos metálicos son de hierro-níquel.",
        "Fragmentos de asteroides que nunca se diferenciaron, de hace unos 4.560 millones de años.",
        "Las condritas ordinarias son el tipo de meteorito más frecuente que cae en la Tierra."
      ]
    },
    {
      "id": "luna",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/luna-1.webp",
        "img/luna-2.webp"
      ],
      "nombre": "Luna",
      "alternativas": [
        "La Luna"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Satélite gris con mares oscuros y cráteres; siempre muestra la misma cara.",
        "Está a 384.000 km y se aleja 3,8 cm al año."
      ],
      "info": [
        "Satélite natural de la Tierra.",
        "384.400 km de distancia media; 3.474 km de diámetro.",
        "Superficie gris con mares oscuros, cráteres y regiones montañosas.",
        "Mercurio tiene un aspecto parecido, pero es un planeta y también muestra fases; la Luna es un satélite.",
        "Se formó tras el impacto de un cuerpo del tamaño de Marte con la Tierra primitiva.",
        "Su cara visible está siempre la misma; se aleja de la Tierra unos 3,8 cm al año."
      ]
    },
    {
      "id": "sol",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/sol-1.webp"
      ],
      "nombre": "Sol",
      "alternativas": [
        "El Sol"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Estrella amarilla con manchas y fulguraciones; nos da luz y calor.",
        "Enana G2V de 4.600 millones de años que fusiona hidrógeno en helio."
      ],
      "info": [
        "Estrella (enana amarilla, tipo espectral G2V).",
        "150 millones de km de la Tierra (1 UA); 1,39 millones de km de diámetro.",
        "Esfera amarilla con manchas, fulguraciones y protuberancias en la imagen ultravioleta.",
        "Las gigantes rojas son mayores y más frías; las enanas blancas, mucho más pequeñas.",
        "Se formó hace unos 4.600 millones de años y fusiona hidrógeno en helio.",
        "Contiene el 99,8 % de la masa del sistema solar."
      ]
    },
    {
      "id": "cometa",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/cometa-1.webp"
      ],
      "nombre": "Cometa",
      "alternativas": [],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Cuerpo helado con coma y una larga cola que apunta lejos del Sol.",
        "Resto de la formación del sistema solar; su cola es de polvo y gas."
      ],
      "info": [
        "Cuerpo menor helado.",
        "Procede del cinturón de Kuiper o de la nube de Oort; núcleo de pocos km.",
        "Núcleo, coma luminosa y una o dos colas de polvo y gas.",
        "Un asteroide es rocoso y no tiene coma ni cola.",
        "Restos helados de la formación del sistema solar que se subliman al acercarse al Sol.",
        "La cola iónica apunta casi opuesta al Sol; la de polvo se curva siguiendo la órbita."
      ]
    },
    {
      "id": "venus",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/venus-1.webp"
      ],
      "nombre": "Venus",
      "alternativas": [],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Planeta rocoso cubierto de nubes, el más caliente del sistema solar.",
        "Gira al revés y su día dura más que su año; está a 108 millones de km."
      ],
      "info": [
        "Planeta rocoso (terrestre).",
        "108 millones de km del Sol; 12.104 km de diámetro.",
        "Superficie oculta por nubes; las imágenes de radar muestran volcanes y llanuras.",
        "La Tierra tiene agua líquida y campo magnético propio; Venus carece de campo intrínseco, pero tiene uno inducido.",
        "Se formó por acreción en el sistema solar interno, como la Tierra.",
        "Gira en sentido retrógrado y su día (243 días) dura más que su año (225 días)."
      ]
    },
    {
      "id": "discoglossus-galganoi",
      "tipo": "animal",
      "categoria": "Anfibios",
      "imagenes": [
        "img/discoglossus-galganoi-1.webp",
        "img/discoglossus-galganoi-2.webp"
      ],
      "nombre": "Discoglossus galganoi",
      "alternativas": [
        "Sapillo pintojo ibérico",
        "Discoglossus pictus galganoi"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Amphibia",
      "orden": "Anura",
      "cientifico": "Discoglossus galganoi",
      "pistas": [
        "Anfibio rechoncho de hocico puntiagudo que vive en prados y charcas del oeste peninsular.",
        "Pupila en forma de gota y dorso pardo manchado; pone pocos huevos sueltos, no en masas."
      ],
      "info": [
        "Anfibio anuro de la familia Alytidae (antes Discoglossidae).",
        "Cuerpo rechoncho de hocico puntiagudo, pupila en forma de gota, dorso pardo con manchas oscuras y glándula parotídea alargada.",
        "Endémico del oeste y centro de la Península; prados húmedos, charcas, arroyos lentos y matorral mediterráneo.",
        "Pone los huevos sueltos, en pequeños grupos y varias veces al año; los renacuajos tienen el espiráculo en el vientre.",
        "El sapillo pintojo mediterráneo (D. pictus) es más moteado y vive en el este y Baleares; los sapos tienen pupila horizontal.",
        "Endemismo ibérico descrito en 1985; depende de charcas temporales y pierde hábitat."
      ]
    },
    {
      "id": "pelobates-cultripes",
      "tipo": "animal",
      "categoria": "Anfibios",
      "imagenes": [
        "img/pelobates-cultripes-1.webp",
        "img/pelobates-cultripes-2.webp"
      ],
      "nombre": "Pelobates cultripes",
      "alternativas": [
        "Sapo de espuelas",
        "Sapo de espuela ibérico"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Amphibia",
      "orden": "Anura",
      "cientifico": "Pelobates cultripes",
      "pistas": [
        "Anfibio rechoncho que pasa el día enterrado en suelos arenosos y sale de noche.",
        "Pupila vertical y un tubérculo negro y duro en cada pie trasero para excavar."
      ],
      "info": [
        "Anfibio anuro de la familia Pelobatidae.",
        "Cuerpo rechoncho, cabeza grande con pupila vertical, piel lisa y un tubérculo negro y afilado (la espuela) en cada pie trasero.",
        "Zonas arenosas y suelos sueltos del suroeste de Europa: casi toda la Península y el sur de Francia.",
        "Pasa el día enterrado y sale de noche; se reproduce en charcas temporales tras las lluvias; los renacuajos son enormes.",
        "Los sapos comunes tienen pupila horizontal y carecen de espuela; los sapillos son más pequeños y de pupila en gota.",
        "Los renacuajos son enormes y hacen la metamorfosis en pocas semanas; las espuelas le sirven para excavar."
      ]
    },
    {
      "id": "aegypius-monachus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/aegypius-monachus-3.webp",
        "img/aegypius-monachus-4.webp"
      ],
      "nombre": "Aegypius monachus",
      "alternativas": [
        "Buitre negro"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Accipitriformes",
      "cientifico": "Aegypius monachus",
      "pistas": [
        "Gran rapaz oscura, de alas anchas y pico robusto, que planea sobre terrenos abiertos.",
        "Busca carroña y suele criar en árboles de bosques mediterráneos."
      ],
      "info": [
        "Ave rapaz del orden Accipitriformes y familia Accipitridae.",
        "Gran rapaz de plumaje pardo oscuro y pico robusto.",
        "Cría en bosques mediterráneos y pinares; busca alimento en terrenos abiertos.",
        "Se alimenta de cadáveres de animales, tanto pequeños como grandes.",
        "En vuelo presenta alas anchas y cola corta en cuña.",
        "Está catalogada como vulnerable en España."
      ]
    },
    {
      "id": "alectoris-rufa",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/alectoris-rufa-3.webp",
        "img/alectoris-rufa-4.webp"
      ],
      "nombre": "Alectoris rufa",
      "alternativas": [
        "Perdiz roja"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Galliformes",
      "cientifico": "Alectoris rufa",
      "pistas": [
        "Ave terrestre de cuerpo rechoncho que corre entre cultivos y matorrales.",
        "Presenta pico y patas rojos, garganta blanca bordeada de negro y flancos con franjas."
      ],
      "info": [
        "Ave galliforme de la familia Phasianidae.",
        "Cuerpo rechoncho, pico y patas rojos, garganta blanca y flancos listados.",
        "Habita pastizales, cultivos y matorrales abiertos.",
        "Se desplaza principalmente a pie y nidifica en el suelo.",
        "La garganta clara está rodeada por una banda negra que se prolonga en el pecho.",
        "La alteración del paisaje agrario y la presión cinegética afectan a sus poblaciones."
      ]
    },
    {
      "id": "apus-apus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/apus-apus-3.webp"
      ],
      "nombre": "Apus apus",
      "alternativas": [
        "Vencejo común"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Apodiformes",
      "cientifico": "Apus apus",
      "pistas": [
        "Ave oscura de alas largas y estrechas que pasa gran parte de su vida en el aire.",
        "Su silueta en forma de ballesta se ve en torno a edificios, donde anida en huecos."
      ],
      "info": [
        "Ave del orden Apodiformes y familia Apodidae.",
        "Plumaje oscuro, garganta clara y alas largas y estrechas.",
        "Cría en huecos de edificios y otros lugares elevados; pasa gran parte del tiempo en el aire.",
        "Captura insectos en vuelo y migra a África fuera de la época de cría.",
        "Su silueta en vuelo recuerda una ballesta por las alas largas y curvadas.",
        "La disponibilidad de insectos y los huecos de nidificación influyen en su conservación."
      ]
    },
    {
      "id": "aquila-adalberti",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/aquila-adalberti-3.webp"
      ],
      "nombre": "Aquila adalberti",
      "alternativas": [
        "Águila imperial ibérica"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Accipitriformes",
      "cientifico": "Aquila adalberti",
      "pistas": [
        "Gran rapaz de monte mediterráneo, con adultos oscuros y jóvenes rojizos.",
        "El adulto tiene hombros blancos y suele cazar conejos."
      ],
      "info": [
        "Ave rapaz del orden Accipitriformes y familia Accipitridae.",
        "El adulto es pardo oscuro con hombros blancos; el joven es pardo rojizo.",
        "Vive en monte mediterráneo y terrenos arbolados del centro y suroeste ibéricos.",
        "Caza conejos y construye su nido en árboles.",
        "Los hombros blancos contrastan con el plumaje oscuro del adulto.",
        "La electrocución y la escasez de presas figuran entre sus amenazas."
      ]
    },
    {
      "id": "aquila-fasciata",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/aquila-fasciata-3.webp",
        "img/aquila-fasciata-4.webp"
      ],
      "nombre": "Aquila fasciata",
      "alternativas": [
        "Águila perdicera",
        "Hieraaetus fasciatus"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Accipitriformes",
      "cientifico": "Aquila fasciata",
      "pistas": [
        "Rapaz esbelta de ambientes mediterráneos que suele criar en cortados rocosos.",
        "El adulto tiene vientre claro, mancha blanca dorsal y banda oscura al final de la cola."
      ],
      "info": [
        "Ave rapaz de la familia Accipitridae, antes llamada Hieraaetus fasciatus.",
        "Rapaz esbelta; el adulto presenta partes inferiores claras y una banda oscura en la cola.",
        "Ocupa ambientes mediterráneos, a menudo con cortados rocosos.",
        "Caza aves y mamíferos de tamaño medio, incluidos conejos.",
        "La mancha blanca dorsal y la banda terminal oscura de la cola ayudan a reconocer al adulto.",
        "La electrocución, la persecución y la pérdida de presas son amenazas para la especie."
      ]
    },
    {
      "id": "circus-aeruginosus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/circus-aeruginosus-4.webp"
      ],
      "nombre": "Circus aeruginosus",
      "alternativas": [
        "Aguilucho lagunero occidental"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Accipitriformes",
      "cientifico": "Circus aeruginosus",
      "pistas": [
        "Rapaz de alas largas que vuela a baja altura sobre humedales y campos.",
        "Cría entre carrizos; el macho adulto combina pardo con gris en alas y cola."
      ],
      "info": [
        "Ave rapaz del orden Accipitriformes y familia Accipitridae.",
        "Rapaz de alas largas; el macho adulto muestra zonas grises en alas y cola.",
        "Habita humedales con carrizales y también busca alimento en cultivos y pastizales.",
        "Captura pequeños vertebrados y nidifica entre la vegetación palustre.",
        "La hembra suele ser mayor y más oscura que el macho adulto.",
        "La alteración de humedales y los pesticidas afectan a sus poblaciones."
      ]
    },
    {
      "id": "gypaetus-barbatus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/gypaetus-barbatus-3.webp",
        "img/gypaetus-barbatus-4.webp"
      ],
      "nombre": "Gypaetus barbatus",
      "alternativas": [
        "Quebrantahuesos"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Accipitriformes",
      "cientifico": "Gypaetus barbatus",
      "pistas": [
        "Gran rapaz de montaña, con alas largas y cola en forma de cuña.",
        "Se alimenta principalmente de huesos y puede dejarlos caer sobre rocas para romperlos."
      ],
      "info": [
        "Ave rapaz del orden Accipitriformes y familia Accipitridae.",
        "Gran rapaz con alas largas y cola larga en forma de cuña.",
        "Habita montañas con roquedos donde nidificar y ungulados que aportan carroña.",
        "Consume principalmente huesos, que puede romper dejándolos caer sobre rocas.",
        "El adulto muestra una barba oscura y una característica cola en cuña.",
        "El uso de veneno y las colisiones con tendidos son amenazas para la especie."
      ]
    },
    {
      "id": "gyps-fulvus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/gyps-fulvus-3.webp",
        "img/gyps-fulvus-4.webp"
      ],
      "nombre": "Gyps fulvus",
      "alternativas": [
        "Buitre leonado"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Accipitriformes",
      "cientifico": "Gyps fulvus",
      "pistas": [
        "Gran ave carroñera que planea con alas anchas y cría en cortados rocosos.",
        "Tiene cuello largo cubierto de plumón, gola de plumas y cola corta."
      ],
      "info": [
        "Ave rapaz del orden Accipitriformes y familia Accipitridae.",
        "Gran rapaz de alas anchas, cuello largo cubierto de plumón y gola de plumas.",
        "Cría en cortados rocosos y busca alimento en espacios abiertos.",
        "Es carroñera, se alimenta de grandes ungulados y suele criar en colonias.",
        "El cuello largo y claro contrasta con su cuerpo pardo y su cola corta.",
        "Los venenos, tendidos eléctricos y aerogeneradores son amenazas para la especie."
      ]
    },
    {
      "id": "hirundo-rustica",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/hirundo-rustica-3.webp",
        "img/hirundo-rustica-4.webp"
      ],
      "nombre": "Hirundo rustica",
      "alternativas": [
        "Golondrina común"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Passeriformes",
      "cientifico": "Hirundo rustica",
      "pistas": [
        "Ave esbelta de vuelo ágil que captura insectos en espacios abiertos.",
        "Tiene dorso oscuro azulado, garganta rojiza y cola larga muy ahorquillada."
      ],
      "info": [
        "Ave paseriforme de la familia Hirundinidae.",
        "Dorso oscuro azulado, garganta rojiza y cola larga y ahorquillada.",
        "Frecuenta espacios abiertos rurales y construcciones humanas.",
        "Captura insectos en vuelo; las poblaciones españolas migran a África.",
        "Destacan sus largas plumas externas de la cola y la garganta rojiza.",
        "Los cambios en el medio rural y los insecticidas afectan a sus poblaciones."
      ]
    },
    {
      "id": "cuarzo-con-turmalina",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/cuarzo-con-turmalina-1.webp"
      ],
      "nombre": "Cuarzo con turmalina",
      "alternativas": [
        "Cuarzo turmalinizado",
        "Cuarzo con escolita"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Cristal claro y vítreo con agujas negras atrapadas dentro, como pelos o escobillas.",
        "Asociación típica de pegmatitas: un silicato incoloro y otro negro y prismático."
      ],
      "info": [
        "Cuarzo (SiO2, tectosilicato) con turmalina, grupo de borosilicatos que incluye especies como la dravita y la schorl.",
        "El cuarzo forma prismas hexagonales o masas; la turmalina, prismas estriados, normalmente negros.",
        "Dureza 7 el cuarzo y 7-7,5 la turmalina; sin exfoliación; brillo vítreo; raya blanca.",
        "El cuarzo solo es incoloro y translúcido; las agujas oscuras lo separan de la amatista y del cuarzo ahumado.",
        "Se forma en pegmatitas y venas hidrotermales: la turmalina cristaliza antes y el cuarzo la engloba.",
        "Pieza de colección y gema tallada en cabujón; abunda en pegmatitas de Brasil, Madagascar y Namibia."
      ]
    },
    {
      "id": "granate",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/granate-1.webp"
      ],
      "nombre": "Granate",
      "alternativas": [
        "Almandino",
        "Andradita"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Cristales rojo-pardos, compactos y sin exfoliación, con caras geométricas bien marcadas.",
        "Nesosilicato de hierro y aluminio típico de esquistos y de rocas metamórficas."
      ],
      "info": [
        "Nesosilicato; grupo del granate, con especies como almandino (Fe3Al2(SiO4)3) y andradita (Ca3Fe2(SiO4)3).",
        "Cristales isométricos, en dodecaedros o icositetraedros, frecuentes y bien formados.",
        "Dureza 6,5-7,5; densidad 3,6-4,3; sin exfoliación; brillo vítreo a resinoso; raya blanca.",
        "El rubí y la espinela son más duros y densos; el granate nunca muestra exfoliación y, pese a cristalizar en el sistema cúbico, no forma hábito de cubos.",
        "Metamorfismo de rocas arcillosas y calizas impuras; también en pegmatitas y en algunas rocas ígneas.",
        "Abrasivo industrial y gema (piropo, tsavorita); en España, en esquistos y gneises del noroeste."
      ]
    },
    {
      "id": "berilo",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/berilo-1.webp"
      ],
      "nombre": "Berilo",
      "alternativas": [
        "Berilo rojo"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Prismas hexagonales translúcidos, a veces verdes o azulados, con caras verticales estriadas.",
        "Ciclosilicato de berilio y aluminio que cristaliza en pegmatitas graníticas."
      ],
      "info": [
        "Ciclosilicato de berilio y aluminio, Be3Al2Si6O18.",
        "Cristales hexagonales prismáticos, con estriación vertical y terminaciones planas.",
        "Dureza 7,5-8; densidad 2,6-2,9; exfoliación imperfecta; brillo vítreo; raya blanca.",
        "Se distingue del cuarzo por su mayor dureza y por el hábito hexagonal; del apatito, por la dureza.",
        "Cristaliza en pegmatitas y greisenes ricos en berilio, ligados a granitos.",
        "Mena de berilio y gemas: esmeralda (verde) y aguamarina (azul); Brasil, Colombia y Madagascar."
      ]
    },
    {
      "id": "cianita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/cianita-1.webp"
      ],
      "nombre": "Cianita",
      "alternativas": [
        "Distena",
        "Kyanita"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Cristales azules, tabulares y alargados, con dureza muy distinta según la cara que se raye.",
        "Nesosilicato de aluminio que solo se forma en metamorfismo de alta presión."
      ],
      "info": [
        "Nesosilicato de aluminio, Al2SiO5, polimorfo de la andalucita y la sillimanita.",
        "Cristales triclínicos, tabulares y alargados, a menudo en agregados de láminas azules.",
        "Dureza 5,5 a 7 según la dirección; densidad 3,6; exfoliación perfecta; brillo vítreo a perlado.",
        "Su dureza anisótropa y el color azul la separan de la andalucita, que es más dura en todas las caras.",
        "Metamorfismo de alta presión y baja temperatura en esquistos pelíticos y en zonas de subducción.",
        "Materia prima de refractarios y gema; yacimientos en Brasil, Nepal y Suiza."
      ]
    },
    {
      "id": "arsenopirita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/arsenopirita-1.webp"
      ],
      "nombre": "Arsenopirita",
      "alternativas": [
        "Mispiquel"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Masa metálica plateada y brillante, que se empaña y da una raya negra.",
        "Sulfuro de hierro y arsénico; es la mena principal de ese metaloide."
      ],
      "info": [
        "Sulfuro de hierro y arsénico, FeAsS.",
        "Cristales monoclínicos prismáticos, frecuentes en agregados granudos y masas.",
        "Dureza 5,5-6; densidad 6,1; brillo metálico; color blanco-plata; raya negra.",
        "La pirita es más clara y dura y no da raya negra; la galena es más densa y con exfoliación cúbica.",
        "Origen hidrotermal, en filones con cuarzo y en depósitos metamórficos.",
        "Mena de arsénico y de oro asociado; yacimientos en Portugal, México y Perú."
      ]
    },
    {
      "id": "cerusita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/cerusita-1.webp"
      ],
      "nombre": "Cerusita",
      "alternativas": [
        "Carbonato de plomo"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Cristales incoloros o blancos, muy pesados y brillantes, a veces en maclas en forma de estrella.",
        "Aparece en la zona de oxidación de los filones de un metal denso y blando, muy pesado al tacto."
      ],
      "info": [
        "Carbonato de plomo, PbCO3.",
        "Cristales rómbicos, prismáticos o tabulares; son famosas las maclas en estrella de seis puntas.",
        "Dureza 3-3,5; densidad 6,5; exfoliación buena; brillo adamantino a vítreo; raya blanca.",
        "Su gran densidad la delata frente al cuarzo o la calcita; la anglesita es su pariente sulfatado.",
        "Zona de oxidación de yacimientos de galena, en climas secos.",
        "Mena secundaria de plomo y pieza de colección; Tsumeb (Namibia) y Mibladen (Marruecos)."
      ]
    },
    {
      "id": "conglomerado",
      "tipo": "roca",
      "categoria": "Rocas",
      "imagenes": [
        "img/conglomerado-1.webp"
      ],
      "nombre": "Conglomerado",
      "alternativas": [
        "Pudinga",
        "Roca conglomerada"
      ],
      "prioridad": "C",
      "comunidades": [],
      "grupo": "sedimentaria",
      "pistas": [
        "Piedras redondeadas de varios tamaños cementadas dentro de una masa más fina.",
        "Roca detrítica de grano grueso, formada por cantos rodados y cemento."
      ],
      "info": [
        "Roca sedimentaria detrítica de grano grueso (rudita).",
        "Cantos de cuarzo, cuarcita o caliza, unidos por cemento silíceo, calcáreo o ferruginoso.",
        "Textura clástica con granos mayores de 2 mm, redondeados y bien cementados.",
        "La brecha tiene cantos angulosos; la arenisca, granos menores de 2 mm.",
        "Depósito de ríos, abanicos aluviales y playas, seguido de compactación y cementación.",
        "Áridos y mampostería; conglomerados terciarios de la Depresión del Ebro y del Duero."
      ]
    },
    {
      "id": "ignimbrita",
      "tipo": "roca",
      "categoria": "Rocas",
      "imagenes": [
        "img/ignimbrita-1.webp"
      ],
      "nombre": "Ignimbrita",
      "alternativas": [
        "Toba de flujo piroclástico"
      ],
      "prioridad": "C",
      "comunidades": [],
      "grupo": "ignea",
      "pistas": [
        "Roca volcánica clara y porosa, con fragmentos de vidrio aplastados y soldados.",
        "Se deposita en caliente desde una nube densa de ceniza y pumita que corre por el suelo."
      ],
      "info": [
        "Roca volcánica piroclástica, típicamente riolítica o dacítica.",
        "Vidrio volcánico, fragmentos de pumita, cristales de cuarzo y feldespato.",
        "Textura porfídica con fiammes: lentejones de vidrio aplastados y soldados.",
        "La toba de caída no procede de un flujo piroclástico; el basalto suele ser oscuro y masivo.",
        "Depósito y soldadura de un flujo piroclástico denso a alta temperatura.",
        "Piedra de cantería; muy abundante en Gran Canaria y Tenerife, y en el volcanismo de Cabo de Gata."
      ]
    },
    {
      "id": "dacita",
      "tipo": "roca",
      "categoria": "Rocas",
      "imagenes": [
        "img/dacita-1.webp"
      ],
      "nombre": "Dacita",
      "alternativas": [
        "Dacita porfídica"
      ],
      "prioridad": "C",
      "comunidades": [],
      "grupo": "ignea",
      "pistas": [
        "Roca volcánica gris con cristales blancos de cuarzo y plagioclasa sobre pasta fina.",
        "Lava intermedia, más rica en sílice que el basalto y más pobre que la riolita."
      ],
      "info": [
        "Roca ígnea volcánica, de composición intermedia-ácida.",
        "Plagioclasa, cuarzo, hornblenda o biotita, con pasta vítrea o microcristalina.",
        "Textura porfídica, con fenocristales en una matriz fina; color gris claro.",
        "La andesita tiene menos cuarzo; la riolita, más cuarzo y feldespato potásico.",
        "Lavas viscosas y domos de magmas intermedios, en arcos volcánicos.",
        "Áridos y roca ornamental; domos de Cabo de Gata y de las islas Canarias."
      ]
    },
    {
      "id": "traquita",
      "tipo": "roca",
      "categoria": "Rocas",
      "imagenes": [
        "img/traquita-1.webp"
      ],
      "nombre": "Traquita",
      "alternativas": [
        "Traquita alcalina"
      ],
      "prioridad": "C",
      "comunidades": [],
      "grupo": "ignea",
      "pistas": [
        "Roca volcánica clara y rugosa, con cristales alargados de feldespato alineados.",
        "Lava viscosa rica en feldespato potásico, pobre en cuarzo y en minerales oscuros."
      ],
      "info": [
        "Roca ígnea volcánica, de composición alcalina-intermedia.",
        "Feldespato alcalino (sanidina) dominante, con algo de plagioclasa, biotita y hornblenda.",
        "Textura porfídica con pasta afanítica y fábrica traquítica: fenocristales paralelos.",
        "La fonolita lleva feldespatoides; la andesita, plagioclasa cálcica y más minerales oscuros.",
        "Lavas viscosas y domos de magmas alcalinos, en volcanes intraplaca.",
        "Piedra de cantería y áridos; coladas y domos de Canarias y del sureste peninsular."
      ]
    },
    {
      "id": "corales-rugosos",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/corales-rugosos-1.webp"
      ],
      "nombre": "Corales rugosos",
      "alternativas": [
        "Rugosos",
        "Corales cuerno"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Fósil cónico con tabiques radiales y un hueco central, como un embudo estriado.",
        "Cnidario solitario del Paleozoico, emparentado con los arrecifes actuales."
      ],
      "info": [
        "Cnidarios antozoos del orden Rugosa (corales rugosos).",
        "Paleozoico: del Ordovícico al Pérmico, extinguidos al final de esta era.",
        "Esqueleto calcáreo con septos radiales y tabiques; solitarios en forma de cuerno o coloniales.",
        "Los corales tabulados tienen tabiques horizontales; los escleractinios, seis septos y son mesozoicos.",
        "Vivían en mares cálidos y someros, formando arrecifes y biostromas.",
        "Fósiles guía del Paleozoico y excelentes indicadores de climas cálidos."
      ]
    },
    {
      "id": "sinclinal",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/sinclinal-1.webp",
        "img/sinclinal-2.webp"
      ],
      "nombre": "Sinclinal",
      "alternativas": [
        "Pliegue sinclinal"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Los estratos forman una artesa o «U»: en el centro quedan los materiales más modernos.",
        "Los flancos buzan hacia el eje; el relieve puede quedar colgado tras la erosión."
      ],
      "info": [
        "Estructura tectónica: pliegue con los estratos en artesa, cóncavo hacia arriba.",
        "Se forma por compresión lateral que dobla los estratos sin romperlos (deformación dúctil).",
        "Estratos que buzan hacia el eje; en el núcleo, los materiales más modernos.",
        "En el anticlinal la curvatura es convexa y el núcleo es el más antiguo; en la falla hay ruptura.",
        "En España, pliegues alpinos del Pirineo, la Cordillera Cantábrica y el Prebético.",
        "Revela acortamiento cortical y ayuda a reconstruir la historia geológica de la región."
      ]
    },
    {
      "id": "falla-inversa",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/falla-inversa-1.webp",
        "img/falla-inversa-2.webp"
      ],
      "nombre": "Falla inversa",
      "alternativas": [
        "Falla de compresión",
        "Cabalgamiento"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Un bloque de rocas monta sobre otro a lo largo de un plano inclinado.",
        "Se origina al acortarse la corteza; el labio superior sube respecto al inferior."
      ],
      "info": [
        "Estructura tectónica frágil: falla con movimiento inverso de los bloques.",
        "Se forma por esfuerzos compresivos; el bloque de techo asciende sobre el de muro.",
        "Plano de falla inclinado, estratos cortados y desplazados, brecha y espejos de falla.",
        "En la falla normal el bloque de techo baja (extensión); en la de desgarre el movimiento es horizontal.",
        "En España, cabalgamientos del Pirineo y fallas inversas de la Cordillera Bética.",
        "Genera relieve y sismicidad y concentra recursos minerales en el plano de falla."
      ]
    },
    {
      "id": "cerro-testigo",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/cerro-testigo-1.webp",
        "img/cerro-testigo-2.webp"
      ],
      "nombre": "Cerro testigo",
      "alternativas": [
        "Mesa",
        "Cerro residual"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Colina aislada de cima plana y laderas escarpadas, resto de un terreno más extenso.",
        "Una capa dura en la cima frena la erosión y deja este relieve rodeado de terrenos blandos."
      ],
      "info": [
        "Forma de relieve residual, testigo de una superficie de erosión antigua.",
        "Erosión diferencial: una capa resistente corona rocas más blandas y protege la cima.",
        "Cima plana y horizontal, laderas en escarpe, aislado en una llanura o depresión.",
        "La mesa es mayor y más ancha; la chimenea de hadas es una aguja con sombrero de roca dura.",
        "En España, cerros testigos de la Depresión del Ebro (Monegros) y de la Meseta.",
        "Demuestra la extensión previa de una capa y los ritmos de la erosión."
      ]
    },
    {
      "id": "permafrost",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/permafrost-1.webp"
      ],
      "nombre": "Permafrost",
      "alternativas": [
        "Suelo permanentemente helado",
        "Permafrost polar"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Terreno de latitudes frías con dibujos poligonales vistos desde el aire.",
        "Capa del terreno que sigue helada todo el año; al fundirse forma cuñas y lagunas."
      ],
      "info": [
        "Fenómeno periglaciar: suelo y roca helados de forma permanente.",
        "Clima frío: el terreno permanece por debajo de 0 °C al menos dos años seguidos.",
        "Polígonos y cuñas de hielo, abultamientos (pingos) y lagunas de termokarst.",
        "No es un glaciar: el hielo no fluye; aquí el agua permanece en los poros del suelo.",
        "En España no hay permafrost continuo; quedan manifestaciones relicticas en los Pirineos.",
        "Condiciona cimientos, carreteras y tuberías, y su fusión libera carbono y metano."
      ]
    },
    {
      "id": "nubes-kelvin-helmholtz",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/nubes-kelvin-helmholtz-1.webp"
      ],
      "nombre": "Nubes de Kelvin-Helmholtz",
      "alternativas": [
        "Nubes en olas",
        "Fluctus"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Trenes de ondas rotas en el cielo, como crestas de espuma alineadas.",
        "Ondas que aparecen cuando dos capas de aire de distinta densidad se mueven a velocidades diferentes."
      ],
      "info": [
        "Estructura de inestabilidad de fluidos en la atmósfera, en forma de nubes onduladas.",
        "Cizalladura del viento entre dos capas de aire de densidad distinta genera ondas que se enrollan.",
        "Crestas paralelas y simétricas que se rompen por delante, como la espuma de una ola.",
        "Las nubes lenticulares son estacionarias sobre montañas; estas ondas avanzan y rompen.",
        "Se observan en frentes y vientos fuertes en altura, sobre todo junto a costas y montañas.",
        "Delatan turbulencia y cizalladura, un riesgo para la aviación."
      ]
    },
    {
      "id": "podzol",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/podzol-1.webp"
      ],
      "nombre": "Podzol",
      "alternativas": [
        "Podsol",
        "Suelo podzólico"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Perfil con una franja blanquecina bajo la hojarasca y otra parda oscura debajo.",
        "Muy ácido y lavado, de climas húmedos y fríos, bajo coníferas o brezales."
      ],
      "info": [
        "Tipo de suelo ácido y muy lavado, típico de climas húmedos y fríos (grupo de los podzoles).",
        "Materia orgánica bruta, cuarzo y pocos nutrientes; hierro y aluminio lavados hacia abajo.",
        "Horizonte blanquecino (álbico) bajo la hojarasca y horizonte B oscuro y endurecido.",
        "El luvisol acumula arcilla; el ranker es más somero; aquí lo diagnóstico es la acumulación de hierro y aluminio.",
        "Lixiviación intensa por lluvia y ácidos orgánicos sobre rocas silíceas, con vegetación acidófila.",
        "Fertilidad baja; aparece en Galicia, la Cordillera Cantábrica y los Pirineos."
      ]
    },
    {
      "id": "mercurio",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/mercurio-1.webp"
      ],
      "nombre": "Mercurio",
      "alternativas": [
        "Planeta Mercurio"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Mundo gris y lleno de cráteres, el más cercano al Sol y el más pequeño de su clase.",
        "No tiene atmósfera apreciable ni satélites; sus días son larguísimos y muy calientes."
      ],
      "info": [
        "Planeta rocoso (terrestre), el más interno del sistema solar.",
        "A unos 58 millones de km del Sol; 4.879 km de diámetro.",
        "Esfera gris cubierta de cráteres y llanuras; en la foto se ven tonos ocres.",
        "La Luna es menor y menos densa; Mercurio tiene un campo magnético propio y un núcleo metálico grande.",
        "Se formó por acreción de planetesimales en el sistema solar interior, como los demás rocosos.",
        "Un día solar dura 176 días terrestres; su superficie alcanza 430 °C y baja a -180 °C."
      ]
    },
    {
      "id": "urano",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/urano-1.webp"
      ],
      "nombre": "Urano",
      "alternativas": [
        "Planeta Urano"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Esfera azul verdosa y casi sin rasgos, con el eje de giro tumbado de lado.",
        "Gigante helado descubierto con telescopio en 1781; tiene anillos tenues y muchos satélites."
      ],
      "info": [
        "Planeta gigante helado.",
        "A unos 2.871 millones de km del Sol; 50.724 km de diámetro.",
        "Disco azul verdoso y uniforme, sin bandas marcadas; el color lo da el metano.",
        "Neptuno es más azul y con manchas; Urano apenas muestra detalles en luz visible.",
        "Se formó por acreción de hielos y rocas más allá de la línea de congelación.",
        "Su eje está inclinado 98°: gira casi tumbado y sus estaciones duran 21 años."
      ]
    },
    {
      "id": "neptuno",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/neptuno-1.webp"
      ],
      "nombre": "Neptuno",
      "alternativas": [
        "Planeta Neptuno"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Esfera azul intenso con bandas tenues y una gran mancha oscura, el mundo más lejano del Sol.",
        "Gigante helado descubierto en 1846 tras predecir su posición con cálculos."
      ],
      "info": [
        "Planeta gigante helado, el más externo del sistema solar.",
        "A unos 4.495 millones de km del Sol; 49.244 km de diámetro.",
        "Disco azul intenso con bandas tenues y nubes blancas; se han visto manchas oscuras.",
        "Urano es más pálido y uniforme; Neptuno tiene los vientos más rápidos del sistema solar.",
        "Se formó por acreción de hielos y rocas en la zona externa del disco protoplanetario.",
        "Sus vientos superan los 2.000 km/h; su luna Tritón orbita en sentido retrógrado."
      ]
    },
    {
      "id": "pluton",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/pluton-1.webp"
      ],
      "nombre": "Plutón",
      "alternativas": [
        "Planeta enano Plutón"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Mundo helado con una gran región en forma de corazón y montañas de hielo de agua.",
        "Cuerpo helado del cinturón exterior, visitado por una sonda en 2015."
      ],
      "info": [
        "Planeta enano del cinturón de Kuiper.",
        "A unos 5.900 millones de km del Sol; 2.377 km de diámetro.",
        "Disco con tonos ocres y una gran mancha clara en forma de corazón (Tombaugh Regio).",
        "Ceres es mucho menor y está en el cinturón de asteroides; Plutón tiene cinco satélites.",
        "Se formó más allá de Neptuno y su órbita lo acerca y lo aleja del Sol.",
        "Fue reclasificado como planeta enano en 2006; la sonda New Horizons lo sobrevoló en 2015."
      ]
    },
    {
      "id": "ceres",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/ceres-1.webp"
      ],
      "nombre": "Ceres",
      "alternativas": [
        "Planeta enano Ceres"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Cuerpo redondeado y craterizado del cinturón de asteroides, con puntos brillantes en un cráter.",
        "El objeto más grande entre Marte y Júpiter; lo estudió la sonda Dawn."
      ],
      "info": [
        "Planeta enano, el mayor cuerpo del cinturón de asteroides.",
        "A unas 2,8 unidades astronómicas (unos 413 millones de km) del Sol; 940 km de diámetro.",
        "Esfera gris con cráteres; en Occator destacan manchas blancas de sales.",
        "Plutón es mayor y está mucho más lejos; Vesta, el siguiente asteroide, no es redondeado.",
        "Resto de un protoplaneta que no llegó a crecer, con hielo de agua y sales en el subsuelo.",
        "Descubierto en 1801 por Piazzi; la sonda Dawn lo orbitó entre 2015 y 2018."
      ]
    },
    {
      "id": "lutita",
      "tipo": "roca",
      "categoria": "Rocas",
      "imagenes": [
        "img/lutita-1.webp"
      ],
      "nombre": "Lutita",
      "alternativas": [
        "Lodolita",
        "Roca lutítica"
      ],
      "prioridad": "C",
      "comunidades": [],
      "grupo": "sedimentaria",
      "pistas": [
        "Roca oscura de grano tan fino que no se ven los granos, que se parte en láminas.",
        "Sedimento de barro y limo compactado en lagos y llanuras de inundación."
      ],
      "info": [
        "Roca sedimentaria detrítica de grano muy fino (pelita).",
        "Arcillas y limos, con cuarzo fino, micas y a menudo materia orgánica.",
        "Textura clástica de grano muy fino; las variedades fisibles (shale) se exfolian en lajas y las no fisibles se rompen en bloques.",
        "La pizarra es su equivalente metamórfico: más dura, brillante y con foliación.",
        "Decantación lenta en aguas tranquilas, seguida de compactación y deshidratación.",
        "Materia prima de ladrillos y tejas; cuencas continentales de Teruel, Cuenca y Calatayud."
      ]
    },
    {
      "id": "traqueidas",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/traqueidas-1.webp"
      ],
      "nombre": "Traqueidas",
      "alternativas": [
        "Elemento del xilema",
        "Célula conductora"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Plantae",
      "grupo": "Tejido vascular",
      "orden": "Xilema",
      "pistas": [
        "Alargada, hueca y de paredes reforzadas; lleva la savia bruta desde la raíz hasta las hojas.",
        "Paredes con punteaduras, no agujeros abiertos; forma la madera de tallos, raíces y hojas."
      ],
      "info": [
        "Célula muerta y alargada del xilema, conductora de agua y sales.",
        "Tinción de safranina-fast green o azul de toluidina; aumento de 100 a 400x.",
        "Paredes secundarias engrosadas de lignina con punteaduras (no perforaciones) que conectan células vecinas; sin placas cribosas.",
        "Los vasos del xilema son más anchos y llevan placas perforadas; el floema conduce azúcares, no agua.",
        "Conduce agua y sales minerales desde las raíces hacia las hojas y aporta sostén mecánico.",
        "Tallos, raíces y hojas de todas las plantas vasculares, no solo leñosas."
      ]
    },
    {
      "id": "tallo-de",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/tallo-monocotiledonea-1.webp"
      ],
      "nombre": "Tallo de monocotiledónea",
      "alternativas": [
        "Tallo de maíz"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Tallo",
      "orden": "Monocotiledóneas",
      "pistas": [
        "Corte de planta con hazes vasculares repartidos por toda la sección, no en anillo.",
        "Hazes con conductos grandes y funda de esclerénquima; típico de las gramíneas."
      ],
      "info": [
        "Tallo de planta monocotiledónea (maíz y otras gramíneas).",
        "Tinción de safranina-alumbre de hierro; microscopio de luz, aumento de 100 a 400x.",
        "Haces vasculares dispersos por toda la sección, sin formar un anillo definido.",
        "En las dicotiledóneas los haces sí forman un anillo claro alrededor de la médula.",
        "Sostén y conducción de la savia bruta y la elaborada.",
        "Tallos de maíz, trigo, arroz y otras gramíneas."
      ]
    },
    {
      "id": "nucleo-celular",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/nucleo-celular-1.webp"
      ],
      "nombre": "Núcleo celular",
      "alternativas": [
        "Núcleo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Núcleo celular",
      "orden": "Núcleo",
      "pistas": [
        "Cuerpo grande, ovalado y oscuro que guarda el ADN y manda en la unidad viva que lo contiene.",
        "Dentro tiene un cuerpo más oscuro y una membrana que lo separa del citoplasma."
      ],
      "info": [
        "Núcleo de la célula eucariota; guarda el ADN y dirige la actividad celular.",
        "Tinción de DAPI o hematoxilina-eosina; microscopía de fluorescencia, aumento de 400 a 1.000x.",
        "Cuerpo ovalado y oscuro, con un nucléolo más denso en su interior.",
        "El citoplasma no se tiñe con el tinte del ADN; solo el núcleo se marca.",
        "Almacena el genoma y controla la síntesis de proteínas y la división celular.",
        "Casi todas las células de animales, plantas, hongos y protistas."
      ]
    },
    {
      "id": "clathrus-archeri",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/clathrus-archeri-1.webp",
        "img/clathrus-archeri-2.webp",
        "img/clathrus-archeri-3.webp"
      ],
      "nombre": "Clathrus archeri",
      "alternativas": [
        "Hongo pulpo",
        "Estrella de tierra"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Fungi",
      "grupo": "Basidiomicetos",
      "orden": "Phallaceae",
      "cientifico": "Clathrus archeri",
      "pistas": [
        "Al principio es un huevo blanco semienterrado; luego abre de 4 a 8 brazos rojos y arrugados.",
        "Los brazos llevan una pasta parda y fétida que atrae moscas; crece sobre hojarasca y restos de madera."
      ],
      "info": [
        "Filo Basidiomycota, familia Phallaceae; pariente de las falos y de las estrellas de tierra.",
        "Carpóforo que nace de un huevo blanco y abre en 4 a 8 brazos rojos, sin sombrero ni láminas; gleba parda y maloliente.",
        "Saprófito de hojarasca y restos vegetales en bosques húmedos; introducido en el norte de España.",
        "Las moscas acuden al olor y dispersan las esporas; fructifica de verano a otoño.",
        "Clathrus ruber forma una rejilla esférica, no brazos; Mutinus caninus es un solo pie afilado.",
        "No es comestible por su olor y textura; llamativo por su aspecto de pulpo y su origen australiano."
      ]
    },
    {
      "id": "crucibulum-laeve",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/crucibulum-laeve-1.webp",
        "img/crucibulum-laeve-2.webp",
        "img/crucibulum-laeve-3.webp"
      ],
      "nombre": "Crucibulum laeve",
      "alternativas": [
        "Nido de pájaro",
        "Copita de hadas"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Fungi",
      "grupo": "Basidiomicetos",
      "orden": "Nidulariaceae",
      "cientifico": "Crucibulum laeve",
      "pistas": [
        "Cuerpos pequeños en forma de copa amarillenta que guardan dentro varias lentejas blanquecinas.",
        "Crece en grupos sobre ramitas muertas; las lentejas son cápsulas de esporas que saltan con la lluvia."
      ],
      "info": [
        "Filo Basidiomycota, familia Nidulariaceae; uno de los llamados «nidos de pájaro».",
        "Copa de 5 a 10 mm, exterior amarillo ocráceo y afelpado; dentro, de 3 a 6 peridiolos lenticulares blanquecinos.",
        "Saprófito sobre ramas, tallos y restos vegetales; común en bosques y setos de todo el mundo.",
        "La lluvia llena la copa y salpica los peridiolos, que se fijan a la vegetación por un hilo.",
        "Cyathus striatus tiene el interior estriado y los peridiolos oscuros; C. olla tiene forma de copa alargada.",
        "No se consume por su tamaño; se usa en el aula para explicar la dispersión por salpicadura."
      ]
    },
    {
      "id": "armillaria-mellea",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/armillaria-mellea-1.webp",
        "img/armillaria-mellea-2.webp",
        "img/armillaria-mellea-3.webp"
      ],
      "nombre": "Armillaria mellea",
      "alternativas": [
        "Seta de miel",
        "Armilaria"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Fungi",
      "grupo": "Basidiomicetos",
      "orden": "Physalacriaceae",
      "cientifico": "Armillaria mellea",
      "pistas": [
        "Crece en racimos apretados al pie de troncos y raíces, con sombreros amarillos y escamitas pardas.",
        "Cada pie lleva un anillo blanquecino; el micelio forma cordones negros bajo la corteza."
      ],
      "info": [
        "Filo Basidiomycota, familia Physalacriaceae; seta de sombrero y láminas, muy gregaria.",
        "Sombrero de 3 a 10 cm, miel con escamas oscuras; láminas blanquecinas y pie con anillo membranoso.",
        "Sobre madera y raíces de planifolios, sobre todo robles y frutales; común en bosques húmedos.",
        "Parásita y saprófita: mata el árbol y sigue viviendo de su madera; forma rizomorfos negros y su micelio es luminiscente.",
        "Armillaria ostoyae tiene escamas más oscuras y anillo grueso; otras especies del género son parecidas y difíciles de separar.",
        "Comestible solo cocinada y en poca cantidad; cruda es tóxica y provoca trastornos digestivos."
      ]
    },
    {
      "id": "caloplaca-marina",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/caloplaca-marina-1.webp",
        "img/caloplaca-marina-2.webp",
        "img/caloplaca-marina-3.webp"
      ],
      "nombre": "Caloplaca marina",
      "alternativas": [
        "Liquen costroso naranja"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Fungi",
      "grupo": "Ascomicetos",
      "orden": "Teloschistaceae",
      "cientifico": "Caloplaca marina",
      "pistas": [
        "Costra de color zanahoria intenso que tapiza rocas del litoral, en la franja que moja la marea.",
        "Forma una película gruesa y agrietada, a veces con lóbulos en el borde; soporta la sal y el rocío."
      ],
      "info": [
        "Filo Ascomycota, familia Teloschistaceae; líquen crustáceo de color naranja por la parietina.",
        "Talo crustáceo, grueso y agrietado, de naranja a anaranjado-rojizo, con apotecios del mismo color.",
        "Rocas del litoral, en la zona de salpicaduras; abundante en las costas atlánticas y mediterráneas.",
        "Liquen formado por un hongo ascomicete y un alga; el hongo aporta el pigmento y el alga fotosintetiza.",
        "Xanthoria parietina es foliácea, con lóbulos anchos y levantados; otras Caloplaca son más finas y menos litorales.",
        "Bioindicador de la zona marina y de la contaminación por nitrógeno; no tiene uso comercial."
      ]
    },
    {
      "id": "formica-rufa",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/formica-rufa-2.webp"
      ],
      "nombre": "Formica rufa",
      "alternativas": [
        "Hormiga roja",
        "Hormiga del bosque",
        "Hormiga de madera"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Hymenoptera",
      "cientifico": "Formica rufa",
      "pistas": [
        "Construye nidos en montículo con hojas secas y defiende la colonia expulsando un líquido ácido por el abdomen.",
        "Vive en colonias con obreras y reina; se alimenta de insectos y del néctar de los pulgones."
      ],
      "info": [
        "Himenóptero de la familia Formicidae, conocida como hormiga roja o hormiga del bosque.",
        "Obreras de 8 a 10 mm, cabeza y abdomen negruzcos con tórax y patas rojizos.",
        "Bosques de coníferas, claros y bordes de Europa; construye nidos en montículos de agujas de pino y vegetación.",
        "Colonia con una o varias reinas, obreras estériles y zánganos; se alimenta de insectos y miel de pulgón.",
        "Las obreras defienden el nido expulsando ácido fórmico por el extremo del abdomen.",
        "Es importante controlador de plagas forestales y está protegida en varios países."
      ]
    },
    {
      "id": "vanessa-atalanta",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/vanessa-atalanta-1.webp",
        "img/vanessa-atalanta-2.webp"
      ],
      "nombre": "Vanessa atalanta",
      "alternativas": [
        "Atalanta",
        "Mariposa atalanta",
        "Bandera roja"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Vanessa atalanta",
      "pistas": [
        "Insecto de alas naranjas con una franja colorada que recorre las alas delanteras y puntas oscuras.",
        "Migra en otoño al sur de Europa; la oruga se alimenta de ortigas."
      ],
      "info": [
        "Lepidóptero de la familia Nymphalidae, conocida como atalanta o bandera roja.",
        "Envergadura de 45 a 60 mm; alas naranjas con una banda roja en las delanteras y puntas negras con manchas blancas.",
        "Jardines, bordes de bosque y prados de Europa y regiones templadas; migra al sur en otoño.",
        "Los adultos se alimentan de néctar y fruta madura; las orugas comen ortigas.",
        "La banda roja de las alas delanteras la distingue fácilmente de otras mariposas del jardín.",
        "Común y no amenazada; es una de las mariposas diurnas más reconocibles de Europa."
      ]
    },
    {
      "id": "vanessa-cardui",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/vanessa-cardui-1.webp",
        "img/vanessa-cardui-2.webp"
      ],
      "nombre": "Vanessa cardui",
      "alternativas": [
        "Cardera",
        "Bella dama",
        "Mariposa de los cardos"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Vanessa cardui",
      "pistas": [
        "Insecto de alas naranjas con manchas negras y puntas claras que recorre continentes en migración.",
        "La oruga se alimenta de malvas y otras plantas silvestres; es muy extendida en todo el mundo."
      ],
      "info": [
        "Lepidóptero de la familia Nymphalidae, conocida como cardera o bella dama.",
        "Alas naranjas con manchas negras y puntas con escamas blancas; envergadura de 50 a 60 mm.",
        "Cosmopolita; prados, matorrales y jardines de casi todo el mundo salvo Sudamérica y Antártida.",
        "Realiza migraciones masivas entre África y Europa; la oruga se alimenta de cardos y malvas.",
        "Sin la banda roja alar de la atalanta; es una de las mariposas más extendidas del planeta.",
        "No amenazada; su migración es uno de los mayores desplazamientos de insectos."
      ]
    },
    {
      "id": "vespa-crabro",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/vespa-crabro-1.webp",
        "img/vespa-crabro-2.webp"
      ],
      "nombre": "Vespa crabro",
      "alternativas": [
        "Avispón",
        "Avispón europeo"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Hymenoptera",
      "cientifico": "Vespa crabro",
      "pistas": [
        "Insecto grande de cabeza y tórax rojizos que construye nidos de papel en huecos de árboles.",
        "Caza otros insectos para alimentar a las larvas y también come fruta madura y néctar."
      ],
      "info": [
        "Himenóptero de la familia Vespidae, conocida como avispón europeo.",
        "De hasta 35 mm, cabeza y tórax rojizos, abdomen listado en amarillo y marrón, alas membranosas plegadas.",
        "Bosques, bordes y pueblos de Europa; el nido de papel se construye en huecos de árboles o edificios.",
        "Colonia anual con reina fundadora, obreras y machos; caza insectos y come fruta madura y néctar.",
        "Más grande y más rojiza que las avispas comunes; el zumbido es profundo y grave.",
        "Controla poblaciones de otros insectos; no es agresiva salvo cerca del nido."
      ]
    },
    {
      "id": "pieris-brassicae",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/pieris-brassicae-3.webp"
      ],
      "nombre": "Pieris brassicae",
      "alternativas": [
        "Mariposa de la col",
        "Blanca grande",
        "Mariposa blanca"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Pieris brassicae",
      "pistas": [
        "Insecto de alas claras con el extremo de las anteriores oscuro y manchas oscuras en las alas traseras.",
        "Su oruga verde se alimenta de hojas de col y hortalizas similares."
      ],
      "info": [
        "Lepidóptero de la familia Pieridae, conocida como mariposa de la col o blanca grande.",
        "Envergadura de 50 a 60 mm; alas blancas con la punta negra en las delanteras y dos manchas negras en la hembra.",
        "Huertos, prados y bordes de Europa, Asia y norte de África.",
        "Las orugas, verdes y peludas, se alimentan de hojas de col y plantas parecidas.",
        "Más grande que otras mariposas blancas, con el extremo del ala negra sólida.",
        "Puede ser plaga en cultivos de coles; no está amenazada."
      ]
    },
    {
      "id": "lycaena-phlaeas",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/lycaena-phlaeas-1.webp",
        "img/lycaena-phlaeas-2.webp"
      ],
      "nombre": "Lycaena phlaeas",
      "alternativas": [
        "Fuego",
        "Lirio pequeño",
        "Mariposa de cobre"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Lycaena phlaeas",
      "pistas": [
        "Insecto de alas naranjas con bordes oscuros y lunares claros, que vuela a ras de suelo.",
        "Vuela cerca del suelo en prados y matorrales soleados de casi toda Europa."
      ],
      "info": [
        "Lepidóptero de la familia Lycaenidae, conocida como fuego o lirio pequeño.",
        "Alas naranjas de 25 a 35 mm de envergadura con bordes negros marcados por lunares negros.",
        "Prados, claros y matorrales soleados de casi toda Europa y el norte de África.",
        "La oruga se alimenta de rumíceas; varios vuelos al año de primavera a otoño.",
        "El borde negro con puntos naranjas del ala distingue a la especie en reposo.",
        "Común y no amenazada; una de las lícidas más frecuentes de los prados."
      ]
    },
    {
      "id": "galemys-pyrenaicus",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/galemys-pyrenaicus-1.webp",
        "img/galemys-pyrenaicus-2.webp"
      ],
      "nombre": "Galemys pyrenaicus",
      "alternativas": [
        "Desmán ibérico",
        "Desmán de los Pirineos",
        "Rata trompuda"
      ],
      "prioridad": "B",
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Eulipotyphla",
      "cientifico": "Galemys pyrenaicus",
      "pistas": [
        "Mamífero pequeño de río, con trompa móvil y pelo impermeable, que bucea entre piedras.",
        "Patas con membrana y cola escamosa; come insectos acuáticos en arroyos fríos y limpios."
      ],
      "info": [
        "Mamífero eulipotiflo (Eulipotyphla) de la familia Talpidae; pariente de los topos.",
        "20-25 cm con la cola; hocico largo en forma de trompa, pelo denso e impermeable, patas con membrana y cola escamosa.",
        "Arroyos rápidos, fríos y limpios del norte ibérico: Pirineos, Cordillera Cantábrica y Sistema Central.",
        "Bucea y nada contra la corriente; come larvas de insectos acuáticos; es nocturno y muy territorial.",
        "El desmán ruso es mayor y vive en Rusia; los topos comunes no nadan ni tienen trompa.",
        "En peligro según la UICN desde 2021 y en peligro de extinción en España; es bioindicador de aguas limpias."
      ],
      "comunidades": [
        "Galicia"
      ]
    },
    {
      "id": "monachus-monachus",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/monachus-monachus-1.webp",
        "img/monachus-monachus-2.webp"
      ],
      "nombre": "Monachus monachus",
      "alternativas": [
        "Foca monje del Mediterráneo",
        "Vell marí",
        "Foca monje"
      ],
      "prioridad": "B",
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Carnivora",
      "cientifico": "Monachus monachus",
      "pistas": [
        "Mamífero costero oscuro y robusto que descansa en playas y cuevas del sur de Europa.",
        "Sin orejas externas y de color pardo muy oscuro; se alimenta de peces y pulpos."
      ],
      "info": [
        "Mamífero carnívoro (Carnivora) de la familia Phocidae.",
        "2-2,5 m; pelaje pardo muy oscuro en el dorso y claro en el vientre, cabeza redondeada y sin orejas externas.",
        "Aguas costeras del Mediterráneo y del Atlántico oriental, hoy en Madeira, el noroeste de África y sectores del Mediterráneo oriental; descansa en cuevas y playas apartadas.",
        "Come peces y cefalópodos; se reproduce en cuevas y tiene una sola cría por parto.",
        "La foca gris y la común tienen manchas y hocico más largo; la monje es oscura y de color uniforme.",
        "Una de las focas más escasas del mundo; en España solo hay citas esporádicas."
      ],
      "comunidades": [
        "Asturias"
      ]
    },
    {
      "id": "virus-de-marburgo",
      "tipo": "histologia",
      "categoria": "Microorganismos",
      "imagenes": [
        "img/virus-de-marburgo-1.webp"
      ],
      "nombre": "Virus de Marburgo",
      "alternativas": [
        "Marburg",
        "Virus Marburg"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Heunggongvirae",
      "grupo": "Monjiviricetes",
      "orden": "Mononegavirales",
      "cientifico": "Orthomarburgvirus marburgense",
      "pistas": [
        "Partícula alargada y filamentosa, como un hilo o un lazo, solo visible al microscopio electrónico.",
        "Causa fiebre hemorrágica grave y se transmite por contacto con fluidos corporales de personas infectadas."
      ],
      "info": [
        "Partícula del virus de Marburg (filovirus, ARN de cadena negativa).",
        "Microscopía electrónica de transmisión; aumento de decenas de miles de x.",
        "Filamento largo, a veces en lazo o en forma de pastor, con envoltura lipídica.",
        "El ébola es también filovirus pero es distinto en antigenicidad y enfermedad.",
        "Entra en células, replica su ARN y causa fiebre hemorrágica viral grave.",
        "Se transmite por fluidos corporales; los murciélagos fruteros son su reserva probable."
      ]
    },
    {
      "id": "conjugacion-de-escherichia-coli",
      "tipo": "histologia",
      "categoria": "Microorganismos",
      "imagenes": [
        "img/conjugacion-de-escherichia-coli-1.webp"
      ],
      "nombre": "Conjugación de Escherichia coli",
      "alternativas": [
        "Conjugación bacteriana"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Bacteria",
      "grupo": "Bacterias",
      "orden": "Enterobacteriales",
      "cientifico": "Escherichia coli",
      "pistas": [
        "Dos células se unen por un puente y se pasan material genético una a otra.",
        "El puente se llama pilo sexual y transfiere plásmidos, como los de resistencia a antibióticos."
      ],
      "info": [
        "Conjugación bacteriana: transferencia de ADN de una bacteria a otra.",
        "Microscopía electrónica; aumento de decenas de miles de x.",
        "Dos células unidas por un pilo sexual que forma el puente de transferencia.",
        "No usa virus ni ADN suelto: requiere contacto directo entre las dos células.",
        "Recombina material genético y puede transferir resistencia a antibióticos.",
        "Intestino de personas y animales; suelos y aguas contaminadas."
      ]
    },
    {
      "id": "ostrea-edulis",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/ostrea-edulis-1.webp"
      ],
      "nombre": "Ostrea edulis",
      "alternativas": [
        "Ostra europea",
        "Ostra común",
        "Ostra plana"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Ostreoida",
      "cientifico": "Ostrea edulis",
      "pistas": [
        "Molusco bivalvo de concha irregular y rugosa que se fija firme a rocas y otros soportes del mar.",
        "Filtra el agua para alimentarse y forma bancos en estuarios y bahías del Atlántico y el Mediterráneo."
      ],
      "info": [
        "Molusco bivalvo de la familia Ostreidae, conocida como ostra europea o común.",
        "Concha irregular, rugosa y gris-perlada de hasta 15 cm, fija por la valva izquierda a rocas u otros sustratos.",
        "Estuarios, bahías y rías del Atlántico nororiental y el Mediterráneo, en fondos duros o someros.",
        "Filtra gran volumen de agua para alimentarse de fitoplancton y partículas orgánicas.",
        "Concha más redonda y menos escamosa que la de la ostra del Pacífico.",
        "Pesquería y acuicultura tradicionales; poblaciones silvestres reducidas por enfermedades y sobreexplotación."
      ]
    },
    {
      "id": "mytilus-edulis",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/mytilus-edulis-1.webp",
        "img/mytilus-edulis-2.webp"
      ],
      "nombre": "Mytilus edulis",
      "alternativas": [
        "Mejillón",
        "Mejillón común"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Mytilida",
      "cientifico": "Mytilus edulis",
      "pistas": [
        "Molusco de concha negra y alargada que se agrupa en densos bancos de la zona intermareal.",
        "Se sujeta al sustrato con hilos resistentes llamados bisos y filtra el agua para comer."
      ],
      "info": [
        "Molusco bivalvo de la familia Mytilidae, conocido como mejillón común.",
        "Concha negra, alargada y asimétrica de hasta 10 cm, con líneas de crecimiento marcadas.",
        "Rocas y muelles de la zona intermareal del Atlántico Norte; forma bancos densos.",
        "Se sujeta al sustrato con hilos de biso y filtra fitoplancton del agua de mar.",
        "Concha más alargada y negra que la de otros mejillones y berberechos.",
        "Especie comercial de acuicultura y marisqueo en las costas del Atlántico."
      ]
    },
    {
      "id": "crassostrea-gigas",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/crassostrea-gigas-2.webp"
      ],
      "nombre": "Magallana gigas",
      "alternativas": [
        "Ostra del Pacífico",
        "Ostra japonesa",
        "Crassostrea gigas"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Ostreida",
      "cientifico": "Magallana gigas",
      "pistas": [
        "Molusco bivalvo de valvas muy rugosas e irregulares, de gran tamaño, criado en viveros de la costa atlántica.",
        "Se cultiva en bancos marinos y estuarios para consumo; filtra el agua del mar para alimentarse."
      ],
      "info": [
        "Molusco bivalvo de la familia Ostreidae, conocida como ostra del Pacífico o japonesa.",
        "Concha irregular, muy rugosa y escamosa, de hasta 25-30 cm, más grande y alargada que la ostra europea.",
        "Bancos intermareales y estuarios; originaria del Pacífico norte y occidental, introducida en Europa y otros mares.",
        "Filtra el agua de mar para alimentarse de fitoplancton y detritos en suspensión.",
        "Nombre cambiado taxonómicamente de Crassostrea gigas a Magallana gigas; el antiguo nombre sigue usándose.",
        "Es la ostra más cultivada del mundo para consumo humano; fuera de su área es especie introducida."
      ]
    },
    {
      "id": "donax-trunculus",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/donax-trunculus-1.webp",
        "img/donax-trunculus-2.webp"
      ],
      "nombre": "Donax trunculus",
      "alternativas": [
        "Coquina",
        "Concha fina",
        "Donax"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Cardiida",
      "cientifico": "Donax trunculus",
      "pistas": [
        "Molusco bivalvo triangular y brillante, de colores vivos, que se entierra rápido en la arena mojada de la playa.",
        "De colores vivos, se deja ver entre las olas y es apreciada en el marisqueo de playa."
      ],
      "info": [
        "Molusco bivalvo de la familia Donacidae, conocida como coquina o concha fina.",
        "Concha pequeña de hasta 5 cm, triangular, brillante y de colores muy variables (amarillo, rosa, violeta, azul).",
        "Playas de arena fina de Europa y el norte de África, enterrada en la zona de rompiente de las olas.",
        "Filtra el agua entre granos de arena y se entierra rápidamente al ser descubierta.",
        "Concha más pequeña y triangular que la de otras almejas de playa.",
        "Es objeto de marisqueo tradicional en playas del Atlántico y el Mediterráneo."
      ]
    },
    {
      "id": "ensis-ensis",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/ensis-ensis-1.webp"
      ],
      "nombre": "Ensis ensis",
      "alternativas": [
        "Navaja",
        "Navaja común",
        "Navaja de mar"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Adapedonta",
      "cientifico": "Ensis ensis",
      "pistas": [
        "Molusco de concha alargada y rectangular, como una herramienta de corte, que se entierra rápido en la arena.",
        "Vive en fondos arenosos someros del mar y es muy apreciado en gastronomía."
      ],
      "info": [
        "Molusco bivalvo de la familia Pharidae, conocida como navaja común.",
        "Concha alargada, rectangular y frágil de hasta 13 cm, de color marrón oscuro con brillo sedoso.",
        "Fondos arenosos someros del Atlántico nororiental y el Mediterráneo, desde la orilla hasta unos 60 m.",
        "Se entierra muy rápido en la arena con su pie muscular cuando se siente amenazada.",
        "Concha más rectangular y alargada que la de otras navajas y cuchillos.",
        "Es muy apreciada en gastronomía y objeto de marisqueo en zonas de marea."
      ]
    },
    {
      "id": "pecten-maximus",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/pecten-maximus-1.webp"
      ],
      "nombre": "Pecten maximus",
      "alternativas": [
        "Vieira",
        "Zamburiña grande",
        "Concha de peregrino"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Pectinida",
      "cientifico": "Pecten maximus",
      "pistas": [
        "Molusco en forma de abanico, de colores vivos y radios marcados, que nada abriendo y cerrando sus valvas.",
        "Habita sobre fondos arenosos y fangosos del Atlántico nororiental y es objeto de pesquería."
      ],
      "info": [
        "Molusco bivalvo de la familia Pectinidae, conocida como vieira o zamburiña grande.",
        "Concha abaniculada de hasta 15 cm, con radios marcados y colores variables: marrón, naranja, rosa o blanco.",
        "Fondos arenosos y fangosos someros del Atlántico nororiental, desde Noruega hasta Senegal.",
        "Puede nadar brevemente chasqueando las valvas para expulsar agua y huir de depredadores.",
        "Más grande que la zamburiña común, con radios fuertes y oreletas desiguales.",
        "Pesquería importante, especialmente en las rías gallegas; se consume al natural o en conserva."
      ]
    },
    {
      "id": "clibanarius-erythropus",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/clibanarius-erythropus-1.webp"
      ],
      "nombre": "Clibanarius erythropus",
      "alternativas": [
        "Ermitaño de patas rojas",
        "Cangrejo ermitaño de patas rojas"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Malacostraca",
      "orden": "Decapoda",
      "cientifico": "Clibanarius erythropus",
      "pistas": [
        "Crustáceo pequeño de extremidades coloradas que vive en pozas de marea entre rocas y cambia de concha al crecer.",
        "Cambia de concha a medida que crece y se esconde entre guijarros y algas de la orilla."
      ],
      "info": [
        "Crustáceo decápodo de la familia Diogenidae, conocido como cangrejo ermitaño de patas rojas.",
        "Cuerpo de 2 a 3 cm, abdomen blando y asimétrico protegido en una concha de molusco vacía; patas y pedúnculos oculares rojos.",
        "Zona intermareal rocosa: charcas, grietas y guijarros de la orilla, expuestos al vaivén de las mareas.",
        "Omnívoro; se alimenta de detritos, algas y pequeños organismos que encuentra entre las rocas.",
        "Sus patas y escamas oculares rojizas lo distinguen de otros cangrejos ermitaños costeros.",
        "Común en el litoral rocoso del Atlántico oriental y el Mediterráneo; no está amenazada."
      ]
    },
    {
      "id": "inachus-phalangium",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/inachus-phalangium-1.webp",
        "img/inachus-phalangium-2.webp"
      ],
      "nombre": "Inachus phalangium",
      "alternativas": [
        "Cangrejo araña fantasma",
        "Araña de mar de Leach",
        "Araña de las anémonas"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Malacostraca",
      "orden": "Decapoda",
      "cientifico": "Inachus phalangium",
      "pistas": [
        "Crustáceo pequeño de caparazón triangular y extremidades largas, a menudo cubierto de algas y epibiontes.",
        "Vive junto a cnidarios con tentáculos en fondos rocosos y mixtos de la costa poco profunda."
      ],
      "info": [
        "Crustáceo decápodo de la familia Inachidae, conocido como cangrejo araña fantasma.",
        "Caparazón triangular de unos 2 cm, pardo-rojizo, con tubérculos y patas largas y delgadas, a menudo cubierto de algas y esponjas.",
        "Fondos rocosos y mixtos con algas del litoral poco profundo, de 5 a 11 m y hasta más de 50 m.",
        "Se alimenta de pequeños invertebrados y detritos que encuentra entre el sustrato y las algas.",
        "Más pequeño y menos espinoso que el cangrejo araña dorso.",
        "Vive frecuentemente asociado a la anémona de mar, entre cuyos tentáculos se refugia."
      ]
    },
    {
      "id": "liocarcinus-holsatus",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/liocarcinus-holsatus-2.webp"
      ],
      "nombre": "Liocarcinus holsatus",
      "alternativas": [
        "Cangrejo volador",
        "Etrille de agua fría",
        "Cangrejo nadador"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Malacostraca",
      "orden": "Decapoda",
      "cientifico": "Liocarcinus holsatus",
      "pistas": [
        "Crustáceo de caparazón liso con las últimas extremidades aplanadas que usa como remos para nadar sobre arena y grava.",
        "Enterra parcialmente su cuerpo en fondos arenosos y fangosos de la costa hasta cuarenta metros."
      ],
      "info": [
        "Crustáceo decápodo de la familia Polybiidae, conocido como cangrejo volador o nadador.",
        "Caparazón liso de hasta 4 cm, más largo que ancho, gris parduzco verdoso, con las patas traseras aplanadas como remos.",
        "Fondos arenosos y fangosos desde la orilla hasta unos 300 m, del Atlántico nororiental.",
        "Nadador activo que se entierra parcialmente en la arena; come carroña y pequeños invertebrados.",
        "Carece de crestas en el caparazón, a diferencia de la nécora azul.",
        "Común en el litoral del Atlántico nororiental; no está evaluada en la Lista Roja."
      ]
    },
    {
      "id": "macropodia-rostrata",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/macropodia-rostrata-1.webp"
      ],
      "nombre": "Macropodia rostrata",
      "alternativas": [
        "Cangrejo araña de patas largas",
        "Araña de mar europea"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Malacostraca",
      "orden": "Decapoda",
      "cientifico": "Macropodia rostrata",
      "pistas": [
        "Crustáceo con apéndices delgados, parecido a un arácnido marino; se camufla con algas y esponjas.",
        "Vive en fondos rocosos y de algas del litoral; su caparazón es triangular y puntiagudo en el rostro."
      ],
      "info": [
        "Crustáceo decápodo de la familia Inachidae, cangrejos araña con patas largas y cuerpo pequeño.",
        "Caparazón triangular y puntiagudo de hasta 3 cm de largo; patas largas y delgadas, a menudo cubiertas de algas y esponjas para camuflaje.",
        "Fondos rocosos, praderas de algas y praderas de posidonia del Atlántico nororiental y el Mediterráneo; hasta unos 200 m.",
        "Omnívoro; se alimenta de pequeños invertebrados, algas y detritos que recoge con sus pequeñas pinzas.",
        "Se distingue de otros cangrejos araña por su tamaño menor y sus patas extremadamente largas y finas.",
        "No es peligroso para el ser humano; su camuflaje lo hace difícil de ver entre las algas."
      ]
    },
    {
      "id": "leucosolenia-botryoides",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/leucosolenia-botryoides-1.webp"
      ],
      "nombre": "Leucosolenia botryoides",
      "alternativas": [
        "Esponja tubo naranja",
        "Uva de mar",
        "Esponja de racimo"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Porifera",
      "orden": "Leucosolenida",
      "cientifico": "Leucosolenia botryoides",
      "pistas": [
        "Animal marino blanco formado por un manojo de cilindros finos que recuerdan una uva o un pompom.",
        "Vive adherida a rocas y algas en aguas poco profundas y filtra el agua para alimentarse."
      ],
      "info": [
        "Esponja calcárea de la familia Leucosoleniidae, conocida como esponja tubo naranja o uva de mar.",
        "Colonia blanca de tubos finos ramificados de hasta 2 cm, que forman un manojo como un racimo de uvas.",
        "Aguas someras, desde la línea de marea hasta unos 18 m, sobre algas y sustratos duros someros.",
        "Filtra partículas microscópicas del agua mediante células con flagelo en cámaras internas.",
        "A diferencia de Sycon ciliatum, forma colonias de muchos tubos y no un tubo solitario.",
        "Esponja marina común del Atlántico nororiental; no está protegida."
      ]
    },
    {
      "id": "sycon-ciliatum",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/sycon-ciliatum-1.webp",
        "img/sycon-ciliatum-2.webp"
      ],
      "nombre": "Sycon ciliatum",
      "alternativas": [
        "Esponja pequeña",
        "Bolsa de monedero",
        "Esponja ciliada"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Porifera",
      "orden": "Leucosolenida",
      "cientifico": "Sycon ciliatum",
      "pistas": [
        "Animal marino tubular de color blanco o grisáceo con un osculo rematado por una corona de espículas.",
        "Vive sobre rocas y algas en la orilla y en fondos someros, sujetada por una base delgada."
      ],
      "info": [
        "Esponja calcárea de la familia Sycettidae, conocida como esponja pequeña o bolsa de monedero.",
        "Tubo o vasija individual de hasta 5 cm, blanco crema o grisáceo, con superficie velluda y osculo coronado de espículas.",
        "Rocas, conchas y algas en la orilla y fondos someros del Atlántico, el mar del Norte y el Mediterráneo.",
        "Filtra partículas del agua que entra por poros de la superficie y sale por el osculo terminal.",
        "Antiguamente llamada Scypha ciliata; a simple vista se parece a Grantia compressa, que es aplanada y lisa.",
        "Común en costas europeas; indica substratos rocosos someros bien oxigenados."
      ]
    },
    {
      "id": "capros-aper",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/capros-aper-1.webp"
      ],
      "nombre": "Capros aper",
      "alternativas": [
        "Pez jabalí",
        "Ochavo"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Acanthuriformes",
      "cientifico": "Capros aper",
      "pistas": [
        "Pez pequeño y alto, con el hocico estirado como un tubo y un ojo enorme.",
        "Anaranjado y de cuerpo comprimido; forma bancos sobre fondos profundos y acaba en redes de arrastre."
      ],
      "info": [
        "Pez osteíctio (Actinopterygii, Acanthuriformes), familia Caproidae.",
        "Cuerpo alto y comprimido, hocico prolongado en un tubo protráctil, ojo grande y color rosado anaranjado; hasta 30 cm.",
        "Fondos de arena y fango de 40 a 700 m del Atlántico oriental y el Mediterráneo; común en Galicia.",
        "Forma bancos y come invertebrados pequeños; se reproduce en verano.",
        "El hocico tubular y el cuerpo alto lo separan de los espáridos y de los zeiformes mayores.",
        "Abundante y sin interés comercial directo; se usa para harina de pescado y como cebo."
      ]
    },
    {
      "id": "scophthalmus-maximus",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/scophthalmus-maximus-1.webp",
        "img/scophthalmus-maximus-2.webp"
      ],
      "nombre": "Scophthalmus maximus",
      "alternativas": [
        "Rodaballo",
        "Psetta maxima"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Scophthalmidae",
      "cientifico": "Scophthalmus maximus",
      "pistas": [
        "Pez plano de forma romboidal; los dos ojos están en la misma cara, sobre fondo de arena.",
        "Piel sin escamas con bultos óseos; es muy apreciado y se cría en granjas marinas."
      ],
      "info": [
        "Pez osteíctio (Actinopterygii, Pleuronectiformes), familia Scophthalmidae.",
        "Cuerpo romboidal y aplanado con los dos ojos en la cara superior; piel sin escamas y con tubérculos óseos; pardo moteado.",
        "Fondos de arena y conchas de 10 a 100 m del Atlántico nordeste, el Báltico y el Mediterráneo.",
        "Depredador bentónico; los juveniles viven en aguas someras; crece despacio y puede pasar de 20 años.",
        "El gallo (S. rhombus) es más ovalado y de piel lisa; el lenguado tiene los ojos en el lado derecho.",
        "Muy apreciado; es el pez plano más criado en acuicultura europea."
      ]
    },
    {
      "id": "pollachius-pollachius",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/pollachius-pollachius-1.webp",
        "img/pollachius-pollachius-2.webp"
      ],
      "nombre": "Pollachius pollachius",
      "alternativas": [
        "Abadejo",
        "Fogonero"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Gadidae",
      "cientifico": "Pollachius pollachius",
      "pistas": [
        "Pez alargado y pardo verdoso, con tres aletas dorsales y la mandíbula inferior hacia delante.",
        "No lleva barbilla en el mentón y tiene la línea lateral curva; vive entre rocas y algas."
      ],
      "info": [
        "Pez osteíctio (Actinopterygii, Gadiformes), familia Gadidae.",
        "Cuerpo alargado, mandíbula inferior prominente, sin barbillón, tres dorsales y dos anales; pardo verdoso con flancos plateados.",
        "Aguas frías del Atlántico nordeste, de Noruega a Portugal; costero, sobre rocas y algas hasta unos 200 m.",
        "Depredador de peces y crustáceos; los juveniles se refugian en aguas someras; desova en invierno y primavera.",
        "El carbonero (P. virens) tiene la línea lateral recta y el bacalao lleva barbillón; este la tiene curva y sin barba.",
        "Muy buscado por los pescadores deportivos; en Galicia se llama abadejo."
      ]
    },
    {
      "id": "ciliata-mustela",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/ciliata-mustela-1.webp",
        "img/ciliata-mustela-2.webp"
      ],
      "nombre": "Ciliata mustela",
      "alternativas": [
        "Barbada de cinco barbillas",
        "Motela"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Lotidae",
      "cientifico": "Ciliata mustela",
      "pistas": [
        "Pez alargado de las charcas de marea, con varias proyecciones carnosas bajo la boca.",
        "Varias proyecciones carnosas: una en el mentón y otras cuatro en el hocico; piel lisa y parda."
      ],
      "info": [
        "Pez osteíctio (Actinopterygii, Gadiformes), familia Lotidae.",
        "Cuerpo alargado y comprimido de piel lisa, con cinco barbillas: una en el mentón y cuatro en el hocico.",
        "Charcas de marea y fondos someros de costas rocosas del Atlántico nordeste; entre algas y bajo piedras.",
        "Crepuscular y nocturno; come crustáceos y gusanos pequeños; desova en invierno.",
        "Las otras barbadas del género vecino tienen tres barbillas y los gádidos comerciales solo una.",
        "Soporta bien los cambios de salinidad y temperatura de las charcas de marea."
      ]
    },
    {
      "id": "gaidropsarus-mediterraneus",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/gaidropsarus-mediterraneus-1.webp",
        "img/gaidropsarus-mediterraneus-2.webp"
      ],
      "nombre": "Gaidropsarus mediterraneus",
      "alternativas": [
        "Barbada mediterránea",
        "Motela de roca"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Lotidae",
      "cientifico": "Gaidropsarus mediterraneus",
      "pistas": [
        "Pez alargado que se esconde en grietas y charcas de roca, con proyecciones carnosas en la cabeza.",
        "Tres proyecciones y aletas dorsal y anal muy largas; nada entre algas y piedras."
      ],
      "info": [
        "Pez osteíctio (Actinopterygii, Gadiformes), familia Lotidae.",
        "Cuerpo alargado de color pardo oliva con tres barbillas (una en el mentón y dos en el hocico) y aletas dorsal y anal largas.",
        "Fondos rocosos y charcas de marea del Mediterráneo y del Atlántico oriental, hasta unos 50 m.",
        "Vive escondido en grietas; se alimenta de crustáceos y peces pequeños; desova en primavera.",
        "La barbada de cinco barbillas tiene dos más; los góbidos no llevan ninguna.",
        "Resiste aguas someras y templadas y es muy territorial."
      ]
    },
    {
      "id": "cottus-gobio",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/cottus-gobio-2.webp"
      ],
      "nombre": "Cottus gobio",
      "alternativas": [
        "Cachuelo",
        "Escorpión de río"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cataluña",
        "Navarra"
      ],
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Scorpaeniformes",
      "cientifico": "Cottus gobio",
      "pistas": [
        "Pequeño pez de ríos fríos y limpios, con cabeza grande, boca ancha y aletas pectorales en forma de abanico.",
        "Vive oculto entre piedras del lecho rocoso; no tiene vejiga natatoria, por eso se mantiene en el fondo."
      ],
      "info": [
        "Pez teleósteo del orden Scorpaeniformes, familia Cottidae (los escorpiónidos de agua dulce).",
        "Hasta 15 cm; cabeza grande y aplastada, boca amplia, piel sin escamas y aletas pectorales grandes y separadas.",
        "Ríos y arroyos de agua fría, clara y bien oxigenada, con lecho de grava y piedras; en España solo en los Pirineos (cuencas del Garona, Bidasoa y Nive), no en Galicia.",
        "Esquivo y nocturno; se alimenta de pequeños invertebrados bentónicos y huevos de otros peces.",
        "El gobio (Gobius) tiene aleta pélvica modificada en ventosa y vive en mares, no en ríos fríos de montaña.",
        "Bioindicador de buena calidad del agua; poblaciones fragmentadas por presas y canales; protegido en varios países."
      ]
    },
    {
      "id": "cedrus-libani",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/cedrus-libani-1.webp",
        "img/cedrus-libani-2.webp",
        "img/cedrus-libani-3.webp"
      ],
      "nombre": "Cedrus libani",
      "alternativas": [
        "Cedro del Líbano",
        "Cedro de Líbano"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Plantae",
      "grupo": "Gimnospermas",
      "orden": "Pinales",
      "cientifico": "Cedrus libani",
      "pistas": [
        "Árbol de copa ancha y tronco enorme; sus hojas finas y rígidas crecen en manojos sobre brotes cortos.",
        "Sus piñas son de pie, en forma de tonel, y se deshacen al madurar; las ramas viejas son casi horizontales."
      ],
      "info": [
        "Familia Pinaceae; conífera de gran porte, de 25 a 40 m, con tronco grueso y copa aparasolada.",
        "Acículas cortas, rígidas y oscuras, en hacecillos sobre brotes cortos; piñas erectas, en tonel, que se deshacen.",
        "Montañas del Líbano y Turquía; en España se planta en parques, jardines y algunas repoblaciones.",
        "Especie monoica y perenne; polinización por viento y semillas aladas dispersadas por el viento.",
        "El cedro del Atlas tiene agujas más cortas y azuladas; el deodara, la guía caída y ramas péndulas.",
        "Símbolo nacional del Líbano; madera aromática y muy duradera, usada desde la Antigüedad."
      ]
    },
    {
      "id": "liriodendron-tulipifera",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/liriodendron-tulipifera-1.webp",
        "img/liriodendron-tulipifera-2.webp",
        "img/liriodendron-tulipifera-3.webp"
      ],
      "nombre": "Liriodendron tulipifera",
      "alternativas": [
        "Tulípero"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Magnoliales",
      "cientifico": "Liriodendron tulipifera",
      "pistas": [
        "Árbol de tronco recto y hojas muy singulares: cuatro lóbulos y la punta cortada en línea recta.",
        "Sus flores parecen tulipanes verdes y anaranjados; los frutos forman un racimo de sámaras aladas."
      ],
      "info": [
        "Familia Magnoliaceae; árbol caducifolio de 20 a 35 m, a veces más, de tronco recto y copa amplia.",
        "Hojas tetra lobuladas con el ápice truncado; flores acampanadas verde-amarillas con base anaranjada; sámaras en cono.",
        "Este de Norteamérica; cultivado en Europa y en el norte de España, sobre todo en Galicia.",
        "Florece en primavera; es melífero y sus semillas aladas se dispersan con el viento.",
        "El plátano de sombra tiene hojas lobuladas, pero su punta es puntiaguda y el fruto es una bola de aquenios.",
        "Madera ligera y recta, muy apreciada; ornamental por su porte y su floración."
      ]
    },
    {
      "id": "sorbus-aucuparia",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/sorbus-aucuparia-1.webp",
        "img/sorbus-aucuparia-2.webp"
      ],
      "nombre": "Sorbus aucuparia",
      "alternativas": [
        "Serbal de los cazadores",
        "Mostajo",
        "Serbal silvestre"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Rosales",
      "cientifico": "Sorbus aucuparia",
      "pistas": [
        "Arbolillo de hojas compuestas con muchos foliolos dentados y frutos rojos en racimos.",
        "En otoño se cubre de pequeños pomos anaranjados; crece en montañas y zonas frescas."
      ],
      "info": [
        "Familia Rosaceae; árbol pequeño, de 8 a 15 m, de copa redondeada y corteza gris lisa.",
        "Hojas compuestas con 5 a 7 pares de foliolos aserrados; flores blancas en corimbos; pomos rojo-anaranjados.",
        "Europa y Asia templada; en España en Pirineos, Cordillera Cantábrica y montes húmedos del noroeste.",
        "Caducifolio; florece en mayo-junio y los frutos maduran en otoño, dispersados por las aves.",
        "El serbal blanco tiene hojas simples y envés blanquecino; el serbal común, hojas compuestas y frutos mayores.",
        "Ornamental y melífero; sus frutos son astringentes y se usan en mermeladas, nunca crudos en grandes cantidades."
      ]
    },
    {
      "id": "platycladus-orientalis",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/platycladus-orientalis-1.webp",
        "img/platycladus-orientalis-2.webp",
        "img/platycladus-orientalis-3.webp"
      ],
      "nombre": "Platycladus orientalis",
      "alternativas": [
        "Thuja orientalis",
        "Tuya oriental"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Plantae",
      "grupo": "Gimnospermas",
      "orden": "Pinales",
      "cientifico": "Platycladus orientalis",
      "pistas": [
        "Arbolillo de ramas aplastadas en abanico, cubiertas de hojas escamosas de color verde claro.",
        "Sus conos son carnosos y azulados al principio, luego leñosos, con ganchos; se usa en setos."
      ],
      "info": [
        "Familia Cupressaceae; arbusto o arbolillo de 5 a 10 m, con copa cónica y ramillas en un plano vertical.",
        "Hojas escamosas, opuestas y muy pegadas, verde claro; conos masculinos amarillos y femeninos azulados, luego leñosos.",
        "China y Corea; cultivado en toda España en jardines, setos y cementerios.",
        "Perenne y monoico; polinización por viento a finales de invierno.",
        "La tuya occidental tiene las ramillas en plano horizontal y conos lisos; los cipreses, hojas menos aplastadas.",
        "Muy usado en jardinería y como seto; en la medicina tradicional china se emplean hojas y semillas."
      ]
    },
    {
      "id": "ophrys-bombyliflora",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/ophrys-bombyliflora-1.webp",
        "img/ophrys-bombyliflora-2.webp",
        "img/ophrys-bombyliflora-3.webp"
      ],
      "nombre": "Ophrys bombyliflora",
      "alternativas": [
        "Orquídea abeja",
        "Abejera"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Asparagales",
      "cientifico": "Ophrys bombyliflora",
      "pistas": [
        "Hierba pequeña de flores verdosas cuyo labelo imita un abejorro rechoncho, oscuro y peludo.",
        "Florece en pastos y matorrales secos del Mediterráneo; sus flores no tienen espolón."
      ],
      "info": [
        "Familia Orchidaceae; orquídea terrestre de 10 a 30 cm, con dos tubérculos subterráneos.",
        "Hojas basales en roseta; flores de 2 a 6, sépalos verdes y labelo pardo-violáceo con reflejo azulado.",
        "Región mediterránea; pastizales, matorrales y bordes de cultivo, sobre todo en el litoral y Baleares.",
        "Florece de febrero a mayo; los machos de abejorro intentan copular con el labelo y transportan los polinios.",
        "Otras abejas tienen el labelo con espolón o colores más vivos; esta destaca por su forma redondeada y oscura.",
        "El género es célebre por el engaño sexual; no se recolecta por su escaso interés hortícola."
      ]
    },
    {
      "id": "sedum-album",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/sedum-album-1.webp",
        "img/sedum-album-2.webp",
        "img/sedum-album-3.webp"
      ],
      "nombre": "Sedum album",
      "alternativas": [
        "Uva de gato",
        "Siempreviva menor"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Saxifragales",
      "cientifico": "Sedum album",
      "pistas": [
        "Planta crasa que forma alfombras de hojas cilíndricas, verdes y a menudo rojizas.",
        "Sus flores son blancas y estrelladas, en ramilletes; vive en rocas, muros y tejados secos."
      ],
      "info": [
        "Familia Crassulaceae; planta perenne de 5 a 20 cm, rastrera y muy ramificada.",
        "Hojas carnosas, cilíndricas y pequeñas, verdes o rojizas; flores blancas de cinco pétalos en cimas.",
        "Rocas, muros, tejados y suelos pedregosos; común en casi toda la Península y Baleares.",
        "Hace fotosíntesis CAM, ahorra agua y se propaga por tallos rastreros y esquejes.",
        "Sedum acre tiene hojas más cortas y flores amarillas; S. dasyphyllum, hojas grisáceas y pelosas.",
        "Ornamental en rocallas y cubiertas verdes; resiste muy bien la sequía y el pleno sol."
      ]
    },
    {
      "id": "pinguicola-grandiflora",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/pinguicola-grandiflora-1.webp",
        "img/pinguicola-grandiflora-2.webp",
        "img/pinguicola-grandiflora-3.webp"
      ],
      "nombre": "Pinguicula grandiflora",
      "alternativas": [
        "Grasilla",
        "Tiraña"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Lamiales",
      "cientifico": "Pinguicula grandiflora",
      "pistas": [
        "Roseta de hojas carnosas, verde amarillento y brillantes, pegadas al sustrato húmedo.",
        "Flores violetas grandes con la garganta blanca y un largo espolón; captura mosquitos en sus hojas."
      ],
      "info": [
        "Familia Lentibulariaceae; planta carnívora perenne de 10 a 20 cm, con roseta de hojas crasas.",
        "Hojas glandulares verde amarillento; flores violetas de 3 a 4 cm con garganta blanca y espolón largo.",
        "Rocas rezumantes, turberas y prados húmedos; Pirineos, Cantabria, Galicia e Irlanda.",
        "Atrapa insectos con las glándulas de sus hojas; pasa el invierno como yema subterránea (hibernáculo).",
        "Pinguicula vulgaris tiene flores más pequeñas y hojas amarillentas; P. alpina, flores blancas.",
        "Ornamental para turberas y jardines húmedos; sensible a la desecación y a la contaminación del agua."
      ]
    },
    {
      "id": "ophioglossum-vulgatum",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/ophioglossum-vulgatum-1.webp",
        "img/ophioglossum-vulgatum-2.webp",
        "img/ophioglossum-vulgatum-3.webp"
      ],
      "nombre": "Ophioglossum vulgatum",
      "alternativas": [
        "Ofiogloso"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Plantae",
      "grupo": "Pteridofitas",
      "orden": "Ophioglossales",
      "cientifico": "Ophioglossum vulgatum",
      "pistas": [
        "Helecho diminuto con una sola hoja entera y ovalada y una espiga delgada que sale de su base.",
        "La espiga lleva dos filas de esporangios y recuerda a la lengua de un reptil; vive en prados húmedos."
      ],
      "info": [
        "Familia Ophioglossaceae; helecho pequeño de 10 a 30 cm, con un único fronde por año.",
        "Limbo estéril ovalado y entero; segmento fértil en espiga con dos hileras de esporangios.",
        "Prados húmedos, claros y dunas fijas; disperso por el norte y el centro de la Península.",
        "Perenne y micorrízico; el gametofito vive bajo tierra y depende de hongos.",
        "Botrychium tiene la parte estéril dividida; otros helechos pequeños presentan frondes divididas.",
        "Indicador de prados viejos y húmedos; no tiene uso ornamental y pasa muy desapercibido."
      ]
    },
    {
      "id": "asplenium-scolopendrium",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/asplenium-scolopendrium-1.webp",
        "img/asplenium-scolopendrium-2.webp",
        "img/asplenium-scolopendrium-3.webp"
      ],
      "nombre": "Asplenium scolopendrium",
      "alternativas": [
        "Phyllitis scolopendrium",
        "Lengua de ciervo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Pteridofitas",
      "orden": "Polypodiales",
      "cientifico": "Asplenium scolopendrium",
      "pistas": [
        "Planta de frondes enteras, largas y acintadas, con la base en forma de corazón.",
        "Los soros forman líneas diagonales en el envés; crece en rocas y muros sombreados y húmedos."
      ],
      "info": [
        "Familia Aspleniaceae; helecho perenne con frondes de 20 a 60 cm, antes incluido en el género Phyllitis.",
        "Frondes enteras, lampiñas y brillantes, con dos lóbulos en la base; soros alargados y oblicuos en el envés.",
        "Rocas calizas, muros, pozos y bosques umbríos; norte y este de la Península y Baleares.",
        "Perenne; se reproduce por esporas y forma matas densas en ambientes muy húmedos.",
        "La mayoría de los Asplenium ibéricos tiene la fronda dividida; esta especie destaca por su hoja entera y acintada.",
        "Ornamental en jardines umbríos; el nombre antiguo Phyllitis sigue apareciendo en muchas guías."
      ]
    },
    {
      "id": "polytrichum-juniperinum",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/polytrichum-juniperinum-1.webp",
        "img/polytrichum-juniperinum-2.webp",
        "img/polytrichum-juniperinum-3.webp"
      ],
      "nombre": "Polytrichum juniperinum",
      "alternativas": [
        "Musgo de enebro"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Bryophyta",
      "orden": "Polytrichales",
      "cientifico": "Polytrichum juniperinum",
      "pistas": [
        "Planta de tallos erectos que forma céspedes densos, con hojas rematadas por una punta rojiza.",
        "Sus cápsulas son prismáticas y van sobre un pedicelo; crece en suelos ácidos y taludes."
      ],
      "info": [
        "Familia Polytrichaceae; musgo acrocárpico de 3 a 10 cm, con tallos simples y hojas rígidas.",
        "Hojas lanceoladas con nervio que sobresale en una arista rojiza; cápsula prismática con caliptra peluda.",
        "Suelos ácidos, brezales, taludes y claros de bosque; común en el norte y el oeste peninsular.",
        "Dioico; los espermatozoides nadan hasta la arquegonio con agua de lluvia y las esporas se dispersan por el viento.",
        "Polytrichum commune es mayor y tiene las hojas extendidas en seco; P. piliferum es grisáceo.",
        "Fija el suelo y retiene humedad; se ha usado como sustituto de la turba y en jardinería."
      ]
    },
    {
      "id": "bifurcaria-bifurcata",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/bifurcaria-bifurcata-1.webp",
        "img/bifurcaria-bifurcata-2.webp",
        "img/bifurcaria-bifurcata-3.webp"
      ],
      "nombre": "Bifurcaria bifurcata",
      "alternativas": [
        "Bifurcaria"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Chromista",
      "grupo": "Algas pardas",
      "orden": "Fucales",
      "cientifico": "Bifurcaria bifurcata",
      "pistas": [
        "Alga parda de ejes cilíndricos que se dividen en dos por igual, como una horquilla repetida.",
        "Vive en charcas y rocas del litoral atlántico; sus extremos se engrosan al madurar."
      ],
      "info": [
        "Familia Sargassaceae; alga parda perenne de ejes cilíndricos y ramificación dicótoma, de 30 a 70 cm.",
        "Talo oliváceo, sin vesículas, con receptáculos alargados en las puntas y mechones de pelos.",
        "Charcas y rocas del intermareal bajo y submareal somero; litoral atlántico, de Galicia al País Vasco.",
        "Se reproduce por gametos y esporas; resiste bien el oleaje y la desecación en las charcas.",
        "Cystoseira tiene ejes aplanados y vesículas de flotación; esta carece de ellas y se bifurca limpiamente.",
        "Indicadora de costa rocosa bien conservada; se han estudiado sus polisacáridos y antioxidantes."
      ]
    },
    {
      "id": "padina-pavonica",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/padina-pavonica-1.webp",
        "img/padina-pavonica-2.webp",
        "img/padina-pavonica-3.webp"
      ],
      "nombre": "Padina pavonica",
      "alternativas": [
        "Cola de pavo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Chromista",
      "grupo": "Algas pardas",
      "orden": "Dictyotales",
      "cientifico": "Padina pavonica",
      "pistas": [
        "Alga en forma de abanico abierto, con bandas concéntricas claras y oscuras y el borde rizado.",
        "Es blanquecina porque se cubre de sales de calcio; vive en fondos someros y charcas mediterráneas."
      ],
      "info": [
        "Familia Dictyotaceae; alga parda calcificada, de 5 a 10 cm, con talo en abanico y bandas concéntricas.",
        "Talo laminar, flabelado, con el margen enrollado y una fina capa de carbonato cálcico en la cara superior.",
        "Fondos someros y charcas del Mediterráneo y del Atlántico cálido; en España, litoral mediterráneo y Canarias.",
        "Alterna generaciones y se reproduce por esporas; la calcificación varía con la luz y la estación.",
        "Dictyota no está calcificada ni tiene forma de abanico; Zonaria es más oscura y menos calcificada.",
        "Bioindicadora de aguas limpias y someras; su aspecto de cola de pavo real le da el nombre."
      ]
    },
    {
      "id": "saccharina-latissima",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/saccharina-latissima-1.webp",
        "img/saccharina-latissima-2.webp",
        "img/saccharina-latissima-3.webp"
      ],
      "nombre": "Saccharina latissima",
      "alternativas": [
        "Laminaria saccharina",
        "Kelp azucarado"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Chromista",
      "grupo": "Algas pardas",
      "orden": "Laminariaceae",
      "cientifico": "Saccharina latissima",
      "pistas": [
        "Alga parda grande, con una hoja entera, ancha y ondulada, de color miel y margen rizado.",
        "Se fija a las rocas por un rizo y un corto pie; antes se llamaba de otra forma."
      ],
      "info": [
        "Familia Laminariaceae; alga parda de gran tamaño, de 2 a 5 m, con lámina entera y ondulada.",
        "Lámina parda amarillenta y arrugada, pie corto y disco de fijación; antes incluida en el género Laminaria.",
        "Aguas frías del Atlántico y del norte del Pacífico; en España en el litoral cantábrico y Galicia.",
        "Perenne; alterna una fase grande y otra microscópica y se reproduce por esporas.",
        "Laminaria digitata tiene la lámina dividida en dedos; L. hyperborea, el pie rugoso y la lámina más oscura.",
        "Se usa para obtener alginatos, como alimento (kombu) y en estudios de biocombustibles."
      ]
    },
    {
      "id": "paronychia-argentea",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/paronychia-argentea-1.webp",
        "img/paronychia-argentea-2.webp",
        "img/paronychia-argentea-3.webp"
      ],
      "nombre": "Paronychia argentea",
      "alternativas": [
        "Sanguinaria",
        "Paroniquia plateada"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Caryophyllaceae",
      "cientifico": "Paronychia argentea",
      "pistas": [
        "Hierba rastrera con brácteas blanquecinas y escariosas que parecen escamas.",
        "Sus flores son diminutas, blanquecinas y sin pétalos vistosos, agrupadas entre hojas grisáceas."
      ],
      "info": [
        "Familia Caryophyllaceae; hierba perenne rastrera de 5 a 25 cm, de aspecto plateado.",
        "Hojas opuestas con estípulas escariosas y brillantes; flores minúsculas en glomérulos.",
        "Pastos secos, claros, matorrales y suelos pedregosos; centro, sur y este de la Península.",
        "Florece de primavera a verano; sus brácteas reflejan la luz y reducen la pérdida de agua.",
        "Paronychia capitata es más peluda y verde; otras especies del género viven en montaña.",
        "Se ha usado como astringente en la medicina popular; no tiene uso ornamental destacado."
      ]
    },
    {
      "id": "iberolacerta-monticola",
      "tipo": "animal",
      "categoria": "Reptiles",
      "imagenes": [
        "img/iberolacerta-monticola-1.webp",
        "img/iberolacerta-monticola-2.webp"
      ],
      "nombre": "Iberolacerta monticola",
      "alternativas": [
        "Lacerta monticola",
        "Lagartija serrana"
      ],
      "prioridad": "B",
      "reino": "Animalia",
      "grupo": "Reptilia",
      "orden": "Squamata",
      "cientifico": "Iberolacerta monticola",
      "pistas": [
        "Pequeño reptil aplanado que corre entre rocas de montaña y se esconde en las grietas.",
        "Dorso pardo verdoso con manchas oscuras en los flancos; vive en montañas del noroeste."
      ],
      "info": [
        "Reptil escamoso (Squamata) de la familia Lacertidae.",
        "Pequeña y aplanada, de dorso pardo verdoso con manchas oscuras en los flancos y cabeza corta; cola larga.",
        "Endémica del noroeste ibérico: roquedos y matorrales de montaña de Galicia, Asturias, León y la Serra da Estrela.",
        "Insectívora y muy heliófila; se refugia en grietas de roca y pone pocos huevos bajo piedras.",
        "Otras lagartijas del género viven en los Pirineos; esta se separa por el dibujo de manchas y por su área.",
        "Endemismo ibérico ligado a ambientes fríos de montaña; es vulnerable al calentamiento."
      ],
      "comunidades": [
        "Asturias"
      ]
    },
    {
      "id": "apis-mellifera",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/apis-mellifera-1.webp",
        "img/apis-mellifera-2.webp"
      ],
      "nombre": "Apis mellifera",
      "alternativas": [
        "Abeja melífera",
        "Abeja doméstica"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Hymenoptera",
      "cientifico": "Apis mellifera",
      "pistas": [
        "Insecto social de cuerpo peludo que visita flores y transporta polen en sus patas posteriores.",
        "Construye panales de cera con celdas hexagonales y comunica a sus compañeras dónde hay alimento."
      ],
      "info": [
        "Insecto himenóptero de la familia Apidae.",
        "Obreras de 10 a 15 mm; tórax piloso y abdomen con bandas de color variable.",
        "Prados, bosques claros y jardines; anida en cavidades y también en colmenas.",
        "Vive en colonias con reina, obreras y machos; las obreras recogen néctar y polen.",
        "Las obreras tienen en las patas posteriores cestas para transportar polen.",
        "Una danza de las obreras comunica a sus compañeras la localización del alimento."
      ]
    },
    {
      "id": "pelodytes-ibericus",
      "tipo": "animal",
      "categoria": "Anfibios",
      "imagenes": [
        "img/pelodytes-ibericus-1.webp",
        "img/pelodytes-ibericus-2.webp"
      ],
      "nombre": "Pelodytes ibericus",
      "alternativas": [
        "Sapillo moteado ibérico",
        "Sapillo moteado"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Amphibia",
      "orden": "Anura",
      "cientifico": "Pelodytes ibericus",
      "pistas": [
        "Anfibio pequeño de piel rugosa y ojos saltones, con pupila vertical.",
        "Canta de noche tras las lluvias en charcas temporales del suroeste."
      ],
      "info": [
        "Anfibio anuro de la familia Pelodytidae, endémico de la península ibérica.",
        "Pequeño, de 3 a 4 cm, con piel verrugosa parda o verdosa y manchas; ojos saltones y patas traseras largas.",
        "Zonas húmedas del sur y oeste ibérico: charcas, arroyos y acequias en matorral mediterráneo.",
        "Nocturno; se reproduce tras las lluvias de invierno y primavera, con renacuajos en charcas temporales.",
        "Los sapos comunes son mayores y tienen glándulas parótidas; este es pequeño, de piel rugosa y pupila vertical.",
        "Es una especie endémica del suroeste peninsular, descrita como especie distinta en el año 2000."
      ]
    },
    {
      "id": "macronectes-giganteus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/macronectes-giganteus-1.webp"
      ],
      "nombre": "Macronectes giganteus",
      "alternativas": [
        "Petrel gigante antártico"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Procellariiformes",
      "cientifico": "Macronectes giganteus",
      "pistas": [
        "Ave marina enorme de pico robusto y ganchudo, con formas oscuras y blancas.",
        "Vive en el océano Austral y acude a las colonias de pingüinos a buscar carroña."
      ],
      "info": [
        "Ave marina del orden Procellariiformes y familia Procellariidae.",
        "Ave grande de pico robusto; existen formas de plumaje oscuro y blanco.",
        "Habita el océano Austral y cría en costas antárticas e islas subantárticas.",
        "Se alimenta de peces, calamares, kril, otras aves y carroña.",
        "La punta verdosa del pico ayuda a distinguirlo del petrel gigante norteño.",
        "Los machos son mayores que las hembras y es una de las aves voladoras más pesadas."
      ]
    },
    {
      "id": "milvus-migrans",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/milvus-migrans-1.webp",
        "img/milvus-migrans-2.webp"
      ],
      "nombre": "Milvus migrans",
      "alternativas": [
        "Milano negro",
        "Milano migrador"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Accipitriformes",
      "cientifico": "Milvus migrans",
      "pistas": [
        "Rapaz parduzca de cola poco ahorquillada que planea sobre ríos y llanuras.",
        "Migra al Sahel y forma dormideros comunales; come carroña y peces."
      ],
      "info": [
        "Ave rapaz diurna del orden Accipitriformes, familia Accipitridae.",
        "Rapaz mediana y parda, con cola poco ahorquillada y alas largas; en vuelo muestra manchas claras en las primarias.",
        "Llanuras y riberas de Eurasia, África y Australia; en España cría cerca de ríos y humedales y migra al Sahel.",
        "Oportunista: carroña, peces, insectos y pequeños vertebrados; nidifica en árboles; migradora transahariana.",
        "El milano real tiene la cola más ahorquillada y tonos rojizos; el negro es más parduzco y con la cabeza clara.",
        "Forma dormideros comunales; en España es común en Doñana y en las vegas de los grandes ríos."
      ]
    },
    {
      "id": "accipiter-nisus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/accipiter-nisus-2.webp"
      ],
      "nombre": "Accipiter nisus",
      "alternativas": [
        "Gavilán común",
        "Gavilán"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Accipitriformes",
      "cientifico": "Accipiter nisus",
      "pistas": [
        "Rapaz pequeña de alas cortas y redondeadas, ojos amarillos y cola larga barrada.",
        "Caza aves pequeñas entre la vegetación con vuelos rápidos; la hembra es mayor."
      ],
      "info": [
        "Ave rapaz diurna del orden Accipitriformes, familia Accipitridae.",
        "Macho gris azulado y anaranjado por debajo; hembra parda y mayor; ojos amarillos y cola larga barrada.",
        "Bosques, campiñas y ciudades de Europa y Asia templadas; en España ocupa casi toda la península.",
        "Caza aves pequeñas al acecho y con vuelos rápidos entre la vegetación; nidifica en árboles.",
        "El azor es mayor y más robusto, con alas más anchas; el gavilán es esbelto y de vuelo más ligero.",
        "Las hembras, casi el doble de grandes que los machos, cazan presas mayores: un caso claro de dimorfismo inverso."
      ]
    },
    {
      "id": "columba-palumbus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/columba-palumbus-2.webp"
      ],
      "nombre": "Columba palumbus",
      "alternativas": [
        "Paloma torcaz",
        "Torcaz"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Columbiformes",
      "cientifico": "Columba palumbus",
      "pistas": [
        "Ave gris de tamaño grande, con un collar blanco en el cuello y franjas blancas en el ala.",
        "Come semillas y brotes; su vuelo nupcial incluye planeos con las alas en V."
      ],
      "info": [
        "Ave columbiforme de la familia Columbidae.",
        "La paloma más grande de Europa, de 40 a 45 cm; gris azulada, con collar blanco en el cuello y franjas blancas en las alas.",
        "Bosques, parques y cultivos de Europa y Asia occidental; en España es común en la península y Baleares.",
        "Come semillas, brotes y frutos; nidifica en árboles y hace varias puestas al año.",
        "La paloma bravía no tiene collar blanco; la zurita es más pequeña y con dos bandas negras en el ala.",
        "Su vuelo nupcial incluye ascensos y planeos con las alas en V; es especie cinegética en España."
      ]
    },
    {
      "id": "streptopelia-decaocto",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/streptopelia-decaocto-1.webp"
      ],
      "nombre": "Streptopelia decaocto",
      "alternativas": [
        "Tórtola turca",
        "Tortola turca"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Columbiformes",
      "cientifico": "Streptopelia decaocto",
      "pistas": [
        "Ave pálida gris-beige con un collar negro ribeteado de blanco.",
        "Arrullo trisílabo; vive en pueblos y jardines y anida cerca de edificios."
      ],
      "info": [
        "Ave columbiforme de la familia Columbidae.",
        "Tórtola pálida gris-beige, con un collar negro ribeteado de blanco y puntas blancas en la cola.",
        "Pueblos, jardines y campiñas de Europa, Asia y el norte de África; en España se expandió desde mediados del siglo XX.",
        "Granívora; nidifica cerca de edificios, hace varias puestas al año y es residente.",
        "La tórtola común es más pequeña, parda y con dibujo escamoso en el ala; la turca es lisa y con collar negro.",
        "Colonizó Europa desde los Balcanes en pocas décadas; su arrullo trisílabo es muy reconocible."
      ]
    },
    {
      "id": "coturnix-coturnix",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/coturnix-coturnix-1.webp",
        "img/coturnix-coturnix-2.webp"
      ],
      "nombre": "Coturnix coturnix",
      "alternativas": [
        "Codorniz común",
        "Codorniz"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Galliformes",
      "cientifico": "Coturnix coturnix",
      "pistas": [
        "Ave rechoncha y parda, rayada, de cola muy corta y vuelo explosivo.",
        "Migra al África tropical y cría en campos de cereal; canta de noche."
      ],
      "info": [
        "Ave galliforme de la familia Phasianidae; es la única galliforme migradora de Europa.",
        "Pequeña, de 16 a 18 cm, rechoncha y parda con rayas claras; el macho tiene la garganta oscura.",
        "Herbazales, cultivos y prados de Europa, Asia y África; en España cría en campos de cereal.",
        "Migradora transahariana; come semillas e insectos; nidifica en el suelo y es muy discreta.",
        "La perdiz es mayor y más robusta; la codorniz es pequeña, de cola corta y con estrías claras en el dorso.",
        "Su canto trisílabo, repetido de noche en los sembrados, delata su presencia; es especie cinegética."
      ]
    },
    {
      "id": "phasianus-colchicus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/phasianus-colchicus-1.webp",
        "img/phasianus-colchicus-2.webp"
      ],
      "nombre": "Phasianus colchicus",
      "alternativas": [
        "Faisán común",
        "Faisán"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Galliformes",
      "cientifico": "Phasianus colchicus",
      "pistas": [
        "Macho cobrizo con cabeza verde y carúncula roja, y cola larguísima.",
        "La hembra es parda y críptica; nidifica en el suelo y come semillas e insectos."
      ],
      "info": [
        "Ave galliforme de la familia Phasianidae, originaria de Asia.",
        "Macho de plumaje cobrizo, cabeza verde oscura y carúncula roja, con cola muy larga; la hembra es parda y críptica.",
        "Campos, sotos y bordes de bosque; introducido en Europa y en España para la caza.",
        "Omnívoro: semillas, brotes e insectos; nidifica en el suelo y no migra.",
        "El macho de perdiz es gris y rojizo y sin cola larga; el faisán macho es inconfundible por su cola y colores.",
        "Especie exótica naturalizada; se suelta cada año para la caza, por lo que muchas poblaciones dependen de repoblaciones."
      ]
    },
    {
      "id": "delichon-urbicum",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/delichon-urbicum-1.webp"
      ],
      "nombre": "Delichon urbicum",
      "alternativas": [
        "Avión común",
        "Avion comun"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Passeriformes",
      "cientifico": "Delichon urbicum",
      "pistas": [
        "Pájaro negro azulado con obispillo blanco y cola poco ahorquillada.",
        "Construye nidos de barro bajo los aleros y caza insectos en vuelo."
      ],
      "info": [
        "Ave paseriforme de la familia Hirundinidae.",
        "Pequeño, de 13 a 15 cm, negro azulado por arriba y blanco por abajo, con obispillo blanco y cola poco ahorquillada.",
        "Pueblos y ciudades de Europa, Asia y África; cría bajo aleros y puentes.",
        "Insectívoro aéreo; migrador transahariano; construye nidos de barro en colonias.",
        "La golondrina común tiene cola muy ahorquillada y garganta roja; el avión común tiene obispillo blanco y cola corta.",
        "Sus nidos de barro bajo los tejados son un símbolo de las aldeas; ha disminuido por la pérdida de insectos y de lugares de nidificación."
      ]
    },
    {
      "id": "tachymarptis-melba",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/tachymarptis-melba-1.webp",
        "img/tachymarptis-melba-2.webp"
      ],
      "nombre": "Tachymarptis melba",
      "alternativas": [
        "Vencejo real",
        "Apus melba"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Apodiformes",
      "cientifico": "Tachymarptis melba",
      "pistas": [
        "Ave oscura de alas muy largas y vientre blanco que casi nunca se posa.",
        "Duerme y se aparea en vuelo; nidifica en grietas de cortados y edificios."
      ],
      "info": [
        "Ave apodiforme de la familia Apodidae; antes se llamaba Apus melba.",
        "El vencejo mayor de Europa, de 20 a 23 cm; pardo oscuro por arriba y blanco en vientre y garganta.",
        "Montañas y ciudades del sur de Europa, el norte de África y Asia; en España en cortados y edificios.",
        "Insectívoro aéreo; pasa casi toda la vida en vuelo; migra al África tropical y nidifica en grietas.",
        "El vencejo común es más pequeño y todo oscuro; el real tiene vientre blanco y alas más largas.",
        "Puede dormir y aparearse en vuelo; es de los pocos animales que apenas se posan."
      ]
    },
    {
      "id": "perdix-perdix",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/perdix-perdix-2.webp"
      ],
      "nombre": "Perdix perdix",
      "alternativas": [
        "Perdiz pardilla",
        "Perdiz parda"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Galliformes",
      "cientifico": "Perdix perdix",
      "pistas": [
        "Galliforme grisáceo, más pequeño que su pariente rojo, con flancos rayados.",
        "Vive en campos abiertos del norte; forma bandadas fuera de la cría."
      ],
      "info": [
        "Ave galliforme de la familia Phasianidae.",
        "Más pequeña que la perdiz roja; gris pardusca, con flancos rayados y una mancha oscura en el vientre.",
        "Campos abiertos y linderos de Europa y Asia; en España en el norte, sobre todo en Pirineos y la meseta norte.",
        "Granívora e insectívora; nidifica en el suelo; sedentaria y gregaria fuera de la época de cría.",
        "La perdiz roja tiene pico y patas rojos y garganta blanca; la pardilla es más gris y con mancha ventral.",
        "En España está en regresión por la intensificación agrícola; es especie cinegética en declive."
      ]
    },
    {
      "id": "tierra",
      "tipo": "espacio",
      "categoria": "Espacio",
      "nombre": "Tierra",
      "alternativas": [
        "Planeta Tierra"
      ],
      "imagenes": [
        "img/tierra-1.webp"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Cuerpo rocoso con grandes océanos azules, continentes y nubes blancas.",
        "Es el tercero desde el Sol y tiene un gran satélite natural."
      ],
      "info": [
        "Planeta rocoso, tercero del sistema solar a partir del Sol.",
        "Diámetro ecuatorial de unos 12.756 km; a unos 150 millones de km del Sol por término medio.",
        "En esta fotografía del Apolo 17 se ven África, océanos y nubes blancas.",
        "A diferencia de Venus, posee grandes océanos de agua líquida en su superficie.",
        "Se formó hace unos 4.500 millones de años a partir de material del sistema solar joven.",
        "Su atmósfera está compuesta sobre todo por nitrógeno y oxígeno; tiene un satélite natural."
      ]
    },
    {
      "id": "impactita",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/impactita-1.webp"
      ],
      "nombre": "Impactita",
      "alternativas": [
        "Roca de impacto",
        "Brecha de impacto"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Piedra terrestre fundida y rota por el choque de un meteorito.",
        "Mezcla vidrio y fragmentos rotos; no vino del espacio, se formó en el suelo."
      ],
      "info": [
        "Tipo de objeto: roca terrestre originada por un impacto.",
        "No tiene tamaño fijo: aparece en capas y bloques de metros dentro y alrededor del hoyo.",
        "Fragmentos rotos y vidrio fundido mezclados, con aspecto de brecha.",
        "No es un meteorito: no llega del espacio, se hace con roca local fundida.",
        "Se origina cuando el choque funde y fractura la roca del terreno.",
        "Aparece en estructuras como Monturaqui (Chile) o Ries (Alemania)."
      ]
    },
    {
      "id": "pallasita",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/pallasita-1.webp"
      ],
      "nombre": "Pallasita",
      "alternativas": [
        "Siderolito con olivino"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Meteorito con cristales verdes o ambarinos engastados en una red metálica brillante.",
        "El metal forma una red continua alrededor de cristales redondeados, no una roca fragmentada y cementada."
      ],
      "info": [
        "Tipo de objeto: meteorito de hierro y piedra (siderolito).",
        "Llegan del cinturón de asteroides; los ejemplares suelen medir centímetros.",
        "Cristales de olivino verdes o ámbar dentro de una malla de metal claro.",
        "La mesosiderita también mezcla metal y piedra, pero con silicatos en brecha.",
        "Origen debatido: podría estar en el límite núcleo-manto o venir de un impacto que mezcló olivino y metal.",
        "Su olivino es casi tan antiguo como el sistema solar: unos 4.500 millones de años."
      ]
    },
    {
      "id": "acondrita",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/acondrita-1.webp",
        "img/acondrita-2.webp"
      ],
      "nombre": "Acondrita",
      "alternativas": [
        "Acondrita pétrea"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Meteorito pétreo sin las bolitas fundidas típicas de los más primitivos.",
        "Procede de cuerpos que se fundieron y se separaron en capas, o de la superficie de un planeta."
      ],
      "info": [
        "Tipo de objeto: meteorito pétreo sin cóndrulos.",
        "Del cinturón de asteroides y también de Marte o de la Luna; de gramos a kilos.",
        "Textura granular o brechoide, sin las bolitas (cóndrulos) de las condritas.",
        "La condrita conserva cóndrulos; esta se fundió y perdió esa textura.",
        "Proviene de cuerpos que se fundieron y diferenciaron, o de la superficie de planetas.",
        "Algunas son rocas marcianas o lunares que llegaron a la Tierra como meteoritos."
      ]
    },
    {
      "id": "acantilado",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/acantilado-2.webp"
      ],
      "nombre": "Acantilado",
      "alternativas": [
        "Acantilado costero"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Pared rocosa vertical que cae directamente sobre el mar o un lago.",
        "Las olas socavan su base, abren una cueva y la pared acaba desplomándose."
      ],
      "info": [
        "Forma costera de erosión marina.",
        "Las olas golpean la base, excavan una muesca y el bloque superior cae por su propio peso.",
        "Pared vertical, plataforma de abrasión al pie y bloques caídos junto a ella.",
        "El acantilado vivo sigue retrocediendo; el muerto queda ya separado del oleaje.",
        "Abundan en Asturias, Cantabria, Galicia y Baleares, sobre rocas duras.",
        "Su retroceso destruye suelo y viviendas; se estudia para ordenar el litoral."
      ]
    },
    {
      "id": "duna",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/duna-1.webp",
        "img/duna-2.webp"
      ],
      "nombre": "Duna",
      "alternativas": [
        "Duna eólica",
        "Médano"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Montículo de granos sueltos modelado por el viento, con ondulaciones en su superficie.",
        "El viento arrastra los granos, que se frenan en un obstáculo y se acumulan."
      ],
      "info": [
        "Forma de relieve eólica (de acumulación).",
        "El viento transporta granos por saltación y los deposita al perder velocidad.",
        "Ladera suave de barlovento y cara de sotavento más inclinada; ripples en la superficie.",
        "Las dunas migran lentamente; una duna fósil está cementada y ya no se mueve.",
        "Doñana, Maspalomas (Gran Canaria) y Corralejo (Fuerteventura) tienen grandes campos.",
        "Protegen la costa del oleaje; sus arenas se explotaron y hoy están protegidas."
      ]
    },
    {
      "id": "meandro",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/meandro-1.webp",
        "img/meandro-2.webp"
      ],
      "nombre": "Meandro",
      "alternativas": [
        "Meandro fluvial",
        "Lazo del río"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Curva muy cerrada de un río en su tramo bajo, a veces con forma de herradura.",
        "El agua roe la orilla exterior y deposita arenas en la interior, y la curva se acentúa."
      ],
      "info": [
        "Forma fluvial de erosión y sedimentación.",
        "La corriente erosiona la orilla cóncava y deposita sedimentos en la convexa.",
        "Orilla exterior escarpada y orilla interior con barra de arena; a veces isla alargada.",
        "Al cortarse el cuello de la curva queda un lago en herradura (brazo muerto).",
        "El Ebro y el Guadalquivir forman curvas así en sus llanuras aluviales.",
        "Los cambios de trazado afectan a riberas, cultivos y límites de fincas."
      ]
    },
    {
      "id": "delta",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/delta-1.webp",
        "img/delta-2.webp"
      ],
      "nombre": "Delta",
      "alternativas": [
        "Delta fluvial",
        "Desembocadura en delta"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Tierra nueva en forma de abanico donde un río llega al mar o a un lago.",
        "El río pierde velocidad al entrar en el agua y suelta la carga de sedimentos."
      ],
      "info": [
        "Forma fluvio-marina de acumulación.",
        "Al remansarse el agua, el río deposita arenas y limos y se abre en brazos.",
        "Abanico de brazos y marismas, con aguas turbias por el sedimento.",
        "El estuario es lo contrario: el mar invade la desembocadura y arrastra los sedimentos.",
        "El delta del Ebro es el mejor ejemplo español; el del Nilo, el más famoso.",
        "Son tierras fértiles y frágiles, amenazadas por el hundimiento del terreno y la subida del mar."
      ]
    },
    {
      "id": "cabalgamiento",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/cabalgamiento-1.webp",
        "img/cabalgamiento-2.webp"
      ],
      "nombre": "Cabalgamiento",
      "alternativas": [
        "Manto de corrimiento"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Falla inversa de gran recorrido: rocas antiguas montan por encima de otras más modernas.",
        "La compresión empuja los materiales, que se rompen y se apilan unos sobre otros."
      ],
      "info": [
        "Estructura tectónica: falla inversa de bajo ángulo y gran desplazamiento.",
        "La compresión acorta la corteza y empuja un bloque sobre el otro.",
        "Superficie de falla inclinada, con rocas antiguas encima de rocas jóvenes.",
        "En una falla normal el bloque superior baja; aquí sube y se superpone.",
        "El manto de Glencoul (Escocia) es un ejemplo clásico; en España, los mantos del Pirineo.",
        "Engrosa la corteza y levanta cordilleras; explica los mantos de corrimiento."
      ]
    },
    {
      "id": "madera-fosil",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/madera-fosil-2.webp"
      ],
      "nombre": "Madera petrificada",
      "alternativas": [
        "Xilópalo"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Tronco convertido en piedra que aún muestra los anillos de crecimiento.",
        "La sílice entró en las células y las copió una a una; a veces quedan colores de ágata."
      ],
      "info": [
        "Fósil de tallo leñoso (plantas vasculares), conservado por permineralización.",
        "Desde el Carbonífero hasta tiempos recientes; los yacimientos más famosos son del Triásico.",
        "Conserva la estructura del leño (anillos, vasos y fibras), sustituida por sílice.",
        "No es una roca sedimentaria normal ni un mineral: es un resto vegetal fosilizado.",
        "El tronco queda enterrado en cenizas o arenas ricas en sílice, y el agua lo sustituye poco a poco.",
        "Se pule como piedra semipreciosa; el Bosque Petrificado de Arizona es el ejemplo más conocido."
      ]
    },
    {
      "id": "tejido-conectivo-laxo",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/tejido-conectivo-laxo-1.webp"
      ],
      "nombre": "Tejido conectivo laxo",
      "alternativas": [
        "Conectivo laxo",
        "Tejido areolar"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Tejido conectivo",
      "orden": "Conectivo laxo",
      "pistas": [
        "Fibras finas, células dispersas y mucho espacio entre ellas bajo la piel.",
        "Colágeno y elastina sueltas entre fibroblastos y otras células bajo la epidermis."
      ],
      "info": [
        "Tejido conjuntivo laxo o areolar.",
        "Extensión de tejido observada a 400×; tinción no indicada por la fuente.",
        "Fibras dispuestas de manera laxa e irregular, con células dispersas.",
        "El tejido conjuntivo denso tiene fibras más compactas.",
        "Sostiene estructuras y permite el intercambio de sustancias.",
        "Bajo epitelios y alrededor de vasos sanguíneos."
      ]
    },
    {
      "id": "foliculo-piloso",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/foliculo-piloso-3.webp"
      ],
      "nombre": "Folículo piloso",
      "alternativas": [
        "Pelo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Tejido epitelial",
      "orden": "Piel",
      "pistas": [
        "Estructura en la piel de la que nace un cabello, con su raíz bajo la superficie.",
        "Tiene una glándula sebácea anexa y un músculo que eriza el cabello cuando hay frío o miedo."
      ],
      "info": [
        "Invaginación epidérmica que rodea la raíz de un pelo.",
        "Corte de piel de félido, microscopía óptica a 40×; tinción no indicada.",
        "Raíz rodeada por vainas; el bulbo contiene la matriz pilosa.",
        "A diferencia del tallo aislado, incluye las vainas y la matriz.",
        "La matriz produce las células queratinizadas del pelo.",
        "En la piel con pelo de los mamíferos."
      ]
    },
    {
      "id": "reticulo-endoplasmatico-rugoso",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/reticulo-endoplasmatico-rugoso-1.webp"
      ],
      "nombre": "Retículo endoplasmático rugoso",
      "alternativas": [
        "RER",
        "Retículo rugoso",
        "Retículo endoplásmico rugoso"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Célula",
      "orden": "Orgánulos",
      "pistas": [
        "Orgánulo de membranas apiladas con gránulos; solo se ve al microscopio electrónico.",
        "Fabrica proteínas que viajan en vesículas hacia el aparato de Golgi."
      ],
      "info": [
        "Orgánulo membranoso de la célula eucariota: retículo endoplasmático rugoso.",
        "Microscopía electrónica de transmisión de una sección fina de páncreas; aumento no indicado en el original.",
        "Cisternas apiladas y paralelas con ribosomas adheridos a la cara externa.",
        "El retículo liso carece de ribosomas y se ocupa de lípidos y detoxificación.",
        "Sintetiza y pliega proteínas destinadas al Golgi, a la membrana o al exterior celular.",
        "Muy abundante en células acinares del páncreas, hepatocitos y neuronas."
      ]
    },
    {
      "id": "elastina",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/elastina.webp"
      ],
      "nombre": "Elastina",
      "alternativas": [
        "Fibras elásticas"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Tejido conectivo",
      "orden": "Fibras elásticas",
      "pistas": [
        "Proteína fibrosa que se estira y recupera su forma; abunda en pleura y paredes de arterias.",
        "Forma una red ondulada y ramificada entre el colágeno, con aspecto de muelle."
      ],
      "info": [
        "Proteína fibrilar del tejido conectivo: componente principal de las fibras elásticas.",
        "Microscopía multifotón de fluorescencia (láser de 770 nm); fibras marcadas en verde.",
        "Fibras gruesas, onduladas y ramificadas que se entrecruzan formando una red laxa.",
        "El colágeno forma haces rectos y estriados; estas fibras son más finas y deformables.",
        "Confieren elasticidad: devuelven la forma al tejido después de estirarlo.",
        "En pleura y pulmón, paredes de arterias, piel y ligamentos."
      ]
    },
    {
      "id": "globulos-vermellos",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/globulos-vermellos-1.webp",
        "img/globulos-vermellos-2.webp"
      ],
      "nombre": "Hematíes falciformes",
      "alternativas": [
        "Glóbulos rojos en hoz",
        "Hematíes en hoz",
        "Drepanocitos"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Tejido conectivo",
      "orden": "Sangre",
      "pistas": [
        "Células rosadas sin núcleo sobre fondo claro; muchas tienen forma de media luna.",
        "Frotis de un trastorno hereditario: las células deformadas se atascan en los vasos."
      ],
      "info": [
        "Extendido de sangre periférica (tejido conectivo líquido) de una anemia falciforme.",
        "Tinción de Giemsa; aumento no indicado en el original.",
        "Muchos hematíes alargados en forma de hoz o media luna, con extremos puntiagudos; también hay células diana.",
        "Los hematíes sanos son discos bicóncavos; aquí la hemoglobina anómala deforma la célula.",
        "La hemoglobina S cristaliza al perder oxígeno y deforma el hematíe, que se destruye antes de lo normal.",
        "En sangre periférica de personas con anemia falciforme (drepanocitosis), enfermedad hereditaria."
      ]
    },
    {
      "id": "diploschistes-muscorum",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/diploschistes-muscorum-1.webp",
        "img/diploschistes-muscorum-2.webp"
      ],
      "nombre": "Diploschistes muscorum",
      "alternativas": [
        "Diploschistes"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Fungi",
      "grupo": "Ascomicetos",
      "orden": "Graphidaceae",
      "cientifico": "Diploschistes muscorum",
      "pistas": [
        "Liquen costroso de color blanquecino con puntos negros hundidos, como pequeños cráteres.",
        "Empieza viviendo sobre musgos y liquenes de suelo pobre, y luego los va cubriendo."
      ],
      "info": [
        "Liquen ascomicete de la familia Graphidaceae; antes se situaba en Thelotremataceae.",
        "Talo costroso blanquecino o grisáceo; apotecios negros hundidos, urceolados, dispersos por la costra.",
        "Sobre musgos y líquenes del suelo en brezales, pastos pobres y montañas.",
        "El hongo se asocia con un alga; al principio parasita líquenes del género Cladonia y después forma su propia costra.",
        "Otros líquenes costrosos tienen apotecios en forma de disco; aquí están hundidos como cráteres.",
        "Bioindicador de suelos pobres y poco alterados."
      ]
    },
    {
      "id": "amanita-muscaria",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/amanita-muscaria-1.webp",
        "img/amanita-muscaria-2.webp"
      ],
      "nombre": "Amanita muscaria",
      "alternativas": [
        "Matamoscas",
        "Amanita roja",
        "Falsa oronja"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Fungi",
      "grupo": "Basidiomicetos",
      "orden": "Amanitaceae",
      "cientifico": "Amanita muscaria",
      "pistas": [
        "Seta de sombrero rojo con verrugas blancas, láminas blancas y pie con anillo y volva.",
        "Crece en bosques de coníferas y caducifolios; es tóxica y provoca trastornos nerviosos."
      ],
      "info": [
        "Amanitáceas (Amanitaceae), hongos basidiomicetes.",
        "Sombrero rojo con verrugas blancas; láminas blancas; pie blanco con anillo y volva.",
        "Bosques de coníferas y caducifolios, sobre suelos ácidos; común en el norte de España.",
        "Micorrízica; fructifica en otoño y se asocia con raíces de árboles.",
        "La oronja tiene sombrero anaranjado, láminas amarillas y no lleva verrugas blancas.",
        "Tóxica y alucinógena; no debe consumirse."
      ]
    },
    {
      "id": "boletus-edulis",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/boletus-edulis-1.webp",
        "img/boletus-edulis-2.webp"
      ],
      "nombre": "Boletus edulis",
      "alternativas": [
        "Boleto comestible",
        "Ceps",
        "Hongo blanco"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Fungi",
      "grupo": "Basidiomicetos",
      "orden": "Boletaceae",
      "cientifico": "Boletus edulis",
      "pistas": [
        "Seta de sombrero marrón y pie grueso y claro, con una red de líneas en la parte alta.",
        "Debajo del sombrero lleva poros, no láminas; crece en pinares y robledales en otoño."
      ],
      "info": [
        "Boletáceas (Boletaceae), hongos basidiomicetes.",
        "Sombrero marrón, convexo; poros blancos que amarillean; pie robusto y reticulado; carne blanca.",
        "Bosques de pinos, robles y hayas; otoño; común en el norte de España.",
        "Micorrízico; forma simbiosis con las raíces de los árboles.",
        "Otros boletos tienen el sombrero más oscuro o rojizo; aquí el pie reticulado y los poros son característicos.",
        "Comestible muy apreciado, de los hongos más buscados."
      ]
    },
    {
      "id": "lactarius-deliciosus",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/lactarius-deliciosus-1.webp",
        "img/lactarius-deliciosus-2.webp"
      ],
      "nombre": "Lactarius deliciosus",
      "alternativas": [
        "Níscalo",
        "Rovellón",
        "Lactarius"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Fungi",
      "grupo": "Basidiomicetos",
      "orden": "Russulaceae",
      "cientifico": "Lactarius deliciosus",
      "pistas": [
        "Seta anaranjada con círculos concéntricos en el sombrero y láminas del mismo color.",
        "Al cortarla suelta un líquido naranja que se vuelve verde; crece en pinares en otoño."
      ],
      "info": [
        "Russuláceas (Russulaceae), hongos basidiomicetes.",
        "Sombrero anaranjado con bandas concéntricas; láminas anaranjadas; látex naranja que vira a verde.",
        "Pinares, sobre todo de pino; otoño; frecuente en el norte y el este de España.",
        "Micorrízico; la carne y el látex se manchan de verde al aire.",
        "Otros lactarios tienen látex rojo o violáceo; este lo tiene naranja.",
        "Comestible apreciado, conocido como níscalo o rovellón."
      ]
    },
    {
      "id": "periplaneta-americana",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/periplaneta-americana-1.webp"
      ],
      "nombre": "Periplaneta americana",
      "alternativas": [
        "Cucaracha americana",
        "Cucaracha roja"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Blattodea",
      "cientifico": "Periplaneta americana",
      "pistas": [
        "Insecto rojizo de cuerpo ovalado y antenas muy largas que corre por rincones húmedos y oscuros.",
        "De noche sale a buscar restos de comida; sus alas cubren casi todo el abdomen y tiene una mancha clara en el tórax."
      ],
      "info": [
        "Blattodea de la familia Blattidae: una cucaracha doméstica, no un escarabajo.",
        "Cuerpo ovalado y aplanado de 3 a 4 cm, pardo-rojizo; pronoto con una mancha amarillenta y alas que cubren el abdomen.",
        "Cosmopolita en edificios, alcantarillas y sótanos húmedos y cálidos; en España sobre todo en zonas urbanas y costeras.",
        "Nocturna y omnívora: come restos, papel y alimentos; la hembra lleva una ooteca con decenas de huevos.",
        "La cucaracha oriental (Blatta orientalis) es más oscura y no vuela; esta es más clara y puede planear.",
        "Plaga urbana que puede transportar bacterias; no pica ni transmite enfermedades por picadura."
      ]
    },
    {
      "id": "lucanus-cervus",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/lucanus-cervus-1.webp",
        "img/lucanus-cervus-2.webp",
        "img/lucanus-cervus-3.webp"
      ],
      "nombre": "Lucanus cervus",
      "alternativas": [
        "Ciervo volante",
        "Escarabajo ciervo"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Coleoptera",
      "cientifico": "Lucanus cervus",
      "pistas": [
        "Coleóptero forestal con mandíbulas enormes en forma de cuernos en el macho.",
        "Sus larvas viven varios años en madera muerta de robles; los adultos vuelan al atardecer en verano."
      ],
      "info": [
        "Coleoptera de la familia Lucanidae; los machos llevan mandíbulas hipertrofiadas.",
        "Macho de 5 a 8 cm con mandíbulas ramificadas; hembra más pequeña y con mandíbulas cortas; cuerpo pardo-negruzco.",
        "Bosques caducifolios con robles y madera muerta; en España sobre todo en el norte y noreste.",
        "La larva se alimenta de madera en descomposición durante 3 a 5 años; el adulto vive pocas semanas y lame savia.",
        "El macho parece un ciervo por sus mandíbulas, pero no muerde con fuerza; la hembra se confunde con otros escarabajos.",
        "Está protegido por la Directiva Hábitats y suele incluirse en catálogos de especies vulnerables."
      ]
    },
    {
      "id": "dorcus-parallelipipedus",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/dorcus-parallelipipedus-1.webp",
        "img/dorcus-parallelipipedus-2.webp"
      ],
      "nombre": "Dorcus parallelipipedus",
      "alternativas": [
        "Escarabajo ciervo pequeño",
        "Dorcus"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Coleoptera",
      "cientifico": "Dorcus parallelipipedus",
      "pistas": [
        "Coleóptero negro mate y rechoncho, de élitros estriados y mandíbulas cortas.",
        "Vive en troncos y ramas muertas; es más oscuro y de menor talla que su pariente de cuernos grandes."
      ],
      "info": [
        "Coleoptera Lucanidae, pariente pequeño del ciervo volante.",
        "De 1,8 a 3,2 cm, negro mate; mandíbulas cortas y robustas, élitros con estrías finas y cabeza ancha.",
        "Bosques y dehesas con madera muerta; común en casi toda la península y Baleares.",
        "La larva se desarrolla en tocones y ramas caídas; los adultos salen de primavera a verano.",
        "El ciervo volante es mayor, pardo y con mandíbulas enormes; este es negro, más pequeño y de mandíbulas cortas.",
        "Ayuda a descomponer la madera muerta y es indicador de bosques con árboles viejos."
      ]
    },
    {
      "id": "polistes-dominula",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/polistes-dominula-1.webp",
        "img/polistes-dominula-2.webp"
      ],
      "nombre": "Polistes dominula",
      "alternativas": [
        "Avispa papelera",
        "Avispa dominula"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Hymenoptera",
      "cientifico": "Polistes dominula",
      "pistas": [
        "Insecto esbelto de patas amarillas que construye un panal con celdas abiertas.",
        "Cuelga su nido bajo aleros y tejados; las larvas se crían en celdas sin cubrir."
      ],
      "info": [
        "Hymenoptera de la familia Vespidae; un himenóptero social, no una abeja.",
        "De 1,3 a 1,7 cm, cuerpo esbelto; patas y antenas amarillas, abdomen con bandas negras y amarillas.",
        "Zonas soleadas y humanizadas de Europa, Norte de África y Asia; común en toda España.",
        "Construye nidos de papel masticado con celdas abiertas; captura orugas y otros insectos para las larvas.",
        "La avispa común (Vespula) es más rechoncha, con abdomen más ancho y nidos cerrados.",
        "Suelen convivir varias reinas fundadoras en un mismo nido, algo raro entre los himenópteros sociales."
      ]
    },
    {
      "id": "harmonia-axyridis",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/harmonia-axyridis-1.webp",
        "img/harmonia-axyridis-2.webp"
      ],
      "nombre": "Harmonia axyridis",
      "alternativas": [
        "Mariquita asiática",
        "Mariquita multicolor"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Coleoptera",
      "cientifico": "Harmonia axyridis",
      "pistas": [
        "Coleóptero redondeado y brillante, con élitros de color variable y muchos puntos negros.",
        "Originaria de Asia; invade cultivos y edificios y desplaza a los coccinélidos autóctonos."
      ],
      "info": [
        "Coleoptera Coccinellidae; un escarabajo depredador, no un chinche.",
        "De 5 a 8 mm, forma de cúpula; color variable, de amarillo a rojo o negro, con 0 a 21 puntos.",
        "Originaria de Asia; introducida en Europa y América, hoy común en jardines y cultivos de España.",
        "Tanto la larva como el adulto devoran pulgones; en otoño forma agregaciones para invernar en edificios.",
        "Las mariquitas nativas suelen tener patrones más fijos y menor tamaño; esta es más grande y variable.",
        "Es una especie invasora que puede desplazar a las mariquitas autóctonas."
      ]
    },
    {
      "id": "pieris-napi",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/pieris-napi-1.webp",
        "img/pieris-napi-2.webp"
      ],
      "nombre": "Pieris napi",
      "alternativas": [
        "Blanca verdinervada"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Pieris napi",
      "pistas": [
        "Mariposa de tamaño medio cuyas alas muestran venas verdosas por el reverso.",
        "Vuela en prados y claros; sus orugas comen crucíferas como mostazas y berros."
      ],
      "info": [
        "Lepidoptera de la familia Pieridae; una mariposa diurna.",
        "Envergadura de 4 a 5 cm; blanca por el anverso, con venas verdosas y escamas oscuras por el reverso.",
        "Prados húmedos, claros y bordes de bosque de Europa y Asia; en España más frecuente en el norte y montañas.",
        "Dos o tres generaciones al año; la oruga se alimenta de crucíferas y la pupa pasa el invierno.",
        "La blanca de la col (Pieris rapae) tiene una mancha negra en el ala anterior y venas menos marcadas.",
        "Sus alas cerradas parecen una hoja; es frecuente en zonas frescas y umbrías."
      ]
    },
    {
      "id": "polyommatus-icarus",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/polyommatus-icarus-1.webp",
        "img/polyommatus-icarus-2.webp"
      ],
      "nombre": "Polyommatus icarus",
      "alternativas": [
        "Azul común",
        "Mariposa azul"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Polyommatus icarus",
      "pistas": [
        "Lepidóptero pequeño; el macho tiene el anverso violáceo y la hembra pardo, con puntos anaranjados por debajo.",
        "Sus orugas comen leguminosas como lotos y alfalfas en prados y cunetas."
      ],
      "info": [
        "Lepidoptera Lycaenidae; una mariposa diurna de la familia de los licénidos.",
        "Envergadura de 2,5 a 3,5 cm; macho azul violeta, hembra parda; reverso gris con puntos negros y naranjas.",
        "Prados, cunetas y pastizales de Europa, Asia y Norte de África; abundante en toda España.",
        "Dos o tres generaciones al año; la oruga se alimenta de leguminosas y la pupa inverna.",
        "Otras azules tienen el reverso más claro o sin puntos naranjas; el macho de esta es el más común.",
        "Es una de las mariposas diurnas más abundantes y fáciles de ver en primavera."
      ]
    },
    {
      "id": "pararge-aegeria",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/pararge-aegeria-2.webp"
      ],
      "nombre": "Pararge aegeria",
      "alternativas": [
        "Mariposa de los muros",
        "Ninfa de los bosques"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Pararge aegeria",
      "pistas": [
        "Lepidóptero pardo con manchas crema y pequeños ocelos negros en las alas.",
        "Le gusta la sombra: vuela en claros y senderos arbolados posándose en hojas y helechos."
      ],
      "info": [
        "Lepidoptera Nymphalidae, subfamilia Satyrinae.",
        "Envergadura de 4 a 4,5 cm; alas pardas con manchas crema y ocelos negros con pupilas.",
        "Bosques, sombreados y setos de Europa y Norte de África; común en la España húmeda y en montañas.",
        "Dos o tres generaciones; la oruga come gramíneas y la especie inverna como larva o pupa.",
        "Otras mariposas pardas de bosque tienen menos manchas; esta luce ocelos bien marcados.",
        "Es más activa en sombra que otras mariposas y se posa a menudo en el suelo."
      ]
    },
    {
      "id": "nymphalis-antiopa",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/nymphalis-antiopa-1.webp",
        "img/nymphalis-antiopa-2.webp"
      ],
      "nombre": "Nymphalis antiopa",
      "alternativas": [
        "Mariposa del sauce",
        "Antiopa"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Nymphalis antiopa",
      "pistas": [
        "Lepidóptero grande de alas granate con un borde crema y manchas azules.",
        "Sus orugas viven en árboles de ribera; los adultos pueden pasar el invierno escondidos."
      ],
      "info": [
        "Lepidoptera Nymphalidae; mariposa diurna de alas dentadas.",
        "Envergadura de 6 a 7,5 cm; alas granate oscuro con borde crema y manchas azules.",
        "Bosques y sotos de zonas templadas del hemisferio norte; en España en el norte y zonas húmedas.",
        "Una generación al año; la oruga come hojas de sauce, álamo y abedul.",
        "El borde claro y las manchas azules la distinguen de otras mariposas oscuras.",
        "Los adultos pueden vivir casi un año e invernar en huecos de árboles."
      ]
    },
    {
      "id": "gonepteryx-rhamni",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/gonepteryx-rhamni-1.webp",
        "img/gonepteryx-rhamni-2.webp"
      ],
      "nombre": "Gonepteryx rhamni",
      "alternativas": [
        "Limonera",
        "Mariposa limonera"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Gonepteryx rhamni",
      "pistas": [
        "Lepidóptero amarillo verdoso que parece una hoja, con un punto naranja en cada ala.",
        "Vuela pronto en primavera; su oruga vive en el espino cerval y el aliso."
      ],
      "info": [
        "Lepidoptera Pieridae; una mariposa diurna.",
        "Envergadura de 5 a 6 cm; macho amarillo limón y hembra verdosa; alas con nervios marcados y un punto naranja.",
        "Claros de bosque y setos de Europa y Asia templada; en España sobre todo en el norte y zonas montañosas.",
        "Una generación al año; la oruga come hojas de espino cerval y aliso; el adulto inverna.",
        "La cleopatra (Gonepteryx cleopatra) tiene tonos anaranjados en el macho y un punto distinto.",
        "Es una de las mariposas más longevas: los adultos pueden vivir casi un año."
      ]
    },
    {
      "id": "talpa-europaea",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/talpa-europaea-1.webp"
      ],
      "nombre": "Talpa europaea",
      "alternativas": [
        "Topo común",
        "Topo europeo",
        "Talpa talpa"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Eulipotyphla",
      "cientifico": "Talpa europaea",
      "pistas": [
        "Mamífero subterráneo de pelo aterciopelado y patas delanteras anchas para excavar.",
        "Ojos diminutos y hocico rosado; sus montones de tierra delatan las galerías."
      ],
      "info": [
        "Mamífero eulipotiflo (Eulipotyphla) de la familia Talpidae.",
        "De 12 a 16 cm; pelaje negro aterciopelado, hocico rosado, ojos diminutos cubiertos y patas delanteras anchas con uñas fuertes.",
        "Suelos sueltos de prados, huertos y bosques de Europa; en la Península los topos son Talpa occidentalis y T. aquitania.",
        "Vive en galerías que excava con las patas delanteras; come lombrices e insectos; activo de día y de noche y no hiberna.",
        "El desmán nada y tiene trompa; los topos ibéricos son especies distintas, casi idénticas a simple vista.",
        "Los montones de tierra (topineras) delatan sus galerías; no es un roedor, sino un insectívoro."
      ]
    },
    {
      "id": "mustela-putorius",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/mustela-putorius-1.webp",
        "img/mustela-putorius-2.webp"
      ],
      "nombre": "Mustela putorius",
      "alternativas": [
        "Turón",
        "Turon europeo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Carnivora",
      "cientifico": "Mustela putorius",
      "pistas": [
        "Carnívoro alargado y oscuro con máscara facial clara y orejas pequeñas.",
        "Nocturno y solitario; segrega un líquido maloliente como defensa."
      ],
      "info": [
        "Mamífero carnívoro de la familia Mustelidae.",
        "De 40 a 60 cm con la cola; cuerpo alargado, pelo pardo oscuro, máscara facial clara y orejas pequeñas.",
        "Bosques, riberas y campiñas de Europa occidental; en España es escaso y vive sobre todo en el norte y el centro.",
        "Nocturno y solitario; come roedores, anfibios y aves; no hiberna y se reproduce en primavera.",
        "La garduña tiene una mancha blanca en la garganta y cola más larga; el turón es más oscuro, con máscara y sin babero.",
        "Es el antepasado del hurón doméstico; segrega un líquido maloliente de sus glándulas anales como defensa."
      ]
    },
    {
      "id": "crocidura-russula",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/crocidura-russula-1.webp",
        "img/crocidura-russula-2.webp"
      ],
      "nombre": "Crocidura russula",
      "alternativas": [
        "Musaraña gris",
        "Musarana gris"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Eulipotyphla",
      "cientifico": "Crocidura russula",
      "pistas": [
        "Pequeño insectívoro de hocico largo y puntiagudo, orejas diminutas y dientes agudos.",
        "Necesita comer muy a menudo; su saliva paraliza pequeños invertebrados."
      ],
      "info": [
        "Mamífero eulipotiflo (Eulipotyphla) de la familia Soricidae; no es un ratón.",
        "De 6 a 9 cm más la cola; pelo gris parduzco, hocico largo y puntiagudo, orejas pequeñas y dientes puntiagudos.",
        "Matorral, jardines y cultivos del oeste de Europa y del norte de África; común en la península ibérica.",
        "Insectívora; come insectos, arañas y caracoles; activa de día y de noche y necesita comer con frecuencia.",
        "Los ratones tienen incisivos y cola larga; la musaraña tiene dientes puntiagudos, hocico largo y orejas diminutas.",
        "Su saliva es venenosa para pequeños invertebrados; es uno de los pocos mamíferos venenosos de Europa."
      ]
    },
    {
      "id": "tobamovirus-tabaci",
      "tipo": "histologia",
      "categoria": "Microorganismos",
      "imagenes": [
        "img/virus-mosaico-tabaco-1.webp"
      ],
      "nombre": "Tobamovirus tabaci",
      "alternativas": [
        "Virus del mosaico del tabaco",
        "Tobacco mosaic virus",
        "TMV"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Orthornavirae",
      "grupo": "Alsuviricetes",
      "orden": "Martellivirales",
      "cientifico": "Tobamovirus tabaci",
      "pistas": [
        "Partícula en forma de bastoncillo rígido, solo visible al microscopio electrónico.",
        "Infecta hojas de plantas y provoca manchas claras y oscuras sobre ellas."
      ],
      "info": [
        "Virus vegetal de la especie Tobamovirus tabaci, antes llamada Tobacco mosaic virus.",
        "Microscopía electrónica de transmisión con tinción negativa; 160 000×.",
        "Partículas rígidas en forma de bastón, de unos 300 nm, con ARN y cápside proteica.",
        "No presenta envoltura lipídica, a diferencia de muchos virus animales.",
        "Se multiplica dentro de células vegetales.",
        "Infecta plantas como el tabaco; se transmite por contacto mecánico."
      ]
    },
    {
      "id": "anglesita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/anglesita-1.webp"
      ],
      "nombre": "Anglesita",
      "alternativas": [
        "Anglesita mineral"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Cristales incoloros o amarillentos, muy pesados y con brillo de diamante.",
        "Se forma al oxidarse un sulfuro de plomo en la zona alta de los filones."
      ],
      "info": [
        "Sulfato: PbSO4, sulfato de plomo; clase de los sulfatos.",
        "Cristales tabulares o prismáticos, incoloros, blancos, grises o amarillentos.",
        "Dureza 2,5-3; densidad 6,3, muy pesada; brillo adamantino.",
        "La cerusita también es de plomo, pero es un carbonato y efervesce con ácido.",
        "Se forma en la zona de oxidación de los filones de galena, junto a cerusita.",
        "Mena menor de plomo y mineral de colección; abunda en Cartagena y Sierra Morena."
      ]
    },
    {
      "id": "epidota",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/epidota-1.webp",
        "img/epidota-2.webp"
      ],
      "nombre": "Epidota",
      "alternativas": [
        "Epidoto"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Cristales prismáticos de color verde pistacho, solos o en costras sobre otras rocas.",
        "Aparece donde el calor y el agua alteran rocas ígneas y esquistos."
      ],
      "info": [
        "Sorosilicato: Ca2(Al,Fe)3(SiO4)3(OH); clase de los silicatos.",
        "Cristales prismáticos alargados o masas granudas; verde pistacho a verde oscuro.",
        "Dureza 6-7; densidad 3,4; brillo vítreo; raya gris.",
        "La clorita es mucho más blanda y hojosa; el olivino es más amarillo y no forma prismas.",
        "Se forma por metamorfismo de baja temperatura y por alteración hidrotermal.",
        "Aparece en esquistos y skarns; es común en las rocas metamórficas del Macizo Ibérico."
      ]
    },
    {
      "id": "smithsonita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/smithsonita-1.webp",
        "img/smithsonita-2.webp"
      ],
      "nombre": "Smithsonita",
      "alternativas": [
        "Cincita"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Costras y bolitas verdes, azules o rosadas, con brillo nacarado, en minas de zinc.",
        "Se forma al oxidarse la blenda y lleva el apellido de un científico británico."
      ],
      "info": [
        "Carbonato: ZnCO3, carbonato de zinc; clase de los carbonatos.",
        "Masas botroidales o reniformes y cristales romboédricos; verde, azul, rosa o blanca.",
        "Dureza 4,5-5; densidad 4,3; efervesce con ácido caliente.",
        "La hemimorfita también es de zinc, pero forma cristales en punta y es más blanda.",
        "Se forma en la zona de oxidación de los yacimientos de zinc, junto a hemimorfita.",
        "Mena de zinc y mineral de colección; aparece en Reocín (Cantabria)."
      ]
    },
    {
      "id": "anhidrita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/anhidrita-1.webp"
      ],
      "nombre": "Anhidrita",
      "alternativas": [
        "Sulfato cálcico anhidro"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Mineral blanquecino, sin agua en su fórmula, que al mojarse se hincha y se transforma.",
        "Aparece en capas de sal y yeso, donde el agua se evaporó por completo."
      ],
      "info": [
        "Sulfato: CaSO4, sulfato cálcico anhidro; clase de los sulfatos.",
        "Cristales rómbicos o masas nodulares y fibrosas; blanco, gris o azulado.",
        "Dureza 3,5; densidad 2,9; brillo vítreo a perlado.",
        "El yeso lleva agua en su fórmula, es más blando y se raya con la uña.",
        "Precipita en cuencas evaporíticas, antes que el yeso, cuando la salmuera se concentra.",
        "Se usa en cementos y como desecante; hay grandes masas en las cuencas terciarias españolas."
      ]
    },
    {
      "id": "wolframita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/wolframita-1.webp"
      ],
      "nombre": "Wolframita",
      "alternativas": [
        "Wolframita (tungstato)",
        "Mena de wolframio"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Cristales negros, muy pesados y de brillo graso, en filones de cuarzo junto a granitos.",
        "De él se saca el metal con que se hacen filamentos de bombilla y aceros muy duros."
      ],
      "info": [
        "Tungstato: (Fe,Mn)WO4, solución sólida de hierro y manganeso; clase de los tungstatos.",
        "Cristales tabulares o prismáticos, negros o pardos oscuros; a veces en masas.",
        "Dureza 4,5-5,5; densidad 7,1-7,5, muy pesada; brillo submetálico a graso.",
        "La casiterita es de estaño, más clara y menos densa; la magnetita es magnética.",
        "Se forma en filones hidrotermales de alta temperatura ligados a granitos.",
        "Mena de wolframio (tungsteno); hubo minas en Galicia y en Barruecopardo (Salamanca)."
      ]
    },
    {
      "id": "lutraria-lutraria",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/lutraria-lutraria-1.webp",
        "img/lutraria-lutraria-2.webp"
      ],
      "nombre": "Lutraria lutraria",
      "alternativas": [
        "Almejón",
        "Almeja de mar"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Mactridae",
      "cientifico": "Lutraria lutraria",
      "pistas": [
        "Bivalvo grande y frágil con dos sifones largos pegados que sobresalen de la arena.",
        "Vive enterrado en fondos de arena y fango; sus valvas son finas y se rompen con facilidad."
      ],
      "info": [
        "Mollusca Bivalvia de la familia Mactridae; un bivalvo marino.",
        "Valvas de 10 a 15 cm, finas y ovaladas, de color blanco o crema; sifones largos y unidos.",
        "Fondos arenosos y fangosos del Atlántico y el Mediterráneo, desde la orilla hasta aguas profundas.",
        "Se entierra hasta 30 cm y filtra agua con los sifones; se alimenta de plancton y materia orgánica.",
        "La almeja común es menor y más redondeada; el almejón es grande, frágil y con sifones muy largos.",
        "Se pesca con draga; su carne es apreciada aunque la concha se rompe fácilmente."
      ]
    },
    {
      "id": "donax-vittatus",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/donax-vittatus-1.webp",
        "img/donax-vittatus-2.webp"
      ],
      "nombre": "Donax vittatus",
      "alternativas": [
        "Coquina",
        "Coquina rayada"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Donacidae",
      "cientifico": "Donax vittatus",
      "pistas": [
        "Bivalvo pequeño y alargado de playas arenosas, con bandas de colores.",
        "Se entierra muy rápido cuando la ola lo deja al descubierto."
      ],
      "info": [
        "Mollusca Bivalvia de la familia Donacidae; un bivalvo marino.",
        "Valvas de 2,5 a 3,5 cm, alargadas y en cuña, con bandas moradas, amarillas o blancas.",
        "Playas de arena fina con oleaje del Atlántico nororiental; en España en la costa atlántica.",
        "Filtrador; se entierra deprisa con el pie y soporta la resaca; vive en la zona de batiente.",
        "Donax trunculus es más corto y redondeado; este es más alargado y con bandas.",
        "Las conchas vacías aparecen en grandes cantidades en la orilla tras el temporal."
      ]
    },
    {
      "id": "modiolus-modiolus",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/modiolus-modiolus-1.webp",
        "img/modiolus-modiolus-2.webp"
      ],
      "nombre": "Modiolus modiolus",
      "alternativas": [
        "Mejillón grande",
        "Modiolo"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Mytilidae",
      "cientifico": "Modiolus modiolus",
      "pistas": [
        "Bivalvo robusto, de concha hinchada y color pardo.",
        "Forma agrupaciones en fondos rocosos fríos del Atlántico norte."
      ],
      "info": [
        "Mollusca Bivalvia de la familia Mytilidae; un bivalvo marino.",
        "Valvas de 10 a 15 cm, gruesas y convexas, pardas o violáceas; umbo por debajo del extremo anterior.",
        "Fondos rocosos y de grava del Atlántico norte, desde el Ártico hasta el golfo de Vizcaya.",
        "Se fija con filamentos a rocas y conchas y forma bancos; filtra plancton.",
        "El mejillón común (Mytilus) es menor, más alargado y con el umbo terminal.",
        "Sus bancos dan refugio a peces y otros invertebrados; crece muy despacio."
      ]
    },
    {
      "id": "glycymeris-glycymeris",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/glycymeris-glycymeris.webp"
      ],
      "nombre": "Glycymeris glycymeris",
      "alternativas": [
        "Almeja redonda"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Glycymerididae",
      "cientifico": "Glycymeris glycymeris",
      "pistas": [
        "Valva gruesa y casi circular con costillas finas y color variable.",
        "Vive en fondos de arena y grava; sus conchas vacías abundan en las playas."
      ],
      "info": [
        "Mollusca Bivalvia de la familia Glycymerididae; un bivalvo marino.",
        "Valvas de 4 a 6 cm, casi circulares, con costillas finas y dibujo de bandas pardas o rojizas.",
        "Fondos de arena y grava del Atlántico nororiental y el Mediterráneo, cerca de la costa.",
        "Filtrador; vive semienterrado y puede desplazarse lentamente con el pie.",
        "Otras almejas redondas tienen costillas más gruesas o carecen de ellas.",
        "Sus valvas fósiles y actuales son muy comunes en las playas."
      ]
    },
    {
      "id": "fabulina-fabula",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/fabulina-fabula-1.webp"
      ],
      "nombre": "Fabulina fabula",
      "alternativas": [
        "Tellina fabula",
        "Almeja pequeña"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Tellinidae",
      "cientifico": "Fabulina fabula",
      "pistas": [
        "Bivalvo fino y aplanado, de color rosado o blanco, típico de arena fina.",
        "Tiene sifones largos y vive enterrado en la arena, donde filtra el agua."
      ],
      "info": [
        "Mollusca Bivalvia de la familia Tellinidae; un bivalvo marino.",
        "Valvas de 1,5 a 2 cm, finas, ovaladas y algo aplanadas, blancas o rosadas.",
        "Arena fina de fondos someros del Atlántico nororiental y el Mediterráneo.",
        "Filtrador; se entierra con sifones largos y ocupa las capas superficiales del sedimento.",
        "Antes se llamaba Tellina fabula; hoy se incluye en el género Fabulina.",
        "Es abundante y sirve de alimento a peces y aves limícolas."
      ]
    },
    {
      "id": "barnea-candida",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/barnea-candida.webp"
      ],
      "nombre": "Barnea candida",
      "alternativas": [
        "Folas",
        "Barrena blanca"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Pholadidae",
      "cientifico": "Barnea candida",
      "pistas": [
        "Bivalvo alargado y blanco que perfora rocas y maderas con el extremo de la concha.",
        "Vive dentro de un agujero que él mismo excava en roca blanda o turba."
      ],
      "info": [
        "Mollusca Bivalvia de la familia Pholadidae; un bivalvo perforador.",
        "Valvas de 5 a 8 cm, alargadas y blancas, con la parte anterior cubierta de finas rugosidades.",
        "Rocas blandas, margas y maderas sumergidas del Atlántico nororiental y el Mediterráneo.",
        "Perfora la roca con movimientos de la concha; filtra agua y vive dentro del agujero.",
        "El dátil de mar (Lithophaga) es más pequeño, pardo y vive en roca caliza; este es blanco y mayor.",
        "Sus agujeros erosionan rocas costeras y maderas sumergidas."
      ]
    },
    {
      "id": "galathea-squamifera",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/galathea-squamifera-3.webp"
      ],
      "nombre": "Galathea squamifera",
      "alternativas": [
        "Sastre negro"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Malacostraca",
      "orden": "Decapoda",
      "cientifico": "Galathea squamifera",
      "pistas": [
        "Crustáceo marino pardo con el cuerpo aplanado y el primer par de patas terminado en pinzas largas.",
        "Se refugia bajo piedras; su rostro es triangular y tiene cuatro espinas a cada lado."
      ],
      "info": [
        "Crustáceo decápodo anomuro de la familia Galatheidae.",
        "Cuerpo aplanado, pardo verdoso; rostro triangular y pinzas largas y bien desarrolladas.",
        "Costas rocosas del Atlántico nororiental y Mediterráneo; se esconde bajo piedras y en grietas.",
        "Se alimenta de detritos y carroña; las hembras transportan los huevos.",
        "A diferencia de Galathea strigosa, carece de las llamativas bandas azules de esa especie.",
        "Puede desplazarse hacia atrás impulsándose con el abdomen."
      ]
    },
    {
      "id": "pagurus-prideaux",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/pagurus-prideaux-1.webp",
        "img/pagurus-prideaux-2.webp"
      ],
      "nombre": "Pagurus prideaux",
      "alternativas": [
        "Ermitaño de Prideaux",
        "Cangrejo ermitaño de fondo"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Malacostraca",
      "orden": "Decapoda",
      "cientifico": "Pagurus prideaux",
      "pistas": [
        "Crustáceo de abdomen blando que se refugia en una concha de caracol vacía.",
        "Suele llevar encima un animal de tentáculos urticantes que lo protege."
      ],
      "info": [
        "Crustacea Decapoda de la familia Paguridae; un cangrejo ermitaño.",
        "Escudo cefalotorácico de hasta 14 mm y cuerpo total de unos 6 cm; pinzas desiguales y abdomen retorcido.",
        "Fondos de arena, grava y fango con conchas, desde la orilla hasta unos 400 m; Atlántico y Mediterráneo.",
        "Carroñero y detritívoro; ocupa conchas de gasterópodos que cambia al crecer.",
        "El ermitaño común (Pagurus bernhardus) es mayor y no suele llevar anémona sobre la concha.",
        "Vive asociado a la anémona manto (Anemonia viridis), que se instala sobre su concha."
      ]
    },
    {
      "id": "polybius-depurator",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/polybius-depurator-1.webp",
        "img/polybius-depurator-2.webp"
      ],
      "nombre": "Polybius depurator",
      "alternativas": [
        "Nécora azul",
        "Cangrejo nadador azul",
        "Liocarcinus depurator"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Malacostraca",
      "orden": "Decapoda",
      "cientifico": "Polybius depurator",
      "pistas": [
        "Crustáceo de caparazón ancho, con el último par de patas aplanado como remo.",
        "Nada con soltura y se entierra en la arena al sentirse amenazado."
      ],
      "info": [
        "Crustacea Decapoda de la familia Polybiidae; un cangrejo nadador.",
        "Caparazón de 3 a 4 cm, más ancho que largo y algo azulado; último par de patas aplanado en forma de remo.",
        "Fondos arenosos y fangosos del Atlántico nororiental y el Mediterráneo, hasta unos 100 m.",
        "Depredador y carroñero de moluscos y pequeños crustáceos; se entierra con rapidez.",
        "Antes se llamaba Liocarcinus depurator; hoy se sitúa en el género Polybius.",
        "Es una captura habitual en pesquerías costeras y en la pesca de arrastre."
      ]
    },
    {
      "id": "ixodes-ricinus",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/ixodes-ricinus-1.webp",
        "img/ixodes-ricinus-2.webp"
      ],
      "nombre": "Ixodes ricinus",
      "alternativas": [
        "Garrapata común",
        "Garrapata de los bosques"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Arachnida",
      "orden": "Ixodida",
      "cientifico": "Ixodes ricinus",
      "pistas": [
        "Arácnido parásito de cuerpo ovalado que se hincha al chupar sangre.",
        "Se sube a la vegetación y espera a que pase un animal o una persona para engancharse."
      ],
      "info": [
        "Arachnida Ixodida de la familia Ixodidae; una garrapata dura.",
        "Hembra de 3 a 4 mm sin alimentar y hasta 11 mm hinchada; cuerpo oval, sin segmentos, con cuatro pares de patas.",
        "Bosques y pastos húmedos de Europa; en España sobre todo en el norte y zonas de montaña.",
        "Parásito hematófago con tres hospedadores en su ciclo; puede transmitir la bacteria de la enfermedad de Lyme.",
        "El cuerpo blando y el escudo dorsal la distinguen de otros ácaros; la garrapata del perro es otra especie.",
        "Sus picaduras pueden transmitir borreliosis y otras enfermedades; conviene revisarse tras el campo."
      ]
    },
    {
      "id": "echinocardium-cordatum",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/echinocardium-cordatum-1.webp",
        "img/echinocardium-cordatum-2.webp"
      ],
      "nombre": "Echinocardium cordatum",
      "alternativas": [
        "Erizo corazón",
        "Erizo de arena"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Echinoidea",
      "orden": "Spatangoida",
      "cientifico": "Echinocardium cordatum",
      "pistas": [
        "Animal marino de contorno oval y espinas finas que vive enterrado en el sedimento.",
        "Su caparazón blanco aparece varado en la orilla con un surco profundo."
      ],
      "info": [
        "Echinodermata Echinoidea; un erizo irregular, no un erizo de mar redondo.",
        "Caparazón de 5 a 8 cm, acorazonado y cubierto de espinas finas; surco anterior con podios.",
        "Arena y fango de fondos someros del Atlántico y el Mediterráneo; vive enterrado a 10-20 cm.",
        "Detritívoro: recoge materia orgánica del sedimento con los podios y las espinas.",
        "Los erizos regulares son redondos y viven sobre rocas; este es acorazonado y vive enterrado.",
        "Su caparazón blanco es muy común entre los restos que llegan a la orilla."
      ]
    },
    {
      "id": "cerianthus-membranaceus",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/cerianthus-membranaceus-1.webp"
      ],
      "nombre": "Cerianthus membranaceus",
      "alternativas": [
        "Anémona de tubo",
        "Cerianto"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Anthozoa",
      "orden": "Ceriantharia",
      "cientifico": "Cerianthus membranaceus",
      "pistas": [
        "Animal marino de tentáculos largos y finos que vive dentro de una funda de mucus y sedimento.",
        "Tiene dos coronas de tentáculos y se esconde al menor contacto."
      ],
      "info": [
        "Cnidaria Anthozoa, orden Ceriantharia; un antozoo de tubo, no una actinia.",
        "Hasta 40 cm con los tentáculos extendidos; dos coronas: una de tentáculos largos y otra de cortos.",
        "Fondos de arena y fango del Mediterráneo y del Atlántico oriental, entre 5 y 100 m.",
        "Vive en un tubo blando que fabrica con mucus y sedimento; de noche extiende los tentáculos para capturar plancton.",
        "Las actinias no forman tubo y suelen tener una sola corona de tentáculos.",
        "Sus tubos se ven en fondos arenosos y albergan a otros pequeños animales."
      ]
    },
    {
      "id": "grantia-compressa",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/grantia-compressa-1.webp",
        "img/grantia-compressa-2.webp"
      ],
      "nombre": "Grantia compressa",
      "alternativas": [
        "Esponja calcárea",
        "Grantia"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Calcarea",
      "orden": "Leucosolenida",
      "cientifico": "Grantia compressa",
      "pistas": [
        "Animal filtrador blanco en forma de bolsa aplanada que vive en rocas de la orilla.",
        "Tiene un orificio grande por el que sale el agua; su esqueleto es de espículas minerales."
      ],
      "info": [
        "Porifera de la clase Calcarea; una esponja calcárea.",
        "Cuerpo de 2 a 5 cm, blanco y aplanado en forma de bolsa, con un ósculo y poros finos.",
        "Charcas y rocas de la zona intermareal del Atlántico nororiental; común en el norte de España.",
        "Filtradora: aspira agua por los poros y retiene partículas; su esqueleto son espículas de carbonato cálcico.",
        "Otras esponjas son más grandes, de colores y con espículas silíceas.",
        "Es una de las esponjas más fáciles de ver en las charcas de marea."
      ]
    },
    {
      "id": "botryllus-schlosseri",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/botryllus-schlosseri-1.webp",
        "img/botryllus-schlosseri-2.webp"
      ],
      "nombre": "Botryllus schlosseri",
      "alternativas": [
        "Ascidia colonial",
        "Botrillo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Ascidiacea",
      "orden": "Stolidobranchia",
      "cientifico": "Botryllus schlosseri",
      "pistas": [
        "Animal marino que forma manchas con pequeñas rosetas de pétalos.",
        "Cada grupo de zooides comparte un sifón común; vive sobre algas y rocas."
      ],
      "info": [
        "Chordata Tunicata, clase Ascidiacea; una ascidia colonial.",
        "Colonias de 10 a 20 cm; zooides diminutos agrupados en rosetas alrededor de un sifón común.",
        "Costas rocosas y algas del Atlántico y el Mediterráneo; común en puertos y zonas someras.",
        "Filtradora; cada zooide aspira agua y la colonia expulsa el agua por sifones comunes.",
        "Las ascidias solitarias tienen un cuerpo individual; esta forma colonias en roseta.",
        "Es una especie invasora cosmopolita y un modelo de estudio del desarrollo y la inmunidad."
      ]
    },
    {
      "id": "merluccius-merluccius",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/merluccius-merluccius-1.webp"
      ],
      "nombre": "Merluccius merluccius",
      "alternativas": [
        "Merluza",
        "Merluza europea",
        "Pescada"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Gadiformes",
      "cientifico": "Merluccius merluccius",
      "pistas": [
        "Pez plateado de cabeza grande y boca amplia, con dos aletas dorsales y una anal.",
        "Vive en fondos profundos y sube de noche a cazar; es muy apreciado en la cocina."
      ],
      "info": [
        "Pez teleósteo del orden Gadiformes, familia Merlucciidae; no es un bacalao.",
        "Cuerpo alargado y plateado, cabeza grande, dos aletas dorsales y una anal; boca amplia con dientes fuertes.",
        "Atlántico oriental y Mediterráneo; fondos de 100 a 1.000 m, más somera de noche cuando sube a cazar.",
        "Depredador de peces y calamares; desova en invierno; crece despacio y puede vivir varias décadas.",
        "El abadejo tiene tres aletas dorsales y una barbilla; la merluza tiene dos dorsales y carece de barbilla.",
        "Es una de las especies más consumidas en España; su pesca se regula con cuotas y tallas mínimas."
      ]
    },
    {
      "id": "scophthalmus-rhombus",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/scophthalmus-rhombus-1.webp"
      ],
      "nombre": "Scophthalmus rhombus",
      "alternativas": [
        "Rombo",
        "Rombo liso",
        "Rémol"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Pleuronectiformes",
      "cientifico": "Scophthalmus rhombus",
      "pistas": [
        "Pez plano casi circular, de piel lisa y ojos en el lado izquierdo, camuflado en la arena.",
        "A menudo solo se le ven los ojos y el contorno; su aleta dorsal tiene radios espinosos."
      ],
      "info": [
        "Pez plano del orden Pleuronectiformes, familia Scophthalmidae; los dos ojos quedan en el lado izquierdo.",
        "Cuerpo rómbico, casi circular y de piel lisa, con manchas claras; aleta dorsal con radios espinosos.",
        "Fondos arenosos y fangosos de la plataforma, entre 5 y 70 m; Atlántico oriental, Mediterráneo y mar Negro.",
        "Se entierra en la arena para camuflarse; come peces, crustáceos y cefalópodos; desova en primavera y verano.",
        "El rodaballo tiene bultos óseos y es más grueso; el lenguado es alargado y con los ojos en el lado derecho.",
        "Su camuflaje es tan bueno que a menudo solo se distinguen los ojos que sobresalen de la arena."
      ]
    },
    {
      "id": "molva-molva",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/molva-molva-2.webp"
      ],
      "nombre": "Molva molva",
      "alternativas": [
        "Maruca",
        "Lengua de perro",
        "Ling"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Gadiformes",
      "cientifico": "Molva molva",
      "pistas": [
        "Pez muy alargado, pardo con moteado claro, que vive entre rocas profundas.",
        "Tiene una barbilla corta y aletas dorsales largas; se pesca con palangre."
      ],
      "info": [
        "Pez gadiforme de la familia Lotidae, pariente del bacalao; cuerpo de aspecto anguiliforme.",
        "Cuerpo muy alargado y pardo con moteado claro; cabeza alargada, barbilla corta y aletas dorsales largas.",
        "Atlántico norte y Mediterráneo occidental; fondos rocosos de 100 a 1.000 m, también en cuevas y grietas.",
        "Depredador de peces, crustáceos y cefalópodos; desova en primavera y puede vivir más de 20 años.",
        "El congrio es más oscuro y sin escamas visibles; esta especie tiene escamas pequeñas y una barbilla corta.",
        "Se pesca con palangre y es apreciada por su carne firme; aparece en mercados del norte de España."
      ]
    },
    {
      "id": "fumaria-officinalis",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/fumaria-officinalis-1.webp"
      ],
      "nombre": "Fumaria officinalis",
      "alternativas": [
        "Fumaria",
        "Palomilla"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Papaveraceae",
      "cientifico": "Fumaria officinalis",
      "pistas": [
        "Hierba anual de hojas muy divididas y flores rosadas con la punta púrpura, en racimos.",
        "Sus florecillas llevan un pequeño espolón; crece como mala hierba en cultivos y terrenos removidos."
      ],
      "info": [
        "Papaveráceas (Papaveraceae), subfamilia Fumarioideae; a veces se ha tratado como familia Fumariaceae.",
        "Hojas muy divididas, de segmentos estrechos; flores rosadas con el ápice púrpura en racimos; fruto pequeño y globoso.",
        "Cultivos, baldíos y terrenos removidos; presente en casi toda la península ibérica.",
        "Planta anual; florece de marzo a junio y se reproduce por semilla.",
        "Frente a F. capreolata, tiene flores menores y segmentos de hoja más estrechos.",
        "Maleza frecuente de cultivos; se ha usado en herbolaria tradicional como depurativa."
      ]
    },
    {
      "id": "arctotheca-calendula",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/arctotheca-calendula-1.webp",
        "img/arctotheca-calendula-2.webp"
      ],
      "nombre": "Arctotheca calendula",
      "alternativas": [
        "Arctotheca",
        "Calendula silvestre"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Asteraceae",
      "cientifico": "Arctotheca calendula",
      "pistas": [
        "Hierba baja de hojas lobuladas con flores amarillas parecidas a margaritas de centro oscuro.",
        "Procede del sur de África y se ha naturalizado en arenales y bordes de caminos del litoral."
      ],
      "info": [
        "Asteráceas (Asteraceae), la familia de las margaritas y los girasoles.",
        "Hierba anual o perenne de tallos postrados; hojas lobuladas; capítulos amarillos con disco central oscuro.",
        "Arenales, dunas y lugares alterados; originaria de Sudáfrica y naturalizada en las costas mediterráneas.",
        "Florece en primavera; se extiende por semillas y por tallos que enraízan.",
        "Sus capítulos recuerdan a una margarita, pero el centro oscuro y las hojas lobuladas la caracterizan.",
        "Se cultiva como ornamental y se comporta como colonizadora en zonas alteradas."
      ]
    },
    {
      "id": "convallaria-majalis",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/convallaria-majalis-1.webp",
        "img/convallaria-majalis-2.webp"
      ],
      "nombre": "Convallaria majalis",
      "alternativas": [
        "Lirio de los valles",
        "Muguete",
        "Convallaria"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Asparagaceae",
      "cientifico": "Convallaria majalis",
      "pistas": [
        "Pequeñas flores blancas acampanadas que cuelgan en un racimo bajo dos o tres hojas anchas.",
        "Después maduran bayas rojas; toda la planta es tóxica y vive en bosques frescos y sombreados."
      ],
      "info": [
        "Asparagáceas (Asparagaceae); antes se incluía en las liliáceas.",
        "Dos o tres hojas anchas y pecioladas; flores blancas acampanadas colgantes en racimo; bayas rojas.",
        "Bosques frescos y sombreados de Europa; en España, sobre todo en el Pirineo y la cordillera Cantábrica.",
        "Perenne y rizomatosa; florece en primavera y se propaga por rizomas.",
        "El sello de Salomón tiene las flores a lo largo del tallo y en las axilas; aquí cuelgan de un solo escapo.",
        "Muy tóxica por glucósidos cardíacos; se cultiva como ornamental y tuvo uso medicinal."
      ]
    },
    {
      "id": "geranium-pusillum",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/geranium-pusillum-1.webp",
        "img/geranium-pusillum-2.webp"
      ],
      "nombre": "Geranium pusillum",
      "alternativas": [
        "Geranio pequeñito"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Geraniaceae",
      "cientifico": "Geranium pusillum",
      "pistas": [
        "Hierba anual menuda, postrada, con hojas palmeadas lobuladas y flores lilas de cinco pétalos.",
        "Su fruto alargado recuerda al pico de una grulla; crece en jardines, cultivos y bordes de camino."
      ],
      "info": [
        "Geraniáceas (Geraniaceae), la familia de los geranios y las agujas de pastor.",
        "Hierba anual de tallos tendidos; hojas palmeadas con lóbulos; flores lilas pequeñas de cinco pétalos; fruto en pico.",
        "Terrenos ruderales, cultivos, jardines y caminos; extendida por Europa y común en España.",
        "Anual; florece de primavera a verano y dispersa las semillas al abrirse el fruto.",
        "Otras especies del género tienen flores mayores o hojas más redondeadas; esta destaca por su tamaño menudo.",
        "Es una mala hierba frecuente en jardines y huertos, sin uso destacado."
      ]
    },
    {
      "id": "lolium-multiflorum",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/lolium-multiflorum-1.webp",
        "img/lolium-multiflorum-2.webp"
      ],
      "nombre": "Lolium multiflorum",
      "alternativas": [
        "Raygrás italiano",
        "Raigrás italiano",
        "Lolium"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Poaceae",
      "cientifico": "Lolium multiflorum",
      "pistas": [
        "Gramínea de espiga alargada con espiguillas alternas y aristas cortas; hojas verdes y planas.",
        "Se siembra en praderas de forraje y crece también en bordes de cultivos y caminos."
      ],
      "info": [
        "Poáceas (Poaceae), la familia de los cereales y las gramíneas.",
        "Espiga con espiguillas alternas pegadas al raquis y aristas cortas; hojas planas y verdes.",
        "Praderas, bordes de cultivos y caminos; originaria de Europa y el Mediterráneo, cultivada y naturalizada.",
        "Anual o bienal; florece en primavera y verano; es de crecimiento rápido.",
        "El raigrás perenne tiene espiguillas sin aristas y más pequeñas; este las lleva.",
        "Forraje muy apreciado para el ganado y para resembrar céspedes."
      ]
    },
    {
      "id": "musa-acuminata",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/musa-acuminata-1.webp",
        "img/musa-acuminata-2.webp"
      ],
      "nombre": "Musa acuminata",
      "alternativas": [
        "Banano",
        "Platanero",
        "Musa"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Musaceae",
      "cientifico": "Musa acuminata",
      "pistas": [
        "Planta gigante de hojas enormes y pseudotallo, con un racimo colgante de frutos alargados.",
        "No es un árbol: su tronco es un conjunto de vainas foliares; se cultiva en regiones tropicales."
      ],
      "info": [
        "Musáceas (Musaceae), familia de las plataneras.",
        "Hierba gigante con pseudotallo y hojas grandes; inflorescencia colgante; frutos agrupados en manos.",
        "Cultivos tropicales y subtropicales; en España se cultiva en Canarias.",
        "Perenne rizomatosa; los frutos comerciales son partenocárpicos y sin semillas.",
        "Las especies silvestres tienen semillas; los cultivares comestibles apenas las forman.",
        "Su fruto es el plátano o banana, uno de los alimentos más cultivados del mundo."
      ]
    },
    {
      "id": "passiflora-caerulea",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/passiflora-caerulea-1.webp",
        "img/passiflora-caerulea-2.webp"
      ],
      "nombre": "Passiflora caerulea",
      "alternativas": [
        "Pasionaria",
        "Passiflora"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Passifloraceae",
      "cientifico": "Passiflora caerulea",
      "pistas": [
        "Trepadora con zarcillos y flores llamativas de corona azulada y cinco pétalos pálidos.",
        "Sus frutos son anaranjados y ovalados; se cultiva en jardines y se asilvestra en la costa."
      ],
      "info": [
        "Pasifloráceas (Passifloraceae), familia de la fruta de la pasión.",
        "Liana con zarcillos; hojas palmeadas; flores con corona de filamentos azules; fruto anaranjado.",
        "Originaria de Sudamérica; cultivada y naturalizada en jardines y setos de la España mediterránea.",
        "Trepadora perenne; florece de primavera a verano y trepa por zarcillos.",
        "Otras pasionarias tienen flores rojas o frutos comestibles más grandes, como la fruta de la pasión.",
        "Muy usada como ornamental por su flor; sus frutos no son apreciados."
      ]
    },
    {
      "id": "viola-canina",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/viola-canina-1.webp",
        "img/viola-canina-2.webp"
      ],
      "nombre": "Viola canina",
      "alternativas": [
        "Violeta de perro",
        "Violeta silvestre"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Violaceae",
      "cientifico": "Viola canina",
      "pistas": [
        "Hierba perenne baja de hojas acorazonadas y flores azuladas sin perfume.",
        "Su flor lleva un espolón corto; crece en pastos, brezales y claros de bosque."
      ],
      "info": [
        "Violáceas (Violaceae), la familia de las violetas y los pensamientos.",
        "Hierba perenne con hojas acorazonadas; flores azul-violeta de cinco pétalos y espolón corto.",
        "Pastos, brezales y claros de bosque de Europa; en España, sobre todo en el norte y montañas.",
        "Perenne; florece en primavera; además de flores vistosas produce otras pequeñas que se autopolinizan.",
        "La violeta común es aromática; esta no huele y sus pétalos son de color azul-violeta.",
        "Sin uso agrícola; forma parte de pastos y matorrales silvestres."
      ]
    },
    {
      "id": "umbilicus-rupestris",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/umbilicus-rupestris-1.webp",
        "img/umbilicus-rupestris-2.webp"
      ],
      "nombre": "Umbilicus rupestris",
      "alternativas": [
        "Sombrerillo de agua",
        "Hierba callera",
        "Ombligo de Venus"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Crassulaceae",
      "cientifico": "Umbilicus rupestris",
      "pistas": [
        "Planta suculenta con hojas redondas y carnosas, con el rabillo en el centro de la hoja.",
        "Vive en muros, tejados y rocas húmedas, y echa una espiga de flores verdosas."
      ],
      "info": [
        "Crasuláceas (Crassulaceae), la familia de los sedos y las siemprevivas.",
        "Hojas redondas, carnosas y peltadas; inflorescencia en espiga con flores verdosas; tallos tiernos.",
        "Muros, rocas, tejados y taludes húmedos; oeste de Europa y región mediterránea.",
        "Perenne suculenta; florece en primavera y verano; almacena agua en las hojas.",
        "Otras crasuláceas forman rosetas apretadas; aquí las hojas son redondas y colgantes.",
        "Se cultiva en rocallas y muros; sus hojas carnosas resisten la sequía."
      ]
    },
    {
      "id": "tradescantia-fluminensis",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/tradescantia-fluminensis-1.webp",
        "img/tradescantia-fluminensis-2.webp"
      ],
      "nombre": "Tradescantia fluminensis",
      "alternativas": [
        "Amor de hombre",
        "Tradescantia"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Commelinaceae",
      "cientifico": "Tradescantia fluminensis",
      "pistas": [
        "Hierba rastrera de hojas lanceoladas y brillantes que forma alfombras densas en la sombra.",
        "Sus flores tienen tres pétalos blancos; procede de Sudamérica y se asilvestra en jardines y riberas."
      ],
      "info": [
        "Commelináceas (Commelinaceae), familia de las tradescantias.",
        "Hierba perenne rastrera; hojas lanceoladas y brillantes; flores blancas de tres pétalos.",
        "Sombra húmeda, jardines y riberas; originaria de Sudamérica y naturalizada en España.",
        "Se propaga sobre todo de forma vegetativa, por fragmentos de tallo que enraízan.",
        "La tradescantia zebrina tiene hojas rayadas de púrpura; esta las tiene verdes.",
        "Ornamental y resistente, pero invasora en muchos ambientes húmedos."
      ]
    },
    {
      "id": "thujopsis-dolabrata",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/thujopsis-dolabrata-1.webp",
        "img/thujopsis-dolabrata-2.webp"
      ],
      "nombre": "Thujopsis dolabrata",
      "alternativas": [
        "Hiba",
        "Ciprés del Japón"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Gimnospermas",
      "orden": "Cupressaceae",
      "cientifico": "Thujopsis dolabrata",
      "pistas": [
        "Conífera de ramillas aplanadas con hojas escamosas anchas y bandas blanquecinas en el envés.",
        "Sus conos son globosos y verdes; procede de Asia oriental y se planta en jardines."
      ],
      "info": [
        "Cupresáceas (Cupressaceae), la familia de los cipreses y las tuyas.",
        "Árbol perenne con ramillas aplanadas; hojas escamosas anchas con bandas blancas por debajo; conos globosos.",
        "Originaria de Japón; cultivada en jardines de Europa y sin asilvestrarse en España.",
        "Monoica y siempreverde, de crecimiento lento; produce conos leñosos.",
        "Las tuyas tienen hojas escamosas más pequeñas y menos anchas; aquí destacan las bandas blancas del envés.",
        "Apreciada como ornamental y por su madera en Japón."
      ]
    },
    {
      "id": "simethis-mattiazzi",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/simethis-mattiazzi-1.webp",
        "img/simethis-mattiazzi-2.webp"
      ],
      "nombre": "Simethis mattiazzi",
      "alternativas": [
        "Simethis"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Asphodelaceae",
      "cientifico": "Simethis mattiazzi",
      "pistas": [
        "Hierba de hojas lineales y flores blancas estrelladas de seis pétalos en un racimo laxo.",
        "Crece en brezales y pinares arenosos del occidente europeo, sobre todo en la costa atlántica."
      ],
      "info": [
        "Asfodeláceas (Asphodelaceae); antes se incluía en las liliáceas.",
        "Hojas lineales en roseta; flores blancas estrelladas de seis pétalos en racimo; fruto en cápsula.",
        "Brezales, pinares y suelos arenosos y ácidos del oeste europeo; en España, sobre todo en Galicia.",
        "Perenne con rizoma; florece en primavera.",
        "Los asfodelos tienen flores amarillas o blancas mayores y hojas distintas; aquí la flor es blanca y estrellada.",
        "Sin uso agrícola; indica suelos ácidos y arenosos."
      ]
    },
    {
      "id": "potamogeton-polygonifolius",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/potamogeton-polygonifolius-2.webp"
      ],
      "nombre": "Potamogeton polygonifolius",
      "alternativas": [
        "Potamogeton"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Potamogetonaceae",
      "cientifico": "Potamogeton polygonifolius",
      "pistas": [
        "Planta acuática enraizada con hojas oblongas que flotan y una espiga de flores sobre el agua.",
        "Vive en arroyos, turberas y aguas ácidas y tranquilas del occidente europeo."
      ],
      "info": [
        "Potamogetonáceas (Potamogetonaceae), familia de las espigas de agua.",
        "Hojas flotantes oblongas y pecioladas, además de sumergidas; inflorescencia en espiga sobre un pedúnculo.",
        "Arroyos, turberas y aguas ácidas y remansadas; oeste de Europa.",
        "Perenne acuática; florece en verano; polinización por el viento y el agua.",
        "Otras espigas de agua tienen hojas más estrechas o no flotan; esta combina hojas flotantes anchas y espiga.",
        "Indicadora de aguas limpias y ácidas; forma parte de la vegetación de turberas."
      ]
    },
    {
      "id": "zostera-noltii",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/zostera-noltii-1.webp",
        "img/zostera-noltii-2.webp"
      ],
      "nombre": "Zostera noltii",
      "alternativas": [
        "Zostera enana",
        "Seba enana",
        "Zostera"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Zosteraceae",
      "cientifico": "Zostera noltii",
      "pistas": [
        "Hierba marina de hojas estrechas y largas que forma praderas sobre fangos y arenas.",
        "Florece bajo el agua con flores diminutas; sus praderas estabilizan el sedimento del litoral."
      ],
      "info": [
        "Zosteráceas (Zosteraceae), fanerógamas marinas.",
        "Hojas estrechas y largas; rizoma rastrero; flores diminutas en una espata.",
        "Fangos y arenas intermareales de las costas atlánticas europeas.",
        "Angiosperma marina perenne; se poliniza bajo el agua y forma praderas densas.",
        "La zostera marina tiene hojas más largas y anchas; esta es más pequeña y de aguas someras.",
        "Sus praderas estabilizan el sedimento y sirven de refugio; es un hábitat protegido."
      ]
    },
    {
      "id": "podarcis-muralis",
      "tipo": "animal",
      "categoria": "Reptiles",
      "imagenes": [
        "img/podarcis-muralis-1.webp",
        "img/podarcis-muralis-2.webp"
      ],
      "nombre": "Podarcis muralis",
      "alternativas": [
        "Lagartija roquera",
        "Lagartija de los muros"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Reptilia",
      "orden": "Squamata",
      "cientifico": "Podarcis muralis",
      "pistas": [
        "Saurio pequeño y esbelto que trepa por paredes y rocas y toma el sol.",
        "Su garganta puede ser rojiza y el dorso muestra un reticulado oscuro."
      ],
      "info": [
        "Saurio de la familia Lacertidae.",
        "Pequeña y esbelta, hasta 20 cm con la cola; parda o grisácea con dibujo reticulado oscuro y garganta a menudo rojiza.",
        "Muros, roquedos y edificios de Europa occidental; en España es común en el norte y el centro.",
        "Insectívora; activa de día; trepa con facilidad por paredes y pone de 2 a 10 huevos.",
        "La lagartija colilarga es mayor y de cola muy larga; la roquera es más pequeña y de escamas marcadas.",
        "Es una de las lagartijas más comunes en muros y ruinas; puede perder la cola para escapar."
      ]
    },
    {
      "id": "macroprotodon-brevis",
      "tipo": "animal",
      "categoria": "Reptiles",
      "imagenes": [
        "img/macroprotodon-brevis-1.webp"
      ],
      "nombre": "Macroprotodon brevis",
      "alternativas": [
        "Culebra de cogulla",
        "Culebra de cogulla occidental"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Reptilia",
      "orden": "Squamata",
      "cientifico": "Macroprotodon brevis",
      "pistas": [
        "Serpiente corta y robusta, parda con manchas, de hábitos subterráneos.",
        "Tiene dientes posteriores y saliva tóxica para sus presas, inofensiva para las personas."
      ],
      "info": [
        "Serpiente de la familia Colubridae, del grupo de las culebras de cogulla.",
        "Pequeña, de 40 a 60 cm, cuerpo robusto, cabeza poco diferenciada y color pardo grisáceo con manchas oscuras.",
        "Matorral y zonas pedregosas del sur de la península ibérica y del norte de África; hábitos subterráneos.",
        "Nocturna y fosorial; se alimenta sobre todo de pequeños reptiles y anfisbénidos; pone huevos.",
        "La culebra viperina tiene dibujo en zigzag y es más acuática; esta es parda, corta y de cabeza pequeña.",
        "Su saliva es tóxica para sus presas, pero no es peligrosa para las personas."
      ]
    },
    {
      "id": "gallotia-galloti",
      "tipo": "animal",
      "categoria": "Reptiles",
      "imagenes": [
        "img/gallotia-galloti-1.webp"
      ],
      "nombre": "Gallotia galloti",
      "alternativas": [
        "Lagarto tizón",
        "Lagarto de Tenerife"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Reptilia",
      "orden": "Squamata",
      "cientifico": "Gallotia galloti",
      "pistas": [
        "Saurio canario con la cabeza negra y la garganta azul en los machos.",
        "Toma el sol en muros y malpaíses; come insectos y frutos."
      ],
      "info": [
        "Saurio de la familia Lacertidae, endémico de Tenerife y La Palma, en Canarias.",
        "Hasta 30 cm con la cola; macho con cabeza negra y garganta azul, cuerpo pardo con manchas.",
        "Matorrales, malpaíses y bordes de pistas de Tenerife y La Palma, desde el nivel del mar hasta el Teide.",
        "Omnívoro: insectos, frutos y restos vegetales; activo de día; pone de 3 a 8 huevos.",
        "El lagarto gigante de El Hierro es mucho mayor; los saurios del género Podarcis son más pequeños y sin garganta azul.",
        "Es muy abundante y confiado; se le ve tomar el sol en muros y senderos de las islas."
      ]
    },
    {
      "id": "aplita",
      "tipo": "roca",
      "categoria": "Rocas",
      "imagenes": [
        "img/aplita-1.webp"
      ],
      "nombre": "Aplita",
      "alternativas": [
        "Aplita granítica"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "grupo": "ignea",
      "pistas": [
        "Roca ígnea clara de grano fino y textura granular, formada a menudo en diques.",
        "Contiene cuarzo y feldespato, como el granito, pero tiene el grano más fino."
      ],
      "info": [
        "Roca ígnea intrusiva de composición habitualmente granítica.",
        "Predominan el cuarzo y los feldespatos; suele tener poca mica.",
        "Textura granular de grano fino, generalmente clara o rosada.",
        "Se forma al cristalizar un magma, con frecuencia en diques que cortan rocas graníticas.",
        "La pegmatita tiene cristales muy gruesos; esta roca presenta grano fino.",
        "Sus diques afloran en áreas graníticas, como la región de Ramona, California."
      ]
    },
    {
      "id": "laterita",
      "tipo": "roca",
      "categoria": "Rocas",
      "imagenes": [
        "img/laterita-1.webp"
      ],
      "nombre": "Laterita",
      "alternativas": [
        "Suelo laterítico"
      ],
      "prioridad": "C",
      "comunidades": [],
      "grupo": "sedimentaria",
      "pistas": [
        "Costra roja y dura, llena de huecos, que se forma en climas tropicales muy lluviosos.",
        "La lluvia arrastra la sílice y deja atrás óxidos de hierro y aluminio."
      ],
      "info": [
        "Roca residual (sedimentaria de alteración), formada por meteorización intensa.",
        "Óxidos e hidróxidos de hierro y aluminio, con caolinita; muy pobre en sílice.",
        "Textura porosa, vacuolar o pisólitica; color rojo, pardo o amarillento.",
        "Se forma en climas tropicales alternos, al lavarse la sílice y los cationes del suelo.",
        "La bauxita es su pariente rico en aluminio; la terra rossa es solo un suelo rojo.",
        "Se corta en ladrillos; abunda en India, Brasil y África, y no se forma en la España actual."
      ]
    },
    {
      "id": "grauvaca",
      "tipo": "roca",
      "categoria": "Rocas",
      "imagenes": [
        "img/grauvaca-1.webp"
      ],
      "nombre": "Grauvaca",
      "alternativas": [
        "Greywacke"
      ],
      "prioridad": "C",
      "comunidades": [],
      "grupo": "sedimentaria",
      "pistas": [
        "Arenisca oscura y mal clasificada, con granos de muchas rocas metidos en barro.",
        "Se depositó de golpe, en corrientes turbias que bajaban por un talud marino."
      ],
      "info": [
        "Roca sedimentaria clástica, arenisca con abundante matriz.",
        "Granos de cuarzo, feldespato y fragmentos de roca, con más de un 15 % de matriz arcillosa.",
        "Textura mal clasificada, granos angulosos y color gris verdoso oscuro.",
        "Se deposita por corrientes de turbidez en taludes y fosas marinas.",
        "La arenisca común es más limpia y clara; el conglomerado tiene cantos gruesos.",
        "Forma los flysch del Pirineo y de la Cordillera Bética; se usa poco como piedra de obra."
      ]
    },
    {
      "id": "escoria",
      "tipo": "roca",
      "categoria": "Rocas",
      "imagenes": [
        "img/escoria-1.webp",
        "img/escoria-2.webp"
      ],
      "nombre": "Escoria volcánica",
      "alternativas": [
        "Escoria",
        "Escoria basáltica"
      ],
      "prioridad": "C",
      "comunidades": [],
      "grupo": "ignea",
      "pistas": [
        "Roca negra y ligera, llena de agujeros como una esponja, que flota en el agua.",
        "El gas del magma se escapó al enfriarse y dejó huecos redondos por todas partes."
      ],
      "info": [
        "Roca ígnea volcánica, variedad muy vesicular del basalto.",
        "Vidrio y microlitos de plagioclasa y piroxeno, con grandes huecos.",
        "Textura vesicular: poros redondos y paredes finas; color negro o rojizo.",
        "Se forma al salir el magma con gases y enfriarse rápido en el aire.",
        "La pumita es mucho más ácida, clara y fibrosa; la obsidiana es vidrio macizo.",
        "Se usa como árido ligero, drenaje y filtro; abunda en Canarias y en La Garrotxa."
      ]
    },
    {
      "id": "lissotriton-vulgaris",
      "tipo": "animal",
      "categoria": "Anfibios",
      "imagenes": [
        "img/lissotriton-vulgaris-1.webp",
        "img/lissotriton-vulgaris-2.webp",
        "img/lissotriton-vulgaris-3.webp"
      ],
      "nombre": "Lissotriton vulgaris",
      "alternativas": [
        "Tritón puntuado",
        "Triturus vulgaris"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Amphibia",
      "orden": "Salamandridae",
      "cientifico": "Lissotriton vulgaris",
      "pistas": [
        "Anfibio pequeño de piel lisa; en celo el macho luce cresta ondulada en el dorso.",
        "Vive en charcas y acequias y sale de noche a cazar insectos."
      ],
      "info": [
        "Anfibio urodelo de la familia Salamandridae.",
        "Pequeño (7-11 cm), de piel lisa y parda; en celo el macho muestra cresta ondulada y manchas.",
        "Charcas, acequias y estanques de Europa; en España, en el norte (País Vasco, Navarra, Aragón y Cataluña).",
        "Se reproduce en primavera; la hembra enrolla los huevos en hojas; los adultos cazan de noche.",
        "El tritón ibérico y el alpino se distinguen por tamaño y dibujo; el gallipato no tiene cresta.",
        "Es el urodelo más abundante de Europa y tolera aguas algo contaminadas."
      ]
    },
    {
      "id": "rhinechis-scalaris",
      "tipo": "animal",
      "categoria": "Reptiles",
      "imagenes": [
        "img/rhinechis-scalaris-1.webp",
        "img/rhinechis-scalaris-2.webp",
        "img/rhinechis-scalaris-3.webp"
      ],
      "nombre": "Rhinechis scalaris",
      "alternativas": [
        "Culebra de escalera",
        "Elaphe scalaris"
      ],
      "prioridad": "B",
      "comunidades": [
        "Asturias"
      ],
      "reino": "Animalia",
      "grupo": "Reptilia",
      "orden": "Colubridae",
      "cientifico": "Rhinechis scalaris",
      "pistas": [
        "Serpiente robusta con dos líneas oscuras paralelas y travesaños claros en el dorso.",
        "Los jóvenes tienen un dibujo geométrico muy marcado; es inofensiva."
      ],
      "info": [
        "Reptil escamoso de la familia Colubridae.",
        "Cuerpo robusto de hasta 1,5 m; dos líneas oscuras paralelas con travesaños claros; juveniles más rayados.",
        "Matorrales y bosques secos de la Península Ibérica y el sur de Francia.",
        "Come roedores, aves y lagartos; no es venenosa.",
        "La culebra bastarda es mayor y verdosa; la de herradura lleva un dibujo en forma de herradura.",
        "Es endémica de la Península Ibérica y el sur de Francia."
      ]
    },
    {
      "id": "vipera-berus",
      "tipo": "animal",
      "categoria": "Reptiles",
      "imagenes": [
        "img/vipera-berus-1.webp",
        "img/vipera-berus-2.webp",
        "img/vipera-berus-3.webp"
      ],
      "nombre": "Vipera berus",
      "alternativas": [
        "Víbora común",
        "Víbora europea"
      ],
      "prioridad": "B",
      "comunidades": [
        "Asturias"
      ],
      "reino": "Animalia",
      "grupo": "Reptilia",
      "orden": "Viperidae",
      "cientifico": "Vipera berus",
      "pistas": [
        "Serpiente de cuerpo grueso con una banda oscura en zigzag a lo largo del dorso.",
        "Pupila vertical y cabeza más ancha que el cuello; vive en zonas frescas de montaña."
      ],
      "info": [
        "Reptil escamoso de la familia Viperidae.",
        "Cuerpo grueso de 50-70 cm con banda oscura en zigzag; cabeza más ancha que el cuello y pupila vertical.",
        "Zonas frescas y húmedas de Eurasia; en España, en la Cordillera Cantábrica y los Pirineos.",
        "Vivípara; come roedores, lagartijas y anfibios; muerde si se la molesta.",
        "La víbora de Seoane y la hocicuda tienen otros dibujos; las culebras tienen pupila redonda.",
        "Su veneno es peligroso pero rara vez mortal; está protegida en España."
      ]
    },
    {
      "id": "psammodromus-algirus",
      "tipo": "animal",
      "categoria": "Reptiles",
      "imagenes": [
        "img/psammodromus-algirus-1.webp",
        "img/psammodromus-algirus-2.webp"
      ],
      "nombre": "Psammodromus algirus",
      "alternativas": [
        "Lagartija colilarga"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Reptilia",
      "orden": "Lacertidae",
      "cientifico": "Psammodromus algirus",
      "pistas": [
        "Reptil esbelto con una cola que mide casi el doble que el tronco.",
        "Dorso pardo con dos líneas claras y ocelos azulados en los costados."
      ],
      "info": [
        "Reptil escamoso de la familia Lacertidae.",
        "Esbelto, 20-30 cm con la cola; pardo con dos líneas claras y ocelos azulados en los costados.",
        "Matorral mediterráneo de la Península Ibérica, el sur de Francia y el norte de África.",
        "Come insectos y arañas; activo de día; pone de 2 a 6 huevos.",
        "La lagartija colirroja tiene la cola rojiza; el lagarto verdinegro es mayor y verde.",
        "Su cola larga le ayuda a equilibrarse entre ramas; es muy común en encinares y jarales."
      ]
    },
    {
      "id": "columba-oenas",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/columba-oenas-1.webp",
        "img/columba-oenas-3.webp"
      ],
      "nombre": "Columba oenas",
      "alternativas": [
        "Paloma zurita"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Columbidae",
      "cientifico": "Columba oenas",
      "pistas": [
        "Ave gris azulada de bosque, con dos barras oscuras cortas en el ala.",
        "Anida en huecos de árboles viejos y baja al raso a comer semillas."
      ],
      "info": [
        "Ave columbiforme de la familia Columbidae, pariente de la bravía y la torcaz.",
        "Gris azulada de 30-32 cm, con dos barras oscuras en el ala y cuello verde tornasolado.",
        "Bosques maduros y dehesas de Europa y Asia occidental; en España, más común en el norte y en sierras.",
        "Anida en huecos de árboles viejos; come semillas y brotes; dos o tres puestas de dos huevos.",
        "La torcaz es mayor y tiene una mancha blanca en el cuello; la bravía es más clara y vive en ciudades.",
        "Sus poblaciones europeas retroceden por la pérdida de árboles viejos."
      ]
    },
    {
      "id": "apus-pallidus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/apus-pallidus-1.webp",
        "img/apus-pallidus-2.webp"
      ],
      "nombre": "Apus pallidus",
      "alternativas": [
        "Vencejo pálido"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Apodidae",
      "cientifico": "Apus pallidus",
      "pistas": [
        "Ave oscura de alas muy largas en guadaña y cola ahorquillada.",
        "Duerme y se aparea en pleno vuelo; cría en grietas de edificios y cortados."
      ],
      "info": [
        "Ave apodiforme de la familia Apodidae.",
        "Pardo oscuro con la garganta algo más clara; 16-17 cm de cuerpo y 42-46 cm de envergadura.",
        "Cría en el Mediterráneo, Norte de África y Oriente Próximo; en España, en cortados y edificios del sur y el este.",
        "Insectívora, caza y duerme en vuelo; pone dos huevos en una grieta.",
        "El vencejo común es más oscuro y de alas más largas; el pálido tiene el dorso más claro y escamado.",
        "Llega a la Península en marzo y se marcha en septiembre; es migrador transahariano."
      ]
    },
    {
      "id": "falco-naumanni",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/falco-naumanni-1.webp",
        "img/falco-naumanni-2.webp",
        "img/falco-naumanni-3.webp"
      ],
      "nombre": "Falco naumanni",
      "alternativas": [
        "Cernícalo primilla"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Falconidae",
      "cientifico": "Falco naumanni",
      "pistas": [
        "Rapaz pequeña de alas puntiagudas; el macho tiene cabeza gris azulada y dorso rojizo liso.",
        "Cría en colonias en tejados y cortados, en medios abiertos de cereal."
      ],
      "info": [
        "Ave falconiforme de la familia Falconidae.",
        "Rapaz de 29-32 cm, alas puntiagudas; macho con cabeza gris azulada, dorso rojizo sin manchas y uñas claras.",
        "Estepas y cultivos cerealistas del Mediterráneo; en España, sobre todo en Andalucía, Extremadura y la meseta sur.",
        "Caza saltamontes y pequeños roedores al vuelo o a pie; cría en colonias en huecos de edificios y cortados.",
        "El cernícalo vulgar es mayor, tiene uñas negras y el macho muestra manchas en el dorso.",
        "Está amenazado por la pérdida de tejados viejos y de hábitat estepario; se colocan cajas-nido."
      ]
    },
    {
      "id": "falco-subbuteo",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/falco-subbuteo-3.webp"
      ],
      "nombre": "Falco subbuteo",
      "alternativas": [
        "Alcotán",
        "Alcotán europeo"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Falconidae",
      "cientifico": "Falco subbuteo",
      "pistas": [
        "Rapaz esbelta de alas en flecha, dorso gris pizarra y muslos rojizos.",
        "Caza libélulas y pájaros al vuelo; pasa el invierno en África."
      ],
      "info": [
        "Ave falconiforme de la familia Falconidae.",
        "Halcón de 30-36 cm, alas estrechas y puntiagudas, cola mediana; partes inferiores listadas y calzones rojizos.",
        "Bosques abiertos y campiñas de Eurasia; en España cría de forma dispersa en el norte y el este.",
        "Caza insectos al vuelo y pequeños pájaros; usa nidos viejos de córvidos; migrador transahariano.",
        "Es menor que el halcón peregrino y tiene alas más estrechas y cola más larga.",
        "Cazador aéreo muy veloz; en verano se le ve cazar libélulas sobre charcas."
      ]
    },
    {
      "id": "circus-pygargus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/circus-pygargus-1.webp",
        "img/circus-pygargus-3.webp"
      ],
      "nombre": "Circus pygargus",
      "alternativas": [
        "Aguilucho cenizo"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Accipitridae",
      "cientifico": "Circus pygargus",
      "pistas": [
        "Rapaz planeadora de alas largas y estrechas; el macho es gris con banda negra en el ala.",
        "Anida en el suelo, entre la mies, y caza al vuelo bajo."
      ],
      "info": [
        "Ave accipitriforme de la familia Accipitridae.",
        "Rapaz de 41-47 cm, alas largas y estrechas; macho gris con banda negra alar, hembra parda.",
        "Estepas y cultivos de Europa y Asia; en España cría en campos de cereal de la meseta y el valle del Ebro.",
        "Caza insectos, reptiles y roedores a baja altura; anida en el suelo entre el cereal.",
        "El aguilucho pálido es más claro y de alas más largas; el cenizo es el único con banda negra alar.",
        "Las cosechadoras destruyen nidos; cada año se salvan pollos con voluntarios."
      ]
    },
    {
      "id": "hieraaetus-pennatus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/hieraaetus-pennatus-1.webp",
        "img/hieraaetus-pennatus-2.webp",
        "img/hieraaetus-pennatus-3.webp"
      ],
      "nombre": "Hieraaetus pennatus",
      "alternativas": [
        "Águila calzada",
        "Aquila pennata"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Accipitriformes",
      "cientifico": "Hieraaetus pennatus",
      "pistas": [
        "Rapaz mediana con dos plumajes, claro y oscuro, y 'luces' en las primarias.",
        "Se lanza en picado sobre aves y lagartos; pasa el invierno en el Sahel."
      ],
      "info": [
        "Ave accipitriforme de la familia Accipitridae.",
        "Rapaz de 45-53 cm, con plumaje claro u oscuro; en vuelo muestra manchas claras en las primarias.",
        "Bosques y sierras del sur de Europa, Norte de África y Asia; en España cría en casi todas las regiones.",
        "Caza aves y lagartos lanzándose en picado; migra al Sahel en invierno.",
        "El águila real es mayor y más oscura; la calzada tiene alas más estrechas y cola más larga.",
        "Debe su nombre común al plumaje que cubre sus patas hasta los dedos."
      ]
    },
    {
      "id": "ptyonoprogne-rupestris",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/ptyonoprogne-rupestris-2.webp",
        "img/ptyonoprogne-rupestris-3.webp"
      ],
      "nombre": "Ptyonoprogne rupestris",
      "alternativas": [
        "Avión roquero",
        "Hirundo rupestris"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Passeriformes",
      "cientifico": "Ptyonoprogne rupestris",
      "pistas": [
        "Pájaro pardo de alas largas que vuela pegado a los cortados.",
        "Su nido es un cuenco de barro pegado bajo un saliente de roca."
      ],
      "info": [
        "Ave paseriforme de la familia Hirundinidae.",
        "Parda grisácea de 13-15 cm, con garganta clara y manchas blancas en la cola.",
        "Cortados, cañones y puentes de Europa meridional, Norte de África y Asia; común en la España caliza.",
        "Caza insectos en vuelo junto a la pared; construye un nido de barro en forma de cuenco.",
        "El avión común es más oscuro y de cola ahorquillada; la golondrina común tiene filamentos en la cola.",
        "Resiste mejor el frío que otras golondrinas y hay poblaciones residentes en el sur."
      ]
    },
    {
      "id": "streptopelia-turtur",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/streptopelia-turtur-1.webp",
        "img/streptopelia-turtur-2.webp",
        "img/streptopelia-turtur-3.webp"
      ],
      "nombre": "Streptopelia turtur",
      "alternativas": [
        "Tórtola europea",
        "Tórtola común"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Columbiformes",
      "cientifico": "Streptopelia turtur",
      "pistas": [
        "Ave de alas rojizas con escamas negras y cuello rayado en blanco y negro.",
        "Come semillas en rastrojos y setos; cría en bosques y dehesas."
      ],
      "info": [
        "Ave columbiforme de la familia Columbidae.",
        "Alas rojizas con escamas negras, pecho rosado y cuello con listas blancas y negras; 26-28 cm.",
        "Bosques, setos y dehesas de Europa y Asia occidental; en España cría en casi toda la Península.",
        "Come semillas de hierbas y cultivos; hace dos puestas de dos huevos al año.",
        "La tórtola turca es más clara, sin escamas y con collar negro; la bravía tiene manchas en el ala.",
        "Especie cinegética en regresión; se discuten cupos y moratorias por su declive."
      ]
    },
    {
      "id": "tetrax-tetrax",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/tetrax-tetrax-1.webp",
        "img/tetrax-tetrax-2.webp",
        "img/tetrax-tetrax-3.webp"
      ],
      "nombre": "Tetrax tetrax",
      "alternativas": [
        "Sisón",
        "Sisón común",
        "Otis tetrax"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Otidiformes",
      "cientifico": "Tetrax tetrax",
      "pistas": [
        "Ave esteparia rechoncha; el macho luce cuello negro y collar blanco en celo.",
        "Vive en cultivos y estepas abiertas; el macho lanza silbidos nasales."
      ],
      "info": [
        "Ave otidiforme de la familia Otididae.",
        "Esteparia de 40-45 cm; macho con cuello negro y collar blanco, hembra parda y críptica.",
        "Estepas y cultivos de la Península Ibérica, Francia, Italia y Asia; en España, meseta y valle del Ebro.",
        "Come plantas, semillas e insectos; el macho hace paradas nupciales con silbidos.",
        "La avutarda es mucho mayor; el macho pierde el cuello negro fuera del celo.",
        "Está catalogada en peligro de extinción en España por la intensificación agrícola."
      ]
    },
    {
      "id": "riparia-riparia",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/riparia-riparia-1.webp",
        "img/riparia-riparia-2.webp"
      ],
      "nombre": "Riparia riparia",
      "alternativas": [
        "Avión zapador"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Passeriformes",
      "cientifico": "Riparia riparia",
      "pistas": [
        "Pájaro pardo y blanco que cría en colonias dentro de taludes de arena.",
        "Excava túneles de hasta un metro junto a ríos y graveras."
      ],
      "info": [
        "Ave paseriforme de la familia Hirundinidae.",
        "Parda por arriba y blanca por abajo, con una banda parda en el pecho; 12-13 cm.",
        "Ríos y taludes arenosos de casi todo el mundo; en España cría en colonias junto al agua.",
        "Excava túneles de hasta un metro en taludes; caza insectos al vuelo.",
        "El avión común tiene el obispillo blanco y cola ahorquillada; el zapador no tiene cola ahorquillada.",
        "Es la golondrina más migradora: cría en Europa y pasa el invierno en África."
      ]
    },
    {
      "id": "craters",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/craters-1.webp",
        "img/craters-2.webp"
      ],
      "nombre": "Cráteres lunares",
      "alternativas": [
        "Cráter de impacto lunar",
        "Cráteres de impacto"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Hoyos de bordes elevados que salpican la superficie gris de nuestro satélite.",
        "Se abrieron por choques de rocas del espacio; allí no hay volcanes que los expliquen."
      ],
      "info": [
        "Tipo de objeto: formas de impacto de la superficie de la Luna.",
        "La Luna está a unos 384.400 km; los hay de metros y los mayores miden cientos de kilómetros.",
        "Cuencos con bordes elevados, sombras muy marcadas y fondos llanos en los mayores.",
        "Un volcán tiene cono y lavas; un hoyo de impacto no, y suele estar rodeado de eyectos.",
        "Se formaron por impactos de asteroides y cometas, sobre todo hace más de 3.800 millones de años.",
        "Sin atmósfera ni agua, se conservan mucho mejor que los terrestres."
      ]
    },
    {
      "id": "mesosiderita",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/mesosiderita-1.webp",
        "img/mesosiderita-2.webp"
      ],
      "nombre": "Mesosiderita",
      "alternativas": [
        "Siderolito brechoide"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Meteorito de piedra y hierro con fragmentos angulosos y metal claro entre ellos.",
        "Se formó al mezclarse corteza y metal cuando chocaron dos asteroides."
      ],
      "info": [
        "Tipo de objeto: meteorito de piedra y hierro (siderolito).",
        "Del cinturón de asteroides; hay ejemplares de centímetros a decenas de centímetros.",
        "Brecha de silicatos oscuros y metal claro, con fragmentos angulosos.",
        "La pallasita tiene cristales de olivino; aquí los silicatos forman una brecha.",
        "Se originó por mezcla de corteza y metal en asteroides que colisionaron.",
        "Solo un 1 % de los meteoritos son siderolitos; son muy apreciados por los coleccionistas."
      ]
    },
    {
      "id": "hierro",
      "tipo": "espacio",
      "categoria": "Espacio",
      "imagenes": [
        "img/hierro-1.webp",
        "img/hierro-2.webp"
      ],
      "nombre": "Hierro meteorítico",
      "alternativas": [
        "Meteorito de hierro",
        "Octaedrita",
        "Siderito"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Bloque metálico muy pesado, con hoyos en la superficie y una costra de óxido por fuera.",
        "Viene del núcleo de un asteroide roto; al pulirlo muestra dibujos geométricos."
      ],
      "info": [
        "Tipo de objeto: meteorito de hierro, casi todo aleación de hierro y níquel.",
        "Del cinturón de asteroides; hay piezas de gramos a toneladas (la mayor pasa de 60 t).",
        "Masa metálica gris, con hoyos (regmagliptos) y costra de óxido; dura y muy densa.",
        "La condrita es rocosa y con cóndrulos; la mesosiderita mezcla metal y silicatos.",
        "Se formó en el núcleo metálico de asteroides que se rompieron por impactos.",
        "Sirvió para estudiar el núcleo de la Tierra; muchos acaban en museos y colecciones."
      ]
    },
    {
      "id": "sinclinal-colgado",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/sinclinal-colgado-1.webp"
      ],
      "nombre": "Sinclinal colgado",
      "alternativas": [
        "Sinclinal suspendido",
        "Relieve invertido"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "pistas": [
        "Pliegue cóncavo cuyo núcleo queda en lo alto tras erosionarse los flancos.",
        "La compresión dobla los estratos y luego la erosión elimina parte de los lados."
      ],
      "info": [
        "Estructura tectónica: pliegue cóncavo (sinclinal) con relieve invertido.",
        "La compresión pliega los estratos y la erosión desgasta después los flancos.",
        "Estratos que se hunden hacia el centro; en el núcleo quedan los materiales más modernos.",
        "En el anticlinal los estratos se arquean y el núcleo es el más antiguo.",
        "Se reconocen en el Pirineo y en la Cordillera Cantábrica.",
        "Demuestra que el relieve no siempre coincide con el pliegue: aquí lo alto es lo hundido."
      ]
    },
    {
      "id": "pliegue-tumbado",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/pliegue-tumbado-1.webp"
      ],
      "nombre": "Pliegue tumbado",
      "alternativas": [
        "Pliegue recumbente",
        "Pliegue acostado"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Estratos doblados y volcados, con el eje del doblez casi horizontal.",
        "Delata una compresión muy fuerte; a veces los materiales viejos quedan encima de los jóvenes."
      ],
      "info": [
        "Estructura tectónica: doblez con el plano axial casi horizontal.",
        "La compresión lateral aprieta los estratos hasta volcarlos sobre un flanco.",
        "Estratos verticales o invertidos y eje horizontal; el flanco inverso queda boca abajo.",
        "El doblez de pie tiene el plano axial vertical; este lo tiene casi tumbado.",
        "En España, en el Pirineo y en la Cordillera Cantábrica, donde hay mantos de corrimiento.",
        "Indica acortamiento cortical grande y ayuda a reconstruir la historia de una cordillera."
      ]
    },
    {
      "id": "filon-de-cuarzo",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/filon-de-cuarzo-1.webp"
      ],
      "nombre": "Filón de cuarzo",
      "alternativas": [
        "Veta de cuarzo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Banda blanca y muy dura de un mineral que corta la roca de lado a lado.",
        "Se formó al rellenarse una grieta con fluidos calientes; suele llevar metales."
      ],
      "info": [
        "Estructura: fractura rellena de cuarzo, de origen hidrotermal.",
        "Fluidos calientes ricos en sílice circulan por una grieta y precipitan cuarzo en ella.",
        "Banda blanquecina y dura, con contactos netos, que corta estratos o la roca de caja.",
        "Un estrato sigue la estratificación; esta banda la atraviesa y puede ramificarse.",
        "Abunda en el Macizo Ibérico, donde se ha explotado por oro y wolframio.",
        "Guía la búsqueda de metales: muchas minas antiguas siguen una de estas vetas."
      ]
    },
    {
      "id": "deslizamiento",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/deslizamiento-1.webp"
      ],
      "nombre": "Deslizamiento de ladera",
      "alternativas": [
        "Corrimiento de tierras"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Cicatriz alargada en el talud de un monte, con una lengua de barro y rocas removida al pie.",
        "El agua empapa el terreno y la masa se mueve despacio cuesta abajo."
      ],
      "info": [
        "Proceso gravitacional y forma del relieve: movimiento en masa de una ladera.",
        "El agua satura el terreno, el peso vence el rozamiento y la masa se desliza.",
        "Cicatriz o escalón en la ladera, lengua de material al pie y grietas arriba.",
        "En un desprendimiento el material cae por el aire; aquí se desliza pegado al sustrato.",
        "Frecuentes en el Pirineo y en la Cordillera Cantábrica, sobre todo en laderas arcillosas.",
        "Riesgo natural: corta carreteras y presas; su estudio evita catástrofes."
      ]
    },
    {
      "id": "abanico-aluvial",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/abanico-aluvial-1.webp",
        "img/abanico-aluvial-2.webp"
      ],
      "nombre": "Abanico aluvial",
      "alternativas": [
        "Cono de deyección"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Depósito que se abre como un medio círculo al pie de una montaña, donde el torrente pierde fuerza.",
        "Sus capas de grava se abren desde el barranco hacia el llano."
      ],
      "info": [
        "Forma del relieve: depósito en abanico al pie de una vertiente.",
        "El torrente pierde fuerza al salir al llano y suelta gravas, arenas y limos.",
        "Superficie en abanico que se abre desde la boca del barranco, con capas gruesas.",
        "El delta se forma dentro del agua; aquí el depósito queda en tierra firme.",
        "Muy comunes en el Pirineo y en las Béticas, al pie de las sierras.",
        "Dan suelos y agua para regar, pero son peligrosos en las avenidas de barro."
      ]
    },
    {
      "id": "estuario",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/estuario-1.webp"
      ],
      "nombre": "Estuario",
      "alternativas": [
        "Ría"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Desembocadura en forma de embudo, con agua salobre, marismas y barcos.",
        "El mar entró en el valle del río al subir el nivel del agua tras el deshielo glaciar."
      ],
      "info": [
        "Forma del relieve costera: desembocadura fluvial invadida por el mar.",
        "El mar inundó el valle del río al subir el nivel tras la última glaciación.",
        "Valle en forma de embudo, aguas tranquilas, marismas y barras de arena.",
        "La ría es un valle fluvial sumergido; el delta, un saliente de sedimentos hacia el mar.",
        "En España, la ría del Eo, las rías gallegas y el estuario del Guadalquivir.",
        "Zona de cría de peces y aves, y también de puertos y marisqueo."
      ]
    },
    {
      "id": "otolitos-argyrosomus",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/otolitos-argyrosomus-1.webp",
        "img/otolitos-argyrosomus-2.webp"
      ],
      "nombre": "Otolitos de Argyrosomus regius",
      "alternativas": [
        "Otolito de corvina",
        "Sagita de corvina"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Piezas calcáreas duras y brillantes, con surcos y un borde dentado, sacadas del oído de un pez.",
        "Se usan para identificar especies y calcular la edad de peces actuales y fósiles."
      ],
      "info": [
        "Estructuras de carbonato cálcico (aragonito) del oído interno de peces teleósteos.",
        "Actuales; la especie vive en el Atlántico oriental y el Mediterráneo.",
        "Pieza gruesa con un surco central, rostro y borde festoneado; las sagitas son las mayores.",
        "No es un hueso ni una concha: no tiene células y crece por capas diarias y anuales.",
        "Se forma por precipitación de carbonato en el laberinto del oído, junto al cerebro.",
        "Permiten leer la edad del pez y reconocer especies en yacimientos y en arqueología."
      ]
    },
    {
      "id": "hojas",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/hojas-1.webp",
        "img/hojas-2.webp"
      ],
      "nombre": "Hojas fósiles",
      "alternativas": [
        "Impronta foliar"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Película oscura con nervios ramificados que conserva la forma de un órgano vegetal.",
        "Se formó al quedar los restos enterrados en barro fino, sin oxígeno."
      ],
      "info": [
        "Improntas de órganos foliares de plantas vasculares.",
        "Desde el Devónico hasta hoy; las más conocidas son del Carbonífero y del Pérmico.",
        "Película carbonosa sobre la roca, con el contorno y los nervios marcados.",
        "No es madera ni un molde de concha: aquí se ve una lámina plana con nervadura.",
        "Se conservan en lagos y deltas, donde el barro fino las entierra sin aire.",
        "Glossopteris, del Pérmico, aparece en continentes hoy separados y ayudó a probar la deriva continental."
      ]
    },
    {
      "id": "corales-escleractinios",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/corales-escleractinios-1.webp",
        "img/corales-escleractinios-2.webp"
      ],
      "nombre": "Coral escleractinio",
      "alternativas": [
        "Coral pétreo",
        "Escleractinio"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Colonia de esqueleto calcáreo con muchos huecos pequeños y paredes que los separan.",
        "Animal marino fijo que construyó arrecifes en mares cálidos y hoy es roca."
      ],
      "info": [
        "Cnidarios antozoos: corales pétreos del orden Scleractinia.",
        "Del Triásico a hoy; los de las fotos son del Jurásico y del Cuaternario.",
        "Colonias con coralitos separados por muros o tabiques; esqueleto principalmente de aragonito.",
        "Los tabulados tienen tubos con tabiques horizontales; los rugosos, septos de cuatro en cuatro.",
        "Vivían en mares cálidos y someros, formando arrecifes, a menudo con algas simbiontes.",
        "Sus arrecifes fósiles datan rocas y ayudan a reconstruir climas y latitudes antiguas."
      ]
    },
    {
      "id": "mesofilo-con-cloroplastos",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/mesofilo-con-cloroplastos-1.webp",
        "img/mesofilo-con-cloroplastos-2.webp"
      ],
      "nombre": "Mesófilo con cloroplastos",
      "alternativas": [
        "Parénquima clorofílico",
        "Mesófilo foliar",
        "Tejido clorofílico"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Hoja",
      "pistas": [
        "Corte de un órgano verde: dos capas de células con granos verdes, la de arriba alargada.",
        "Esos granos verdes fabrican el alimento; entre las células quedan huecos de aire para respirar."
      ],
      "info": [
        "Tejido fundamental de la hoja: parénquima clorofílico, rico en cloroplastos.",
        "Corte transversal teñido con azul de metileno o verde rápido; unos 100-400 aumentos.",
        "Células vivas con pared celular y muchos cloroplastos; en empalizada, alargadas y apretadas.",
        "En empalizada las células son cilíndricas y juntas; en lagunar, redondeadas y con grandes huecos de aire.",
        "Fabrica la materia orgánica por fotosíntesis y deja circular el aire hasta los estomas.",
        "En el interior de las hojas de las plantas con flores; aquí, en Syringa y Ligustrum."
      ]
    },
    {
      "id": "profase",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/profase-1.webp",
        "img/profase-2.webp"
      ],
      "nombre": "Profase",
      "alternativas": [
        "Profase mitótica",
        "Primera fase de la mitosis"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Meristemo radical",
      "pistas": [
        "En el núcleo, los filamentos de cromatina se condensan en bastones gruesos y visibles.",
        "La envoltura del núcleo empieza a deshacerse y el huso se forma en los dos polos de la célula."
      ],
      "info": [
        "Fase inicial de la división del núcleo, aquí en células del meristemo de una raíz de cebolla.",
        "Tinción con orceína o carmín acético; unos 400 aumentos.",
        "Cromosomas ya visibles como bastones gruesos dentro de un núcleo todavía redondeado.",
        "En la metafase los cromosomas se alinean en el ecuador; en la telofase se forman dos núcleos.",
        "Prepara el reparto exacto del material genético entre las dos células hijas.",
        "En tejidos en crecimiento: meristemos de raíz y tallo, y en células animales en división."
      ]
    },
    {
      "id": "tejido-adiposo",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/tejido-adiposo-1.webp"
      ],
      "nombre": "Tejido adiposo",
      "alternativas": [
        "Tejido graso",
        "Grasa",
        "Adipocitos"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Tejido conectivo",
      "orden": "Adiposo",
      "pistas": [
        "Células grandes y redondas, vacías por dentro, separadas por finas paredes como un panal.",
        "Guarda reservas de energía y aísla del frío; se ve bajo la piel y alrededor de órganos."
      ],
      "info": [
        "Tejido conectivo especializado: tejido adiposo blanco.",
        "Corte teñido con hematoxilina-eosina; unos 100-400 aumentos.",
        "Células redondeadas y grandes, con el citoplasma ocupado por una gota de lípido que se pierde al teñir.",
        "El tejido adiposo pardo tiene muchas gotas pequeñas y mitocondrias; el blanco, una sola gota.",
        "Almacena lípidos como reserva energética, aísla térmicamente y amortigua golpes.",
        "Bajo la piel, alrededor de riñones y corazón, y en la médula ósea."
      ]
    },
    {
      "id": "epitelio-cilindrico",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/epitelio-cilindrico-1.webp",
        "img/epitelio-cilindrico-2.webp"
      ],
      "nombre": "Epitelio cilíndrico simple",
      "alternativas": [
        "Epitelio columnar simple",
        "Epitelio prismático"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Tejido epitelial",
      "orden": "Epitelio de revestimiento",
      "pistas": [
        "Una sola fila de células altas y estrechas, con el núcleo alargado pegado a la base.",
        "Reviste el interior del tubo digestivo; algunas de sus células sueltan moco para lubricarlo."
      ],
      "info": [
        "Tejido epitelial de revestimiento: epitelio cilíndrico simple.",
        "Corte de intestino teñido con hematoxilina-eosina; unos 200-400 aumentos.",
        "Células altas dispuestas en una sola capa, con núcleos ovalados en la base y borde libre hacia la luz.",
        "El estratificado tiene varias capas; el plano simple está formado por células aplanadas.",
        "Absorbe nutrientes y secreta moco y enzimas; protege la pared del tubo.",
        "En estómago, intestino, vesícula biliar y algunos conductos glandulares."
      ]
    },
    {
      "id": "tejido-oseo",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/tejido-oseo-1.webp"
      ],
      "nombre": "Tejido óseo compacto",
      "alternativas": [
        "Hueso compacto",
        "Tejido óseo"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Tejido conectivo",
      "orden": "Óseo",
      "pistas": [
        "Láminas duras y concéntricas en torno a canales, con pequeñas cavidades donde viven las células.",
        "Corte por desgaste de una pieza larga: anillos y puntos oscuros, sin huecos de médula."
      ],
      "info": [
        "Tejido conectivo especializado: tejido óseo compacto (cortical).",
        "Corte por desgaste sin teñir, o descalcificado con hematoxilina-eosina; 40-100 aumentos.",
        "Sistemas de láminas concéntricas (osteonas) alrededor del conducto de Havers, con lagunas celulares.",
        "El esponjoso forma trabéculas con médula; el compacto es macizo y forma la pared del hueso.",
        "Sostiene el cuerpo, protege órganos y almacena calcio y fósforo.",
        "En la parte externa de los huesos largos y en las láminas del cráneo."
      ]
    },
    {
      "id": "amanita-phalloides",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/amanita-phalloides-1.webp",
        "img/amanita-phalloides-2.webp"
      ],
      "nombre": "Amanita phalloides",
      "alternativas": [
        "Oronja verde",
        "Seta mortal"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Fungi",
      "grupo": "Basidiomicetos",
      "orden": "Amanitaceae",
      "cientifico": "Amanita phalloides",
      "pistas": [
        "Sombrero verdoso, láminas blancas, anillo en el pie y una bolsa blanca en la base.",
        "Crece bajo robles y hayas en otoño; es la más peligrosa de las que se recogen y no tiene antídoto."
      ],
      "info": [
        "Basidiomiceto del orden Agaricales, familia Amanitaceae.",
        "Sombrero verde oliva a amarillento y liso; láminas blancas y libres; anillo amplio y blanco; volva en saco en la base.",
        "Bosques de robles, castaños y hayas, también con pinos; verano y otoño; común en el norte y en las montañas.",
        "Micorrízica; sus amatoxinas son termoestables y una sola seta puede matar a un adulto.",
        "Agaricus tiene láminas rosadas o pardas y no lleva volva en saco; A. citrina es más pálida y huele a patata.",
        "Mortal: causa la mayoría de las intoxicaciones graves por setas; no hay antídoto y solo cabe tratamiento hospitalario."
      ]
    },
    {
      "id": "cantharellus-cibarius",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/cantharellus-cibarius-1.webp",
        "img/cantharellus-cibarius-2.webp"
      ],
      "nombre": "Cantharellus cibarius",
      "alternativas": [
        "Rebozuelo",
        "Chantarela"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Fungi",
      "grupo": "Basidiomicetos",
      "orden": "Cantharellaceae",
      "cientifico": "Cantharellus cibarius",
      "pistas": [
        "Amarilla como la yema de huevo, con pliegues bajos en vez de láminas y olor afrutado.",
        "Sale en grupos bajo robles y hayas en verano y otoño; no se puede cultivar."
      ],
      "info": [
        "Basidiomiceto del orden Cantharellales, familia Cantharellaceae.",
        "Color amarillo huevo uniforme; sombrero embudado de margen ondulado; himenio con pliegues bajos, no láminas; pie macizo.",
        "Bosques de robles, hayas y pinos, en suelos frescos; verano y otoño; norte y montañas.",
        "Micorrízica; crece en grupos y huele a albaricoque; no se cultiva.",
        "Omphalotus olearius es naranja, con láminillas verdaderas y en manojos sobre madera; Hygrophoropsis aurantiaca también tiene láminas.",
        "Comestible excelente y muy buscado; hay que evitar la seta de olivo, que es tóxica."
      ]
    },
    {
      "id": "hydnum-repandum",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/hydnum-repandum-1.webp",
        "img/hydnum-repandum-2.webp"
      ],
      "nombre": "Hydnum repandum",
      "alternativas": [
        "Seta de erizo",
        "Lengua de vaca"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Fungi",
      "grupo": "Basidiomicetos",
      "orden": "Hydnaceae",
      "cientifico": "Hydnum repandum",
      "pistas": [
        "Sombrero de tono crema con aguijones blandos colgando por debajo.",
        "Crece en el suelo del bosque, no sobre madera; los pinchos se sueltan al tocarla."
      ],
      "info": [
        "Basidiomiceto del orden Cantharellales, familia Hydnaceae.",
        "Sombrero de crema a anaranjado pálido e irregular; himenio con aguijones colgantes; pie robusto y blanco.",
        "Bosques de planifolios y coníferas, en suelos frescos; verano y otoño; norte y montañas.",
        "Micorrízica; los aguijones se desprenden al frotar y la carne es frágil.",
        "Hydnum rufescens es más rojizo y pequeño; ningún hongo con poros o láminas tiene aguijones.",
        "Comestible bueno; los ejemplares viejos amarguean y conviene hervirlos un poco."
      ]
    },
    {
      "id": "amandinea-punctata",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/amandinea-punctata-1.webp"
      ],
      "nombre": "Amandinea punctata",
      "alternativas": [
        "Liquen de puntos negros"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Fungi",
      "grupo": "Ascomicetos",
      "orden": "Caliciaceae",
      "cientifico": "Amandinea punctata",
      "pistas": [
        "Costra gris verdosa pegada a la corteza, sembrada de puntitos oscuros diminutos.",
        "Vive en troncos y ramas, incluso en ciudades; abunda donde hay polvo y contaminación."
      ],
      "info": [
        "Liquen: hongo ascomicete de la familia Caliciaceae asociado a un alga verde.",
        "Costra fina, gris verdosa, con apotecios oscuros pequeños y abundantes sobre la corteza.",
        "Cortezas, ramas y madera muerta, a veces rocas; muy común en toda Europa, también en ciudades.",
        "El hongo aporta agua y sales y el alga fabrica el alimento por fotosíntesis.",
        "Otras costras grises con puntos oscuros (Lecidella, Buellia) se separan con microscopio; Xanthoria es naranja y foliácea.",
        "Tolera bien la contaminación y el exceso de nitrógeno, por eso es frecuente en ciudades; coloniza cortezas jóvenes."
      ]
    },
    {
      "id": "aglais-io",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/aglais-io-1.webp",
        "img/aglais-io-2.webp"
      ],
      "nombre": "Aglais io",
      "alternativas": [
        "Inachis io",
        "Mariposa pavo real",
        "Pavo real"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Aglais io",
      "pistas": [
        "Alas rojizas con cuatro grandes manchas redondas de borde azul, a modo de ojos.",
        "Sus orugas viven en grupo sobre plantas que pican; los adultos pasan el invierno escondidos."
      ],
      "info": [
        "Lepidóptero de la familia Nymphalidae; antes se clasificaba como Inachis io.",
        "Alas de 50-55 mm, rojizas por encima, con cuatro ocelos azules y rojos; reverso oscuro.",
        "Bordes de bosque, prados húmedos y jardines con ortigas de Europa y Asia templada.",
        "Una o dos generaciones al año; la oruga come ortigas y los adultos hibernan.",
        "La ortiguera es naranja y sin ocelos; esta es más rojiza y con cuatro ojos falsos.",
        "Con las alas cerradas parece una hoja seca; los ocelos amedrentan a las aves."
      ]
    },
    {
      "id": "aglais-urticae",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/aglais-urticae-1.webp",
        "img/aglais-urticae-2.webp"
      ],
      "nombre": "Aglais urticae",
      "alternativas": [
        "Nymphalis urticae",
        "Ortiguera",
        "Mariposa de la ortiga"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Aglais urticae",
      "pistas": [
        "Alas naranjas con manchas negras y una fila de puntos azules en el borde.",
        "Sus larvas comen hojas que pican; los adultos hibernan en grietas y desvanes."
      ],
      "info": [
        "Lepidóptero de la familia Nymphalidae; antes se situaba en el género Nymphalis.",
        "Alas de 45-50 mm, naranjas con manchas negras y una banda de puntos azules.",
        "Zonas templadas de Europa y Asia; en España sobre todo en la mitad norte.",
        "Varias generaciones; la oruga come ortigas y los adultos invernan.",
        "El pavo real es rojizo y con ocelos; esta es naranja y sin ojos falsos.",
        "Es una de las mariposas que alcanza mayor altitud y latitud en Europa."
      ]
    },
    {
      "id": "nymphalis-polychloros",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/nymphalis-polychloros-1.webp",
        "img/nymphalis-polychloros-2.webp"
      ],
      "nombre": "Nymphalis polychloros",
      "alternativas": [
        "Olmera",
        "Mariposa olmera"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Nymphalis polychloros",
      "pistas": [
        "Alas anaranjadas con manchas negras y un borde oscuro salpicado de puntos azules.",
        "Sus orugas viven en olmos, sauces y frutales; el adulto pasa el invierno escondido."
      ],
      "info": [
        "Lepidóptero de la familia Nymphalidae, mariposa diurna de tamaño medio.",
        "Alas de 53-75 mm, anaranjadas con manchas negras y borde oscuro con puntos azules.",
        "Sotos, bosques de ribera y frutales del sur de Europa y el norte de África.",
        "Una generación; la oruga come hojas de olmos, sauces y frutales, y el adulto hiberna.",
        "La mariposa del sauce tiene el fondo oscuro con banda clara; esta es naranja y moteada.",
        "Los adultos invernantes vuelan muy pronto, antes que casi todas las demás."
      ]
    },
    {
      "id": "polygonia-c-album",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/polygonia-c-album-2.webp"
      ],
      "nombre": "Polygonia c-album",
      "alternativas": [
        "C-blanca",
        "Mariposa de la c blanca"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Polygonia c-album",
      "pistas": [
        "Bordes de las alas recortados como una hoja rota; dorso naranja con manchas oscuras.",
        "En reposo muestra en el reverso un dibujo claro con forma de letra; cría en ortigas y sauces."
      ],
      "info": [
        "Lepidóptero de la familia Nymphalidae, de contorno irregular.",
        "Alas de 45-50 mm con bordes dentados; dorso naranja moteado y reverso de tonos pardos.",
        "Claros de bosque, setos y jardines de Europa y Asia templada.",
        "Dos generaciones; las orugas comen ortigas, sauces y olmos; los adultos hibernan.",
        "En reposo, el reverso lleva una mancha blanca en forma de ce; otras ninfálidas no la tienen.",
        "Cerrada, imita una hoja seca, con las patas escondidas bajo el cuerpo."
      ]
    },
    {
      "id": "maniola-jurtina",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/maniola-jurtina-1.webp",
        "img/maniola-jurtina-2.webp"
      ],
      "nombre": "Maniola jurtina",
      "alternativas": [
        "Lobito",
        "Mariposa lobito"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Maniola jurtina",
      "pistas": [
        "Alas pardas; la hembra lleva una mancha anaranjada con un punto negro en cada ala.",
        "Muy común en prados y bordes de camino; sus orugas comen gramíneas."
      ],
      "info": [
        "Lepidóptero de la familia Nymphalidae, uno de los satíridos más comunes.",
        "Alas de 40-48 mm, pardas; la hembra tiene una mancha anaranjada con un ocelo por ala.",
        "Prados, bordes de camino y claros de toda Europa y el norte de África.",
        "Una generación; las orugas comen gramíneas y los adultos vuelan de mayo a septiembre.",
        "El macho es más oscuro y sin mancha anaranjada; otras pardas no llevan ese ocelo.",
        "Es la mariposa más abundante en muchos prados europeos; vuela baja, entre la hierba."
      ]
    },
    {
      "id": "polistes-gallicus",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/polistes-gallicus-1.webp",
        "img/polistes-gallicus-2.webp"
      ],
      "nombre": "Polistes gallicus",
      "alternativas": [
        "Avispa papelera",
        "Avispa de papel"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Hymenoptera",
      "cientifico": "Polistes gallicus",
      "pistas": [
        "Cuerpo alargado amarillo y negro, con cintura muy estrecha y patas largas colgando al volar.",
        "Construye un panal de celdas al descubierto, sin envoltura, bajo aleros y piedras."
      ],
      "info": [
        "Himenóptero de la familia Vespidae, una avispa de papel.",
        "Cuerpo alargado de 13-16 mm, amarillo y negro, con cintura muy fina y patas largas.",
        "Ambientes mediterráneos: muros, tejados, setos y jardines; común en España.",
        "La reina funda la colonia en primavera; el panal son celdas al aire, sin envoltura.",
        "Otras avispas de papel son más robustas; esta es esbelta y con el tórax estrecho.",
        "No es agresiva si no se toca el nido; come néctar y también orugas."
      ]
    },
    {
      "id": "propylea-quatuordecimpunctata",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/propylea-quatuordecimpunctata-1.webp",
        "img/propylea-quatuordecimpunctata-2.webp"
      ],
      "nombre": "Propylea quatuordecimpunctata",
      "alternativas": [
        "Mariquita de catorce puntos",
        "Mariquita amarilla"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Coleoptera",
      "cientifico": "Propylea quatuordecimpunctata",
      "pistas": [
        "Élitros de color crema con manchas negras cuadradas que a veces se juntan formando un damero.",
        "Mide menos de medio centímetro; caza pulgones en herbazales y cultivos."
      ],
      "info": [
        "Coleóptero de la familia Coccinellidae, una mariquita.",
        "De 3,5 a 4,5 mm; élitros amarillos o crema con manchas negras cuadradas y angulosas.",
        "Herbazales, cultivos, huertos y jardines de Europa, Asia y el norte de África.",
        "Adultos y larvas cazan pulgones; pasa el invierno entre la hojarasca.",
        "Otras mariquitas son rojas y de puntos redondos; esta es amarilla y con manchas cuadradas.",
        "Es un gran aliado del agricultor: una larva devora cientos de pulgones."
      ]
    },
    {
      "id": "carabus-violaceus",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/carabus-violaceus-1.webp"
      ],
      "nombre": "Carabus violaceus",
      "alternativas": [
        "Carábido violáceo",
        "Escarabajo violáceo"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Coleoptera",
      "cientifico": "Carabus violaceus",
      "pistas": [
        "Coleóptero grande, negro con rebordes morados metálicos y élitros estriados.",
        "No vuela: caza de noche sobre el suelo en bosques húmedos."
      ],
      "info": [
        "Coleóptero de la familia Carabidae, escarabajo de suelo.",
        "De 25 a 35 mm, negro con rebordes violáceos metálicos y élitros con estrías.",
        "Bosques húmedos, prados y setos de gran parte de Europa.",
        "Caza de noche insectos y caracoles; muchas poblaciones no vuelan por falta de alas.",
        "Otros carábidos son más pequeños y sin brillo morado; este es grande y lento.",
        "Es un buen indicador de bosques poco alterados."
      ]
    },
    {
      "id": "cicindela-hybrida",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/cicindela-hybrida-1.webp",
        "img/cicindela-hybrida-2.webp"
      ],
      "nombre": "Cicindela hybrida",
      "alternativas": [
        "Escarabajo tigre",
        "Cicindela híbrida"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Coleoptera",
      "cientifico": "Cicindela hybrida",
      "pistas": [
        "Pequeño cazador de patas largas, con élitros cobrizos y anchas bandas blancas.",
        "Corre por arenas y caminos secos y levanta el vuelo con un zumbido."
      ],
      "info": [
        "Coleóptero de la familia Carabidae, un escarabajo tigre.",
        "De 12 a 16 mm, élitros cobrizos o verdosos con anchas bandas blancas.",
        "Arenas, dunas y caminos secos de Europa y Asia.",
        "Corre rápido y vuela al acercarse; caza otros insectos con grandes mandíbulas.",
        "El escarabajo tigre de las zonas húmedas tiene dibujo parecido; este prefiere la arena.",
        "Sus larvas esperan enterradas en un agujero, con las mandíbulas abiertas."
      ]
    },
    {
      "id": "satyrus-ferula",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/satyrus-ferula-1.webp",
        "img/satyrus-ferula-2.webp"
      ],
      "nombre": "Satyrus ferula",
      "alternativas": [
        "Satírido grande"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Satyrus ferula",
      "pistas": [
        "Ala parda muy oscura; la hembra muestra una ancha franja clara y dos ocelos.",
        "Vuela en laderas secas y pedregales de montaña durante el verano."
      ],
      "info": [
        "Lepidóptero de la familia Nymphalidae, un satírido grande.",
        "Alas de 55-65 mm, pardas muy oscuras; la hembra con franja clara y dos ocelos.",
        "Laderas secas, pedregales y claros de montaña del sur de Europa.",
        "Una generación; las orugas comen gramíneas y los adultos vuelan en verano.",
        "Otras pardas son más pequeñas y sin franja clara; esta destaca por su tamaño.",
        "Vuela con planeos amplios y suele posarse en el suelo y en cardos."
      ]
    },
    {
      "id": "mustela-erminea",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/mustela-erminea-1.webp",
        "img/mustela-erminea-2.webp"
      ],
      "nombre": "Mustela erminea",
      "alternativas": [
        "Armiño"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Carnivora",
      "cientifico": "Mustela erminea",
      "pistas": [
        "Carnívoro pequeño y alargado, pardo arriba y blanco abajo, con la punta de la cola negra.",
        "Caza ratones y topillos entre rocas y matorrales; en invierno puede blanquear."
      ],
      "info": [
        "Mamífero carnívoro de la familia Mustelidae.",
        "Cuerpo alargado y delgado de 17-32 cm; pelo pardo arriba y blanco abajo, cola corta con punta negra.",
        "Bosques, prados y roquedos de Eurasia y Norteamérica; en España, en la Cordillera Cantábrica y los Pirineos.",
        "Caza ratones, topillos y aves; activo de día y de noche; una camada al año.",
        "La comadreja es menor y no tiene la punta de la cola negra; en el norte el pelaje invernal es blanco.",
        "Su piel blanca de invierno se usó en la indumentaria real; no está amenazado."
      ]
    },
    {
      "id": "otaria-flavescens",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/otaria-flavescens-1.webp",
        "img/otaria-flavescens-3.webp"
      ],
      "nombre": "Otaria flavescens",
      "alternativas": [
        "Otaria byronia",
        "Lobo marino sudamericano"
      ],
      "prioridad": "B",
      "comunidades": [
        "Asturias"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Carnivora",
      "cientifico": "Otaria flavescens",
      "pistas": [
        "Macho enorme con melena y cuello grueso; las hembras son bastante menores.",
        "Se reproduce en colonias sobre playas y rocas del extremo austral del continente americano."
      ],
      "info": [
        "Mamífero carnívoro de la familia Otariidae, los fócidos con orejas.",
        "Macho de hasta 2,7 m y 350 kg, con melena y frente abultada; hembra menor y más clara.",
        "Costas de Sudamérica, del Perú a Brasil y las Malvinas; forma colonias en playas y rocas.",
        "Come peces, calamares y crustáceos; el macho defiende un grupo de hembras.",
        "El león marino de California es más pequeño y de hocico puntiagudo; el elefante marino no tiene orejas.",
        "Fue muy explotado por su piel y su grasa; hoy está protegido en la mayoría de países."
      ]
    },
    {
      "id": "lemur-catta",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/lemur-catta-1.webp",
        "img/lemur-catta-2.webp",
        "img/lemur-catta-3.webp"
      ],
      "nombre": "Lemur catta",
      "alternativas": [
        "Lémur de cola anillada"
      ],
      "prioridad": "B",
      "comunidades": [
        "Asturias"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Primates",
      "cientifico": "Lemur catta",
      "pistas": [
        "Primate gris con antifaz oscuro y una larga extremidad trasera a rayas blancas y negras.",
        "Vive en grupos en el sur de Madagascar y se asolea sentado con las patas abiertas."
      ],
      "info": [
        "Mamífero primate de la familia Lemuridae.",
        "Cuerpo de 39-46 cm y cola de 56-63 cm con 13 a 15 anillos blancos y negros; cara blanca con antifaz.",
        "Matorrales secos y bosques de galería del sur de Madagascar.",
        "Come frutos, hojas y flores; vive en grupos de hasta 25 individuos dominados por hembras.",
        "Los demás lémures no tienen la cola anillada; el lémur rufo es rojizo.",
        "Está en peligro por la pérdida de hábitat y la caza; es el lémur más conocido."
      ]
    },
    {
      "id": "klebsiella-pneumoniae",
      "tipo": "histologia",
      "categoria": "Microorganismos",
      "imagenes": [
        "img/klebsiella-pneumoniae-2.webp"
      ],
      "nombre": "Klebsiella pneumoniae",
      "alternativas": [
        "K. pneumoniae",
        "Bacilo de Friedländer"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Bacteria",
      "grupo": "Bacterias",
      "orden": "Enterobacterales",
      "cientifico": "Klebsiella pneumoniae",
      "pistas": [
        "Bastón inmóvil rodeado de una envoltura pegajosa; en placa forma gotas brillantes y mucosas.",
        "Crece en hospitales y causa infecciones respiratorias; fermenta la lactosa en agar MacConkey."
      ],
      "info": [
        "Bacteria Gram negativa con forma de bacilo, familia Enterobacteriaceae (orden Enterobacterales).",
        "Cultivo en placa de agar MacConkey; vista macroscópica, sin aumento.",
        "Colonias grandes, brillantes y mucosas, rosadas por fermentar la lactosa.",
        "Escherichia coli es móvil y sus colonias no son tan mucosas; Salmonella no fermenta la lactosa.",
        "La envoltura dificulta la fagocitosis; causa neumonía e infecciones hospitalarias.",
        "Comensal del intestino humano; en hospitales pasa por manos y material sanitario."
      ]
    },
    {
      "id": "yersinia-enterocolitica",
      "tipo": "histologia",
      "categoria": "Microorganismos",
      "imagenes": [
        "img/yersinia-enterocolitica-1.webp"
      ],
      "nombre": "Yersinia enterocolitica",
      "alternativas": [
        "Y. enterocolitica"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Bacteria",
      "grupo": "Bacterias",
      "orden": "Enterobacterales",
      "cientifico": "Yersinia enterocolitica",
      "pistas": [
        "Bacilo que crece en frío: colonias pequeñas en placa y diarrea con fiebre días después de comer.",
        "Se transmite por carne de cerdo y agua sin tratar; en agar sangre forma colonias grises."
      ],
      "info": [
        "Bacteria Gram negativa con forma de bacilo, familia Yersiniaceae (orden Enterobacterales).",
        "Cultivo en agar sangre y en agar Hektoen; vista macroscópica de la placa, sin aumento.",
        "Colonias pequeñas, grises o incoloras, que pueden crecer incluso a 4 °C.",
        "Las otras yersinias se separan por pruebas bioquímicas; Y. pestis y Y. pseudotuberculosis causan otros cuadros.",
        "Produce enterocolitis con diarrea y fiebre; a veces dolor abdominal que imita una apendicitis.",
        "En carne de cerdo, leche sin pasteurizar y agua; más frecuente en climas fríos."
      ]
    },
    {
      "id": "casiterita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/casiterita-1.webp",
        "img/casiterita-2.webp"
      ],
      "nombre": "Casiterita",
      "alternativas": [
        "Cassiterita"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "pistas": [
        "Mineral muy pesado y oscuro, de cristales brillantes que parecen prismas pequeños.",
        "De él se saca el metal con que se estañan las latas y se sueldan circuitos."
      ],
      "info": [
        "Óxido: SnO₂ (dióxido de estaño); clase de los óxidos.",
        "Cristales prismáticos o bipiramidales, negros y brillantes; también masas granudas.",
        "Dureza 6-7; densidad alta (unos 7); raya blanca o parda; brillo adamantino a metálico.",
        "El cuarzo negro no es tan pesado; la wolframita es más blanda y aparece en hojas.",
        "Se forma en filones hidrotermales y pegmatitas ligados a granitos.",
        "Única mena importante de estaño; en España, en Galicia y en Logrosán (Cáceres)."
      ]
    },
    {
      "id": "bornita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/bornita-1.webp"
      ],
      "nombre": "Bornita",
      "alternativas": [
        "Bornita iridiscente"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Sulfuro de cobre de brillo metálico que se cubre de manchas moradas y azules al aire.",
        "Se la conoce como el pavo real por los colores que saca al oxidarse."
      ],
      "info": [
        "Sulfuro: Cu5FeS4, con cobre y hierro; clase de los sulfuros.",
        "Masas granudas o cristales cúbicos poco visibles; recién partida es parda y luego se irisa.",
        "Dureza 3; densidad 5,0-5,1; raya gris oscura; brillo metálico.",
        "La calcopirita es más amarilla y no se irisa tanto; la pirita es más dura y clara.",
        "Se forma en filones hidrotermales y en yacimientos de cobre de tipo pórfido.",
        "Es mena de cobre; en España aparece en los yacimientos del suroeste peninsular."
      ]
    },
    {
      "id": "cromita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/cromita-1.webp",
        "img/cromita-2.webp"
      ],
      "nombre": "Cromita",
      "alternativas": [],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Mineral negro y muy pesado que aparece en granos dentro de rocas verdes oscuras.",
        "Da el metal que vuelve inoxidables los aceros; también se usa en refractarios."
      ],
      "info": [
        "Óxido: FeCr₂O₄; clase de los óxidos, grupo de las espinelas.",
        "Cristales octaédricos pequeños y raros; lo normal son masas granudas negras.",
        "Dureza 5,5; densidad 4,5; brillo metálico a semimetálico; raya parda; magnetismo débil.",
        "La magnetita atrae al imán y es más dura; la ilmenita tiene brillo más apagado.",
        "Cristaliza pronto en magmas básicos y ultrabásicos, sobre todo en peridotitas.",
        "Mena de cromo; en España, en las peridotitas de Málaga y en macizos ultramáficos gallegos."
      ]
    },
    {
      "id": "hemimorfita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/hemimorfita-1.webp",
        "img/hemimorfita-2.webp"
      ],
      "nombre": "Hemimorfita",
      "alternativas": [
        "Calamina"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Costras de cristales finos como agujas, blancos o azulados, sobre roca oxidada.",
        "Lleva zinc y aparece en la zona alterada de los yacimientos de ese metal."
      ],
      "info": [
        "Silicato hidratado de zinc: Zn₄Si₂O₇(OH)₂·H₂O; clase de los sorosilicatos.",
        "Cristales alargados y finos en drusas o costras; incoloros, blancos, azules o verdosos.",
        "Dureza 4,5-5; densidad 3,4; brillo vítreo; exfoliación buena; transparente a traslúcida.",
        "La calcita es más blanda y no tiene cristales tan finos; el yeso se raya con la uña.",
        "Precipita desde aguas frías en la zona de oxidación de los sulfuros de zinc.",
        "Mena secundaria de zinc y pieza de colección; en las minas de zinc de Cantabria y Murcia."
      ]
    },
    {
      "id": "molibdenita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/molibdenita-1.webp",
        "img/molibdenita-2.webp"
      ],
      "nombre": "Molibdenita",
      "alternativas": [
        "Molybdenita"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Escamas metálicas grises que se separan como hojas de un libro y manchan los dedos.",
        "De ella se saca un metal que endurece los aceros y un lubricante sólido que aguanta el calor."
      ],
      "info": [
        "Sulfuro: MoS₂; clase de los sulfuros.",
        "Hojas y escamas flexibles, gris-plateadas, con exfoliación perfecta; sin cristales vistosos.",
        "Dureza 1-1,5 (se raya con la uña); densidad 4,8; brillo metálico; raya gris verdosa.",
        "El grafito es negro y deja raya gris; la galena es más dura y tiene exfoliación cúbica.",
        "Se forma en filones de alta temperatura y en pegmatitas, con wolframita y casiterita.",
        "Mena de molibdeno; apenas se explota en España y abunda en China y Estados Unidos."
      ]
    },
    {
      "id": "covellina",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/covellina-2.webp",
        "img/covellina-3.webp"
      ],
      "nombre": "Covellina",
      "alternativas": [
        "Covelina",
        "Covellita"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Costras de color azul oscuro con brillo metálico, como untadas de tinta.",
        "Lleva cobre y aparece en la zona alterada de las minas de ese metal."
      ],
      "info": [
        "Sulfuro: CuS; clase de los sulfuros.",
        "Cristales hexagonales tabulares, raros; lo normal son masas y costras de azul índigo.",
        "Dureza 1,5-2; densidad 4,6-4,8; brillo submetálico; raya gris oscura; exfoliación basal perfecta.",
        "La azurita es azul pero no metálica y efervesce con ácido; la calcosina es gris oscura.",
        "Se forma al alterarse otros sulfuros de cobre en la zona de enriquecimiento.",
        "Mena secundaria de cobre; aparece en yacimientos como Riotinto (Huelva)."
      ]
    },
    {
      "id": "mytilus-galloprovincialis",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/mytilus-galloprovincialis-1.webp"
      ],
      "nombre": "Mytilus galloprovincialis",
      "alternativas": [
        "Mejillón mediterráneo",
        "Mejillón"
      ],
      "prioridad": "C",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Mytilida",
      "cientifico": "Mytilus galloprovincialis",
      "pistas": [
        "Concha alargada y azulada, fijada en racimos a las rocas por hilos resistentes.",
        "Se cultiva en bateas y vive en la orilla, resistiendo horas al aire."
      ],
      "info": [
        "Bivalvo de la familia Mytilidae, el mejillón mediterráneo.",
        "Concha alargada de hasta 10 cm, azul negruzca, con líneas de crecimiento.",
        "Rocas de la orilla y bateas del Mediterráneo y del Atlántico ibérico.",
        "Se fija con el biso y filtra el agua; crece rápido en aguas ricas en plancton.",
        "El mejillón atlántico es muy parecido; este tiene el umbo más puntiagudo y aguas más cálidas.",
        "Es uno de los cultivos marinos más importantes de Galicia."
      ]
    },
    {
      "id": "lithophaga-lithophaga",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/lithophaga-lithophaga-1.webp",
        "img/lithophaga-lithophaga-2.webp"
      ],
      "nombre": "Lithophaga lithophaga",
      "alternativas": [
        "Dátil de mar",
        "Mejillón de roca"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Mytilida",
      "cientifico": "Lithophaga lithophaga",
      "pistas": [
        "Cuerpo alargado como un dedo, dentro de un agujero que él mismo cava en la caliza.",
        "Sus perforaciones destruyen la roca de la costa; extraerlo está prohibido."
      ],
      "info": [
        "Bivalvo de la familia Mytilidae, el dátil de mar.",
        "Concha cilíndrica y alargada de hasta 8 cm, de color pardo.",
        "Rocas calizas del Mediterráneo y del Atlántico oriental.",
        "Perfora la roca con la concha y segrega sustancias que disuelven la caliza; filtra el agua.",
        "Los demás mejillones viven sobre la roca; este vive dentro de un agujero propio.",
        "Su extracción está prohibida: destruye la roca y tarda décadas en recuperarse."
      ]
    },
    {
      "id": "spondylus-gaederopus",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/spondylus-gaederopus-1.webp"
      ],
      "nombre": "Spondylus gaederopus",
      "alternativas": [
        "Ostra espinosa",
        "Ostra brava"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Pectinida",
      "cientifico": "Spondylus gaederopus",
      "pistas": [
        "Valvas gruesas y desiguales, cubiertas de espinas y a menudo con algas.",
        "Vive fijada a rocas y paredes del fondo; una valva queda pegada al sustrato."
      ],
      "info": [
        "Bivalvo de la familia Spondylidae, la ostra espinosa.",
        "Valvas gruesas de hasta 10 cm, con espinas y a menudo cubiertas de algas.",
        "Fondos rocosos someros del Mediterráneo y del Atlántico oriental.",
        "Se fija por una valva al sustrato; filtra el agua y se alimenta de plancton.",
        "La ostra común es lisa y de valvas finas; esta es gruesa y erizada.",
        "Sus espinas sirven de defensa y de anclaje frente al oleaje."
      ]
    },
    {
      "id": "mimachlamys-varia",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/mimachlamys-varia-1.webp",
        "img/mimachlamys-varia-2.webp"
      ],
      "nombre": "Mimachlamys varia",
      "alternativas": [
        "Chlamys varia",
        "Vieira varia",
        "Vieira pequeña"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Pectinida",
      "cientifico": "Mimachlamys varia",
      "pistas": [
        "Concha con costillas radiales y colores muy distintos; nada abriendo y cerrando las valvas.",
        "Vive entre algas y rocas del fondo; sus valvas aparecen a menudo en la orilla."
      ],
      "info": [
        "Bivalvo de la familia Pectinidae; antes se llamaba Chlamys varia.",
        "Concha de 3-6 cm con costillas radiales y colores del blanco al púrpura.",
        "Fondos de algas y rocas del Atlántico y del Mediterráneo.",
        "Nada abriendo y cerrando las valvas; se fija con hilos al sustrato.",
        "La vieira común es mayor y con una orejeta más larga; esta es pequeña y multicolor.",
        "Sus conchas vacías aparecen a menudo en la orilla y en los restos de dragado."
      ]
    },
    {
      "id": "macomangulus-tenuis",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/macomangulus-tenuis-2.webp"
      ],
      "nombre": "Macomangulus tenuis",
      "alternativas": [
        "Tellina tenuis",
        "Tellina fina"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Cardiida",
      "cientifico": "Macomangulus tenuis",
      "pistas": [
        "Concha ovalada, delgada y brillante, con tonos rosados o amarillentos.",
        "Vive enterrada en la arena de playas tranquilas; dos sifones llegan a la superficie."
      ],
      "info": [
        "Bivalvo de la familia Tellinidae; antes se llamaba Tellina tenuis.",
        "Concha ovalada de 2-3 cm, fina, brillante y de tonos rosados o amarillentos.",
        "Arena de playas tranquilas del Atlántico europeo y del Mediterráneo.",
        "Vive enterrada y saca dos sifones a la superficie para filtrar agua y sedimento.",
        "Otras tellinas son más grandes y con estrías marcadas; esta es lisa y pequeña.",
        "Su concha ligera se acumula en las playas donde rompen las olas."
      ]
    },
    {
      "id": "donax-semistriatus",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/donax-semistriatus-1.webp"
      ],
      "nombre": "Donax semistriatus",
      "alternativas": [
        "Coquina",
        "Donax"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Venerida",
      "cientifico": "Donax semistriatus",
      "pistas": [
        "Concha pequeña, triangular y alargada, con finas estrías y colores claros.",
        "Vive en la arena de la orilla y se entierra rápido cuando llega una ola."
      ],
      "info": [
        "Bivalvo de la familia Donacidae, una coquina.",
        "Concha pequeña de 2-3 cm, triangular y alargada, con estrías finas.",
        "Arenas de la orilla del Mediterráneo y del Atlántico templado.",
        "Se entierra rápidamente cuando baja una ola y se alimenta filtrando el agua.",
        "La coquina común tiene el borde más liso; esta muestra estrías finas.",
        "Soporta el vaivén de las olas gracias a su pie musculoso y su concha afilada."
      ]
    },
    {
      "id": "chthamalus-stellatus",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/chthamalus-stellatus-1.webp",
        "img/chthamalus-stellatus-2.webp"
      ],
      "nombre": "Chthamalus stellatus",
      "alternativas": [
        "Bellota de mar",
        "Chthamalus stellatus"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Crustacea",
      "orden": "Sessilia",
      "cientifico": "Chthamalus stellatus",
      "pistas": [
        "Pequeñas placas grises en forma de volcán, pegadas en racimos a la roca de la orilla.",
        "Vive en la franja alta de la costa, donde pasa horas fuera del agua."
      ],
      "info": [
        "Crustáceo cirrípedo de la familia Chthamalidae, un percebe sin pedúnculo.",
        "Placas grises de 5-8 mm en forma de volcán, agrupadas en racimos.",
        "Franja alta de la costa rocosa atlántica y mediterránea.",
        "Filtra el agua con las patas cuando la marea lo cubre y cierra las placas al bajar.",
        "Balanus es mayor y de placas más lisas; este es pequeño y de color gris ceniza.",
        "Aguanta horas de sol y desecación; marca el nivel superior de la orilla."
      ]
    },
    {
      "id": "galathea-strigosa",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/galathea-strigosa-1.webp"
      ],
      "nombre": "Galathea strigosa",
      "alternativas": [
        "Galatea",
        "Langostino de roca"
      ],
      "prioridad": "C",
      "comunidades": [
        "Galicia",
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Malacostraca",
      "orden": "Decapoda",
      "cientifico": "Galathea strigosa",
      "pistas": [
        "Crustáceo rojo anaranjado con bandas azules, patas largas y quelípedos espinosos.",
        "Se esconde en grietas y bajo piedras; acorralado, escapa nadando hacia atrás."
      ],
      "info": [
        "Crustáceo decápodo de la familia Galatheidae, un langostino de roca.",
        "Mide hasta unos 10 cm de longitud; cuerpo rojo anaranjado con bandas azules y pinzas largas.",
        "Fondos rocosos y grietas del Atlántico oriental y del Mediterráneo.",
        "De hábitos nocturnos; se esconde de día y sale a buscar carroña y pequeños animales.",
        "Otros langostinos de roca no muestran bandas azules tan marcadas.",
        "Si se siente acorralado, huye nadando hacia atrás con el abdomen."
      ]
    },
    {
      "id": "carcinus-aestuarii",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/carcinus-aestuarii-1.webp"
      ],
      "nombre": "Carcinus aestuarii",
      "alternativas": [
        "Cangrejo verde",
        "Cangrejo mediterráneo"
      ],
      "prioridad": "C",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Malacostraca",
      "orden": "Decapoda",
      "cientifico": "Carcinus aestuarii",
      "pistas": [
        "Caparazón ancho y aplanado, pardo verdoso, con dientes en el borde anterior.",
        "Vive en lagunas y estuarios; resiste grandes cambios de salinidad."
      ],
      "info": [
        "Crustáceo decápodo de la familia Carcinidae, un cangrejo costero.",
        "Caparazón ancho de 6-8 cm, pardo verdoso, con cinco dientes a cada lado.",
        "Lagunas, estuarios y costas del Mediterráneo y del Atlántico oriental.",
        "Se mueve por el fondo y nada poco; come moluscos, gusanos y carroña.",
        "El cangrejo verde atlántico es casi idéntico; este tiene el borde frontal más liso.",
        "Soporta grandes cambios de salinidad, por eso coloniza lagunas y desembocaduras."
      ]
    },
    {
      "id": "zygiella-x-notata",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/zygiella-x-notata-2.webp"
      ],
      "nombre": "Zygiella x-notata",
      "alternativas": [
        "Araña de sector faltante",
        "Araña tejedora"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Arachnida",
      "orden": "Araneae",
      "cientifico": "Zygiella x-notata",
      "pistas": [
        "Teje una red circular a la que le falta un trozo, con un hilo que llega a su escondite.",
        "Muy común en ventanas, barandillas y muros; de día descansa en una grieta."
      ],
      "info": [
        "Arácnido de la familia Araneidae, una araña tejedora orbicular.",
        "Hembra de 6-7 mm, parda clara con un dibujo oscuro en el abdomen.",
        "Ventanas, barandillas, muros y setos; muy común en pueblos y ciudades.",
        "Teje una red circular con un sector sin espiral y un hilo de señal hasta su refugio.",
        "Araneus diadematus hace la red completa y tiene una cruz blanca; esta deja el hueco.",
        "Vive a menudo en las casas y espera inmóvil la llegada de presas."
      ]
    },
    {
      "id": "physalia-physalis",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/physalia-physalis-1.webp",
        "img/physalia-physalis-2.webp"
      ],
      "nombre": "Physalia physalis",
      "alternativas": [
        "Fragata portuguesa",
        "Carabela portuguesa"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Cnidaria",
      "orden": "Siphonophorae",
      "cientifico": "Physalia physalis",
      "pistas": [
        "Flota como una vejiga azul con cresta; de ella cuelgan tentáculos larguísimos.",
        "No es una medusa sino una colonia; su picadura es muy dolorosa."
      ],
      "info": [
        "Cnidario de la familia Physaliidae; en realidad es una colonia de pólipos, no una medusa.",
        "Flotador azul de hasta 30 cm con cresta, y tentáculos que pueden medir decenas de metros.",
        "Aguas cálidas del Atlántico, el Mediterráneo y el Índico; llega a la costa con el viento.",
        "Cada pólipo cumple una función: flotar, capturar, digerir o reproducirse.",
        "Las medusas tienen campana y tentáculos bajo ella; esta flota en la superficie.",
        "Su picadura es muy dolorosa y puede ser peligrosa; no hay que tocarla en la playa."
      ]
    },
    {
      "id": "ophiothrix-fragilis",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/ophiothrix-fragilis-2.webp"
      ],
      "nombre": "Ophiothrix fragilis",
      "alternativas": [
        "Ofura",
        "Estrella quebradiza"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia",
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Echinodermata",
      "orden": "Ophiurida",
      "cientifico": "Ophiothrix fragilis",
      "pistas": [
        "Cinco brazos finos y espinosos que se mueven rápido y se rompen con facilidad.",
        "Se agrupa en miles de individuos sobre rocas y mejillones; filtra el agua para comer."
      ],
      "info": [
        "Equinodermo de la familia Ophiotrichidae, una ofura.",
        "Disco central de 1-2 cm y cinco brazos espinosos y flexibles de hasta 10 cm.",
        "Rocas, mejillones y algas del Atlántico y del Mediterráneo, a poca profundidad.",
        "Se desplaza reptando con los brazos; se alimenta filtrando partículas del agua.",
        "Las estrellas de mar tienen brazos gruesos y rígidos; los de esta son finos y frágiles.",
        "Forma agrupaciones enormes, de miles de individuos, sobre los fondos."
      ]
    },
    {
      "id": "sipunculus-nudus",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/sipunculus-nudus-1.webp",
        "img/sipunculus-nudus-2.webp"
      ],
      "nombre": "Sipunculus nudus",
      "alternativas": [
        "Gusano cacahuete",
        "Sipuncúlido"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Sipuncula",
      "orden": "Sipunculida",
      "cientifico": "Sipunculus nudus",
      "pistas": [
        "Cuerpo cilíndrico y carnoso, sin anillos, con la boca rodeada de tentáculos.",
        "Vive enterrado en arena y fango; se recoge como cebo de pesca."
      ],
      "info": [
        "Gusano del filo Sipuncula, de cuerpo no segmentado.",
        "Cuerpo cilíndrico y carnoso de 10-20 cm, rosado, con la boca rodeada de tentáculos.",
        "Arena y fango de fondos someros del Atlántico y del Mediterráneo.",
        "Vive enterrado en galerías; extiende los tentáculos para capturar materia orgánica.",
        "Las lombrices de tierra tienen anillos; este es liso y con la boca tentaculada.",
        "Se usa como cebo de pesca y se estudia por su sistema nervioso sencillo."
      ]
    },
    {
      "id": "marthasterias-glacialis",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/marthasterias-glacialis-1.webp",
        "img/marthasterias-glacialis-2.webp"
      ],
      "nombre": "Marthasterias glacialis",
      "alternativas": [
        "Estrella espinosa",
        "Estrella de mar grande"
      ],
      "prioridad": "C",
      "comunidades": [
        "Galicia",
        "Cantabria"
      ],
      "reino": "Animalia",
      "grupo": "Echinodermata",
      "orden": "Forcipulatida",
      "cientifico": "Marthasterias glacialis",
      "pistas": [
        "Cinco brazos largos cubiertos de espinas; puede alcanzar el tamaño de un plato.",
        "Es depredadora de bivalvos y erizos; vive en fondos rocosos y praderas marinas."
      ],
      "info": [
        "Equinodermo de la familia Asteriidae, una estrella de mar grande.",
        "Cinco brazos largos con espinas; puede medir de 30 a 60 cm de diámetro.",
        "Fondos rocosos y praderas marinas del Atlántico oriental y el Mediterráneo.",
        "Depreda bivalvos y erizos; saca el estómago para digerir la presa.",
        "Otras estrellas son más pequeñas y con menos espinas; esta destaca por su tamaño.",
        "Puede regenerar los brazos perdidos."
      ]
    },
    {
      "id": "taurulus-bubalis",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/taurulus-bubalis-2.webp"
      ],
      "nombre": "Taurulus bubalis",
      "alternativas": [
        "Escórpano",
        "Cavilat",
        "Cottus bubalis"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Scorpaeniformes",
      "cientifico": "Taurulus bubalis",
      "pistas": [
        "Pez rechoncho de cabeza grande y espinosa, con cirros y aletas pectorales muy amplias.",
        "Aguanta fuera del agua en charcos de marea si mantiene húmedas las branquias."
      ],
      "info": [
        "Pez escorpeniforme de la familia Cottidae; antes se llamaba Cottus bubalis.",
        "Cabeza grande con espinas y cirros, cuerpo rechoncho y color variable; aletas pectorales muy amplias.",
        "Charcos de marea y fondos someros rocosos del Atlántico nordeste y el Mediterráneo, hasta unos 30 m.",
        "Depredador de pequeños crustáceos y peces; permanece quieto y camuflado entre algas; desova en invierno y primavera.",
        "Los escórpanos del género Scorpaena tienen espinas venenosas y el cuerpo más alto; esta especie no es venenosa.",
        "Soporta bien la bajamar y puede respirar fuera del agua mientras las branquias sigan húmedas."
      ]
    },
    {
      "id": "raniceps-raninus",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/raniceps-raninus-1.webp"
      ],
      "nombre": "Raniceps raninus",
      "alternativas": [
        "Raniceps",
        "Pez rana"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Gadiformes",
      "cientifico": "Raniceps raninus",
      "pistas": [
        "Pez de cabeza ancha y redondeada, pardo oscuro y de piel lisa.",
        "Solitario y poco activo, vive entre piedras y algas de fondos someros."
      ],
      "info": [
        "Pez gadiforme de la familia Gadidae; es la única especie de su género.",
        "Cabeza ancha y redondeada, cuerpo alargado y pardo oscuro, piel lisa; dos dorsales y una anal larga.",
        "Atlántico nordeste, de Noruega a Portugal, y Mediterráneo occidental; fondos rocosos y de algas de 5 a 100 m.",
        "De hábitos solitarios y crepusculares; come crustáceos, gusanos y peces pequeños.",
        "Los demás gádidos tienen la cabeza puntiaguda y barbillón; esta especie no tiene barbillas.",
        "Se pesca de forma accidental y no tiene interés comercial."
      ]
    },
    {
      "id": "gaidropsarus-vulgaris",
      "tipo": "animal",
      "categoria": "Peces",
      "imagenes": [
        "img/gaidropsarus-vulgaris-1.webp"
      ],
      "nombre": "Gaidropsarus vulgaris",
      "alternativas": [
        "Bertorella",
        "Barbada"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Actinopterygii",
      "orden": "Gadiformes",
      "cientifico": "Gaidropsarus vulgaris",
      "pistas": [
        "Pez alargado y pardo rojizo con tres barbillas bajo la mandíbula.",
        "Vive entre rocas y algas del fondo, en aguas frías del Atlántico."
      ],
      "info": [
        "Pez gadiforme de la familia Lotidae, con tres barbillas táctiles.",
        "Cuerpo alargado y comprimido, pardo rojizo con manchas; dorsales y anal largas y bajas.",
        "Atlántico nordeste y Mediterráneo occidental; entre rocas y algas, en charcas y fondos someros.",
        "Depredador de crustáceos y peces pequeños; desova en invierno.",
        "Su pariente de cinco barbillas es mayor y tiene dos más bajo la mandíbula.",
        "Se vende fresco en mercados del norte; se pesca con nasas y redes."
      ]
    },
    {
      "id": "bromus-sterilis",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/bromus-sterilis-1.webp",
        "img/bromus-sterilis-2.webp"
      ],
      "nombre": "Bromus sterilis",
      "alternativas": [
        "Bromo estéril",
        "Espiguilla",
        "Anisantha sterilis"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Poaceae",
      "cientifico": "Bromus sterilis",
      "pistas": [
        "Gramínea anual de panícula muy abierta, con las espigas colgando de aristas largas y finas.",
        "Sale en cunetas y cultivos abandonados; sus granos colgantes se secan a finales de primavera."
      ],
      "info": [
        "Poáceas (Gramineae), la familia de los cereales y de las gramíneas de prado.",
        "Anual de tallos erectos; panícula muy abierta con espiguillas colgantes de aristas largas; hojas con lígula membranosa.",
        "Ruderal: bordes de camino, cunetas, cultivos abandonados y escombreras; Europa y Asia occidental; común en casi toda la Península.",
        "Hierba anual de invierno: germina en otoño, florece de abril a junio y muere después de granar.",
        "Bromus diandrus y B. madritensis tienen panículas más compactas y erguidas; también se llama Anisantha sterilis.",
        "Mala hierba de cultivos y bordes de camino; forraje pobre y de baja calidad."
      ]
    },
    {
      "id": "narcissus-dubius",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/narcissus-dubius-1.webp",
        "img/narcissus-dubius-2.webp"
      ],
      "nombre": "Narcissus dubius",
      "alternativas": [
        "Narciso dudoso"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Amaryllidaceae",
      "cientifico": "Narcissus dubius",
      "pistas": [
        "Bulbosa de flor blanca solitaria, con copa amarilla y hojas acanaladas, en matorral seco.",
        "Florece muy temprano, entre febrero y abril, en suelos calizos del este peninsular."
      ],
      "info": [
        "Amarilidáceas (Amaryllidaceae), la familia de los narcisos y de los ajos.",
        "Bulbosa con hojas lineales acanaladas; flor solitaria blanca con corona amarilla y una bráctea membranosa en la base.",
        "Matorrales y roquedos calizos secos del este y sureste peninsular (Cataluña, Comunidad Valenciana, Murcia y Andalucía oriental) y sur de Francia.",
        "Bulbosa perenne; florece de febrero a abril, antes de que la sequía del verano deje el suelo desnudo.",
        "N. pseudonarcissus tiene una trompeta grande y amarilla; N. cantabricus, flores blancas colgantes.",
        "Tóxica por sus alcaloides; se cultiva como ornamental y está protegida en algunas comunidades."
      ]
    },
    {
      "id": "saccorhiza-polyschides",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/saccorhiza-polyschides-1.webp",
        "img/saccorhiza-polyschides-2.webp"
      ],
      "nombre": "Saccorhiza polyschides",
      "alternativas": [
        "Alga golfo",
        "Saccorhiza"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia",
        "Cantabria"
      ],
      "reino": "Plantae",
      "grupo": "Algas pardas",
      "orden": "Phyllariaceae",
      "cientifico": "Saccorhiza polyschides",
      "pistas": [
        "Lámina dividida en tiras y estipe retorcido que acaba en un bulto esponjoso y hueco.",
        "Aparece arrojada en la playa tras los temporales; su base bulbosa no la tiene ninguna otra parda."
      ],
      "info": [
        "Feofíceas (algas pardas), familia Phyllariaceae.",
        "Lámina ancha y dividida en tiras, parda; estipe comprimido y retorcido que termina en un bulbo esponjoso (hapterio).",
        "Infralitoral muy batido del Atlántico europeo; en España en Galicia y en la cornisa cantábrica.",
        "Anual: crece muy deprisa en primavera, alcanza varios metros y desaparece en invierno.",
        "Las laminarias no tienen bulbo y su estipe es rígido; el estipe retorcido y el bulbo son propios de esta alga.",
        "Se usaba como abono y para extraer alginatos."
      ]
    },
    {
      "id": "undaria-pinnatifida",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/undaria-pinnatifida-1.webp",
        "img/undaria-pinnatifida-2.webp"
      ],
      "nombre": "Undaria pinnatifida",
      "alternativas": [
        "Wakame"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia",
        "Cantabria"
      ],
      "reino": "Plantae",
      "grupo": "Algas pardas",
      "orden": "Alariaceae",
      "cientifico": "Undaria pinnatifida",
      "pistas": [
        "Lámina con una nervadura central de la que salen lóbulos a los lados, como una hoja de helecho.",
        "Originaria de Asia, invade puertos y escolleras; se come como verdura marina y crece en invierno."
      ],
      "info": [
        "Feofíceas (algas pardas), familia Alariaceae.",
        "Lámina con nervio central marcado y dividida en pinnas; en la base del estipe lleva una lámina fértil con pliegues.",
        "Nativa de Japón; invasora en puertos y rocas del infralitoral europeo; en España en Galicia, Cantabria y el Mediterráneo.",
        "Anual, con el esporofito en invierno y primavera; muy fecunda y de crecimiento rápido.",
        "Alaria esculenta tiene pinnas más largas y nervio fino; las laminarias carecen de nervio central.",
        "Comestible muy apreciada; especie invasora que compite con las algas locales."
      ]
    },
    {
      "id": "vaccinium-myrtillus",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/vaccinium-myrtillus-1.webp",
        "img/vaccinium-myrtillus-2.webp"
      ],
      "nombre": "Vaccinium myrtillus",
      "alternativas": [
        "Arándano",
        "Mirtilo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Ericaceae",
      "cientifico": "Vaccinium myrtillus",
      "pistas": [
        "Matita de tallos verdes con bayas azul-negras cubiertas de polvo y hojas finas aserradas.",
        "Vive en brezales y bosques de suelo ácido; sus frutos se recogen a mano o con peines."
      ],
      "info": [
        "Ericáceas (Ericaceae), la familia del brezo, la gayuba y el rododendro.",
        "Matita caducifolia de tallos verdes y angulosos; hojas ovadas y aserradas; flores verdoso-rosadas globosas; bayas azul-negras con pruina.",
        "Brezales, hayedos y pinares de suelo ácido; montañas del norte y del centro (Pirineos, Cantábrica, Galicia, Sistema Central e Ibérico).",
        "Perenne con rizoma; florece en mayo y junio y las aves dispersan las semillas.",
        "V. uliginosum tiene tallos leñosos y hojas redondeadas; el arándano rojo (V. vitis-idaea) tiene hojas coriáceas y bayas rojas.",
        "Fruto comestible y muy recolectado; se usa en mermeladas y como astringente."
      ]
    },
    {
      "id": "gelidium-corneum",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/gelidium-corneum-1.webp"
      ],
      "nombre": "Gelidium corneum",
      "alternativas": [
        "Gelidio",
        "Gelidium sesquipedale"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia",
        "Cantabria"
      ],
      "reino": "Plantae",
      "grupo": "Algas rojas",
      "orden": "Gelidiaceae",
      "cientifico": "Gelidium corneum",
      "pistas": [
        "Rojiza oscura, rígida y muy ramificada, agarrada a las rocas donde rompe el oleaje.",
        "De ella se saca el gelificante que usan los laboratorios; se cosecha en Galicia y Cantabria."
      ],
      "info": [
        "Rodófitas (algas rojas), familia Gelidiaceae.",
        "Talo cartilaginoso, rojo oscuro a púrpura, con ejes cilíndricos ramificados de forma pinnada.",
        "Rocas del infralitoral batido del Atlántico y del Mediterráneo; se cosecha en Galicia y Cantabria.",
        "Perenne; vive en sitios muy batidos y se recolecta a mano o con escafandra para extraer agar.",
        "Otras algas rojas ramificadas son más blandas; Pterocladiella es muy parecida y también agarófita.",
        "Principal fuente de agar en España, gelificante de laboratorio y de cocina. Antes se llamaba Gelidium sesquipedale."
      ]
    },
    {
      "id": "ellisolandia-elongata",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/ellisolandia-elongata-1.webp",
        "img/ellisolandia-elongata-2.webp"
      ],
      "nombre": "Ellisolandia elongata",
      "alternativas": [
        "Coralina",
        "Corallina elongata"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "reino": "Plantae",
      "grupo": "Algas rojas",
      "orden": "Corallinaceae",
      "cientifico": "Ellisolandia elongata",
      "pistas": [
        "Rosada y dura como piedra, formada por piececitas articuladas dispuestas en penachos.",
        "Tapiza charcas y rocas del intermareal; al pisarla cruje porque está impregnada de cal."
      ],
      "info": [
        "Rodófitas coralinas, familia Corallinaceae.",
        "Talo calcificado y articulado, en penachos de color rosa a violáceo, con artejos cilíndricos.",
        "Charcas y rocas del intermareal batido del Mediterráneo y del Atlántico; común en todo el litoral.",
        "Alga roja que calcifica sus paredes; las articulaciones le dan flexibilidad.",
        "Corallina officinalis tiene artejos más alargados; Lithophyllum forma costras no articuladas.",
        "Fija carbonato cálcico en el intermareal y sirve de refugio a pequeños invertebrados. Antes se llamaba Corallina elongata."
      ]
    },
    {
      "id": "metacallophyllis-laciniata",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/metacallophyllis-laciniata-1.webp",
        "img/metacallophyllis-laciniata-2.webp"
      ],
      "nombre": "Metacallophyllis laciniata",
      "alternativas": [
        "Callophyllis laciniata",
        "Callofilis"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Plantae",
      "grupo": "Algas rojas",
      "orden": "Kallymeniaceae",
      "cientifico": "Metacallophyllis laciniata",
      "pistas": [
        "Roja oscura, brillante y blanda, con la lámina recortada en lóbulos anchos.",
        "Crece en paredes y extraplomos sombreados del infralitoral, donde llega poca luz."
      ],
      "info": [
        "Rodófitas, familia Kallymeniaceae.",
        "Lámina membranosa de color rojo oscuro, dividida en lóbulos o lacinias; talo blando y brillante.",
        "Fondos rocosos sombreados y charcas del infralitoral atlántico; en la Península en el norte y el oeste.",
        "Perenne; vive en ambientes con poca luz, sobre paredes y extraplomos.",
        "Otras algas rojas foliosas tienen la lámina entera o con nervios; esta se divide en lacinias.",
        "Su nombre cambió: antes se llamaba Callophyllis laciniata."
      ]
    },
    {
      "id": "quercus-ilex",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/quercus-ilex-1.webp",
        "img/quercus-ilex-2.webp"
      ],
      "nombre": "Quercus ilex",
      "alternativas": [
        "Encina",
        "Carrasca"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Fagaceae",
      "cientifico": "Quercus ilex",
      "pistas": [
        "Árbol perenne de hojas duras y pequeñas, a veces espinosas, y bellota con cúpula de escamas.",
        "Forma dehesas y bosques mediterráneos; su fruto engorda al cerdo ibérico en otoño."
      ],
      "info": [
        "Fagáceas (Fagaceae), la familia del roble, el alcornoque y el castaño.",
        "Árbol perenne de hojas coriáceas, pequeñas, con borde espinoso o entero; flores en amentos; bellota con cúpula de escamas.",
        "Bosques y dehesas de la región mediterránea; casi toda la Península y Baleares, y falta en el norte húmedo.",
        "Perenne y esclerófilo: resiste la sequía; florece en primavera y la bellota madura en otoño.",
        "El alcornoque (Q. suber) tiene corteza de corcho; el quejigo (Q. faginea) es marcescente y de hojas lobuladas.",
        "Su bellota alimenta al cerdo ibérico; la dehesa es un paisaje cultural protegido."
      ]
    },
    {
      "id": "pinus-halepensis",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/pinus-halepensis-1.webp",
        "img/pinus-halepensis-2.webp"
      ],
      "nombre": "Pinus halepensis",
      "alternativas": [
        "Pino carrasco",
        "Pino de Alepo"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Plantae",
      "grupo": "Gimnospermas",
      "orden": "Pinaceae",
      "cientifico": "Pinus halepensis",
      "pistas": [
        "Conífera de copa clara con acículas finas en parejas y piñas pequeñas de escamas salientes.",
        "Coloniza suelos calizos secos y repuebla tras los incendios en todo el litoral mediterráneo."
      ],
      "info": [
        "Pináceas (Pinaceae), coníferas.",
        "Acículas delgadas y flexibles en parejas; piñas pedunculadas de escamas con apófisis; copa irregular y clara.",
        "Litoral y montes secos mediterráneos sobre calizas; casi todo el este y el sur peninsular y Baleares.",
        "Polinización por viento en primavera; las piñas maduran a los dos años y se abren con el calor.",
        "P. pinaster tiene acículas largas y rígidas y piñas sentadas; P. pinea tiene copa en sombrilla y piñones comestibles.",
        "Se repuebla tras los incendios; su resina se explotó y su madera se usa en palés y construcción."
      ]
    },
    {
      "id": "fagus-sylvatica",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/fagus-sylvatica-1.webp",
        "img/fagus-sylvatica-2.webp"
      ],
      "nombre": "Fagus sylvatica",
      "alternativas": [
        "Haya"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Fagaceae",
      "cientifico": "Fagus sylvatica",
      "pistas": [
        "Árbol de corteza lisa y gris, hojas ovales de nervios marcados y frutos en cúpula erizada.",
        "Sus bosques buscan la humedad de las montañas; en otoño tiñe el paisaje de cobre."
      ],
      "info": [
        "Fagáceas (Fagaceae).",
        "Árbol caducifolio de corteza lisa y gris; hojas ovales con nervios marcados; fruto en hayuco, dentro de una cúpula erizada.",
        "Bosques húmedos y frescos, sobre suelos calizos o silíceos; Pirineos, Cordillera Cantábrica, Sistema Ibérico y algunos macizos catalanes.",
        "Florece en primavera, a la vez que brotan las hojas, y produce hayucos cada dos a cinco años.",
        "El castaño tiene hojas aserradas y erizo espinoso; los robles tienen hojas lobuladas.",
        "Madera muy apreciada para muebles y leña; sus hayedos son hábitat de interés comunitario."
      ]
    },
    {
      "id": "ilex-aquifolium",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/ilex-aquifolium-1.webp",
        "img/ilex-aquifolium-2.webp"
      ],
      "nombre": "Ilex aquifolium",
      "alternativas": [
        "Acebo"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Aquifoliaceae",
      "cientifico": "Ilex aquifolium",
      "pistas": [
        "Arbusto siempre verde de hojas duras con borde espinoso y frutos rojos que duran el invierno.",
        "Solo los pies hembra dan frutos; crece en bosques umbrosos del norte y de las montañas."
      ],
      "info": [
        "Aquifoliáceas (Aquifoliaceae).",
        "Arbusto o arbolito perenne; hojas coriáceas de borde ondulado y espinoso (enteras en las ramas altas); flores blancas pequeñas; fruto en drupa roja.",
        "Bosques húmedos y sombreados y setos; norte y montañas de la Península (Cantábrica, Pirineos, Galicia, Sistema Central).",
        "Dioico: hay pies macho y pies hembra, y solo estos dan frutos, que maduran en invierno.",
        "El durillo (Viburnum tinus) tiene hojas sin espinas; en el rusco (Ruscus) lo que parece hoja es un tallo.",
        "Frutos tóxicos para las personas pero alimento invernal de las aves; está protegido y es símbolo navideño."
      ]
    },
    {
      "id": "calluna-vulgaris",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/calluna-vulgaris-1.webp",
        "img/calluna-vulgaris-2.webp"
      ],
      "nombre": "Calluna vulgaris",
      "alternativas": [
        "Brezo",
        "Berezo"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Ericaceae",
      "cientifico": "Calluna vulgaris",
      "pistas": [
        "Mata baja de hojas diminutas como escamas y flores rosadas en espigas, que cubre landas ácidas.",
        "Florece al final del verano y tiñe de malva los montes; con ella se hacían escobas y camas."
      ],
      "info": [
        "Ericáceas (Ericaceae).",
        "Mata perenne de hojas escuamiformes diminutas; flores rosadas en racimos terminales; fruto en cápsula.",
        "Brezales y landas de suelo ácido, desde el nivel del mar al piso montano; norte y oeste peninsular y montañas del centro.",
        "Florece de julio a octubre; necesita suelos ácidos y pobres y tolera el pastoreo.",
        "Las especies del género Erica tienen hojas aciculares y flores distintas; ninguna tiene hojas escuamiformes.",
        "Forma los brezales atlánticos, hábitat protegido; se usa en jardinería y para escobas y camas."
      ]
    },
    {
      "id": "equisetum-arvense",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/equisetum-arvense-1.webp",
        "img/equisetum-arvense-2.webp"
      ],
      "nombre": "Equisetum arvense",
      "alternativas": [
        "Cola de caballo",
        "Equiseto"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Plantae",
      "grupo": "Pteridofitas",
      "orden": "Equisetaceae",
      "cientifico": "Equisetum arvense",
      "pistas": [
        "Hierba de tallos verdes articulados y acanalados, con ruedas de ramitas finas en los nudos.",
        "En primavera saca tallos pardos con una espiga de esporas; su rizoma invade cultivos y cunetas."
      ],
      "info": [
        "Equisetáceas (Equisetaceae), helechos primitivos.",
        "Tallos verdes estériles, articulados y acanalados, con verticilos de ramas; los fértiles son pardos y llevan una espiga de esporangios.",
        "Suelos húmedos, bordes de río, cunetas y cultivos; casi toda la Península.",
        "Se reproduce por esporas (tallos fértiles en primavera) y sobre todo por un rizoma subterráneo muy profundo.",
        "E. palustre y E. sylvaticum tienen los tallos y las ramas de otra forma; ninguna otra hierba común los tiene articulados así.",
        "Planta medicinal antigua (diurética) y mala hierba difícil de erradicar por su rizoma."
      ]
    },
    {
      "id": "dunita",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "ignea",
      "imagenes": [
        "img/dunita-1.webp",
        "img/dunita-2.webp"
      ],
      "nombre": "Dunita",
      "alternativas": [],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Roca verde oliva, muy pesada, formada casi por un solo mineral de grano grueso.",
        "Viene del manto, casi sin cuarzo ni feldespato; al aire se recubre de una costra parda."
      ],
      "info": [
        "Roca ígnea plutónica ultramáfica (peridotita).",
        "Más del 90 % de olivino, con cromita y algo de piroxeno; sin cuarzo ni feldespato.",
        "Granuda fanerítica de granos verdes; al alterarse toma tonos pardos y rojizos.",
        "La lherzolita y la harzburgita tienen mucho piroxeno; aquí manda el olivino.",
        "Cristaliza en el manto superior y aflora en ofiolitas y en macizos ultramáficos.",
        "Fuente de cromo y magnesio; aflora en los macizos de Ronda (Málaga) y en Galicia."
      ]
    },
    {
      "id": "carbonatita",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "ignea",
      "imagenes": [
        "img/carbonatita-2.webp"
      ],
      "nombre": "Carbonatita",
      "alternativas": [],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Roca volcánica hecha de sales de calcio y magnesio, no de silicatos, parecida a una caliza.",
        "En ella se buscan tierras raras y fosfato; suele aparecer en intrusiones y rara vez en volcanes."
      ],
      "info": [
        "Roca ígnea rara, formada sobre todo por minerales del grupo de los carbonatos.",
        "Más del 50 % de calcita o dolomita, con apatito, mica, magnetita y minerales raros.",
        "Granuda o brechoide, de tonos claros o grises; se parece mucho a una caliza.",
        "La caliza es sedimentaria y tiene fósiles o estratos; esta procede de un magma.",
        "Se origina de magmas muy ricos en CO₂, en rifts continentales y volcanes alcalinos.",
        "Fuente de tierras raras, niobio y apatito; el complejo de Fen (Noruega) es el clásico."
      ]
    },
    {
      "id": "lherzolita",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "ignea",
      "imagenes": [
        "img/lherzolita-1.webp",
        "img/lherzolita-2.webp"
      ],
      "nombre": "Lherzolita",
      "alternativas": [
        "Peridotita lherzolítica"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Roca verde oscura del manto, con granos de dos tonos y a veces granates rojos.",
        "Sube dentro de lavas o formando macizos; es la roca más común del manto superior."
      ],
      "info": [
        "Roca ígnea plutónica ultramáfica (peridotita).",
        "Olivino, ortopiroxeno y clinopiroxeno; a veces con granate rojo.",
        "Granuda, de granos verdes y pardos; los piroxenos brillan más que el olivino.",
        "La dunita tiene casi solo olivino; la harzburgita no lleva clinopiroxeno.",
        "Forma el manto superior y aparece en ofiolitas y como xenolitos en basaltos.",
        "Debe su nombre al lago de Lers (Pirineos); aflora en las peridotitas de Ronda."
      ]
    },
    {
      "id": "harzburgita",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "ignea",
      "imagenes": [
        "img/harzburgita-1.webp"
      ],
      "nombre": "Harzburgita",
      "alternativas": [
        "Peridotita harzburgítica"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Roca del manto, verde oscura, con granos alargados y brillantes entre el olivino.",
        "Queda como residuo cuando el manto pierde parte de su fundido."
      ],
      "info": [
        "Roca ígnea plutónica ultramáfica (peridotita).",
        "Olivino y ortopiroxeno, con cromita; sin clinopiroxeno ni feldespatos.",
        "Granuda, verde oscura a parda; el piroxeno forma granos alargados entre el olivino.",
        "La lherzolita lleva además clinopiroxeno; la dunita casi no tiene piroxeno.",
        "Es el residuo que deja el manto al fundirse parcialmente en las dorsales.",
        "Aparece en ofiolitas y en xenolitos; aflora en Ronda y en los macizos gallegos."
      ]
    },
    {
      "id": "esquisto-azul",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "metamorfica",
      "imagenes": [
        "img/esquisto-azul-1.webp",
        "img/esquisto-azul-2.webp"
      ],
      "nombre": "Esquisto azul",
      "alternativas": [
        "Blueschist",
        "Esquisto glaucofánico"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Roca metamórfica hojosa, de tono grisáceo con matiz añil, dura y de grano fino.",
        "Se reconoce por un anfíbol de tono añil; delata antiguas zonas de subducción."
      ],
      "info": [
        "Roca metamórfica de presión muy alta y temperatura baja (facies de esquistos azules).",
        "Glaucofana (anfíbol azul), lawsonita, clorita, moscovita y cuarzo.",
        "Esquistosidad marcada y color azul grisáceo, debido a la glaucofana.",
        "El esquisto verde lleva clorita y actinolita y se forma con mucha menos presión.",
        "Se genera al hundir rocas básicas en una zona de subducción, sin calentarse mucho.",
        "Aparece en prismas de acreción; en España, en los mantos de las Béticas."
      ]
    },
    {
      "id": "pelodytes-punctatus",
      "tipo": "animal",
      "categoria": "Anfibios",
      "imagenes": [
        "img/pelodytes-punctatus-1.webp",
        "img/pelodytes-punctatus-2.webp"
      ],
      "nombre": "Pelodytes punctatus",
      "alternativas": [
        "Sapillo moteado común"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Amphibia",
      "orden": "Anura",
      "cientifico": "Pelodytes punctatus",
      "pistas": [
        "Anfibio pequeño de piel verrugosa con manchas verdes sobre fondo pardo.",
        "Tiene ojos saltones con pupila vertical y se entierra en el barro cuando falta agua."
      ],
      "info": [
        "Anfibio anuro de la familia Pelodytidae, un grupo propio de Europa occidental.",
        "Mide 3-4,5 cm, con piel verrugosa, manchas verdes u olivas, pupila vertical y sin glándulas parótidas marcadas.",
        "Zonas abiertas y más bien secas del este y el sur de Francia y del noreste y este de la Península Ibérica.",
        "Nocturno y esquivo; se entierra en verano y cría en charcas temporales que se llenan con la lluvia.",
        "Las ranas verdaderas tienen pupila horizontal y piel lisa; el sapillo del oeste peninsular es otra especie del mismo género.",
        "Su nombre alude al moteado de la piel; el canto es un golpe grave y repetido bajo el agua."
      ]
    },
    {
      "id": "cecropis-rufula",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/cecropis-rufula-1.webp",
        "img/cecropis-rufula-2.webp"
      ],
      "nombre": "Cecropis rufula",
      "alternativas": [
        "Golondrina daúrica",
        "Cecropis daurica",
        "Hirundo daurica"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Passeriformes",
      "cientifico": "Cecropis rufula",
      "pistas": [
        "Ave de vuelo rápido, con las partes de arriba oscuras y el obispillo de color teja.",
        "Construye un nido de barro con forma de botella bajo puentes y aleros."
      ],
      "info": [
        "Ave paseriforme de la familia Hirundinidae; las poblaciones europeas se separan hoy como Cecropis rufula y antes se llamaban Cecropis daurica.",
        "Dorso negruzco con reflejos azules, obispillo y nuca rojizos, partes inferiores crema con estrías finas y cola ahorquillada con filamentos.",
        "Campiñas abiertas, pueblos y cortados; cría en el sur de Europa y en la Península es más común en el sur y el oeste; inverna en África.",
        "Captura insectos en vuelo, a menudo en grupos; el nido es de barro en forma de retorta con un tubo de entrada, y hace una o dos puestas.",
        "La golondrina común tiene garganta rojiza, banda azul en el pecho y no muestra obispillo rojizo.",
        "Es un migrador transahariano; en España llega en primavera y se marcha al final del verano."
      ]
    },
    {
      "id": "circus-cyaneus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/circus-cyaneus-1.webp",
        "img/circus-cyaneus-2.webp"
      ],
      "nombre": "Circus cyaneus",
      "alternativas": [
        "Aguilucho pálido",
        "Aguilucho pálido europeo"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Accipitriformes",
      "cientifico": "Circus cyaneus",
      "pistas": [
        "Rapaz de alas largas que vuela bajo sobre el campo, con el obispillo blanco muy visible.",
        "El macho es gris azulado y la hembra parda con estrías; el macho tiene las puntas de las alas negras."
      ],
      "info": [
        "Ave accipitriforme de la familia Accipitridae.",
        "Unos 45-55 cm de longitud y 100-120 cm de envergadura alar; macho gris azulado con obispillo blanco y puntas de alas negras, hembra parda estriada.",
        "Campiñas abiertas, marismas, pastizales y brezales; en España es sobre todo invernante y cría de forma muy local en el norte.",
        "Caza a baja altura planeando y sorprendiendo a roedores y aves pequeñas; nidifica en el suelo entre la vegetación.",
        "El aguilucho cenizo es más esbelto y el macho muestra bandas negras en el ala; el pálido no las tiene.",
        "El dimorfismo es muy marcado; en invierno llega a España desde el norte de Europa y es entonces cuando se ve en nuestros campos."
      ]
    },
    {
      "id": "falco-eleonorae",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/falco-eleonorae-1.webp"
      ],
      "nombre": "Falco eleonorae",
      "alternativas": [
        "Halcón de Eleonora",
        "Halcón de Eleonor"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Falconiformes",
      "cientifico": "Falco eleonorae",
      "pistas": [
        "Rapaz esbelta de alas largas y puntiagudas que caza sobre el mar y los acantilados.",
        "Cría muy tarde, al final del verano, cuando pasan por el Mediterráneo millones de aves migratorias."
      ],
      "info": [
        "Ave falconiforme de la familia Falconidae.",
        "Unos 36-42 cm; el macho es gris pizarra y la hembra parda, ambos con un bigote oscuro y alas largas.",
        "Acantilados e islotes del Mediterráneo; en España cría en Baleares y Columbretes, y pasa el invierno en Madagascar.",
        "Caza insectos y, sobre todo en la cría, pequeñas aves migratorias que captura al vuelo; nidifica en colonias en repisas de acantilado.",
        "El halcón peregrino es mayor y más robusto, con el bigote más ancho y vuelo en picado.",
        "Su nombre recuerda a Eleonora de Arborea; la puesta tardía coincide con el paso migratorio de aves."
      ]
    },
    {
      "id": "falco-columbarius",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/falco-columbarius-2.webp"
      ],
      "nombre": "Falco columbarius",
      "alternativas": [
        "Esmerejón",
        "Esmerejón europeo"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Falconiformes",
      "cientifico": "Falco columbarius",
      "pistas": [
        "Halcón pequeño y compacto que persigue pájaros a ras de suelo con vuelo rapidísimo.",
        "El macho es gris azulado con el pecho anaranjado; la hembra parda; ambos tienen la cola con bandas."
      ],
      "info": [
        "Ave falconiforme de la familia Falconidae.",
        "Unos 25-33 cm, con alas relativamente cortas y puntiagudas; macho gris azulado con partes inferiores anaranjadas y hembra parda con bandas.",
        "Cría en el norte de Europa, Islandia y Norteamérica; en España es invernante en costas, campiñas y marismas.",
        "Vuela bajo y rápido para capturar pequeñas aves, sobre todo al amanecer y al atardecer; no hace cernido tan marcado como el cernícalo.",
        "El cernícalo vulgar tiene alas y cola más largas y se queda cernido en el aire; el esmerejón es más compacto y veloz.",
        "La hembra es bastante mayor que el macho; en invierno es un cazador esquivo de marismas y cultivos."
      ]
    },
    {
      "id": "falco-vespertinus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/falco-vespertinus-1.webp",
        "img/falco-vespertinus-2.webp"
      ],
      "nombre": "Falco vespertinus",
      "alternativas": [
        "Cernícalo patirrojo",
        "Halcón vespertino",
        "Cernicalo patirrojo"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Falconiformes",
      "cientifico": "Falco vespertinus",
      "pistas": [
        "Rapaz migradora de patas y base de la cola rojizas; el macho es gris pizarra y la hembra tiene la cabeza rojiza.",
        "Caza insectos en el aire sobre campos abiertos y a veces anida en colonias de cuervos."
      ],
      "info": [
        "Ave falconiforme de la familia Falconidae.",
        "Unos 28-34 cm; macho gris pizarra oscuro con patas y base de cola rojizas, hembra con cabeza y partes inferiores rojizas y dorso gris.",
        "Cría en el este de Europa y Asia central; en España es un migrante escaso en paso, sobre todo en otoño por el Mediterráneo.",
        "Captura insectos al vuelo y pequeños vertebrados; a veces ocupa nidos viejos de grajos y forma colonias.",
        "El cernícalo vulgar tiene uñas negras y carece del rojo en patas y cola; el patirrojo los muestra bien.",
        "Está catalogado como casi amenazado a nivel mundial; en España se ve sobre todo durante la migración."
      ]
    },
    {
      "id": "columba-livia",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/columba-livia-1.webp",
        "img/columba-livia-2.webp"
      ],
      "nombre": "Columba livia",
      "alternativas": [
        "Paloma bravía",
        "Paloma silvestre",
        "Paloma doméstica"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Columbiformes",
      "cientifico": "Columba livia",
      "pistas": [
        "Ave gris con dos bandas negras en cada ala y el obispillo blanco; el cuello brilla en verde y morado.",
        "Anida en grietas de roquedos y edificios; de ella descienden las aves callejeras de todo el mundo."
      ],
      "info": [
        "Ave columbiforme de la familia Columbidae.",
        "Unos 30-35 cm, plumaje gris azulado con dos bandas negras en el ala, obispillo blanco e iridiscencia verde y púrpura en el cuello.",
        "Acantilados y roquedos costeros; las poblaciones domésticas y cimarronas viven en ciudades y pueblos de todo el mundo.",
        "Granívora y gregaria; nidifica en grietas y huecos, con varias puestas al año y dos pichones por puesta.",
        "La paloma torcaz es mayor, tiene manchas blancas en el cuello y una banda blanca en el ala.",
        "Es el antepasado de la paloma doméstica; las poblaciones realmente silvestres son escasas y viven en acantilados."
      ]
    },
    {
      "id": "streptopelia-senegalensis",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/streptopelia-senegalensis-1.webp",
        "img/streptopelia-senegalensis-2.webp"
      ],
      "nombre": "Streptopelia senegalensis",
      "alternativas": [
        "Tórtola senegalesa",
        "Tórtola del Senegal"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Columbiformes",
      "cientifico": "Streptopelia senegalensis",
      "pistas": [
        "Paloma pequeña con el pecho color vino y un collar de motas negras.",
        "De origen africano, cría en pueblos y campos del extremo sur de la Península."
      ],
      "info": [
        "Ave columbiforme de la familia Columbidae.",
        "Unos 25-28 cm, con cabeza y pecho de tono vinoso y un collar de pequeñas motas negras sobre el cuello; dorso pardo.",
        "Medios secos, pueblos y cultivos; en Europa cría solo en el sur de la Península Ibérica y sigue expandiéndose.",
        "Granívora y confiada; anida en árboles, edificios y muros, y hace varias puestas al año.",
        "La tórtola turca es más pálida y lleva un collar negro continuo, sin motas.",
        "Es una especie africana que se ha instalado en el Mediterráneo occidental en las últimas décadas."
      ]
    },
    {
      "id": "lagopus-muta",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/lagopus-muta-1.webp",
        "img/lagopus-muta-2.webp"
      ],
      "nombre": "Lagopus muta",
      "alternativas": [
        "Perdiz nival",
        "Perdiz blanca",
        "Lagopus mutus"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Galliformes",
      "cientifico": "Lagopus muta",
      "pistas": [
        "Ave de montaña que en invierno cambia a plumaje níveo y en verano queda gris moteada.",
        "Tiene las patas cubiertas de plumas y una ceja roja; vive por encima del límite del bosque."
      ],
      "info": [
        "Ave galliforme de la familia Phasianidae.",
        "Unos 34-36 cm; plumaje blanco en invierno y gris moteado en verano, patas emplumadas y carúncula roja sobre el ojo.",
        "Tundra alpina y cumbres por encima del límite del bosque; en España solo en los Pirineos, por encima de unos 1.800 m.",
        "Residente y gregaria fuera de la cría; come brotes, semillas e insectos, y nidifica en el suelo.",
        "La perdiz pardilla es parda todo el año y no tiene muda blanca invernal.",
        "Es muy sensible al calentamiento: al subir la temperatura se ve empujada hacia cumbres cada vez más altas."
      ]
    },
    {
      "id": "tetrao-urogallus",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/tetrao-urogallus-1.webp",
        "img/tetrao-urogallus-2.webp"
      ],
      "nombre": "Tetrao urogallus",
      "alternativas": [
        "Urogallo",
        "Urogallo común",
        "Gallo silvestre"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Galliformes",
      "cientifico": "Tetrao urogallus",
      "pistas": [
        "El mayor galliforme de Europa; el macho es negro con el pecho verde y una barba, y la hembra parda barrada.",
        "En primavera los machos cantan y exhiben en claros del bosque maduro al amanecer."
      ],
      "info": [
        "Ave galliforme de la familia Phasianidae.",
        "El macho mide unos 75-90 cm, es negro con reflejos verdes en el pecho, barba y cola en abanico; la hembra es parda y barrada, mucho menor.",
        "Bosques maduros de pino, abeto y haya; en España queda en la Cordillera Cantábrica y en los Pirineos.",
        "Sedentario; se alimenta de agujas de pino, brotes y bayas, y en primavera los machos se reúnen en cantaderos para exhibirse.",
        "El macho es inconfundible por tamaño y color; la hembra se distingue de otras gallinas de monte por el barrado y el tamaño.",
        "Sus poblaciones españolas están en declive y la especie figura como en peligro; depende de bosques viejos y tranquilos."
      ]
    },
    {
      "id": "caprimulgus-ruficollis",
      "tipo": "animal",
      "categoria": "Aves",
      "imagenes": [
        "img/caprimulgus-ruficollis-1.webp",
        "img/caprimulgus-ruficollis-2.webp"
      ],
      "nombre": "Caprimulgus ruficollis",
      "alternativas": [
        "Chotacabras cuellirrojo",
        "Chotacabras pardo"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Aves",
      "orden": "Caprimulgiformes",
      "cientifico": "Caprimulgus ruficollis",
      "pistas": [
        "Ave nocturna de plumaje mimético que descansa en el suelo y pasa casi inadvertida.",
        "Tiene un collar rojizo en el cuello y un pico diminuto rodeado de cerdas; caza insectos al anochecer."
      ],
      "info": [
        "Ave caprimulgiforme de la familia Caprimulgidae.",
        "Unos 30-32 cm, plumaje pardo grisáceo muy críptico, collar rojizo en la nuca y el cuello, alas largas y pico muy corto con cerdas.",
        "Dehesas, matorral, pinares y campos del sur y el oeste de la Península Ibérica; migra al África tropical en invierno.",
        "Crepuscular y nocturna; caza insectos en vuelo con la boca abierta y descansa inmóvil en el suelo durante el día.",
        "El chotacabras europeo es más gris y no tiene el collar rojizo.",
        "Su canto, un repiqueteo ronco al anochecer, es la mejor forma de detectarlo; el plumaje lo hace casi invisible de día."
      ]
    },
    {
      "id": "acantilado-vivo",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/acantilado-vivo-1.webp",
        "img/acantilado-vivo-2.webp"
      ],
      "nombre": "Acantilado vivo",
      "alternativas": [
        "Acantilado activo",
        "Acantilado marino"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Pared rocosa vertical sobre el mar, con una muesca en la base y bloques caídos al pie.",
        "El oleaje socava la base hasta que la pared se desploma; la costa retrocede."
      ],
      "info": [
        "Forma costera de erosión marina.",
        "El oleaje, la abrasión y la presión del aire socavan la base del acantilado.",
        "Pared vertical o escalonada, muesca de marea, bloques caídos y plataforma de abrasión al pie.",
        "El acantilado muerto quedó elevado por un ascenso del terreno y ya no recibe el oleaje.",
        "En España: costa cantábrica de Asturias y Cantabria, y acantilados de Baleares.",
        "Riesgo natural y pérdida de suelo; es clave para ordenar el litoral."
      ]
    },
    {
      "id": "falla-normal",
      "tipo": "estructura-geologica",
      "categoria": "Estructuras y relieve",
      "imagenes": [
        "img/falla-normal-1.webp"
      ],
      "nombre": "Falla normal",
      "alternativas": [
        "Falla directa",
        "Falla de gravedad"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Plano inclinado que corta las capas, con un bloque hundido respecto al otro.",
        "Se genera por estiramiento de la corteza; el bloque de techo baja y el de muro sube."
      ],
      "info": [
        "Estructura tectónica: falla normal.",
        "Se forma con esfuerzos extensionales: el bloque superior (techo) desciende.",
        "Plano de falla inclinado con estrías, brecha y salto de capas; relieve en escalones.",
        "En la falla inversa el bloque de techo sube por compresión; en la de desgarre el salto es horizontal.",
        "En España: fosas y escalones de las Béticas y del borde del Pirineo.",
        "Controla el relieve, los acuíferos y la sismicidad."
      ]
    },
    {
      "id": "crinoides",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/crinoides-1.webp",
        "img/crinoides-2.webp"
      ],
      "nombre": "Crinoides",
      "alternativas": [
        "Crinoideos",
        "Lirios de mar fósiles"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Fósil con forma de flor o de cáliz con brazos finos, o de discos apilados dentro de la roca.",
        "Animal marino fijo al fondo que parece una planta; sus placas calcáreas se ven en la caliza."
      ],
      "info": [
        "Equinodermos de la clase Crinoidea (lirios de mar).",
        "Paleozoico y Mesozoico; los ejemplares fotografiados son del Carbonífero de Indiana.",
        "Cáliz con placas calcáreas y brazos pinnados; en las formas pedunculadas, tallo de discos.",
        "Los briozoos y las algas no tienen placas ni simetría pentarradial; los crinoides sí.",
        "Bentónicos y filtradores, en mares someros y arrecifes; algunos perdieron el tallo.",
        "Fósiles guía y formadores de calizas; sus tallos se ven como discos en la roca."
      ]
    },
    {
      "id": "terebratula",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/terebratula-1.webp"
      ],
      "nombre": "Terebratula",
      "alternativas": [
        "Terebrátula",
        "Braquiópodo terebratúlido"
      ],
      "prioridad": "B",
      "comunidades": [
        "Andalucía"
      ],
      "pistas": [
        "Concha de dos valvas desiguales, lisa y redondeada, con un pequeño orificio en el extremo.",
        "Invertebrado marino fijado al fondo por un pedúnculo; abunda en calizas terciarias de Almería."
      ],
      "info": [
        "Braquiópodo articulado del orden Terebratulida.",
        "Mesozoico y Cenozoico; el ejemplar fotografiado es del Plioceno de Almería.",
        "Concha bivalva con valvas desiguales, contorno redondeado y superficie lisa.",
        "En los bivalvos el plano de simetría separa las valvas; aquí las atraviesa y hay pedúnculo.",
        "Vivía fijada al sustrato en mares someros y templados, filtrando con el lofóforo.",
        "Fósil útil para datar y reconstruir ambientes marinos del Jurásico al Neógeno."
      ]
    },
    {
      "id": "gasteropodos",
      "tipo": "fosil",
      "categoria": "Fósiles",
      "imagenes": [
        "img/gasteropodos-1.webp",
        "img/gasteropodos-2.webp"
      ],
      "nombre": "Gasterópodos fósiles",
      "alternativas": [
        "Gastropoda",
        "Caracoles fósiles"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Conchas cónicas enrolladas en espiral, a veces amontonadas y apretadas en la caliza.",
        "Molusco de una sola pieza; a diferencia del ammonites, no tiene septos ni suturas."
      ],
      "info": [
        "Moluscos de la clase Gastropoda (caracoles).",
        "Del Paleozoico a la actualidad; abundantes en calizas y margas mesozoicas y terciarias.",
        "Concha cónica enrollada en espiral, con vueltas y abertura; a menudo se conserva como molde.",
        "Los ammonites tienen septos y suturas; los bivalvos tienen dos valvas.",
        "Marinos, dulceacuícolas y terrestres; se acumulan en medios someros y lagunas.",
        "Datan ambientes y forman calizas de caracoles (calizas de gasterópodos)."
      ]
    },
    {
      "id": "epitelio-transicional",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/epitelio-transicional-1.webp",
        "img/epitelio-transicional-2.webp"
      ],
      "nombre": "Epitelio transicional (urotelio)",
      "alternativas": [
        "Urotelio",
        "Epitelio de transición",
        "Epitelio transicional"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Tejido epitelial",
      "orden": "Epitelio estratificado",
      "pistas": [
        "Revestimiento en capas cuyo borde superior forma cúpulas grandes cuando el órgano está vacío.",
        "Forra las vías urinarias; sus células de arriba se aplanan al llenarse el órgano."
      ],
      "info": [
        "Tejido epitelial estratificado especializado: el urotelio.",
        "Corte teñido con hematoxilina-eosina; aumento de 100-400x.",
        "Varias capas de células; las superficiales son grandes, redondeadas y a veces binucleadas.",
        "No es un epitelio plano simple: cambia de grosor y aplana sus células al distenderse.",
        "Impermeable y distensible; forma la barrera de las vías urinarias.",
        "Vejiga, uréteres, pelvis renal y uretra proximal."
      ]
    },
    {
      "id": "tejido-muscular-liso",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/tejido-muscular-liso-1.webp",
        "img/tejido-muscular-liso-2.webp"
      ],
      "nombre": "Músculo liso",
      "alternativas": [
        "Tejido muscular liso",
        "Músculo no estriado"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Tejido muscular",
      "orden": "Músculo liso",
      "pistas": [
        "Células alargadas y fusiformes, con un solo núcleo en el centro.",
        "Se contrae despacio y de forma sostenida; tapiza paredes de órganos huecos."
      ],
      "info": [
        "Tejido muscular liso (no estriado).",
        "Hematoxilina-eosina (a veces tricrómico); aumento de 200-400x.",
        "Células fusiformes muy apretadas, con núcleos alargados y centrales; sin bandas transversales.",
        "El músculo estriado tiene fibras con bandas y núcleos periféricos; el cardíaco, discos intercalares.",
        "Contracción involuntaria, lenta y sostenida: peristalsis y tono de los vasos.",
        "Paredes de estómago, intestino, vasos, vejiga y útero."
      ]
    },
    {
      "id": "tejido-linfatico",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/tejido-linfatico-1.webp",
        "img/tejido-linfatico-2.webp"
      ],
      "nombre": "Tejido linfático (ganglio linfático)",
      "alternativas": [
        "Ganglio linfático",
        "Tejido linfoide",
        "Tejido linfático"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Tejido conectivo",
      "orden": "Ganglio linfático",
      "pistas": [
        "Órgano redondeado con masas oscuras y redondas en la periferia.",
        "Filtra la linfa y alberga centros donde se multiplican los linfocitos."
      ],
      "info": [
        "Tejido linfático organizado: ganglio linfático.",
        "Hematoxilina-eosina; vista panorámica y aumentos medios.",
        "Corteza con folículos redondos (a veces con centro germinal claro) y médula más pálida.",
        "El bazo mezcla pulpa roja y blanca; el timo carece de folículos con centro germinal y tiene corpúsculos de Hassall.",
        "Filtra la linfa, presenta antígenos y produce linfocitos.",
        "En cadenas y ganglios del cuello, axila, ingle, mediastino y abdomen."
      ]
    },
    {
      "id": "larva-de-anopheles",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/larva-de-anopheles-1.webp"
      ],
      "nombre": "Larva de Anopheles",
      "alternativas": [
        "Larva de mosquito",
        "Anopheles sp."
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Diptera",
      "pistas": [
        "Cuerpo alargado y segmentado, sin patas, con cepillos bucales; sin sifón, respira por espiráculos abdominales.",
        "Vive en agua estancada y se tumba paralela a la superficie para respirar."
      ],
      "info": [
        "Larva acuática de mosquito del género Anopheles (díptero).",
        "Microscopía óptica de la larva entera, sin tinción; poco aumento.",
        "Cuerpo segmentado; cabeza con cepillos bucales, tórax ancho y abdomen con espiráculos.",
        "Las larvas de Culex cuelgan en ángulo con un sifón largo; las de Anopheles flotan horizontales.",
        "Filtra materia orgánica del agua y respira por espiráculos abdominales, con el cuerpo paralelo a la superficie.",
        "En charcas y acequias de agua quieta; es la fase larvaria del mosquito que transmite el paludismo."
      ]
    },
    {
      "id": "epitelio-escamoso",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/epitelio-escamoso-1.webp"
      ],
      "nombre": "Epitelio escamoso estratificado",
      "alternativas": [
        "Epitelio plano estratificado",
        "Epitelio estratificado escamoso"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Animalia",
      "grupo": "Tejido epitelial",
      "orden": "Epitelio estratificado",
      "pistas": [
        "Muchas capas de células aplanadas; las de arriba se van desprendiendo.",
        "Protege zonas de roce: boca, esófago, vagina y piel."
      ],
      "info": [
        "Epitelio estratificado escamoso (plano).",
        "Hematoxilina-eosina; aumento de 100-400x.",
        "Varias capas: células basales cúbicas y superficiales aplanadas de núcleo alargado.",
        "El queratinizado tiene una capa córnea sin núcleos (piel); el no queratinizado no la tiene (esófago, boca).",
        "Protege del roce y de la desecación y se renueva de forma continua.",
        "Epidermis, boca, faringe, esófago, vagina y córnea."
      ]
    },
    {
      "id": "amanita-pantherina",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/amanita-pantherina-1.webp",
        "img/amanita-pantherina-2.webp"
      ],
      "nombre": "Amanita pantherina",
      "alternativas": [
        "Amanita pantera",
        "Pantera"
      ],
      "prioridad": "C",
      "reino": "Fungi",
      "grupo": "Basidiomicetes",
      "orden": "Amanitaceae",
      "cientifico": "Amanita pantherina",
      "pistas": [
        "Seta de sombrero pardo con escamas blancas, láminas blancas y anillo en el pie.",
        "Su base tiene un collar de volva; crece en bosques y es muy venenosa."
      ],
      "info": [
        "Basidiomicetes, familia Amanitaceae.",
        "Sombrero pardo-grisáceo con escamas blancas; láminas blancas; pie con anillo y volva en collar.",
        "Bosques de coníferas y planifolios, sobre todo en suelos ácidos; Europa y Asia; en España, norte y montañas.",
        "Micorriza con árboles; fructifica de verano a otoño.",
        "La matamoscas (A. muscaria) es roja con escamas; esta es parda y su volva forma collar.",
        "Muy tóxica por el muscimol y el ácido iboténico; confundible con especies comestibles."
      ]
    },
    {
      "id": "boletus-aereus",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/boletus-aereus-1.webp",
        "img/boletus-aereus-2.webp"
      ],
      "nombre": "Boletus aereus",
      "alternativas": [
        "Boleto negro",
        "Hongo negro",
        "Boleto de bronce"
      ],
      "prioridad": "C",
      "reino": "Fungi",
      "grupo": "Basidiomicetes",
      "orden": "Boletaceae",
      "cientifico": "Boletus aereus",
      "pistas": [
        "Seta de sombrero pardo muy oscuro, poros blancos y pie robusto con dibujo de red.",
        "Sale bajo encinas y alcornoques; es uno de los mejores comestibles."
      ],
      "info": [
        "Basidiomicetes, familia Boletaceae (boletos).",
        "Sombrero pardo oscuro casi negro y mate; poros blancos que amarillean; pie robusto reticulado.",
        "Bosques de encina, alcornoque y castaño en suelos silíceos; sur y oeste de Europa; en España, oeste y sur.",
        "Micorriza con frondosas; fructifica desde finales de primavera hasta el otoño.",
        "El boleto edulis tiene sombrero más claro y pie blanco; este es oscuro y de poros claros.",
        "Excelente comestible muy apreciado; no confundir con boletos de poros rojos."
      ]
    },
    {
      "id": "lactarius-sanguifluus",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/lactarius-sanguifluus-1.webp",
        "img/lactarius-sanguifluus-2.webp"
      ],
      "nombre": "Lactarius sanguifluus",
      "alternativas": [
        "Níscalo sanguíneo",
        "Níscalo rojo"
      ],
      "prioridad": "C",
      "reino": "Fungi",
      "grupo": "Basidiomicetes",
      "orden": "Russulaceae",
      "cientifico": "Lactarius sanguifluus",
      "pistas": [
        "Seta anaranjada cuyo látex, al cortarla, sale de color vinoso.",
        "Brota en otoño bajo pinos; es una seta comestible muy buscada."
      ],
      "info": [
        "Basidiomicetes, familia Russulaceae.",
        "Sombrero anaranjado con tonos vinosos; láminas y carne que exudan látex rojo vinoso al romperse.",
        "Pinares, sobre todo de pino carrasco y resinero, en suelos calizos; cuenca mediterránea.",
        "Micorriza con pinos; fructifica en otoño.",
        "El níscalo común (L. deliciosus) tiene látex naranja; este lo tiene rojo vinoso.",
        "Comestible apreciado, sobre todo en Cataluña y el Levante."
      ]
    },
    {
      "id": "russula-virescens",
      "tipo": "hongo-liquen",
      "categoria": "Hongos y líquenes",
      "imagenes": [
        "img/russula-virescens-2.webp"
      ],
      "nombre": "Russula virescens",
      "alternativas": [
        "Carbonera",
        "Rúsula verdosa",
        "Russula"
      ],
      "prioridad": "C",
      "reino": "Fungi",
      "grupo": "Basidiomicetes",
      "orden": "Russulaceae",
      "cientifico": "Russula virescens",
      "pistas": [
        "Seta de sombrero verde con grietas que dejan ver la carne clara y láminas blancas.",
        "Crece bajo robles y hayas en verano; su sombrero se pela con facilidad."
      ],
      "info": [
        "Basidiomicetes, familia Russulaceae.",
        "Sombrero verde con manchas y grietas que dejan ver la carne clara; láminas blancas; pie blanco.",
        "Bosques de planifolios, sobre todo robles y hayas; Europa; en España, norte y montañas.",
        "Micorriza con árboles; fructifica en verano y otoño.",
        "La rúsula verde-azulada (R. cyanoxantha) tiene láminas flexibles; esta las tiene rígidas y quebradizas.",
        "Comestible apreciado; su cutícula se pela con facilidad."
      ]
    },
    {
      "id": "coenonympha-pamphilus",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/coenonympha-pamphilus-1.webp",
        "img/coenonympha-pamphilus-3.webp"
      ],
      "nombre": "Coenonympha pamphilus",
      "alternativas": [
        "Ninfa de los prados",
        "Mariposa de los prados"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Coenonympha pamphilus",
      "pistas": [
        "Lepidóptero pequeño de color leonado que vuela bajo entre la hierba seca.",
        "Al posarse casi nunca abre del todo las alas y muestra un solo ojo pequeño en las anteriores."
      ],
      "info": [
        "Lepidóptero de la familia Nymphalidae, subfamilia Satyrinae.",
        "Alas de 26-30 mm; anverso leonado con borde grisáceo y un ocelo pequeño; reverso gris con banda clara.",
        "Herbazales secos, taludes y claros de Europa, norte de África y oeste de Asia; común en casi toda la Península.",
        "Dos o tres generaciones al año; la oruga come gramíneas y los adultos vuelan bajo, entre la vegetación.",
        "Otros satirinos pequeños tienen varios ocelos o bandas más marcadas; esta especie muestra uno solo.",
        "Es una de las mariposas más abundantes de los prados ibéricos y pasa inadvertida por su vuelo escaso."
      ]
    },
    {
      "id": "anthocharis-cardamines",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/anthocharis-cardamines-1.webp"
      ],
      "nombre": "Anthocharis cardamines",
      "alternativas": [
        "Mariposa aurora",
        "Puntas naranjas"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Anthocharis cardamines",
      "pistas": [
        "Blanca pequeña que vuela en primavera y en la que el macho luce el extremo de las alas de color vivo.",
        "La hembra no tiene ese color y lleva una mancha oscura en la punta; la oruga come crucíferas."
      ],
      "info": [
        "Lepidóptero de la familia Pieridae, las mariposas blancas.",
        "Alas de 40-48 mm; macho blanco con el ápice anaranjado; hembra blanca con mancha negra en la punta.",
        "Prados húmedos, riberas y bordes de camino de Europa y Asia templada; en España es más frecuente en el norte.",
        "Una generación anual, de marzo a junio; la oruga come cardaminas y otras crucíferas y crisalida hasta el año siguiente.",
        "Las demás blancas no muestran el ápice anaranjado ni la mancha negra apical tan neta.",
        "Es de las primeras mariposas del año y pasa el invierno como crisálida entre tallos secos."
      ]
    },
    {
      "id": "lasiommata-megera",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/lasiommata-megera-1.webp",
        "img/lasiommata-megera-2.webp"
      ],
      "nombre": "Lasiommata megera",
      "alternativas": [
        "Mariposa de los muros",
        "Saltacercas"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Lasiommata megera",
      "pistas": [
        "Lepidóptero leonado que toma el sol en piedras y caminos de tierra.",
        "Lleva varios ojos negros con pupila blanca y un dibujo en zigzag en el reverso de las alas."
      ],
      "info": [
        "Lepidóptero de la familia Nymphalidae, subfamilia Satyrinae.",
        "Alas de 36-44 mm, leonadas con líneas oscuras onduladas y ocelos negros con pupila blanca.",
        "Taludes, muros, caminos y claros secos de Europa, norte de África y oeste de Asia; común en la Península y Baleares.",
        "Dos o tres generaciones al año; la oruga come gramíneas y la especie inverna como oruga o crisálida.",
        "La ninfa de los prados tiene menos ocelos y el dibujo del reverso más difuso.",
        "Le gusta posarse en superficies despejadas y huye con un vuelo rápido y bajo si se la molesta."
      ]
    },
    {
      "id": "pyronia-tithonus",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/pyronia-tithonus-1.webp",
        "img/pyronia-tithonus-2.webp"
      ],
      "nombre": "Pyronia tithonus",
      "alternativas": [
        "Lobito",
        "Sátiro de los setos"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Pyronia tithonus",
      "pistas": [
        "Lepidóptero anaranjado que vuela en verano entre zarzas y matorral soleado.",
        "En la punta del ala delantera lleva un parche oscuro con dos ojos pequeños juntos."
      ],
      "info": [
        "Lepidóptero de la familia Nymphalidae, subfamilia Satyrinae.",
        "Alas de 34-40 mm; anverso anaranjado con ancho borde oscuro y doble ocelo en el ápice.",
        "Setos, claros y bordes de bosque de Europa occidental; en España sobre todo en el tercio norte.",
        "Una generación al año, de junio a septiembre; la oruga come gramíneas y la especie inverna como oruga.",
        "El sátiro común tiene un solo ocelo patente y el anverso más pálido; esta especie muestra dos juntos.",
        "Su nombre inglés alude a que patrulla los setos que bordean los caminos."
      ]
    },
    {
      "id": "formica-sanguinea",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/formica-sanguinea-1.webp",
        "img/formica-sanguinea-2.webp"
      ],
      "nombre": "Formica sanguinea",
      "alternativas": [
        "Hormiga sanguínea",
        "Hormiga esclavista"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Hymenoptera",
      "cientifico": "Formica sanguinea",
      "pistas": [
        "Insecto bicolor: cabeza y tórax rojizos y abdomen oscuro, con mandíbulas anchas.",
        "Asalta nidos de otras especies y se lleva sus crías para que trabajen en la colonia."
      ],
      "info": [
        "Himenóptero de la familia Formicidae.",
        "Obrera de 6-9 mm, con cabeza y tórax rojizos, abdomen oscuro y mandíbulas grandes.",
        "Bosques y matorrales templados de Europa y Asia; anida bajo piedras, en tocones o en el suelo.",
        "Es parásita social: roba pupas de otras hormigas, que luego trabajan en su colonia.",
        "Otras hormigas rojizas construyen montículos de acículas; esta anida en troncos y secuestra obreras.",
        "Sus colonias pueden reunir obreras de su especie y de la especie parasitada."
      ]
    },
    {
      "id": "euphydryas-aurinia",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/euphydryas-aurinia-1.webp",
        "img/euphydryas-aurinia-2.webp"
      ],
      "nombre": "Euphydryas aurinia",
      "alternativas": [
        "Doncella de ondas rojas",
        "Doncella de las turberas"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Euphydryas aurinia",
      "pistas": [
        "Mariposa anaranjada con una malla tupida de líneas y manchas negras.",
        "Sus orugas viven en grupo dentro de una telaraña sobre escabiosas, en prados húmedos."
      ],
      "info": [
        "Lepidóptero de la familia Nymphalidae, subfamilia Nymphalinae.",
        "Alas de 30-45 mm, anaranjadas con malla de líneas y manchas negras y bandas claras en el reverso.",
        "Prados húmedos y claros con escabiosas; poblaciones fragmentadas en el norte y el este de España.",
        "Una generación al año; la oruga vive en grupo en una telaraña y come escabiosas y otras herbáceas.",
        "La doncella de ondas es menor y con dibujo más fino; la del llantén muestra ocelos en el reverso.",
        "Está protegida por la directiva europea de hábitats y sufre por la pérdida de prados."
      ]
    },
    {
      "id": "hipparchia-semele",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/hipparchia-semele-1.webp",
        "img/hipparchia-semele-2.webp"
      ],
      "nombre": "Hipparchia semele",
      "alternativas": [
        "Sátiro de las rocas",
        "Pardo de las piedras"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Hipparchia semele",
      "pistas": [
        "Lepidóptero de tonos terrosos que se posa en el suelo despejado y casi desaparece por su color.",
        "Al posarse inclina las alas hacia el sol; el reverso imita la roca y el anverso lleva una banda anaranjada."
      ],
      "info": [
        "Lepidóptero de la familia Nymphalidae, subfamilia Satyrinae.",
        "Alas de 45-55 mm; anverso pardo con banda anaranjada y ocelos; reverso gris mimético.",
        "Laderas pedregosas, dunas y brezales de la costa y del interior de Europa occidental.",
        "Una generación al año, de junio a septiembre; la oruga come gramíneas y la especie inverna como oruga.",
        "Otros sátiros pardos no tienen la banda anaranjada tan amplia en el anverso.",
        "Orienta las alas al sol para calentarse y así pasa inadvertida entre las piedras."
      ]
    },
    {
      "id": "melitaea-cinxia",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/melitaea-cinxia-1.webp",
        "img/melitaea-cinxia-2.webp"
      ],
      "nombre": "Melitaea cinxia",
      "alternativas": [
        "Doncella del llantén",
        "Doncella punteada"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Melitaea cinxia",
      "pistas": [
        "Lepidóptero anaranjado con una red negra fina y puntos oscuros en el reverso.",
        "Sus orugas negras con puntos viven en grupo sobre plantas rastreras de prados secos."
      ],
      "info": [
        "Lepidóptero de la familia Nymphalidae, subfamilia Nymphalinae.",
        "Alas de 30-40 mm, anaranjadas con malla negra y puntos negros en el reverso.",
        "Prados secos, taludes y claros con llantén; presente en casi toda Europa y en buena parte de España.",
        "Una o dos generaciones al año; la oruga come llantén y verónica y vive en grupo al principio.",
        "La doncella de ondas tiene el dibujo más fino; la de las turberas es mayor y más oscura.",
        "Sus poblaciones son un caso clásico de estudio de extinción y recolonización de hábitats."
      ]
    },
    {
      "id": "argynnis-paphia",
      "tipo": "animal",
      "categoria": "Insectos",
      "imagenes": [
        "img/argynnis-paphia-1.webp",
        "img/argynnis-paphia-2.webp"
      ],
      "nombre": "Argynnis paphia",
      "alternativas": [
        "Nacarada",
        "Mariposa nacarada"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Insecta",
      "orden": "Lepidoptera",
      "cientifico": "Argynnis paphia",
      "pistas": [
        "Lepidóptero grande y anaranjado; el macho tiene las venas oscuras muy marcadas.",
        "La hembra es más grisácea; las orugas comen violetas en claros de bosque."
      ],
      "info": [
        "Lepidóptero de la familia Nymphalidae, subfamilia Heliconiinae.",
        "Alas de 55-65 mm; macho anaranjado con venas negras y hembra más grisácea y verdosa.",
        "Claros, bordes de bosque y zarzales de Europa y Asia templada; sobre todo en el norte y centro peninsular.",
        "Una generación al año, de junio a septiembre; la oruga come violetas y la especie inverna como oruga.",
        "Otras nacaradas muestran manchas plateadas netas en el reverso; esta las tiene tenues.",
        "El macho recorre los claros en vuelo planeado y la hembra pone los huevos cerca de las violetas."
      ]
    },
    {
      "id": "ovis-musimon",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/ovis-musimon-1.webp",
        "img/ovis-musimon-2.webp"
      ],
      "nombre": "Ovis aries musimon",
      "alternativas": [
        "Muflón",
        "Muflón europeo",
        "Ovis gmelini musimon"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Artiodactyla",
      "cientifico": "Ovis aries musimon",
      "pistas": [
        "Carnero salvaje con grandes cuernos en espiral y una silla más clara en el lomo.",
        "Vive en bosques y matorrales de montaña; en España es una especie introducida para la caza."
      ],
      "info": [
        "Mamífero artiodáctilo de la familia Bovidae; se considera una subespecie asilvestrada del muflón europeo.",
        "Los machos pesan 40-50 kg y llevan cuernos curvados en espiral; el pelaje es pardo rojizo con una silla dorsal más clara.",
        "Bosques, matorrales y montañas; introducido en varias sierras españolas (Cazorla, Sierra Nevada, Pirineos y otras).",
        "Herbívoro y gregario; el celo es en otoño y las hembras paren una o dos crías en primavera.",
        "La cabra montés tiene los cuernos hacia atrás y sin espiral; el muflón luce cuernos enrollados y silla clara.",
        "Desciende de ovejas domésticas asilvestradas hace milenios; en España es especie cinegética y puede hibridar con ovejas."
      ]
    },
    {
      "id": "neomys-anomalus",
      "tipo": "animal",
      "categoria": "Mamíferos",
      "imagenes": [
        "img/neomys-anomalus-1.webp"
      ],
      "nombre": "Neomys anomalus",
      "alternativas": [
        "Musgaño de Cabrera",
        "Musaraña de agua meridional"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Mammalia",
      "orden": "Eulipotyphla",
      "cientifico": "Neomys anomalus",
      "pistas": [
        "Pequeño mamífero de pelaje negro aterciopelado que nada y bucea en arroyos con vegetación.",
        "Su mordedura paraliza a las presas: es uno de los pocos mamíferos venenosos de Europa."
      ],
      "info": [
        "Mamífero eulipotiflo de la familia Soricidae (musarañas).",
        "Mide 6-10 cm de cuerpo más la cola, con pelaje denso negro o pardo oscuro, orejas pequeñas y hocico alargado.",
        "Arroyos, acequias y humedales con vegetación densa del norte y el centro de la Península Ibérica y de buena parte de Europa.",
        "Semiacuático; come invertebrados acuáticos y pequeños vertebrados, y su saliva venenosa ayuda a paralizar presas mayores que él.",
        "El musgaño patiblanco es mayor, tiene el vientre claro y pelos natatorios en patas y cola más marcados.",
        "Tiene que comer casi sin parar por su metabolismo alto; es difícil de ver y se detecta por sus excrementos en las orillas."
      ]
    },
    {
      "id": "yersinia-pestis",
      "tipo": "histologia",
      "categoria": "Microorganismos",
      "imagenes": [
        "img/yersinia-pestis-1.webp",
        "img/yersinia-pestis-2.webp"
      ],
      "nombre": "Yersinia pestis",
      "alternativas": [
        "Y. pestis",
        "Bacilo de la peste"
      ],
      "prioridad": "C",
      "comunidades": [],
      "reino": "Bacteria",
      "grupo": "Bacterias",
      "orden": "Enterobacterales",
      "cientifico": "Yersinia pestis",
      "pistas": [
        "Bacteria corta y ovalada; la pulga de la rata la transmite al ser humano.",
        "Causó pandemias históricas; hoy se trata con antibióticos."
      ],
      "info": [
        "Bacteria Gram negativa con forma de cocobacilo; familia Yersiniaceae (orden Enterobacterales).",
        "Microscopía electrónica de barrido y de fluorescencia.",
        "Bacilos cortos aislados o en parejas, con aspecto de «alfiler de seguridad» en las tinciones.",
        "Otras especies de Yersinia son enteropatógenas y no se transmiten por pulgas.",
        "Produce factores que le permiten resistir la fagocitosis y diseminarse por los ganglios.",
        "Su reservorio son los roedores y su pulga; provoca peste bubónica, septicémica y neumónica."
      ]
    },
    {
      "id": "ilmenita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/ilmenita-1.webp",
        "img/ilmenita-2.webp"
      ],
      "nombre": "Ilmenita",
      "alternativas": [
        "Ilmenita (mena de titanio)"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Mineral negro, pesado y con brillo metálico; apenas lo atrae un imán, a diferencia de otro óxido muy magnético.",
        "De ella se extrae el metal ligero y blanco que se usa en aleaciones de aviación y en pigmentos."
      ],
      "info": [
        "Óxido de hierro y titanio, FeTiO3 (clase de los óxidos).",
        "Cristales tabulares o romboédricos, de negros a pardos; con frecuencia masivo o en granos.",
        "Negro, brillo semimetálico, raya negra, densidad 4,7 y magnetismo débil.",
        "La magnetita es muy magnética y la hematites deja raya roja; esta deja raya negra.",
        "Se forma en rocas ígneas básicas, en sus gabros, y también en arenas y rocas metamórficas.",
        "Mena de titanio para pigmentos y aleaciones; en España aparece en rocas básicas y en arenas."
      ]
    },
    {
      "id": "sillimanita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/sillimanita-2.webp"
      ],
      "nombre": "Sillimanita",
      "alternativas": [
        "Sillimanita (fibrolita)"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Agujas y fibras blanquecinas, de brillo sedoso, en haces dentro de rocas metamórficas de alto grado.",
        "Comparte fórmula con otros dos minerales; este se reconoce por su hábito fibroso y por ser muy refractario."
      ],
      "info": [
        "Nesosilicato de aluminio, Al2SiO5 (clase de los silicatos).",
        "Cristales aciculares y fibrosos, en haces o prismas alargados; blanco, gris o pardo.",
        "Brillo vítreo a sedoso, dureza 6,5-7 y densidad en torno a 3,2; muy refractario.",
        "La andalucita forma cristales cortos y la cianita es azul y laminar; las tres tienen la misma fórmula.",
        "Cristaliza en el metamorfismo de alto grado de rocas pelíticas (gneises y esquistos).",
        "Se usa en ladrillos refractarios; en España aparece en gneises y migmatitas."
      ]
    },
    {
      "id": "tetraedrita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/tetraedrita-1.webp",
        "img/tetraedrita-2.webp"
      ],
      "nombre": "Tetraedrita",
      "alternativas": [
        "Tetraedrita (panabase)"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Cristales grises de caras triangulares y brillo metálico, en filones con cuarzo y pirita.",
        "Sulfosal de cobre y antimonio; se parece mucho a otra de arsénico y solo el análisis las separa."
      ],
      "info": [
        "Sulfosal de cobre y antimonio, (Cu,Fe)12Sb4S13.",
        "Cristales tetraédricos, a veces masivos, de gris acero a negro.",
        "Brillo metálico, raya negra o parda, densidad 4,6-5,1; frágil.",
        "La tennantita es la variedad rica en arsénico y casi idéntica; la galena tiene exfoliación cúbica.",
        "Origen hidrotermal, en filones con cuarzo, pirita y galena.",
        "Mena de cobre, plata y antimonio; frecuente en los distritos mineros del sureste peninsular."
      ]
    },
    {
      "id": "proustita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/proustita-1.webp"
      ],
      "nombre": "Proustita",
      "alternativas": [
        "Proustita (plata roja arsénica)"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Cristales rojos translúcidos con brillo casi de gema, que se oscurecen al recibir la luz.",
        "Sulfosal de rojo intenso; en los filones aparece junto a otra de tono más oscuro."
      ],
      "info": [
        "Sulfosal de plata y arsénico, Ag3AsS3.",
        "Cristales romboédricos y estriados, de rojo rubí a escarlata; también masivos.",
        "Brillo adamantino, translúcida, raya roja y dureza baja (2-2,5); se oscurece con la luz.",
        "La pirargirita es más oscura y lleva antimonio; el cinabrio es más rojo y mucho más pesado.",
        "Hidrotermal de baja temperatura, en filones de plata con pirargirita y cuarzo.",
        "Mena de plata; los ejemplares clásicos vienen de Chañarcillo (Chile) y de Sajonia."
      ]
    },
    {
      "id": "bournonita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/bournonita-1.webp",
        "img/bournonita-2.webp"
      ],
      "nombre": "Bournonita",
      "alternativas": [
        "Bournonita (mena de plomo y cobre)"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Cristales grises en forma de rueda dentada o de macla en cruz, muy pesados para su tamaño.",
        "Sulfosal gris de tres metales; la galena se exfolia en cubos y esta no."
      ],
      "info": [
        "Sulfosal de plomo, cobre y antimonio, PbCuSbS3.",
        "Cristales prismáticos cortos, con maclas en «rueda de carro» o en cruz; también granudos.",
        "Gris acero, brillo metálico, raya gris oscura, densidad 5,8-5,9; frágil.",
        "La galena es cúbica y de exfoliación perfecta; la tetraedrita no lleva plomo.",
        "Hidrotermal, en filones de plomo y cobre con cuarzo y siderita.",
        "Mena menor de cobre y plomo; buenos ejemplares en Cornualles y en Bolivia."
      ]
    },
    {
      "id": "rosasita",
      "tipo": "mineral",
      "categoria": "Minerales",
      "imagenes": [
        "img/rosasita-1.webp",
        "img/rosasita-2.webp"
      ],
      "nombre": "Rosasita",
      "alternativas": [
        "Rosasita (carbonato de cobre y zinc)"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Costras esféricas de color azul verdoso, como terciopelo, sobre roca parda de hierro.",
        "Costra secundaria que efervece con ácido y aparece en la zona oxidada de las minas."
      ],
      "info": [
        "Carbonato básico de cobre y zinc, (Cu,Zn)2(CO3)(OH)2.",
        "Costras botrioidales y esféricas, rara vez cristales; azul verdoso claro.",
        "Brillo sedoso o terroso, dureza 4-4,5, densidad 4-4,3; efervesce con ácido.",
        "La auricalcita es más azul y la malaquita más verde; las tres son carbonatos de cobre.",
        "Mineral secundario, en la zona de oxidación de yacimientos de cobre y zinc.",
        "Mena menor de cobre; la mina de Ojuela (México) da los mejores ejemplares."
      ]
    },
    {
      "id": "barbatia-barbata",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/barbatia-barbata-2.webp"
      ],
      "nombre": "Barbatia barbata",
      "alternativas": [
        "Arca peluda",
        "Almeja arca"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Arcida",
      "cientifico": "Barbatia barbata",
      "pistas": [
        "Concha alargada de color pardo cubierta de pelos finos y largos.",
        "Vive fija con filamentos en grietas y bajo piedras, en fondos rocosos someros."
      ],
      "info": [
        "Bivalvo de la familia Arcidae, las arcas.",
        "Concha alargada de hasta 8 cm, parda y cubierta de finos pelos; umbo en el centro del borde superior.",
        "Fondos rocosos y grietas del Mediterráneo y del Atlántico oriental.",
        "Se fija con el biso en huecos y bajo piedras; filtra el agua para alimentarse.",
        "Arca noae es mayor y sin pelos; esta es más pequeña y de forma más alargada.",
        "Los pelos de la concha retienen sedimento y la ayudan a pasar inadvertida."
      ]
    },
    {
      "id": "flexopecten-glaber",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/flexopecten-glaber-1.webp"
      ],
      "nombre": "Flexopecten glaber",
      "alternativas": [
        "Vieira lisa"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Pectinida",
      "cientifico": "Flexopecten glaber",
      "pistas": [
        "Concha ovalada de pocas costillas finas y color variable, casi tan larga como alta.",
        "Bivalvo libre que nada abriendo y cerrando las valvas y aparece en la arena tras los temporales."
      ],
      "info": [
        "Bivalvo de la familia Pectinidae, las vieiras y volandeiras.",
        "Concha de 4-6 cm, ovalada, con 20-25 costillas finas y color variable; valvas casi iguales.",
        "Fondos de arena y fango del Mediterráneo y del Atlántico oriental, hasta unos 200 m.",
        "Bivalvo libre que nada abriendo y cerrando las valvas; se alimenta filtrando agua.",
        "Pecten maximus es mayor y con orejuelas desiguales; esta es más pequeña y de costillas finas.",
        "Sus conchas vacías aparecen con frecuencia en playas y fondos someros."
      ]
    },
    {
      "id": "glycymeris-pilosa",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/glycymeris-pilosa-1.webp",
        "img/glycymeris-pilosa-2.webp"
      ],
      "nombre": "Glycymeris pilosa",
      "alternativas": [
        "Almeja peluda"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Arcida",
      "cientifico": "Glycymeris pilosa",
      "pistas": [
        "Concha redondeada con costillas finas y un tapiz de pelos cortos y apretados.",
        "Bivalvo enterrado en arena y fango costero; sus valvas salen a veces en la orilla."
      ],
      "info": [
        "Bivalvo de la familia Glycymerididae.",
        "Concha redondeada de 4-6 cm, con costillas finas y densos pelos cortos; interior blanco con borde dentado.",
        "Arenas y fangos costeros del Mediterráneo y del Atlántico oriental.",
        "Filtradora, enterrada a poca profundidad; puede vivir muchos años.",
        "Glycymeris glycymeris no tiene pelos y es más lisa; esta es menor y peluda.",
        "Sus valvas aparecen con frecuencia en playas y fondos someros."
      ]
    },
    {
      "id": "limaria-hians",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/limaria-hians-2.webp"
      ],
      "nombre": "Limaria hians",
      "alternativas": [
        "Almeja lima"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Limida",
      "cientifico": "Limaria hians",
      "pistas": [
        "Concha blanca y frágil con costillas radiales y una escotadura junto al extremo puntiagudo.",
        "Construye nidos de filamentos entre piedras y nada batiendo las valvas; su manto es anaranjado."
      ],
      "info": [
        "Bivalvo de la familia Limidae, las almejas lima.",
        "Concha de 2-3 cm, blanca y frágil, con costillas radiales; el manto tiene tentáculos naranjas.",
        "Fondos de grava y cascajo del Atlántico y del Mediterráneo, en aguas someras.",
        "Nada batiendo las valvas y vive en nidos de filamentos de biso entre piedras.",
        "Lima lima es mayor y con costillas escamosas; esta es más pequeña y de superficie lisa.",
        "Sus nidos de filamentos forman masas que sirven de refugio a otros invertebrados."
      ]
    },
    {
      "id": "pododesmus-patelliformis",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/pododesmus-patelliformis-1.webp",
        "img/pododesmus-patelliformis-2.webp"
      ],
      "nombre": "Pododesmus patelliformis",
      "alternativas": [
        "Monia patelliformis",
        "Ostra falsa"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Bivalvia",
      "orden": "Pectinida",
      "cientifico": "Pododesmus patelliformis",
      "pistas": [
        "Concha fina y translúcida de forma irregular, pegada a conchas viejas y piedras.",
        "Se fija por un pie calcificado que deja una marca en forma de ojal en la valva."
      ],
      "info": [
        "Bivalvo de la familia Anomiidae, las ostras falsas.",
        "Concha de 2-4 cm, fina, redondeada e irregular, de color variable; vive cementada al sustrato.",
        "Fondos someros del Atlántico nordeste y del Mediterráneo, a menudo sobre otras valvas.",
        "Filtradora; se fija con un pie calcificado y vive adherida a conchas o rocas.",
        "Anomia ephippium es mayor y de colores más vivos; esta es más pequeña y redondeada.",
        "La marca de fijación tiene forma de ojal y delata su presencia en conchas vacías."
      ]
    },
    {
      "id": "neptunea-contraria",
      "tipo": "animal",
      "categoria": "Moluscos",
      "imagenes": [
        "img/neptunea-contraria-1.webp"
      ],
      "nombre": "Neptunea contraria",
      "alternativas": [
        "Caracol zurdo",
        "Buccino zurdo"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Gastropoda",
      "orden": "Neogastropoda",
      "cientifico": "Neptunea contraria",
      "pistas": [
        "Gasterópodo marino de concha crema y gruesa que gira al revés que casi todos los demás.",
        "Vive en fondos de fango profundos y se alimenta de bivalvos y de restos."
      ],
      "info": [
        "Gasterópodo de la familia Buccinidae.",
        "Concha de 6-10 cm, gruesa y de color crema, con la espira enrollada hacia la izquierda.",
        "Fondos de fango del Atlántico nordeste y del Mediterráneo occidental, entre 50 y 1000 m.",
        "Depredador y carroñero; abre o perfora bivalvos y consume restos.",
        "Casi todos los caracoles giran a la derecha; esta especie es de las pocas con la concha sinistra.",
        "Su nombre alude precisamente a ese giro contrario al habitual."
      ]
    },
    {
      "id": "munida-rugosa",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/munida-rugosa-1.webp",
        "img/munida-rugosa-2.webp"
      ],
      "nombre": "Munida rugosa",
      "alternativas": [
        "Galatea",
        "Cigala de roca"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Crustacea",
      "orden": "Decapoda",
      "cientifico": "Munida rugosa",
      "pistas": [
        "Crustáceo anaranjado de caparazón áspero y pinzas largas y espinosas, con el abdomen recogido.",
        "Vive en grietas y bajo piedras del fondo, entre 20 y 800 metros de profundidad."
      ],
      "info": [
        "Crustáceo decápodo de la familia Munididae, emparentado con las cigalas.",
        "Hasta 10-12 cm; caparazón rugoso anaranjado, pinzas espinosas y cola recogida bajo el cuerpo.",
        "Fondos de roca y grava del Atlántico nordeste y del Mediterráneo, entre 20 y 800 m.",
        "Carroñero y depredador oportunista; se esconde en grietas y bajo piedras.",
        "Galathea tiene el cuerpo más plano y colores más vivos; otras Munida son menores y más profundas.",
        "Se pesca con arrastre y aparece en lonjas del Cantábrico y de Galicia."
      ]
    },
    {
      "id": "inachus-dorsettensis",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/inachus-dorsettensis-1.webp"
      ],
      "nombre": "Inachus dorsettensis",
      "alternativas": [
        "Cangrejo decorador",
        "Cangrejo araña"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Crustacea",
      "orden": "Decapoda",
      "cientifico": "Inachus dorsettensis",
      "pistas": [
        "Crustáceo de caparazón triangular y patas largas que lleva encima algas y esponjas.",
        "Se camufla en fondos con algas y se mueve despacio, con las pinzas recogidas."
      ],
      "info": [
        "Crustáceo decápodo de la familia Inachidae, los cangrejos araña.",
        "Caparazón triangular de hasta 4 cm, con espinas y patas largas; suele llevar restos adheridos.",
        "Fondos de arena, fango y algas de 5 a 100 m del Atlántico nordeste y del Mediterráneo.",
        "Camuflado; come pequeños invertebrados y restos orgánicos.",
        "Inachus phalangium vive sobre anémonas y es más pálido; Macropodia tiene patas mucho más largas.",
        "Su caparazón sirve de soporte a algas, hidrozoos y pequeños briozoos que lo ocultan."
      ]
    },
    {
      "id": "pagurus-pubescens",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/pagurus-pubescens-1.webp",
        "img/pagurus-pubescens-2.webp"
      ],
      "nombre": "Pagurus pubescens",
      "alternativas": [
        "Ermitaño peludo",
        "Cangrejo ermitaño peludo"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Crustacea",
      "orden": "Decapoda",
      "cientifico": "Pagurus pubescens",
      "pistas": [
        "Crustáceo rojizo y velloso que vive dentro de una concha y saca patas y pinzas.",
        "Tiene las pinzas desiguales y el abdomen blando y retorcido, adaptado al interior de la concha."
      ],
      "info": [
        "Crustáceo decápodo de la familia Paguridae, los ermitaños.",
        "Hasta 3 cm; cuerpo rojizo y peludo, pinzas desiguales y abdomen blando enrollado en espiral.",
        "Fondos fríos del Atlántico norte, desde el Ártico hasta el golfo de Vizcaya; entre 10 y 300 m.",
        "Ocupa conchas vacías de gasterópodos y las cambia al crecer; es carroñero y filtrador.",
        "Pagurus bernhardus es mayor y menos peludo; otros ermitaños viven en aguas más cálidas.",
        "Puede compartir la concha con anémonas o hidrozoos que lo protegen y aprovechan sus restos."
      ]
    },
    {
      "id": "mangora-acalypha",
      "tipo": "animal",
      "categoria": "Otros artrópodos",
      "imagenes": [
        "img/mangora-acalypha-1.webp",
        "img/mangora-acalypha-2.webp"
      ],
      "nombre": "Mangora acalypha",
      "alternativas": [
        "Araña tejedora de las plantas"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Arachnida",
      "orden": "Araneae",
      "cientifico": "Mangora acalypha",
      "pistas": [
        "Arácnido pequeño con el abdomen amarillento rayado y las patas claras y espinosas.",
        "Teje telas circulares diminutas entre tallos y hojas de herbazales y jardines."
      ],
      "info": [
        "Arácnido del orden Araneae, familia Araneidae, las arañas tejedoras de tela orbicular.",
        "De 4-6 mm; abdomen amarillento con manchas y líneas oscuras, cefalotórax claro y patas espinosas.",
        "Herbazales, setos y jardines del Mediterráneo y de Europa central.",
        "Teje telas orbiculares pequeñas entre tallos; captura insectos voladores pequeños.",
        "Otras arañas de jardín son mayores y sin el dibujo rayado del abdomen.",
        "Es una de las arañas más comunes en plantas bajas y pasa fácilmente inadvertida."
      ]
    },
    {
      "id": "ophiura-ophiura",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/ophiura-ophiura-1.webp"
      ],
      "nombre": "Ophiura ophiura",
      "alternativas": [
        "Ofiura"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Ophiuroidea",
      "orden": "Ophiurida",
      "cientifico": "Ophiura ophiura",
      "pistas": [
        "Estrella de mar de disco pequeño y cinco brazos delgados, sólidos y resistentes, sin ventosas.",
        "Se entierra en la arena y se desplaza arrastrando los brazos con movimientos serpenteantes."
      ],
      "info": [
        "Equinodermo de la clase Ophiuroidea, familia Ophiuridae.",
        "Disco central de 2-3 cm y brazos delgados que alcanzan 10-15 cm de envergadura, con placas.",
        "Arenas y fangos desde la orilla hasta unos 200 m, en el Atlántico nordeste y el Mediterráneo.",
        "Detritívora y carroñera; se entierra y avanza arrastrando los brazos.",
        "Ophiothrix tiene los brazos espinosos; esta los tiene lisos y con placas visibles.",
        "Sus brazos son gruesos en la base, sólidos y relativamente inflexibles; se desplaza más despacio que otras ofiuras."
      ]
    },
    {
      "id": "spatangus-purpureus",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/spatangus-purpureus-1.webp"
      ],
      "nombre": "Spatangus purpureus",
      "alternativas": [
        "Erizo acorazonado",
        "Erizo de corazón"
      ],
      "prioridad": "B",
      "comunidades": [
        "Castilla y León"
      ],
      "reino": "Animalia",
      "grupo": "Echinoidea",
      "orden": "Spatangoida",
      "cientifico": "Spatangus purpureus",
      "pistas": [
        "Equinodermo violeta, redondeado y con un surco profundo en un extremo.",
        "Vive enterrado en arena y grava y deja el esqueleto blanco en las playas al morir."
      ],
      "info": [
        "Equinodermo de la clase Echinoidea, familia Spatangidae; erizo irregular.",
        "De 5-8 cm, púrpura, con el cuerpo acorazonado, surco anterior marcado y espinas cortas.",
        "Arenas y gravas de 20 a 400 m del Atlántico y del Mediterráneo.",
        "Vive enterrado y filtra el sedimento; los podios del surco anterior recogen las partículas.",
        "Echinocardium cordatum es más ovalado y amarillento; este es más redondeado y violeta.",
        "Su esqueleto vacío aparece en playas y es muy buscado por los coleccionistas."
      ]
    },
    {
      "id": "distomus-variolosus",
      "tipo": "animal",
      "categoria": "Otros invertebrados",
      "imagenes": [
        "img/distomus-variolosus-1.webp",
        "img/distomus-variolosus-2.webp"
      ],
      "nombre": "Distomus variolosus",
      "alternativas": [
        "Ascidia variolosa"
      ],
      "prioridad": "B",
      "comunidades": [
        "Galicia"
      ],
      "reino": "Animalia",
      "grupo": "Ascidiacea",
      "orden": "Stolidobranchia",
      "cientifico": "Distomus variolosus",
      "pistas": [
        "Masa rojiza y translúcida de saquitos blandos pegados a rocas y algas.",
        "Cada individuo tiene dos aberturas y el conjunto forma una costra globosa de pocos centímetros."
      ],
      "info": [
        "Urocordado de la clase Ascidiacea, familia Styelidae.",
        "Colonia de 1-2 cm de alto, rojiza y translúcida, formada por zooides globosos con puntos claros.",
        "Fondos rocosos someros del Atlántico nordeste; bajo piedras y entre algas.",
        "Cada zooide filtra agua por dos sifones; comparten una túnica común.",
        "Botryllus forma láminas planas con anillos; esta especie forma masas globosas.",
        "Los puntos rojizos de la superficie son los sifones de cada individuo de la colonia."
      ]
    },
    {
      "id": "pteridium-aquilinum",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/pteridium-aquilinum-1.webp",
        "img/pteridium-aquilinum-2.webp",
        "img/pteridium-aquilinum-3.webp"
      ],
      "nombre": "Pteridium aquilinum",
      "alternativas": [
        "Helecho común",
        "Helecho águila",
        "Falguera"
      ],
      "prioridad": "C",
      "reino": "Plantae",
      "grupo": "Helechos",
      "orden": "Dennstaedtiaceae",
      "cientifico": "Pteridium aquilinum",
      "pistas": [
        "Planta de frondes triangulares muy divididas que invade taludes y terrenos ácidos.",
        "Su rizoma profundo rebrota tras los incendios; es tóxico para el ganado."
      ],
      "info": [
        "Dennstaedtiáceas (Dennstaedtiaceae); el helecho más común.",
        "Frondes grandes, triangulares y muy divididas; rizoma subterráneo profundo; soros bajo el borde.",
        "Terrenos ácidos y degradados, taludes y claros; cosmopolita y común en toda la Península.",
        "Perenne por rizoma; se expande rápido tras los incendios y es tóxica para el ganado.",
        "Otros helechos (Athyrium, Dryopteris) tienen frondes más finas; este es grande y triangular.",
        "Invasora en pastos; contiene carcinógenos y no se come."
      ]
    },
    {
      "id": "quercus-suber",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/quercus-suber-1.webp",
        "img/quercus-suber-2.webp"
      ],
      "nombre": "Quercus suber",
      "alternativas": [
        "Alcornoque",
        "Alcornoque mediterráneo"
      ],
      "prioridad": "C",
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Fagaceae",
      "cientifico": "Quercus suber",
      "pistas": [
        "Árbol perennifolio de corteza gruesa y esponjosa que se desprende en planchas.",
        "De su corteza se sacan tapones; sus bellotas ceban al cerdo ibérico."
      ],
      "info": [
        "Fagáceas (Fagaceae), la familia de las encinas y los robles.",
        "Árbol perennifolio de corteza gruesa y corchosa muy agrietada; hojas pequeñas, duras y lobuladas.",
        "Suelos silíceos y clima suave del oeste mediterráneo; en España, Extremadura, Andalucía y Cataluña.",
        "Perenne; florece en primavera y el corcho se extrae cada 9 o 12 años sin dañar el árbol.",
        "La encina (Q. ilex) tiene hoja más dura y corteza no corchosa; el quejigo pierde la hoja.",
        "Su corcho da tapones y aislamientos; sus bellotas alimentan al cerdo ibérico."
      ]
    },
    {
      "id": "pinus-pinaster",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/pinus-pinaster-1.webp"
      ],
      "nombre": "Pinus pinaster",
      "alternativas": [
        "Pino resinero",
        "Pino marítimo",
        "Pino negral"
      ],
      "prioridad": "C",
      "reino": "Plantae",
      "grupo": "Gimnospermas",
      "orden": "Pinaceae",
      "cientifico": "Pinus pinaster",
      "pistas": [
        "Conífera de acículas largas en pares y piñas grandes, con tronco alto y corteza agrietada.",
        "Crece en suelos ácidos del oeste; de ella se saca resina y su madera sirve para vigas."
      ],
      "info": [
        "Pináceas (Pinaceae), coníferas de hoja acicular.",
        "Acículas largas y en pares; piñas cónicas grandes; corteza muy agrietada en la base; tronco alto.",
        "Suelos silíceos y clima atlántico-mediterráneo; oeste de la Península, Galicia y Andalucía atlántica.",
        "Perenne de crecimiento rápido; se repuebla bien tras los incendios y produce resina.",
        "El pino silvestre tiene acículas más cortas y piñas pequeñas; el piñonero tiene copa en parasol.",
        "Base de repoblaciones y de la industria resinera; su madera se usa en construcción."
      ]
    },
    {
      "id": "laurus-nobilis",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/laurus-nobilis-1.webp",
        "img/laurus-nobilis-2.webp",
        "img/laurus-nobilis-3.webp"
      ],
      "nombre": "Laurus nobilis",
      "alternativas": [
        "Laurel",
        "Laurel común"
      ],
      "prioridad": "C",
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Lauraceae",
      "cientifico": "Laurus nobilis",
      "pistas": [
        "Arbusto de hoja perenne, dura y aromática, con pequeñas flores y bayas negras.",
        "Sus hojas dan sabor a guisos y sopas; era la corona de los vencedores."
      ],
      "info": [
        "Lauráceas (Lauraceae), la familia del aguacate y la canela.",
        "Árbol o arbusto perennifolio de hojas coriáceas, ovales y aromáticas; flores pequeñas y bayas negras.",
        "Barrancos y bosques húmedos del Mediterráneo; en España, sureste y Baleares, y cultivado en casi todo el país.",
        "Dioico; florece a finales de invierno y sus hojas aromáticas se usan en cocina.",
        "El laurel cerezo (Prunus laurocerasus) tiene hojas más brillantes y frutos rojos; no es aromático.",
        "Símbolo de victoria en Grecia; sus hojas son condimento y contienen aceite esencial."
      ]
    },
    {
      "id": "thymus-vulgaris",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/thymus-vulgaris-1.webp",
        "img/thymus-vulgaris-2.webp"
      ],
      "nombre": "Thymus vulgaris",
      "alternativas": [
        "Tomillo",
        "Tomillo vulgar"
      ],
      "prioridad": "C",
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Lamiaceae",
      "cientifico": "Thymus vulgaris",
      "pistas": [
        "Mata leñosa y aromática de hojas diminutas y flores rosadas en espigas.",
        "Crece en matorrales secos y calizos; sus hojas aliñan guisos y su olor es intenso."
      ],
      "info": [
        "Lamiáceas (Lamiaceae), la familia de la salvia y el orégano.",
        "Mata pequeña de tallos leñosos; hojas diminutas, lineares y aromáticas; flores rosadas o blancas en espiga.",
        "Matorrales secos y soleados sobre suelos calizos; oeste del Mediterráneo y mitad este peninsular.",
        "Perenne; florece en primavera y verano, y sus aceites atraen a las abejas.",
        "El tomillo salsero (T. zygis) tiene hojas más estrechas; el orégano las lleva en corimbo.",
        "Condimento clásico y medicinal por el timol; da mieles muy apreciadas."
      ]
    },
    {
      "id": "sempervivum-tectorum",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/sempervivum-tectorum-1.webp",
        "img/sempervivum-tectorum-2.webp"
      ],
      "nombre": "Sempervivum tectorum",
      "alternativas": [
        "Siempreviva mayor",
        "Hierba puntera",
        "Siempreviva de tejados"
      ],
      "prioridad": "C",
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Crassulaceae",
      "cientifico": "Sempervivum tectorum",
      "pistas": [
        "Planta suculenta de rosetas de hojas carnosas y puntiagudas, verde-rojizas.",
        "Vive en muros y roquedos; tras florecer, la roseta que floreció se seca."
      ],
      "info": [
        "Crasuláceas (Crassulaceae), plantas suculentas.",
        "Rosetas de hojas carnosas y puntiagudas, verde-rojizas; tallo floral con flores púrpuras.",
        "Roquedos, muros y tejados; montañas del centro y sur de Europa; en España, Pirineos y montañas calizas.",
        "Perenne; se reproduce por rosetas hijas y cada roseta muere después de florecer una sola vez.",
        "Otros Sempervivum forman rosetas más pequeñas; los sedos (Sedum) tienen hojas sueltas, no en roseta.",
        "Se plantaba en tejados; usada en medicina popular para quemaduras."
      ]
    },
    {
      "id": "ulva-lactuca",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/ulva-lactuca-1.webp",
        "img/ulva-lactuca-2.webp"
      ],
      "nombre": "Ulva lactuca",
      "alternativas": [
        "Lechuga de mar",
        "Lechuguilla de mar"
      ],
      "prioridad": "C",
      "reino": "Plantae",
      "grupo": "Clorofitas",
      "orden": "Ulvaceae",
      "cientifico": "Ulva lactuca",
      "pistas": [
        "Alga verde de lámina fina y translúcida, con forma de hoja ancha y lobulada.",
        "Vive en la orilla del mar; su exceso delata aguas con muchos nutrientes."
      ],
      "info": [
        "Clorófitas (algas verdes), familia Ulvaceae.",
        "Lámina verde translúcida, delgada y lobulada, de dos capas de células; sin tallo ni raíces.",
        "Orillas marinas y estuarios, sobre rocas o flotando; cosmopolita en costas templadas.",
        "Se fija por un disco basal; crece rápido donde hay nutrientes y puede provocar mareas verdes.",
        "Otras algas verdes son tubulares o filamentosas; esta forma una lámina plana.",
        "Comestible en ensaladas y sopas; indicadora de contaminación por nutrientes."
      ]
    },
    {
      "id": "lavandula-latifolia",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/lavandula-latifolia-1.webp"
      ],
      "nombre": "Lavandula latifolia",
      "alternativas": [
        "Lavanda",
        "Espliego",
        "Lavanda de hoja ancha"
      ],
      "prioridad": "C",
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Lamiaceae",
      "cientifico": "Lavandula latifolia",
      "pistas": [
        "Mata aromática de tallos grisáceos y espigas de flores azuladas sin penacho.",
        "Crece en laderas calizas y secas; de ella se destila aceite para perfumes."
      ],
      "info": [
        "Lamiáceas (Lamiaceae), la familia del romero y el tomillo.",
        "Mata de hojas estrechas y grisáceas; espigas de flores azuladas en tallos ramificados.",
        "Matorrales calizos y soleados del Mediterráneo occidental; en España, mitad este y sur.",
        "Perenne aromática; florece en verano y su aceite esencial es rico en alcanfor.",
        "El cantueso (L. stoechas) lleva un penacho de brácteas en la espiga; esta no lo tiene.",
        "Da aceite esencial, perfumes y miel; se cultiva en campos de lavanda."
      ]
    },
    {
      "id": "quercus-robur",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/quercus-robur-1.webp",
        "img/quercus-robur-2.webp"
      ],
      "nombre": "Quercus robur",
      "alternativas": [
        "Roble común",
        "Carballo",
        "Roble"
      ],
      "prioridad": "C",
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Fagaceae",
      "cientifico": "Quercus robur",
      "pistas": [
        "Árbol caducifolio de copa amplia con hojas lobuladas que tienen dos lóbulos en la base.",
        "Sus bellotas cuelgan de un rabillo largo; crece en bosques húmedos del norte."
      ],
      "info": [
        "Fagáceas (Fagaceae), la familia de las encinas y los alcornoques.",
        "Árbol caducifolio de copa amplia; hojas lobuladas con dos aurículas en la base; bellotas en pedúnculo largo.",
        "Bosques húmedos y suelos profundos; Europa templada; en España, montañas del norte (Galicia, Asturias, País Vasco y Pirineos).",
        "Caducifolio; florece en primavera y sus bellotas maduran en otoño.",
        "El quejigo (Q. faginea) tiene hoja más pequeña y bellotas sentadas; la encina es perenne.",
        "Madera dura para muebles y toneles; sus agallas son ricas en taninos."
      ]
    },
    {
      "id": "pinus-sylvestris",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/pinus-sylvestris-1.webp",
        "img/pinus-sylvestris-2.webp"
      ],
      "nombre": "Pinus sylvestris",
      "alternativas": [
        "Pino silvestre",
        "Pino de Escocia",
        "Pino común"
      ],
      "prioridad": "C",
      "reino": "Plantae",
      "grupo": "Gimnospermas",
      "orden": "Pinaceae",
      "cientifico": "Pinus sylvestris",
      "pistas": [
        "Conífera de tronco anaranjado arriba, acículas cortas en pares y piñas pequeñas.",
        "Forma bosques de montaña en suelos ácidos; su madera clara se usa en construcción."
      ],
      "info": [
        "Pináceas (Pinaceae), coníferas de hoja acicular.",
        "Acículas cortas, verde-azuladas y en pares; piñas pequeñas; corteza anaranjada en la parte alta.",
        "Bosques de montaña y suelos ácidos; norte de Europa y Asia; en España, Pirineos, Sistema Ibérico y Sistema Central.",
        "Perenne; crece en suelos pobres y se repuebla tras los incendios.",
        "El pino resinero tiene acículas más largas y piñas mayores; el pino negro las tiene más duras.",
        "Madera apreciada y resina; es el árbol típico de los bosques boreales."
      ]
    },
    {
      "id": "erica-arborea",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/erica-arborea-1.webp",
        "img/erica-arborea-2.webp"
      ],
      "nombre": "Erica arborea",
      "alternativas": [
        "Brezo blanco",
        "Brezo arbóreo",
        "Erica"
      ],
      "prioridad": "C",
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Ericaceae",
      "cientifico": "Erica arborea",
      "pistas": [
        "Arbusto perennifolio de hojas finas y racimos de flores pequeñas en campanilla.",
        "Florece al final del invierno; de su raíz dura se han hecho pipas y mangos."
      ],
      "info": [
        "Ericáceas (Ericaceae), la familia del brezo y del arándano.",
        "Arbusto o arbolito perennifolio de hojas aciculares y flores blancas en racimos.",
        "Matorrales y bosques acidófilos; Mediterráneo y montañas de África oriental; en España, Galicia y oeste peninsular.",
        "Perenne; florece al final del invierno y principios de la primavera.",
        "El brezo común (E. scoparia) tiene flores más pequeñas y verdosas; este las tiene mayores y blancas.",
        "De su raíz se hacen pipas y carbón; su porte puede ser casi de árbol."
      ]
    },
    {
      "id": "origanum-vulgare",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/origanum-vulgare-1.webp"
      ],
      "nombre": "Origanum vulgare",
      "alternativas": [
        "Orégano",
        "Orégano común",
        "Mejorana silvestre"
      ],
      "prioridad": "C",
      "reino": "Plantae",
      "grupo": "Angiospermas",
      "orden": "Lamiaceae",
      "cientifico": "Origanum vulgare",
      "pistas": [
        "Herbácea aromática de hoja redondeada y flores rosadas agrupadas en corimbo.",
        "Crece en bordes de bosque y matorrales; es condimento de pizzas y guisos."
      ],
      "info": [
        "Lamiáceas (Lamiaceae), la familia del tomillo y la salvia.",
        "Herbácea de tallos erectos; hojas ovadas y pelosas; flores rosadas en corimbos.",
        "Matorrales, claros y bordes de bosque; Eurasia; común en toda la Península.",
        "Perenne; florece de junio a septiembre y es muy aromática.",
        "El tomillo (Thymus) tiene flores en espiga; la mejorana (O. majorana) es más dulce.",
        "Condimento de la cocina mediterránea; su aceite contiene timol y carvacrol."
      ]
    },
    {
      "id": "polytrichum-commune",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/polytrichum-commune-1.webp",
        "img/polytrichum-commune-2.webp"
      ],
      "nombre": "Polytrichum commune",
      "alternativas": [
        "Musgo de pelo",
        "Musgo grande",
        "Polytrichum"
      ],
      "prioridad": "C",
      "reino": "Plantae",
      "grupo": "Briofitas",
      "orden": "Polytrichaceae",
      "cientifico": "Polytrichum commune",
      "pistas": [
        "Briofito alto y rígido que forma céspedes densos, con hojitas finas acabadas en punta.",
        "Vive en suelos ácidos muy húmedos; su esporofito se alza sobre un pedúnculo."
      ],
      "info": [
        "Briofitas (musgos), familia Polytrichaceae.",
        "Musgo grande de tallos erectos con hojas aciculares y un casquete peludo; esporofitos altos.",
        "Suelos húmedos ácidos, turberas y bosques; cosmopolita en zonas templadas y frías.",
        "Perenne; se reproduce por esporas y forma céspedes densos.",
        "Otros musgos (Sphagnum) son más blandos y paludosos; este tiene hojas rígidas y pelo.",
        "Se ha usado para rellenar colchones y como cama de cultivo; indica humedad."
      ]
    },
    {
      "id": "fucus-vesiculosus",
      "tipo": "planta",
      "categoria": "Plantas",
      "imagenes": [
        "img/fucus-vesiculosus-1.webp",
        "img/fucus-vesiculosus-2.webp"
      ],
      "nombre": "Fucus vesiculosus",
      "alternativas": [
        "Alga vesiculosa",
        "Sargazo vejigoso",
        "Fucus"
      ],
      "prioridad": "C",
      "reino": "Plantae",
      "grupo": "Feofitas",
      "orden": "Fucaceae",
      "cientifico": "Fucus vesiculosus",
      "pistas": [
        "Talo pardo, plano y ramificado, con un nervio central y vejigas redondeadas por pares.",
        "Queda al aire en la bajamar sobre rocas; sus gases la mantienen a flote."
      ],
      "info": [
        "Feófitas (algas pardas), familia Fucaceae.",
        "Talo aplanado y ramificado con un nervio central y vesículas de flotación en pares.",
        "Zona intermareal de costas rocosas; Atlántico norte; en España, Galicia y Cantábrico.",
        "Se fija con un disco; las vejigas la mantienen erguida durante la marea.",
        "Otras algas pardas no llevan vejigas en pares; F. spiralis carece de ellas.",
        "Se usa como abono, pienso y para extraer alginatos."
      ]
    },
    {
      "id": "testudo-graeca",
      "tipo": "animal",
      "categoria": "Reptiles",
      "imagenes": [
        "img/testudo-graeca-1.webp"
      ],
      "nombre": "Testudo graeca",
      "alternativas": [
        "Tortuga mora",
        "Tortuga griega"
      ],
      "prioridad": "B",
      "comunidades": [
        "Asturias"
      ],
      "reino": "Animalia",
      "grupo": "Reptilia",
      "orden": "Testudines",
      "cientifico": "Testudo graeca",
      "pistas": [
        "Quelonio terrestre de caparazón abombado; lleva un tubérculo córneo en el muslo, junto a la cola.",
        "Vive en matorrales secos y espartales del sureste peninsular y está en peligro por la pérdida de hábitat."
      ],
      "info": [
        "Reptil quelonio de la familia Testudinidae.",
        "Caparazón abombado de hasta unos 25-30 cm, con escudos córneos bien marcados y un tubérculo en la parte posterior del muslo.",
        "Matorral seco, espartales y cultivos del sureste de la Península (Almería, Murcia) y del norte de África.",
        "Herbívora y diurna; hiberna en invierno, entra en letargo en verano y pone de 3 a 7 huevos en un hoyo.",
        "La tortuga mediterránea carece de tubérculos en los muslos y tiene una banda oscura continua en el plastrón.",
        "Sufre por la pérdida de hábitat, los incendios y las capturas; está catalogada como vulnerable en España."
      ]
    },
    {
      "id": "acanthodactylus-erythrurus",
      "tipo": "animal",
      "categoria": "Reptiles",
      "imagenes": [
        "img/acanthodactylus-erythrurus-1.webp",
        "img/acanthodactylus-erythrurus-2.webp"
      ],
      "nombre": "Acanthodactylus erythrurus",
      "alternativas": [
        "Lagartija colirroja",
        "Lagartija de dedos franjeados"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Reptilia",
      "orden": "Squamata",
      "cientifico": "Acanthodactylus erythrurus",
      "pistas": [
        "Saurio esbelto de arenales y suelos sueltos, con escamas laterales en peine en los pies.",
        "Los jóvenes lucen una cola de color rojo vivo que llama la atención sobre la arena."
      ],
      "info": [
        "Reptil escamoso de la familia Lacertidae.",
        "Cuerpo esbelto de unos 20 cm con la cola, dorso pardo con líneas claras y dedos con escamas laterales en forma de peine.",
        "Arenales, dunas, eriales y suelos pedregosos abiertos de casi toda la Península Ibérica y el norte de África.",
        "Muy activa y veloz; corre a refugiarse entre la vegetación y come insectos, sobre todo hormigas y escarabajos.",
        "Otras lagartijas de arenal tienen los dedos sin las escamas laterales en peine y la cola no rojiza.",
        "Los juveniles tienen la cola roja, que probablemente desvía la atención de los depredadores hacia esa parte que pueden perder."
      ]
    },
    {
      "id": "lacerta-bilineata",
      "tipo": "animal",
      "categoria": "Reptiles",
      "imagenes": [
        "img/lacerta-bilineata-1.webp",
        "img/lacerta-bilineata-2.webp"
      ],
      "nombre": "Lacerta bilineata",
      "alternativas": [
        "Lagarto verde",
        "Lagarto verde occidental"
      ],
      "prioridad": "C",
      "reino": "Animalia",
      "grupo": "Reptilia",
      "orden": "Squamata",
      "cientifico": "Lacerta bilineata",
      "pistas": [
        "Saurio grande de color esmeralda intenso, con la garganta azul en los machos durante el celo.",
        "Vive en setos, bordes de bosque y prados húmedos del norte peninsular y del oeste de Europa."
      ],
      "info": [
        "Reptil escamoso de la familia Lacertidae; antes se consideraba parte de Lacerta viridis.",
        "Hasta 30-40 cm con la cola; verde brillante con moteado negro, garganta azulada en los machos y vientre amarillento.",
        "Setos, linderos, prados y bosques frescos del norte de la Península y del oeste de Europa.",
        "Insectívoro y heliófilo; trepa bien y se refugia en la vegetación densa; pone de 5 a 15 huevos.",
        "El lagarto verdinegro tiene el dorso verde con manchas negras y vive en zonas húmedas; el ocelado es mucho mayor y muestra ocelos azules.",
        "En el norte de España es el lagarto verde más común en setos y bordes de camino."
      ]
    },
    {
      "id": "brecha-tectonica",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "metamorfica",
      "imagenes": [
        "img/brecha-tectonica-1.webp"
      ],
      "nombre": "Brecha tectónica",
      "alternativas": [
        "Brecha de falla"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Roca hecha de trozos con puntas y aristas, pegados por polvo de la misma roca, sin cantos rodados.",
        "Se forma al rozar dos bloques a lo largo de una fractura; no la ha transportado ningún río."
      ],
      "info": [
        "Roca cataclástica (brecha de falla).",
        "Fragmentos angulosos de la roca original cementados por material triturado fino, a veces con cuarzo.",
        "Clastos angulosos de tamaños muy dispares, sin estratificación ni orden.",
        "El conglomerado tiene cantos redondeados y se depositó en agua; aquí están rotos y en su sitio.",
        "Se genera por trituración mecánica en fallas y zonas de cabalgamiento.",
        "Marca las fracturas y canaliza fluidos; ejemplos en el Pirineo, las Béticas y el túnel del Fumat (Mallorca)."
      ]
    },
    {
      "id": "ofita",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "ignea",
      "imagenes": [
        "img/ofita-1.webp"
      ],
      "nombre": "Ofita",
      "alternativas": [
        "Ofita (dolerita)",
        "Dolerita"
      ],
      "prioridad": "B",
      "comunidades": [
        "Cantabria"
      ],
      "pistas": [
        "Roca oscura y muy dura, de grano fino, con cristales alargados que se cruzan en todas direcciones.",
        "Aparece en filones y mantos entre capas; en España se ha usado mucho en pavimentos y fachadas."
      ],
      "info": [
        "Roca ígnea subvolcánica básica (dolerita).",
        "Plagioclasa cálcica y augita, con algo de olivino y minerales opacos.",
        "Textura ofítica: tablillas de plagioclasa entrecruzadas con cristales de piroxeno; grano fino o medio.",
        "El basalto es más fino y el gabro más grueso; los tres tienen la misma composición básica.",
        "Cristaliza en intrusiones someras: filones, sills y diques.",
        "Áridos y piedra de construcción; abunda en el País Vasco, Cantabria y los Pirineos."
      ]
    },
    {
      "id": "basanita",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "ignea",
      "imagenes": [
        "img/basanita-1.webp"
      ],
      "nombre": "Basanita",
      "alternativas": [
        "Basanita (roca alcalina)"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Roca volcánica negra con granos verdes de olivino; a veces lleva pequeñas cavidades rellenas.",
        "Roca volcánica pobre en sílice: además de feldespato cálcico lleva un feldespatoide, y por eso es tan oscura."
      ],
      "info": [
        "Roca ígnea volcánica alcalina.",
        "Plagioclasa cálcica, augita, olivino y nefelina; puede llevar leucita.",
        "Textura porfídica o afanítica, a menudo vesicular, con matriz microcristalina negra.",
        "El basalto no tiene feldespatoide y la tefrita no lleva olivino; se separan al microscopio.",
        "Lavas alcalinas de intraplaca y de volcanes alcalinos.",
        "Áridos; en España aparece en el vulcanismo neógeno del Levante y en Canarias."
      ]
    },
    {
      "id": "lamprofido",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "ignea",
      "imagenes": [
        "img/lamprofido-1.webp"
      ],
      "nombre": "Lamprófido",
      "alternativas": [
        "Camptonita"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Roca de dique, oscura, con cristales grandes y brillantes de mica y anfíbol en una pasta muy fina.",
        "Magma profundo rico en volátiles; forma filones estrechos que cortan otras rocas."
      ],
      "info": [
        "Roca ígnea filoniana alcalina (lamprófido).",
        "Anfíbol, mica oscura, olivino y piroxeno en una matriz fina con feldespato y feldespatoide.",
        "Textura porfídica: fenocristales grandes y brillantes en una pasta microcristalina.",
        "El basalto tiene menos mica y anfíbol y su pasta es más uniforme.",
        "Se emplaza en diques y chimeneas, con magma profundo rico en agua y dióxido de carbono.",
        "Indican magmatismo profundo; en España son raros y aparecen en zonas volcánicas neógenas."
      ]
    },
    {
      "id": "tephrita",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "ignea",
      "imagenes": [
        "img/tephrita-1.webp",
        "img/tephrita-2.webp"
      ],
      "nombre": "Tefrita",
      "alternativas": [
        "Tefrita (roca alcalina)"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Roca gris oscura con huecos redondos rellenos de minerales claros; muy pobre en sílice.",
        "Roca volcánica con feldespatoide; se distingue de las basanitas por el olivino."
      ],
      "info": [
        "Roca ígnea volcánica alcalina.",
        "Plagioclasa cálcica, augita y feldespatoide (nefelina o leucita), sin cuarzo.",
        "Textura porfídica o microcristalina, con vacuolas rellenas de ceolitas o calcita.",
        "La basanita lleva olivino; el basalto tiene vidrio o cuarzo y carece de feldespatoide.",
        "Lavas alcalinas de volcanes intraplaca; el Vesubio es un ejemplo clásico.",
        "Áridos y material de construcción; en España aparece en el vulcanismo del Levante."
      ]
    },
    {
      "id": "potasa",
      "tipo": "roca",
      "categoria": "Rocas",
      "grupo": "sedimentaria",
      "imagenes": [
        "img/potasa-1.webp"
      ],
      "nombre": "Roca potásica (silvinita)",
      "alternativas": [
        "Potasa",
        "Silvinita",
        "Carnalita"
      ],
      "prioridad": "C",
      "comunidades": [],
      "pistas": [
        "Sal roca de colores rojos y blancos, amarga, que se disuelve en agua y se raya con la uña.",
        "Evaporita rica en el elemento que abona los cultivos; se extrae en minas de Cataluña y Navarra."
      ],
      "info": [
        "Roca evaporítica (sal potásica).",
        "Halita con silvina (KCl) y carnalita (KMgCl3·6H2O); los tonos rojos vienen de óxidos de hierro.",
        "Cristalina, translúcida, muy blanda y soluble; sabor salado y amargo.",
        "La halita es incolora y no lleva potasio; estas sales sí.",
        "Precipita al evaporarse salmueras ricas en potasio en cuencas cerradas.",
        "Fertilizantes potásicos; minas de Suria y Cardona (Cataluña) y de Navarra."
      ]
    }
  ]
};

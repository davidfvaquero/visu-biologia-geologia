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
      "id": "tejido-pancreatico",
      "tipo": "histologia",
      "categoria": "Histología",
      "imagenes": [
        "img/tejido-pancreatico-1.webp"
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
        "El epitelio simple columnar tiene todos los núcleos a la misma altura y no todos ciliados.",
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
        "Dos tejidos conductores juntos: uno lleva agua hacia arriba, el otro alimentos hacia abajo.",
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
        "img/macroglossum-stellatarum-2.webp",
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
        "Ninguna otra mariposa española se queda suspendida en el aire delante de la flor.",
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
        "Unos 10 mm, rojo vivo con manchas negras; alas cortas, así que no vuela.",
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
      "grupo": "Ciliados",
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
        "Gasterópodo terrestre de la familia Subulinidae.",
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
        "Caparazón ovalado, más largo que ancho, y dos antenas largas pegadas que forman un tubo.",
        "Se entierra en arena de fondos someros y solo asoma el tubo; sus pinzas son pequeñas."
      ],
      "info": [
        "Crustáceo decápodo de la familia Corystidae.",
        "Caparazón ovalado y alargado con el borde espinoso; antenas muy largas fusionadas en tubo.",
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
        "Crustáceo decápodo de la familia Portunidae.",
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
      "orden": "Valvatida",
      "cientifico": "Echinaster sepositus",
      "pistas": [
        "Cinco brazos gruesos de color rojo anaranjado y superficie lisa, sobre rocas y praderas marinas.",
        "Regenera los brazos perdidos; come pequeños invertebrados y carroña del fondo."
      ],
      "info": [
        "Equinodermo de la clase Asteroidea, familia Echinasteridae.",
        "Estrella de 10-15 cm con cinco brazos cilíndricos y superficie rugosa, rojo-anaranjada.",
        "Fondos rocosos y praderas de fanerógamas marinas; Mediterráneo y Atlántico oriental.",
        "Depredador y carroñero; se reproduce sexualmente y regenera brazos perdidos.",
        "Otras estrellas mediterráneas son moradas o con placas marcadas; esta es roja y lisa.",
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
    }
  ]
};

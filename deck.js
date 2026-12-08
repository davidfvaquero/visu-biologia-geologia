// Colección de VISU BIOLOGIA Y GEOLOGIA.
// Cada tarjeta:
//   id           clave fija para las estadísticas (no cambiarla una vez creada)
//   tipo         decide los rótulos de la ficha y la colección. Uno de:
//                fosil, mineral, roca, ser-vivo, estructura-geologica, espacio, planta, hongo-liquen, animal, histologia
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
    }
  ]
};

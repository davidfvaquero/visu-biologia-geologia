# Muestras del lote 1501-1600

## Lote 16 · Plantas, hongos y líquenes (tarjeta t_165e2478, perfil deepseek)

Cupo de la tarjeta: Plantas 14, Hongos y líquenes 4 (~18). Se entregan **12 muestras y 27 fotos**: Plantas 11, Hongos y líquenes 1.

Ninguna fila quedaba en `lotes/pendientes-foto/Plantas.json` ni `lotes/pendientes-foto/Hongos.json` (ambos vacíos). Se recorrieron las filas B y C libres de `claude/visu-total-lista.md` de los dos grupos, comprobando sinónimos y erratas contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/`.

| id | tipo | Grupo | Prioridad | Fotos | Origen de las fotos |
| --- | --- | --- | --- | --- | --- |
| alaria-esculenta | planta | Plantas | C | 2 | iNaturalist: obs. 35737716 (CC BY, prokhozhyj) + Commons: File:Dabberlocks (Alaria esculenta) - Port Rexton, Newfoundland 2019-08-14.jpg (CC BY-SA 4.0, Ryan Hodnett) |
| chara-globularis | planta | Plantas | C | 3 | Commons: File:Chara globularis 151981750.jpg, 151981737.jpg y 151981680.jpg (CC BY 4.0, Юлия) |
| equisetum-ramosissimum | planta | Plantas | C | 2 | Commons: File:Equisetum ramosissimum kz05.jpg (CC BY-SA 4.0) y kz10.jpg (CC BY 4.0), Krzysztof Ziarnek, Kenraiz |
| isoetes-histrix | planta | Plantas | C | 3 | iNaturalist: obs. 4373986 (CC BY, pjd1) y obs. 330079681 / 330208326 (CC BY, flaviensaboureau) |
| isoetes-velata | planta | Plantas | C | 1 | Commons: File:Isoetes velata Puech Rebéquier II-2004.JPG (CC BY-SA 3.0, Laurenç MARSOL) |
| mesophyllum-lichenoides | planta | Plantas | C | 2 | iNaturalist: obs. 335115760 y 266960124 (CC0, aqualydon / swimjamie) |
| nitella-flexilis | planta | Plantas | C | 2 | Commons: File:Nitella flexilis sl11.jpg y sl16.jpg (CC BY-SA 4.0, Stefan.lefnaer); barras de escala recortadas |
| nitella-opaca | planta | Plantas | C | 2 | Commons: File:Nitella opaca in Greece 188233896.jpg (CC BY 4.0, Andre Hosper) y File:Nitella opaca in Spain 474152682.jpg (CC BY 4.0, Daniel Castanhal García) |
| palmaria-palmata | planta | Plantas | C | 3 | iNaturalist: obs. 88981229 y 383145802 (CC BY, ianmanning) y obs. 83584842 (CC BY, marilynebdubois) |
| sargassum-fusiforme | planta | Plantas | C | 3 | iNaturalist: obs. 1725706 (CC BY, harumkoh, dos fotos) + Commons: File:ヒジキ Sargassum fusiforme (52401230327).jpg (CC BY 2.0, merec0) |
| zygnema-sp | planta | Plantas | C | 2 | Commons: File:Zygnema.jpg (CC BY-SA 4.0, Klára Plíhalová) y File:Bancsó 2021 Fig 10-11 Zygnema sp.jpg (CC BY 4.0, Sándor Bancsó); barra de escala recortada |
| caloplaca-cerina | hongo-liquen | Hongos y líquenes | B | 2 | Commons: File:Caloplaca cerina 462375440.jpg (CC BY 4.0, Dmitry Ivanov) y File:Caloplaca cerina 67233594.jpg (CC BY 4.0, aarongunnar) |

- **Selección**: las filas B libres de Plantas eran erratas de especies ya publicadas (`drosera-rotudifolia` = *Drosera rotundifolia*, `vaccinum-mytilus` = *Vaccinium myrtillus*, `gramínea:-bromus` = *Bromus sterilis*) o no eran plantas (`jacinto-de` es el cuarzo jacinto de Compostela; `lingulodinium-polyedra` y `oscillatoria-limosa` son microorganismos). `sea-lettuce` es *Ulva lactuca*, ya publicada. Por eso casi todo lo que entra es prioridad C.
- **Hongos y líquenes**: las 50 filas del grupo están publicadas salvo `emandinea-punctata` (*Amandinea punctata*, ya estaba en `deck.js` desde el lote 0601-0700), `ramalina-delicata` (sin fotos en Commons ni iNaturalist), `garantiana-sp.` (es un ammonites, no un hongo) y la fila genérica `caloplaca`, que se cubre aquí con *Caloplaca cerina*. No quedan más líquenes libres con foto.
- **Fuera por falta de foto limpia y segura**: `arame` (*Eisenia bicyclis*), `kombu` (*Saccharina japonica*) y `dulse-palmata` (misma especie que `palmaria-palmata`, publicada) solo tienen fotos de producto seco o de alga no reconocible; `isoetes-setacea` (*Isoetes setaceum*) solo tiene una foto en Commons y no se puede confirmar la especie; `mougeotia-sp`, `zygnema-sp` y `lingulodinium-polyedra` son microalgas cuyas imágenes útiles llevan barras de escala con números. Se aplica la regla «mejor menos muestras que fotos dudosas»: no se añaden a `lotes/pendientes-foto/` porque no tienen ficha ni pistas escritas.
- **Nombres**: `Isoetes velata` se publica así (la lista traía «Isoetes Setacea/Velata» en femenino); en `alternativas` va `Isoetes velatum`. `Caloplaca cerina` lleva `Caloplaca` como alternativa porque la fila de la lista era solo el género. Ningún id duplicado.
- **Fotos**: 27 imágenes de Wikimedia Commons e iNaturalist (CC0, CC BY, CC BY-SA, dominio público), ~700-800 px de lado mayor y ≤90 KB, con fondo natural conservado. Se revisaron a ojo en hojas de contacto (≤8 por hoja) y a tamaño final; se descartaron las que tenían manos, etiquetas, dibujos o ejemplar diminuto, y se recortaron las barras de escala con texto de `nitella-flexilis` y `zygnema-sp`. Ninguna pasó a `img/dudosas/`. Crédito individual en `creditos.json`.
- `python3 herramientas/validar_lote.py 1501-1600`: sin fallos en estas 12 muestras (los fallos que quedan son de fragmentos de otras tarjetas de la misma carpeta, con ids ya montados en `deck.js`).

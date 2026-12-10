# Muestras del lote 0901-1000 — Vertebrados (grupo: deepseek)

Cupo de la tarjeta: Peces 6, Anfibios y Reptiles 4, Aves 10, Mamíferos 3 (~23). Primero las muestras que quedaban en `lotes/pendientes-foto/` de estos grupos y después prioridad B y C de `claude/visu-total-lista.md`. Sinónimos y duplicados comprobados contra `deck.js`, `lotes/*/*.json` y `lotes/pendientes-foto/` antes de redactar. Fotos CC0/CC BY de iNaturalist, depuradas con `herramientas/depurar_foto.py` en modo recorte (fondo natural conservado), ~800 px y ≤90 KB.

| id | tipo | nombre | prioridad | grupo/lista | fotos | créditos |
|----|------|--------|-----------|-------------|-------|----------|
| pollachius-virens | animal | Pollachius virens | C | Peces | 3 | OK |
| sardinella-maderensis | animal | Sardinella maderensis | C | Peces | 3 | OK |
| sardinella-aurita | animal | Sardinella aurita | C | Peces | 3 | OK |
| brosme-brosme | animal | Brosme brosme | C | Peces | 2 | OK |
| pelobates-fuscus | animal | Pelobates fuscus | C | Anfibios | 3 | OK |
| podarcis-bocagei | animal | Podarcis bocagei | C | Reptiles | 3 | OK |
| psammodromus-hispidus | animal | Psammodromus hispanicus | C | Reptiles | 3 | OK |
| podarcis-carbonelli | animal | Podarcis carbonelli | C | Reptiles | 3 | OK |
| clanga-heliaca | animal | Aquila heliaca | C | Aves | 3 | OK |
| alectoris-chukar | animal | Alectoris chukar | C | Aves | 3 | OK |
| meleagris-gallopavo | animal | Meleagris gallopavo | C | Aves | 2 | OK |
| bonasa-bonasia | animal | Tetrastes bonasia | C | Aves | 3 | OK |
| falco-cherrug | animal | Falco cherrug | C | Aves | 2 | OK |
| falco-rusticolus | animal | Falco rusticolus | C | Aves | 3 | OK |
| gyps-rueppelli | animal | Gyps rueppelli | C | Aves | 3 | OK |
| haliaeetus-albicilla | animal | Haliaeetus albicilla | C | Aves | 2 | OK |
| circus-macrourus | animal | Circus macrourus | C | Aves | 3 | OK |
| aquila-nipalensis | animal | Aquila nipalensis | C | Aves | 3 | OK |
| phascolarctos-cinereus | animal | Phascolarctos cinereus | B | Mamíferos | 3 | OK |
| gorilla-gorilla | animal | Gorilla gorilla | C | Mamíferos | 2 | OK |
| equus-asinus | animal | Equus africanus asinus | B | Mamíferos | 2 | OK |

Notas:

- `bonasa-bonasia` lleva el nombre actual *Tetrastes bonasia* con el antiguo *Bonasa bonasia* en `alternativas` y una línea que lo aclara. `psammodromus-hispidus` lleva *Psammodromus hispanicus* con el antiguo *P. hispidus* como alternativa y línea aclaratoria. `clanga-heliaca` mantiene el id de la lista con *Aquila heliaca* como nombre. `equus-asinus` entra como *Equus africanus asinus* (sinónimo *Equus asinus*).
- Peces: 4 muestras en vez de 6. `sprattus-sprattus` no entra: en iNaturalist solo hay tres fotos y todas llevan mano, regla o el ancla con etiqueta, y la API de Commons estaba limitando peticiones. Se revisaron además `argentina-sphyraena`, `mora-mora`, `molva-dypterygia`, `lepidion-lepidion` y `lepidorhombus-boscii`: sin fotos utilizables (mercado, hielo, manos) o sin ninguna foto con licencia válida. `scophthalmus-rhombus` no se repite: ya estaba publicado en `deck.js` con otro lote.
- Anfibios y Reptiles: 4 muestras en vez de 4 pedidas (1 anfibio y 3 reptiles). `podarcis-hispanicus` no entra: sus dos únicas fotos de iNaturalist son el animal en la mano.
- Aves: los 7 huecos se cubrieron con C del grupo porque el único B libre (`morus-basana`) es *Morus bassanus*, ya publicado como `morus-bassanus`.
- Mamíferos: `talpa-talpa` y `felis-pardina` son duplicados de *Talpa europaea* y *Lynx pardinus*, ya publicados; `plecotus-austriacus` sigue sin foto limpia (murciélagos en mano). Entran `gorilla-gorilla` y `equus-asinus`.
- Ninguna foto ha quedado en `img/dudosas/`: las descartadas eran claramente malas (manos, reglas, cubetas, marcas de agua, collages o animales no reconocibles).

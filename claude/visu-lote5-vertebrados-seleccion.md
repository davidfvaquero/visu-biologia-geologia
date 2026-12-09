# Selección compartida · Lote 5 VERTEBRADOS (23 muestras)

**Reparto vigente (orquestador, 2026-12-09):**

- **Parte A (deepseek, t_416c849e): Peces 6, Anfibios 2, Reptiles 2, Mamíferos 3 = 13 muestras.**
  Publicadas en `lotes/0401-0500/{Peces,Anfibios,Reptiles,Mamiferos}.json`.
- **Parte B (terra, t_6e0d0770): Aves 10** en `lotes/0401-0500/Aves.json`.

Sin solapes. `creditos.json` con read+merge; commit solo de rutas propias.

## Parte A — publicadas (13)

| Grupo | Nombre científico | id | Prioridad | Origen |
|---|---|---|---|---|
| Peces | Cottus gobio | `cottus-gobio` | B | pendiente |
| Peces | Capros aper | `capros-aper` | C | C |
| Peces | Scophthalmus maximus | `scophthalmus-maximus` | C | C |
| Peces | Pollachius pollachius | `pollachius-pollachius` | C | C |
| Peces | Ciliata mustela | `ciliata-mustela` | C | C |
| Peces | Gaidropsarus mediterraneus | `gaidropsarus-mediterraneus` | C | C |
| Anfibios | Discoglossus galganoi | `discoglossus-galganoi` | C | C |
| Anfibios | Pelobates cultripes | `pelobates-cultripes` | C | C |
| Reptiles | Lacerta viridis | `lacerta-viridis` | B | pendiente |
| Reptiles | Iberolacerta monticola | `iberolacerta-monticola` | B | B |
| Mamíferos | Galemys pyrenaicus | `galemys-pyrenaicus` | B | B |
| Mamíferos | Monachus monachus | `monachus-monachus` | B | B |
| Mamíferos | Talpa europaea | `talpa-europaea` | B | B |

## Parte B — aves (10)

`aegypius-monachus`, `alectoris-rufa`, `apus-apus`, `aquila-adalberti`, `aquila-fasciata`,
`circus-aeruginosus`, `gypaetus-barbatus`, `gyps-fulvus`, `hirundo-rustica`, `macronectes-giganteus`.

## Criterio y cambios

1. Primero pendientes con ficha: `cottus-gobio` (Peces) y `lacerta-viridis` (Reptiles).
2. Prioridad B no presente en `deck.js` ni en `lotes/*`, comprobando sinónimos. Descartados por duplicado:
   `felis-pardina` (=Lynx pardinus), `morus-basana` (=Morus bassanus), `lacerta-lepida` (=Timon lepidus),
   `bufo-calamita` (=Epidalea calamita), `percnopterus-percnopterus` (=Neophron percnopterus); sin especie o
   sin foto posible: `crocodylus-sp.`, `huellas-de`, `carcharodon-megalodon`.
3. Se completa con prioridad C de fauna ibérica con foto limpia disponible.
4. `chelidonichthys-cuculus` y `taurulus-bubalis` (B, Peces) quedan fuera: no hay una sola foto limpia.
5. `triturus-vulgaris` (B) se descarta por distribución: *Lissotriton vulgaris* no vive en la Península;
   entra `pelobates-cultripes` (C). `merluccius-merluccius` (C) se cambia por peces con foto en el hábitat.


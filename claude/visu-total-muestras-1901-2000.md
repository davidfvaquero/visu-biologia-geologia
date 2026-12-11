# Lote 1901-2000 — muestras

## Lote 20 · Histología y microorganismos (t_3fddffd0, deepseek) — 2026-12-11

Cupo de la tarjeta: Histología 5, Microorganismos 3 (~8). Se entregan **5 muestras y 10 fotos**, todas de Histología; Microorganismos no suma (ver abajo). Las cinco son cortes clásicos que faltaban en `deck.js`, todas de prioridad C, con dos micrografías cada una de Wikimedia Commons.

| id | tipo | Grupo | Prioridad | Fotos | Origen de las fotos |
| --- | --- | --- | --- | --- | --- |
| higado | histologia | Aparato digestivo | C | 2 | Commons: Josef Reischig (CC BY-SA 3.0) |
| rinon-corteza | histologia | Aparato excretor | C | 2 | Commons: Josef Reischig (CC BY-SA 3.0) |
| bazo | histologia | Sistema linfático | C | 2 | Commons: Josef Reischig (CC BY-SA 3.0) |
| timo | histologia | Sistema linfático | C | 2 | Commons: Josef Reischig (CC BY-SA 3.0) y Nephron (CC BY-SA 3.0) |
| arteria-elastica | histologia | Aparato circulatorio | C | 2 | Commons: Otávio Astor Vaz Costa (CC BY 4.0) y Yale Rosen (CC BY-SA 2.0) |

- **Filas B y C de la lista agotadas en los dos grupos.** Las filas B libres de Histología y de Microorganismos están ya publicadas con su id normalizado (`conos-y` → `conos-y-bastones`, `sección-tubo` → `tubo-seminifero`, `tejido-pancreático` → `tejido-pancreatico`, `vorticella-sp.` → `vorticella-sp`, `virus-do` → `tobamovirus-tabaci`, etc.) o son ultraestructura y moléculas sin micrografía limpia. Por eso se completó con cortes clásicos de órgano que no estaban en `deck.js`, como en los lotes 11, 17 y 19.
- **Microorganismos no suma muestras:** el grupo tiene ya 33 muestras publicadas frente a las 25 del encargo. Las dos filas C libres (`providencia-rettgeri` y `serratia-marcescens`) siguen sin foto limpia: las placas de colonias llevan rotulador, guante o borde de placa. Quedan como estaban, ya documentadas en `claude/pendientes-foto.md`.
- **`desmosomas` y `botón-gustativo`** (Histología, B) siguen pendientes, con su ficha y pistas en `lotes/pendientes-foto/Histologia.json`. Las TEM de desmosoma de Commons miden 640×480 (mínimo 700 px) y llevan rótulos TJ/AJ/DS; del botón gustativo solo hay dibujos, macro de lengua y una SEM de papila con barra de 100 µm.
- **Recortes hechos en las fotos:** se quitó la barra de escala con texto de las cuatro micrografías de Reischig (esquina inferior) y se reencodó `timo-1` para no pasar de 80 KB. Las candidatas con rótulos, flechas, viñeta de ocular o barra sobre el tejido (esófago de Guido Fregapani, glándula suprarrenal de Jpogi, diente de Reischig) se descartaron.
- `python3 herramientas/validar_lote.py 1901-2000`: las 5 muestras pasan sin fallos (el recuento global incluye los ficheros de otras tarjetas).

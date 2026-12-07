# VISU BIOLOGÍA Y GEOLOGÍA · Paquete (sitio estático)

Adaptación estática para GitHub Pages de la app «VISU ROCAS Y MINERALES». La app se sirve desde la raíz del repositorio.

- `index.html`: la app (una sola página, sin dependencias externas salvo Google Fonts).
- `deck.js`: las muestras, cada una con su `id`, tipo, foto (`imagen`), nombre, alternativas, 2 pistas y la ficha de 6 líneas (`info`). De momento, las 67 de «VISU ROCAS Y MINERALES» tal cual (mismo `id`, misma foto, misma ficha y mismas pistas).
- `img/<id>.webp`: las fotos depuradas, con fondo transparente.
- `creditos.json`: créditos de las fotos, por `id`: `{ "autor": "…", "licencia": "…", "enlace": "…" }`. Si una muestra no aparece, su ficha no muestra crédito. Vacío por ahora (`{}`).
- `.nojekyll`: para que GitHub Pages sirva los archivos tal cual.

## Ver en local

```bash
python3 -m http.server 8000
# abrir http://localhost:8000/index.html
```

Las estadísticas se guardan **solo en este navegador** (localStorage, clave `visu-machine:estadisticas:v1`). En «Mis estadísticas» están los botones **Exportar estadísticas** e **Importar estadísticas** para pasarlas entre el móvil y el ordenador (fichero JSON o código copiable); al importar se unen muestra a muestra quedándose con el dato más reciente.

Todo el guardado pasa por un único módulo de la app (`Almacen`, con `cargar()`/`guardar()`); para conectar una cuenta en el futuro basta con cambiar ese módulo (y llamar a `fusionar()` al recibir datos remotos), sin tocar el resto de la app. Detalles en `claude/app-estadisticas-modulo.md`.

## Documentación del proyecto (`claude/`)

- `encargo.md`: encargo completo.
- `app-identifica-la-muestra.md`: cómo funciona la app original y el formato de `deck.js`.
- `app-estadisticas-modulo.md`: el módulo de guardado y el crédito de las fotos.
- `visu-pruebas.md`: pruebas automáticas (`revisar_pistas.py`, `test_session.py`, `shot_carta.py`).

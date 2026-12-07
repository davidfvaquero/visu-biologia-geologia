# VISU MACHINE (VISU ROCAS Y MINERALES) · Paquete

- `index.html`: la app (código del artefacto).
- `deck.js`: las 67 muestras, cada una con su `id`, tipo, foto (`imagen`), nombre, alternativas, 2 pistas y la ficha de 6 líneas (`info`).
- `img/<id>.webp`: las 67 fotos depuradas, con fondo transparente.
- `docs/app-identifica-la-muestra.md`: cómo funciona la app, el formato de `deck.js` y cómo añadir muestras.
- `docs/visu-pruebas.md`: las pruebas automáticas y el revisor de pistas.

Para verla en local: `python3 -m http.server` en esta carpeta y abrir `http://localhost:8000/index.html`. Fuera de Claude, las estadísticas se guardan solo en el navegador.

Versión del artefacto: 1795097824-f994 (7-12-2026).

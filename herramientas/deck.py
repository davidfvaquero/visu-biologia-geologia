#!/usr/bin/env python3
"""Carga de deck.js y normalización de texto: dueña única en Python.

`deck.js` no es JSON (cabecera de comentarios y tarjetas antiguas con claves sin comillas), así que
se lee con node; `norm()` (sin tildes, minúsculas, solo letras y números) vive aquí y la usan
`montar_deck.py`, `validar_lote.py` y `pruebas/revisar_pistas.py`, en vez de tener una copia cada uno.
"""
import json
import os
import re
import subprocess
import unicodedata

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def norm(s):
    s = unicodedata.normalize("NFD", str(s or ""))
    s = "".join(c for c in s if unicodedata.category(c) != "Mn").lower()
    s = re.sub(r"[^a-z0-9]+", " ", s).strip()
    # Mismos artículos que norm() de index.html (^(el|la|los|las|un|una|unos|unas|lo)\s+): si cambian
    # en un sitio, cambian en el otro; la app y el validador tienen que ver «es la misma respuesta».
    return re.sub(r"^(el|la|los|las|un|una|unos|unas|lo)\s+", "", s)


def cargar(ruta=None):
    """Devuelve window.DECK (dict) leyendo el fichero con node."""
    ruta = os.path.abspath(ruta or os.path.join(RAIZ, "deck.js"))
    js = "global.window={}; require(%s); console.log(JSON.stringify(window.DECK));" % json.dumps(ruta)
    return json.loads(subprocess.check_output(["node", "-e", js], text=True))


def tarjetas(ruta=None):
    return cargar(ruta)["tarjetas"]

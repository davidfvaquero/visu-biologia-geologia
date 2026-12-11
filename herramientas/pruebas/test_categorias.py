#!/usr/bin/env python3
"""Comprueba que la regla de categorías tiene una sola dueña y que no hay copias que se separen.

- La dueña es `herramientas/montar_deck.py`: los 18 grupos (`CATEGORIAS`) y `categoria_de()`.
- La app (`index.html`) solo lee el campo `categoria`; su lista `CATEGORIAS` tiene que ser la misma.
- Todas las tarjetas de `deck.js` traen una de esas categorías, y es justo la que da `categoria_de()`.

Uso: python3 herramientas/pruebas/test_categorias.py [deck.js]
"""
import os
import re
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(RAIZ, "herramientas"))
sys.path.insert(0, os.path.join(RAIZ, "herramientas", "pruebas"))
from montar_deck import CATEGORIAS, categoria_de  # noqa: E402
import revisar_pistas  # noqa: E402

fallos = 0


def mal(msg):
    global fallos
    fallos += 1
    print("FALLO:", msg)


def categorias_de_index():
    texto = open(os.path.join(RAIZ, "index.html"), encoding="utf-8").read()
    m = re.search(r"const CATEGORIAS = \[(.*?)\];", texto, re.S)
    if not m:
        raise SystemExit("no encuentro la lista CATEGORIAS en index.html")
    return re.findall(r'"([^"]+)"', m.group(1))


def main():
    index = categorias_de_index()
    if index != CATEGORIAS:
        mal("la lista CATEGORIAS de index.html no es la de montar_deck.py: %s" % index)
    deck = revisar_pistas.cargar_deck(sys.argv[1] if len(sys.argv) > 1 else os.path.join(RAIZ, "deck.js"))
    for t in deck["tarjetas"]:
        if t.get("categoria") not in CATEGORIAS:
            mal("%s: categoria %r no es uno de los 18 grupos" % (t["id"], t.get("categoria")))
            continue
        try:
            calculada = categoria_de(t)
        except SystemExit as e:
            mal(str(e))
            continue
        if calculada != t["categoria"]:
            mal("%s: deck.js dice %r y categoria_de() dice %r" % (t["id"], t["categoria"], calculada))
    print("%d tarjetas; %d grupos; la lista de index.html y montar_deck.py %s" % (
        len(deck["tarjetas"]), len(CATEGORIAS), "coinciden" if index == CATEGORIAS else "NO coinciden"))
    print("RESULTADO:", "categorias bien" if not fallos else "%d fallos" % fallos)
    sys.exit(1 if fallos else 0)


if __name__ == "__main__":
    main()

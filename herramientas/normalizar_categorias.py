#!/usr/bin/env python3
"""Rellena el campo `categoria` en las tarjetas que ya están en deck.js (idempotente).

Las tarjetas publicadas antes del campo no lo traen: aquí se deriva del `tipo` y del `grupo`
(la misma regla que usa `herramientas/montar_deck.py` al montar una tarjeta nueva). No cambia
ningún otro campo ni el orden de las tarjetas.

Uso:
  python3 herramientas/normalizar_categorias.py           # rellena deck.js
  python3 herramientas/normalizar_categorias.py --check    # solo dice cuántas faltan
"""
import os
import re
import sys

from montar_deck import CATEGORIAS, categoria_de, norm

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DECK = os.path.join(RAIZ, "deck.js")

OBJETO = re.compile(r"^    \{\n(.*?)^    \},?$", re.M | re.S)


def campo(cuerpo, nombre):
    m = re.search(r'^\s+"?%s"?:\s*"([^"]*)"' % nombre, cuerpo, re.M)
    return m.group(1) if m else ""


def rellenar(texto):
    faltan = 0

    def uno(m):
        nonlocal faltan
        cuerpo = m.group(1)
        if re.search(r'^\s+"?categoria"?\s*:', cuerpo, re.M):
            return m.group(0)
        t = {k: campo(cuerpo, k) for k in ("id", "tipo", "grupo", "reino", "orden")}
        cat = categoria_de(t)
        linea = re.search(r'^(\s+)"?tipo"?:\s*"[^"]*",\n', cuerpo, re.M)
        if not linea:
            raise SystemExit("%s: no encuentro la línea de `tipo`" % (t["id"] or "?"))
        sangria = linea.group(1)
        nuevo = cuerpo[:linea.end()] + '%s"categoria": "%s",\n' % (sangria, cat) + cuerpo[linea.end():]
        faltan += 1
        return m.group(0).replace(cuerpo, nuevo, 1)

    return OBJETO.sub(uno, texto), faltan


def main():
    texto = open(DECK, encoding="utf-8").read()
    nuevo, faltan = rellenar(texto)
    if "--check" in sys.argv[1:]:
        print("Tarjetas sin `categoria`: %d" % faltan)
        return
    if not faltan:
        print("Nada que rellenar: todas las tarjetas de deck.js ya tienen `categoria`.")
        return
    open(DECK, "w", encoding="utf-8").write(nuevo)
    print("Añadida `categoria` a %d tarjetas de deck.js con los %d grupos del encargo." % (faltan, len(CATEGORIAS)))


if __name__ == "__main__":
    main()

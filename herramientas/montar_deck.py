#!/usr/bin/env python3
"""Une los fragmentos lotes/<lote>/*.json en deck.js.

- No toca las tarjetas que ya están (mismo id, foto, ficha y pistas) ni reordena los ids: las
  nuevas se añaden al final, en orden (lote, fichero, posición dentro del array).
- Idempotente: si un id ya está en deck.js, se salta.
- Los lotes que empiezan por «_» (p. ej. `_prueba`) no se montan.

Uso:
  python3 herramientas/montar_deck.py                 # monta todos los lotes que no empiecen por «_»
  python3 herramientas/montar_deck.py 0001-0100        # solo ese lote
  python3 herramientas/montar_deck.py deck.js 0001-0100
"""
import json
import os
import subprocess
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LOTES = os.path.join(RAIZ, "lotes")


def ids_deck(ruta):
    js = "global.window={}; require(%s); console.log(JSON.stringify(window.DECK));" % json.dumps(os.path.abspath(ruta))
    deck = json.loads(subprocess.check_output(["node", "-e", js], text=True))
    return [t["id"] for t in deck["tarjetas"]]


def fragmentos(lotes):
    """[(ruta, [tarjeta, ...])] en orden (lote, fichero)."""
    if lotes:
        dirs = [os.path.join(LOTES, l) for l in lotes]
    elif os.path.isdir(LOTES):
        dirs = [os.path.join(LOTES, d) for d in sorted(os.listdir(LOTES)) if not d.startswith("_")]
    else:
        dirs = []
    out = []
    for d in dirs:
        if not os.path.isdir(d):
            continue
        for f in sorted(os.listdir(d)):
            if not f.endswith(".json"):
                continue
            datos = json.load(open(os.path.join(d, f), encoding="utf-8"))
            tarjetas = datos if isinstance(datos, list) else datos.get("tarjetas", [])
            out.append((os.path.join(d, f), tarjetas))
    return out


def tarjeta_js(t):
    # sangrado a 4 espacios, como las tarjetas que ya hay en deck.js
    return "\n".join("    " + ln for ln in json.dumps(t, ensure_ascii=False, indent=2).splitlines())


def main():
    args = sys.argv[1:]
    deck_path = args[0] if args and args[0].endswith(".js") else os.path.join(RAIZ, "deck.js")
    lotes = [a for a in args if not a.endswith(".js")]
    ids = ids_deck(deck_path)
    nuevas = []
    for _ruta, tarjetas in fragmentos(lotes):
        for t in tarjetas:
            tid = t.get("id")
            if tid in ids or any(n.get("id") == tid for n in nuevas):
                continue
            nuevas.append(t)
    if not nuevas:
        print("Nada nuevo que montar: deck.js ya tiene las %d muestras." % len(ids))
        return
    texto = open(deck_path, encoding="utf-8").read()
    corte = texto.rstrip().rfind("\n  ]")
    if corte < 0:
        raise SystemExit("No encuentro el final de `tarjetas` en %s" % deck_path)
    bloque = ",\n" + ",\n".join(tarjeta_js(t) for t in nuevas)
    open(deck_path, "w", encoding="utf-8").write(texto[:corte] + bloque + texto[corte:])
    print("Añadidas %d muestras a %s: %s" % (len(nuevas), os.path.relpath(deck_path, RAIZ), ", ".join(t["id"] for t in nuevas)))


if __name__ == "__main__":
    main()

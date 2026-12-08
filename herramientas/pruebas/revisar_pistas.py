#!/usr/bin/env python3
"""Revisa las pistas de deck.js (o de un JSON {id: [p1, p2]}).

Comprueba que cada tarjeta tenga 2 pistas no vacías, de 120 caracteres como mucho, y que ninguna
contenga el nombre de la muestra ni una respuesta aceptada (raíces de 4+ letras de las palabras
del nombre y de las alternativas, quitando palabras genéricas).

Uso: python3 revisar_pistas.py deck.js [pistas.json]

La función `problemas(t)` devuelve la lista de fallos de una tarjeta; la reutiliza
`herramientas/validar_lote.py`.
"""
import json
import os
import re
import subprocess
import sys
import unicodedata

# palabras de las alternativas que describen pero no identifican la muestra
GENERICAS = {
    "piedra", "pista", "huella", "rastro", "roca", "roja", "granitica", "bandeado", "anfibolica",
    "hornblenda", "granate", "granatifera", "olivinico", "sacaroideo", "bioclastica", "organogena",
    "gasteropodos",
}


def norm(s):
    s = unicodedata.normalize("NFD", str(s))
    s = "".join(c for c in s if unicodedata.category(c) != "Mn").lower()
    return re.sub(r"[^a-z0-9]+", " ", s).strip()


def cargar_deck(ruta):
    js = "global.window={}; require(%s); console.log(JSON.stringify(window.DECK));" % json.dumps(os.path.abspath(ruta))
    return json.loads(subprocess.check_output(["node", "-e", js], text=True))


def raices(t):
    rs = set()
    for frase in [t["nombre"]] + list(t.get("alternativas") or []):
        for w in norm(frase).split():
            if len(w) < 4 or w in GENERICAS or w in {"con", "del", "las", "los"}:
                continue
            rs.add(w[:6] if len(w) >= 6 else w)
    return rs


def problemas(t, externas=None):
    """Devuelve la lista de fallos de las pistas de una tarjeta (vacía si están bien)."""
    ps = (externas or {}).get(t["id"], t.get("pistas"))
    if not isinstance(ps, list) or len(ps) != 2 or not all(isinstance(p, str) and p.strip() for p in ps):
        return ["no tiene 2 pistas"]
    fallos = []
    for k, p in enumerate(ps, 1):
        if len(p) > 120:
            fallos.append("pista %d demasiado larga (%d caracteres)" % (k, len(p)))
        texto = " " + norm(p) + " "
        for r in raices(t):
            hit = (" " + r) in texto if len(r) < 5 else r in texto
            if hit:
                fallos.append("pista %d contiene «%s»: %s" % (k, r, p))
    return fallos


def main():
    deck = cargar_deck(sys.argv[1] if len(sys.argv) > 1 else "./deck.js")
    externas = json.load(open(sys.argv[2], encoding="utf-8")) if len(sys.argv) > 2 else None
    nproblemas = 0
    for t in deck["tarjetas"]:
        for f in problemas(t, externas):
            print("PROBLEMA: %s %s" % (t["id"], f)); nproblemas += 1
    sobran = set(externas or {}) - {t["id"] for t in deck["tarjetas"]}
    for s in sorted(sobran):
        print("SOBRA: %s no está en deck.js" % s); nproblemas += 1
    n = len(deck["tarjetas"])
    largos = sorted(((len(p), t["id"]) for t in deck["tarjetas"] for p in ((externas or {}).get(t["id"], t.get("pistas")) or [])), reverse=True)[:3]
    print("%d tarjetas revisadas; pistas más largas: %s" % (n, largos))
    print("RESULTADO:", "pistas bien" if not nproblemas else "%d problemas" % nproblemas)
    sys.exit(1 if nproblemas else 0)


if __name__ == "__main__":
    main()

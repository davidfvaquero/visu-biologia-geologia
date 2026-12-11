#!/usr/bin/env python3
"""Une los fragmentos lotes/<lote>/*.json en deck.js.

- No toca las tarjetas que ya están (mismo id, foto, ficha y pistas) ni reordena los ids: las
  nuevas se añaden al final, en orden (lote, fichero, posición dentro del array).
- A cada tarjeta nueva le pone `categoria` (uno de los 18 grupos del encargo) después de `tipo`: si el
  fragmento la trae, se respeta; si no, se deriva del tipo y del grupo (ver `categoria_de`).
- Idempotente: si un id ya está en deck.js, se salta.
- El lote es obligatorio: monta exactamente los que le pides, también si empiezan por «_» (por eso se
  nombran uno a uno: los lotes sin verificar no se montan).

Uso:
  python3 herramientas/montar_deck.py 0001-0100               # solo ese lote
  python3 herramientas/montar_deck.py 0001-0100 0101-0200     # varios
  python3 herramientas/montar_deck.py deck.js 0001-0100
"""
import json
import os
import re
import subprocess
import sys
import unicodedata

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LOTES = os.path.join(RAIZ, "lotes")

# Los 18 grupos del encargo (claude/encargo.md). Es el campo `categoria`: el menú del inicio y los
# recuentos usan estos nombres; el detalle reino › grupo › orden se queda en La colección.
CATEGORIAS = [
    "Minerales", "Rocas", "Estructuras y relieve", "Espacio", "Fósiles", "Plantas",
    "Hongos y líquenes", "Insectos", "Otros artrópodos", "Moluscos", "Otros invertebrados",
    "Peces", "Anfibios", "Reptiles", "Aves", "Mamíferos", "Histología", "Microorganismos",
]

# tipo -> categoría (los tipos que no dependen del grupo)
POR_TIPO = {
    "mineral": "Minerales",
    "roca": "Rocas",
    "estructura-geologica": "Estructuras y relieve",
    "espacio": "Espacio",
    "fosil": "Fósiles",
    "planta": "Plantas",
    "hongo-liquen": "Hongos y líquenes",
}

# grupo u orden (normalizado) -> categoría, para animales y seres vivos antiguos
POR_GRUPO = [
    (("insecta", "insectos", "hexapoda"), "Insectos"),
    (("arthropoda", "arachnida", "aracnidos", "crustacea", "crustaceos", "malacostraca",
      "chilopoda", "diplopoda", "myriapoda", "miriapodos", "merostomata", "pycnogonida"), "Otros artrópodos"),
    (("mollusca", "bivalvia", "gastropoda", "cephalopoda", "scaphopoda", "polyplacophora",
      "cefalopodos", "moluscos"), "Moluscos"),
    (("porifera", "cnidaria", "anthozoa", "scyphozoa", "hydrozoa", "ctenophora", "annelida",
      "polychaeta", "oligochaeta", "hirudinea", "echinodermata", "asteroidea", "echinoidea",
      "holothuroidea", "ophiuroidea", "crinoidea", "bryozoa", "brachiopoda", "platyhelminthes",
      "nematoda", "nematelmintos", "rotifera", "invertebrados"), "Otros invertebrados"),
    (("actinopterygii", "chondrichthyes", "osteichthyes", "sarcopterygii", "elasmobranchii",
      "peces"), "Peces"),
    (("amphibia", "anfibios", "anura", "caudata", "gymnophiona"), "Anfibios"),
    (("reptilia", "reptiles", "squamata", "testudines", "crocodilia", "rhynchocephalia"), "Reptiles"),
    (("aves",), "Aves"),
    (("mammalia", "mamiferos"), "Mamíferos"),
]

# Palabras que, en un corte histológico, delatan un microorganismo o un protista al microscopio.
MICRO = ("bacteria", "bacterias", "cianobacteria", "cianobacterias", "ciliado", "ciliados",
         "protoctista", "protista", "protozoo", "protozoos", "arquea", "arqueas",
         "microorganismo", "microorganismos", "virus", "viricete", "viricetes", "viridae",
         "heunggongvirae")


def norm(s):
    s = unicodedata.normalize("NFD", str(s or ""))
    s = "".join(c for c in s if unicodedata.category(c) != "Mn").lower()
    return re.sub(r"[^a-z0-9]+", " ", s).strip()


def categoria_de(t):
    """Devuelve la categoría (uno de los 18 grupos) de una tarjeta.

    Si el fragmento trae `categoria`, se respeta (normalizando tildes y mayúsculas); si no, se deriva
    del `tipo` y del `grupo`/`orden`/`reino`. Falla con un mensaje claro si no se puede deducir.
    """
    dada = str(t.get("categoria") or "").strip()
    if dada:
        for c in CATEGORIAS:
            if norm(c) == norm(dada):
                return c
        raise SystemExit("%s: categoria desconocida %r (usa uno de los 18 grupos)" % (t.get("id") or "?", dada))

    tipo = norm(t.get("tipo")).replace(" ", "-")
    if tipo in POR_TIPO:
        return POR_TIPO[tipo]

    if tipo in ("histologia", "ser-vivo", "animal"):
        texto = " ".join(norm(t.get(k)) for k in ("reino", "grupo", "orden"))
        if tipo in ("histologia", "ser-vivo") and any(p in texto for p in MICRO):
            return "Microorganismos"
        if tipo == "animal":
            for claves, categoria in POR_GRUPO:
                if any(k in texto for k in claves):
                    return categoria
            raise SystemExit("%s: no sé la categoría del animal de grupo %r (añade `categoria` o "
                             "amplía POR_GRUPO en montar_deck.py)" % (t.get("id") or "?", t.get("grupo")))
        return "Histología"

    raise SystemExit("%s: no sé la categoría del tipo %r" % (t.get("id") or "?", t.get("tipo")))


def con_categoria(t):
    """Copia la tarjeta con `categoria` justo después de `tipo` (orden estable en deck.js)."""
    cat = categoria_de(t)
    out = {}
    for k, v in t.items():
        if k == "categoria":
            continue
        out[k] = v
        if k == "tipo":
            out["categoria"] = cat
    if "categoria" not in out:
        out["categoria"] = cat
    return out


def ids_deck(ruta):
    js = "global.window={}; require(%s); console.log(JSON.stringify(window.DECK));" % json.dumps(os.path.abspath(ruta))
    deck = json.loads(subprocess.check_output(["node", "-e", js], text=True))
    return [t["id"] for t in deck["tarjetas"]]


def fragmentos(lotes):
    """[(ruta, [tarjeta, ...])] en orden (lote, fichero) de los lotes que se piden."""
    dirs = [os.path.join(LOTES, l) for l in lotes]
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
    if not lotes:
        raise SystemExit("Uso: montar_deck.py [deck.js] <lote> [<lote>...]\n"
                         "  El lote es obligatorio: monta solo los que le pides (p. ej. 0001-0100).\n"
                         "  No hay «todos»: los fragmentos de lotes sin verificar no se montan.")
    ids = ids_deck(deck_path)
    nuevas = []
    for _ruta, tarjetas in fragmentos(lotes):
        for t in tarjetas:
            tid = t.get("id")
            if tid in ids or any(n.get("id") == tid for n in nuevas):
                continue
            nuevas.append(con_categoria(t))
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

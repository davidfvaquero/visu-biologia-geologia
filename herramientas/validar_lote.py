#!/usr/bin/env python3
"""Valida un lote de fragmentos (lotes/<lote>/*.json) antes de montarlo en deck.js.

Uso: python3 herramientas/validar_lote.py <lote>

Comprueba por muestra:
- id único (minúsculas, números y guiones; sin tildes ni espacios) y que no esté ya en deck.js;
- tipo válido y ficha de 6 líneas no vacías;
- 2 pistas de 120 caracteres como máximo, sin el nombre ni palabras de su familia (reutiliza
  herramientas/pruebas/revisar_pistas.py);
- que la(s) foto(s) existan en img/, no pasen de ~90 KB ni de ~800 px de lado mayor;
- crédito con autor, licencia y enlace (o url) en creditos.json;
- prioridad en {A, B, C}; las rocas, con grupo ígnea/sedimentaria/metamórfica; los seres vivos,
  con su grupo (filo o clase);
- que se pueda saber la `categoria` (los 18 grupos del encargo) a partir del tipo y del grupo.
"""
import json
import os
import re
import subprocess
import sys
import unicodedata

from PIL import Image

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "pruebas"))
import revisar_pistas  # noqa: E402
from montar_deck import categoria_de  # noqa: E402

TIPOS = {"fosil", "mineral", "roca", "ser-vivo", "estructura-geologica", "espacio", "planta", "hongo-liquen", "animal", "histologia"}
ROCA_GRUPOS = {"ignea", "sedimentaria", "metamorfica"}
BIO = {"planta", "hongo-liquen", "animal", "histologia", "ser-vivo"}
MAX_KB = 90
MAX_PX = 800


def norm(s):
    s = unicodedata.normalize("NFD", str(s))
    s = "".join(c for c in s if unicodedata.category(c) != "Mn").lower()
    return re.sub(r"[^a-z0-9]+", " ", s).strip()


def ids_deck():
    ruta = os.path.join(RAIZ, "deck.js")
    js = "global.window={}; require(%s); console.log(JSON.stringify(window.DECK));" % json.dumps(os.path.abspath(ruta))
    deck = json.loads(subprocess.check_output(["node", "-e", js], text=True))
    return {t["id"] for t in deck["tarjetas"]}


def tarjetas_lote(lote):
    d = os.path.join(RAIZ, "lotes", lote)
    if not os.path.isdir(d):
        raise SystemExit("No existe el lote %s" % d)
    out = []
    for f in sorted(os.listdir(d)):
        if f.endswith(".json"):
            datos = json.load(open(os.path.join(d, f), encoding="utf-8"))
            out += datos if isinstance(datos, list) else datos.get("tarjetas", [])
    return out


def main():
    if len(sys.argv) < 2:
        raise SystemExit("Uso: python3 herramientas/validar_lote.py <lote>")
    lote = sys.argv[1]
    tarjetas = tarjetas_lote(lote)
    ruta_creditos = os.path.join(RAIZ, "creditos.json")
    creditos = json.load(open(ruta_creditos, encoding="utf-8")) if os.path.exists(ruta_creditos) else {}
    en_deck = ids_deck()
    vistos = set()
    problemas = 0

    def err(tid, msg):
        nonlocal problemas
        problemas += 1
        print("FALLO %s: %s" % (tid, msg))

    for t in tarjetas:
        tid = str(t.get("id") or "")
        if not re.fullmatch(r"[a-z0-9][a-z0-9-]*", tid):
            err(tid or "?", "id inválido (minúsculas, números y guiones; sin tildes ni espacios)")
        if tid in vistos:
            err(tid, "id repetido en el lote")
        if tid in en_deck:
            err(tid, "el id ya está en deck.js")
        vistos.add(tid)

        if t.get("tipo") not in TIPOS:
            err(tid, "tipo inválido: %r" % t.get("tipo"))
        info = t.get("info")
        if not isinstance(info, list) or len(info) != 6 or not all(isinstance(x, str) and x.strip() for x in info):
            err(tid, "la ficha debe tener 6 líneas no vacías")
        for p in revisar_pistas.problemas(t):
            err(tid, p)

        imagenes = t.get("imagenes") if isinstance(t.get("imagenes"), list) and t.get("imagenes") else ([t["imagen"]] if t.get("imagen") else [])
        if not imagenes:
            err(tid, "sin foto (falta `imagen` o `imagenes`)")
        for src in imagenes:
            ruta = os.path.join(RAIZ, str(src).split("?")[0])
            if not os.path.exists(ruta):
                err(tid, "no existe la foto %s" % src)
                continue
            kb = os.path.getsize(ruta) / 1024
            if kb > MAX_KB:
                err(tid, "la foto %s pesa %.0f KB (tope ~%d KB)" % (src, kb, MAX_KB))
            w, h = Image.open(ruta).size
            if max(w, h) > MAX_PX:
                err(tid, "la foto %s mide %dx%d (tope ~%d px de lado mayor)" % (src, w, h, MAX_PX))
            clave = str(src).split("?")[0].split("/")[-1].rsplit(".", 1)[0]
            c = creditos.get(clave) or creditos.get(tid)
            if not isinstance(c, dict) or not c.get("autor") or not c.get("licencia") or not (c.get("enlace") or c.get("url")):
                err(tid, "falta el crédito (autor, licencia y enlace) de %s en creditos.json" % src)

        pr = str(t.get("prioridad") or "").upper()
        if pr not in ("A", "B", "C"):
            err(tid, "prioridad inválida: %r (debe ser A, B o C)" % t.get("prioridad"))
        tipo = t.get("tipo")
        if tipo == "roca":
            if norm(t.get("grupo")) not in ROCA_GRUPOS:
                err(tid, "grupo de roca inválido: %r (ignea, sedimentaria o metamorfica)" % t.get("grupo"))
        elif tipo in BIO:
            if not str(t.get("grupo") or "").strip():
                err(tid, "falta el grupo (filo o clase)")
        try:
            categoria_de(t)
        except SystemExit as e:
            err(tid, str(e))

    print("%d muestras del lote %s revisadas." % (len(tarjetas), lote))
    g = subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), "guardia_publicadas.py")], capture_output=True, text=True)
    if g.returncode:  # solo aviso: una retirada deliberada de foto publicada tambien aparece aqui
        print("AVISO guardia (lo ya publicado ha cambiado; si no es una retirada decidida, usa guardia_publicadas.py --arreglar):")
        print(g.stdout.strip())
    print("RESULTADO:", "lote correcto" if not problemas else "%d problemas" % problemas)
    sys.exit(1 if problemas else 0)


if __name__ == "__main__":
    main()

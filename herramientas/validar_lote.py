#!/usr/bin/env python3
"""Valida un lote de fragmentos (lotes/<lote>/*.json) antes de montarlo en deck.js.

Uso: python3 herramientas/validar_lote.py <lote>

Comprueba por muestra:
- id único (minúsculas, números y guiones; sin tildes ni espacios) y que no esté ya en deck.js;
- que su nombre ni su científico normalizados (sin tildes, minúsculas) no estén ya en deck.js como
  nombre, científico o alternativa de otra muestra (la lista blanca BLANCA recoge las excepciones
  aceptadas a propósito, tipo «Escherichia coli» y «Conjugación de Escherichia coli»);
- tipo válido y ficha de 6 líneas no vacías;
- 2 pistas de 120 caracteres como máximo, sin el nombre ni palabras de su familia (reutiliza
  herramientas/pruebas/revisar_pistas.py);
- que la(s) foto(s) existan en img/, no pasen de ~90 KB ni de ~800 px de lado mayor;
- que la foto no esté ya en otra muestra del deck ni de este lote: se compara el md5 del fichero y
  el `enlace` de su crédito (la app enseña una foto y espera una sola respuesta);
- crédito con autor, licencia y enlace (o url) en creditos.json;
- prioridad en {A, B, C}; las rocas, con grupo ígnea/sedimentaria/metamórfica; los seres vivos,
  con su grupo (filo o clase);
- que se pueda saber la `categoria` (los 18 grupos del encargo) a partir del tipo y del grupo.
"""
import hashlib
import json
import os
import re
import subprocess
import sys

from PIL import Image

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "pruebas"))
import revisar_pistas  # noqa: E402
from deck import norm, tarjetas as deck_tarjetas  # noqa: E402
from montar_deck import categoria_de  # noqa: E402

TIPOS = {"fosil", "mineral", "roca", "ser-vivo", "estructura-geologica", "espacio", "planta", "hongo-liquen", "animal", "histologia"}
ROCA_GRUPOS = {"ignea", "sedimentaria", "metamorfica"}
BIO = {"planta", "hongo-liquen", "animal", "histologia", "ser-vivo"}
# duplicados aceptados a propósito: el nombre de una muestra contiene el de otra, pero son objetos distintos
BLANCA = {
    ("escherichia-coli", "conjugacion-de-escherichia-coli"),
    ("vespa-velutina", "nido-de-vespa-velutina"),
}
MAX_KB = 90
MAX_PX = 800
ETIQUETA = {"nombre": "el nombre", "cientifico": "el científico", "alternativa": "la alternativa"}
# Formas canónicas de licencia que hay en creditos.json (27). Para una nueva, añádela aquí.
LICENCIAS = {
    "Attribution", "CC BY", "CC BY 2.0", "CC BY 2.5", "CC BY 3.0", "CC BY 4.0", "CC BY 3.0 de",
    "CC BY-SA", "CC BY-SA 2.0", "CC BY-SA 2.0 de", "CC BY-SA 2.0 fr", "CC BY-SA 2.1 es",
    "CC BY-SA 2.5", "CC BY-SA 3.0", "CC BY-SA 3.0 de", "CC BY-SA 3.0 ee", "CC BY-SA 3.0 fr",
    "CC BY-SA 3.0 igo", "CC BY-SA 4.0", "CC0", "Dominio público", "Dominio público (NASA)",
    "Dominio público (NOAA)", "Dominio público (US Gov)", "Foto propia del proyecto", "PD-author",
    "Public domain",
}


def nombres_deck(tarjetas):
    """norm(nombre o científico o alternativa) -> [(id, dónde), ...] de todo el deck."""
    indice = {}
    for t in tarjetas:
        for campo in ("nombre", "cientifico"):
            if t.get(campo):
                indice.setdefault(norm(t[campo]), []).append((t["id"], campo))
        for a in t.get("alternativas") or []:
            indice.setdefault(norm(a), []).append((t["id"], "alternativa"))
    return indice



def imagenes_de(t):
    imagenes = t.get("imagenes") if isinstance(t.get("imagenes"), list) and t.get("imagenes") else ([t["imagen"]] if t.get("imagen") else [])
    return imagenes


def enlace_de(src, tid, creditos):
    """El `enlace` (o `url`) del crédito de una foto, con la misma clave que usa el bucle de abajo."""
    clave = str(src).split("?")[0].split("/")[-1].rsplit(".", 1)[0]
    c = creditos.get(clave) or creditos.get(tid) or {}
    return (c.get("enlace") or c.get("url")) if isinstance(c, dict) else None


def md5_de(src):
    ruta = os.path.join(RAIZ, str(src).split("?")[0])
    if not os.path.exists(ruta):
        return None
    with open(ruta, "rb") as f:
        return hashlib.md5(f.read()).hexdigest()


def fotos_usadas(tarjetas, creditos):
    """md5 -> ids y enlace del crédito -> ids de las fotos que ya usan estas tarjetas."""
    por_md5, por_enlace = {}, {}
    for t in tarjetas:
        tid = str(t.get("id"))
        for src in imagenes_de(t):
            md5 = md5_de(src)
            if md5:
                por_md5.setdefault(md5, set()).add(tid)
            enlace = enlace_de(src, tid, creditos)
            if enlace:
                por_enlace.setdefault(enlace, set()).add(tid)
    return por_md5, por_enlace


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
    tarjetas_deck = deck_tarjetas()
    en_deck = {t["id"] for t in tarjetas_deck}
    nombres = nombres_deck(tarjetas_deck)
    fotos_deck_md5, fotos_deck_enlace = fotos_usadas(tarjetas_deck, creditos)
    fotos_lote_md5, fotos_lote_enlace = {}, {}  # md5 y enlace -> ids de las fotos del lote ya vistas
    del_lote = {}  # norm(nombre/científico/alternativa) -> [(id, dónde), ...] de las tarjetas ya vistas del lote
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

        # Un nombre, un científico o una alternativa valen como «la misma respuesta»: se comparan con
        # el deck y con las tarjetas del propio lote ya vistas. En histología el científico es la
        # especie del tejido, no la muestra, así que no identifica nada y no se compara.
        campos = [("nombre", t.get("nombre"))]
        if t.get("tipo") != "histologia":
            campos.append(("cientifico", t.get("cientifico")))
        campos += [("alternativa", a) for a in t.get("alternativas") or []]

        choques = []
        for campo, valor in campos:
            if not valor:
                continue
            for indice, sitio in ((nombres, "el deck"), (del_lote, "el lote mismo")):
                for otro, donde in indice.get(norm(valor), []):
                    if otro == tid or (tid, otro) in BLANCA or (otro, tid) in BLANCA:
                        continue
                    choques.append("%s «%s» ya está en %s en la muestra %s (como %s)" % (
                        ETIQUETA[campo], valor, sitio, otro, donde))
        if choques:
            err(tid, choques[0])

        for campo, valor in campos:
            if valor:
                del_lote.setdefault(norm(valor), []).append((tid, campo))

        if t.get("tipo") not in TIPOS:
            err(tid, "tipo inválido: %r" % t.get("tipo"))
        info = t.get("info")
        if not isinstance(info, list) or len(info) != 6 or not all(isinstance(x, str) and x.strip() for x in info):
            err(tid, "la ficha debe tener 6 líneas no vacías")
        for p in revisar_pistas.problemas(t):
            err(tid, p)

        imagenes = imagenes_de(t)
        if not imagenes:
            err(tid, "sin foto (falta `imagen` o `imagenes`)")
        for src in imagenes:
            ruta = os.path.join(RAIZ, str(src).split("?")[0])
            if not os.path.exists(ruta):
                err(tid, "no existe la foto %s" % src)
                continue
            # La misma foto en dos muestras distintas rompe el juego: una foto, una respuesta.
            md5 = md5_de(src)
            enlace = enlace_de(src, tid, creditos)
            for indice, clave, que in ((fotos_deck_md5, md5, "md5"), (fotos_deck_enlace, enlace, "el enlace del crédito")):
                otros = sorted(o for o in indice.get(clave, ()) if o != tid) if clave else []
                if otros:
                    err(tid, "la foto %s es la misma que la de la muestra %s del deck (%s igual)" % (src, otros[0], que))
            for indice, clave, que in ((fotos_lote_md5, md5, "md5"), (fotos_lote_enlace, enlace, "el enlace del crédito")):
                if clave and clave in indice and tid not in indice[clave]:
                    err(tid, "la foto %s es la misma que la de la muestra %s del propio lote (%s igual)" % (src, sorted(indice[clave])[0], que))
                if clave:
                    indice.setdefault(clave, set()).add(tid)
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
            elif c.get("licencia") not in LICENCIAS:
                err(tid, "licencia no normalizada en %s: %r (usa una de LICENCIAS en validar_lote.py)" % (src, c.get("licencia")))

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
    g = subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), "guardia_publicadas.py"), "--sin-red"], capture_output=True, text=True)
    if g.returncode:  # solo aviso: una retirada deliberada de foto publicada tambien aparece aqui
        print("AVISO guardia (lo ya publicado ha cambiado; si no es una retirada decidida, usa guardia_publicadas.py --arreglar):")
        print(g.stdout.strip())
    print("RESULTADO:", "lote correcto" if not problemas else "%d problemas" % problemas)
    sys.exit(1 if problemas else 0)


if __name__ == "__main__":
    main()

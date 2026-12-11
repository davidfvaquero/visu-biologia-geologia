#!/usr/bin/env python3
"""Copia a un clon de gh-pages SOLO lo que usa el deck: las fotos referenciadas en deck.js
(quitando el sufijo ?v=...) mas index.html, deck.js y creditos.json. No hace commit ni push.

Uso: python3 herramientas/publicar.py [clon_gh_pages]   (por defecto /tmp/publicar-visu)
     git clone --branch gh-pages https://github.com/davidfvaquero/visu-biologia-geologia.git /tmp/publicar-visu
Despues, en el clon: git add -A && git commit -m "Lote: ..." && git push origin gh-pages
Sale con 1 si falta alguna foto (no se publica a medias)."""
import os, re, shutil, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
destino = sys.argv[1] if len(sys.argv) > 1 else "/tmp/publicar-visu"
if not os.path.isdir(os.path.join(destino, ".git")):
    sys.exit(f"ERROR: {destino} no es un clon de gh-pages (no tiene .git). Clona antes con:\n"
             "  git clone --branch gh-pages https://github.com/davidfvaquero/visu-biologia-geologia.git " + destino)

texto = open(os.path.join(RAIZ, "deck.js"), encoding="utf-8").read()
fotos = sorted({re.sub(r"\?v=.*", "", r) for r in re.findall(r'img/[^"\'\s,\]]+\.webp[^"\'\s,\]]*', texto)})

os.makedirs(os.path.join(destino, "img"), exist_ok=True)
faltan = []
for ruta in fotos:
    origen = os.path.join(RAIZ, ruta)
    if os.path.exists(origen):
        shutil.copy2(origen, os.path.join(destino, ruta))
    else:
        faltan.append(ruta)
for nombre in ("index.html", "deck.js", "creditos.json"):
    shutil.copy2(os.path.join(RAIZ, nombre), os.path.join(destino, nombre))

print(f"copiadas {len(fotos) - len(faltan)} de {len(fotos)} fotos + index.html, deck.js, creditos.json en {destino}")
for ruta in faltan:
    print("FALTA:", ruta)
sys.exit(1 if faltan else 0)

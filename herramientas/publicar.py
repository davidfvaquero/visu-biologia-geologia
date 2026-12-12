#!/usr/bin/env python3
"""Copia a un clon de gh-pages SOLO lo que usa el deck: las fotos referenciadas en deck.js
(quitando el sufijo ?v=...) mas index.html, deck.js, creditos.json, fonts.css, fonts/ y revision/. Borra del clon
las fotos que el deck ya no usa. No hace commit ni push.

Uso: python3 herramientas/publicar.py [clon_gh_pages] [--retirada-decidida]
     (por defecto /tmp/publicar-visu)
     git clone --branch gh-pages https://github.com/davidfvaquero/visu-biologia-geologia.git /tmp/publicar-visu
Despues, en el clon: git add -A && git commit -m "Lote: ..." && git push origin gh-pages
Sale con 1 si falta alguna foto (no se publica a medias) o si la guardia de lo publicado falla
(--retirada-decidida permite publicar aunque la guardia falle, p. ej. al retirar una foto a img/dudosas/)."""
import glob, json, os, shutil, subprocess, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import deck

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
args = [a for a in sys.argv[1:] if not a.startswith("--")]
destino = args[0] if args else "/tmp/publicar-visu"
if not os.path.isdir(os.path.join(destino, ".git")):
    sys.exit(f"ERROR: {destino} no es un clon de gh-pages (no tiene .git). Clona antes con:\n"
             "  git clone --branch gh-pages https://github.com/davidfvaquero/visu-biologia-geologia.git " + destino)
rama = subprocess.run(["git", "-C", destino, "rev-parse", "--abbrev-ref", "HEAD"],
                      capture_output=True, text=True).stdout.strip()
if rama != "gh-pages":
    sys.exit(f"ERROR: {destino} esta en la rama {rama!r}, no en gh-pages.")

fotos = {s.split("?")[0] for t in deck.tarjetas() for s in (t.get("imagenes") or [t["imagen"]])}

os.makedirs(os.path.join(destino, "img"), exist_ok=True)
faltan = []
for ruta in sorted(fotos):
    origen = os.path.join(RAIZ, ruta)
    if os.path.exists(origen):
        os.makedirs(os.path.dirname(os.path.join(destino, ruta)), exist_ok=True)
        shutil.copy2(origen, os.path.join(destino, ruta))
    else:
        faltan.append(ruta)

# borrar del clon las fotos que el deck ya no usa
sobran = [f for f in glob.glob(os.path.join(destino, "img", "*.webp"))
          if "img/" + os.path.basename(f) not in fotos]
for f in sobran:
    os.remove(f)

json.load(open(os.path.join(RAIZ, "creditos.json"), encoding="utf-8"))  # JSON valido o revienta
for nombre in ("index.html", "deck.js", "creditos.json", "fonts.css"):
    shutil.copy2(os.path.join(RAIZ, nombre), os.path.join(destino, nombre))
shutil.copytree(os.path.join(RAIZ, "fonts"), os.path.join(destino, "fonts"), dirs_exist_ok=True)
shutil.copytree(os.path.join(RAIZ, "revision"), os.path.join(destino, "revision"), dirs_exist_ok=True)

print(f"copiadas {len(fotos) - len(faltan)} de {len(fotos)} fotos + index.html, deck.js, creditos.json, fonts.css, fonts/, revision/ en {destino}")
print(f"borradas {len(sobran)} fotos que el deck ya no usa")
for ruta in faltan:
    print("FALTA:", ruta)
if faltan:
    sys.exit(1)

guardia = subprocess.run([sys.executable, os.path.join(RAIZ, "herramientas", "guardia_publicadas.py"), "--sin-red"],
                         capture_output=True, text=True)
if guardia.returncode != 0:
    print(guardia.stdout.strip())
    if "--retirada-decidida" not in sys.argv:
        print("ERROR: la guardia de lo publicado falla; no se publica (usa --retirada-decidida si retiras una foto a proposito).")
        sys.exit(1)

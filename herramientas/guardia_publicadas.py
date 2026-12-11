#!/usr/bin/env python3
"""Guardia: lo YA PUBLICADO (rama origin/gh-pages) no puede cambiar al escribir un lote nuevo.
Comprueba que cada foto de img/ y cada credito de creditos.json que esta en gh-pages siga IGUAL en la carpeta de trabajo.

Uso: python3 herramientas/guardia_publicadas.py            -> informa (salida 1 si hay diferencias)
     python3 herramientas/guardia_publicadas.py --sin-red  -> igual, sin `git fetch` (usa origin/gh-pages ya descargado)
     python3 herramientas/guardia_publicadas.py --arreglar -> restaura fotos (git checkout de esos ficheros) y creditos a su valor publicado
No toca ningun otro fichero. No ejecutar mientras haya un escritor guardando una foto con el mismo nombre que una publicada:
si un lote nuevo necesita OTRA foto, debe usar un nombre nuevo (-2, -3...), nunca el de una publicada."""
import json, os, subprocess, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def git(*a):
    return subprocess.run(["git", "-C", RAIZ, *a], capture_output=True, text=True).stdout

if "--sin-red" not in sys.argv:
    git("fetch", "-q", "origin")
pub = {l.split()[3]: l.split()[2] for l in git("ls-tree", "-r", "origin/gh-pages", "img").splitlines() if l.endswith(".webp")}
fotos = []
for ruta, blob in pub.items():
    f = os.path.join(RAIZ, ruta)
    if not os.path.exists(f) or git("hash-object", f).strip() != blob:
        fotos.append(ruta)
try:
    pc = json.loads(git("show", "origin/gh-pages:creditos.json"))
    cc = json.load(open(os.path.join(RAIZ, "creditos.json")))
except ValueError:
    pc, cc = {}, {}
creditos = sorted(k for k in pc if cc.get(k) != pc[k])

if "--arreglar" in sys.argv:
    if fotos:
        subprocess.run(["git", "-C", RAIZ, "checkout", "origin/gh-pages", "--", *fotos], capture_output=True)
        subprocess.run(["git", "-C", RAIZ, "reset", "-q", "--", *fotos], capture_output=True)  # deja el cambio sin preparar
    if creditos:
        for k in creditos: cc[k] = pc[k]
        json.dump(cc, open(os.path.join(RAIZ, "creditos.json"), "w"), ensure_ascii=False, indent=2)
    print(f"restauradas {len(fotos)} fotos y {len(creditos)} creditos publicados")
    sys.exit(0)

for r in fotos: print("FOTO PUBLICADA CAMBIADA O BORRADA:", r)
for k in creditos: print("CREDITO PUBLICADO CAMBIADO:", k)
print("GUARDIA:", "lo publicado esta intacto" if not (fotos or creditos) else f"{len(fotos)} fotos y {len(creditos)} creditos publicados alterados (usa --arreglar)")
sys.exit(1 if (fotos or creditos) else 0)

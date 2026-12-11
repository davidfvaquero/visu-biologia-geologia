#!/usr/bin/env python3
"""Prueba de la comprobación de duplicados de herramientas/validar_lote.py.

1) Un lote con una muestra cuyo nombre (o científico) ya está en deck.js tiene que dar FALLO.
2) Un lote con una muestra nueva, sin duplicados, tiene que decir «lote correcto» (sin falsos positivos).

Los dos lotes son temporales (se borran al acabar) y empiezan por «_», así que montar_deck.py no los monta.
Uso: python3 herramientas/pruebas/test_duplicados.py
"""
import json
import os
import shutil
import subprocess
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
VALIDADOR = os.path.join(RAIZ, "herramientas", "validar_lote.py")
PLANTILLA = os.path.join(RAIZ, "lotes", "_prueba", "prueba.json")


def escribir(lote, tarjetas):
    d = os.path.join(RAIZ, "lotes", lote)
    shutil.rmtree(d, ignore_errors=True)
    os.makedirs(d)
    with open(os.path.join(d, "prueba.json"), "w", encoding="utf-8") as f:
        json.dump(tarjetas, f, ensure_ascii=False, indent=2)


def correr(lote):
    r = subprocess.run([sys.executable, VALIDADOR, lote], cwd=RAIZ, capture_output=True, text=True)
    return r.returncode, r.stdout + r.stderr


def ficha(nombre, cientifico=None):
    """Una ficha válida (la del lote _prueba) con otro nombre."""
    base = json.load(open(PLANTILLA, encoding="utf-8"))[0]
    base["id"] = "prueba-nebulosa-laguna"
    base["nombre"] = nombre
    base["alternativas"] = []
    if cientifico:
        base["cientifico"] = cientifico
    return [base]


def main():
    problemas = 0
    try:
        escribir("_prueba_limpia", ficha("Nebulosa de prueba"))
        rc, salida = correr("_prueba_limpia")
        if rc == 0 and "lote correcto" in salida:
            print("bien: un lote sin duplicados pasa («lote correcto»)")
        else:
            problemas += 1
            print("MAL: un lote sin duplicados debería pasar; salida:\n%s" % salida)

        escribir("_prueba_duplicada", ficha("Nebulosa de Orión"))
        rc, salida = correr("_prueba_duplicada")
        if rc == 1 and "ya está en deck.js" in salida and "nebulosa-orion" in salida:
            print("bien: el nombre repetido da FALLO -> %s" % [l for l in salida.splitlines() if l.startswith("FALLO")][0])
        else:
            problemas += 1
            print("MAL: el nombre repetido debería dar FALLO; salida:\n%s" % salida)

        escribir("_prueba_duplicada", ficha("Prueba científica", cientifico="Apis mellifera"))
        rc, salida = correr("_prueba_duplicada")
        if rc == 1 and "el científico «Apis mellifera» ya está en deck.js en la muestra apis-mellifera" in salida:
            print("bien: el científico repetido da FALLO -> %s" % [l for l in salida.splitlines() if l.startswith("FALLO")][0])
        else:
            problemas += 1
            print("MAL: el científico repetido debería dar FALLO; salida:\n%s" % salida)
    finally:
        for lote in ("_prueba_limpia", "_prueba_duplicada"):
            shutil.rmtree(os.path.join(RAIZ, "lotes", lote), ignore_errors=True)

    print("RESULTADO:", "todo bien" if not problemas else "%d problemas" % problemas)
    sys.exit(1 if problemas else 0)


if __name__ == "__main__":
    main()

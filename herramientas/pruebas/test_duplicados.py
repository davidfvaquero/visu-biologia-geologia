#!/usr/bin/env python3
"""Prueba de la comprobación de duplicados de herramientas/validar_lote.py.

1) Un lote con una muestra cuyo nombre (o científico) ya está en deck.js tiene que dar FALLO.
2) Un lote con una muestra nueva, sin duplicados, tiene que decir «lote correcto» (sin falsos positivos).
3) Cuatro casos de la revisión: dos tarjetas del mismo lote con el mismo nombre, una alternativa nueva
   igual a un nombre del deck, un nombre con artículo («La Nebulosa de Orión») y un corte de
   histología con científico («Homo sapiens») que debe pasar.
4) Las 1514 tarjetas del deck no pueden compartir nombre normalizado (con la norm() nueva, la misma
   que usa la app).
5) La misma foto no puede estar en dos muestras: la copia de una foto del lote bajo otro nombre da
   FALLO, y en el deck no hay grupos de fotos (md5 ni enlace del crédito) con más de un id.

Los lotes son temporales (se borran al acabar) y empiezan por «_», así que montar_deck.py no los monta.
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
sys.path.insert(0, os.path.join(RAIZ, "herramientas"))
from deck import norm, tarjetas as deck_tarjetas  # noqa: E402
from validar_lote import fotos_usadas  # noqa: E402

HISTOLOGIA_INFO = [
    "Epitelio de revestimiento.",
    "Hematoxilina-eosina, 400 aumentos.",
    "Células prismáticas en una sola capa.",
    "No es estratificado ni glandular.",
    "Protege y absorbe.",
    "Recubre el intestino.",
]


def escribir(lote, tarjetas):
    d = os.path.join(RAIZ, "lotes", lote)
    shutil.rmtree(d, ignore_errors=True)
    os.makedirs(d)
    with open(os.path.join(d, "prueba.json"), "w", encoding="utf-8") as f:
        json.dump(tarjetas, f, ensure_ascii=False, indent=2)


def correr(lote):
    r = subprocess.run([sys.executable, VALIDADOR, lote], cwd=RAIZ, capture_output=True, text=True)
    return r.returncode, r.stdout + r.stderr


def ficha(nombre, cientifico=None, ident="prueba-nebulosa-laguna", tipo=None, alternativas=None, imagenes=None):
    """Una ficha válida (la del lote _prueba) con otro nombre, id y lo que se le pase."""
    base = json.load(open(PLANTILLA, encoding="utf-8"))[0]
    base["id"] = ident
    base["nombre"] = nombre
    base["alternativas"] = alternativas or []
    base.pop("cientifico", None)
    if imagenes:
        base["imagenes"] = imagenes
        base.pop("imagen", None)
    if cientifico:
        base["cientifico"] = cientifico
    if tipo:
        base["tipo"] = tipo
        base["categoria"] = "Histología" if tipo == "histologia" else base.get("categoria")
        base["grupo"] = "Epitelial"
        base["info"] = list(HISTOLOGIA_INFO)
    return base


def fallos(salida):
    return [l for l in salida.splitlines() if l.startswith("FALLO")]


def main():
    problemas = 0
    try:
        escribir("_prueba_limpia", [ficha("Nebulosa de prueba")])
        rc, salida = correr("_prueba_limpia")
        if rc == 0 and "lote correcto" in salida:
            print("bien: un lote sin duplicados pasa («lote correcto»)")
        else:
            problemas += 1
            print("MAL: un lote sin duplicados debería pasar; salida:\n%s" % salida)

        escribir("_prueba_duplicada", [ficha("Nebulosa de Orión")])
        rc, salida = correr("_prueba_duplicada")
        if rc == 1 and "ya está en el deck" in salida and "nebulosa-orion" in salida:
            print("bien: el nombre repetido da FALLO -> %s" % fallos(salida)[0])
        else:
            problemas += 1
            print("MAL: el nombre repetido debería dar FALLO; salida:\n%s" % salida)

        escribir("_prueba_duplicada", [ficha("Prueba científica", cientifico="Apis mellifera")])
        rc, salida = correr("_prueba_duplicada")
        if rc == 1 and "el científico «Apis mellifera» ya está en el deck en la muestra apis-mellifera" in salida:
            print("bien: el científico repetido da FALLO -> %s" % fallos(salida)[0])
        else:
            problemas += 1
            print("MAL: el científico repetido debería dar FALLO; salida:\n%s" % salida)

        # Caso 1 de la tabla: dos tarjetas del mismo lote con el mismo nombre y distinto id.
        escribir("_prueba_duplicada", [
            ficha("Nebulosa repetida", ident="prueba-repetida-a"),
            ficha("Nebulosa repetida", ident="prueba-repetida-b"),
        ])
        rc, salida = correr("_prueba_duplicada")
        if rc == 1 and "ya está en el lote mismo" in salida:
            print("bien: el nombre repetido dentro del lote da FALLO -> %s" % fallos(salida)[0])
        else:
            problemas += 1
            print("MAL: el nombre repetido dentro del lote debería dar FALLO; salida:\n%s" % salida)

        # Caso 2 de la tabla: una alternativa nueva igual al nombre de una muestra del deck.
        escribir("_prueba_duplicada", [ficha("Nebulosa de prueba", alternativas=["Nebulosa de Orión"])])
        rc, salida = correr("_prueba_duplicada")
        if rc == 1 and "la alternativa «Nebulosa de Orión» ya está en el deck en la muestra nebulosa-orion" in salida:
            print("bien: la alternativa repetida da FALLO -> %s" % fallos(salida)[0])
        else:
            problemas += 1
            print("MAL: la alternativa repetida debería dar FALLO; salida:\n%s" % salida)

        # Caso 3 de la tabla: «La Nebulosa de Orión» es la misma respuesta que «Nebulosa de Orión».
        escribir("_prueba_duplicada", [ficha("La Nebulosa de Orión")])
        rc, salida = correr("_prueba_duplicada")
        if rc == 1 and "nebulosa-orion" in salida:
            print("bien: el artículo no esquiva el duplicado -> %s" % fallos(salida)[0])
        else:
            problemas += 1
            print("MAL: «La Nebulosa de Orión» debería dar FALLO; salida:\n%s" % salida)

        # Caso 4 de la tabla: un corte de histología con científico «Homo sapiens» debe pasar.
        escribir("_prueba_duplicada", [ficha("Corte de epitelio", cientifico="Homo sapiens", tipo="histologia")])
        rc, salida = correr("_prueba_duplicada")
        if rc == 0 and "lote correcto" in salida:
            print("bien: el científico de una histología no choca con el deck")
        else:
            problemas += 1
            print("MAL: el científico de una histología no debería chocar; salida:\n%s" % salida)

        # Caso 5 de la tabla: una copia de img/fluorita.webp con otro nombre en otra muestra del lote.
        copia = os.path.join(RAIZ, "img", "_prueba_fluorita_copia.webp")
        shutil.copyfile(os.path.join(RAIZ, "img", "fluorita.webp"), copia)
        try:
            escribir("_prueba_duplicada", [
                ficha("Nebulosa con foto", ident="prueba-foto-a"),
                ficha("Nebulosa copiada", ident="prueba-foto-b", imagenes=["img/_prueba_fluorita_copia.webp"]),
            ])
            rc, salida = correr("_prueba_duplicada")
        finally:
            os.remove(copia)
        if rc == 1 and "es la misma que la de la muestra prueba-foto-a del propio lote" in salida:
            print("bien: la foto copiada con otro nombre da FALLO -> %s" % fallos(salida)[0])
        else:
            problemas += 1
            print("MAL: la foto copiada con otro nombre debería dar FALLO; salida:\n%s" % salida)

        # Las fotos del deck: ningún grupo por md5 ni por enlace del crédito con más de un id.
        creditos = json.load(open(os.path.join(RAIZ, "creditos.json"), encoding="utf-8"))
        por_md5, por_enlace = fotos_usadas(deck_tarjetas(), creditos)
        for etiqueta, indice in (("md5", por_md5), ("enlace del crédito", por_enlace)):
            grupos = {k: v for k, v in indice.items() if len(v) > 1}
            if grupos:
                problemas += 1
                print("MAL: %d fotos del deck compartidas por dos muestras (%s): %r" % (len(grupos), etiqueta, grupos))
            else:
                print("bien: 0 fotos del deck compartidas por dos muestras (%s)" % etiqueta)

        # Las 1514 tarjetas actuales: ningún nombre normalizado compartido por dos muestras.
        por_nombre = {}
        for t in deck_tarjetas():
            if t.get("nombre"):
                por_nombre.setdefault(norm(t["nombre"]), set()).add(t["id"])
        grupos = {k: v for k, v in por_nombre.items() if len(v) > 1}
        if grupos:
            problemas += 1
            print("MAL: %d nombres normalizados repetidos en el deck: %r" % (len(grupos), grupos))
        else:
            print("bien: %d tarjetas, 0 grupos de nombre repetido con la norm() nueva" % len(por_nombre))
    finally:
        for lote in ("_prueba_limpia", "_prueba_duplicada"):
            shutil.rmtree(os.path.join(RAIZ, "lotes", lote), ignore_errors=True)

    print("RESULTADO:", "todo bien" if not problemas else "%d problemas" % problemas)
    sys.exit(1 if problemas else 0)


if __name__ == "__main__":
    main()

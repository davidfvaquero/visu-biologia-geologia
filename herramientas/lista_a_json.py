#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Convierte la lista md (claude/visu-total-lista.md) en revision/lista.json.

Uso:  python3 herramientas/lista_a_json.py
Reutilizable: si cambia el md, se vuelve a lanzar y regenera revision/lista.json.
"""
import json
import os
import re
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MD = os.path.join(RAIZ, "claude", "visu-total-lista.md")
OUT = os.path.join(RAIZ, "revision", "lista.json")


def main():
    with open(MD, encoding="utf-8") as f:
        texto = f.read()
    lineas = texto.splitlines()

    grupos = []          # [{"nombre":..., "objetivo":...}]
    muestras = []
    modo = None
    for ln in lineas:
        if re.match(r"^##\s+Distribuci[oó]n por grupos", ln):
            modo = "grupos"
            continue
        if re.match(r"^##\s+Lista completa", ln):
            modo = "muestras"
            continue
        if ln.startswith("##"):
            modo = None
            continue
        if not ln.startswith("|"):
            continue
        celdas = [c.strip() for c in ln.strip("|").split("|")]
        if len(celdas) < 2:
            continue
        # saltar cabecera y separador
        if celdas[0] in ("ID",) or set(celdas[0]) <= set("- :"):
            continue

        if modo == "grupos":
            # | Grupo | Muestras | Objetivo |
            if len(celdas) >= 3 and celdas[0] not in ("Grupo",):
                grupos.append({"nombre": celdas[0], "objetivo": int(celdas[2])})
        elif modo == "muestras":
            if len(celdas) < 6:
                continue
            ident, grupo, nombre, prio, comun = celdas[0], celdas[1], celdas[2], celdas[3], celdas[4]
            veces = celdas[5]
            existente = "✓" in nombre
            nombre = nombre.replace("✓", "").strip()
            # separar científico / común si va "Científico / Común"
            if " / " in nombre:
                cien, com = nombre.split(" / ", 1)
            else:
                cien, com = nombre, ""
            try:
                veces = int(veces)
            except ValueError:
                veces = 0
            muestras.append({
                "id": ident,
                "grupo": grupo,
                "cientifico": cien.strip(),
                "comun": com.strip(),
                "prioridad": prio,
                "comunidades": comun,
                "veces": veces,
                "existente": existente,
            })

    # totales de control
    total = len(muestras)
    prio = {"A": 0, "B": 0, "C": 0}
    for m in muestras:
        prio[m["prioridad"]] = prio.get(m["prioridad"], 0) + 1

    datos = {
        "total": total,
        "prioridades": prio,
        "grupos": grupos,
        "muestras": muestras,
    }

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(datos, f, ensure_ascii=False, separators=(",", ":"))

    print("muestras:", total, "A:", prio["A"], "B:", prio["B"], "C:", prio["C"])
    print("grupos:", len(grupos))
    print("escrito:", OUT)
    if total < 1500:
        print("AVISO: la lista tiene %d filas (menos de 1500); no es un error, el recuento depende del encargo." % total)
    return 0


if __name__ == "__main__":
    sys.exit(main())

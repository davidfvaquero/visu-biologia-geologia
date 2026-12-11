#!/usr/bin/env python3
"""Comprueba que la fusión de muestras repetidas (docs/REVIEW.md, hallazgo 1) no ha perdido nada.

Compara el deck actual con la foto fija de antes de la fusión (herramientas/pruebas/fusion_antes.json):
- los únicos ids que faltan son los duplicados fusionados, y su muestra se conserva;
- cada muestra que sigue tiene todas sus fotos y sus alternativas;
- ninguna foto del deck desaparece (solo cambia de tarjeta);
- las fotos y alternativas del duplicado pasan a la muestra que se queda (salvo las vetadas);
- los créditos de esas fotos se siguen resolviendo en creditos.json.

Uso: python3 herramientas/pruebas/comprobar_fusion.py
     python3 herramientas/pruebas/comprobar_fusion.py --guardar <deck.js>   (rehace la foto fija de «antes»)
"""
import json
import os
import subprocess
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ANTES = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fusion_antes.json")
DECK = os.path.join(RAIZ, "deck.js")

# quitado -> (se queda, alternativas que no se han traído a propósito)
FUSION = {
    "apismellifera": ("apis-mellifera", []),
    "lucanuscervus": ("lucanus-cervus", []),
    "gonopteryx-rhamni": ("gonepteryx-rhamni", []),
    "scophthalmus-rhomus": ("scophthalmus-rhombus", []),
    "convalaria-majalis": ("convallaria-majalis", ["Convallaria majalis var. rosea"]),
    "manjola-jurtina": ("maniola-jurtina", []),
    "carcinus-aesturii": ("carcinus-aestuarii", []),
    "dytsicus-marginalis": ("dytiscus-marginalis", []),
    "eringium-maritimum": ("eryngium-maritimum", []),
    "enantita": ("enargita", []),
    "fallas-normal": ("falla-normal", []),
    "dunite": ("dunita", []),
    "blueschist": ("esquisto-azul", []),
    "greenschist": ("esquisto-verde", ["Esquista verde"]),
    "gneis-neis": ("gneis", []),
    "esquisto-granate": ("esquisto-granatifero", []),
    "yeso-rosa": ("rosa-del-desierto", ["Rosa del desierto de yeso"]),
    "lapiaz-estructural": ("lapiaz", []),
    "pelota-de": ("posidonia-oceanica", []),
    "ooteca-de": ("ooteca-de-cucaracha", []),
    "espato-de": ("espato-de-islandia", []),
    "cuarzo-con": ("cuarzo-con-turmalina", []),
    "phyllitis-scolopendrium": ("asplenium-scolopendrium", []),
    "laminaria-saccharina": ("saccharina-latissima", []),
    "tellina-tenuis": ("macomangulus-tenuis", []),
    "gelidium-sesquipedale": ("gelidium-corneum", []),
    "liocarcinus-depurator": ("polybius-depurator", []),
    "tellina-donacina": ("moerella-donacina", []),
    "tellina-fabula": ("fabulina-fabula", []),
    "chlamys-varius": ("mimachlamys-varia", []),
    "balanus-perforatus": ("perforatus-perforatus", []),
    "blenda": ("esfalerita", []),
    "blenda-acaramelada": ("esfalerita", []),
    "dolerita": ("diabasa", []),
    "basalto-olivino": ("basalto-olivinico", []),
    "nautiloides": ("nautiloideos", []),
    "blastoides": ("blastoideos", []),
    "rhynchonella-sp": ("rhynchonella", []),
    "turritella-fosil": ("turritella", ["Turritella sp."]),
    "madera-fosil": ("madera", []),
    "madera-fosilizada": ("madera", []),
    "estigmaria": ("stigmaria-sp", []),
}


def cargar(ruta):
    js = "global.window={}; require(%s); console.log(JSON.stringify(window.DECK));" % json.dumps(os.path.abspath(ruta))
    return json.loads(subprocess.check_output(["node", "-e", js], text=True))["tarjetas"]


def fotos(t):
    return list(t.get("imagenes") or ([t["imagen"]] if t.get("imagen") else []))


def claves_credito(t):
    return [os.path.basename(src.split("?")[0]).rsplit(".", 1)[0] for src in fotos(t)]


def guardar(deck):
    tarjetas = cargar(deck)
    foto = {t["id"]: {"fotos": fotos(t), "alternativas": list(t.get("alternativas") or [])} for t in tarjetas}
    json.dump({"total": len(tarjetas), "tarjetas": foto}, open(ANTES, "w", encoding="utf-8"),
              ensure_ascii=False, separators=(",", ":"))
    print("foto fija de %d tarjetas guardada en %s" % (len(tarjetas), ANTES))


def main():
    if "--guardar" in sys.argv:
        guardar(sys.argv[sys.argv.index("--guardar") + 1])
        return
    antes = json.load(open(ANTES, encoding="utf-8"))["tarjetas"]
    tras = {t["id"]: t for t in cargar(DECK)}
    creditos = json.load(open(os.path.join(RAIZ, "creditos.json"), encoding="utf-8"))
    problemas = []

    # 1. ids: los que faltan son justo los duplicados fusionados
    for tid in sorted(set(antes) - set(tras) - set(FUSION)):
        problemas.append("desaparece la muestra %s sin ser un duplicado fusionado" % tid)
    for tid in sorted(set(tras) - set(antes)):
        problemas.append("aparece la muestra %s, que no estaba antes" % tid)

    # 2. cada muestra que sigue conserva sus fotos, sus alternativas y sus créditos
    for tid, t in tras.items():
        if tid not in antes:
            continue
        for f in antes[tid]["fotos"]:
            if f not in fotos(t):
                problemas.append("%s pierde la foto %s" % (tid, f))
        actuales = [a.lower().strip() for a in (t.get("alternativas") or [])]
        for a in antes[tid]["alternativas"]:
            if a.lower().strip() not in actuales:
                problemas.append("%s pierde la alternativa %r" % (tid, a))
        for clave in claves_credito(t):
            if clave not in creditos and tid not in creditos:
                problemas.append("%s no tiene crédito para %s en creditos.json" % (tid, clave))

    # 3. ninguna foto del deck desaparece
    fotos_antes = {f for t in antes.values() for f in t["fotos"]}
    fotos_tras = {f for t in tras.values() for f in fotos(t)}
    for f in sorted(fotos_antes - fotos_tras):
        problemas.append("la foto %s ya no la usa ninguna muestra" % f)

    # 4. lo del duplicado pasa a la muestra que se queda
    for quitado, (queda, vetadas) in FUSION.items():
        if quitado not in antes:
            problemas.append("el duplicado %s no estaba antes de la fusión" % quitado)
            continue
        if queda not in tras:
            problemas.append("no existe la muestra %s, que debía quedarse" % queda)
            continue
        for f in antes[quitado]["fotos"]:
            if f not in fotos(tras[queda]):
                problemas.append("la foto %s de %s no ha pasado a %s" % (f, quitado, queda))
        actuales = [a.lower().strip() for a in (tras[queda].get("alternativas") or [])]
        nombre = str(tras[queda].get("nombre") or "").lower().strip()
        for a in antes[quitado]["alternativas"]:
            if a in vetadas or a.lower().strip() == nombre:
                continue
            if a.lower().strip() not in actuales:
                problemas.append("la alternativa %r de %s no ha pasado a %s" % (a, quitado, queda))

    print("%d tarjetas antes, %d después (%d duplicados fusionados; %d fotos antes y %d después)"
          % (len(antes), len(tras), len(FUSION), len(fotos_antes), len(fotos_tras)))
    for p in problemas:
        print("FALLO:", p)
    print("RESULTADO:", "fusión correcta" if not problemas else "%d problemas" % len(problemas))
    sys.exit(1 if problemas else 0)


if __name__ == "__main__":
    main()

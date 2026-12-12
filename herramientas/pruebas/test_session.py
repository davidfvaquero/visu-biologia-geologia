"""Prueba una sesión completa de VISU BIOLOGIA Y GEOLOGIA a tamaño móvil (390x760) y guarda capturas.

Además: pistas (2 como máximo, cada una gasta un intento), rondas sin repetir, prioridad de las
muestras que más fallas, la colección, pistas largas con el teclado abierto, ordenador, el crédito
de la foto y el módulo de guardado (exportar/importar estadísticas)."""
import json
import os
import re
import sys
import time
import unicodedata
from pathlib import Path
from playwright.sync_api import sync_playwright
from servidor import arrancar

# Se puede lanzar desde cualquier carpeta: la raíz del proyecto, las fuentes y las capturas se resuelven aquí.
RAIZ = Path(__file__).resolve().parents[2]
BASE = ""
FONTS_CSS = Path(__file__).with_name("fonts.css").read_text()
PRUEBA = json.load(open(RAIZ / "lotes/_prueba/prueba.json", encoding="utf-8"))
CLAVE = "visu-machine:estadisticas:v1"
fallos = []


def check(cond, msg):
    if not cond:
        fallos.append(msg)
        print("FALLO:", msg)


def limpiar(s):
    return re.sub(r"\s+", " ", s.replace(" ", " ")).strip()


def recorte_js(ids):
    """JS que se añade a deck.js para dejar solo esas tarjetas (en ese orden)."""
    return (";(function(){var q=%s;var t=window.DECK.tarjetas;"
            "window.DECK.tarjetas=q.map(function(id){return t.find(function(c){return c.id===id;});});})();" % json.dumps(ids))


def nuevo(browser, w=390, h=760, mobile=True, init=None, deck_extra=None):
    ctx = browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=2,
                              is_mobile=mobile, has_touch=mobile, locale="es-ES")
    page = ctx.new_page()
    page.route("https://fonts.googleapis.com/**", lambda r: r.fulfill(status=200, content_type="text/css", body=FONTS_CSS))
    page.route("https://fonts.gstatic.com/**", lambda r: r.abort())
    if deck_extra:
        def deck(route):
            route.fulfill(status=200, content_type="text/javascript", body=route.fetch().text() + deck_extra)
        page.route("**/deck.js", deck)
    errores = []
    page.on("pageerror", lambda e: errores.append(str(e)))
    page.on("console", lambda m: errores.append("console: " + m.text) if m.type == "error" else None)
    if init:
        page.add_init_script(init)
    page.goto(BASE)
    page.wait_for_timeout(500)
    return ctx, page, errores


FOTO_ID = {}  # nombre de archivo de la foto -> id de la tarjeta (se rellena en main)


def actual(page):
    src = page.get_attribute("#pieza", "src")
    return FOTO_ID.get(src.split("/")[-1].rsplit(".", 1)[0], src.split("/")[-1].rsplit(".", 1)[0])


def esperar_ficha(page):
    page.wait_for_selector("#ficha:not([hidden])")
    page.wait_for_timeout(420)  # el botón Siguiente ignora pulsaciones durante 350 ms


def caja(page, sel):
    return page.eval_on_selector(sel, "e => e.getBoundingClientRect().toJSON()")


def usados(page, clase="usado"):
    return page.evaluate("document.querySelectorAll('#agujeros i.%s').length" % clase)


def jugar_bien(page, nombres, n):
    """Responde bien n diapositivas seguidas y devuelve el orden en que han salido."""
    orden = []
    for _ in range(n):
        cid = actual(page); orden.append(cid)
        page.fill("#respuesta", nombres[cid]); page.press("#respuesta", "Enter")
        esperar_ficha(page); page.tap("#siguiente"); page.wait_for_timeout(120)
    return orden


def teclado_con_pistas(page, alto, captura, min_vitrina):
    """Con el teclado abierto (zona visible de `alto` px), pide las dos pistas y comprueba qué se ve."""
    ancho = page.viewport_size["width"]
    page.set_viewport_size({"width": ancho, "height": alto})
    page.wait_for_timeout(350)
    page.tap("#pedir-pista"); page.wait_for_timeout(150)
    page.tap("#pedir-pista"); page.wait_for_timeout(350)
    v, p, i, b = (caja(page, s) for s in ("#vitrina", "#pistas", "#respuesta", "#comprobar"))
    vis = min(v["bottom"], alto) - max(v["top"], 0)
    print(f"teclado abierto ({ancho}x{alto}) con 2 pistas: vitrina visible {round(vis)} px, "
          f"pistas {round(p['top'])}-{round(p['bottom'])}, campo {round(i['top'])}-{round(i['bottom'])}")
    check(p["top"] >= 0 and p["bottom"] <= alto, f"con teclado ({ancho}x{alto}) las pistas no se ven enteras")
    check(i["top"] >= 0 and i["bottom"] <= alto and b["bottom"] <= alto, f"con teclado ({ancho}x{alto}) y pistas el campo queda tapado")
    if min_vitrina is not None:  # en el móvil pequeño se acepta que la foto quede fuera de la vista
        check(vis >= min_vitrina, f"con teclado ({ancho}x{alto}) y pistas la vitrina se ve poco ({round(vis)} px)")
    check(page.evaluate("document.activeElement.id") == "respuesta", "al pedir pista con el teclado abierto se pierde el foco")
    page.screenshot(path="shots/" + captura)


def main():
    global FOTO_ID, BASE
    os.chdir(Path(__file__).resolve().parent)
    Path("shots").mkdir(exist_ok=True)
    BASE = arrancar() + "/index.html"
    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--no-sandbox"])
        ctx, page, errores = nuevo(browser)
        deck = page.evaluate("window.DECK")
        for t in deck["tarjetas"]:
            fotos = t.get("imagenes") or ([t["imagen"]] if t.get("imagen") else [])
            for f in fotos:
                FOTO_ID[f.split("/")[-1].rsplit(".", 1)[0]] = t["id"]
        nombres = {t["id"]: t["nombre"] for t in deck["tarjetas"]}
        ids = list(nombres)
        pistas_de = {t["id"]: t.get("pistas") or [] for t in deck["tarjetas"]}
        sin_pistas = [i for i, ps in pistas_de.items() if len(ps) != 2]
        check(not sin_pistas, "tarjetas sin sus 2 pistas: " + ", ".join(sin_pistas))
        check("cada pista gasta un intento" in page.inner_text("#reglas"), "el inicio no explica las pistas")
        page.screenshot(path="shots/01-inicio.png")

        # --- sesión de 20 ---
        page.tap("#tanda-20")
        page.wait_for_timeout(400)
        check(page.evaluate("document.activeElement.id") == "respuesta", "el campo de respuesta no recibe el foco al empezar")
        check(page.evaluate("document.getElementById('app').classList.contains('escribiendo')"), "no entra en modo escribiendo en táctil")
        check(page.get_attribute("#respuesta", "autocorrect") == "off" and page.get_attribute("#respuesta", "autocapitalize") == "none", "autocorrector o mayúsculas activados")
        page.screenshot(path="shots/02-pregunta.png")

        # simular el teclado abierto: la zona visible baja a 420 px
        page.set_viewport_size({"width": 390, "height": 420})
        page.wait_for_timeout(350)
        caja_v, caja_i, caja_b = caja(page, "#vitrina"), caja(page, "#respuesta"), caja(page, "#comprobar")
        print("teclado abierto: vitrina", round(caja_v["top"]), round(caja_v["bottom"]), "campo", round(caja_i["top"]), round(caja_i["bottom"]))
        check(caja_v["top"] >= 0 and caja_v["height"] >= 120, "con teclado la vitrina no se ve entera")
        check(caja_i["bottom"] <= 420 and caja_b["bottom"] <= 420, "con teclado el campo de respuesta queda tapado")
        page.screenshot(path="shots/03-teclado.png")
        page.set_viewport_size({"width": 390, "height": 760})
        page.wait_for_timeout(300)

        esperado = {}  # id -> dict nivel/vistas/primera/luego/falladas

        def anotar(cid, res):
            d = esperado.setdefault(cid, {"nivel": 0, "vistas": 0, "primera": 0, "luego": 0, "falladas": 0})
            d["vistas"] += 1
            if res == "primera":
                d["primera"] += 1; d["nivel"] = min(5, d["nivel"] + 1)
            elif res == "luego":
                d["luego"] += 1; d["nivel"] = max(0, d["nivel"] - 1)
            else:
                d["falladas"] += 1; d["nivel"] = 0

        # respuestas válidas de cada tarjeta, sacadas del propio deck.js (no hay que tocar nada al añadir muestras)
        sin_tildes = lambda x: "".join(c for c in unicodedata.normalize("NFD", x) if unicodedata.category(c) != "Mn")
        variantes = {}
        for t in deck["tarjetas"]:
            n = t["nombre"]
            alt = t.get("alternativas") or [n]
            variantes[t["id"]] = [n, sin_tildes(n).lower(), "la " + n.lower(), alt[0].upper()]
        historial, resultados = [], []
        patrones = ["primera", "luego", "nolose", "fallada", "vacia", "pista2", "pista1fallo", "luego"]
        for k in range(20):
            cid = actual(page)
            historial.append(cid)
            check(page.inner_text("#contador").replace("\n", " ").strip() == f"{k + 1} / 20", f"contador incorrecto en la {k + 1}")
            check(page.is_hidden("#pistas") and page.is_enabled("#pedir-pista") and usados(page) == 0, f"las pistas no se reinician en la diapositiva {k + 1}")
            patron = patrones[k % len(patrones)]
            buena = variantes[cid][k % 4]
            sello_esperado, nota_esperada = None, None
            if patron == "primera":
                page.fill("#respuesta", buena); page.press("#respuesta", "Enter"); res = "primera"
            elif patron == "vacia":
                page.fill("#respuesta", "  "); page.tap("#comprobar")
                check("Escribe un nombre" in page.inner_text("#mensaje"), "no avisa de respuesta vacía")
                check(usados(page) == 0, "la respuesta vacía gasta un intento")
                page.fill("#respuesta", buena); page.tap("#comprobar"); res = "primera"
            elif patron == "luego":
                page.fill("#respuesta", "respuesta equivocada"); page.tap("#comprobar")
                page.wait_for_timeout(120)
                check("quedan 2 intentos" in page.inner_text("#mensaje"), "mensaje de error incorrecto")
                check(page.evaluate("document.activeElement.id") == "respuesta", "al fallar se pierde el foco del campo")
                if k == 1:
                    page.screenshot(path="shots/04-error.png")
                page.fill("#respuesta", buena); page.press("#respuesta", "Enter"); res = "luego"
                sello_esperado = "Al segundo intento"
            elif patron == "pista2":
                ps = [limpiar(x) for x in pistas_de[cid]]
                if k == 5:
                    # con el teclado abierto: las pistas y el campo se tienen que ver
                    teclado_con_pistas(page, 420, "03b-teclado-pistas.png", 60)
                    page.set_viewport_size({"width": 390, "height": 760}); page.wait_for_timeout(300)
                    check(usados(page) == 2 and usados(page, "pista") == 2, "las dos pistas no gastan dos intentos")
                else:
                    page.tap("#pedir-pista"); page.wait_for_timeout(150)
                    check(page.is_visible("#pistas") and ps[0] in limpiar(page.inner_text("#pistas")), f"no aparece la pista 1 de {cid}")
                    check(usados(page) == 1 and usados(page, "pista") == 1, "la pista no gasta un intento")
                    msg = page.inner_text("#mensaje")
                    check("Pista 1 de 2" in msg and "quedan 2 intentos" in msg, f"mensaje de la pista 1 incorrecto: {msg}")
                    check(page.evaluate("document.activeElement.id") == "respuesta", "al pedir pista se pierde el foco del campo")
                    page.tap("#pedir-pista"); page.wait_for_timeout(150)
                    check(usados(page) == 2 and usados(page, "pista") == 2, "la segunda pista no gasta un intento")
                    check("Pista 2 de 2" in page.inner_text("#mensaje") and "queda 1 intento" in page.inner_text("#mensaje"), "mensaje de la pista 2 incorrecto")
                    page.screenshot(path="shots/04b-pistas.png")
                texto = limpiar(page.inner_text("#pistas"))
                check(ps[0] in texto and ps[1] in texto and texto.count("Pista ") == 2, f"no se ven las dos pistas de {cid}")
                check(page.is_disabled("#pedir-pista"), "deja pedir una tercera pista")
                check("2 con pistas" in page.get_attribute("#agujeros", "aria-label"), "los agujeros no dicen que se usaron pistas")
                page.fill("#respuesta", buena); page.press("#respuesta", "Enter"); res = "luego"
                sello_esperado, nota_esperada = "Con dos pistas", "Pediste 2 pistas."
            elif patron == "pista1fallo":
                page.fill("#respuesta", "respuesta equivocada"); page.press("#respuesta", "Enter"); page.wait_for_timeout(120)
                check(page.is_enabled("#pedir-pista"), "tras un fallo no deja pedir pista")
                page.tap("#pedir-pista"); page.wait_for_timeout(150)
                check(usados(page) == 2 and usados(page, "pista") == 1, "fallo + pista no gastan dos intentos")
                check(page.is_disabled("#pedir-pista"), "con un solo intento restante deja pedir otra pista")
                check(limpiar(page.inner_text("#pistas")).count("Pista ") == 1, "tras un fallo aparece más de una pista")
                page.fill("#respuesta", "otra equivocada"); page.press("#respuesta", "Enter"); res = "fallada"
                nota_esperada = "Pediste 1 pista."
            elif patron == "nolose":
                page.tap("#nolose"); res = "fallada"
            else:
                for intento in range(3):
                    page.fill("#respuesta", "respuesta equivocada " + str(intento)); page.press("#respuesta", "Enter")
                    page.wait_for_timeout(60)
                res = "fallada"
            esperar_ficha(page)
            anotar(cid, res)
            resultados.append((cid, res))
            check(page.inner_text("#f-nombre") == nombres[cid], f"la ficha no muestra el nombre de {cid}")
            check(page.evaluate("document.querySelectorAll('#f-datos > div').length") == 6, f"la ficha de {cid} no tiene 6 líneas")
            sello = page.inner_text("#f-sello")
            check((res == "primera") == (sello == "A la primera"), f"sello incorrecto ({sello}) para {res}")
            if sello_esperado:
                check(sello == sello_esperado, f"sello «{sello}» en vez de «{sello_esperado}»")
            if nota_esperada:
                check(nota_esperada in page.inner_text("#f-respuestas"), f"la ficha no dice «{nota_esperada}»")
            check(page.evaluate("document.activeElement.id") == "siguiente", "tras responder, el foco no va a Siguiente")
            check(f"Nivel {esperado[cid]['nivel']} de 5" in page.inner_text("#f-nivel"), f"nivel mostrado incorrecto para {cid}")
            if k == 0:
                page.screenshot(path="shots/05-ficha-acierto.png")
            if k == 5:
                page.screenshot(path="shots/05b-ficha-pistas.png")
            if res == "fallada" and k == 3:
                page.screenshot(path="shots/06-ficha-fallo.png")
                # ampliación
                page.tap("#vitrina")
                page.wait_for_selector("#zoom:not([hidden])")
                page.dblclick("#zoom-lienzo", position={"x": 195, "y": 300})
                page.wait_for_timeout(200)
                escala = page.evaluate("getComputedStyle(document.getElementById('zoom-img')).transform")
                check(escala != "none" and "matrix(2.5" in escala, f"el doble toque no amplía ({escala})")
                page.screenshot(path="shots/07-zoom.png")
                page.tap("#zoom-cerrar")
                page.wait_for_selector("#zoom", state="hidden")
            # pasar: Enter en la mitad de los casos, botón en la otra
            if k % 2:
                page.keyboard.press("Enter")
            else:
                page.tap("#siguiente")
            page.wait_for_timeout(150)

        # orden: con más de 20 muestras, una sesión de 20 no repite ninguna (aunque se falle)
        print("orden:", " ".join(historial))
        check(len(set(historial)) == len(historial), "se repite una muestra aunque quedan muestras sin salir")

        # resumen
        page.wait_for_selector("#v-resumen:not([hidden])")
        n = {r: sum(1 for _, x in resultados if x == r) for r in ("primera", "luego", "fallada")}
        check(page.inner_text("#r-primera") == str(n["primera"]) and page.inner_text("#r-luego") == str(n["luego"]) and page.inner_text("#r-falladas") == str(n["fallada"]), "las cifras del resumen no cuadran")
        repasar = []
        for cid, r in resultados:
            if r != "primera" and cid not in repasar:
                repasar.append(cid)
        check(page.evaluate("document.querySelectorAll('#r-lista li').length") == len(repasar), "la lista de repaso no cuadra")
        check("con 2 pistas" in page.inner_text("#r-lista") and "con 1 pista" in page.inner_text("#r-lista"), "el resumen no dice qué muestras se respondieron con pista")
        page.screenshot(path="shots/08-resumen.png", full_page=True)

        # repaso de las falladas, todas bien
        page.tap("#r-repasar")
        page.wait_for_timeout(300)
        vistos = []
        for k in range(len(repasar)):
            cid = actual(page); vistos.append(cid)
            check(page.inner_text("#contador").startswith("Repaso"), "el repaso no se identifica")
            page.fill("#respuesta", nombres[cid]); page.press("#respuesta", "Enter")
            esperar_ficha(page); anotar(cid, "primera")
            page.tap("#siguiente"); page.wait_for_timeout(150)
        check(sorted(vistos) == sorted(repasar), "el repaso no recorre exactamente las falladas")
        page.wait_for_selector("#v-resumen:not([hidden])")
        check(page.inner_text("#r-titulo") == "Repaso terminado", "falta el resumen del repaso")

        # estadísticas
        page.tap("#r-estadisticas")
        page.wait_for_selector("#v-estadisticas:not([hidden])")
        guardado = page.evaluate("JSON.parse(localStorage.getItem('%s'))" % CLAVE)
        for cid, d in esperado.items():
            g = guardado["muestras"].get(cid, {})
            for campo in ("nivel", "vistas", "primera", "luego", "falladas"):
                check(g.get(campo) == d[campo], f"estadística {campo} de {cid}: {g.get(campo)} en vez de {d[campo]}")
        texto = page.inner_text("#e-lista")
        for cid, d in esperado.items():
            pct = int((d["primera"] + d["luego"]) / d["vistas"] * 100 + 0.5)
            check(f"{pct} %" in texto, f"no aparece el {pct} % de {cid}")
        print("esperado:", json.dumps(esperado))
        page.screenshot(path="shots/09-estadisticas.png", full_page=True)

        # persistencia entre sesiones
        page.reload(); page.wait_for_timeout(400)
        page.tap("#ir-estadisticas"); page.wait_for_timeout(200)
        check(page.inner_text("#e-lista") == texto, "las estadísticas no se conservan al recargar")
        # reinicio
        page.tap("#e-reiniciar"); page.tap("#e-si"); page.wait_for_timeout(150)
        check(page.inner_text("#e-lista").count("sin ver") == len(nombres), "el reinicio no deja las muestras a cero")
        check(not errores, "errores en la consola: " + "; ".join(errores))
        ctx.close()

        # --- rondas: con 6 muestras y 20 diapositivas, cada tanda de 6 las enseña todas sin repetir ---
        seis = ids[:6]
        ctx, page, errores = nuevo(browser, deck_extra=recorte_js(seis))
        page.tap("#tanda-20"); page.wait_for_timeout(300)
        orden = jugar_bien(page, nombres, 20)
        print("rondas (6 muestras):", " | ".join(" ".join(orden[a:a + 6]) for a in range(0, 20, 6)))
        for a in (0, 6, 12):
            check(sorted(orden[a:a + 6]) == sorted(seis), f"la ronda que empieza en la {a + 1} no tiene las 6 muestras sin repetir")
        check(len(set(orden[18:20])) == 2, "la última ronda repite muestra")
        huecos = []
        for i, cid in enumerate(orden):
            j = next((j for j in range(i + 1, len(orden)) if orden[j] == cid), None)
            if j is not None:
                huecos.append(j - i)
        print("diapositivas entre dos apariciones de la misma muestra:", sorted(set(huecos)))
        check(min(huecos) >= 4, f"una muestra vuelve a salir demasiado pronto ({min(huecos)})")
        check(not errores, "errores en la consola (rondas): " + "; ".join(errores))
        ctx.close()

        # --- prioridad: las que más fallas salen antes y más ---
        ahora = int(time.time() * 1000)
        falladas, sin_ver = [ids[5], ids[17], ids[30]], [ids[0], ids[10], ids[20]]
        muestras = {}
        for i in ids:
            if i in falladas:
                muestras[i] = {"nivel": 0, "vistas": 8, "primera": 0, "luego": 0, "falladas": 8, "t": ahora}
            elif i not in sin_ver:
                muestras[i] = {"nivel": 5, "vistas": 12, "primera": 12, "luego": 0, "falladas": 0, "t": ahora}
        estado = json.dumps({"v": 1, "reinicio": 0, "muestras": muestras})
        init = ("try { if (!sessionStorage.getItem('sembrado')) { localStorage.setItem(%s, %s); sessionStorage.setItem('sembrado', '1'); } } catch (e) {}"
                % (json.dumps(CLAVE), json.dumps(estado)))
        ctx, page, errores = nuevo(browser, init=init)
        page.tap("#ir-estadisticas"); page.wait_for_timeout(200)
        filas = page.eval_on_selector_all("#e-lista .fila-nombre", "els => els.map(e => e.firstChild.textContent)")
        print("estadísticas, de arriba abajo:", ", ".join(filas[:7]), "…")
        check(sorted(filas[:3]) == sorted(nombres[i] for i in falladas), "arriba de las estadísticas no están las que más fallas")
        check(sorted(filas[3:6]) == sorted(nombres[i] for i in sin_ver), "después de las más falladas no van las que no has visto")
        check("más te van a salir" in page.inner_text("#e-resumen"), "las estadísticas no explican el orden")
        page.screenshot(path="shots/11-estadisticas-orden.png")
        # en la colección se ve lo mismo: nivel en las tarjetas y aciertos en la ficha
        page.tap("#e-volver"); page.wait_for_timeout(150); page.tap("#ir-coleccion"); page.wait_for_timeout(300)
        dominada = next(i for i in ids if i not in falladas and i not in sin_ver)
        on = lambda i: page.eval_on_selector(f'.tarjeta[data-id="{i}"]', "b => b.querySelectorAll('.pips i.on').length")
        check(on(dominada) == 5 and on(falladas[0]) == 0, "las tarjetas de la colección no enseñan el nivel")
        for i, texto_esperado in ((falladas[0], "Nivel 0 de 5 · acertada 0 de 8 veces"), (dominada, "Nivel 5 de 5 · acertada 12 de 12 veces"), (sin_ver[0], "Todavía no ha salido en tus tests.")):
            page.tap(f'.tarjeta[data-id="{i}"]'); page.wait_for_timeout(250)
            check(texto_esperado in page.inner_text("#m-estado"), f"la ficha de {i} en la colección no dice «{texto_esperado}»")
            page.tap("#m-volver"); page.wait_for_timeout(200)
        ctx.close()
        # Con 332 muestras el sorteo de 20 diluye a propósito el peso de 3 falladas (≈3 % cada una),
        # así que la prioridad se prueba aislada: 24 muestras, de ellas las 3 falladas y las 3 sin ver.
        otras = [i for i in ids if i not in falladas and i not in sin_ver][:18]
        subconjunto = falladas + sin_ver + otras
        ctx, page, errores = nuevo(browser, init=init, deck_extra=recorte_js(subconjunto))
        page.tap("#tanda-20"); page.wait_for_timeout(300)
        orden = jugar_bien(page, nombres, 20)
        pos = [orden.index(i) + 1 for i in falladas if i in orden]
        print("las 3 muy falladas salen en las posiciones", pos, "de 20 (entre 24 muestras)")
        check(len(pos) >= 2, "las muestras que más fallas no salen en la sesión")
        check(len(set(orden)) == 20, "se repite una muestra en la sesión de prioridad")
        check(not errores, "errores en la consola (prioridad): " + "; ".join(errores))
        ctx.close()

        # --- la colección: todas las muestras por grupos, filtros, búsqueda y ficha con anterior/siguiente ---
        tipos = {t["id"]: t.get("tipo") for t in deck["tarjetas"]}
        ctx, page, errores = nuevo(browser)
        check(limpiar(page.inner_text("#marca")) == "VISU BIOLOGIA Y GEOLOGIA", "la portada no se llama VISU BIOLOGIA Y GEOLOGIA")
        check(page.title() == "VISU BIOLOGIA Y GEOLOGIA", "el título de la página no es VISU BIOLOGIA Y GEOLOGIA")
        page.tap("#ir-coleccion"); page.wait_for_timeout(400)
        check(page.is_visible("#v-coleccion") and page.is_hidden("#v-inicio"), "no se abre la colección")
        en_pantalla = lambda: page.eval_on_selector_all("#c-grupos .tarjeta", "els => els.map(e => e.dataset.id)")
        lista = en_pantalla()
        check(sorted(lista) == sorted(ids), "la colección no enseña todas las muestras una vez")
        grupos = page.eval_on_selector_all("#c-grupos .grupo", "gs => gs.map(g => [g.querySelector('h3').firstChild.textContent, Array.from(g.querySelectorAll('.tarjeta')).map(t => t.dataset.id)])")
        print("colección:", "; ".join(f"{g} {len(ms)}" for g, ms in grupos))
        de = {m: g for g, ms in grupos for m in ms}
        for m, g in {"granito": "Rocas ígneas", "pumita": "Rocas ígneas", "peridotita": "Rocas ígneas", "antracita": "Rocas sedimentarias",
                     "yeso": "Rocas sedimentarias", "pizarra": "Rocas metamórficas", "marmol": "Rocas metamórficas", "pirita": "Minerales",
                     "trilobites": "Fósiles"}.items():
            if m in de:
                check(de[m] == g, f"{m} sale en «{de[m]}» en vez de «{g}»")
        check("Otras rocas" not in de.values() and "Otras muestras" not in de.values(), "hay muestras sin clasificar en la colección")
        clave = lambda x: sin_tildes(x).lower()
        for g, ms in grupos:
            check([clave(nombres[m]) for m in ms] == sorted(clave(nombres[m]) for m in ms), f"«{g}» no está en orden alfabético")
        page.screenshot(path="shots/15-coleccion.png")
        page.screenshot(path="shots/15b-coleccion-entera.png", full_page=True)
        for tipo in ("mineral", "roca", "fosil"):
            page.tap(f'#c-filtros .chip[data-tipo="{tipo}"]'); page.wait_for_timeout(200)
            check(sorted(en_pantalla()) == sorted(i for i in ids if tipos[i] == tipo), f"el filtro {tipo} no deja solo esas muestras")
            check(page.get_attribute(f'#c-filtros .chip[data-tipo="{tipo}"]', "aria-pressed") == "true", f"el filtro {tipo} no se marca")
        page.tap('#c-filtros .chip[data-tipo=""]'); page.wait_for_timeout(200)
        for buscado, esperado in (("marmol", ["triturus-marmoratus", "marmol"]), ("PÓMEZ", ["pumita"]), ("zzzz", [])):
            page.fill("#c-buscar", buscado); page.wait_for_timeout(150)
            check(en_pantalla() == esperado, f"buscar «{buscado}» da {en_pantalla()} en vez de {esperado}")
        check(page.is_visible("#c-vacio"), "sin resultados no avisa")
        page.fill("#c-buscar", ""); page.wait_for_timeout(150)
        check(en_pantalla() == lista, "al borrar la búsqueda no vuelven todas")
        # las fotos se cargan según se baja (carga diferida)
        page.eval_on_selector('.tarjeta[data-id="pirita"]', "e => e.scrollIntoView({block: 'center'})"); page.wait_for_timeout(700)
        check(page.eval_on_selector('.tarjeta[data-id="pirita"] img', "i => i.complete && i.naturalWidth > 0"), "las fotos de la colección no cargan al bajar")
        # abrir una ficha desde media página
        page.eval_on_selector('.tarjeta[data-id="granito"]', "e => e.scrollIntoView({block: 'center'})"); page.wait_for_timeout(150)
        antes = page.evaluate("window.scrollY")
        page.tap('.tarjeta[data-id="granito"]'); page.wait_for_timeout(500)
        k = lista.index("granito")
        check(page.is_visible("#v-muestra") and page.inner_text("#m-nombre") == "Granito", "no se abre la ficha de la muestra")
        check(page.get_attribute("#m-img", "src") == "img/granito.webp" and page.evaluate("document.querySelectorAll('#m-datos > div').length") == 6, "la ficha de la colección no tiene la foto o las 6 líneas")
        check(limpiar(page.inner_text("#m-pos")) == f"{k + 1} / {len(lista)}", "la posición de la ficha no cuadra")
        check(page.evaluate("window.scrollY") == 0, "la ficha no empieza arriba")
        check(page.is_hidden("#m-alternativas"), "enseña plurales como otros nombres")
        page.screenshot(path="shots/16-muestra.png")
        page.tap("#m-siguiente"); page.wait_for_timeout(200)
        check(page.inner_text("#m-nombre") == nombres[lista[(k + 1) % len(lista)]], "Siguiente no pasa a la muestra de al lado")
        for _ in range(2):
            page.tap("#m-anterior"); page.wait_for_timeout(150)
        check(page.inner_text("#m-nombre") == nombres[lista[k - 1]], "Anterior no vuelve a la muestra de antes")
        page.tap("#m-vitrina"); page.wait_for_selector("#zoom:not([hidden])")
        check(page.get_attribute("#zoom-img", "src") == page.get_attribute("#m-img", "src"), "la ampliación no enseña la muestra de la ficha")
        page.tap("#zoom-cerrar"); page.wait_for_selector("#zoom", state="hidden")
        check(page.evaluate("document.activeElement.id") == "m-vitrina", "al cerrar la ampliación se pierde el sitio")
        page.tap("#m-volver"); page.wait_for_timeout(300)
        check(page.is_visible("#v-coleccion"), "Volver no regresa a la colección")
        check(page.evaluate("document.activeElement.dataset.id") == lista[k - 1], "al volver no se marca la última muestra vista")
        check(abs(page.evaluate("window.scrollY") - antes) < 400, "al volver la colección no está donde estaba")
        # otros nombres: solo los distintos de verdad
        page.tap('.tarjeta[data-id="pumita"]'); page.wait_for_timeout(250)
        otros = page.inner_text("#m-alternativas")
        check("Piedra pómez" in otros and "Pumitas" not in otros, f"otros nombres de la pumita: «{otros}»")
        # desde la primera, Anterior da la vuelta
        page.tap("#m-volver"); page.wait_for_timeout(200)
        page.tap(f'.tarjeta[data-id="{lista[0]}"]'); page.wait_for_timeout(250)
        page.tap("#m-anterior"); page.wait_for_timeout(150)
        check(page.inner_text("#m-nombre") == nombres[lista[-1]], "desde la primera, Anterior no va a la última")
        page.tap("#m-volver"); page.wait_for_timeout(200)
        page.tap("#c-volver"); page.wait_for_timeout(200)
        check(page.is_visible("#v-inicio"), "Volver de la colección no lleva al inicio")
        page.tap("#coleccion"); page.wait_for_timeout(300)
        check(page.is_visible("#v-coleccion"), "tocar la vitrina del inicio no abre la colección")
        check(not errores, "errores en la consola (colección): " + "; ".join(errores))
        ctx.close()

        # --- el peor caso (las pistas más largas) con el teclado abierto, en dos tamaños de móvil ---
        larga = max(ids, key=lambda i: sum(len(x) for x in pistas_de[i]))
        print("pistas más largas:", larga)
        for ancho, alto, alto_teclado, min_vitrina, captura in ((390, 760, 420, 60, "12-pistas-largas-390.png"),
                                                                (360, 640, 340, None, "13-pistas-largas-360.png")):
            ctx, page, errores = nuevo(browser, ancho, alto, deck_extra=recorte_js([larga]))
            page.tap("#tanda-20"); page.wait_for_timeout(300)
            teclado_con_pistas(page, alto_teclado, captura, min_vitrina)
            check(not errores, "errores en la consola (pistas largas): " + "; ".join(errores))
            ctx.close()

        # --- con el teclado cerrado (móvil pequeño): pedir pista no lo abre y se ven foto, pistas y campo ---
        ctx, page, errores = nuevo(browser, 360, 640, deck_extra=recorte_js([larga]))
        page.tap("#tanda-20"); page.wait_for_timeout(300)
        page.evaluate("document.getElementById('respuesta').blur()"); page.wait_for_timeout(300)
        page.tap("#pedir-pista"); page.wait_for_timeout(150)
        page.tap("#pedir-pista"); page.wait_for_timeout(400)
        check(page.evaluate("document.activeElement.id") != "respuesta" and not page.evaluate("document.getElementById('app').classList.contains('escribiendo')"),
              "con el teclado cerrado, pedir pista lo vuelve a abrir")
        v, pz, i = caja(page, "#vitrina"), caja(page, "#pistas"), caja(page, "#respuesta")
        vis = min(v["bottom"], 640) - max(v["top"], 0)
        print(f"teclado cerrado (360x640) con 2 pistas: vitrina visible {round(vis)} px, pistas {round(pz['top'])}-{round(pz['bottom'])}, campo {round(i['top'])}-{round(i['bottom'])}")
        check(pz["top"] >= 0 and pz["bottom"] <= 640 and i["bottom"] <= 640, "con el teclado cerrado no se ven las pistas y el campo")
        check(vis >= 150, f"con el teclado cerrado y pistas la foto se ve poco ({round(vis)} px)")
        page.screenshot(path="shots/14-pistas-sin-teclado-360.png")
        page.tap("#respuesta"); page.wait_for_timeout(300)
        check(page.evaluate("document.activeElement.id") == "respuesta", "tras pedir pista no se puede volver al campo")
        page.fill("#respuesta", nombres[larga]); page.press("#respuesta", "Enter")
        esperar_ficha(page)
        check(page.inner_text("#f-sello") == "Con dos pistas", "con el teclado cerrado, la ficha no dice «Con dos pistas»")
        check(not errores, "errores en la consola (teclado cerrado): " + "; ".join(errores))
        ctx.close()

        # --- ordenador: sesión en dos columnas ---
        ctx, page, errores = nuevo(browser, 1280, 800, mobile=False)
        page.click("#tanda-30"); page.wait_for_timeout(300)
        check(page.evaluate("document.activeElement.id") == "respuesta", "en el ordenador el campo no tiene el foco")
        page.click("#pedir-pista"); page.wait_for_timeout(150)
        check(page.is_visible("#pistas") and page.evaluate("document.activeElement.id") == "respuesta", "en el ordenador la pista no sale o se pierde el foco")
        page.screenshot(path="shots/10b-ordenador-pista.png")
        cid = actual(page)
        page.keyboard.type(nombres[cid]); page.keyboard.press("Enter")
        esperar_ficha(page)
        check(page.inner_text("#f-sello") == "Con una pista", "en el ordenador el sello no dice «Con una pista»")
        page.screenshot(path="shots/10-ordenador.png")
        page.keyboard.press("Enter"); page.wait_for_timeout(200)
        check(page.inner_text("#contador").replace("\n", " ") == "2 / 30", "Enter no pasa a la siguiente en el ordenador")
        check(not errores, "errores en la consola (ordenador): " + "; ".join(errores))
        ctx.close()

        # --- ordenador: la colección en varias columnas y la ficha con foto y etiqueta lado a lado ---
        ctx, page, errores = nuevo(browser, 1280, 800, mobile=False)
        page.click("#ir-coleccion"); page.wait_for_timeout(400)
        columnas = page.eval_on_selector(".vitrinas", "u => getComputedStyle(u).gridTemplateColumns.split(' ').length")
        check(columnas >= 5, f"en el ordenador la colección solo tiene {columnas} columnas")
        page.screenshot(path="shots/17-coleccion-ordenador.png")
        lista = page.eval_on_selector_all("#c-grupos .tarjeta", "els => els.map(e => e.dataset.id)")
        page.click(f'.tarjeta[data-id="{lista[2]}"]'); page.wait_for_timeout(500)
        v, e = caja(page, "#m-vitrina"), caja(page, "#m-etiqueta")
        check(v["right"] <= e["left"] and v["height"] >= 420, "en el ordenador la foto y la etiqueta no van lado a lado")
        page.screenshot(path="shots/18-muestra-ordenador.png")
        page.keyboard.press("ArrowRight"); page.wait_for_timeout(150)
        check(page.inner_text("#m-nombre") == nombres[lista[3]], "la flecha derecha no pasa a la siguiente muestra")
        page.keyboard.press("ArrowLeft"); page.keyboard.press("ArrowLeft"); page.wait_for_timeout(150)
        check(page.inner_text("#m-nombre") == nombres[lista[1]], "la flecha izquierda no vuelve a la anterior")
        page.keyboard.press("Escape"); page.wait_for_timeout(200)
        check(page.is_visible("#v-coleccion"), "Escape no vuelve a la colección")
        check(not errores, "errores en la consola (colección en el ordenador): " + "; ".join(errores))
        ctx.close()

        # --- crédito de la foto en la ficha (creditos.json) ---
        credito_json = json.dumps({"trilobites": {"autor": "Ana Ejemplo", "licencia": "CC BY 4.0", "enlace": "https://example.org/ana"}})
        ctx = browser.new_context(viewport={"width": 390, "height": 760}, device_scale_factor=2, is_mobile=True, has_touch=True, locale="es-ES")
        page = ctx.new_page()
        page.route("https://fonts.googleapis.com/**", lambda r: r.fulfill(status=200, content_type="text/css", body=FONTS_CSS))
        page.route("**/creditos.json", lambda r: r.fulfill(status=200, content_type="application/json", body=credito_json))
        errores = []
        page.on("pageerror", lambda e: errores.append(str(e)))
        page.on("console", lambda m: errores.append("console: " + m.text) if m.type == "error" else None)
        page.goto(BASE); page.wait_for_timeout(500)
        page.tap("#ir-coleccion"); page.wait_for_timeout(300)
        page.tap('.tarjeta[data-id="trilobites"]'); page.wait_for_timeout(300)
        check(page.is_visible("#m-credito"), "no se muestra el crédito de la foto")
        check("Ana Ejemplo" in page.inner_text("#m-credito") and "CC BY 4.0" in page.inner_text("#m-credito"), "el crédito no trae autor y licencia")
        check(page.get_attribute("#m-credito a", "href") == "https://example.org/ana", "el crédito no enlaza a la fuente")
        page.screenshot(path="shots/21-credito.png")
        page.tap("#m-volver"); page.wait_for_timeout(200)
        page.tap('.tarjeta[data-id="granito"]'); page.wait_for_timeout(300)
        check(page.is_hidden("#m-credito"), "una muestra sin crédito muestra un crédito vacío")
        check(not errores, "errores en la consola (crédito): " + "; ".join(errores))
        ctx.close()

        # --- exportar / importar estadísticas (ida y vuelta entre dispositivos) ---
        ahora = int(time.time() * 1000)
        sembrado = {"trilobites": {"nivel": 4, "vistas": 10, "primera": 8, "luego": 1, "falladas": 1, "t": ahora},
                    "granito": {"nivel": 2, "vistas": 3, "primera": 2, "luego": 1, "falladas": 0, "t": ahora}}
        estado = json.dumps({"v": 1, "reinicio": 0, "muestras": sembrado})
        init = "try { localStorage.setItem(%s, %s); } catch (e) {}" % (json.dumps(CLAVE), json.dumps(estado))
        ctx, page, errores = nuevo(browser, init=init)
        page.tap("#ir-estadisticas"); page.wait_for_timeout(250)
        check("este navegador" in page.inner_text("#e-sync"), "las estadísticas no dicen que se guardan en este navegador")
        # exportar: el cuadro trae el estado completo en JSON y el enlace de descarga tiene nombre
        page.tap("#e-exportar"); page.wait_for_timeout(150)
        exportado = json.loads(page.input_value("#e-exportar-texto"))
        check(exportado["muestras"]["trilobites"]["nivel"] == 4 and exportado["muestras"]["granito"]["vistas"] == 3, "la exportación no trae las estadísticas")
        check(page.get_attribute("#e-descargar", "download") == "estadisticas-visu.json", "el enlace de descarga no tiene nombre de fichero")
        page.screenshot(path="shots/19-exportar.png", full_page=True)
        # importar desde «otro dispositivo»: una muestra más antigua no pisa la actual y una nueva se añade
        otro = json.dumps({"v": 1, "reinicio": 0, "muestras": {
            "trilobites": {"nivel": 1, "vistas": 12, "primera": 8, "luego": 1, "falladas": 3, "t": ahora - 5000},
            "pumita": {"nivel": 3, "vistas": 5, "primera": 5, "luego": 0, "falladas": 0, "t": ahora + 1000}}})
        page.tap("#e-importar"); page.wait_for_timeout(120)
        page.fill("#e-importar-texto", otro)
        page.tap("#e-importar-si"); page.wait_for_timeout(250)
        check("importadas" in page.inner_text("#e-importar-msg"), "no confirma la importación")
        guardado = page.evaluate("JSON.parse(localStorage.getItem('%s'))" % CLAVE)
        check(guardado["muestras"]["trilobites"]["vistas"] == 10, "la importación pisó un dato más antiguo (gana el más reciente)")
        check(guardado["muestras"]["pumita"]["nivel"] == 3, "la importación no añadió la muestra nueva")
        check("Pumita" in page.inner_text("#e-lista"), "la muestra importada no aparece en la lista")
        page.screenshot(path="shots/20-importar.png", full_page=True)
        # ida y vuelta idempotente: exportar e importar lo mismo no cambia el estado
        antes_rt = page.evaluate("localStorage.getItem('%s')" % CLAVE)
        page.tap("#e-exportar"); page.wait_for_timeout(120)
        mismo = page.input_value("#e-exportar-texto")
        page.tap("#e-importar"); page.wait_for_timeout(100)
        page.fill("#e-importar-texto", mismo)
        page.tap("#e-importar-si"); page.wait_for_timeout(200)
        check(page.evaluate("localStorage.getItem('%s')" % CLAVE) == antes_rt, "el ida y vuelta cambió el estado")
        # un texto que no es JSON avisa y no rompe nada
        page.fill("#e-importar-texto", "esto no es json")
        page.tap("#e-importar-si"); page.wait_for_timeout(150)
        check("No se han podido leer" in page.inner_text("#e-importar-msg"), "con un texto inválido no avisa")
        check(page.evaluate("localStorage.getItem('%s')" % CLAVE) == antes_rt, "un import inválido cambió el estado")
        check(not errores, "errores en la consola (exportar/importar): " + "; ".join(errores))
        ctx.close()

        # --- N5: el progreso guardado con un id fusionado pasa al id que queda (gana el `t` más reciente) ---
        ahora = int(time.time() * 1000)
        fusionado = {"v": 1, "reinicio": 0, "muestras": {
            "apismellifera": {"nivel": 3, "vistas": 7, "primera": 5, "luego": 1, "falladas": 1, "t": ahora},
            "apis-mellifera": {"nivel": 1, "vistas": 2, "primera": 1, "luego": 1, "falladas": 0, "t": ahora - 1000}}}
        init = "try { localStorage.setItem(%s, %s); } catch (e) {}" % (json.dumps(CLAVE), json.dumps(json.dumps(fusionado)))
        ctx, page, errores = nuevo(browser, init=init)
        page.tap("#ir-estadisticas"); page.wait_for_timeout(250)
        page.tap("#e-exportar"); page.wait_for_timeout(150)
        exportado = json.loads(page.input_value("#e-exportar-texto"))
        check(exportado["muestras"].get("apis-mellifera", {}).get("nivel") == 3, "N5: el progreso de un id fusionado no pasa al id que queda")
        check("apismellifera" not in exportado["muestras"], "N5: el id fusionado sigue en las estadísticas")
        check(not errores, "errores en la consola (ids fusionados): " + "; ".join(errores))
        ctx.close()

        # ================= S2: modo examen, nombres científicos y simulacro =================
        # el lote trae ya insectos reales; se quitan para que el grupo «Insectos» tenga solo la
        # tarjeta de prueba y la sesión empiece siempre por ella
        prueba_extra = (";window.DECK.tarjetas=window.DECK.tarjetas.filter(function(c){return c.categoria!==\"Insectos\";}).concat(%s);"
                        % json.dumps(PRUEBA, ensure_ascii=False))
        GRUPO_ANIMAL = '#examen-grupos .chip[data-op="categoria:Insectos"]'

        def contexto_examen(examen):
            ctx, page, err = nuevo(browser, 390, 844, deck_extra=prueba_extra)
            page.tap(GRUPO_ANIMAL)
            if examen:
                page.check("#modo-examen")
            page.tap("#tanda-20")
            page.wait_for_timeout(300)
            return ctx, page, err

        def escribe(page, texto):
            page.fill("#respuesta", texto)
            page.press("#respuesta", "Enter")
            page.wait_for_timeout(140)

        # modo examen: género correcto pero especie mal → aviso y cuenta como intento fallado
        ctx, page, errores = contexto_examen(True)
        check(actual(page) == "papilio-machaon", "el grupo elegido no limita la sesión del animal")
        escribe(page, "Papilio xyz")
        check("Género correcto" in page.inner_text("#mensaje"), "no avisa «Género correcto»")
        check(usados(page) == 1, "«género correcto» no gasta intento")
        page.screenshot(path="shots/s2-examen-genero.png")
        # y el nombre científico bien escrito sí se acepta
        escribe(page, "Papilio machaon")
        page.wait_for_selector("#ficha:not([hidden])")
        check(page.inner_text("#f-sello") != "A la primera", "tras fallar, el acierto no debería ser a la primera")
        check(not errores, "errores en la consola (género correcto): " + "; ".join(errores))
        ctx.close()

        # modo examen: una sola letra mal → aviso de ortografía
        ctx, page, errores = contexto_examen(True)
        escribe(page, "Papilio machaom")
        check("Ojo a la ortografía" in page.inner_text("#mensaje"), "no avisa de la ortografía con una letra mal")
        check(usados(page) == 1, "una letra mal no gasta intento")
        ctx.close()

        # modo examen: todo en mayúsculas → no vale
        ctx, page, errores = contexto_examen(True)
        escribe(page, "PAPILIO MACHAON")
        check("mayúsculas" in page.inner_text("#mensaje").lower(), "no avisa de las mayúsculas")
        check(usados(page) == 1, "las mayúsculas mal no gastan intento")
        page.screenshot(path="shots/s2-examen-mayusculas.png")
        ctx.close()

        # modo examen: el nombre común no vale y avisa de que hay que poner el científico
        ctx, page, errores = contexto_examen(True)
        escribe(page, "Macaón")
        check("nombre científico" in page.inner_text("#mensaje"), "en modo examen no pide el nombre científico")
        check(usados(page) == 1, "el nombre común en modo examen no gasta intento")
        ctx.close()

        # modo examen: el nombre científico bien escrito, a la primera
        ctx, page, errores = contexto_examen(True)
        escribe(page, "Papilio machaon")
        page.wait_for_selector("#ficha:not([hidden])")
        check(page.inner_text("#f-sello") == "A la primera", "el nombre científico bien escrito no se acepta en modo examen")
        ctx.close()

        # modo examen: muestra identificada solo a género («Vorticella sp.») → basta el género
        for respuesta, primeriza in (("Vorticella", True), ("Vorticella sp.", True), ("Vorticella vulgaris", False)):
            ctx, page, errores = nuevo(browser, 390, 844, deck_extra=recorte_js(["vorticella-sp"]))
            page.check("#modo-examen")
            page.tap("#tanda-20")
            page.wait_for_timeout(300)
            check(actual(page) == "vorticella-sp", "la prueba de «Género sp.» no empieza por vorticella-sp: %s" % actual(page))
            escribe(page, respuesta)
            if primeriza:
                esperar_ficha(page)
                check(page.inner_text("#f-sello") == "A la primera", "en «Vorticella sp.» no vale «%s»" % respuesta)
            else:
                # la muestra no tiene especie: no debe decir «Género correcto, pero la especie no»
                check("Género correcto" not in page.inner_text("#mensaje"), "en «Vorticella sp.» avisa de una especie que no tiene")
                check(usados(page) == 1, "la especie inventada no gasta intento")
            check(not errores, "errores en la consola («Género sp.»): " + "; ".join(errores))
            ctx.close()

        # modo normal: el nombre común se acepta, pero la ficha recuerda el científico
        ctx, page, errores = contexto_examen(False)
        escribe(page, "Macaón")
        page.wait_for_selector("#ficha:not([hidden])")
        check(page.inner_text("#f-sello") == "A la primera", "en modo normal no se acepta el nombre común")
        check("nombre científico" in page.inner_text("#f-respuestas"), "la ficha no recuerda poner el nombre científico")
        page.screenshot(path="shots/s2-normal-comun.png")
        check(not errores, "errores en la consola (nombre común): " + "; ".join(errores))
        ctx.close()

        # simulacro de examen: reparto por comunidad, sin pistas y con nota
        ctx, page, errores = nuevo(browser, 390, 844)
        comunidades = page.eval_on_selector_all("#sim-comunidad option", "os => os.map(o => o.value)")
        check("Madrid" in comunidades and "La Rioja 2025" in comunidades,
              "el simulacro no ofrece las comunidades: %s" % comunidades)
        page.select_option("#sim-comunidad", "Comunidad Valenciana")
        page.wait_for_timeout(150)
        nota_ini = page.inner_text("#sim-nota")
        check("20 muestras" in nota_ini, "la nota del simulacro no dice cuántas muestras: %s" % nota_ini)
        # el reparto usa la categoría (hallazgo 2): ninguna comunidad debe decir que le faltan muestras
        for comunidad in comunidades:
            page.select_option("#sim-comunidad", comunidad)
            page.wait_for_timeout(80)
            nota_c = page.inner_text("#sim-nota")
            check("Todavía no hay muestras suficientes" not in nota_c,
                  "el simulacro de %s dice que faltan muestras que sí hay: %s" % (comunidad, nota_c))
            check(page.is_enabled("#sim-empezar"), "el simulacro de %s no se puede empezar" % comunidad)
        page.select_option("#sim-comunidad", "Comunidad Valenciana")
        page.wait_for_timeout(150)
        page.screenshot(path="shots/s2-simulacro-inicio.png")
        page.tap("#sim-empezar")
        page.wait_for_timeout(400)
        check(limpiar(page.inner_text("#contador")) == "Simulacro 1 / 20", "el simulacro no empieza con 20 muestras")
        check(page.is_hidden("#pedir-pista"), "el simulacro deja pedir pistas")
        # una a la primera, otra fallada; luego terminar
        cid = actual(page)
        page.fill("#respuesta", nombres[cid]); page.press("#respuesta", "Enter")
        esperar_ficha(page); page.tap("#siguiente"); page.wait_for_timeout(150)
        for _ in range(3):
            page.fill("#respuesta", "respuesta equivocada"); page.press("#respuesta", "Enter")
            page.wait_for_timeout(80)
        esperar_ficha(page)
        page.tap("#terminar"); page.wait_for_timeout(120); page.tap("#terminar")
        page.wait_for_selector("#v-resumen:not([hidden])")
        check(page.inner_text("#r-titulo") == "Simulacro terminado", "el resumen no es de simulacro")
        check("Nota del simulacro" in page.inner_text("#r-nota"), "el simulacro no da nota")
        check(page.inner_text("#r-nota").startswith("Nota del simulacro: 5,0"), "la nota no cuadra: %s" % page.inner_text("#r-nota"))
        check("para repasar" in page.inner_text("#r-nota").lower() or page.evaluate("document.querySelectorAll('#r-lista li').length") >= 1,
              "el simulacro no lista los errores")
        page.screenshot(path="shots/s2-simulacro-nota.png", full_page=True)
        check(not errores, "errores en la consola (simulacro): " + "; ".join(errores))
        ctx.close()

        # móvil 390x844: el inicio con el interruptor y el simulacro se ven enteros
        ctx, page, errores = nuevo(browser, 390, 844)
        check(page.is_visible("#modo-examen") and page.is_visible("#sim-comunidad") and page.is_visible("#sim-empezar"),
              "en 390x844 no se ven el modo examen y el simulacro")
        page.eval_on_selector("#sim-empezar", "e => e.scrollIntoView({block: 'center'})")
        page.wait_for_timeout(150)
        c = caja(page, "#sim-empezar")
        check(c["width"] > 0 and c["bottom"] <= 844, "el botón del simulacro no cabe en 390x844")
        page.screenshot(path="shots/s2-inicio-390x844.png", full_page=True)
        check(not errores, "errores en la consola (390x844): " + "; ".join(errores))
        ctx.close()

        browser.close()

    print("\nRESULTADO:", "todo bien" if not fallos else f"{len(fallos)} fallos")
    sys.exit(1 if fallos else 0)


if __name__ == "__main__":
    main()

"""Prueba los tipos nuevos y lo añadido a la app (VISU BIOLOGIA Y GEOLOGIA).

Comprueba, con las 67 muestras más las 3 de prueba de `lotes/_prueba/`:
- el inicio deja elegir de qué se examina (todo mezclado, un grupo, o solo prioridad A);
- los tipos nuevos pintan su colección y sus 6 rótulos exactos;
- varias fotos por muestra (campo `imagenes`) y su crédito por foto;
- la colección por reino › grupo › orden y los filtros por grupo, prioridad y comunidad;
- deja capturas de móvil 390x844 (pregunta, ficha y colección de un tipo nuevo).

Uso (con el servidor en el puerto 8765 y `lotes/_prueba/prueba.json` copiado al lado):
  python3 test_nuevos.py
"""
import json
import re
import sys
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8765/index.html"
FONTS_CSS = open("root/fonts.css").read()
PRUEBA = json.load(open("lotes/_prueba/prueba.json", encoding="utf-8"))
fallos = []


def check(cond, msg):
    if not cond:
        fallos.append(msg)
        print("FALLO:", msg)


def limpiar(s):
    return re.sub(r"\s+", " ", s.replace("\u00a0", " ")).strip()


def nuevo(browser, w=390, h=844):
    ctx = browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=2,
                              is_mobile=True, has_touch=True, locale="es-ES")
    page = ctx.new_page()
    page.route("https://fonts.googleapis.com/**", lambda r: r.fulfill(status=200, content_type="text/css", body=FONTS_CSS))
    page.route("https://fonts.gstatic.com/**", lambda r: r.abort())
    # los lepidópteros reales del lote se quitan para que el grupo «Animalia · Insecta · Lepidoptera»
    # tenga solo la tarjeta de prueba y la sesión empiece siempre por ella
    extra = (";window.DECK.tarjetas=window.DECK.tarjetas.filter(function(c){return !(c.reino===\"Animalia\"&&c.grupo===\"Insecta\"&&c.orden===\"Lepidoptera\");}).concat(%s);"
             % json.dumps(PRUEBA, ensure_ascii=False))

    def deck(route):
        route.fulfill(status=200, content_type="text/javascript", body=route.fetch().text() + extra)
    page.route("**/deck.js", deck)
    errores = []
    page.on("pageerror", lambda e: errores.append(str(e)))
    page.on("console", lambda m: errores.append("console: " + m.text) if m.type == "error" else None)
    page.goto(BASE)
    page.wait_for_timeout(500)
    return ctx, page, errores


def src_actual(page):
    return page.get_attribute("#pieza", "src")


def responder(page, nombre):
    page.fill("#respuesta", nombre)
    page.press("#respuesta", "Enter")
    page.wait_for_selector("#ficha:not([hidden])")
    page.wait_for_timeout(420)


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--no-sandbox"])

        # ---------- 1) inicio: elegir de qué se examina + ficha de un tipo nuevo ----------
        ctx, page, errores = nuevo(browser)
        opciones = page.eval_on_selector_all("#examen-grupo option", "os => os.map(o => o.value)")
        print("opciones del inicio:", opciones)
        check(opciones and opciones[0] == "", "el inicio no ofrece «todo mezclado»")
        check("g:Animalia · Insecta · Lepidoptera" in opciones, "el inicio no ofrece el grupo del animal")
        check("g:Plantae · Angiospermas · Lamiaceae" in opciones, "el inicio no ofrece el grupo de la planta")
        check("p:A" in opciones, "el inicio no ofrece «solo prioridad A»")
        page.screenshot(path="shots/nuevo-01-inicio.png")

        page.select_option("#examen-grupo", "g:Animalia · Insecta · Lepidoptera")
        page.tap("#tanda-20")
        page.wait_for_timeout(400)
        check(src_actual(page) == "img/papilio-machaon.webp", "el grupo elegido no limita la sesión al animal")
        page.evaluate("document.getElementById('respuesta').blur()")
        page.wait_for_timeout(300)
        page.screenshot(path="shots/nuevo-04-pregunta.png")
        responder(page, "Papilio machaon")
        check(page.inner_text("#f-coleccion") == "Colección de Zoología", "el animal no sale en la Colección de Zoología")
        datos = limpiar(page.inner_text("#f-datos"))
        for rotulo in ("Clasificación.", "Rasgos.", "Hábitat.", "Biología.", "Diferencias.", "Curiosidad o protección."):
            check(rotulo in datos, "falta el rótulo «%s» en la ficha del animal" % rotulo)
        check("Fyodor Pudovikov" in page.inner_text("#f-credito"), "la ficha del animal no trae su crédito")
        check(page.evaluate("document.querySelectorAll('#f-datos > div').length") == 6, "la ficha del animal no tiene 6 líneas")
        page.screenshot(path="shots/nuevo-05-ficha.png")
        page.evaluate("document.querySelector('.etiqueta').scrollIntoView({block: 'end'})")
        page.wait_for_timeout(200)
        page.screenshot(path="shots/nuevo-06-ficha-abajo.png")
        check(not errores, "errores en la consola (animal): " + "; ".join(errores))
        ctx.close()

        # ---------- 2) varias fotos por muestra y crédito por foto ----------
        ctx, page, errores = nuevo(browser)
        page.select_option("#examen-grupo", "g:Espacio")
        page.tap("#tanda-20")
        page.wait_for_timeout(400)
        src = src_actual(page)
        print("foto del espacio:", src)
        check(src in ("img/nebulosa-orion.webp", "img/fluorita.webp"), "la muestra de varias fotos no usa una de sus fotos")
        responder(page, "Nebulosa de Orión")
        credito = page.inner_text("#f-credito")
        esperado = "NASA/JPL" if "nebulosa-orion" in src else "Robert M. Lavinsky"
        check(esperado in credito, "el crédito no es el de la foto mostrada (%s): %s" % (src, credito))
        check(page.inner_text("#f-coleccion") == "Colección de Astronomía", "el espacio no sale en la Colección de Astronomía")
        check(not errores, "errores en la consola (espacio): " + "; ".join(errores))
        ctx.close()

        # ---------- 3) la colección por grupos y los filtros ----------
        ctx, page, errores = nuevo(browser)
        page.tap("#ir-coleccion")
        page.wait_for_timeout(400)
        grupos = page.eval_on_selector_all(
            "#c-grupos .grupo",
            "gs => gs.map(g => [g.querySelector('h3').firstChild.textContent, Array.from(g.querySelectorAll('.tarjeta')).map(t => t.dataset.id)])")
        print("colección:", "; ".join("%s %d" % (g, len(ms)) for g, ms in grupos))
        titulos = [g for g, _ in grupos]
        check("Animalia · Insecta · Lepidoptera" in titulos, "el animal no se agrupa por reino › grupo › orden")
        check("Plantae · Angiospermas · Lamiaceae" in titulos, "la planta no se agrupa por reino › grupo › orden")
        check("Espacio" in titulos, "el espacio no tiene su grupo")
        de = {m: g for g, ms in grupos for m in ms}
        check(de.get("prueba-animal") == "Animalia · Insecta · Lepidoptera", "prueba-animal fuera de su grupo")
        check(de.get("prueba-planta") == "Plantae · Angiospermas · Lamiaceae", "prueba-planta fuera de su grupo")
        page.screenshot(path="shots/nuevo-03-coleccion.png")
        page.screenshot(path="shots/nuevo-03b-coleccion-entera.png", full_page=True)

        visibles = lambda: sorted(page.eval_on_selector_all("#c-grupos .tarjeta", "els => els.map(e => e.dataset.id)"))
        def ids_de(cond):
            return sorted(page.evaluate("(c) => window.DECK.tarjetas.filter(t => eval(c)).map(t => t.id)", cond))
        # filtro por prioridad
        page.tap('#c-filtros .chip[data-filtro="prioridad"][data-valor="B"]')
        page.wait_for_timeout(200)
        check(visibles() == ids_de("t.prioridad === 'B'"), "el filtro de prioridad B no deja solo las B: %s" % visibles())
        # filtro por grupo (filo/clase)
        page.tap('#c-filtros .chip[data-filtro="prioridad"][data-valor=""]')
        page.tap('#c-filtros .chip[data-filtro="filo"][data-valor="Insecta"]')
        page.wait_for_timeout(200)
        check(visibles() == ids_de("t.grupo === 'Insecta'") and "prueba-animal" in visibles(), "el filtro de grupo Insecta no deja solo los insectos: %s" % visibles())
        # filtro por comunidad
        page.tap('#c-filtros .chip[data-filtro="filo"][data-valor=""]')
        page.tap('#c-filtros .chip[data-filtro="comunidad"][data-valor="La Rioja"]')
        page.wait_for_timeout(200)
        check(visibles() == ["prueba-animal", "prueba-planta"], "el filtro de comunidad La Rioja no cuadra: %s" % visibles())
        # el buscador sigue intacto (antes, quitar los filtros de grupo y comunidad)
        page.tap('#c-filtros .chip[data-filtro="comunidad"][data-valor=""]')
        page.wait_for_timeout(150)
        page.fill("#c-buscar", "PÓMEZ")
        page.wait_for_timeout(150)
        check(visibles() == ["pumita"], "el buscador no sigue buscando sin tildes: %s" % visibles())
        page.fill("#c-buscar", "")
        page.wait_for_timeout(150)
        check(not errores, "errores en la consola (colección): " + "; ".join(errores))
        ctx.close()

        # ---------- 4) «solo prioridad A» deja solo las A ----------
        ctx, page, errores = nuevo(browser)
        page.select_option("#examen-grupo", "p:A")
        page.tap("#tanda-20")
        page.wait_for_timeout(400)
        src = src_actual(page)
        es_a = page.evaluate("(s) => window.DECK.tarjetas.some(t => t.prioridad === 'A' && [].concat(t.imagenes || t.imagen || []).includes(s))", src)
        check(es_a, "«solo prioridad A» no deja solo la muestra A")
        check(not errores, "errores en la consola (prioridad A): " + "; ".join(errores))
        ctx.close()

        browser.close()

    print("\nRESULTADO:", "todo bien" if not fallos else "%d fallos" % len(fallos))
    sys.exit(1 if fallos else 0)


if __name__ == "__main__":
    main()

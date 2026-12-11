"""Prueba los tipos nuevos y lo añadido a la app (VISU BIOLOGIA Y GEOLOGIA).

Comprueba, con las 1514 muestras del deck más las 3 de prueba de `lotes/_prueba/`:
- el inicio deja elegir de qué se examina (todo mezclado, varios de los 18 grupos, o solo prioridad A);
- los tipos nuevos pintan su colección y sus 6 rótulos exactos;
- varias fotos por muestra (campo `imagenes`) y su crédito por foto;
- la colección por reino › grupo › orden y los filtros por grupo, prioridad y comunidad;
- deja capturas de móvil 390x844 (pregunta, ficha y colección de un tipo nuevo).

Uso (arranca él mismo el servidor; no hace falta copiar nada):
  python3 herramientas/pruebas/test_nuevos.py
"""
import json
import os
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from servidor import arrancar

# Se puede lanzar desde cualquier carpeta: raíz, fuentes y capturas se resuelven aquí.
RAIZ = Path(__file__).resolve().parents[2]
BASE = ""
FONTS_CSS = Path(__file__).with_name("fonts.css").read_text()
PRUEBA = json.load(open(RAIZ / "lotes/_prueba/prueba.json", encoding="utf-8"))
fallos = []


def check(cond, msg):
    if not cond:
        fallos.append(msg)
        print("FALLO:", msg)


def limpiar(s):
    return re.sub(r"\s+", " ", s.replace("\u00a0", " ")).strip()


def nuevo(browser, w=390, h=844, quitar=None):
    ctx = browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=2,
                              is_mobile=True, has_touch=True, locale="es-ES")
    page = ctx.new_page()
    page.route("https://fonts.googleapis.com/**", lambda r: r.fulfill(status=200, content_type="text/css", body=FONTS_CSS))
    page.route("https://fonts.gstatic.com/**", lambda r: r.abort())
    # primero se quitan las tarjetas reales que estorben (si hace falta) y luego se añaden las 3 de
    # prueba de `lotes/_prueba/`, para que un grupo tenga solo la tarjeta de prueba
    extra = ";window.DECK.tarjetas=window.DECK.tarjetas.filter(function(c){return !(%s);});" % quitar if quitar else ""
    extra += ";window.DECK.tarjetas=window.DECK.tarjetas.concat(%s);" % json.dumps(PRUEBA, ensure_ascii=False)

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
    global BASE
    os.chdir(Path(__file__).resolve().parent)
    Path("shots").mkdir(exist_ok=True)
    BASE = arrancar() + "/index.html"
    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--no-sandbox"])

        # ---------- 1) inicio: elegir de qué se examina + ficha de un tipo nuevo ----------
        ctx, page, errores = nuevo(browser)
        chips = page.eval_on_selector_all(
            "#examen-grupos .chip",
            "els => els.map(e => [e.dataset.op, e.textContent, e.querySelector('span').textContent, e.getAttribute('aria-pressed')])")
        print("menú del inicio:", chips)
        ops = [c[0] for c in chips]
        check(ops[:2] == ["todo", "prioridad"], "el inicio no abre con «todo mezclado» y «solo prioridad A»")
        categorias = [o[len("categoria:"):] for o in ops if o.startswith("categoria:")]
        ESPERADAS = ["Minerales", "Rocas", "Estructuras y relieve", "Espacio", "Fósiles", "Plantas", "Hongos y líquenes",
                     "Insectos", "Otros artrópodos", "Moluscos", "Otros invertebrados", "Peces", "Anfibios", "Reptiles",
                     "Aves", "Mamíferos", "Histología", "Microorganismos"]
        check(categorias == ESPERADAS, "el menú no tiene los 18 grupos del encargo: %s" % categorias)
        cuentas = page.evaluate("() => window.DECK.tarjetas.reduce((m, t) => { m[t.categoria] = (m[t.categoria] || 0) + 1; return m; }, {})")
        for op, _texto, n, _p in chips[2:]:
            cat = op[len("categoria:"):]
            check(int(n) == cuentas.get(cat, 0), "el recuento de %s no cuadra (%s frente a %s)" % (cat, n, cuentas.get(cat, 0)))
        check(chips[0][3] == "true", "«todo mezclado» no viene marcado al abrir")
        page.screenshot(path="shots/nuevo-01-inicio.png")

        # varios grupos a la vez
        page.tap('#examen-grupos .chip[data-op="categoria:Insectos"]')
        page.tap('#examen-grupos .chip[data-op="categoria:Aves"]')
        page.wait_for_timeout(200)
        esperado = cuentas.get("Insectos", 0) + cuentas.get("Aves", 0)
        check("Entran %d de" % esperado in page.inner_text("#examen-nota"), "no suma los grupos marcados: %s" % page.inner_text("#examen-nota"))
        page.tap('#examen-grupos .chip[data-op="categoria:Aves"]')
        page.wait_for_timeout(200)
        check("Entran %d de" % cuentas.get("Insectos", 0) in page.inner_text("#examen-nota"), "no desmarca un grupo: %s" % page.inner_text("#examen-nota"))

        page.tap("#tanda-20")
        page.wait_for_timeout(400)
        src = src_actual(page)
        ficha = page.evaluate("(s) => { const t = window.DECK.tarjetas.find(t => [].concat(t.imagenes || t.imagen || []).includes(s)); return t ? { id: t.id, nombre: t.nombre, categoria: t.categoria } : null; }", src)
        print("primera muestra:", ficha)
        check(ficha and ficha["categoria"] == "Insectos", "el grupo elegido no limita la sesión a los insectos: %s" % src)
        page.evaluate("document.getElementById('respuesta').blur()")
        page.wait_for_timeout(300)
        page.screenshot(path="shots/nuevo-04-pregunta.png")
        responder(page, ficha["nombre"])
        check(page.inner_text("#f-coleccion") == "Colección de Zoología", "el animal no sale en la Colección de Zoología")
        datos = limpiar(page.inner_text("#f-datos"))
        for rotulo in ("Clasificación.", "Rasgos.", "Hábitat.", "Biología.", "Diferencias.", "Curiosidad o protección."):
            check(rotulo in datos, "falta el rótulo «%s» en la ficha del animal" % rotulo)
        credito = page.inner_text("#f-credito")
        check("Foto:" in credito and "·" in credito, "la ficha del animal no trae su crédito: %s" % credito)
        check(page.evaluate("document.querySelectorAll('#f-datos > div').length") == 6, "la ficha del animal no tiene 6 líneas")
        page.screenshot(path="shots/nuevo-05-ficha.png")
        page.evaluate("document.querySelector('.etiqueta').scrollIntoView({block: 'end'})")
        page.wait_for_timeout(200)
        page.screenshot(path="shots/nuevo-06-ficha-abajo.png")
        check(not errores, "errores en la consola (animal): " + "; ".join(errores))
        ctx.close()

        # ---------- 2) varias fotos por muestra y crédito por foto ----------
        ctx, page, errores = nuevo(browser, quitar='c.categoria==="Espacio"')
        page.tap('#examen-grupos .chip[data-op="categoria:Espacio"]')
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
        check(visibles() == ids_de("(t.comunidades||[]).includes('La Rioja')") and "prueba-animal" in visibles(), "el filtro de comunidad La Rioja no cuadra: %s" % visibles())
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
        page.tap('#examen-grupos .chip[data-op="prioridad"]')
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

"""Capturas a tamaño móvil de una tarjeta: inicio, pregunta, pistas, ficha y su ficha en la colección.  Uso: python3 shot_carta.py <id>

Para que la tarjeta salga enseguida aunque haya cientos, la sesión se juega con un deck.js
reducido a esa tarjeta y otra más (por eso, en la captura, el número de inventario no es el real)."""
import re, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
from servidor import arrancar

objetivo = sys.argv[1]
BASE = arrancar() + "/index.html"
FONTS_CSS = Path(__file__).with_name("fonts.css").read_text()
RECORTE = """
;(function () {
  var t = window.DECK.tarjetas, i = t.findIndex(function (c) { return c.id === %r; });
  if (i < 0) throw new Error("no existe la tarjeta");
  window.DECK.tarjetas = [t[i === 0 ? 1 : 0], t[i]];
})();
""" % objetivo


def pagina(b, recortar):
    ctx = b.new_context(viewport={"width": 390, "height": 760}, device_scale_factor=2, is_mobile=True, has_touch=True)
    page = ctx.new_page()
    page.route("https://fonts.googleapis.com/**", lambda r: r.fulfill(status=200, content_type="text/css", body=FONTS_CSS))
    if recortar:
        def deck(route):
            original = route.fetch().text()
            route.fulfill(status=200, content_type="text/javascript", body=original + RECORTE)
        page.route("**/deck.js", deck)
    page.goto(BASE); page.wait_for_timeout(500)
    return page


with sync_playwright() as p:
    b = p.chromium.launch(args=["--no-sandbox"])
    page = pagina(b, False)
    page.screenshot(path=f"shots/{objetivo}-0-inicio.png")
    page = pagina(b, True)
    nombres = {t["id"]: t["nombre"] for t in page.evaluate("window.DECK").get("tarjetas")}
    page.tap("#tanda-20"); page.wait_for_timeout(300)
    for k in range(4):
        cid = re.sub(r"-\d+$", "", page.get_attribute("#pieza", "src").split("/")[-1].rsplit(".", 1)[0])
        if cid == objetivo:
            page.evaluate("document.getElementById('respuesta').blur()"); page.wait_for_timeout(300)
            page.screenshot(path=f"shots/{objetivo}-1-pregunta.png")
            page.tap("#pedir-pista"); page.wait_for_timeout(150); page.tap("#pedir-pista"); page.wait_for_timeout(400)
            page.screenshot(path=f"shots/{objetivo}-1b-pistas.png")
            page.fill("#respuesta", nombres[cid]); page.press("#respuesta", "Enter"); page.wait_for_timeout(500)
            page.screenshot(path=f"shots/{objetivo}-2-ficha.png")
            page.evaluate("document.querySelector('.etiqueta').scrollIntoView({block: 'end'})"); page.wait_for_timeout(200)
            page.screenshot(path=f"shots/{objetivo}-3-ficha-abajo.png", full_page=False)
            break
        page.fill("#respuesta", nombres[cid]); page.press("#respuesta", "Enter"); page.wait_for_timeout(420)
        page.tap("#siguiente"); page.wait_for_timeout(100)
    else:
        sys.exit(f"no salió {objetivo}")
    # su ficha en la colección
    page = pagina(b, True)
    page.tap("#ir-coleccion"); page.wait_for_timeout(300)
    page.tap(f'.tarjeta[data-id="{objetivo}"]'); page.wait_for_timeout(600)
    page.screenshot(path=f"shots/{objetivo}-4-coleccion.png")
    b.close()
nombres_png = [f"{objetivo}-{n}" for n in ("0-inicio", "1-pregunta", "1b-pistas", "2-ficha", "3-ficha-abajo", "4-coleccion")]
ims = [Image.open(f"shots/{n}.png").convert("RGB") for n in nombres_png]
ims = [i.resize((i.width * 700 // i.height, 700)) for i in ims]
s = Image.new("RGB", (sum(i.width for i in ims) + 12 * (len(ims) - 1), 700), (255, 0, 255)); x = 0
for i in ims:
    s.paste(i, (x, 0)); x += i.width + 12
s.save(f"shots/hoja-{objetivo}.png")
print(f"shots/hoja-{objetivo}.png")

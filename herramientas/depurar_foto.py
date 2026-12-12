#!/usr/bin/env python3
"""Depura una foto descargada y la deja lista para el visu: img/<id>.webp + creditos.json.

Convierte una foto (de un enlace o de un fichero) en una foto final de estilo
galería — webp con fondo transparente, ~800 px de lado mayor y ~80 KB — y apunta
su enlace, autor y licencia en creditos.json. No guarda el original.

`--autor` y `--licencia` son obligatorios (con `--commons` los rellena solos) y el
script se niega si quedan como «desconocido» o «ver enlace». No pisa un img/<id>.webp
ya publicado en gh-pages salvo con `--forzar`. Los créditos se escriben con bloqueo
(creditos.json.lock) y de forma atómica, porque varios chats escriben a la vez.

Procedimiento completo y criterios de descarte: claude/visu-depurar-foto.md

Uso típico (mineral o roca: se recorta el fondo):
  python3 herramientas/depurar_foto.py fluorita \
      --url https://upload.wikimedia.org/.../Fluorite-Quartz-54392.jpg \
      --autor "Rob Lavinsky" --licencia "CC BY-SA 3.0" \
      --enlace https://commons.wikimedia.org/wiki/File:Fluorite-Quartz-54392.jpg

Desde Wikimedia Commons, con los créditos rellenados solos:
  python3 herramientas/depurar_foto.py fluorita --commons "File:Fluorite-Quartz-54392.jpg"

Ser vivo en su ambiente (se conserva el fondo, solo se encuadra y se reduce):
  python3 herramientas/depurar_foto.py corzo --url <img> --modo recorte \
      --autor "..." --licencia "..." --recorte 0.1,0.05,0.9,0.95

Autocomprobación (imagen de prueba, sin red):
  python3 herramientas/depurar_foto.py --autotest
"""
import argparse
import fcntl
import io
import json
import os
import re
import subprocess
import sys
import tempfile

from PIL import Image, ImageOps

# --- ajustes de estilo (los de base/img/*.webp) ------------------------------
LADO = 800          # lado mayor de la foto final
KB = 80             # tamaño máximo objetivo, en KB
MARGEN = 0.03       # margen transparente alrededor de la muestra (3 % del lado)
CALIDAD_MAX = 98    # se baja de 2 en 2 hasta colar en KB (así se acerca al tope)
CALIDAD_MIN = 30


def _slug(s):
    return re.sub(r"[^a-z0-9-]+", "-", s.lower()).strip("-")


def bajar(url, destino):
    import time
    import requests
    for intento in range(4):
        r = requests.get(url, timeout=120, headers={
            "User-Agent": "visu-biologia-geologia/0.1 (proyecto educativo; contact davidfvaquero)"})
        if r.status_code == 429:
            time.sleep(10 * (intento + 1))
            continue
        r.raise_for_status()
        with open(destino, "wb") as f:
            f.write(r.content)
        return destino
    r.raise_for_status()


def creditos_commons(nombre):
    """Enlace, autor y licencia de un fichero de Wikimedia Commons («File:...»)."""
    import requests
    r = requests.get("https://commons.wikimedia.org/w/api.php", timeout=60, headers={
        "User-Agent": "visu-biologia-geologia/0.1 (proyecto educativo; contact davidfvaquero)"},
        params={"action": "query", "format": "json", "prop": "imageinfo",
                "titles": nombre, "iiprop": "url|extmetadata", "iiurlwidth": 2000})
    page = next(iter(r.json()["query"]["pages"].values()))
    ii = page["imageinfo"][0]
    em = ii.get("extmetadata", {})

    def txt(k):
        v = (em.get(k) or {}).get("value", "") or ""
        return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", v)).strip()

    from urllib.parse import quote
    fichero = nombre.split(":", 1)[-1]
    return {"url": ii.get("descriptionurl"),
            "autor": txt("Artist") or "desconocido",
            "licencia": txt("LicenseShortName") or "ver enlace",
            "imagen": "https://commons.wikimedia.org/wiki/Special:FilePath/"
                      f"{quote(fichero)}?width=1600"}


def _recorte(im, caja):
    """caja: 'x1,y1,x2,y2' en fracciones (0-1) o píxeles."""
    x1, y1, x2, y2 = (float(v) for v in caja.split(","))
    w, h = im.size
    if max(x1, y1, x2, y2) <= 1:
        x1, x2 = x1 * w, x2 * w
        y1, y2 = y1 * h, y2 * h
    return im.crop((int(x1), int(y1), int(x2), int(y2)))


def _encajar(im, lado, margen=MARGEN):
    """Recorta al contenido (si hay alfa), añade margen y escala a `lado` px."""
    if im.mode == "RGBA" and im.getextrema()[3][0] < 255:
        caja = im.getchannel("A").getbbox()
        if caja:
            im = im.crop(caja)
    w, h = im.size
    m = round(margen * max(w, h))
    lienzo = Image.new("RGBA", (w + 2 * m, h + 2 * m), (0, 0, 0, 0))
    lienzo.paste(im, (m, m), im if im.mode == "RGBA" else None)
    k = lado / max(lienzo.size)
    if k < 1:
        lienzo = lienzo.resize((max(1, round(lienzo.width * k)),
                                max(1, round(lienzo.height * k))), Image.LANCZOS)
    return lienzo


def _guardar_webp(im, destino, kb):
    """Guarda webp bajando la calidad hasta colar en `kb`; devuelve (bytes, calidad)."""
    for q in range(CALIDAD_MAX, CALIDAD_MIN - 1, -2):
        buf = io.BytesIO()
        im.save(buf, "WEBP", quality=q, method=6)
        if buf.tell() <= kb * 1024 or q <= CALIDAD_MIN:
            with open(destino, "wb") as f:
                f.write(buf.getvalue())
            return buf.tell(), q
    return 0, 0


def depurar(id_, origen, autor, licencia, enlace, modo, recorte, lado, kb,
            app, modelo, vista, forzar=False):
    app = os.path.abspath(app)
    os.makedirs(os.path.join(app, "img"), exist_ok=True)

    # 0. no pisar una foto ya publicada (regla del proyecto: nombre nuevo, -2, -3…)
    destino = os.path.join(app, "img", f"{id_}.webp")
    if not forzar and os.path.exists(destino) and f"{id_}.webp" in publicadas(app):
        raise SystemExit(f"{destino} es una foto ya publicada: usa otro nombre (-2, -3…) "
                         "o, si de verdad hay que cambiarla, --forzar.")

    # 1. traer la imagen (sin guardar el original: va a un temporal que se borra)
    tmp = None
    if fuente_url(origen):
        tmp = tempfile.NamedTemporaryFile(suffix=os.path.splitext(origen)[1] or ".img",
                                          delete=False).name
        bajar(origen, tmp)
        ruta = tmp
    else:
        ruta = origen
    try:
        im = Image.open(ruta)
        im = ImageOps.exif_transpose(im).convert("RGB")
        if recorte:
            im = _recorte(im, recorte)

        # 2. fondo transparente (muestras) o se conserva (seres vivos en su ambiente)
        if modo == "sin_fondo":
            from rembg import remove, new_session
            im = remove(im, session=new_session(modelo), post_process_mask=True)
            if im.getchannel("A").getextrema()[1] == 0:
                raise SystemExit("rembg no encontró la muestra (foto entera transparente): "
                                 "prueba --modo recorte, --recorte, o descarta la foto.")

        # 3. encuadre y tamaño ~LADO px (con margen transparente solo si se quitó el fondo)
        im = _encajar(im, lado, MARGEN if modo == "sin_fondo" else 0)

        # 4. webp del tamaño pedido
        nbytes, q = _guardar_webp(im, destino, kb)
    finally:
        if tmp and os.path.exists(tmp):
            os.remove(tmp)

    if vista:
        blanco = Image.new("RGBA", im.size, (255, 255, 255, 255))
        Image.alpha_composite(blanco, im).convert("RGB").save(
            os.path.join(app, "img", f"{id_}.vista.png"))

    # 5. créditos: la app lee {autor, licencia, enlace}; se repite como url
    enl = enlace or origen
    guardar_credito(os.path.join(app, "creditos.json"), id_,
                    {"autor": autor, "licencia": licencia, "enlace": enl, "url": enl})

    print(f"{id_}.webp  {im.size[0]}x{im.size[1]} px  {nbytes/1024:.1f} KB  "
          f"(calidad {q})  →  {destino}")
    print(f"creditos.json ← {id_}: {autor} · {licencia} · {enlace or origen}")
    return destino


def fuente_url(s):
    return isinstance(s, str) and s.lower().startswith(("http://", "https://"))


def publicadas(app):
    """Nombres de img/*.webp que ya están publicados en origin/gh-pages (vacío si no hay git)."""
    try:
        r = subprocess.run(["git", "-C", app, "ls-tree", "-r", "--name-only",
                            "origin/gh-pages", "img"], capture_output=True, text=True)
    except OSError:
        return set()
    if r.returncode:
        return set()
    return {os.path.basename(l) for l in r.stdout.splitlines() if l.endswith(".webp")}


def guardar_credito(ruta_cred, id_, credito):
    """Apunta un crédito con bloqueo y escritura atómica (varios agentes escriben a la vez)."""
    with open(ruta_cred + ".lock", "w") as cerrojo:
        fcntl.flock(cerrojo, fcntl.LOCK_EX)
        datos = {}
        if os.path.exists(ruta_cred):
            with open(ruta_cred, encoding="utf-8") as f:
                datos = json.load(f)
        datos[id_] = credito
        tmp = ruta_cred + ".tmp"
        with open(tmp, "w", encoding="utf-8") as f:
            json.dump(datos, f, ensure_ascii=False, indent=2)
        os.replace(tmp, ruta_cred)
        fcntl.flock(cerrojo, fcntl.LOCK_UN)


# --- autocomprobación --------------------------------------------------------
def _autotest():
    from PIL import ImageDraw
    import numpy as np
    tmp = tempfile.mkdtemp()
    # muestra sintética (círculo azul) sobre fondo gris liso
    orig = Image.new("RGB", (1400, 1100), (200, 200, 200))
    ImageDraw.Draw(orig).ellipse((350, 250, 1050, 950), fill=(40, 90, 160))
    src = os.path.join(tmp, "muestra.png")
    orig.save(src)

    destino = depurar("prueba", src, "tester", "CC0", "http://ejemplo.invalido/x",
                      "sin_fondo", None, LADO, KB, tmp, "u2net", False)

    assert os.path.exists(destino), "no se escribió el webp"
    out = Image.open(destino)
    assert out.format == "WEBP", out.format
    assert out.mode == "RGBA", out.mode
    a = np.array(out)[..., 3]
    assert a.min() == 0 and a.max() == 255, "el alfa no va de 0 a 255"
    assert max(out.size) <= LADO, out.size
    assert os.path.getsize(destino) <= KB * 1024, os.path.getsize(destino)
    cred = json.load(open(os.path.join(tmp, "creditos.json")))
    assert cred["prueba"] == {"autor": "tester", "licencia": "CC0",
                              "enlace": "http://ejemplo.invalido/x",
                              "url": "http://ejemplo.invalido/x"}, cred
    print(f"AUTOTEST OK  {out.size} {os.path.getsize(destino)/1024:.1f} KB  "
          f"alfa 0-255  creditos.json OK")


def main():
    p = argparse.ArgumentParser(description="Depura una foto para el visu (webp + créditos).")
    p.add_argument("id", nargs="?", help="id de la muestra (sin tildes ni espacios)")
    p.add_argument("--url", help="enlace directo a la imagen")
    p.add_argument("--archivo", help="ruta a un fichero local")
    p.add_argument("--commons", help="«File:...» de Wikimedia Commons: rellena url/autor/licencia")
    p.add_argument("--autor", help="autor de la foto (obligatorio; con --commons sale de Commons)")
    p.add_argument("--licencia", help="licencia exacta, p. ej. «CC BY-SA 4.0» (obligatoria)")
    p.add_argument("--enlace", help="página de origen (por defecto, el enlace de la imagen)")
    p.add_argument("--modo", choices=["sin_fondo", "recorte"], default="sin_fondo",
                   help="sin_fondo = recorta el fondo (muestras); recorte = lo conserva (seres vivos)")
    p.add_argument("--recorte", help="caja x1,y1,x2,y2 en fracciones o píxeles")
    p.add_argument("--lado", type=int, default=LADO)
    p.add_argument("--kb", type=int, default=KB)
    p.add_argument("--app", default=os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                   help="carpeta de la app (con img/ y creditos.json)")
    p.add_argument("--modelo", default="u2net", help="modelo de rembg")
    p.add_argument("--vista", action="store_true", help="escribe también <id>.vista.png para revisar")
    p.add_argument("--forzar", action="store_true",
                   help="deja pisar una foto ya publicada en gh-pages (normal: nombre nuevo)")
    p.add_argument("--autotest", action="store_true", help="comprueba el script sin red")
    a = p.parse_args()

    if a.autotest:
        _autotest()
        return
    if not a.id:
        p.error("falta el id (o usa --autotest)")

    if a.commons:
        c = creditos_commons(a.commons)
        a.url = a.url or c.get("imagen")
        a.autor = a.autor or c["autor"]
        a.licencia = a.licencia or c["licencia"]
        a.enlace = a.enlace or c["url"]

    # los créditos no se inventan: sin autor y licencia exactos, no hay foto
    autor = (a.autor or "").strip()
    licencia = (a.licencia or "").strip()
    if not autor or not licencia:
        p.error("hacen falta --autor y --licencia (con --commons salen de Commons)")
    if autor.lower() == "desconocido" or licencia.lower() == "ver enlace":
        p.error("autor o licencia sin rellenar: apunta el autor y la licencia exactos "
                "que figuran en la página de origen (si no está claro, no se usa la foto)")

    origen = a.url or a.archivo
    if not origen:
        p.error("hace falta --url, --archivo o --commons")
    depurar(_slug(a.id), origen, autor, licencia, a.enlace, a.modo, a.recorte,
            a.lado, a.kb, a.app, a.modelo, a.vista, a.forzar)


if __name__ == "__main__":
    main()

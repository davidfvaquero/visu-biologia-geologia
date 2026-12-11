#!/usr/bin/env python3
"""Crea en el kanban las 11 tarjetas de un lote (sin gastar LLM). Uso: lanzar_lote.py N [--dry]
Escritores: siempre gratis (gratis_fallback.py los mueve a terra al agotarse el cupo); verificadores: luna y sol; integrar: terra."""
import sys, re, json, subprocess, pathlib, urllib.request
N = int(sys.argv[1]); DRY = "--dry" in sys.argv
ROOT = pathlib.Path.home() / "visu-biologia-geologia"; PL = ROOT / "herramientas/plantillas"
B = "visu-biologia-geologia"; W = ["--workspace", f"dir:{ROOT}"]
rng = lambda n: f"{(n-1)*100+1:04d}-{n*100:04d}"
prev = [rng(i) for i in range(1, N)]
deck = (ROOT / "deck.js").read_text()
pub = len(re.findall(r'(?m)^\s*"?id"?:\s*"', deck))
env = {"N": str(N), "RANGO": rng(N), "PUB": str(pub), "FRAGS": ", ".join(prev + [rng(N)]), "FRAGS_PREV": ", ".join(prev),
       "LOTES_PREV": "lotes " + ", ".join(str(i) for i in range(1, N))}
def tpl(name):
    s = (PL / f"{name}.md").read_text()
    for k, v in env.items(): s = s.replace("{" + k + "}", v)
    return s
try:
    key = re.search(r"OPENROUTER_API_KEY=(\S+)", (pathlib.Path.home() / ".hermes/profiles/deepseek/.env").read_text()).group(1).strip("\"'")
    left = json.load(urllib.request.urlopen(urllib.request.Request("https://openrouter.ai/api/v1/key", headers={"Authorization": "Bearer " + key}), timeout=30))["data"]["free_model_daily_requests"]["remaining"]
except Exception:
    left = 0
writer = "gratis"  # David: maxear siempre gratis; gratis_fallback.py pasa a terra cuando quedan <60 usos
GROUPS = [("Geologia, espacio y fosiles", "Minerales 6, Rocas 6, Fósiles 4, Estructuras geológicas y geomorfología 6, Espacio 5 (~27)"),
          ("Plantas, hongos y liquenes", "Plantas 14, Hongos y líquenes 4 (~18)"),
          ("Invertebrados", "Insectos 10, Otros artrópodos 4, Moluscos 6, Otros invertebrados 4 (~24)"),
          ("Vertebrados", "Peces 6, Anfibios y Reptiles 4, Aves 10, Mamíferos 3 (~23)"),
          ("Histologia y microorganismos", "Histología 5, Microorganismos 3 (~8)")]
def create(title, who, body, parents=()):
    f = pathlib.Path(f"/tmp/lote{N}_{abs(hash(title))}.md"); f.write_text(body)
    cmd = ["hermes", "kanban", "--board", B, "create", title, "--assignee", who, *W, "--body-file", str(f)]
    for p in parents: cmd += ["--parent", p]
    if DRY: print(" ".join(cmd[:8]), "parents", parents); return "DRY"
    out = subprocess.run(cmd, capture_output=True, text=True).stdout
    m = re.search(r"t_[0-9a-f]+", out); return m.group(0)
common = tpl("common")
ws = [create(f"Lote {N} {t}", writer, f"{common}\n\n## TAREA LOTE {N} · grupos y cantidades: {g}\nMuestras: primero las de `lotes/pendientes-foto/` de tus grupos (si hay), despues filas de prioridad B (y C si faltan) de `claude/visu-total-lista.md` con mayor \"Veces\", con la cantidad indicada por grupo (aprox.). Comprueba sinonimos antes de redactar.\n") for t, g in GROUPS]
a, b, c, d, e = ws
d1 = create(f"Verificar mecanicamente lote {N} (Geologia, Plantas, Invertebrados): scripts y fact-check", "luna", tpl("vd"), (a, b, c))
d2 = create(f"Verificar mecanicamente lote {N} (Vertebrados, Histologia): scripts y fact-check", "luna", tpl("vd"), (d, e))
vf = create(f"Verificar visualmente fotos del lote {N}", "sol", tpl("vf"), ws)
vl = create(f"Segunda verificacion visual de fotos del lote {N} (luna)", "luna", tpl("vl"), ws)
import re as _re, subprocess as _sp, sys as _sys, os as _os
try:  # David: si la semana de ChatGPT se acerca al limite (>=75 %), integrar/publicar va a deepseek y ChatGPT solo verifica
    _o = _sp.run([_sys.executable, _os.path.expanduser("~/.hermes/scripts/chatgpt_uso.py")], capture_output=True, text=True, timeout=60).stdout
    _sem = int(_re.search(r"semana (\d+)%", _o).group(1))
except Exception:
    _sem = 0
integrador = "deepseek" if _sem >= 75 else "terra"
pu = create(f"Integrar y publicar lote {N} en GitHub Pages", integrador, tpl("p"), (d1, d2, vf, vl))
create(f"Comprobar la pagina publicada con el lote {N}", "sol", tpl("pv"), (pu,))
if not DRY:
    k = pathlib.Path.home() / ".hermes/scripts"
    for cmd in (["python3", str(k / "chatgpt_uso.py")],):
        o = subprocess.run(cmd, capture_output=True, text=True).stdout.strip()
        with open(ROOT / "claude/coste-por-lote.txt", "a") as f: f.write(f"inicio lote {N}: {o}\n")
print(f"Lote {N} lanzado: escritores={writer} (usos gratis libres {left}), publicadas {pub}")

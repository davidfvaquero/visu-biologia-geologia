import os
import sys

import pdfplumber

# Los PDF de examenes ya no viven en el repositorio (es publico); estan fuera.
PDF_DIR = os.environ.get("VISU_DOCS", "/home/homelab/visu-docs-local")


def resolver(ruta):
    """Acepta una ruta completa o solo el nombre del PDF."""
    if os.path.isfile(ruta):
        return ruta
    candidato = os.path.join(PDF_DIR, os.path.basename(ruta))
    if os.path.isfile(candidato):
        return candidato
    if os.path.isfile(candidato + ".pdf"):
        return candidato + ".pdf"
    sys.exit(f"No encuentro {ruta} ni en {PDF_DIR}")


pdf_path = resolver(sys.argv[1])
with pdfplumber.open(pdf_path) as pdf:
    text = ''
    for page in pdf.pages:
        text += page.extract_text() or ''
    print(text)

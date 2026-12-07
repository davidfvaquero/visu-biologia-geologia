#!/usr/bin/env python3
"""Cruza fuente<->URL en la tabla de frecuencias de visus.

Comprueba, para CADA fila de claude/visu-total-frecuencias.md, que el examen
al que apunta la URL (comunidad + ano) figura entre las comunidades y anos de
esa fila. Sirve para cazar filas que apuntan a la URL de otro examen.

Uso:  python3 herramientas/cruzar_url_fuente.py [ruta_md]
Salida: 0 si todas las filas cuadran, 1 si hay fallos. Imprime cada fallo con
numero de linea, muestra, comunidades/anos de la fila y examen de la URL.

Reutilizable en cada lote: al anadir un examen nuevo, agrega su fragmento
identificador a URL_EXAM (clave = trozo unico de la URL).
"""
import re
import sys
import os

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_MD = os.path.join(BASE, 'claude', 'visu-total-frecuencias.md')

# fragmento unico de la URL -> (comunidad, ano) del examen que sirve esa URL
URL_EXAM = {
    'examen-practico-galicia-opos-byg-24-visu-_solucions': ('Galicia', 2024),
    'examen-practico-galicia-opos-byg-26-visu_solucionario': ('Galicia', 2026),
    'Galicia-2015-resultado-visu': ('Galicia', 2015),
    'visu-oposiciones-galicia-2017': ('Galicia', 2017),
    'examen-practico-asturias-opos-byg-16': ('Asturias', 2016),
    'valladolid-2026': ('Castilla y León', 2026),
    'rubrica-y-soluciones-visu-y-planta-2021': ('Cantabria', 2021),
    'Visu-cantabria-2016': ('Cantabria', 2016),
    'examen-practico-andalucia-opos-byg-23': ('Andalucía', 2023),
    'examen-practico-castilla-y-leon-2015': ('Castilla y León', 2015),
    'visu-cantabria-opos-byg-24-solucion-oficial': ('Cantabria', 2024),
    'examen-visu-cantabria-opos-26-a-soluciones-oficial': ('Cantabria', 2026),
    'examen-practico-la-rioja-opos-byg-25': ('La Rioja', 2025),
    'examen-practico-la-rioja-2021': ('La Rioja', 2021),
}


def exam_de_url(url):
    low = url.lower()
    for frag, exam in URL_EXAM.items():
        if frag.lower() in low:
            return exam
    return None


def filas_md(path):
    """Devuelve (num_linea, muestra, comunidades, anos, url) de las filas de 8 columnas."""
    out = []
    with open(path, encoding='utf-8') as f:
        for i, line in enumerate(f, 1):
            if not line.startswith('|'):
                continue
            if re.match(r'^\|[\s\-:|]+\|$', line) or 'Muestra' in line:
                continue
            cells = [c.strip() for c in line.strip().strip('|').split('|')]
            if len(cells) != 8:
                continue
            muestra = cells[0]
            comunidades = [c.strip() for c in cells[2].split(',') if c.strip()]
            anos = [int(a) for a in re.findall(r'\d+', cells[3])]
            url = cells[7]
            out.append((i, muestra, comunidades, anos, url))
    return out


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_MD
    filas = filas_md(path)
    fallos, sin_mapa = [], []
    for ln, muestra, comunidades, anos, url in filas:
        exam = exam_de_url(url)
        if exam is None:
            sin_mapa.append((ln, muestra, url))
            continue
        com, ano = exam
        if com not in comunidades or ano not in anos:
            fallos.append((ln, muestra, comunidades, anos, com, ano, url))

    print(f'Filas analizadas: {len(filas)}')
    if sin_mapa:
        print(f'\nURL sin mapa ({len(sin_mapa)}) -> anade el fragmento a URL_EXAM:')
        for ln, muestra, url in sin_mapa:
            print(f'  L{ln}: {muestra} -> {url}')
    if fallos:
        print(f'\nFALLOS fuente<->URL ({len(fallos)}):')
        for ln, muestra, comunidades, anos, com, ano, url in fallos:
            print(f'  L{ln}: {muestra} | fila={comunidades} {anos} | URL={com} {ano} | {url}')
        print(f'\nRESULTADO: NO APROBADO ({len(fallos)} fallos)')
        return 1
    if sin_mapa:
        print('\nRESULTADO: INCOMPLETO (URLs sin mapa)')
        return 1
    print('\nRESULTADO: APROBADO (todas las filas cuadran comunidad/ano con la URL)')
    return 0


if __name__ == '__main__':
    sys.exit(main())

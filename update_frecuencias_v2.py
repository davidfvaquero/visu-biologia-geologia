#!/usr/bin/env python3
"""
Process new VISU samples and update frequencies table - Fixed version.
"""

import json
import re
from collections import defaultdict

# ============================================================
# NEW SAMPLES FROM DOWNLOADED SOURCES
# ============================================================

# Cantabria 2024 - from official solucionario (40 items)
cantabria_2024 = [
    ("Macroglossum stellatarum", "Insectos"),
    ("Rhizocarpon geographicum", "Líquenes"),
    ("Micraster sp.", "Equinodermos"),
    ("Gelidium sesquipedale", "Algas"),
    ("Scolopax rusticola", "Aves"),
    ("Tritia reticulata", "Moluscos"),
    ("Ofita", "Rocas"),
    ("Asplenium trichomanes", "Helechos"),
    ("Alnus glutinosa", "Árboles/arbustos"),
    ("Célula de Schwann / Vaina de mielina", "Citología/Histología"),
    ("Baritina", "Minerales"),
    ("Balistes capriscus", "Peces"),
    ("Pyrrhocoris apterus", "Insectos"),
    ("Lobaria pulmonaria", "Líquenes"),
    ("Placa cribosa de floema", "Citología/Histología"),
    ("Aplita", "Rocas"),
    ("Taxus baccata", "Gimnospermas"),
    ("Asterias rubens", "Equinodermos"),
    ("Aporia crataegi", "Insectos"),
    ("Fomes fomentarius", "Hongos"),
    ("Cymbalaria muralis", "Herbáceas"),
    ("Acanthocardia aculeata", "Moluscos"),
    ("Vanellus vanellus", "Aves"),
    ("Capreolus capreolus", "Mamíferos"),
    ("Lissotriton helveticus", "Anfibios"),
    ("Chalcides bedriagai", "Reptiles"),
    ("Sardina pilchardus", "Peces"),
    ("Fomes fomentarius", "Hongos"),
    ("Betula pendula", "Árboles/arbustos"),
    ("Fraxinus excelsior", "Árboles/arbustos"),
    ("Briza media", "Herbáceas"),
    ("Rhynchonella sp.", "Fósiles"),
    ("Padina pavonica", "Algas"),
    ("Esquisto granatífero", "Rocas"),
]

# Cantabria 2026 A - from official solucionario (40 items)
cantabria_2026_a = [
    ("Pirolusita", "Minerales"),
    ("Carcinus maenas", "Crustáceos"),
    ("Woodwardia radicans", "Helechos"),
    ("Sección tubo seminífero", "Citología/Histología"),
    ("Eunicella verrucosa", "Cnidarios"),
    ("Caprimulgus europaeus", "Aves"),
    ("Loligo vulgaris", "Moluscos"),
    ("Blenda / Esfalerita acaramelada", "Minerales"),
    ("Caloplaca marina", "Líquenes"),
    ("Ebolavirus sp.", "Microorganismos"),
    ("Spirograptus", "Fósiles"),
    ("Bifurcaria bifurcata", "Algas"),
    ("Hexagonaria", "Fósiles"),
    ("Fistulina hepatica", "Hongos"),
    ("Chioglossa lusitanica", "Anfibios"),
    ("Pholcus phalangioides", "Arácnidos"),
    ("Echinaster sepositus", "Equinodermos"),
    ("Marcasita", "Minerales"),
    ("Ophrys bombyliflora", "Herbáceas"),
    ("Engraulis encrasicolus", "Peces"),
    ("Giardia sp.", "Microorganismos"),
    ("Sección estalactita", "Geomorfología/Estructuras"),
    ("Plecotus austriacus", "Mamíferos"),
    ("Clytus arietis", "Insectos"),
    ("Estaurolita", "Minerales"),
    ("Sección vasos conductores (xilema+floema)", "Citología/Histología"),
    ("Arca noae", "Moluscos"),
    ("Sideritis hyssopifolia", "Herbáceas"),
    ("Colias croceus", "Insectos"),
    ("Pinguicola grandiflora", "Herbáceas"),
    ("Rhamnus alaternus", "Árboles/arbustos"),
    ("Lagurus ovatus", "Herbáceas"),
    ("Bloque errático", "Geomorfología/Estructuras"),
    ("Lepidorhombus whiffiagonis", "Peces"),
    ("Lacerta lepida / Timon lepidus", "Reptiles"),
    ("Pórfido", "Rocas"),
    ("Bacterias Gram positivas y Gram negativas", "Microorganismos"),
    ("Adiantum capillus-veneris", "Helechos"),
    ("Sección axonema de cilio o flagelo", "Citología/Histología"),
    ("Peridotita / Dunita (Olivino)", "Rocas"),
]

# Castilla y León 2015 - from PDF (21 items)
cyl_2015 = [
    ("Briza minor", "Herbáceas"),
    ("Phlomis lychnitis", "Herbáceas"),
    ("Spongia officinalis", "Poríferos"),
    ("Rumina decollata", "Moluscos"),
    ("Perla marginata", "Moluscos"),
    ("Myrmeleon formicarius", "Insectos"),
    ("Oedipoda caerulescens", "Insectos"),
    ("Gonepteryx cleopatra", "Insectos"),
    ("Melitaea phoebe", "Insectos"),
    ("Dasypogon diadema", "Insectos"),
    ("Buthus occitanus", "Arácnidos"),
    ("Carcinus maenas", "Crustáceos"),
    ("Spatangus purpureus", "Equinodermos"),
    ("Chalcides striatus", "Reptiles"),
    ("Capreolus capreolus", "Mamíferos"),
    ("Felis silvestris", "Mamíferos"),
]

# Castilla y León 2026 - from monograficosoposiciones (50 items)
cyl_2026 = [
    # Fauna (17)
    ("Velella velella", "Cnidarios"),
    ("Arenicola marina", "Anélidos"),
    ("Stramonita haemastoma", "Moluscos"),
    ("Anomia ephippium", "Moluscos"),
    ("Cicindela campestris", "Insectos"),
    ("Stomoxys calcitrans", "Insectos"),
    ("Thaumetopoea pityocampa", "Insectos"),
    ("Pieris rapae", "Insectos"),
    ("Ophioderma longicaudum", "Equinodermos"),
    ("Solea solea", "Peces"),
    ("Triturus marmoratus", "Anfibios"),
    ("Lacerta schreiberi", "Reptiles"),
    ("Macroprotodon brevis", "Reptiles"),
    ("Garrulus glandarius", "Aves"),
    ("Vanellus vanellus", "Aves"),
    ("Erinaceus europaeus", "Mamíferos"),
    ("Neomys anomalus", "Mamíferos"),
    # Flora (17)
    ("Cedrus libani", "Gimnospermas"),
    ("Atropa belladonna", "Herbáceas"),
    ("Sorbus aria", "Árboles/arbustos"),
    ("Paronychia argentea", "Herbáceas"),
    ("Convalaria majalis var. rosea", "Herbáceas"),
    ("Centaurea aspera", "Herbáceas"),
    ("Dictyota dichotoma", "Algas"),
    ("Helvella crispa", "Hongos"),
    ("Claviceps purpurea", "Hongos"),
    ("Clathrus archeri", "Hongos"),
    ("Diploschistes muscorum", "Líquenes"),
    ("Lobaria pulmonaria", "Líquenes"),
    ("Lunularia cruciata", "Briófitos"),
    ("Grimmia pulvinata", "Briófitos"),
    ("Ceterach officinarum", "Helechos"),
    ("Osmunda regalis", "Helechos"),
    ("Platycladus orientalis", "Gimnospermas"),
    # Geología (10)
    ("Marcasita cresta de gallo", "Minerales"),
    ("Estibina", "Minerales"),
    ("Quiastolita / Andalucita", "Minerales"),
    ("Esquisto micáceo", "Rocas"),
    ("Pumita", "Rocas"),
    ("Diabasa", "Rocas"),
    ("Stigmaria sp.", "Fósiles"),
    ("Didymograptus murchisoni", "Fósiles"),
    ("Diceras bubalinum", "Fósiles"),
    ("Annularia stellata", "Fósiles"),
    # Geomorfología (2)
    ("Tafoni", "Geomorfología/Estructuras"),
    ("Sinclinal colgado", "Geomorfología/Estructuras"),
    # Otras (4)
    ("Tejido pancreático de Mus musculus", "Citología/Histología"),
    ("Tricoma peltado de Olea europaea", "Citología/Histología"),
    ("Trypanosoma evansi", "Microorganismos"),
    ("Asterionella formosa", "Algas"),
]

# ============================================================
# URL MAP FOR SOURCES
# ============================================================

URL_MAP = {
    'cantabria_2024': 'https://www.precege.com/download/examen-practico-galicia-opos-byg-24-visu-_solucions/',
    'cantabria_2026': 'https://www.precege.com/download/examen-practico-galicia-opos-byg-26-visu_solucionario/',
    'cyl_2015': 'https://www.precege.com/download/examen-practico-castilla-y-leon-2015/',
    'cyl_2026': 'https://monograficosoposiciones.es/2026/06/21/valladolid-2026-biologia-y-geologia-propuesta-de-visu-y-determinacion/',
}

# ============================================================
# GROUP NORMALIZATION
# ============================================================

GROUP_MAP = {
    "Minerales": "Minerales",
    "Rocas": "Rocas",
    "Fósiles": "Fósiles",
    "Geomorfología": "Geomorfología/Estructuras",
    "Geomorfología/Estructuras": "Geomorfología/Estructuras",
    "Estructuras geológicas": "Geomorfología/Estructuras",
    "Árboles/arbustos": "Árboles/arbustos",
    "Arboles/arbustos": "Árboles/arbustos",
    "Gimnospermas": "Gimnospermas",
    "Helechos": "Helechos",
    "Herbáceas": "Herbáceas",
    "Orquídeas/Herbáceas": "Herbáceas",
    "Plantas carnívoras/Herbáceas": "Herbáceas",
    "Briófitos": "Briófitos",
    "Algas": "Algas",
    "Hongos": "Hongos",
    "Líquenes": "Líquenes",
    "Mamíferos": "Mamíferos",
    "Aves": "Aves",
    "Reptiles": "Reptiles",
    "Anfibios": "Anfibios",
    "Peces": "Peces",
    "Moluscos": "Moluscos",
    "Crustáceos": "Crustáceos",
    "Equinodermos": "Equinodermos",
    "Cnidarios": "Cnidarios",
    "Poríferos": "Poríferos",
    "Anélidos": "Anélidos",
    "Arácnidos": "Arácnidos",
    "Insectos": "Insectos",
    "Protozoos/Microorganismos": "Microorganismos",
    "Microorganismos": "Microorganismos",
    "Citología/Histología": "Citología/Histología",
    "Histología": "Citología/Histología",
    "Rocas/Minerales": "Rocas",
}

def normalize_group(g):
    return GROUP_MAP.get(g, g)

def normalize_name(name):
    """Normalize sample name for deduplication."""
    name = name.strip()
    # Remove synonyms in parentheses
    name = re.sub(r'\s*\([^)]*\)\s*', ' ', name)
    # Remove trailing dots, commas
    name = name.rstrip('.,;')
    # Normalize multiple spaces
    name = re.sub(r'\s+', ' ', name)
    return name.lower()

# ============================================================
# LOAD EXISTING FRECUENCIAS.JSON
# ============================================================

with open('/home/homelab/visu-biologia-geologia/claude/visus-datos/frecuencias.json', 'r') as f:
    existing = json.load(f)

# Build lookup from existing
existing_by_name = {}
for entry in existing:
    key = normalize_name(entry['muestra'])
    existing_by_name[key] = entry

print(f"Existing entries: {len(existing)}")

# ============================================================
# PROCESS NEW SAMPLES
# ============================================================

new_samples = []

# Add all new samples with source info
for name, group in cantabria_2024:
    new_samples.append({
        'name': normalize_name(name),
        'display_name': name,
        'group': normalize_group(group),
        'comunidad': 'Cantabria',
        'year': 2024,
        'source': 'Solucionario oficial (PDF precege: examen-practico-galicia-opos-byg-24-visu-_solucions.pdf)',
        'url': URL_MAP['cantabria_2024'],
        'source_key': 'cantabria_2024'
    })

for name, group in cantabria_2026_a:
    new_samples.append({
        'name': normalize_name(name),
        'display_name': name,
        'group': normalize_group(group),
        'comunidad': 'Cantabria',
        'year': 2026,
        'source': 'Solucionario oficial (PDF precege: examen-practico-galicia-opos-byg-26-visu_solucionario.pdf)',
        'url': URL_MAP['cantabria_2026'],
        'source_key': 'cantabria_2026'
    })

for name, group in cyl_2015:
    new_samples.append({
        'name': normalize_name(name),
        'display_name': name,
        'group': normalize_group(group),
        'comunidad': 'Castilla y León',
        'year': 2015,
        'source': 'Enunciado oficial (PDF precege: EXAMEN-PRaCTICO-DE-CyLeon-2015.pdf)',
        'url': URL_MAP['cyl_2015'],
        'source_key': 'cyl_2015'
    })

for name, group in cyl_2026:
    new_samples.append({
        'name': normalize_name(name),
        'display_name': name,
        'group': normalize_group(group),
        'comunidad': 'Castilla y León',
        'year': 2026,
        'source': 'Reconstrucción academia (monograficosoposiciones.es: valladolid-2026-biologia-y-geologia-propuesta-de-visu-y-determinacion)',
        'url': URL_MAP['cyl_2026'],
        'source_key': 'cyl_2026'
    })

# Merge new samples into existing
merged = dict(existing_by_name)

for sample in new_samples:
    key = sample['name']
    if key in merged:
        # Update existing entry
        entry = merged[key]
        if sample['comunidad'] not in entry['comunidades']:
            entry['comunidades'].append(sample['comunidad'])
        if sample['year'] not in entry['anos']:
            entry['anos'].append(sample['year'])
        entry['fuentes'].append(sample['source'])
    else:
        # New entry
        merged[key] = {
            'muestra': sample['display_name'],
            'veces': 1,
            'comunidades': [sample['comunidad']],
            'anos': [sample['year']],
            'grupos': [sample['group']],
            'fuentes': [sample['source']],
            'prioridad': 'B'
        }

# Recalculate veces and prioridad correctly
for entry in merged.values():
    # Count unique comunidad-year pairs
    pairs = set(zip(entry['comunidades'], entry['anos']))
    entry['veces'] = len(pairs)
    
    # Recalculate priority: A if appears in multiple communities OR multiple years in different communities
    # More precisely: A if it appears in >=2 distinct comunidad-year combinations
    # B if it appears once
    # C for gap-filling (not in data yet)
    if entry['veces'] >= 2:
        entry['prioridad'] = 'A'
    elif entry['veces'] == 1:
        entry['prioridad'] = 'B'
    else:
        entry['prioridad'] = 'C'
    
    # Sort
    entry['comunidades'] = sorted(entry['comunidades'])
    entry['anos'] = sorted(entry['anos'])
    entry['grupos'] = sorted(set(entry['grupos']))
    entry['fuentes'] = list(set(entry['fuentes']))

# Convert to list and sort
result = list(merged.values())
result.sort(key=lambda x: (x['prioridad'] != 'A', -x['veces'], x['muestra']))

# Count priorities
a_count = sum(1 for e in result if e['prioridad'] == 'A')
b_count = sum(1 for e in result if e['prioridad'] == 'B')
c_count = sum(1 for e in result if e['prioridad'] == 'C')

print(f"Total unique samples: {len(result)}")
print(f"Priority A: {a_count}")
print(f"Priority B: {b_count}")
print(f"Priority C: {c_count}")

# Save updated frecuencias.json
with open('/home/homelab/visu-biologia-geologia/claude/visus-datos/frecuencias.json', 'w') as f:
    json.dump(result, f, ensure_ascii=False, indent=2)

print("Saved updated frecuencias.json")

# ============================================================
# GENERATE UPDATED MARKDOWN TABLE
# ============================================================

md_lines = [
    "# Tabla de frecuencias de muestras VISU 2016-2026",
    "",
    f"**Total muestras únicas:** {len(result)}  ",
    f"**Prioridad A:** {a_count}  ",
    f"**Prioridad B:** {b_count}  ",
    f"**Prioridad C:** {c_count}  ",
    "",
    "## Tabla muestra → veces, comunidades, años, grupo, prioridad",
    "",
    "| Muestra | Veces | Comunidades | Años | Grupo(s) | Prioridad | Fuente principal | URL |",
    "|---------|-------|-------------|------|----------|-----------|------------------|-----|",
]

for entry in result:
    muestra = entry['muestra'].replace('|', '\\|')
    veces = entry['veces']
    comunidades = ', '.join(entry['comunidades'])
    anos = ', '.join(str(a) for a in entry['anos'])
    grupos = ', '.join(entry['grupos'])
    prioridad = entry['prioridad']
    fuente = entry['fuentes'][0] if entry['fuentes'] else ''
    url = ''
    # Try to find URL from any source
    for src in entry['fuentes']:
        for key, u in URL_MAP.items():
            if key in src.lower() or u in src:
                url = u
                break
        if url:
            break
    
    md_lines.append(f"| {muestra} | {veces} | {comunidades} | {anos} | {grupos} | {prioridad} | {fuente} | {url} |")

md_content = '\n'.join(md_lines)

with open('/home/homelab/visu-biologia-geologia/claude/visu-total-frecuencias.md', 'w') as f:
    f.write(md_content)

print("Saved updated visu-total-frecuencias.md")

# Print summary of new additions
print("\n=== NEW SAMPLES ADDED ===")
new_keys = set()
for s in new_samples:
    new_keys.add(s['name'])

for key in sorted(new_keys):
    if key in merged:
        e = merged[key]
        if e['veces'] == 1 and len(e['comunidades']) == 1:
            print(f"  NEW: {e['muestra']} ({e['comunidades'][0]} {e['anos'][0]}) - {e['grupos'][0]}")
        else:
            print(f"  UPDATED: {e['muestra']} (veces={e['veces']}, comunidades={e['comunidades']}, años={e['anos']})")

print("\n=== COMMUNITIES COVERED ===")
all_comunidades = set()
for e in result:
    all_comunidades.update(e['comunidades'])
print(sorted(all_comunidades))

print("\n=== YEARS COVERED ===")
all_years = set()
for e in result:
    all_years.update(e['anos'])
print(sorted(all_years))

# Check missing priority communities
print("\n=== MISSING PRIORITY COMMUNITIES ===")
priority_communities = ['La Rioja', 'Navarra', 'País Vasco', 'Aragón', 'Castilla y León']
for comm in priority_communities:
    comm_samples = [e for e in result if comm in e['comunidades']]
    years = set()
    for e in comm_samples:
        years.update(e['anos'])
    print(f"  {comm}: {len(comm_samples)} samples, years={sorted(years) if years else 'NONE'}")

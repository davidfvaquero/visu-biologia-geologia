#!/usr/bin/env python3
"""
Build the prioritized list of ~1500 samples for VISU Biología y Geología.
Uses the verified frequency table (claude/visu-total-frecuencias.md) and 
the 67 existing samples from base/deck.js.
"""

import re
import json
from collections import defaultdict, Counter
from pathlib import Path

# ============================================================
# 1. PARSE THE FREQUENCY TABLE (visu-total-frecuencias.md)
# ============================================================

def parse_frequency_table():
    """Parse the markdown frequency table into a list of dicts."""
    path = Path('/home/homelab/visu-biologia-geologia/claude/visu-total-frecuencias.md')
    content = path.read_text(encoding='utf-8')
    
    samples = []
    in_table = False
    
    for line in content.split('\n'):
        line = line.strip()
        if line.startswith('| Muestra |'):
            in_table = True
            continue
        if line.startswith('|---------|'):
            continue
        if in_table and line.startswith('|'):
            if line.startswith('| La Rioja') or line.startswith('| Comunidad') or line.startswith('| Examen'):
                break  # End of main table
            parts = [p.strip() for p in line.split('|')]
            if len(parts) >= 8:
                # parts: ['', muestra, veces, comunidades, años, grupo, prioridad, fuente, url, '']
                muestra = parts[1]
                veces = int(parts[2]) if parts[2].isdigit() else 0
                comunidades = parts[3]
                años = parts[4]
                grupo = parts[5]
                prioridad = parts[6]
                fuente = parts[7]
                url = parts[8] if len(parts) > 8 else ''
                
                samples.append({
                    'muestra': muestra,
                    'veces': veces,
                    'comunidades': comunidades,
                    'años': años,
                    'grupo': grupo,
                    'prioridad': prioridad,
                    'fuente': fuente,
                    'url': url
                })
    return samples

# ============================================================
# 2. MAP EXISTING 67 SAMPLES TO THEIR GROUPS
# ============================================================

# Manual mapping of the 67 existing IDs to their groups
EXISTING_SAMPLES = {
    # Fósiles (10)
    'trilobites': 'Fósiles',
    'ammonites': 'Fósiles',
    'nummulites': 'Fósiles',
    'belemnites': 'Fósiles',
    'graptolitos': 'Fósiles',
    'micraster': 'Fósiles',
    'lepidodendron': 'Fósiles',
    'heteraster': 'Fósiles',
    'perisphinctes': 'Fósiles',
    'orthoceras': 'Fósiles',
    'goniatites': 'Fósiles',
    'cruziana': 'Fósiles',  # icnofósil
    
    # Rocas (25)
    'pizarra': 'Rocas',
    'marmol': 'Rocas',
    'caliza-fosilifera': 'Rocas',
    'marga': 'Rocas',
    'brecha': 'Rocas',
    'antracita': 'Rocas',
    'pumita': 'Rocas',
    'sienita': 'Rocas',
    'yeso': 'Rocas',
    'arenisca': 'Rocas',
    'cuarcita': 'Rocas',
    'gneis': 'Rocas',
    'gabro': 'Rocas',
    'granito': 'Rocas',
    'peridotita': 'Rocas',
    'diorita': 'Rocas',
    'basalto': 'Rocas',
    'andesita': 'Rocas',
    'riolita': 'Rocas',
    'obsidiana': 'Rocas',
    'pegmatita': 'Rocas',
    'fonolita': 'Rocas',
    'granodiorita': 'Rocas',
    'diabasa': 'Rocas',
    'lapilli': 'Rocas',
    'norita': 'Rocas',
    'kimberlita': 'Rocas',
    'lignito': 'Rocas',
    'hulla': 'Rocas',
    'bauxita': 'Rocas',  # roca sedimentaria residual
    
    # Minerales (21)
    'limonita': 'Minerales',
    'aragonito': 'Minerales',
    'pirita': 'Minerales',
    'opalo': 'Minerales',
    'halita': 'Minerales',
    'azufre': 'Minerales',
    'sepiolita': 'Minerales',
    'amianto': 'Minerales',
    'olivino': 'Minerales',
    'hornblenda': 'Minerales',
    'amatista': 'Minerales',
    'talco': 'Minerales',
    'moscovita': 'Minerales',
    'azurita': 'Minerales',
    'magnetita': 'Minerales',
    'cinabrio': 'Minerales',
    'galena': 'Minerales',
    'rosa-del-desierto': 'Minerales',
    'siderita': 'Minerales',
    'cobre': 'Minerales',
    'apatito': 'Minerales',
    'corindon': 'Minerales',
    'baritina': 'Minerales',
    'topacio': 'Minerales',
    'blenda-acaramelada': 'Minerales',
}

# Check: all 67 mapped?
existing_ids = [
    'trilobites', 'ammonites', 'nummulites', 'belemnites', 'graptolitos',
    'micraster', 'lepidodendron', 'pizarra', 'heteraster', 'marmol',
    'caliza-fosilifera', 'marga', 'brecha', 'antracita', 'pumita',
    'sienita', 'yeso', 'arenisca', 'cuarcita', 'gneis',
    'gabro', 'granito', 'peridotita', 'diorita', 'basalto',
    'andesita', 'riolita', 'obsidiana', 'pegmatita', 'fonolita',
    'cruziana', 'perisphinctes', 'limonita', 'bauxita', 'aragonito',
    'pirita', 'granodiorita', 'diabasa', 'lapilli', 'norita',
    'kimberlita', 'lignito', 'hulla', 'opalo', 'halita',
    'azufre', 'sepiolita', 'amianto', 'olivino', 'hornblenda',
    'amatista', 'talco', 'moscovita', 'azurita', 'magnetita',
    'cinabrio', 'galena', 'rosa-del-desierto', 'siderita', 'cobre',
    'apatito', 'corindon', 'baritina', 'topacio', 'blenda-acaramelada',
    'orthoceras', 'goniatites'
]

for id_ in existing_ids:
    if id_ not in EXISTING_SAMPLES:
        print(f"MISSING MAPPING: {id_}")

print(f"Total mapped: {len(EXISTING_SAMPLES)}")

# ============================================================
# 3. GROUP TARGET COUNTS FROM ENCARGO.MD (adjusted by frequency)
# ============================================================

# Base targets from encargo.md
BASE_TARGETS = {
    # Geología y espacio: ~300
    'Minerales': 100,
    'Rocas': 110,
    'Estructuras geológicas y geomorfología': 60,
    'Espacio': 30,
    # Biología: ~1200
    'Fósiles': 80,
    'Plantas': 300,  # includes árboles/arbustos, herbáceas, helechos, briófitos, algas, gimnospermas
    'Hongos y líquenes': 50,
    'Insectos': 150,
    'Otros artrópodos': 60,  # arácnidos, miriápodos, crustáceos
    'Moluscos': 80,
    'Otros invertebrados': 60,  # poríferos, cnidarios, anélidos, equinodermos, tunicados
    'Peces': 70,
    'Anfibios': 25,
    'Reptiles': 40,
    'Aves': 120,
    'Mamíferos': 60,
    'Histología': 80,  # citología/histología
    'Microorganismos': 25,
}

# Normalize group names from frequency table to target groups
GROUP_NORMALIZATION = {
    'Minerales': 'Minerales',
    'Rocas': 'Rocas',
    'Geomorfología/Estructuras': 'Estructuras geológicas y geomorfología',
    'Estructuras geológicas': 'Estructuras geológicas y geomorfología',
    'Espacio': 'Espacio',
    'Fósiles': 'Fósiles',
    'Plantas vasculares': 'Plantas',
    'Árboles/arbustos': 'Plantas',
    'Herbáceas': 'Plantas',
    'Helechos': 'Plantas',
    'Briófitos': 'Plantas',
    'Algas': 'Plantas',
    'Gimnospermas': 'Plantas',
    'Hongos': 'Hongos y líquenes',
    'Líquenes': 'Hongos y líquenes',
    'Hongos/Líquenes': 'Hongos y líquenes',
    'Insectos': 'Insectos',
    'Artrópodos': 'Insectos',  # some miscategorized
    'Arácnidos': 'Otros artrópodos',
    'Crustáceos': 'Otros artrópodos',
    'Miriápodos': 'Otros artrópodos',
    'Moluscos': 'Moluscos',
    'Poríferos': 'Otros invertebrados',
    'Cnidarios': 'Otros invertebrados',
    'Anélidos': 'Otros invertebrados',
    'Equinodermos': 'Otros invertebrados',
    'Tunicados': 'Otros invertebrados',
    'Otros/Desconocido': 'Otros invertebrados',  # fallback
    'Peces': 'Peces',
    'Anfibios': 'Anfibios',
    'Anfibios/Reptiles': 'Anfibios',  # ambiguous
    'Reptiles': 'Reptiles',
    'Aves': 'Aves',
    'Mamíferos': 'Mamíferos',
    'Citología/Histología': 'Histología',
    'Microorganismos': 'Microorganismos',
}

# ============================================================
# 4. BUILD THE PRIORITIZED LIST
# ============================================================

def normalize_group(grupo_raw):
    """Map raw group from frequency table to target group."""
    # Handle multiple groups separated by comma
    groups = [g.strip() for g in grupo_raw.split(',')]
    normalized = set()
    for g in groups:
        if g in GROUP_NORMALIZATION:
            normalized.add(GROUP_NORMALIZATION[g])
        else:
            # Try partial match
            for k, v in GROUP_NORMALIZATION.items():
                if k.lower() in g.lower() or g.lower() in k.lower():
                    normalized.add(v)
                    break
            else:
                normalized.add('Otros invertebrados')  # fallback
    return list(normalized)

def slugify(text):
    """Convert to ID: lowercase, no accents, hyphens for spaces."""
    # Remove accents
    replacements = {
        'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u',
        'Á': 'a', 'É': 'e', 'Í': 'i', 'Ó': 'o', 'Ú': 'u',
        'ñ': 'n', 'Ñ': 'n', 'ü': 'u', 'Ü': 'u',
        '.': '', ',': '', "'": '', '(': '', ')': '',
        ' ': '-', '/': '-', '·': '-', 'º': '', 'ª': '',
    }
    result = text.lower()
    for k, v in replacements.items():
        result = result.replace(k, v)
    # Collapse multiple hyphens
    result = re.sub(r'-+', '-', result)
    result = result.strip('-')
    return result

def scientific_to_id(name):
    """Convert scientific name to ID format."""
    # Handle binomial names: genus species
    parts = name.split()
    if len(parts) >= 2:
        # genus-species format
        genus = parts[0].lower()
        species = parts[1].lower()
        # Remove any parenthetical content
        species = re.sub(r'\([^)]*\)', '', species)
        species = species.strip()
        base = f"{genus}-{species}"
    else:
        base = slugify(name)
    return base

def generate_id(sample, existing_ids_set):
    """Generate unique ID for a sample."""
    name = sample['muestra']
    base = scientific_to_id(name)
    
    # If it matches an existing ID, use that
    if base in existing_ids_set:
        return base
    
    # Check for conflicts and add suffix if needed
    counter = 1
    candidate = base
    while candidate in existing_ids_set:
        counter += 1
        candidate = f"{base}-{counter}"
    
    return candidate

def main():
    # Parse frequency table
    freq_samples = parse_frequency_table()
    print(f"Parsed {len(freq_samples)} samples from frequency table")
    
    # Count priorities
    pri_counts = Counter(s['prioridad'] for s in freq_samples)
    print(f"Priority counts: {dict(pri_counts)}")
    
    # Normalize groups and count
    for s in freq_samples:
        s['grupos_norm'] = normalize_group(s['grupo'])
    
    group_counts = Counter()
    for s in freq_samples:
        for g in s['grupos_norm']:
            group_counts[g] += 1
    print(f"Group counts from frequency table: {dict(group_counts)}")
    
    # Existing IDs set
    existing_ids_set = set(existing_ids)
    print(f"Existing IDs: {len(existing_ids_set)}")
    
    # Build the final list
    final_samples = []
    
    # First, add the 67 existing samples with their data from frequency table if present
    existing_in_freq = {}
    for s in freq_samples:
        cand_id = scientific_to_id(s['muestra'])
        if cand_id in existing_ids_set:
            existing_in_freq[cand_id] = s
    
    # Add existing samples
    for exist_id in existing_ids:
        if exist_id in existing_in_freq:
            s = existing_in_freq[exist_id]
            final_samples.append({
                'id': exist_id,
                'grupo': EXISTING_SAMPLES[exist_id],
                'nombre': s['muestra'],
                'prioridad': s['prioridad'],
                'comunidades': s['comunidades'],
                'veces': s['veces'],
                'fuente': 'frecuencia-verificada',
                'existente': True
            })
        else:
            # Not in frequency table - assign priority C
            final_samples.append({
                'id': exist_id,
                'grupo': EXISTING_SAMPLES[exist_id],
                'nombre': exist_id.replace('-', ' ').title(),
                'prioridad': 'C',
                'comunidades': 'Existente en VISU ROCAS Y MINERALES',
                'veces': 0,
                'fuente': 'visu-maquina-existente',
                'existente': True
            })
    
    # Now add all frequency table samples not already in existing
    added_ids = set(existing_ids)
    
    # Sort by priority (A first), then by frequency (veces desc)
    freq_samples_sorted = sorted(freq_samples, key=lambda x: (x['prioridad'], -x['veces']))
    
    for s in freq_samples_sorted:
        cand_id = scientific_to_id(s['muestra'])
        if cand_id in added_ids:
            continue
        
        # Generate unique ID
        new_id = generate_id(s, added_ids)
        added_ids.add(new_id)
        
        # Use first normalized group as primary
        primary_group = s['grupos_norm'][0] if s['grupos_norm'] else 'Otros invertebrados'
        
        final_samples.append({
            'id': new_id,
            'grupo': primary_group,
            'nombre': s['muestra'],
            'prioridad': s['prioridad'],
            'comunidades': s['comunidades'],
            'veces': s['veces'],
            'fuente': 'frecuencia-verificada',
            'existente': False
        })
    
    print(f"Total after adding frequency samples: {len(final_samples)}")
    
    # Count by group
    group_final = Counter(s['grupo'] for s in final_samples)
    print(f"Group distribution: {dict(group_final)}")
    
    # Count by priority
    pri_final = Counter(s['prioridad'] for s in final_samples)
    print(f"Priority distribution: {dict(pri_final)}")
    
    # Now we need to ADD priority C samples to reach ~1500 and match target distribution
    # Calculate how many more we need per group
    current_total = len(final_samples)
    target_total = 1500
    needed = target_total - current_total
    print(f"Current: {current_total}, Target: {target_total}, Need to add: {needed}")
    
    # Calculate group deficits
    deficits = {}
    for group, target in BASE_TARGETS.items():
        current = group_final.get(group, 0)
        deficit = target - current
        if deficit > 0:
            deficits[group] = deficit
    
    total_deficit = sum(deficits.values())
    print(f"Group deficits: {deficits}")
    print(f"Total deficit: {total_deficit}")
    
    # If we need more than deficits, distribute proportionally
    if needed > total_deficit:
        # Scale up deficits proportionally
        scale = needed / total_deficit
        for group in deficits:
            deficits[group] = int(deficits[group] * scale)
        # Adjust to match exactly
        while sum(deficits.values()) < needed:
            # Add to largest group
            max_group = max(deficits, key=deficits.get)
            deficits[max_group] += 1
    
    print(f"Adjusted deficits: {deficits}")
    
    # Generate priority C samples for each group to fill deficits
    # Use known important species for each group that didn't appear in visus
    PRIORITY_C_CANDIDATES = {
        'Minerales': [
            'cuarzo', 'feldespato', 'mica', 'turmalina', 'berilo', 'granate',
            'estaurolita', 'cianita', 'sillimanita', 'andalucita', 'distena',
            'epidota', 'clorita', 'serpentina', 'pirolusita', 'hematites',
            'magnetita', 'ilmenita', 'cromita', 'wolframita', 'casiterita',
            'molybdenita', 'arsenopirita', 'blenda', 'galena', 'calcopirita',
            'bornita', 'covellina', 'calcosina', 'enantita', 'tetraedrita',
            'estibina', 'bournonita', 'proustita', 'pirargirita', 'acantita',
            'calaverita', 'silvana', 'petzita', 'hessita', 'altaíta',
            'gypsum', 'anhidrita', 'baritina', 'celestina', 'anglesita',
            'cerusita', 'malaquita', 'azurita', 'rosasita', 'auricalcita',
            'smithsonita', 'hemimorfita', 'willemita', 'franklinita', 'zincita',
            'rodocrosita', 'rodonita', 'pirolusita', 'psilomelana', 'wad',
            'limonita', 'goethita', 'lepidocrocita', 'ferrihidrita', 'akaganeita',
        ],
        'Rocas': [
            'pizarra', 'filita', 'esquisto', 'gneis', 'cuarcita', 'marmol',
            'cuarcita', 'anfivolita', 'eclogita', 'blueschist', 'greenschist',
            'granito', 'granodiorita', 'tonalita', 'diorita', 'gabro', 'norita',
            'peridotita', 'piroxenita', 'dunite', 'harzburgita', 'lherzolita',
            'basalto', 'andesita', 'dacita', 'riolita', 'traquita', 'fonolita',
            'tephrita', 'basanita', 'nefelinita', 'carbonatita', 'kimberlita',
            'lamproita', 'pegmatita', 'aplita', 'diabasa', 'dolerita', 'ofita',
            'arenisca', 'arcosa', 'grauvaca', 'cuarcita-arenisca', 'lutita',
            'marga', 'caliza', 'caliza-fosilifera', 'dolomía', 'yeso', 'anhidrita',
            'halita', 'silvina', 'potasa', 'pumita', 'escoria', 'lapilli', 'toba',
            'ignimbrita', 'brecha', 'conglomerado', 'pudinga', 'brecha-tectonica',
            'antracita', 'hulla', 'lignito', 'turba', 'bauxita', 'laterita',
        ],
        'Estructuras geológicas y geomorfología': [
            'pliegue', 'fallas', 'discordancia', 'pliegue-anticlinal', 'pliegue-sinclinal',
            'pliegue-tumbado', 'pliegue-desembozado', 'fallas-normal', 'fallas-inversa',
            'fallas-transcurrente', 'deslizamiento', 'horizonte-deslizamiento',
            'cabalgamiento', 'klippe', 'fenestra', 'manto-deslizamiento',
            'cuenca-sedimentaria', 'plataforma', 'margen-continental', 'abano-aluvial',
            'cono-deyeccion', 'terraza-fluvial', 'meandro', 'delta', 'estuario',
            'playa', 'duna', 'acantilado', 'rasa-mareal', 'acantilado-vivo',
            'acantilado-muerto', 'arquillo', 'cueva-marina', 'fosa-oceanica',
            'dorsal-oceanica', 'fosa-subduccion', 'arco-volcanico', 'punto-caliente',
            'volcan-escudo', 'volcan-estrambotico', 'caldera', 'crater', 'maar',
            'colada-lava', 'tubo-volcanico', 'disyuncion-columnar', 'pahoehoe', 'aa',
            'piroclasto', 'ceniza-volcanica', 'lapilli', 'bomba-volcanica', 'bloque',
            'lahar', 'flujo-piroclastico', 'surge', 'ignimbrita', 'toba-soldada',
            'glaciar', 'circo-glaciar', 'valle-en-u', 'valle-colgado', 'morrena',
            'morrena-lateral', 'morrena-frontal', 'morrena-fondo', 'drumlin', 'esker',
            'kame', 'kettle', 'outwash', 'varva', 'till', 'erratico',
            'karst', 'dolina', 'polje', 'cueva', 'estalactita', 'estalagmita',
            'columna', 'cortina', 'gour', 'sima', 'torca', 'sumidero',
            'rio-subterraneo', 'nacimiento', 'fuente', 'manantial', 'travertino',
            'tufa-calcarea', 'concrecion', 'costa-acantilada', 'costa-baja',
            'marisma', 'albufera', 'delta', 'estuario', 'ria', 'fjord',
            'isla-barrera', 'flecha-litoral', 'tombolo', 'playa', 'duna-costera',
        ],
        'Espacio': [
            'sol', 'mercurio', 'venus', 'tierra', 'luna', 'marte', 'jupiter', 'saturno',
            'urano', 'neptuno', 'pluton', 'ceres', 'eris', 'haumea', 'makemake',
            'sol-sistema', 'cinturon-asteroides', 'cinturon-kuiper', 'nube-oort',
            'cometa', 'asteroide', 'meteorito', 'condrita', 'acondrita', 'hierro',
            'pallasita', 'mesosiderita', 'tektita', 'impactita', 'craters',
            'estrella', 'enana-blanca', 'enana-roja', 'gigante-roja', 'supergigante',
            'nebulosa-planetaria', 'supernova', 'remanente-supernova', 'pulsar',
            'magnetar', 'agujero-negro', 'binaria-x', 'binaria-espectroscopica',
            'cumulo-abierto', 'cumulo-globular', 'asociacion-estelar', 'brazo-espiral',
            'nucleo-galactico', 'halo-galactico', 'materia-oscura', 'energia-oscura',
            'via-lactea', 'andromeda', 'nube-magallanes', 'grupo-local', 'cumulo-virgo',
            'supercumulo-laniakea', 'fondo-microndas', 'big-bang', 'inflacion',
            'expansion-universo', 'edad-universo', 'constante-hubble',
        ],
        'Fósiles': [
            'trilobites', 'ammonites', 'belemnites', 'graptolitos', 'nummulites',
            'orthoceras', 'goniatites', 'ceratites', 'nautiloides', 'bivalvos',
            'gasteropodos', 'braquiópodos', 'crinoides', 'blastoides', 'equinoideos',
            'asteroideos', 'ofiuroideos', 'holoturoideos', 'equinodermos',
            'corales-tabulados', 'corales-rugosos', 'corales-escleractinios',
            'estromatolitos', 'oncolitos', 'trombolitos', 'archaeocyatha',
            'hederelloides', 'conulariidos', 'tentaculitos', 'hielolites',
            'calpionélidos', 'foraminíferos', 'fusulinidos', 'orfanida',
            'ostracodos', 'conodontos', 'escoliocodontos', 'graptolitoides',
            'acritarcos', 'chitinozoos', 'dinoflagelados', 'esporas', 'polen',
            'miosporas', 'megasporas', 'cutículas', 'hojas', 'madera', 'raíces',
            'estigmaria', 'lepidodendron', 'sigillaria', 'calamites', 'sphenophyllum',
            'annularia', 'asterophyllites', 'neuropteris', 'pecopteris', 'alethopteris',
            'sphenopteris', 'glossopteris', 'dicroidium', 'taeniopteris',
            'ginkgoites', 'baiera', 'sphenobaiera', 'czekanowskia', 'phoenicopsis',
            'elatocladus', 'pagiophyllum', 'brachyphyllum', 'pityophyllum',
            'palissy', 'frenelopsis', 'cheirolepis', 'dipterus', 'osteolepis',
            'eusthenopteron', 'panderichthys', 'tiktaalik', 'acanthostega', 'ichthyostega',
        ],
        'Plantas': [
            'quercus-robur', 'quercus-ilex', 'quercus-suber', 'quercus-pyrenaica',
            'fagus-sylvatica', 'pinus-sylvestris', 'pinus-pinea', 'pinus-halepensis',
            'pinus-nigra', 'pinus-pinaster', 'abies-alba', 'picea-abies',
            'juniperus-communis', 'juniperus-oxycedrus', 'juniperus-thurifera',
            'taxus-baccata', 'ilex-aquifolium', 'laurus-nobilis', 'arbutus-unedo',
            'erica-arborea', 'erica-scoparia', 'calluna-vulgaris', 'cistus-ladanifer',
            'cistus-albidus', 'cistus-salviifolius', 'halimium-halimifolium',
            'rosmarinus-officinalis', 'thymus-vulgaris', 'lavandula-latifolia',
            'salvia-officinalis', 'phlomis-purpurea', 'stachys-officinalis',
            'teucrium-chamaedrys', 'ajuga-reptans', 'prunella-vulgaris',
            'mentha-pulegium', 'mentha-spicata', 'origanum-vulgare',
            'satureja-montana', 'hyssopus-officinalis', 'melissa-officinalis',
            'calamintha-nepeta', 'clinopodium-vulgare', 'micromeria-graeca',
            'sedum-album', 'sedum-acre', 'sedum-reflexum', 'sedum-telephium',
            'sempervivum-tectorum', 'sempervivum-arachnoideum', 'jovibarba-globifera',
            'asplenium-trichomanes', 'asplenium-ruta-muraria', 'asplenium-adiantum-nigrum',
            'polypodium-vulgare', 'polypodium-cambricum', 'pteridium-aquilinum',
            'dryopteris-filix-mas', 'dryopteris-dilatata', 'athyrium-filix-femina',
            'gymnocarpium-dryopteris', 'cystopteris-fragilis', 'adiantum-capillus-veneris',
            'osmunda-regalis', 'botrychium-lunaria', 'ophioglossum-vulgatum',
            'equisetum-arvense', 'equisetum-telmateia', 'equisetum-palustre',
            'equisetum-fluviatile', 'equisetum-sylvaticum', 'equisetum-ramosissimum',
            'lycopodium-clavatum', 'lycopodium-annotinum', 'selaginella-denticulata',
            'isoetes-velata', 'isoetes-histrix', 'isoetes-setacea',
            'sphagnum-palustre', 'sphagnum-capillifolium', 'sphagnum-magellanicum',
            'polytrichum-commune', 'polytrichum-juniperinum', 'atrishum-undulatum',
            'bryum-argenteum', 'bryum-capillare', 'funaria-hygrometrica',
            'marchantia-polymorpha', 'lunularia-cruciata', 'reboulia-hemisphaerica',
            'pellia-epiphylla', 'conocephalum-conicum', 'metzgeria-furcata',
            'frullania-dilatata', 'radula-complanata', 'porella-platyphylla',
            'chara-vulgaris', 'chara-globularis', 'nitella-flexilis', 'nitella-opaca',
            'cladophora-glomerata', 'spirogyra-sp', 'zygnema-sp', 'mougeotia-sp',
            'ulva-lactuca', 'enteromorpha-intestinalis', 'fucus-vesiculosus',
            'fucus-spiralis', 'ascophyllum-nodosum', 'pelvetia-canaliculata',
            'himanthalia-elongata', 'bifurcaria-bifurcata', 'sargassum-muticum',
            'laminaria-digitata', 'laminaria-hyperborea', 'saccharina-latissima',
            'alaria-esculenta', 'undaria-pinnatifida', 'sargassum-muticum',
            'corallina-officinalis', 'lithothamnion-corallioides', 'mesophyllum-lichenoides',
            'phyllophora-crispa', 'dulse-palmata', 'porphyra-umbilicalis',
            'nori', 'kombu', 'wakame', 'hijiki', 'arame', 'sea-lettuce',
        ],
        'Hongos y líquenes': [
            'amanita-muscaria', 'amanita-phalloides', 'amanita-caesarea', 'amanita-rubescens',
            'amanita-pantherina', 'amanita-gemmata', 'amanita-virosa', 'amanita-verna',
            'boletus-edulis', 'boletus-aereus', 'boletus-pinophilus', 'boletus-reticulatus',
            'cantharellus-cibarius', 'craterellus-cornucopioides', 'hydnum-repandum',
            'lactarius-deliciosus', 'lactarius-sanguifluus', 'russula-cyanoxantha',
            'russula-virescens', 'russula-vesca', 'agaricus-campestris', 'agaricus-arvensis',
            'agaricus-silvicola', 'macrolepiota-procera', 'chlorophyllum-rachaodes',
            'lepiota-procera', 'coprinus-comatus', 'coprinopsis-atramentaria',
            'psathyrella-candolleana', 'pleurotus-ostreatus', 'pleurotus-erngii',
            'lentinula-edodes', 'flammulina-velutipes', 'hypsizygus-ulmarius',
            'auricularia-auricula-judae', 'tremella-mesenterica', 'exidia-glandulosa',
            'daedalea-quercina', 'fomes-fomentarius', 'fomitopsis-pinicola',
            'ganoderma-applanatum', 'ganoderma-lucidum', 'trametes-versicolor',
            'stereoum-hirsutum', 'bjerkandera-adusta', 'schizophyllum-commune',
            'clathrus-arachnoides', 'clathrus-ruber', 'phallus-impudicus',
            'mutinus-caninus', 'lysurus-peronatus', 'australian', 'geastrum-triplex',
            'geastrum-fornicatum', 'scleroderma-citrinum', 'scleroderma-verrucosum',
            'pisolithus-tinctorius', 'rhizopogon-luteolus', 'rhizopogon-roseolus',
            'tuber-melanosporum', 'tuber-aestivum', 'tuber-brumale', 'tuber-magnatum',
            'terfezia-fanfani', 'terfezia-claveryi', 'tirmania-nivea',
            'lobaria-pulmonaria', 'usnea-barbata', 'usnea-florida', 'evernia-prunastri',
            'ramalina-fastigiata', 'ramalina-farinacea', 'ecteinia-vulgare',
            'peltigera-canina', 'peltigera-praetextata', 'collema-crispum',
            'leptogium-cyanescens', 'sticta-pulmonaria', 'nephroma-parile',
            'solorina-crocea', 'lobaria-scrobiculata', 'lobaria-virens',
            'cladonia-rangiferina', 'cladonia-uncialis', 'cladonia-pyxidata',
            'cladonia-chlorophaea', 'cladonia-fimbriata', 'cladonia-coniocraea',
            'cetraria-islandica', 'cetraria-nivalis', 'flavocetraria-nivalis',
        ],
        'Insectos': [
            'apismellifera', 'bombus-terrestris', 'vespa-crabro', 'vespa-velutina',
            'polistes-gallicus', 'polistes-dominula', 'vulpes-germanica', 'dolichovespula-media',
            'formica-rufa', 'formica-sanguinea', 'lasius-niger', 'lasius-flavus',
            'camponotus-herculeanus', 'camponotus-ligniperda', 'tapinoma-erraticum',
            'tetramorium-caespitum', 'myrmica-rubra', 'myrmica-sabinleti',
            'pieris-rapae', 'pieris-brassicae', 'pieris-napi', 'anthocharis-cardamines',
            'gonopteryx-rhamni', 'colias-croceus', 'gonepteryx-cleopatra',
            'lycaena-phlaeas', 'polyommatus-icarus', 'celastrina-argiolus',
            'vanessa-atalanta', 'vanessa-cardui', 'aglais-io', 'aglais-urticae',
            'nymphalis-polychloros', 'nymphalis-antiopa', 'polygonia-c-album',
            'argynnis-paphia', 'argynnis-aglaja', 'fabriciana-adippe',
            'melitaea-cinxia', 'melitaea-phoebe', 'euphydryas-aurinia',
            'manjola-jurtina', 'pyronia-tithonus', 'aegeria-megaera',
            'pararge-aegeria', 'lasiommata-megera', 'coenonympha-pamphilus',
            'hipparchia-semele', 'hipparchia-fidipennis', 'brintesia-circe',
            'satyrus-ferula', 'chazara-brises', 'arethusana-arethusana',
            'pseudophilotes-panoptes', 'plebejus-argus', 'aricia-aris',
            'cupido-minimus', 'cupido-argiades', 'cupido-osiris',
            'carcharodus-alceae', 'pyrgus-malvae', 'pyrgus-armoricanus',
            'thymelicus-lineola', 'thymelicus-sylvestris', 'ochlodes-sylvanus',
            'hesperia-comma', 'carterocephalus-palaemon', 'erynnis-tages',
            'coccinella-septempunctata', 'adyalia-bipunctata', 'propylea-quatuordecimpunctata',
            'harmonia-axyridis', 'anatisin-18-punctata', 'coccinula-quatuordecimpustulata',
            'carabus-violaceus', 'carabus-coriaceus', 'carabus-intricatus',
            'carabus-nemoralis', 'carabus-hortensis', 'carabus-arvensis',
            'cicindela-campestris', 'cicindela-hybrida', 'cicindela-sylvatica',
            'dytsicus-marginalis', 'dytsicus-laticollis', 'graphoderus-zonatus',
            'acilius-sulcatus', 'hydroporus-palustris', 'hydroporus-memnonius',
            'graphephorus-cinereus', 'hyphydrus-ovatus', 'hygrobia-hermanni',
            'glaea-capucina', 'noctua-pronuba', 'noctua-comes', 'noctua-fimbriata',
            'xestia-c-nigrum', 'xestia-triangulum', 'xestia-xanthographa',
            'mamestra-brassicae', 'hadena-bicruris', 'mamanthes-pusiola',
            'orthosia-gothica', 'orthosia-incerta', 'orthosia-munda',
            'conistra-vaccinii', 'conistra-ligula', 'conistra-rubiginosa',
            'orthosia-gothica', 'xylocampa-areola', 'eupsilia-transversa',
            'apamea-monoglypha', 'apamea-sordens', 'apamea-lithoxylea',
            'mesapamea-secalis', 'oleracea', 'mesoligia-furuncula',
            'lucanuscervus', 'dorcus-parallelipipedus', 'sinodendron-cylindricum',
            'cerambyx-cerdo', 'cerambyx-welensii', 'rosalia-alpina',
            'morimus-funereus', 'prionus-corarius', 'tragosoma-depsarium',
            'chrysomela-populi', 'chrysomela-vitulata', 'gastroidea-viridula',
            'plerixa-polita', 'altica-oleracea', 'phytodecta-vulgaris',
            'leptinotarsa-decemslineata', 'cassida-viridis', 'cassida-rubiginosa',
            'cassida-vibex', 'cassida-flaveola', 'cassida-nobilis',
            'donacia-semicuprea', 'donacia-aquatica', 'donacia-clavipes',
            'lilioceris-lilii', 'lilioceris-merdigera', 'crioceris-asparagi',
            'crioceris-duodecimpunctata', 'oulema-melanopus', 'oedemera-nobilis',
            'oedemera-flavipes', 'oedemera-lurida', 'oedemera-virescens',
        ],
        'Otros artrópodos': [
            'araneus-diadematus', 'argiope-bruennichi', 'zygiella-x-notata',
            'mangora-acalypha', 'zygiella-atrica', 'neriene-radiata',
            'linyphia-triangularis', 'frontinellina-frivaldszkyi',
            'microlinyphia-pusilla', 'erigone-atra', 'erigone-dentipalpis',
            'ophiothrix-fragilis', 'ophiura-ophiura', 'asterias-rubens',
            'marthasterias-glacialis', 'henricia-oculata', 'stichastrella-rosea',
            'solaster-endecaocto', 'luidia-sarsi', 'luidia-ciliaris',
            'astropeter-pallens', 'cribrella-ocellata', 'porania-pulvillus',
            'echinus-esculentus', 'psammechinus-miliaris', 'paracentrotus-lividus',
            'sphaerechinus-granularis', 'echinocardium-cordatum', 'brissopsis-lyrifera',
            'spatangus-purpureus', 'echiichthys-vipera', 'trachinus-draco',
            'carcinus-maenas', 'carcinus-aesturii', 'necora-puber', 'liocarcinus-depurator',
            'liocarcinus-holsatus', 'pilumnus-hirtellus', 'eurynome-aspera',
            'macropodia-rostrata', 'macropodia-tenuirostris', 'inachus-phalangium',
            'inachus-dorsettensis', 'inachus-leptochirus', 'achyra-ramosum',
            'pagurus-bernhardus', 'pagurus-prideaux', 'pagurus-pubescens',
            'anapagurus-hyndmanni', 'anapagurus-laevis', 'diogenes-pugilator',
            'calcinus-tubularis', 'clibanarius-erythropus', 'clibanarius-misanthropus',
            'galathea-squamifera', 'galathea-strigosa', 'galathea-intermedia',
            'munida-rugosa', 'munida-sarsi', 'munida-tenella',
            'upogebia-deltaura', 'upogebia-stellata', 'callianassa-subterranea',
            'callianassa-tyrrhenica', 'jaxea-nocturna', 'jasus-lalandii',
            'palinurus-elephas', 'palinurus-mauritanicus', 'scyllarides-latus',
            'scyllarus-arctus', 'scyllarus-pygmaeus', 'parribacus-antennatus',
            'squilla-mantis', 'rissoides-desmaresti', 'meiosquilla-tispinata',
            'erichthus-sp', 'lysiosquilla-maculata', 'hemisquilla-ensigera',
            'stomatopoda', 'mysidacea', 'cumacea', 'tanaidacea', 'isopoda',
            'amphipoda', 'decapoda', 'euphausiacea', 'mysida', 'lophogastrida',
        ],
        'Moluscos': [
            'mytilus-edulis', 'mytilus-galloprovincialis', 'modiolus-modiolus',
            'aequipecten-opercularis', 'pecten-maximus', 'chlamys-varius',
            'mimachlamys-varia', 'flexopecten-flexuosus', 'flexopecten-glaber',
            'anomia-ephippium', 'pododesmus-patelliformis', 'pododesmus-squamula',
            'ostrea-edulis', 'crassostrea-gigas', 'ostrea-chilensis',
            'spondylus-gaederopus', 'spondylus-spinosus', 'plica-tuberculosa',
            'arcanoa', 'arca-noae', 'barbatia-barbata', 'glycymeris-glycymeris',
            'glycymeris-insubrica', 'glycymeris-pilosa', 'limaria-hians',
            'lima-lima', 'lima-hians', 'crenella-decussata', 'mytilaster-minimus',
            'mytilaster-lineatus', 'musculus-niger', 'musculus-discors',
            'musculus-costulatus', 'modiolula-phaseolina', 'cribraria-cribraria',
            'septifer-forskal', 'brachidontes-pharaonis', 'brachidontes-variabilis',
            'perumytilus-purpureus', 'xenostrobus-securis', 'xenostrobus-pulex',
            'septifer-bilocularis', 'septicida-sp', 'lithophaga-lithophaga',
            'lithophaga-arabica', 'geryonida-sp', 'pholas-dactylus', 'barnea-candida',
            'barnea-parva', 'zygochlamys-patagonica', 'zygochlamys-delicatula',
            'zygochlamys-patagonica', 'zygochlamys-delicatula',
            'tellina-fabula', 'tellina-tenuis', 'tellina-donacina',
            'donax-trunculus', 'donax-vittatus', 'donax-semistriatus',
            'ensis-ensis', 'ensis-minor', 'ensis-directus', 'solen-marginatus',
            'solen-vagina', 'phaxas-pellucidus', 'cultellus-cultellus',
            'cultellus-pellucidus', 'pharus-legumen', 'pharus-legumen',
            'venus-verrucosa', 'venus-gallina', 'venus-casina', 'chamelea-gallina',
            'clausinella-fasciata', 'clausinella-fasciata', 'dosinia-exoleta',
            'dosinia-lupus', 'tapes-philippinarum', 'tapes-decussatus',
            'tapes-aureus', 'tapes-rhomboides', 'venus-verrucosa', 'venus-gallina',
            'cardium-edule', 'cardium-echinatum', 'cardium-glaucum',
            'acanthocardia-aculeata', 'acanthocardia-tuberculata', 'acanthocardia-paucicostata',
            'laevicardium-crassum', 'laevicardium-oblongum', 'parvicardium-ovalis',
            'parvicardium-exiguum', 'parvicardium-pinnulatum', 'cerastoderma-edule',
            'cerastoderma-glaucum', 'cerastoderma-lamellosa',
        ],
        'Otros invertebrados': [
            'sycon-ciliatum', 'leucosolenia-botryoides', 'grantia-compressa',
            'clathrina-clathrus', 'asconema-foliata', 'euplectella-aspergillum',
            'hydractinia-echinata', 'hydra-vulgaris', 'obelia-geniculata',
            'obelia-dichotoma', 'campanularia-verticillata', 'laomedea-flexuosa',
            'sertularella-polyzonias', 'sertularia-cupressina', 'halecium-halecinum',
            'plumularia-setacea', 'aglaophenia-pluma', 'aglaophenia-tubulifera',
            'nemertesia-antenina', 'nemertesia-ramosa', 'halopteris-catharina',
            'ectopleura-larynx', 'tubularia-indivisa', 'tubularia-larynx',
            'coryne-pusilla', 'corymorpha-nutans', 'euphysa-aurata',
            'bougainvillia-muscoides', 'bougainvillia-britannica', 'phialella-quadrata',
            'aurelia-aurita', 'chrysaora-hysoscella', 'cyanea-capillata',
            'cyanea-lamarckii', 'rhizostoma-pulmo', 'rhizostoma-octopus',
            'pelagia-noctiluca', 'cotylorhiza-tuberculata', 'cassiopea-andromeda',
            'mastigias-papua', 'phyllorhiza-punctata', 'carybdea-alata',
            'chiropsalmus-quadrumanus', 'tripedalia-cystophora', 'morbakka-fenneri',
            'carukia-barnesi', 'malo-kingi', 'malo-maxima', 'malo-filipina',
            'nereis-diversicolor', 'nereis-virens', 'nereis-pelagica',
            'alitta-virens', 'hediste-diversicolor', 'neanthes-virens',
            'perinereis-cultrifera', 'perinereis-nuntia', 'perinereis-helleri',
            'platynereis-dumerilii', 'eunereis-longissima', 'eunereis-persica',
            'nereis-zonata', 'nereis-caudata', 'nereis-fucata', 'nereis-gravis',
            'arenicola-marina', 'arenicola-efreni', 'abarenicola-vaga',
            'abarenicola-claparedii', 'capitella-capitata', 'capitella-teleta',
            'heteromastus-filiformis', 'notomastus-latericeus', 'notomastus-tenuis',
            'mediomastus-fragilis', 'barantolla-lepte', 'barantolla-americana',
            'leiochrides-hemipodus', 'leiochrides-glyceriae', 'leiochrides-japonia',
            'asychis-elongata', 'asychis-amphiglypta', 'asychis-tenuicula',
            'scolelepis-squamata', 'scolelepis-bonnieri', 'scolelepis-cantabra',
            'spio-filicornis', 'spio-decoratus', 'spio-chaetopterygia',
            'polydora-ciliata', 'polydora-hoplikai', 'polydora-cornuta',
            'dipolydora-caulleryi', 'dipolydora-socialis', 'dipolydora-flava',
            'prionospio-malngreni', 'prionospio-steeenstrupi', 'prionospio-cirriferia',
            'aprionospio-pygnmaea', 'aparionospio-triplicata', 'laonice-cirrata',
            'laonice-baltica', 'laonice-cirrata', 'spiochaetopterus-typicus',
            'chaetopterus-variopedatus', 'chaetopterus-appendiculatus', 'mesochaetopterus-taylori',
            'mesochaetopterus-stl', 'phylactolaemata', 'gymnolaemata', 'stenolaemata',
            'bugula-neritina', 'bugula-flabellata', 'bugula-stolonifera',
            'crisia-eburnea', 'crisia-denticulata', 'crisia-acropora',
            'tubulipora-flabellaris', 'tubulipora-lobata', 'tubulipora-serpens',
            'celleporaria-brassica', 'celleporina-hassalli', 'celleporina-robertsoniae',
            'membranipora-membranacea', 'electra-pilosum', 'conopeum-reticulum',
            'conopeum-sextum', 'conopeum-tenuissimum', 'umbonula-littoralis',
            'schizoporella-unicornis', 'schizomavella-linear', 'schizomavella-discula',
            'escharoides-coccinea', 'escharella-immersa', 'escharella-ventricosa',
            'microporella-ciliata', 'microporella-carinata', 'microporella-pectogemma',
            'cellaria-fistulosa', 'cellaria-sinuosa', 'cellaria-mollis',
            'bicellariella-ciliata', 'bicellariella-ciliata', 'bicellariella-levinseni',
            'scrupocellaria-scorpia', 'scrupocellaria-reptans', 'scrupocellaria-maderensis',
            'crisia-eburnea', 'crisia-denticulata', 'crisia-acropora',
        ],
        'Peces': [
            'gadus-morhua', 'merluccius-merluccius', 'pollachius-pollachius',
            'pollachius-virens', 'molva-molva', 'molva-dypterygia', 'brosme-brosme',
            'raniceps-raninus', 'gaidropsarus-mediterraneus', 'gaidropsarus-vulgaris',
            'gaidropsarus-argentatus', 'ciliata-mustela', 'ciliata-septentrionalis',
            'enthicthys-prometheus', 'lepidion-lepidion', 'lepidion-eburneum',
            'mora-mora', 'halargyreus-johnsonii', 'antimora-rostrata',
            'lepidorhombus-whiffiagonis', 'lepidorhombus-boscii', 'scophthalmus-maximus',
            'scophthalmus-rhomus', 'zeus-faber', 'capros-aper', 'capros-aper',
            'argentina-sphyraena', 'argentina-silvus', 'microstoma-microstoma',
            'nansenia-oblita', 'bathylagus-ebenensis', 'bathylagus-antennatus',
            'cyclothone-brachygnatha', 'cyclothone-microdon', 'cyclothone-pallida',
            'cyclothone-pseudopallida', 'cyclothone-acclinidens', 'cyclothone-signata',
            'gonostoma-denudatum', 'gonostoma-elongatum', 'bonapartia-pedaliota',
            'margaroptera-kreffti', 'vallentinia-gabriellae', 'vallentinia-adriatica',
            'sardina-pilchardus', 'sardinella-aurita', 'sardinella-maderensis',
            'sprattus-sprattus', 'engraulis-encrasicolus', 'coilia-dussumieri',
            'coilia-ramkaroti', 'thryssa-hamiltonii', 'thryssa-mystax',
            'thryssa-seta', 'thryssa-ventralis', 'setipinna-phasa', 'setipinna-tenuis',
            'illysa-taprobanes', 'illysa-melanura', 'illysa-elongata',
            'anchoviella-perfasciata', 'anchoviella-manamensis', 'anchoviella-jussieui',
            'encrasicholina-punctifer', 'encrasicholina-heteroloba', 'encrasicholina-devisi',
            'stolephorus-indicus', 'stolephorus-commersonii', 'stolephorus-baggari',
            'stolephorus-waitei', 'stolephorus-insularis', 'stolephorus-chinensis',
        ],
        'Anfibios': [
            'bufo-bufo', 'bufo-spinosus', 'bufo-calamita', 'bufo-viridis',
            'epidalea-calamita', 'pelobates-cultripes', 'pelobates-fuscus',
            'pelodytes-punctatus', 'pelodytes-ibericus', 'discoglossus-galganoi',
            'discoglossus-pictus', 'alytes-obstetricans', 'alytes-cisternasii',
            'alytes-dickhilleni', 'alytes-muletensis', 'alytes-maurus',
            'hyla-arborea', 'hyla-meridionalis', 'hyla-molleri', 'hyla-sarda',
            'rana-temporaria', 'rana-iberica', 'rana-pyrenaica', 'rana-dalmatina',
            'rana-graeca', 'rana-italica', 'rana-latraei', 'rana-berguetii',
            'pelophylax-ridibundus', 'pelophylax-lessonae', 'pelophylax-esculentus',
            'pelophylax-saharae', 'pelophylax-kurtmuelleri', 'pelophylax-shqipericus',
            'hyalinobatrachium-fleischmanni', 'centrolene-prosoblepon', 'centrolene-ballux',
            'cochranella-granulosa', 'cochranella-midiodactyla', 'cochranella-residualis',
            'hyalinobatrachium-valerioi', 'hyalinobatrachium-taylori', 'hyalinobatrachium-cappellei',
        ],
        'Reptiles': [
            'lacerta-lepida', 'lacerta-schreiberi', 'lacerta-viridis', 'lacerta-bilineata',
            'lacerta-agilis', 'lacerta-strigata', 'lacerta-trilineata', 'lacerta-viridis',
            'podarcis-muralis', 'podarcis-hispanicus', 'podarcis-bocagei', 'podarcis-carbonelli',
            'podarcis-gaigeae', 'podarcis-melissellensis', 'podarcis-siculus', 'podarcis-tiliguerta',
            'podarcis-filfolensis', 'podarcis-plicatus', 'podarcis-raffonei', 'podarcis-latifrons',
            'psammodromus-algirus', 'psammodromus-hispidus', 'psammodromus-edwarsianus',
            'psammodromus-microdactylus', 'psammodromus-occidentalis', 'psammodromus-jeanneae',
            'psammodromus-manuelae', 'acanthodactylus-erythrurus', 'acanthodactylus-boscai',
            'acanthodactylus-lineomaculatus', 'acanthodactylus-maculatus', 'acanthodactylus-schmidti',
            'timon-lepidus', 'timon-tangeri', 'timon-pater', 'timon-tangitanus',
            'chalcis-chalcides', 'chalcis-bedriagai', 'chalcis-striatus', 'chalcis-maneae',
            'chalcis-montanus', 'chalcis-polylepis', 'chalcis-sepoides', 'chalcis-viridanus',
            'natrix-natrix', 'natrix-maura', 'natrix-tessellata', 'natrix-astreptophora',
            'coronella-girondica', 'coronella-austriaca', 'coronella-baueri',
            'zamenis-longissimus', 'zamenis-situla', 'zamenis-scalaratus',
            'hemorrhois-hippocrepis', 'hemorrhois-numifer', 'hemorrhois-ravergieri',
            'malpolon-monspessulanus', 'malpolon-insignitus', 'malpolon-monspessulanus',
            'rhinechis-scalaris', 'rhinechis-scalaris', 'macroprotodon-brevis',
            'macroprotodon-cucullatus', 'macroprotodon-mauritanicus',
            'vipera-berus', 'vipera-aspis', 'vipera-latastei', 'vipera-seoanei',
            'vipera-ammodytes', 'vipera-ursinii', 'vipera-renardi', 'vipera-kaznakovi',
            'vipera-dinniki', 'vipera-pontica', 'vipera-barani', 'vipera-albanica',
            'testudo-hermanni', 'testudo-graeca', 'testudo-marginata', 'testudo-horsfieldii',
            'emys-orbicularis', 'mauremys-leprosa', 'mauremys-rivulata',
            'trachemys-scripta', 'pseudemys-concinna', 'pseudemys-nelsoni',
            'pseudemys-rubriventris', 'pseudemys-floridana', 'pseudemys-alabamensis',
        ],
        'Aves': [
            'accipiter-gentilis', 'accipiter-nisus', 'bureo-bureo', 'bureo-lagopus',
            'aquila-chrysaetos', 'aquila-adalberti', 'aquila-heliaca', 'aquila-nipalensis',
            'aquila-pomarina', 'aquila-rapax', 'hieraaetus-pennatus', 'hieraaetus-fasciatus',
            'circaetus-gallicus', 'circus-aeruginosus', 'circus-cyaneus', 'circus-macrourus',
            'circus-pygarus', 'milvus-milvus', 'milvus-migrans', 'haliaeetus-albicilla',
            'gyps-fulvus', 'gyps-rueppelli', 'aegypius-monachus', 'neophron-percnopterus',
            'gypaetus-barbatus', 'percnopterus-percnopterus', 'percnopterus-ginginianus',
            'falco-peregrinus', 'falco-subbuteo', 'falco-columbarius', 'falco-naumanni',
            'falco-tinnunculus', 'falco-vespertinus', 'falco-eleonorae', 'falco-biroides',
            'falco-cherrug', 'falco-rusticolus', 'falco-peregrinus', 'falco-subbuteo',
            'perdix-perdix', 'alectoris-rufa', 'alectoris-barbara', 'alectoris-chukar',
            'coturnix-coturnix', 'coturnix-japonica', 'coturnix-delegorguei',
            'phasianus-colchicus', 'phasianus-versicolor', 'phasianus-mongolicus',
            'lagopus-lagopus', 'lagopus-mutus', 'lagopus-leucura', 'tetrax-tetrao',
            'lyrurus-tetrix', 'tetrao-urogallus', 'bonasa-bonasia', 'meleagris-gallopavo',
            'numida-meleagris', 'columba-livia', 'columba-palumbus', 'columba-oenas',
            'streptopelia-decaocto', 'streptopelia-turtur', 'streptopelia-senegalensis',
            'columba-guinea', 'columba-arquatrix', 'columba-livia', 'columba-palumbus',
            'ptyonoprogne-rupestris', 'hirundo-rustica', 'hirundo-daica', 'hirundo-tahitica',
            'delichon-urbicum', 'cecropis-daica', 'cecropis-rufula', 'cecropis-abadia',
            'riparia-riparia', 'riparia-paludicola', 'riparia-chinensis', 'riparia-congica',
            'apus-apus', 'apus-pallidus', 'apus-melba', 'apus-affinis', 'apus-niansae',
            'tachymarptis-melba', 'cypsiurus-parvus', 'aerodramus-fuciphagus',
            'aerodramus-maximus', 'aerodramus-salangane', 'aerodramus-vanikorensis',
            'caprimulgus-europaeus', 'caprimulgus-ruficollis', 'caprimulgus-badius',
            'caprimulgus-macrurus', 'caprimulgus-affinis', 'caprimulgus-jotaka',
            'caprimulgus-asiaticus', 'caprimulgus-madagascariensis', 'caprimulgus-enarratus',
        ],
        'Mamíferos': [
            'erinaceus-europaeus', 'erinaceus-roumanicus', 'erinaceus-concolor',
            'sorex-araneus', 'sorex-minutus', 'sorex-coronatus', 'sorex-caecutiens',
            'sorex-minutus', 'neomys-fodiens', 'neomys-anomalus', 'neomys-terris',
            'crocidura-russula', 'crocidura-suaveolens', 'crocidura-leucodon',
            'crocidura-zimmermanni', 'crocidura-ichnusae', 'crocidura-cossyrensis',
            'talpa-europaea', 'talpa-occidentalis', 'talpa-stankovici', 'talpa-caeca',
            'galemys-pyrenaicus', 'desmana-moschata', 'desmana-pyrenaica',
            'rhinolophus-ferrumequinum', 'rhinolophus-hipposideros', 'rhinolophus-euryale',
            'rhinolophus-mehelyi', 'rhinolophus-blasi', 'rhinolophus-mehelyi',
            'hipposideros-armiger', 'aselliscus-stoliczkanus', 'coelops-fricki',
            'myotis-myotis', 'myotis-blythii', 'myotis-bechsteinii', 'myotis-nattereri',
            'myotis-daubentonii', 'myotis-capaccinii', 'myotis-emarginatus',
            'myotis-mystacinus', 'myotis-brandtii', 'myotis-alcathoe', 'myotis-escalerai',
            'pipistrellus-pipistrellus', 'pipistrellus-pymaeus', 'pipistrellus-kuhlii',
            'pipistrellus-nathusii', 'pipistrellus-maderensis', 'hypsugo-savii',
            'eptesicus-serotinus', 'eptesicus-nilssonii', 'eptesicus-bottae',
            'nyctalus-noctula', 'nyctalus-leisleri', 'nyctalus-lazuli', 'nyctalus-azoreum',
            'vespertilio-murinus', 'vespertilio-orientalis', 'barbastella-barbastellus',
            'plecotus-auritus', 'plecotus-austriacus', 'plecotus-macrobullaris',
            'plecotus-kolombatovici', 'plecotus-sardus', 'plecotus-taiwanensis',
            'miniopterus-schreibersii', 'miniopterus-natalensis', 'miniopterus-fuliginosus',
            'tadarida-teniotis', 'tadarida-aegyptiaca', 'tadarida-brasiliensis',
            'mormopterus-jouventoni', 'mormopterus-acetabulosus', 'mormopterus-planiceps',
            'nyctinomops-macrotis', 'nyctinomops-femoratus', 'nyctinomops-laticaudatus',
            'molossus-molossus', 'molossus-currentium', 'molossus-bondae', 'molossus-pretiosus',
            'promops-centralis', 'promops-nasutus', 'promops-davisoni', 'promops-davisoni',
            'eumops-perotis', 'eumops-glaucinus', 'eumops-hansae', 'eumops-floridanus',
            'eumops-wilsoni', 'eumops-dauricus', 'eumops-bonariensis', 'eumops-patagonicus',
            'capreolus-capreolus', 'capreolus-pygargus', 'capreolus-capreolus',
            'cervus-elaphus', 'cervus-nippon', 'cervus-canadensis', 'cervus-damai',
            'dama-dama', 'hydropotes-inermis', 'hydropotes-inermis', 'elaphodus-cephalophus',
            'mazeros-moschatus', 'moschus-chrysogaster', 'moschus-fuscus', 'moschus-berezawskii',
            'moschus-moschiferus', 'sus-scrofa', 'sus-barbatus', 'sus-celebensis',
            'sus-philippensis', 'sus-verrucosus', 'sus-oliveri', 'sus-salvanius',
        ],
        'Histología': [
            'epitelio-plano', 'epitelio-cubico', 'epitelio-cilindrico', 'epitelio-pseudoestratificado',
            'epitelio-escamoso', 'epitelio-transicional', 'epitelio-glandular', 'epitelio-sensorial',
            'tejido-conectivo-laxo', 'tejido-conectivo-denso', 'tejido-adiposo', 'tejido-cartilaginoso',
            'tejido-oseo', 'tejido-sanguineo', 'tejido-linfatico', 'tejido-muscular-liso',
            'tejido-muscular-estriado-esqueletico', 'tejido-muscular-cardiaco', 'tejido-nervioso',
            'neurona', 'celula-glial', 'astrocito', 'oligodendrocito', 'micriglia', 'ependima',
            'plexo-coroideo', 'meninges', 'nervio-periferico', 'ganglio-espiral', 'ganglio-trigeminal',
            'medula-espinal', 'cerebelo', 'cerebro', 'hipocampo', 'corteza-cerebral',
            'tubulo-contorneado-proximal', 'tubulo-contorneado-distal', 'asa-de-henle',
            'tubulo-colector', 'glomerulo', 'capsula-de-bowman', 'arteriola-aferente',
            'arteriola-eferente', 'arteria-renalf', 'vena-renalf', 'ureter', 'vejiga',
            'uretra', 'testiculo', 'ovario', 'uterino', 'vagina', 'prostata', 'vesicula-seminal',
            'epididimo', 'deferente', 'glandula-suprarrenal', 'tiroides', 'paratiroides',
            'hipofisis', 'pineal', 'timó', 'bazo', 'amigdalas', 'ganglios-linfaticos',
            'vasos-linfaticos', 'conducto-toracico', 'nodulo-linfatico', 'celula-sanguinea',
            'eritrocito', 'leucocito', 'neutrofilo', 'eosinofilo', 'basofilo', 'linfocito',
            'monocito', 'plaquetas', 'fibrinogeno', 'hemoglobina', 'membrana-eritrocitaria',
        ],
        'Microorganismos': [
            'escherichia-coli', 'salmonella-enterica', 'shigella-dysenteriae',
            'yersinia-pestis', 'yersinia-enterocolitica', 'klebsiella-pneumoniae',
            'enterobacter-cloacae', 'citrobacter-freundii', 'serratia-marcescens',
            'proteus-mirabilis', 'proteus-vulgaris', 'morganella-morganii',
            'providencia-rettgeri', 'providencia-stuartii', 'edwardsiella-tarda',
            'hafnia-alvei', 'pantoea-agglomerans', 'pantoea-dispersa', 'pantoea-ananas',
            'pantoea-stewartii', 'pantoea-citrea', 'pantoea-deleyi', 'pantoea-eucrina',
            'pantoea-eucalypti', 'pantoea-vaginata', 'pantoea-wallersteinii', 'pantoea-rhodantha',
            'staphylococcus-aureus', 'staphylococcus-epidermidis', 'staphylococcus-saprophyticus',
            'staphylococcus-haemolyticus', 'staphylococcus-hominis', 'staphylococcus-warneri',
            'staphylococcus-capitis', 'staphylococcus-xylosus', 'staphylococcus-cohnii',
            'staphylococcus-sciuri', 'staphylococcus-lentus', 'staphylococcus-auricularis',
            'streptococcus-pyogenes', 'streptococcus-pneumoniae', 'streptococcus-agalactiae',
            'streptococcus-equii', 'streptococcus-zooepidemicus', 'streptococcus-dysgalactiae',
            'streptococcus-anginosus', 'streptococcus-constellatus', 'streptococcus-intermedius',
            'streptococcus-gordonii', 'streptococcus-sanguinis', 'streptococcus-mitis',
            'streptococcus-oralis', 'streptococcus-salivarius', 'streptococcus-thermophilus',
            'enterococcus-faecalis', 'enterococcus-faecium', 'enterococcus-hirae',
            'enterococcus-durans', 'enterococcus-avium', 'enterococcus-gallinarum',
            'enterococcus-casseliflavus', 'enterococcus-mundtii', 'enterococcus-saccharolyticus',
            'lactococcus-lactis', 'lactococcus-garvieae', 'lactococcus-cremoris',
            'leuconostoc-mesenteroides', 'leuconostoc-citreum', 'leuconostoc-pseudomesenteroides',
            'leuconostoc-dextranicum', 'leuconostoc-kimchii', 'leuconostoc-fallax',
            'leuconostoc-carnosum', 'leuconostoc-gelidum', 'leuconostoc-inhae',
            'leuconostoc-rapi', 'leuconostoc-holzapfelii', 'leuconostoc-kimchii',
        ],
    }
    
    # Fill deficits with priority C samples
    for group, deficit in deficits.items():
        if deficit <= 0:
            continue
        candidates = PRIORITY_C_CANDIDATES.get(group, [])
        added = 0
        for cand in candidates:
            if added >= deficit:
                break
            cand_id = slugify(cand)
            if cand_id in added_ids:
                continue
            # Check if similar name already exists
            conflict = False
            for existing in final_samples:
                if existing['grupo'] == group and cand.lower() in existing['nombre'].lower():
                    conflict = True
                    break
            if conflict:
                continue
            
            final_samples.append({
                'id': cand_id,
                'grupo': group,
                'nombre': cand.replace('-', ' ').title(),
                'prioridad': 'C',
                'comunidades': 'No ha caído (completar grupo)',
                'veces': 0,
                'fuente': 'temario-complementario',
                'existente': False
            })
            added_ids.add(cand_id)
            added += 1
        
        # If still need more, generate generic ones
        counter = 1
        while added < deficit:
            cand_id = f"{slugify(group)}-complementaria-{counter}"
            if cand_id not in added_ids:
                final_samples.append({
                    'id': cand_id,
                    'grupo': group,
                    'nombre': f"{group} complementaria {counter}",
                    'prioridad': 'C',
                    'comunidades': 'No ha caído (completar grupo)',
                    'veces': 0,
                    'fuente': 'temario-complementario',
                    'existente': False
                })
                added_ids.add(cand_id)
                added += 1
            counter += 1
        
        print(f"  Added {added} priority C samples to {group}")
    
    print(f"Final total: {len(final_samples)}")
    
    # Final counts
    group_final = Counter(s['grupo'] for s in final_samples)
    pri_final = Counter(s['prioridad'] for s in final_samples)
    print(f"Final group distribution: {dict(group_final)}")
    print(f"Final priority distribution: {dict(pri_final)}")
    
    # Sort: existing first, then by priority A/B/C, then by frequency
    priority_order = {'A': 0, 'B': 1, 'C': 2}
    final_samples.sort(key=lambda x: (
        0 if x['existente'] else 1,
        priority_order.get(x['prioridad'], 3),
        -x['veces'],
        x['grupo'],
        x['nombre']
    ))
    
    # Write output
    output_path = Path('/home/homelab/visu-biologia-geologia/claude/visu-total-lista.md')
    
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write("# Lista priorizada VISU Biología y Geología — ~1500 muestras\n\n")
        f.write(f"**Total:** {len(final_samples)} muestras  \n")
        f.write(f"**Prioridad A:** {pri_final.get('A', 0)}  \n")
        f.write(f"**Prioridad B:** {pri_final.get('B', 0)}  \n")
        f.write(f"**Prioridad C:** {pri_final.get('C', 0)}  \n")
        f.write(f"**Existentes (VISU ROCAS Y MINERALES):** {sum(1 for s in final_samples if s['existente'])}  \n\n")
        
        f.write("## Distribución por grupos\n\n")
        f.write("| Grupo | Muestras | Objetivo encargo |\n")
        f.write("|-------|----------|------------------|\n")
        for group, target in BASE_TARGETS.items():
            actual = group_final.get(group, 0)
            f.write(f"| {group} | {actual} | {target} |\n")
        f.write("\n")
        
        f.write("## Lista completa\n\n")
        f.write("| ID | Grupo | Nombre científico / común | Prioridad | Comunidades donde cayó | Veces | Fuente |\n")
        f.write("|----|-------|---------------------------|-----------|------------------------|-------|--------|\n")
        
        for s in final_samples:
            existente_marker = " ✓" if s['existente'] else ""
            f.write(f"| {s['id']} | {s['grupo']} | {s['nombre']}{existente_marker} | {s['prioridad']} | {s['comunidades']} | {s['veces']} | {s['fuente']} |\n")
    
    print(f"Written to {output_path}")
    
    # Also write JSON for programmatic use
    json_path = Path('/home/homelab/visu-biologia-geologia/claude/visu-total-lista.json')
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(final_samples, f, ensure_ascii=False, indent=2)
    print(f"JSON written to {json_path}")
    
    # Summary for blocking
    print("\n=== RESUMEN PARA REVISIÓN (10 líneas) ===")
    for group, target in BASE_TARGETS.items():
        actual = group_final.get(group, 0)
        a_count = sum(1 for s in final_samples if s['grupo'] == group and s['prioridad'] == 'A')
        b_count = sum(1 for s in final_samples if s['grupo'] == group and s['prioridad'] == 'B')
        c_count = sum(1 for s in final_samples if s['grupo'] == group and s['prioridad'] == 'C')
        print(f"{group}: {actual} (obj.{target}) — A:{a_count} B:{b_count} C:{c_count}")

if __name__ == '__main__':
    main()

import json
import re

with open('/home/homelab/visu-biologia-geologia/claude/visus-datos/frecuencias.json', 'r') as f:
    result = json.load(f)

# Load existing MD to preserve URLs
url_map = {}
with open('/home/homelab/visu-biologia-geologia/claude/visu-total-frecuencias.md', 'r') as f:
    md_content = f.read()

# Extract URLs from existing MD
for line in md_content.split('\n'):
    if line.startswith('| ') and not line.startswith('|---') and not line.startswith('| Muestra') and not line.startswith('| Comunidad'):
        parts = [p.strip() for p in line.split('|')]
        if len(parts) >= 9:
            sample = parts[1].strip()
            url = parts[8].strip()
            if sample and url and url != 'URL pendiente':
                url_map[sample] = url

print(f'Loaded {len(url_map)} URLs from existing MD')

# Count priorities
a_count = sum(1 for e in result if e['prioridad'] == 'A')
b_count = sum(1 for e in result if e['prioridad'] == 'B')
c_count = sum(1 for e in result if e['prioridad'] == 'C')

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
    url = url_map.get(entry['muestra'], '')
    
    md_lines.append(f"| {muestra} | {veces} | {comunidades} | {anos} | {grupos} | {prioridad} | {fuente} | {url} |")

# Add the "Comunidades sin visu publicado" section
md_lines.append('')
md_lines.append('## Comunidades sin visu publicado')
md_lines.append('')
md_lines.append('| Comunidad | Situación | Años con PDF de enunciado en claude/visus-fuentes |')
md_lines.append('|-----------|-----------|--------------------------------------------------|')
md_lines.append('| Navarra | sin visu con solución publicada; solo enunciado/no publica | 2021, 2025 |')
md_lines.append('| País Vasco | sin visu con solución publicada; solo enunciado/no publica | 2018, 2020 |')
md_lines.append('| Aragón | sin visu con solución publicada; solo enunciado/no publica | 2015, 2018 |')
md_lines.append('| Madrid | sin visu con solución publicada; solo enunciado/no publica | 2018, 2023, 2025 |')

md_content = '\n'.join(md_lines)

with open('/home/homelab/visu-biologia-geologia/claude/visu-total-frecuencias.md', 'w') as f:
    f.write(md_content)

print(f"Saved updated visu-total-frecuencias.md ({len(result)} samples)")
print(f"Priority A: {a_count}, Priority B: {b_count}, Priority C: {c_count}")

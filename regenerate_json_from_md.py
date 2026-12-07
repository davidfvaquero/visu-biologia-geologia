import json
import re

# Read current MD
with open('/home/homelab/visu-biologia-geologia/claude/visu-total-frecuencias.md') as f:
    md = f.read()

# Parse the table rows (before the "Comunidades sin visu publicado" section)
lines = md.split('\n')
table_rows = []
in_table = False
for line in lines:
    if line.startswith('## Comunidades sin visu publicado'):
        break
    if line.startswith('| Muestra | Veces |'):
        in_table = True
        continue
    if line.startswith('|---------|-------|'):
        continue
    if in_table and line.startswith('| ') and not line.startswith('|---'):
        parts = [p.strip() for p in line.split('|')]
        if len(parts) >= 9:
            muestra = parts[1].strip()
            veces = int(parts[2].strip())
            comunidades = [c.strip() for c in parts[3].split(',')]
            anos = [int(a.strip()) for a in parts[4].split(',')]
            grupos = [g.strip() for g in parts[5].split(',')]
            prioridad = parts[6].strip()
            fuente = parts[7].strip()
            url = parts[8].strip()
            
            table_rows.append({
                'muestra': muestra,
                'veces': veces,
                'comunidades': comunidades,
                'anos': anos,
                'grupos': grupos,
                'fuentes': [fuente] if fuente else [],
                'prioridad': prioridad
            })

print(f'Parsed {len(table_rows)} rows from MD')

# Save as JSON
with open('/home/homelab/visu-biologia-geologia/claude/visus-datos/frecuencias.json', 'w') as f:
    json.dump(table_rows, f, ensure_ascii=False, indent=2)

print('Saved frecuencias.json')

# Verify counts
a_count = sum(1 for e in table_rows if e['prioridad'] == 'A')
b_count = sum(1 for e in table_rows if e['prioridad'] == 'B')
c_count = sum(1 for e in table_rows if e['prioridad'] == 'C')
print(f'Priority A: {a_count}, B: {b_count}, C: {c_count}')
print(f'Total veces: {sum(e["veces"] for e in table_rows)}')

import json

with open('/home/homelab/visu-biologia-geologia/claude/visus-datos/frecuencias.json') as f:
    data = json.load(f)

# Check La Rioja actual pairs
print("=== LA RIOJA ===")
for e in data:
    if 'La Rioja' in e['comunidades']:
        print(f'  {e["muestra"]} -> anos={e["anos"]}')

print("\n=== CASTILLA Y LEÓN ===")
for e in data:
    if 'Castilla y León' in e['comunidades']:
        print(f'  {e["muestra"]} -> anos={e["anos"]}')

print("\n=== PRIORITY A SAMPLES ===")
a_count = 0
for e in data:
    if e['prioridad'] == 'A':
        a_count += 1
        print(f'  {e["muestra"]} (veces={e["veces"]}, comunidades={e["comunidades"]}, anos={e["anos"]})')
print(f"Total Priority A: {a_count}")

import json

# Load additional URLs found so far
with open('/tmp/additional_urls.json') as f:
    additional_urls = json.load(f)

# Load source map
with open('/home/homelab/visu-biologia-geologia/claude/visu-total-frecuencias.md') as f:
    current_md = f.read()

lines = current_md.split('\n')
source_map = {}
for line in lines:
    if line.startswith('| ') and not line.startswith('|---') and not line.startswith('| Muestra'):
        parts = [p.strip() for p in line.split('|')]
        if len(parts) >= 8:
            sample = parts[1].strip()
            fuente = parts[7].strip()
            if sample:
                source_map[sample] = fuente

# Show all unmatched samples with their sources and current URL status
unmatched = [k for k, v in additional_urls.items() if v == "URL pendiente"]
print(f'Unmatched samples with URL pendiente: {len(unmatched)}')
for sample in unmatched:
    fuente = source_map.get(sample, 'NO SOURCE')
    print(f'  {sample}: {fuente}')

import json

# Load HEAD URLs
with open('/tmp/head_urls.json') as f:
    head_urls = json.load(f)

# Load additional URLs
with open('/tmp/additional_urls_final.json') as f:
    additional_urls = json.load(f)

# Combine all URLs
all_urls = {}
all_urls.update(head_urls)
all_urls.update(additional_urls)

print(f'Total URLs in combined map: {len(all_urls)}')

# Read current MD
with open('/home/homelab/visu-biologia-geologia/claude/visu-total-frecuencias.md') as f:
    current_md = f.read()

lines = current_md.split('\n')
new_lines = []

for line in lines:
    if line.startswith('| ') and not line.startswith('|---') and not line.startswith('| Muestra'):
        parts = [p.strip() for p in line.split('|')]
        if len(parts) >= 9:
            sample = parts[1].strip()
            # Replace the URL column (index 8)
            if sample in all_urls:
                parts[8] = all_urls[sample]
            else:
                parts[8] = "URL pendiente"
            # Reconstruct line
            new_line = '| ' + ' | '.join(parts[1:-1]) + ' |'
            new_lines.append(new_line)
        else:
            new_lines.append(line)
    else:
        new_lines.append(line)

# Now add the "Comunidades sin visu publicado" section at the end
new_lines.append('')
new_lines.append('## Comunidades sin visu publicado')
new_lines.append('')
new_lines.append('| Comunidad | Situación | Años con PDF de enunciado en claude/visus-fuentes |')
new_lines.append('|-----------|-----------|--------------------------------------------------|')
new_lines.append('| Navarra | sin visu con solución publicada; solo enunciado/no publica | 2021, 2025 |')
new_lines.append('| País Vasco | sin visu con solución publicada; solo enunciado/no publica | 2018, 2020 |')
new_lines.append('| Aragón | sin visu con solución publicada; solo enunciado/no publica | 2015, 2018 |')
new_lines.append('| Madrid | sin visu con solución publicada; solo enunciado/no publica | 2018, 2023, 2025 |')

# Write updated MD
with open('/home/homelab/visu-biologia-geologia/claude/visu-total-frecuencias.md', 'w') as f:
    f.write('\n'.join(new_lines))

print('Updated markdown file written')

# Count URLs in the updated file
with_url = 0
without_url = 0
for line in new_lines:
    if line.startswith('| ') and not line.startswith('|---') and not line.startswith('| Muestra') and not line.startswith('| Comunidad'):
        parts = [p.strip() for p in line.split('|')]
        if len(parts) >= 9:
            url = parts[8].strip()
            if url and url != 'URL pendiente':
                with_url += 1
            else:
                without_url += 1

print(f'Rows with URL: {with_url}')
print(f'Rows without URL (URL pendiente): {without_url}')

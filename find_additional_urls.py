import json

# Load HEAD URLs
with open('/tmp/head_urls.json') as f:
    head_urls = json.load(f)

# Load real_pdf_urls
with open('/home/homelab/visu-biologia-geologia/claude/real_pdf_urls.json') as f:
    real_pdf_urls = json.load(f)

# Load urls_to_download
with open('/home/homelab/visu-biologia-geologia/claude/urls_to_download.json') as f:
    urls_to_download = json.load(f)

# Extract all URLs from real_pdf_urls
real_pdf_map = {}
for item in real_pdf_urls:
    filename = item.get('filename', '')
    url = item.get('url', '')
    if filename and url:
        real_pdf_map[filename] = url

# Extract all URLs from urls_to_download
urls_download_map = {}
for item in urls_to_download:
    url = item.get('url', '')
    text = item.get('text', '')
    if url:
        urls_download_map[text] = url

print(f'HEAD URLs: {len(head_urls)}')
print(f'Real PDF URLs: {len(real_pdf_map)}')
print(f'URLs to download: {len(urls_download_map)}')

# Load unmatched samples
with open('/tmp/unmatched_samples.json') as f:
    unmatched = json.load(f)

print(f'\nUnmatched samples (new rows): {len(unmatched)}')

# Read current MD to get the "Fuente principal" for each unmatched sample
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
            if sample and sample in unmatched:
                source_map[sample] = fuente

print(f'Found sources for {len(source_map)} unmatched samples')

# Try to match URLs for unmatched samples
additional_urls = {}
for sample in unmatched:
    fuente = source_map.get(sample, '').lower()
    
    # Try to match based on keywords in fuente
    matched_url = None
    
    # Check real_pdf_urls filenames
    for filename, url in real_pdf_map.items():
        fname_lower = filename.lower()
        # Match by community/year keywords
        if 'aragon' in fname_lower and ('aragon' in fuente or 'aragón' in fuente):
            matched_url = url
            break
        if 'navarra' in fname_lower and 'navarra' in fuente:
            matched_url = url
            break
        if 'pais_vasco' in fname_lower and ('pais vasco' in fuente or 'país vasco' in fuente):
            matched_url = url
            break
        if 'madrid' in fname_lower and 'madrid' in fuente:
            matched_url = url
            break
        if 'la_rioja' in fname_lower and 'la rioja' in fuente:
            matched_url = url
            break
        if 'cantabria' in fname_lower and 'cantabria' in fuente:
            matched_url = url
            break
        if 'galicia' in fname_lower and 'galicia' in fuente:
            matched_url = url
            break
        if 'castilla' in fname_lower and ('castilla' in fuente or 'cyl' in fuente):
            matched_url = url
            break
    
    # Check urls_to_download
    if not matched_url:
        for text, url in urls_download_map.items():
            text_lower = text.lower()
            if 'aragon' in text_lower and ('aragon' in fuente or 'aragón' in fuente):
                matched_url = url
                break
            if 'navarra' in text_lower and 'navarra' in fuente:
                matched_url = url
                break
            if 'pais vasco' in text_lower and ('pais vasco' in fuente or 'país vasco' in fuente):
                matched_url = url
                break
            if 'madrid' in text_lower and 'madrid' in fuente:
                matched_url = url
                break
            if 'la rioja' in text_lower and 'la rioja' in fuente:
                matched_url = url
                break
            if 'cantabria' in text_lower and 'cantabria' in fuente:
                matched_url = url
                break
            if 'galicia' in text_lower and 'galicia' in fuente:
                matched_url = url
                break
            if 'castilla' in text_lower and ('castilla' in fuente or 'cyl' in fuente):
                matched_url = url
                break
    
    if matched_url:
        additional_urls[sample] = matched_url
    else:
        additional_urls[sample] = "URL pendiente"

print(f'Found URLs for {sum(1 for v in additional_urls.values() if v != "URL pendiente")} unmatched samples')
print(f'URL pendiente for {sum(1 for v in additional_urls.values() if v == "URL pendiente")} unmatched samples')

# Save additional URLs
with open('/tmp/additional_urls.json', 'w') as f:
    json.dump(additional_urls, f, ensure_ascii=False, indent=2)

# Show some examples
print('\nExamples of matched:')
for k, v in list(additional_urls.items())[:10]:
    if v != "URL pendiente":
        print(f'  {k}: {v[:80]}')

print('\nExamples of URL pendiente:')
for k, v in list(additional_urls.items())[:10]:
    if v == "URL pendiente":
        print(f'  {k}: {source_map.get(k, "NO SOURCE")[:80]}')

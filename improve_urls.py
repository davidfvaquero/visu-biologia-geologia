import json

# Load all URL sources
with open('/tmp/head_urls.json') as f:
    head_urls = json.load(f)

with open('/home/homelab/visu-biologia-geologia/claude/real_pdf_urls.json') as f:
    real_pdf_urls = json.load(f)

with open('/home/homelab/visu-biologia-geologia/claude/urls_to_download.json') as f:
    urls_to_download = json.load(f)

# Build URL map for special sources
source_url_map = {
    # Monograficos 2026 reconstruction
    'monograficosoposiciones.es: valladolid-2026-biologia-y-geologia-propuesta-de-visu-y-determinacion': 
        'https://monograficosoposiciones.es/2026/06/21/valladolid-2026-biologia-y-geologia-propuesta-de-visu-y-determinacion/',
    
    # Rubrica y soluciones 2021 (La Rioja)
    'rubrica y soluciones visu y planta 2021 (pdf precege: rubrica-y-soluciones-visu-y-planta.pdf)':
        'https://www.precege.com/download/proba-de-visu-2021/',
    
    # Visu Cantabria 2016
    'visu-cantabria-2016.pdf':
        'https://www.precege.com/wp-content/uploads/2020/04/Visu-cantabria-2016.pdf',
    
    # Monograficos oposiciones (cantabria 2016)
    'monograficos oposiciones':
        'https://monograficosoposiciones.es/2016/08/27/visu-cantabria-2016/',
    
    # Galicia 2015
    'galicia-2015-resultado-visu.pdf':
        'http://precege.com/wp-content/uploads/2019/03/Galicia-2015-resultado-visu.pdf',
    
    # Galicia 2017
    'visu-oposiciones-galicia-2017':
        'https://www.precege.com/download/visu-oposiciones-galicia-2017/',
    
    # Galicia 2024
    'examen-practico-galicia-opos-byg-24-visu-_solucions':
        'https://www.precege.com/download/examen-practico-galicia-opos-byg-24-visu-_solucions/',
    
    # Galicia 2026
    'examen-practico-galicia-opos-byg-26-visu_solucionario':
        'https://www.precege.com/download/examen-practico-galicia-opos-byg-26-visu_solucionario/',
    
    # Cantabria 2024 solucion
    'visu-cantabria-opos-byg-24-solucion-oficial':
        'https://www.precege.com/download/visu-cantabria-opos-byg-24-solucion-oficial/',
    
    # Castilla y Leon 2015
    'examen-practico-de-cyleon-2015.pdf':
        'https://www.precege.com/download/examen-practico-castilla-y-leon-2015/',
    
    # La Rioja 2021 enunciados
    'examen-practico-la-rioja-2021':
        'https://www.precege.com/download/examen-practico-la-rioja-2021/',
    
    # Aragon 2015
    'examen-practico-oficial-de-biologia-y-geologia-aragon-2015':
        'https://www.precege.com/download/examen-practico-oficial-de-biologia-y-geologia-aragon-2015/',
    
    # Aragon 2018
    'aragon-2018':
        'https://www.precege.com/download/aragon-2018/',
    
    # Madrid 2018
    'criterios-calificacion-madrid-2018.pdf':
        'http://precege.com/wp-content/uploads/2019/03/Criterios-calificacion-madrid-2018.pdf',
    
    # Pais Vasco 2018
    'examen-practico-oficial-pais-vasco-2018':
        'https://www.precege.com/download/examen-practico-oficial-pais-vasco-2018/',
    
    # Pais Vasco 2020
    'examen-practico-oficial-pais-vasco-2020':
        'https://www.precege.com/download/examen-practico-oficial-pais-vasco-2020/',
}

# Load additional_urls to see what we have so far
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

# Update additional_urls with better matching
for sample, current_url in additional_urls.items():
    if current_url == "URL pendiente":
        fuente = source_map.get(sample, '').lower()
        matched = False
        
        for key, url in source_url_map.items():
            if key in fuente:
                additional_urls[sample] = url
                matched = True
                break
        
        # Also try matching from real_pdf_urls
        if not matched:
            for item in real_pdf_urls:
                filename = item.get('filename', '').lower()
                url = item.get('url', '')
                if filename and filename.replace('.pdf', '').replace('-', ' ') in fuente:
                    additional_urls[sample] = url
                    matched = True
                    break
        
        # Also try matching from urls_to_download
        if not matched:
            for item in urls_to_download:
                text = item.get('text', '').lower()
                url = item.get('url', '')
                if text and text in fuente:
                    additional_urls[sample] = url
                    matched = True
                    break

# Count results
with_url = sum(1 for v in additional_urls.values() if v != "URL pendiente")
without_url = sum(1 for v in additional_urls.values() if v == "URL pendiente")
print(f'Additional URLs with URL: {with_url}')
print(f'Additional URLs pendiente: {without_url}')

# Show remaining pendiente
print('\nRemaining URL pendiente:')
for k, v in additional_urls.items():
    if v == "URL pendiente":
        print(f'  {k}: {source_map.get(k, "NO SOURCE")[:100]}')

# Save updated additional_urls
with open('/tmp/additional_urls_final.json', 'w') as f:
    json.dump(additional_urls, f, ensure_ascii=False, indent=2)

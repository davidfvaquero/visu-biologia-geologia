import json

# Load HEAD URLs
with open('/tmp/head_urls.json') as f:
    head_urls = json.load(f)

# Read current MD
with open('/home/homelab/visu-biologia-geologia/claude/visu-total-frecuencias.md') as f:
    current_md = f.read()

# Extract current rows (sample names) - format is | sample | ...
lines = current_md.split('\n')
current_samples = []
for line in lines:
    if line.startswith('| ') and not line.startswith('|---') and not line.startswith('| Muestra'):
        parts = [p.strip() for p in line.split('|')]
        if len(parts) >= 3:
            sample = parts[1].strip()
            if sample:
                current_samples.append(sample)

print(f'Current MD has {len(current_samples)} sample rows')

# Check which current samples have HEAD URLs
matched = {}
unmatched = []
for sample in current_samples:
    if sample in head_urls:
        matched[sample] = head_urls[sample]
    else:
        unmatched.append(sample)

print(f'Matched with HEAD URLs: {len(matched)}')
print(f'Unmatched (new rows): {len(unmatched)}')
print(f'First 10 unmatched: {unmatched[:10]}')

# Save matched URLs
with open('/tmp/matched_urls.json', 'w') as f:
    json.dump(matched, f, ensure_ascii=False, indent=2)

# Save unmatched samples
with open('/tmp/unmatched_samples.json', 'w') as f:
    json.dump(unmatched, f, ensure_ascii=False, indent=2)

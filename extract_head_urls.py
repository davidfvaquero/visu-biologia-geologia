import re

with open('/tmp/head_md.md') as f:
    content = f.read()

# Extract rows with URLs
lines = content.split('\n')
url_rows = {}
for line in lines:
    if '|' in line and 'http' in line:
        parts = [p.strip() for p in line.split('|')]
        if len(parts) >= 9:
            sample = parts[1].strip()
            url = parts[8].strip()
            if sample and url:
                url_rows[sample] = url

print(f'Found {len(url_rows)} rows with URLs in HEAD')
for k, v in list(url_rows.items())[:10]:
    print(f'  {k}: {v[:80]}')

# Save to JSON
import json
with open('/tmp/head_urls.json', 'w') as f:
    json.dump(url_rows, f, ensure_ascii=False, indent=2)

import re

with open('/home/homelab/visu-biologia-geologia/base/deck.js', 'r') as f:
    content = f.read()

ids = re.findall(r'id:\s*"([^"]+)"', content)
print(f'Total: {len(ids)}')
for i, id_ in enumerate(ids, 1):
    print(f'{i}. {id_}')

import json, subprocess

# Get HEAD version
result = subprocess.run(['git', 'show', 'HEAD:claude/visus-datos/frecuencias.json'], capture_output=True, text=True, cwd='/home/homelab/visu-biologia-geologia')
if result.returncode == 0:
    head_json = json.loads(result.stdout)
    print(f'HEAD JSON: {len(head_json)} rows')
    with open('/home/homelab/visu-biologia-geologia/claude/visus-datos/frecuencias.json', 'w') as f:
        json.dump(head_json, f, ensure_ascii=False, indent=2)
    print('Restored HEAD JSON')
else:
    print('Failed to get HEAD JSON')

# Check current MD row count
with open('/home/homelab/visu-biologia-geologia/claude/visu-total-frecuencias.md') as f:
    md = f.read()
md_rows = sum(1 for line in md.split('\n') if line.startswith('| ') and not line.startswith('|---') and not line.startswith('| Muestra') and not line.startswith('| Comunidad'))
print(f'Current MD rows: {md_rows}')

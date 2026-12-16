from pathlib import Path
import hashlib,json
root=Path(__file__).parent
assert (root/'site/records.json').read_bytes()==(root/'results/records.json').read_bytes()
assert hashlib.sha256((root/'site/records.json').read_bytes()).hexdigest()==(root/'site/records.sha256').read_text().strip()
for name,sha in json.loads((root/'SCIENTIFIC_SEAL.json').read_text()).items():
 assert hashlib.sha256((root/name).read_bytes()).hexdigest()==sha,name
print('All scientific seals and complete site projection match')

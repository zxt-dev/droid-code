import json, subprocess, sys
base = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/'
lock = json.load(open('/tmp/py/idx/pyodide-lock.json'))['packages']
want = ['sqlite3', 'numpy', 'pandas']
seen = []
def add(n):
    n = n.lower()
    if n in seen:
        return
    seen.append(n)
    for d in lock[n].get('depends', []):
        add(d)
for w in want:
    add(w)
total = 0
for n in seen:
    f = lock[n]['file_name']
    subprocess.check_call(['curl', '-fsSL', '-o', '/tmp/py/idx/' + f, base + f])
import os
for n in seen:
    f = lock[n]['file_name']
    total += os.path.getsize('/tmp/py/idx/' + f)
print('packages:', seen, 'MB:', round(total / 1048576, 1))

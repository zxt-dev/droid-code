import json, os, subprocess, sys

d = sys.argv[1]
want = sys.argv[2:]
base = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/'
lock = json.load(open(os.path.join(d, 'pyodide-lock.json')))['packages']
seen = []


def add(n):
    n = n.lower()
    if n in seen:
        return
    seen.append(n)
    for dep in lock[n].get('depends', []):
        add(dep)


for w in want:
    add(w)
for n in seen:
    f = lock[n]['file_name']
    target = os.path.join(d, f)
    if not os.path.exists(target):
        subprocess.check_call(['curl', '-fsSL', '-o', target, base + f])
print('bundled:', seen)

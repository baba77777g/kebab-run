#!/usr/bin/env python3
# Równoległy pomiar trudności i porównanie z krzywą Julii.
# python3 narzedzia/trudnosc.py [tune.json albo -] [plik] [liczba losowań] [poziomy]
# Wynik: stracone serca bota na poziom (średnia bez 20% skrajnych) / cel z krzywej Julii. Bot gra gorzej niż człowiek: liczy się tylko porównanie poziomów.
import json, subprocess, sys, os, tempfile, statistics as st
D = os.path.dirname(os.path.abspath(__file__))
tune = sys.argv[1] if len(sys.argv) > 1 and sys.argv[1] != '-' else None
f = sys.argv[2] if len(sys.argv) > 2 else 'game_mobile.html'
n = int(sys.argv[3]) if len(sys.argv) > 3 else 12
lv = sys.argv[4] if len(sys.argv) > 4 else '1-26'
seeds = [7 + 12 * i + int(os.environ.get('SOFF','0')) for i in range(n)]
env = dict(os.environ)
if tune: env['TUNE'] = open(tune).read()
procs = []
for k in range(4):
    ss = seeds[k::4]
    if not ss: continue
    procs.append(subprocess.Popen(['node', D + '/trudnosc_bot.js', f, ','.join(map(str, ss)), lv], env=env, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True))
res = {}
for p in procs:
    o, e = p.communicate()
    if e.strip(): print(e.strip()[:500])
    res.update(json.loads(o))
levels = sorted({int(L) for s in res.values() for L in s})
MAPS = [(1, 1), (2, 6), (3, 11), (5, 17), (6, 22)]
SHAPE = [1, 1.25, 1.5, 1.75, 2.1]
MAPSTEP = 0.05
med = {}
for L in levels:
    hs = [res[s][str(L)]['h'] for s in res if str(L) in res[s]]
    hs2=sorted(hs); cut=len(hs2)//5; tm=hs2[cut:len(hs2)-cut] or hs2
    med[L] = (round(sum(tm)/len(tm),2), sum(1 for s in res if str(L) in res[s] and not res[s][str(L)]['ok']), hs)
H0 = float(os.environ['H0']) if os.environ.get('H0') else (med[1][0] if 1 in med else 7)
out = {'H0': H0, 'lv': {}}
for num, start in MAPS:
    row = []
    for j in range(5):
        L = start + j
        if L not in med: continue
        tgt = H0 * (1 + MAPSTEP * (num - 1)) * SHAPE[j]
        m, fails, hs = med[L]
        out['lv'][L] = [m, tgt]
        row.append(f"{L}: {m:g}/{tgt:.1f}" + (f" (nie skończył {fails})" if fails else ""))
    if row: print(f"mapa {num}: " + "  ".join(row))
json.dump(out, open(os.path.join(tempfile.gettempdir(), 'kebab_last_run.json'), 'w'))

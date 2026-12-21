#!/usr/bin/env python3
# Dopasowanie szybkości kotów (levelSpeed) przy stałej liczbie kotów (levelCats, nie maleje w obrębie mapy).
import json, subprocess, os, sys, tempfile
D=os.path.dirname(os.path.abspath(__file__))
rounds=int(sys.argv[1]); seeds=sys.argv[2]
# python3 narzedzia/dopasuj.py rundy losowania [poziomy]; tabele startowe: plik w KEBAB_TUNE (JSON z levelCats i levelSpeed)
tf=os.environ.get('KEBAB_TUNE', os.path.join(tempfile.gettempdir(),'kebab_tune.json')); tune=json.load(open(tf))
STARTS=[1,6,11,17,22]
env=dict(os.environ); env.setdefault('H0','5.86')      # H0 = serca bota na poziomie 1 (wzorzec); zmierzyć: trudnosc.py - game_mobile.html 96 1-1
for r in range(rounds):
    json.dump(tune,open(tf,'w'))
    o=subprocess.run(['python3',D+'/trudnosc.py',tf,'game_mobile.html',seeds,sys.argv[3] if len(sys.argv)>3 else '2-26'],capture_output=True,text=True,env=env).stdout
    print('runda',r,json.dumps(tune['levelSpeed'])); print(o.strip())
    if r==rounds-1: break
    lv=json.load(open(os.path.join(tempfile.gettempdir(),'kebab_last_run.json')))['lv']
    for m,st0 in enumerate(STARTS):
        for j in range(5):
            if (m==0 and j==0) or str(st0+j) not in lv: continue
            meas,tgt=lv[str(st0+j)]; meas=max(meas,0.5)
            k=min(1.12,max(0.89,(tgt/meas)**0.45))
            tune['levelSpeed'][m][j]=round(max(0.78,min(1.4,tune['levelSpeed'][m][j]*k)),3)
json.dump(tune,open(tf,'w'))

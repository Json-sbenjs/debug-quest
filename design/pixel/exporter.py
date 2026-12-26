"""Produit src/art/px. Usage : exporter.py <src/art/px> [clés…] ; sans clé, tout est refait (en parallèle)."""
import sys, os, json, importlib, fcntl
from concurrent.futures import ProcessPoolExecutor
MODS = [m for m in ('cpp', 'cpp2', *(f'cpp{i}' for i in range(3, 10)), 'c', *(f'c{i}' for i in range(2, 10)), 'rs', *(f'rs{i}' for i in range(2, 10)), 'py', *(f'py{i}' for i in range(2, 10)), 'js', *(f'js{i}' for i in range(2, 10)), 'commun') if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), f'sprites_{m}.py'))]
def un(a):
    try: return un_(a)
    except Exception as e: import traceback; print("ECHEC", a[1:], "".join(traceback.format_exc()[-420:]), flush=True); return f"{a[1].rstrip('23456789')}/{a[2]}", dict(n=1, fps=1)
def un_(a):
    s, mod, k = a; import planche; M = importlib.import_module('sprites_'+mod); g, fps, bas = M.G[k]; return planche.feuille(s, f'{mod.rstrip("23456789")}/{k}', g(), fps, bas, M.CADRE.get(k))
if __name__ == '__main__':
    s = sys.argv[1]; L = [(s, m, k) for m in MODS for k in importlib.import_module('sprites_'+m).G]; q = sys.argv[2:]
    if q: L = [a for a in L if f'{a[1].rstrip("23456789")}/{a[2]}' in q or a[1] in q]
    p = f'{s}/index.json'; os.makedirs(s, exist_ok=True)
    with ProcessPoolExecutor(min(8, os.cpu_count() or 2)) as ex: neuf = dict(ex.map(un, L))
    with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '.export.lock'), 'w') as v:  # verrou : deux exports en même temps ne s'écrasent plus
        fcntl.flock(v, fcntl.LOCK_EX); idx = json.load(open(p)) if q and os.path.exists(p) else {}; idx.update(neuf); json.dump(dict(sorted(idx.items())), open(p+'.tmp', 'w'), indent=0); os.replace(p+'.tmp', p)

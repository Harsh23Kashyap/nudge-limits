"""A fixed synthetic census of pointwise limits; no estimated causal effects."""
import argparse
import json
from pathlib import Path
import numpy as np

METHODS = ['unmodified', 'clipped', 'rescaled', 'zero']

def run(out):
    x = (np.arange(8192) + .5) * np.pi / 8192
    rows = []
    for s in [-4, -2, -1, 1, 2, 4]:
        base = -4*s/5*np.sin(x) - 2*s/5*np.sin(2*x)
        for ai in range(-16, 17):
            a = ai/2
            b = s-a
            if abs(b) > 8:
                continue
            g = a*np.cos(x)+b*np.cos(2*x)
            gp = -a*np.sin(x)-2*b*np.sin(2*x)
            for r in [.1, .25, .5, .75, 1.]:
                c = r*8*abs(s)/5
                dirs = [base, np.clip(base, -c*np.sin(x), c*np.sin(x)), r*base, np.zeros_like(x)]
                results = {}
                for name, d in zip(METHODS, dirs):
                    finite = []
                    for t in [.05,.1,.2,.4,.6,.8,1.]:
                        step = t/c
                        moved = x+step*d
                        delta = a*np.cos(moved)+b*np.cos(2*moved)-g
                        finite.append({'t':t,'epsilon':step,'gain':float(delta.mean()),'locally_harmed_fraction':float(np.mean(delta < -1e-9)), 'domain_violations':int(np.sum((moved < 0)|(moved > np.pi)))})
                    results[name] = {'derivative':float(np.mean(gp*d)), 'energy':float(np.mean(d*d)), 'speed_violations':int(np.sum(abs(d)>c*np.sin(x)+1e-9)), 'finite':finite}
                rows.append({'id':f'case-{len(rows):04d}', 'sum':s,'a':a,'b':b,'cap_ratio':r,'cap':c,'methods':results})
    out.mkdir(parents=True,exist_ok=True)
    (out/'records.json').write_text(json.dumps(rows,separators=(',',':'))+'\n')
    summary = {'base_populations':len(rows)//5,'response_cap_pairs':len(rows),'quadrature_points':8192,'harmful_derivatives':{m:sum(z['methods'][m]['derivative'] < -1e-9 for z in rows) for m in METHODS}, 'bounded_method_domain_violations':sum(f['domain_violations'] for z in rows for m in ['clipped','rescaled','zero'] for f in z['methods'][m]['finite']), 'finite_step_rows':len(rows)*4*7}
    (out/'summary.json').write_text(json.dumps(summary,indent=2)+'\n')
    print('Saved complete census; aggregate outcomes remain in output files.')

if __name__ == '__main__':
    p=argparse.ArgumentParser();p.add_argument('--out',type=Path,default=Path('results'));run(p.parse_args().out)

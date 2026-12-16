"""Independent closed-form and alternate-quadrature validation."""
import json
import math
from pathlib import Path
import numpy as np

root=Path(__file__).parent
rows=json.loads((root/'results/records.json').read_text())
expected={(s,a/2,s-a/2,r) for s in [-4,-2,-1,1,2,4] for a in range(-16,17) if abs(s-a/2)<=8 for r in [.1,.25,.5,.75,1.]}
assert len(rows)==len(expected)
assert {(z['sum'],z['a'],z['b'],z['cap_ratio']) for z in rows}==expected
errors={'closed_form_derivative':0.,'midpoint_derivative':0.,'trapezoid_derivative':0.,'finite_gain':0.}
for z in rows:
    s,a,b,r,c=(z[k] for k in ['sum','a','b','cap_ratio','cap'])
    cut=math.acos(2*r-1)
    i1=cut/2-math.sin(2*cut)/4
    i2=2*math.sin(cut)**3/3
    i3=cut/2-math.sin(4*cut)/8
    original=(4*s*a*i1/5+(8*s*b/5+2*s*a/5)*i2+4*s*b*i3/5)
    clipping=math.copysign(c,s)*(a*i1+2*b*i2)
    closed={'unmodified':2*s*s/5,'rescaled':r*2*s*s/5,'zero':0.,'clipped':2*s*s/5+(clipping-original)/math.pi}
    for kind,n in [('midpoint',16384),('trapezoid',32768)]:
        x=(np.arange(n)+.5)*math.pi/n if kind=='midpoint' else np.linspace(0,math.pi,n+1)
        avg=lambda v: float(np.mean(v)) if kind=='midpoint' else float(np.trapezoid(v,x)/math.pi)
        raw=-(4*s/5)*np.sin(x)-(2*s/5)*np.sin(2*x)
        clipped=np.sign(raw)*np.minimum(abs(raw),c*np.sin(x))
        gp=-a*np.sin(x)-2*b*np.sin(2*x)
        for method,d in [('unmodified',raw),('clipped',clipped),('rescaled',r*raw),('zero',np.zeros_like(x))]:
            saved=z['methods'][method]
            errors['closed_form_derivative']=max(errors['closed_form_derivative'],abs(saved['derivative']-closed[method]))
            errors[kind+'_derivative']=max(errors[kind+'_derivative'],abs(saved['derivative']-avg(gp*d)))
            if method!='unmodified':
                assert np.all(abs(d)<=c*np.sin(x)+1e-9)
            for f in saved['finite']:
                moved=x+f['epsilon']*d
                if method!='unmodified':
                    assert np.all((moved>=-1e-12)&(moved<=math.pi+1e-12))
                gain=avg(a*(np.cos(moved)-np.cos(x))+b*(np.cos(2*moved)-np.cos(2*x)))
                errors['finite_gain']=max(errors['finite_gain'],abs(gain-f['gain']))
for k,v in errors.items():
    assert v<1e-6,(k,v)
summary=json.loads((root/'results/summary.json').read_text())
for method in closed:
    assert summary['harmful_derivatives'][method]==sum(z['methods'][method]['derivative'] < -1e-9 for z in rows)
assert summary['bounded_method_domain_violations']==0
print(json.dumps({'pass':True,'pairs':len(rows),'maximum_absolute_errors':errors},indent=2))

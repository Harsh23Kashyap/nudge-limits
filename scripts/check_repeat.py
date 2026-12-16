from pathlib import Path
import json,math
r=Path(__file__).resolve().parents[1]
a=json.loads((r/'results/records.json').read_text());b=json.loads((r/'repeat/records.json').read_text())
maximum=0.;leaves=0
def compare(x,y):
 global maximum,leaves
 if isinstance(x,dict):
  assert x.keys()==y.keys()
  for k in x:compare(x[k],y[k])
 elif isinstance(x,list):
  assert len(x)==len(y)
  for u,v in zip(x,y):compare(u,v)
 elif isinstance(x,float):
  assert isinstance(y,float) and math.isfinite(y)
  maximum=max(maximum,abs(x-y));leaves+=1
  assert abs(x-y)<=1e-10,(x,y)
 else:assert x==y,(x,y)
compare(a,b)
assert (r/'results/summary.json').read_bytes()==(r/'repeat/summary.json').read_bytes()
(r/'CLOUD_REPRODUCTION.json').write_text(json.dumps({'pass':True,'cases':len(a),'float_leaves':leaves,'maximum_absolute_difference':maximum,'float_tolerance':1e-10,'other_leaves_exact':True},indent=2)+'\n')
print('Fresh repeat verified',len(a),'cases; max difference',maximum)

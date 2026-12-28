exec(open('scenery.py').read().split('# mortised timber crossing')[0])
dark=paint('Deep needles','235944');jade=paint('Spruce','398453');lime=paint('New growth','83b947')
def crown(p,r,h,c):
 vs=bmesh.ops.create_icosphere(bm,subdivisions=1,radius=1)['verts']
 for v in vs:
  v.co.x*=r*random.uniform(.85,1.14);v.co.y*=r;v.co.z*=h
 part(vs,p,c,random.random()*6,'Z')
for typ in ['cedar','oakwood']:
 fir=typ=='cedar'
 cone((0,0,2.63),.39,5.26,wood,.12,9)
 for i in range(8):
  a=i*pi/4
  beam((0,0,.59),(.83*cos(a),.83*sin(a),.05),.18,wood)
  beam((.325*cos(a),.325*sin(a),.12),(.22*cos(a+.14),.22*sin(a+.14),2.63),.068,oak)
  crown((.65*cos(a),.65*sin(a),.14),.3,.22,leaf)
 for i in range(29 if fir else 16):
  a=i*2.4;f=i/(29 if fir else 16)
  z=2.6+f*3.45 if fir else 3.15+f*2.31
  r=(1.36-f*1.04 if fir else 1.26-.48*f)*random.uniform(.75,1.14)
  x,y=r*cos(a),r*sin(a)
  beam((0,0,z-.44),(x,y,z),.108 if fir else .18,wood)
  c=[dark,jade,leaf,lime][min(3,int(f*3+random.random()))]
  if fir:
   cone((x,y,z+.26),.8-f*.36,1.32,c,.07,7,-.39*cos(a))
   cone((x*.61,y*.61,z+.46),.8-f*.26,1.37,c,.04,7)
  else:
   crown((x,y,z),1.24,.99,c)
   crown((x*1.34,y*1.34,z+.22),.63,.54,leaf if i%3 else lime)
 cone((0,0,6),.88,2,jade,.035,8) if fir else crown((0,0,5.5),1.4,1.13,lime)
 export(typ)

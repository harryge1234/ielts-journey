exec(open('scenery.py').read().split('# mortised timber crossing')[0])
rng=random.uniform
shale=paint('Shale','434552');deep=paint('Basalt','292d39');gray=paint('Granite','777880')
moss=paint('Moss','657737');gem=paint('Fluorite','64e8cf',0,.24,1.25)
def crag(x,y,z,w,d,h,c):
 vs=bmesh.ops.create_icosphere(bm,subdivisions=2,radius=1)['verts']
 for v in vs:v.co=Vector([u*rng(.9,1.1)*k for u,k in zip(v.co,(w,d,h))])
 part(vs,(x,y,z),c,rng(-.18,.18))
for side in [-1,1]:
 for j in range(8):
  y=-4.4+j*1.28
  for k in range(3):
   crag(side*(4.13-.26*k),y,.52+k*1.56,1.28,1.54,1.63,random.choice([shale,gray,rock]) if j<4 else deep)
  crag(side*4.89,y,1,1.26,1.54,rng(1.2,2.86),gray)
  if j<5:crag(side*4.93,y,2.49,1.11,1.05,.55,moss)
 for j in range(22):
  x=side*rng(2.6,5.1);y=rng(-5.7,-4.2)
  crag(x,y,.12,.44,.46,rng(.21,.61),shale)
  if j%3==0:cone((x,y,.47),.12,rng(.65,1.31),gem,.012,5,side*.26)
 for j in range(10):
  x=side*rng(2.21,3.94);y=rng(-5.32,-4.8)
  cone((x,y,4.4),.018,rng(.8,2.82),moss,.12,5)
 for i in range(5):crag(side*1.9,4.41,.5+i,2.52,1.04,1.38,deep)
for j in range(7):
 for i in range(-2,3):
  x=i*1.62;y=j*1.41-4.05
  crag(x,y,5.9-.24*abs(i),1.96,1.72,1.54,shale if j else gray)
  crag(x,y,6.2,1.9,1.7,rng(1,3.1)-abs(i)*.4,gray if j%2 else rock)
  if j%2==0:crag(x,y,7.27-.37*abs(i),1.77,1.33,.69,moss)
  cone((x+rng(-.42,.42),y,4.31),.028,rng(1.22,2.32),deep,.42,6)
for i in range(28):
 x=rng(-2.5,2.5);y=rng(2.45,3.52)
 cone((x,y,.54),.21,rng(.8,2.17),gem,.018,5,rng(-.36,.36))
export('echo-grotto')

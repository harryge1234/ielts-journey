# Run from the project root in Blender
exec(open('scenery.py').read().split('# mortised timber crossing')[0])
for i,(w,h) in enumerate([(1.5,.24),(1.26,.2),(.99,.22)]):
 box((0,0,[.12,.33,.53][i]),(w,w,h),[rock,stone,rock][i],.055)
box((0,0,1.26),(.82,.82,1.32),stone,.075)
for i in [-1,1]:
 box((0,i*.413,1.25),(.55,.06,.98),teal,.026)
 box((i*.413,0,1.25),(.06,.55,.98),teal,.026)
 for j in [-1,1]:
  box((j*.35,i*.41,1.26),(.048,.056,1.22),brass)
 for z in [.94,1.23,1.52]:box((i*.46,0,z),(.06,.17,.17),brass,.01,pi/4,'X')
star(0,-.51,1.29,.29)
for z,w,c in [(1.94,1.04,rock),(2.07,.92,brass),(2.18,.76,wood)]:box((0,0,z),(w,w,.13),c,.028)
lamp(0,0,2.56)
for i in range(10):
 a=i*2.4;x=.81*cos(a);y=.81*sin(a);h=.12+random.random()*.26
 cone((x,y,h/2),.27,h,rock,.16,6)
 cone((x,y,h),.2,.08,leaf,.12,6)
export('border-lamp')
# Broken aqueduct bay; piers spaced at 10 m.
for k in [-1,1]:
 for i in range(6):box((5*k,0,1+i*2),(1.53,2.12,1.98),rock if i%3 else stone,.09)
 for z in [.5,10.9,12]:box((5*k,0,z),(2.14,2.64,.54),stone,.07)
for j in range(-8,9):
 a=j*pi/17
 box((5*sin(a),0,12+5*cos(a)),(.98,2.24,1.64),stone if j%3 else rock,.052,a)
for i in range(11):
 x=i-5;h=17.6-(12+math.sqrt(max(0,25-x*x)))
 box((x,0,17.6-h/2),(1,2,h),rock,.02)
box((0,0,17.95),(11.6,2.9,.7),stone,.06)
for i in range(-5,6,2):box((i,0,18.7),(1.2,2.6,.86),rock,.04)
export('high-pass')

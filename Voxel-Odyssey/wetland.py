# blender -b -t 4 -P wetland.py
exec(open('scenery.py').read().split('# mortised timber crossing')[0])
from mathutils import Quaternion
rng=random.uniform
slate=paint('River granite','827c70');moss=paint('Velvet moss','79952e');lime=paint('Lichen','b6ca52')
forest=paint('Shadow leaf','31673a');pad=paint('Lotus jade','6f9f49',0,.34);blush=paint('Blush','ffa597');ivory=paint('Petal','fff6dc')
def blob(p,d,c,sub=1):
 vs=bmesh.ops.create_icosphere(bm,subdivisions=sub,radius=1)['verts']
 for v in vs:v.co=Vector([u*w for u,w in zip(v.co,d)])*rng(.975,1.025)
 part(vs,p,c,0,'Z')
 for v in vs:
  for f in v.link_faces:f.smooth=True
def rod(a,b,r,c,end=None):
 v=Vector(b)-Vector(a)
 vs=bmesh.ops.create_cone(bm,cap_ends=True,segments=8,radius1=r,radius2=end if end!=None else r,depth=v.length)['verts']
 for u in vs:u.co=v.to_track_quat('Z','Y')@u.co
 part(vs,(Vector(a)+Vector(b))/2,c)
def blade(p,a,length,width,rise,bend,c):
 prev=None
 for j in range(6):
  t=j/5;w=width*(.026+sin(t*pi)**.8)
  row=[]
  for side in [-1,0,1]:
   x=t*length;y=w*side
   row.append(bm.verts.new(Vector(p)+Vector((x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),t*rise+sin(t*pi)*bend+w*.26*abs(side)))))
  if prev:
   for k in range(2):
    f=bm.faces.new([prev[k],row[k],row[k+1],prev[k+1]]);f.material_index=c;f.smooth=True
  prev=row
def tuft(x,y,z,size,n):
 for j in range(n):
  blade((x,y,z),j*2.4,rng(.23,.78)*size,rng(.04,.115)*size,rng(.18,.74)*size,.23*size,random.choice([forest,pad,leaf]))
for m in mats:m.use_backface_culling=False
for j in range(3):
 x,y,r=[(0,0,.78),(.79,.18,.46),(-.62,-.33,.35)][j]
 blob((x,y,.05),(r,r*.81,r*.77),slate,3)
 blob((x,y,r*.425),(r*.95,r*.77,r*.46),moss,3)
 for i in range(62):
  a=i*2.4;u=rng(.2,.92);s=r*rng(.04,.124)
  blob((x+cos(a)*u*r,y+sin(a)*u*r*.79,r*(.345+.51*math.sqrt(1-u*u))),(s,s,s*.87),lime if i%7==0 else moss)
tuft(-.4,.45,.13,.94,11)
rockbed=export('moss-hollow')
for i in range(8):
 a=i*2.4;l=rng(.54,.94);h=rng(.21,.78)
 prev=(0,0,0)
 for j in range(1,9):
  t=j/8;p=(l*t*cos(a),l*t*sin(a),h*t+.24*sin(pi*t))
  rod(prev,p,.014,leaf);prev=p
  if j<2:continue
  for k in [-1,1]:blade(p,a+k*1.04,.24*(1-t*.74),.047*(1.3-t*.67),.046,.038,leaf if j<6 else mint)
tuft(0,0,0,.84,10)
fern=export('bracken')
for x,y,r in [(0,0,.43),(.48,.19,.27),(-.39,.36,.22)]:
 cone((x,y,.014),r,.022,pad,n=24)
 for j in range(10):
  a=j*pi/5;rod((x,y,.028),(x+cos(a)*r*.92,y+sin(a)*r*.92,.028),.006,mint,.001)
for i in range(3):
 for j in range(9-i*2):
  blade((0,0,.047),j*2*pi/(9-i*2)+i*.48,.31-.092*i,.081-i*.013,.095+i*.076,-.022,[blush,ivory,cream][i])
blob((0,0,.148),(.087,.087,.087),light,2)
lotus=export('lotus')
rod((-1.5,0,.2),(1.5,0,.46),.31,wood,.22)
for i in range(12):
 a=i*pi/6
 rod((-1.47,.296*cos(a),.2+.296*sin(a)),(1.49,.211*cos(a),.46+.211*sin(a)),.027,oak if i%4==0 else wood,.018)
for k in [-1,1]:
 for j in range(4):
  x=k*(1.5+j*.004);z=.33+k*.13
  rod((x,0,z),(x+.004*k,0,z),(.196-.041*j)*(1.32 if k<0 else 1),pine if j%2==0 else oak)
for i in range(18):blob((rng(-1.34,.9),rng(-.1,.14),.59),(.23,.17,.104),moss)
rod((.5,0,.39),(.95,.14,1.04),.112,wood,.04)
for j in range(8):blade((.95,.14,1.04),j*2.4,.29,.087,rng(-.12,.27),.067,leaf if j%2 else mint)
log=export('driftwood')
for o in [rockbed,fern,lotus,log]:o.hide_render=True
def plant(o,x,y,z,s,a):
 b=o.copy();scene.collection.objects.link(b);b.hide_render=False;b.location=(x,y,z);b.scale=(s,s,s);b.rotation_euler.z=a
water=paint('Pool','519988',.19,.16)
box((0,0,-.065),(60,50,.2),water,0)
for k in [-1,1]:
 for i in range(19):
  x=i-9;y=k*(3.4+.44*sin(x*1.26))
  blob((x,y+k*.99,-.1),(2,1.45,.48),moss,2)
  plant(rockbed,x,y,0,rng(.54,1.16),i)
  plant(fern,x,y+.43*k,.21,rng(.91,1.8),i)
  if i%3==0:plant(lotus,x,y*.58,.05,.94,i)
  if k>0:
   rod((x+rng(-.45,.45),6,0),(x+rng(-1.5,1.5),6,8),.32,wood,.16)
   for j in range(3):blob((x,6,rng(1.9,4.8)),(2,2,1.58),[forest,moss,leaf][j],2)
plant(log,-1,2.74,-.015,1.16,-.39);plant(rockbed,1.41,.57,0,.82,1)
plant(lotus,-.57,-.47,.05,1.12,.6)
for i in range(200):
 x=rng(-5,5);y=rng(-2,2)
 box((x,y,.037),(rng(.04,.36),.009,.002),cream,0)
export('wetland-study-base')
os.remove('dist/assets/valley/wetland-study-base.glb')
world=bpy.data.worlds.new('Mist');scene.world=world;world.color=(.57,.76,.87)
bpy.ops.object.light_add(type='SUN',location=(0,0,9));sun=bpy.context.object;sun.data.energy=4.6;sun.data.angle=.14;sun.data.color=(1,.86,.62);sun.rotation_euler=(.5,-.52,-.37)
bpy.ops.object.camera_add(location=(2,-6,2.72));cam=bpy.context.object;scene.camera=cam;cam.data.lens=35;cam.rotation_euler=(Vector((0,1.4,.5))-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.dof.use_dof=True;cam.data.dof.focus_distance=7.7;cam.data.dof.aperture_fstop=.27
scene.render.engine='CYCLES';scene.cycles.samples=36;scene.cycles.use_denoising=False
scene.render.resolution_x=1080;scene.render.resolution_y=510;scene.render.resolution_percentage=100;scene.render.filepath=os.path.abspath('dist/assets/valley/wetland.png')
bpy.ops.render.render(write_still=True)

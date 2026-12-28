# blender -b -t 4 -P scenery.py
import bpy,bmesh,math,os,random
from mathutils import Vector,Matrix
from math import pi,sin,cos
bpy.ops.wm.read_factory_settings(use_empty=True)
random.seed(22)
scene=bpy.context.scene
mats=[]
def paint(name,h,metal=0,rough=.6,emit=0):
 m=bpy.data.materials.new(name);m.use_nodes=True
 n=m.node_tree.nodes.get('Principled BSDF')
 col=[(int(h[i:i+2],16)/255)**2.2 for i in (0,2,4)]+[1]
 n.inputs['Base Color'].default_value=col;n.inputs['Roughness'].default_value=rough;n.inputs['Metallic'].default_value=metal
 if emit:n.inputs['Emission Color'].default_value=col;n.inputs['Emission Strength'].default_value=emit
 mats.append(m);return len(mats)-1
wood=paint('Walnut','70402d');oak=paint('Honey oak','b76e3e');pine=paint('Larch','d09051')
brass=paint('Hammered brass','efb85e',.48,.31);iron=paint('Blue iron','364253',.34,.32)
teal=paint('Petrol enamel','18716e',.12,.42);green=paint('Canvas','478e80')
light=paint('Honey glass','ffb843',0,.25,2.6);cream=paint('Linen','ffdfac')
rock=paint('Slate','53637a');stone=paint('Limestone','b3adb1');red=paint('Ochre','b64a3d')
leaf=paint('Fern','609947');mint=paint('Sage','9fc854');pink=paint('Foxglove','ee7594')
bm=bmesh.new()
def part(vs,p,c,angle=0,axis='Y',bevel=0):
 rot=Matrix.Rotation(angle,3,axis)
 faces=set()
 for v in vs:
  v.co=rot@v.co+Vector(p);faces.update(v.link_faces)
 for f in faces:f.material_index=c
 if bevel:bmesh.ops.bevel(bm,geom=list(vs)+list({e for v in vs for e in v.link_edges}),offset=bevel,segments=1,affect='EDGES',material=c)
def box(p,d,c,b=.018,a=0,axis='Y'):
 vs=bmesh.ops.create_cube(bm,size=1)['verts']
 for v in vs:v.co=Vector([u*w for u,w in zip(v.co,d)])
 part(vs,p,c,a,axis,min(b,min(d)*.32))
def cone(p,r,h,c,r2=None,n=8,a=0,axis='Y'):
 part(bmesh.ops.create_cone(bm,cap_ends=True,cap_tris=False,segments=n,radius1=r,radius2=r if r2 is None else r2,depth=h)['verts'],p,c,a,axis)
def beam(p,q,w,c):
 v=Vector(q)-Vector(p);vs=bmesh.ops.create_cube(bm,size=1)['verts']
 for u in vs:u.co=v.to_track_quat('Z','Y')@Vector((u.co.x*w,u.co.y*w,u.co.z*v.length))
 part(vs,(Vector(p)+Vector(q))/2,c)
def star(x,y,z,r):
 for i in range(5):
  a=i*2*pi/5
  cone((x+.37*r*sin(a),y,z+.37*r*cos(a)),.34*r,1.21*r,brass,0,4,a)
 cone((x,y-.04,z),.32*r,.13,light,.17*r,8,pi/2,'X')
def lamp(x,y,z):
 for h,r in [(-.31,.26),(-.24,.31),(.24,.31)]:cone((x,y,z+h),r,.075,brass if h==-.31 else iron)
 cone((x,y,z),.225,.47,light,.25)
 for i in range(4):
  a=pi*.25+i*pi/2
  cone((x+.245*cos(a),y+.245*sin(a),z),.026,.51,brass,n=5)
 cone((x,y,z+.37),.375,.24,teal,.09);cone((x,y,z+.54),.075,.16,brass,.02)
def export(name):
 global bm
 mesh=bpy.data.meshes.new(name);bm.normal_update();bm.to_mesh(mesh);bm.free();bm=bmesh.new()
 obj=bpy.data.objects.new(name,mesh);scene.collection.objects.link(obj)
 for m in mats:mesh.materials.append(m)
 bpy.ops.object.select_all(action='DESELECT');obj.select_set(True);bpy.context.view_layer.objects.active=obj
 bpy.ops.export_scene.gltf(filepath=os.path.abspath('dist/assets/valley/'+name+'.glb'),use_selection=True,export_materials='EXPORT',export_format='GLB',export_yup=True)
 print(name,len(mesh.polygons),'faces');return obj
# mortised timber crossing
for j in range(24):
 y=-5.5+(j+.5)*10/24
 box((0,y,.115),(4.84,.411,.17),[oak,pine,oak][j%3],.026)
 for k in [-1,1]:
  cone((2.11*k,y,.204),.048,.017,iron,n=6)
  box((random.uniform(-1.45,1.45),y+random.uniform(-.14,.14),.202),(random.uniform(.3,1.2),.014,.006),wood,0)
for k in [-1,1]:
 x=k*2.5
 for h in [.52,1.25]:box((x,0,h),(.19,10,.17),oak,.032)
 for j in range(5):
  y=(j-2)*2.4;end=j in (0,4)
  box((x,y,.96 if end else .72),(.34,.34,1.92 if end else 1.44),wood,.034)
  for z in [.33,1.19,1.4]:box((x,y,z),(.39,.39,.094),iron)
  box((x,y,1.5),(.4,.4,.092),brass)
  if end:lamp(x,y,2.26)
  if j<4:
   for s in [0,1]:beam((x,y+.1,.61+s*.53),(x,y+2.3,1.14-s*.53),.081,pine)
   box((x,y+1.2,.88),(.17,.25,.25),brass,.025,pi/4,'X')
bridge=export('crossing')
# arched portal, radial voussoirs and gilded fan
for k in [-1,1]:
 x=2.08*k
 for i in range(7):box((x,-.12,.59+i*.47),(.81,.52,.46),stone if i%3 else rock,.046)
 for z in [.5,3.48,3.74]:box((x,-.13,z),(1,.66,.2),rock if z!=3.48 else brass,.04)
 for i in range(5):box((x,-.41,1.18+.41*i),(.105,.07,.29),brass,.014)
 box((2.55*k,-.45,2.5),(.21,.96,.16),iron);lamp(2.55*k,-.83,2.98)
for i in range(17):
 a=(i-8)*pi/17
 box((2.12*sin(a),-.19,3.69+2.12*cos(a)),(.455,.65,.73),rock if i%4==0 else stone,.033,a)
 box((1.74*sin(a),-.535,3.69+1.74*cos(a)),(.323,.09,.105),brass,.014,a)
cone((0,-.4,4.61),.81,.31,iron,n=16,a=pi/2,axis='X')
cone((0,-.56,4.61),.69,.06,teal,n=16,a=pi/2,axis='X')
star(0,-.69,4.61,.62)
portal=export('star-arch')
# field shelter
for k in [-1,1]:
 for j in range(7):
  box((k*.87,-1.35+.45*j,1.4),(.14,.46,3.14),green if j%3 else teal,.024,-k*.59)
 for y in [-1.55,1.55]:
  beam((0,y,2.8),(1.76*k,y,.04),.13,oak)
  beam((0,y,2.6),(1.62*k,y,.08),.045,cream)
 box((1.65*k,0,.19),(.15,3.32,.29),wood)
 for j in range(4):
  box((k*(1.33-j*.24),-1.44,.38+j*.38),(.43,.13,.57),cream,.03,-k*.46)
 if k==1:
  for i in range(7):
   x=(i-3)*.46
   box((x,1.48,(2.57-abs(x)*1.48)/2),(.47,.12,2.57-abs(x)*1.48),teal,0)
box((0,0,2.76),(.18,3.73,.19),wood)
beam((0,-1.84,2.76),(0,-1.84,2.45),.035,iron);lamp(0,-1.84,2.05)
for j in range(3):
 box((0,-.61+j*.46,.051),(1.69,.46,.092),red)
 for k in [-1,1]:box((k*.69,-.61+j*.46,.101),(.08,.46,.023),cream)
for j in range(3):
 cone((-.82+j*.53,.91,.23),.217,.93,red if j==2 else oak,n=10,a=pi/2,axis='X')
 for y in [.65,1.19]:cone((-.82+j*.53,y,.23),.225,.084,cream,n=10,a=pi/2,axis='X')
tent=export('ranger-lodge')
for i in range(4):
 x,y=random.uniform(-.46,.46),random.uniform(-.32,.32)
 cone((x,y,.105),.33,.27,rock,.226,7);cone((x,y,.248),.25,.096,leaf,.18,7)
for i in range(22):
 a=i*2.4;x=.53*cos(a);y=.39*sin(a);h=random.uniform(.25,.69)
 beam((x*.6,y*.6,0),(x,y,h),.037,leaf)
 for k in [-1,1]:box((x+k*.07,y,h*.62),(.075,.061,.23),mint if i%3 else leaf,0,k*.75)
 if i%3:continue
 for j in range(5):
  f=j*2*pi/5
  box((x+.079*cos(f),y+.079*sin(f),h),(.128,.083,.068),cream if i%2 else pink,.022,f,'Z')
 cone((x,y,h+.043),.058,.05,light,n=6)
plants=export('wildbank')
# Studio inspection
for o,loc in [(bridge,(-4,0,0)),(portal,(2,2,0)),(tent,(3,-2,0)),(plants,(2,-4.6,0))]:o.location=loc
world=bpy.data.worlds.new('Soft sky');scene.world=world;world.color=(.54,.68,.78)
bpy.ops.object.light_add(type='SUN',location=(0,0,8));sun=bpy.context.object;sun.data.energy=3;sun.rotation_euler=(.52,-.44,-.44)
bpy.ops.object.camera_add(location=(8,-19,12));cam=bpy.context.object;scene.camera=cam;cam.data.type='ORTHO';cam.data.ortho_scale=15.6;cam.rotation_euler=(Vector((-.55,-.6,1.3))-cam.location).to_track_quat('-Z','Y').to_euler()
scene.render.engine='CYCLES';scene.cycles.samples=12;scene.cycles.use_denoising=False
scene.render.resolution_x=840;scene.render.resolution_y=660;scene.render.resolution_percentage=100;scene.render.filepath='/tmp/studio.png'
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath("valley.blend"),compress=True)
bpy.ops.render.render(write_still=True)

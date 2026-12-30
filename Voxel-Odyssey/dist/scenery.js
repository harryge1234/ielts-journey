import * as T from './three.module.js';

// Decorative only: geometry never enters the collision or camera-occluder lists.
export function createScenery({world,spec,level=0,hero,scene}) {
 const root=new T.Group();root.name='biome-scenery';world.add(root);
 const biome=spec.biome,wet=['forest','marsh','coast'].includes(biome),dry=['desert','volcanic'].includes(biome),snow=biome==='snow',palace=biome==='palace';
 let seed=(spec.layoutSeed||1420)^((level+1)*1777);const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const resources=new Set(),keep=o=>(resources.add(o),o),box=keep(new T.BoxGeometry()),gem=keep(new T.OctahedronGeometry(1,0));
 const batches=new Map(),dummy=new T.Object3D(),color=new T.Color(),lights=[];
 const colors={forest:['#315c43','#66945a','#acb673'],marsh:['#304e49','#64856a','#8da46e'],coast:['#597866','#8fa569','#c5bf89'],night:['#394d69','#697f99','#aba9cb'],snow:['#718e91','#b4d0d5','#edf4ee'],desert:['#8f7548','#b89d65','#dbbd86'],volcanic:['#554750','#81645d','#b08a71'],palace:['#315b4c','#66846a','#a5a977']}[biome]||['#44664c','#7c986b','#b6be80'];
 function add(x,y,z,w,h,d,c,angle=0,type='stone',tilt=0){
  if(!batches.has(type))batches.set(type,[]);
  batches.get(type).push([x,y,z,w,h,d,c,angle,tilt]);
 }
 const blocked=(x,z)=>(spec.reserved||[]).some(([a,b,r])=>Math.hypot(x-a,z-b)<r+1)||(spec.hills||[]).some(([a,b])=>Math.hypot(x-a,z-b)<11)||Math.abs(z+8)<5.2||Math.abs(x-12)<2.7||Math.abs(z-30)<2.1;
 // Multi-leaf understory islands, with a readable bare route between them.
 for(let i=0;i<(palace?22:135);i++){
  const x=palace?(i%2?1:-1)*(26+rand()*24):rand()*128-64,z=palace?-54+rand()*12:rand()*128-64;
  if(!palace&&blocked(x,z))continue;
  const size=.5+rand()*.7;
  for(let j=0;j<5;j++){
   const a=j*Math.PI*.4+rand()*.3,l=(.45+rand()*.4)*size;
   if(dry||snow){add(x+Math.cos(a)*l,.07,z+Math.sin(a)*l,l,.10+rand()*.12,l*.55,colors[j%3],a);continue;}
   // Paired fronds form low fern silhouettes rather than isolated grass cubes.
   for(let k=0;k<3;k++){
    const r=(k+1)*.18*size,h=(.16+(2-k)*.12)*size;
    add(x+Math.cos(a)*r,h,z+Math.sin(a)*r,.10*size,.055*size,.42*size,colors[(j+k)%3],-a,'leaf',.28);
   }
  }
  if(!dry&&!snow&&i%5===0){
   for(let j=0;j<3;j++){
    const u=x+rand()*.6,v=z+rand()*.6,h=.18+rand()*.13;
    add(u,h/2,v,.055,h,.055,'#c6b68c');
    add(u,h,v,.22,.09,.21,biome==='night'?'#a5c9e5':biome==='marsh'?'#b8c88e':'#dba781',0,'glow');
   }
  }
 }
 // Dress existing grotto walls; preserve the full central entrance and ceiling clearance.
 for(const [x,z] of spec.caves||[]){
  for(const side of [-1,1])for(let j=0;j<8;j++){
   const y=.45+j*.49;
   add(x+side*3.04,y,z+.1,.10,.11,6.8,colors[j%3],0);
   add(x+side*(3.45+rand()*.5),.22,z+4.3+rand()*.8,.6+rand()*.5,.3+rand()*.5,.55,spec.stone,rand()*2);
  }
  for(let j=0;j<12;j++){
   const side=j%2?1:-1,u=x+side*(2.8+rand()*.35),v=z-2.8+rand()*5.4,h=.25+rand()*.55;
   add(u,h/2,v,.16,h,.18,spec.crystal,rand()*3,'crystal',.1);
   if(!dry&&!snow)add(x+side*(3.25+rand()*.7),3.65+rand()*.6,z+4.65,.15,.7+rand()*.7,.18,colors[j%3],0,'leaf',.1);
  }
  const light=new T.PointLight(spec.crystal,5,8,2);light.position.set(x,1.5,z-1.7);root.add(light);lights.push(light);
  // Mineral seams catch the lantern light along the back wall.
  for(let j=0;j<7;j++)add(x-2.7+j*.85,1.1+Math.sin(j)*.26,z-3.77,.45,.035,.035,spec.crystal,.24,'glow');
 }
 for(const [type,list] of batches){
  const emissive=['crystal','glow'].includes(type);
  const mat=keep(new T.MeshStandardMaterial({roughness:type==='crystal'?.32:.94,metalness:type==='crystal'?.14:0,vertexColors:false,emissive:emissive?'#ffffff':'#000000',emissiveIntensity:type==='crystal'?.13:type==='glow'?.07:0}));
  const mesh=new T.InstancedMesh(type==='crystal'?gem:box,mat,list.length);mesh.name='scenery-'+type;
  list.forEach(([x,y,z,w,h,d,c,a,t],i)=>{dummy.position.set(x,y,z);dummy.rotation.set(t,a,0);dummy.scale.set(w,h,d);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);color.set(c);mesh.setColorAt(i,color);});
  mesh.receiveShadow=true;mesh.castShadow=type==='crystal';mesh.computeBoundingSphere();root.add(mesh);
 }
 // A small player-centered weather volume keeps density consistent without covering the map in particles.
 const rain=biome==='marsh',count=rain?240:snow?220:dry?140:palace?32:75;
 const positions=new Float32Array(count*(rain?6:3)),origins=[];
 for(let i=0;i<count;i++)origins.push([rand()*38-19,rand()*15,rand()*38-19,rand()*6.28,.6+rand()*.8]);
 const pg=keep(new T.BufferGeometry());pg.setAttribute('position',new T.BufferAttribute(positions,3));
 const pm=keep(rain?new T.LineBasicMaterial({color:'#b6d3dc',transparent:true,opacity:.24,depthWrite:false}):new T.PointsMaterial({color:snow?'#f1f9ff':biome==='volcanic'?'#eab697':biome==='desert'?'#e8ca98':palace?'#f6dba8':'#dbedb0',size:snow?.075:palace?.055:dry?.042:.035,transparent:true,opacity:snow?.76:.47,depthWrite:false,sizeAttenuation:true}));
 const weather=rain?new T.LineSegments(pg,pm):new T.Points(pg,pm);weather.name='local-'+biome+'-weather';weather.frustumCulled=false;root.add(weather);
 // Soft broken cloud shadows: just a few transparent horizontal patches, no extra shadow maps.
 if(!['night','volcanic','palace'].includes(biome)){
  const shade=keep(new T.MeshBasicMaterial({color:'#293c49',transparent:true,opacity:.035,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));
  const plane=keep(new T.CircleGeometry(1,8));
  for(let i=0;i<8;i++){
   const x=rand()*118-59,z=rand()*118-59;if(blocked(x,z))continue;
   const m=new T.Mesh(plane,shade);m.rotation.x=-Math.PI/2;m.position.set(x,.032,z);m.scale.set(4+rand()*6,2+rand()*4,1);root.add(m);
  }
 }
 let disposed=false;
 function update(dt,time){
  if(disposed)return;
  const p=hero?.position||hero?.p?.position;if(!p)return;
  let sheltered=false;
  for(const [x,z] of spec.caves||[])if(Math.abs(p.x-x)<3&&p.z>z-3.7&&p.z<z+4.5)sheltered=true;
  weather.position.set(p.x,0,p.z);weather.visible=!sheltered;
  for(let i=0;i<count;i++){
   const [x,y,z,phase,speed]=origins[i],fall=rain?11:snow?.8:biome==='volcanic'?-.45:dry?.17:.08;
   const u=((x+time*(dry?.9:.16)+19)%38+38)%38-19,v=((y-time*fall*speed)%15+15)%15;
   const w=z+Math.sin(time*.23+phase)*(snow?.6:.2),k=i*(rain?6:3);
   positions[k]=u;positions[k+1]=v;positions[k+2]=w;
   if(rain){positions[k+3]=u-.10;positions[k+4]=v+.52;positions[k+5]=w;}
  }
  pg.attributes.position.needsUpdate=true;
  for(let i=0;i<lights.length;i++){const light=lights[i];light.visible=light.position.distanceToSquared(p)<625;light.intensity=5+Math.sin(time*1.6+i)*.45;}
 }
 update(0,0);
 return {update,dispose(){if(disposed)return;disposed=true;root.removeFromParent();root.traverse(o=>{if(o.isInstancedMesh)o.dispose();});for(const resource of resources)resource.dispose();root.clear();}};
}

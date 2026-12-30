// Shared pixel-scale surface maps retain the voxel silhouette without flat plastic shading.
export class SurfacePalette{
 constructor(T){this.T=T;this.grain=this.texture('grain');this.stone=this.texture('stone');this.wood=this.texture('wood');}
 texture(kind){const T=this.T,size=32,data=new Uint8Array(size*size*4);let seed=81;for(let y=0;y<size;y++)for(let x=0;x<size;x++){seed=(seed*1664525+1013904223)>>>0;let v=218+(seed/4294967296-.5)*32;if(kind==='wood')v-=Math.sin(x*.9+Math.sin(y*.18))*17+(x%16===0?36:0);if(kind==='stone')v-=(y===0||x===(y<16?0:16)?28:0);const i=(y*size+x)*4;data[i]=data[i+1]=data[i+2]=Math.max(0,Math.min(255,v));data[i+3]=255;}const texture=new T.DataTexture(data,size,size);texture.colorSpace=T.SRGBColorSpace;texture.magFilter=T.NearestFilter;texture.minFilter=T.LinearMipmapLinearFilter;texture.generateMipmaps=true;texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.needsUpdate=true;return texture;}
 make(c){const T=this.T,metal=['#f4cc64','#e9b84e','#d8ba72','#e0be67','#d7e7e7','#93a8b1','#c2a86c','#bbae78'].includes(c),wood=['#675441','#70553c','#ae8c57','#836443','#aa8350','#937347','#86714a','#a58b58','#6a4d35','#88653d'].includes(c);const stone=['#83948b','#b88a63','#8c9faf','#647f77','#8b7177','#677b99','#829da9','#c9c4a3'].includes(c);return new T.MeshStandardMaterial({color:c,roughness:metal?.28:wood?.78:.86,metalness:metal?.58:0,map:metal?null:wood?this.wood:stone?this.stone:this.grain,bumpMap:metal?null:wood?this.wood:stone?this.stone:this.grain,bumpScale:wood?.055:.025});}
}
export function decorateWorld(T,world,s,palette,hero,npc,enemies,items,gate,goal){let seed=(s.layoutSeed||1420)^9321;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 // One instanced draw for low foliage, pebble clusters or snow chips (skipped in imperial palace courtyards).
 const positions=[];if(s.biome!=='palace')for(let i=0;i<1700;i++){const x=random()*132-66,z=random()*132-66;if(Math.abs(z+8)<6||s.reserved.some(([a,b,r])=>Math.hypot(x-a,z-b)<r))continue;positions.push([x,z,random()]);}
 const foliage=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({roughness:1}),positions.length),tmp=new T.Object3D();positions.forEach(([x,z,r],i)=>{const height=s.biome==='desert'||s.biome==='snow'?.08+r*.13:.18+r*.3;tmp.position.set(x,height/2,z);tmp.scale.set(.08+r*.12,height,.08+r*.1);tmp.rotation.y=r*7;tmp.updateMatrix();foliage.setMatrixAt(i,tmp.matrix);const color=new T.Color(s.biome==='snow'?'#e0edf1':s.biome==='desert'?'#c1a47c':s.biome==='volcanic'?'#8e6752':r>.94?'#dedda6':'#6b9256');color.offsetHSL(0,0,(r-.5)*.12);foliage.setColorAt(i,color);});foliage.receiveShadow=true;world.add(foliage);
 let water=null;if(['forest','marsh','coast'].includes(s.biome)){water=new T.Mesh(new T.PlaneGeometry(140,7),new T.MeshPhysicalMaterial({color:'#71b7b5',roughness:.24,metalness:.2,transparent:true,opacity:.3,depthWrite:false,clearcoat:1}));water.rotation.x=-Math.PI/2;water.position.set(0,.049,-8);world.add(water);}
 const isPalace=s.biome==='palace',particleCount=110,pdata=new Float32Array(particleCount*3),origins=[];for(let i=0;i<particleCount;i++){const x=random()*(isPalace?310:132)-(isPalace?155:66),z=random()*(isPalace?410:132)-(isPalace?205:66),y=.7+random()*9;origins.push([x,y,z,random()*6.28]);pdata.set([x,y,z],i*3);}const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pdata,3));const pm=new T.PointsMaterial({color:s.biome==='snow'?'#f2fbff':s.biome==='volcanic'?'#ffb577':isPalace?'#ffe9a8':'#e6e7ae',size:s.biome==='snow'?.075:isPalace?.09:.045,transparent:true,opacity:isPalace?.5:.65,depthWrite:false});const particles=new T.Points(pg,pm);world.add(particles);
 const glowLight=new T.PointLight(s.crystal,0,25,2);glowLight.position.set(goal.x,goal.y+1.7,goal.z);world.add(glowLight);const entranceLight=new T.PointLight('#ffc982',8,10,2);entranceLight.position.set(gate.x,3,gate.z-1);world.add(entranceLight);
 // Grounded soft contact shadows, independent of the distant sun's shadow map.
 const size=32,data=new Uint8Array(size*size*4);for(let y=0;y<size;y++)for(let x=0;x<size;x++){const r=Math.hypot((x-15.5)/16,(y-15.5)/16),i=(y*size+x)*4;data[i+3]=Math.round(Math.max(0,1-r)**2*115);}const shadowTexture=new T.DataTexture(data,size,size);shadowTexture.needsUpdate=true;const sm=new T.MeshBasicMaterial({map:shadowTexture,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});const shadows=[hero,npc,...enemies].map(actor=>{const mesh=new T.Mesh(new T.PlaneGeometry(isPalace?1.5:2.2,isPalace?1.5:2.2),sm);mesh.rotation.x=-Math.PI/2;world.add(mesh);return{actor,mesh};});
 // Small orbiting motes make the crystal pedestals readable at close range.
 const sparkGeometry=new T.BufferGeometry();sparkGeometry.setAttribute('position',new T.BufferAttribute(new Float32Array(items.length*3*3),3));const sparks=new T.Points(sparkGeometry,new T.PointsMaterial({color:s.crystal,size:.09,transparent:true,opacity:.85,depthWrite:false}));world.add(sparks);
 return{stream:water?river(T,water,s):null,detail:detail(T,world,s,random),T,water,particles,origins,shadows,shadowTexture,sparks,items,glowLight,entranceLight,s};
}
export function animateAtmosphere(a,time,dt,hero,won,accepted,physics){a.detail(time,hero.p.position);a.stream?.(time);const data=a.particles.geometry.attributes.position;for(let i=0;i<a.origins.length;i++){const [x,y,z,phase]=a.origins[i];data.setXYZ(i,x+Math.sin(time*.17+phase)*.7,a.s.biome==='snow'?((y-time*.25)%10+10)%10:y+Math.sin(time*.45+phase)*.3,z+Math.cos(time*.13+phase)*.5);}data.needsUpdate=true;a.glowLight.intensity=won?65:5+Math.sin(time*1.6)*.4;a.entranceLight.intensity=8+Math.sin(time*7)*.6;
 for(const {actor,mesh} of a.shadows){mesh.visible=actor.p.visible&&actor.hp!==0;const p=actor.p.position,floor=physics?physics.support(p.x,p.z,p.y):p.y;mesh.position.set(p.x,floor+.018,p.z);mesh.scale.setScalar(Math.max(.55,1-(p.y-floor)*.14));}
 const sparks=a.sparks.geometry.attributes.position;for(let i=0;i<a.items.length;i++)for(let j=0;j<3;j++){const item=a.items[i],angle=time*.6+j*2.094+i;sparks.setXYZ(i*3+j,item.x+Math.cos(angle)*.8,item.taken||!accepted?-30:1.3+Math.sin(time+j)*.3,item.z+Math.sin(angle)*.8);}sparks.needsUpdate=true;
}

function detail(T,world,s,r){
 if(s.biome==='palace')return ()=>{};
 const blocks=[],lights=[],add=(...a)=>blocks.push(a),lit=(...a)=>lights.push(a);
 const [tx,tz]=s.tower,night=s.biome==='night',rain=s.biome==='marsh',ice=s.biome==='snow',stone=s.stone,trim='#e1c38b',roof=night?'#494580':'#34677a';
 // Twin spires, gold finials and split banners above the parapet
 for(const side of [-1,1]){
  const x=tx+side*4.9,z=tz+6.9;
  add(x,10.45,z,1.7,3,1.7,stone);
  for(const y of [9.6,11.86])add(x,y,z,2,.22,2,trim);
  for(let i=0;i<6;i++)add(x,12.16+i*.39,z,2.4-i*.4,.41,2.4-i*.4,ice?'#dbeef7':roof);
  lit(x,14.55,z,.26,.45,.26,'#ffdc87');
  for(const a of [-1,1])for(const [w,y,h] of [[.68,10.55,1.15],[.38,11.25,.27]]){
   lit(x,y,z+a*.86,w,h,.035,'#ffcd70');lit(x+a*.86,y,z,.035,h,w,'#ffcd70');
  }
  const b=tx+side*3.3;
  add(b,7.91,tz+7.42,1.92,.13,.18,trim);
  for(let j=-2;j<=2;j++){
   const h=3.1-Math.abs(j)*.34;
   add(b+j*.29,7.85-h/2,tz+7.41,.29,h,.09,Math.abs(j)===2?trim:roof);
  }
  lit(b,6.6,tz+7.48,.57,.57,.05,'#ffdb84',.785);
  lit(b,6.6,tz+7.52,.31,.31,.04,s.crystal,.785);
 }
 for(let i=0;i<340;i++){
  const x=r()*136-68,z=r()*136-68;
  if(Math.abs(z+8)<5||s.reserved.some(([a,b,d])=>Math.hypot(x-a,z-b)<d))continue;
  const dry=['desert','volcanic'].includes(s.biome);
  for(let j=0;j<5;j++){
   const u=x+r()*1.35,v=z+r(),h=.16+r()*.38;
   if(dry||ice){add(u,h*.16,v,h,h*.32,h*.75,ice?'#f5fcff':stone);continue;}
   add(u,h/2,v,.075,h,.075,'#427650',r()-.5);
   add(u+.09,h*.44,v,.27,.09,.11,'#89b653',.52);
   if(j<3){add(u,h,v,.21,.09,.2,['#fff6c5','#ffac65','#bca1fa'][i%3]);add(u,h+.06,v,.08,.06,.08,'#ffe066');}
  }
 }
 if(rain)for(let i=0;i<135;i++)add(r()*134-67,.007,29+r()*2,1+r(),.012,.36+r()*.6,'#809fa4');
 const illuminate=lanterns(T,world,s,lit,add);
 const [cx,cz]=s.ranger;
 // Firewood, split log ends, coals and a stone fire ring on the existing hearth.
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6;
  add(cx+3+.63*Math.cos(a),.45,cz+.63*Math.sin(a),.29,.23+r()*.1,.28,i%2?'#938474':'#665d50');
  lit(cx+3+(r()-.5)*.7,.39,cz+(r()-.5)*.7,.11,.08,.12,'#ff8038');
 }
 for(const k of [-1,1]){
  add(cx+3+k*.2,.58,cz,.19,.18,1.02,'#53382b');
  for(const side of [-1,1])add(cx+3+k*.2,.58,cz+side*.52,.14,.13,.02,'#d19455');
  add(cx+3,.73,cz+k*.22,1,.15,.17,'#6f4330');
 }
 // Loose paving and small gravel along the two main paths.
 for(let j=0;j<700;j++){
  const a=r()*136-68,v=(r()-.5)*3.7,x=j%2?12+v:a,z=j%2?a:30+v;
  if(Math.abs(z+8)<5||s.reserved.some(([u,w,d])=>Math.hypot(x-u,z-w)<d))continue;
  const w=.14+r()*.62;
  add(x,.009+r()*.007,z,w,.019,w*(.48+r()*.39),ice?'#c4d8e3':['#bea886','#aa9677','#cfb994','#a79e85'][j%4]);
 }
 const green=['forest','marsh','coast','night'].includes(s.biome);
 if(green)for(let i=0;i<115;i++){
  const x=r()*130-65,z=r()*130-65;
  if(Math.abs(z+8)<5||s.reserved.some(([a,b,d])=>Math.hypot(x-a,z-b)<d))continue;
  for(let j=0;j<3;j++){
   const u=x+r(),v=z+r(),h=.14+r()*.35;
   add(u,h/2,v,.11,h,.11,'#ffe5ba');
   add(u,h,v,h,.12,h,night?'#9975c7':'#bd5940');
   add(u,h+.09,v,h*.62,.085,h*.62,night?'#cab0fa':'#ec8960');
   lit(u,h+.14,v,.06,.025,.06,'#fff2bc');
  }
 }
 const rings=new T.InstancedMesh(new T.RingGeometry(.88,1,16),new T.MeshBasicMaterial({color:'#cdf8ef',transparent:true,opacity:.38,depthWrite:false}),rain?155:0);
 const coords=Array.from({length:rings.count},()=>[r()*138-69,r()*6.6-11.3,r()]);
 const ripple=new T.Object3D();ripple.rotation.x=-Math.PI/2;
 if(rain){world.add(rings);rings.frustumCulled=false;}
 for(const list of [blocks,lights]){
  const m=new T.InstancedMesh(new T.BoxGeometry(),list===lights?new T.MeshBasicMaterial():new T.MeshStandardMaterial({roughness:rain?.28:.76}),list.length),o=new T.Object3D();
  list.forEach(([x,y,z,w,h,d,c,a=0],i)=>{o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.z=a;o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,new T.Color(c));});m.receiveShadow=list===blocks;world.add(m);
 }
 const drops=[];
 if(rain)for(let i=0;i<760;i++){const x=r()*36-18,z=r()*36-18,y=r()*17;drops.push(x,y,z,x+.05,y+.41,z);}
 const shower=new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(drops,3)),new T.LineBasicMaterial({color:'#d0f4ff',transparent:true,opacity:.36,depthWrite:false}));
 if(rain)world.add(shower);
 const glints=[];
 if(['coast','forest','marsh'].includes(s.biome))for(let i=0;i<420;i++){const x=r()*139-69,z=-11.4+r()*6.8;glints.push(x,.064,z,x+.12+r()*.65,.064,z);}
 const shine=new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(glints,3)),new T.LineBasicMaterial({color:'#dcffff',transparent:true,opacity:.5,depthWrite:false}));
 if(glints.length)world.add(shine);
 return (t,p)=>{
  illuminate(t,p);
  if(rain) {
   coords.forEach(([x,z,phase],i)=>{
    const age=(phase+t*.94)%1;
    ripple.position.set(x,.059,z);ripple.scale.setScalar(age<.78?.025+.33*age:0);
    ripple.updateMatrix();rings.setMatrixAt(i,ripple.matrix);
   });
   rings.instanceMatrix.needsUpdate=true;
  }
  if(rain){shower.position.set(p.x,-2,p.z);const a=shower.geometry.attributes.position;for(let i=0;i<a.count;i+=2){const y=((drops[i*3+1]-t*11)%17+17)%17;a.setY(i,y);a.setY(i+1,y+.41);}a.needsUpdate=true;shower.visible=Math.abs(p.x-tx)>5||Math.abs(p.z-tz)>7||p.y>8;}
  shine.position.x=Math.sin(t*.82)*.46;shine.material.opacity=.39+.16*Math.sin(t*2);
 };
}

// One radial falloff map shared by the lamps, window halos and pools of light.
function lanterns(T,world,s,lit,add){
 const [x,z]=s.tower,[cx,cz]=s.ranger;
 const pixels=new Uint8Array(64*64*4);
 for(let i=0;i<4096;i++){
  const d=Math.hypot(i%64-31.5,Math.floor(i/64)-31.5)/32;
  pixels.set([255,255,255,Math.round(255*Math.max(0,1-d)**2.5)],i*4);
 }
 const map=new T.DataTexture(pixels,64,64);map.magFilter=T.LinearFilter;map.needsUpdate=true;
 world.userData.halo=map;
 const warm='#ffbd57',night=s.biome==='night',coeff=night?1:s.biome==='marsh'?.83:.58;
 const glow=new T.SpriteMaterial({map,color:warm,transparent:true,opacity:coeff,blending:T.AdditiveBlending,depthWrite:false});
 const floor=new T.MeshBasicMaterial({map,color:warm,transparent:true,opacity:coeff*.76,blending:T.AdditiveBlending,depthWrite:false});
 const plane=new T.PlaneGeometry();
 function lamp(a,b,c,size,y){
  const m=new T.Sprite(glow);m.scale.setScalar(size);m.position.set(a,b,c);world.add(m);
  if(y==null)return;
  const pool=new T.Mesh(plane,floor);pool.rotation.x=-Math.PI/2;pool.position.set(a,y,c);pool.scale.set(size*1.35,size*1.05,1);world.add(pool);
 }
 for(const k of [-1,1]){
  lamp(x+k*4.9,10.65,z+7.84,4);
  const u=x+k*2.55;
  lamp(u,3,z+8.17,4.7,.033);
 }
 lamp(cx+3,1,cz,4.3,.025);
 if(['forest','marsh','coast'].includes(s.biome))for(const b of [-48,-6,48])for(const sign of [-1,1])for(const v of [-12.8,-3.2])lamp(b+sign*2.5,2.27,v,3.6,.224);
 // Gold-and-indigo festival bunting over the gate.
 for(let j=-24;j<=24;j++){
  const u=x+j*.19,h=7.9+.0029*j*j;
  add(u,h,z+7.8,.21,.045,.06,'#826036');
  if(j%4!==0)continue;
  for(let i=0;i<4;i++)add(u,h-.08-i*.15,z+7.81,.55-.126*i,.16,.05,i===3?'#f9c26b':j%8?'#355687':'#883e60');
  lit(u,h-.23,z+7.85,.16,.16,.04,'#ffe49a',.785);
 }
 // Four-point stars suspended over the court.
 for(let j=0;j<17;j++){
  const u=x+Math.sin(j*2.4)*(3+j%5),h=3.9+j%6*.94,v=z+9+j%4*1.25;
  for(const k of [0,1])lit(u,h,v,k?.33:.07,k?.07:.44,.07,'#ffe09a');
  if(night)lamp(u,h,v,1.6);
 }
 const light=new T.PointLight('#ffb450',8,7,2);world.add(light);
 return (t,p)=>{
  let a=x,b=4,c=z+8,dist=Math.hypot(p.x-a,p.z-c);
  if(['forest','marsh','coast'].includes(s.biome))for(const bridge of [-48,-6,48]){
   const u=bridge+Math.sign(p.x-bridge)*2.5,v=p.z<-8?-12.8:-3.2,d=Math.hypot(p.x-u,p.z-v);
   if(d<dist){dist=d;a=u;b=2.46;c=v;}
  }
  light.position.set(a,b,c);light.intensity=14*Math.max(0,1-dist/10)*(1+.06*Math.sin(t*6));
  glow.opacity=coeff*(.93+.07*Math.sin(t*3.1));
 };
}

// Procedural sky and bank colours, ripples and stretched lantern highlights.
function river(T,water,s){
 const clock={value:0};
 const mat=new T.MeshBasicMaterial({color:s.biome==='marsh'?'#417e79':s.biome==='coast'?'#409eb1':'#649f83'});
 water.material.dispose();water.material=mat;
 mat.onBeforeCompile=shader=>{
  shader.uniforms.flowTime=clock;
  shader.vertexShader='varying vec2 riverPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nriverPos=position.xy;');
  shader.fragmentShader='varying vec2 riverPos;uniform float flowTime;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
    float t=flowTime,x=riverPos.x,y=riverPos.y;
    float wave=sin(y*15.+x*1.7+t*2.)*.43+sin(x*3.-y*24.+t)*.28+sin(y*43.+t*3.+sin(x*4.))*.29;
    float shore=abs(y)+wave*.11+.28*sin(x*.83)+.18*cos(x*1.74);
    float edge=smoothstep(1.24,3.68,shore);
    float ripple=x+.17*wave+.05*sin(31.*y+t);
    float trunks=pow(abs(sin(ripple*1.21+sin(ripple*.55))),12.);
    float shade=smoothstep(.02,.92,sin(ripple*.87+y*.45)+.44*sin(ripple*2.65));
    float glade=smoothstep(.05,1.6,cos(x*.7)+sin(x*.36-y*.88));
    float bank=sin(x*1.8+wave*.7)*.13+sin(x*.6)*.16;
    vec3 c=mix(diffuseColor.rgb,vec3(.025,.12,.095),edge*(.68+bank));
    c+=vec3(.32,.51,.58)*(.21+.13*wave)*(1.-edge);
    c*=1.-(.23*trunks+.31*shade)*edge;
    c+=vec3(.22,.19,.064)*glade*(.76+.24*wave);
    c=mix(c,vec3(.35,.37,.16),.5*smoothstep(3.11,3.92,shore));
    float d=min(min(abs(x+48.),abs(x-48.)),abs(x+6.));
    float streak=abs(d-2.5+wave*.34);
    c+=vec3(1.,.53,.14)*exp(-streak*4.)*pow(abs(y)/3.5,3.)*(.68+.54*wave);
    c+=vec3(.68,.85,.78)*smoothstep(.71,.97,wave)*(.45+glade);
    c*=.58+.42*smoothstep(2.21,3.38,d);
    diffuseColor.rgb=c;
  `);
 };
 return t=>{clock.value=t;};
}

import {createScenery} from './scenery.js';
import {createTelegraphs} from './telegraphs.js';
import {createGear} from './gear.js';
import {createProgress} from './progress.js';
import * as T from './three.module.js';
import { GamepadInput } from './gamepad.js';
import { CollisionWorld } from './physics.js';
import { AdventureAudio } from './audio.js';
import { createTraps, updateTraps } from './traps.js';
import { LEVELS, PALACE_LEVEL } from './levels.js';
import { TRACKS } from './music.js';
import { randomLayout } from './layout.js';
import { SurfacePalette, decorateWorld, animateAtmosphere } from './polish.js';
import { mountPolyfork } from './polyfork.js';
import { buildForbiddenCity, getPalaceZone } from './palace.js';
const $=s=>document.querySelector(s),audio=new AdventureAudio(),physics=new CollisionWorld(),gamepad=new GamepadInput();
const tr=value=>audio.voice.tr(value);
const bindings=[
 ['移动','Move','W A S D','L stick'],['视角','Look','Mouse','R stick'],['缩放','Zoom','Wheel','↑ ↓'],['交互','Interact','E','X / □'],['跳跃','Jump','Space','A / ×'],['连击','Combo','J','RT / R2'],['重击破盾','Break shield','H','Y / △'],['举盾','Block','K','LT / L2'],['闪避','Dodge','Shift','B / ○'],['喝药水','Potion','Q','LB / L1'],['换武器','Switch weapon','1–3 / R','← →'],['暂停','Pause','Esc','Start'],['帮助','Help','F1','View']];
let helpOpen=false,resumeGame=false,currentDialog=null;
const staticText=[];
function initLanguage(){
 const en=audio.voice.en;
 if(document.documentElement)document.documentElement.lang=en?'en':'zh-CN';
 if(!staticText.length&&document.createTreeWalker){
  const w=document.createTreeWalker(document.body,4);
  while(w.nextNode()){
   const node=w.currentNode;
   if(/[一-龥]/.test(node.data))staticText.push([node,node.data]);
  }
  for(const el of document.querySelectorAll('[aria-label]'))el.dataset.originalLabel=el.getAttribute('aria-label');
 }
 for(const [node,raw] of staticText)if(node.isConnected)node.data=tr(raw);
 for(const el of document.querySelectorAll('[aria-label]'))if(el.dataset.originalLabel!=null)el.setAttribute('aria-label',tr(el.dataset.originalLabel));
 document.title=tr('方块旅人 · 翡翠谷');
 $('#language').textContent=en?'中文':'EN';
 $('#bindings').innerHTML=[[en?'Action':'操作',en?'Keyboard':'键鼠',en?'Controller':'手柄'],...bindings.map(([zh,us,k,b])=>[en?us:zh,en?k:({Mouse:'拖动鼠标',Wheel:'滚轮'}[k]||k),en?b:({'L stick':'左摇杆','R stick':'右摇杆'}[b]||b)])].map(row=>row.map(x=>'<span>'+x+'</span>').join('')).join('');
}
function help(value){
 if(value===helpOpen)return;
 helpOpen=value;
 $('#helpPanel').classList.toggle('hidden',!value);
 $('#help').setAttribute?.('aria-expanded',String(value));
 if(value){
  resumeGame=playing&&!paused&&!dead&&!won;
  if(resumeGame)setPaused(true);
  $('#volumePanel').classList.add('hidden');
  $('#volumeToggle').setAttribute?.('aria-expanded','false');
  $('#closeHelp').focus?.();
 }else{
  if(resumeGame)setPaused(false);resumeGame=false;$('#help').blur?.();
 }
}
$('#help').onclick=()=>help(!helpOpen);
$('#closeHelp').onclick=()=>help(false);
$('#helpPanel').onclick=e=>{if(e.target===$('#helpPanel'))help(false);};
initLanguage();

const scene=new T.Scene(),world=new T.Group();scene.add(world);
const renderer=new T.WebGLRenderer({canvas:$('#world'),antialias:true});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;renderer.outputColorSpace=T.SRGBColorSpace;
const camera=new T.PerspectiveCamera(48,innerWidth/innerHeight,.35,630);
const ambient=new T.HemisphereLight('#e4f5ff','#425f35',2);scene.add(ambient);const sun=new T.DirectionalLight('#fff1cd',2.8);sun.position.set(-40,85,35);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-80,right:80,top:80,bottom:-80,far:220});sun.shadow.bias=-.0004;sun.shadow.normalBias=.05;scene.add(sun);scene.add(sun.target);
const geo=new T.BoxGeometry(),materials=new Map(),palette=new SurfacePalette(T);function material(c){if(!materials.has(c))materials.set(c,palette.make(c));return materials.get(c);}
let traps=[];
let occluders=[],enemies=[],items=[],switches=[],keyItem,door,doorCollider,doorExtras=[],towerLight,beam,npc,hero,goal,npcMark,flames=[],level=0,accepted=false,hasKey=false,won=false,completed=false,playing=false,paused=false,dead=false,hp=100,potions=2,collected=0,elapsed=0,vy=0,attack=0,hurt=0,guardHeld=false,footstep=0,yaw=.55,pitch=.43,inputMode='keyboard',padMove={x:0,y:0},time=0,guardEnergy=100,guardBroken=0,guardAge=0,dodgeTime=0,dodgeCooldown=0,dodgeVector=new T.Vector3(),projectiles=[],combo=0,comboWindow=0,attackKind='slash',attackDuration=.48,hitDone=false,queuedAttack=null,hitPause=0,shake=0,combatEffects=[],lastPalaceZone='';
const CAMPAIGN_COUNT=LEVELS.length,PALACE_INDEX=CAMPAIGN_COUNT;
const keys={},specs=[...LEVELS.map(s=>({...s})),{...PALACE_LEVEL}];let gate,doorUnlocked=false,stairPath=[],terrain=[],atmosphere=null,modelGeneration=0,modelAnimations=[];
const camp={x:-6,z:36};let savedLevel=0;try{savedLevel=Math.max(0,Math.min(CAMPAIGN_COUNT-1,Math.floor(Number(localStorage.getItem('voxel-campaign-level')))||0));}catch{}function saveCheckpoint(i){savedLevel=Math.max(0,Math.min(CAMPAIGN_COUNT-1,i));try{localStorage.setItem('voxel-campaign-level',String(savedLevel));}catch{}}
function box(x,y,z,w,h,d,c,parent=world){const m=new T.Mesh(geo,material(c));m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function wall(x,y,z,w,h,d,c){const m=box(x,y,z,w,h,d,c);const collider=physics.add(x,y,z,w,h,d);occluders.push(m);return{m,collider};}
function platform(x,z,w,d,top,c){wall(x,top/2,z,w,top,d,c);physics.surface(x,z,w,d,top);}
function group(x,y,z,parent=world){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;}
function optionalModel(key,anchor,options){const generation=modelGeneration;mountPolyfork(key,anchor,{...options,active:()=>generation===modelGeneration,onReady:instance=>{if(instance.mixer)modelAnimations.push({anchor,...instance,roam:options.roam});options.onReady?.(instance);}});}
function dress(actor,key){
 const root=actor.p,old=root.children.filter(o=>o!==actor.bar);
 optionalModel(key,root,{height:2.2,clip:'Idle',fallback:old,onReady:({model,actions,mixer})=>{
  const bone=name=>model.getObjectByName(name);
  const arms=['Right','Left'].map(side=>({joint:bone(side+'Arm'),hand:bone(side+'Hand')}));
  const blade=group(0,0,0,root),guard=group(0,0,0,root);
  blade.add(actor.sword);guard.add(actor.shield);
  actor.sword.position.set(0,0,.025);actor.shield.position.set(.07,0,.13);
  actor.rig={spine:bone("Spine2"),knees:["LeftUpLeg","RightUpLeg","LeftLeg","RightLeg"].map(bone),actions,mixer,arms,blade,guard,mode:'Idle',last:root.position.clone()};
  mixer.update(0);pose(actor,0);
 }});
}
function pose(actor,dt){
 const r=actor.rig;if(!r||actor.hp===0)return;
 const root=actor.p,player=actor===hero;
 const speed=Math.min(8,Math.hypot(root.position.x-r.last.x,root.position.z-r.last.z)/Math.max(.001,dt));
 r.last.copy(root.position);
 const damp=(a,b,k)=>T.MathUtils.lerp(a,b,1-Math.exp(-k*dt));
 r.speed=damp(r.speed||0,speed,14);
 const run=T.MathUtils.smoothstep(r.speed,3,5.8),move=T.MathUtils.smoothstep(r.speed,.05,1.15);
 for(const [key,weight] of [['Idle',1-move],['Walk',move-run],['Run',run]]){
  const act=r.actions[key];if(!act)continue;
  if(!act.isRunning())act.play();
  act.setEffectiveWeight(weight);
  act.setEffectiveTimeScale(key==='Idle'?1:T.MathUtils.clamp(r.speed/(key==='Run'?5.9:2.65),.55,1.32));
 }
 const attacking=player?attack>0:['windup','strike','followup'].includes(actor.state);
 const blocking=player?guardHeld:actor.state==='guard'||actor.attackStyle===2&&attacking;
 const t=player&&attacking?1-attack/attackDuration:0;
 const dodge=player?Math.sin(Math.PI*dodgeTime/.3):0;
 const airborne=player&&root.position.y>physics.support(root.position.x,root.position.z,root.position.y)+.06;
 if(r.airborne&&!airborne)r.land=1;
 r.airborne=airborne;r.land=damp(r.land||0,0,11);r.jump=damp(r.jump||0,airborne?1:0,15);
 r.block=damp(r.block||0,blocking?1:0,19);
 const stroke=player?(attackKind==='reverse'?-1:1)*Math.sin(Math.PI*t)*Math.cos(Math.PI*t)*.86:attacking?.18:0;
 const breath=Math.sin(time*2.7+root.position.x*.03);
 const spine=r.spine??=r.arms[0].joint.parent.parent;
 if(spine.name.startsWith('Spine')){
  spine.rotateX(.014*breath+.11*run+.29*dodge+.23*r.land+.1*r.block+.15*Math.sin(t*Math.PI));
  spine.rotateY(stroke-.16*r.block);
 }
 if(player){
  r.knees.forEach((b,j)=>b?.rotateX((j<2?-1:1)*((j%2?.26:.51)*r.jump+.26*dodge+.19*r.land)));
 }
 const point=o=>root.worldToLocal(o.getWorldPosition(new T.Vector3()));
 for(const [i,{joint,hand}] of r.arms.entries()){
  const control=i?actor.left:actor.right,grip=i?r.guard:r.blade;
  const active=i?blocking:attacking;
  const f=r.arms[i];
  const blend=active?(player&&!i?T.MathUtils.smoothstep(t,0,.19)*(1-T.MathUtils.smoothstep(t,.72,1)):1):0;
  const swing=f.swing=damp(f.swing??-.46,T.MathUtils.lerp((i?-.53:-.43)+breath*.035-.26*dodge,control.rotation.x,blend),active?32:15);
  const twist=f.twist=damp(f.twist??(i?.32:-.35),i?.32:-.35-control.rotation.z*.85*blend,27);
  const direction=new T.Vector3(0,-1,0).applyEuler(new T.Euler(swing,0,twist));
  direction.z+=control.position.z*blend;direction.normalize();
  const current=point(hand).sub(point(joint)).normalize();
  direction.lerp(current,(1-blend)*(.15+move*.36)).normalize();
  const parent=root.getWorldQuaternion(new T.Quaternion()).invert().multiply(joint.parent.getWorldQuaternion(new T.Quaternion())).invert();
  joint.quaternion.premultiply(new T.Quaternion().setFromUnitVectors(current.applyQuaternion(parent),direction.applyQuaternion(parent)));
  grip.position.copy(point(hand));
  grip.rotation.set(i?0:swing,0,i?.05:twist*.65);
  if(!i){
   const resting=1.48+.055*breath+.095*move*Math.sin(time*10);
   f.angle=damp(f.angle??resting,T.MathUtils.lerp(resting,actor.sword.rotation.x,blend),attacking?34:14);
   actor.sword.rotation.x=f.angle;
  }
 }
}

function updateModels(dt){if(!playing||paused||dead||won)return;for(const a of modelAnimations){if(!a.roam){a.mixer.update(dt);continue;}const {x,z,phase}=a.roam,p=a.anchor.position;const clock=time+phase,angle=clock*.56;const walking=clock%9<6;
 if(a.walking!==walking){a.actions[walking?'Idle':'Walk']?.fadeOut(.18);a.actions[walking?'Walk':'Idle']?.reset().fadeIn(.18).play();a.walking=walking;}
 if(walking){const tx=x+Math.sin(angle)*1.8,tz=z+Math.cos(angle)*1.8;const dx=tx-p.x,dz=tz-p.z,len=Math.hypot(dx,dz);if(len>.08){const speed=Math.min(len,dt*.9);physics.move(p,dx/len*speed,dz/len*speed,{radius:.24,height:.55});a.anchor.rotation.y=Math.atan2(dx,dz);}p.y=physics.support(p.x,p.z,p.y);}
 a.mixer.update(dt);
}}
let seed;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
const arsenal=[
 {name:'晨辉长剑',tip:1.51,rate:1,reach:0,tint:'#74ffec',hint:'均衡 · 突刺远'},
 {name:'霜羽短刃',tip:1.02,rate:.69,reach:-.53,tint:'#b9adff',hint:'近身 · 快攻'},
 {name:'赤焰战斧',tip:1.39,rate:1.34,reach:-.18,tint:'#ff9850',hint:'重击 · 强破盾'}
];
let weapon=0;
try {
 const saved=Number(localStorage.getItem('voxel-weapon'));
 if(Number.isInteger(saved)&&saved>=0&&saved<arsenal.length)weapon=saved;
}catch{}
function forge(root,id,enemy=false){
 const data=[],add=(...args)=>data.push(args),gold='#ffc569',iron='#37445a',edge='#f2ffff',gem=enemy?'#ff6458':arsenal[id].tint;
 add(0,.03,0,.115,.61,.115,'#593747');
 for(let i=0;i<7;i++)add(0,-.16+i*.056,0,.128,.024,.128,i%3? '#aa7550':gold,.13);
 add(0,-.25,0,.175,.12,.16,gold);add(0,-.31,0,.095,.095,.1,gem,.78);
 if(id===2){
  add(0,.77,0,.14,1.18,.13,iron);add(0,.71,.07,.04,.84,.02,gold);
  for(const side of [-1,1])for(let j=0;j<4;j++){
   const x=side*(.13+j*.095),h=.27+j*.105;
   add(x,1.09,0,.104,h,.14,j===3?edge:j===2?'#8095b0':iron);
   add(x,1.09,0,.105,.045,.153,j===3?gold:gem);
  }
 }else{
  const len=arsenal[id].tip-.28;
  for(let j=0;j<6;j++){
   const w=.112*(j<3?1:(6-j)/4);
   add(0,.28+len*(j+.5)/6,0,2*w,len/6+.002,.083,'#8099b6');
   for(const a of [-1,1])add(a*w,.28+len*(j+.5)/6,0,.033,len/6,.051,edge);
  }
  add(0,.28+len*.4,0,.064,len*.8,.09,iron);
  for(let j=0;j<4;j++)add(0,.41+j*len*.15,0,.034,.066,.099,gem,.5);
  for(const a of [-1,1])for(let j=0;j<3;j++)add(a*(.11+j*.082),.23+j*j*.022,0,.105,.093,.15,j===2?gem:gold);
 }
 const y=id===2?1.09:.25;
 add(0,y,0,.22,.22,.17,gold,.785);add(0,y,0,.145,.145,.19,iron,.785);add(0,y,0,.098,.098,.2,gem,.785);
 const m=new T.InstancedMesh(geo,new T.MeshStandardMaterial({metalness:.32,roughness:.31}),data.length),o=new T.Object3D();
 data.forEach(([x,y,z,w,h,d,c,r=0],i)=>{o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.z=r;o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,new T.Color(c).multiplyScalar(c===gem?2.4:1));});
 m.castShadow=true;root.add(m);return m;
}
function equip(i,announce=true){
 weapon=(i+3)%3;hero.sword.children.forEach((m,j)=>m.visible=j===weapon);
 const w=arsenal[weapon];$('#weaponName').textContent=tr((weapon+1)+' · '+w.name);
 $('#weaponIcon').textContent=tr(['⚔','†','🪓'][weapon]);
 if(announce){try{localStorage.setItem("voxel-weapon",String(weapon));}catch{}comboWindow=0;audio.effect('switch');toast(w.name+' · '+w.hint);}
}
function person(x,z,c,isGuard=false){const p=group(x,0,z);box(0,1.72,0,.64,.64,.64,isGuard?'#8da0a3':'#dab397',p);box(0,2.05,0,.7,.18,.7,isGuard?'#516779':'#493c35',p);box(-.17,1.8,.34,.09,.08,.03,'#263944',p);box(.17,1.8,.34,.09,.08,.03,'#263944',p);box(0,1.05,0,.75,.74,.45,c,p);box(0,.7,0,.78,.13,.5,'#5a5143',p);
 const left=group(-.5,1.36,0,p),right=group(.5,1.36,0,p);box(0,-.35,0,.28,.7,.32,c,left);box(0,-.35,0,.28,.7,.32,c,right);const legL=group(-.21,.7,0,p),legR=group(.21,.7,0,p);for(const l of [legL,legR]){box(0,-.3,0,.3,.6,.35,'#405361',l);box(0,-.59,.08,.34,.18,.5,'#443f3d',l);}
 const sword=group(0,-.65,.13,right);
 const shield=group(0,-.28,.27,left);box(0,0,0,.58,.85,.15,isGuard?'#6b8598':'#88653d',shield);box(0,0,.1,.42,.65,.09,isGuard?'#a9c0c5':'#b1a876',shield);box(0,0,.16,.14,.14,.08,'#e0c789',shield);
 if(isGuard){box(0,1.05,.27,.65,.5,.12,'#93a8b1',p);box(0,2.12,0,.18,.3,.5,'#cbb587',p);}else box(0,1.1,-.36,.6,.74,.24,'#716349',p);
 // Rivets, blade bevel, wrapped grip, shield rim and a belt potion.
 for(const a of [-.25,.25])for(const b of [-.34,.34])box(a,b,.13,.065,.065,.055,'#d8ba72',shield);
 box(0,.7,.28,.23,.19,.07,'#d8ba72',p);for(const a of [-.29,.29])box(a,1.04,.27,.085,.63,.045,'#5d4635',p);
 if(!isGuard){const bottle=group(.47,.69,-.05,p);const glass=new T.MeshPhysicalMaterial({color:'#b4d9d5',transparent:true,opacity:.42,roughness:.15,metalness:.05,depthWrite:false});const shell=box(0,0,0,.25,.34,.25,'#b4d9d5',bottle);shell.material=glass;box(0,-.055,0,.18,.2,.18,'#c9524e',bottle);box(0,.22,0,.13,.13,.13,'#987047',bottle);box(-.1,.05,.13,.025,.16,.02,'#e5ffed',bottle);}
 return{p,left,right,legL,legR,sword,shield};}
function keyModel(x,z){const g=group(x,1.7,z),gold='#f4cc64',edge='#e9b84e';
 const shape=new T.Shape();shape.moveTo(-.52,.25);shape.lineTo(-.65,.48);shape.lineTo(-.65,.98);shape.lineTo(-.4,1.23);shape.lineTo(.4,1.23);shape.lineTo(.65,.98);shape.lineTo(.65,.48);shape.lineTo(.52,.25);shape.lineTo(.15,.25);shape.lineTo(.15,-.65);shape.lineTo(.48,-.65);shape.lineTo(.48,-.86);shape.lineTo(.15,-.86);shape.lineTo(.15,-1.02);shape.lineTo(.54,-1.02);shape.lineTo(.54,-1.26);shape.lineTo(-.15,-1.26);shape.lineTo(-.15,.25);shape.closePath();
 const hole=new T.Path();hole.moveTo(-.34,.55);hole.lineTo(.34,.55);hole.lineTo(.34,.93);hole.lineTo(-.34,.93);hole.closePath();shape.holes.push(hole);const mesh=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.17,bevelEnabled:true,bevelSegments:1,steps:1,bevelSize:.045,bevelThickness:.04}),material(gold));mesh.castShadow=true;g.add(mesh);
 box(0,-.43,.225,.045,.98,.035,'#b28035',g);for(const a of [-.45,.45])box(a,.76,.22,.09,.13,.045,edge,g);box(0,1.05,.23,.17,.12,.065,'#94d9c8',g);box(0,.3,.15,.42,.14,.27,edge,g);return g;}
function glow(c){const m=new T.MeshPhysicalMaterial({color:c,emissive:c,emissiveIntensity:.28,roughness:.19,metalness:.22,clearcoat:1,clearcoatRoughness:.12,flatShading:true});return m;}
function crystalModel(x,z,c){const g=group(x,1.65,z),gem=glow(c);for(const [px,py,pz,w,h,d] of [[0,0,0,.55,.8,.55],[0,.48,0,.38,.22,.38],[0,.66,0,.2,.16,.2],[0,-.47,0,.38,.18,.38],[-.38,-.08,.08,.23,.46,.23],[.37,-.18,-.05,.25,.42,.25]]){const m=box(px,py,pz,w,h,d,c,g);m.material=gem;}
 const facet=new T.Mesh(new T.OctahedronGeometry(.51,0),gem);facet.scale.set(.8,1.65,.8);facet.position.y=.14;facet.rotation.y=Math.PI/4;g.add(facet);for(const side of [-1,1]){box(side*.19,.15,.29,.045,.48,.025,'#dcfff1',g);box(side*.46,-.67,.38,.12,.12,.12,'#e4c67c',g);}
 for(const a of [-.47,.47])box(a,-.7,0,.18,.22,.85,'#cfb57b',g);for(const a of [-.4,.4])box(0,-.7,a,.85,.2,.15,'#a79b78',g);box(0,-.86,0,1.25,.16,1.25,'#6b8780',g);
 for(let i=0;i<4;i++){const m=box(Math.cos(i*Math.PI/2)*.64,.03,Math.sin(i*Math.PI/2)*.64,.08,.08,.08,'#eaffdc',g);m.material=new T.MeshBasicMaterial({color:c});}return g;}
function switchModel(x,z,index){const g=group(x,0,z),stone=specs[level].stone;platform(x,z,2.5,2.5,.3,stone);wall(x,1.15,z,.7,1.7,.7,stone);
 for(let y=.6;y<=1.8;y+=.38){box(0,y,0,1,.15,1,'#b6bda7',g);for(const side of [-.52,.52])box(side,y,0,.08,.2,.28,'#ae92d7',g);}
 box(0,2.1,0,1.3,.22,1.3,'#6c7282',g);const orb=crystalModel(0,0,'#be98ef');world.remove(orb);g.add(orb);orb.position.set(0,2.65,0);orb.scale.setScalar(.58);const lever=group(0,1.2,.62,g);box(0,0,0,.16,.56,.16,'#ceb681',lever);box(0,.35,0,.4,.15,.22,'#e7cf85',lever);lever.rotation.x=-.45;
 for(const a of [-.42,.42])for(const y of [.75,1.65])box(a,y,.42,.09,.09,.07,'#d8ba72',g);const gear=new T.Mesh(new T.CylinderGeometry(.3,.3,.12,8),material('#c2a86c'));gear.rotation.x=Math.PI/2;gear.position.set(0,1.2,.43);g.add(gear);box(0,.47,.47,.18,.24,.05,'#473d35',g);const runes=[];for(let i=0;i<index+1;i++)runes.push(box((i-index/2)*.24,.42,.83,.12,.08,.08,'#ccb7fa',g));return{x,z,m:orb,lever,runes,on:false};}
function wetlands(s){
 const sets={moss:[],bracken:[],lotus:[],drift:[]};
 let n=s.layoutSeed^621;const r=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
 const put=(name,x,y,z,size,a=r()*6.28)=>{
  const o=new T.Object3D();o.position.set(x,y,z);o.rotation.y=a;o.scale.setScalar(size);o.updateMatrix();sets[name].push(o.matrix);
 };
 for(const side of [-1,1]){
  for(let i=-69;i<69;i+=1.04){
   const x=i+r()*.46;
   if([-48,-6,48].some(b=>Math.abs(x-b)<3.64))continue;
   const bend=.32*Math.sin(x*.83+side)+.23*Math.cos(x*1.74),z=-8+side*(3.46+bend);
   if(r()<.76)put('moss',x,-.08,z,.42+r()*.77);
   if(r()<.56)put('bracken',x,.008,z+side*(.53+r()*.47),.57+r()*.96);
   if(r()<.19)put('lotus',x,.061,z-side*(1.19+r()*1.05),.5+r()*.7);
   if(r()<.068)put('moss',x,-.14,-8+side*(.3+r()),.65+r()*.6);
  }
  for(const x of [-57,-33,-17,9,31,59])if(r()<.76)put('drift',x,-.048,-8+side*2.94,.82+r()*.46,r()*.68-.34);
 }
 for(const [x,z] of [s.spawn,s.ranger]){
  for(const side of [-1,1]){
   put('moss',x+side*3.2,-.09,z-1.65,.84);
   for(let j=0;j<4;j++)put('bracken',x+side*(2.35+r()*1.6),0,z-j*.74,.71+r()*.62);
  }
 }
 // Share mesh buffers. Separate the banks into sectors for frustum culling.
 for(const [key,list] of Object.entries(sets)){
  const anchor=group(0,0,0);
  optionalModel(key,anchor,{native:true,onReady:({model})=>{
   model.visible=false;model.updateWorldMatrix(true,true);
   const batches=new Map();
   for(const mat of list){
    const k=Math.floor(mat.elements[12]/32)+','+Math.floor(mat.elements[14]/24);
    if(!batches.has(k))batches.set(k,[]);
    batches.get(k).push(mat);
   }
   model.traverse(o=>{
    if(!o.isMesh)return;
    o.material.side=T.DoubleSide;
    for(const transforms of batches.values()){
     const mesh=new T.InstancedMesh(o.geometry,o.material,transforms.length);
     mesh.userData.polyfork=true;mesh.receiveShadow=true;mesh.castShadow=key!=='lotus';
     transforms.forEach((mat,i)=>mesh.setMatrixAt(i,new T.Matrix4().multiplyMatrices(mat,o.matrixWorld)));
     anchor.add(mesh);
    }
   });
  }});
 }
}
function landscape(s){
 if(['forest','coast','marsh'].includes(s.biome))wetlands(s);
 const themes={
  forest:['mill','hut','tower','fern','pine'],
  coast:['hut','tower','mill','fern','palm'],
  marsh:['shroom','hut','shroom','fungi','palm'],
  desert:['tower','well','mill','rock','cactus'],
  snow:['hut','mill','tower','rock','pine'],
  volcanic:['tower','tower','well','lava','deadTree'],
  night:['shroom','tower','shroom','fungi','deadTree']
 };
 const [a,b,c,ground,treeType]=themes[s.biome],snow=s.biome==='snow';
 const dark=['volcanic','night'].includes(s.biome);
 function place(key,x,z,h,w,y=0,angle=0,extra={}){
  const root=group(x,y,z);root.rotation.y=angle;
  optionalModel(key,root,{height:h,width:w,depth:w,snow:snow&&key!=='fire',...extra});
  return root;
 }
 function solid(key,x,z,h,w,y=0){
  const base=place(key,x,z,h,w,y,0,{onReady:({model})=>model.traverse(o=>{if(o.isMesh)occluders.push(o);})});
  const d=['cedar','oakwood','pine','palm','deadTree','cactus'].includes(key)?.65:w*(key==='tower'?.55:.72);
  physics.add(x,y+h*.34,z,d,h*.68,d);
  return base;
 }
 // Back of each raised courtyard, leaving the approach to its chest open.
 [[-48,48],[49,39],[-51,-45]].forEach(([x,z],i)=>{
  const landmark=[a,b,c][(i+Math.floor(level/3))%3];
  const well=landmark==='well';
  solid(landmark,x,z-(well?2:3.65),well?3:10,well?3.5:landmark==='tower'?5:6.3,well?.24:0);
  solid('barrel',x+2,z+.6,1,.84,.24);
  place(ground,x-2,z+1,.55,1,.24);
  if(snow)solid('snowman',x-2,z-.15,1.5,1,.24);
 });
 // A different skyline behind each valley, outside the playable boundary.
 for(let i=0;i<12;i++){
  const side=i%4,t=(Math.floor(i/4)-1)*44+rand()*16-8;
  const x=side<2?t:side===2?-97:97,z=side<2?(side===0?-97:97):t;
  place([a,b,c][(i+level)%3],x,z,10+rand()*10,12,-.16,Math.atan2(-x,-z));
  for(const dx of [-1,1])place(treeType,x+(side<2?dx*9:0),z+(side>=2?dx*9:0),6+rand()*4,5,-.15);
 }
 for(const [x,z] of s.caves){

  for(const side of [-1,1]){
   place(ground,x+side*2.6,z+3.8,.7,1);
   place(dark?'lava':'rock',x+side*4,z+4.7,1.4,2);
  }
 }

 if(['forest','marsh','coast'].includes(s.biome)){
  for(const x of [-30,19,59])place('boat',x,-8+rand()*2-1,1.6,4,-.06,Math.PI/2);
  for(let i=0;i<30;i++){const x=rand()*132-66;if([-48,-6,48].every(v=>Math.abs(v-x)>4))place(ground,x,-8+(i%2?4.2:-4.2),.45,.9);}
 }
 const [sx,sz]=s.spawn;
 for(const side of [-1,1]){
  solid(treeType==="pine"?(side>0?"oakwood":"cedar"):treeType,sx+side*4,sz-2,treeType==='cactus'?3:7.2,4.5);
  for(let k=0;k<4;k++)place(ground,sx+side*(2.5+rand()*1.5),sz-k-.7,.32+rand()*.4,.9,0,rand()*6);
 }
 if(['forest','marsh','snow'].includes(s.biome)){
  place('deer',sx+1.8,sz-3,1.65,1.8,0,-.6,{clip:'Idle',roam:{x:sx+1.5,z:sz-2.6,phase:3}});
 }
 const fire=place('fire',camp.x+3,camp.z,1.2,1.55,.35,0,{clip:'tick'});
 const light=new T.PointLight('#ffa751',6,7,2);light.position.y=1;fire.add(light);
 // Clumps break up open ground without obstructing travel.
 for(let i=0;i<34;i++){
  const x=rand()*126-63,z=rand()*126-63;
  if(Math.abs(z+8)<6||s.reserved.some(([a,b,r])=>Math.hypot(x-a,z-b)<r+1)||!physics.allowed(x,z,0,.8,1))continue;
  place(ground,x,z,.4+rand()*.4,1.1,0,rand()*6);
  if(i%3===0)place(ground,x+.6,z+.4,.3,.6);
 }
}

function background(s){const groundSkirt=box(0,-1.15,0,900,2.26,900,s.grass);groundSkirt.castShadow=false;let bgSeed=s.backgroundSeed;const r=()=>{bgSeed=(bgSeed*1664525+1013904223)>>>0;return bgSeed/4294967296;};const instanceData=[];
 const dry=['desert','volcanic'].includes(s.biome),snow=s.biome==='snow',night=s.biome==='night';
 const put=(x,y,z,w,h,d,c)=>instanceData.push({x,y,z,w,h,d,c:new T.Color(c)});
 // Far silhouettes are terraced and staggered, with gaps facing the valley.
 for(const [layer,radius] of [163,226,302].entries()){
  const count=50+layer*14;
  for(let j=0;j<count;j++){
   const a=(j+.38*layer)*Math.PI*2/count,rad=radius+14*r();
   const h=9+layer*14+(22+layer*11)*(.55+.25*Math.sin(a*7+level)+.2*Math.sin(a*13))+r()*14;
   const shade=new T.Color(s.stone).lerp(new T.Color(s.sky),.09+layer*.14);
   shade.offsetHSL(0,.04,(r()-.5)*.1);
   for(let i=0;i<6;i++){
    const w=(29+layer*3)*(1-i*.15),cap=i>=4&&(snow||(!dry&&h>67));
    put(Math.cos(a)*rad+i*.78,(i+.5)*h/6-.4,Math.sin(a)*rad,w,h/6+.88,w*.97,cap?'#e3ecf2':shade);
   }
  }
 }
 // Continuing the river and the paths past the invisible boundary hides the tile seams.
 for(const k of [-1,1]){
  if(['forest','coast','marsh','snow'].includes(s.biome)){
   put(k*127,.014,-8,114,.04,7,snow?'#a4cdda':'#4c9da8');
   for(let i=0;i<65;i++)put(k*(71+r()*90),.041,-11.3+r()*6.6,1+r(),.012,.07,'#99cfcd');
  }
  const path=snow?'#a6b7bb':s.biome==='desert'?'#d5b47c':'#aaa67d';
  put(k*96,-.044,30,52,.08,4,path);put(12,-.044,k*96,4,.08,52,path);
  for(let i=-2;i<=2;i++)optionalModel('pass',group(i*11.5+18*k,-.1,k*123),{native:true,snow});
 }
 for(let side=0;side<4;side++){
  const k=side%2?1:-1,point=(u,v)=>side<2?[u,v*k]:[v*k,u];
  for(const u of [-62,-31,0,43,62]){
   const [x,z]=point(u,72.7),post=group(x,-.02,z);
   post.rotation.y=Math.atan2(side<2?0:-k,side<2?-k:0);
   optionalModel('border',post,{native:true,snow});
   for(const sign of [-1,1]){
    const [a,b]=point(u+sign*2.3,72.7);
    for(const y of [.53,1.02])put(a,y,b,side<2?3.5:.15,.15,side<2?.15:3.5,'#956339');
    const [c,d]=point(u+sign*4,72.7);put(c,.62,d,.26,1.34,.26,'#634437');
   }
  }
  for(let j=0;j<150;j++){
   const u=r()*202-101,v=76+r()*60,[x,z]=point(u,v);
   if(Math.abs(z+8)<6||Math.abs(z-30)<3||Math.abs(x-12)<3||Math.abs(Math.abs(z)-123)<4)continue;
   const h=3+r()*10;
   if(dry){put(x,h*.19-.1,z,h*.6,h*.38,h*.55,s.stone);put(x,h*.38,z,h*.48,.55,h*.44,s.grass);continue;}
   put(x,h*.26-.1,z,.58,h*.52,.58,'#614937');
   for(let i=0;i<3;i++){
    const w=h*(.49-i*.119);
    put(x,h*(.41+i*.206),z,w,h*.23,w,snow&&i?'#e4f0f8':night?'#374b66':['#366355','#447958','#669456'][i]);
   }
  }
 }
 const mesh=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:1}),instanceData.length),tmp=new T.Object3D();instanceData.forEach((v,i)=>{tmp.position.set(v.x,v.y,v.z);tmp.scale.set(v.w,v.h,v.d);tmp.updateMatrix();mesh.setMatrixAt(i,tmp.matrix);mesh.setColorAt(i,v.c);});mesh.receiveShadow=false;world.add(mesh);
 const clouds=group(0,0,0);for(let k=0;k<19;k++){const a=r()*Math.PI*2,rad=163+r()*96,cx=Math.cos(a)*rad,cz=Math.sin(a)*rad,y=55+r()*32;for(let j=0;j<3;j++){const m=box(cx+j*4,y+(j%2),cz,8,1.6,4,s.biome==='night'?'#59647d':'#ecf0e8',clouds);m.castShadow=false;}}
 const moon=box(-149,108,-194,16,16,2,s.biome==='night'?'#f0e5c9':'#ffedb0');moon.material=new T.MeshBasicMaterial({color:s.biome==='night'?'#f0e5c9':'#ffedb0'});if(s.biome==='night'){const data=[];for(let i=0;i<100;i++){const a=r()*Math.PI*2;data.push(Math.cos(a)*(125+r()*50),45+r()*55,Math.sin(a)*(125+r()*50));}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(data,3));world.add(new T.Points(g,new T.PointsMaterial({color:'#d8e3fa',size:.35})));}
}
function buildTower(x,z,s){const stone=s.stone,light='#c9c4a3';platform(x,z,11,15,.35,stone);
 const slab=(px,pz,w,d,y)=>{wall(px,y-.09,pz,w,.18,d,stone);physics.surface(px,pz,w,d,y);};
 for(let row=0;row<10;row++)for(let side=0;side<4;side++)for(let col=0;col<(side<2?10:14);col++){const a=-(side<2?4.5:6.5)+col;if(side===0&&row<4&&Math.abs(a)<1.6)continue;if(row===5&&col%4===1)continue;wall(x+(side<2?a:(side===2?-5:5)),.35+(row+.5)*.84,z+(side<2?(side===0?7:-7):a),side<2?.97:.55,.8,side<2?.55:.97,(row+col)%4?stone:light);}
 // Three adjacent flights with landings, each tread below the automatic step limit.
 stairPath.push({x:x-3,y:.35,z:z+4.2});
 for(let f=0;f<3;f++){const px=x-3+f*3,start=f%2?z-1.7:z+3.2,dir=f%2?1:-1,base=.35+f*2.8;
 slab(px,start-dir*.9,2.5,1.4,base);stairPath.push({x:px,y:base,z:start-dir*.9});
 for(let k=0;k<8;k++){const pz=start+dir*k*.7,y=base+(k+1)*.35;slab(px,pz,2.5,.72,y);box(px,y-.3,pz,2.45,.42,.68,light);stairPath.push({x:px,y,z:pz});}
 const end=start+dir*7*.7;slab(px,end+dir*.9,2.5,1.4,base+2.8);stairPath.push({x:px,y:base+2.8,z:end+dir*.9});
 if(f<2){slab(px+1.5,end+dir*.9,3,1.4,base+2.8);stairPath.push({x:px+3,y:base+2.8,z:end+dir*.9});}
 }
 const top=8.75;slab(x-1.8,z,6.4,14,top);slab(x+3.25,z+6.3,3.1,1.4,top);slab(x+3.25,z-5.7,3.1,2.6,top);// Join the last landing to the roof without covering the headroom above the upper flight.
 slab(x+1.575,z-2.6,.37,1.4,top);stairPath.push({x,y:top,z:z-2.6});
 for(const a of [-5,5])wall(x+a,top+.6,z,.4,1.2,14,light);for(const a of [-7,7])wall(x,top+.6,z+a,10,1.2,.4,light);
 for(let i=-4;i<=4;i+=2){box(x+i,top+1.45,z-7,.7,.5,.7,stone);box(x+i,top+1.45,z+7,.7,.5,.7,stone);}
 for(const a of [-1.6,1.6])for(const b of [-1.6,1.6])wall(x+a,top+1.3,z+b,.25,2.6,.25,light);
 box(x,top+2.8,z,4.3,.35,4.3,'#527779');box(x,top+3.2,z,2.8,.4,2.8,'#567d78');towerLight=crystalModel(x,z,s.crystal);towerLight.position.y=top+1.2;towerLight.scale.setScalar(.75);goal={x,z,y:top};
 const entry=wall(x,1.85,z+7,2.8,3,.35,'#675441');door=entry.m;doorCollider=entry.collider;doorExtras=[];for(const a of [-.9,0,.9])doorExtras.push(box(x+a,1.85,z+7.23,.1,2.8,.1,'#d8ba72'));for(const y of [.65,1.85,2.85])doorExtras.push(box(x,y,z+7.28,2.6,.13,.1,'#bbae78'));doorExtras.push(box(x,1.6,z+7.35,.4,.5,.1,'#e0be67'));for(const side of [-1,1])for(const y of [.8,2.65]){doorExtras.push(box(x+side*1.12,y,z+7.36,.36,.18,.09,'#516779'));doorExtras.push(box(x+side*1.12,y,z+7.42,.065,.065,.055,'#c2a86c'));}doorExtras.push(box(x,1.62,z+7.42,.1,.2,.04,'#403932'));gate={x,z:z+8.5,y:.35};
 for(const a of [-1.9,1.9])wall(x+a,2,z+7,.55,3.3,.8,light);wall(x,3.7,z+7,4.4,.4,.8,light);
 beam=new T.Mesh(new T.CylinderGeometry(.75,.75,65,8),new T.MeshBasicMaterial({color:s.crystal,transparent:true,opacity:.24,depthWrite:false}));beam.position.set(x,42,z);beam.visible=false;world.add(beam);
}
function ridge(x,z,s){
 const N=36,step=.5,heights=[],vertices=[],colors=[],indices=[],phase=x+z*.53;
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
  const u=i*step-9,v=j*step-9,a=Math.atan2(v,u);
  const radius=Math.hypot(u,v*1.09)/(7.95+.66*Math.sin(3*a+phase)+.33*Math.cos(5*a));
  const f=Math.max(0,1-radius);
  const y=f*(5.84+.56*Math.sin(u*1.2+v*.73)+.39*Math.cos(v*1.6)+.74*Math.sin(u*.71-v*.4+phase));
  heights.push(y);vertices.push(u,y-.015,v);
  const k=j*(N+1)+i;
  if(i&&j)indices.push(k-N-2,k-1,k-N-1,k-1,k,k-N-1);
 }
 // Interpolate the exact triangle underneath the feet.
 const surface=(px,pz)=>{
  const u=(px-x+9)/step,v=(pz-z+9)/step;
  if(u<0||v<0||u>=N||v>=N)return 0;
  const i=Math.floor(u),j=Math.floor(v),k=j*(N+1)+i,b=u-i,c=v-j;
  return b+c<=1?heights[k]*(1-b-c)+heights[k+1]*b+heights[k+N+1]*c:
   heights[k+N+2]*(b+c-1)+heights[k+1]*(1-c)+heights[k+N+1]*(1-b);
 };
 physics.slopes.push(surface);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeVertexNormals();
 for(let i=0;i<heights.length;i++){
  const steep=g.attributes.normal.getY(i)<.73,h=heights[i];
  const c=new T.Color(steep?s.stone:s.grass);
  if(h>4.6&&s.biome!=='desert')c.lerp(new T.Color('#e4ede9'),Math.min(.86,(h-4.6)*.52));
  c.offsetHSL(0,0,.045*Math.sin(h*10)+.038*Math.sin(i*17));colors.push(c.r,c.g,c.b);
 }
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:1}));m.position.set(x,0,z);m.castShadow=m.receiveShadow=true;world.add(m);occluders.push(m);
 const chips=new T.InstancedMesh(new T.DodecahedronGeometry(1),new T.MeshStandardMaterial({flatShading:true}),125),o=new T.Object3D();
 for(let j=0;j<125;j++){
  const a=j*2.4,r=2+5*(.5+.5*Math.sin(j*43)),u=x+Math.sin(a)*r,v=z+Math.cos(a)*r,w=.12+.31*(.5+.5*Math.sin(j*7));
  o.position.set(u,surface(u,v)-.09,v);o.scale.set(w*1.4,w*.78,w);o.rotation.set(j,a,0);o.updateMatrix();chips.setMatrixAt(j,o.matrix);chips.setColorAt(j,new T.Color(j%4?s.stone:s.grass));
 }
 chips.castShadow=chips.receiveShadow=true;world.add(chips);
 for(let j=0;j<9;j++){
  const a=j*2.4+phase,u=x+6*Math.sin(a),v=z+6*Math.cos(a);
  optionalModel(['desert','volcanic','snow'].includes(s.biome)?'rock':'fern',group(u,surface(u,v)-.1,v),{height:.84,width:1.35});
 }
 terrain.push({type:'hill',x,z});
}
function buildTerrain(s){for(const [x,z] of s.hills)ridge(x,z,s);
 for(const [x,z] of s.caves){const first=world.children.length;wall(x-4,2.3,z,2,4.6,10,s.stone);wall(x+4,2.3,z,2,4.6,10,s.stone);wall(x,2.3,z-4.4,8,4.6,1.2,s.stone);wall(x,4.6,z,10,1,10,s.stone);const fallback=world.children.slice(first);
 optionalModel('grotto',group(x,0,z),{native:true,fallback,snow:s.biome==='snow',onReady:({model})=>model.traverse(m=>{if(m.isMesh)occluders.push(m);})});
 const floorRock=box(x,.008,z,6,.01,8,'#38353e');floorRock.castShadow=false;
 const pool=new T.PointLight(s.crystal,12,6,2);pool.position.set(x,1.75,z-1.8);world.add(pool);
 for(const a of [-2.69,2.69]){box(x+a,1.5,z+4,.25,.65,.25,'#ffc76c');box(x+a,.9,z+4,.3,.6,.3,'#6e543d');}for(let k=0;k<6;k++)box(x-2+k*.8,.15,z-3,.45,.3,.55,s.crystal);optionalModel('crystal',group(x-1.7,0,z-2.7),{height:.75,width:.85,tint:s.crystal});terrain.push({type:'cave',x,z});}
 for(let i=0;i<260;i++){const x=rand()*130-65,z=rand()*130-65;if(s.reserved.some(([a,b,r])=>Math.hypot(x-a,z-b)<r)||Math.abs(z+8)<7)continue;const c=s.biome==='desert'?'#d4b781':s.biome==='snow'?'#d7e8eb':'#7d9860';box(x,.08,z,.2+rand()*.6,.16,.2+rand()*.6,c);if(i%4===0)box(x,.22,z,.12,.4,.12,'#b6a16e');}
}
function tree(x,z,s){const old=[];old.push(wall(x,1.6*s,z,.65*s,3.2*s,.65*s,'#70553c'));for(let i=0;i<3;i++){let width=(3.3-i*.8)*s;old.push(wall(x,(3+i*.9)*s,z,width,1.45*s,width,specs[level].biome==='snow'?(i===2?'#eff6f6':'#78999d'):['#477a49','#54874e','#609656'][i]));}optionalModel(specs[level].biome==='coast'?'palm':specs[level].biome==='night'?'deadTree':Math.abs(Math.round(x+z))%2?'cedar':'oakwood',group(x,0,z),{height:6.4*s,width:4.1*s,depth:4.1*s,snow:specs[level].biome==='snow',fallback:old.map(o=>o.m),onReady:({model})=>{for(const {m,collider} of old.slice(1)){physics.boxes.splice(physics.boxes.indexOf(collider),1);occluders.splice(occluders.indexOf(m),1);}occluders.splice(occluders.indexOf(old[0].m),1);model.traverse(o=>{if(o.isMesh)occluders.push(o);});}});}
function releaseWorld(){for(const a of modelAnimations){a.mixer.stopAllAction();a.mixer.uncacheRoot(a.model);}modelAnimations=[];atmosphere?.shadowTexture.dispose();world.userData.halo?.dispose();for(const tex of world.userData.palaceTextures||[])tex.dispose();world.userData.palaceTextures=null;const shared=new Set(materials.values());world.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(!o.isSprite&&o.geometry&&o.geometry!==geo&&!o.userData.polyfork)o.geometry.dispose();if(o.isSkinnedMesh)o.skeleton.dispose();const list=Array.isArray(o.material)?o.material:[o.material];for(const m of list)if(m&&!shared.has(m))m.dispose();});}
let scenery,gear,progress,telegraphs;
function buildLevel(index){
 telegraphs?.dispose();
 scenery?.dispose();
 gear?.dispose();
 traps=[];modelGeneration++;level=index;lastPalaceZone='';seed=(Math.random()*4294967296)>>>0;const isPalace=index===PALACE_INDEX;specs[level]=isPalace?{...PALACE_LEVEL,layoutSeed:1420,hills:[],caves:[],reserved:[]}:randomLayout(LEVELS[level],seed);camp.x=specs[level].ranger[0];camp.z=specs[level].ranger[1];doorUnlocked=false;stairPath=[];terrain=[];for(const obj of projectiles)world.remove(obj.m);projectiles=[];guardEnergy=100;guardBroken=0;guardAge=0;dodgeTime=0;dodgeCooldown=0;releaseWorld();world.clear();physics.clear();physics.bound=isPalace?212:70;occluders=[];combatEffects=[];combo=0;comboWindow=0;queuedAttack=null;hitPause=0;shake=0;enemies=[];items=[];switches=[];flames=[];accepted=false;hasKey=false;collected=0;won=false;completed=false;dead=false;attack=0;hurt=0;vy=0;hp=100;potions=2;guardHeld=false;viewRange=isPalace?11.5:9.6;camera.far=isPalace?950:630;camera.updateProjectionMatrix?.();const s=specs[level];scene.background=new T.Color(s.sky);scene.fog=new T.Fog(s.sky,s.biome==='marsh'?32:isPalace?160:62,s.biome==='marsh'?292:isPalace?620:425);audio.setLevel(level);ambient.color.set(s.biome==='night'?'#a6bbeb':'#e4f5ff');ambient.intensity=s.biome==='night'?1.5:isPalace?2.1:2;sun.intensity=s.biome==='night'?1.5:s.biome==='marsh'?1.85:3.2;sun.color.set(s.biome==='snow'?'#e8f1ff':s.biome==='night'?'#a6c7ff':'#ffe1ad');if(sun.shadow?.camera){const sb=isPalace?95:80;Object.assign(sun.shadow.camera,{left:-sb,right:sb,top:sb,bottom:-sb,far:isPalace?280:220});sun.shadow.bias=-.0004;sun.shadow.normalBias=.05;sun.shadow.camera.updateProjectionMatrix?.();}if(!isPalace){sun.position.set(-40,85,35);sun.target?.position?.set(0,0,0);}
 if(isPalace){
  const built=buildForbiddenCity(T,world,physics,occluders,geo,material,box,wall,platform,crystalModel,s,stairPath);
  ({towerLight,goal,door,doorCollider,doorExtras,gate,beam}=built);
  hero=person(s.spawn[0],s.spawn[1],'#b7754f');hero.p.scale.setScalar(.68);arsenal.forEach((_,i)=>forge(hero.sword,i));equip(weapon,false);dress(hero,'player');
  npc=person(camp.x,camp.z,'#9c2520');npc.p.scale.setScalar(.68);box(0,2.2,0,1,.2,1,'#eab834',npc.p);npcMark=box(camp.x,2.25,camp.z,.16,.48,.16,'#ffdf82');box(camp.x,1.86,camp.z,.16,.16,.16,'#ffdf82');
  optionalModel('ranger',npc.p,{height:2.3,width:2.1,clip:'Idle',fallback:npc.p.children.slice()});
  s.items.forEach(([x,z])=>{platform(x,z,1.7,1.7,.3,'#e5e0d5');items.push({x,z,m:crystalModel(x,z,s.crystal),taken:false});const m=items.at(-1).m;m.visible=false;optionalModel('crystal',m,{height:1.58,width:1.68,y:-.87,tint:s.crystal,fallback:m.children.slice()});});
  platform(...s.key,1.7,1.7,.3,'#e5e0d5');keyItem={x:s.key[0],z:s.key[1],m:keyModel(...s.key),taken:false};keyItem.m.visible=false;
  s.switches.forEach(([x,z],i)=>switches.push(switchModel(x,z,i)));
 }else{
 const tile=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:1,map:palette.grain,bumpMap:palette.grain,bumpScale:.065}),70*70),dummy=new T.Object3D();let i=0;for(let x=-69;x<=69;x+=2)for(let z=-69;z<=69;z+=2){dummy.position.set(x,-.6,z);dummy.scale.set(2,1.2,2);dummy.updateMatrix();tile.setMatrixAt(i,dummy.matrix);let color=new T.Color(s.grass);const canopy=Math.sin(x*.29+Math.sin(z*.24)*2)*Math.cos(z*.39)+.48*Math.sin(z*.66+x*.34);
 const grove=['forest','marsh','night'].includes(s.biome);
 color.offsetHSL(0,grove?.04:0,(rand()-.5)*.044+canopy*(grove?.057:.021));if(Math.abs(x-12)<2.5||Math.abs(z-30)<1.8)color=new T.Color(s.biome==='snow'?'#a6b7bb':s.biome==='desert'?'#d5b47c':'#aaa67d');tile.setColorAt(i++,color);}if(['forest','coast','marsh'].includes(s.biome)){
  tile.material.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec2 meadow;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n meadow=(instanceMatrix*vec4(position,1.)).xz;');
   shader.fragmentShader='varying vec2 meadow;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     vec2 p=meadow;
     float v=sin(p.x*2.4+sin(p.y*3.1))+cos(p.y*2.6+sin(p.x*4.3))+.63*sin(p.x*.57+p.y*.74);
     float spots=smoothstep(.62,2.4,v)*smoothstep(-.45,.57,sin(p.x*.44)+cos(p.y*.51));
     diffuseColor.rgb*=vec3(.93,.97,.99)+vec3(.74,.48,.18)*spots;
   `);
  };
 }
 tile.receiveShadow=true;world.add(tile);
 if(s.biome==='forest'||s.biome==='marsh'||s.biome==='coast'){box(0,.015,-8,140,.04,7,'#4c9da8');physics.hazards.push((x,z)=>Math.abs(z+8)<3.6&&![ -6, -48, 48 ].some(b=>Math.abs(x-b)<2.1));for(const b of [-6,-48,48]){const start=world.children.length;for(let k=0;k<10;k++)platform(b,-13+k,4.8,1.02,.2,'#ae8c57');for(const x of [b-2.5,b+2.5]){wall(x,.65,-8,.18,1.1,10,'#836443');wall(x,1.25,-8,.2,.16,10,'#aa8350');}
  optionalModel('bridge',group(b,0,-8),{native:true,fallback:world.children.slice(start,-1)});
  for(const sign of [-1,1])for(const n of [-1,1]){
   optionalModel('bank',group(b+sign*3.65,0,-8+n*4.25),{native:true});
  }
 }}
 if(s.biome==='desert'||s.biome==='volcanic'){for(const x of [-8,6]){wall(x,2,1,1.6,4,1.6,s.stone);box(x,4.2,1,2.2,.45,2.2,'#d4b384');}for(const x of [-8,6])wall(x,1,-7,1.6,2,1.6,s.stone);}
 if(s.biome==='snow'){box(0,.015,-8,140,.04,7,'#a4cdda');for(const x of [-66,-60,60,66])wall(x,1,-8,2,2,5,'#abcbd5');}
 buildTerrain(s);
 const safe=(x,z)=>s.reserved.some(([a,b,r])=>Math.hypot(x-a,z-b)<r)||[[-48,48],[49,39],[-51,-45]].some(p=>Math.hypot(x-p[0],z-p[1])<6)||Math.abs(x-12)<5||Math.abs(z-30)<4||Math.hypot(x-camp.x,z-camp.z)<13||Math.hypot(x-s.tower[0],z-s.tower[1])<14||s.guards.some(p=>Math.hypot(x-p[0],z-p[1])<6)||s.items.some(p=>Math.hypot(x-p[0],z-p[1])<4)||Math.hypot(x-s.key[0],z-s.key[1])<4||s.switches.some(p=>Math.hypot(x-p[0],z-p[1])<4)||(['forest','marsh','coast'].includes(s.biome)&&Math.abs(z+8)<7);
 for(let k=0;k<190;k++){const x=rand()*126-63,z=rand()*126-63;if(safe(x,z))continue;if(s.biome!=='desert'&&s.biome!=='volcanic')tree(x,z,.99+rand()*.46);else{if(k%4===0){const plant=group(x,0,z);optionalModel(s.biome==='desert'?'cactus':'deadTree',plant,{height:3.6,width:2.4});physics.add(x,1.2,z,.7,2.4,.7);continue;}wall(x,.55,z,1.6,1.1,1.8,s.stone);if(k%3===0)wall(x,1.7,z,.8,1.2,.8,'#cbab72');}}
 for(let k=0;k<60;k++){let x=rand()*126-63,z=rand()*126-63;if(safe(x,z))continue;wall(x,.45,z,1.5,.9,1.4,s.stone);}
 background(s);landscape(s);
 for(const [x,z] of [[-48,48],[49,39],[-51,-45]]){
 platform(x,z,7,7,.24,s.stone);
 for(const a of [-2.5,2.5]){wall(x+a,1.8,z-2,1,3.3,1,s.stone);box(x+a,3.6,z-2,1.4,.3,1.4,s.biome==='snow'?'#f0f6f8':'#d8ba8b');}
 const chest=group(x,0,z);box(x,.6,z,1.6,.7,1.1,'#937347',chest);box(x,.99,z,1.7,.16,1.2,'#cfb979',chest);for(const a of [-.55,.55]){box(x+a,.62,z+.565,.13,.72,.045,'#516779',chest);box(x+a,1.085,z,.13,.03,1.2,'#516779',chest);}box(x,.7,z+.6,.24,.27,.08,'#d8ba72',chest);box(x,.7,z+.65,.065,.12,.015,'#403932',chest);optionalModel('chest',group(x,.24,z),{height:.98,width:1.9,depth:1.4,fallback:chest.children.slice()});
}
 platform(camp.x+3,camp.z,1.6,1.6,.35,'#6e675a');flames.push(box(camp.x+3,.9,camp.z,.4,.7,.4,'#ffc46c'));
 hero=person(s.spawn[0],s.spawn[1],'#b7754f');arsenal.forEach((_,i)=>forge(hero.sword,i));equip(weapon,false);dress(hero,'player');npc=person(camp.x,camp.z,'#657e4b');box(0,2.2,0,1,.2,1,'#8d9c63',npc.p);npcMark=box(camp.x,3,camp.z,.18,.55,.18,'#ffdf82');box(camp.x,2.55,camp.z,.18,.18,.18,'#ffdf82');
 optionalModel('ranger',npc.p,{height:2.3,width:2.1,clip:'Idle',fallback:npc.p.children.slice()});
 // A camp tent sits behind the ranger, clear of the interaction area.
 const tent=group(camp.x-2.6,0,camp.z-2.8);physics.add(tent.position.x,1.23,tent.position.z,3.22,2.46,2.94);
 optionalModel('lodge',tent,{native:true,snow:s.biome==='snow',onReady:({model})=>{model.traverse(o=>{if(o.isMesh)occluders.push(o);});}});
 if(['forest','marsh','coast','snow'].includes(s.biome)){
  for(const side of [-1,1]){const x=camp.x+side*6,z=camp.z+4;if(Math.abs(x)>62||Math.abs(z)>62||!physics.allowed(x,z,0,.3,.6))continue;optionalModel('rabbit',group(x,0,z),{height:.53,clip:'Idle',roam:{x,z,phase:side*2+3}});}
 }
 s.items.forEach(([x,z])=>{platform(x,z,1.7,1.7,.3,s.stone);items.push({x,z,m:crystalModel(x,z,s.crystal),taken:false});const m=items.at(-1).m;m.visible=false;optionalModel('crystal',m,{height:1.58,width:1.68,y:-.87,tint:s.crystal,fallback:m.children.slice()});});platform(...s.key,1.7,1.7,.3,s.stone);keyItem={x:s.key[0],z:s.key[1],m:keyModel(...s.key),taken:false};keyItem.m.visible=false;
 s.switches.forEach(([x,z],i)=>switches.push(switchModel(x,z,i)));
 buildTower(...s.tower,s);
 optionalModel('arch',group(gate.x,0,gate.z-1.16),{native:true});
 if(['forest','coast','marsh','night'].includes(s.biome)){
  for(const side of [-1,1])for(const [x,z] of [[s.spawn[0]+side*2.8,s.spawn[1]-.5],[gate.x+side*3.68,gate.z],[camp.x+side*1.85,camp.z+1.6]]){
   const bed=group(x,0,z);bed.rotation.y=rand()*6;bed.scale.setScalar(.82+rand()*.32);optionalModel('bank',bed,{native:true});
  }
 }
 }
 s.guards.forEach(([x,z],i)=>{const e=person(x,z,isPalace?'#8b2622':'#587183',true);e.role=s.isBoss&&i===s.guards.length-1?'commander':(level>=2||isPalace)&&i%3===1?'ranged':(level>=1||isPalace)&&i%3===0?'duelist':'shield';forge(e.sword,e.role==="commander"?2:e.role==="duelist"?1:0,true);e.hp=s.difficulty.hp+(e.role==='commander'?7:0);e.max=e.hp;e.breakHits=0;e.resistance=0;e.bossPhase=false;if(isPalace)e.p.scale.setScalar(e.role==='commander'?.84:.68);else if(e.role==='commander')e.p.scale.setScalar(1.22);if(e.role==='commander')box(0,2.25,0,.9,.15,.85,'#edcc83',e.p);if(e.role==='ranged'){e.shield.visible=false;box(.1,.4,0,.25,1.2,.2,'#9e82ba',e.sword);}e.home={x,z};e.state='patrol';e.timer=.7+i*.4;e.cooldown=0;e.index=i;const bar=box(0,2.7,0,.8,.08,.08,'#e38268',e.p);e.bar=bar;dress(e,({shield:'sentry',duelist:'elite',commander:'chief',ranged:'caster'})[e.role]);enemies.push(e);});
 traps=createTraps(world,physics,s,level,rand);
 atmosphere=decorateWorld(T,world,s,palette,hero,npc,enemies,items,gate,goal);
 scenery=createScenery({world,spec:s,level,hero:hero.p,scene});
 telegraphs=createTelegraphs(world);
 gear=createGear({hero,weapon});
 yaw=0;pitch=.43;hero.p.rotation.y=Math.PI;camY=hero.p.position.y;camDist=viewRange;const initEye=isPalace?1.28:1.86;camera.position.set(hero.p.position.x,camY+initEye+Math.sin(pitch)*camDist,hero.p.position.z+Math.cos(pitch)*camDist);if(isPalace&&sun.target){const sx=Math.round(hero.p.position.x/2)*2,sz=Math.round(hero.p.position.z/2)*2;sun.target.position.set(sx,0,sz);sun.position.set(sx-55,115,sz+45);}update();levelText();
}
function levelText(){const s=specs[level],isPalace=level===PALACE_INDEX;$('#location').innerHTML=isPalace?tr(`特别关卡 <i>·</i> ${s.name}<span>${lastPalaceZone||s.subtitle}</span>`):tr(`第 ${level+1} / ${CAMPAIGN_COUNT} 关 <i>·</i> ${s.name}<span>${s.subtitle}</span>`);$('#quest h2').textContent=tr(s.quest);$('#intro .eyebrow').textContent=tr(isPalace?'特别关卡':'第 '+(level+1)+' / '+CAMPAIGN_COUNT+' 关');$('#chapterName').textContent=tr(s.name);$('#chapterSubtitle').textContent=tr(s.subtitle);$('#trackName').textContent=tr('♪ '+TRACKS[level].name);$('#crystalTotal').textContent=tr(items.length);$('#campaignProgress').textContent=tr(isPalace?'特别关卡 · 故宫巡游':'关卡 '+(level+1)+' / '+CAMPAIGN_COUNT+(s.isBoss?' · 统领关卡':''));if($('#palaceBtn'))$('#palaceBtn').textContent=tr(isPalace?'返回主线':'故宫巡游');
}
function remaining(){return enemies.filter(e=>e.hp>0);}function distance(o){return Math.hypot(hero.p.position.x-o.x,hero.p.position.z-o.z);}
let toastTimer;function toast(text){$('#toast').textContent=tr(text);$('#toast').style.opacity=1;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').style.opacity=0,2300);}
function setPaused(value,conversation=false){paused=value;$('#pause').textContent=tr(paused?'▶ 继续':'Ⅱ 暂停');audio.conversation=conversation;audio.run(playing&&(!paused||conversation));}
function voiceQuest(){const s=specs[level];if(audio.voice.en)return audio.voice.briefing(s,accepted);if(level===PALACE_INDEX)return accepted?'旅人，沿紫禁城中轴线一路向北，收集玉玺晶石与金钥匙，小心禁军统领。':'欢迎来到故宫巡游。自午门跨过内金水桥，依次游览太和殿、中和殿、保和殿、后三宫与御花园，最后登上神武门城楼点亮明灯。';return accepted?'旅人，记住：观察守卫的蓄力，及时闪避。抓住破绽，再出剑。':({forest:'你来了。林子里那座灯塔，已经很久没亮过了。',marsh:'雨声会盖住脚步。过桥的时候，当心背后。',coast:'听见潮声了吗？海上的人，正等着这束光。',night:'星光照不到塔底。旅人，把灯点起来吧。',desert:'风沙又起了。我们得赶在天黑前点灯。',volcanic:'脚下的岩石还烫着。别在这里久留。',snow:'手还暖和吗？雪越下越大了。'}[s.biome])+'请找回'+s.items.length+'枚晶石和金色钥匙。'+(s.switches.length?'启动'+s.switches.length+'座符文机关。':'')+'击败守卫，点亮灯塔。'+(s.isBoss?'这里的统领十分危险。小心它的重盾与反击。':'');}
function dialog(label,title,text,button,fn=()=>{}){currentDialog={label,title,text,button};setPaused(true,label.includes('伊恩'));$('#dialogLabel').textContent=tr(label);$('#dialogTitle').textContent=tr(title);$('#dialogText').textContent=tr(text);$('#dialogButton').textContent=tr(button);$('#dialog').classList.remove('hidden');audio.speak(label.includes('伊恩')?voiceQuest():title+'。'+text,{kind:label.includes('伊恩')?'guide':'narrator',force:true});$('#dialogButton').onclick=()=>{currentDialog=null;$('#dialog').classList.add('hidden');audio.stopVoice();setPaused(false);fn();};}
function update(){const switchesDone=switches.every(s=>s.on),deadEnemies=remaining().length===0;$('#health').style.width=hp+'%';$('#hp').textContent=tr(hp+' / 100');$('#count').textContent=tr(collected);$('#keyState').textContent=tr(hasKey?'金钥匙 ✓':'金钥匙 未获得');$('#potion small').textContent=tr((inputMode==='gamepad'?'LB / L1':'Q')+' · 药水 × '+potions);const rows=[['接受守林人的委托',accepted],['收集晶石 '+collected+' / '+specs[level].items.length,collected===specs[level].items.length],['找到金色钥匙',hasKey],...(switches.length?[['点亮机关 '+switches.filter(s=>s.on).length+' / '+switches.length,switchesDone]]:[]),['击败守卫 '+(specs[level].guards.length-remaining().length)+' / '+specs[level].guards.length,deadEnemies],['用钥匙开启塔门',doorUnlocked],['进入灯塔，登顶点亮灯芯',won]];$('#steps').innerHTML=tr(rows.map(([s,d])=>`<div class="${d?'done':''}">${d?'✓':'○'} ${s}</div>`).join(''));$('#objective').textContent=tr(won?'灯塔已点亮':!accepted?'探索地图，找到守林人':collected<specs[level].items.length?'寻找晶石和钥匙':!hasKey?'寻找金色钥匙':!switchesDone?'点亮两座机关柱':!deadEnemies?'击败守卫：绕盾侧击，蓄力时后退':doorUnlocked?'沿内部楼梯登顶，点亮灯芯':'用钥匙开门，进入灯塔登顶');}
function labels(){update();}
function useKeyboard(){if(inputMode!=='keyboard'){inputMode='keyboard';labels();}}
function facing(p,q){const d=new T.Vector3(q.x-p.position.x,0,q.z-p.position.z).normalize();return Math.sin(p.rotation.y)*d.x+Math.cos(p.rotation.y)*d.z;}
const sightRay=new T.Raycaster();function clearSight(a,b){const from=new T.Vector3(a.x,a.y+1.2,a.z),to=new T.Vector3(b.x,b.y+1.2,b.z),d=from.distanceTo(to);sightRay.set(from,to.sub(from).normalize());sightRay.far=d-.25;return sightRay.intersectObjects(occluders,false).length===0;}
function burst(position,color,count=8){for(let i=0;i<count;i++){const m=box(position.x,position.y+1.2,position.z,.09,.09,.09,color);m.castShadow=false;combatEffects.push({m,life:.38,max:.38,v:new T.Vector3((Math.random()-.5)*4,2+Math.random()*2,(Math.random()-.5)*4)});}}
function swing(heavy=false){
 if(!accepted){toast('先找到守林人，接受委托');return;}
 if(attack>0){if(attack<attackDuration*.65)queuedAttack=heavy;return;}
 combo=heavy?0:(comboWindow>0?(combo+1)%3:0);attackKind=heavy?'heavy':['slash','reverse',weapon===2?'cleave':'thrust'][combo];attackDuration=heavy?.85:combo===2?.6:.48;attackDuration*=arsenal[weapon].rate;attack=attackDuration;hitDone=false;comboWindow=1.1;queuedAttack=null;audio.effect(heavy?'heavy':'swing');audio.tone([435,730,146][weapon],.31,.09,'triangle',.04);

}
function strike(){const heavy=attackKind==='heavy',range=arsenal[weapon].reach+(heavy?3.15:attackKind==="thrust"?3.3:2.8);for(const e of remaining()){
 if(distance({x:e.p.position.x,z:e.p.position.z})>range||Math.abs(hero.p.position.y-e.p.position.y)>1.5||facing(hero.p,e.p.position)<(attackKind==='thrust'?.55:.08)||!clearSight(hero.p.position,e.p.position))continue;
 const blocked=e.role!=='ranged'&&e.state==='guard'&&facing(e.p,hero.p.position)>.2;
 if(blocked&&!heavy){audio.effect('block');burst(e.p.position,'#b2eaff',6);shake=.08;toast('被盾牌格挡！重击 H / Y 可破盾');continue;}
 if(blocked&&heavy){e.breakHits++;if(e.role==='commander'&&e.breakHits%2===1){audio.effect('block');burst(e.p.position,'#ffc781',8);toast('统领重盾！连续两次重击才可破盾');e.state='windup';e.attackStyle=2;e.timer=.45;continue;}}const amount=weapon===2?(heavy?(blocked?2:3):attackKind==='cleave'?3:2):blocked?1:(heavy||attackKind==='thrust'?2:1);e.hp=Math.max(0,e.hp-amount);e.state='stagger';e.timer=e.resistance>0?.12:heavy?(e.role==='commander'?.55:.85):.4;e.resistance=1.7;e.hitTime=.35;e.hitDirection=combo%2?-1:1;hitPause=heavy?.075:.045;shake=heavy?.25:.12;audio.effect(heavy?'heavy':'hit');burst(e.p.position,heavy?'#ffe5a1':'#fff7cd',heavy?14:8);
 const delta=e.p.position.clone().sub(hero.p.position).setY(0).normalize();physics.move(e.p.position,delta.x*(heavy?.8:.35),delta.z*(heavy?.8:.35),{others:remaining().filter(o=>o!==e).map(o=>({x:o.p.position.x,z:o.p.position.z,r:.5}))});
 e.bar.scale.x=Math.max(.01,.8*e.hp/e.max);if(e.hp<=0){e.p.visible=false;toast('守卫已被击败');hp=Math.min(100,hp+8);}else toast(blocked?'重击破盾！守卫失衡':(attackKind==='thrust'?'突刺命中':heavy?'重击命中':'斩击命中')+' · 守卫 '+e.hp+' / '+e.max);update();if(attackKind==='thrust')break;
}}
function animateAttack(){
 hero.right.position.z=0;hero.right.rotation.z=0;hero.sword.rotation.set(0,0,0);hero.p.rotation.z=0;
 if(attack<=0){hero.right.rotation.x=.1;return;}
 const t=1-attack/attackDuration,sweep=Math.sin(t*Math.PI),release=T.MathUtils.smoothstep(t,.19,.69);
 if(attackKind==='slash'){hero.right.rotation.x=-2.1+release*1.7;hero.right.rotation.z=-.8+sweep*1.7;hero.sword.rotation.x=.8+release*1.6;hero.p.rotation.z=-sweep*.09;}
 else if(attackKind==='reverse'){hero.right.rotation.x=-1.3+release*.9;hero.right.rotation.z=1.2-sweep*2.1;hero.sword.rotation.x=1.2+release*1.2;hero.p.rotation.z=sweep*.13;}
 else if(attackKind==='thrust'){hero.right.rotation.x=-1.15;hero.right.position.z=sweep*.6;hero.sword.rotation.x=2.72;hero.p.rotation.z=-sweep*.05;}
 else{hero.right.rotation.x=-2.7+release*2.3;hero.right.rotation.z=.15;hero.sword.rotation.x=.8+release*1.65;hero.left.rotation.x=-sweep*.6;hero.p.rotation.z=-sweep*.12;}
 // Short-lived blade trail makes each arc legible without covering the character.
 if(t>.2&&t<.8){hero.p.updateMatrixWorld(true);const tip=hero.sword.localToWorld(new T.Vector3(0,arsenal[weapon].tip,0));const m=box(tip.x,tip.y,tip.z,.08,.08,.24,attackKind==='heavy'?'#ffcb76':arsenal[weapon].tint);m.castShadow=false;combatEffects.push({m,life:.1,max:.1,v:new T.Vector3()});}
}
function action(k){if(k==='f1'||(helpOpen&&k==='escape')){help(!helpOpen);return;}if(helpOpen)return;if(k==='escape'){if(!$('#dialog').classList.contains('hidden')||!playing||won)return;setPaused(!paused);return;}if(!playing||paused||dead||won)return;
 if(k===' '&&Math.abs(hero.p.position.y-physics.support(hero.p.position.x,hero.p.position.z,hero.p.position.y))<.05)vy=6;
 if(['1','2','3','r','prev'].includes(k)&&attack<=0&&!dodgeTime)equip(k==='r'?weapon+1:k==='prev'?weapon-1:Number(k)-1);
 if(k==='q'){if(potions&&hp<100){potions--;hp=Math.min(100,hp+30);audio.effect('pickup');toast('生命恢复 30 点');update();}else toast(potions?'生命值已满':'药水已用完');}
 if(k==='shift')dodge();if(k==='j')swing();if(k==='h')swing(true);if(k!=='e')return;
 if(distance(camp)<3){dialog(level===PALACE_INDEX?'故宫向导 · 守殿人':'守林人 · 伊恩',accepted?'守卫的盾也有破绽':specs[level].quest,accepted?'举盾时从侧面攻击。看到红色武器蓄力时后退，或者按 K / LT 举盾。收齐晶石、钥匙并击败守卫，才可以开启灯塔。':specs[level].story,accepted?'继续旅程':'接受委托',()=>{if(accepted)return;accepted=true;npcMark.visible=false;items.forEach(c=>c.m.visible=!c.taken);keyItem.m.visible=!hasKey;audio.speak('看，晶石和钥匙都出现了。',{kind:'cue',force:true});toast('委托已接取 · 晶石、钥匙和任务标记已显现');update();});return;}
 if(!accepted){toast('先向营地的守林人接取委托');return;}
 const item=items.find(c=>!c.taken&&distance(c)<2.5);if(item){item.taken=true;item.m.visible=false;collected++;audio.effect('pickup');audio.speak(collected===items.length?'晶石已经集齐。前往灯塔，完成最后的封印。':['找到一枚晶石。继续前行。','晶石的光芒正在汇聚。','又一枚晶石，收入囊中。'][(collected-1)%3],{kind:'cue',key:'crystal-'+collected});toast('获得晶石 · '+collected+' / '+items.length);update();return;}
 if(!hasKey&&distance(keyItem)<2.5){hasKey=true;keyItem.m.visible=false;audio.effect('key');audio.speak('钥匙到手了。灯塔的大门，正等待你开启。',{kind:'cue',key:'key'});toast('获得金色钥匙');update();return;}
 const sw=switches.find(s=>!s.on&&distance(s)<2.5);if(sw){sw.on=true;sw.m.children.forEach(m=>m.material=glow('#8de7ae'));sw.lever.rotation.x=.7;sw.runes.forEach(m=>m.material=glow('#8de7ae'));audio.effect('switch');audio.speak(switches.every(s=>s.on)?'所有机关已经启动。封印正在松动。':'机关已启动。寻找下一座符文石柱。',{kind:'cue',key:'switch-'+switches.filter(s=>s.on).length});toast('机关已点亮 · '+switches.filter(s=>s.on).length+' / '+switches.length);update();return;}
 if(!doorUnlocked&&distance(gate)<2.7){if(!hasKey||collected<items.length||remaining().length||switches.some(s=>!s.on)){toast('需要 '+items.length+' 枚晶石、钥匙、击败所有守卫'+(switches.length?'，并点亮全部机关':''));return;}doorUnlocked=true;door.visible=false;doorExtras.forEach(m=>m.visible=false);physics.boxes=physics.boxes.filter(b=>b!==doorCollider);occluders=occluders.filter(m=>m!==door);toast('塔门已开启 · 进入灯塔，沿楼梯登顶');audio.speak('塔门已经开启。登上塔顶，点亮灯芯。',{kind:'cue',force:true});update();return;}
 if(doorUnlocked&&distance(goal)<2.2&&Math.abs(hero.p.position.y-goal.y)<.6){won=true;progress?.win(level);beam.visible=true;towerLight.children.forEach(m=>m.material=glow('#fff4b0'));audio.resolve?.();audio.effect('win');update();if(level===PALACE_INDEX){dialog('特别关卡','紫禁城巡游圆满完成','你沿着紫禁城中轴线，自午门穿越内金水桥、太和殿、中和殿、保和殿、后三宫与御花园，最终登上神武门城楼点亮明灯！','再次巡游',()=>{buildLevel(PALACE_INDEX);toast('已进入特别关卡·故宫巡游，先在午门内与向导交谈');});return;}saveCheckpoint(Math.min(level+1,CAMPAIGN_COUNT-1));if(level<CAMPAIGN_COUNT-1)dialog('第'+(level+1)+'章完成',specs[level].name+'的灯塔已点亮','你登上塔顶，唤醒了灯芯。远方还有一座灯塔等待你，下一站：'+specs[level+1].name+'。','前往'+specs[level+1].name,()=>{buildLevel(level+1);toast('已抵达'+specs[level].name+'，前往营地接取新委托');audio.speak('前方是'+specs[level].name+'。'+specs[level].subtitle+'，新的旅程已经开启。',{kind:'narrator',force:true});});else{completed=true;dialog('二十关冒险完成','二十座灯塔，同一个黎明','从翡翠谷到曙光之城，二十座灯塔已全部点亮。你击败了四位统领，终结了永夜。','重新开始冒险',()=>{saveCheckpoint(0);buildLevel(0);elapsed=0;});}}
}
function dodge(){if(dodgeCooldown>0||dodgeTime>0)return;dodgeTime=.26;dodgeCooldown=1.5;let x=(keys.d?1:0)-(keys.a?1:0)+padMove.x,z=(keys.s?1:0)-(keys.w?1:0)+padMove.y;if(Math.hypot(x,z)>.1)dodgeVector.set(x*Math.cos(yaw)+z*Math.sin(yaw),0,-x*Math.sin(yaw)+z*Math.cos(yaw)).normalize();else dodgeVector.set(-Math.sin(hero.p.rotation.y),0,-Math.cos(hero.p.rotation.y));audio.effect('swing');toast('闪避');}
function damage(amount,e,groundTrap=false){if(hurt>0||dodgeTime>0)return;const blocked=!groundTrap&&guardHeld&&guardEnergy>0&&facing(hero.p,e.p.position)>.1;
 if(blocked&&guardAge<.15){e.state='stagger';e.timer=1.0;guardEnergy=Math.min(100,guardEnergy+10);burst(e.p.position,'#b8efff',12);audio.effect('block');toast('精准格挡！守卫失衡');return;}
 if(blocked){guardEnergy=Math.max(0,guardEnergy-28-Math.min(level,20)*.85);if(guardEnergy===0){guardBroken=1.25;guardHeld=false;toast('盾牌失衡！后退恢复盾值');audio.speak('盾牌失衡！立即后退。',{kind:'combat',key:'shield-break'});}}
 hp=Math.max(0,hp-(blocked?Math.ceil(amount*.28):amount));hurt=.58;audio.effect(blocked?'block':'hurt');toast(groundTrap?(audio.voice.en?'Ground trap! Jump or move away.':'踩中地面陷阱！跳跃或离开危险区域'):blocked?'盾牌挡住攻击 · 盾值 '+Math.round(guardEnergy):'受到攻击！Shift / B 闪避或举盾');update();
 if(!hp){dead=true;dialog('旅程暂时结束','返回营地','晶石、钥匙和机关进度会保留。不要持续站着举盾：观察蓄力，及时闪避或精准格挡。统领重盾需要连续两次重击。','在营地重新出发',()=>{guardEnergy=100;guardBroken=0;dodgeTime=0;projectiles.forEach(p=>world.remove(p.m));projectiles=[];dead=false;hero.p.visible=true;hp=100;potions=Math.max(potions,1);hero.p.position.set(specs[level].spawn[0],0,specs[level].spawn[1]);camY=0;camDist=viewRange;remaining().forEach(e=>{e.p.position.set(e.home.x,0,e.home.z);e.state='patrol';e.timer=1;});update();});}}
function launch(e){const origin=e.p.position.clone().add(new T.Vector3(0,1.45,0)),target=hero.p.position.clone().add(new T.Vector3(0,1.2,0)),m=box(origin.x,origin.y,origin.z,.32,.32,.32,e.role==='commander'?'#ffb57c':'#dcadff');m.material=new T.MeshBasicMaterial({color:e.role==='commander'?'#ffb57c':'#dcadff'});projectiles.push({m,v:target.sub(origin).normalize().multiplyScalar(12+Math.min(level,20)*.2),owner:e,life:3.5});audio.tone(300,.16,.2,'triangle');}
function updateProjectiles(dt){for(let i=projectiles.length-1;i>=0;i--){const b=projectiles[i],old=b.m.position.clone(),travel=b.v.clone().multiplyScalar(dt),length=travel.length();if(length){sightRay.set(old,travel.clone().normalize());sightRay.far=length+.1;}const wallHit=length&&sightRay.intersectObjects(occluders,false).length>0;b.m.position.add(travel);b.m.rotation.x+=dt*8;b.m.rotation.z+=dt*5;b.life-=dt;const hit=b.m.position.distanceTo(hero.p.position.clone().add(new T.Vector3(0,1.2,0)))<.8;if(hit)damage(18+Math.floor(Math.min(level,20)*.8),b.owner);if(hit||wallHit||b.life<=0){if(wallHit)burst(b.m.position,'#cda9ff',3);world.remove(b.m);projectiles.splice(i,1);}}}
function enemyAI(e,dt){if(e.hp<=0)return;const pos=e.p.position,h=hero.p.position,d=specs[level].difficulty,dist=pos.distanceTo(h);e.timer-=dt;e.resistance=Math.max(0,e.resistance-dt);let walking=false;
 if(e.role==='commander'&&!e.bossPhase&&e.hp<=e.max*.6){e.bossPhase=true;e.state='guard';e.timer=.15;burst(pos,'#ffb576',16);toast('统领进入第二阶段！出手更快');audio.speak('统领的力量正在觉醒。注意连续攻击！',{kind:'combat',key:'boss-phase'});audio.effect('heavy');}
 const windup=d.windup*(e.bossPhase?.68:1),speed=d.speed*(e.role==='duelist'?1.24:e.bossPhase?1.2:1),move=(tx,tz,rate)=>{const len=Math.hypot(tx-pos.x,tz-pos.z);if(len>.1){physics.move(pos,(tx-pos.x)/len*rate*dt,(tz-pos.z)/len*rate*dt,{others:[{x:h.x,z:h.z,r:.55},...remaining().filter(o=>o!==e).map(o=>({x:o.p.position.x,z:o.p.position.z,r:o.role==='commander'?.65:.48}))],radius:e.role==='commander'?.64:.48,height:e.role==='commander'?2.8:2.35});walking=true;}};
 if(e.state==='stagger'){if(e.timer<=0){e.state='guard';e.timer=.25;}}
 else if(!accepted||dist>d.alert){e.state='patrol';const tx=e.home.x+Math.sin(time*.4+e.index)*1.5,tz=e.home.z+Math.cos(time*.4+e.index)*1.5;move(tx,tz,.9);e.p.rotation.y=Math.atan2(tx-pos.x,tz-pos.z);}
 else{if(e.state==='patrol'){e.state='guard';e.timer=.3;}if(e.state==='guard'){
 e.p.rotation.y=Math.atan2(h.x-pos.x,h.z-pos.z);if(e.role==='ranged'){if(dist<6){const away=pos.clone().sub(h).setY(0).normalize();move(pos.x+away.x*3,pos.z+away.z*3,speed);}else if(dist>12)move(h.x,h.z,speed);if(e.timer<=0&&dist<15&&clearSight(pos,h)){e.state='windup';e.attackStyle=3;e.timer=windup+.1;}}
 else{if(dist>2.1){const flank=(level>=1||level===PALACE_INDEX)?(e.index%2?1.8:-1.2):0,angle=Math.atan2(pos.x-h.x,pos.z-h.z);move(h.x+Math.cos(angle)*flank,h.z-Math.sin(angle)*flank,speed);}if(e.timer<=0&&e.bossPhase&&dist>6.5&&dist<14&&clearSight(pos,h)){e.state='windup';e.attackStyle=3;e.timer=windup+.1;}else if(e.timer<=0&&dist<3.35&&clearSight(pos,h)){e.state='windup';e.attackStyle=(e.attacks||0)%3;e.attacks=(e.attacks||0)+1;e.timer=windup;}}}
 else if(e.state==='windup'&&e.timer<=0){e.state='strike';e.timer=.26;if(e.attackStyle===3)launch(e);else if(dist<(e.attackStyle===2?2.7:3.1)&&facing(e.p,h)>.22&&clearSight(pos,h))damage(d.damage+(e.role==='commander'?8:0),e);}
 else if(e.state==='strike'&&e.timer<=0){if((e.bossPhase||(e.role==='duelist'&&(level>=4||level===PALACE_INDEX)))&&e.attackStyle!==3){e.state='followup';e.timer=.4;e.p.rotation.y=Math.atan2(h.x-pos.x,h.z-pos.z);}else{e.state='recover';e.timer=e.role==='ranged'?1.15:d.recover;}}
 else if(e.state==='followup'&&e.timer<=0){if(dist<3.3&&facing(e.p,h)>.15&&clearSight(pos,h))damage(d.damage,e);e.state='recover';e.timer=d.recover;}
 else if(e.state==='recover'&&e.timer<=0){e.state='guard';e.timer=.2+(e.index%3)*.12;}}
 e.hitTime=Math.max(0,(e.hitTime||0)-dt);e.p.rotation.z=e.hitTime>0?Math.sin(e.hitTime/.35*Math.PI)*.18*(e.hitDirection||1):0;pos.y=physics.support(pos.x,pos.z,pos.y);e.legL.rotation.x=walking?Math.sin(time*9)*.45:0;e.legR.rotation.x=-e.legL.rotation.x;
 const bash=e.attackStyle===2&&(e.state==='windup'||e.state==='strike'),ranged=e.attackStyle===3;e.left.rotation.x=bash?(e.state==='strike'?-1.7:-.8):e.state==='guard'?-1.25:0;e.left.position.z=bash&&e.state==='strike'?.45:0;e.right.rotation.x=ranged&&e.state==='windup'?-1.3:bash?.15:e.state==='windup'?-2.5:e.state==='strike'?-.4:e.state==='stagger'?-.4:.2;e.sword.rotation.x=e.state==='strike'&&!bash?2.05:0;e.right.rotation.z=!bash&&e.state==='strike'?(e.attackStyle===1?-1.2:1.2):e.state==='windup'?.3:0;e.sword.children[0].material=material(e.state==='windup'||e.state==='followup'?'#ed6956':'#d7e7e7');e.bar.material=material(e.bossPhase?'#ee8b51':e.state==='guard'?'#8bb6d7':e.state==='windup'?'#ef6b58':'#e4ad72');
}
function control(dt){if(progress?.isOpen()){gamepad.poll(false);return;}const state=gamepad.poll(!document.hidden&&document.hasFocus());padMove=state.move;const status=state.pad?'手柄已连接 · Start 暂停 · Y / △ 重击':state.unsupported?'请将手柄切换为标准 / XInput 模式':'连接手柄后按任意键启用';$('#controllerStatus').textContent=tr(status);if(state.disconnected&&inputMode==='gamepad'){inputMode='keyboard';labels();if(playing&&!paused&&!won)setPaused(true);toast('手柄已断开，游戏暂停');}if(state.active&&inputMode!=='gamepad'){inputMode='gamepad';labels();}const pressed=i=>state.pressed.includes(i);const holding=(!!keys.k||!!state.pad?.buttons[6]?.pressed)&&guardEnergy>0&&guardBroken<=0&&dodgeTime<=0;guardAge=holding?(guardHeld?guardAge+dt:0):0;guardHeld=holding;
 if(pressed(8)){help(!helpOpen);return;}if(helpOpen){if(pressed(1)||pressed(0))help(false);return;}if(!$('#intro').classList.contains('hidden')){if(pressed(0)||pressed(9))$('#start').onclick();return;}if(!$('#dialog').classList.contains('hidden')){if(pressed(0))$('#dialogButton').onclick();return;}if(pressed(9)){action('escape');return;}if(playing&&!paused&&!won){yaw-=state.look.x*2.2*dt;pitch=Math.max(.075,Math.min(1.1,pitch+state.look.y*1.5*dt));if(pressed(0))action(' ');if(pressed(2))action('e');if(pressed(3))action('h');if(pressed(7)||pressed(5))action('j');if(pressed(1))action('shift');if(pressed(12))zoomView(-.75);if(pressed(13))zoomView(.75);if(pressed(14))action('prev');if(pressed(15))action('r');if(pressed(4))action('q');}}
let drag=false,lastX=0,lastY=0;const canvas=$('#world');canvas.addEventListener('pointerdown',e=>{e.preventDefault();globalThis.getSelection?.()?.removeAllRanges?.();useKeyboard();audio.unlock();drag=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId);});document.addEventListener?.('selectstart',e=>e.preventDefault());document.addEventListener?.('dragstart',e=>e.preventDefault());canvas.addEventListener('pointermove',e=>{if(drag){yaw-=(e.clientX-lastX)*.006;pitch=Math.max(.075,Math.min(1.1,pitch+(e.clientY-lastY)*.004));lastX=e.clientX;lastY=e.clientY;}});canvas.addEventListener('pointerup',()=>drag=false);canvas.addEventListener('pointercancel',()=>drag=false);
addEventListener('keydown',e=>{if(progress?.isOpen()||e.defaultPrevented)return;if(e.target?.tagName==='BUTTON'&&['Enter',' '].includes(e.key)&&(!playing||helpOpen))return;if(e.key==='F1')e.preventDefault();if(helpOpen){if(['F1','Escape','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)help(false);}return;}useKeyboard();audio.unlock();if([' ','ArrowUp','ArrowDown'].includes(e.key))e.preventDefault();keys[e.key.toLowerCase()]=true;if(!e.repeat){if(!$('#intro').classList.contains('hidden')&&e.key==='Enter')$('#start').onclick();else if(!$('#dialog').classList.contains('hidden')&&e.key==='Enter')$('#dialogButton').onclick();else action(e.key.toLowerCase());}});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);addEventListener('blur',()=>{for(const k in keys)keys[k]=false;drag=false;padMove={x:0,y:0};guardHeld=false;if(playing&&!paused&&!won)setPaused(true);});
document.querySelectorAll('[data-key]').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();useKeyboard();audio.unlock();keys[b.dataset.key]=true;action(b.dataset.key);b.setPointerCapture(e.pointerId);};b.onpointerup=b.onpointercancel=()=>keys[b.dataset.key]=false;});
$('#start').onclick=()=>{$('#intro').classList.add('hidden');playing=true;setPaused(false);audio.unlock();toast('探索山谷，寻找守林人接取委托');audio.speak('旅人，先去找守林人伊恩吧。他知道怎么点亮灯塔。',{kind:'narrator',force:true});setTimeout(()=>{if(audio.enabled&&audio.ctx&&audio.ctx.state!=='running')toast('点击右上角声音按钮，启用配音和配乐');},1200);};$('#pause').onclick=()=>action('escape');$('#sound').onclick=()=>{$('#sound').textContent=tr(audio.toggle()?'♪ 声音开':'♪ 声音关');audio.run(playing&&!paused);if(audio.enabled)audio.speak('声音已开启。旅人，继续你的冒险吧。',{kind:'preview',force:true});};$('#voice').onclick=()=>{audio.voiceEnabled=!audio.voiceEnabled;$('#voice').textContent=tr(audio.voiceEnabled?'配音开':'配音关');if(!audio.voiceEnabled)audio.stopVoice();};
$('#volumeToggle').onclick=()=>{const panel=$('#volumePanel');const open=panel.classList.contains('hidden');panel.classList.toggle('hidden');$('#volumeToggle').setAttribute('aria-expanded',String(open));};
for(const kind of ['music','voice','effects']){const slider=$('#'+kind+'Volume');slider.value=Math.round(audio[kind+'Volume']*100);$('#'+kind+'Value').textContent=slider.value+'%';slider.oninput=()=>{audio.setVolume(kind,slider.value/100);$('#'+kind+'Value').textContent=slider.value+'%';};slider.onchange=()=>{audio.unlock();if(kind==='voice')audio.speak('旅人，山谷的灯火正等着你。',{kind:'preview',force:true});};}
function voiceOptions(state={}){const list=state.voices||audio.voice.voices;const select=$('#voiceChoice');const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));select.innerHTML='<option value="auto">'+tr('自动选择普通话音色')+'</option>'+list.map(v=>'<option value="'+escape(v.voiceURI||v.name)+'">'+escape(v.name)+'</option>').join('');select.value=list.some(v=>(v.voiceURI||v.name)===audio.voice.choice)?audio.voice.choice:'auto';$('#voiceStatus').textContent=tr(state.error?'语音未能播放，请选择其他音色':list.length?'已检测到 '+list.length+' 个中文音色':'当前设备未提供中文音色，字幕仍可阅读');}
audio.onVoiceState=state=>{if(state.voices||state.error)voiceOptions(state);};voiceOptions();$('#voiceChoice').onchange=()=>{audio.voice.setChoice($('#voiceChoice').value);audio.speak('旅人，愿星光照亮你的归途。',{kind:'preview',force:true});};$('#voiceSpeed').value=Math.round(audio.voice.speed*100);$('#voiceSpeedValue').textContent=tr($('#voiceSpeed').value+'%');$('#voiceSpeed').oninput=()=>{audio.voice.setSpeed($('#voiceSpeed').value/100);$('#voiceSpeedValue').textContent=tr($('#voiceSpeed').value+'%');};$('#voicePreview').onclick=()=>audio.speak('旅人，山谷的微光正在苏醒。带上你的剑与盾，继续前行吧。',{kind:'preview',force:true});$('#replayVoice').onclick=()=>{
 if(!currentDialog)return;
 const {label,title,text}=currentDialog,guide=label.includes('伊恩');
 audio.speak(guide?voiceQuest():title+'。'+text,{kind:guide?'guide':'narrator',force:true});
};
const map=$('#map').getContext('2d');function drawMap(){const s=specs[level],isPalace=s.biome==='palace',span=isPalace?456:140;map.fillStyle=isPalace?'#695b4e':s.biome==='desert'?'#806947':s.biome==='snow'?'#688796':'#244642';map.fillRect(0,0,170,170);const xy=(x,z)=>[(x+span/2)/span*170,(z+span/2)/span*170];if(isPalace){const rect=(x,z,w,d,c)=>{map.fillStyle=c;const [a,b]=xy(x-w/2,z-d/2),[c2,d2]=xy(x+w/2,z+d/2);map.fillRect(a,b,Math.max(1.5,c2-a),Math.max(1.5,d2-b));};map.strokeStyle='#327f94';map.lineWidth=4;const [mx0,mz0]=xy(-168,-216),[mx1,mz1]=xy(168,216);map.strokeRect(mx0,mz0,mx1-mx0,mz1-mz0);rect(0,0,316,412,'#8d7c68');map.strokeStyle='#a32822';map.lineWidth=2.5;const [x0,z0]=xy(-158,-206),[x1,z1]=xy(158,206);map.strokeRect(x0,z0,x1-x0,z1-z0);rect(0,158,312,9,'#3a8fa6');for(const [px,pz,pw,pd,col] of [[0,188,54,10,'#e8b32b'],[0,124,38,8,'#e8b32b'],[0,46,50,22,'#ffd147'],[0,10,18,18,'#ffd147'],[0,-22,40,18,'#ffd147'],[0,-82,36,16,'#e8b32b'],[0,-108,15,15,'#e8b32b'],[0,-132,33,14,'#e8b32b'],[0,-168,15,11,'#548f5f'],[0,-196,32,16,'#e8b32b'],[110,114,28,13,'#e8b32b'],[110,82,24,11,'#2d6d60'],[118,42,24,26,'#2f8f5b'],[-110,114,28,13,'#e8b32b'],[-110,82,24,11,'#e8b32b'],[-46,-85,18,22,'#e8b32b'],[72,-104,48,66,'#c99c30'],[-84,-104,40,66,'#c99c30'],[128,-96,30,90,'#d4a234'],[-128,-102,30,90,'#d4a234'],[128,-42,24,4,'#3c9ec4'],[-24,-166,10,10,'#4f8b58'],[24,-166,10,10,'#4f8b58']])rect(px,pz,pw,pd,col);}else if(s.biome==='forest'||s.biome==='marsh'||s.biome==='coast'){map.strokeStyle='#64a6b1';map.lineWidth=7;map.beginPath();map.moveTo(...xy(-70,-8));map.lineTo(...xy(70,-8));map.stroke();}function dot(x,z,c,r){map.fillStyle=c;map.beginPath();map.arc(...xy(x,z),r,0,7);map.fill();}for(const [x,z] of s.hills){map.strokeStyle='#9fa879';map.lineWidth=1;for(const r of [4,8]){map.beginPath();map.arc(...xy(x,z),r,0,7);map.stroke();}}for(const [x,z] of s.caves)dot(x,z,'#111f25',4);dot(camp.x,camp.z,'#d8bd76',4);if(accepted)dot(goal.x,goal.z,won?'#fff6b0':'#a9c9c6',5);items.filter(c=>accepted&&!c.taken).forEach(c=>dot(c.x,c.z,specs[level].crystal,3));if(accepted&&!hasKey)dot(keyItem.x,keyItem.z,'#ffd56a',4);switches.filter(()=>accepted).forEach(s=>dot(s.x,s.z,s.on?'#89e2ad':'#cb96ee',3));remaining().filter(()=>accepted).forEach(e=>dot(e.p.position.x,e.p.position.z,'#ee8a72',3));for(const t of traps)dot(t.x,t.z,t.state==='active'?'#ff5037':'#e6ac54',2);dot(hero.p.position.x,hero.p.position.z,'#fff',4);$('#mapLabel').textContent=tr(isPalace?(lastPalaceZone||specs[level].name):specs[level].name);}
function npcGuidance(){$('#npcGuide').style.display='none';$('#npcLabel').style.display='none';}
function prompt(){let text='';if(distance(camp)<3)text='E · 与守林人交谈';else if(accepted&&items.some(c=>!c.taken&&distance(c)<2.5))text='E · 收集晶石';else if(accepted&&!hasKey&&distance(keyItem)<2.5)text='E · 拾取金色钥匙';else if(accepted&&switches.some(s=>!s.on&&distance(s)<2.5))text='E · 点亮机关';else if(accepted&&!doorUnlocked&&distance(gate)<2.7)text='E · 用钥匙开启塔门';else if(doorUnlocked&&distance(goal)<2.2&&Math.abs(hero.p.position.y-goal.y)<.6)text='E · 点亮塔顶灯芯';else if(accepted&&remaining().some(e=>distance({x:e.p.position.x,z:e.p.position.z})<4))text='J 连击 · H 重击破盾 · K 举盾';if(!text&&physics.edgeDistance(hero.p.position)<1.6)text='已到达山谷边界 · 请返回谷内';if(inputMode==='gamepad')text=text.replace('E ·','X / □ ·').replace('J 连击 · H 重击破盾 · K 举盾','RT 连击 · Y 重击 · LT 举盾');$('#prompt').textContent=tr(text);$('#prompt').style.display=text?'block':'none';}
let viewRange=9.6,camY=0,camDist=9.6;
function zoomView(delta){
 viewRange=T.MathUtils.clamp(viewRange+delta,5.5,level===PALACE_INDEX?28:15);
}
canvas.addEventListener('wheel',e=>{
 if(!playing||paused)return;
 e.preventDefault();zoomView(Math.sign(e.deltaY)*.6);
},{passive:false});
const cameraRay=new T.Raycaster();let previous=performance.now();function loop(now){requestAnimationFrame(loop);const dt=Math.min((now-previous)/1000,.04);previous=now;time+=dt;control(dt);updateModels(dt);
 if(playing&&!paused&&!dead&&!won){elapsed+=dt;guardBroken=Math.max(0,guardBroken-dt);audio.combat=accepted&&remaining().some(e=>distance({x:e.p.position.x,z:e.p.position.z})<16);dodgeCooldown=Math.max(0,dodgeCooldown-dt);guardEnergy=Math.min(100,guardEnergy+(guardHeld?0:13)*dt);$('#guardValue').textContent=tr('盾值 '+Math.round(guardEnergy)+' / 100');if($('#guardBar'))$('#guardBar').style.width=Math.round(guardEnergy)+'%';if(level===PALACE_INDEX){const zone=getPalaceZone(hero.p.position.x,hero.p.position.z);if(zone!==lastPalaceZone){lastPalaceZone=zone;levelText();}}if(dodgeTime>0){dodgeTime=Math.max(0,dodgeTime-dt);physics.move(hero.p.position,dodgeVector.x*13*dt,dodgeVector.z*13*dt,{others:remaining().map(e=>({x:e.p.position.x,z:e.p.position.z,r:.5}))});}comboWindow=Math.max(0,comboWindow-dt);const combatDt=hitPause>0?0:dt;hitPause=Math.max(0,hitPause-dt);attack=Math.max(0,attack-combatDt);if(attack>0&&!hitDone&&attack<=attackDuration*(attackKind==='heavy'?.5:.58)){hitDone=true;strike();}if(attack===0&&queuedAttack!==null){const next=queuedAttack;queuedAttack=null;swing(next);}hurt=Math.max(0,hurt-dt);let dx=(keys.d?1:0)-(keys.a?1:0)+padMove.x,dz=(keys.s?1:0)-(keys.w?1:0)+padMove.y;const l=Math.max(1,Math.hypot(dx,dz));dx/=l;dz/=l;const moving=Math.hypot(dx,dz)>.02,pos=hero.p.position;
 if(moving){const baseSpeed=level===PALACE_INDEX?9.2:6.4,mx=dx*Math.cos(yaw)+dz*Math.sin(yaw),mz=-dx*Math.sin(yaw)+dz*Math.cos(yaw),speed=guardHeld?baseSpeed*.44:attack>0?baseSpeed*.5:baseSpeed;physics.move(pos,mx*speed*dt,mz*speed*dt,{others:remaining().map(e=>({x:e.p.position.x,z:e.p.position.z,r:.5})).concat({x:npc.p.position.x,z:npc.p.position.z,r:.5})});const turn=Math.atan2(mx,mz)-hero.p.rotation.y;hero.p.rotation.y+=Math.atan2(Math.sin(turn),Math.cos(turn))*(1-Math.exp(-dt*19));hero.legL.rotation.x=Math.sin(time*10)*.5;hero.legR.rotation.x=-hero.legL.rotation.x;footstep+=dt;if(footstep>.34){footstep=0;audio.tone(80,.05,.045,'triangle');}}else hero.legL.rotation.x=hero.legR.rotation.x=0;
 const floor=physics.support(pos.x,pos.z,pos.y);vy-=16*dt;let nextY=pos.y+vy*dt;if(vy>0&&physics.boxes.some(b=>pos.y+2.32<=b.bottom&&nextY+2.32>b.bottom&&Math.abs(pos.x-b.x)<b.w/2+.48&&Math.abs(pos.z-b.z)<b.d/2+.48)){vy=0;nextY=pos.y;}pos.y=Math.max(floor,nextY);if(pos.y===floor&&vy<0)vy=0;
 hero.left.rotation.x=guardHeld?-1.2:0;animateAttack();if(dodgeTime>0){hero.p.rotation.z=Math.sin(dodgeTime/.3*Math.PI)*.3;hero.legL.rotation.x=-.6;hero.legR.rotation.x=.6;}hero.p.visible=hurt>0?Math.floor(time*14)%2===0:true;remaining().forEach(e=>enemyAI(e,combatDt));telegraphs.update(enemies,true);pose(hero,dt);gear.update({dt,time,moving,attack,dodgeTime,guardHeld,weapon});for(const e of enemies)pose(e,dt);updateProjectiles(combatDt);if(!dead)updateTraps(traps,combatDt,pos,t=>{if(!dead)damage(t.type==='fire'?16:20,{p:t.root},true);});prompt();}
 if(!paused&&!progress?.isOpen())scenery.update(dt,time);
 items.forEach((c,i)=>{if(!c.taken){c.m.rotation.y=time*.8;c.m.position.y=1.7+Math.sin(time*2+i)*.12;}});if(keyItem&&!hasKey){keyItem.m.rotation.y=time*.7;keyItem.m.position.y=1.9+Math.sin(time*2)*.14;}npcMark.position.y=(level===PALACE_INDEX?2.25:3)+Math.sin(time*2)*.13;flames.forEach(f=>f.scale.y=.65+Math.sin(time*13)*.1);towerLight.rotation.y=time*.5;if(atmosphere)animateAtmosphere(atmosphere,time,dt,hero,won,accepted,physics);audio.setMood?.({danger:audio.combat,progress:accepted?(collected+(hasKey?1:0))/(items.length+1):0,summit:doorUnlocked&&hero.p.position.y>5});
 for(let i=combatEffects.length-1;i>=0;i--){const fx=combatEffects[i];const fxDt=playing&&!paused?dt:0;fx.life-=fxDt;if(fx.life<=0){world.remove(fx.m);combatEffects.splice(i,1);continue;}fx.v.y-=fxDt*6;fx.m.position.addScaledVector(fx.v,fxDt);if(fxDt)fx.m.scale.multiplyScalar(.94);fx.m.rotation.z+=fxDt*6;}shake=Math.max(0,shake-dt);world.updateMatrixWorld(true);const p=hero.p.position,eyeH=level===PALACE_INDEX?1.28:1.86;if(level===PALACE_INDEX&&sun.target){const sx=Math.round(p.x/2)*2,sz=Math.round(p.z/2)*2;sun.target.position.set(sx,0,sz);sun.position.set(sx-55,115,sz+45);}const yRate=Math.abs(p.y-camY)>1.8?22:10;camY+=(p.y-camY)*(1-Math.exp(-dt*yRate));const look=new T.Vector3(p.x,camY+eyeH,p.z),dir=new T.Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));cameraRay.set(look,dir);cameraRay.far=viewRange;const hit=cameraRay.intersectObjects(occluders,false)[0];const desiredDist=hit?Math.max(.55,hit.distance-.35):viewRange;const distRate=desiredDist<camDist?18:6;camDist+=(desiredDist-camDist)*(1-Math.exp(-dt*distRate));if(hit&&camDist>desiredDist)camDist=Math.min(camDist,desiredDist+.15);camera.position.copy(look).addScaledVector(dir,camDist);if(shake>0)camera.position.add(new T.Vector3(Math.sin(time*95)*shake*.22,Math.cos(time*110)*shake*.17,0));camera.lookAt(look);camera.updateMatrixWorld();npcGuidance();drawMap();renderer.render(scene,camera);
}
$('#language').onclick=()=>{
 $('#language').blur?.();
 audio.voice.switchLanguage();initLanguage();progress?.refresh();refreshJournal();levelText();labels();equip(weapon,false);
 $('#voiceSpeed').value=Math.round(audio.voice.speed*100);$('#voiceSpeedValue').textContent=tr($('#voiceSpeed').value+'%');voiceOptions();
 $('#start').textContent=tr(savedLevel?'继续第 '+(savedLevel+1)+' 关':'踏入山谷');
 $('#sound').textContent=tr(audio.enabled?'♪ 声音开':'♪ 声音关');
 $('#voice').textContent=tr(audio.voiceEnabled?'配音开':'配音关');
 $('#pause').textContent=tr(paused?'▶ 继续':'Ⅱ 暂停');
 $('#toast').style.opacity=0;
 if(currentDialog){
  const {label,title,text,button}=currentDialog;
  $('#dialogLabel').textContent=tr(label);$('#dialogTitle').textContent=tr(title);$('#dialogText').textContent=tr(text);$('#dialogButton').textContent=tr(button);
  $('#replayVoice').onclick();
 }
};
buildLevel(savedLevel);labels();$('#start').textContent=tr(savedLevel?'继续第 '+(savedLevel+1)+' 关':'踏入山谷');$('#restartCampaign').classList.toggle('hidden',savedLevel===0);$('#restartCampaign').onclick=()=>{saveCheckpoint(0);buildLevel(0);$('#start').textContent=tr('踏入山谷');$('#restartCampaign').classList.add('hidden');};
const enterPalace=()=>{buildLevel(PALACE_INDEX);$('#intro').classList.add('hidden');$('#dialog').classList.add('hidden');playing=true;setPaused(false);audio.unlock();toast('已进入特别关卡·故宫巡游，先在午门内与向导交谈');};
let journal;
function refreshJournal(){
 if(journal)journal.textContent=audio.voice.en?'Levels & achievements':'关卡与成就';
}
if(document.createElement){
 progress=createProgress({levels:LEVELS,savedLevel,isEnglish:()=>audio.voice.en,onSelect:index=>{
  if(helpOpen){resumeGame=false;help(false);}
  currentDialog=null;
  audio.stopVoice();
  for(const key in keys)keys[key]=false;
  if(index===PALACE_INDEX){enterPalace();return;}
  saveCheckpoint(index);
  buildLevel(index);
  $('#intro').classList.add('hidden');
  $('#dialog').classList.add('hidden');
  playing=true;
  setPaused(false);
  audio.unlock();
 }});
 journal=document.createElement('button');
 journal.type='button';
 journal.style.cssText='display:block;margin:14px auto 0;padding:10px 18px;border-radius:8px;background:#ffda82;color:#222b29;font-weight:700';
 journal.onclick=()=>progress.open();
 $('#helpPanel .card').append(journal);
 refreshJournal();
}
if($('#startPalace'))$('#startPalace').onclick=enterPalace;
if($('#palaceBtn'))$('#palaceBtn').onclick=()=>{if(level===PALACE_INDEX){buildLevel(savedLevel);$('#intro').classList.add('hidden');$('#dialog').classList.add('hidden');playing=true;setPaused(false);toast('已抵达'+specs[level].name+'，前往营地接取新委托');}else enterPalace();};camera.position.set(hero.p.position.x,(level===PALACE_INDEX?1.28:1.86)+Math.sin(pitch)*viewRange,hero.p.position.z+Math.cos(pitch)*viewRange);requestAnimationFrame(loop);addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});window.gameDebug={get traps(){return traps},get hero(){return hero},get enemies(){return enemies},get items(){return items},get keyItem(){return keyItem},get switches(){return switches},get goal(){return goal},get gate(){return gate},get camp(){return camp},get stairPath(){return stairPath},get terrain(){return terrain},physics,camera,specs,audio,damage,launch,updateProjectiles,buildLevel,action,enemyAI,swing,strike,getState:()=>({level,doorUnlocked,accepted,hasKey,collected,hp,potions,won,completed,playing,paused,attackKind,combo,attack,guardEnergy,dodgeTime,guards:remaining().length})};

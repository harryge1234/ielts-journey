import {createScenery} from '../dist/scenery.js';
import {createGear} from '../dist/gear.js';
import {createProgress} from '../dist/progress.js';
import {createTraps,updateTraps} from '../dist/traps.js';
import {ids,loadPolyfork,mountPolyfork} from '../dist/polyfork.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';import fs from 'node:fs';import * as T from '../dist/three.module.js';import {GamepadInput} from '../dist/gamepad.js';import {CollisionWorld} from '../dist/physics.js';import {AdventureAudio} from '../dist/audio.js';import {LEVELS,PALACE_LEVEL} from '../dist/levels.js';import {randomLayout} from '../dist/layout.js';import {SurfacePalette,decorateWorld,animateAtmosphere} from '../dist/polish.js';import {TRACKS} from '../dist/music.js';import {buildForbiddenCity,getPalaceZone} from '../dist/palace.js';
globalThis.ProgressEvent??=class{constructor(type,init){Object.assign(this,{type},init);}};
globalThis.fetch=async request=>new Response(await readFile(new URL(request.url??request)));
await Promise.all(Object.keys(ids).map(loadPolyfork));
let phys=new CollisionWorld();phys.add(0,1,0,4,2,1);let p={x:0,y:0,z:3};phys.move(p,0,-10);assert.ok(p.z>=.98,'swept wall collision');p={x:-3,y:0,z:0};phys.move(p,7,0);assert.ok(p.x<=-2.48,'side boundary collision');phys=new CollisionWorld();phys.add(0,.15,0,2,.3,2);phys.surface(0,0,2,2,.3);p={x:0,y:0,z:2};phys.move(p,0,-1.5);assert.equal(p.y,.3,'step support');
Object.defineProperty(globalThis,'navigator',{value:{getGamepads:()=>[]},configurable:true});Object.assign(globalThis,{innerWidth:1440,innerHeight:900,devicePixelRatio:1,window:globalThis,addEventListener:()=>{}});let frame;globalThis.requestAnimationFrame=f=>frame=f;const nodes={};function el(s){return nodes[s]??={style:{},classList:{set:new Set(s==='#dialog'?['hidden']:[]),add(v){this.set.add(v)},remove(v){this.set.delete(v)},contains(v){return this.set.has(v)},toggle(v,force){if(force===true)this.set.add(v);else if(force===false)this.set.delete(v);else this.set.has(v)?this.set.delete(v):this.set.add(v)}},addEventListener(){},getContext(){return new Proxy({},{get:()=>()=>{}})}};}globalThis.document={hidden:false,hasFocus:()=>true,querySelector:el,querySelectorAll:()=>[]};let code=fs.readFileSync(new URL('../dist/game.js',import.meta.url),'utf8').replace(/^import.*;\n/gm,'').replace("new T.WebGLRenderer({canvas:$('#world'),antialias:true})","({setSize(){},setPixelRatio(){},shadowMap:{},render(){}})");new Function('T','GamepadInput','CollisionWorld','AdventureAudio','LEVELS','PALACE_LEVEL','TRACKS','randomLayout','SurfacePalette','decorateWorld','animateAtmosphere','mountPolyfork','buildForbiddenCity','getPalaceZone','createTraps','updateTraps','createScenery','createGear','createProgress',code)(T,GamepadInput,CollisionWorld,AdventureAudio,LEVELS,PALACE_LEVEL,TRACKS,randomLayout,SurfacePalette,decorateWorld,animateAtmosphere,mountPolyfork,buildForbiddenCity,getPalaceZone,createTraps,updateTraps,createScenery,createGear,createProgress);let now=performance.now();function tick(n=1){for(let i=0;i<n;i++)frame(now+=40);}el('#start').onclick();tick();
function accept(){gameDebug.hero.p.position.set(gameDebug.camp.x,0,gameDebug.camp.z+2);gameDebug.action('e');el('#dialogButton').onclick();}
function reachable(step=1){const w=gameDebug.physics;const start=[Math.round(gameDebug.hero.p.position.x/step)*step,Math.round(gameDebug.hero.p.position.z/step)*step,0];const queue=[start],seen=new Set([start.slice(0,2).join(',')]);for(let i=0;i<queue.length;i++){const [x,z,y]=queue[i];for(const [dx,dz]of [[step,0],[-step,0],[0,step],[0,-step]]){let nx=x+dx,nz=z+dz,k=nx+','+nz;if(seen.has(k))continue;const pos={x,y,z};w.move(pos,dx,dz);if(Math.abs(pos.x-nx)>.01||Math.abs(pos.z-nz)>.01)continue;seen.add(k);queue.push([nx,nz,w.support(nx,nz,pos.y)]);}}return queue;}

for(let level=0;level<=20;level++){
 gameDebug.buildLevel(level);const d=gameDebug,w=d.physics;tick(2);
 for(const actor of [d.hero,...d.enemies]){
  assert.ok(actor.rig);
  for(const [i,arm] of actor.rig.arms.entries()){
   const hand=arm.hand.getWorldPosition(new T.Vector3());
   assert.ok(hand.distanceTo((i?actor.rig.guard:actor.rig.blade).getWorldPosition(new T.Vector3()))<.01);
  }
 }assert.ok(d.items.every(i=>!i.m.visible));accept();assert.ok(d.getState().accepted);assert.ok(d.items.every(i=>i.m.visible));
 const route=reachable(level===20?2:1),tol=level===20?2.6:2;for(const target of [d.camp,...d.items,d.keyItem,...d.switches,d.gate])assert.ok(route.some(([x,z])=>Math.hypot(x-target.x,z-target.z)<tol),'unreachable target level '+level+' '+JSON.stringify(target));const gate=d.gate;d.hero.p.position.set(gate.x,.35,gate.z);d.action('e');assert.equal(d.getState().doorUnlocked,false);
 for(const item of d.items){d.hero.p.position.set(item.x,.3,item.z);d.action('e');}d.hero.p.position.set(d.keyItem.x,.3,d.keyItem.z);d.action('e');for(const sw of d.switches){d.hero.p.position.set(sw.x,.3,sw.z+1);d.action('e');}for(const e of d.enemies)e.hp=0;
 d.hero.p.position.set(gate.x,.35,gate.z);d.action('e');assert.ok(d.getState().doorUnlocked);assert.equal(d.getState().won,false);
 const p=d.hero.p.position;const first=d.stairPath[0];p.set(first.x,first.y,first.z);
 for(const dest of d.stairPath.slice(1)){for(let k=0;k<150;k++){const dx=dest.x-p.x,dz=dest.z-p.z,len=Math.hypot(dx,dz);if(len<.03)break;w.move(p,dx/len*Math.min(.08,len),dz/len*Math.min(.08,len));p.y=w.support(p.x,p.z,p.y);assert.ok(w.surfaces.some(({x,z,w,d,y})=>Math.abs(x-p.x)<=w/2+1e-6&&Math.abs(z-p.z)<=d/2+1e-6&&y>=p.y-.36&&y<=p.y+1e-6),'stair tread or landing has a gap');}assert.ok(Math.hypot(p.x-dest.x,p.z-dest.z)<.04,'stairs blocked level '+level+' '+JSON.stringify(dest)+' actual '+JSON.stringify(p));}
 assert.ok(p.y>8.7);d.hero.p.position.set(d.goal.x,0,d.goal.z);d.action('e');assert.equal(d.getState().won,false,'ground cannot activate roof');d.hero.p.position.set(d.goal.x,d.goal.y,d.goal.z);d.action('e');assert.ok(d.getState().won);el('#dialogButton').onclick();
}
for(let i=0;i<400;i++){const a=randomLayout(LEVELS[i%20],i+1);assert.equal(a.hills.length,2);assert.equal(a.caves.length,2);}const a=randomLayout(LEVELS[0],1),b=randomLayout(LEVELS[0],2);assert.notDeepEqual(a.ranger,b.ranger);console.log('PASS 20 quest gates, real staircase collision traversal, roof-only completion, 400 randomized layouts');process.exit(0);


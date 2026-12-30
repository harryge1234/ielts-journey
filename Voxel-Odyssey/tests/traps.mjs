import assert from 'node:assert/strict';
import {advanceTrap,createTraps,updateTraps} from '../dist/traps.js';
import {CollisionWorld} from '../dist/physics.js';
import * as T from '../dist/three.module.js';
import {LEVELS,PALACE_LEVEL} from '../dist/levels.js';
import {VoiceDirector} from '../dist/voice.js';
import {randomLayout} from '../dist/layout.js';
let t={type:'spikes',state:'idle',clock:0,x:0,z:0,y:0};
assert.equal(advanceTrap(t,.01,{x:0,y:0,z:0}),false);assert.equal(t.state,'warning');
assert.equal(advanceTrap(t,.86,{x:0,y:0,z:0}),true);
assert.equal(advanceTrap(t,.01,{x:0,y:1.1,z:0}),false);
assert.equal(advanceTrap(t,.7,{x:0,y:0,z:0}),false);assert.equal(t.state,'cooldown');
t={type:'fire',state:'idle',clock:0,x:0,z:0,y:0};
assert.equal(advanceTrap(t,3.1,{x:0,y:0,z:0}),false);assert.equal(t.state,'warning');
assert.equal(advanceTrap(t,1.1,{x:0,y:0,z:0}),true);
assert.equal(advanceTrap(t,.1,{x:3,y:0,z:0}),false);
for(let level=0;level<=20;level++){
 const spec=level===20?PALACE_LEVEL:randomLayout(LEVELS[level],level+42),world=new T.Group(),physics=new CollisionWorld();physics.bound=70;
 let seed=level+42;const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const traps=createTraps(world,physics,spec,level,random);assert.equal(traps.length,8+Math.min(10,level));
 for(const t of traps){assert.ok(Math.hypot(t.x-spec.spawn[0],t.z-spec.spawn[1])>=6);assert.ok(Math.abs(t.z+8)>=8);}
 updateTraps(traps,.016,{x:200,y:0,z:200},()=>assert.fail('Outside trap damaged player'));
}
const saved=globalThis.localStorage;
try {
 for(const [preference,expected] of [[null,true],['en',true],['zh',false]]) {
  globalThis.localStorage={getItem:key=>key==='valley-lang'?preference:null};
  assert.equal(new VoiceDirector({synth:null,Utterance:null}).en,expected);
 }
 globalThis.localStorage={getItem(){throw new Error('Storage unavailable');}};
 assert.equal(new VoiceDirector({synth:null,Utterance:null}).en,true);
} finally {
 if(saved===undefined)delete globalThis.localStorage;
 else globalThis.localStorage=saved;
}
console.log('PASS: trap timing, jumping, range, placement across 20 campaign levels and palace; English default and saved Chinese preference');

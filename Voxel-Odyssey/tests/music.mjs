import assert from 'node:assert/strict';
import {AdventureAudio} from '../dist/audio.js';
import {ChamberInstruments} from '../dist/instruments.js';
import {TRACKS} from '../dist/music.js';
const param=()=>({value:0,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){},setTargetAtTime(){}});
const node=()=>({gain:param(),frequency:param(),pan:param(),playbackRate:param(),connect(){},disconnect(){},start(){},stop(){}});
const ctx={currentTime:0,sampleRate:24000,createBuffer:(channels,length,sampleRate)=>{const d=Array.from({length:channels},()=>new Float32Array(length));return{sampleRate,length,getChannelData:i=>d[i]};},createBufferSource:node,createGain:node,createStereoPanner:node};
const nodes=new Set(),chamber=new ChamberInstruments(ctx,node(),nodes);
for(const [name,b] of Object.entries(chamber.buffers)){const samples=b.getChannelData(0);assert.ok(samples.every(Number.isFinite),name+' finite');assert.ok(Math.max(...samples.map(Math.abs))<=.851,name+' bounded');assert.ok(samples.some(n=>Math.abs(n)>.1),name+' audible');chamber.play(name,440,0,2,.15,.2);}
const a=new AdventureAudio();a.ctx=ctx;a.chamber=chamber;a.effects=node();const notes=[];a.chamber={play:(...args)=>notes.push(args)};a.percussion=()=>{};
for(const track of TRACKS){a.setLevel(track.id);for(let step=0;step<128;step++)a.schedule(track,step,step*.4,.4);const calm=a.energy;a.setMood({danger:true,progress:1,summit:true});for(let step=128;step<160;step++)a.schedule(track,step,step*.4,.4);assert.ok(a.energy>calm+.5,'combat ramps');assert.ok(notes.some(n=>n[0]==='cello'));assert.ok(notes.every(n=>Number.isFinite(n[1])&&n[1]>0&&n[4]<.25));notes.length=0;}
a.resolve();assert.equal(notes.length,10);assert.ok(notes.every(n=>n[6].music===false),'victory survives music pause');console.log('PASS piano/violin/cello PCM, 20 phrase arrangements, smooth combat dynamics, victory routing');

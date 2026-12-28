import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import * as T from '../dist/three.module.js';
import {ids,loadPolyfork,mountPolyfork} from '../dist/polyfork.js';
globalThis.ProgressEvent??=class{constructor(type,init){Object.assign(this,{type},init);}};
globalThis.fetch=async request=>new Response(await fs.readFile(new URL(request.url??request)),{headers:{'Content-Type':'model/gltf-binary'}});
for(const key of Object.keys(ids)){
 const entry=await loadPolyfork(key);
 assert.ok(entry?.size.y>0,key+' GLB parsed');
 const anchor=new T.Group(),fallback=new T.Group();anchor.add(fallback);
 const clip=['rabbit','ranger','deer'].includes(key)?'Idle':undefined;
 let mounted;mountPolyfork(key,anchor,{height:2,width:3,depth:3,clip,fallback:[fallback],onReady:r=>mounted=r});
 assert.ok(mounted&&!fallback.visible,key+' visual swapped');
 mounted.pivot.updateMatrixWorld(true);
 const bounds=new T.Box3().setFromObject(mounted.pivot,true);
 assert.ok(Math.abs(bounds.min.y)<.001,key+' grounded');
 assert.ok(bounds.max.y<=2.001,key+' scaled');
 if(clip){assert.ok(mounted.actions.Idle,key+' idle clip');if(key==='rabbit')assert.ok(mounted.actions.Walk);mounted.mixer.update(.2);}
}
console.log('PASS all local GLBs, model scaling, fallback swapping, and rig animation');

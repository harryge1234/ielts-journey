import * as T from './three.module.js';

// Simulation is independent of rendering so timing and collisions can be tested.
export function advanceTrap(t, dt, p) {
 // Invalid or backwards frame times must not poison a trap's clock.
 const elapsed=Number.isFinite(dt)?Math.max(0,dt):0;
 const inside = Math.abs(p.x-t.x)<1.55 && Math.abs(p.z-t.z)<1.55 && p.y-t.y<.85 && p.y>=t.y-.2;
 if(t.type==='spikes') {
  if(t.state==='idle') {
   t.clock=0;
   if(inside && elapsed>0)t.state='warning';
  } else {
   t.clock+=elapsed;
   // Carry excess time across phases so low frame rates do not extend hazards.
   for(const [state,duration,next] of [['warning',.85,'active'],['active',.65,'cooldown'],['cooldown',2.4,'idle']]) {
    if(t.state===state && t.clock+1e-9>=duration){t.state=next;t.clock=Math.max(0,t.clock-duration);}
   }
   if(t.state==='idle')t.clock=0;
  }
 } else {
  t.clock=(t.clock+elapsed)%5.6;
  t.state=t.clock<3?'idle':t.clock<4.1?'warning':'active';
 }
 return inside && t.state==='active';
}

export function createTraps(world, physics, spec, level, random) {
 const traps=[];
 const protectedPoints=[...spec.items,...spec.switches,spec.key,spec.spawn,spec.ranger];
 for(let attempt=0;attempt<1400 && traps.length<8+Math.min(10,level);attempt++) {
  const x=random()*112-56,z=random()*112-56;
  if(protectedPoints.some(([a,b])=>Math.hypot(x-a,z-b)<6) || Math.hypot(x-spec.tower[0],z-spec.tower[1])<15 || Math.abs(z+8)<8 || traps.some(t=>Math.hypot(x-t.x,z-t.z)<7))continue;
  if(![-1.8,-.9,0,.9,1.8].every(dx=>[-1.8,-.9,0,.9,1.8].every(dz=>physics.support(x+dx,z+dz,0)<.05 && physics.allowed(x+dx,z+dz,0,.5))))continue;
  const type=traps.length%2?'fire':'spikes',root=new T.Group();root.position.set(x,0,z);world.add(root);
  const mesh=(geometry,material,px,py,pz)=>{const m=new T.Mesh(geometry,material);m.position.set(px,py,pz);root.add(m);return m;};
  const stone=new T.MeshStandardMaterial({color:'#3b4148',roughness:.95});
  const signal=new T.MeshStandardMaterial({color:'#c59444',emissive:'#ff7020',emissiveIntensity:.1});
  mesh(new T.BoxGeometry(2.8,.12,2.8),stone,0,.045,0);
  for(const side of [-1,1]){mesh(new T.BoxGeometry(2.8,.08,.12),signal,0,.14,side*1.32);mesh(new T.BoxGeometry(.12,.08,2.8),signal,side*1.32,.14,0);}
  const teeth=[];
  for(const a of [-.8,0,.8])for(const b of [-.8,0,.8]) {
   const material=new T.MeshStandardMaterial({color:type==='spikes'?'#b4bdc6':'#ffb53e',emissive:type==='spikes'?'#000000':'#ff4915',emissiveIntensity:type==='spikes'?0:1.5,roughness:.5});
   const m=mesh(new T.ConeGeometry(type==='spikes'?.18:.26,type==='spikes'?.95:1.35,4),material,a,.16,b);m.scale.y=.07;m.position.y=.13+(type==='fire'?.675:.475)*.07;teeth.push(m);
  }
  traps.push({x,z,y:0,type,root,signal,teeth,state:'idle',clock:type==='fire'?random()*2.5:0});
 }
 return traps;
}
export function updateTraps(traps,dt,position,onHit) {
 for(const t of traps){
  const hit=advanceTrap(t,dt,position);
  t.signal.emissiveIntensity=t.state==='warning'?.45+Math.sin(t.clock*24)**2*1.6:t.state==='active'?2:.1;
  t.signal.color.set(t.state==='active'?'#ff5834':t.state==='warning'?'#ffc75b':'#c59444');
  for(const m of t.teeth){const height=t.state==='active'?1:.07;m.scale.y=height;m.position.y=.13+(t.type==='fire'?.675:.475)*height;}
  if(hit)onHit(t);
 }
}

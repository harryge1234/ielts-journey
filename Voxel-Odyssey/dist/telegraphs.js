import * as T from './three.module.js';

// Visual-only attack cues. Their radii mirror the melee damage checks in enemyAI.
export function createTelegraphs(world) {
 const geometry = new T.RingGeometry(.78, 1, 24, 1, -Math.PI / 2 - .55, 1.1);
 const material = new T.MeshBasicMaterial({ color: 0xffa568, transparent: true, opacity: .55, side: T.DoubleSide, depthWrite: false });
 const warnings = new Map();
 function update(enemies, visible = true) {
  const present = new Set();
  for (const enemy of enemies) {
   if (enemy.hp <= 0) continue;
   present.add(enemy);
   let cue = warnings.get(enemy);
   const imminent = visible && enemy.state === 'windup' && enemy.attackStyle !== 3;
   if (!imminent) { if (cue) cue.visible = false; continue; }
   if (!cue) {
    cue = new T.Mesh(geometry, material);
    cue.rotation.x = -Math.PI / 2;
    cue.renderOrder = 4;
    world.add(cue);
    warnings.set(enemy, cue);
   }
   cue.visible = true;
   const radius = enemy.attackStyle === 2 ? 2.7 : 3.1;
   cue.scale.setScalar(radius);
   const p = enemy.p.position;
   cue.position.set(p.x, p.y + .055, p.z);
   // A narrow arc points in the same forward direction used by facing().
   cue.rotation.set(-Math.PI / 2, 0, 0);
   cue.rotateOnWorldAxis(new T.Vector3(0, 1, 0), enemy.p.rotation.y);
  }
  for (const [enemy, cue] of warnings) if (!present.has(enemy)) { world.remove(cue); warnings.delete(enemy); }
 }
 function dispose() { for (const cue of warnings.values()) world.remove(cue); warnings.clear(); geometry.dispose(); material.dispose(); }
 return { update, dispose };
}

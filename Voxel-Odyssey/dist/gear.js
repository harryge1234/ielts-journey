import * as T from './three.module.js';

// Decorative equipment only: no changes to actor transforms, hitboxes or animation bones.
export function createGear({hero, weapon = 0}) {
  if (!hero?.p || !hero.sword || !hero.shield) return {update() {}, dispose() {}};
  const geometry = new T.BoxGeometry(1, 1, 1);
  const metal = new T.MeshStandardMaterial({metalness: .58, roughness: .34});
  const fabric = new T.MeshStandardMaterial({roughness: .92});
  const attachments = [], glows = [], resources = [geometry, metal, fabric];
  const gold = '#d8b56a', steel = '#d6e9ec', dark = '#344451';
  const palette = ['#73e8dc', '#bbacff', '#ff9d57'];
  const matrix = new T.Object3D(), color = new T.Color();
  const group = (parent, name) => {
    const g = new T.Group(); g.name = name; parent.add(g); attachments.push(g); return g;
  };
  // Each assembly is one instanced draw call, including its colored trim.
  const batch = (parent, parts, material = metal) => {
    const mesh = new T.InstancedMesh(geometry, material, parts.length);
    parts.forEach(([x,y,z,w,h,d,c,r=0],i) => {
      matrix.position.set(x,y,z); matrix.scale.set(w,h,d); matrix.rotation.set(0,0,r);
      matrix.updateMatrix(); mesh.setMatrixAt(i,matrix.matrix); mesh.setColorAt(i,color.set(c));
    });
    mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
  };
  const weaponRoots = hero.sword.children.slice(0,3);
  weaponRoots.forEach((base, id) => {
    const g = group(base, `gear-weapon-${id}`), parts = [];
    const add = (...p) => parts.push(p);
    if (id === 0) {
      // A sunburst guard, bright fuller and a small crown at the pommel.
      for (const s of [-1,1]) {
        add(s*.21,.30,.095,.14,.045,.04,gold,s*.3);
        add(s*.33,.35,0,.055,.16,.18,dark,s*-.32);
        add(s*.33,.39,.105,.05,.05,.04,gold,.78);
      }
      for (let j=0;j<3;j++) add(0,.68+j*.21,.058,.025,.08,.018,palette[id],.785);
      add(0,-.27,.105,.08,.05,.035,steel);
    } else if (id === 1) {
      // Frost feather: asymmetric swept quillon and short stepped serrations.
      for (let j=0;j<3;j++) {
        add(-.14-j*.06,.39+j*.085,0,.09,.06,.08,steel,-.6);
        add(.13+j*.055,.29+j*.025,.03,.085,.045,.09,palette[id],.45);
      }
      add(0,.76,.056,.026,.23,.018,steel);
      add(0,.47,.063,.06,.06,.022,palette[id],.785);
    } else {
      // Twin axe cheeks, bolted reinforcement and a capped haft.
      for (const s of [-1,1]) {
        add(s*.25,1.1,.09,.16,.31,.04,dark,s*.12);
        for (const y of [.99,1.18]) add(s*.25,y,.12,.045,.045,.035,gold,.785);
        add(s*.42,1.1,.085,.026,.49,.025,steel);
      }
      add(0,1.37,0,.20,.09,.18,gold);
      for (let j=0;j<3;j++) add(0,.54+j*.15,.085,.06,.035,.025,palette[id],.2);
    }
    batch(g,parts);
    const jewelMaterial = new T.MeshStandardMaterial({color:palette[id],emissive:palette[id],emissiveIntensity:.30,metalness:.25,roughness:.23});
    resources.push(jewelMaterial);
    const jewel = new T.Mesh(geometry,jewelMaterial);
    jewel.position.set(0,id===2?1.09:.25,.126); jewel.scale.set(.06,.06,.025); jewel.rotation.z=Math.PI/4;
    g.add(jewel); glows.push(jewelMaterial);
  });

  const shield = group(hero.shield,'gear-shield');
  const shieldParts = [];
  for (const x of [-.285,.285]) shieldParts.push([x,0,.075,.035,.87,.16,dark]);
  for (const y of [-.425,.425]) shieldParts.push([0,y,.075,.6,.035,.16,gold]);
  // A raised compass crest and four inset enamel panels.
  shieldParts.push([0,0,.217,.20,.20,.055,dark,.785]);
  shieldParts.push([0,0,.251,.10,.10,.025,gold,.785]);
  for (const s of [-1,1]) {
    shieldParts.push([s*.125,0,.174,.11,.035,.03,gold]);
    shieldParts.push([0,s*.20,.16,.045,.15,.03,gold]);
  }
  batch(shield,shieldParts);

  // The scarf follows the spine while its free segments retain independent motion.
  // All coordinates stay in actor space, avoiding the imported rig's scale conventions.
  const mantle = group(hero.p,'gear-mantle');
  mantle.position.set(0,1.52,-.025);
  batch(mantle,[[0,.02,-.22,.65,.15,.18,'#244e57'],[-.26,.01,-.07,.11,.13,.36,'#32636a'],[.26,.01,-.07,.11,.13,.36,'#32636a'],[.25,-.005,.125,.085,.085,.035,gold,.785]],fabric);
  const tails = [];
  for (const s of [-1,1]) {
    const pivot = new T.Group(); pivot.position.set(s*.13,-.045,-.31); mantle.add(pivot);
    batch(pivot,[[0,-.21,0,.22,.43,.035,s<0?'#28616a':'#34727a'],[0,-.39,-.003,.22,.045,.042,gold]],fabric);
    tails.push(pivot);
  }
  const belt = group(hero.p,'gear-travel-kit');
  belt.position.set(0,.78,0);
  batch(belt,[[-.43,.02,-.06,.20,.27,.23,'#5b4538'],[-.43,.13,-.06,.23,.065,.26,'#846447'],[-.43,.025,.071,.07,.065,.02,gold],[.33,.015,-.29,.16,.23,.12,'#43545d'],[.33,.12,-.29,.19,.045,.14,gold]],fabric);

  const spinePosition = new T.Vector3(), spineQuaternion = new T.Quaternion(), rootQuaternion = new T.Quaternion();
  const restSpine = new T.Vector3(), restRotation = new T.Quaternion();
  let trackedSpine = null, disposed = false, motion = 0, guard = 0, dodge = 0, current = weapon;
  return {
    update({dt=0,time=0,moving=false,attack=0,dodgeTime=0,guardHeld=false,weapon:next=current}={}) {
      if(disposed) return;
      const step = Math.min(.05,Math.max(0,dt)), blend = 1-Math.exp(-step*12);
      current = Math.max(0,Math.min(2,Math.trunc(next)||0));
      motion += ((moving?1:0)-motion)*blend;
      guard += ((guardHeld?1:0)-guard)*blend;
      dodge += ((dodgeTime>0?1:0)-dodge)*blend;
      const spine = hero.rig?.spine;
      if(spine) {
        hero.p.updateWorldMatrix(true,true);
        hero.p.worldToLocal(spine.getWorldPosition(spinePosition));
        const firstFrame = trackedSpine!==spine;
        if(firstFrame) {trackedSpine=spine;restSpine.copy(spinePosition);}
        mantle.position.set(spinePosition.x-restSpine.x,1.52+spinePosition.y-restSpine.y,-.025+spinePosition.z-restSpine.z);
        hero.p.getWorldQuaternion(rootQuaternion).invert();
        // Capture bind orientation so imported skeleton axes cannot flip the scarf.
        spine.getWorldQuaternion(spineQuaternion).premultiply(rootQuaternion);
        if(firstFrame) restRotation.copy(spineQuaternion).invert();
        mantle.quaternion.copy(spineQuaternion).multiply(restRotation);
      }
      const stride = Math.sin(time*10), breath = Math.sin(time*2.7);
      tails.forEach((tail,i)=>{
        tail.rotation.x = -.10-motion*.35-dodge*.6+Math.sin(time*7-i*.8)*motion*.13+breath*.025+guard*.09;
        tail.rotation.z = (i?1:-1)*.07+Math.sin(time*5-i)*(.025+motion*.075)+(attack>0?Math.sin(time*15)*.055:0);
      });
      belt.rotation.z = stride*motion*.025;
      belt.rotation.x = motion*.035+dodge*.10;
      glows.forEach((material,i)=>{material.emissiveIntensity=.24+(i===current?.07+.055*Math.sin(time*2.4)+(attack>0?.12:0):0);});
    },
    dispose() {
      if(disposed) return;
      disposed = true;
      // Instanced meshes own renderer buffers in addition to geometry/material resources.
      attachments.forEach(g=>{g.traverse(o=>{if(o.isInstancedMesh)o.dispose();});g.removeFromParent();});
      resources.forEach(resource=>resource.dispose());
    }
  };
}

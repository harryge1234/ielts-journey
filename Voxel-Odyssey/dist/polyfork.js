import * as T from './three.module.js';
import {GLTFLoader} from './vendor/GLTFLoader.js';
import {clone} from './vendor/SkeletonUtils.js';

const local={grotto:'echo-grotto',moss:'moss-hollow',bracken:'bracken',lotus:'lotus',drift:'driftwood',cedar:'cedar',oakwood:'oakwood',border:'border-lamp',pass:'high-pass',bridge:'crossing',lodge:'ranger-lodge',arch:'star-arch',bank:'wildbank'};
export const ids={...local,"player": "slim-knight-base", "sentry": "village-guard-5f0f6f", "elite": "dark-knight-base", "chief": "broad-knight-base", "caster": "young-horse-archer-3a3522","mill": "windmill-3aad49", "tower": "watchtower-140f78", "hut": "lighthouse-keeper-s-cottage-4f6d33", "fern": "fern-clump-90ff4b", "cactus": "saguaro-cactus-8b588d", "fungi": "glowing-bonnet-mushroom-13f518", "deer": "forest-deer-fe648d", "well": "roofed-well-43a2fc", "fire": "stone-ring-campfire-8a0c6f", "snowman": "snowman-18c02d", "boat": "painted-rowing-boat-ca5c1a", "palm": "date-palm-657fdb", "barrel": "wooden-barrel-6afab0", "shroom": "mushroom-cottage-1135d1", "lava": "lava-rock-pile-d56d19", "deadTree": "scorched-tree-e927a3", "rock": "andesite-hill-boulder-81148d",
 crystal:'lair-crystal-column-877d1a', chest:'treasure-chest-58da92',
 pine:'tall-pine-tree-ab4108', rabbit:'forest-rabbit-ea2da0',
 tent:'soldiers-tent-4bd5b9', ranger:'forest-ranger-6906b0'
};
const loaded=new Map(),pending=new Map(),loader=new GLTFLoader();
export function loadPolyfork(key){
 if(!pending.has(key)){
  const url=new URL('./assets/'+(local[key]?'valley/':'polyfork/')+ids[key]+'.glb',import.meta.url);
  pending.set(key,loader.loadAsync(url.href).then(asset=>{
   const bounds=new T.Box3().setFromObject(asset.scene,true);
   const size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3());
   if(bounds.isEmpty()||![size.x,size.y,size.z].every(n=>Number.isFinite(n)&&n>0))throw new Error('Invalid model bounds');
   const template={asset,bounds,size,center};
   loaded.set(key,template);return template;
  }).catch(err=>{console.warn('Optional model unavailable:',key,err);return null;}));
 }
 return pending.get(key);
}

export function mountPolyfork(key,anchor,{height,width,depth,native=false,y=0,tint,snow=false,clip,fallback=[],active=()=>true,onReady=()=>{}}={}){
 const insert=entry=>{
  if(!entry||!active())return;
  const {asset,bounds,size,center}=entry;
  const model=clone(asset.scene),pivot=new T.Group();
  const scale=native?1:Math.min(height/size.y,width?width/size.x:Infinity,depth?depth/size.z:Infinity);
  pivot.scale.setScalar(scale);pivot.position.y=y;
  if(!native)model.position.sub(new T.Vector3(center.x,bounds.min.y,center.z));
  model.traverse(o=>{
   if(!o.isMesh)return;
   o.userData.polyfork=true;o.castShadow=true;o.receiveShadow=true;
   const adapt=m=>{
    const result=m.clone();
    if(tint&&/crystal/.test(o.name.toLowerCase())){result.color?.set(tint);result.emissive?.set(tint);}
    if(snow)result.color?.lerp(new T.Color('#dceaf0'),.35);
    return result;
   };
   o.material=Array.isArray(o.material)?o.material.map(adapt):adapt(o.material);
  });
  pivot.add(model);anchor.add(pivot);
  let mixer,actions={};
  if(clip&&asset.animations.length){
   mixer=new T.AnimationMixer(model);
   for(const animation of asset.animations)actions[animation.name]=mixer.clipAction(animation);
   actions[clip]?.play();
  }
  for(const object of fallback)object.visible=false;
  onReady({pivot,model,mixer,actions});
 };
 if(loaded.has(key))insert(loaded.get(key));else void loadPolyfork(key).then(insert);
}

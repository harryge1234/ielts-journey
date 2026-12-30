// Ultra-Detailed Full-Scale Voxel Forbidden City (故宫巡游) — 330m x 430m Museum-Grade Recreation.
// 5x Hyper-Detail across Buildings (筒瓦/瓦当/滴水/脊兽/四层斗拱/雀替/菱花隔扇/金漆龙椅/券洞门钉),
// Balustrades (汉白玉望柱/寻杖/浮雕华板/净瓶柱/螭首龙头/须弥座束腰), and Ground (512px PBR青白石海墁砖/御道牙子石/石箅/十字甬道/御花园花街铺地/桥墩券洞).
// Smart 6-batch shadow-split instancing + Zero coplanar overlaps.

export function getPalaceZone(x,z){
 if(x>142&&Math.abs(z-40)<26)return '东华门';
 if(x<-142&&Math.abs(z-40)<26)return '西华门';
 if(Math.abs(x)>138&&Math.abs(z)>180)return '紫禁城角楼';
 if(x>106&&z<-32&&z>-182){
  if(z>-52)return '九龙壁 · 皇极门';
  if(z>-96)return '皇极殿';
  if(z>-126)return '宁寿宫';
  if(z>-150)return '畅音阁大戏楼';
  return '乾隆花园';
 }
 if(x<-106&&z<-32&&z>-182){
  if(z>-68)return '慈宁门';
  if(z>-102)return '慈宁宫';
  if(z>-136)return '寿康宫';
  return '慈宁花园';
 }
 if(x>80&&z>=16&&z<=150){
  if(z<62)return '南三所 · 皇子所';
  if(z<98)return '文渊阁 · 藏书楼';
  return '文华殿';
 }
 if(x<-80&&z>=16&&z<=150){
  if(z<98)return '敬思殿 · 武英院';
  return '武英殿';
 }
 if(x>36&&x<=106&&z<-56&&z>-148){
  if(x<74)return z>-90?'景仁宫':z>-118?'承乾宫':'钟粹宫';
  return z>-90?'延禧宫 · 灵沼轩':z>-118?'永和宫':'景阳宫';
 }
 if(x<-32&&x>=-106&&z<-56&&z>-148){
  if(x>-60&&z>-94)return '养心殿';
  if(x>-86)return z>-90?'永寿宫':z>-118?'翊坤宫':'储秀宫';
  return z>-90?'太极殿 · 启祥宫':z>-118?'长春宫':'咸福宫';
 }
 if(Math.abs(x)>48&&z>-38&&z<122)return x>0?'体仁阁 · 东庑':'弘义阁 · 西庑';
 if(z>=178)return '午门 · 五凤楼';
 if(z>=150)return x<-44?'断虹桥':'内金水桥';
 if(z>=118)return x>46?'协和门':x<-46?'熙和门':'太和门';
 if(z>=68)return '太和殿大广场';
 if(z>=28)return '太和殿 · 金銮殿';
 if(z>=-6)return '中和殿';
 if(z>=-40)return '保和殿';
 if(z>=-64)return x<-14?'军机处 · 乾清门':'乾清门';
 if(z>=-96)return '乾清宫';
 if(z>=-118)return '交泰殿';
 if(z>=-144)return '坤宁宫';
 if(z>=-152)return '坤宁门';
 if(z>=-184){
  if(x>30&&z<-168)return '堆秀山 · 御景亭';
  if(x>16)return '御花园 · 万春亭';
  if(x<-16)return '御花园 · 千秋亭';
  return '御花园 · 钦安殿';
 }
 return '神武门';
}

// 512x512 Procedural Imperial Ashlar Stone-Brick PBR Suite (map + bumpMap + roughnessMap)
function createPavingMaps(T){
 const size=512,col=new Uint8Array(size*size*4),bump=new Uint8Array(size*size*4),rough=new Uint8Array(size*size*4);
 let seed=1420;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 const tileW=64,tileH=32;
 for(let y=0;y<size;y++){
  const row=Math.floor(y/tileH),ly=y%tileH;
  const xOff=(row%2)*32;
  for(let x=0;x<size;x++){
   const sx=(x+xOff)%size,colIdx=Math.floor(sx/tileW),lx=sx%tileW;
   const h1=((colIdx*73+row*137)^((colIdx+13)*(row+29)))&255;
   const tileTone=(h1/255-.5)*22;
   const warmShift=((h1>>3)&7)-3.5;
   const seamX=lx<=1||lx>=tileW-1,seamY=ly<=1||ly>=tileH-1;
   const seam=seamX||seamY;
   const bevelHi=!seam&&(lx===2||ly===2);
   const bevelLo=!seam&&(lx===tileW-2||ly===tileH-2);
   const speckle=(rnd()-.5)*14+(rnd()>.985?-20:0);
   const microWave=Math.sin(x*.17+y*.11)*3.5+Math.cos(x*.07-y*.19)*3;
   const dust=seam?8:0;
   let r=193+tileTone+warmShift*1.6+speckle+microWave-(seam?42:0)+(bevelHi?14:0)-(bevelLo?12:0)+dust;
   let g=183+tileTone+warmShift*1.1+speckle+microWave-(seam?40:0)+(bevelHi?13:0)-(bevelLo?11:0)+dust*.7;
   let b=165+tileTone-warmShift*.4+speckle+microWave-(seam?36:0)+(bevelHi?11:0)-(bevelLo?10:0);
   const bVal=seam?42:bevelLo?150:bevelHi?235:Math.max(90,Math.min(245,195+speckle*1.4+microWave*1.8));
   const rVal=seam?242:Math.max(155,Math.min(235,195-tileTone*.5+speckle));
   const i=(y*size+x)*4;
   col[i]=Math.max(0,Math.min(255,r));col[i+1]=Math.max(0,Math.min(255,g));col[i+2]=Math.max(0,Math.min(255,b));col[i+3]=255;
   bump[i]=bump[i+1]=bump[i+2]=bVal;bump[i+3]=255;
   rough[i]=rough[i+1]=rough[i+2]=rVal;rough[i+3]=255;
  }
 }
 const mk=(arr,isColor)=>{
  const t=new T.DataTexture(arr,size,size);
  if(isColor)t.colorSpace=T.SRGBColorSpace;
  t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;
  return t;
 };
 return{map:mk(col,true),bumpMap:mk(bump,false),roughnessMap:mk(rough,false)};
}

// 256x256 Procedural Carved White Marble (汉白玉) Veined Texture + Subtle Relief Seam Bump
function createMarbleMaps(T){
 const size=256,col=new Uint8Array(size*size*4),bump=new Uint8Array(size*size*4);
 let seed=2026;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const vein=Math.sin(x*.06+Math.sin(y*.05)*2.4+Math.cos((x+y)*.03)*1.6);
  const vBand=Math.pow(Math.abs(vein),6)*18;
  const seam=(x%64===0)||(y%64===0);
  const grain=(rnd()-.5)*6;
  const r=238-vBand*.75+grain-(seam?22:0);
  const g=233-vBand*.82+grain-(seam?22:0);
  const b=223-vBand*.95+grain-(seam?20:0);
  const bv=seam?85:Math.max(120,Math.min(250,210-vBand+grain*1.5));
  const i=(y*size+x)*4;
  col[i]=Math.max(0,Math.min(255,r));col[i+1]=Math.max(0,Math.min(255,g));col[i+2]=Math.max(0,Math.min(255,b));col[i+3]=255;
  bump[i]=bump[i+1]=bump[i+2]=bv;bump[i+3]=255;
 }
 const mk=(arr,isColor)=>{
  const t=new T.DataTexture(arr,size,size);
  if(isColor)t.colorSpace=T.SRGBColorSpace;
  t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;
  return t;
 };
 return{map:mk(col,true),bumpMap:mk(bump,false)};
}

// 256x256 Procedural Rippled Water Bump Map
function createWaterBump(T){
 const size=256,arr=new Uint8Array(size*size*4);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const w=Math.sin(x*.19+Math.sin(y*.12)*2.1)+Math.cos(y*.27-x*.09)+.5*Math.sin((x+y)*.38);
  const v=Math.max(0,Math.min(255,128+w*42));
  const i=(y*size+x)*4;
  arr[i]=arr[i+1]=arr[i+2]=v;arr[i+3]=255;
 }
 const t=new T.DataTexture(arr,size,size);
 t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(16,16);t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;
 return t;
}

export function buildForbiddenCity(T,world,physics,occluders,geo,material,box,wall,platform,crystalModel,s,stairPath){
 physics.bound=212;
 const palaceTextures=[];
 world.userData.palaceTextures=palaceTextures;

 // 6 Shadow-split InstancedMesh batches for 5x micro-detail at 60 FPS!
 const matte=[],matteDetail=[],marble=[],glazed=[],glazedDetail=[],litBlocks=[];
 const add=(x,y,z,w,h,d,c)=>matte.push([x,y,z,w,h,d,c]);
 const addD=(x,y,z,w,h,d,c)=>matteDetail.push([x,y,z,w,h,d,c]);
 const mbl=(x,y,z,w,h,d,c)=>marble.push([x,y,z,w,h,d,c]);
 const tile=(x,y,z,w,h,d,c)=>glazed.push([x,y,z,w,h,d,c]);
 const tileD=(x,y,z,w,h,d,c)=>glazedDetail.push([x,y,z,w,h,d,c]);
 const lit=(x,y,z,w,h,d,c)=>litBlocks.push([x,y,z,w,h,d,c]);

 // Authentic Imperial Forbidden City Palette
 const RED='#96221e',RED_DARK='#681513',RED_WALL='#a32822',PILLAR='#b92e24';
 const GOLD='#e8b32b',GOLD_DEEP='#c28b18',GOLD_BRIGHT='#ffdc62',GOLD_RIDGE='#f7ca48';
 const BLACK_TILE='#222830',GREEN_TILE='#257d50',GREEN_TRIM='#2e9b62';

 // Crisp Imperial Calligraphy Name Plaque (匾额) — guarded for headless Node tests!
 const plaqueGeo=new T.PlaneGeometry(1,1);
 function mountPlaque(name,cx,py,pz,w,h,opts={}){
  if(!name)return;
  const {facing='south',style='blue'}=opts;
  const isEW=facing==='east'||facing==='west';
  const sign=(facing==='south'||facing==='east')?1:-1;
  // 3D gilded plaque backing frame
  addD(cx,py,pz,isEW?.24:w+.34,h+.32,isEW?w+.34:.24,GOLD_BRIGHT);
  addD(cx+(isEW?sign*.08:0),py,pz+(isEW?0:sign*.08),isEW?.14:w+.08,h+.08,isEW?w+.08:.14,style==='red'?'#6e1814':'#112d58');
  if(typeof document==='undefined'||!document.createElement)return;
  const canvas=document.createElement('canvas');
  canvas.width=512;canvas.height=192;
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  // Lacquer field
  ctx.fillStyle=style==='red'?'#6e1814':'#112d58';
  ctx.fillRect(0,0,512,192);
  // Subtle inner vignette
  const grad=ctx.createLinearGradient(0,0,0,192);
  grad.addColorStop(0,'rgba(255,220,120,0.08)');
  grad.addColorStop(0.5,'rgba(0,0,0,0)');
  grad.addColorStop(1,'rgba(0,0,0,0.22)');
  ctx.fillStyle=grad;ctx.fillRect(0,0,512,192);
  // Double gilded dragon-scroll border & corner fretwork
  ctx.strokeStyle='#f7d060';ctx.lineWidth=14;ctx.strokeRect(7,7,498,178);
  ctx.strokeStyle='#b88424';ctx.lineWidth=4;ctx.strokeRect(22,22,468,148);
  ctx.fillStyle='#f7d060';
  for(const [rx,ry] of [[18,18],[482,18],[18,162],[482,162]])ctx.fillRect(rx,ry,12,12);
  // Crisp imperial gold calligraphy
  const fSize=name.length<=2?108:name.length===3?92:name.length===4?76:60;
  ctx.font=`bold ${fSize}px "Songti SC","STSong","SimSun","Kaiti SC",serif`;
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillStyle='rgba(0,0,0,0.55)';
  ctx.fillText(name,258,100);
  ctx.fillStyle='#ffe584';
  ctx.fillText(name,256,97);
  const tex=new T.CanvasTexture(canvas);
  if('SRGBColorSpace' in T)tex.colorSpace=T.SRGBColorSpace;
  tex.needsUpdate=true;
  palaceTextures.push(tex);
  const mat=new T.MeshBasicMaterial({map:tex,polygonOffset:true,polygonOffsetFactor:-1});
  const mesh=new T.Mesh(plaqueGeo,mat);
  mesh.scale.set(w,h,1);
  if(facing==='south'){mesh.position.set(cx,py,pz+.165);}
  else if(facing==='north'){mesh.position.set(cx,py,pz-.165);mesh.rotation.y=Math.PI;}
  else if(facing==='east'){mesh.position.set(cx+.165,py,pz);mesh.rotation.y=Math.PI/2;}
  else{mesh.position.set(cx-.165,py,pz);mesh.rotation.y=-Math.PI/2;}
  world.add(mesh);
 }
 const MARBLE='#ede7db',MARBLE_MID='#d5cdc0',MARBLE_DARK='#b3aa9a',GRANITE='#7e7a72',CURB='#625f58';
 const TEAL='#19675c',BLUE='#1c4780',BRONZE='#7c5b2d',BRONZE_LIT='#b88b3f';
 const WATER='#2f7d92',WATER_DEEP='#1c5569',PINE='#275236',PINE2='#376944',PINE3='#467c52';
 const WOOD='#523828',WINDOW_GLOW='#f5d38c',ROCK='#7c8083',ROCK2='#95999d',TERRA='#a85b42';

 // =========================================================================
 // 1. 5x PBR GROUND, SPLIT COURTYARDS, CEREMONIAL AVENUES, MOSAICS & CANALS
 // =========================================================================
 const paving=createPavingMaps(T);
 const marbleMaps=createMarbleMaps(T);
 const waterBump=createWaterBump(T);
 palaceTextures.push(paving.map,paving.bumpMap,paving.roughnessMap,marbleMaps.map,marbleMaps.bumpMap,waterBump);

 function floorSlab(cx,cz,w,d,topY=0){
  const rx=w/16,rz=d/16;
  const cMap=paving.map.clone();cMap.repeat.set(rx,rz);cMap.needsUpdate=true;
  const bMap=paving.bumpMap.clone();bMap.repeat.set(rx,rz);bMap.needsUpdate=true;
  const rMap=paving.roughnessMap.clone();rMap.repeat.set(rx,rz);rMap.needsUpdate=true;
  palaceTextures.push(cMap,bMap,rMap);
  const mat=new T.MeshStandardMaterial({map:cMap,bumpMap:bMap,bumpScale:.085,roughnessMap:rMap,roughness:.92,metalness:0});
  const m=new T.Mesh(geo,mat);
  m.position.set(cx,topY-.5,cz);m.scale.set(w,1,d);
  m.receiveShadow=true;m.castShadow=false;
  world.add(m);
  return m;
 }
 // Split cleanly around 内金水河 (z = 153.5..162.5) -> ZERO ground overlap!
 floorSlab(0,184.25,316,43.5,0);
 floorSlab(0,-26.25,316,359.5,0);

 // Deep riverbed foundation far below water (-1.5)
 const riverbed=box(0,-2.0,0,760,1.0,760,WATER_DEEP);riverbed.castShadow=false;riverbed.receiveShadow=false;

 // Outer green landscape OUTSIDE the moat (4 non-overlapping rectangles)
 const outerMat=new T.MeshStandardMaterial({color:'#7a8b68',roughness:.96});
 for(const [gx,gz,gw,gd] of [[0,336,760,220],[0,-336,760,220],[279,0,202,452],[-279,0,202,452]]){
  const g=new T.Mesh(geo,outerMat);g.position.set(gx,-.5,gz);g.scale.set(gw,1,gd);g.receiveShadow=true;world.add(g);
 }

 // Rippled Water Material for Moat, Inner Golden Water River & Ponds
 const waterMat=new T.MeshStandardMaterial({color:WATER,roughness:.14,metalness:.25,bumpMap:waterBump,bumpScale:.035});
 for(const [wx,wz,ww,wd] of [[0,216,356,20],[0,-216,356,20],[168,0,20,412],[-168,0,20,412]]){
  const wm=new T.Mesh(geo,waterMat);wm.position.set(wx,-.38,wz);wm.scale.set(ww,.12,wd);wm.receiveShadow=true;world.add(wm);
 }
 // Moat stone embankments + top coping blocks
 for(const sz of [-1,1]){
  mbl(0,-.12,sz*226.4,358,.5,1.2,MARBLE_DARK);mbl(0,.18,sz*226.4,358,.14,1.35,MARBLE_MID);
  mbl(0,-.12,sz*206.4,318,.5,1.2,MARBLE_DARK);mbl(0,.18,sz*206.4,318,.14,1.35,MARBLE_MID);
 }
 for(const sx of [-1,1]){
  mbl(sx*178.4,-.12,0,1.2,.5,454,MARBLE_DARK);mbl(sx*178.4,.18,0,1.35,.14,454,MARBLE_MID);
  mbl(sx*158.4,-.12,0,1.2,.5,414,MARBLE_DARK);mbl(sx*158.4,.18,0,1.35,.14,414,MARBLE_MID);
 }

 // Recessed Inner Golden Water River (内金水河, z = 153.5..162.5)
 const innerRiver=new T.Mesh(geo,waterMat);
 innerRiver.position.set(0,-.36,158);innerRiver.scale.set(312,.12,9.0);innerRiver.receiveShadow=true;world.add(innerRiver);

 // Raised Decorative Garden Pond with carved marble coping rim & water at y = 0.16 (zero Z-fighting!)
 function raisedPond(cx,cz,w,d){
  mbl(cx,.14,cz,w+.8,.28,d+.8,MARBLE);
  const wm=new T.Mesh(geo,waterMat);
  wm.position.set(cx,.16,cz);wm.scale.set(w,.16,d);wm.receiveShadow=true;world.add(wm);
  const rY=.30,t=.46;
  mbl(cx,rY,cz-d/2-.23,w+t*2,.18,t,MARBLE_MID);mbl(cx,rY,cz+d/2+.23,w+t*2,.18,t,MARBLE_MID);
  mbl(cx-w/2-.23,rY,cz,t,.18,d,MARBLE_MID);mbl(cx+w/2+.23,rY,cz,t,.18,d,MARBLE_MID);
  for(const sx of [-1,1])for(const sz of [-1,1])mbl(cx+sx*(w/2+.23),rY+.16,cz+sz*(d/2+.23),.54,.18,.54,MARBLE);
 }

 // Central Imperial Avenue (御道) — Top at y = 0.10m, flanked by dark granite curbs (牙子石), carved slab joints & stone drainage grates (石箅)!
 function imperialRoad(cx,z1,z2,w=8.4){
  const cz=(z1+z2)/2,len=Math.abs(z2-z1),zMin=Math.min(z1,z2),zMax=Math.max(z1,z2);
  mbl(cx,.04,cz,w,.12,len,MARBLE);
  for(const side of [-1,1]){
   addD(cx+side*(w/2+.26),.045,cz,.48,.13,len,CURB);
   addD(cx+side*(w/2+.62),.025,cz,.24,.07,len,GRANITE);
  }
  for(let z=zMin+1.5;z<zMax-1;z+=3.2){
   addD(cx,.105,z,w-.4,.014,.14,MARBLE_DARK);
  }
  for(let z=zMin+4;z<zMax-3;z+=10){
   for(const side of [-1,1]){
    addD(cx+side*(w/2+.92),.035,z,.52,.07,.62,CURB);
    addD(cx+side*(w/2+.92),.072,z,.28,.02,.38,BRONZE);
   }
  }
  physics.surface(cx,cz,w+1.0,len,.10);
 }
 imperialRoad(0,163.4,202,9.0);
 imperialRoad(0,130.5,152.6,9.0);
 imperialRoad(0,73.8,118.5,10.0);
 imperialRoad(0,-52.5,-47.8,9.0);
 imperialRoad(0,-64.4,-60.5,8.4);
 imperialRoad(0,-153.5,-149.5,8.0);
 imperialRoad(0,-186.5,-175.5,8.4);

 // Secondary Ceremonial Stone Walkways (东西/十字甬道) — top = 0.06m, strictly clear of 御道 (|x|>5.6) & terraces!
 function sideWalkway(x1,z1,x2,z2,w=4.4){
  const horiz=Math.abs(x2-x1)>=Math.abs(z2-z1);
  const cx=(x1+x2)/2,cz=(z1+z2)/2,len=horiz?Math.abs(x2-x1):Math.abs(z2-z1);
  if(len<.5)return;
  addD(cx,.03,cz,horiz?len:w,.06,horiz?w:len,MARBLE_MID);
  for(const side of [-1,1]){
   const off=side*(w/2+.18);
   addD(horiz?cx:cx+off,.035,horiz?cz+off:cz,horiz?len:.34,.07,horiz?.34:len,CURB);
  }
  const step=3.6,n=Math.floor(len/step);
  for(let i=1;i<n;i++){
   const p=(horiz?Math.min(x1,x2):Math.min(z1,z2))+i*step;
   addD(horiz?p:cx,.064,horiz?cz:p,horiz?.12:w-.3,.012,horiz?w-.3:.12,GRANITE);
  }
  physics.surface(cx,cz,horiz?len:w+.5,horiz?w+.5:len,.06);
 }
 sideWalkway(6.0,96,60,96,4.8);
 sideWalkway(-60,96,-6.0,96,4.8);
 sideWalkway(36,99,36,120,4.2);
 sideWalkway(-36,99,-36,120,4.2);
 sideWalkway(6.0,140,104,140,4.4);
 sideWalkway(-104,140,-6.0,140,4.4);
 sideWalkway(110,121,110,132,4.4);
 sideWalkway(-110,121,-110,132,4.4);
 sideWalkway(6.0,-49,124,-49,4.6);
 sideWalkway(-124,-49,-6.0,-49,4.6);
 sideWalkway(32,-146,32,-60,4.4);
 sideWalkway(-32,-146,-32,-60,4.4);
 sideWalkway(50,-46,50,86,4.6);
 sideWalkway(-50,-46,-50,86,4.6);

 // Imperial Garden Pebble Mosaic Paving (御花园五彩鹅卵石花街铺地, top = 0.06m, non-overlapping!)
 function gardenMosaic(cx,cz,w,d){
  addD(cx,.028,cz,w,.056,d,CURB);
  addD(cx,.032,cz,w-.5,.060,d-.5,MARBLE_MID);
  const cols=Math.max(2,Math.floor((w-1)/2.2)),rows=Math.max(2,Math.floor((d-1)/2.2));
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
   const px=cx-(cols-1)*1.1+c*2.2,pz=cz-(rows-1)*1.1+r*2.2;
   const alt=(r+c)%3;
   addD(px,.064,pz,1.4,.012,1.4,alt===0?TERRA:alt===1?MARBLE:GRANITE);
   addD(px,.070,pz,.65,.010,.65,alt===0?GOLD_DEEP:alt===1?CURB:MARBLE);
  }
  physics.surface(cx,cz,w,d,.06);
 }
 gardenMosaic(-14,-162,7.6,6.4);
 gardenMosaic(14,-162,7.6,6.4);
 gardenMosaic(-14,-175,7.6,6.4);
 gardenMosaic(14,-175,7.6,6.4);

 // =========================================================================
 // 2. 5x MUSEUM-GRADE BALUSTRADES, SUMERU PEDESTALS & ARCHITECTURAL PRIMITIVES
 // =========================================================================

 // Sculpted 汉白玉望柱栏杆: 5-part lotus/cloud posts, 地栿 bottom sill, 浮雕华板 panels with shadow frame,
 // twin 净瓶柱 miniature balusters, 寻杖 beveled top rail, and 4-part 螭首排水龙头 dragon water spouts!
 function marbleBalustrade(x1,z1,x2,z2,y,dragonSpouts=false,outDir=0){
  const len=Math.hypot(x2-x1,z2-z1);if(len<.5)return;
  const horiz=Math.abs(x2-x1)>=Math.abs(z2-z1);
  const cx=(x1+x2)/2,cz=(z1+z2)/2;
  mbl(cx,y+.11,cz,horiz?len:.44,.22,horiz?.44:len,MARBLE_MID);
  mbl(cx,y+.96,cz,horiz?len:.34,.14,horiz?.34:len,MARBLE);
  mbl(cx,y+1.04,cz,horiz?len:.24,.06,horiz?.24:len,MARBLE_MID);

  const segs=Math.max(1,Math.round(len/2.2));
  for(let i=0;i<=segs;i++){
   const px=x1+(x2-x1)*i/segs,pz=z1+(z2-z1)*i/segs;
   mbl(px,y+.16,pz,.50,.30,.50,MARBLE_MID);
   mbl(px,y+.66,pz,.34,.78,.34,MARBLE);
   mbl(px,y+1.08,pz,.44,.12,.44,MARBLE_MID);
   mbl(px,y+1.24,pz,.38,.22,.38,MARBLE);
   mbl(px,y+1.40,pz,.22,.14,.22,MARBLE);

   if(dragonSpouts&&i>0&&i<segs){
    const dir=outDir||(horiz?(z1>=0?1:-1):(x1>=0?1:-1));
    const nx=horiz?0:dir,nz=horiz?dir:0;
    mbl(px+nx*.32,y-.14,pz+nz*.32,horiz?.34:.38,.34,horiz?.38:.34,MARBLE_MID);
    mbl(px+nx*.68,y-.16,pz+nz*.68,horiz?.26:.56,.26,horiz?.56:.26,MARBLE);
    mbl(px+nx*.94,y-.04,pz+nz*.94,horiz?.30:.24,.22,horiz?.24:.30,MARBLE);
    mbl(px+nx*1.04,y-.19,pz+nz*1.04,horiz?.24:.34,.20,horiz?.34:.24,MARBLE_MID);
   }

   if(i<segs){
    const mx=(px+(x1+(x2-x1)*(i+1)/segs))/2;
    const mz=(pz+(z1+(z2-z1)*(i+1)/segs))/2;
    const bayLen=len/segs-.42;
    if(bayLen>.35){
     mbl(mx,y+.45,mz,horiz?bayLen:.20,.46,horiz?.20:bayLen,MARBLE);
     addD(mx,y+.46,mz,horiz?bayLen-.24:.24,.30,horiz?.24:bayLen-.24,MARBLE_DARK);
     mbl(mx,y+.46,mz,horiz?bayLen*.48:.28,.20,horiz?.28:bayLen*.48,MARBLE);
     mbl(mx,y+.71,mz,horiz?bayLen:.26,.09,horiz?.26:bayLen,MARBLE_MID);
     for(const f of [-.24,.24]){
      const sx=horiz?mx+bayLen*f:mx,sz=horiz?mz:mz+bayLen*f;
      mbl(sx,y+.82,sz,.16,.18,.16,MARBLE);
      addD(sx,y+.82,sz,.22,.07,.22,MARBLE_MID);
     }
    }
   }
  }
 }

 // Sumeru Pedestal Waist Molding (须弥座 上枭 / 束腰 / 间柱 / 下枋 + 仰莲覆莲齿饰) around vertical terrace faces!
 function sumeruWaist(cx,cz,w,d,yBot,yTop){
  const h=yTop-yBot,midY=(yBot+yTop)/2;
  mbl(cx,yTop-.12,cz,w+.32,.22,d+.32,MARBLE);
  mbl(cx,yBot+.12,cz,w+.30,.22,d+.30,MARBLE_MID);
  addD(cx,midY,cz,w+.06,h*.42,d+.06,MARBLE_DARK);
  const step=4.0;
  for(let x=cx-w/2+2;x<=cx+w/2-2;x+=step){
   for(const sz of [-1,1])mbl(x,midY,cz+sz*(d/2+.10),.38,h*.52,.22,MARBLE);
  }
  for(let z=cz-d/2+2;z<=cz+d/2-2;z+=step){
   for(const sx of [-1,1])mbl(cx+sx*(w/2+.10),midY,z,.22,h*.52,.38,MARBLE);
  }
  // Carved upper/lower lotus-petal (仰莲 / 覆莲) dentils every 1.2m
  for(let x=cx-w/2+.8;x<=cx+w/2-.8;x+=1.2){
   for(const sz of [-1,1]){
    addD(x,yTop-.26,cz+sz*(d/2+.18),.56,.14,.14,MARBLE_MID);
    addD(x,yBot+.26,cz+sz*(d/2+.18),.56,.14,.14,MARBLE);
   }
  }
  for(let z=cz-d/2+.8;z<=cz+d/2-.8;z+=1.2){
   for(const sx of [-1,1]){
    addD(cx+sx*(w/2+.18),yTop-.26,z,.14,.14,.56,MARBLE_MID);
    addD(cx+sx*(w/2+.18),yBot+.26,z,.14,.14,.56,MARBLE);
   }
  }
 }

 // Grounded Stepped White-Marble Stair Balustrade (踏跺望柱华板栏杆 + 抱鼓石) — zero floating parts!
 function steppedStairRail(railPos,startCoord,endCoord,yStart,yEnd,count,axis,isInner=false){
  const isZ=axis==='z';
  const delta=(endCoord-startCoord)/count;
  const stepLen=Math.abs(delta);
  const dir=delta>=0?1:-1;
  const rw=isInner?.28:.38;
  const putM=(longPos,y,latPos,longW,h,latW,c)=>isZ?mbl(latPos,y,longPos,latW,h,longW,c):mbl(longPos,y,latPos,longW,h,latW,c);
  const putD=(longPos,y,latPos,longW,h,latW,c)=>isZ?addD(latPos,y,longPos,latW,h,longW,c):addD(longPos,y,latPos,longW,h,latW,c);

  for(let i=0;i<count;i++){
   const y=yStart+(yEnd-yStart)*(i+1)/(count+1);
   const pos=startCoord+delta*(i+.5);
   const segL=stepLen+.06;
   // Grounded cheek wall / plinth (踏跺地栿) anchored solidly down into the stair tread below
   const plinthBot=i===0?yStart:Math.max(yStart,y-.65);
   const plinthTop=y+.18;
   putM(pos,(plinthBot+plinthTop)/2,railPos,segL,plinthTop-plinthBot,rw+.08,MARBLE_MID);
   // Carved 华板 baluster panel with recessed shadow frame & raised central relief medallion
   putM(pos,y+.46,railPos,segL,.42,isInner?.16:.20,MARBLE);
   if(stepLen>.32){
    putD(pos,y+.46,railPos,Math.max(.18,stepLen-.20),.26,isInner?.20:.24,MARBLE_DARK);
    putM(pos,y+.46,railPos,Math.max(.14,stepLen*.48),.18,isInner?.24:.28,MARBLE);
   }
   // Mid-rail (净瓶柱下枋) + miniature 净瓶柱 balusters + beveled 寻杖 top handrail
   putM(pos,y+.72,railPos,segL,.08,rw-.04,MARBLE_MID);
   putM(pos,y+.82,railPos,isInner?.12:.14,.16,isInner?.12:.14,MARBLE);
   putM(pos,y+.94,railPos,segL,.12,rw,MARBLE);
   putM(pos,y+1.02,railPos,segL,.05,rw-.10,MARBLE_MID);

   // Carved 5-part 望柱 newel posts at start, every 3 steps, and top landing
   if(i===0||i===count-1||i%3===0){
    const pw=isInner?.32:.42;
    putM(pos,y+.16,railPos,pw,.30,pw,MARBLE_MID);
    putM(pos,y+.64,railPos,pw-.10,.78,pw-.10,MARBLE);
    putM(pos,y+1.06,railPos,pw-.02,.10,pw-.02,MARBLE_MID);
    putM(pos,y+1.22,railPos,pw-.06,.20,pw-.06,MARBLE);
    putM(pos,y+1.38,railPos,pw-.18,.14,pw-.18,MARBLE);
   }
  }

  // Sculpted 抱鼓石 (imperial drum stone terminal) firmly seated at the bottom step (startCoord)
  const gPos=startCoord-dir*.28;
  const baseW=isInner?.36:.48;
  putM(gPos,yStart+.16,railPos,.64,.32,baseW+.08,MARBLE_MID);
  putM(gPos,yStart+.52,railPos,.56,.44,baseW,MARBLE);
  putD(gPos,yStart+.58,railPos,.38,.36,baseW+.06,MARBLE_DARK);
  putM(gPos,yStart+.84,railPos,.44,.32,baseW-.04,MARBLE);
  putM(gPos,yStart+1.06,railPos,.26,.16,baseW-.12,MARBLE_MID);
 }

 // Walkable White Marble Staircase — steps strictly below yEnd (zero terrace overlap!) + stepped balustrades & 丹陛御路
 function marbleStairs(cx,zStart,zEnd,width,yStart,yEnd,opts={}){
  const {dragonRamp=false,axis='z'}=opts;
  const count=Math.max(1,Math.ceil(Math.abs(yEnd-yStart)/.30));
  if(axis==='z'){
   const dz=(zEnd-zStart)/count,stepD=Math.abs(dz);
   for(let i=0;i<count;i++){
    const y=yStart+(yEnd-yStart)*(i+1)/(count+1);
    const z=zStart+dz*(i+.5);
    platform(cx,z,width,stepD,y,MARBLE);
    addD(cx,y-.06,z,width+.08,.07,stepD-.04,MARBLE_MID);
   }
   for(const side of [-1,1]){
    steppedStairRail(cx+side*(width/2+.34),zStart,zEnd,yStart,yEnd,count,'z',false);
   }
   if(dragonRamp){
    for(let i=0;i<count;i++){
     const y=yStart+(yEnd-yStart)*(i+1)/(count+1);
     const z=zStart+dz*(i+.5);
     // Stepped marble bed & border curbs seated solidly on each tread
     mbl(cx,y+.08,z,3.6,.18,stepD+.05,MARBLE);
     for(const cs of [-1,1])mbl(cx+cs*1.66,y+.18,z,.28,.08,stepD+.05,MARBLE_MID);
     // Wave base + alternating golden/ivory carved dragon relief + flaming pearl
     addD(cx,y+.18,z,2.9,.06,stepD*.84,MARBLE_DARK);
     addD(cx,y+.22,z,i%2?2.1:1.4,.05,stepD*.62,i%2?GOLD_BRIGHT:GOLD_DEEP);
     addD(cx+(i%2?.72:-.72),y+.24,z,.48,.06,stepD*.48,MARBLE);
     if(i%3===1)addD(cx,y+.26,z,.30,.06,.30,GOLD_BRIGHT);
    }
    for(const side of [-1,1]){
     steppedStairRail(cx+side*2.02,zStart,zEnd,yStart,yEnd,count,'z',true);
    }
   }
  }else{
   const dx=(zEnd-zStart)/count,stepW=Math.abs(dx);
   for(let i=0;i<count;i++){
    const y=yStart+(yEnd-yStart)*(i+1)/(count+1);
    const x=zStart+dx*(i+.5);
    platform(x,cx,stepW,width,y,MARBLE);
    addD(x,y-.06,cx,stepW-.04,.07,width+.08,MARBLE_MID);
   }
   for(const side of [-1,1]){
    steppedStairRail(cx+side*(width/2+.34),zStart,zEnd,yStart,yEnd,count,'x',false);
   }
  }
 }

 // 4x Ultra-High-Fidelity Chinese Roof: Fine 举折 curve, 5-layer cantilevered 斗拱 & 飞椽 on ALL 4 sides & tiers,
 // 3-segment sloped 筒瓦 ribbing, 3-part gilded 瓦当/勾头/滴水, stepped 垂脊 + 3-part 脊兽 + hanging 惊雀铃 bells,
 // carved 龙纹脊砖 正脊 + 8-voxel 大吻 dragon finials, ornate 博风板/悬鱼/惹草 gables, and mullioned 重檐平座!
 function detailedRoof(cx,baseY,cz,w,d,h,opts={}){
  const {color=GOLD,trimColor=null,doubleEave=true,gable=false,beasts=6,heroDetail=false}=opts;
  const edgeCol=trimColor||(color===GOLD?GOLD_DEEP:color===BLACK_TILE?GREEN_TRIM:GOLD_DEEP);
  const ridgeCol=color===GOLD?GOLD_RIDGE:color===BLACK_TILE?GREEN_TRIM:GOLD_BRIGHT;
  const tiers=doubleEave?2:1;
  let y=baseY;

  for(let t=0;t<tiers;t++){
   const tw=w*(t===0?1:.74),td=d*(t===0?1:.72);
   const th=h*(doubleEave?(t===0?.38:.50):1);
   const stepH=heroDetail?.14:.20;
   const steps=Math.max(8,Math.round(th/stepH));

   // 4-Layer Imperial Polychrome 斗拱 Frieze Band under Eaves
   add(cx,y-.18,cz,tw-1.2,.30,td-1.2,BLUE);
   add(cx,y-.48,cz,tw-1.4,.30,td-1.4,TEAL);
   addD(cx,y-.68,cz,tw-1.55,.12,td-1.55,GOLD_BRIGHT);
   addD(cx,y-.84,cz,tw-1.65,.18,td-1.65,RED_DARK);

   // Dense 5-Layer Cantilevered 斗拱 Brackets (坐斗/翘/昂/耍头/挑檐桁) on Front & Back
   const dStep=heroDetail?1.05:1.45;
   const dCount=Math.max(6,Math.min(heroDetail?46:30,Math.floor((tw-1.6)/dStep)));
   for(let i=0;i<=dCount;i++){
    const dx=cx-(tw-1.6)/2+i*(tw-1.6)/dCount;
    for(const sz of [-1,1]){
     addD(dx,y-.12,cz+sz*(td/2-.46),.28,.24,.88,TEAL);
     addD(dx,y-.28,cz+sz*(td/2-.60),.24,.18,.68,BLUE);
     addD(dx,y-.44,cz+sz*(td/2-.72),.22,.16,.50,GOLD_BRIGHT);
     addD(dx,y-.58,cz+sz*(td/2-.80),.18,.14,.34,RED);
     addD(dx,y-.70,cz+sz*(td/2-.86),.32,.10,.22,GOLD_DEEP);
    }
   }
   // Dense 5-Layer 斗拱 Brackets on East & West Sides
   const sStep=heroDetail?1.25:1.65;
   const sCount=Math.max(4,Math.min(heroDetail?26:16,Math.floor((td-1.6)/sStep)));
   for(let i=1;i<sCount;i++){
    const dz=cz-(td-1.6)/2+i*(td-1.6)/sCount;
    for(const sx of [-1,1]){
     addD(cx+sx*(tw/2-.46),y-.12,dz,.88,.24,.28,TEAL);
     addD(cx+sx*(tw/2-.60),y-.28,dz,.68,.18,.24,BLUE);
     addD(cx+sx*(tw/2-.72),y-.44,dz,.50,.16,.22,GOLD_BRIGHT);
     addD(cx+sx*(tw/2-.80),y-.58,dz,.34,.14,.18,RED);
     addD(cx+sx*(tw/2-.86),y-.70,dz,.22,.10,.32,GOLD_DEEP);
    }
   }

   // Double-row Exposed Rafter Tails (檐椽 + 飞椽) on ALL 4 sides & EVERY tier
   const rfStep=heroDetail?.42:.62;
   const rfN=Math.max(10,Math.min(heroDetail?110:70,Math.floor((tw-1.2)/rfStep)));
   for(let i=0;i<=rfN;i++){
    const rx=cx-(tw-1.2)/2+i*(tw-1.2)/rfN;
    for(const sz of [-1,1]){
     addD(rx,y-.03,cz+sz*(td/2-.16),.10,.10,.38,i%2===0?RED_DARK:GOLD_DEEP);
     addD(rx,y-.15,cz+sz*(td/2-.36),.10,.10,.30,i%2===0?GOLD_DEEP:TEAL);
    }
   }
   const sRfN=Math.max(6,Math.min(heroDetail?56:36,Math.floor((td-1.2)/rfStep)));
   for(let i=1;i<sRfN;i++){
    const rz=cz-(td-1.2)/2+i*(td-1.2)/sRfN;
    for(const sx of [-1,1]){
     addD(cx+sx*(tw/2-.16),y-.03,rz,.38,.10,.10,i%2===0?RED_DARK:GOLD_DEEP);
     addD(cx+sx*(tw/2-.36),y-.15,rz,.30,.10,.10,i%2===0?GOLD_DEEP:TEAL);
    }
   }

   // Fine 瓦垄 horizontal tile-course step seams along lower half of heroDetail roofs + corner 戗脊 accents
   if(heroDetail){
    const cStep=.55;
    const cCount=Math.max(6,Math.min(54,Math.floor((tw-1.6)/cStep)));
    for(let row=0;row<4;row++){
     const rf=(row+.6)/9.0;
     const rd=td*(1-Math.pow(rf,1.24)*(t===tiers-1?.85:.29));
     const ry=y+Math.pow(rf,1.24)*th+.08;
     const spanX=tw*(gable&&t===tiers-1?(1-rf*.20):(1-rf*(t===tiers-1?.52:.22)))-1.4;
     for(let c=0;c<=cCount;c++){
      const rx=cx-spanX/2+c*spanX/cCount;
      for(const sz of [-1,1]){
       tileD(rx,ry,cz+sz*(rd/2+.06),.26,.08,.10,row%2===0?GOLD_RIDGE:edgeCol);
      }
     }
    }
    for(const sx of [-1,1])for(const sz of [-1,1]){
     for(let qi=1;qi<=5;qi++){
      const qf=qi/6;
      const qx=cx+sx*(tw/2*(1-qf*(gable&&t===tiers-1?.19:.48))+.18);
      const qz=cz+sz*(td/2*(1-Math.pow(qf,1.24)*(t===tiers-1?.82:.28))+.18);
      const qy=y+Math.pow(qf,1.24)*th+.22;
      tileD(qx,qy,qz,.28,.16,.28,qi%2===0?GOLD_BRIGHT:GOLD_DEEP);
     }
    }
   }

   // Fine Concave 举折 Structural Slope Tiers
   for(let i=0;i<steps;i++){
    const f=i/(steps-1||1);
    const curve=Math.pow(f,1.24);
    const rw=gable&&t===tiers-1?tw*(1-f*.20):tw*(1-f*(t===tiers-1?.52:.22));
    const rd=td*(1-curve*(t===tiers-1?.86:.30));
    const ry=y+curve*th+stepH*.5;
    tile(cx,ry,cz,rw,stepH+.06,rd,i===0?edgeCol:color);
   }

   // 5-Segment Continuous 筒瓦 Glazed Tile Ribs + 3-Part Gilded 瓦当/勾头/滴水 Medallions
   const ribStep=heroDetail?.42:.58;
   const ribCount=Math.max(10,Math.min(heroDetail?112:72,Math.floor((tw-1.2)/ribStep)));
   for(let i=0;i<=ribCount;i++){
    const rx=cx-(tw-1.2)/2+i*(tw-1.2)/ribCount;
    for(const sz of [-1,1]){
     for(let seg=0;seg<5;seg++){
      const sf=(seg+.4)/5.2;
      const segD=td*(1-Math.pow(sf,1.24)*(t===tiers-1?.84:.29));
      const segY=y+Math.pow(sf,1.24)*th+.16;
      const maxX=tw*(gable&&t===tiers-1?(1-sf*.20):(1-sf*(t===tiers-1?.52:.22)))/2-.22;
      if(Math.abs(rx-cx)<=maxX){
       tileD(rx,segY,cz+sz*(segD/2+.04),.11,th*.17+.09,.17,seg%2===0?edgeCol:color===GOLD?GOLD_RIDGE:edgeCol);
      }
     }
     // 3-part 瓦当 / 勾头 / 滴水
     tileD(rx,y+.22,cz+sz*(td/2+.08),.16,.16,.12,GOLD_BRIGHT);
     tileD(rx,y+.08,cz+sz*(td/2+.10),.13,.13,.10,GOLD_RIDGE);
     tileD(rx,y-.05,cz+sz*(td/2+.08),.10,.15,.09,edgeCol);
    }
   }
   const sRibStep=heroDetail?.56:.78;
   const sRibCount=Math.max(6,Math.min(heroDetail?58:38,Math.floor((td-1.2)/sRibStep)));
   for(let i=1;i<sRibCount;i++){
    const rz=cz-(td-1.2)/2+i*(td-1.2)/sRibCount;
    for(const sx of [-1,1]){
     for(let seg=0;seg<4;seg++){
      const sf=(seg+.4)/4.2;
      const segW=tw*(gable&&t===tiers-1?(1-sf*.20):(1-sf*(t===tiers-1?.52:.22)));
      const segY=y+Math.pow(sf,1.24)*th+.16;
      const maxZ=td*(1-Math.pow(sf,1.24)*(t===tiers-1?.84:.29))/2-.22;
      if(Math.abs(rz-cz)<=maxZ){
       tileD(cx+sx*(segW/2+.04),segY,rz,.17,th*.20+.09,.11,seg%2===0?edgeCol:color===GOLD?GOLD_RIDGE:edgeCol);
      }
     }
     tileD(cx+sx*(tw/2+.08),y+.22,rz,.12,.16,.16,GOLD_BRIGHT);
     tileD(cx+sx*(tw/2+.10),y+.08,rz,.10,.13,.13,GOLD_RIDGE);
     tileD(cx+sx*(tw/2+.08),y-.05,rz,.09,.15,.10,edgeCol);
    }
   }

   // Sweeping 垂脊 Hip Ridges, Upturned 翼角, Hanging Golden 惊雀铃 Bells & 3-Part 仙人走兽
   for(const sx of [-1,1])for(const sz of [-1,1]){
    tile(cx+sx*(tw/2+.22),y+.26,cz+sz*(td/2+.22),1.05,.26,1.05,edgeCol);
    tile(cx+sx*(tw/2+.62),y+.54,cz+sz*(td/2+.62),.74,.28,.74,ridgeCol);
    tileD(cx+sx*(tw/2+.94),y+.82,cz+sz*(td/2+.94),.44,.28,.44,GOLD_BRIGHT);
    tileD(cx+sx*(tw/2+.90),y+1.12,cz+sz*(td/2+.90),.22,.44,.22,GOLD_BRIGHT);
    // Hanging golden wind-bell (惊雀铃) beneath upturned corner eave
    tileD(cx+sx*(tw/2+.68),y+.14,cz+sz*(td/2+.68),.06,.48,.06,GOLD_DEEP);
    lit(cx+sx*(tw/2+.68),y-.14,cz+sz*(td/2+.68),.18,.22,.18,GOLD_BRIGHT);
    // Stepped 垂脊 hip ridge tiles
    const hipSteps=heroDetail?9:6;
    for(let hs=1;hs<hipSteps;hs++){
     const hf=hs/hipSteps;
     const hx=cx+sx*(tw/2*(1-hf*(gable&&t===tiers-1?.19:.48))+.10);
     const hz=cz+sz*(td/2*(1-Math.pow(hf,1.24)*(t===tiers-1?.82:.28))+.10);
     const hy=y+Math.pow(hf,1.24)*th+.30;
     tileD(hx,hy,hz,.36,.24,.36,ridgeCol);
     tileD(hx,hy+.16,hz,.22,.12,.22,GOLD_BRIGHT);
    }
    // 3-voxel sculpted 仙人走兽 ridge beasts
    const bMax=t===tiers-1?beasts:Math.min(beasts,4);
    for(let b=0;b<bMax;b++){
     const bf=(b+1)/(bMax+2.5);
     const bx=cx+sx*(tw/2*(1-bf*(gable&&t===tiers-1?.18:.46))+.12);
     const bz=cz+sz*(td/2*(1-Math.pow(bf,1.24)*.80)+.12);
     const by=y+Math.pow(bf,1.24)*th+.46;
     tileD(bx,by,bz,.34,.20,.34,ridgeCol);
     tileD(bx,by+.22,bz,.22,.28,.22,GOLD_BRIGHT);
     tileD(bx+sx*.06,by+.40,bz+sz*.06,.12,.18,.12,GOLD_RIDGE);
    }
   }

   // Ornate 歇山顶山花 Gable Pediments (博风板 / 悬鱼 / 惹草)
   if(gable&&t===tiers-1){
    const gw=tw*.80;
    for(const sx of [-1,1]){
     const gx=cx+sx*(gw/2);
     add(gx,y+th*.58,cz,.48,th*.58,td*.36,RED_DARK);
     addD(gx+sx*.18,y+th*.60,cz,.16,th*.44,td*.24,TEAL);
     for(let bf=0;bf<4;bf++){
      const zOff=(td*.18)*(bf/3);
      const by=y+th*(.92-bf*.14);
      tileD(gx+sx*.26,by,cz+zOff,.22,.22,.42,GOLD_BRIGHT);
      if(bf>0)tileD(gx+sx*.26,by,cz-zOff,.22,.22,.42,GOLD_BRIGHT);
     }
     // Carved golden 悬鱼 pendant & 惹草 floral finials
     tileD(gx+sx*.30,y+th*.72,cz,.24,th*.34,.36,GOLD_BRIGHT);
     tileD(gx+sx*.32,y+th*.54,cz,.18,.26,.54,GOLD_RIDGE);
     tileD(gx+sx*.28,y+th*.92,cz,.26,.28,.26,GOLD_BRIGHT);
     tileD(gx+sx*.24,y+th*.84,cz,.24,.28,td*.34,edgeCol);
    }
   }

   y+=th;
   if(doubleEave&&t===0){
    const cw=tw*.70,cd=td*.68,ch=Math.max(1.7,h*.22);
    add(cx,y+ch/2,cz,cw,ch,cd,RED);
    addD(cx,y+.18,cz,cw+.4,.22,cd+.4,GOLD_DEEP);
    addD(cx,y+ch-.16,cz,cw+.36,.18,cd+.36,GOLD_BRIGHT);
    // Corner 角柱 on upper clerestory
    for(const sx of [-1,1])for(const sz of [-1,1])addD(cx+sx*(cw/2+.04),y+ch/2,cz+sz*(cd/2+.04),.42,ch+.08,.42,PILLAR);
    const wCols=Math.max(3,Math.min(15,Math.floor(cw/2.4)));
    for(let i=0;i<wCols;i++){
     const wx=cx+(i-(wCols-1)/2)*(cw/(wCols+1));
     for(const sz of [-1,1]){
      addD(wx,y+ch*.52,cz+sz*(cd/2+.06),1.38,ch*.60,.14,RED_DARK);
      lit(wx,y+ch*.52,cz+sz*(cd/2+.10),.98,ch*.44,.08,WINDOW_GLOW);
      for(const mx of [-.28,0,.28])addD(wx+mx,y+ch*.52,cz+sz*(cd/2+.14),.07,ch*.46,.06,RED_DARK);
      for(const my of [.40,.64])addD(wx,y+ch*my,cz+sz*(cd/2+.14),1.02,.07,.06,RED_DARK);
     }
    }
    y+=ch;
   }
  }

  // Sculpted 正脊 Main Ridge with Rhythmic 龙纹脊砖 & 8-Voxel 大吻 Dragon Finials
  const ridgeW=gable?w*(doubleEave?.62:.78):Math.max(2.4,w*(doubleEave?.36:.48));
  tile(cx,y+.30,cz,ridgeW,.56,.72,ridgeCol);
  tileD(cx,y+.32,cz,ridgeW-.8,.26,.78,GOLD_DEEP);
  tile(cx,y+.68,cz,ridgeW-.4,.24,.40,GOLD_BRIGHT);
  const rBricks=Math.max(3,Math.floor(ridgeW/.9));
  for(let b=0;b<rBricks;b++){
   const rx=cx-ridgeW/2+.45+b*(ridgeW-.9)/Math.max(1,rBricks-1);
   tileD(rx,y+.84,cz,.38,.14,.46,b%2===0?GOLD_BRIGHT:GOLD_DEEP);
   tileD(rx,y+.32,cz,.24,.34,.82,b%2===0?GOLD_BRIGHT:GOLD_RIDGE);
  }
  for(const sx of [-1,1]){
   const fx=cx+sx*(ridgeW/2);
   tile(fx,y+.78,cz,.82,1.18,.88,GOLD_BRIGHT);
   tileD(fx-sx*.24,y+.62,cz,.48,.48,.94,GOLD_DEEP);
   tile(fx+sx*.28,y+1.32,cz,.48,.62,.58,GOLD_RIDGE);
   tileD(fx+sx*.42,y+1.66,cz,.26,.36,.34,GOLD_BRIGHT);
   tileD(fx-sx*.18,y+1.52,cz,.18,.72,.22,GOLD_BRIGHT);
   tileD(fx+sx*.05,y+1.82,cz,.14,.32,.18,GOLD_BRIGHT);
   tileD(fx-sx*.36,y+1.16,cz,.22,.28,.30,GOLD_RIDGE);
   tileD(fx+sx*.18,y+.42,cz,.36,.28,.96,GOLD_BRIGHT);
  }
 }

 // 4x Ultra-Detailed Pyramidal 攒尖顶 Roof
 function detailedPyramidalRoof(cx,baseY,cz,size,h,opts={}){
  const {color=GOLD,trimColor=null,doubleEave=false}=opts;
  const edgeCol=trimColor||(color===GOLD?GOLD_DEEP:GOLD_BRIGHT);
  const tiers=doubleEave?2:1;
  let y=baseY;
  for(let t=0;t<tiers;t++){
   const sz=size*(t===0?1:.72),th=h*(doubleEave?(t===0?.40:.60):1);
   const steps=Math.max(10,Math.round(th/.16));
   add(cx,y-.18,cz,sz-.9,.30,sz-.9,BLUE);
   add(cx,y-.46,cz,sz-1.1,.26,sz-1.1,TEAL);
   addD(cx,y-.64,cz,sz-1.2,.12,sz-1.2,GOLD_BRIGHT);
   // Dense 4-side 斗拱 & 飞椽 under pyramidal eaves
   const dCount=Math.max(4,Math.floor((sz-1.2)/1.15));
   for(let i=0;i<=dCount;i++){
    const o=-(sz-1.2)/2+i*(sz-1.2)/dCount;
    for(const sgn of [-1,1]){
     addD(cx+o,y-.12,cz+sgn*(sz/2-.42),.24,.22,.72,TEAL);
     addD(cx+o,y-.34,cz+sgn*(sz/2-.58),.20,.16,.44,GOLD_BRIGHT);
     addD(cx+o,y-.03,cz+sgn*(sz/2-.16),.11,.11,.36,i%2===0?RED_DARK:GOLD_DEEP);
     addD(cx+sgn*(sz/2-.42),y-.12,cz+o,.72,.22,.24,TEAL);
     addD(cx+sgn*(sz/2-.58),y-.34,cz+o,.44,.16,.20,GOLD_BRIGHT);
     addD(cx+sgn*(sz/2-.16),y-.03,cz+o,.36,.11,.11,i%2===0?RED_DARK:GOLD_DEEP);
    }
   }
   for(let i=0;i<steps;i++){
    const f=i/(steps-1||1),curve=Math.pow(f,1.25);
    const s=sz*(1-f*(t===tiers-1?.90:.30));
    tile(cx,y+curve*th+.18,cz,s,.24,s,i===0?edgeCol:color);
   }
   const rc=Math.max(8,Math.floor(sz/.58));
   for(let i=0;i<=rc;i++){
    const o=-(sz-1)/2+i*(sz-1)/rc;
    for(const sgn of [-1,1]){
     for(let seg=0;seg<4;seg++){
      const sf=(seg+.4)/4.2;
      const ss=sz*(1-sf*(t===tiers-1?.86:.28));
      const sy=y+Math.pow(sf,1.25)*th+.16;
      if(Math.abs(o)<=ss/2-.22){
       tileD(cx+o,sy,cz+sgn*(ss/2+.04),.11,th*.22+.09,.16,seg%2===0?edgeCol:color===GOLD?GOLD_RIDGE:edgeCol);
       tileD(cx+sgn*(ss/2+.04),sy,cz+o,.16,th*.22+.09,.11,seg%2===0?edgeCol:color===GOLD?GOLD_RIDGE:edgeCol);
      }
     }
     tileD(cx+o,y+.22,cz+sgn*(sz/2+.08),.16,.16,.12,GOLD_BRIGHT);
     tileD(cx+o,y+.02,cz+sgn*(sz/2+.08),.11,.15,.09,edgeCol);
     tileD(cx+sgn*(sz/2+.08),y+.22,cz+o,.12,.16,.16,GOLD_BRIGHT);
     tileD(cx+sgn*(sz/2+.08),y+.02,cz+o,.09,.15,.11,edgeCol);
    }
   }
   for(const sx of [-1,1])for(const sgnz of [-1,1]){
    tile(cx+sx*(sz/2+.22),y+.28,cz+sgnz*(sz/2+.22),.86,.26,.86,edgeCol);
    tile(cx+sx*(sz/2+.56),y+.54,cz+sgnz*(sz/2+.56),.56,.28,.56,GOLD_BRIGHT);
    tileD(cx+sx*(sz/2+.80),y+.82,cz+sgnz*(sz/2+.80),.24,.38,.24,GOLD_BRIGHT);
    // Hanging golden corner bell
    tileD(cx+sx*(sz/2+.58),y+.14,cz+sgnz*(sz/2+.58),.06,.44,.06,GOLD_DEEP);
    lit(cx+sx*(sz/2+.58),y-.12,cz+sgnz*(sz/2+.58),.16,.20,.16,GOLD_BRIGHT);
    // Stepped 垂脊 hip ridges with beasts
    for(let hs=1;hs<=6;hs++){
     const hf=hs/7;
     const sp=sz/2*(1-hf*(t===tiers-1?.82:.28))+.10;
     const hy=y+Math.pow(hf,1.25)*th+.30;
     tileD(cx+sx*sp,hy,cz+sgnz*sp,.28,.22,.28,GOLD_RIDGE);
     if(hs<=4)tileD(cx+sx*sp,hy+.20,cz+sgnz*sp,.16,.24,.16,GOLD_BRIGHT);
    }
   }
   y+=th;
   if(doubleEave&&t===0){
    add(cx,y+.9,cz,sz*.64,1.8,sz*.64,RED);
    lit(cx,y+.9,cz,sz*.66,.75,sz*.35,WINDOW_GLOW);
    lit(cx,y+.9,cz,sz*.35,.75,sz*.66,WINDOW_GLOW);
    for(const mx of [-.14,0,.14]){
     addD(cx+mx*sz,y+.9,cz+sz*.33,.07,.78,.07,RED_DARK);
     addD(cx+mx*sz,y+.9,cz-sz*.33,.07,.78,.07,RED_DARK);
     addD(cx+sz*.33,y+.9,cz+mx*sz,.07,.78,.07,RED_DARK);
     addD(cx-sz*.33,y+.9,cz+mx*sz,.07,.78,.07,RED_DARK);
    }
    y+=1.75;
   }
  }
  // 6-Tier Sculpted Lotus 宝顶 Spire
  tile(cx,y+.22,cz,1.65,.32,1.65,GOLD_DEEP);
  tileD(cx,y+.48,cz,1.35,.26,1.35,GOLD_BRIGHT);
  tile(cx,y+.78,cz,1.06,.42,1.06,GOLD_RIDGE);
  tileD(cx,y+1.16,cz,.82,.38,.82,GOLD_BRIGHT);
  tile(cx,y+1.52,cz,.58,.44,.58,GOLD_RIDGE);
  lit(cx,y+1.98,cz,.40,.54,.40,'#fff4b5');
 }

 // 4x Ultra-High-Fidelity Palace Hall
 function palaceHall(cx,cz,w,d,wallH,roofH,opts={}){
  const {baseY=0,doubleEave=true,gable=false,square=false,plaque=true,name='',plaqueFacing='south',plaqueStyle='blue',solid=true,roofColor=GOLD,trimColor=null,beasts=6,twoStory=false,rotated=false,throne=false,heroDetail=false}=opts;
  const hw=rotated?d:w,hd=rotated?w:d;
  const coreW=hw-2.8,coreD=hd-2.8;
  if(solid)wall(cx,baseY+wallH/2,cz,coreW,wallH,coreD,RED);
  else add(cx,baseY+wallH/2,cz,coreW,wallH,coreD,RED);

  // Multi-layered 台明 plinth (陡板石 dark recess + 阶条石 upper lip) + fine horizontal dado & cornice trim
  mbl(cx,baseY+.32,cz,hw+.7,.64,hd+.7,MARBLE);
  addD(cx,baseY+.32,cz,hw+.74,.28,hd+.74,MARBLE_DARK);
  mbl(cx,baseY+.72,cz,hw+.28,.18,hd+.28,MARBLE_MID);
  for(const yBand of [1.15,2.15]){
   if(yBand<wallH-1.2){
    addD(cx,baseY+yBand,cz+coreD/2+.06,coreW+.12,.10,.10,GOLD_DEEP);
    addD(cx,baseY+yBand,cz-(coreD/2+.06),coreW+.12,.10,.10,GOLD_DEEP);
   }
  }

  const colX=Math.max(3,Math.min(11,Math.round(hw/4.6)));
  const colZ=Math.max(2,Math.min(7,Math.round(hd/4.6)));
  for(const sz of [-1,1]){
   add(cx,baseY+wallH-.42,cz+sz*(hd/2-.55),hw-1.0,.52,.46,BLUE);
   addD(cx,baseY+wallH-.72,cz+sz*(hd/2-.55),hw-1.1,.14,.50,GOLD_BRIGHT);
   addD(cx,baseY+wallH-.12,cz+sz*(hd/2-.55),hw-1.05,.12,.52,TEAL);
  }
  for(const sx of [-1,1]){
   add(cx+sx*(hw/2-.55),baseY+wallH-.42,cz,.46,.52,hd-1.0,BLUE);
   addD(cx+sx*(hw/2-.55),baseY+wallH-.72,cz,.50,.14,hd-1.1,GOLD_BRIGHT);
   addD(cx+sx*(hw/2-.55),baseY+wallH-.12,cz,.52,.12,hd-1.05,TEAL);
  }
  for(let i=0;i<=colX;i++){
   const px=cx-hw/2+.65+i*(hw-1.3)/colX;
   for(const sz of [-1,1]){
    const pz=cz+sz*(hd/2-.55);
    // 4-tier 鼓镜柱础 drum-stone base
    mbl(px,baseY+.84,pz,1.06,.24,1.06,MARBLE);
    mbl(px,baseY+1.02,pz,.88,.14,.88,MARBLE_DARK);
    mbl(px,baseY+1.14,pz,.78,.14,.78,MARBLE_MID);
    addD(px,baseY+1.26,pz,.68,.10,.68,GOLD_DEEP);
    add(px,baseY+wallH/2+.15,pz,.62,wallH-.6,.62,PILLAR);
    // Banded 柱头 capital
    addD(px,baseY+wallH-.56,pz,.76,.22,.76,TEAL);
    addD(px,baseY+wallH-.78,pz,.70,.12,.70,GOLD_BRIGHT);
    if(i<colX){
     const bayW=(hw-1.3)/colX,bxMid=px+bayW/2;
     // 3-part carved 雀替 brackets
     addD(px+.54,baseY+wallH-.86,pz,.52,.30,.20,GOLD_BRIGHT);
     addD(px+.82,baseY+wallH-.82,pz,.22,.16,.16,TEAL);
     // 3-tier 金龙和玺彩画 (箍头 / 藻头 / 枋心) along architrave
     addD(px+.36,baseY+wallH-.42,pz+sz*.25,.24,.36,.07,RED_DARK);
     addD(px+bayW-.36,baseY+wallH-.42,pz+sz*.25,.24,.36,.07,RED_DARK);
     addD(bxMid,baseY+wallH-.42,pz+sz*.24,Math.min(2.2,bayW*.56),.28,.08,GOLD_BRIGHT);
     addD(bxMid,baseY+wallH-.42,pz+sz*.28,Math.min(1.1,bayW*.28),.15,.06,TEAL);
     addD(bxMid,baseY+wallH-.42,pz+sz*.30,Math.min(.45,bayW*.12),.08,.05,GOLD_RIDGE);
    }
    if(i>0){
     addD(px-.54,baseY+wallH-.86,pz,.52,.30,.20,GOLD_BRIGHT);
     addD(px-.82,baseY+wallH-.82,pz,.22,.16,.16,TEAL);
    }
   }
  }
  for(let j=1;j<colZ;j++){
   const pz=cz-hd/2+.65+j*(hd-1.3)/colZ;
   for(const sx of [-1,1]){
    const px=cx+sx*(hw/2-.55);
    mbl(px,baseY+.84,pz,1.06,.24,1.06,MARBLE);
    mbl(px,baseY+1.02,pz,.88,.14,.88,MARBLE_DARK);
    mbl(px,baseY+1.14,pz,.78,.14,.78,MARBLE_MID);
    addD(px,baseY+1.26,pz,.68,.10,.68,GOLD_DEEP);
    add(px,baseY+wallH/2+.15,pz,.62,wallH-.6,.62,PILLAR);
    addD(px,baseY+wallH-.56,pz,.76,.22,.76,TEAL);
    addD(px,baseY+wallH-.78,pz,.70,.12,.70,GOLD_BRIGHT);
    const bzStep=(hd-1.3)/colZ;
    addD(px+sx*.24,baseY+wallH-.42,pz-bzStep/2,.08,.26,Math.min(1.8,bzStep*.46),GOLD_BRIGHT);
    addD(px+sx*.28,baseY+wallH-.42,pz-bzStep/2,.06,.14,Math.min(.9,bzStep*.22),TEAL);
   }
  }

  // 4x Finer 菱花隔扇门窗 (5x5 lattice mullions, 菱花芯 bosses, 涤环板 frieze, 裙板 knockers, 横披 transoms)
  const bays=Math.max(1,Math.min(9,Math.floor(coreW/4.2)));
  const doorH=Math.min(wallH*.64,4.7);
  for(let i=0;i<bays;i++){
   const bx=cx+(i-(bays-1)/2)*(coreW/(bays+.4));
   const isCenter=Math.abs(i-(bays-1)/2)<.6;
   const bw=isCenter?2.8:2.1;
   for(const sz of [-1,1]){
    const fz=cz+sz*(coreD/2+.08);
    mbl(bx,baseY+.80,fz+sz*.12,bw+.35,.22,.42,MARBLE);
    add(bx,baseY+.78+doorH/2,fz,bw+.18,doorH,.22,RED_DARK);
    // Molded red-lacquer side jambs (抱框) & threshold (门槛)
    for(const jSide of [-1,1])addD(bx+jSide*(bw/2+.10),baseY+.82+doorH/2,fz+sz*.10,.14,doorH+.08,.12,RED_DARK);
    addD(bx,baseY+.88,fz+sz*.13,bw+.24,.18,.14,GOLD_DEEP);
    // Illuminated upper transom (横披 / 亮子) with fine golden mullions
    if(doorH+1.2<wallH-1.0){
     addD(bx,baseY+.92+doorH,fz+sz*.10,bw+.24,.18,.12,GOLD_BRIGHT);
     lit(bx,baseY+1.26+doorH,fz+sz*.07,bw-.22,.44,.08,WINDOW_GLOW);
     for(const tx of [-.36,-.18,0,.18,.36])addD(bx+tx*bw,baseY+1.26+doorH,fz+sz*.11,.06,.48,.07,GOLD_DEEP);
    }
    if(throne&&isCenter&&sz===1){
     // Richer Imperial 龙椅 Dragon Throne Dais + 5-panel Folding Dragon Screen + 蟠龙柱
     addD(bx,baseY+.82+doorH/2,fz+.08,bw-.15,doorH-.18,.18,'#26120e');
     for(let sp=-2;sp<=2;sp++){
      addD(bx+sp*.42,baseY+2.45,fz+.12,.38,2.4-(Math.abs(sp)*.18),.12,sp%2===0?GOLD_BRIGHT:GOLD_DEEP);
     }
     lit(bx,baseY+2.65,fz+.18,bw-.85,1.65,.08,GOLD_BRIGHT);
     addD(bx,baseY+1.06,fz+.20,2.05,.24,.44,GOLD_DEEP);
     addD(bx,baseY+1.28,fz+.22,1.68,.24,.36,GOLD);
     addD(bx,baseY+1.70,fz+.24,1.18,.64,.30,GOLD_BRIGHT);
     addD(bx,baseY+2.20,fz+.20,1.28,.58,.16,GOLD);
     for(const side of [-1,1]){
      addD(bx+side*(bw/2+.16),baseY+.8+doorH/2,fz+.35,.22,doorH-.2,.75,GOLD_DEEP);
      addD(bx+side*(bw/2+.16),baseY+1.4,fz+.60,.18,.32,.18,GOLD_BRIGHT);
      addD(bx+side*.92,baseY+1.32,fz+.32,.24,.38,.24,BRONZE_LIT);
     }
    }else{
     lit(bx,baseY+.82+doorH*.67,fz+sz*.07,bw-.28,doorH*.48,.10,WINDOW_GLOW);
     // 5x5 Micro-Mullion 菱花格心 Lattice + Central Golden Boss
     for(const mx of [-.38,-.19,0,.19,.38])addD(bx+mx*bw,baseY+.82+doorH*.67,fz+sz*.13,.06,doorH*.50,.06,RED_DARK);
     for(const my of [.47,.57,.67,.77,.87])addD(bx,baseY+.82+doorH*my,fz+sz*.13,bw-.22,.06,.06,RED_DARK);
     addD(bx,baseY+.82+doorH*.67,fz+sz*.15,.22,.22,.06,GOLD_BRIGHT);
     // Carved 涤环板 Frieze Panel with Golden Cloud Medallion
     addD(bx,baseY+.82+doorH*.36,fz+sz*.09,bw-.22,doorH*.11,.10,GOLD_BRIGHT);
     addD(bx,baseY+.82+doorH*.36,fz+sz*.13,bw*.42,doorH*.06,.06,TEAL);
     // Double-framed lower 裙板 Panels + Gilded Door-Pull Rings (铜鎏金门环)
     addD(bx,baseY+.82+doorH*.18,fz+sz*.08,bw-.26,doorH*.22,.10,RED);
     addD(bx,baseY+.82+doorH*.18,fz+sz*.12,bw-.52,doorH*.14,.06,GOLD_DEEP);
     for(const rx of [-.22,.22])addD(bx+rx*bw,baseY+.82+doorH*.25,fz+sz*.16,.15,.15,.07,GOLD_BRIGHT);
    }
   }
  }

  // East/West Side-Wall Lattice Windows (槛窗) on Larger Halls
  if(coreD>=9){
   const sBays=Math.max(1,Math.min(4,Math.floor(coreD/4.4)));
   for(let j=0;j<sBays;j++){
    const wz=cz+(j-(sBays-1)/2)*(coreD/(sBays+.6));
    for(const sx of [-1,1]){
     const fx=cx+sx*(coreW/2+.08);
     addD(fx,baseY+doorH*.58+.78,wz,.18,doorH*.54,1.9,RED_DARK);
     lit(fx+sx*.06,baseY+doorH*.62+.78,wz,.09,doorH*.40,1.5,WINDOW_GLOW);
     for(const mz of [-.45,0,.45])addD(fx+sx*.12,baseY+doorH*.62+.78,wz+mz,.06,doorH*.42,.06,RED_DARK);
     for(const my of [.52,.64,.76])addD(fx+sx*.12,baseY+doorH*my+.78,wz,.06,.06,1.54,RED_DARK);
     addD(fx+sx*.10,baseY+doorH*.35+.78,wz,.10,.16,1.6,GOLD_BRIGHT);
    }
   }
  }

  if(twoStory){
   const midY=baseY+wallH*.52;
   tile(cx,midY,cz,hw+2.6,.48,hd+2.6,trimColor||roofColor);
   add(cx,midY-.32,cz,hw+1.4,.32,hd+1.4,TEAL);
   addD(cx,midY-.54,cz,hw+1.2,.14,hd+1.2,GOLD_DEEP);
   mbl(cx,midY+.52,cz+hd/2+.12,hw-.6,.45,.22,RED);
  }

  if(plaque){
   const py=baseY+wallH-.30,pw=Math.max(3.0,Math.min(hw*.30,6.2)),ph=Math.max(1.2,pw*.36);
   if(name){
    const isEW=plaqueFacing==='east'||plaqueFacing==='west';
    const outX=square?hw/2+1.78:hw/2+1.96;
    const outZ=square?hd/2+1.78:hd/2+1.86;
    const px=isEW?cx+(plaqueFacing==='east'?outX:-outX):cx;
    const pz=isEW?cz:cz+(plaqueFacing==='north'?-outZ:outZ);
    mountPlaque(name,px,py,pz,pw,ph,{facing:plaqueFacing,style:plaqueStyle});
    // Twin gilded hanging rods connecting plaque frame up to eave overhang
    for(const rOff of [-pw*.32,pw*.32]){
     addD(isEW?px:px+rOff,py+ph/2+.36,isEW?pz+rOff:pz,.10,.72,.10,GOLD_DEEP);
    }
   }else{
    const outZ=square?hd/2+1.78:hd/2+1.86;
    const pz=cz+outZ;
    addD(cx,py,pz,pw+.36,1.62,.30,GOLD_BRIGHT);
    addD(cx,py,pz+.12,pw-.16,1.18,.18,BLUE);
    for(const ox of [-pw*.24,0,pw*.24])lit(cx+ox,py,pz+.21,pw*.14,.58,.08,GOLD_BRIGHT);
    for(const sx of [-1,1])addD(cx+sx*(pw*.36),py+.95,pz+.06,.10,.45,.10,RED);
   }
  }

  if(square)detailedPyramidalRoof(cx,baseY+wallH+.35,cz,hw+3.4,roofH,{color:roofColor,trimColor,doubleEave});
  else detailedRoof(cx,baseY+wallH+.35,cz,hw+3.8,hd+3.6,roofH,{color:roofColor,trimColor,doubleEave,gable,beasts,heroDetail});
 }

 // 4x Ultra-Detailed Walkable Imperial Gate (券脸石, 锁口石, 9x9/7x7 门钉, 铺首衔环, 包叶, 门枕石, 须弥座)
 function imperialGate(cx,cz,totalW,depth,archW,wallH,roofH,opts={}){
  const {doubleEave=true,sideArch=false,axis='z',roofColor=GOLD,gateHeight=4.6,heroDetail=false,name='',plaqueFacing='south'}=opts;
  if(axis==='z'){
   const sideW=(totalW-archW)/2;
   if(sideArch){
    const innerPier=4.2,sideArchW=4.2,outerPier=Math.max(2.5,sideW-innerPier-sideArchW);
    for(const sgn of [-1,1]){
     wall(cx+sgn*(archW/2+innerPier/2),wallH/2,cz,innerPier,wallH,depth,RED_WALL);
     wall(cx+sgn*(archW/2+innerPier+sideArchW+outerPier/2),wallH/2,cz,outerPier,wallH,depth,RED_WALL);
     const sx=cx+sgn*(archW/2+innerPier+sideArchW/2);
     mbl(sx,gateHeight+.32,cz,sideArchW+.5,.48,depth+.35,MARBLE);
     // White marble voussoir arch ring & keystone (券脸石/锁口石)
     for(let v=-2;v<=2;v++)mbl(sx+v*.72,gateHeight+.18+(2-Math.abs(v))*.08,cz+depth/2+.16,.56,.34,.22,v===0?MARBLE:MARBLE_MID);
     for(const cs of [-1,1])addD(sx+cs*(sideArchW/2-.32),gateHeight-.28,cz,.62,.58,depth+.12,RED_DARK);
    }
   }else{
    for(const sgn of [-1,1])wall(cx+sgn*(archW/2+sideW/2),wallH/2,cz,sideW,wallH,depth,RED_WALL);
   }
   const lintelH=Math.max(1.4,wallH-gateHeight);
   add(cx,gateHeight+lintelH/2,cz,totalW,lintelH,depth+.15,RED_WALL);
   mbl(cx,gateHeight+.22,cz,archW+.7,.46,depth+.38,MARBLE);
   // Multi-ring white-marble voussoirs & carved keystone (券脸石 / 锁口石) on main arch
   for(const fz of [depth/2+.18,-(depth/2+.18)]){
    const vCount=7;
    for(let v=0;v<vCount;v++){
     const t=(v-(vCount-1)/2)/((vCount-1)/2);
     const vx=cx+t*(archW/2-.18);
     const vy=gateHeight+.26+(1-t*t)*.42;
     mbl(vx,vy,cz+fz,v===3?.72:.54,v===3?.52:.36,.24,v===3?MARBLE:MARBLE_MID);
    }
   }
   for(const sgn of [-1,1]){
    addD(cx+sgn*(archW/2-.42),gateHeight-.25,cz,.84,.52,depth+.14,RED_DARK);
    addD(cx+sgn*(archW/2-.18),gateHeight-.72,cz,.38,.46,depth+.14,RED_DARK);
    // Carved marble door-pillow stones (门枕石) at gate base
    mbl(cx+sgn*(archW/2+.36),.42,cz+depth/2+.22,.68,.84,.72,MARBLE);
    addD(cx+sgn*(archW/2+.36),.88,cz+depth/2+.22,.56,.26,.58,MARBLE_MID);
   }
   // Sumeru-style cornice & plinth molding + cornice dentils around gate bastion
   mbl(cx,wallH+.35,cz,totalW+1.4,.68,depth+1.4,MARBLE);
   addD(cx,wallH-.05,cz,totalW+.9,.24,depth+.9,MARBLE_DARK);
   for(let gx=-totalW/2+.9;gx<=totalW/2-.9;gx+=1.4){
    for(const sz of [-1,1])addD(cx+gx,wallH-.22,cz+sz*(depth/2+.36),.36,.18,.26,MARBLE_MID);
   }
   addD(cx,.55,cz,totalW+.6,1.10,depth+.55,MARBLE_DARK);
   mbl(cx,1.15,cz,totalW+.7,.18,depth+.65,MARBLE_MID);
   // Full 9x9 (hero) or 7x7 (standard) golden 门钉 studs, bronze 铺首 knockers & gilded corner strap hinges (包叶)
   const nStud=heroDetail?9:7;
   for(const sgn of [-1,1]){
    const dx=cx+sgn*(archW/2-.22);
    add(dx,gateHeight/2,cz+depth/2-1.35,.28,gateHeight-.3,2.5,RED_DARK);
    for(let r=0;r<nStud;r++)for(let c=0;c<Math.min(5,nStud);c++){
     addD(dx-sgn*.17,.65+r*((gateHeight-1.1)/(nStud-1)),cz+depth/2-2.32+c*.48,.09,.10,.10,GOLD_BRIGHT);
    }
    addD(dx-sgn*.20,2.2,cz+depth/2-1.35,.14,.44,.44,BRONZE_LIT);
    addD(dx-sgn*.23,2.05,cz+depth/2-1.35,.10,.22,.22,GOLD_BRIGHT);
    for(const hy of [.55,gateHeight-.75])addD(dx-sgn*.16,hy,cz+depth/2-2.45,.12,.38,.28,GOLD_DEEP);
   }
   const hallW=Math.min(totalW-4,34),hallD=depth+.6,hallH=Math.max(3.8,roofH*.72);
   palaceHall(cx,cz,hallW,hallD,hallH,roofH,{baseY:wallH+.68,doubleEave,gable:true,plaque:true,name,plaqueFacing,solid:false,roofColor,heroDetail});
  }else{
   const sideW=(totalW-archW)/2;
   for(const sgn of [-1,1])wall(cx,wallH/2,cz+sgn*(archW/2+sideW/2),depth,wallH,sideW,RED_WALL);
   const lintelH=Math.max(1.6,wallH-gateHeight);
   add(cx,gateHeight+lintelH/2,cz,depth+.15,lintelH,totalW,RED_WALL);
   mbl(cx,gateHeight+.22,cz,depth+.38,.46,archW+.7,MARBLE);
   for(const fx of [depth/2+.18,-(depth/2+.18)]){
    for(let v=-2;v<=2;v++)mbl(cx+fx,gateHeight+.24+(2-Math.abs(v))*.10,cz+v*.82,.24,.36,v===0?.68:.50,v===0?MARBLE:MARBLE_MID);
   }
   mbl(cx,wallH+.35,cz,depth+1.4,.68,totalW+1.4,MARBLE);
   addD(cx,wallH-.05,cz,depth+.9,.24,totalW+.9,MARBLE_DARK);
   const hallW=Math.min(totalW-4,26),hallH=4.4;
   palaceHall(cx,cz,hallW,depth+.6,hallH,roofH,{baseY:wallH+.68,doubleEave,gable:true,plaque:Boolean(name),name,plaqueFacing,solid:false,roofColor,rotated:true});
  }
 }

 // Ultra-Detailed Iconic Corner Tower (紫禁城角楼 — 十字重檐歇山顶 + 须弥座台基 + 彩画棂窗)
 function cornerTower(cx,cz,name=''){
  wall(cx,5.0,cz,11.0,10.0,11.0,RED_WALL);
  mbl(cx,.65,cz,11.8,1.3,11.8,MARBLE_DARK);
  sumeruWaist(cx,cz,11.4,11.4,1.3,2.5);
  mbl(cx,10.35,cz,12.2,.7,12.2,MARBLE);
  addD(cx,9.88,cz,11.6,.22,11.6,MARBLE_DARK);
  marbleBalustrade(cx-5.7,cz+5.7,cx+5.7,cz+5.7,10.7);
  marbleBalustrade(cx-5.7,cz-5.7,cx+5.7,cz-5.7,10.7);
  marbleBalustrade(cx-5.7,cz-5.7,cx-5.7,cz+5.7,10.7);
  marbleBalustrade(cx+5.7,cz-5.7,cx+5.7,cz+5.7,10.7);
  add(cx,12.4,cz,8.8,3.4,5.4,RED);
  add(cx,12.4,cz,5.4,3.4,8.8,RED);
  // Polychrome architrave & lattice windows on lower cross-hall
  for(const sgn of [-1,1]){
   addD(cx,13.85,cz+sgn*2.76,8.8,.32,.14,GOLD_BRIGHT);
   addD(cx+sgn*2.76,13.85,cz,.14,.32,8.8,GOLD_BRIGHT);
   lit(cx,12.3,cz+sgn*2.76,3.4,1.5,.10,WINDOW_GLOW);
   lit(cx+sgn*2.76,12.3,cz,.10,1.5,3.4,WINDOW_GLOW);
   for(const m of [-1.0,0,1.0]){
    addD(cx+m,12.3,cz+sgn*2.82,.08,1.56,.08,RED_DARK);
    addD(cx+sgn*2.82,12.3,cz+m,.08,1.56,.08,RED_DARK);
   }
  }
  detailedRoof(cx,14.2,cz,12.0,7.0,3.3,{doubleEave:false,gable:true,beasts:4,heroDetail:true});
  detailedRoof(cx,14.2,cz,7.0,12.0,3.3,{doubleEave:false,gable:true,beasts:4,heroDetail:true});
  add(cx,17.8,cz,4.8,2.4,4.8,RED);
  lit(cx,17.8,cz,5.0,1.2,2.4,WINDOW_GLOW);
  lit(cx,17.8,cz,2.4,1.2,5.0,WINDOW_GLOW);
  for(const m of [-.75,0,.75]){
   for(const sgn of [-1,1]){
    addD(cx+m,17.8,cz+sgn*2.52,.07,1.24,.07,RED_DARK);
    addD(cx+sgn*2.52,17.8,cz+m,.07,1.24,.07,RED_DARK);
   }
  }
  detailedPyramidalRoof(cx,19.2,cz,7.6,3.6,{color:GOLD,doubleEave:false});
  if(name){
   const pf=cz>0?'south':'north';
   mountPlaque(name,cx,8.2,cz+(cz>0?5.75:-5.75),4.2,1.5,{facing:pf});
  }
 }

 // 5x Sculpted Hero Courtyard Props
 function bronzeLion(cx,cz,facingDir=1){
  wall(cx,1.0,cz,2.2,2.0,2.6,MARBLE);
  mbl(cx,.28,cz,2.75,.56,3.15,MARBLE_MID);
  addD(cx,1.05,cz,2.30,.68,2.70,MARBLE_DARK);
  mbl(cx,1.88,cz,2.68,.34,3.08,MARBLE);
  mbl(cx,2.18,cz,2.35,.26,2.75,MARBLE_MID);
  add(cx,2.52,cz,1.85,.34,2.25,BRONZE);
  add(cx,3.25,cz-.15*facingDir,1.35,1.35,1.65,BRONZE);
  add(cx,3.55,cz+.42*facingDir,1.55,1.25,1.08,BRONZE_LIT);
  for(const sx of [-.48,.48]){
   add(cx+sx,2.95,cz+.68*facingDir,.42,.95,.46,BRONZE_LIT);
   add(cx+sx,2.85,cz-.58*facingDir,.46,.75,.62,BRONZE);
  }
  add(cx,4.38,cz+.62*facingDir,1.22,1.06,1.06,BRONZE_LIT);
  addD(cx,4.68,cz+.42*facingDir,1.36,.48,.92,GOLD_DEEP);
  for(const sx of [-.46,.46])addD(cx+sx,4.96,cz+.48*facingDir,.26,.28,.24,GOLD_DEEP);
  add(cx,4.32,cz+1.16*facingDir,.78,.46,.38,GOLD_DEEP);
  addD(cx,4.16,cz+1.20*facingDir,.58,.18,.28,RED_DARK);
  add(cx,3.25,cz-.98*facingDir,.38,1.15,.38,BRONZE);
  addD(cx+.48,2.75,cz+.95*facingDir,.52,.52,.52,GOLD_BRIGHT);
 }

 function incenseTripod(cx,cz,baseY=0){
  mbl(cx,baseY+.26,cz,2.1,.52,2.1,MARBLE);
  for(const [lx,lz] of [[-.52,-.48],[.52,-.48],[0,.58]])add(cx+lx,baseY+.88,cz+lz,.28,.82,.28,BRONZE);
  add(cx,baseY+1.52,cz,1.42,.82,1.42,BRONZE_LIT);
  addD(cx,baseY+1.52,cz,1.52,.22,1.52,GOLD_DEEP);
  for(const sx of [-.82,.82])add(cx+sx,baseY+2.05,cz,.20,.58,.24,GOLD_BRIGHT);
  lit(cx,baseY+1.98,cz,.75,.16,.75,'#ffab4a');
 }

 function sundial(cx,cz,baseY=3.6){
  mbl(cx,baseY+.65,cz,2.1,1.3,2.1,MARBLE);
  addD(cx,baseY+.65,cz,2.16,.42,2.16,MARBLE_DARK);
  mbl(cx,baseY+1.45,cz,2.35,.28,2.35,MARBLE_MID);
  mbl(cx,baseY+2.18,cz,.68,1.18,.68,MARBLE);
  mbl(cx,baseY+2.92,cz,1.72,.24,1.72,MARBLE);
  addD(cx,baseY+3.08,cz,1.32,.08,1.32,MARBLE_MID);
  addD(cx,baseY+3.36,cz,.10,.88,.10,GOLD_BRIGHT);
 }

 function grainMeasure(cx,cz,baseY=3.6){
  mbl(cx,baseY+.65,cz,2.1,1.3,2.1,MARBLE);
  addD(cx,baseY+.65,cz,2.16,.42,2.16,MARBLE_DARK);
  mbl(cx,baseY+1.42,cz,2.35,.24,2.35,MARBLE_MID);
  for(const sx of [-.72,.72])for(const sz of [-.72,.72])add(cx+sx,baseY+2.35,cz+sz,.18,1.85,.18,PILLAR);
  add(cx,baseY+2.15,cz,1.02,.76,1.02,BRONZE_LIT);
  addD(cx,baseY+2.56,cz,1.12,.14,1.12,GOLD_BRIGHT);
  detailedPyramidalRoof(cx,baseY+3.35,cz,2.7,1.2,{color:GOLD});
 }

 function bronzeVat(cx,cz,baseY=0){
  mbl(cx,baseY+.28,cz,1.68,.56,1.68,MARBLE);
  add(cx,baseY+.95,cz,1.52,.88,1.52,BRONZE_LIT);
  addD(cx,baseY+1.42,cz,1.68,.18,1.68,GOLD_BRIGHT);
  for(const sx of [-.82,.82])addD(cx+sx,baseY+1.02,cz,.16,.28,.28,GOLD_DEEP);
 }

 function bronzeCrane(cx,cz,baseY=0){
  mbl(cx,baseY+.62,cz,1.52,1.24,1.52,MARBLE);
  addD(cx,baseY+.62,cz,1.58,.38,1.58,MARBLE_DARK);
  add(cx,baseY+1.82,cz,.20,1.15,.20,BRONZE);
  add(cx,baseY+2.45,cz,.68,.56,1.06,BRONZE_LIT);
  add(cx,baseY+3.08,cz+.40,.24,.88,.24,BRONZE_LIT);
  add(cx,baseY+3.50,cz+.62,.28,.24,.58,GOLD_BRIGHT);
 }

 function palaceLantern(cx,cz,baseY=0){
  mbl(cx,baseY+.38,cz,1.02,.76,1.02,MARBLE);
  mbl(cx,baseY+.82,cz,.76,.18,.76,MARBLE_MID);
  add(cx,baseY+2.35,cz,.34,3.15,.34,RED_DARK);
  addD(cx,baseY+3.72,cz,.95,.18,.95,GOLD_DEEP);
  lit(cx,baseY+4.32,cz,.82,1.06,.82,'#ffd97d');
  addD(cx,baseY+4.32,cz,.94,.14,.94,RED_DARK);
  tile(cx,baseY+4.98,cz,1.32,.28,1.32,GOLD);
  tileD(cx,baseY+5.26,cz,.52,.32,.52,GOLD_BRIGHT);
 }

 function cypress(cx,cz,scale=1){
  wall(cx,2.0*scale,cz,.75*scale,4.0*scale,.75*scale,WOOD);
  for(let i=0;i<6;i++){
   const w=(3.8-i*.55)*scale;
   add(cx,(3.1+i*1.02)*scale,cz,w,1.25*scale,w,i%3===0?PINE:i%3===1?PINE2:PINE3);
  }
 }

 // =========================================================================
 // 3. PERIMETER CITY WALLS (TRIMMED TO CORNER TOWERS — ZERO OVERLAP!), 4 GATES, 4 CORNER TOWERS
 // =========================================================================
 for(const sgn of [-1,1]){
  wall(sgn*158,5.0,-89.25,4.4,10.0,222.5,RED_WALL);
  tile(sgn*158,10.28,-89.25,5.0,.56,222.5,GOLD);
  mbl(sgn*158,.70,-89.25,5.1,1.4,222.5,MARBLE_DARK);
  wall(sgn*158,5.0,129.25,4.4,10.0,142.5,RED_WALL);
  tile(sgn*158,10.28,129.25,5.0,.56,142.5,GOLD);
  mbl(sgn*158,.70,129.25,5.1,1.4,142.5,MARBLE_DARK);
  for(let z=-194;z<=194;z+=5.5){
   if(Math.abs(z-40)<20)continue;
   add(sgn*158,10.88,z,1.8,.88,2.6,RED_WALL);
   tileD(sgn*158,11.38,z,2.0,.18,2.8,GOLD);
  }
  imperialGate(sgn*158,40,36,6.4,6.4,7.4,5.4,{axis:'x',doubleEave:true,name:sgn===1?'东华门':'西华门',plaqueFacing:sgn===1?'west':'east'});
  mbl(sgn*168,.12,40,22,.65,7.2,MARBLE);
  marbleBalustrade(sgn*159,36.6,sgn*177,36.6,.45);
  marbleBalustrade(sgn*159,43.4,sgn*177,43.4,.45);
 }
 for(const sgn of [-1,1]){
  wall(sgn*93.75,5.0,206,117.5,10.0,4.4,RED_WALL);
  tile(sgn*93.75,10.28,206,117.5,.56,5.0,GOLD);
  mbl(sgn*93.75,.70,206,117.5,1.4,5.1,MARBLE_DARK);

  wall(sgn*89.25,5.0,-206,126.5,10.0,4.4,RED_WALL);
  tile(sgn*89.25,10.28,-206,126.5,.56,5.0,GOLD);
  mbl(sgn*89.25,.70,-206,126.5,1.4,5.1,MARBLE_DARK);
  for(let x=42;x<=148;x+=5.5){
   add(sgn*x,10.88,206,2.6,.88,1.8,RED_WALL);tileD(sgn*x,11.38,206,2.8,.18,2.0,GOLD);
   add(sgn*x,10.88,-206,2.6,.88,1.8,RED_WALL);tileD(sgn*x,11.38,-206,2.8,.18,2.0,GOLD);
  }
 }
 for(const sx of [-1,1])for(const sz of [-1,1])cornerTower(sx*158,sz*206,(sz>0?'南':'北')==='南'?(sx>0?'东南角楼':'西南角楼'):(sx>0?'东北角楼':'西北角楼'));

 // =========================================================================
 // 4. 午门 (MERIDIAN GATE / 五凤楼, z = +188) — Monumental U-shaped South Gate
 // =========================================================================
 imperialGate(0,188,54,8.6,8.0,7.6,6.4,{doubleEave:true,sideArch:true,gateHeight:5.2,heroDetail:true,name:'午门'});
 for(const sgn of [-1,1]){
  wall(sgn*31,3.8,195.9,7.2,7.6,15.8,RED_WALL);
  mbl(sgn*31,7.85,195.9,8.0,.55,16.4,MARBLE);
  palaceHall(sgn*31,195.9,6.2,14.8,3.8,3.4,{baseY:8.1,doubleEave:false,gable:true,plaque:true,name:sgn===1?'东雁翅楼':'西雁翅楼',plaqueFacing:sgn===1?'west':'east',solid:false});
  detailedPyramidalRoof(sgn*31,12.2,203.2,7.6,3.8,{color:GOLD});
  detailedPyramidalRoof(sgn*31,12.2,188.5,7.6,3.8,{color:GOLD});
 }
 wall(0,5.0,206,70,10.0,4.4,RED_WALL);
 tile(0,10.28,206,70,.56,5.0,GOLD);
 mbl(0,.12,216,10,.65,22,MARBLE);
 marbleBalustrade(-4.8,207,-4.8,225,.45);marbleBalustrade(4.8,207,4.8,225,.45);

 // =========================================================================
 // 5. 五座内金水桥 (FIVE INNER GOLDEN WATER BRIDGES, z = +158) + 断虹桥 (West)
 // =========================================================================
 const bridges=[-56,-28,-14,0,14,28,56];
 physics.hazards.push((x,z)=>Math.abs(z-158)<4.4&&!bridges.some(b=>Math.abs(x-b)<(b===0?3.6:2.4)));
 const bankGaps=bridges.map(bx=>{const hw=bx===0?3.8:2.6;return [bx-hw,bx+hw];});
 let cursorX=-155;
 const bankSegs=[];
 for(const [gL,gR] of bankGaps){if(gL>cursorX)bankSegs.push([cursorX,gL]);cursorX=gR;}
 if(155>cursorX)bankSegs.push([cursorX,155]);
 for(const sz of [-1,1]){
  const bz=158+sz*4.75;
  for(const [x1,x2] of bankSegs){
   const segW=x2-x1,segC=(x1+x2)/2;
   mbl(segC,.12,bz,segW,.72,.68,MARBLE);
   mbl(segC,.56,bz,segW,.20,.82,MARBLE_MID);
   if(Math.abs(segC)<80&&segW>4)marbleBalustrade(x1+.6,bz,x2-.6,bz,.62);
  }
 }
 for(const bx of bridges){
  const bw=bx===0?7.4:5.0;
  platform(bx,162.2,bw,2.0,.26,MARBLE);
  platform(bx,160.2,bw,2.0,.52,MARBLE);
  platform(bx,158.0,bw,2.4,.78,MARBLE);
  platform(bx,155.8,bw,2.0,.52,MARBLE);
  platform(bx,153.8,bw,2.0,.26,MARBLE);
  for(const pz of [154.6,161.4])mbl(bx,-.16,pz,bw+.4,.96,1.1,MARBLE_DARK);
  for(const side of [-1,1]){
   const rx=bx+side*(bw/2-.22);
   for(const [bz,by,bl] of [[162.2,.26,2.0],[160.2,.52,2.0],[158.0,.78,2.4],[155.8,.52,2.0],[153.8,.26,2.0]]){
    mbl(rx,by+.42,bz,.22,.56,bl,MARBLE);
    addD(rx,by+.42,bz,.26,.34,bl-.35,MARBLE_DARK);
    mbl(rx,by+.86,bz,.30,.14,bl+.08,MARBLE_MID);
   }
   for(const [pz,py] of [[163.1,.26],[161.2,.52],[159.2,.78],[156.8,.78],[154.8,.52],[152.9,.26]]){
    mbl(rx,py+.60,pz,.34,1.12,.34,MARBLE);
    mbl(rx,py+1.24,pz,.40,.22,.40,MARBLE_MID);
    mbl(rx,py+1.40,pz,.22,.14,.22,MARBLE);
   }
  }
 }

 // =========================================================================
 // 6. 协和门 / 熙和门 + 太和门 (GATE OF SUPREME HARMONY, z = +124)
 // =========================================================================
 imperialGate(0,124,38,7.4,8.6,5.8,5.6,{doubleEave:true,gateHeight:4.6,heroDetail:true,name:'太和门'});
 for(const sgn of [-1,1]){
  bronzeLion(sgn*10.5,134.5,1);
  incenseTripod(sgn*16.2,132.5,0);
  bronzeVat(sgn*21.5,130.5,0);
  wall(sgn*24.5,2.8,124,11,5.6,2.2,RED_WALL);tile(sgn*24.5,5.8,124,11.6,.45,3.0,GOLD);
  imperialGate(sgn*36,124,14,5.2,5.6,4.8,3.6,{doubleEave:false,gateHeight:4.0,name:sgn===1?'昭德门':'贞度门'});
  wall(sgn*56,2.8,124,26,5.6,2.2,RED_WALL);tile(sgn*56,5.8,124,26.6,.45,3.0,GOLD);
  imperialGate(sgn*70,140,18,5.4,6.4,5.0,3.8,{axis:'x',doubleEave:false,gateHeight:4.2,name:sgn===1?'协和门':'熙和门',plaqueFacing:sgn===1?'west':'east'});
 }

 // =========================================================================
 // 7. 太和殿大广场, 东西庑房, 体仁阁 (East) & 弘义阁 (West)
 // =========================================================================
 for(const sgn of [-1,1]){
  wall(sgn*72,3.1,88,6.4,6.2,62,RED);
  detailedRoof(sgn*72,6.4,88,9.2,64,3.4,{doubleEave:false,gable:false,beasts:2});
  mountPlaque(sgn===1?'东庑':'西庑',sgn*67.3,5.6,88,3.6,1.3,{facing:sgn===1?'west':'east'});
  palaceHall(sgn*68,88,12,24,6.4,4.8,{doubleEave:true,gable:true,plaque:true,name:sgn===1?'体仁阁':'弘义阁',plaqueFacing:sgn===1?'west':'east',rotated:false});
  wall(sgn*72,3.1,10,6.4,6.2,86,RED);
  detailedRoof(sgn*72,6.4,10,9.2,88,3.4,{doubleEave:false,gable:false,beasts:2});
 }

 // =========================================================================
 // 8. 外朝三大殿 ON EXACT NON-OVERLAPPING “土”字形 三层汉白玉须弥座台基!
 // =========================================================================
 platform(0,46,66,38,1.2,MARBLE);
 platform(0,11,36,32,1.2,MARBLE);
 platform(0,-22,56,34,1.2,MARBLE);
 platform(0,46,62,34,2.4,MARBLE);
 platform(0,11,32,36,2.4,MARBLE);
 platform(0,-22,52,30,2.4,MARBLE);
 platform(0,46,58,30,3.6,MARBLE);
 platform(0,11,28,40,3.6,MARBLE);
 platform(0,-22,48,26,3.6,MARBLE);

 for(const [y0,y1,w1,d1,w2,d2,w3,d3] of [
  [0,1.2,66,38,36,32,56,34],
  [1.2,2.4,62,34,32,36,52,30],
  [2.4,3.6,58,30,28,40,48,26]
 ]){
  sumeruWaist(0,46,w1,d1,y0,y1);
  sumeruWaist(0,11,w2,d2,y0,y1);
  sumeruWaist(0,-22,w3,d3,y0,y1);
 }

 for(const [ty,tw,nw,ww,zS,zN,zMidS,zMidN] of [
  [1.2,65.5,55.5,35.5,64.7,-38.7,27.3,-5.3],
  [2.4,61.5,51.5,31.5,62.7,-36.7,29.3,-7.3],
  [3.6,57.5,47.5,27.5,60.7,-34.7,31.3,-9.3]
 ]){
  marbleBalustrade(-tw/2,zS,-10.2,zS,ty,true,1);
  marbleBalustrade(10.2,zS,tw/2,zS,ty,true,1);
  marbleBalustrade(-nw/2,zN,-8.2,zN,ty,true,-1);
  marbleBalustrade(8.2,zN,nw/2,zN,ty,true,-1);
  for(const sgn of [-1,1]){
   marbleBalustrade(sgn*tw/2,zMidS,sgn*tw/2,42.0,ty,true,sgn);
   marbleBalustrade(sgn*tw/2,50.0,sgn*tw/2,zS,ty,true,sgn);
   marbleBalustrade(sgn*ww/2,zMidN,sgn*ww/2,zMidS,ty,true,sgn);
   marbleBalustrade(sgn*nw/2,zN,sgn*nw/2,zMidN,ty,true,sgn);
  }
 }

 marbleStairs(0,73.5,61.0,18.0,0,3.6,{dragonRamp:true});
 marbleStairs(0,-47.5,-35.0,14.5,0,3.6,{dragonRamp:true});
 marbleStairs(46,41.0,29.0,7.0,0,3.6,{axis:'x'});
 marbleStairs(46,-41.0,-29.0,7.0,0,3.6,{axis:'x'});

 // ★ 太和殿 (HALL OF SUPREME HARMONY / 金銮殿, z = +46)
 palaceHall(0,46,50,22,9.2,11.2,{baseY:3.6,doubleEave:true,gable:false,plaque:true,name:'太和殿',beasts:10,throne:true,heroDetail:true});
 sundial(15,59.5,3.6);
 grainMeasure(-15,59.5,3.6);
 bronzeCrane(9,59.2,3.6);
 bronzeCrane(-9,59.2,3.6);
 incenseTripod(19.5,59.0,3.6);
 incenseTripod(-19.5,59.0,3.6);
 bronzeVat(25,58.5,3.6);
 bronzeVat(-25,58.5,3.6);

 // ★ 中和殿 (HALL OF CENTRAL HARMONY, z = +10)
 palaceHall(0,10,18,18,6.2,7.4,{baseY:3.6,doubleEave:false,square:true,plaque:true,name:'中和殿',heroDetail:true});

 // ★ 保和殿 (HALL OF PRESERVING HARMONY, z = -22)
 palaceHall(0,-22,40,18,7.8,9.2,{baseY:3.6,doubleEave:true,gable:true,plaque:true,name:'保和殿',beasts:8,heroDetail:true});

 // =========================================================================
 // 9. 外朝东路 (文华殿, 文渊阁-黑瓦绿剪边, 南三所-绿瓦) & 外朝西路 (武英殿)
 // =========================================================================
 imperialGate(110,136,24,5.4,6.4,5.0,3.8,{doubleEave:false,gateHeight:4.2,name:'文华门'});
 palaceHall(110,114,28,13,6.2,5.6,{doubleEave:false,gable:true,plaque:true,name:'文华殿',roofColor:GOLD});
 raisedPond(110,99,18,5.5);
 palaceHall(110,82,24,11,7.8,5.2,{doubleEave:false,gable:true,plaque:true,name:'文渊阁',roofColor:BLACK_TILE,trimColor:GREEN_TRIM,twoStory:true,heroDetail:true});
 for(const [nz,nName] of [[52,'南三所'],[32,'南三所']]){
  palaceHall(118,nz,24,10,5.2,4.2,{doubleEave:false,gable:true,plaque:true,name:nName,roofColor:GREEN_TILE,trimColor:GOLD_DEEP});
  add(118,2.0,nz+7.5,28,4.0,.9,RED_WALL);tile(118,4.15,nz+7.5,28.5,.35,1.4,GREEN_TILE);
 }

 imperialGate(-110,136,24,5.4,6.4,5.0,3.8,{doubleEave:false,gateHeight:4.2,name:'武英门'});
 palaceHall(-110,114,28,13,6.2,5.6,{doubleEave:false,gable:true,plaque:true,name:'武英殿',roofColor:GOLD});
 palaceHall(-110,82,24,11,5.6,4.6,{doubleEave:false,gable:true,plaque:true,name:'敬思殿',roofColor:GOLD});
 for(const [cx,cz] of [[-94,100],[-126,100],[-94,64],[-126,64],[94,126],[126,126]])cypress(cx,cz,1.1);

 // =========================================================================
 // 10. 乾清门 (GATE OF HEAVENLY PURITY, z = -56) & 军机处
 // =========================================================================
 imperialGate(0,-56,30,6.4,7.4,5.4,4.8,{doubleEave:false,gateHeight:4.4,heroDetail:true,name:'乾清门'});
 bronzeLion(8.2,-50.2,1);bronzeLion(-8.2,-50.2,1);
 for(const sgn of [-1,1]){
  wall(sgn*22.5,2.8,-56,15,5.6,2.0,RED_WALL);tile(sgn*22.5,5.8,-56,15.6,.42,2.6,GOLD);
  imperialGate(sgn*36,-56,12,4.8,5.4,4.6,3.4,{doubleEave:false,gateHeight:4.0,name:sgn===1?'景运门':'隆宗门'});
  wall(sgn*68,2.8,-56,52,5.6,2.0,RED_WALL);tile(sgn*68,5.8,-56,52.6,.42,2.6,GOLD);
 }
 palaceHall(-24,-63,11,5.2,3.8,2.8,{doubleEave:false,gable:false,plaque:true,name:'军机处',roofColor:GOLD_DEEP});

 // =========================================================================
 // 11. 内廷后三宫 (THREE REAR PALACES: 乾清宫, 交泰殿, 坤宁宫)
 // =========================================================================
 platform(0,-107,46,74,.9,MARBLE);
 platform(0,-107,42,70,1.8,MARBLE);
 sumeruWaist(0,-107,46,74,0,.9);
 sumeruWaist(0,-107,42,70,.9,1.8);
 marbleStairs(0,-64.5,-72.0,11.0,0,1.8,{dragonRamp:true});
 marbleStairs(0,-148.5,-142.0,9.0,0,1.8);
 for(const [ty,tw,zS,zN] of [[.9,45.6,-70.3,-143.7],[1.8,41.6,-72.3,-141.7]]){
  marbleBalustrade(-tw/2,zS,-6.2,zS,ty,true,1);marbleBalustrade(6.2,zS,tw/2,zS,ty,true,1);
  marbleBalustrade(-tw/2,zN,-5.2,zN,ty,true,-1);marbleBalustrade(5.2,zN,tw/2,zN,ty,true,-1);
  for(const sgn of [-1,1])marbleBalustrade(sgn*tw/2,zN,sgn*tw/2,zS,ty,true,sgn);
 }

 palaceHall(0,-82,36,16,7.6,8.8,{baseY:1.8,doubleEave:true,gable:false,plaque:true,name:'乾清宫',beasts:8,throne:true,heroDetail:true});
 bronzeCrane(8.5,-73.2,1.8);bronzeCrane(-8.5,-73.2,1.8);
 incenseTripod(13.2,-73.4,1.8);incenseTripod(-13.2,-73.4,1.8);
 bronzeVat(17.6,-73.5,1.8);bronzeVat(-17.6,-73.5,1.8);

 palaceHall(0,-108,15,15,5.4,6.2,{baseY:1.8,doubleEave:false,square:true,plaque:true,name:'交泰殿',heroDetail:true});
 palaceHall(0,-132,33,14,7.0,8.0,{baseY:1.8,doubleEave:true,gable:false,plaque:true,name:'坤宁宫',beasts:8,heroDetail:true});
 imperialGate(0,-148,22,4.8,6.8,4.8,3.6,{doubleEave:false,gateHeight:4.2,name:'坤宁门'});

 // =========================================================================
 // 12. 养心殿 & 东西六宫 (ALL 12 INNER COURT PALACES + HALL OF MENTAL CULTIVATION)
 // =========================================================================
 palaceHall(-46,-82,18,9.5,5.6,4.8,{doubleEave:false,gable:true,plaque:true,name:'养心殿'});
 palaceHall(-46,-93,15,7.5,4.8,4.0,{doubleEave:false,gable:false,plaque:true,name:'养心后殿'});

 for(const [px,pz,isYanxi,pName] of [[56,-76,false,'景仁宫'],[56,-104,false,'承乾宫'],[56,-132,false,'钟粹宫'],[88,-76,true,'延禧宫'],[88,-104,false,'永和宫'],[88,-132,false,'景阳宫']]){
  if(isYanxi){
   raisedPond(px,pz,16,11);
   palaceHall(px,pz,12,8.5,5.4,3.2,{baseY:.24,doubleEave:false,gable:false,plaque:true,name:pName,roofColor:MARBLE_MID,trimColor:BLUE});
  }else{
   palaceHall(px,pz,18,8.5,5.0,4.2,{doubleEave:false,gable:true,plaque:true,name:pName});
  }
  for(const sgn of [-1,1]){
   add(px+sgn*7.2,2.0,pz+7.6,7.5,4.0,.8,RED_WALL);
   tile(px+sgn*7.2,4.15,pz+7.6,8.0,.35,1.2,GOLD);
  }
 }
 for(const [px,pz,pName] of [[-72,-76,'永寿宫'],[-72,-104,'翊坤宫'],[-72,-132,'储秀宫'],[-96,-76,'太极殿'],[-96,-104,'长春宫'],[-96,-132,'咸福宫']]){
  palaceHall(px,pz,16,8.2,5.0,4.0,{doubleEave:false,gable:true,plaque:true,name:pName});
  for(const sgn of [-1,1]){
   add(px+sgn*6.5,2.0,pz+7.4,6.4,4.0,.8,RED_WALL);
   tile(px+sgn*6.5,4.15,pz+7.4,6.8,.35,1.2,GOLD);
  }
 }

 // =========================================================================
 // 13. 外东路 · 宁寿宫区 (5x 九龙壁, 皇极殿, 宁寿宫, 畅音阁三层大戏楼, 乾隆花园)
 // =========================================================================
 wall(128,2.5,-42,24,4.8,1.2,MARBLE);
 mbl(128,.65,-42,25.6,1.3,2.0,MARBLE_MID);
 addD(128,.65,-42,25.7,.45,2.06,MARBLE_DARK);
 detailedRoof(128,5.1,-42,26.4,2.8,1.9,{color:GOLD,doubleEave:false,gable:true,beasts:4});
 mountPlaque('九龙壁',128,4.35,-41.15,3.2,1.15,{facing:'south',style:'red'});
 tile(128,3.15,-41.32,23.2,3.1,.22,'#195e92');
 tile(128,1.58,-41.22,23.2,.72,.30,TEAL);
 for(let wv=0;wv<18;wv++)tileD(117+wv*1.3,1.88+Math.sin(wv)*.12,-41.10,.82,.34,.22,'#2ba198');
 const dragonCols=['#ffd84d','#eef4f8','#44bdd4','#e24c34','#ffd84d','#50be78','#f2c849','#eef4f8','#dc4430'];
 for(let d=0;d<9;d++){
  const dx=117.8+d*2.55;
  for(let seg=-2;seg<=2;seg++){
   const sy=2.95+Math.sin(seg*1.3+d)*.52;
   tileD(dx+seg*.38,sy,-41.06,.48,.48,.34,dragonCols[d]);
  }
  tileD(dx+.25,3.72,-40.98,.58,.52,.38,dragonCols[d]);
  tileD(dx+.32,4.02,-40.96,.18,.26,.22,GOLD_BRIGHT);
  lit(dx-.65,3.52,-40.96,.24,.24,.24,'#ffef8a');
 }

 imperialGate(128,-56,24,5.4,6.8,5.2,4.0,{doubleEave:false,gateHeight:4.2,name:'皇极门'});
 palaceHall(128,-82,30,14,7.4,7.8,{doubleEave:true,gable:false,plaque:true,name:'皇极殿',beasts:8,heroDetail:true});
 palaceHall(128,-110,26,12,6.4,6.2,{doubleEave:true,gable:true,plaque:true,name:'宁寿宫'});
 palaceHall(138,-140,14,14,12.5,5.4,{doubleEave:true,gable:true,plaque:true,name:'畅音阁',twoStory:true,roofColor:GOLD});
 palaceHall(118,-160,10,10,4.8,4.6,{doubleEave:false,square:true,plaque:true,name:'符望阁',roofColor:GREEN_TILE});
 for(const [cx,cz] of [[112,-146],[124,-146],[112,-172],[126,-172],[136,-162]])cypress(cx,cz,1.1);

 // =========================================================================
 // 14. 外西路 · 慈宁宫 & 寿康宫 & 慈宁花园
 // =========================================================================
 imperialGate(-128,-56,24,5.4,6.8,5.2,4.0,{doubleEave:false,gateHeight:4.2,name:'慈宁门'});
 palaceHall(-128,-84,30,14,7.2,7.4,{doubleEave:true,gable:true,plaque:true,name:'慈宁宫',beasts:7});
 palaceHall(-132,-116,24,12,6.0,5.6,{doubleEave:false,gable:true,plaque:true,name:'寿康宫'});
 palaceHall(-128,-152,18,10,5.4,4.8,{doubleEave:false,gable:true,plaque:true,name:'英华殿'});
 for(const [cx,cz] of [[-114,-138],[-142,-138],[-114,-166],[-142,-166],[-128,-170]])cypress(cx,cz,1.15);

 // =========================================================================
 // 15. 御花园 (IMPERIAL GARDEN: 钦安殿, 万春亭, 千秋亭, 堆秀山御景亭, 浮碧亭/澄瑞亭)
 // =========================================================================
 palaceHall(0,-168,15,11,5.6,5.0,{doubleEave:false,gable:true,plaque:true,name:'钦安殿',heroDetail:true});
 for(const sgn of [-1,1]){
  const px=sgn*24,pz=-166;
  platform(px,pz,9.0,9.0,.5,MARBLE);
  marbleBalustrade(px-4.2,pz+4.2,px+4.2,pz+4.2,.5);
  marbleBalustrade(px-4.2,pz-4.2,px+4.2,pz-4.2,.5);
  for(const ax of [-3.2,3.2])for(const az of [-3.2,3.2]){
   mbl(px+ax,.72,pz+az,.84,.44,.84,MARBLE);
   add(px+ax,2.9,pz+az,.52,4.5,.52,PILLAR);
  }
  detailedPyramidalRoof(px,5.2,pz,10.8,5.8,{color:GOLD,trimColor:TEAL,doubleEave:true});
  mountPlaque(sgn===1?'万春亭':'千秋亭',px,4.55,pz+3.55,2.8,1.0,{facing:'south',style:'red'});
  const fx=sgn*24,fz=-155;
  raisedPond(fx,fz,8.5,5.5);
  for(const ax of [-2.0,2.0])for(const az of [-1.8,1.8])add(fx+ax,2.3,fz+az,.38,3.6,.38,PILLAR);
  detailedPyramidalRoof(fx,4.2,fz,6.2,3.0,{color:GREEN_TILE,trimColor:GOLD_BRIGHT});
  mountPlaque(sgn===1?'浮碧亭':'澄瑞亭',fx,3.65,fz+2.05,2.4,.9,{facing:'south',style:'red'});
 }
 wall(42,3.2,-176,12,6.4,10,ROCK);
 add(42,6.8,-176,9.5,2.2,8.0,ROCK2);
 add(36,2.2,-173,5.5,4.4,5.5,ROCK2);
 add(48,2.5,-178,5.0,5.0,5.5,ROCK);
 palaceHall(42,-176,6.8,6.8,3.6,3.6,{baseY:7.8,doubleEave:false,square:true,plaque:true,name:'御景亭',plaqueStyle:'red',solid:false,roofColor:TEAL,trimColor:GOLD_BRIGHT});

 for(const [cx,cz,sc] of [[-12,-158,1.25],[12,-158,1.25],[-38,-160,1.3],[38,-160,1.25],[-38,-174,1.35],[-16,-176,1.15],[16,-176,1.15],[-50,-166,1.2],[54,-166,1.2],[-18,170,1.15],[18,170,1.15]]){
  cypress(cx,cz,sc);
 }
 for(const [rx,rz] of [[-11,-168],[11,-168],[-34,-168]]){
  wall(rx,1.1,rz,2.4,2.2,2.2,ROCK);
  add(rx+.5,2.5,rz-.3,1.4,1.3,1.4,ROCK2);
  addD(rx-.6,1.8,rz+.4,.9,1.1,.9,ROCK);
 }

 // =========================================================================
 // 16. 神武门 (GATE OF DIVINE PROWESS, x = 0, z = -196) — Climbable Imperial Finale!
 // =========================================================================
 const [tx,tz]=s.tower;
 for(const sgn of [-1,1]){
  wall(sgn*16,4.5,tz,20,9.0,14,RED_WALL);
  mbl(sgn*16,9.2,tz,20.8,.5,14.8,MARBLE);
  marbleBalustrade(sgn*6.5,tz+7.1,sgn*25.5,tz+7.1,9.45);
 }
 platform(tx,tz,11,15,.35,MARBLE);
 const slab=(px,pz,w,d,y)=>{wall(px,y-.09,pz,w,.18,d,MARBLE_MID);physics.surface(px,pz,w,d,y);};
 for(let row=0;row<10;row++)for(let side=0;side<4;side++)for(let col=0;col<(side<2?10:14);col++){
  const a=-(side<2?4.5:6.5)+col;
  if(side===0&&row<4&&Math.abs(a)<1.6)continue;
  if(row===5&&col%4===1)continue;
  wall(tx+(side<2?a:(side===2?-5:5)),.35+(row+.5)*.84,tz+(side<2?(side===0?7:-7):a),side<2?.97:.55,.8,side<2?.55:.97,(row+col)%5===0?RED_DARK:RED_WALL);
 }
 stairPath.push({x:tx-3,y:.35,z:tz+4.2});
 for(let f=0;f<3;f++){
  const px=tx-3+f*3,start=f%2?tz-1.7:tz+3.2,dir=f%2?1:-1,base=.35+f*2.8;
  slab(px,start-dir*.9,2.5,1.4,base);stairPath.push({x:px,y:base,z:start-dir*.9});
  for(let k=0;k<8;k++){
   const pz=start+dir*k*.7,y=base+(k+1)*.35;
   slab(px,pz,2.5,.72,y);mbl(px,y-.3,pz,2.45,.42,.68,MARBLE);stairPath.push({x:px,y,z:pz});
  }
  const end=start+dir*7*.7;
  slab(px,end+dir*.9,2.5,1.4,base+2.8);stairPath.push({x:px,y:base+2.8,z:end+dir*.9});
  if(f<2){slab(px+1.5,end+dir*.9,3,1.4,base+2.8);stairPath.push({x:px+3,y:base+2.8,z:end+dir*.9});}
 }
 const top=8.75;
 slab(tx-1.8,tz,6.4,14,top);slab(tx+3.25,tz+6.3,3.1,1.4,top);slab(tx+3.25,tz-5.7,3.1,2.6,top);
 slab(tx+1.575,tz-2.6,.37,1.4,top);stairPath.push({x:tx,y:top,z:tz-2.6});
 for(const a of [-5,5])wall(tx+a,top+.6,tz,.4,1.2,14,MARBLE);
 for(const a of [-7,7])wall(tx,top+.6,tz+a,10,1.2,.4,MARBLE);
 for(const a of [-4.4,4.4])for(const b of [-6.2,6.2])wall(tx+a,top+2.2,tz+b,.55,4.4,.55,PILLAR);
 detailedRoof(tx,top+4.6,tz,32,16.5,7.6,{color:GOLD,doubleEave:true,gable:true,beasts:8,heroDetail:true});
 mountPlaque('神武门',tx,6.0,tz+7.45,5.0,1.55,{facing:'south'});
 mountPlaque('神武门',tx,top+4.15,tz+8.35,5.4,1.7,{facing:'south'});

 const towerLight=crystalModel(tx,tz,s.crystal);
 towerLight.position.y=top+1.35;towerLight.scale.setScalar(.85);
 const goal={x:tx,z:tz,y:top};

 const entry=wall(tx,1.85,tz+7,2.8,3,.35,RED_DARK);
 const door=entry.m,doorCollider=entry.collider,doorExtras=[];
 for(let r=0;r<4;r++)for(let c=-2;c<=2;c++)doorExtras.push(box(tx+c*.48,.7+r*.62,tz+7.22,.14,.14,.08,GOLD_BRIGHT));
 for(const a of [-1.9,1.9])wall(tx+a,2,tz+7,.55,3.3,.8,MARBLE);
 wall(tx,3.7,tz+7,4.4,.4,.8,MARBLE);
 const gate={x:tx,z:tz+8.5,y:.35};
 const beam=new T.Mesh(new T.CylinderGeometry(.95,.95,95,8),new T.MeshBasicMaterial({color:s.crystal,transparent:true,opacity:.28,depthWrite:false}));
 beam.position.set(tx,56,tz);beam.visible=false;world.add(beam);

 mbl(0,.12,-216,10,.65,22,MARBLE);
 marbleBalustrade(-4.8,-225,-4.8,-207,.45);marbleBalustrade(4.8,-225,4.8,-207,.45);

 // =========================================================================
 // 17. PALACE LANTERNS & DISTANT JINGSHAN PARK (景山五亭) SKYLINE
 // =========================================================================
 for(const lz of [174,142,110,82,-48,-66,-156,-182]){
  for(const sgn of [-1,1])palaceLantern(sgn*7.2,lz,0);
 }
 for(let i=0;i<7;i++){
  const w=175-i*21,d=64-i*7;
  add(0,3.2+i*4.4,-282,w,5.0,d,i<4?'#44634c':'#547555');
 }
 for(const [jx,jy,jc,js,jName] of [[0,32.5,GOLD,10.5,'景山·万春亭'],[-36,24.5,TEAL,7.8,'观妙亭'],[36,24.5,TEAL,7.8,'辑芳亭'],[-68,16.5,GREEN_TILE,6.8,'周赏亭'],[68,16.5,GREEN_TILE,6.8,'富览亭']]){
  add(jx,jy+1.8,-282,js*.7,3.6,js*.7,RED);
  detailedPyramidalRoof(jx,jy+3.7,-282,js,js*.55,{color:jc});
  mountPlaque(jName,jx,jy+2.5,-282+js*.36,4.2,1.4,{facing:'south',style:'red'});
 }

 // =========================================================================
 // 18. BAKE ALL VOXELS INTO 6 SHADOW-SPLIT HIGH-PERFORMANCE INSTANCED MESHES
 // =========================================================================
 const specsBatches=[
  [matte,new T.MeshStandardMaterial({roughness:.84,metalness:.04}),true,true],
  [matteDetail,new T.MeshStandardMaterial({roughness:.82,metalness:.06}),false,true],
  [marble,new T.MeshStandardMaterial({map:marbleMaps.map,bumpMap:marbleMaps.bumpMap,bumpScale:.035,roughness:.58,metalness:.03}),true,true],
  [glazed,new T.MeshStandardMaterial({roughness:.20,metalness:.22}),true,true],
  [glazedDetail,new T.MeshStandardMaterial({roughness:.20,metalness:.22}),false,true],
  [litBlocks,new T.MeshBasicMaterial(),false,false]
 ];
 for(const [list,mat,cast,recv] of specsBatches){
  if(!list.length)continue;
  const mesh=new T.InstancedMesh(geo,mat,list.length),o=new T.Object3D();
  list.forEach(([x,y,z,w,h,d,c],i)=>{
   o.position.set(x,y,z);o.scale.set(w,h,d);o.updateMatrix();
   mesh.setMatrixAt(i,o.matrix);mesh.setColorAt(i,new T.Color(c));
  });
  mesh.castShadow=cast;mesh.receiveShadow=recv;
  world.add(mesh);
 }

 return{towerLight,goal,door,doorCollider,doorExtras,gate,beam};
}

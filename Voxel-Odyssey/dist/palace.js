// Voxel Forbidden City (故宫巡游) builder — faithful South-to-North Central Axis layout.
// South (+Z) -> North (-Z):
// 午门 -> 内金水桥 -> 太和门 -> 太和殿/中和殿/保和殿 (三层汉白玉台基) -> 乾清门 -> 乾清宫/交泰殿/坤宁宫 + 东西六宫 -> 御花园 -> 神武门

export function getPalaceZone(x,z){
 if(Math.abs(x)>24&&z>-56&&z<-24)return x>0?'东六宫':'西六宫';
 if(Math.abs(x)>26&&z>=-24&&z<=28)return x>0?'体仁阁 · 东庑':'弘义阁 · 西庑';
 if(z>=57)return '午门';
 if(z>=42)return '内金水桥';
 if(z>=30)return '太和门';
 if(z>=19)return '太和殿广场';
 if(z>=5)return '太和殿';
 if(z>=-6)return '中和殿';
 if(z>=-18)return '保和殿';
 if(z>=-26)return '乾清门';
 if(z>=-36)return '乾清宫';
 if(z>=-45)return '交泰殿';
 if(z>=-53)return '坤宁宫';
 if(z>=-62)return '御花园';
 return '神武门';
}

export function buildForbiddenCity(T,world,physics,occluders,geo,material,box,wall,platform,crystalModel,s,stairPath){
 physics.bound=76;
 const blocks=[],litBlocks=[];
 const add=(x,y,z,w,h,d,c)=>blocks.push([x,y,z,w,h,d,c]);
 const lit=(x,y,z,w,h,d,c)=>litBlocks.push([x,y,z,w,h,d,c]);

 // Imperial palette: crimson walls, glazed yellow roofs, white marble terraces, dougong teal/gold.
 const RED='#9c2520',DARK_RED='#741b18',PILLAR='#b02c25',GOLD='#eab834',GOLD_DEEP='#c99322',GOLD_BRIGHT='#ffd966';
 const MARBLE='#e5e0d5',MARBLE_SHADE='#cbc4b5',STONE='#b9b09f',ROAD='#ded7c7',TEAL='#26605c',BLUE='#244b7a',WATER='#3c8699',PINE='#2d5a3c',PINE2='#3d7048';

 // 1. Ground paving + Imperial Central Axis Road (御道) + surrounding moat & distant Jingshan hills.
 const ground=box(0,-1.1,0,340,2.2,340,'#8d9878');ground.castShadow=false;
 const courtFloor=box(0,-.52,0,126,1.04,150,STONE);courtFloor.castShadow=false;
 // Central Imperial Way (御道)
 add(0,.015,2,6.8,.03,136,ROAD);
 for(const side of [-1,1])add(side*3.6,.02,2,.35,.04,136,MARBLE_SHADE);
 // Subtle courtyard stone grid strips
 for(let z=-62;z<=62;z+=12)add(0,.01,z,118,.02,.45,'#a99f8e');
 for(let x=-54;x<=54;x+=18)add(x,.01,0,.45,.02,136,'#a99f8e');

 // Outer Moat (护城河) outside the 4 city walls
 for(const z of [-82,82])add(0,.02,z,158,.04,10,WATER);
 for(const x of [-72,72])add(x,.02,0,10,.04,174,WATER);

 // Helper: pitched voxel Chinese roof (hip / gable / double-eave / pyramidal)
 function hipRoof(cx,baseY,cz,w,d,h,color=GOLD,doubleEave=false){
  const tiers=doubleEave?2:1;
  let y=baseY;
  for(let t=0;t<tiers;t++){
   const tw=w*(t===0?1:.76),td=d*(t===0?1:.76),th=h*(doubleEave?(t===0?.44:.56):1);
   const steps=Math.max(4,Math.round(th/.42));
   for(let i=0;i<steps;i++){
    const f=i/(steps-1||1);
    const rw=tw*(1-f*(t===tiers-1?.52:.22));
    const rd=td*(1-f*(t===tiers-1?.78:.28));
    add(cx,y+i*(th/steps)+.22,cz,rw,.46,rd,i===0?GOLD_DEEP:color);
   }
   // Upturned corner eaves (飞檐)
   for(const sx of [-1,1])for(const sz of [-1,1]){
    add(cx+sx*(tw/2+.22),y+.34,cz+sz*(td/2+.22),.72,.26,.72,GOLD_BRIGHT);
   }
   // Dougong bracket frieze (斗拱彩画) right under eaves
   add(cx,y-.26,cz,tw-.7,.46,td-.7,TEAL);
   add(cx,y-.52,cz,tw-.9,.2,td-.9,BLUE);
   y+=th;
   if(doubleEave&&t===0){
    // Upper clerestory crimson wall between eaves
    add(cx,y+.55,cz,tw*.72,1.15,td*.72,RED);
    y+=1.05;
   }
  }
  // Golden main ridge (正脊) + Chiwen finials (吻兽)
  const ridgeW=Math.max(1.2,w*(doubleEave?.36:.46));
  add(cx,y+.22,cz,ridgeW,.42,.55,GOLD_BRIGHT);
  for(const sx of [-1,1])add(cx+sx*(ridgeW/2),y+.55,cz,.45,.65,.62,GOLD_BRIGHT);
 }

 function pyramidalRoof(cx,baseY,cz,size,h,color=GOLD){
  const steps=Math.max(5,Math.round(h/.42));
  add(cx,baseY-.24,cz,size-.5,.42,size-.5,TEAL);
  for(let i=0;i<steps;i++){
   const f=i/(steps-1||1),s=size*(1-f*.88);
   add(cx,baseY+i*(h/steps)+.22,cz,s,.46,s,i===0?GOLD_DEEP:color);
  }
  for(const sx of [-1,1])for(const sz of [-1,1])add(cx+sx*(size/2+.18),baseY+.32,cz+sz*(size/2+.18),.62,.24,.62,GOLD_BRIGHT);
  // Gilded finial (鎏金宝顶)
  add(cx,baseY+h+.45,cz,.65,.8,.65,GOLD_BRIGHT);
  lit(cx,baseY+h+.95,cz,.4,.4,.4,'#fff0a6');
 }

 // Helper: Palace Hall with white marble terrace, red pillars, crimson walls, and roof
 function palaceHall(cx,cz,w,d,wallH,roofH,opts={}){
  const {baseY=0,doubleEave=true,square=false,plaque=false,solid=true,roofColor=GOLD}=opts;
  if(solid)wall(cx,baseY+wallH/2,cz,w-.6,wallH,d-.6,RED);
  else add(cx,baseY+wallH/2,cz,w-.6,wallH,d-.6,RED);
  // White marble plinth
  add(cx,baseY+.25,cz,w+.4,.5,d+.4,MARBLE);
  // Crimson veranda pillars around perimeter
  const cols=Math.max(3,Math.round(w/3.2));
  for(let i=0;i<=cols;i++){
   const px=cx-w/2+.35+i*(w-.7)/cols;
   add(px,baseY+wallH/2,cz+d/2+.12,.38,wallH,.38,PILLAR);
   add(px,baseY+wallH/2,cz-d/2-.12,.38,wallH,.38,PILLAR);
  }
  // Golden palace doors / lattice windows on front facade
  const doors=Math.max(1,Math.min(5,Math.floor(w/4.2)));
  for(let i=0;i<doors;i++){
   const dx=cx+(i-(doors-1)/2)*2.6;
   add(dx,baseY+1.45,cz+d/2-.22,1.3,2.5,.16,DARK_RED);
   add(dx,baseY+2.05,cz+d/2-.16,1.1,1.1,.1,GOLD_DEEP);
  }
  if(plaque){
   // Golden imperial plaque (匾额 e.g. 太和殿 / 正大光明)
   add(cx,baseY+wallH-.45,cz+d/2+.22,2.8,.85,.18,BLUE);
   add(cx,baseY+wallH-.45,cz+d/2+.28,2.4,.55,.1,GOLD_BRIGHT);
  }
  if(square)pyramidalRoof(cx,baseY+wallH+.2,cz,w+2.2,roofH,roofColor);
  else hipRoof(cx,baseY+wallH+.2,cz,w+2.6,d+2.4,roofH,roofColor,doubleEave);
 }

 // Helper: Walkable white marble staircase (steps <= 0.35 so physics.support climbs smoothly)
 function marbleStairs(cx,zStart,zEnd,width,yStart,yEnd){
  const count=Math.max(1,Math.ceil(Math.abs(yEnd-yStart)/.3));
  const dz=(zEnd-zStart)/count;
  for(let i=0;i<count;i++){
   const y=yStart+(yEnd-yStart)*(i+1)/count;
   const z=zStart+dz*(i+.5);
   platform(cx,z,width,Math.abs(dz)+.22,y,MARBLE);
  }
  // Balustrade rails flanking the stairs
  const midZ=(zStart+zEnd)/2,midY=(yStart+yEnd)/2+.45,len=Math.abs(zEnd-zStart);
  for(const side of [-1,1])add(cx+side*(width/2+.22),midY,midZ,.28,.55,len,MARBLE_SHADE);
 }

 // Helper: Walkable Gate with central open archway + side wing walls + roof
 function imperialGate(cx,cz,totalW,depth,archW,wallH,roofH,opts={}){
  const {doubleEave=true,sideArch=false}=opts;
  const sideW=(totalW-archW)/2;
  if(sideArch){
   // Three archways (like 午门 Meridian Gate)
   const innerW=3.4,outerW=sideW-innerW-2.4;
   for(const sgn of [-1,1]){
    wall(cx+sgn*(archW/2+innerW/2),wallH/2,cz,innerW,wallH,depth,RED);
    wall(cx+sgn*(archW/2+innerW+2.4+outerW/2),wallH/2,cz,outerW,wallH,depth,RED);
   }
  }else{
   for(const sgn of [-1,1])wall(cx+sgn*(archW/2+sideW/2),wallH/2,cz,sideW,wallH,depth,RED);
  }
  // Lintel above archway (clear height 3.4m for smooth walking)
  add(cx,wallH-.55,cz,totalW,1.15,depth+.1,RED);
  add(cx,wallH+.15,cz,totalW+.6,.35,depth+.6,MARBLE);
  // Upper gatehouse hall & roof
  const hallW=Math.min(totalW-2,18),hallD=depth+.4;
  add(cx,wallH+1.65,cz,hallW,2.8,hallD,RED);
  add(cx,wallH+2.6,cz,2.6,.75,hallD+.25,GOLD_BRIGHT);
  hipRoof(cx,wallH+3.1,cz,hallW+2.8,hallD+2.4,roofH,GOLD,doubleEave);
 }

 // Helper: Voxel Corner Tower (角楼 — 十字歇山顶 "九梁十八柱七十二条脊")
 function cornerTower(cx,cz){
  wall(cx,3.2,cz,6.2,6.4,6.2,RED);
  add(cx,6.55,cz,6.8,.4,6.8,MARBLE);
  // Lower pavilion body
  add(cx,7.9,cz,5.2,2.4,5.2,RED);
  // Cross-gable (十字歇山顶) intersecting roofs
  hipRoof(cx,9.1,cz,7.6,4.2,2.4,GOLD,false);
  hipRoof(cx,9.1,cz,4.2,7.6,2.4,GOLD,false);
  // Upper lantern tier & finial
  add(cx,11.6,cz,2.8,1.5,2.8,RED);
  pyramidalRoof(cx,12.4,cz,4.2,2.1,GOLD_BRIGHT);
 }

 // Helper: Voxel Bronze Guardian Lion (铜狮)
 function bronzeLion(cx,cz){
  wall(cx,.75,cz,1.4,1.5,1.6,MARBLE);
  add(cx,1.62,cz,1.55,.22,1.75,MARBLE_SHADE);
  add(cx,2.15,cz,.9,1.0,1.15,GOLD_DEEP);
  add(cx,2.75,cz+.28,.75,.75,.75,GOLD);
  add(cx,2.45,cz-.45,.45,.65,.35,GOLD_DEEP);
 }

 // Helper: Voxel Cypress Tree (故宫苍松翠柏)
 function cypress(cx,cz,scale=1){
  wall(cx,1.4*scale,cz,.6*scale,2.8*scale,.6*scale,'#5b4331');
  for(let i=0;i<4;i++){
   const w=(2.8-i*.55)*scale;
   add(cx,(2.4+i*.95)*scale,cz,w,1.1*scale,w,i%2?PINE:PINE2);
  }
 }

 // 2. Perimeter Red City Walls (紫禁城红墙) + 4 Corner Towers (四大角楼)
 // East & West walls (x = ±62)
 for(const sgn of [-1,1]){
  wall(sgn*62,3.1,0,2.8,6.2,146,RED);
  add(sgn*62,6.35,0,3.3,.4,146,GOLD);
  add(sgn*62,.4,0,3.2,.8,146,MARBLE_SHADE);
  // Battlements
  for(let z=-68;z<=68;z+=4)add(sgn*62,6.75,z,1.2,.5,1.8,RED);
 }
 // South wall (z = +74) & North wall (z = -74) flanking 午门 and 神武门
 for(const sgn of [-1,1]){
  wall(sgn*40,3.1,74,42,6.2,2.8,RED);
  add(sgn*40,6.35,74,42,.4,3.3,GOLD);
  wall(sgn*37,3.1,-74,48,6.2,2.8,RED);
  add(sgn*37,6.35,-74,48,.4,3.3,GOLD);
 }
 // Four Corner Towers (四大角楼)
 for(const sx of [-1,1])for(const sz of [-1,1])cornerTower(sx*62,sz*74);

 // 3. 午门 (Meridian Gate, z = +62) — Iconic U-shaped "五凤楼"
 imperialGate(0,62,28,4.6,5.2,4.4,3.6,{doubleEave:true,sideArch:true});
 // Projecting East & West Wing Pavilions (雁翅楼 / 阙台)
 for(const sgn of [-1,1]){
  wall(sgn*16,2.2,67.5,4.2,4.4,11,RED);
  add(sgn*16,4.55,67.5,4.6,.35,11.4,MARBLE);
  add(sgn*16,5.7,67.5,3.2,2.1,9.5,RED);
  hipRoof(sgn*16,6.8,67.5,4.8,10.8,2.1,GOLD,false);
  // Southern end corner pavilions
  pyramidalRoof(sgn*16,7.0,72.4,4.8,2.2,GOLD_BRIGHT);
  // Connect Meridian Gate to South outer wall
  wall(sgn*19,3.1,74,6,6.2,2.8,RED);
 }
 // South wall behind spawn so player starts inside Meridian Gate forecourt
 wall(0,3.1,74,30,6.2,2.8,RED);add(0,6.35,74,30,.4,3.3,GOLD);

 // 4. 内金水河 (Inner Golden Water River, z = +46) & 五座内金水桥 (Five White Marble Bridges)
 add(0,.02,46,118,.04,5.4,WATER);
 for(const sz of [-1,1])add(0,.22,46+sz*2.85,118,.44,.4,MARBLE);
 const bridges=[0,-9,9,-18,18];
 physics.hazards.push((x,z)=>Math.abs(z-46)<2.65&&!bridges.some(b=>Math.abs(x-b)<(b===0?2.5:1.75)));
 for(const bx of bridges){
  const bw=bx===0?5.2:3.6;
  platform(bx,48.4,bw,1.4,.22,MARBLE);
  platform(bx,46.0,bw,3.6,.42,MARBLE);
  platform(bx,43.6,bw,1.4,.22,MARBLE);
  for(const side of [-1,1]){
   add(bx+side*(bw/2-.18),.82,46,.24,.65,6.2,MARBLE);
   for(let bz=43.2;bz<=48.8;bz+=1.4)add(bx+side*(bw/2-.18),1.25,bz,.3,.25,.3,MARBLE_SHADE);
  }
 }

 // 5. 太和门 (Gate of Supreme Harmony, z = +34) + 铜狮 (Bronze Lions)
 imperialGate(0,34,22,4.2,6.4,4.0,3.2,{doubleEave:true});
 // Wing walls connecting 太和门 to East/West Outer Court corridors
 for(const sgn of [-1,1]){
  wall(sgn*26,2.1,34,30,4.2,1.6,RED);
  add(sgn*26,4.35,34,30,.35,2.2,GOLD);
  bronzeLion(sgn*6.2,38.5);
 }

 // 6. 外朝东西庑房 + 体仁阁 (East) & 弘义阁 (West)
 for(const sgn of [-1,1]){
  // Long red colonnades framing the Square of Supreme Harmony
  wall(sgn*46,2.2,4,4.2,4.4,54,RED);
  hipRoof(sgn*46,4.5,4,6.4,56,2.2,GOLD,false);
  // 体仁阁 (East, x=+42, z=+10) & 弘义阁 (West, x=-42, z=+10)
  palaceHall(sgn*42,10,8.5,14,4.6,3.2,{doubleEave:true,plaque:false});
 }

 // 7. 外朝三大殿 (Three Great Halls) on 三层汉白玉须弥座台基 (Three-Tier White Marble Terrace)
 // Tier 1 (y = 0.35), Tier 2 (y = 0.70), Tier 3 (y = 1.05) — wide & grand, with walkable staircases!
 platform(0,1,30,36,.35,MARBLE);
 platform(0,1,27.5,33.5,.70,MARBLE);
 platform(0,1,25,31,1.05,MARBLE);
 // Decorative white marble balustrade posts (望柱) around the 3-tier terrace
 for(let tx=-12;tx<=12;tx+=3){
  if(Math.abs(tx)<4)continue;
  add(tx,1.42,16.4,.28,.65,.28,MARBLE_SHADE);
  add(tx,1.42,-14.4,.28,.65,.28,MARBLE_SHADE);
 }
 for(let tz=-14;tz<=16;tz+=3){
  if(Math.abs(tz-1)<3)continue;
  add(-12.4,1.42,tz,.28,.65,.28,MARBLE_SHADE);
  add(12.4,1.42,tz,.28,.65,.28,MARBLE_SHADE);
 }
 // Walkable marble staircases onto the 3-tier terrace (South, North, East, West)
 marbleStairs(0,19.4,16.2,5.6,0,1.05);
 marbleStairs(0,-17.4,-14.2,5.6,0,1.05);
 // Imperial Dragon Ramp (丹陛御路) carved marble relief in front of 太和殿
 add(0,.62,17.8,1.8,.12,3.4,GOLD_BRIGHT);

 // 太和殿 (Hall of Supreme Harmony / 金銮殿, z = +11) — Largest, tallest, 重檐庑殿顶!
 palaceHall(0,11,21,9.5,5.2,4.8,{baseY:1.05,doubleEave:true,plaque:true});
 // 日晷 (Sundial, East) & 嘉量 (Imperial Measure, West) on 太和殿 terrace
 add(7.5,1.75,16.0,1.1,1.3,1.1,MARBLE);add(7.5,2.55,16.0,.9,.2,.9,GOLD_BRIGHT);
 add(-7.5,1.75,16.0,1.1,1.3,1.1,MARBLE);add(-7.5,2.55,16.0,.8,.6,.8,GOLD_DEEP);

 // 中和殿 (Hall of Central Harmony, z = -1) — Square 单檐攒尖顶!
 palaceHall(0,-1,8.2,8.2,3.8,3.6,{baseY:1.05,doubleEave:false,square:true});

 // 保和殿 (Hall of Preserving Harmony, z = -11) — 重檐歇山顶!
 palaceHall(0,-11,16.5,7.8,4.6,4.0,{baseY:1.05,doubleEave:true,plaque:true});

 // 8. 乾清门 (Gate of Heavenly Purity, z = -22) — Outer/Inner Court Divider
 imperialGate(0,-22,18,3.6,6.4,3.8,2.8,{doubleEave:false});
 // Dividing wall with East/West side gates at x = ±24 so all courtyards stay connected!
 for(const sgn of [-1,1]){
  wall(sgn*15,2.0,-22,12,4.0,1.5,RED);
  add(sgn*15,4.15,-22,12,.3,2.0,GOLD);
  wall(sgn*45,2.0,-22,32,4.0,1.5,RED);
  add(sgn*45,4.15,-22,32,.3,2.0,GOLD);
 }

 // 9. 内廷后三宫 (Inner Court — Three Rear Palaces)
 platform(0,-40,21,26,.35,MARBLE);
 platform(0,-40,19,24,.70,MARBLE);
 marbleStairs(0,-26.6,-28.2,5.0,0,.70);
 marbleStairs(0,-53.4,-51.8,5.0,0,.70);

 // 乾清宫 (Palace of Heavenly Purity, z = -31) — 重檐庑殿顶 + 正大光明匾
 palaceHall(0,-31,15.5,7.2,4.4,3.8,{baseY:.70,doubleEave:true,plaque:true});
 // 交泰殿 (Hall of Union, z = -41) — Square 单檐攒尖顶
 palaceHall(0,-41,6.8,6.8,3.4,3.1,{baseY:.70,doubleEave:false,square:true});
 // 坤宁宫 (Palace of Earthly Tranquility, z = -49) — 重檐庑殿顶
 palaceHall(0,-49,14.5,6.8,4.2,3.5,{baseY:.70,doubleEave:true,plaque:true});

 // 10. 东西六宫 (East & West Six Palaces, x = ±36, z = -30, -40, -50)
 for(const sgn of [-1,1]){
  for(const pz of [-30,-40,-50]){
   palaceHall(sgn*37,pz,11,5.6,3.4,2.4,{doubleEave:false});
   // Courtyard enclosure walls
   add(sgn*37,1.4,pz+3.8,13,2.8,.6,RED);
   add(sgn*37,2.9,pz+3.8,13.4,.28,1.0,GOLD);
  }
 }

 // 11. 御花园 (Imperial Garden, z = -56 to -61)
 // 万春亭 (East) & 千秋亭 (West) — Square turquoise-and-gold garden pavilions
 for(const sgn of [-1,1]){
  const px=sgn*20,pz=-58;
  platform(px,pz,6.2,6.2,.35,MARBLE);
  for(const ax of [-2.2,2.2])for(const az of [-2.2,2.2])add(px+ax,2.0,pz+az,.38,3.3,.38,PILLAR);
  pyramidalRoof(px,3.7,pz,7.0,2.8,TEAL);
 }
 // Ancient cypresses (苍松翠柏) & Taihu scholar rocks (假山叠石)
 for(const [cx,cz,sc] of [[-11,-55,1.15],[11,-55,1.15],[-28,-57,1.2],[28,-57,1.2],[-15,-61,1.0],[15,-61,1.0],[-44,-58,1.1],[44,-58,1.1],[-22,52,1.0],[22,52,1.0]]){
  cypress(cx,cz,sc);
 }
 for(const [rx,rz] of [[-7,-57],[7,-57],[-24,-55],[24,-55]]){
  wall(rx,.85,rz,1.9,1.7,1.8,'#7c8082');
  add(rx+.4,1.95,rz-.2,1.1,1.0,1.0,'#919598');
 }

 // 12. 神武门 (Gate of Divine Prowess, x = 0, z = -68) — Climbable Imperial Gatehouse & Beacon Goal!
 const [tx,tz]=s.tower; // [0, -68]
 platform(tx,tz,11,15,.35,MARBLE);
 const slab=(px,pz,w,d,y)=>{wall(px,y-.09,pz,w,.18,d,MARBLE_SHADE);physics.surface(px,pz,w,d,y);};
 // Crimson city-gate walls with central archway opening facing south (+z)
 for(let row=0;row<10;row++)for(let side=0;side<4;side++)for(let col=0;col<(side<2?10:14);col++){
  const a=-(side<2?4.5:6.5)+col;
  if(side===0&&row<4&&Math.abs(a)<1.6)continue;
  if(row===5&&col%4===1)continue;
  wall(tx+(side<2?a:(side===2?-5:5)),.35+(row+.5)*.84,tz+(side<2?(side===0?7:-7):a),side<2?.97:.55,.8,side<2?.55:.97,(row+col)%5===0?DARK_RED:RED);
 }
 // Three walkable interior flights leading up to Shenwumen platform (y = 8.75)
 stairPath.push({x:tx-3,y:.35,z:tz+4.2});
 for(let f=0;f<3;f++){
  const px=tx-3+f*3,start=f%2?tz-1.7:tz+3.2,dir=f%2?1:-1,base=.35+f*2.8;
  slab(px,start-dir*.9,2.5,1.4,base);stairPath.push({x:px,y:base,z:start-dir*.9});
  for(let k=0;k<8;k++){
   const pz=start+dir*k*.7,y=base+(k+1)*.35;
   slab(px,pz,2.5,.72,y);add(px,y-.3,pz,2.45,.42,.68,MARBLE);stairPath.push({x:px,y,z:pz});
  }
  const end=start+dir*7*.7;
  slab(px,end+dir*.9,2.5,1.4,base+2.8);stairPath.push({x:px,y:base+2.8,z:end+dir*.9});
  if(f<2){slab(px+1.5,end+dir*.9,3,1.4,base+2.8);stairPath.push({x:px+3,y:base+2.8,z:end+dir*.9});}
 }
 const top=8.75;
 slab(tx-1.8,tz,6.4,14,top);slab(tx+3.25,tz+6.3,3.1,1.4,top);slab(tx+3.25,tz-5.7,3.1,2.6,top);
 slab(tx+1.575,tz-2.6,.37,1.4,top);stairPath.push({x:tx,y:top,z:tz-2.6});
 // White marble parapet & Shenwumen upper pavilion roof framing the Imperial Beacon
 for(const a of [-5,5])wall(tx+a,top+.6,tz,.4,1.2,14,MARBLE);
 for(const a of [-7,7])wall(tx,top+.6,tz+a,10,1.2,.4,MARBLE);
 for(const a of [-4.4,4.4])for(const b of [-6.2,6.2])wall(tx+a,top+1.7,tz+b,.38,3.4,.38,PILLAR);
 hipRoof(tx,top+3.5,tz,11.8,14.8,3.6,GOLD,true);
 // Golden Shenwumen plaque above south archway
 add(tx,5.4,tz+7.45,3.2,1.1,.2,BLUE);
 add(tx,5.4,tz+7.55,2.7,.7,.1,GOLD_BRIGHT);

 // Imperial Beacon Crystal atop Shenwumen
 const towerLight=crystalModel(tx,tz,s.crystal);
 towerLight.position.y=top+1.25;towerLight.scale.setScalar(.82);
 const goal={x:tx,z:tz,y:top};

 // Crimson & gold-studded palace gate door
 const entry=wall(tx,1.85,tz+7,2.8,3,.35,DARK_RED);
 const door=entry.m,doorCollider=entry.collider,doorExtras=[];
 for(let r=0;r<4;r++)for(let c=-2;c<=2;c++)doorExtras.push(box(tx+c*.48,.7+r*.62,tz+7.22,.14,.14,.08,GOLD_BRIGHT));
 for(const a of [-1.9,1.9])wall(tx+a,2,tz+7,.55,3.3,.8,MARBLE);
 wall(tx,3.7,tz+7,4.4,.4,.8,MARBLE);
 const gate={x:tx,z:tz+8.5,y:.35};
 const beam=new T.Mesh(new T.CylinderGeometry(.85,.85,72,8),new T.MeshBasicMaterial({color:s.crystal,transparent:true,opacity:.28,depthWrite:false}));
 beam.position.set(tx,44,tz);beam.visible=false;world.add(beam);

 // Palace Lanterns (宫灯) lining the Imperial Way
 for(const lz of [54,39,26,18,-25,-55]){
  for(const sgn of [-1,1]){
   add(sgn*5.2,1.6,lz,.26,3.2,.26,DARK_RED);
   lit(sgn*5.2,3.4,lz,.65,.85,.65,'#ffcf6e');
   add(sgn*5.2,3.92,lz,.85,.18,.85,GOLD);
  }
 }

 // Distant Jingshan Hill (景山) silhouette north of Shenwumen
 for(let i=0;i<5;i++){
  const w=66-i*11;
  add(0,2.5+i*3.6,-126,w,4.2,26-i*3.5,i<3?'#4d6b56':'#5a785c');
 }
 // 万春亭 silhouette atop Jingshan
 add(0,20.6,-126,6.5,2.4,6.5,RED);
 pyramidalRoof(0,22.0,-126,8.2,3.2,GOLD);

 // Bake all static decorative voxel blocks into 2 fast InstancedMeshes
 for(const [list,isLit] of [[blocks,false],[litBlocks,true]]){
  if(!list.length)continue;
  const mat=isLit?new T.MeshBasicMaterial():new T.MeshStandardMaterial({roughness:.72,metalness:.06});
  const mesh=new T.InstancedMesh(geo,mat,list.length),o=new T.Object3D();
  list.forEach(([x,y,z,w,h,d,c],i)=>{
   o.position.set(x,y,z);o.scale.set(w,h,d);o.updateMatrix();
   mesh.setMatrixAt(i,o.matrix);mesh.setColorAt(i,new T.Color(c));
  });
  mesh.castShadow=!isLit;mesh.receiveShadow=!isLit;
  world.add(mesh);
 }

 return{towerLight,goal,door,doorCollider,doorExtras,gate,beam};
}

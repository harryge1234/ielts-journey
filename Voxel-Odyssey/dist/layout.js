// A new seed on every visit; reserved clearings keep objectives and terrain separated.
export function randomLayout(base,seed){let n=seed>>>0;const rand=()=>{n=(n*1664525+1013904223)>>>0;return n/4294967296;};const reserved=[[-6,44,6],[-48,48,7],[49,39,7],[-51,-45,7]];
 const sample=(radius,limit=57,cave=false)=>{for(let i=0;i<4000;i++){const p=[Math.round((rand()*2-1)*limit),Math.round((rand()*2-1)*limit)];if(cave&&['desert','volcanic'].includes(base.biome)&&[-8,6].some(x=>Math.abs(p[0]-x)<8&&p[1]>=-15&&p[1]<=9))continue;if(Math.abs(p[1]+8)<radius+5||reserved.some(([x,z,r])=>Math.hypot(p[0]-x,p[1]-z)<r+radius))continue;reserved.push([...p,radius]);return p;}throw new Error('Unable to place level clearing');};
 const tower=sample(17,48),ranger=sample(5),items=base.items.map(()=>sample(4)),key=sample(4),switches=base.switches.map(()=>sample(4));
 const guards=base.guards.map((_,i)=>{const a=Math.PI*2*i/base.guards.length;return[tower[0]+Math.cos(a)*12,tower[1]+Math.sin(a)*12];});
 const hills=[sample(10),sample(10)],caves=[sample(9,55,true),sample(9,55,true)];return{...base,layoutSeed:seed,tower,ranger,items,key,switches,guards,hills,caves,reserved};
}

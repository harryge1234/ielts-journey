// Mature cinematic game soundtrack themes (32-step lyrical melodies with rests, breathing phrasing,
// add9/sus2/maj7/min9 harmonic voicings, biome-tailored acoustic orchestration, and Chinese pentatonic palace suite).
const _=null;

const melodies=[
 [4,_,_,5, 7,_,_,_, 9,_,7,_, 5,_,4,_,  2,_,_,4, 5,_,_,_, 4,_,2,_, 0,_,_,_],
 [0,_,_,3, 4,_,_,_, 5,_,4,_, 3,_,_,_,  4,_,_,5, 7,_,_,_, 5,_,3,_, 1,_,0,_],
 [7,_,_,_, 6,_,4,_, 2,_,_,_, _,_,4,_,  5,_,_,_, 4,_,2,_, 0,_,_,_, _,_,_,_],
 [0,_,2,_, 3,_,_,_, 5,_,_,3, 2,_,_,_,  3,_,5,_, 7,_,_,_, 5,_,3,_, 2,_,0,_],
 [0,_,0,_, 4,_,_,3, 2,_,_,0, -1,_,_,_, 0,_,2,_, 5,_,_,4, 3,_,2,_, 0,_,_,_],
 [4,_,_,7, 9,_,_,_, 7,_,5,_, 4,_,2,_,  0,_,_,2, 4,_,_,5, 4,_,2,_, 0,_,_,_],
 [2,_,_,4, 6,_,_,_, 7,_,6,_, 4,_,2,_,  4,_,_,6, 7,_,_,9, 7,_,6,_, 4,_,_,_],
 [0,_,1,_, 4,_,_,_, 5,_,4,_, 1,_,0,_,  3,_,4,_, 6,_,_,5, 4,_,1,_, 0,_,_,_],
 [7,_,_,_, 5,_,4,_, 2,_,_,_, 0,_,_,_,  4,_,_,_, 5,_,4,_, 2,_,0,_, -1,_,_,_],
 [0,_,2,_, 3,_,_,2, 0,_,_,_, 4,_,3,_,  5,_,_,4, 3,_,2,_, 1,_,0,_, -1,_,_,_],
 [0,_,2,_, 3,_,_,5, 4,_,2,_, 0,_,_,_,  3,_,5,_, 7,_,_,5, 4,_,2,_, 0,_,_,_],
 [0,_,_,2, 3,_,_,_, 2,_,0,_, -1,_,_,_, 2,_,_,3, 5,_,_,_, 3,_,2,_, 0,_,_,_],
 [4,_,_,5, 7,_,_,_, 6,_,4,_, 2,_,_,_,  5,_,_,7, 9,_,_,7, 6,_,4,_, 2,_,_,_],
 [0,_,_,4, 5,_,_,7, 6,_,4,_, 2,_,_,_,  4,_,_,6, 7,_,_,9, 7,_,5,_, 4,_,_,_],
 [4,_,2,_, 5,_,_,7, 6,_,_,4, 2,_,_,_,  5,_,7,_, 9,_,_,7, 6,_,4,_, 2,_,_,_],
 [0,_,_,_, 3,_,2,_, 1,_,_,_, 0,_,_,_,  2,_,_,_, 4,_,3,_, 1,_,0,_, -1,_,_,_],
 [2,_,_,4, 6,_,_,_, 7,_,6,_, 4,_,2,_,  6,_,_,7, 9,_,_,_, 7,_,6,_, 4,_,_,_],
 [4,_,_,_, 7,_,5,_, 4,_,_,2, 0,_,_,_,  5,_,_,_, 7,_,5,_, 4,_,2,_, 0,_,_,_],
 [0,_,4,_, 5,_,_,7, 6,_,4,_, 2,_,0,_,  4,_,6,_, 7,_,_,9, 7,_,5,_, 4,_,_,_],
 [0,_,_,2, 4,_,_,7, 9,_,_,7, 6,_,4,_,  5,_,_,7, 9,_,_,11, 9,_,7,_, 7,_,_,_],
 [4,_,_,5, 7,_,_,_, 9,_,7,_, 5,_,4,_,  2,_,4,_, 5,_,_,4, 2,_,_,_, 0,_,_,_]
];

const names=['绿野微光','砂海钟声','雪落星火','雾苔低语','暮色战鼓','珊瑚潮汐','松风回响','琥珀流沙','寒星回廊','熔火誓约','月影行军','沼城秘语','王庭残响','碧潮航路','极光守望','灰烬之歌','翠玉梦境','陨星密令','雷云之巅','曙光凯旋','紫禁晨钟'];
const scales=[
 [0,2,4,5,7,9,11],
 [0,1,4,5,7,8,10],
 [0,2,3,5,7,8,10],
 [0,2,3,5,7,9,10],
 [0,2,4,6,7,9,11],
 [0,2,4,7,9,12,14]
];
const roots=[48,50,53,45,47,53,50,49,52,46,50,45,51,55,52,45,55,52,50,48,50];
const tempos=[74,78,68,70,92,80,76,82,70,98,78,72,86,82,94,88,74,80,96,94,76];
const palettes=['meadow','ruins','winter','mist','citadel','ocean','meadow','ruins','winter','volcano','mist','mist','ruins','ocean','citadel','volcano','meadow','winter','citadel','citadel','palace'];
const scaleMap=[0,1,2,3,2,4,0,1,2,1,3,2,3,4,2,1,4,3,2,0,5];
const progs=[[0,4,5,3],[0,5,3,4],[0,3,5,4],[0,2,5,3],[0,5,6,4]];
const orch={
 meadow:{lead:'flute',accomp:'harp',accent:'piano',voicing:[0,2,4,6]},
 ocean:{lead:'flute',accomp:'harp',accent:'bell',voicing:[0,2,4,6]},
 winter:{lead:'piano',accomp:'harp',accent:'bell',voicing:[0,2,4,8]},
 mist:{lead:'flute',accomp:'piano',accent:'violin',voicing:[0,2,4,6]},
 ruins:{lead:'horn',accomp:'harp',accent:'piano',voicing:[0,4,6,7]},
 volcano:{lead:'horn',accomp:'piano',accent:'cello',voicing:[0,4,7,9]},
 citadel:{lead:'violin',accomp:'piano',accent:'horn',voicing:[0,2,4,7]},
 palace:{lead:'flute',accomp:'harp',accent:'bell',voicing:[0,1,2,4]}
};

export const TRACKS=melodies.map((melody,i)=>{
 const palette=palettes[i],cfg=orch[palette];
 return{
  id:i,name:names[i],root:roots[i],scale:scales[scaleMap[i]],tempo:tempos[i],
  melody,progression:progs[i%progs.length],palette,
  lead:cfg.lead,accomp:cfg.accomp,accent:cfg.accent,voicing:cfg.voicing,
  arpeggioPattern:[0,2,4,6,4,2,1,4],rhythm:i%4,
  boss:(i+1)%5===0||i===20
 };
});

export function scaleNote(track,degree){
 const len=track.scale.length;
 if(len===7&&track.scale[5]===12){
  const pent=[0,2,4,7,9],oct=Math.floor(degree/5),idx=((degree%5)+5)%5;
  return track.root+pent[idx]+oct*12;
 }
 const octave=Math.floor(degree/7),index=((degree%7)+7)%7;
 return track.root+track.scale[index]+octave*12;
}

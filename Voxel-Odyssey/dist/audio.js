import {LEVELS} from './levels.js';
import {TRACKS,scaleNote} from './music.js';
import {VoiceDirector} from './voice.js';
import {ChamberInstruments} from './instruments.js';

export class AdventureAudio {
 constructor(){
  this.ctx=null;this.enabled=true;this.voiceEnabled=true;this.running=false;
  this.level=0;this.step=0;this.timer=null;this.spoken='';this.speaking=false;
  this.combat=false;this.mood={danger:false,progress:0,summit:false};this.energy=.2;
  this.musicVolume=.85;this.effectsVolume=.9;this.voiceVolume=1;this.nodes=new Set();
  this.voice=new VoiceDirector({onState:state=>{this.speaking=state.active;this.applyVolumes();this.onVoiceState?.(state);}});
  try{
   const v=JSON.parse(localStorage.getItem('voxel-audio')||'null');
   if(v)for(const k of ['musicVolume','effectsVolume','voiceVolume'])if(Number.isFinite(v[k]))this[k]=Math.max(0,Math.min(1,v[k]));
  }catch{}
 }

 async unlock(){
  if(!this.enabled)return;
  const C=globalThis.AudioContext||globalThis.webkitAudioContext;if(!C)return;
  try{
   if(!this.ctx){
    this.ctx=new C();
    this.master=this.ctx.createGain();this.master.gain.value=.92;
    this.music=this.ctx.createGain();this.effects=this.ctx.createGain();
    this.chamber=new ChamberInstruments(this.ctx,this.music,this.nodes);
    const compressor=this.ctx.createDynamicsCompressor();
    Object.assign(compressor.threshold,{value:-14});compressor.knee.value=18;compressor.ratio.value=3.2;compressor.attack.value=.008;compressor.release.value=.24;
    const filter=this.ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=5000;
    this.music.connect(filter);filter.connect(this.master);

    // Lush concert-hall stereo reverb with progressive high-frequency damping
    const reverb=this.ctx.createConvolver(),space=this.ctx.createGain(),sr=this.ctx.sampleRate;
    const impulse=this.ctx.createBuffer(2,Math.floor(sr*2.8),sr);
    let roomSeed=724;
    for(let ch=0;ch<2;ch++){
     const pcm=impulse.getChannelData(ch);let lp=0;
     for(let i=0;i<pcm.length;i++){
      roomSeed=(roomSeed*1664525+1013904223)>>>0;
      const seconds=i/sr,white=roomSeed/4294967296*2-1;
      const damp=Math.min(.94,.45+seconds*.22);
      lp=lp*damp+white*(1-damp);
      const early=seconds<.08?Math.sin(seconds/.08*Math.PI)*.35:0;
      pcm[i]=(lp+early)*Math.exp(-seconds*2.1)*(seconds<.03?seconds/.03:1)*.46;
     }
    }
    reverb.buffer=impulse;space.gain.value=.34;
    filter.connect(reverb);reverb.connect(space);space.connect(this.master);

    const delay=this.ctx.createDelay(1),feedback=this.ctx.createGain(),wet=this.ctx.createGain();
    delay.delayTime.value=.36;feedback.gain.value=.20;wet.gain.value=.06;
    filter.connect(delay);delay.connect(feedback);feedback.connect(delay);delay.connect(wet);wet.connect(this.master);

    this.effects.connect(this.master);this.master.connect(compressor);compressor.connect(this.ctx.destination);
    this.noise=this.ctx.createBuffer(1,this.ctx.sampleRate,this.ctx.sampleRate);
    const data=this.noise.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
    this.applyVolumes();
   }
   this.prepareSongs();
   if(this.running)this.syncSongs(true);
   await this.ctx.resume();
   if(this.running&&!this.timer)this.run(true);
  }catch{}
 }

 prepareSongs(){
  if(this.songs || typeof Audio==='undefined')return;
  this.songs=['Where_the_Map_Ends','Against_the_Rising_Tide','Gate_of_the_Celestial_Peak'].map(file=>{
   const media=new Audio(new URL('./'+file+'.mp3',import.meta.url).href);
   media.preload='none';
   media.loop=true;
   const gain=this.ctx.createGain();
   gain.gain.value=0;
   this.ctx.createMediaElementSource(media).connect(gain);
   gain.connect(this.master);
   const song={media,gain,title:file.replaceAll('_',' '),request:0,pending:false,retryAt:0,failures:0};
   const refresh=()=>this.mixSongs();
   for(const event of ['playing','canplay','waiting','stalled','pause'])media.addEventListener(event,refresh);
   media.addEventListener('error',()=>{song.pending=false;song.playing=false;song.request++;song.retryAt=Date.now()+Math.min(30000,1000*2**Math.min(song.failures++,5));refresh();});
   return song;
  });
  this.syncSongs();
 }

 syncSongs(userGesture=false){
  if(!this.songs)return;
  const active=this.running&&this.enabled,now=Date.now();
  for(const song of this.songs){
   const selected=active && (song===this.songs[2])===(this.level===LEVELS.length);
   if(!selected){
    if(song.active===false && song.volume===0 && !song.pending && song.media.paused)continue;
    song.active=false;
    if(song.pending||!song.media.paused){song.request++;song.pending=false;song.media.pause();}
    song.playing=false;
    song.gain.gain.cancelScheduledValues(this.ctx.currentTime);
    song.gain.gain.setValueAtTime(0,this.ctx.currentTime);
    song.volume=0;
    continue;
   }
   song.active=true;
   if(song.pending||(!song.media.paused&&!song.media.error)||(!userGesture&&now<song.retryAt))continue;
   if(song.media.error){song.media.load();if(song.media.error)continue;}
   const request=++song.request;
   song.pending=true;
   const failed=()=>{
    if(request!==song.request)return;
    song.pending=false;song.playing=false;
    song.retryAt=Date.now()+Math.min(30000,1000*2**Math.min(song.failures++,5));
    this.mixSongs();
   };
   try{Promise.resolve(song.media.play()).then(()=>{
    if(request!==song.request)return;
    song.pending=false;song.playing=true;song.failures=0;song.retryAt=0;
    if(!song.active||!this.running||!this.enabled){song.media.pause();song.playing=false;}
    this.mixSongs();
   },failed);}catch{failed();}
  }
  this.mixSongs();
 }

 mixSongs(){
  if(!this.songs)return false;
  const t=this.ctx.currentTime;
  if(this.combat)this.battleUntil=t+1.6;
  const ready=s=>s.active&&!s.media.paused&&!s.media.error&&s.media.readyState>=2;
  const preferred=this.songs[this.level===LEVELS.length ? 2 : Number(t<this.battleUntil)];
  const current=this.running&&this.enabled?
   (ready(preferred)?preferred:this.songs.find(ready)):null;
  for(const song of this.songs){
   const volume=song===current ? .42*this.musicVolume*(this.speaking?.19:this.conversation?.46:1) : 0;
   if(song.volume!==volume){
    song.gain.gain.setTargetAtTime(volume,t,(this.speaking || !this.musicVolume) ? .035 : .26);
    song.volume=volume;
   }
  }
  if(current&&!this.currentSong)this.stopNotes();
  this.currentSong=current;
  const label=globalThis.document?.getElementById('trackName');
  const title='♪ '+(current?.title||TRACKS[this.level].name);
  if(label&&this.running&&label.textContent!==title)label.textContent=title;
  return !!current;
 }

 applyVolumes(){
  this.mixSongs();
  if(this.music)this.music.gain.setTargetAtTime(this.running?this.musicVolume*(this.speaking?.18:this.conversation?.44:1):0,this.ctx.currentTime,this.speaking?.04:.42);
  if(this.effects)this.effects.gain.setTargetAtTime(this.effectsVolume*(this.speaking?.44:1),this.ctx.currentTime,this.speaking?.04:.22);
 }

 setVolume(kind,value){
  const key=kind+'Volume';if(!['musicVolume','effectsVolume','voiceVolume'].includes(key))return;
  this[key]=Math.max(0,Math.min(1,Number(value)||0));
  if(kind==='voice')this.voice.volume=this.voiceVolume;
  this.applyVolumes();
  try{localStorage.setItem('voxel-audio',JSON.stringify({musicVolume:this.musicVolume,effectsVolume:this.effectsVolume,voiceVolume:this.voiceVolume}));}catch{}
 }

 tone(f,d=.15,vol=.25,type='sine',delay=0,bus='effects'){
  if(!this.ctx||!this.enabled)return;
  const t=this.ctx.currentTime+delay,o=this.ctx.createOscillator(),g=this.ctx.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.018);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g);g.connect(bus==='music'?this.music:this.effects);
  o._music=bus==='music';this.nodes.add(o);
  o.onended=()=>{this.nodes.delete(o);o.disconnect();g.disconnect();};
  o.start(t);o.stop(t+d+.03);
 }

 // Warm Orchestral Timpani / Chinese Palace Drum (堂鼓) & Soft Brushed Percussion
 percussion(kind,t,vol){
  if(!this.ctx||!this.enabled)return;
  if(kind==='kick'){
   const track=TRACKS[this.level],baseHz=Math.max(58,Math.min(92,440*2**((track.root-12-69)/12)));
   for(const [mult,amp,dec] of [[1.0,vol,.52],[1.48,vol*.36,.24]]){
    const o=this.ctx.createOscillator(),g=this.ctx.createGain();
    o.type='sine';
    o.frequency.setValueAtTime(baseHz*mult*1.12,t);
    o.frequency.exponentialRampToValueAtTime(baseHz*mult,t+.09);
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(amp,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dec);
    o.connect(g);g.connect(this.music);o._music=true;this.nodes.add(o);
    o.onended=()=>{this.nodes.delete(o);o.disconnect();g.disconnect();};
    o.start(t);o.stop(t+dec+.03);
   }
   if(this.noise){
    const s=this.ctx.createBufferSource(),f=this.ctx.createBiquadFilter(),g=this.ctx.createGain();
    s.buffer=this.noise;f.type='lowpass';f.frequency.value=420;
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol*.45,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+.075);
    s.connect(f);f.connect(g);g.connect(this.music);s._music=true;this.nodes.add(s);
    s.onended=()=>{this.nodes.delete(s);s.disconnect();f.disconnect();g.disconnect();};
    s.start(t);s.stop(t+.09);
   }
  }else if(this.noise){
   const o=this.ctx.createBufferSource(),f=this.ctx.createBiquadFilter(),g=this.ctx.createGain();
   o.buffer=this.noise;f.type='bandpass';f.frequency.value=kind==='hat'?3200:980;f.Q.value=kind==='hat'?1.2:2.4;
   const dec=kind==='hat'?.07:.11;
   g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol*.75,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dec);
   o.connect(f);f.connect(g);g.connect(this.music);o._music=true;this.nodes.add(o);
   o.onended=()=>{this.nodes.delete(o);o.disconnect();f.disconnect();g.disconnect();};
   o.start(t);o.stop(t+dec+.03);
  }
 }

 effect(kind){
  const scores={pickup:[659,880,1318],key:[523,659,1047],hit:[140,85],heavy:[100,65,45],block:[1600,950],swing:[210,100],hurt:[130,90,65],switch:[330,440],win:[523,659,784,1047]};
  (scores[kind]||[440]).forEach((f,i)=>this.tone(f,kind==='win'?.65:.2,.35,kind==='block'?'triangle':'sine',i*.075));
 }

 run(active){
  if(active&&this.timer&&this.enabled){this.syncSongs();this.applyVolumes();return;}
  this.running=active;this.syncSongs();
  if(this.timer){clearInterval(this.timer);this.timer=null;}
  if(!active||!this.enabled){this.voice.stop();this.speaking=false;this.stopNotes(!this.enabled);this.applyVolumes();return;}
  this.applyVolumes();if(!this.ctx)return;
  this.nextNote=this.ctx.currentTime+.05;this.tick();
  this.timer=setInterval(()=>this.tick(),60);
 }

 stopNotes(all=false){
  for(const n of Array.from(this.nodes))if(all||n._music){try{n.stop();}catch{}this.nodes.delete(n);}
 }

 tick(){
  if(!this.running||!this.ctx||this.ctx.state!=='running')return;
  this.syncSongs();if(this.currentSong)return;
  const track=TRACKS[this.level],duration=60/track.tempo/2;
  this.nextNote??=this.ctx.currentTime+.03;
  if(this.nextNote<this.ctx.currentTime-.3)this.nextNote=this.ctx.currentTime+.03;
  while(this.nextNote<this.ctx.currentTime+.18){this.schedule(track,this.step++,this.nextNote,duration);this.nextNote+=duration;}
 }

 setMood(mood){this.mood={...this.mood,...mood};}

 // Expressive, breathing cinematic game orchestration (Zelda / Hollow Knight / Ori / Genshin Liyue style)
 schedule(track,step,t,d){
  const bar=Math.floor(step/8),beat=step%8,phrase=bar%16,section=Math.floor(phrase/4),cadence=phrase===15;
  const chord=cadence?0:track.progression[bar%4];
  const isPent=track.scale[5]===12,octDeg=isPent?5:7;
  const hz=n=>440*2**((n-69)/12),note=degree=>hz(scaleNote(track,degree));
  const region=LEVELS[this.level]?.biome||'palace';
  const isPalace=region==='palace';

  const target=this.mood.danger||this.combat?.95:this.mood.summit?.78:.22+this.mood.progress*.28;
  this.energy+=(target-this.energy)*.07;
  const e=this.energy;
  const breath=section===3?.72:section===2?1.06:.90;
  const vel=Math.min(.21,(.075+e*.078)*breath);
  const human=((step*37)%11)*.0018;

  if(this.conversation){
   if(beat===0){
    this.chamber.play('cello',note(chord-octDeg),t+.02,d*7.5,.085,-.22);
    this.chamber.play('piano',note(chord),t+.04,d*5.5,.088,-.12);
   }
   if(beat===4)this.chamber.play('piano',note(chord+track.voicing[1]),t+.03,d*3.4,.068,.18);
   return;
  }

  // 1. Warm Resonant Cello Foundation & Harmonic Swell on bar downbeats
  if(beat===0){
   this.chamber.play('cello',note(chord-octDeg),t+.015,d*7.4,Math.min(.20,.105+e*.055),-.28);
   const chordInst=track.accomp;
   const tones=section===3?[0,2]:track.voicing;
   tones.forEach((iv,idx)=>{
    this.chamber.play(chordInst,note(chord+iv),t+idx*.042+human,d*(5.6-idx*.4),Math.min(.16,vel*(idx===0?.82:.62)),-.26+idx*.18);
   });
   if(section===1||section===2||this.mood.summit||e>.55){
    this.chamber.play('violin',note(chord+octDeg+track.voicing[1]),t+.08,d*7.2,Math.min(.15,.058+e*.048),.32);
   }
   if((isPalace&&bar%2===0)||(['snow','night'].includes(region)&&bar%4===0)){
    this.chamber.play('bell',note(chord+octDeg*2),t+.03,d*5.2,.068,.24);
   }
  }

  // 2. Lyrical 32-Step Singing Game Melody (with real rests & sustained phrasing!)
  const mIdx=step%track.melody.length;
  const deg=track.melody[mIdx];
  if(deg!==null&&deg!==undefined&&!(section===3&&beat>=6)){
   let hold=1;
   while(hold<6&&track.melody[(mIdx+hold)%track.melody.length]===null)hold++;
   const leadInst=section===0&&isPalace?'flute':section===2&&track.boss?'horn':track.lead;
   const leadOct=leadInst==='horn'?0:octDeg;
   const leadVel=Math.min(.20,vel*(beat===0||beat===4?1.18:.98)*(leadInst==='flute'?1.05:1.0));
   this.chamber.play(leadInst,note(deg+leadOct),t+human,d*Math.min(5.2,hold*.92+.35),leadVel,leadInst==='flute'?.12:-.10);
   if((section===2||this.mood.summit)&&hold>=2&&leadInst!=='violin'){
    this.chamber.play('violin',note(deg+octDeg),t+.055,d*Math.min(4.8,hold*.95),Math.min(.14,leadVel*.62),-.30);
   }
  }

  // 3. Delicate Harp / Guzheng Flowing Accompaniment
  if(isPalace&&(beat===2||beat===5||beat===6)&&section!==3){
   const gDeg=chord+[2,4,5,7][((bar+beat)%4)]+(beat===6?octDeg:0);
   this.chamber.play('harp',note(gDeg),t+human,d*2.4,Math.min(.13,vel*.72),beat===2?-.36:.38);
  }else if(!isPalace&&(beat===3||beat===6)&&section!==3){
   const aDeg=chord+track.voicing[(bar+beat)%track.voicing.length]+octDeg;
   this.chamber.play(track.accomp,note(aDeg),t+human+.015,d*2.1,Math.min(.12,vel*.62),.26);
  }

  // 4. Forbidden City Guzheng Glissando Flourish at 4-bar phrase turnarounds!
  if(isPalace&&phrase%4===3&&beat===6){
   for(let g=0;g<4;g++){
    this.chamber.play('harp',note(chord+octDeg+g),t+g*.065,d*2.2,.072,-.25+g*.18);
   }
  }

  // 5. Dynamic Combat & Boss Intensification
  if(e>.52){
   if(beat%2===0){
    const ost=chord-octDeg+(beat===6?track.voicing[1]:0);
    this.chamber.play('cello',note(ost),t,d*1.15,Math.min(.17,.082+e*.062),-.20);
   }
   if(beat===0||beat===4)this.percussion('kick',t,.10+e*.085);
   if(beat===4&&(section===2||e>.65))this.percussion('snare',t,.035+e*.035);
   if(e>.68&&beat%2===1)this.percussion('hat',t,.020+e*.018);
   if(beat===4&&bar%2===0){
    this.chamber.play('horn',note(chord+track.voicing[2]),t+.03,d*3.4,Math.min(.16,.078+e*.055),.22);
   }
  }else if(isPalace&&beat===0&&bar%2===0){
   this.percussion('kick',t,.065);
  }
 }

 // Lush 10-note acoustic victory fanfare
 resolve(){
  if(!this.ctx||!this.enabled||!this.chamber)return;
  const track=TRACKS[this.level],t=this.ctx.currentTime;
  const isPent=track.scale[5]===12,oct=isPent?5:7;
  const flourish=isPent?[0,1,2,4,5,7]:[0,2,4,6,7,9];
  flourish.forEach((n,i)=>this.chamber.play('harp',440*2**((scaleNote(track,n)-69)/12),t+i*.11,2.2,.13,-.22+i*.08,{bus:this.effects,music:false}));
  const triad=isPent?[0,2,5]:[0,4,7];
  for(const n of triad)this.chamber.play('violin',440*2**((scaleNote(track,n+oct)-69)/12),t+.36,2.8,.085,.22,{bus:this.effects,music:false});
  this.chamber.play('bell',440*2**((scaleNote(track,oct*2)-69)/12),t+.66,2.6,.11,0,{bus:this.effects,music:false});
 }

 setLevel(level){
  if(!TRACKS[level])throw new RangeError('Unknown music track');
  this.stopNotes();this.level=level;this.combat=false;this.battleUntil=0;
  if(this.ctx&&this.master){this.prepareSongs();this.syncSongs();}
  this.step=0;this.energy=.2;this.mood={danger:false,progress:0,summit:false};
  if(this.ctx)this.nextNote=this.ctx.currentTime+.04;
 }

 speak(text,options={}){
  this.voice.enabled=this.enabled&&this.voiceEnabled;
  this.voice.volume=this.voiceVolume;
  this.spoken=text;
  return this.voice.speak(text,options);
 }

 stopVoice(){this.voice.stop();}
 toggle(){this.enabled=!this.enabled;if(this.master)this.master.gain.value=this.enabled?.9:0;if(this.enabled){this.running=true;this.unlock();}else this.run(false);return this.enabled;}
}

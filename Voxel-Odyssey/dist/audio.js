import {LEVELS} from './levels.js';
import {TRACKS,scaleNote} from './music.js';
import {VoiceDirector} from './voice.js';
import {ChamberInstruments} from './instruments.js';
export class AdventureAudio {
 constructor(){this.ctx=null;this.enabled=true;this.voiceEnabled=true;this.running=false;this.level=0;this.step=0;this.timer=null;this.spoken='';this.speaking=false;this.combat=false;this.mood={danger:false,progress:0,summit:false};this.energy=.2;this.musicVolume=.85;this.effectsVolume=.9;this.voiceVolume=1;this.nodes=new Set();this.voice=new VoiceDirector({onState:state=>{this.speaking=state.active;this.applyVolumes();this.onVoiceState?.(state);}});try{const v=JSON.parse(localStorage.getItem('voxel-audio')||'null');if(v)for(const k of ['musicVolume','effectsVolume','voiceVolume'])if(Number.isFinite(v[k]))this[k]=Math.max(0,Math.min(1,v[k]));}catch{}}
 async unlock(){if(!this.enabled)return;const C=globalThis.AudioContext||globalThis.webkitAudioContext;if(!C)return;try{if(!this.ctx){this.ctx=new C();this.master=this.ctx.createGain();this.master.gain.value=.9;this.music=this.ctx.createGain();this.effects=this.ctx.createGain();this.chamber=new ChamberInstruments(this.ctx,this.music,this.nodes);const compressor=this.ctx.createDynamicsCompressor();Object.assign(compressor.threshold,{value:-12});compressor.knee.value=16;compressor.ratio.value=4;compressor.attack.value=.005;compressor.release.value=.2;const filter=this.ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=5800;this.music.connect(filter);filter.connect(this.master);const reverb=this.ctx.createConvolver(),space=this.ctx.createGain(),sr=this.ctx.sampleRate,impulse=this.ctx.createBuffer(2,Math.floor(sr*2.4),sr);let roomSeed=724;for(let ch=0;ch<2;ch++){const pcm=impulse.getChannelData(ch);for(let i=0;i<pcm.length;i++){roomSeed=(roomSeed*1664525+1013904223)>>>0;const seconds=i/sr;pcm[i]=(roomSeed/4294967296*2-1)*Math.exp(-seconds*3.4)*(seconds<.025?seconds/.025:1)*.32;}}reverb.buffer=impulse;space.gain.value=.22;filter.connect(reverb);reverb.connect(space);space.connect(this.master);const delay=this.ctx.createDelay(1),feedback=this.ctx.createGain(),wet=this.ctx.createGain();delay.delayTime.value=.27;feedback.gain.value=.22;wet.gain.value=.07;filter.connect(delay);delay.connect(feedback);feedback.connect(delay);delay.connect(wet);wet.connect(this.master);this.effects.connect(this.master);this.master.connect(compressor);compressor.connect(this.ctx.destination);this.noise=this.ctx.createBuffer(1,this.ctx.sampleRate,this.ctx.sampleRate);const data=this.noise.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;this.applyVolumes();}this.prepareSongs();if(this.running)this.syncSongs(true);await this.ctx.resume();if(this.running&&!this.timer)this.run(true);}catch{}}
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
 applyVolumes(){this.mixSongs();if(this.music)this.music.gain.setTargetAtTime(this.running?this.musicVolume*(this.speaking?.19:this.conversation?.46:1):0,this.ctx.currentTime,this.speaking?.035:.38);if(this.effects)this.effects.gain.setTargetAtTime(this.effectsVolume*(this.speaking?.44:1),this.ctx.currentTime,this.speaking?.035:.21);}
 setVolume(kind,value){const key=kind+'Volume';if(!['musicVolume','effectsVolume','voiceVolume'].includes(key))return;this[key]=Math.max(0,Math.min(1,Number(value)||0));if(kind==='voice')this.voice.volume=this.voiceVolume;this.applyVolumes();try{localStorage.setItem('voxel-audio',JSON.stringify({musicVolume:this.musicVolume,effectsVolume:this.effectsVolume,voiceVolume:this.voiceVolume}));}catch{}}
 tone(f,d=.15,vol=.25,type='sine',delay=0,bus='effects'){if(!this.ctx||!this.enabled)return;const t=this.ctx.currentTime+delay,o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(bus==='music'?this.music:this.effects);o._music=bus==='music';this.nodes.add(o);o.onended=()=>{this.nodes.delete(o);o.disconnect();g.disconnect();};o.start(t);o.stop(t+d+.03);}
 percussion(kind,t,vol){if(!this.ctx||!this.enabled)return;if(kind==='kick'){const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+.2);o.connect(g);g.connect(this.music);o._music=true;this.nodes.add(o);o.onended=()=>{this.nodes.delete(o);o.disconnect();g.disconnect();};o.start(t);o.stop(t+.22);}else{const o=this.ctx.createBufferSource(),f=this.ctx.createBiquadFilter(),g=this.ctx.createGain();o.buffer=this.noise;f.type=kind==='hat'?'highpass':'bandpass';f.frequency.value=kind==='hat'?6500:1800;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+(kind==='hat'?.06:.15));o.connect(f);f.connect(g);g.connect(this.music);o._music=true;this.nodes.add(o);o.onended=()=>{this.nodes.delete(o);o.disconnect();f.disconnect();g.disconnect();};o.start(t);o.stop(t+.18);}}
 effect(kind){const scores={pickup:[659,880,1318],key:[523,659,1047],hit:[140,85],heavy:[100,65,45],block:[1600,950],swing:[210,100],hurt:[130,90,65],switch:[330,440],win:[523,659,784,1047]};(scores[kind]||[440]).forEach((f,i)=>this.tone(f,kind==='win'?.65:.2,.35,kind==='block'?'triangle':'sine',i*.075));}
 run(active){if(active&&this.timer&&this.enabled){this.syncSongs();this.applyVolumes();return;}this.running=active;this.syncSongs();if(this.timer){clearInterval(this.timer);this.timer=null;}if(!active||!this.enabled){this.voice.stop();this.speaking=false;this.stopNotes(!this.enabled);this.applyVolumes();return;}this.applyVolumes();if(!this.ctx)return;this.nextNote=this.ctx.currentTime+.05;this.tick();this.timer=setInterval(()=>this.tick(),60);}
 stopNotes(all=false){for(const n of Array.from(this.nodes))if(all||n._music){try{n.stop();}catch{}this.nodes.delete(n);}}
 tick(){if(!this.running||!this.ctx||this.ctx.state!=='running')return;this.syncSongs();if(this.currentSong)return;const track=TRACKS[this.level],duration=60/track.tempo/2;this.nextNote??=this.ctx.currentTime+.03;if(this.nextNote<this.ctx.currentTime-.3)this.nextNote=this.ctx.currentTime+.03;while(this.nextNote<this.ctx.currentTime+.18){this.schedule(track,this.step++,this.nextNote,duration);this.nextNote+=duration;}}
 setMood(mood){this.mood={...this.mood,...mood};}
 schedule(track,step,t,d){const bar=Math.floor(step/8),beat=step%8,phrase=bar%16,section=Math.floor(phrase/4),cadence=phrase===15,chord=cadence?0:track.progression[bar%4],hz=n=>440*2**((n-69)/12),note=degree=>hz(scaleNote(track,degree));
 const target=this.mood.danger||this.combat?.95:this.mood.summit?.78:.23+this.mood.progress*.3;this.energy+=(target-this.energy)*.07;const e=this.energy,breath=section===3?.76:section===2?1.08:.92,velocity=breath*(.75+e*.35),accent=beat===0?1.12:beat===4?1.04:.88;
 const region=LEVELS[this.level]?.biome||'palace';
 if(this.conversation){
  if(!beat){this.chamber.play('piano',note(chord),t,d*6,.115,-.16);this.chamber.play('cello',note(chord-7),t,d*7,.075,.15);}
  if(beat===4)this.chamber.play('piano',note(chord+4),t,d*3,.085,.22);
  return;
 }
 const airy=['snow','night','coast'].includes(region),dark=['volcanic','desert'].includes(region);
 if(e<.65&&airy&&[1,5,7].includes(beat)&&phrase%2===0)this.chamber.play('piano',note(chord+14+(beat===5?4:beat===7?2:0)),t+.035,d*1.8,.068,beat===5?-.48:.48);
 if(dark&&[0,3,6].includes(beat))this.chamber.play('cello',note(chord-7+(beat===3?4:0)),t,d*1.2,.099,.34);
 if((region==='forest'||region==='marsh')&&phrase%4===3&&beat===3)this.chamber.play('violin',note(chord+9),t,d*4.3,.092,-.47);
 if(this.mood.summit&&beat%2===1)this.chamber.play('piano',note([7,9,11,14][beat>>1]),t,d*2,.093,.42);
 // Sixteen-bar arc: intimate opening, answer, full theme, then a breathing cadence.
 if(beat===0){for(const [i,degree] of [chord-7,chord,chord+2,chord+4].entries())this.chamber.play('piano',note(degree),t+i*.026,d*6,.075*velocity,i===0?-.32:-.18);this.chamber.play('cello',note(chord-7),t+.04,d*7.25,.095*velocity,-.28);}
 const motif=track.melody[(Math.floor(step/2)+(section===1?4:0))%16]+7;
 if(beat%2===0&&!(section===3&&beat===6))this.chamber.play('piano',note(cadence&&beat>=4?7:motif),t+.008,d*(beat===6?1.8:1.4),.135*velocity*accent,-.12);
 if((section===1||section===2||this.mood.summit)&&beat%4===0){const melody=cadence?chord+7:track.melody[(Math.floor(step/2)+2)%16]+7;this.chamber.play('violin',note(melody),t+.035,d*3.7,.15*velocity,.26);}
 else if(beat===0)this.chamber.play('violin',note(chord+4),t+.07,d*6.5,.078*velocity,.26);
 if(section===2&&beat===4)this.chamber.play('violin',note(chord+2),t+.065,d*3.5,.06*velocity,-.08);
 if((section!==3&&beat%2===1)||(e>.65&&beat%2===0))this.chamber.play('piano',note(chord+track.arpeggioPattern[beat]+7),t+.019,d*.8,.052*velocity*(beat===7?.7:1),.12);
 // Pulse grows gradually rather than switching the arrangement at the combat boundary.
 if((beat===0&&(!airy||e>.5))||(e>.55&&beat===4))this.percussion('kick',t,.095+e*.09);if(beat===4&&(section===2||e>.55))this.percussion('snare',t,.02+e*.027);if(e>.5&&beat%2===1)this.percussion('hat',t,.012+e*.012);
 if(e>.7&&beat%2===0)this.chamber.play('cello',note(chord-7+(beat===6?4:0)),t,d*.75,.08,-.18);
 }
 resolve(){if(!this.ctx||!this.enabled||!this.chamber)return;const track=TRACKS[this.level],t=this.ctx.currentTime;[0,2,4,7,9,11,14].forEach((n,i)=>this.chamber.play('piano',440*2**((scaleNote(track,n)-69)/12),t+i*.12,1.5,.14,-.15+i*.04,{bus:this.effects,music:false}));for(const n of [0,4,7])this.chamber.play('violin',440*2**((scaleNote(track,n+7)-69)/12),t+.3,2.5,.07,.2,{bus:this.effects,music:false});}
 setLevel(level){if(!TRACKS[level])throw new RangeError('Unknown music track');this.stopNotes();this.level=level;this.combat=false;this.battleUntil=0;if(this.ctx&&this.master){this.prepareSongs();this.syncSongs();}this.step=0;this.energy=.2;this.mood={danger:false,progress:0,summit:false};if(this.ctx)this.nextNote=this.ctx.currentTime+.04;}
 speak(text,options={}){this.voice.enabled=this.enabled&&this.voiceEnabled;this.voice.volume=this.voiceVolume;this.spoken=text;return this.voice.speak(text,options);}
 stopVoice(){this.voice.stop();}
 toggle(){this.enabled=!this.enabled;if(this.master)this.master.gain.value=this.enabled?.9:0;if(this.enabled){this.running=true;this.unlock();}else this.run(false);return this.enabled;}
}


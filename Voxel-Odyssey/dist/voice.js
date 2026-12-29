import {english,briefing} from './language.js';
const styles={narrator:{rate:.92,pitch:.96,pause:230,priority:4},guide:{rate:.94,pitch:.95,pause:205,priority:4},cue:{rate:1.03,pitch:1.04,pause:110,priority:1},combat:{rate:1.07,pitch:.98,pause:80,priority:3},preview:{rate:.96,pitch:1,pause:170,priority:5}};
export function rankVoice(v){let score=/^zh[-_]CN$/i.test(v.lang)?100:/^zh[-_](TW|HK)$/i.test(v.lang)?40:/^zh/i.test(v.lang)?55:-1000;const n=v.name||'';if(/Cantonese|粤语|Yue|Hong Kong/i.test(n))score-=80;if(/Mandarin|普通话|中文/i.test(n))score+=20;if(/Natural|Neural|Online|自然/i.test(n))score+=25;if(/Xiaoxiao|晓晓|Xiaoyi|晓伊|Yunxi|云希|Tingting|婷婷|Google.*普通话/i.test(n))score+=15;if(v.default)score+=2;return score;}
export function speechText(text){return String(text).replace(/\b(?:LB|L1|Q)\b/g,'药水键').replace(/\b(?:RT|R2)\b/g,'攻击键').replace(/\b(?:LT|L2)\b/g,'举盾键').replace(/\b(?:Shift|B)\b/g,'闪避键').replace(/\b(?:J|H|K)\b/g,'对应按键').replace(/\s*\/\s*/g,'或').replace(/[✓◈✦]/g,'').replace(/\s+/g,' ').trim();}
export class VoiceDirector{
 constructor({synth=globalThis.speechSynthesis,Utterance=globalThis.SpeechSynthesisUtterance,onState=()=>{},now=()=>Date.now()}={}){this.en=true;try{this.en=localStorage.getItem('valley-lang')!=='zh'}catch{}this.synth=synth;this.Utterance=Utterance;this.onState=onState;this.now=now;this.queue=[];this.current=null;this.generation=0;this.recent=new Map();this.enabled=true;this.volume=1;this.speed=1;this.choice='auto';this.timer=null;this.watchdog=null;this.voices=[];try{const saved=JSON.parse(localStorage.getItem(this.en?'voxel-voice-en':'voxel-voice')||'null');if(saved){this.speed=Math.max(.8,Math.min(1.2,Number(saved.speed)||1));this.choice=saved.choice||'auto';}}catch{}this.refresh();this.synth?.addEventListener?.('voiceschanged',()=>this.refresh());}
 tr(text){return this.en?english(text):text;}
 briefing(s,tip){return briefing(s,tip);}
 switchLanguage(){
  this.stop();this.recent.clear();this.save();this.en=!this.en;this.choice='auto';this.speed=1;
  try{localStorage.setItem('valley-lang',this.en?'en':'zh');const prefs=JSON.parse(localStorage.getItem(this.en?'voxel-voice-en':'voxel-voice')||'{}');this.choice=prefs.choice||'auto';this.speed=prefs.speed||1;}catch{}
  this.refresh();
 }
 refresh(){this.voices=(this.synth?.getVoices?.()||[]).filter(v=>(this.en?/^en/i:/^zh/i).test(v.lang)).sort((a,b)=>this.en?Number(/^en-US/i.test(b.lang))-Number(/^en-US/i.test(a.lang)):rankVoice(b)-rankVoice(a));this.onState({active:!!this.current,voices:this.voices,available:!!this.synth&&!!this.Utterance});}
 setChoice(value){this.choice=value;this.save();}
 setSpeed(value){this.speed=Math.max(.8,Math.min(1.2,Number(value)||1));this.save();}
 save(){try{localStorage.setItem(this.en?'voxel-voice-en':'voxel-voice',JSON.stringify({choice:this.choice,speed:this.speed}));}catch{}}
 voice(kind){const selected=this.voices.find(v=>(v.voiceURI||v.name)===this.choice);if(selected)return selected;if(this.en)return (kind==='guide'&&this.voices.find(v=>/Daniel|David|Guy|Alex|Ryan|James/i.test(v.name)))||this.voices[0];if(kind==='guide'){const male=this.voices.find(v=>/^zh[-_]CN$/i.test(v.lang)&&/Yunxi|Yunyang|云希|云扬|\bMale\b|男性|Yunjian|云健|Yunfeng|云枫/i.test(v.name));if(male)return male;}return this.voices[0];}
 speak(text,{kind='cue',key=text,force=false}={}){if(!this.enabled||this.volume<=0||!this.synth||!this.Utterance)return false;const clean=this.en?english(text).trim():speechText(text);if(!clean)return false;const style=styles[kind]||styles.cue,t=this.now(),tag=kind+':'+key;if(!force&&t-(this.recent.get(tag)??-Infinity)<6000)return false;this.recent.set(tag,t);if(this.recent.size>80)this.recent.delete(this.recent.keys().next().value);
 const job={text:clean,kind,style,priority:style.priority,parts:clean.match(/[^。！？!?；;.]+[。！？!?；;.]?/g)||[clean],index:0};
 if(this.current&&(force||job.priority>this.current.priority)){this.stop();this.queue=[job];}
 else if(this.current){if(job.priority<this.current.priority&&job.priority<=1)return false;this.queue=this.queue.filter(j=>j.kind!==kind);this.queue.push(job);this.queue=this.queue.slice(-3);return true;}
 else this.queue=[job];this.next();return true;}
 next(){if(!this.enabled||!this.queue.length){this.current=null;this.onState({active:false});return;}this.current=this.queue.shift();this.onState({active:true});this.part();}
 part(){const job=this.current;if(!job)return;const generation=this.generation;const text=job.parts[job.index++];if(!text){this.next();return;}const u=new this.Utterance(text);u.lang=this.en?'en-US':'zh-CN';u.rate=Math.max(.65,Math.min(1.35,job.style.rate*this.speed));u.pitch=job.style.pitch;u.volume=this.volume;const v=this.voice(job.kind);if(v){u.voice=v;u.lang=v.lang};this.utterance=u;
 const finish=(error=false)=>{if(generation!==this.generation||this.utterance!==u)return;this.utterance=null;clearTimeout(this.watchdog);if(error){this.onState({active:false,error:true});this.current=null;this.queue=[];return;}this.timer=setTimeout(()=>this.part(),job.style.pause*(/[！？]$/.test(text)?1.35:1));};u.onend=()=>finish();u.onerror=()=>finish(true);
 try{this.synth.resume?.();this.synth.speak(u);this.watchdog=setTimeout(()=>{if(this.utterance===u){this.stop();this.onState({active:false,error:true});}},Math.min(45000,text.length*400+5000));}catch{finish(true);}}
 stop(){this.generation++;clearTimeout(this.timer);clearTimeout(this.watchdog);this.timer=null;this.watchdog=null;this.current=null;this.utterance=null;this.queue=[];try{this.synth?.cancel();}catch{}this.onState({active:false});}
}


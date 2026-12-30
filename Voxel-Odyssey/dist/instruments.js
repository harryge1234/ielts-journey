// Physically-inspired acoustic & orchestral multi-register samples (zero tube-organ buzz!).
// Renders 7 warm acoustic instruments at their true natural registers:
// piano (felt grand, 3 unison strings), harp (Karplus-Strong plucked string / guzheng),
// violin (4-voice lush string section), cello (3-voice deep cello ensemble),
// flute (breathy bamboo dizi / concert flute), horn (velvety French horn), bell (celesta / bronze chime).

export class ChamberInstruments{
 constructor(ctx,bus,nodes){
  this.ctx=ctx;this.bus=bus;this.nodes=nodes;
  this.reference=261.625565;
  this.refs={
   piano:261.625565,   // C4
   harp:391.995436,    // G4
   violin:391.995436,  // G4
   cello:130.812783,   // C3
   flute:523.251131,   // C5
   horn:174.614116,    // F3
   bell:523.251131     // C5
  };
  this.buffers={};
  for(const kind of Object.keys(this.refs))this.buffers[kind]=this.render(kind);
 }

 render(kind){
  const sr=24000,dur=kind==='harp'||kind==='bell'?3.6:4.2,length=Math.floor(sr*dur);
  const buffer=this.ctx.createBuffer(1,length,sr),data=buffer.getChannelData(0),f=this.refs[kind];
  let seed=(kind.charCodeAt(0)*7919+kind.charCodeAt(1)*104729)>>>0;
  const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296*2-1;};

  if(kind==='harp'){
   const period=Math.max(8,Math.round(sr/f));
   const line=new Float32Array(period);
   let lp=0;
   for(let i=0;i<period;i++){
    const win=Math.sin(Math.PI*i/period);
    lp=lp*.52+rnd()*.48;
    line[i]=(lp*.68+Math.sin(2*Math.PI*i/period)*.42)*win;
   }
   let ptr=0,body1=0,body2=0;
   for(let i=0;i<length;i++){
    const next=(ptr+1)%period;
    const out=line[ptr];
    line[ptr]=(out*.52+line[next]*.48)*.9968;
    ptr=next;
    body1=body1*.93+out*.07;
    body2=body2*.78+out*.22;
    const t=i/sr;
    const env=Math.min(1,t/.0045)*Math.exp(-t*.62)*Math.min(1,(dur-t)/.18);
    data[i]=(out*.58+body2*.30+body1*.26)*env;
   }
  }else if(kind==='piano'){
   const detunes=[.9986,1.0,1.0014],phases=[0,.9,2.1];
   let lp=0,hammerLp=0;
   for(let i=0;i<length;i++){
    const t=i/sr;
    let s=0;
    for(let u=0;u<3;u++){
     const fu=f*detunes[u];
     for(let h=1;h<=7;h++){
      const ratio=h*(1+.00018*h*h);
      const w=1/Math.pow(h,1.88);
      const dec=Math.exp(-t*(.92+h*.72));
      s+=Math.sin(2*Math.PI*fu*ratio*t+phases[u]*h)*w*dec;
     }
    }
    hammerLp=hammerLp*.84+rnd()*.16;
    const thump=hammerLp*.16*Math.exp(-t*58);
    const raw=(s*.35+thump)*Math.min(1,t/.008)*Math.min(1,(dur-t)/.22);
    lp=lp*.42+raw*.58;
    data[i]=lp;
   }
  }else if(kind==='violin'||kind==='cello'){
   const isCello=kind==='cello';
   const voices=isCello?[
    {det:.9952,vibR:4.5,vibD:.0026,ph:0.4,w:.34},
    {det:1.0000,vibR:5.1,vibD:.0030,ph:2.3,w:.38},
    {det:1.0048,vibR:4.8,vibD:.0025,ph:4.7,w:.34}
   ]:[
    {det:.9945,vibR:5.0,vibD:.0028,ph:0.2,w:.27},
    {det:.9982,vibR:5.5,vibD:.0032,ph:1.9,w:.28},
    {det:1.0021,vibR:4.9,vibD:.0029,ph:3.6,w:.28},
    {det:1.0058,vibR:5.3,vibD:.0026,ph:5.1,w:.25}
   ];
   const hMax=isCello?10:9;
   const hPh=Array.from({length:voices.length},()=>Array.from({length:hMax+1},()=>rnd()*Math.PI));
   let lp=0,airLp=0,airHp=0;
   for(let i=0;i<length;i++){
    const t=i/sr,vibEnv=1-Math.exp(-t*2.4);
    let s=0;
    for(let v=0;v<voices.length;v++){
     const vc=voices[v];
     const vib=vibEnv*vc.vibD*Math.sin(2*Math.PI*vc.vibR*t+vc.ph);
     const ph=2*Math.PI*f*vc.det*t+vib*f/(2*Math.PI*vc.vibR);
     for(let h=1;h<=hMax;h++){
      const fh=f*h;
      const body=isCello?(.45+Math.exp(-Math.pow((fh-240)/190,2))*.85+Math.exp(-Math.pow((fh-620)/360,2))*.35):(.40+Math.exp(-Math.pow((fh-540)/260,2))*.75+Math.exp(-Math.pow((fh-1400)/520,2))*.30);
      const amp=body/Math.pow(h,isCello?1.82:1.68);
      s+=Math.sin(ph*h+hPh[v][h])*amp*vc.w;
     }
    }
    const n=rnd();
    airLp=airLp*.72+n*.28;
    airHp=airHp*.92+airLp*.08;
    const rosin=(airLp-airHp)*(isCello?.042:.038);
    const env=Math.min(1,t/.28)*Math.min(1,(dur-t)/.26);
    const raw=(s+rosin)*env;
    lp=lp*(isCello?.62:.54)+raw*(isCello?.38:.46);
    data[i]=lp;
   }
  }else if(kind==='flute'){
   let bLp=0,bHp=0,lp=0;
   for(let i=0;i<length;i++){
    const t=i/sr,vib=(1-Math.exp(-t*2.8))*.0042*Math.sin(2*Math.PI*5.2*t);
    const ph=2*Math.PI*f*t+vib*f/(2*Math.PI*5.2);
    const tone=Math.sin(ph)*1.0+Math.sin(ph*2+.4)*.24+Math.sin(ph*3+1.1)*.065+Math.sin(ph*4)*.018;
    const n=rnd();
    bLp=bLp*.65+n*.35;bHp=bHp*.90+bLp*.10;
    const breath=(bLp-bHp)*(.055+.16*Math.exp(-t*22));
    const env=Math.min(1,t/.075)*Math.min(1,(dur-t)/.22);
    const raw=(tone*.76+breath)*env;
    lp=lp*.42+raw*.58;
    data[i]=lp;
   }
  }else if(kind==='horn'){
   let lp=0;
   const hPh=[0,0,.5,1.2,2.1,.8,1.9,2.7,3.1];
   for(let i=0;i<length;i++){
    const t=i/sr,bloom=Math.min(1,t/.22),vib=(1-Math.exp(-t*2.2))*.0022*Math.sin(2*Math.PI*4.7*t);
    const ph=2*Math.PI*f*t+vib*f/(2*Math.PI*4.7);
    let s=0;
    for(let h=1;h<=7;h++){
     const w=(h===1?.82:h===2?1.0:h===3?.68:1/Math.pow(h-1.4,1.95))*(h>2?(.35+.65*bloom):1);
     s+=Math.sin(ph*h+hPh[h])*w;
    }
    const env=Math.min(1,t/.18)*Math.min(1,(dur-t)/.26);
    const raw=s*env;
    lp=lp*.66+raw*.34;
    data[i]=lp;
   }
  }else{
   const partials=[[1.0,1.0,1.05],[2.0,.42,1.65],[2.756,.22,2.4],[4.07,.09,3.5],[5.404,.04,4.8]];
   let lp=0;
   for(let i=0;i<length;i++){
    const t=i/sr;
    let s=0;
    for(const [r,w,d] of partials)s+=Math.sin(2*Math.PI*f*r*t)*w*Math.exp(-t*d);
    const raw=s*Math.min(1,t/.004)*Math.min(1,(dur-t)/.20);
    lp=lp*.28+raw*.72;
    data[i]=lp;
   }
  }

  const sustained=['violin','cello','flute','horn'].includes(kind);
  if(sustained){
   const start=Math.floor(.65*sr),end=Math.floor(3.65*sr),fade=Math.floor(.32*sr);
   for(let i=0;i<fade;i++){
    const mix=i/fade;
    data[end-fade+i]=data[end-fade+i]*(1-mix)+data[start+i]*mix;
   }
  }

  let peak=0;
  for(let i=0;i<length;i++)peak=Math.max(peak,Math.abs(data[i]));
  const scale=.82/Math.max(peak,1e-5);
  for(let i=0;i<length;i++)data[i]*=scale;
  return buffer;
 }

 play(kind,frequency,t,duration,velocity=.15,pan=0,options={}){
  const k=this.buffers[kind]?kind:'piano';
  const source=this.ctx.createBufferSource(),gain=this.ctx.createGain();
  const sustained=['violin','cello','flute','horn'].includes(k);
  const softPad=k==='violin'||k==='cello'||k==='horn';
  source.buffer=this.buffers[k];
  const rate=Math.max(.25,Math.min(4,frequency/(this.refs[k]||this.reference)));
  source.playbackRate.setValueAtTime(rate,t);
  if(sustained){source.loop=true;source.loopStart=.65;source.loopEnd=3.65;}

  const attack=softPad?Math.min(.42,duration*.30):k==='flute'?Math.min(.14,duration*.18):.011;
  const release=softPad?.68:k==='flute'?.36:k==='harp'||k==='bell'?.85:.62;
  gain.gain.setValueAtTime(.0001,t);
  gain.gain.linearRampToValueAtTime(velocity*(softPad?.78:1),t+attack);
  if(sustained){
   gain.gain.linearRampToValueAtTime(velocity,t+Math.max(attack+.02,duration*.58));
   gain.gain.linearRampToValueAtTime(velocity*.72,t+Math.max(attack+.04,duration));
  }else{
   gain.gain.exponentialRampToValueAtTime(Math.max(.0001,velocity*.38),t+Math.max(attack+.02,duration));
  }
  gain.gain.exponentialRampToValueAtTime(.0001,t+duration+release);

  let tail=source;
  if(this.ctx.createBiquadFilter){
   const fNode=this.ctx.createBiquadFilter();
   fNode.type='lowpass';
   const cutoff=k==='cello'?1650:k==='horn'?1900:k==='violin'?3100:k==='flute'?3400:k==='piano'?3200:4600;
   fNode.frequency.setValueAtTime(cutoff*(.72+Math.min(1,velocity*5)*.42),t);
   tail.connect(fNode);tail=fNode;
  }
  tail.connect(gain);

  const panner=this.ctx.createStereoPanner?.();
  if(panner){panner.pan.value=pan;gain.connect(panner);panner.connect(options.bus||this.bus);}
  else gain.connect(options.bus||this.bus);

  source._music=options.music!==false;
  this.nodes.add(source);
  source.onended=()=>{this.nodes.delete(source);source.disconnect();if(tail!==source)tail.disconnect();gain.disconnect();panner?.disconnect();};
  source.start(t);source.stop(t+duration+release+.04);
 }
}

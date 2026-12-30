const KEY='voxel-journey-progress-v1';
import {english} from './language.js';

export function createProgress({levels,savedLevel=0,onSelect,isEnglish=()=>false}){
 const count=levels.length;
 const valid=n=>Number.isInteger(n)&&n>=0&&n<count;
 const checkpoint=valid(savedLevel)?savedLevel:0;
 let data={version:1,highest:checkpoint,cleared:[],palace:false};
 try{const stored=JSON.parse(localStorage.getItem(KEY));if(stored&&stored.version===1){data.highest=valid(stored.highest)?Math.max(checkpoint,stored.highest):checkpoint;data.cleared=[...new Set(Array.isArray(stored.cleared)?stored.cleared.filter(valid):[])];data.palace=stored.palace===true;}else data.cleared=Array.from({length:checkpoint},(_,i)=>i);}catch{}
 if(data.cleared.length)data.highest=Math.max(data.highest,Math.min(count-1,Math.max(...data.cleared)+1));
 let storageOK=true;
 const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(data));storageOK=true;}catch{storageOK=false;}};
 persist();
 const style=document.createElement('style');style.textContent=`
 #intro .card{max-height:92dvh;overflow:auto}
 #journeyEntry{display:block;width:100%;margin:10px 0 0;padding:12px 16px;border:1px solid #adcfae70;border-radius:10px;background:#102e32;color:#e6f4de;font:inherit;cursor:pointer}
 #journeyProgress{box-sizing:border-box;width:min(880px,94vw);max-height:88dvh;padding:0;border:1px solid #afcca96b;border-radius:22px;background:#102c31;color:#eff6df;box-shadow:0 26px 100px #0009;font-family:inherit;z-index:1000}
 #journeyProgress::backdrop{background:#051c24bb;backdrop-filter:blur(7px)}
 #journeyProgress *{box-sizing:border-box}#journeyProgress .jp-shell{padding:28px}#journeyProgress .jp-top{display:flex;justify-content:space-between;gap:20px;align-items:start}#journeyProgress h2{font-size:28px;margin:6px 0 8px}#journeyProgress h3{font-size:16px;margin:23px 0 12px}#journeyProgress p{line-height:1.6;color:#b6cec5;margin:6px 0 12px}#journeyProgress .jp-kicker{color:#d0bd7d;letter-spacing:3px;font-size:11px}#journeyProgress button{font:inherit;cursor:pointer}#journeyProgress .jp-close{flex:none;width:40px;height:40px;border:1px solid #b9cfac66;border-radius:50%;background:transparent;color:inherit;font-size:24px}#journeyProgress .jp-meter{height:6px;background:#041e24;border-radius:8px;overflow:hidden}#journeyProgress .jp-meter span{display:block;height:100%;background:#c6d695}#journeyProgress .jp-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px}#journeyProgress .jp-level{min-height:88px;text-align:left;padding:12px;border:1px solid #a7c19c35;background:#25454a;border-radius:11px;color:#e7f0db;transition:background .15s,transform .15s}#journeyProgress .jp-level:not(:disabled):hover{background:#365d5b;transform:translateY(-2px)}#journeyProgress button:focus-visible,#journeyEntry:focus-visible{outline:3px solid #e2ce85;outline-offset:3px}#journeyProgress .jp-level:disabled{opacity:.42;cursor:not-allowed}#journeyProgress .jp-number{font-size:11px;color:#b9d0ad;display:flex;justify-content:space-between;gap:4px}#journeyProgress .jp-name{display:block;margin-top:9px;font-size:13px}#journeyProgress .jp-achievements{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}#journeyProgress .jp-badge{border:1px solid #b3c3a12b;border-radius:10px;padding:12px;background:#09232a;color:#8fa8a2;font-size:12px;line-height:1.5}#journeyProgress .jp-badge.earned{border-color:#d4bc7866;background:#394937;color:#f2e2a8}#journeyProgress .jp-badge strong{display:block;margin-bottom:4px;font-size:13px}#journeyProgress .jp-palace{display:block;width:100%;margin:12px 0 0;border:1px solid #cbbb7855;border-radius:11px;background:#534630;color:#f3dfae;padding:13px;text-align:left}#journeyProgress .jp-note{font-size:11px;margin:16px 0 0}@media(max-width:600px){#journeyProgress .jp-shell{padding:20px 15px}#journeyProgress .jp-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#journeyProgress .jp-achievements{grid-template-columns:repeat(2,minmax(0,1fr))}#journeyProgress h2{font-size:24px}}
 `;document.head.append(style);
 const entry=document.createElement('button');entry.id='journeyEntry';entry.type='button';
 const intro=document.querySelector('#intro .card');const small=intro?.querySelector('small');if(intro)intro.insertBefore(entry,small||null);
 const dialog=document.createElement('dialog');dialog.id='journeyProgress';dialog.setAttribute('aria-labelledby','journeyTitle');document.body.append(dialog);
 const tr=(zh,en)=>isEnglish()?en:zh;
 function refresh(){
  entry.textContent=tr('旅程档案 · 选关与成就','Journey · Levels & achievements');
  const cleared=data.cleared.length;
  dialog.replaceChildren();const shell=document.createElement('div');shell.className='jp-shell';dialog.append(shell);
  const top=document.createElement('div');top.className='jp-top';shell.append(top);
  const headings=document.createElement('div');top.append(headings);
  const kicker=document.createElement('div');kicker.className='jp-kicker';kicker.textContent='VOXEL ODYSSEY';headings.append(kicker);
  const title=document.createElement('h2');title.id='journeyTitle';title.textContent=tr('你的旅程','Your journey');headings.append(title);
  const close=document.createElement('button');close.type='button';close.className='jp-close';close.textContent='×';close.setAttribute('aria-label',tr('关闭旅程档案','Close journey'));close.onclick=()=>dialog.close();top.append(close);
  const summary=document.createElement('p');summary.textContent=tr(`${cleared} / ${count} 座灯塔已点亮 · 已解锁 ${data.highest+1} 关`,`${cleared} / ${count} beacons restored · ${data.highest+1} levels unlocked`);shell.append(summary);
  const meter=document.createElement('div');meter.className='jp-meter';meter.setAttribute('role','progressbar');meter.setAttribute('aria-label',tr('旅程完成进度','Journey completion'));meter.setAttribute('aria-valuemin','0');meter.setAttribute('aria-valuemax',String(count));meter.setAttribute('aria-valuenow',String(cleared));const fill=document.createElement('span');fill.style.width=`${cleared/count*100}%`;meter.append(fill);shell.append(meter);
  const heading=document.createElement('h3');heading.textContent=tr('选择目的地','Choose a destination');shell.append(heading);
  const grid=document.createElement('div');grid.className='jp-grid';shell.append(grid);
  levels.forEach((level,index)=>{const unlocked=index<=data.highest,done=data.cleared.includes(index);const button=document.createElement('button');button.type='button';button.className='jp-level';button.disabled=!unlocked;const number=document.createElement('span');number.className='jp-number';number.textContent=`${String(index+1).padStart(2,'0')} · ${done?tr('已通关','Cleared'):unlocked?tr('可探索','Explore'):tr('未解锁','Locked')}`;const name=document.createElement('span');name.className='jp-name';name.textContent=isEnglish()?(level.nameEn||english(level.name)||`Level ${index+1}`):level.name;button.append(number,name);button.onclick=()=>{dialog.close();onSelect(index);};grid.append(button);});
  const palace=document.createElement('button');palace.type='button';palace.className='jp-palace';palace.textContent=tr('◇ 特别关卡 · 故宫巡游 →','◇ Special chapter · Palace tour →');palace.onclick=()=>{dialog.close();onSelect(count);};shell.append(palace);
  const badgeHeading=document.createElement('h3');badgeHeading.textContent=tr('旅人成就','Traveler achievements');shell.append(badgeHeading);
  const badges=document.createElement('div');badges.className='jp-achievements';shell.append(badges);
  [[cleared>=1,'✦ 初见曙光','✦ First light','点亮第一座灯塔','Restore one beacon'],[cleared>=5,'◆ 渐入佳境','◆ Finding your stride','点亮 5 座灯塔','Restore five beacons'],[cleared>=10,'◈ 半程星光','◈ Halfway to dawn','点亮 10 座灯塔','Restore ten beacons'],[cleared>=count,'★ 曙光守护者','★ Keeper of dawn','点亮所有灯塔','Restore every beacon'],[[4,9,14,19].filter(i=>i<count).every(i=>data.cleared.includes(i)),'⚔ 统领克星','⚔ Commander conqueror','通关四座统领堡垒','Clear all four commander stages'],[data.palace,'◇ 紫禁城旅人','◇ Palace explorer','完成故宫巡游','Complete the palace tour']].forEach(([earned,zh,en,desc,descEn])=>{const badge=document.createElement('div');badge.className='jp-badge'+(earned?' earned':'');const name=document.createElement('strong');name.textContent=tr(zh,en);badge.append(name,document.createTextNode(`${earned?tr('已获得','Earned'):tr('未获得','Locked')} · ${tr(desc,descEn)}`));badges.append(badge);});
  const note=document.createElement('p');note.className='jp-note';note.textContent=storageOK?tr('进度自动保存在此浏览器。重玩关卡不会重复计算成就。','Progress is saved in this browser. Replays count only once toward achievements.'):tr('浏览器存储不可用，本次进度仅保留到页面关闭。','Browser storage is unavailable. Progress lasts until this page closes.');shell.append(note);
 }
 function open(){refresh();if(!dialog.open)dialog.showModal();}
 function win(level){if(level===count){data.palace=true;}else if(valid(level)){if(!data.cleared.includes(level))data.cleared.push(level);data.highest=Math.max(data.highest,Math.min(count-1,level+1));}else return;persist();refresh();}
 entry.onclick=open;
 dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
 // Keep keyboard navigation inside the native modal from reaching game shortcuts.
 for(const type of ['keydown','keyup'])dialog.addEventListener(type,event=>event.stopPropagation());
 refresh();return {win,open,refresh,isOpen:()=>dialog.open};
}

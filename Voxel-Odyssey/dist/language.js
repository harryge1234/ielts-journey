const terms=new Map();
function pairs(lines){for(const line of lines.trim().split('\n')){const [zh,en]=line.split('|');terms.set(zh,en);}}
pairs(`
方块旅人 · 翡翠谷|Voxel Odyssey · Emerald Vale
◈ 方块旅人|◈ Voxel Odyssey
帮助|Help
设置|Settings
故宫巡游|Forbidden City
返回主线|Campaign
特别关卡 · 故宫巡游|Special · Forbidden City
特别关卡|Special Stage
紫禁城中轴盛景|Imperial Axis Tour
巡游紫禁城，登神武门点亮明灯|Tour the Forbidden City & light Shenwumen
故宫向导 · 守殿人|Imperial Palace Guide
已进入特别关卡·故宫巡游，先在午门内与向导交谈|Welcome to the Forbidden City · Speak with the guide inside Meridian Gate
紫禁明灯已点亮|Imperial Beacon Lit
紫禁城巡游圆满完成|Forbidden City Tour Complete
你沿着紫禁城中轴线，自午门穿越内金水桥、太和殿、中和殿、保和殿、后三宫与御花园，最终登上神武门城楼点亮明灯！|You toured the entire Imperial Axis from Meridian Gate past the Three Great Halls, Three Rear Palaces and Imperial Garden to light the beacon atop Shenwumen!
再次巡游|Tour Again
返回主线关卡|Back to Campaign
进阶难度|Harder Mode
J 连击 · H 破盾 · K 举盾 · Shift 闪避|J Combo · H Break · K Block · Shift Dodge
穿越七种地域、挑战二十座灯塔与四名统领，或进入特别关卡「故宫巡游」探索方块紫禁城。|Explore seven lands and twenty beacons, or enter the Forbidden City special stage.
滚轮缩放 · 鼠标拖动旋转视角 · 支持手柄|Scroll to zoom · Drag to look · Controller ready
生命恢复 30 点|Restored 30 HP
♪ 紫禁晨钟|♪ Imperial Bells
关闭|Close
操作指南|Controls
音量|Audio
配音开|Voice on
配音关|Voice off
♪ 声音开|♪ Sound on
♪ 声音关|♪ Sound off
Ⅱ 暂停|Ⅱ Pause
▶ 继续|▶ Resume
声音设置|Audio settings
配乐|Music
配音|Voice
音效|Effects
配乐音量|Music volume
配音音量|Voice volume
音效音量|Effects volume
中文音色|English voice
中文配音音色|English voice
自动选择普通话音色|Automatic English voice
配音语速|Speech rate
试听配音|Preview voice
语音未能播放，请选择其他音色|Playback failed. Try another voice.
当前设备未提供中文音色，字幕仍可阅读|No English voice detected. Subtitles remain available.
旅人 · LV. 01|Traveler · Lv. 01
当前任务|Quest
晶石|Crystals
守林人 · 伊恩|Ian the Ranger
继续旅程|Continue
接受委托|Accept quest
重听配音|Replay voice
踏入山谷|Enter the valley
从第 1 关重新开始|Restart from level 1
从翡翠谷走向曙光之城。穿越七种地域、挑战二十个关卡和四名统领，每次进入都会生成新的任务位置。探索山坡与洞穴，走进灯塔、登顶点亮灯芯。|Journey from Emerald Vale to Dawn City through seven lands. Explore caves and hills, find the ranger and climb each lighthouse to light its beacon. Each visit brings new quest locations.
探索 · 解谜 · 剑盾战斗|Explore · Solve · Fight
20 个关卡 · 4 名统领|20 levels · 4 commanders
鼠标滚轮或手柄十字键 ↑ ↓ 调整视距|Zoom: mouse wheel or D-pad ↑ ↓
手柄：A / × 开始 · 左摇杆移动 · 右摇杆视角|A / × Start · Left stick Move · Right stick Look
字幕始终保留 · 配音使用设备中文语音|Subtitles always on · Uses your device’s English voices
晨辉长剑|Dawnblade
霜羽短刃|Frostfang
赤焰战斧|Ember Axe
均衡 · 突刺远|Balanced · Long reach
近身 · 快攻|Fast · Close range
重击 · 强破盾|Heavy · Shield breaker
金钥匙 ✓|Golden key ✓
金钥匙 未获得|Golden key missing
接受守林人的委托|Accept the ranger’s quest
收集晶石|Collect crystals
找到金色钥匙|Find the golden key
点亮机关|Activate runes
击败守卫|Defeat guards
用钥匙开启塔门|Unlock the lighthouse
进入灯塔，登顶点亮灯芯|Light the beacon at the top
灯塔已点亮|Beacon lit
探索地图，找到守林人|Find the ranger
寻找晶石和钥匙|Find the crystals and key
寻找金色钥匙|Find the golden key
点亮两座机关柱|Activate all rune pillars
击败守卫：绕盾侧击，蓄力时后退|Flank the guards and dodge charged attacks
沿内部楼梯登顶，点亮灯芯|Climb the stairs and light the beacon
用钥匙开门，进入灯塔登顶|Unlock the door and climb the tower
守卫的盾也有破绽|Get past their shields
举盾时从侧面攻击。看到红色武器蓄力时后退，或者按 K / LT 举盾。收齐晶石、钥匙并击败守卫，才可以开启灯塔。|Flank shielded guards. When a weapon glows red, step back or block with K or LT. Collect the crystals and key, then defeat the guards.
先找到守林人，接受委托|Find the ranger and accept the quest first
被盾牌格挡！重击 H / Y 可破盾|Blocked! Use H / Y to break their guard
统领重盾！连续两次重击才可破盾|Land two heavy attacks to break the commander’s shield
守卫已被击败|Guard defeated
重击破盾！守卫失衡|Shield broken! Guard staggered
突刺命中|Thrust
重击命中|Heavy hit
斩击命中|Slash
生命恢复 40 点|Restored 40 HP
生命值已满|Already at full health
药水已用完|Out of potions
看，晶石和钥匙都出现了。|Look! The crystals and the key have appeared.
委托已接取 · 晶石、钥匙和任务标记已显现|Quest accepted · Crystals and key revealed
先向营地的守林人接取委托|Speak to the ranger at camp first
晶石已经集齐。前往灯塔，完成最后的封印。|You have all the crystals. Head to the lighthouse.
找到一枚晶石。继续前行。|One crystal found. Keep going.
晶石的光芒正在汇聚。|The crystals are glowing brighter.
又一枚晶石，收入囊中。|Another crystal for your collection.
获得晶石|Crystal found
钥匙到手了。灯塔的大门，正等待你开启。|You have the key. The lighthouse awaits.
获得金色钥匙|Golden key found
所有机关已经启动。封印正在松动。|All runes are active. The seal is weakening.
机关已启动。寻找下一座符文石柱。|Rune activated. Find the next pillar.
机关已点亮|Rune activated
塔门已开启 · 进入灯塔，沿楼梯登顶|Door open · Climb the stairs
塔门已经开启。登上塔顶，点亮灯芯。|The door is open. Climb the tower and light the beacon.
二十关冒险完成|All 20 levels complete
二十座灯塔，同一个黎明|Twenty beacons, one dawn
从翡翠谷到曙光之城，二十座灯塔已全部点亮。你击败了四位统领，终结了永夜。|From Emerald Vale to Dawn City, all twenty beacons shine. You defeated four commanders and ended the endless night.
重新开始冒险|Play again
精准格挡！守卫失衡|Perfect parry! Guard staggered
盾牌失衡！后退恢复盾值|Guard broken! Retreat to recover
盾牌失衡！立即后退。|Guard broken! Fall back!
盾牌挡住攻击 · 盾值|Blocked · Guard
受到攻击！Shift / B 闪避或举盾|Hit! Dodge with Shift / B or block
旅程暂时结束|Journey interrupted
返回营地|Back to camp
晶石、钥匙和机关进度会保留。不要持续站着举盾：观察蓄力，及时闪避或精准格挡。统领重盾需要连续两次重击。|Your crystals, key and rune progress are safe. Time your dodge or parry. Two heavy hits break the commander’s shield.
在营地重新出发|Respawn at camp
统领进入第二阶段！出手更快|Phase two! Faster attacks
统领的力量正在觉醒。注意连续攻击！|The commander is getting stronger. Watch for combos!
手柄已连接 · Start 暂停 · Y / △ 重击|Controller connected · Start to pause
请将手柄切换为标准 / XInput 模式|Use Standard or XInput mode
连接手柄后按任意键启用|Connect a controller and press any button
手柄已断开，游戏暂停|Controller disconnected · Paused
探索山谷，寻找守林人接取委托|Find the ranger in the valley
旅人，先去找守林人伊恩吧。他知道怎么点亮灯塔。|Find Ian the ranger. He knows how to light the beacon.
点击右上角声音按钮，启用配音和配乐|Use Sound at the top right to enable audio
声音已开启。旅人，继续你的冒险吧。|Sound is on. Let the journey continue.
旅人，山谷的灯火正等着你。|The lights of the valley await you.
旅人，愿星光照亮你的归途。|May the stars guide you home.
旅人，山谷的微光正在苏醒。带上你的剑与盾，继续前行吧。|The valley is waking up. Take your sword and shield, and press on.
与守林人交谈|Talk to the ranger
拾取金色钥匙|Pick up the golden key
点亮塔顶灯芯|Light the beacon
J 连击 · H 重击破盾 · K 举盾|J Combo · H Break guard · K Block
RT 连击 · Y 重击 · LT 举盾|RT Combo · Y Break guard · LT Block
已到达山谷边界 · 请返回谷内|Valley boundary · Turn back
重击|Heavy
闪避|Dodge
盾|Block
跳|Jump
换武器|Switch
药|Heal
药水|Potion
盾值|Guard
守卫|Guard
`)
import {LEVELS} from './levels.js';
import {TRACKS} from './music.js';
const chapters=`Emerald Vale|The Lost Lighthouse|Meadow Light
Red Sand Ruins|The Sleeping Runes|Desert Bells
Frostpeak Shrine|Sparks in the Snow|Snowfall
Mistmoss Marsh|Corridor of Mist|Moss Whispers
Twilight Keep|The First Commander|Twilight Drums
Coral Coast|The Tidal Tablet|Coral Tides
Pine Highlands|Echoes on the Wind|Pine Echoes
Amber Gorge|Gate of Sand|Shifting Amber
Winterstar Plains|The Frozen Watch|Winterstar Hall
Lava Fortress|The Flame Commander|Oath of Fire
Moonshadow Grove|Shadow Patrol|Moonlit March
Sunken City|Marsh Runes|Marsh Secrets
Windswept Court|The Golden Seal|Royal Echoes
Jade Reefs|The Tidal Lantern|Jade Passage
Aurora Citadel|The Frost Commander|Aurora Watch
Ash Wastes|The Ash Expedition|Song of Ash
Emerald Wilds|The Ancient Ward|Jade Dream
Starfall|Secret Orders|Starfall Orders
Thunder Peak|The Final Seal|Above the Storm
Dawn City|The Last Commander|Dawn Triumphant`.split('\n');
export function briefing(s,tip=false){
 if(tip)return 'Wait for the guard to wind up. Dodge, then strike while their guard is down.';
 const opening={forest:'You made it. The beacon in these woods has been dark for years.',marsh:'The rain masks footsteps. Watch your back on the bridge.',snow:'Keep your hands warm. The snow is getting heavier.',coast:'Hear the tide? Sailors are waiting for our light.',night:'Starlight cannot reach the tower. We need your help.',desert:'The wind is picking up. We must light the beacon before dark.',volcanic:'The ground is still hot. Be quick.'};
 return opening[s.biome]+' Find '+s.items.length+' crystals and the golden key. '+(s.switches.length?'Activate '+s.switches.length+' rune pillars. ':'')+'Defeat the guards and light the beacon.'+(s.isBoss?' Watch out for the commander’s counterattack.':'');
}
LEVELS.forEach((s,i)=>{
 const [name,sub,music]=chapters[i].split('|');
 terms.set(s.name,name);terms.set(s.subtitle,sub);terms.set('♪ '+TRACKS[i].name,'♪ '+music);
 terms.set(s.quest,s.isBoss?'Defeat the commander':'Light the beacon in '+name);
 terms.set(s.story,'Find '+s.items.length+' crystals and the golden key. '+(s.switches.length?'Activate '+s.switches.length+' rune pillars. ':'')+'Defeat '+s.guards.length+' guards'+(s.isBoss?', including the commander':'')+'. Unlock the lighthouse, climb the stairs and light the beacon.'+(i>=5?' Dodge charged shots.':'')+' Use H / Y to break shields and Shift / B to dodge.');
 terms.set(s.name+'的灯塔已点亮','Beacon lit in '+name);
 terms.set('前往'+s.name,'Travel to '+name);
 terms.set('已抵达'+s.name+'，前往营地接取新委托','Welcome to '+name+' · Find the ranger');
 terms.set('你登上塔顶，唤醒了灯芯。远方还有一座灯塔等待你，下一站：'+s.name+'。','The beacon shines again. Your next lighthouse awaits in '+name+'.');
 terms.set('前方是'+s.name+'。'+s.subtitle+'，新的旅程已经开启。','Up ahead lies '+name+'. '+sub+'. Your next journey begins.');
});
const words=[...terms.keys()].sort((a,b)=>b.length-a.length);
const re=new RegExp(words.map(w=>w.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g,'\\$&')).join('|'),'g');
export function english(text){
 if(typeof text!=='string'||!/[一-龥]/.test(text))return text;
 if(terms.has(text))return terms.get(text);
 return text.replace(/需要 (\d+) 枚晶石、钥匙、击败所有守卫(，并点亮全部机关)?/,(_,n,r)=>'Requires '+n+' crystals, key, all guards defeated'+(r?' and all runes lit':''))
 .replace(/已检测到 (\d+) 个中文音色/,'English voices: $1').replace(/继续第 (\d+) 关/,'Continue · Level $1')
 .replace(/第(\d+)章完成/,'Level $1 complete').replace(/第 (\d+ \/ \d+) 关/,'Level $1').replace('关卡 ','Level ').replace('统领关卡','Boss')
 .replace(re,w=>terms.get(w)).replaceAll('。','. ');
}

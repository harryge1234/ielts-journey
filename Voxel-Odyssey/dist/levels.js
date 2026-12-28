const biomes={
 forest:{biome:'forest',sky:'#a3cfd1',grass:'#769753',stone:'#83948b',crystal:'#80ecd0'},
 desert:{biome:'desert',sky:'#e7c49e',grass:'#c7a16a',stone:'#b88a63',crystal:'#ffc47c'},
 snow:{biome:'snow',sky:'#b9cee4',grass:'#d9e6e9',stone:'#8c9faf',crystal:'#bfd4ff'},
 marsh:{biome:'marsh',sky:'#8caeac',grass:'#537b64',stone:'#647f77',crystal:'#bcf09a'},
 volcanic:{biome:'volcanic',sky:'#a38183',grass:'#655766',stone:'#8b7177',crystal:'#ffa384'},
 night:{biome:'night',sky:'#263753',grass:'#45556d',stone:'#677b99',crystal:'#d6b6ff'},
 coast:{biome:'coast',sky:'#a4d7e0',grass:'#a7b895',stone:'#829da9',crystal:'#91eaff'}
};
const chapters=[
 ['翡翠谷','失落的灯塔','forest'],['赤砂遗迹','沉睡的双机关','desert'],['霜峰圣所','霜雪中的星火','snow'],['雾苔湿地','迷雾回廊','marsh'],['暮色要塞','第一位统领','night'],
 ['珊瑚海岸','潮声中的石碑','coast'],['青松高原','风中的回响','forest'],['琥珀峡谷','流沙之门','desert'],['寒星冰原','冰封的守望','snow'],['熔岩堡垒','烈焰统领','volcanic'],
 ['月影林地','暗影巡逻队','night'],['失落沼城','沼泽机关阵','marsh'],['风蚀王庭','黄金的封印','desert'],['碧潮群礁','潮汐灯室','coast'],['极光城塞','冰霜统领','snow'],
 ['灰烬荒原','灰烬远征','volcanic'],['翠玉秘境','远古的守护','forest'],['星陨之地','陨星密令','night'],['雷云巅峰','最终的封印','snow'],['曙光之城','永夜终结者','night']
];
export const LEVELS=chapters.map(([name,subtitle,type],i)=>{
 const palette=biomes[type],tier=Math.floor(i/5),count=3+Math.floor(i/6),isBoss=(i+1)%5===0,tx=i<3?34:(i%2?-39:39),tz=-43;
 const positions=[[-50,18],[50,20],[-34,-46],[8,-43],[-51,-18],[50,-19]];
 const items=positions.slice(0,count).map(([x,z],j)=>[x+(i%3-1)*2,z+(i%4-1)*2]);
 const switchCount=i===0?0:2+Math.floor(i/8),switchPositions=[[-32,24],[36,24],[-18,-22],[21,-24]].slice(0,switchCount);
 const guardCount=2+Math.floor(i/4)+(isBoss?1:0),guards=Array.from({length:guardCount},(_,n)=>[tx+(n%3-1)*6,tz+13+Math.floor(n/3)*7]);
 return{name,subtitle,...palette,quest:isBoss?'击败'+subtitle+'，开启灯塔':'唤醒'+name+'的灯塔',story:`这里是第${i+1}关，${name}。收集${count}枚晶石、金色钥匙${switchCount?'，点亮'+switchCount+'座机关':''}，击败${guardCount}名守卫${isBoss?'，包括一名统领':''}，开启塔门，沿内部楼梯爬上塔顶，点亮灯芯。${i>=5?'远程守卫会发射能量弹，观察蓄力后闪避。':''}连续按 J / RT 连击，H / Y 重击破盾，K / LT 举盾，Shift / B 闪避。`,items,key:[-50,-39+(i%3)*3],guards,switches:switchPositions,tower:[tx,tz],spawn:[-6,44],isBoss,tier,difficulty:{hp:4+Math.floor(i/3),damage:18+Math.floor(i*.65),speed:2.1+i*.055,windup:Math.max(.5,.88-i*.017),recover:Math.max(.5,1.1-i*.026),alert:16+i*.3},backgroundSeed:427+i*379};
});

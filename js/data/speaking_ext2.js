(function(){
  window.SPEAKING = window.SPEAKING || { part1: [], part2: [], part3: [], phrases: [], pronunciation: [] };

  window.SPEAKING.part1 = window.SPEAKING.part1.concat([
    {topic:"Coffee & Tea 咖啡与茶",
      questions:[
        "Do you prefer drinking coffee or tea?",
        "When do you usually have a cup of coffee or tea?",
        "Do you offer tea or coffee when guests visit your home?",
        "Have your drinking habits changed compared with a few years ago?"
      ],
      sample:{
        q:"Do you prefer drinking coffee or tea?",
        a:"Honestly, I'm a bit of both depending on the time of day. First thing in the morning, I rely on a strong iced Americano to shake off the grogginess and get into study mode. By mid-afternoon, though, I switch to green tea or oolong because coffee after three o'clock completely ruins my sleep."
      }},
    {topic:"Weather & Seasons 天气与季节",
      questions:[
        "How do you usually check the weather forecast?",
        "Has the weather in your hometown changed noticeably in recent years?",
        "Do you enjoy outdoor activities in cold winter weather?",
        "Which season do you find the hardest to cope with?"
      ],
      sample:{
        q:"Which season do you find the hardest to cope with?",
        a:"Definitely peak summer in July and August. Where I live, it's not just the heat—it's the sticky humidity that makes you break into a sweat the second you step outside. You end up dashing from one air-conditioned building to the next, whereas in winter you can at least layer up with a warm coat."
      }},
    {topic:"Photography 摄影与拍照",
      questions:[
        "Do you enjoy taking photos with your phone or a camera?",
        "What kinds of things do you usually photograph?",
        "Do you prefer being behind the camera or in front of it?",
        "Do you ever print your favourite photos out?"
      ],
      sample:{
        q:"Do you prefer being behind the camera or in front of it?",
        a:"Behind the camera, without a doubt! I always feel slightly awkward posing on command and never quite know what to do with my hands. Taking photos of candid street scenes, golden-hour light or friends laughing naturally is far more relaxing, and it lets me preserve the mood of a trip."
      }},
    {topic:"Parks & Gardens 公园与花园",
      questions:[
        "Are there many public parks near where you live?",
        "How often do you go to a park or garden?",
        "What do you usually do when you visit a park?",
        "Why do you think parks are so important in big cities?"
      ],
      sample:{
        q:"What do you usually do when you visit a park?",
        a:"Mostly I go there to decompress rather than do anything overly structured. On sunny weekends I'll grab a takeaway coffee, find a shaded bench under the trees and read a chapter of a novel, or just go for a brisk forty-minute walk while watching families fly kites and elderly locals practise tai chi."
      }},
    {topic:"Patience 耐心",
      questions:[
        "Would you describe yourself as a patient person?",
        "What kinds of situations test your patience the most?",
        "Were you less patient when you were a child?",
        "How do you stay calm when you have to wait for a long time?"
      ],
      sample:{
        q:"What kinds of situations test your patience the most?",
        a:"Slow, unreliable Wi-Fi when I'm racing against a deadline—nothing winds me up faster! I'm usually pretty laid-back with people, especially if someone is genuinely trying their best, yet waiting for a webpage to reload for the tenth time really pushes my buttons."
      }},
    {topic:"Shoes & Shopping 鞋子与购物",
      questions:[
        "Do you prefer buying comfortable shoes or stylish ones?",
        "How often do you buy a new pair of shoes?",
        "Have you ever bought shoes online without trying them on?",
        "Why do some people love collecting rare trainers?"
      ],
      sample:{
        q:"Do you prefer buying comfortable shoes or stylish ones?",
        a:"Comfort wins every single time these days. When I was younger I'd happily put up with blisters just because a pair of boots looked sharp, but after walking ten thousand steps a day on campus, I've learned my lesson. Luckily, plenty of modern trainers manage to look clean and versatile while still feeling like walking on clouds."
      }},
    {topic:"Childhood Toys 童年玩具",
      questions:[
        "What was your favourite toy when you were a child?",
        "Did you prefer playing with toys alone or with friends?",
        "Do you still keep any of your childhood toys?",
        "How are children's toys today different from the ones you grew up with?"
      ],
      sample:{
        q:"What was your favourite toy when you were a child?",
        a:"Hands down my giant tub of LEGO bricks. I'd dump them all across the living-room rug on Saturday mornings and spend hours building wobbly spaceships or miniature towns from scratch. Unlike battery-powered gadgets that only do one thing, building blocks kept me absorbed for years because you could invent something completely new every time."
      }},
    {topic:"Reading & Books 阅读与书籍",
      questions:[
        "What kind of books did you enjoy reading as a child?",
        "Do you prefer fiction or non-fiction nowadays?",
        "Have you ever re-read a book more than once?",
        "Do you think audiobooks count as real reading?"
      ],
      sample:{
        q:"Do you think audiobooks count as real reading?",
        a:"Absolutely, yes. At the end of the day, you're still absorbing the exact same ideas, vocabulary and storytelling—just through your ears instead of your eyes. I love listening to non-fiction audiobooks while cooking or commuting, though for dense academic texts I still need a physical page so I can underline key arguments."
      }}
  ]);

  window.SPEAKING.part2 = window.SPEAKING.part2.concat([
    {id:"s23", title:"Describe a film or documentary that made you think deeply.",
      cue:["What the film or documentary was","When and where you watched it","What it was about","And explain why it made you think so deeply"],
      sample:"A documentary that genuinely stayed with me long after the credits rolled is 'Free Solo', which I watched one rainy Sunday evening on a streaming platform about a year ago.\n\nOn the surface, it's a sports documentary following Alex Honnold, an American rock climber attempting to scale El Capitan—a sheer 900-metre granite wall in Yosemite National Park—completely alone, with no ropes or safety gear whatsoever. One tiny slip would be fatal. The cinematography is breathtaking and nerve-wracking at the same time; my palms were literally sweating while sitting on my sofa.\n\nWhat really made me think, though, wasn't just the physical stunt itself, but the psychological and ethical dilemmas behind it. The film doesn't glorify him as a fearless superhero; instead, it looks closely at the toll his obsession takes on his girlfriend and even on the camera crew—many of whom were his close friends terrified that they might accidentally film his death or distract him at a critical moment.\n\nAfter watching it, I kept reflecting on the thin line between admirable ambition and reckless obsession. It pushed me to ask what kind of purpose is worth pursuing in my own life, and how our personal dreams inevitably affect the people who love us. Few films have ever left me thinking so hard about courage, preparation and responsibility.",
      vocab:[
        {en:"long after the credits rolled", cn:"在片尾字幕滚动很久之后（久久难忘）"},
        {en:"nerve-wracking", cn:"令人提心吊胆的"},
        {en:"take a toll on", cn:"对……造成沉重消耗或伤害"},
        {en:"a thin line between", cn:"……与……之间的一线之隔"},
        {en:"reckless obsession", cn:"鲁莽的执念"}
      ]},
    {id:"s24", title:"Describe a practical skill you would like to learn in the future.",
      cue:["What the skill is","Why you want to learn it","How you plan to learn it","And explain how difficult you think it will be to master"],
      sample:"A practical skill I've been itching to learn for ages is basic woodworking and furniture repair—nothing as grand as building a whole house, just knowing how to measure accurately, join timber cleanly and fix wobbly chairs or build a custom bookshelf.\n\nI got drawn to the idea after moving into a small rental flat where none of the standard store-bought shelves quite fit the awkward corners. More broadly, since most of my daily life revolves around glowing screens and abstract documents, there's something deeply grounding about creating a solid, functional object with your own two hands.\n\nTo get started safely, I wouldn't just rely on YouTube tutorials alone, because power tools like circular saws can be hazardous if handled carelessly. Instead, I plan to sign up for a weekend beginner's workshop at a local maker space, where an instructor can teach proper joinery techniques and workshop safety before I invest in a basic toolkit of my own.\n\nI imagine it will be trickier than it looks at first. Woodworking demands patience and millimetre-level precision; if a single cut is slightly off, the whole joint won't sit flush. Still, even if my first little wooden stool turns out slightly lopsided, I'd be thrilled to gain a hands-on skill that reduces waste and lasts a lifetime.",
      vocab:[
        {en:"itching to learn", cn:"迫不及待想学"},
        {en:"deeply grounding", cn:"让人内心踏实、脚踏实地的"},
        {en:"maker space", cn:"创客空间、共享手工坊"},
        {en:"sit flush", cn:"严丝合缝、完全齐平"},
        {en:"hands-on skill", cn:"实操技能"}
      ]},
    {id:"s25", title:"Describe a time when someone gave you really good advice.",
      cue:["Who gave you the advice","What situation you were facing","What the advice was","And explain how it helped you in the end"],
      sample:"Some of the best advice I've ever received came from my university thesis supervisor, Professor Chen, during my final year when I was completely overwhelmed by post-graduation choices.\n\nAt the time, I had two competing options on the table: accept a decent but uninspiring graduate job right away, or spend a year preparing for a master's degree abroad. I was paralysed by the fear of making the wrong call, spending weeks making endless pros-and-cons spreadsheets and losing sleep over every tiny 'what if'.\n\nWhen I knocked on Professor Chen's office door looking exhausted, she didn't tell me which path to pick. Instead, she smiled and asked me to distinguish between 'reversible' and 'irreversible' decisions. She pointed out that in your early twenties, choosing a master's programme or trying a first job isn't a life sentence—either choice teaches you valuable skills and still leaves plenty of room to pivot later. Her exact words were: 'Stop hunting for a risk-free choice; pick the option that excites you most and commit to making it work.'\n\nThat single shift in perspective lifted a massive weight off my shoulders. I stopped overanalysing, committed wholeheartedly to my postgraduate application, and never looked back. Whenever I catch myself stuck in analysis paralysis today, I still replay her advice in my head.",
      vocab:[
        {en:"paralysed by fear", cn:"因恐惧而僵住、不知所措"},
        {en:"a life sentence", cn:"终身定局（比喻不可更改的选择）"},
        {en:"room to pivot", cn:"转向或调整的空间"},
        {en:"lift a weight off my shoulders", cn:"卸下肩头重担、如释重负"},
        {en:"analysis paralysis", cn:"过度分析导致的决策瘫痪"}
      ]},
    {id:"s26", title:"Describe a historical building in your country that you have visited.",
      cue:["What the building is and where it is located","When you visited it","What it looks like and what it was used for","And explain why you find this building impressive"],
      sample:"A historical building that left a lasting impression on me is the Yellow Crane Tower in Wuhan, which I visited with two university friends during a spring holiday two years ago.\n\nPerched high on Snake Hill overlooking the Yangtze River, the tower is instantly recognisable for its five sweeping tiers of golden-yellow glazed tiles and upturned eaves that seem to lift into the sky like a bird spreading its wings. Originally built nearly eighteen hundred years ago as a military watchtower, it later evolved into a beloved gathering spot for Tang and Song dynasty poets, who left behind famous verses carved into stone tablets inside.\n\nAlthough the structure standing today was faithfully reconstructed in the 1980s after earlier fires, stepping inside still feels like travelling back in time. Each floor displays intricate timber models of how the tower looked in different dynasties, along with sweeping murals and calligraphy scrolls. The real highlight came when we climbed to the top balcony just before sunset: on one side stretched the historic Yangtze River Bridge, and on the other sparkled Wuhan's modern skyline.\n\nI found it so impressive because it isn't a lifeless relic cut off from the city. It bridges ancient poetry and contemporary urban life, reminding visitors of the resilience and cultural continuity of the region.",
      vocab:[
        {en:"perched high on", cn:"高高矗立在……之上"},
        {en:"upturned eaves", cn:"飞檐（中式古建筑翘起的屋檐）"},
        {en:"faithfully reconstructed", cn:"按原貌忠实重建"},
        {en:"a lifeless relic", cn:"毫无生气的遗迹"},
        {en:"cultural continuity", cn:"文化的延续性"}
      ]},
    {id:"s27", title:"Describe a person you know who is really good at cooking.",
      cue:["Who this person is","What kinds of dishes they are best at making","How they learned to cook so well","And explain why you enjoy eating their food so much"],
      sample:"The best cook I know hands down is my maternal aunt, Aunt Mei, who runs a small bakery by day yet still somehow turns out restaurant-quality dinners for the whole family every Sunday.\n\nHer signature dishes are slow-cooked homestyle classics—especially her caramelised braised pork belly, hand-folded chive dumplings and silky steamed egg custard. What sets her apart is that she never slavishly follows measuring spoons; she judges heat, seasoning and timing purely by aroma and instinct, yet every single dish comes out perfectly balanced.\n\nSurprisingly, she never went to culinary school. Growing up as the eldest sibling in a big household, she learned at the elbow of my grandmother from the age of twelve, and over the years she's kept experimenting by adapting regional recipes she picks up whenever she travels. She even keeps a battered handwritten notebook tucked in a kitchen drawer, packed with grease-stained notes on fermentation times and spice ratios.\n\nEating at Aunt Mei's table is pure comfort. Beyond the incredible flavours, you can genuinely taste the care and patience she pours into every step—from waking up early to pick the freshest greens at the wet market to making sure everyone's favourite dish is on the table. Her cooking turns an ordinary Sunday into a proper celebration.",
      vocab:[
        {en:"turn out restaurant-quality dinners", cn:"做出堪比餐厅水准的晚餐"},
        {en:"signature dishes", cn:"拿手菜、招牌菜"},
        {en:"slavishly follow", cn:"死板照搬"},
        {en:"at the elbow of", cn:"在……身旁耳濡目染地学习"},
        {en:"pure comfort", cn:"纯粹的治愈与慰藉"}
      ]},
    {id:"s28", title:"Describe a time when you had to wait for a long time.",
      cue:["When and where this happened","What you were waiting for","How you passed the time while waiting","And explain how you felt during and after the wait"],
      sample:"One of the longest waits I've ever endured happened last summer at the airport in Guangzhou, when a sudden typhoon grounded my evening flight back home for almost seven hours.\n\nI'd arrived at the terminal at six o'clock expecting a quick two-hour hop, only to see the departure board flash 'Delayed' in bright red—first by ninety minutes, then three hours, and eventually until well past midnight. Because dozens of flights were affected simultaneously, every café queue stretched out the door and there wasn't a single spare power socket left in the boarding gate area.\n\nFor the first hour I was honestly pretty irritable, refreshing the airline app every five minutes as if staring at it would magically clear the storm. Eventually, though, I accepted there was nothing I could do and decided to make the best of it. I found a quiet corner near the window, switched my phone to low-power mode, and finally dug into a thick biography I'd been meaning to read for months. Halfway through, I even got chatting with an elderly couple sitting nearby who shared some tangerines and travel stories.\n\nBy the time we finally boarded at one in the morning, I was exhausted yet surprisingly calm. That marathon wait taught me that fighting circumstances beyond your control only drains your energy; carrying a good book and a bit of patience turns dead time into something tolerable.",
      vocab:[
        {en:"grounded my flight", cn:"导致我的航班停飞"},
        {en:"make the best of it", cn:"既来之则安之、尽量利用好局面"},
        {en:"dug into a thick biography", cn:"一头扎进一本厚厚的传记里"},
        {en:"marathon wait", cn:"漫长如马拉松般的等待"},
        {en:"dead time", cn:"原本无所事事的空闲/等待时间"}
      ]},
    {id:"s29", title:"Describe an outdoor sport or activity you tried for the first time.",
      cue:["What the activity was","Where and when you tried it","Who you did it with and how it went","And explain whether you would like to do it again"],
      sample:"An outdoor activity I tried for the very first time last autumn was stand-up paddleboarding—often called SUP—on a calm reservoir just outside my city.\n\nI went with three friends from my running club who'd been raving about it for weeks. To be honest, I was slightly apprehensive at first because my balance has never been great, and the thought of toppling into chilly autumn water in front of strangers wasn't exactly appealing. After a ten-minute safety briefing on shore, we strapped on life jackets, knelt on our oversized foam boards and paddled out into the open water.\n\nStanding up for the first time was hilarious—my knees were trembling like jelly, and I splashed straight into the lake within thirty seconds! Once I stopped staring down at my feet and fixed my gaze on the distant hills, though, something clicked. Before long, I was gliding smoothly across the glassy surface, surrounded by pine-covered slopes and complete silence apart from the gentle dip of our paddles.\n\nBy the end of the two-hour session, my core muscles were aching pleasantly and I was completely hooked. I'd jump at the chance to do it again this summer—it's a brilliant full-body workout that feels more like peaceful exploration than strenuous exercise.",
      vocab:[
        {en:"raving about it", cn:"对它赞不绝口"},
        {en:"slightly apprehensive", cn:"略微有些忐忑不安"},
        {en:"something clicked", cn:"突然开窍、找到感觉了"},
        {en:"glassy surface", cn:"如镜面般平静的水面"},
        {en:"jump at the chance", cn:"欣然抓住机会"}
      ]},
    {id:"s30", title:"Describe a piece of good news you heard recently.",
      cue:["What the good news was","Who told you about it","How you reacted when you heard it","And explain why it made you so happy"],
      sample:"A piece of good news that genuinely made my month happened just a few weeks ago, when my younger sister called late one evening to tell me she had passed her medical licensing exam on her very first attempt.\n\nI was actually washing dishes when my phone started buzzing non-stop. As soon as I picked up, I didn't even hear words at first—just a burst of laughter and happy screaming on the other end of the line, followed by her reading out her score. I practically dropped the sponge and shouted congratulations loud enough to startle my flatmate.\n\nThe reason this news meant so much to me is that I'd seen firsthand how gruelling the past eight months had been for her. While juggling long hospital rotations, she was waking up at five-thirty every morning to memorise clinical guidelines and do practice cases, often doubting whether she'd ever make it through. There were several nights when she phoned me on the verge of tears, convinced she was going to fail.\n\nHearing that all those sleepless nights and quiet sacrifices had finally paid off filled me with immense pride. That weekend, our whole family got together for a celebratory hotpot dinner, and seeing her finally able to breathe easy and smile again was the best feeling imaginable.",
      vocab:[
        {en:"made my month", cn:"让我整个月都开心不已"},
        {en:"on her very first attempt", cn:"第一次尝试就顺利通过"},
        {en:"gruelling", cn:"极其艰苦、令人筋疲力尽的"},
        {en:"on the verge of tears", cn:"几乎要哭出来"},
        {en:"breathe easy", cn:"松一口气、放下心来"}
      ]}
  ]);

  window.SPEAKING.part3 = window.SPEAKING.part3.concat([
    {topic:"Media & Fact-Checking 媒体与事实核查", related:"s23",
      questions:[
        "Why does misinformation spread so much faster on social media than accurate news?",
        "Should social media platforms be held legally responsible for false information posted by users?",
        "How can schools teach teenagers to evaluate online news critically?",
        "Do you think documentaries are a more trustworthy source of information than daily news?"
      ],
      sample:{
        q:"Why does misinformation spread so much faster on social media than accurate news?",
        a:"A big part of it comes down to human psychology combined with platform algorithms. Sensational, shocking or outrage-inducing claims trigger strong emotions, which make people hit the 'share' button before pausing to verify the source. Meanwhile, recommendation algorithms reward high engagement rather than accuracy—so a dramatic rumour gets amplified to millions in minutes, whereas a nuanced fact-check rarely attracts the same clicks."
      }},
    {topic:"Work-Life Balance & Burnout 工作生活平衡与倦怠", related:"s28",
      questions:[
        "Why do so many professionals struggle to maintain a healthy work-life balance today?",
        "Do you think a four-day working week would work for most industries?",
        "What responsibility do employers have for preventing employee burnout?",
        "Has the younger generation's attitude towards overtime changed compared with their parents'?"
      ],
      sample:{
        q:"Do you think a four-day working week would work for most industries?",
        a:"In knowledge-based fields like software, marketing or finance, I think it holds real promise. Pilot trials in countries like the UK have shown that when teams trim pointless meetings and focus intensely, they often maintain output while staff burnout drops dramatically. However, it's far trickier in shift-based sectors such as hospitals, retail or public transport, where cutting hours means hiring extra staff—so it's unlikely to be a one-size-fits-all solution."
      }},
    {topic:"Public Spaces & Architecture 公共空间与建筑保护", related:"s26",
      questions:[
        "Should cities spend public money restoring old historic buildings or focus on modern infrastructure?",
        "How does the architectural style of a city affect how residents feel about living there?",
        "Why do many modern cities around the world end up looking so similar?",
        "Should ordinary citizens have a say when major new buildings are planned in their neighbourhood?"
      ],
      sample:{
        q:"Should cities spend public money restoring old historic buildings or focus on modern infrastructure?",
        a:"Ideally, it shouldn't be an either-or choice. Of course, essentials like reliable transit, hospitals and affordable housing must come first, yet demolishing every historic landmark leaves a city feeling sterile and rootless. Restoring key heritage buildings—especially when they're adapted as public libraries, museums or cafés—actually pays dividends by boosting tourism and giving residents a tangible sense of pride and identity."
      }},
    {topic:"Traditional Food vs Fast Food 传统饮食与快餐文化", related:"s27",
      questions:[
        "Why has fast food become so popular even in countries with rich culinary traditions?",
        "Are younger generations losing the ability to cook traditional family dishes?",
        "What impact does the spread of global fast-food chains have on local eating habits?",
        "How can traditional cuisines stay relevant to busy modern lifestyles?"
      ],
      sample:{
        q:"Are younger generations losing the ability to cook traditional family dishes?",
        a:"To a degree, yes, especially when it comes to time-consuming dishes that take hours of simmering or hand-folding. Young urban workers often get home late and naturally gravitate towards quick stir-fries or food delivery apps. That said, I've also noticed a fun counter-trend on short-video platforms where young people are recreating their grandparents' recipes and sharing simplified versions—so the knowledge is evolving rather than disappearing entirely."
      }},
    {topic:"Childhood Play & Creativity 童年玩耍与创造力", related:"s24",
      questions:[
        "Do children today have less unstructured free time to play than previous generations?",
        "How do simple physical toys compare with educational tablet games for child development?",
        "Why is learning through play considered so important in early childhood?",
        "Should parents restrict the amount of time children spend on digital screens?"
      ],
      sample:{
        q:"How do simple physical toys compare with educational tablet games for child development?",
        a:"While well-designed apps can certainly help with basics like phonics or maths drills, I think open-ended physical toys like wooden blocks, clay or art supplies have a clear edge for sparking creativity. A tablet usually guides a child down a pre-programmed path with instant visual rewards, whereas a pile of blocks forces them to invent their own rules, test gravity and tolerate a bit of boredom—which is actually where imagination flourishes."
      }},
    {topic:"Global Travel & Cultural Exchange 全球旅行与文化交流", related:"s29",
      questions:[
        "Does travelling abroad genuinely make people more open-minded?",
        "What negative effects can mass international tourism have on local communities?",
        "How has social media changed the way people choose travel destinations?",
        "Will virtual reality ever replace the desire to travel to real places?"
      ],
      sample:{
        q:"How has social media changed the way people choose travel destinations?",
        a:"It's transformed travel dramatically—for better and worse. On the positive side, platforms let travellers discover hidden local eateries, hiking trails and small family-run guesthouses that never appeared in old guidebooks. On the downside, viral posts often funnel thousands of visitors to the exact same scenic spot just to snap an identical photo, causing severe overcrowding and turning quiet neighbourhoods into 'Instagram backdrops' rather than authentic cultural experiences."
      }}
  ]);

  window.SPEAKING.pronunciation = window.SPEAKING.pronunciation.concat([
    {title:"L/R 区分（/l/ vs /r/：light vs right）",
      tip:"发清晰 /l/（light, collect）时，舌尖要切实顶住上齿龈，气流从舌头两侧溢出；发 /r/（right, correct）时，舌尖向后微卷且绝不触碰上腭，同时双唇略微向前突出。词尾暗 /l/（feel, world）需舌后部微抬。",
      words:["light /laɪt/","right /raɪt/","collect /kəˈlekt/","correct /kəˈrekt/","glass /ɡlɑːs/","grass /ɡrɑːs/","really /ˈrɪəli/","library /ˈlaɪbrəri/"],
      sentences:[
        "Turn right at the traffic light to reach the local library.",
        "Please collect the correct list and place it on the glass table.",
        "Larry really likes relaxing on the green grass near the lake."
      ]},
    {title:"常见静音字母（Silent Letters：climb / subtle / island / receipt）",
      tip:"英语中有大量拼写保留但完全不发音的字母，雅思口语读错极易扣发音分：mb 组合的 b 不发音（climb, doubt），bt 中的 b 不发音（subtle, debt），island 的 s 不发音，receipt 的 p 不发音，honest/hour 的 h 不发音。",
      words:["climb /klaɪm/","doubt /daʊt/","subtle /ˈsʌtl/","island /ˈaɪlənd/","receipt /rɪˈsiːt/","castle /ˈkɑːsl/","honest /ˈɒnɪst/","knowledge /ˈnɒlɪdʒ/"],
      sentences:[
        "To be honest, I doubt we can climb the hill on that island before sunset.",
        "She kept the receipt for the antique clock inside the old castle.",
        "There is a subtle difference between raw knowledge and practical wisdom."
      ]},
    {title:"动词 -ed 与名词 -s 尾音规则进阶练习",
      tip:"切记 -ed 只有在 /t/ 或 /d/ 后才多读一个音节 /ɪd/（started, decided），其余只轻加 /t/（helped, washed, laughed）或 /d/（planned, travelled, called）。复数与三单 -s 在嘶音（s, z, sh, ch, ge）后读 /ɪz/（bridges, watches, prices）。",
      words:["helped /helpt/","laughed /lɑːft/","planned /plænd/","travelled /ˈtrævld/","started /ˈstɑːtɪd/","expected /ɪkˈspektɪd/","bridges /ˈbrɪdʒɪz/","prices /ˈpraɪsɪz/"],
      sentences:[
        "We planned the route carefully, started early, and travelled across three bridges.",
        "She laughed, helped her friend pack, and expected lower hotel prices.",
        "He watched the matches, checked his messages, and finished all his tasks."
      ]},
    {title:"句子重音与节奏（Content vs Function Words）",
      tip:"英语节奏靠“实词重读、虚词弱读”拉开起伏。实词（名词、实义动词、形容词、副词、否定词）读得响亮清晰；虚词（冠词、介词、代词、助动词、连词）轻快弱读，例如 to 弱读 /tə/，for 弱读 /fə/，and 弱读 /ən/，避免每个词平均用力像机器人。",
      words:["to → /tə/ (go to work)","for → /fə/ (wait for hours)","of → /əv/ (a cup of tea)","and → /ən/ (bread and butter)","can → /kən/ (I can try)","at → /ət/ (at the station)","from → /frəm/ (far from home)","than → /ðən/ (better than before)"],
      sentences:[
        "I'd LOVE to GO for a WALK in the PARK after DINNER.",
        "It's MUCH more DIFFICULT to LEARN a SKILL than to READ about it.",
        "We WAITED at the STATION for ALMOST an HOUR in the RAIN."
      ]}
  ]);
})();

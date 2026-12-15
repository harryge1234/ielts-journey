(function(){
  window.SPEAKING = window.SPEAKING || { part1: [], part2: [], part3: [], phrases: [], pronunciation: [] };

  window.SPEAKING.part1 = window.SPEAKING.part1.concat([
    {topic:"Rubbish & Recycling 垃圾分类与回收",
      questions:[
        "Do you sort your rubbish for recycling at home?",
        "Why do some people still drop litter in public places?",
        "What do you do when you see rubbish on the street?",
        "Has waste recycling improved in your city in recent years?"
      ],
      sample:{
        q:"Do you sort your rubbish for recycling at home?",
        a:"Yes, I've made it a regular habit over the past couple of years. I keep two separate bins in my kitchen—one for food waste and another for clean recyclables like plastic bottles and cardboard boxes. It felt a bit fiddly at first, to be honest, but once you get into the rhythm of rinsing containers out, it only takes a few extra seconds a day."
      }},
    {topic:"Politeness 礼貌与礼仪",
      questions:[
        "Who taught you to be polite when you were a child?",
        "How do people in your country show politeness to strangers?",
        "Do you think people are less polite today than they used to be?",
        "Is there any situation where being overly polite can feel awkward?"
      ],
      sample:{
        q:"How do people in your country show politeness to strangers?",
        a:"A lot of it comes down to small everyday gestures—holding the lift door open, offering your seat to elderly passengers on the subway, or handing over a business card or payment with both hands. Using polite titles like 'auntie' or 'uncle' for older people you don't know is also a warm, culturally rooted way of showing respect."
      }},
    {topic:"Headphones 耳机",
      questions:[
        "Do you use headphones often?",
        "What kind of headphones do you prefer—in-ear or over-ear?",
        "When would you avoid wearing headphones?",
        "Do you think wearing headphones in public makes people less sociable?"
      ],
      sample:{
        q:"What kind of headphones do you prefer—in-ear or over-ear?",
        a:"It really depends on where I am. For commuting or going for a jog, I always reach for wireless earbuds because they're lightweight and slip straight into my pocket. When I'm studying at my desk for hours, though, I switch to over-ear headphones since they're much more comfortable and block out background chatter far better."
      }},
    {topic:"Paper vs Digital 纸质与电子",
      questions:[
        "Do you still use paper notebooks in your daily life?",
        "Do you prefer reading news on paper or on a screen?",
        "What kinds of documents do you think should stay on paper?",
        "Do you think offices will ever become completely paperless?"
      ],
      sample:{
        q:"Do you still use paper notebooks in your daily life?",
        a:"I actually do, even though I use a laptop and tablet all day. Whenever I'm brainstorming for an essay or planning my week, jotting things down by hand helps ideas stick in my memory much better than typing. There's also something really satisfying about physically crossing a finished task off a paper to-do list."
      }},
    {topic:"Tidiness 整洁与整理",
      questions:[
        "Are you generally a tidy person?",
        "Which area of your home is hardest to keep neat?",
        "Does a messy environment affect your concentration?",
        "Did your parents ask you to tidy your room when you were young?"
      ],
      sample:{
        q:"Does a messy environment affect your concentration?",
        a:"Massively, yes. If my desk is buried under loose receipts, mugs and tangled charging cables, my mind feels just as cluttered and I end up procrastinating. I'm not obsessed with spotless perfection, but spending five minutes clearing my workspace before I start studying makes a noticeable difference to my focus."
      }},
    {topic:"Morning Routines 清晨习惯",
      questions:[
        "What is the very first thing you do after waking up?",
        "Do you usually have a big breakfast or something quick?",
        "Are your weekend mornings very different from weekday mornings?",
        "Do you think a consistent morning routine is important?"
      ],
      sample:{
        q:"Are your weekend mornings very different from weekday mornings?",
        a:"Night and day! On weekdays I'm usually up at seven, rushing through a quick shower and grabbing a coffee before heading out the door. On Saturdays and Sundays, however, I switch my alarm off, sleep in until nine or so, and actually take my time making proper eggs and toast while listening to a podcast."
      }},
    {topic:"Jokes & Comedy 笑话与喜剧",
      questions:[
        "Do you enjoy watching comedy shows or stand-up?",
        "Are you good at telling jokes yourself?",
        "What kind of humour is most popular among your friends?",
        "Why do people like using humour in stressful situations?"
      ],
      sample:{
        q:"Do you enjoy watching comedy shows or stand-up?",
        a:"I love stand-up comedy, especially observational humour about everyday awkwardness like dating, flatmates or office politics. After a mentally exhausting day, watching a sharp twenty-minute comedy set is a brilliant way to let off steam. I'm terrible at delivering punchlines myself, though—I always end up laughing before I finish the joke!"
      }},
    {topic:"Public Transport & Commuting 公共交通与日常通勤",
      questions:[
        "How long does your daily commute usually take?",
        "What do you normally do while travelling on buses or trains?",
        "Have you ever had a frustrating experience with public transport?",
        "Do you think more people will use shared bikes or e-scooters in the future?"
      ],
      sample:{
        q:"What do you normally do while travelling on buses or trains?",
        a:"I treat my commute as bonus learning time. Most mornings I pop my earbuds in and listen to an English news podcast or review vocabulary flashcards on my phone, which makes a forty-minute metro ride feel productive rather than wasted. On the way home, though, if I'm drained, I just zone out with some music."
      }}
  ]);

  window.SPEAKING.part2 = window.SPEAKING.part2.concat([
    {id:"s15", title:"Describe a person who inspired you to do something creative.",
      cue:["Who this person is","How you got to know him or her","What creative thing they inspired you to try","And explain why they had such an inspiring effect on you"],
      sample:"I'd like to talk about my older cousin, Lin, who is a freelance graphic designer and the person who inspired me to take up urban sketching two years ago.\n\nGrowing up, I always assumed I had zero artistic talent because I couldn't draw straight lines in school art classes. One summer, I stayed at Lin's apartment in Chengdu for a week. Every morning, before she started her client work, she would sit by a street-side noodle stall with a pocket-sized sketchbook and a black fineliner pen, spending fifteen minutes loosely drawing the storefront, bicycles or passing pedestrians.\n\nWhat caught my eye was that her drawings weren't stiff or hyper-realistic; they were slightly crooked, lively and full of charm. When I said I wished I could draw like that, she immediately handed me a spare pen and told me the secret was to stop worrying about perfection and simply draw what you actually see rather than what you think a building should look like. She challenged me to sketch one tiny thing every day—a coffee mug, a streetlamp, a balcony plant—for thirty days straight.\n\nThose first few pages looked hilarious, honestly, yet by the third week I was amazed at how much my eye for detail had sharpened. Lin inspired me so deeply because she demystified creativity. She showed me that making art isn't a rare gift reserved for prodigies; it's a playful habit anyone can enjoy to slow down and appreciate ordinary life.",
      vocab:[
        {en:"take up urban sketching", cn:"开始尝试城市速写"},
        {en:"hyper-realistic", cn:"超写实的"},
        {en:"eye for detail", cn:"对细节的敏锐观察力"},
        {en:"demystify creativity", cn:"破除对创造力的神秘感"},
        {en:"reserved for prodigies", cn:"只属于天才的"}
      ]},
    {id:"s16", title:"Describe an interesting neighbour you have or had.",
      cue:["Who this neighbour is","How you first met him or her","What makes this person interesting","And explain how you feel about having them as a neighbour"],
      sample:"An interesting neighbour I'll always remember is Uncle Zhou, a retired marine biologist who lived right across the hall from me in my previous apartment building.\n\nWe first met on the day I moved in, when I was struggling to haul a heavy bookcase out of the lift. Without being asked, he stepped out in a bright Hawaiian shirt, propped the door open with a wooden wedge, and helped me carry it inside. The moment I glanced into his open doorway, I realised he wasn't an ordinary retiree—his living room was lined with glowing saltwater aquariums, antique brass compasses and framed nautical maps.\n\nOver the next two years, we struck up a wonderful friendship. Every couple of weeks he'd knock on my door with fresh figs from his balcony or invite me over for jasmine tea while telling stories about his research voyages in the South China Sea and the Arctic. What fascinated me most was his boundless curiosity: even in his late seventies, he was teaching himself video editing so he could turn his old expedition slides into short educational clips for local primary schools.\n\nLiving next door to him completely changed my stereotype of apartment life in a big city, where people rarely even exchange greetings. He made the whole corridor feel warmer and more human, and he reminded me that staying curious is the real secret to ageing gracefully.",
      vocab:[
        {en:"haul a heavy bookcase", cn:"费力搬运沉重的书柜"},
        {en:"strike up a friendship", cn:"建立起友谊"},
        {en:"boundless curiosity", cn:"永无止境的好奇心"},
        {en:"change my stereotype of", cn:"改变我对……的刻板印象"},
        {en:"ageing gracefully", cn:"优雅地老去"}
      ]},
    {id:"s17", title:"Describe a public place that brings people together.",
      cue:["Where this place is","What it looks like","What different groups of people do there","And explain why it is so good at bringing the community together"],
      sample:"A public place in my city that truly brings people of all ages together is the Lakeside Cultural Square right next to our municipal library and theatre.\n\nIt's a broad, open plaza paved with pale granite, bordered by weeping willows on one side and a shallow reflecting pool on the other. Unlike commercial shopping districts where you're constantly pressured to spend money, everything here is free and welcoming. There are wide stone steps that double as amphitheatre seating, plenty of shaded benches, and a small open-air stage.\n\nWhat I love most is watching how the square transforms throughout the day. At dawn, retired residents gather in neat rows to practise tai chi or play traditional erhu music under the trees. By late afternoon, schoolchildren race around on scooters while parents chat over iced drinks. Then on warm weekend evenings, the whole place comes alive with local acoustic bands, outdoor film screenings and a small book-swap corner run by university volunteers.\n\nThis square is so effective at building community spirit because it acts as a genuine social equaliser. Students, elderly locals, young families and newcomers all share the same space naturally without feeling out of place. In an era when so much of our social life happens behind phone screens, having a lively physical hub where neighbours can bump into one another is priceless.",
      vocab:[
        {en:"double as", cn:"兼作、同时充当"},
        {en:"comes alive with", cn:"因……而充满生机"},
        {en:"a social equaliser", cn:"促进社会平等与融合的场所"},
        {en:"feel out of place", cn:"感到格格不入"},
        {en:"bump into one another", cn:"偶遇彼此"}
      ]},
    {id:"s18", title:"Describe a traditional craft or handmade object you admire.",
      cue:["What the craft or object is","Where you first saw it","How it is made","And explain why you admire it so much"],
      sample:"A traditional craft I genuinely admire is blue-and-white celadon porcelain—specifically a hand-painted tea bowl I watched an artisan create during a visit to Jingdezhen, China's historic porcelain capital.\n\nI first saw the full process inside a small family workshop tucked behind a quiet alley. What amazed me was how deceptively simple the finished bowl looked compared with the astonishing skill required to produce it. First, the potter centred a lump of fine local clay on a spinning wheel and shaped walls so thin they were almost translucent. After the clay dried to a leather-like texture, another craftsperson painted delicate pine branches onto the raw surface using a cobalt pigment brush—with zero room for error, because porous clay absorbs ink instantly.\n\nFinally, the bowl was coated in a clear glaze and fired in a kiln at over 1,300 degrees Celsius for nearly a full day. Even then, temperature shifts inside the kiln can crack a piece or alter its hue, so every surviving bowl is genuinely one of a kind.\n\nI ended up buying a tiny teacup from that studio, and I treasure it far more than any mass-produced mug. In a throwaway culture of cheap factory goods, traditional porcelain represents patience, human touch and centuries of accumulated mastery. Holding it reminds me to slow down and value things made to last.",
      vocab:[
        {en:"deceptively simple", cn:"看似简单实则极其精妙"},
        {en:"zero room for error", cn:"容不得半点失误"},
        {en:"one of a kind", cn:"独一无二的"},
        {en:"a throwaway culture", cn:"用完即弃的消费文化"},
        {en:"accumulated mastery", cn:"日积月累的精湛技艺"}
      ]},
    {id:"s19", title:"Describe a time when your plans changed suddenly.",
      cue:["What your original plan was","Why the plan had to change","What you ended up doing instead","And explain how you felt about the unexpected change"],
      sample:"A sudden change of plans that turned out far better than expected happened last October, when a friend and I had planned a weekend camping and stargazing trip in the mountains outside our city.\n\nWe'd spent days packing tents, thermal sleeping bags and portable stove gear, and we were both buzzing with excitement. However, just two hours before we were due to set off on Saturday morning, the local meteorological office issued a severe rainstorm warning with a risk of landslides along the mountain highway. Obviously, heading into the hills was completely out of the question, and at first I felt bitterly disappointed.\n\nRather than sulking at home and wasting the whole weekend, we decided to improvise a 'staycation' in our own city. We hopped on the metro to the provincial natural history museum—a place we'd both walked past for years without ever stepping inside—and spent three fascinating hours exploring its dinosaur fossils and ancient silk exhibits. Afterwards, we ducked into a cosy Sichuan hotpot restaurant as the rain hammered against the windows, and finished the evening at an indie cinema watching a restored classic film.\n\nLooking back, I'm actually grateful the weather forced our hand. It taught me not to cling too rigidly to a fixed script; sometimes when Plan A falls through, staying flexible opens the door to an unexpectedly joyful day.",
      vocab:[
        {en:"buzzing with excitement", cn:"兴奋不已"},
        {en:"out of the question", cn:"完全不可能、绝无可能"},
        {en:"improvise a staycation", cn:"临时策划一场本地宅度假"},
        {en:"forced our hand", cn:"迫使我们不得不做出改变"},
        {en:"falls through", cn:"（计划）落空、告吹"}
      ]},
    {id:"s20", title:"Describe a personal goal you achieved that you are proud of.",
      cue:["What the goal was","How long it took you to achieve it","What difficulties you faced along the way","And explain why achieving it meant so much to you"],
      sample:"A goal I'm genuinely proud of reaching was teaching myself to speak conversational Japanese well enough to pass the JLPT N3 exam within a single year—without enrolling in an expensive language school.\n\nI set this target because I'd loved Japanese cinema and literature since high school and dreamed of travelling independently through Kyoto without constantly pointing at menus. Since I was juggling a full university workload at the time, I knew I couldn't rely on marathon weekend study sessions. Instead, I built a tight daily routine: twenty minutes of spaced-repetition flashcards on my morning bus, one short grammar lesson after dinner, and a thirty-minute language-exchange video call with a tutor in Osaka every Saturday.\n\nThe hardest stretch came around month five, when I hit an intermediate plateau. The kanji characters seemed to blur together, and I froze up whenever my language partner spoke at natural speed. I nearly postponed the exam, honestly, but switching to shadowing dialogue from my favourite slice-of-life TV dramas revived my motivation and trained my ear.\n\nWhen the results email arrived confirming I'd passed with room to spare, I was over the moon. Beyond the certificate itself, proving that I could conquer a complex skill through self-discipline gave me a huge boost in confidence that has carried over into my IELTS prep and university studies.",
      vocab:[
        {en:"juggling a full workload", cn:"同时应付繁重的学业/工作"},
        {en:"hit an intermediate plateau", cn:"遇到中级瓶颈期"},
        {en:"shadowing dialogue", cn:"跟读影子练习"},
        {en:"with room to spare", cn:"绰绰有余地"},
        {en:"over the moon", cn:"欣喜若狂（地道习语）"}
      ]},
    {id:"s21", title:"Describe a useful piece of technology you use for learning or work.",
      cue:["What the device or tool is","How long you have used it","What features make it useful","And explain how it has changed the way you study or work"],
      sample:"A piece of technology that has completely reshaped the way I study is my e-ink tablet—essentially a glare-free digital notebook that feels remarkably like writing on real paper.\n\nI bought it about a year ago when I noticed my backpack was groaning under the weight of printed journal articles and half-filled notebooks, yet reading PDFs on a bright laptop screen always gave me eye strain by the evening. What makes this device so clever is its matte screen, which reflects ambient light rather than blasting blue light into your eyes, combined with a pressure-sensitive stylus that lets you underline passages and scribble margin notes directly onto textbooks.\n\nEven better, it deliberately strips away all the distractions of a regular tablet—there's no social media, no constant pop-up notifications, and no temptation to open twenty browser tabs. Everything I annotate syncs automatically to the cloud, so I can search my handwritten notes by keyword weeks later when writing an essay.\n\nSince switching to it, I read far more deeply and stay focused for twice as long without headaches. It's also cut down my paper printing to almost zero. For me, it proves that the best technology doesn't need to do a hundred flashy things; it just needs to do one essential job quietly and well.",
      vocab:[
        {en:"glare-free", cn:"无眩光的、防反光的"},
        {en:"eye strain", cn:"视疲劳"},
        {en:"strips away distractions", cn:"剔除干扰因素"},
        {en:"scribble margin notes", cn:"在页边空白处随手记笔记"},
        {en:"flashy", cn:"花哨的、炫目的"}
      ]},
    {id:"s22", title:"Describe a memorable celebration you attended.",
      cue:["What the celebration was for","Where and when it took place","Who attended and what happened","And explain why it remains so memorable to you"],
      sample:"One celebration that still brings a smile to my face was my grandmother's seventy-fifth birthday banquet, which my whole extended family organised in our hometown last spring.\n\nBecause my aunts, uncles and cousins live scattered across four different provinces, we hadn't all sat around the same table since before the pandemic. We secretly booked a courtyard restaurant famous for traditional home-style dishes and spent weeks collecting old black-and-white photographs from every branch of the family to compile into a printed photo book and a short slideshow.\n\nWhen my grandmother walked into the courtyard thinking she was just having a quiet lunch with my parents, twenty-five relatives popped out shouting 'Happy Birthday'—she was so surprised she laughed and teared up at the same time. The meal itself was loud, chaotic and joyous: long-life noodles, roast duck, endless toasts, and my younger cousins putting on an improvised acoustic guitar performance of her favourite 1970s folk song.\n\nWhat made that evening unforgettable wasn't anything extravagant or expensive, but the rare feeling of three generations truly slowing down to honour someone who had quietly held the family together for decades. Seeing her beam with pride as she flipped through the photo book reminded me never to take family milestones for granted.",
      vocab:[
        {en:"extended family", cn:"大家庭（含叔伯姑姨等亲戚）"},
        {en:"scattered across", cn:"分散在各地"},
        {en:"teared up", cn:"热泪盈眶"},
        {en:"beam with pride", cn:"自豪地眉开眼笑"},
        {en:"take ... for granted", cn:"把……视为理所当然"}
      ]}
  ]);

  window.SPEAKING.part3 = window.SPEAKING.part3.concat([
    {topic:"AI & Human Creativity 人工智能与人类创造力", related:"s15",
      questions:[
        "Can artificial intelligence ever be truly creative in the same way humans are?",
        "How is AI changing careers in art, music and design?",
        "Should schools encourage students to use AI tools for creative projects?",
        "Why do people still value handmade or human-created art in the digital age?"
      ],
      sample:{
        q:"Can artificial intelligence ever be truly creative in the same way humans are?",
        a:"I think it depends on how we define creativity. AI is remarkably good at remixing existing patterns to produce polished images, melodies or prose in seconds, which makes it a brilliant brainstorming partner. However, human creativity is rooted in lived experience—heartbreak, humour, cultural memory and a desire to say something meaningful to another person. Without real emotions or personal stakes, AI can mimic style convincingly, yet it doesn't truly originate an artistic voice."
      }},
    {topic:"Digital Detox & Mental Well-being 数字戒断与心理健康", related:"s21",
      questions:[
        "Why do so many people find it difficult to disconnect from their devices?",
        "Do you think 'digital detox' retreats or screen-free days actually work?",
        "How does constant exposure to social media affect young people's self-esteem?",
        "Should employers be legally barred from messaging staff outside working hours?"
      ],
      sample:{
        q:"Should employers be legally barred from messaging staff outside working hours?",
        a:"In principle, I strongly support the 'right to disconnect', which several countries have already introduced. When work chats ping at ten o'clock at night, employees never fully switch off, leading to chronic stress and burnout that ultimately hurts productivity anyway. Of course, emergency services or global teams need some flexibility, so the law shouldn't be overly rigid—but setting a clear default norm that off-hours messages don't require an immediate reply would be a huge step forward."
      }},
    {topic:"Urban Planning & Community 城市规划与社区凝聚力", related:"s17",
      questions:[
        "What makes a city neighbourhood feel welcoming and safe?",
        "Why do people in high-rise apartment blocks often know fewer neighbours than in the past?",
        "Should city planners prioritise pedestrian zones over roads for private cars?",
        "How can public spaces be designed to serve both older residents and young people?"
      ],
      sample:{
        q:"Should city planners prioritise pedestrian zones over roads for private cars?",
        a:"In dense urban centres, definitely yes. For decades, many cities were built primarily around cars, which resulted in noise, air pollution and fragmented neighbourhoods. When streets are pedestrianised and paired with reliable public transit, foot traffic actually rises—benefiting local cafés and shops—while making the city far safer for children and older residents. Cars still have a role in rural areas, of course, but city centres should be designed for people first."
      }},
    {topic:"Sustainable Consumerism 可持续消费", related:"s18",
      questions:[
        "Why do people often choose cheap, disposable products over durable ones?",
        "Are younger consumers more environmentally conscious than older generations?",
        "How can governments or businesses encourage people to repair items instead of replacing them?",
        "Is ethical shopping realistic for people on a tight budget?"
      ],
      sample:{
        q:"How can governments or businesses encourage people to repair items instead of replacing them?",
        a:"Right now, repairing a broken appliance or phone is often almost as expensive as buying a brand-new one, which nudges people towards waste. Governments could pass 'right-to-repair' laws requiring manufacturers to make spare parts affordable and designs easier to open, and even offer tax breaks for local repair shops. On the business side, brands that offer lifetime warranties or trade-in refurbishment schemes can build genuine customer loyalty while cutting landfill waste."
      }},
    {topic:"Generational Gaps 代际差异", related:"s16",
      questions:[
        "What are the biggest differences in values between younger and older generations today?",
        "How can older people and younger people learn from each other?",
        "Has technology widened or narrowed the gap between generations?",
        "Why do some families struggle to communicate across generations?"
      ],
      sample:{
        q:"Has technology widened or narrowed the gap between generations?",
        a:"Curiously, it's done a bit of both. On one hand, video calls and family group chats have made it infinitely easier for grandparents to stay closely involved in their grandchildren's daily lives even from another city. On the other hand, fast-moving internet slang, short-video algorithms and online-only services can leave older adults feeling alienated or left behind. Bridging that divide takes patience—like younger relatives taking the time to walk seniors through new apps instead of just doing it for them."
      }},
    {topic:"Lifelong Learning & Adaptability 终身学习与技能迭代", related:"s20",
      questions:[
        "What motivates adults to keep learning new skills outside of formal schooling?",
        "Do you think self-directed learning is more effective than classroom instruction for adults?",
        "How should companies support employees who want to retrain for new roles?",
        "Will traditional four-year university degrees become less important in the future?"
      ],
      sample:{
        q:"Will traditional four-year university degrees become less important in the future?",
        a:"I don't think they'll become obsolete, especially in fields like medicine, law or engineering where rigorous foundational training is non-negotiable. That said, in fast-moving sectors like software, digital marketing or design, employers are already looking much more closely at portfolios, practical certifications and adaptability rather than just a university diploma. We're likely moving towards a blended system where degrees are complemented by shorter, targeted upskilling throughout a person's career."
      }}
  ]);

  window.SPEAKING.phrases = window.SPEAKING.phrases.concat([
    {title:"雅思安全地道习语 (Band 7.5+ Natural Idioms)", items:[
      {en:"it's night and day", cn:"天壤之别、截然不同（对比时极自然）"},
      {en:"let off steam", cn:"释放压力、发泄情绪"},
      {en:"over the moon", cn:"欣喜若狂、高兴极了"},
      {en:"with room to spare", cn:"绰绰有余、轻松达标"},
      {en:"force someone's hand", cn:"迫使某人不得不采取行动"},
      {en:"strike up a friendship / conversation", cn:"建立友谊 / 搭话聊起来"}
    ]},
    {title:"推测与展望未来 (Speculating About the Future)", items:[
      {en:"In all likelihood, we'll see a gradual shift towards...", cn:"十有八九，我们会看到逐渐转向……"},
      {en:"I wouldn't be surprised if ... became the norm within a decade.", cn:"如果……在十年内成为常态，我一点也不会惊讶。"},
      {en:"It's hard to predict with certainty, but my hunch is that...", cn:"很难确切预测，但我的直觉是……"},
      {en:"Provided that governments step in, ... could turn out to be very positive.", cn:"只要政府介入，……最终可能会非常积极。"},
      {en:"Over the long haul, I suspect ... will endure rather than vanish.", cn:"从长远来看，我猜……会延续下去而不是消失。"}
    ]},
    {title:"深度对比今昔变化 (Comparing Past & Present - Advanced)", items:[
      {en:"Back in my parents' day, ..., whereas nowadays...", cn:"在我父母那个年代……，而如今……"},
      {en:"There has been a noticeable shift away from ... towards ...", cn:"已经出现了从……转向……的明显趋势。"},
      {en:"What used to be considered a luxury is now taken for granted.", cn:"过去被视为奢侈品的东西，如今已习以为常。"},
      {en:"While the core tradition remains intact, the way people celebrate has evolved.", cn:"虽然核心传统依然完好，但人们庆祝的方式已经演变。"},
      {en:"Compared with even five years ago, the pace of change is staggering.", cn:"哪怕与五年前相比，变化的速度都令人惊叹。"}
    ]},
    {title:"委婉表达与软化观点 (Softening Strong Opinions)", items:[
      {en:"I'm inclined to think that..., though I can see why others disagree.", cn:"我倾向于认为……，尽管我能理解为什么别人不同意。"},
      {en:"It's not quite as black and white as people sometimes make out.", cn:"事情并不像人们有时说的那样非黑即白。"},
      {en:"I'd hesitate to say it's entirely bad, because...", cn:"我不敢说它完全是坏事，因为……"},
      {en:"Up to a point, that makes sense, yet...", cn:"在某种程度上那有道理，然而……"},
      {en:"Broadly speaking, ..., although there are obviously exceptions.", cn:"大体而言……，尽管显然存在例外。"}
    ]}
  ]);
})();

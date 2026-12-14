/* IELTS Journey - Grammar lessons (24 lessons, 4 levels) */
window.GRAMMAR = [
  {
    id: "g01", level: 1, title: "一般现在时与现在进行时", subtitle: "Present Simple vs Continuous",
    summary: "一般现在时表示习惯、事实和规律；现在进行时表示此刻或这段时间正在发生的动作。",
    content: `<h3>一、一般现在时 Present Simple</h3>
<p>一般现在时用来描述<b>经常发生的动作、习惯、客观事实和普遍真理</b>。主语是第三人称单数（he / she / it / 单数名词）时，动词要加 -s 或 -es，这是中国学生最容易漏掉的地方。</p>
<table><tr><th>句型</th><th>结构</th><th>例句</th></tr>
<tr><td>肯定句</td><td>主语 + 动词原形 / 动词-s</td><td>She <b>works</b> in a hospital.</td></tr>
<tr><td>否定句</td><td>主语 + don't / doesn't + 动词原形</td><td>He <b>doesn't like</b> coffee.</td></tr>
<tr><td>疑问句</td><td>Do / Does + 主语 + 动词原形？</td><td><b>Does</b> it <b>rain</b> a lot here?</td></tr></table>
<ul>
<li><b>I get up</b> at seven every morning. 我每天早上七点起床。（习惯）</li>
<li>Water <b>boils</b> at 100°C. 水在100摄氏度沸腾。（科学事实）</li>
<li>The museum <b>opens</b> at 9 a.m. 博物馆早上9点开门。（时间表）</li>
</ul>
<p>常见时间标志词：always, usually, often, sometimes, rarely, never, every day, on Mondays。</p>
<h3>二、现在进行时 Present Continuous</h3>
<p>结构：<b>am / is / are + 动词-ing</b>。表示<b>说话时正在进行</b>的动作，或<b>最近一段时间内</b>正在进行、暂时性的情况，以及正在变化的趋势。</p>
<ul>
<li>Look! The children <b>are playing</b> in the garden. 看！孩子们正在花园里玩。</li>
<li>I <b>am reading</b> a very interesting book this week. 这周我在读一本很有趣的书。（暂时）</li>
<li>The number of electric cars <b>is increasing</b> rapidly. 电动汽车数量正在迅速增加。（趋势）</li>
</ul>
<h3>三、二者对比</h3>
<table><tr><th>一般现在时</th><th>现在进行时</th></tr>
<tr><td>I <b>live</b> in Beijing.（长期居住）</td><td>I <b>am living</b> with my aunt this month.（暂时）</td></tr>
<tr><td>He <b>plays</b> football on Sundays.（习惯）</td><td>He <b>is playing</b> football now.（此刻）</td></tr></table>
<div class="tip"><b>易错点：</b>状态动词（know, like, love, want, believe, understand, belong, need, seem）一般<b>不用进行时</b>。不能说 I am knowing the answer，要说 I know the answer。</div>
<div class="example"><b>雅思提示：</b>小作文描述图表趋势时常用现在进行时：The proportion of elderly people <b>is rising</b>. 口语 Part 1 谈习惯用一般现在时：I usually <b>go</b> jogging in the evening.</div>`,
    quiz: [
      { q: "She ___ to school every day.", options: ["go", "goes", "going", "is go"], answer: 1, explain: "every day 表示习惯，用一般现在时；主语 she 是第三人称单数，动词加 -es。" },
      { q: "Listen! Someone ___ at the door.", options: ["knocks", "knock", "is knocking", "knocked"], answer: 2, explain: "Listen! 提示动作此刻正在发生，用现在进行时。" },
      { q: "Water ___ at 0°C.", options: ["freezes", "is freezing", "freeze", "froze"], answer: 0, explain: "客观事实、科学真理用一般现在时。" },
      { q: "I ___ what you mean.", options: ["am understanding", "understand", "understanding", "am understand"], answer: 1, explain: "understand 是状态动词，一般不用进行时。" },
      { q: "My brother ___ coffee. He prefers tea.", options: ["don't like", "isn't liking", "doesn't like", "not like"], answer: 2, explain: "第三人称单数否定用 doesn't + 动词原形；like 是状态动词不用进行时。" },
      { q: "The price of houses ___ these days.", options: ["goes up", "is going up", "go up", "went up"], answer: 1, explain: "these days 表示目前的变化趋势，用现在进行时。" },
      { q: "___ your father work at weekends?", options: ["Do", "Is", "Does", "Are"], answer: 2, explain: "一般现在时疑问句，主语 your father 是第三人称单数，用 Does。" },
      { q: "We ___ in a hotel this week because our flat is being repaired.", options: ["stay", "stays", "are staying", "stayed"], answer: 2, explain: "this week 且是暂时性的情况，用现在进行时。" }
    ]
  },
  {
    id: "g02", level: 1, title: "一般过去时与过去进行时", subtitle: "Past Simple vs Past Continuous",
    summary: "一般过去时讲过去完成的动作；过去进行时讲过去某一时刻正在进行的动作，常作为背景。",
    content: `<h3>一、一般过去时 Past Simple</h3>
<p>表示<b>过去某个时间发生并已结束</b>的动作或状态。规则动词加 -ed，不规则动词需要单独记忆（go-went, see-saw, take-took, write-wrote）。</p>
<table><tr><th>句型</th><th>结构</th><th>例句</th></tr>
<tr><td>肯定句</td><td>主语 + 动词过去式</td><td>I <b>visited</b> London in 2019.</td></tr>
<tr><td>否定句</td><td>主语 + didn't + 动词原形</td><td>She <b>didn't go</b> to the party.</td></tr>
<tr><td>疑问句</td><td>Did + 主语 + 动词原形？</td><td><b>Did</b> you <b>see</b> the film?</td></tr></table>
<p>时间标志词：yesterday, last week, two years ago, in 2010, when I was a child。</p>
<ul>
<li>Shakespeare <b>wrote</b> many famous plays. 莎士比亚写了许多著名的剧本。</li>
<li>We <b>went</b> to the beach last summer. 去年夏天我们去了海边。</li>
</ul>
<h3>二、过去进行时 Past Continuous</h3>
<p>结构：<b>was / were + 动词-ing</b>。表示<b>过去某一时刻或某段时间正在进行</b>的动作。</p>
<ul>
<li>At 8 o'clock last night, I <b>was doing</b> my homework. 昨晚8点我正在做作业。</li>
<li>While my mother <b>was cooking</b>, my father <b>was watching</b> TV. 妈妈在做饭的时候，爸爸在看电视。（两个同时进行的动作）</li>
</ul>
<h3>三、两种时态的配合</h3>
<p>一个较长的背景动作（过去进行时）被一个短暂动作（一般过去时）打断：</p>
<ul>
<li>I <b>was walking</b> home <b>when</b> it <b>started</b> to rain. 我正走回家时开始下雨了。</li>
<li><b>While</b> they <b>were playing</b> football, John <b>hurt</b> his leg. 他们踢球时，约翰伤了腿。</li>
</ul>
<div class="tip"><b>易错点：</b>did 后面一定接动词原形：Did you went? ✗ → Did you go? ✓。另外 when 后常接短动作（一般过去时），while 后常接长动作（过去进行时）。</div>
<div class="example"><b>雅思提示：</b>口语 Part 2 讲故事、描述经历时，过去进行时用来"铺背景"会让叙述更生动：It was a sunny afternoon and I was sitting in a café when I suddenly saw an old friend.</div>`,
    quiz: [
      { q: "I ___ my keys yesterday.", options: ["lose", "lost", "was losing", "have lose"], answer: 1, explain: "yesterday 表示过去的时间，短暂完成的动作用一般过去时，lose 的过去式是 lost。" },
      { q: "What ___ you doing at 9 p.m. last night?", options: ["did", "was", "were", "are"], answer: 2, explain: "过去某一时刻正在进行，用过去进行时；主语 you 用 were。" },
      { q: "She ___ a shower when the phone rang.", options: ["had", "was having", "has", "is having"], answer: 1, explain: "长动作（洗澡）被短动作（电话响）打断，长动作用过去进行时。" },
      { q: "Did you ___ the news this morning?", options: ["heard", "hear", "hearing", "hears"], answer: 1, explain: "Did 后接动词原形。" },
      { q: "While I ___ TV, my sister was reading.", options: ["watched", "was watching", "watch", "am watching"], answer: 1, explain: "while 连接两个同时进行的过去动作，都用过去进行时。" },
      { q: "Columbus ___ America in 1492.", options: ["reached", "was reaching", "reaches", "has reached"], answer: 0, explain: "历史事件、有明确过去时间，用一般过去时。" },
      { q: "They ___ to the cinema last weekend.", options: ["didn't went", "don't go", "didn't go", "weren't go"], answer: 2, explain: "一般过去时否定：didn't + 动词原形。" },
      { q: "When I arrived, the guests ___ dinner.", options: ["ate", "were eating", "eat", "are eating"], answer: 1, explain: "我到达时客人们正在吃饭，表示过去某时刻正在进行的动作。" }
    ]
  },
  {
    id: "g03", level: 1, title: "现在完成时", subtitle: "Present Perfect",
    summary: "现在完成时连接过去与现在：过去的动作对现在有影响，或动作从过去持续到现在。",
    content: `<h3>一、结构</h3>
<p><b>have / has + 过去分词</b>（done）。规则动词过去分词与过去式相同（worked），不规则动词需记忆（go-gone, see-seen, eat-eaten, write-written）。</p>
<table><tr><th>句型</th><th>例句</th></tr>
<tr><td>肯定</td><td>I <b>have finished</b> my homework.</td></tr>
<tr><td>否定</td><td>She <b>hasn't seen</b> that film.</td></tr>
<tr><td>疑问</td><td><b>Have</b> you ever <b>been</b> to Paris?</td></tr></table>
<h3>二、三大用法</h3>
<p><b>1. 经历</b>：到目前为止的人生经历，常与 ever, never, before, once, twice 连用。</p>
<ul><li>I <b>have never tried</b> sushi. 我从没吃过寿司。</li></ul>
<p><b>2. 结果</b>：过去的动作对现在造成影响，常与 just, already, yet 连用。</p>
<ul><li>I <b>have lost</b> my wallet. 我把钱包丢了。（现在还没有钱包）</li>
<li>Have you finished <b>yet</b>? 你做完了吗？</li></ul>
<p><b>3. 持续</b>：从过去持续到现在，常与 for（一段时间）、since（起点）连用。</p>
<ul><li>We <b>have lived</b> here <b>for</b> ten years. 我们在这里住了十年。</li>
<li>She <b>has worked</b> here <b>since</b> 2018. 她从2018年起就在这里工作。</li></ul>
<h3>三、与一般过去时的区别</h3>
<table><tr><th>一般过去时</th><th>现在完成时</th></tr>
<tr><td>只讲过去，有明确过去时间</td><td>强调与现在的联系，无具体过去时间</td></tr>
<tr><td>I <b>saw</b> him yesterday.</td><td>I <b>have seen</b> him before.</td></tr></table>
<div class="tip"><b>易错点：</b>① 现在完成时不能与 yesterday, last year, in 2010, ago 等明确过去时间连用。② 短暂动词（buy, die, leave, join）不能与 for/since 连用，要换成延续性表达：He has died for 3 years ✗ → He has been dead for 3 years ✓。③ have been to（去过，已回来）≠ have gone to（去了，还没回来）。</div>
<div class="example"><b>雅思提示：</b>大作文开头描述社会变化很常用：In recent years, the internet <b>has transformed</b> the way people communicate. 小作文描述到某时为止的变化：Since 2000, the figure <b>has doubled</b>.</div>`,
    quiz: [
      { q: "I ___ this film three times.", options: ["see", "saw", "have seen", "am seeing"], answer: 2, explain: "表示到目前为止的经历次数，用现在完成时。" },
      { q: "She has lived in Shanghai ___ 2015.", options: ["for", "since", "in", "from"], answer: 1, explain: "2015 是时间起点，用 since。" },
      { q: "We ___ to the zoo last Sunday.", options: ["have gone", "went", "have been", "go"], answer: 1, explain: "last Sunday 是明确过去时间，用一般过去时。" },
      { q: "Have you finished your essay ___?", options: ["already", "just", "yet", "ever"], answer: 2, explain: "yet 用于疑问句和否定句末尾，表示'已经……了吗'。" },
      { q: "Tom isn't here. He ___ to the library.", options: ["has been", "has gone", "went", "goes"], answer: 1, explain: "has gone to 表示去了某地还没回来，与'他不在这里'相符。" },
      { q: "My grandfather ___ for five years.", options: ["has died", "died", "has been dead", "is dying"], answer: 2, explain: "die 是短暂动词，不能与 for 连用，要用 has been dead。" },
      { q: "In recent years, smartphones ___ an essential part of our lives.", options: ["became", "have become", "become", "are becoming"], answer: 1, explain: "in recent years 常与现在完成时连用，表示到现在为止的变化。" },
      { q: "How long ___ you known each other?", options: ["do", "did", "have", "are"], answer: 2, explain: "How long 询问从过去持续到现在的时间，用现在完成时 have known。" }
    ]
  },
  {
    id: "g04", level: 1, title: "将来时的多种表达", subtitle: "Future Forms: will / be going to / Present Continuous",
    summary: "will 表示临时决定和预测；be going to 表示计划和有迹象的预测；现在进行时表示已安排好的事。",
    content: `<h3>一、will + 动词原形</h3>
<p>用于：<b>说话时临时做出的决定、主观预测、承诺和提议</b>。</p>
<ul>
<li>The phone is ringing. I'<b>ll answer</b> it. 电话响了，我去接。（临时决定）</li>
<li>I think robots <b>will replace</b> many jobs in the future. 我认为机器人将来会取代许多工作。（主观预测）</li>
<li>I <b>will help</b> you, I promise. 我会帮你的，我保证。（承诺）</li>
</ul>
<h3>二、be going to + 动词原形</h3>
<p>用于：<b>事先打算好的计划</b>，以及<b>根据眼前迹象做出的预测</b>。</p>
<ul>
<li>I<b>'m going to study</b> abroad next year. 我打算明年出国留学。（计划）</li>
<li>Look at those dark clouds! It<b>'s going to rain</b>. 看那些乌云，要下雨了。（有迹象）</li>
</ul>
<h3>三、现在进行时表将来</h3>
<p>用于<b>已经安排好的个人活动</b>（时间、地点、人都定了），常带将来时间状语。</p>
<ul><li>I<b>'m meeting</b> my teacher at 3 p.m. tomorrow. 我明天下午三点要见老师。</li></ul>
<h3>四、一般现在时表将来</h3>
<p>用于<b>时间表、日程表</b>（火车、航班、课程）。</p>
<ul><li>The train <b>leaves</b> at 6:30 tomorrow morning. 火车明早6:30开。</li></ul>
<table><tr><th>形式</th><th>核心含义</th><th>例句</th></tr>
<tr><td>will</td><td>临时决定 / 预测 / 承诺</td><td>I'll call you later.</td></tr>
<tr><td>be going to</td><td>计划 / 有迹象的预测</td><td>She's going to have a baby.</td></tr>
<tr><td>现在进行时</td><td>已安排的事</td><td>We're flying to Rome on Friday.</td></tr>
<tr><td>一般现在时</td><td>时间表</td><td>The class starts at 8.</td></tr></table>
<div class="tip"><b>易错点：</b>在 if, when, as soon as, before, after, until 引导的时间/条件状语从句中，用<b>一般现在时</b>代替将来时（主将从现）：I will call you when I <b>arrive</b>（不是 will arrive）。</div>
<div class="example"><b>雅思提示：</b>小作文预测类图表（2030年预计数据）常用：The population <b>is expected to</b> reach 10 million by 2030. / The figure <b>is projected to</b> rise. 也可用 will + 动词：Sales <b>will</b> probably <b>peak</b> in 2025.</div>`,
    quiz: [
      { q: "A: I'm thirsty. B: Wait, I ___ you some water.", options: ["get", "'ll get", "'m going to get", "got"], answer: 1, explain: "说话时临时做出的决定用 will。" },
      { q: "Look at that man! He ___ fall off the ladder.", options: ["will", "is going to", "falls", "is falling to"], answer: 1, explain: "根据眼前迹象预测，用 be going to。" },
      { q: "I ___ my dentist at 10 tomorrow. It's all arranged.", options: ["see", "will see", "am seeing", "saw"], answer: 2, explain: "已经安排好的个人活动，用现在进行时表将来。" },
      { q: "The flight to London ___ at 7:15 tonight.", options: ["departs", "is going to depart", "departed", "will be depart"], answer: 0, explain: "时间表上的事用一般现在时表将来。" },
      { q: "I'll phone you as soon as I ___ home.", options: ["will get", "get", "got", "am going to get"], answer: 1, explain: "as soon as 引导时间状语从句，主将从现，用一般现在时。" },
      { q: "She has bought some paint. She ___ paint her room.", options: ["will", "is going to", "paints", "painted"], answer: 1, explain: "已经买了油漆，说明是事先的计划，用 be going to。" },
      { q: "By 2050, the world population ___ to reach 9.7 billion.", options: ["expects", "is expected", "will expect", "expected"], answer: 1, explain: "be expected to 是雅思小作文预测的常用表达，人口是'被预计'的，用被动。" },
      { q: "If it ___ tomorrow, we will stay at home.", options: ["will rain", "rains", "rained", "is going to rain"], answer: 1, explain: "if 条件状语从句中用一般现在时表将来。" }
    ]
  },
  {
    id: "g05", level: 1, title: "名词、冠词与可数/不可数", subtitle: "Nouns, Articles & Countable/Uncountable",
    summary: "分清可数与不可数名词，掌握 a/an/the/零冠词 的用法，是写出地道英语的基础。",
    content: `<h3>一、可数名词与不可数名词</h3>
<p><b>可数名词</b>可以直接用数字修饰，有单复数（a book, two books）。<b>不可数名词</b>没有复数形式，不能直接加 a/an。中文没有这种区分，所以要特别注意。</p>
<table><tr><th>常见不可数名词（易错）</th><th>正确的计数方式</th></tr>
<tr><td>information, advice, news</td><td>a piece of advice / some information</td></tr>
<tr><td>furniture, equipment, luggage</td><td>a piece of furniture</td></tr>
<tr><td>research, knowledge, homework</td><td>do some research</td></tr>
<tr><td>traffic, pollution, evidence</td><td>heavy traffic（不说 a heavy traffic）</td></tr></table>
<p>修饰词也不同：many / a few / few + 可数复数；much / a little / little + 不可数；a lot of / some / any 两者都可。</p>
<h3>二、不定冠词 a / an</h3>
<p>用于<b>第一次提到</b>的<b>单数可数名词</b>，或表示"一个、某一类"。an 用于<b>元音音素</b>开头的词（看发音不是字母）：an hour, an honest man, a university, a European country。</p>
<h3>三、定冠词 the</h3>
<ul>
<li>再次提到：I saw <b>a</b> cat. <b>The</b> cat was black. 我看见一只猫，那只猫是黑色的。</li>
<li>独一无二：<b>the</b> sun, <b>the</b> internet, <b>the</b> environment</li>
<li>特指（有修饰语限定）：<b>the</b> book on the desk 桌上的那本书</li>
<li>最高级、序数词：<b>the</b> best, <b>the</b> first</li>
<li>乐器、江河海洋、国家全称：play <b>the</b> piano, <b>the</b> Yangtze River, <b>the</b> United States</li>
</ul>
<h3>四、零冠词</h3>
<p>泛指复数或不可数名词时<b>不用冠词</b>：<b>Children</b> need love. 孩子需要爱。<b>Technology</b> changes our lives. 科技改变生活。三餐、球类、学科前也不用：have lunch, play football, study maths。</p>
<div class="tip"><b>易错点：</b>① informations, advices, furnitures 都是错的。② 单数可数名词不能"裸奔"：I am student ✗ → I am <b>a</b> student ✓。③ 泛指时不要乱加 the：The money is not everything ✗ → Money is not everything ✓。</div>
<div class="example"><b>雅思提示：</b>写作中单数可数名词泛指一类时，用"复数"最安全：Teenagers should... 比 A teenager should... 更自然。冠词错误是考官最常扣分的"语法准确性"问题之一。</div>`,
    quiz: [
      { q: "Can you give me some ___ about studying abroad?", options: ["advices", "advice", "an advice", "advise"], answer: 1, explain: "advice 是不可数名词，没有复数，也不能加 an。advise 是动词。" },
      { q: "He is ___ honest boy.", options: ["a", "an", "the", "/"], answer: 1, explain: "honest 的 h 不发音，以元音音素开头，用 an。" },
      { q: "She studies at ___ university in Canada.", options: ["an", "a", "the", "/"], answer: 1, explain: "university 以辅音音素 /j/ 开头，用 a。" },
      { q: "___ is one of the biggest problems in big cities.", options: ["The traffic jam", "Traffic", "A traffic", "Traffics"], answer: 1, explain: "泛指交通问题，traffic 不可数，用零冠词。" },
      { q: "How ___ furniture did you buy?", options: ["many", "much", "few", "a few"], answer: 1, explain: "furniture 不可数，用 much 修饰。" },
      { q: "I bought a dictionary yesterday. ___ dictionary is very useful.", options: ["A", "The", "An", "/"], answer: 1, explain: "第二次提到同一事物用 the。" },
      { q: "My sister plays ___ violin very well.", options: ["a", "/", "the", "an"], answer: 2, explain: "play + the + 乐器。" },
      { q: "Which sentence is correct?", options: ["I need some informations.", "He gave me a useful information.", "She did a lot of research.", "We bought new furnitures."], answer: 2, explain: "research 不可数，a lot of research 正确；information 和 furniture 都不可数，不能加 -s 或 a。" }
    ]
  },
  {
    id: "g06", level: 1, title: "形容词与副词的比较级和最高级", subtitle: "Comparatives & Superlatives",
    summary: "掌握比较级和最高级的构成与句型，是描述数据、对比观点的必备工具。",
    content: `<h3>一、构成规则</h3>
<table><tr><th>类型</th><th>比较级</th><th>最高级</th></tr>
<tr><td>单音节词</td><td>tall → taller</td><td>the tallest</td></tr>
<tr><td>以 e 结尾</td><td>large → larger</td><td>the largest</td></tr>
<tr><td>辅音+y 结尾</td><td>easy → easier</td><td>the easiest</td></tr>
<tr><td>重读闭音节双写</td><td>big → bigger</td><td>the biggest</td></tr>
<tr><td>多音节词</td><td>important → more important</td><td>the most important</td></tr>
<tr><td>不规则</td><td>good/well → better; bad → worse; many/much → more; little → less; far → farther/further</td><td>best; worst; most; least; farthest/furthest</td></tr></table>
<h3>二、常用句型</h3>
<ul>
<li>A + 比较级 + than + B：Shanghai is <b>bigger than</b> Hangzhou. 上海比杭州大。</li>
<li>as + 原级 + as：He is <b>as tall as</b> his father. 他和他父亲一样高。</li>
<li>not as/so + 原级 + as：This film is <b>not as good as</b> the book. 电影不如原著好。</li>
<li>the + 最高级 + in/of：She is <b>the smartest</b> student <b>in</b> our class.</li>
<li>越……越……：<b>The more</b> you practise, <b>the better</b> you become. 练得越多，进步越大。</li>
<li>比较级 and 比较级：The city is getting <b>bigger and bigger</b>. 城市越来越大。</li>
<li>倍数：Country A produces <b>three times as much</b> rice <b>as</b> country B. / <b>twice the size of</b>...</li>
</ul>
<h3>三、修饰比较级</h3>
<p>可用 much, far, a lot, even, slightly, a little 修饰比较级，<b>不能用 very</b>：much <b>better</b>（✓）very better（✗）。</p>
<div class="tip"><b>易错点：</b>① 不要双重比较：more easier ✗。② 比较对象要一致：The population of China is larger than <b>that of</b> Japan（不能直接 than Japan，要比"人口"与"人口"）。复数用 those。③ less 修饰不可数，fewer 修饰可数：fewer cars, less pollution。</div>
<div class="example"><b>雅思提示：</b>小作文高频表达：<b>significantly higher than</b>, <b>slightly lower than</b>, <b>the highest proportion</b>, <b>almost twice as many</b>... as。善用倍数和修饰词能让数据对比更精准。</div>`,
    quiz: [
      { q: "This question is ___ than that one.", options: ["easyer", "more easy", "easier", "more easier"], answer: 2, explain: "辅音+y 结尾变 y 为 i 加 -er：easier；不要双重比较。" },
      { q: "She is the ___ student in our class.", options: ["most clever", "cleverest", "more clever", "cleverer"], answer: 1, explain: "the + 最高级，clever 常用 cleverest。" },
      { q: "The weather today is ___ better than yesterday.", options: ["very", "much", "more", "most"], answer: 1, explain: "修饰比较级用 much, far, even 等，不用 very。" },
      { q: "The ___ you read, the more you learn.", options: ["much", "most", "more", "many"], answer: 2, explain: "the + 比较级..., the + 比较级... 表示'越……越……'。" },
      { q: "The climate of Guangzhou is warmer than ___ of Harbin.", options: ["it", "that", "those", "one"], answer: 1, explain: "比较对象要一致，用 that 指代单数/不可数的 the climate。" },
      { q: "There are ___ cars on the road on Sundays.", options: ["less", "fewer", "little", "much"], answer: 1, explain: "cars 是可数名词复数，用 fewer。" },
      { q: "My room is ___ as yours.", options: ["twice as big", "twice bigger", "two times big", "twice the bigger"], answer: 0, explain: "倍数 + as + 原级 + as 结构：twice as big as。" },
      { q: "Living costs in cities are rising ___.", options: ["more and more high", "higher and higher", "high and high", "the higher"], answer: 1, explain: "比较级 and 比较级 表示'越来越……'：higher and higher。" }
    ]
  },
  {
    id: "g07", level: 1, title: "情态动词", subtitle: "Modal Verbs",
    summary: "情态动词表达能力、许可、义务、建议和可能性，后接动词原形。",
    content: `<h3>一、基本特点</h3>
<p>情态动词（can, could, may, might, must, should, will, would, have to）<b>没有人称变化</b>，后面一律接<b>动词原形</b>：She can swim（不是 cans swims）。</p>
<h3>二、按功能分类</h3>
<table><tr><th>功能</th><th>情态动词</th><th>例句</th></tr>
<tr><td>能力</td><td>can / could / be able to</td><td>I <b>can</b> speak English. 我会说英语。</td></tr>
<tr><td>许可</td><td>can / could / may</td><td><b>May</b> I come in? 我可以进来吗？</td></tr>
<tr><td>义务（必须）</td><td>must / have to</td><td>You <b>must</b> wear a seatbelt. 你必须系安全带。</td></tr>
<tr><td>禁止</td><td>mustn't / can't</td><td>You <b>mustn't</b> smoke here. 这里禁止吸烟。</td></tr>
<tr><td>不必</td><td>don't have to / needn't</td><td>You <b>don't have to</b> come. 你不必来。</td></tr>
<tr><td>建议</td><td>should / ought to</td><td>You <b>should</b> see a doctor. 你应该去看医生。</td></tr>
<tr><td>可能性</td><td>must &gt; may / might / could &gt; can't</td><td>He <b>might</b> be at home. 他可能在家。</td></tr></table>
<h3>三、must 与 have to</h3>
<p>must 多表示<b>说话人主观</b>认为必须；have to 多表示<b>客观要求</b>（规定、环境所迫）。I <b>have to</b> wear a uniform at school. 学校要求我穿校服。</p>
<h3>四、表推测的程度</h3>
<ul>
<li>He <b>must</b> be tired after the long journey. 他长途旅行后一定累了。（几乎肯定）</li>
<li>She <b>may / might</b> be busy. 她可能很忙。（不确定）</li>
<li>That <b>can't</b> be true! 那不可能是真的！（肯定否定）</li>
</ul>
<div class="tip"><b>易错点：</b>① mustn't（禁止）≠ don't have to（不必）。② 情态动词后不能接 to（ought to, have to 除外）：You should to study ✗。③ 推测否定用 can't，不用 mustn't：He mustn't be at home ✗ → He can't be at home ✓。</div>
<div class="example"><b>雅思提示：</b>大作文提建议时，用 should 之外还可以用：Governments <b>ought to</b> invest more in public transport. / Parents <b>could</b> encourage... 用 may/might/could 还能让观点更委婉（Level 4 会详细讲 hedging）。</div>`,
    quiz: [
      { q: "You ___ smoke in the hospital. It's against the rules.", options: ["don't have to", "mustn't", "needn't", "may not have to"], answer: 1, explain: "表示禁止用 mustn't。" },
      { q: "Tomorrow is Sunday. You ___ get up early.", options: ["mustn't", "don't have to", "can't", "shouldn't to"], answer: 1, explain: "表示'不必'用 don't have to。" },
      { q: "She ___ speak three languages when she was ten.", options: ["can", "could", "may", "must"], answer: 1, explain: "过去的能力用 could。" },
      { q: "You look ill. You ___ see a doctor.", options: ["should", "may", "can't", "mustn't"], answer: 0, explain: "提建议用 should。" },
      { q: "He has worked for 12 hours. He ___ be exhausted.", options: ["can't", "must", "mustn't", "needn't"], answer: 1, explain: "根据事实做出肯定推测用 must。" },
      { q: "That ___ be Mr Li. He went to Beijing yesterday.", options: ["mustn't", "can't", "needn't", "shouldn't"], answer: 1, explain: "肯定的否定推测用 can't。" },
      { q: "Which sentence is correct?", options: ["She cans play the piano.", "You should to rest.", "He might come later.", "They must to leave now."], answer: 2, explain: "情态动词无人称变化，后接动词原形。might come 正确。" },
      { q: "In my school, we ___ wear uniforms every day. It's a school rule.", options: ["have to", "may", "might", "could"], answer: 0, explain: "学校规定，属于客观要求，用 have to。" }
    ]
  },
  {
    id: "g08", level: 2, title: "被动语态", subtitle: "The Passive Voice",
    summary: "被动语态强调动作的承受者，是学术写作和图表描述中极其常用的结构。",
    content: `<h3>一、什么时候用被动？</h3>
<p>当我们<b>不知道、不关心或不必说出</b>动作的执行者，或者想<b>强调动作的承受者</b>时，用被动语态。学术英语和雅思写作中被动语态非常常见，因为它显得客观。</p>
<ul>
<li>My bike <b>was stolen</b> last night. 我的自行车昨晚被偷了。（不知道是谁偷的）</li>
<li>English <b>is spoken</b> in many countries. 很多国家都说英语。</li>
<li>The Great Wall <b>was built</b> over 2,000 years ago. 长城建于两千多年前。</li>
</ul>
<h3>二、基本结构：be + 过去分词</h3>
<table><tr><th>时态</th><th>被动结构</th><th>例句</th></tr>
<tr><td>一般现在时</td><td>am/is/are + done</td><td>Cars <b>are made</b> in this factory.</td></tr>
<tr><td>一般过去时</td><td>was/were + done</td><td>The letter <b>was sent</b> yesterday.</td></tr>
<tr><td>现在进行时</td><td>am/is/are being + done</td><td>The road <b>is being repaired</b>.</td></tr>
<tr><td>现在完成时</td><td>have/has been + done</td><td>The work <b>has been finished</b>.</td></tr>
<tr><td>一般将来时</td><td>will be + done</td><td>The results <b>will be announced</b> soon.</td></tr>
<tr><td>情态动词</td><td>can/must/should be + done</td><td>Plastic <b>should be recycled</b>.</td></tr></table>
<h3>三、主动变被动</h3>
<p>主动：The teacher <b>marks</b> the papers. → 被动：The papers <b>are marked</b> (by the teacher).</p>
<p>步骤：① 宾语变主语 ② be 的时态与原句一致 ③ 动词变过去分词 ④ 需要时用 by 引出执行者。</p>
<h3>四、特殊结构</h3>
<ul>
<li>It is said / believed / reported that...：<b>It is believed that</b> exercise improves memory. 人们相信运动能提高记忆力。</li>
<li>be said to do：He <b>is said to</b> be the richest man in town. 据说他是镇上最富有的人。</li>
<li>make/see/hear sb do 变被动要加 to：He was made <b>to</b> wait for an hour.</li>
</ul>
<div class="tip"><b>易错点：</b>① 不及物动词没有被动：happen, occur, appear, disappear, rise, fall。The accident was happened ✗ → The accident happened ✓。② 不要漏掉 be：The house built in 1990 ✗（作谓语时）→ The house was built in 1990 ✓。</div>
<div class="example"><b>雅思提示：</b>小作文流程图（process）几乎全部用被动：First, the raw materials <b>are collected</b>. They <b>are</b> then <b>washed</b> and <b>crushed</b>. 大作文用 It is widely believed that... 引出观点非常地道。</div>`,
    quiz: [
      { q: "This bridge ___ in 1937.", options: ["built", "was built", "is built", "has built"], answer: 1, explain: "桥是被建造的，且发生在过去，用一般过去时的被动：was built。" },
      { q: "A new hospital ___ in our town at the moment.", options: ["is building", "is being built", "has built", "builds"], answer: 1, explain: "at the moment 表示正在进行，现在进行时被动：is being built。" },
      { q: "The accident ___ at midnight.", options: ["was happened", "happened", "was happening by", "is happened"], answer: 1, explain: "happen 是不及物动词，没有被动语态。" },
      { q: "Waste paper should ___.", options: ["recycle", "be recycled", "recycled", "being recycled"], answer: 1, explain: "情态动词被动：should be + 过去分词。" },
      { q: "___ that the new policy will reduce pollution.", options: ["It is hoped", "It hopes", "People is hoped", "It is hoping"], answer: 0, explain: "It is hoped/believed/said that... 是常用的被动句型。" },
      { q: "So far, more than 100 trees ___ planted.", options: ["were", "have been", "are being", "will"], answer: 1, explain: "so far 用现在完成时，被动：have been planted。" },
      { q: "The boy was made ___ the room again.", options: ["clean", "to clean", "cleaning", "cleaned"], answer: 1, explain: "make sb do 变被动后要补出 to：be made to do。" },
      { q: "In the process, the leaves ___ and then dried in the sun.", options: ["collect", "are collected", "collecting", "have collect"], answer: 1, explain: "流程描述中物品是被处理的，用一般现在时被动。" }
    ]
  },
  {
    id: "g09", level: 2, title: "过去完成时", subtitle: "Past Perfect",
    summary: "过去完成时表示'过去的过去'，即在过去某一时间或动作之前已经完成的事。",
    content: `<h3>一、结构与含义</h3>
<p>结构：<b>had + 过去分词</b>（所有人称都用 had）。它表示在<b>过去某个时间点或某个过去动作之前</b>就已经发生的事情，俗称"过去的过去"。</p>
<ul>
<li>When I arrived at the station, the train <b>had</b> already <b>left</b>. 我到车站时，火车已经开走了。（火车先开走，我后到）</li>
<li>By the end of 2020, she <b>had visited</b> 30 countries. 到2020年底，她已经去过30个国家了。</li>
</ul>
<h3>二、时间轴理解</h3>
<table><tr><th>先发生</th><th>后发生</th></tr>
<tr><td>过去完成时 had done</td><td>一般过去时 did</td></tr>
<tr><td>She <b>had finished</b> dinner</td><td>before I <b>called</b> her.</td></tr>
<tr><td>I <b>had never seen</b> snow</td><td>until I <b>moved</b> to Harbin.</td></tr></table>
<h3>三、常见标志</h3>
<ul>
<li><b>by + 过去时间</b>：By 1990, the company <b>had opened</b> 50 stores.</li>
<li><b>before / after / when / by the time</b> + 过去时从句</li>
<li><b>hardly...when / no sooner...than</b>：I <b>had</b> no sooner <b>sat</b> down than the phone rang. 我刚坐下电话就响了。</li>
<li>间接引语中：She said she <b>had lost</b> her key. 她说她丢了钥匙。</li>
<li>表示未实现的愿望：I <b>had hoped</b> to pass the exam. 我本希望通过考试的。</li>
</ul>
<h3>四、什么时候可以不用？</h3>
<p>如果用 before / after 已经清楚地表达了先后顺序，也可以都用一般过去时：After he <b>finished</b> his work, he <b>went</b> home。但按事件顺序叙述时不需要过去完成时。</p>
<div class="tip"><b>易错点：</b>过去完成时必须有一个"过去的参照点"。没有过去参照点时不要滥用：I had gone to Beijing last year ✗ → I went to Beijing last year ✓。</div>
<div class="example"><b>雅思提示：</b>小作文描述过去时间段的数据变化时：<b>By 2010, the number had risen to</b> 5 million. 口语讲经历时：I <b>had never tried</b> skiing before that trip, so I was really nervous.</div>`,
    quiz: [
      { q: "When we got to the cinema, the film ___.", options: ["already started", "has already started", "had already started", "already starts"], answer: 2, explain: "电影开始在我们到达之前，是过去的过去，用过去完成时。" },
      { q: "By the end of last year, we ___ 500 English words.", options: ["learned", "had learned", "have learned", "learn"], answer: 1, explain: "by + 过去时间，用过去完成时。" },
      { q: "She told me she ___ the book twice.", options: ["reads", "has read", "had read", "is reading"], answer: 2, explain: "间接引语中，主句是过去时，从句中'已经读过'要退一步用过去完成时。" },
      { q: "I ___ never seen the sea before I went to Qingdao.", options: ["have", "had", "was", "did"], answer: 1, explain: "看海这件事在去青岛之前，用过去完成时 had seen。" },
      { q: "He had no sooner arrived home ___ it began to rain.", options: ["when", "than", "then", "that"], answer: 1, explain: "固定搭配 no sooner...than。" },
      { q: "By 2015, the population of the city ___ to 8 million.", options: ["has grown", "had grown", "grows", "was growing"], answer: 1, explain: "by + 过去时间点，表示到那时为止已完成，用过去完成时。" },
      { q: "Which sentence is correct?", options: ["I had visited my aunt yesterday.", "After I had finished my homework, I watched TV.", "She has left when I arrived.", "He had went home."], answer: 1, explain: "完成作业在看电视之前，用过去完成时正确。A 没有过去参照点；C 应用 had left；D 应为 had gone。" },
      { q: "We ___ to finish the project on time, but we failed.", options: ["have hoped", "had hoped", "hope", "are hoping"], answer: 1, explain: "had hoped 表示过去本来希望但没实现。" }
    ]
  },
  {
    id: "g10", level: 2, title: "条件句（零、一、二类）", subtitle: "Conditionals 0, 1, 2",
    summary: "零条件句讲规律，第一条件句讲真实可能，第二条件句讲与现在相反的假设。",
    content: `<h3>一、零条件句 Zero Conditional：普遍规律</h3>
<p>结构：<b>If + 一般现在时, 一般现在时</b>。表示科学事实或必然结果，if 可以换成 when。</p>
<ul><li>If you <b>heat</b> ice, it <b>melts</b>. 如果加热冰，它就会融化。</li>
<li>If people <b>don't sleep</b> enough, they <b>feel</b> tired. 人睡眠不足就会感到疲惫。</li></ul>
<h3>二、第一条件句 First Conditional：真实可能</h3>
<p>结构：<b>If + 一般现在时, will + 动词原形</b>。表示将来<b>很有可能发生</b>的情况及其结果。</p>
<ul><li>If it <b>rains</b> tomorrow, we <b>will stay</b> at home. 如果明天下雨，我们就待在家。</li>
<li>If you <b>study</b> hard, you <b>will get</b> a high score. 如果你努力学习，就会取得高分。</li></ul>
<h3>三、第二条件句 Second Conditional：与现在/将来相反的假设</h3>
<p>结构：<b>If + 一般过去时, would/could/might + 动词原形</b>。表示<b>不真实或不太可能</b>的情况。be 动词常用 were（所有人称）。</p>
<ul><li>If I <b>were</b> you, I <b>would</b> accept the offer. 如果我是你，我会接受这个工作。</li>
<li>If I <b>had</b> a million dollars, I <b>would travel</b> around the world. 如果我有一百万美元，我会环游世界。（实际上没有）</li></ul>
<table><tr><th>类型</th><th>if 从句</th><th>主句</th><th>含义</th></tr>
<tr><td>零</td><td>do/does</td><td>do/does</td><td>规律、事实</td></tr>
<tr><td>第一</td><td>do/does</td><td>will do</td><td>真实可能</td></tr>
<tr><td>第二</td><td>did / were</td><td>would do</td><td>与现在相反 / 不太可能</td></tr></table>
<h3>四、其他条件连词</h3>
<p><b>unless</b> = if...not：Unless you hurry, you'll miss the bus. 除非你快点，否则会错过公交。<b>as long as / provided that</b>（只要）：You can borrow it <b>as long as</b> you return it.</p>
<div class="tip"><b>易错点：</b>① 第一条件句的 if 从句不用 will：If it will rain ✗。② 第二条件句的主句不能用 will：If I were rich, I will buy... ✗ → would buy ✓。③ unless 本身就是否定，不要再加 not。</div>
<div class="example"><b>雅思提示：</b>大作文论证时第一、二条件句非常有用：<b>If governments imposed</b> higher taxes on sugary drinks, consumption <b>would</b> probably <b>fall</b>. 口语 Part 3 回答假设性问题（What would you do if...?）必用第二条件句。</div>`,
    quiz: [
      { q: "If you mix red and yellow, you ___ orange.", options: ["get", "will got", "would get", "got"], answer: 0, explain: "颜色混合是普遍规律，用零条件句，主从句都用一般现在时。" },
      { q: "If it ___ sunny tomorrow, we'll go hiking.", options: ["will be", "is", "was", "were"], answer: 1, explain: "第一条件句，if 从句用一般现在时表将来。" },
      { q: "If I ___ you, I would apologise to her.", options: ["am", "was being", "were", "will be"], answer: 2, explain: "与现在事实相反的假设，be 动词用 were。" },
      { q: "If I had more free time, I ___ learn to play the guitar.", options: ["will", "would", "am going to", "can"], answer: 1, explain: "第二条件句主句用 would + 动词原形。" },
      { q: "___ you leave now, you will be late.", options: ["If", "Unless", "Because", "Although"], answer: 1, explain: "unless = if...not，'除非你现在离开，否则会迟到'。" },
      { q: "You can use my car ___ you drive carefully.", options: ["unless", "as long as", "even though", "so that"], answer: 1, explain: "as long as 表示'只要'，引出条件。" },
      { q: "If the government ___ more money in education, more children would go to university.", options: ["invests", "will invest", "invested", "has invested"], answer: 2, explain: "主句是 would go，说明是第二条件句，if 从句用一般过去时。" },
      { q: "What would you do if you ___ the lottery?", options: ["win", "won", "will win", "have won"], answer: 1, explain: "假设性问题，第二条件句，if 从句用过去时 won。" }
    ]
  },
  {
    id: "g11", level: 2, title: "定语从句（限制性与非限制性）", subtitle: "Relative Clauses",
    summary: "定语从句用来修饰名词，能把两个简单句合成一个复杂句，是写作提分关键。",
    content: `<h3>一、什么是定语从句？</h3>
<p>中文的定语放在名词前（"我昨天买的书"），英文较长的定语用从句放在名词<b>后面</b>：the book <b>that I bought yesterday</b>。被修饰的名词叫"先行词"，引导从句的词叫"关系词"。</p>
<table><tr><th>关系词</th><th>指代</th><th>例句</th></tr>
<tr><td>who</td><td>人（主语/宾语）</td><td>The man <b>who</b> lives next door is a doctor.</td></tr>
<tr><td>whom</td><td>人（宾语，正式）</td><td>The girl <b>whom</b> I met was friendly.</td></tr>
<tr><td>which</td><td>物</td><td>The car <b>which</b> he bought is red.</td></tr>
<tr><td>that</td><td>人或物（仅限制性）</td><td>The book <b>that</b> you lent me is great.</td></tr>
<tr><td>whose</td><td>……的（所属）</td><td>The student <b>whose</b> phone was lost is crying.</td></tr>
<tr><td>where</td><td>地点</td><td>This is the town <b>where</b> I grew up.</td></tr>
<tr><td>when</td><td>时间</td><td>I remember the day <b>when</b> we first met.</td></tr>
<tr><td>why</td><td>原因（the reason）</td><td>That's the reason <b>why</b> he left.</td></tr></table>
<h3>二、限制性定语从句</h3>
<p>提供<b>必要信息</b>，去掉后句意不完整，<b>不用逗号</b>。关系词作宾语时可以省略：The film (that) we watched was boring. 我们看的电影很无聊。</p>
<h3>三、非限制性定语从句</h3>
<p>提供<b>补充信息</b>，用<b>逗号</b>隔开，<b>不能用 that</b>，关系词不能省略。</p>
<ul>
<li>My mother, <b>who</b> is 50, still runs every day. 我妈妈50岁了，仍然每天跑步。</li>
<li>Beijing, <b>which</b> is the capital of China, has a long history. 北京是中国的首都，历史悠久。</li>
<li>He passed the exam, <b>which</b> surprised everyone. 他通过了考试，这让所有人都很惊讶。（which 指代整句话）</li>
</ul>
<h3>四、介词 + 关系词</h3>
<p>The house <b>in which</b> he lived = The house <b>where</b> he lived. / The person <b>to whom</b> I spoke...（正式书面语）</p>
<div class="tip"><b>易错点：</b>① 关系词已作主语/宾语，从句里不能再重复：The book which I bought <b>it</b> ✗。② 非限制性从句不用 that。③ where 后接完整句子，which 后缺主语或宾语：This is the city <b>which</b> I visited / <b>where</b> I lived。</div>
<div class="example"><b>雅思提示：</b>非限制性定语从句是写作中展现"复杂句"的利器：Many young people move to big cities, <b>which</b> puts pressure on housing. 这种 which 指代前面整句的用法能让论证更连贯。</div>`,
    quiz: [
      { q: "The woman ___ is talking to my father is my teacher.", options: ["which", "who", "whose", "where"], answer: 1, explain: "先行词 the woman 是人，在从句中作主语，用 who。" },
      { q: "This is the house ___ my grandfather was born.", options: ["which", "that", "where", "when"], answer: 2, explain: "从句 my grandfather was born 结构完整，缺地点状语，用 where。" },
      { q: "I have a friend ___ father is a pilot.", options: ["who", "whose", "which", "whom"], answer: 1, explain: "'他的父亲'，表示所属关系用 whose。" },
      { q: "Shanghai, ___ is in the east of China, is a huge city.", options: ["that", "which", "where", "what"], answer: 1, explain: "非限制性定语从句，先行词是物，作主语，用 which，不能用 that。" },
      { q: "The museum ___ we visited last week was amazing.", options: ["where", "in which", "which", "what"], answer: 2, explain: "visited 是及物动词，从句缺宾语，用 which（或 that 或省略）。" },
      { q: "He didn't come to the meeting, ___ made the boss angry.", options: ["that", "what", "which", "it"], answer: 2, explain: "which 引导非限制性定语从句，指代前面整句话。" },
      { q: "Which sentence is correct?", options: ["The girl who I met her was kind.", "Tokyo, that I visited, is beautiful.", "The reason why he left is unclear.", "This is the park which we played."], answer: 2, explain: "the reason why 正确。A 多了 her；B 非限制性不能用 that；D 应为 where 或 in which。" },
      { q: "The company ___ I work for is expanding.", options: ["for which", "/", "where", "whom"], answer: 1, explain: "关系词在从句中作 for 的宾语，可以省略（介词在句末时）。for which 会与句末 for 重复。" }
    ]
  },
  {
    id: "g12", level: 2, title: "动名词与不定式", subtitle: "Gerunds vs Infinitives",
    summary: "有些动词后接 doing，有些接 to do，有些两者皆可但意思不同，需要分类记忆。",
    content: `<h3>一、只能接动名词（doing）的动词</h3>
<p>enjoy, finish, mind, avoid, consider, suggest, practise, keep, miss, deny, admit, imagine, risk, delay, can't help, give up, look forward to, be used to</p>
<ul><li>I <b>enjoy reading</b> novels. 我喜欢读小说。</li>
<li>She <b>suggested going</b> to the cinema. 她建议去看电影。</li>
<li>I'm <b>looking forward to seeing</b> you. 我期待见到你。（to 是介词）</li></ul>
<h3>二、只能接不定式（to do）的动词</h3>
<p>want, hope, decide, plan, agree, refuse, promise, manage, afford, expect, offer, pretend, tend, seem, fail, learn</p>
<ul><li>We <b>decided to move</b> to Canada. 我们决定搬到加拿大。</li>
<li>He <b>managed to solve</b> the problem. 他设法解决了问题。</li></ul>
<h3>三、两者皆可但意义不同</h3>
<table><tr><th>动词</th><th>+ to do</th><th>+ doing</th></tr>
<tr><td>remember</td><td>记得要去做（未做）</td><td>记得做过（已做）</td></tr>
<tr><td>forget</td><td>忘记要去做</td><td>忘记做过</td></tr>
<tr><td>stop</td><td>停下来去做另一件事</td><td>停止正在做的事</td></tr>
<tr><td>try</td><td>努力尝试做</td><td>试着做做看</td></tr>
<tr><td>regret</td><td>遗憾地（告知）</td><td>后悔做过</td></tr></table>
<ul>
<li>Remember <b>to lock</b> the door. 记得锁门。 / I remember <b>locking</b> the door. 我记得锁过门了。</li>
<li>He stopped <b>to smoke</b>. 他停下来去抽烟。 / He stopped <b>smoking</b>. 他戒烟了。</li>
</ul>
<h3>四、动名词作主语、介词后用动名词</h3>
<p><b>Learning</b> a language takes time. 学语言需要时间。介词后一律用 doing：She is good <b>at drawing</b>. / Thank you <b>for helping</b> me. / <b>Instead of</b> driving, walk.</p>
<h3>五、like, love, hate, begin, start, prefer</h3>
<p>这些词接两种形式意思差别不大：I like swimming / I like to swim。</p>
<div class="tip"><b>易错点：</b>① look forward to, be used to, devote...to, object to, contribute to 中的 to 是<b>介词</b>，后接 doing。② suggest 后不能接 to do：He suggested to go ✗ → suggested going ✓。</div>
<div class="example"><b>雅思提示：</b>动名词作主语让写作更简洁正式：<b>Reducing</b> car use <b>is</b> the most effective way to cut emissions. 注意动名词作主语时谓语用单数。</div>`,
    quiz: [
      { q: "Would you mind ___ the window?", options: ["to open", "opening", "open", "opened"], answer: 1, explain: "mind 后接动名词。" },
      { q: "They decided ___ a new house.", options: ["buying", "to buy", "buy", "bought"], answer: 1, explain: "decide 后接不定式。" },
      { q: "I'm looking forward to ___ from you.", options: ["hear", "hearing", "heard", "be heard"], answer: 1, explain: "look forward to 中的 to 是介词，后接动名词。" },
      { q: "Don't forget ___ your homework tomorrow.", options: ["bringing", "to bring", "bring", "brought"], answer: 1, explain: "forget to do 表示忘记要去做（还没做）。" },
      { q: "I'll never forget ___ the Great Wall for the first time.", options: ["to climb", "climbing", "climb", "climbed"], answer: 1, explain: "forget doing 表示忘不了做过的事。" },
      { q: "He was tired, so he stopped ___ a rest.", options: ["having", "to have", "have", "had"], answer: 1, explain: "stop to do 表示停下来去做另一件事（休息）。" },
      { q: "___ regularly is good for your health.", options: ["Exercise", "Exercising", "To exercising", "Exercised"], answer: 1, explain: "动名词作主语。" },
      { q: "My teacher suggested ___ more English novels.", options: ["to read", "reading", "read", "us read to"], answer: 1, explain: "suggest 后接动名词，不接不定式。" }
    ]
  },
  {
    id: "g13", level: 2, title: "间接引语", subtitle: "Reported Speech",
    summary: "转述别人的话时，需要调整时态、人称、时间和地点状语，并注意语序。",
    content: `<h3>一、什么是间接引语？</h3>
<p>直接引语原封不动地引用别人的话（加引号）；间接引语用自己的话转述，通常由 said, told, asked 等引出。</p>
<p>直接：He said, "I am tired." → 间接：He said (that) he <b>was</b> tired.</p>
<h3>二、时态后退（主句为过去时）</h3>
<table><tr><th>直接引语</th><th>间接引语</th></tr>
<tr><td>一般现在时 do</td><td>一般过去时 did</td></tr>
<tr><td>现在进行时 am doing</td><td>过去进行时 was doing</td></tr>
<tr><td>现在完成时 have done</td><td>过去完成时 had done</td></tr>
<tr><td>一般过去时 did</td><td>过去完成时 had done</td></tr>
<tr><td>will</td><td>would</td></tr>
<tr><td>can / may</td><td>could / might</td></tr></table>
<p><b>不用后退的情况</b>：客观真理（The teacher said the earth <b>goes</b> around the sun）；主句是现在时（He says he <b>is</b> busy）。</p>
<h3>三、时间、地点、指示词的变化</h3>
<table><tr><th>直接</th><th>间接</th></tr>
<tr><td>now / today</td><td>then / that day</td></tr>
<tr><td>yesterday / tomorrow</td><td>the day before / the next day</td></tr>
<tr><td>here / this</td><td>there / that</td></tr>
<tr><td>ago</td><td>before</td></tr></table>
<h3>四、疑问句和祈使句</h3>
<ul>
<li>一般疑问句用 <b>if / whether</b>，并改为<b>陈述语序</b>：She asked, "Are you OK?" → She asked <b>if I was</b> OK.</li>
<li>特殊疑问句保留疑问词，改陈述语序：He asked, "Where do you live?" → He asked me <b>where I lived</b>.</li>
<li>祈使句用 <b>tell / ask sb (not) to do</b>："Sit down." → She told me <b>to sit</b> down. "Don't be late." → He asked us <b>not to be</b> late.</li>
</ul>
<h3>五、常用转述动词</h3>
<p>explain, claim, admit, deny, suggest, warn, argue, insist, point out。注意 say 后不直接接人（say to sb），tell 后必须接人（tell sb）。</p>
<div class="tip"><b>易错点：</b>间接疑问句最常错的是语序：He asked me where <b>did I live</b> ✗ → where <b>I lived</b> ✓。</div>
<div class="example"><b>雅思提示：</b>大作文引出他人观点时使用丰富的转述动词：Some people <b>argue</b> that..., while others <b>claim</b> that... 口语中讲述别人说过的话也常用：My teacher once <b>told me that</b> practice makes perfect.</div>`,
    quiz: [
      { q: "She said, 'I am busy.' → She said she ___ busy.", options: ["is", "was", "has been", "will be"], answer: 1, explain: "主句过去时，一般现在时后退为一般过去时。" },
      { q: "He said, 'I have finished it.' → He said he ___ it.", options: ["has finished", "finished", "had finished", "finishes"], answer: 2, explain: "现在完成时后退为过去完成时。" },
      { q: "The teacher told us that light ___ faster than sound.", options: ["travelled", "travels", "had travelled", "would travel"], answer: 1, explain: "客观真理不需要时态后退。" },
      { q: "She asked me ___ I liked English.", options: ["that", "if", "what", "which"], answer: 1, explain: "一般疑问句转述用 if 或 whether。" },
      { q: "He asked me where ___.", options: ["did I live", "do I live", "I lived", "I live in"], answer: 2, explain: "间接疑问句用陈述语序，时态后退：where I lived。" },
      { q: "'Don't touch it,' Mum said. → Mum told me ___ it.", options: ["don't touch", "not to touch", "to not touching", "didn't touch"], answer: 1, explain: "否定祈使句转述用 tell sb not to do。" },
      { q: "He said, 'I will come tomorrow.' → He said he would come ___.", options: ["tomorrow", "the next day", "yesterday", "today"], answer: 1, explain: "tomorrow 在间接引语中变为 the next day。" },
      { q: "She ___ me that she had passed the exam.", options: ["said", "told", "spoke", "talked"], answer: 1, explain: "tell 后可直接接人作宾语，say 不可以。" }
    ]
  },
  {
    id: "g14", level: 2, title: "主谓一致", subtitle: "Subject-Verb Agreement",
    summary: "谓语动词的单复数要与真正的主语保持一致，长句和特殊主语尤其容易出错。",
    content: `<h3>一、基本原则</h3>
<p>主语是单数，谓语用单数；主语是复数，谓语用复数。难点在于<b>找到真正的主语</b>。</p>
<h3>二、易错情况</h3>
<p><b>1. 主语后有修饰成分</b>：谓语看中心词，不看最近的名词。</p>
<ul><li>The <b>number</b> of students in our school <b>is</b> increasing. 我们学校的学生人数在增加。</li>
<li>The <b>quality</b> of these products <b>has</b> improved. 这些产品的质量提高了。</li></ul>
<p><b>2. a number of 与 the number of</b></p>
<ul><li><b>A number of</b> students <b>are</b> absent. 许多学生缺席。（复数）</li>
<li><b>The number of</b> students <b>is</b> 500. 学生人数是500。（单数）</li></ul>
<p><b>3. 就近原则</b>：either...or, neither...nor, not only...but also, there be 中谓语与<b>最近的主语</b>一致。</p>
<ul><li>Neither the teacher nor the <b>students are</b> happy.</li>
<li>There <b>is</b> a pen and two books on the desk.</li></ul>
<p><b>4. 就远原则</b>：A as well as / together with / along with / rather than B，谓语与 A 一致。</p>
<ul><li>The <b>teacher</b>, as well as the students, <b>is</b> going to the museum.</li></ul>
<p><b>5. 动名词、不定式、从句作主语</b>用单数：<b>Watching</b> TV too much <b>is</b> harmful. / <b>What he said is</b> true.</p>
<p><b>6. 不定代词</b>：everyone, everybody, nobody, each, something 用单数：<b>Everyone has</b> a dream.</p>
<p><b>7. 集体名词</b>：police, people, cattle 永远用复数：The police <b>are</b> investigating. family, team, class 看作整体用单数，强调成员用复数。</p>
<p><b>8. 表示时间、金钱、距离的复数名词</b>作整体用单数：Ten years <b>is</b> a long time. / 500 dollars <b>is</b> too much.</p>
<table><tr><th>主语形式</th><th>谓语</th></tr>
<tr><td>the number of + 复数</td><td>单数</td></tr>
<tr><td>a number of / a variety of + 复数</td><td>复数</td></tr>
<tr><td>percentage / proportion of + 复数</td><td>跟随 of 后的名词</td></tr>
<tr><td>each / every + 名词</td><td>单数</td></tr></table>
<div class="tip"><b>易错点：</b>news, mathematics, physics 等以 s 结尾但是单数：The news <b>is</b> good。还有 One of the + 复数名词 + 单数谓语：One of my friends <b>lives</b> in London。</div>
<div class="example"><b>雅思提示：</b>小作文高频：The <b>percentage of</b> people who use the internet <b>has</b> risen... / A large <b>proportion of</b> the students <b>were</b> female. 主谓一致错误是考官最容易注意到的低级错误，一定要检查。</div>`,
    quiz: [
      { q: "The number of cars in the city ___ rising.", options: ["are", "is", "were", "have been"], answer: 1, explain: "the number of 作主语，中心词是 number，谓语用单数。" },
      { q: "A number of students ___ joined the club.", options: ["has", "have", "is", "was"], answer: 1, explain: "a number of 意为'许多'，修饰复数名词，谓语用复数。" },
      { q: "Neither my parents nor my brother ___ at home.", options: ["are", "were", "is", "have"], answer: 2, explain: "neither...nor 遵循就近原则，与 my brother 一致，用单数。" },
      { q: "The manager, together with his assistants, ___ coming tomorrow.", options: ["are", "is", "were", "have"], answer: 1, explain: "together with 遵循就远原则，与 the manager 一致。" },
      { q: "Reading books ___ us knowledge.", options: ["give", "gives", "giving", "are giving"], answer: 1, explain: "动名词短语作主语，谓语用单数。" },
      { q: "The police ___ looking for the missing child.", options: ["is", "are", "was", "has"], answer: 1, explain: "police 是集体名词，总是用复数谓语。" },
      { q: "One of my classmates ___ in Australia now.", options: ["live", "lives", "are living", "have lived"], answer: 1, explain: "one of + 复数名词作主语，中心词是 one，谓语用单数。" },
      { q: "The quality of the apples ___ not good this year.", options: ["are", "were", "is", "have"], answer: 2, explain: "主语中心词是 quality，谓语用单数。" }
    ]
  },

  {
    id: "g15", level: 3, title: "第三类与混合条件句", subtitle: "Third & Mixed Conditionals",
    summary: "用第三类条件句反思过去的遗憾与假设，用混合条件句连接过去的原因与现在的结果，是雅思写作和口语的高分语法亮点。",
    content: `<h3>一、第三类条件句 Third Conditional（与过去事实相反）</h3>
<p>用来谈论<b>过去没有发生的事情</b>，以及假如发生会带来的不同结果，常表达遗憾、庆幸或事后分析。</p>
<p>结构：<b>If + 主语 + had + 过去分词, 主语 + would / could / might + have + 过去分词</b></p>
<ul>
<li>If I <b>had studied</b> harder, I <b>would have passed</b> the exam. 如果我当时更努力学习，我就通过考试了。</li>
<li>If the government <b>had invested</b> in public transport earlier, traffic congestion <b>might not have become</b> so severe. 如果政府早点投资公共交通，交通拥堵可能不会变得如此严重。</li>
</ul>
<h3>二、混合条件句 Mixed Conditionals</h3>
<p>当条件和结果跨越<b>不同的时间维度</b>时，就需要混合条件句，最常见有两种：</p>
<table><tr><th>类型</th><th>结构</th><th>含义与例句</th></tr>
<tr><td>过去条件 → 现在结果</td><td>If + had done, would/could + do (now)</td><td>If I <b>had taken</b> that job, I <b>would be</b> rich now.<br>如果当初接受了那份工作，我现在就很富有了。</td></tr>
<tr><td>现在/普遍条件 → 过去结果</td><td>If + did/were, would/could + have done</td><td>If she <b>weren't</b> afraid of flying, she <b>would have travelled</b> to Europe with us.<br>如果她不恐飞，当初就会和我们一起去欧洲了。</td></tr></table>
<h3>三、高级替换与省略</h3>
<ul>
<li><b>省略 if 倒装（书面高分）</b>：<b>Had</b> the city <b>planned</b> better, the flood would not have caused such damage.（相当于 If the city had planned better...）</li>
<li><b>but for / without + 名词</b>：<b>Without</b> modern medicine, millions of people <b>would have died</b> from infections.</li>
<li><b>wish / if only + had done</b>：I wish I <b>had learned</b> to play the piano when I was young.</li>
</ul>
<div class="warn"><b>易错点：</b>① if 从句中<b>绝不能用 would have</b>：If I would have known ✗ → If I <b>had known</b> ✓。② 注意分辨时间标志词：主句出现 now / today / still 时，往往要用混合条件句（would do），而不是 would have done。</div>
<div class="tip"><b>雅思提示：</b>口语 Part 2/3 谈论过去某个决定对现在的影响，或大作文分析历史政策失误时，自然用出一句混合条件句（如 Had governments acted earlier, we would now face fewer climate risks），能直接展示 7 分以上的语法多样性。</div>`,
    quiz: [
      { q: "If she ___ earlier, she wouldn't have missed the train.", options: ["left", "had left", "would leave", "has left"], answer: 1, explain: "与过去事实相反的第三类条件句，if 从句用过去完成时 had left。" },
      { q: "If I had accepted the offer in London, I ___ there right now.", options: ["would have lived", "would be living", "had lived", "will live"], answer: 1, explain: "过去条件导致现在结果（right now），属于混合条件句，主句用 would be living。" },
      { q: "___ the warning, the residents would have evacuated in time.", options: ["If they heard", "Had they heard", "Did they hear", "Have they heard"], answer: 1, explain: "第三类条件句省略 if 时，将 had 提前倒装：Had they heard。" },
      { q: "If he weren't so careless, he ___ his passport yesterday.", options: ["wouldn't lose", "won't lose", "wouldn't have lost", "hadn't lost"], answer: 2, explain: "现在/一贯性格（weren't so careless）导致过去的结果（yesterday），主句用 wouldn't have lost。" },
      { q: "Without your help, we ___ the project on schedule.", options: ["couldn't finish", "couldn't have finished", "didn't finish", "hadn't finished"], answer: 1, explain: "Without 相当于 If it hadn't been for，对过去虚拟，主句用 couldn't have finished。" },
      { q: "I wish I ___ so much money on that useless gadget last month.", options: ["didn't spend", "haven't spent", "hadn't spent", "wouldn't spend"], answer: 2, explain: "wish 后对过去事实虚拟，用过去完成时 hadn't spent。" },
      { q: "Which sentence is grammatically correct?", options: ["If I would have seen him, I would have said hello.", "If I had seen him, I would say hello yesterday.", "If I had seen him, I would have said hello.", "If I saw him, I would have said hello."], answer: 2, explain: "第三类条件句标准结构：If + had done, would have done。A 的 if 从句误用 would have。" },
      { q: "If the factory ___ waste into the river decades ago, the water ___ clean today.", options: ["didn't dump / would be", "hadn't dumped / would be", "hadn't dumped / would have been", "hasn't dumped / will be"], answer: 1, explain: "过去条件（decades ago → hadn't dumped）+ 现在结果（today → would be）。" }
    ]
  },
  {
    id: "g16", level: 3, title: "名词性从句", subtitle: "Noun Clauses",
    summary: "名词性从句在句中充当主语、宾语、表语或同位语，是构建学术议论文复杂长句的基础结构。",
    content: `<h3>一、什么是名词性从句？</h3>
<p>一个完整的从句在句中相当于一个名词，可以作<b>主语、宾语、表语或同位语</b>。核心铁律：所有名词性从句一律使用<b>陈述语序</b>（主语 + 谓语）。</p>
<table><tr><th>类型</th><th>位置与功能</th><th>例句</th></tr>
<tr><td>主语从句</td><td>作主语，常用 it 作形式主语</td><td><b>What we need</b> is practical action.<br><b>It</b> is widely believed <b>that</b> education reduces crime.</td></tr>
<tr><td>宾语从句</td><td>位于动词或介词之后</td><td>Researchers found <b>that</b> sleep affects memory.<br>It depends on <b>whether</b> funding is available.</td></tr>
<tr><td>表语从句</td><td>位于系动词 be/seem/remain 后</td><td>The main issue is <b>how</b> we can cut emissions.</td></tr>
<tr><td>同位语从句</td><td>解释抽象名词（fact, idea, belief, evidence, doubt）</td><td>There is clear <b>evidence that</b> sugar harms health.</td></tr></table>
<h3>二、that、what、whether/if 的核心区别</h3>
<ul>
<li><b>that</b>：无词义，在从句中<b>不充当成分</b>。作宾语从句时可省略，但作主语从句（句首）、表语从句、同位语从句时<b>不可省略</b>。</li>
<li><b>what</b>：相当于 the thing(s) that，在从句中<b>充当主语、宾语或表语</b>。如：<b>What</b> worries parents is screen time.（what 作从句主语）</li>
<li><b>whether vs if</b>：表示"是否"。以下情况<b>只能用 whether</b>：主语从句句首、表语从句、同位语从句、介词后面、与 or not 连用（whether or not）。</li>
</ul>
<h3>三、同位语从句 vs 定语从句</h3>
<p>对比两句：</p>
<ul>
<li>The news <b>that he won the prize</b> surprised us.（<b>同位语从句</b>：解释 news 的内容，that 不作成分，不可换 which）</li>
<li>The news <b>that/which he told us</b> surprised us.（<b>定语从句</b>：修饰 news，that 作 told 的宾语）</li>
</ul>
<div class="warn"><b>易错点：</b>① 误用疑问语序：I don't know where <b>does he live</b> ✗ → where <b>he lives</b> ✓。② what 与 that 混淆：<b>That</b> he needs is patience ✗ → <b>What</b> he needs is patience ✓（从句缺宾语）。③ 介词后不能直接跟 that 从句（except that 除外）：It depends on that he agrees ✗ → on <b>whether</b> he agrees ✓。</div>
<div class="tip"><b>雅思提示：</b>大作文开头和论证高频高分句型：<b>It is undeniable that...</b> / <b>There is growing evidence that...</b> / <b>What matters most is that...</b> 熟练运用主语从句和同位语从句能显著提升句式学术感。</div>`,
    quiz: [
      { q: "___ the government should subsidise renewable energy is still debated.", options: ["If", "Whether", "That", "What"], answer: 1, explain: "句首主语从句表示'是否'只能用 Whether，不能用 If。" },
      { q: "___ surprises scientists most is how fast the glaciers are melting.", options: ["That", "Which", "What", "It"], answer: 2, explain: "从句缺少主语，表示'最令科学家惊讶的事情'，用 What。" },
      { q: "There is strong evidence ___ regular exercise improves mental health.", options: ["which", "what", "that", "where"], answer: 2, explain: "同位语从句解释 evidence 的具体内容，从句成分完整，用 that。" },
      { q: "Could you explain ___?", options: ["how does the system work", "how the system works", "how works the system", "that how the system works"], answer: 1, explain: "宾语从句必须用陈述语序：how the system works。" },
      { q: "The success of the policy depends on ___ local communities support it.", options: ["if", "that", "whether", "what"], answer: 2, explain: "介词 on 之后接宾语从句表示'是否'，只能用 whether。" },
      { q: "___ she failed to attend the meeting remains a mystery.", options: ["Why", "What", "Which", "If"], answer: 0, explain: "从句主谓宾完整，缺原因状语，意为'她为什么没来'，用 Why。" },
      { q: "It is essential ___ all citizens have access to clean water.", options: ["what", "which", "that", "whether"], answer: 2, explain: "It 作形式主语，真正主语是 that 引导的主语从句。" },
      { q: "The belief ___ technology alone can solve climate change is overly optimistic.", options: ["which", "that", "what", "whose"], answer: 1, explain: "同位语从句解释 belief 的内容，从句不缺成分，用 that。" }
    ]
  },
  {
    id: "g17", level: 3, title: "状语从句", subtitle: "Adverbial Clauses",
    summary: "状语从句精确表达时间、原因、让步、条件、目的和结果等逻辑关系，是雅思写作逻辑严密性的核心保障。",
    content: `<h3>一、六大高频状语从句一览</h3>
<table><tr><th>类型</th><th>常用引导词</th><th>例句</th></tr>
<tr><td>时间</td><td>when, while, as, until, before, after, since, as soon as, once</td><td><b>Once</b> the new subway opens, commuting will be much faster.</td></tr>
<tr><td>原因</td><td>because, since, as, now that, seeing that</td><td><b>Since</b> resources are limited, we must prioritise healthcare.</td></tr>
<tr><td>让步</td><td>although, though, even though, while, whereas, no matter how/what</td><td><b>Although</b> online learning is flexible, it lacks face-to-face interaction.</td></tr>
<tr><td>条件</td><td>if, unless, provided (that), as long as, in case</td><td>Cities will remain polluted <b>unless</b> stricter laws are enforced.</td></tr>
<tr><td>目的</td><td>so that, in order that</td><td>Taxes were raised <b>so that</b> more schools could be built.</td></tr>
<tr><td>结果</td><td>so...that, such...that</td><td>The noise was <b>so</b> loud <b>that</b> residents could not sleep.</td></tr></table>
<h3>二、易混淆连词精讲</h3>
<ul>
<li><b>Although / Even though vs Despite / In spite of</b>：although / even though 是连词，后接<b>完整从句</b>；despite / in spite of 是介词，后接<b>名词/动名词</b>（或 the fact that + 从句）。</li>
<li><b>while 的双重含义</b>：① 表示"在……期间"（时间）；② 位于句首或句中表示"<b>尽管/然而</b>"（让步/对比），极适合雅思写作：<b>While</b> automation boosts efficiency, it threatens low-skilled jobs.</li>
<li><b>unless = if...not</b>：后接肯定句，不要重复否定。You will fail <b>unless</b> you work hard.（= if you don't work hard）</li>
<li><b>so + adj/adv + that vs such + (a/an) + adj + n + that</b>：so 修饰形容词/副词，such 修饰名词短语。注意：many/much/few/little（表示数量）前用 <b>so</b>（so many people that...）。</li>
</ul>
<div class="warn"><b>中国考生头号大忌：</b>英语中 <b>although / though 不能与 but 连用</b>，<b>because 不能与 so 连用</b>！<br>✗ <b>Although</b> it rained, <b>but</b> we went out. → ✓ <b>Although</b> it rained, we went out.<br>✗ <b>Because</b> he was ill, <b>so</b> he stayed home. → ✓ <b>Because</b> he was ill, he stayed home.</div>
<div class="tip"><b>雅思提示：</b>在雅思大作文中，用 <b>While / Whereas</b> 引导对比和让步，用 <b>Provided that / Unless</b> 表达条件限制，能让你的论证立刻显得客观、有分寸，避免"一刀切"。</div>`,
    quiz: [
      { q: "___ the project was expensive, it brought long-term benefits to the region.", options: ["Despite", "In spite of", "Although", "Because of"], answer: 2, explain: "后面是完整句子 the project was expensive，需要连词 Although。" },
      { q: "___ the high cost, many families still choose private education.", options: ["Although", "Even though", "Despite", "Whereas"], answer: 2, explain: "the high cost 是名词短语，用介词 Despite。" },
      { q: "You won't improve your speaking ___ you practise regularly.", options: ["if", "unless", "as long as", "provided"], answer: 1, explain: "unless 意为'除非/如果不'，符合句意。" },
      { q: "It was ___ a complex problem ___ nobody could solve it quickly.", options: ["so / that", "such / that", "very / that", "too / to"], answer: 1, explain: "a complex problem 是名词短语，用 such...that 结构。" },
      { q: "Take an umbrella ___ it rains later this afternoon.", options: ["unless", "in case", "so that", "until"], answer: 1, explain: "in case 表示'以防万一'。" },
      { q: "___ urban areas enjoy advanced healthcare, rural regions often suffer from shortages.", options: ["Because", "Unless", "Whereas", "So that"], answer: 2, explain: "whereas 引导对比状语从句，表示'然而/而'。" },
      { q: "Which sentence is correct?", options: ["Although he is young, but he is very experienced.", "Because traffic was heavy, so I arrived late.", "Even though it was cold, they went swimming.", "Despite he tried hard, he failed."], answer: 2, explain: "A 的 although 和 but 不能连用；B 的 because 和 so 不能连用；D 的 despite 后不能直接接从句。" },
      { q: "The government lowered taxes ___ small businesses could survive the crisis.", options: ["in order to", "so that", "because of", "in case of"], answer: 1, explain: "后接完整从句表示目的，用 so that（in order to 后接动词原形）。" }
    ]
  },
  {
    id: "g18", level: 3, title: "分词从句", subtitle: "Participle Clauses",
    summary: "用现在分词（-ing）和过去分词（-ed）浓缩从句，让句子更精炼、信息密度更高，是雅思 7+ 分写作的标志性语法。",
    content: `<h3>一、什么是分词从句？</h3>
<p>分词从句（Participle Clauses）是用非谓语动词（doing / done / having done）替代定语从句或状语从句的精简结构，能把两个平淡的短句合成为一个流畅的高级句。</p>
<table><tr><th>分词形式</th><th>逻辑关系</th><th>例句</th></tr>
<tr><td>现在分词 <b>doing</b></td><td>主语与分词是<b>主动</b>关系，动作同时发生</td><td><b>Facing</b> rising living costs, many graduates share flats.<br>面对不断上涨的生活成本，许多毕业生选择合租。</td></tr>
<tr><td>过去分词 <b>done</b></td><td>主语与分词是<b>被动</b>关系</td><td><b>Built</b> in 1920, the bridge still serves thousands of commuters.<br>这座建于1920年的桥至今仍服务着成千上万的通勤者。</td></tr>
<tr><td>完成分词 <b>having done</b></td><td>主动关系，且动作<b>先于</b>主句发生</td><td><b>Having completed</b> his degree, he applied for a visa.<br>完成学位后，他申请了签证。</td></tr>
<tr><td>否定形式 <b>not doing / not done</b></td><td>not 放在分词最前面</td><td><b>Not knowing</b> the local language, she felt isolated.</td></tr></table>
<h3>二、分词从句的两大雅思核心用法</h3>
<ul>
<li><b>1. 替代状语从句（原因、时间、结果）</b>：
<br>普通句：Cars burn fossil fuels, and this causes severe air pollution.
<br>高分句：Cars burn fossil fuels, <b>causing</b> severe air pollution.（现在分词作结果状语，表示自然而然的结果）</li>
<li><b>2. 替代定语从句（精简修饰）</b>：
<br>普通句：Policies which are designed to cut waste often need public support.
<br>高分句：Policies <b>designed</b> to cut waste often need public support.</li>
</ul>
<h3>三、致命陷阱：悬垂分词（Dangling Participle）</h3>
<p>分词从句的<b>逻辑主语必须与主句主语完全一致</b>！否则就会出现搞笑的语义错误：</p>
<ul>
<li>✗ <b>Walking</b> down the street, the trees looked beautiful.（树在走路？）</li>
<li>✓ <b>Walking</b> down the street, <b>I</b> saw beautiful trees.</li>
<li>✗ <b>Compared</b> with 1990, the government spent more in 2020.（拿政府和1990年比？）</li>
<li>✓ <b>Compared</b> with 1990, <b>spending</b> in 2020 was much higher.</li>
</ul>
<div class="warn"><b>易错点：</b>① 不要在同一个句子里把分词当成谓语动词（缺少真正谓语会变成残缺句）：The number of users rising rapidly ✗ → The number of users <b>is rising</b> rapidly ✓。② 主动用 -ing，被动用 -ed，判断依据永远是它和<b>主句主语</b>的关系。</div>
<div class="tip"><b>雅思提示：</b>雅思小作文必杀技：Sales rose sharply in 2015, <b>reaching</b> a peak of 500 units. 大作文必杀技：<b>Driven</b> by economic growth, urbanisation has accelerated, <b>leading</b> to housing shortages.</div>`,
    quiz: [
      { q: "___ by the loud noise, the baby started to cry.", options: ["Frightening", "Frightened", "To frighten", "Frighten"], answer: 1, explain: "主句主语 the baby 与 frighten 是被动关系（被吓到），用过去分词 Frightened。" },
      { q: "The factory closed down, ___ hundreds of workers unemployed.", options: ["left", "leaving", "to leave", "having left"], answer: 1, explain: "现在分词 leaving 作结果状语，表示自然而然造成的结果。" },
      { q: "___ all his savings, he could no longer afford the rent.", options: ["Losing", "Lost", "Having lost", "Being lost"], answer: 2, explain: "花光积蓄发生在付不起房租之前，且为主动关系，用完成分词 Having lost。" },
      { q: "The report ___ yesterday highlights the urgency of climate action.", options: ["publishing", "published", "was published", "to publish"], answer: 1, explain: "过去分词短语 published yesterday 作后置定语修饰 report（被动关系）。" },
      { q: "___ what to say, Tom remained silent throughout the interview.", options: ["Don't knowing", "Not knowing", "Knowing not", "Not known"], answer: 1, explain: "分词否定式将 not 置于分词之前，Tom 与 know 为主动关系，用 Not knowing。" },
      { q: "Which sentence avoids a dangling participle (悬垂分词)?", options: ["Driving to work, a deer jumped in front of the car.", "Exhausted after the exam, the bed looked inviting.", "Looking through the window, she noticed it was snowing.", "Written in simple English, I enjoyed the novel."], answer: 2, explain: "C 中 Looking 的逻辑主语与主句主语 she 一致。A/B/D 的逻辑主语分别是 deer/bed/I，均不匹配。" },
      { q: "Energy consumption increased steadily, ___ a peak in 2020.", options: ["reached", "reaching", "reach", "was reaching"], answer: 1, explain: "主句已有谓语 increased，逗号后用现在分词 reaching 作伴随/结果状语。" },
      { q: "___ with other European nations, Norway has a much higher share of electric vehicles.", options: ["Comparing", "Compared", "To compare", "Having compared"], answer: 1, explain: "Norway 与 compare 是被动关系（被拿来比较），用 Compared with。" }
    ]
  },
  {
    id: "g19", level: 3, title: "衔接与连贯手段", subtitle: "Linking Devices & Cohesion",
    summary: "雅思写作四项评分标准之一就是 Coherence and Cohesion（连贯与衔接）。掌握精准的连接词、指代与替换，让文章浑然一体。",
    content: `<h3>一、逻辑连接词分类（按词性与标点区分）</h3>
<p>中国考生最常犯的错误不是不会背连接词，而是<b>分不清连词（Conjunction）和副词（Linking Adverb）的标点用法</b>！</p>
<table><tr><th>逻辑功能</th><th>连词（句内连接两个分句）</th><th>连接副词（需句号或分号隔开，后加逗号）</th><th>介词短语（后接名词/动名词）</th></tr>
<tr><td>转折对比</td><td>but, although, whereas, while</td><td>however, nevertheless, on the other hand, in contrast</td><td>despite, in spite of, unlike</td></tr>
<tr><td>因果关系</td><td>because, since, so</td><td>therefore, consequently, as a result, thus</td><td>due to, owing to, because of</td></tr>
<tr><td>递进补充</td><td>and, not only...but also</td><td>furthermore, moreover, in addition</td><td>besides, apart from</td></tr>
<tr><td>举例说明</td><td>—</td><td>for example, for instance</td><td>such as, including</td></tr></table>
<h3>二、标点铁律：杜绝"逗号拼接"（Comma Splice）</h3>
<ul>
<li>✗ The policy is expensive<b>, however,</b> it is effective.（however 是副词，不能用逗号连接两个完整句！）</li>
<li>✓ The policy is expensive<b>; however,</b> it is effective. / The policy is expensive<b>. However,</b> it is effective.</li>
<li>✗ Many people drive<b>, therefore,</b> air quality worsens.</li>
<li>✓ Many people drive<b>; consequently,</b> air quality worsens. / Many people drive<b>, so</b> air quality worsens.</li>
</ul>
<h3>三、比连接词更高级的衔接：指代与概括词</h3>
<p>考官对机械堆砌 Firstly / Secondly / Moreover 已经审美疲劳。7+ 分文章更依赖<b>指代衔接（Referencing）</b>：</p>
<ul>
<li><b>this / these + 概括名词</b>：Universities are raising tuition fees. <b>This trend</b> discourages low-income students.（比单纯用 This 更清晰）</li>
<li><b>such + 名词</b>：Factories release toxic gases. <b>Such pollutants</b> harm both ecosystems and human lungs.</li>
<li><b>the former / the latter</b>：对比两个事物时避免重复：Both public transport and cycling reduce emissions, yet <b>the latter</b> also improves personal fitness.</li>
</ul>
<div class="warn"><b>易错点：</b>① <b>such as</b> 后接名词短语，不能接完整句子；接完整句子要用 <b>For example, ...</b>。② <b>due to</b> 在严格学术写作中修饰名词或作表语（The delay was due to fog），修饰动词常用 <b>because of / owing to</b>。③ 不要每句话开头都放连接词，过度使用反而会扣 CC 分数。</div>
<div class="tip"><b>雅思提示：</b>检查你的大作文段落：每段首句给出清晰的主题句，句间用"this + 概括名词"或恰当的逻辑副词过渡，就能轻松稳拿 CC 7 分。</div>`,
    quiz: [
      { q: "Which sentence is punctuated correctly?", options: ["The plan is ambitious, however, it lacks funding.", "The plan is ambitious; however, it lacks funding.", "The plan is ambitious, therefore, we rejected it.", "Although the plan is ambitious; it lacks funding."], answer: 1, explain: "however 是连接副词，连接两个独立分句时前面须用分号或句号，后面用逗号。" },
      { q: "The flight was cancelled ___ severe weather conditions.", options: ["because", "since", "due to", "therefore"], answer: 2, explain: "severe weather conditions 是名词短语，且位于 be 动词之后，用 due to。" },
      { q: "Solar power is clean; ___, its installation costs have fallen dramatically.", options: ["however", "moreover", "nevertheless", "in contrast"], answer: 1, explain: "前后两句均为太阳能的优点，是递进关系，用 moreover。" },
      { q: "Many cities face severe air pollution. ___ problem requires urgent government action.", options: ["Such a", "So a", "These", "That of"], answer: 0, explain: "指代前文提到的单数可数名词 problem，用 Such a problem（或 This problem）。" },
      { q: "Renewable sources ___ wind and solar power are becoming increasingly affordable.", options: ["for example", "such as", "for instance", "namely that"], answer: 1, explain: "句中直接列举名词短语，用 such as（无需逗号隔开句内成分）。" },
      { q: "We can invest in either road expansion or metro lines. ___ is far more sustainable in the long run.", options: ["The late", "The latter", "The later", "The last"], answer: 1, explain: "两者中的后者用 the latter。" },
      { q: "___ the rapid growth of e-commerce, traditional retail stores are struggling to survive.", options: ["As a result", "Consequently", "As a result of", "Therefore"], answer: 2, explain: "后面是名词短语 the rapid growth of e-commerce，需用介词短语 As a result of。" },
      { q: "The new law was intended to protect consumers; ___, it created extra burdens for small shops.", options: ["furthermore", "in addition", "nevertheless", "consequently"], answer: 2, explain: "前后语义转折（本意保护消费者，却给小店增加负担），用 nevertheless。" }
    ]
  },
  {
    id: "g20", level: 3, title: "雅思写作复杂句构建", subtitle: "Complex Sentences for IELTS Writing",
    summary: "雅思写作 Grammar 评分中，6 分要求混合简单句与复杂句，7 分要求熟练运用多种复杂结构且基本无误。本课教你四大实用升级策略。",
    content: `<h3>一、什么是真正的"复杂句"？</h3>
<p>复杂句（Complex Sentence）不是把句子写得又长又绕，而是<b>用从属结构清晰表达主次逻辑</b>（一个主句 + 一个或多个从句/非谓语结构）。好句子应当"结构丰富、逻辑清楚、一眼读懂"。</p>
<h3>二、四大提分改写策略</h3>
<table><tr><th>策略</th><th>普通表达（5.5-6分）</th><th>高分升级（7-8分）</th></tr>
<tr><td>1. 定语从句整合</td><td>Many people work from home. This saves commuting time.</td><td>Many people work from home, <b>which</b> saves considerable commuting time.</td></tr>
<tr><td>2. 让步 + 主句</td><td>Cars are convenient. However, they pollute the air.</td><td><b>While</b> private cars offer convenience, they contribute heavily to air pollution.</td></tr>
<tr><td>3. 分词作状语</td><td>Governments cut funding. As a result, museums had to close.</td><td>Governments cut funding, <b>forcing</b> several local museums to close.</td></tr>
<tr><td>4. 形式主语 / 名词从句</td><td>People should recycle waste. It is very important.</td><td><b>It is crucial that</b> citizens adopt consistent recycling habits.</td></tr></table>
<h3>三、长短句搭配节奏</h3>
<p>整篇都是 40 词的超长句反而影响可读性。高分范文的黄金节奏是：<b>简明主题句（12-18词）→ 复杂论证句（20-30词）→ 举例/结果句</b>。</p>
<ul>
<li>主题句：Public libraries still play a vital role in the digital age.</li>
<li>论证句：<b>Although</b> information is readily available online, libraries provide quiet spaces <b>where</b> low-income students can study without distraction, <b>thereby narrowing</b> the educational gap.</li>
</ul>
<h3>四、警惕三大"伪复杂句"错误</h3>
<ul>
<li><b>Run-on Sentence（流水句）</b>：✗ Many students study abroad they want better jobs. → 用 because 或分号连接。</li>
<li><b>Sentence Fragment（残缺句）</b>：✗ Because technology has changed how we communicate. → 从句不能单独成句，必须配主句。</li>
<li><b>双谓语错误</b>：✗ There are many people <b>like</b> online shopping. → There are many people <b>who like</b> online shopping.</li>
</ul>
<div class="warn"><b>易错点：</b>不要为了炫技在一句话里叠加三四个从句，导致主语丢失或动词缺失。每写完一个长句，迅速检查：<b>主句的主语和谓语在哪里？</b></div>
<div class="tip"><b>雅思提示：</b>在雅思大作文中，只要有意识地覆盖 4-5 种复杂结构（非限制性定语从句、while 让步句、分词结果状语、条件句、it 形式主语），并且把错误率压低，GRA（语法多样性与准确性）就能稳稳冲上 7+。</div>`,
    quiz: [
      { q: "Which sentence is a complete and grammatically correct complex sentence?", options: ["Although the internet provides instant access to information.", "There are many teenagers spend hours on social media.", "While the internet provides instant access to information, it also spreads misinformation.", "The internet provides instant access to information, it also spreads misinformation."], answer: 2, explain: "A 是残缺句；B 是双谓语错误（缺 who）；D 是逗号拼接；C 是规范的让步复杂句。" },
      { q: "Upgrade: 'Cities are expanding rapidly. This puts pressure on water supplies.'", options: ["Cities are expanding rapidly, that puts pressure on water supplies.", "Cities are expanding rapidly, which puts pressure on water supplies.", "Cities are expanding rapidly, what puts pressure on water supplies.", "Cities are expanding rapidly, puts pressure on water supplies."], answer: 1, explain: "非限制性定语从句用 which 指代前面整句话。" },
      { q: "There are an increasing number of graduates ___ to find stable employment.", options: ["struggle", "struggled", "struggling", "are struggling"], answer: 2, explain: "There are 已有谓语动词，后面用现在分词 struggling 作后置定语（主动关系）。" },
      { q: "The company automated its production line, ___ labour costs by 30%.", options: ["thereby reducing", "thereby reduced", "which reducing", "so reducing to"], answer: 0, explain: "thereby + doing 作结果状语，表示'从而降低了……'，是雅思写作高频高分搭配。" },
      { q: "Which option correctly fixes the fragment: 'Because living costs in major cities have soared.'?", options: ["Because living costs in major cities have soared, so young people are moving away.", "Because living costs in major cities have soared, many young professionals are relocating.", "Living costs in major cities have soared, because many young people relocate.", "Because of living costs in major cities have soared, young people relocate."], answer: 1, explain: "加上主句构成完整复句。A 误用 because...so；D 的 because of 后不能接从句。" },
      { q: "___ governments invest in early childhood education will determine future economic competitiveness.", options: ["That", "Whether", "If", "Which"], answer: 1, explain: "Whether 引导主语从句，表示'政府是否投资……将决定……'。" },
      { q: "The new policy, ___ aim is to curb carbon emissions, has sparked intense debate.", options: ["which", "that", "whose", "its"], answer: 2, explain: "whose 引导非限制性定语从句，表示'它的目标是……'。" },
      { q: "Which sentence best combines: 'Online courses are affordable. They lack classroom discipline.'?", options: ["Online courses are affordable, however, they lack classroom discipline.", "Despite online courses are affordable, they lack classroom discipline.", "Affordable as online courses are, they often lack classroom discipline.", "Online courses are affordable, lacking classroom discipline."], answer: 2, explain: "C 用 as 引导让步倒装（或 Although...），逻辑准确且标点无误。A 逗号拼接；B despite 后不能接从句；D 逻辑不自然。" }
    ]
  },

  {
    id: "g21", level: 4, title: "倒装句", subtitle: "Inversion",
    summary: "将助动词或情态动词置于主语之前，以强化语气或增强学术正式度，是冲击雅思写作 7.5-8+ 的强力句型。",
    content: `<h3>一、什么是部分倒装（Partial Inversion）？</h3>
<p>在英语中，当<b>否定副词、限制性短语或特定结构</b>位于句首时，主句要变成"一般疑问句语序"：<b>助动词 / 情态动词 / be 动词 + 主语 + 实义动词</b>。</p>
<h3>二、雅思最实用的五类倒装</h3>
<table><tr><th>触发结构</th><th>倒装例句</th><th>说明</th></tr>
<tr><td><b>Not only..., but also...</b></td><td><b>Not only does</b> cycling reduce emissions, <b>but</b> it <b>also</b> improves fitness.</td><td>前倒后不倒！非常适合并列双论点</td></tr>
<tr><td><b>Only + 状语</b>（句首）</td><td><b>Only by</b> cooperating globally <b>can we</b> tackle climate change.</td><td>注意：only 修饰主语时不倒装</td></tr>
<tr><td><b>否定副词句首</b><br>Never, Rarely, Seldom, Little, Hardly, No longer</td><td><b>Rarely have</b> housing prices risen so rapidly.<br><b>Little did</b> people realise the impact of plastic waste.</td><td>强调程度或频率极低</td></tr>
<tr><td><b>Not until...</b></td><td><b>Not until</b> the law was passed <b>did</b> factories cut pollution.</td><td>主句倒装，until 从句不倒装</td></tr>
<tr><td><b>虚拟条件句省略 if</b><br>Should / Were / Had</td><td><b>Should</b> the government fail to act, the crisis will deepen.<br><b>Were</b> taxes to rise, consumption might fall.</td><td>极正式，适用于大作文假设论证</td></tr></table>
<h3>三、完全倒装（Full Inversion）</h3>
<p>当表示<b>地点或方位的介词短语 / 副词</b>位于句首，且主语是名词（非代词）时，整个谓语移到主语前：</p>
<ul>
<li><b>At the heart of</b> this debate <b>lies</b> a fundamental conflict between freedom and security.</li>
<li><b>Equally important is</b> the role of parental guidance.（表语前置倒装，衔接上文极佳！）</li>
</ul>
<div class="warn"><b>易错点：</b>① <b>Only + 状语从句</b>放在句首时，倒装发生在<b>主句</b>，不是从句：Only when did he arrive ✗ → Only when he arrived <b>did we start</b> ✓。② <b>Not only...but also...</b> 连接两个主语时不倒装：Not only students but also teachers need rest. ③ 一篇大作文最多用 <b>1-2 句倒装</b>，过多反而显得刻意生硬。</div>
<div class="tip"><b>雅思提示：</b>大作文结尾段或核心论点段必背模板：<b>Not only does [政策A] alleviate [问题], but it also fosters [好处].</b> 以及 <b>Only through joint efforts by governments and individuals can this issue be effectively resolved.</b></div>`,
    quiz: [
      { q: "Not only ___ air pollution, but public transport also reduces traffic congestion.", options: ["it cuts", "cuts it", "does it cut", "is it cut"], answer: 2, explain: "Not only 位于句首引导分句，需部分倒装，一般现在时借助助动词 does：does it cut。" },
      { q: "Only by investing in education ___ break the cycle of poverty.", options: ["a nation can", "can a nation", "does a nation", "a nation will"], answer: 1, explain: "Only + 方式状语 by investing... 置于句首，主句部分倒装：can a nation。" },
      { q: "Seldom ___ such a dramatic shift in consumer behaviour.", options: ["we have witnessed", "have we witnessed", "we witnessed", "did we witnessed"], answer: 1, explain: "否定副词 Seldom 放句首，现在完成时将助动词 have 提前：have we witnessed。" },
      { q: "Not until the final report was released ___ the scale of the damage.", options: ["the public realised", "did the public realise", "realised the public", "had the public realise"], answer: 1, explain: "Not until 引导的时间状语从句放句首，主句部分倒装，用 did the public realise。" },
      { q: "___ the government fail to regulate AI, serious ethical issues could emerge.", options: ["If", "Should", "Would", "Were"], answer: 1, explain: "虚拟/假设条件句省略 if 的倒装结构，后接动词原形 fail，用 Should。" },
      { q: "Little ___ that the new policy would spark nationwide protests.", options: ["officials expected", "did officials expect", "expected officials", "have officials expected"], answer: 1, explain: "否定词 Little 置于句首，一般过去时部分倒装：did officials expect。" },
      { q: "Equally concerning ___ the rising rates of anxiety among adolescents.", options: ["is", "are", "does", "do"], answer: 1, explain: "表语前置完全倒装，真正主语是复数 the rising rates，故系动词用 are。" },
      { q: "Which sentence uses inversion correctly?", options: ["Only when did the storm stop we went outside.", "Not only teachers but also did students attend.", "At the centre of the issue lies a lack of funding.", "Rarely I have seen such dedication."], answer: 2, explain: "C 是正确的地点状语前置完全倒装。A 错在从句倒装、主句未倒装；B 的 not only 连接主语不倒装；D 漏了倒装。" }
    ]
  },
  {
    id: "g22", level: 4, title: "强调句与分裂句", subtitle: "Cleft Sentences & Emphasis",
    summary: "用 It-cleft 和 Wh-cleft 精准聚焦论点核心，配合助动词强调和反身结构，让你的写作和口语表达重点突出、充满说服力。",
    content: `<h3>一、It 分裂句（It-cleft Sentence）</h3>
<p>结构：<b>It is / was + 被强调部分 + that / who + 句子其余部分</b></p>
<p>几乎可以强调除谓语动词外的任何成分（主语、宾语、时间/地点/原因状语）：</p>
<ul>
<li>原句：Poor urban planning caused the flooding in 2020.</li>
<li>强调主语：<b>It was</b> poor urban planning <b>that</b> caused the flooding in 2020.</li>
<li>强调时间：<b>It was</b> in 2020 <b>that</b> poor urban planning caused the flooding.</li>
<li>强调人（可用 who 或 that）：<b>It is</b> parents, rather than schools, <b>who</b> shape a child's earliest values.</li>
</ul>
<p><b>检验方法</b>：把 It is/was 和 that/who 去掉后，剩下的词依然能拼成一句完整的英文，才是真正的强调句！</p>
<h3>二、What 分裂句（Wh-cleft / Pseudo-cleft）</h3>
<p>结构：<b>What + 从句 + is / was + 被强调内容</b>（用来把最重要的信息推到句尾，形成强有力的焦点）</p>
<ul>
<li><b>What</b> developing countries need most <b>is</b> sustainable infrastructure, not short-term aid.</li>
<li><b>What</b> distinguishes great leaders from average ones <b>is</b> their ability to listen.</li>
<li><b>All (that)</b> we need to do <b>is</b> (to) reduce unnecessary consumption.</li>
</ul>
<h3>三、其他实用强调手段</h3>
<table><tr><th>方法</th><th>结构与例句</th></tr>
<tr><td>助动词 <b>do / does / did</b> 强调谓语</td><td>Remote work <b>does</b> save commuting time, even though it may weaken team spirit.</td></tr>
<tr><td>强调否定 / 对比 <b>not...but...</b></td><td>The real challenge is <b>not</b> a lack of technology, <b>but</b> a lack of political will.</td></tr>
<tr><td><b>The reason why...is that...</b></td><td><b>The reason why</b> many graduates struggle <b>is that</b> university curricula lag behind industry needs.</td></tr></table>
<div class="warn"><b>易错点：</b>① 强调时间或地点状语时，连词必须用 <b>that</b>，不能用 when 或 where：It was in Beijing <b>where</b> I met him ✗ → It was in Beijing <b>that</b> I met him ✓。② The reason why... 后面只能接 <b>is that...</b>，不能说 is because（语义重复）。③ 助动词 do/does/did 强调后，实义动词必须还原为<b>原形</b>：It does <b>helps</b> ✗ → It does <b>help</b> ✓。</div>
<div class="tip"><b>雅思提示：</b>口语 Part 3 和写作让步段用 <b>do/does</b> 极其自然地道：Admittedly, tourism <b>does</b> boost local revenue; however, it is the local ecosystem <b>that</b> pays the hidden price. 一句话同时展现让步与强调，极具考官好感。</div>`,
    quiz: [
      { q: "It was in the 1990s ___ the internet began to transform global communication.", options: ["when", "which", "that", "where"], answer: 2, explain: "It-cleft 强调时间状语 in the 1990s，引导词必须用 that，不能用 when。" },
      { q: "___ most consumers care about is value for money rather than brand prestige.", options: ["That", "What", "Which", "It"], answer: 1, explain: "What 分裂句：What + 主谓 + is + 强调内容。" },
      { q: "It is strict enforcement, rather than harsher penalties, ___ actually deters crime.", options: ["what", "which", "that", "who"], answer: 2, explain: "强调句结构 It is...that...，被强调部分为物（strict enforcement），用 that。" },
      { q: "The reason why many rural clinics are understaffed is ___ salaries remain uncompetitive.", options: ["because", "that", "why", "what"], answer: 1, explain: "The reason why... is that... 是固定搭配，不用 because。" },
      { q: "Although online courses lack campus life, they ___ offer unmatched flexibility.", options: ["do", "does", "are", "did to"], answer: 0, explain: "主语 they 为复数，用助动词 do 强调谓语动词 offer。" },
      { q: "Which sentence is a genuine cleft sentence (强调句)?", options: ["It is obvious that climate change is accelerating.", "It was yesterday that the new regulations took effect.", "It is important that everyone recycles.", "It seems that the data are incomplete."], answer: 1, explain: "去掉 It was 和 that 后，yesterday the new regulations took effect 仍是完整句子。A/C/D 是形式主语结构。" },
      { q: "All that the municipality needs to do ___ expand the existing bicycle lanes.", options: ["are", "is", "were", "have"], answer: 1, explain: "All (that)... 作主语指代'唯一需要做的事情'，系动词用单数 is。" },
      { q: "It was the lack of affordable housing ___ forced young families out of the city centre.", options: ["what", "who", "that", "where"], answer: 2, explain: "强调主语 the lack of affordable housing（事物），用 that。" }
    ]
  },
  {
    id: "g23", level: 4, title: "名词化与学术风格", subtitle: "Nominalisation & Academic Style",
    summary: "将口语化的动词和形容词转化为抽象名词短语（名词化），大幅提升信息密度与客观学术语域，是雅思写作 7.5+ 的核心特征。",
    content: `<h3>一、什么是名词化（Nominalisation）？</h3>
<p>日常口语喜欢用"人 + 动词"展开叙述；而学术英语更习惯把<b>动作（动词）或性质（形容词）转化为名词</b>，使句子更简洁、客观、有权威感。</p>
<table><tr><th>日常动词/形容词表达</th><th>学术名词化升级</th></tr>
<tr><td>People <b>consume</b> more meat, which harms the planet.</td><td>Rising meat <b>consumption</b> poses a threat to the environment.</td></tr>
<tr><td>Because cities <b>grew rapidly</b>, housing became scarce.</td><td>The <b>rapid expansion</b> of cities led to housing <b>shortages</b>.</td></tr>
<tr><td>The government <b>failed to regulate</b> banks.</td><td>The government's <b>failure to regulate</b> banks...</td></tr>
<tr><td>Children are <b>increasingly dependent</b> on screens.</td><td>Children's growing <b>dependence</b> on screens...</td></tr></table>
<h3>二、高频学术名词化词族</h3>
<ul>
<li><b>-tion / -sion</b>：implement → implementation, expand → expansion, consume → consumption, pollute → pollution</li>
<li><b>-ment</b>：invest → investment, develop → development, enforce → enforcement, achieve → achievement</li>
<li><b>-ance / -ence</b>：rely → reliance, emerge → emergence, resist → resistance, depend → dependence</li>
<li><b>-ity / -ness</b>：available → availability, accessible → accessibility, aware → awareness, effective → effectiveness</li>
</ul>
<h3>三、学术写作语域（Academic Register）五大准则</h3>
<ul>
<li><b>1. 避免缩写与口语词</b>：don't → do not；a lot of / lots of → a considerable number of / substantial；kids → children；get → obtain / acquire。</li>
<li><b>2. 少用第一/二人称（I / we / you）</b>：除非明确表达个人观点，避免泛指的 you：If you eat too much sugar → Excessive sugar intake...</li>
<li><b>3. 动词精准化</b>：用单一正式动词替换口语短语动词（phrasal verbs）：go up → rise / surge；find out → discover / identify；deal with → address / tackle；put off → postpone。</li>
<li><b>4. 避免绝对化与情绪词</b>：awful / terrible → detrimental / severe；always / never → frequently / rarely。</li>
<li><b>5. 客观化主语</b>：用无生命名词或动名词作主语，而非总是 People think / Someone does。</li>
</ul>
<div class="warn"><b>易错点：</b>名词化要适度！如果一句话里堆砌四五个抽象名词再套一串 of（如 The implementation of the regulation of the reduction of emissions...），会让句子晦涩难懂。好文章是<b>精准动词 + 适度名词化</b>的平衡。</div>
<div class="tip"><b>雅思提示：</b>在雅思小作文中，名词化尤其好用：把 Sales rose sharply 升级为 There was a <b>sharp rise</b> in sales，轻松实现同一趋势的多样表达。</div>`,
    quiz: [
      { q: "Which version is the most formal and academic?", options: ["Lots of kids don't get enough sleep these days.", "A large number of children fail to obtain sufficient sleep nowadays.", "You can see that many kids are really tired today.", "Plenty of youngsters aren't getting good sleep."], answer: 1, explain: "B 避免了缩写（don't）、口语词（kids, lots of, get）和第二人称（you），符合学术语域。" },
      { q: "Nominalise: 'Because the population aged rapidly, healthcare costs rose.'", options: ["The rapid ageing of the population led to higher healthcare costs.", "Because of population ageing rapidly, healthcare costs rose.", "Rapidly ageing population was rising healthcare costs.", "The population's rapid aged caused healthcare costs."], answer: 0, explain: "The rapid ageing of the population 是规范的名词短语，主谓搭配精准。" },
      { q: "Which formal single verb best replaces 'deal with' in an IELTS essay?", options: ["get over", "address", "hang out with", "go through"], answer: 1, explain: "address（处理、解决）是 deal with 最常用的学术替换词。" },
      { q: "Choose the correct noun form of 'rely' to complete: 'Excessive ___ on fossil fuels threatens energy security.'", options: ["relying", "reliable", "reliance", "rely"], answer: 2, explain: "rely 的名词形式是 reliance，常搭配介词 on。" },
      { q: "Which sentence best replaces the informal 'If you live in a big city, you face high rent'?", options: ["If people live in big cities, you face high rent.", "Urban residents often face steep housing costs.", "Living in a big city makes you pay a lot.", "Big cities have got really pricey rent for you."], answer: 1, explain: "B 去掉了泛指的 you，用客观主体 Urban residents 和正式词汇 steep housing costs。" },
      { q: "Select the best academic noun phrase for 'how available clean water is':", options: ["the clean water's available", "the availability of clean water", "the availableness of clean water", "clean water being available"], answer: 1, explain: "available 的标准名词化形式为 availability。" },
      { q: "Which phrasal verb replacement is INCORRECT?", options: ["find out → identify", "go down → decline", "put off → postpone", "bring about → eliminate"], answer: 3, explain: "bring about 意为'引起、导致'（cause / trigger），而 eliminate 意为'消除'，意思相反。" },
      { q: "Upgrade: 'Governments failed to enforce the law, which caused widespread fraud.'", options: ["The failure of governments to enforce the law resulted in widespread fraud.", "Governments failing to enforce the law, so widespread fraud happened.", "The fail of law enforcement caused fraud.", "Governments' failed enforcement made fraud."], answer: 0, explain: "The failure of... to enforce... resulted in... 结构严谨、地道学术。" }
    ]
  },
  {
    id: "g24", level: 4, title: "模糊限制语、高阶情态动词与常见错误", subtitle: "Hedging, Advanced Modals & Common Chinese Learner Errors",
    summary: "学会用模糊限制语（Hedging）让观点严谨客观，掌握高阶情态动词推测，并一次性扫清中国雅思考生最高频的六大语法失分点。",
    content: `<h3>一、什么是模糊限制语（Hedging）？</h3>
<p>在英语学术写作中，绝对化的断言（如 Technology <b>always</b> ruins relationships）容易被反驳，显得缺乏批判性思维。使用 <b>Hedging（谨慎措辞）</b> 能让论证无懈可击：</p>
<table><tr><th>类别</th><th>常用表达</th><th>对比升级</th></tr>
<tr><td>情态动词</td><td>may, might, could, would</td><td>This <b>will</b> solve crime → This <b>could</b> help reduce crime.</td></tr>
<tr><td>动词</td><td>tend to, appear to, seem to, suggest, indicate</td><td>Social media causes depression → Social media <b>tends to</b> heighten anxiety.</td></tr>
<tr><td>频率/程度副词</td><td>often, generally, largely, potentially, arguably, somewhat</td><td>Working from home is better → Remote work is <b>arguably</b> more productive for certain roles.</td></tr>
<tr><td>限定词与短语</td><td>a proportion of, in many cases, to some extent, it is likely that</td><td>All young people prefer cities → <b>In many cases</b>, young graduates gravitate towards cities.</td></tr></table>
<h3>二、高阶情态动词：对过去与现在的推测</h3>
<ul>
<li><b>must have done</b>（过去肯定做过）：The road is flooded; it <b>must have rained</b> heavily last night.</li>
<li><b>can't / couldn't have done</b>（过去不可能做过）：He <b>can't have finished</b> the thesis in one day.</li>
<li><b>might / may / could have done</b>（过去可能做过）：Early humans <b>might have migrated</b> due to climate shifts.</li>
<li><b>should have done / ought to have done</b>（本该做却没做）：Authorities <b>should have upgraded</b> the drainage system years ago.</li>
<li><b>needn't have done</b>（本不必做却做了）：You <b>needn't have printed</b> the slides; we have a projector.</li>
</ul>
<h3>三、中国雅思考生六大高频失分点总检</h3>
<ul>
<li><b>1. 词性混用</b>：✗ I very <b>concern</b> about it → ✓ I am very <b>concerned</b> about it.（concern 是及物动词或名词，表状态用形容词）</li>
<li><b>2. 缺少 be 动词或冠词</b>：✗ He <b>agree</b> with me / It is <b>useful</b> tool → ✓ He <b>agrees</b> / It is <b>a useful</b> tool.</li>
<li><b>3. 中式直译"有……"</b>：✗ Our city <b>has</b> many parks → ✓ <b>There are</b> many parks in our city.</li>
<li><b>4. 不可数名词误加 s</b>：information, advice, equipment, research, progress, evidence, furniture, knowledge 均<b>不可数</b>，不能加 s 或 a/an！</li>
<li><b>5. 介词多余或缺失</b>：discuss about ✗ → discuss ✓；emphasise on ✗ → emphasise ✓；lack of (作动词) ✗ → lack (v.) / a lack of (n.) ✓；listen music ✗ → listen <b>to</b> music ✓。</li>
<li><b>6. 逗号拼接与 although...but</b>：时刻用分号、句号或从属连词隔开两个独立分句。</li>
</ul>
<div class="warn"><b>考前自查清单：</b>交卷前留出 3 分钟，专门扫描：① 第三人称单数 -s 与主谓一致；② 可数名词单数是否裸奔（缺冠词）；③ 不可数名词是否误加 s；④ 句子是否缺少谓语或出现逗号拼接。仅靠这 4 项检查，就能稳稳挽回 0.5 分！</div>
<div class="tip"><b>雅思提示：</b>Hedging + 准确的基础语法 = 考官最信任的 7.5+ 学术写作者。记住：<b>精准无误的清晰表达，永远胜过错误百出的华丽长句。</b></div>`,
    quiz: [
      { q: "Which sentence uses hedging appropriately for an IELTS academic essay?", options: ["Banning cars will definitely eliminate all urban pollution.", "Restricting private vehicles could significantly improve urban air quality.", "Everyone knows that cars destroy the planet completely.", "Private cars always cause respiratory diseases in all residents."], answer: 1, explain: "B 使用情态动词 could 和恰当副词 significantly，语气客观谨慎，符合学术写作规范。" },
      { q: "The ancient bridge collapsed; poor maintenance ___ contributed to the disaster.", options: ["must have", "should", "needn't have", "can't"], answer: 0, explain: "must have done 表示对过去原因的肯定推测（一定是维护不善导致了坍塌）。" },
      { q: "The government ___ acted earlier to prevent the housing bubble, but it failed to do so.", options: ["must have", "should have", "needn't have", "can't have"], answer: 1, explain: "should have done 表示'过去本应该做却没有做'，带有批评或遗憾语气。" },
      { q: "Which sentence is completely free of common Chinese learner errors?", options: ["We need to discuss about this problem immediately.", "The teacher gave us many useful advices.", "Many rural schools lack adequate funding.", "In Beijing, it has a lot of historical sites."], answer: 2, explain: "C 中 lack 作及物动词直接接宾语，完全正确。A 多了 about；B 的 advice 不可数；D 应用 There are。" },
      { q: "She ___ forgotten the deadline because she submitted her essay two days early.", options: ["must have", "can't have", "should have", "might have"], answer: 1, explain: "提前两天交了作业，说明她'不可能忘记'，对过去否定推测用 can't have done。" },
      { q: "Choose the sentence with the correct uncountable noun usage:", options: ["The lab purchased several new equipments.", "Recent researches show a clear link.", "There is little evidence to support this claim.", "Could you give me an information about the course?"], answer: 2, explain: "evidence 不可数，搭配 little 完全正确。equipment, research, information 均不可数，不能加 s 或 an。" },
      { q: "Remote work ___ boost employee morale, though results vary across industries.", options: ["tends to", "tending to", "is tend to", "tend to"], answer: 0, explain: "Remote work 为单数主语，用 tends to 表示倾向性（hedging）。" },
      { q: "You ___ bought more milk; there are still two full cartons in the fridge.", options: ["mustn't have", "needn't have", "couldn't have", "shouldn't"], answer: 1, explain: "needn't have done 表示'过去本不必做却做了'。" }
    ]
  }
];

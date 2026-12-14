// 学习路线：初中水平 → 雅思 7.0
window.ROADMAP = [
  {
    stage: 1,
    name: "基础巩固",
    en: "Foundation",
    level: "A2 → B1",
    band: "雅思 4.0 - 4.5",
    duration: "约 3 个月",
    color: "#22c55e",
    goal: "补齐初高中语法与核心词汇，能读懂简单文章，听懂慢速日常对话，能写出正确的简单句。",
    daily: [
      "新词 15 个 + 复习到期单词（约 30 分钟）",
      "语法课 1 节并完成练习（约 20 分钟）",
      "听写 1 组（约 15 分钟）",
      "朗读跟读 10 分钟（发音练习）",
      "每周 2 篇基础阅读、2 次句子翻译练习"
    ],
    milestones: [
      "掌握 Level 1 词汇 120 个以上",
      "完成全部 Level 1 语法课，测验正确率 ≥ 80%",
      "Level 1 听写正确率 ≥ 80%",
      "能用英语做 1 分钟自我介绍",
      "完成 Level 1 阅读全部文章"
    ],
    advice: "这一阶段最重要的是『不怕基础』。把时态、句子成分、冠词和可数名词这些弄透，后面会轻松很多。每天坚持比一次学很久更重要。"
  },
  {
    stage: 2,
    name: "进阶提升",
    en: "Intermediate",
    level: "B1 → B2",
    band: "雅思 5.0 - 5.5",
    duration: "约 3 - 4 个月",
    color: "#3b82f6",
    goal: "掌握复合句、被动语态、从句等中级语法，词汇量达到 4000+，能理解较长文章和 IELTS Section 1-2 听力。",
    daily: [
      "新词 20 个 + 复习（约 35 分钟）",
      "语法课 1 节（隔天）",
      "IELTS 风格听力 1 篇或听写 1 组（约 25 分钟）",
      "阅读 1 篇，限时完成并精读生词（约 30 分钟）",
      "口语 Part 1 话题 1 个，录音回听（约 15 分钟）"
    ],
    milestones: [
      "掌握 Level 2 词汇 120 个以上",
      "完成 Level 2 语法课，测验正确率 ≥ 80%",
      "Level 2 听力题正确率 ≥ 70%",
      "能写出 150 词结构清晰的段落",
      "能流利回答 10 个以上 Part 1 话题"
    ],
    advice: "开始建立『输入—输出』循环：读到好的句子就抄下来，在写作和口语中模仿使用。听力开始注意数字、拼写、地址等雅思高频考点。"
  },
  {
    stage: 3,
    name: "雅思核心",
    en: "IELTS Core",
    level: "B2",
    band: "雅思 6.0 - 6.5",
    duration: "约 3 - 4 个月",
    color: "#a855f7",
    goal: "熟悉雅思全部题型，掌握学术词汇与写作结构，能完成 Task 1 / Task 2 完整作文，口语能展开 2 分钟独白。",
    daily: [
      "新词 20 个 + 复习（雅思核心话题词）",
      "阅读 1 篇雅思难度文章，限时 20 分钟",
      "听力 Section 3-4 风格 1 篇 + 精听听写",
      "写作：每周 2 篇 Task 2 + 1 篇 Task 1",
      "口语：每天 1 张 Part 2 卡片 + Part 3 讨论"
    ],
    milestones: [
      "掌握 Level 3 词汇 120 个以上",
      "完成 Level 3 语法课（从句、分词、衔接）",
      "雅思阅读正确率 ≥ 70%",
      "完成 Task 2 全部 5 种题型各 1 篇",
      "Part 2 能不停顿说满 2 分钟"
    ],
    advice: "从『学英语』转向『考雅思』。每篇作文写完后对照评分标准自查；每次口语录音后找出 3 个可以替换成更高级表达的地方。"
  },
  {
    stage: 4,
    name: "高分冲刺",
    en: "Band 7 Sprint",
    level: "B2+ → C1",
    band: "雅思 6.5 - 7.0+",
    duration: "约 2 - 3 个月",
    color: "#f97316",
    goal: "提升语言的准确度与丰富度：高级词汇、倒装强调、名词化、学术语气；全真模考，稳定发挥。",
    daily: [
      "高分词汇 15 个 + 全部错词复习",
      "全真阅读 1 篇（20 分钟内），分析错题原因",
      "学术讲座听力 1 篇 + 影子跟读",
      "写作：隔天 1 篇限时作文（40 分钟），重写一遍",
      "口语：完整模拟 Part 1-3（约 15 分钟）"
    ],
    milestones: [
      "掌握 Level 4 词汇 120 个以上",
      "完成 Level 4 语法课（倒装、强调、名词化、Hedging）",
      "阅读、听力正确率稳定 ≥ 80%（约 7.0）",
      "作文自评每项达到 Band 7 标准",
      "完成至少 3 次完整模考"
    ],
    advice: "7 分的关键不是难词，而是『准确 + 自然 + 有逻辑』。减少语法错误比堆砌高级词汇更有效。考前一个月保持考试节奏，规律作息。"
  }
];

// 分级测试（定位起点）
window.PLACEMENT = [
  { q: "My brother ___ football every weekend.", options: ["play", "plays", "playing", "is play"], answer: 1, level: 1 },
  { q: "There isn't ___ milk in the fridge.", options: ["many", "a few", "any", "some of"], answer: 2, level: 1 },
  { q: "I ___ my homework when my mum came home.", options: ["did", "was doing", "have done", "do"], answer: 1, level: 1 },
  { q: "This book is ___ than that one.", options: ["interesting", "more interesting", "most interesting", "interestinger"], answer: 1, level: 1 },
  { q: "She has lived in Beijing ___ 2015.", options: ["for", "since", "in", "from"], answer: 1, level: 1 },
  { q: "'Environment' 的意思是：", options: ["娱乐", "环境", "设备", "经验"], answer: 1, level: 1 },
  { q: "The bridge ___ in 1998.", options: ["built", "was built", "has built", "is building"], answer: 1, level: 2 },
  { q: "If I ___ more time, I would learn to play the piano.", options: ["have", "had", "will have", "would have"], answer: 1, level: 2 },
  { q: "The man ___ car was stolen called the police.", options: ["who", "which", "whose", "whom"], answer: 2, level: 2 },
  { q: "I'm looking forward to ___ you soon.", options: ["see", "seeing", "saw", "be seen"], answer: 1, level: 2 },
  { q: "'Consequence' 的意思是：", options: ["结果；后果", "会议", "信心", "顺序"], answer: 0, level: 2 },
  { q: "He said that he ___ the film before.", options: ["has seen", "had seen", "sees", "was see"], answer: 1, level: 2 },
  { q: "___ the heavy rain, the match continued.", options: ["Although", "Despite", "Because of", "However"], answer: 1, level: 3 },
  { q: "If she had studied harder, she ___ the exam.", options: ["would pass", "will pass", "would have passed", "had passed"], answer: 2, level: 3 },
  { q: "___ from the hill, the city looks beautiful.", options: ["Seeing", "Seen", "To see", "Having seen"], answer: 1, level: 3 },
  { q: "'Sustainable development' 最合适的译法：", options: ["持续的增长", "可持续发展", "稳定的发展", "支持发展"], answer: 1, level: 3 },
  { q: "What surprised me most was ___ he remained calm.", options: ["what", "that", "which", "whether or not"], answer: 1, level: 3 },
  { q: "Not only ___ the exam, but she also got the highest score.", options: ["she passed", "did she pass", "she did pass", "passed she"], answer: 1, level: 4 },
  { q: "Pollution can ___ existing health problems. (使恶化)", options: ["alleviate", "exacerbate", "eliminate", "illuminate"], answer: 1, level: 4 },
  { q: "Which sentence is the most academic?", options: ["Lots of people think it's bad.", "It is widely believed that this practice is detrimental.", "Many people say it is not good.", "People always think it is bad thing."], answer: 1, level: 4 }
];

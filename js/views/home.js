/* ============ 今日概览 · Whisper Bento Dashboard ============ */
Views.home = {
  title: '今日概览',
  render(el) {
    const { Store, esc, act, streak, SRS, Words, doneToday, today } = Core;
    const S = Store.state, st = S.settings;
    const stage = ROADMAP[st.stage - 1] || ROADMAP[0];
    const lvl = st.stage;
    const a = act();

    const allWords = Words.all();
    const dueIds = SRS.dueIds();
    const due = dueIds.length;
    const learnedTotal = Object.keys(S.vocab).length;
    const mastered = Object.keys(S.vocab).filter(id => SRS.status(id) === 'mastered').length;
    const learningCnt = Math.max(0, learnedTotal - mastered);
    const newWordsCnt = Math.max(0, allWords.length - learnedTotal);

    // Skill progress stats
    const pct = (n, t) => t ? Math.round(n / t * 100) : 0;
    const gDone = GRAMMAR.filter(g => S.grammar[g.id] && S.grammar[g.id].best >= 0.6).length;
    const rDone = READING.filter(r => S.reading[r.id]).length;
    const dictSets = LISTENING.dictation || [];
    const lDone = Object.keys(S.listening.dict).length + Object.keys(S.listening.passages).length;
    const lTotal = dictSets.length + (LISTENING.passages || []).length;
    const wDone = Object.values(S.writing.drafts).filter(d => d.words >= 50).length;
    const wTotal = (WRITING.prompts || []).length;
    const spDone = Object.keys(S.speaking.practiced).length;
    const spTotal = (SPEAKING.part1 || []).length + (SPEAKING.part2 || []).length + (SPEAKING.part3 || []).length;

    const skills = [
      { key: 'vocab', ico: 'cards', short: '词汇', name: '词汇 SRS', sub: `掌握 ${mastered} · 已学 ${learnedTotal}/${allWords.length}`, done: learnedTotal, total: allWords.length, pct: pct(learnedTotal, allWords.length), href: '#/vocab' },
      { key: 'grammar', ico: 'book', short: '语法', name: '语法系统课', sub: `完成 ${gDone}/${GRAMMAR.length} 课`, done: gDone, total: GRAMMAR.length, pct: pct(gDone, GRAMMAR.length), href: '#/grammar' },
      { key: 'listening', ico: 'headphones', short: '听力', name: '听力精听', sub: `完成 ${lDone}/${lTotal} 套`, done: lDone, total: lTotal, pct: pct(lDone, lTotal), href: '#/listening' },
      { key: 'reading', ico: 'book-open', short: '阅读', name: '精读阅读', sub: `完成 ${rDone}/${READING.length} 篇`, done: rDone, total: READING.length, pct: pct(rDone, READING.length), href: '#/reading' },
      { key: 'writing', ico: 'edit', short: '写作', name: '雅思写作', sub: `完成 ${wDone}/${wTotal} 篇`, done: wDone, total: wTotal, pct: pct(wDone, wTotal), href: '#/writing' },
      { key: 'speaking', ico: 'mic', short: '口语', name: '口语录音', sub: `练习 ${spDone}/${spTotal} 话题`, done: spDone, total: spTotal, pct: pct(spDone, spTotal), href: '#/speaking' }
    ];
    const overallPct = Math.round(skills.reduce((s, x) => s + x.pct, 0) / skills.length);
    const underTarget = skills.filter(x => x.pct < 75).length;

    // Daily tasks
    const nextGrammar = GRAMMAR.find(g => g.level === lvl && !(S.grammar[g.id] && S.grammar[g.id].best >= 0.8)) || GRAMMAR.find(g => !(S.grammar[g.id] && S.grammar[g.id].best >= 0.8));
    const nextReading = READING.find(r => r.level === lvl && !S.reading[r.id]) || READING.find(r => !S.reading[r.id]) || READING[0];
    const nextDict = dictSets.find(d => d.level === lvl && !S.listening.dict[d.id]) || dictSets[0];
    const nextPassage = (LISTENING.passages || []).find(p => p.level === lvl && !S.listening.passages[p.id]) || (LISTENING.passages || [])[0];
    const newLeft = Math.max(0, st.newPerDay - (a.words || 0));

    const tasks = [
      { name: '单词复习', dots: Math.min(8, Math.max(1, Math.ceil(due / 3))), stat: due > 0 ? `${due} 词` : '完成', done: due === 0, href: '#/vocab/review' },
      { name: `新词 L${lvl}`, dots: Math.min(8, Math.max(1, Math.ceil(newLeft / 3))), stat: newLeft > 0 ? `剩 ${newLeft}` : '完成', done: newLeft === 0, href: `#/vocab/learn/${lvl}` },
      { name: '语法课', dots: doneToday('grammar') ? 1 : 4, stat: doneToday('grammar') ? '完成' : '1 课', done: doneToday('grammar'), href: nextGrammar ? `#/grammar/${nextGrammar.id}` : '#/grammar' },
      { name: '听力训练', dots: doneToday('listening') ? 1 : 5, stat: doneToday('listening') ? '完成' : '15 min', done: doneToday('listening'), href: (lvl <= 2 && nextDict) ? `#/listening/dict/${nextDict.id}` : (nextPassage ? `#/listening/passage/${nextPassage.id}` : '#/listening') },
      { name: '精读阅读', dots: doneToday('reading') ? 1 : 5, stat: doneToday('reading') ? '完成' : '20 min', done: doneToday('reading'), href: nextReading ? `#/reading/${nextReading.id}` : '#/reading' },
      { name: '写作 / 翻译', dots: doneToday('writing') ? 1 : 4, stat: doneToday('writing') ? '完成' : '练习', done: doneToday('writing'), href: lvl <= 2 ? '#/writing/basics' : '#/writing' },
      { name: '口语跟读', dots: doneToday('speaking') ? 1 : 3, stat: doneToday('speaking') ? '完成' : '10 min', done: doneToday('speaking'), href: lvl === 1 ? '#/speaking/pron' : lvl === 2 ? '#/speaking/p1' : '#/speaking/p2' }
    ];
    const remainTasks = tasks.filter(t => !t.done).length;

    // 14-day sparkline
    const sparkBars = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const x = S.activity[today(d)];
      const val = x ? (x.words || 0) + (x.reviews || 0) + Math.round((x.sec || 0) / 120) : 0;
      sparkBars.push({ val, isToday: i === 0 });
    }
    const maxSpark = Math.max(10, ...sparkBars.map(b => b.val));

    // Today study time & ruler
    const todayMin = Math.floor((a.sec || 0) / 60);
    const goalMin = st.dailyGoalMin || 60;
    const rulerMax = Math.max(goalMin + 30, 90);
    const needlePct = Math.min(98, Math.max(2, Math.round(todayMin / rulerMax * 100)));
    const targetPct = Math.min(95, Math.round(goalMin / rulerMax * 100));

    // Accuracy & 100-dot waffle
    const actValues = Object.values(S.activity);
    const totalCorrect = actValues.reduce((s, x) => s + (x.correct || 0), 0);
    const totalQs = actValues.reduce((s, x) => s + (x.total || 0), 0);
    const accPct = totalQs ? Math.round(totalCorrect / totalQs * 100) : 0;
    const waffleDots = Array.from({ length: 100 }, (_, i) => `<i class="${i < accPct ? 'on' : ''}"></i>`).join('');

    // Donut ring math (circumference of r=40 is ~251.3)
    const C = 251.33;
    const totalW = Math.max(1, allWords.length);
    const segs = [
      { label: '已掌握', val: mastered, color: '#22c55e' },
      { label: '学习中', val: learningCnt, color: '#38bdf8' },
      { label: '待复习', val: due, color: '#60a5fa' },
      { label: '未学习', val: newWordsCnt, color: '#334155' }
    ];
    let offset = 0;
    const donutCircles = segs.map(seg => {
      const len = (seg.val / totalW) * C;
      const circle = `<circle cx="52" cy="52" r="40" fill="none" stroke="${seg.color}" stroke-width="9" stroke-dasharray="${Math.max(0, len - 2)} ${C}" stroke-dashoffset="${-offset}" stroke-linecap="butt" />`;
      offset += len;
      return circle;
    }).join('');

    // Needs attention alerts
    const alerts = [];
    if (!st.placementDone) {
      alerts.push({ tag: 'Urgent', title: '尚未完成入学分级测试', body: '花 5 分钟完成 20 题测试，系统将自动定位你的起点阶段并匹配每日任务。', cta: '开始分级测试', href: '#/plan/test' });
    }
    if (due > 0) {
      alerts.push({ tag: 'Urgent', title: `有 ${due} 个单词今日到期复习`, body: '间隔重复在遗忘临界点复习记忆效率最高，建议优先完成。', cta: '立即复习', href: '#/vocab/review' });
    }
    if (S.mistakes.length > 0) {
      alerts.push({ tag: 'Review', title: `错题本积压 ${S.mistakes.length} 道错题`, body: '回看错题定位句与语法解析，减少重复失分是冲刺 7.0 的关键。', cta: '打开错题本', href: '#/notebook' });
    }
    if (alerts.length < 2) {
      alerts.push({ tag: 'Stage ' + stage.stage, title: `阶段建议 · ${stage.name}`, body: stage.advice, cta: '查看学习路线', href: '#/plan' });
    }

    const daysLeft = st.examDate ? Math.ceil((new Date(st.examDate) - new Date(today())) / 86400000) : null;

    el.innerHTML = `
      <!-- Whisper Page Header -->
      <div class="page-head">
        <div>
          <div class="crumb">IELTS Journey · <b>Stage ${stage.stage} ${esc(stage.name)}</b> · ${esc(stage.band)}</div>
          <h1>Overview</h1>
        </div>
        <div class="row">
          <span class="live-pill"><span class="live-dot"></span>Live · 连续 <b>${streak()}</b> 天${daysLeft != null && daysLeft >= 0 ? ` · 距考试 <b>${daysLeft}</b> 天` : ''}</span>
          <a class="btn" href="${!st.placementDone ? '#/plan/test' : (due > 0 ? '#/vocab/review' : `#/vocab/learn/${lvl}`)}">
            ${!st.placementDone ? '开始分级测试' : (due > 0 ? `开始复习 (${due})` : '开始今日学习')}
          </a>
        </div>
      </div>

      <!-- Dual Pill Filter Strip -->
      <div class="row between mb" style="row-gap:8px">
        <div class="tabs" style="margin:0">
          ${ROADMAP.map(r => `<button class="tab ${r.stage === lvl ? 'active' : ''}" data-sw-stage="${r.stage}">Stage ${r.stage} · ${r.name}</button>`).join('')}
        </div>
        <div class="tabs" style="margin:0">
          <a class="tab active" href="#/home">全部</a>
          <a class="tab" href="#/vocab">词汇</a>
          <a class="tab" href="#/grammar">语法</a>
          <a class="tab" href="#/listening">听力</a>
          <a class="tab" href="#/reading">阅读</a>
          <a class="tab" href="#/writing">写作</a>
          <a class="tab" href="#/speaking">口语</a>
        </div>
      </div>

      <!-- Top Bento Grid -->
      <div class="bento-top">
        <!-- Left Cobalt-Gradient Hero Card -->
        <div class="bento-hero">
          <div class="bento-card-hd">
            <span class="bento-label">备考综合进度</span>
            <span class="micro-pill">Stage ${stage.stage}</span>
          </div>
          <div class="hero-kpi-row">
            <div class="kpi-giant">${overallPct}<sup>%</sup></div>
            <div class="kpi-side">
              <div><b>目标 Band 7.0</b></div>
              <div>${underTarget} / 6 项未达 75%</div>
            </div>
          </div>
          <div class="cap-chart">
            ${skills.map((sk, idx) => {
              const h = Math.max(12, Math.min(100, sk.pct || 8));
              return `
                <a class="cap-col ${idx === 0 ? 'highlight' : ''}" href="${sk.href}" title="${sk.name}：${sk.pct}%">
                  <span class="cap-val">${sk.pct}</span>
                  <div class="cap-track">
                    <div class="cap-fill" style="height:${h}%"></div>
                    <div class="cap-tick" style="bottom:75%"></div>
                  </div>
                  <div class="cap-ico" title="${sk.name}">${Core.icon(sk.ico, 14)}</div>
                  <span class="tiny" style="opacity:.72">${sk.short}</span>
                </a>`;
            }).join('')}
          </div>
        </div>

        <!-- Right 2-Row Bento -->
        <div class="bento-right">
          <!-- 3 White Micro-KPI Cards -->
          <div class="bento-kpis">
            <a class="kpi-card" href="#/vocab" style="color:inherit">
              <div class="bento-card-hd"><span class="bento-label muted">累计已学词汇</span><span class="micro-pill light">Today</span></div>
              <div class="kpi-num">${learnedTotal.toLocaleString()}</div>
              <div class="spark">
                ${sparkBars.map(b => `<span class="${b.isToday ? 'hi' : ''}" style="height:${Math.max(14, Math.round(b.val / maxSpark * 100))}%"></span>`).join('')}
              </div>
              <div class="kpi-foot"><span>已掌握 ${mastered} 词</span><span class="trend-up">↑ 今日 +${a.words || 0}</span></div>
            </a>

            <a class="kpi-card" href="#/stats" style="color:inherit">
              <div class="bento-card-hd"><span class="bento-label muted">今日学习时长</span><span class="micro-pill light">Goal ${goalMin}m</span></div>
              <div class="kpi-num">${Math.floor(todayMin / 60)}:${String(todayMin % 60).padStart(2, '0')}</div>
              <div class="ruler-wrap">
                <div class="ruler-ticks">${Array.from({ length: 25 }, (_, i) => `<i class="${i % 6 === 0 ? 'maj' : ''}"></i>`).join('')}</div>
                <div class="ruler-target" style="left:${targetPct}%"></div>
                <div class="ruler-needle" style="left:${needlePct}%"></div>
                <div class="ruler-labels"><span>0:00</span><span>目标 ${goalMin}m</span><span>${rulerMax}m</span></div>
              </div>
              <div class="kpi-foot"><span>连续打卡 ${streak()} 天</span><span class="trend-blue">${Math.min(100, Math.round(todayMin / goalMin * 100))}%</span></div>
            </a>

            <a class="kpi-card" href="#/notebook" style="color:inherit">
              <div class="bento-card-hd"><span class="bento-label muted">测验正确率</span><span class="micro-pill light">All</span></div>
              <div class="kpi-num">${totalQs ? accPct + '%' : '—'}</div>
              <div class="waffle">${waffleDots}</div>
              <div class="kpi-foot"><span>累计作答 ${totalQs} 题</span><span class="trend-blue">错题 ${S.mistakes.length}</span></div>
            </a>
          </div>

          <!-- 2 Deep Obsidian Dark Cards -->
          <div class="bento-darks">
            <div class="bento-dark">
              <div class="bento-card-hd">
                <span class="bento-label">今日待办队列</span>
                <span class="micro-pill live-white"><span class="live-dot" style="width:6px;height:6px;box-shadow:none"></span>Live</span>
              </div>
              <div class="waiting-grid">
                <div>
                  <div class="kpi-num" style="font-size:2.6rem;margin:0">${remainTasks}</div>
                  <div class="tiny" style="color:#94a3b8;margin-top:4px">${tasks.length - remainTasks}/${tasks.length} 项已完成</div>
                </div>
                <div>
                  ${tasks.slice(0, 6).map(t => `
                    <a class="q-row" href="${t.href}">
                      <span class="q-name">${esc(t.name)}</span>
                      <span class="q-dots">${Array.from({ length: 6 }, (_, i) => `<i class="${t.done ? (i < 2 ? 'done' : 'dim') : (i < t.dots ? '' : 'dim')}"></i>`).join('')}</span>
                      <span class="q-time">${esc(t.stat)}</span>
                    </a>`).join('')}
                </div>
              </div>
            </div>

            <div class="bento-dark">
              <div class="bento-card-hd">
                <span class="bento-label">词库掌握分布</span>
                <span class="micro-pill live-white"><span class="live-dot" style="width:6px;height:6px;box-shadow:none"></span>SRS</span>
              </div>
              <div class="donut-wrap">
                <svg class="donut-svg" viewBox="0 0 104 104">
                  <g transform="rotate(-90 52 52)">
                    <circle cx="52" cy="52" r="40" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="9" />
                    ${donutCircles}
                  </g>
                  <text x="52" y="50" text-anchor="middle" fill="#fff" font-size="22" font-weight="300">${learnedTotal}</text>
                  <text x="52" y="65" text-anchor="middle" fill="#94a3b8" font-size="10">已学词</text>
                </svg>
                <div class="donut-legend">
                  ${segs.map(s => `
                    <div class="leg-row">
                      <span class="leg-left"><span class="leg-dot" style="background:${s.color}"></span>${s.label}</span>
                      <b class="tnum" style="color:#fff;font-weight:500">${s.val}</b>
                    </div>`).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Bento Grid -->
      <div class="bento-bottom">
        <!-- Left Queues-style Table -->
        <div class="card">
          <div class="card-title">
            <div>
              <h3>学习模块明细</h3>
              <div class="tiny muted">6 大能力板块 · 目标达标线 75%</div>
            </div>
            <a class="btn ghost small" href="#/plan">完整路线 →</a>
          </div>
          <div style="overflow-x:auto">
            <table class="q-table">
              <thead>
                <tr><th>模块</th><th>已完成</th><th>达标进度</th><th>状态</th><th style="text-align:right">操作</th></tr>
              </thead>
              <tbody>
                ${skills.map(sk => {
                  const status = sk.pct >= 75 ? '<span class="badge ok">达标</span>' : sk.pct > 0 ? '<span class="badge urgent">进行中</span>' : '<span class="badge">待开始</span>';
                  return `
                    <tr data-go="${sk.href}">
                      <td>
                        <div class="row" style="flex-wrap:nowrap">
                          <span class="chan-ico">${Core.icon(sk.ico, 15)}</span>
                          <div><b style="display:block;font-size:.9rem">${sk.name}</b><span class="tiny muted">${sk.sub}</span></div>
                        </div>
                      </td>
                      <td class="tnum"><b>${sk.done}</b> <span class="muted tiny">/ ${sk.total}</span></td>
                      <td>
                        <div class="row" style="flex-wrap:nowrap;gap:10px">
                          <div class="sl-bar ${sk.pct < 75 ? 'under' : ''}"><div style="width:${Math.min(100, sk.pct)}%"></div></div>
                          <span class="tnum small">${sk.pct}%</span>
                        </div>
                      </td>
                      <td>${status}</td>
                      <td style="text-align:right"><a class="btn ghost small" href="${sk.href}">进入</a></td>
                    </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Right Needs Attention Card -->
        <div class="card">
          <div class="card-title">
            <div>
              <h3>重点关注</h3>
              <div class="tiny muted">${alerts.length} 项建议优先处理</div>
            </div>
          </div>
          ${alerts.slice(0, 3).map(al => `
            <div class="alert-box">
              <div class="row mb" style="gap:6px"><span class="badge urgent">${esc(al.tag)}</span></div>
              <b style="display:block;margin-bottom:4px">${esc(al.title)}</b>
              <p class="small muted" style="margin:0 0 12px">${esc(al.body)}</p>
              <a class="btn small" href="${al.href}">${esc(al.cta)}</a>
            </div>`).join('')}
        </div>
      </div>
    `;

    el.querySelectorAll('[data-sw-stage]').forEach(b => {
      b.onclick = () => {
        st.stage = Number(b.dataset.swStage);
        Store.save();
        App.route();
      };
    });
    el.querySelectorAll('tr[data-go]').forEach(tr => {
      tr.onclick = e => { if (!e.target.closest('a')) App.go(tr.dataset.go); };
    });
  }
};

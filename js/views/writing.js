/* ============ 写作训练（基础翻译 + 大小作文 + 高分模板 + 评分标准） ============ */
Views.writing = {
  title: '写作训练',
  render(el, args) {
    if (args[0] === 'prompt' && args[1]) return renderWritingEditor(el, args[1]);
    if (args[0] === 'basics') return renderWritingBasics(el, args[1]);
    if (args[0] === 'templates') return renderWritingTemplates(el);
    if (args[0] === 'criteria') return renderWritingCriteria(el);
    renderWritingHub(el);
  }
};

function renderWritingHub(el) {
  const { Store, esc, levelBadge } = Core;
  const S = Store.state;
  const prompts = WRITING.prompts || [];
  let filter = 'all';

  function draw() {
    const list = prompts.filter(p => filter === 'all' || (filter === 'basic' && p.type === 'basic') || (filter === 't1' && p.task === 1) || (filter === 't2' && p.task === 2));
    el.innerHTML = `
      <div class="tabs">
        <a class="tab active" href="#/writing">${Core.icon('edit', 14)} 作文题库 (${prompts.length})</a>
        <a class="tab" href="#/writing/basics">${Core.icon('languages', 14)} 基础造句翻译</a>
        <a class="tab" href="#/writing/templates">${Core.icon('layers', 14)} 高分句型模板</a>
        <a class="tab" href="#/writing/criteria">${Core.icon('ruler', 14)} 雅思评分标准</a>
      </div>
      <div class="tabs">
        <button class="tab ${filter === 'all' ? 'active' : ''}" data-f="all">全部</button>
        <button class="tab ${filter === 'basic' ? 'active' : ''}" data-f="basic">基础段落 (L1-2)</button>
        <button class="tab ${filter === 't1' ? 'active' : ''}" data-f="t1">Task 1 小作文</button>
        <button class="tab ${filter === 't2' ? 'active' : ''}" data-f="t2">Task 2 大作文</button>
      </div>
      <div class="stack">
        ${list.map(p => {
          const draft = S.writing.drafts[p.id];
          const taskLabel = p.type === 'basic' ? '基础写作' : p.task === 1 ? `Task 1 · ${p.type}` : `Task 2 · ${p.type}`;
          return `<a class="list-item" href="#/writing/prompt/${p.id}" style="color:inherit">
            ${levelBadge(p.level)}
            <div class="grow">
              <div class="title"><span class="badge">${esc(taskLabel)}</span> ${esc(p.prompt.slice(0, 95))}${p.prompt.length > 95 ? '...' : ''}</div>
              <div class="muted small">${esc(p.promptCn || '')}</div>
            </div>
            ${draft && draft.words ? `<span class="badge ok">已写 ${draft.words} 词</span>` : '<span class="badge">未开始</span>'}
          </a>`;
        }).join('')}
      </div>
    `;
    el.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { filter = b.dataset.f; draw(); });
  }
  draw();
}

function renderWritingEditor(el, id) {
  const { Store, esc, levelBadge, wordCount, fmtTime } = Core;
  const p = (WRITING.prompts || []).find(x => x.id === id);
  if (!p) { el.innerHTML = '<div class="card">未找到题目 <a href="#/writing">返回</a></div>'; return; }

  const draft = Store.state.writing.drafts[p.id] || { text: '', words: 0 };
  const targetMin = p.type === 'basic' ? 100 : p.task === 1 ? 150 : 250;
  let timerSec = (p.task === 2 ? 40 : 20) * 60, timerInt = null;

  el.innerHTML = `
    <div class="row between mb">
      <a class="btn ghost small" href="#/writing">← 返回题库</a>
      <div class="row">
        <span class="timer-pill" id="wTimer">${Core.icon('clock', 14)} ${fmtTime(timerSec)}</span>
        <button class="btn secondary small" id="wTimerBtn">开始限时</button>
      </div>
    </div>

    <div class="card mb">
      <div class="row mb">${levelBadge(p.level)} <span class="badge">${p.type === 'basic' ? '基础写作' : 'Task ' + p.task + ' · ' + p.type}</span> <span class="muted small">建议字数：≥ ${targetMin} 词</span></div>
      <p style="font-size:1.05rem;font-weight:600">${esc(p.prompt)}</p>
      <p class="muted small">${esc(p.promptCn || '')}</p>
      ${p.data && p.data.headers ? `
        <div style="overflow-x:auto"><table class="data-table">
          <thead><tr>${p.data.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
          <tbody>${p.data.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>` : ''}
    </div>

    <div class="split">
      <div class="card">
        <div class="row between mb">
          <h3>${Core.icon('edit', 16)} 写作区</h3>
          <span class="wc badge" id="wcBadge">0 / ${targetMin} 词</span>
        </div>
        <textarea id="essayIn" class="editor" placeholder="在这里开始写作（内容自动保存）...">${esc(draft.text)}</textarea>
        <div class="row mt">
          <button class="btn" id="saveEssay">${Core.icon('save')} 保存并打卡</button>
          <button class="btn ghost small" id="clearEssay">清空</button>
          <span class="muted tiny" id="saveTip"></span>
        </div>
        <div id="wNext"></div>
      </div>

      <div class="stack">
        <details open>
          <summary>${Core.icon('brain', 15)} 审题思路与提纲</summary>
          <p class="small mt">${esc(p.analysis || '')}</p>
          ${p.outline ? `<ul class="small" style="padding-left:1.2em">${p.outline.map(o => `<li>${esc(o)}</li>`).join('')}</ul>` : ''}
        </details>

        <details>
          <summary>${Core.icon('star', 15)} 查看 Band 7.5+ 参考范文与点评</summary>
          <div class="sample mt">${esc(p.sample || '')}</div>
          ${p.sampleNotes ? `<div class="tip small mt"><b>范文点评：</b>${esc(p.sampleNotes)}</div>` : ''}
        </details>

        <details>
          <summary>${Core.icon('check-circle', 15)} 交卷前自查清单（冲击 7.0）</summary>
          <div class="mt small">
            ${['字数达到要求（Task 1 ≥ 150，Task 2 ≥ 250）', '是否完整回应了题目的每一个部分？', '每个主体段是否有清晰的中心句 (Topic Sentence)？', '检查第三人称单数、时态一致、可数名词复数', '是否避免了中式直译和口语化缩写 (don\'t / lots of)？', '是否使用了恰当的连接词和至少 2-3 个复合句？']
              .map(c => `<label class="milestone"><input type="checkbox" style="width:auto"><span>${c}</span></label>`).join('')}
          </div>
        </details>
      </div>
    </div>
  `;

  const inp = el.querySelector('#essayIn'), wcBadge = el.querySelector('#wcBadge'), tip = el.querySelector('#saveTip');
  function updateWC() {
    const n = wordCount(inp.value);
    wcBadge.textContent = `${n} / ${targetMin} 词`;
    wcBadge.className = 'wc badge ' + (n >= targetMin ? 'ok' : '');
    Store.state.writing.drafts[p.id] = { text: inp.value, words: n, updated: Core.today() };
    Store.save();
  }
  updateWC();
  inp.oninput = () => { updateWC(); tip.textContent = '已自动保存'; };

  el.querySelector('#saveEssay').onclick = () => {
    updateWC();
    Core.markDone('writing');
    Core.toast('作文已保存并完成今日写作打卡！');
    el.querySelector('#wNext').innerHTML = Core.nextStepBanner('writing', 'Step 7 · 今日写作打卡已完成');
  };
  el.querySelector('#clearEssay').onclick = () => { if (confirm('确定清空当前草稿？')) { inp.value = ''; updateWC(); } };
  el.querySelector('#wTimerBtn').onclick = function () {
    if (timerInt) { clearInterval(timerInt); timerInt = null; this.textContent = '继续限时'; return; }
    this.textContent = '暂停';
    timerInt = setInterval(() => {
      timerSec--;
      el.querySelector('#wTimer').innerHTML = Core.icon('clock', 14) + ' ' + fmtTime(timerSec);
      if (timerSec <= 0) { clearInterval(timerInt); timerInt = null; Core.toast('写作时间到！'); }
    }, 1000);
  };
  return () => { if (timerInt) clearInterval(timerInt); };
}

function renderWritingBasics(el, setId) {
  const { Store, esc, TTS } = Core;
  const basics = WRITING.basics || [];
  let cur = basics.find(b => b.id === setId) || basics[0];
  if (!cur) { el.innerHTML = '<div class="card">暂无基础翻译题</div>'; return; }

  el.innerHTML = `
    <div class="tabs">
      <a class="tab" href="#/writing">${Core.icon('edit', 14)} 作文题库</a>
      <a class="tab active" href="#/writing/basics">${Core.icon('languages', 14)} 基础造句翻译</a>
      <a class="tab" href="#/writing/templates">${Core.icon('layers', 14)} 高分句型模板</a>
      <a class="tab" href="#/writing/criteria">${Core.icon('ruler', 14)} 雅思评分标准</a>
    </div>
    <div class="tabs">
      ${basics.map(b => `<a class="tab ${b.id === cur.id ? 'active' : ''}" href="#/writing/basics/${b.id}">${esc(b.title)}</a>`).join('')}
    </div>
    <div class="card">
      <h3>${esc(cur.title)}</h3>
      <p class="muted small mb">先自己写出英文句子，再点击『查看参考译文』对比语法和用词。</p>
      ${cur.items.map((it, i) => `
        <div class="q">
          <div class="q-title">${i + 1}. ${esc(it.cn)}</div>
          <input type="text" placeholder="写下你的英文翻译..." class="mb" />
          <details><summary class="small">查看参考译文</summary>
            <div class="mt row between"><span><b>${esc(it.ref)}</b></span><button class="speak" data-spk="${esc(it.ref)}">${Core.icon('volume', 14)}</button></div>
          </details>
        </div>`).join('')}
      <button class="btn mt" id="doneBasics">${Core.icon('check-circle')} 完成本组翻译练习</button>
      <div id="wbNext"></div>
    </div>
  `;
  el.onclick = e => { const s = e.target.closest('[data-spk]'); if (s) TTS.speak(s.dataset.spk); };
  el.querySelector('#doneBasics').onclick = () => {
    Store.state.writing.basics[cur.id] = Core.today();
    Core.markDone('writing'); Store.save(); Core.toast('已完成本组翻译练习！');
    el.querySelector('#wbNext').innerHTML = Core.nextStepBanner('writing', `Step 7 · 翻译《${cur.title}》已完成`);
  };
}

function renderWritingTemplates(el) {
  const { esc, TTS } = Core;
  el.innerHTML = `
    <div class="tabs">
      <a class="tab" href="#/writing">${Core.icon('edit', 14)} 作文题库</a>
      <a class="tab" href="#/writing/basics">${Core.icon('languages', 14)} 基础造句翻译</a>
      <a class="tab active" href="#/writing/templates">${Core.icon('layers', 14)} 高分句型模板</a>
      <a class="tab" href="#/writing/criteria">${Core.icon('ruler', 14)} 雅思评分标准</a>
    </div>
    <div class="stack">
      ${(WRITING.templates || []).map(g => `
        <div class="card">
          <h3>${esc(g.title)}</h3>
          ${g.items.map(it => `
            <div class="phrase">
              <div class="en">${esc(it.en)} <button class="speak" data-spk="${esc(it.en)}">${Core.icon('volume', 14)}</button></div>
              <div class="cn">${esc(it.cn)}</div>
            </div>`).join('')}
        </div>`).join('')}
    </div>
  `;
  el.onclick = e => { const s = e.target.closest('[data-spk]'); if (s) TTS.speak(s.dataset.spk); };
}

function renderWritingCriteria(el) {
  const { esc } = Core;
  el.innerHTML = `
    <div class="tabs">
      <a class="tab" href="#/writing">${Core.icon('edit', 14)} 作文题库</a>
      <a class="tab" href="#/writing/basics">${Core.icon('languages', 14)} 基础造句翻译</a>
      <a class="tab" href="#/writing/templates">${Core.icon('layers', 14)} 高分句型模板</a>
      <a class="tab active" href="#/writing/criteria">${Core.icon('ruler', 14)} 雅思评分标准</a>
    </div>
    <div class="grid grid-2">
      ${(WRITING.criteria || []).map(c => `
        <div class="card">
          <h3>${esc(c.name)}</h3>
          <div class="warn small"><b>Band 6.0 特征：</b>${esc(c.band6)}</div>
          <div class="tip small"><b>Band 7.0 要求：</b>${esc(c.band7)}</div>
          <h4 class="small muted mt">自查要点</h4>
          <ul class="small" style="padding-left:1.2em">${(c.checklist || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        </div>`).join('')}
    </div>
  `;
}

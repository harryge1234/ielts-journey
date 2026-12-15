/* ============ 听力训练（逐句听写 + 雅思听力模拟） ============ */
Views.listening = {
  title: '听力训练',
  render(el, args) {
    if (args[0] === 'dict' && args[1]) return renderDictation(el, args[1]);
    if (args[0] === 'passage' && args[1]) return renderListeningPassage(el, args[1]);
    renderListeningHub(el, args[0] || 'dict');
  }
};

function renderListeningHub(el, tab) {
  const { Store, esc, LEVELS } = Core;
  const S = Store.state;
  const dicts = LISTENING.dictation || [];
  const passages = LISTENING.passages || [];
  let cur = tab === 'passage' ? 'passage' : 'dict', lvl = 0;

  function draw() {
    el.innerHTML = `
      <div class="tabs">
        <button class="tab ${cur === 'dict' ? 'active' : ''}" data-tab="dict">${Core.icon('edit', 14)} 逐句精听听写 (${dicts.length})</button>
        <button class="tab ${cur === 'passage' ? 'active' : ''}" data-tab="passage">${Core.icon('headphones', 14)} 雅思听力模拟 (${passages.length})</button>
      </div>
      <div class="tabs">
        <button class="tab ${lvl === 0 ? 'active' : ''}" data-lvl="0">全部级别</button>
        ${[1, 2, 3, 4].map(l => `<button class="tab ${lvl === l ? 'active' : ''}" data-lvl="${l}">L${l} ${LEVELS[l]}</button>`).join('')}
      </div>
      <div class="stack">
        ${cur === 'dict'
          ? dicts.filter(d => !lvl || d.level === lvl).map(d => {
              const rec = S.listening.dict[d.id];
              return `<a class="list-item" href="#/listening/dict/${d.id}" style="color:inherit">
                <span class="badge l${d.level}">L${d.level}</span>
                <div class="grow"><div class="title">${esc(d.title)}</div><div class="muted small">${d.sentences.length} 个句子 · 浏览器语音合成</div></div>
                ${rec ? `<span class="badge ok">最高 ${Math.round(rec.best * 100)}%</span>` : '<span class="badge">未练习</span>'}
              </a>`;
            }).join('')
          : passages.filter(p => !lvl || p.level === lvl).map(p => {
              const rec = S.listening.passages[p.id];
              const typeMap = { conversation: '对话', monologue: '独白', lecture: '学术讲座' };
              return `<a class="list-item" href="#/listening/passage/${p.id}" style="color:inherit">
                <span class="badge l${p.level}">L${p.level}</span>
                <div class="grow"><div class="title">${esc(p.title)}</div><div class="muted small">${typeMap[p.type] || p.type} · ${p.questions.length} 题</div></div>
                ${rec ? `<span class="badge ok">最高 ${Math.round(rec.best * 100)}%</span>` : '<span class="badge">未练习</span>'}
              </a>`;
            }).join('')}
      </div>
    `;
    el.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { cur = b.dataset.tab; draw(); });
    el.querySelectorAll('[data-lvl]').forEach(b => b.onclick = () => { lvl = Number(b.dataset.lvl); draw(); });
  }
  draw();
}

function diffWords(ref, input) {
  const r = Core.norm(ref).split(' ').filter(Boolean);
  const u = Core.norm(input).split(' ').filter(Boolean);
  let matched = 0;
  const uSet = u.slice();
  const html = r.map(w => {
    const idx = uSet.indexOf(w);
    if (idx !== -1) { uSet.splice(idx, 1); matched++; return `<span class="ok">${Core.esc(w)}</span>`; }
    return `<span class="miss">${Core.esc(w)}</span>`;
  }).join(' ');
  const extra = uSet.length ? ' ' + uSet.map(w => `<span class="extra">${Core.esc(w)}</span>`).join(' ') : '';
  return { html: html + extra, score: r.length ? matched / r.length : 1 };
}

function renderDictation(el, id) {
  const { Store, esc, TTS, levelBadge } = Core;
  const set = (LISTENING.dictation || []).find(d => d.id === id);
  if (!set) { el.innerHTML = '<div class="card">未找到听写组 <a href="#/listening">返回</a></div>'; return; }

  let idx = 0, rate = Store.state.settings.rate || 0.9, accent = Store.state.settings.accent || 'en-GB';
  let scores = [], checked = false;

  function draw() {
    if (idx >= set.sentences.length) {
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
      const prev = Store.state.listening.dict[set.id] || { best: 0, tries: 0 };
      Store.state.listening.dict[set.id] = { best: Math.max(prev.best, avg), tries: prev.tries + 1, last: Core.today() };
      Core.markDone('listening'); Store.save();
      el.innerHTML = `<div class="card empty"><div class="big">${Core.icon('headphones', 26)}</div><h2>听写完成！</h2><p>平均词准确率：<b>${Math.round(avg * 100)}%</b></p><div class="row mt" style="justify-content:center"><a class="btn secondary" href="#/listening/dict/${set.id}">再听一遍</a><a class="btn ghost" href="#/listening">返回听力目录</a></div></div>${Core.nextStepBanner('listening', `Step 5 · 听写《${set.title}》已完成`)}`;
      return;
    }
    const item = set.sentences[idx];
    checked = false;
    el.innerHTML = `
      <div class="row between mb">
        <a class="btn ghost small" href="#/listening">← 返回听力目录</a>
        <div class="row">${levelBadge(set.level)} <b>${esc(set.title)}</b> <span class="muted small">${idx + 1} / ${set.sentences.length}</span></div>
      </div>
      <div class="progress mb"><div style="width:${Math.round(idx / set.sentences.length * 100)}%"></div></div>

      <div class="card">
        <div class="player mb">
          <button class="btn" id="playBtn">${Core.icon('play', 14)} 播放句子</button>
          <button class="btn secondary small" id="slowBtn">${Core.icon('slow', 14)} 慢速 (0.7x)</button>
          <div class="spacer"></div>
          <label class="small">语速</label>
          <select id="rateSel" style="width:auto">
            <option value="0.7">0.7x</option><option value="0.85">0.85x</option><option value="1">1.0x</option><option value="1.15">1.15x</option>
          </select>
          <select id="accSel" style="width:auto">
            <option value="en-GB">英音 GB</option><option value="en-US">美音 US</option><option value="en-AU">澳音 AU</option>
          </select>
        </div>

        <textarea id="dictIn" rows="3" placeholder="听完后在这里输入你听到的英文句子（支持 Ctrl+Enter 检查）" spellcheck="false"></textarea>
        <div class="row mt">
          <button class="btn" id="checkBtn">核对答案</button>
          <button class="btn ghost" id="nextBtn" disabled>下一句 →</button>
          <span class="muted small" id="hintCn"></span>
        </div>
        <div id="diffOut" class="mt"></div>
      </div>
    `;
    const rateSel = el.querySelector('#rateSel'), accSel = el.querySelector('#accSel'), inp = el.querySelector('#dictIn');
    rateSel.value = String(rate); accSel.value = accent;
    rateSel.onchange = () => rate = Number(rateSel.value);
    accSel.onchange = () => accent = accSel.value;

    const play = r => TTS.speak(item.en, { rate: r || rate, accent });
    el.querySelector('#playBtn').onclick = () => { play(); inp.focus(); };
    el.querySelector('#slowBtn').onclick = () => { play(0.7); inp.focus(); };
    play(); inp.focus();

    function check() {
      if (checked) return;
      checked = true;
      const res = diffWords(item.en, inp.value);
      scores.push(res.score);
      el.querySelector('#diffOut').innerHTML = `
        <div class="card" style="background:var(--panel-2);box-shadow:none">
          <div class="small muted mb">对比结果（绿色=正确 · 红色波浪=漏词/错词 · 橙色删除线=多余词） · 准确率 <b>${Math.round(res.score * 100)}%</b></div>
          <div class="diff">${res.html}</div>
          <div class="mt"><b>原文：</b>${esc(item.en)}</div>
          <div class="muted small"><b>中文：</b>${esc(item.cn)}</div>
        </div>`;
      el.querySelector('#checkBtn').disabled = true;
      el.querySelector('#nextBtn').disabled = false;
    }
    el.querySelector('#checkBtn').onclick = check;
    el.querySelector('#nextBtn').onclick = () => { idx++; draw(); };
    inp.onkeydown = e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); if (!checked) check(); else { idx++; draw(); } }
    };
  }
  draw();
  return () => TTS.stop();
}

function renderListeningPassage(el, id) {
  const { Store, esc, TTS, speakLines, levelBadge, renderQuiz, bandFromPct } = Core;
  const p = (LISTENING.passages || []).find(x => x.id === id);
  if (!p) { el.innerHTML = '<div class="card">未找到听力材料 <a href="#/listening/passage">返回</a></div>'; return; }

  let rate = Store.state.settings.rate || 0.95, accent = Store.state.settings.accent || 'en-GB', playing = false;

  el.innerHTML = `
    <div class="row between mb">
      <a class="btn ghost small" href="#/listening/passage">← 返回听力列表</a>
      <div class="row">${levelBadge(p.level)} <b>${esc(p.title)}</b></div>
    </div>

    <div class="card mb">
      <div class="player">
        <button class="btn" id="playAll">${Core.icon('play', 14)} 播放全文</button>
        <button class="btn danger small" id="stopBtn">${Core.icon('stop', 13)} 停止</button>
        <span class="muted small" id="playStatus">准备就绪（共 ${p.script.length} 句）</span>
        <div class="spacer"></div>
        <select id="rateSel" style="width:auto">
          <option value="0.75">0.75x</option><option value="0.9">0.9x</option><option value="1">1.0x</option><option value="1.15">1.15x</option>
        </select>
        <select id="accSel" style="width:auto">
          <option value="en-GB">英音 GB</option><option value="en-US">美音 US</option><option value="en-AU">澳音 AU</option>
        </select>
        <button class="btn ghost small" id="toggleScript">${Core.icon('file-text', 14)} 显示/隐藏听力原文</button>
      </div>
      <div id="scriptBox" class="hidden mt" style="max-height:300px;overflow-y:auto;padding:10px;border-top:1px solid var(--border)">
        <div class="tiny muted mb">提示：点击任意一句可以单独重听该句。</div>
        ${p.script.map((s, i) => `<div class="script-line" data-si="${i}" style="cursor:pointer"><b>${esc(s.speaker)}:</b> ${esc(s.text)}</div>`).join('')}
      </div>
    </div>

    <div class="card">
      <h3>${Core.icon('file-text', 16)} 听力题目（${p.questions.length} 题）</h3>
      <div id="lQuiz" class="mt"></div>
    </div>
  `;

  const rateSel = el.querySelector('#rateSel'), accSel = el.querySelector('#accSel'), statusEl = el.querySelector('#playStatus');
  rateSel.value = String(rate); accSel.value = accent;
  rateSel.onchange = () => rate = Number(rateSel.value);
  accSel.onchange = () => accent = accSel.value;

  el.querySelector('#toggleScript').onclick = () => el.querySelector('#scriptBox').classList.toggle('hidden');
  el.querySelector('#scriptBox').onclick = e => {
    const line = e.target.closest('.script-line');
    if (!line) return;
    const idx = Number(line.dataset.si);
    el.querySelectorAll('.script-line').forEach(x => x.classList.remove('playing'));
    line.classList.add('playing');
    TTS.speak(p.script[idx].text, { rate, accent });
  };

  el.querySelector('#playAll').onclick = async () => {
    playing = true;
    statusEl.textContent = '正在播放...';
    const finished = await speakLines(p.script, i => {
      el.querySelectorAll('.script-line').forEach((x, k) => x.classList.toggle('playing', k === i));
      if (i >= 0) statusEl.textContent = `正在播放第 ${i + 1} / ${p.script.length} 句`;
    }, { rate, accent });
    playing = false;
    if (finished) statusEl.textContent = '播放完成';
  };
  el.querySelector('#stopBtn').onclick = () => { TTS.stop(); playing = false; statusEl.textContent = '已停止'; el.querySelectorAll('.script-line').forEach(x => x.classList.remove('playing')); };

  renderQuiz(el.querySelector('#lQuiz'), p.questions, {
    mistakeType: 'listening', ref: p.id, refTitle: p.title,
    nextStepKey: 'listening', completedLabel: `Step 5 · 听力《${p.title}》已完成`,
    onSubmit(correct, total) {
      const pct = Math.round(correct / total * 100);
      const prev = Store.state.listening.passages[p.id] || { best: 0, tries: 0 };
      Store.state.listening.passages[p.id] = { best: Math.max(prev.best, correct / total), tries: prev.tries + 1, last: Core.today() };
      Core.markDone('listening'); Store.save();
      el.querySelector('#scriptBox').classList.remove('hidden');
      Core.toast(`估算听力分数：Band ${bandFromPct(pct)}`);
    }
  });
  return () => TTS.stop();
}

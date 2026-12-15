/* ============ 词汇模块（间隔重复 SRS + 拼写 + 测验 + 词表） ============ */
Views.vocab = {
  title: '词汇学习',
  render(el, args) {
    const mode = args[0] || 'hub';
    if (mode === 'review') return renderSession(el, 'review');
    if (mode === 'learn') return renderSession(el, 'learn', Number(args[1]) || Core.Store.state.settings.stage);
    if (mode === 'spell') return renderSpell(el, Number(args[1]) || Core.Store.state.settings.stage);
    if (mode === 'quiz') return renderVocabQuiz(el, Number(args[1]) || Core.Store.state.settings.stage);
    if (mode === 'list') return renderList(el, Number(args[1]) || 0);
    renderHub(el);
  }
};

function renderHub(el) {
  const { Store, SRS, Words, LEVELS, act } = Core;
  const S = Store.state;
  const all = Words.all();
  const due = SRS.dueIds();
  const learned = Object.keys(S.vocab).length;
  const mastered = Object.keys(S.vocab).filter(id => SRS.status(id) === 'mastered').length;
  const lvl = S.settings.stage;

  el.innerHTML = `
    <div class="grid grid-4 mb">
      <div class="stat-box"><b>${due.length}</b><span>今日待复习</span></div>
      <div class="stat-box"><b>${act().words || 0} / ${S.settings.newPerDay}</b><span>今日新词</span></div>
      <div class="stat-box"><b>${learned}</b><span>累计已学</span></div>
      <div class="stat-box"><b>${mastered}</b><span>已掌握 (间隔≥21天)</span></div>
    </div>

    <div class="grid grid-2 mb">
      <div class="card">
        <h3>${Core.icon('repeat', 16)} 间隔重复复习 (SRS)</h3>
        <p class="muted small">系统基于艾宾浩斯遗忘曲线（SM-2 算法）安排复习，在快忘记时提醒你巩固。</p>
        <div class="row mt">
          <a class="btn lg" href="#/vocab/review">${due.length > 0 ? `开始复习 (${due.length} 词)` : `${Core.icon('check')} 今日复习已完成`}</a>
        </div>
      </div>
      <div class="card">
        <h3>${Core.icon('sparkles', 16)} 学习新词 & 专项训练</h3>
        <p class="muted small">支持闪卡记忆、听音拼写和快速选择题测验，点击喇叭可随时听英/美发音。</p>
        <div class="row mt">
          <a class="btn" href="#/vocab/learn/${lvl}">学新词 (L${lvl})</a>
          <a class="btn secondary" href="#/vocab/spell/${lvl}">听写拼词</a>
          <a class="btn ghost" href="#/vocab/quiz/${lvl}">词汇测验</a>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-title">
        <h3>${Core.icon('cards', 16)} 分级词库（共 ${all.length} 词）</h3>
        <a class="btn ghost small" href="#/vocab/list/0">浏览全部词表 / 添加生词</a>
      </div>
      <div class="grid grid-2">
        ${[1, 2, 3, 4].map(l => {
          const list = all.filter(w => w.level === l);
          const done = list.filter(w => S.vocab[w.id]).length;
          const m = list.filter(w => SRS.status(w.id) === 'mastered').length;
          const pct = list.length ? Math.round(done / list.length * 100) : 0;
          return `
            <div class="card" style="box-shadow:none">
              <div class="row between">
                <div><span class="badge l${l}">Level ${l}</span> <b>${LEVELS[l]}</b></div>
                <span class="muted small">${done}/${list.length} 已学 · ${m} 掌握</span>
              </div>
              <div class="progress mt mb"><div style="width:${pct}%"></div></div>
              <div class="row">
                <a class="btn small" href="#/vocab/learn/${l}">学新词</a>
                <a class="btn secondary small" href="#/vocab/spell/${l}">拼写</a>
                <a class="btn ghost small" href="#/vocab/quiz/${l}">测验</a>
                <a class="btn ghost small" href="#/vocab/list/${l}">词表</a>
              </div>
            </div>`;
        }).join('')}
      </div>
    </div>
  `;
}

function renderSession(el, mode, level) {
  const { Store, SRS, Words, esc, TTS, levelBadge } = Core;
  const S = Store.state;
  let queue = [];
  if (mode === 'review') {
    queue = SRS.dueIds().map(id => Words.get(id)).filter(Boolean);
  } else {
    const newLimit = Math.max(5, S.settings.newPerDay);
    queue = Words.all().filter(w => w.level === level && SRS.isNew(w.id)).slice(0, newLimit);
  }
  if (!queue.length) {
    const key = mode === 'review' ? 'vocab_review' : 'vocab_learn';
    Core.markDone(key);
    el.innerHTML = `<div class="card empty"><div class="big">${Core.icon('award', 26)}</div><h3>${mode === 'review' ? '今日没有到期需要复习的单词！' : `Level ${level} 的新词已经全部学完了！`}</h3><div class="row mt" style="justify-content:center"><a class="btn ghost" href="#/vocab">返回词汇中心</a></div></div>${Core.nextStepBanner(key, mode === 'review' ? 'Step 1 单词复习已完成' : 'Step 2 新词学习已完成')}`;
    return;
  }

  let idx = 0, revealed = false, done = 0;
  const totalInit = queue.length;

  function draw() {
    if (idx >= queue.length) {
      const key = mode === 'review' ? 'vocab_review' : 'vocab_learn';
      Core.markDone('vocab');
      Core.markDone(key);
      el.innerHTML = `<div class="card empty"><div class="big">${Core.icon('award', 26)}</div><h2>本轮学习完成！</h2><p class="muted">共完成 ${done} 次卡片记忆，明天继续巩固。</p><div class="row mt" style="justify-content:center"><a class="btn ghost" href="#/vocab">返回词汇中心</a></div></div>${Core.nextStepBanner(key, mode === 'review' ? 'Step 1 单词复习已完成' : 'Step 2 新词学习已完成')}`;
      return;
    }
    const w = queue[idx];
    el.innerHTML = `
      <div class="row between mb">
        <a class="btn ghost small" href="#/vocab">← 返回</a>
        <span class="muted small">${mode === 'review' ? '间隔复习' : `Level ${level} 新词`} · ${idx + 1} / ${queue.length}</span>
        <span class="tiny muted">快捷键：<span class="kbd">Space</span> 翻面 · <span class="kbd">1-4</span> 评分 · <span class="kbd">R</span> 朗读</span>
      </div>
      <div class="progress mb"><div style="width:${Math.round(idx / queue.length * 100)}%"></div></div>

      <div class="flashcard">
        <div class="row mb">${w.level ? levelBadge(w.level) : '<span class="badge">自建生词</span>'} <span class="badge">${esc(w.topic || '')}</span></div>
        <div class="word">${esc(w.word)}</div>
        <div class="row mt" style="justify-content:center">
          <span class="phon">${esc(w.phonetic || '')}</span>
          <button class="speak" id="spkWord" title="朗读单词">${Core.icon('volume', 17)}</button>
        </div>

        ${revealed ? `
          <div class="meaning"><span class="muted small">${esc(w.pos || '')}</span> ${esc(w.cn)}</div>
          ${w.collocation ? `<div class="small mt"><span class="badge">常见搭配</span> ${esc(w.collocation)}</div>` : ''}
          ${w.example ? `
            <div class="ex">
              <div>${esc(w.example)} <button class="speak" id="spkEx" title="朗读例句">${Core.icon('volume', 15)}</button></div>
              <div class="ex-cn">${esc(w.exampleCn || '')}</div>
            </div>` : ''}
        ` : `
          <div class="mt"><button class="btn lg" id="revealBtn">显示释义与例句 (Space)</button></div>
        `}
      </div>

      ${revealed ? `
        <div class="rate-btns">
          <button class="btn danger" data-q="0">忘记 (1)<small>稍后重来</small></button>
          <button class="btn warn" data-q="1">模糊 (2)<small>${SRS.preview(w.id, 1)}</small></button>
          <button class="btn success" data-q="2">认识 (3)<small>${SRS.preview(w.id, 2)}</small></button>
          <button class="btn" data-q="3">太简单 (4)<small>${SRS.preview(w.id, 3)}</small></button>
        </div>` : ''}
    `;

    el.querySelector('#spkWord').onclick = () => TTS.speak(w.word);
    if (!revealed) {
      TTS.speak(w.word);
      el.querySelector('#revealBtn').onclick = () => { revealed = true; draw(); };
    } else {
      const spkEx = el.querySelector('#spkEx');
      if (spkEx) spkEx.onclick = () => TTS.speak(w.example);
      el.querySelectorAll('[data-q]').forEach(b => b.onclick = () => rate(Number(b.dataset.q)));
    }
  }

  function rate(q) {
    const w = queue[idx];
    SRS.rate(w.id, q);
    done++;
    if (q === 0) queue.push(w); // repeat in this session
    idx++; revealed = false;
    draw();
  }

  const onKey = e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.code === 'Space') { e.preventDefault(); if (!revealed) { revealed = true; draw(); } }
    else if (e.key === 'r' || e.key === 'R') { if (queue[idx]) TTS.speak(queue[idx].word); }
    else if (revealed && ['1', '2', '3', '4'].includes(e.key)) { rate(Number(e.key) - 1); }
  };
  window.addEventListener('keydown', onKey);
  draw();
  return () => window.removeEventListener('keydown', onKey);
}

function renderSpell(el, level) {
  const { Words, shuffle, esc, TTS, norm } = Core;
  const pool = Words.all().filter(w => w.level === level);
  const list = shuffle(pool).slice(0, 15);
  let i = 0, okCount = 0;

  function draw() {
    if (i >= list.length) {
      Core.markDone('vocab');
      Core.markDone('vocab_quiz');
      el.innerHTML = `<div class="card empty"><div class="big">${Core.icon('keyboard', 26)}</div><h2>拼写训练完成！</h2><p>答对 ${okCount} / ${list.length} 题</p><div class="row mt" style="justify-content:center"><a class="btn secondary" href="#/vocab/spell/${level}">再来一组</a><a class="btn ghost" href="#/vocab">返回词汇中心</a></div></div>${Core.nextStepBanner('vocab_quiz', '听音拼写训练已完成')}`;
      return;
    }
    const w = list[i];
    el.innerHTML = `
      <div class="row between mb"><a class="btn ghost small" href="#/vocab">← 返回</a><span class="muted small">Level ${level} 听音拼写 · ${i + 1}/${list.length}</span></div>
      <div class="card center" style="padding:32px">
        <div class="muted small mb">${esc(w.pos || '')}</div>
        <h2 style="font-size:1.5rem">${esc(w.cn)}</h2>
        <div class="row mt mb" style="justify-content:center">
          <button class="btn secondary" id="playBtn">${Core.icon('volume')} 听发音</button>
          <button class="btn ghost small" id="hintBtn">${Core.icon('bulb')} 提示首字母</button>
        </div>
        <div style="max-width:340px;margin:0 auto">
          <input type="text" id="spellIn" placeholder="输入英文单词" autocomplete="off" spellcheck="false" style="text-align:center;font-size:1.2rem" />
        </div>
        <div class="row mt" style="justify-content:center">
          <button class="btn lg" id="submitSpell">${Core.icon('check-circle', 15)} 提交答案</button>
          <button class="btn secondary lg hidden" id="nextSpell">下一题 ${Core.icon('arrow-right', 14)}</button>
        </div>
        <div id="fb" class="mt"></div>
      </div>
    `;
    const inp = el.querySelector('#spellIn'), fb = el.querySelector('#fb');
    const subBtn = el.querySelector('#submitSpell'), nextBtn = el.querySelector('#nextSpell');
    inp.focus(); TTS.speak(w.word);
    el.querySelector('#playBtn').onclick = () => { TTS.speak(w.word); inp.focus(); };
    el.querySelector('#hintBtn').onclick = () => { fb.innerHTML = `<span class="muted">提示：${esc(w.word[0])}${'_'.repeat(Math.max(1, w.word.length - 1))}（共 ${w.word.length} 字母）</span>`; inp.focus(); };
    let checked = false;
    function submitOne() {
      if (checked) { i++; draw(); return; }
      checked = true;
      inp.disabled = true;
      subBtn.classList.add('hidden');
      nextBtn.classList.remove('hidden');
      const right = norm(inp.value) === norm(w.word);
      if (right) { okCount++; fb.innerHTML = `<div class="score-banner good">${Core.icon('check-circle')} 拼写正确！<b>${esc(w.word)}</b> ${esc(w.phonetic || '')}</div>`; }
      else {
        Core.addMistake({ type: 'vocab', ref: w.id, refTitle: w.word, q: `拼写：${w.cn}`, your: inp.value || '(空)', correct: w.word, explain: `${w.phonetic || ''} ${w.example || ''}` });
        fb.innerHTML = `<div class="score-banner bad">${Core.icon('x-circle')} 正确答案：<b>${esc(w.word)}</b> ${esc(w.phonetic || '')}</div><div class="small muted mt">${esc(w.example || '')}</div>`;
      }
      nextBtn.focus();
    }
    subBtn.onclick = submitOne;
    nextBtn.onclick = () => { i++; draw(); };
    inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); submitOne(); } };
  }
  draw();
}

function renderVocabQuiz(el, level) {
  const { Words, shuffle, renderQuiz } = Core;
  const pool = Words.all().filter(w => w.level === level);
  const picked = shuffle(pool).slice(0, 12);
  const qs = picked.map(w => {
    const distractors = shuffle(pool.filter(x => x.id !== w.id)).slice(0, 3).map(x => x.cn);
    const opts = shuffle([w.cn, ...distractors]);
    return { type: 'mcq', q: `${w.word}  ${w.phonetic || ''}  (${w.pos || ''})`, options: opts, answer: opts.indexOf(w.cn), explain: `${w.cn}｜例句：${w.example} (${w.exampleCn})` };
  });
  el.innerHTML = `<div class="row mb"><a class="btn ghost small" href="#/vocab">← 返回词汇中心</a></div><div class="card"><h2>${Core.icon('file-text', 18)} Level ${level} 词汇速测（${qs.length} 题）</h2><div id="vq" class="mt"></div></div>`;
  renderQuiz(el.querySelector('#vq'), qs, {
    mistakeType: 'vocab', ref: 'L' + level, refTitle: `Level ${level} 词汇测验`,
    nextStepKey: 'vocab_quiz', completedLabel: `Step 3 · Level ${level} 词汇速测已完成`,
    onSubmit() { Core.markDone('vocab'); Core.markDone('vocab_quiz'); }
  });
}

function renderList(el, initLevel) {
  const { Store, Words, SRS, esc, TTS, LEVELS } = Core;
  let lvl = initLevel, kw = '', statusFilter = 'all';

  el.innerHTML = `
    <div class="row between mb">
      <a class="btn ghost small" href="#/vocab">← 返回词汇中心</a>
      <button class="btn small" id="addWordBtn">${Core.icon('plus')} 添加自定义生词</button>
    </div>
    <div class="card">
      <div class="row mb">
        <select id="lvlSel" style="width:auto">
          <option value="0">全部级别</option>
          <option value="1">L1 基础巩固</option><option value="2">L2 进阶提升</option>
          <option value="3">L3 雅思核心</option><option value="4">L4 高分冲刺</option>
          <option value="-1">自建生词</option>
        </select>
        <select id="stSel" style="width:auto">
          <option value="all">全部状态</option><option value="new">未学</option><option value="learning">学习中</option><option value="mastered">已掌握</option>
        </select>
        <input type="text" id="kwIn" placeholder="搜索英文、中文或话题..." style="max-width:260px" />
        <span class="muted small" id="cnt"></span>
      </div>
      <div style="overflow-x:auto"><table class="word-table"><thead><tr><th>单词</th><th>音标/词性</th><th>释义与搭配</th><th>状态</th></tr></thead><tbody id="tb"></tbody></table></div>
    </div>
  `;
  const lvlSel = el.querySelector('#lvlSel'), stSel = el.querySelector('#stSel'), kwIn = el.querySelector('#kwIn'), tb = el.querySelector('#tb'), cnt = el.querySelector('#cnt');
  lvlSel.value = String(lvl);

  function renderRows() {
    const q = kw.trim().toLowerCase();
    const list = Words.all().filter(w => {
      if (lvl === -1 && w.level !== 0) return false;
      if (lvl > 0 && w.level !== lvl) return false;
      if (statusFilter !== 'all' && SRS.status(w.id) !== statusFilter) return false;
      if (q && !(w.word.toLowerCase().includes(q) || (w.cn || '').toLowerCase().includes(q) || (w.topic || '').toLowerCase().includes(q))) return false;
      return true;
    });
    cnt.textContent = `共 ${list.length} 词`;
    const stMap = { new: '<span class="badge">未学</span>', learning: '<span class="badge l2">学习中</span>', mastered: '<span class="badge ok">已掌握</span>' };
    tb.innerHTML = list.slice(0, 200).map(w => `
      <tr>
        <td><b>${esc(w.word)}</b> <button class="speak" data-spk="${esc(w.word)}">${Core.icon('volume', 14)}</button>${w.level ? `<div class="tiny muted">L${w.level} · ${esc(w.topic || '')}</div>` : '<div class="tiny muted">自建</div>'}</td>
        <td class="small muted">${esc(w.phonetic || '')}<br>${esc(w.pos || '')}</td>
        <td><div>${esc(w.cn)}</div>${w.collocation ? `<div class="tiny muted">搭配：${esc(w.collocation)}</div>` : ''}${w.example ? `<div class="tiny muted">${esc(w.example)}</div>` : ''}</td>
        <td>${stMap[SRS.status(w.id)]}</td>
      </tr>`).join('') + (list.length > 200 ? `<tr><td colspan="4" class="center muted small">仅展示前 200 条，请用筛选或搜索缩小范围</td></tr>` : '');
  }
  tb.onclick = e => { const b = e.target.closest('[data-spk]'); if (b) TTS.speak(b.dataset.spk); };
  lvlSel.onchange = () => { lvl = Number(lvlSel.value); renderRows(); };
  stSel.onchange = () => { statusFilter = stSel.value; renderRows(); };
  kwIn.oninput = () => { kw = kwIn.value; renderRows(); };
  el.querySelector('#addWordBtn').onclick = () => {
    Core.modal(`
      <h3>${Core.icon('plus', 16)} 添加自定义生词</h3>
      <div class="stack mt">
        <div><label>英文单词</label><input type="text" id="cwWord" placeholder="如：resilient" /></div>
        <div class="grid grid-2">
          <div><label>词性</label><input type="text" id="cwPos" placeholder="adj." /></div>
          <div><label>音标（可选）</label><input type="text" id="cwPhon" placeholder="/rɪˈzɪliənt/" /></div>
        </div>
        <div><label>中文释义</label><input type="text" id="cwCn" placeholder="有韧性的；能迅速恢复的" /></div>
        <div><label>例句（可选）</label><input type="text" id="cwEx" placeholder="Children are often very resilient." /></div>
        <button class="btn" id="cwSave">保存并加入词库</button>
      </div>
    `, (body, close) => {
      body.querySelector('#cwSave').onclick = () => {
        const word = body.querySelector('#cwWord').value.trim();
        const cn = body.querySelector('#cwCn').value.trim();
        if (!word || !cn) return Core.toast('请填写单词和释义');
        Store.state.customWords.unshift({ id: 'c-' + Date.now(), word, pos: body.querySelector('#cwPos').value.trim(), phonetic: body.querySelector('#cwPhon').value.trim(), cn, example: body.querySelector('#cwEx').value.trim(), exampleCn: '' });
        Words.invalidate(); Store.save(); close(); Core.toast('已添加到词库'); renderRows();
      };
    });
  };
  renderRows();
}

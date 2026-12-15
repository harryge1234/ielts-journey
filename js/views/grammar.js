/* ============ 语法精讲与测验 ============ */
Views.grammar = {
  title: '语法系统课',
  render(el, args) {
    if (args[0]) return renderGrammarLesson(el, args[0]);
    const { Store, esc, LEVELS } = Core;
    const S = Store.state;
    let filter = 0;

    function draw() {
      const list = filter ? GRAMMAR.filter(g => g.level === filter) : GRAMMAR;
      el.innerHTML = `
        <div class="tabs">
          <button class="tab ${filter === 0 ? 'active' : ''}" data-f="0">全部 (${GRAMMAR.length})</button>
          ${[1, 2, 3, 4].map(l => `<button class="tab ${filter === l ? 'active' : ''}" data-f="${l}">L${l} ${LEVELS[l]}</button>`).join('')}
        </div>
        <div class="stack">
          ${list.map((g, idx) => {
            const rec = S.grammar[g.id];
            const best = rec ? Math.round(rec.best * 100) : null;
            return `
              <a class="list-item" href="#/grammar/${g.id}" style="color:inherit">
                <span class="badge l${g.level}">L${g.level}</span>
                <div class="grow">
                  <div class="title">${esc(g.title)} <span class="muted small" style="font-weight:400">${esc(g.subtitle || '')}</span></div>
                  <div class="muted small">${esc(g.summary || '')}</div>
                </div>
                ${best != null ? `<span class="badge ${best >= 80 ? 'ok' : 'l2'}">最高 ${best}%</span>` : '<span class="badge">未学习</span>'}
              </a>`;
          }).join('')}
        </div>
      `;
      el.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { filter = Number(b.dataset.f); draw(); });
    }
    draw();
  }
};

function renderGrammarLesson(el, id) {
  const { Store, esc, levelBadge, renderQuiz } = Core;
  const idx = GRAMMAR.findIndex(g => g.id === id);
  const g = GRAMMAR[idx];
  if (!g) { el.innerHTML = '<div class="card">未找到该课程 <a href="#/grammar">返回</a></div>'; return; }
  const prev = GRAMMAR[idx - 1], next = GRAMMAR[idx + 1];

  el.innerHTML = `
    <div class="row between mb">
      <a class="btn ghost small" href="#/grammar">← 返回语法目录</a>
      <div class="row">
        ${prev ? `<a class="btn ghost small" href="#/grammar/${prev.id}">上一课</a>` : ''}
        ${next ? `<a class="btn secondary small" href="#/grammar/${next.id}">下一课 →</a>` : ''}
      </div>
    </div>

    <div class="card">
      <div class="row mb">${levelBadge(g.level)} <span class="muted small">${esc(g.subtitle || '')}</span></div>
      <h1>${esc(g.title)}</h1>
      <p class="muted">${esc(g.summary || '')}</p>
      <div class="lesson-content mt">${g.content}</div>
    </div>

    <div class="card mt">
      <h2>${Core.icon('file-text', 18)} 课后巩固测验（${(g.quiz || []).length} 题）</h2>
      <div id="gQuiz" class="mt"></div>
    </div>
  `;

  if (g.quiz && g.quiz.length) {
    renderQuiz(el.querySelector('#gQuiz'), g.quiz.map(q => Object.assign({ type: 'mcq' }, q)), {
      mistakeType: 'grammar', ref: g.id, refTitle: g.title,
      nextStepKey: 'grammar', completedLabel: `Step 4 · 语法《${g.title}》已完成`,
      onSubmit(correct, total) {
        const rate = correct / total;
        const prevRec = Store.state.grammar[g.id] || { best: 0, tries: 0 };
        Store.state.grammar[g.id] = { best: Math.max(prevRec.best, rate), tries: prevRec.tries + 1, last: Core.today() };
        Core.markDone('grammar');
        Store.save();
      }
    });
  }
}

/* ============ 错题本与生词本 ============ */
Views.notebook = {
  title: '错题本 / 生词本',
  render(el) {
    const { Store, esc, Words, TTS } = Core;
    const S = Store.state;
    let tab = 'mistakes', typeFilter = 'all';

    function draw() {
      const mistakes = S.mistakes.filter(m => typeFilter === 'all' || m.type === typeFilter);
      const hardWords = Words.all().filter(w => {
        const c = S.vocab[w.id];
        return w.level === 0 || (c && c.lapses > 0);
      });
      const typeNames = { vocab: '词汇', grammar: '语法', reading: '阅读', listening: '听力' };

      el.innerHTML = `
        <div class="tabs">
          <button class="tab ${tab === 'mistakes' ? 'active' : ''}" data-t="mistakes">${Core.icon('x-circle', 14)} 错题本 (${S.mistakes.length})</button>
          <button class="tab ${tab === 'words' ? 'active' : ''}" data-t="words">${Core.icon('star', 14)} 生词 / 难词本 (${hardWords.length})</button>
        </div>

        ${tab === 'mistakes' ? `
          <div class="row between mb">
            <div class="tabs" style="margin:0">
              <button class="tab ${typeFilter === 'all' ? 'active' : ''}" data-f="all">全部</button>
              <button class="tab ${typeFilter === 'vocab' ? 'active' : ''}" data-f="vocab">词汇</button>
              <button class="tab ${typeFilter === 'grammar' ? 'active' : ''}" data-f="grammar">语法</button>
              <button class="tab ${typeFilter === 'reading' ? 'active' : ''}" data-f="reading">阅读</button>
              <button class="tab ${typeFilter === 'listening' ? 'active' : ''}" data-f="listening">听力</button>
            </div>
            ${S.mistakes.length ? '<button class="btn ghost small" id="clearM">清空全部错题</button>' : ''}
          </div>
          ${mistakes.length ? mistakes.map((m, idx) => `
            <div class="card">
              <div class="row between mb">
                <div class="row"><span class="badge bad">${typeNames[m.type] || m.type}</span> <b class="small">${esc(m.refTitle || '')}</b> <span class="tiny muted">${esc(m.date || '')}</span></div>
                <button class="btn ghost small" data-del-m="${idx}">${Core.icon('check', 13)} 已掌握，移出</button>
              </div>
              <div class="mb"><b>${esc(m.q)}</b></div>
              <div class="small">你的答案：<span style="color:var(--red)">${esc(m.your)}</span> ｜ 正确答案：<span style="color:var(--green)"><b>${esc(m.correct)}</b></span></div>
              ${m.explain ? `<div class="explain mt">${esc(m.explain)}</div>` : ''}
            </div>`).join('')
            : `<div class="card empty"><div class="big">${Core.icon('sparkles', 26)}</div><h3>目前没有错题！</h3><p class="small">做练习答错的题目会自动收集到这里方便复习。</p></div>`}
        ` : `
          <div class="card">
            <div class="row between mb">
              <h3>${Core.icon('star', 16)} 自定义生词 & 遗忘过的高频难词</h3>
              <a class="btn secondary small" href="#/vocab/list/-1">去词库管理</a>
            </div>
            ${hardWords.length ? `
              <table class="word-table">
                <thead><tr><th>单词</th><th>释义</th><th>来源/遗忘次数</th><th>操作</th></tr></thead>
                <tbody>
                  ${hardWords.map(w => {
                    const c = S.vocab[w.id];
                    return `<tr>
                      <td><b>${esc(w.word)}</b> <button class="speak" data-spk="${esc(w.word)}">${Core.icon('volume', 14)}</button><div class="tiny muted">${esc(w.phonetic || '')}</div></td>
                      <td>${esc(w.cn)}<div class="tiny muted">${esc(w.example || '')}</div></td>
                      <td>${w.level === 0 ? '<span class="badge">自建生词</span>' : `<span class="badge bad">忘记 ${c.lapses} 次</span>`}</td>
                      <td>${w.level === 0 ? `<button class="btn ghost small" data-del-w="${w.id}">删除</button>` : '<a class="btn ghost small" href="#/vocab/review">复习</a>'}</td>
                    </tr>`;
                  }).join('')}
                </tbody>
              </table>`
              : `<div class="empty"><div class="big">${Core.icon('cards', 26)}</div><p>阅读中点击生词或背词时选『忘记』的单词会出现在这里。</p></div>`}
          </div>
        `}
      `;

      el.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
      el.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { typeFilter = b.dataset.f; draw(); });
      el.querySelectorAll('[data-del-m]').forEach(b => b.onclick = () => {
        const target = mistakes[Number(b.dataset.delM)];
        const realIdx = S.mistakes.indexOf(target);
        if (realIdx !== -1) S.mistakes.splice(realIdx, 1);
        Store.save(); draw();
      });
      el.querySelectorAll('[data-del-w]').forEach(b => b.onclick = () => {
        S.customWords = S.customWords.filter(w => w.id !== b.dataset.delW);
        Words.invalidate(); Store.save(); draw();
      });
      el.querySelectorAll('[data-spk]').forEach(b => b.onclick = () => TTS.speak(b.dataset.spk));
      const clr = el.querySelector('#clearM');
      if (clr) clr.onclick = () => { if (confirm('确定清空所有错题记录？')) { S.mistakes = []; Store.save(); draw(); } };
    }
    draw();
  }
};

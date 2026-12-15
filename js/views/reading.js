/* ============ 精读与雅思阅读 ============ */
Views.reading = {
  title: '阅读训练',
  render(el, args) {
    if (args[0]) return renderReadingPassage(el, args[0]);
    const { Store, esc, LEVELS } = Core;
    const S = Store.state;
    let lvl = 0;

    function draw() {
      const list = lvl ? READING.filter(r => r.level === lvl) : READING;
      el.innerHTML = `
        <div class="tabs">
          <button class="tab ${lvl === 0 ? 'active' : ''}" data-l="0">全部 (${READING.length})</button>
          ${[1, 2, 3, 4].map(l => `<button class="tab ${lvl === l ? 'active' : ''}" data-l="${l}">L${l} ${LEVELS[l]}</button>`).join('')}
        </div>
        <div class="stack">
          ${list.map(r => {
            const rec = S.reading[r.id];
            return `<a class="list-item" href="#/reading/${r.id}" style="color:inherit">
              <span class="badge l${r.level}">L${r.level}</span>
              <div class="grow">
                <div class="title">${esc(r.title)}</div>
                <div class="muted small">${esc(r.topic || '')} · 约 ${r.wordCount || '?'} 词 · ${r.questions.length} 题</div>
              </div>
              ${rec ? `<span class="badge ok">最高 ${Math.round(rec.best * 100)}% (Band ${Core.bandFromPct(Math.round(rec.best * 100))})</span>` : '<span class="badge">未做</span>'}
            </a>`;
          }).join('')}
        </div>
      `;
      el.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { lvl = Number(b.dataset.l); draw(); });
    }
    draw();
  }
};

function renderReadingPassage(el, id) {
  const { Store, esc, levelBadge, renderQuiz, bandFromPct, fmtTime, Words, TTS } = Core;
  const r = READING.find(x => x.id === id);
  if (!r) { el.innerHTML = '<div class="card">未找到文章 <a href="#/reading">返回</a></div>'; return; }

  // highlight glossary words inside paragraph text
  const glList = r.glossary || [];
  function decorateParagraph(text) {
    let html = esc(text);
    glList.forEach((g, idx) => {
      const re = new RegExp(`\\b(${g.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[a-z]*)\\b`, 'i');
      html = html.replace(re, `<span class="gl" data-gi="${idx}" title="${esc(g.cn)}">$1</span>`);
    });
    return html;
  }

  let timerSec = r.level >= 3 ? 20 * 60 : 12 * 60;
  let timerInt = null;

  el.innerHTML = `
    <div class="row between mb">
      <a class="btn ghost small" href="#/reading">← 返回阅读目录</a>
      <div class="row">
        <span class="timer-pill" id="rTimer">${Core.icon('clock', 14)} ${fmtTime(timerSec)}</span>
        <button class="btn secondary small" id="startTimer">开始限时</button>
        <button class="btn ghost small" id="readAloud">${Core.icon('volume', 14)} 朗读全文</button>
      </div>
    </div>

    <div class="split">
      <div class="pane card passage">
        <div class="row mb">${levelBadge(r.level)} <span class="badge">${esc(r.topic || '')}</span> <span class="muted small">约 ${r.wordCount || ''} 词</span></div>
        <h2>${esc(r.title)}</h2>
        <div class="tiny muted mb">提示：虚线下划线单词点击可查看释义并加入生词本。</div>
        ${(r.paragraphs || []).map(p => `<p>${decorateParagraph(p)}</p>`).join('')}

        ${glList.length ? `
        <details class="mt">
          <summary>${Core.icon('book-open', 15)} 核心词汇表（${glList.length} 词）</summary>
          <div class="mt">
            ${glList.map((g, i) => `
              <div class="phrase">
                <div class="en"><b>${esc(g.word)}</b> <button class="speak" data-spk="${esc(g.word)}">${Core.icon('volume', 14)}</button></div>
                <div class="cn">${esc(g.cn)}</div>
                <button class="btn ghost small" data-add-gl="${i}">+ 生词本</button>
              </div>`).join('')}
          </div>
        </details>` : ''}

        ${r.translation ? `
        <details class="mt">
          <summary>${Core.icon('languages', 15)} 全文参考译文</summary>
          <p class="small muted mt" style="white-space:pre-wrap">${esc(r.translation)}</p>
        </details>` : ''}
      </div>

      <div class="pane card">
        <h3>${Core.icon('file-text', 16)} 阅读理解题（${r.questions.length} 题）</h3>
        <div id="rQuiz" class="mt"></div>
      </div>
    </div>
  `;

  function addGlossaryWord(g) {
    const exists = Store.state.customWords.some(w => w.word.toLowerCase() === g.word.toLowerCase());
    if (exists) return Core.toast(`"${g.word}" 已在生词本中`);
    Store.state.customWords.unshift({ id: 'c-' + Date.now() + Math.random().toString(36).slice(2, 5), word: g.word, pos: '', phonetic: '', cn: g.cn, example: '', exampleCn: '' });
    Words.invalidate(); Store.save(); Core.toast(`已加入生词本：${g.word}`);
  }

  el.addEventListener('click', e => {
    const gl = e.target.closest('.gl');
    if (gl) {
      const g = glList[Number(gl.dataset.gi)];
      if (g) {
        TTS.speak(g.word);
        Core.modal(`<h3>${esc(g.word)}</h3><p class="mt">${esc(g.cn)}</p><button class="btn mt" id="mAdd">${Core.icon('plus')} 加入生词本</button>`, (b, close) => {
          b.querySelector('#mAdd').onclick = () => { addGlossaryWord(g); close(); };
        });
      }
      return;
    }
    const addBtn = e.target.closest('[data-add-gl]');
    if (addBtn) addGlossaryWord(glList[Number(addBtn.dataset.addGl)]);
    const spk = e.target.closest('[data-spk]');
    if (spk) TTS.speak(spk.dataset.spk);
  });

  el.querySelector('#startTimer').onclick = function () {
    if (timerInt) { clearInterval(timerInt); timerInt = null; this.textContent = '继续限时'; return; }
    this.textContent = '暂停';
    timerInt = setInterval(() => {
      timerSec--;
      el.querySelector('#rTimer').innerHTML = Core.icon('clock', 14) + ' ' + fmtTime(timerSec);
      if (timerSec <= 0) { clearInterval(timerInt); timerInt = null; Core.toast('时间到！请提交答案'); }
    }, 1000);
  };

  let speaking = false;
  el.querySelector('#readAloud').onclick = function () {
    if (speaking) { TTS.stop(); speaking = false; this.innerHTML = Core.icon('volume', 14) + ' 朗读全文'; return; }
    speaking = true; this.innerHTML = Core.icon('stop', 13) + ' 停止朗读';
    TTS.speak((r.paragraphs || []).join(' ')).then(() => { speaking = false; this.innerHTML = Core.icon('volume', 14) + ' 朗读全文'; });
  };

  renderQuiz(el.querySelector('#rQuiz'), r.questions, {
    mistakeType: 'reading', ref: r.id, refTitle: r.title,
    nextStepKey: 'reading', completedLabel: `Step 6 · 阅读《${r.title}》已完成`,
    onSubmit(correct, total) {
      if (timerInt) { clearInterval(timerInt); timerInt = null; }
      const rate = correct / total;
      const prev = Store.state.reading[r.id] || { best: 0, tries: 0 };
      Store.state.reading[r.id] = { best: Math.max(prev.best, rate), tries: prev.tries + 1, last: Core.today() };
      Core.markDone('reading'); Store.save();
      Core.toast(`阅读估分：Band ${bandFromPct(Math.round(rate * 100))}`);
    }
  });

  return () => { if (timerInt) clearInterval(timerInt); TTS.stop(); };
}

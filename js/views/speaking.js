/* ============ 口语训练（Part 1 / Part 2 / Part 3 / 发音 / 地道表达 + 录音回听） ============ */
Views.speaking = {
  title: '口语训练',
  render(el, args) {
    const tab = args[0] || 'p1';
    if (tab === 'p2') return renderPart2(el, args[1]);
    if (tab === 'p3') return renderPart3(el);
    if (tab === 'phrases') return renderPhrases(el);
    if (tab === 'pron') return renderPron(el);
    return renderPart1(el);
  }
};

function spkTabs(active) {
  return `<div class="tabs">
    <a class="tab ${active === 'p1' ? 'active' : ''}" href="#/speaking/p1">${Core.icon('message', 14)} Part 1 日常问答</a>
    <a class="tab ${active === 'p2' ? 'active' : ''}" href="#/speaking/p2">${Core.icon('cards', 14)} Part 2 话题卡 (2分钟)</a>
    <a class="tab ${active === 'p3' ? 'active' : ''}" href="#/speaking/p3">${Core.icon('brain', 14)} Part 3 深度讨论</a>
    <a class="tab ${active === 'pron' ? 'active' : ''}" href="#/speaking/pron">${Core.icon('waveform', 14)} 发音纠错</a>
    <a class="tab ${active === 'phrases' ? 'active' : ''}" href="#/speaking/phrases">${Core.icon('sparkles', 14)} 地道表达库</a>
  </div>`;
}

// Reusable recorder widget (MediaRecorder + optional Web Speech Recognition)
function mountRecorder(container, onRecorded) {
  let recorder = null, chunks = [], stream = null, recog = null, audioUrl = null;
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

  container.innerHTML = `
    <div class="card" style="background:var(--panel-2);box-shadow:none">
      <div class="row between">
        <div class="row">
          <button class="btn danger small" data-rec>${Core.icon('mic', 14)} 开始录音</button>
          <button class="btn ghost small hidden" data-stop>${Core.icon('stop', 13)} 停止录音</button>
          <span class="small muted" data-st>点击录音，说完后可立即回听自查</span>
        </div>
      </div>
      <div class="mt hidden" data-audio></div>
      ${SpeechRec ? '<div class="transcript small mt hidden" data-tr></div>' : ''}
    </div>
  `;

  const recBtn = container.querySelector('[data-rec]');
  const stopBtn = container.querySelector('[data-stop]');
  const stEl = container.querySelector('[data-st]');
  const audioBox = container.querySelector('[data-audio]');
  const trBox = container.querySelector('[data-tr]');

  function cleanup() {
    try { if (recorder && recorder.state !== 'inactive') recorder.stop(); } catch (e) {}
    try { if (recog) recog.stop(); } catch (e) {}
    if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
  }

  recBtn.onclick = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      Core.toast('当前环境不支持麦克风录音（需 HTTPS 或 localhost）');
      return;
    }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunks = [];
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = e => { if (e.data.size > 0) chunks.push(e.data); };
      recorder.onstop = () => {
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        const blob = new Blob(chunks, { type: 'audio/webm' });
        audioUrl = URL.createObjectURL(blob);
        audioBox.classList.remove('hidden');
        audioBox.innerHTML = `<audio controls src="${audioUrl}" style="width:100%"></audio>`;
        Core.Store.state.speaking.recordings = (Core.Store.state.speaking.recordings || 0) + 1;
        Core.markDone('speaking');
        Core.Store.save();
        onRecorded && onRecorded();
      };
      recorder.start();
      recBtn.classList.add('hidden');
      stopBtn.classList.remove('hidden');
      stEl.innerHTML = '<span class="rec-dot"></span> 正在录音...';

      if (SpeechRec && trBox) {
        trBox.classList.remove('hidden');
        trBox.textContent = '（语音识别转写中...）';
        recog = new SpeechRec();
        recog.lang = Core.Store.state.settings.accent || 'en-GB';
        recog.continuous = true; recog.interimResults = true;
        let finalTxt = '';
        recog.onresult = ev => {
          let interim = '';
          for (let i = ev.resultIndex; i < ev.results.length; i++) {
            if (ev.results[i].isFinal) finalTxt += ev.results[i][0].transcript + ' ';
            else interim += ev.results[i][0].transcript;
          }
          trBox.textContent = (finalTxt + interim).trim() || '（语音识别转写中...）';
        };
        try { recog.start(); } catch (e) {}
      }
    } catch (e) {
      Core.toast('无法访问麦克风，请检查浏览器权限');
    }
  };

  stopBtn.onclick = () => {
    cleanup();
    recBtn.classList.remove('hidden');
    stopBtn.classList.add('hidden');
    stEl.textContent = '录音已保存，点击下方播放器回听';
  };

  return cleanup;
}

function renderPart1(el) {
  const { Store, esc, TTS } = Core;
  const list = SPEAKING.part1 || [];
  let sel = 0, recCleanup = null;

  function draw() {
    if (recCleanup) { recCleanup(); recCleanup = null; }
    const item = list[sel];
    if (!item) { el.innerHTML = spkTabs('p1') + '<div class="card">暂无 Part 1 话题</div>'; return; }
    const key = 'p1-' + sel;
    const done = !!Store.state.speaking.practiced[key];

    el.innerHTML = `
      ${spkTabs('p1')}
      <div class="split split-side">
        <div class="pane card" style="padding:12px">
          <h4 class="small muted mb">话题列表（${list.length} 个）</h4>
          <div class="stack" style="gap:4px">
            ${list.map((t, i) => `
              <button class="opt ${i === sel ? 'selected' : ''}" data-i="${i}" style="margin:0;padding:8px 10px">
                ${Store.state.speaking.practiced['p1-' + i] ? Core.icon('check-circle', 13) + ' ' : ''}${esc(t.topic)}
              </button>`).join('')}
          </div>
        </div>
        <div class="card">
          <div class="row between mb">
            <h2>${esc(item.topic)}</h2>
            <button class="btn ${done ? 'success' : 'secondary'} small" id="markP1">${done ? Core.icon('check', 14) + ' 已练习' : '标记已练习'}</button>
          </div>
          <p class="muted small">点击问题旁的喇叭模拟考官提问，每题试着回答 2–4 句话（不要只说 Yes/No）。</p>
          <div class="stack mt">
            ${item.questions.map((q, i) => `
              <div class="task">
                <div class="ico">${i + 1}</div>
                <div class="info"><b>${esc(q)}</b></div>
                <button class="btn ghost small" data-spk="${esc(q)}">${Core.icon('volume', 14)} 考官提问</button>
              </div>`).join('')}
          </div>
          <div id="recBox" class="mt"></div>
          <div id="spNext"></div>
          ${item.sample ? `
          <details class="mt">
            <summary>${Core.icon('star', 15)} 参考回答（Band 7+）</summary>
            <div class="mt small">
              <div class="muted"><b>Q:</b> ${esc(item.sample.q)}</div>
              <div class="mt"><b>A:</b> ${esc(item.sample.a)} <button class="speak" data-spk="${esc(item.sample.a)}">${Core.icon('volume', 14)}</button></div>
            </div>
          </details>` : ''}
        </div>
      </div>
    `;
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { sel = Number(b.dataset.i); draw(); });
    el.querySelectorAll('[data-spk]').forEach(b => b.onclick = () => TTS.speak(b.dataset.spk));
    el.querySelector('#markP1').onclick = () => {
      Store.state.speaking.practiced[key] = Core.today();
      Core.markDone('speaking'); Store.save(); Core.toast('已标记练习完成！');
      el.querySelector('#spNext').innerHTML = Core.nextStepBanner('speaking', 'Step 8 · 口语 Part 1 已完成');
    };
    recCleanup = mountRecorder(el.querySelector('#recBox'), () => {
      Store.state.speaking.practiced[key] = Core.today(); Store.save();
      el.querySelector('#spNext').innerHTML = Core.nextStepBanner('speaking', 'Step 8 · 口语录音已完成');
    });
  }
  draw();
  return () => { if (recCleanup) recCleanup(); TTS.stop(); };
}

function renderPart2(el, cardId) {
  const { Store, esc, TTS, fmtTime } = Core;
  const list = SPEAKING.part2 || [];
  let sel = Math.max(0, list.findIndex(x => x.id === cardId));
  let timerInt = null, recCleanup = null;

  function draw() {
    if (timerInt) { clearInterval(timerInt); timerInt = null; }
    if (recCleanup) { recCleanup(); recCleanup = null; }
    const item = list[sel];
    if (!item) { el.innerHTML = spkTabs('p2') + '<div class="card">暂无 Part 2 卡片</div>'; return; }
    const key = 'p2-' + item.id;
    const done = !!Store.state.speaking.practiced[key];

    el.innerHTML = `
      ${spkTabs('p2')}
      <div class="split split-side">
        <div class="pane card" style="padding:12px">
          <h4 class="small muted mb">Part 2 话题卡（${list.length} 张）</h4>
          <div class="stack" style="gap:4px">
            ${list.map((c, i) => `
              <button class="opt ${i === sel ? 'selected' : ''}" data-i="${i}" style="margin:0;padding:8px 10px;font-size:.86rem">
                ${Store.state.speaking.practiced['p2-' + c.id] ? Core.icon('check-circle', 13) + ' ' : ''}${esc(c.title)}
              </button>`).join('')}
          </div>
        </div>
        <div class="card">
          <div class="row between mb">
            <span class="badge l3">Part 2 Cue Card</span>
            <button class="btn ${done ? 'success' : 'secondary'} small" id="markP2">${done ? Core.icon('check', 14) + ' 已练习' : '标记已练习'}</button>
          </div>
          <div class="cue">
            <h3>${esc(item.title)}</h3>
            <div class="small muted">You should say:</div>
            <ul>${(item.cue || []).map(c => `<li>${esc(c)}</li>`).join('')}</ul>
          </div>

          <div class="card mt center" style="box-shadow:none;background:var(--panel-2)">
            <div class="small muted" id="phaseLbl">正式考试：1 分钟准备笔记 + 2 分钟连续陈述</div>
            <div class="big-timer" id="spTimer">01:00</div>
            <div class="row mt" style="justify-content:center">
              <button class="btn secondary" id="prepBtn">${Core.icon('hourglass', 14)} 1分钟准备倒计时</button>
              <button class="btn" id="talkBtn">${Core.icon('mic', 14)} 2分钟作答倒计时</button>
              <button class="btn ghost small" id="rstTimer">重置</button>
            </div>
          </div>

          <div class="mt">
            <label class="small">${Core.icon('edit', 13)} 1 分钟关键词笔记区（考试时只写关键词，不写整句）</label>
            <textarea rows="3" placeholder="Who / When / What / Why..."></textarea>
          </div>

          <div id="recBox" class="mt"></div>
          <div id="spNext"></div>

          <details class="mt">
            <summary>${Core.icon('star', 15)} 查看 Band 7+ 高分示范与亮点词汇</summary>
            <div class="row between mt mb"><span class="small muted">约 2 分钟语速范文</span><button class="btn ghost small" id="playSample">${Core.icon('volume', 14)} 朗读范文</button></div>
            <div class="sample">${esc(item.sample || '')}</div>
            ${(item.vocab || []).length ? `
              <h4 class="small muted mt">核心加分表达</h4>
              ${item.vocab.map(v => `<div class="phrase"><div class="en"><b>${esc(v.en)}</b> <button class="speak" data-spk="${esc(v.en)}">${Core.icon('volume', 14)}</button></div><div class="cn">${esc(v.cn)}</div></div>`).join('')}
            ` : ''}
          </details>
        </div>
      </div>
    `;

    function startCountdown(sec, label) {
      if (timerInt) clearInterval(timerInt);
      let left = sec;
      el.querySelector('#phaseLbl').textContent = label;
      el.querySelector('#spTimer').textContent = fmtTime(left);
      timerInt = setInterval(() => {
        left--;
        el.querySelector('#spTimer').textContent = fmtTime(left);
        if (left <= 0) { clearInterval(timerInt); timerInt = null; Core.toast(label + ' 结束！'); }
      }, 1000);
    }

    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { sel = Number(b.dataset.i); draw(); });
    el.querySelector('#prepBtn').onclick = () => startCountdown(60, '1 分钟准备阶段');
    el.querySelector('#talkBtn').onclick = () => startCountdown(120, '2 分钟陈述阶段');
    el.querySelector('#rstTimer').onclick = () => { if (timerInt) clearInterval(timerInt); timerInt = null; el.querySelector('#spTimer').textContent = '01:00'; };
    el.querySelector('#playSample').onclick = () => TTS.speak(item.sample);
    el.querySelectorAll('[data-spk]').forEach(b => b.onclick = () => TTS.speak(b.dataset.spk));
    el.querySelector('#markP2').onclick = () => {
      Store.state.speaking.practiced[key] = Core.today(); Core.markDone('speaking'); Store.save(); Core.toast('已标记练习完成！');
      el.querySelector('#spNext').innerHTML = Core.nextStepBanner('speaking', 'Step 8 · 口语 Part 2 已完成');
    };
    recCleanup = mountRecorder(el.querySelector('#recBox'), () => {
      Store.state.speaking.practiced[key] = Core.today(); Store.save();
      el.querySelector('#spNext').innerHTML = Core.nextStepBanner('speaking', 'Step 8 · 口语录音已完成');
    });
  }
  draw();
  return () => { if (timerInt) clearInterval(timerInt); if (recCleanup) recCleanup(); TTS.stop(); };
}

function renderPart3(el) {
  const { Store, esc, TTS } = Core;
  const list = SPEAKING.part3 || [];
  el.innerHTML = `
    ${spkTabs('p3')}
    <div class="card mb"><p class="muted small">Part 3 是抽象深度讨论，建议用 <b>观点 → 原因 → 举例 → 对比/总结</b> 的结构作答，每题说 40–60 秒。</p></div>
    <div class="stack">
      ${list.map((t, i) => `
        <details ${i === 0 ? 'open' : ''}>
          <summary>${esc(t.topic)}（${t.questions.length} 题）</summary>
          <div class="mt">
            ${t.questions.map((q, j) => `<div class="phrase"><div class="en">${j + 1}. ${esc(q)}</div><button class="btn ghost small" data-spk="${esc(q)}">${Core.icon('volume', 14)} 听题</button></div>`).join('')}
            ${t.sample ? `<div class="tip small mt"><b>高分示范 (${esc(t.sample.q)})</b><br>${esc(t.sample.a)} <button class="speak" data-spk="${esc(t.sample.a)}">${Core.icon('volume', 14)}</button></div>` : ''}
            <button class="btn secondary small mt" data-done="p3-${i}">${Store.state.speaking.practiced['p3-' + i] ? Core.icon('check', 14) + ' 已练习' : '标记已练习'}</button>
          </div>
        </details>`).join('')}
    </div>
  `;
  el.onclick = e => {
    const s = e.target.closest('[data-spk]'); if (s) TTS.speak(s.dataset.spk);
    const d = e.target.closest('[data-done]'); if (d) { Store.state.speaking.practiced[d.dataset.done] = Core.today(); Core.markDone('speaking'); Store.save(); d.innerHTML = Core.icon('check', 14) + ' 已练习'; Core.toast('已记录！'); }
  };
  return () => TTS.stop();
}

function renderPron(el) {
  const { esc, TTS } = Core;
  const list = SPEAKING.pronunciation || [];
  el.innerHTML = `
    ${spkTabs('pron')}
    <div class="card mb row between"><p class="muted small" style="margin:0">针对中国学习者最常见的 10 个发音难点，点击单词或例句听标准发音并大声跟读！</p><button class="btn small" id="donePron">${Core.icon('check-circle', 14)} 完成今日发音跟读</button></div>
    <div id="pronNext" class="mb"></div>
    <div class="grid grid-2">
      ${list.map(p => `
        <div class="card">
          <h3>${esc(p.title)}</h3>
          <p class="small">${esc(p.tip)}</p>
          <div class="row mt mb">
            ${(p.words || []).map(w => `<button class="btn ghost small" data-spk="${esc(w)}">${Core.icon('volume', 14)} ${esc(w)}</button>`).join('')}
          </div>
          ${(p.sentences || []).map(s => `<div class="example small row between"><span>${esc(s)}</span><button class="speak" data-spk="${esc(s)}">${Core.icon('volume', 14)}</button></div>`).join('')}
        </div>`).join('')}
    </div>
  `;
  el.onclick = e => { const s = e.target.closest('[data-spk]'); if (s) { TTS.speak(s.dataset.spk, { rate: 0.85 }); Core.markDone('speaking'); } };
  el.querySelector('#donePron').onclick = () => {
    Core.markDone('speaking'); Core.toast('已完成今日发音跟读！');
    el.querySelector('#pronNext').innerHTML = Core.nextStepBanner('speaking', 'Step 8 · 发音纠错跟读已完成');
  };
  return () => TTS.stop();
}

function renderPhrases(el) {
  const { esc, TTS } = Core;
  el.innerHTML = `
    ${spkTabs('phrases')}
    <div class="stack">
      ${(SPEAKING.phrases || []).map(g => `
        <div class="card">
          <h3>${esc(g.title)}</h3>
          ${g.items.map(it => `<div class="phrase"><div class="en">${esc(it.en)} <button class="speak" data-spk="${esc(it.en)}">${Core.icon('volume', 14)}</button></div><div class="cn">${esc(it.cn)}</div></div>`).join('')}
        </div>`).join('')}
    </div>
  `;
  el.onclick = e => { const s = e.target.closest('[data-spk]'); if (s) TTS.speak(s.dataset.spk); };
  return () => TTS.stop();
}

/* ============ IELTS Journey · Whisper App Shell ============ */
(function () {
  const { Store, $, $$, act, streak, TTS, SRS, Words, esc } = Core;
  let cleanup = null;

  function applyTheme() { document.documentElement.dataset.theme = Store.state.settings.theme; }
  applyTheme();
  $('#themeToggle').onclick = () => { Store.state.settings.theme = Store.state.settings.theme === 'dark' ? 'light' : 'dark'; Store.save(); applyTheme(); };

  const sidebar = $('#sidebar'), scrim = $('#scrim');
  const closeNav = () => { sidebar.classList.remove('open'); scrim && scrim.classList.remove('show'); };
  $('#menuBtn').onclick = () => { const open = sidebar.classList.toggle('open'); scrim && scrim.classList.toggle('show', open); };
  if (scrim) scrim.onclick = closeNav;

  function route() {
    const hash = location.hash.replace(/^#\/?/, '') || 'home';
    const [name, ...args] = hash.split('/').map(decodeURIComponent);
    const activeKey = Views[name] ? name : 'home';
    const view = Views[activeKey];
    if (typeof cleanup === 'function') { try { cleanup(); } catch (e) { console.error(e); } }
    cleanup = null;
    TTS.stop();
    $$('[data-route]').forEach(a => a.classList.toggle('active', a.dataset.route === activeKey));
    closeNav();
    const el = $('#view');
    el.innerHTML = '';
    try {
      cleanup = view.render(el, args);
      if (activeKey !== 'home' && !el.querySelector('.page-head') && view.title) {
        const st = Store.state.settings;
        const stageInfo = (window.ROADMAP || [])[st.stage - 1] || { stage: 1, name: '基础巩固' };
        const hd = document.createElement('div');
        hd.className = 'page-head';
        hd.innerHTML = `<div><div class="crumb">IELTS Journey · <b>Stage ${stageInfo.stage} ${esc(stageInfo.name)}</b></div><h1>${esc(view.title)}</h1></div>`;
        el.prepend(hd);
      }
    }
    catch (e) { console.error(e); el.innerHTML = `<div class="card"><h3>页面加载出错</h3><pre class="small">${esc(e.stack || e)}</pre></div>`; }
    window.scrollTo(0, 0);
    updateChrome();
  }
  window.addEventListener('hashchange', route);
  window.App = { route, go: h => { if (location.hash === h) route(); else location.hash = h; }, updateChrome };

  function updateChrome() {
    const st = Store.state.settings;
    const mins = Math.floor((act().sec || 0) / 60);
    const due = SRS.dueIds().length;
    const stageInfo = (window.ROADMAP || [])[st.stage - 1] || { stage: 1, name: '基础巩固' };
    const timerEl = $('#studyTimer');
    if (timerEl) timerEl.innerHTML = `<span class="live-dot"></span>今日 ${mins} 分钟`;
    const dueEl = $('#dueMini');
    if (dueEl) dueEl.textContent = due > 0 ? `待复习 ${due}` : '复习完成';
    const name = st.name || 'IELTS Learner';
    if ($('#profileName')) $('#profileName').textContent = name;
    if ($('#profileStage')) $('#profileStage').textContent = `Stage ${stageInfo.stage} · ${stageInfo.name}`;
    if ($('#avatarInitial')) $('#avatarInitial').textContent = (st.name ? st.name.slice(0, 2) : 'IJ').toUpperCase();
  }

  // ---- Global Quick Search
  const searchIn = $('#globalSearch'), searchDrop = $('#searchDrop');
  if (searchIn && searchDrop) {
    searchIn.addEventListener('input', () => {
      const q = searchIn.value.trim().toLowerCase();
      if (!q) { searchDrop.classList.add('hidden'); return; }
      const hits = [];
      for (const w of Words.all()) {
        if (w.word.toLowerCase().includes(q) || (w.cn || '').toLowerCase().includes(q)) {
          hits.push({ tag: '词汇', title: `${w.word}  ${w.phonetic || ''}`, sub: w.cn, href: `#/vocab/list/${w.level || 0}` });
          if (hits.length >= 4) break;
        }
      }
      for (const g of (window.GRAMMAR || [])) {
        if (g.title.toLowerCase().includes(q) || (g.subtitle || '').toLowerCase().includes(q)) {
          hits.push({ tag: '语法', title: g.title, sub: g.summary, href: `#/grammar/${g.id}` });
          if (hits.length >= 7) break;
        }
      }
      for (const r of (window.READING || [])) {
        if (r.title.toLowerCase().includes(q) || (r.topic || '').toLowerCase().includes(q)) {
          hits.push({ tag: '阅读', title: r.title, sub: r.topic, href: `#/reading/${r.id}` });
        }
      }
      for (const p of ((window.LISTENING || {}).passages || [])) {
        if (p.title.toLowerCase().includes(q)) hits.push({ tag: '听力', title: p.title, sub: p.type, href: `#/listening/passage/${p.id}` });
      }
      for (const w of ((window.WRITING || {}).prompts || [])) {
        if (w.prompt.toLowerCase().includes(q) || (w.promptCn || '').toLowerCase().includes(q)) {
          hits.push({ tag: '写作', title: w.prompt.slice(0, 52) + '...', sub: w.promptCn, href: `#/writing/prompt/${w.id}` });
        }
      }
      for (const s of ((window.SPEAKING || {}).part2 || [])) {
        if (s.title.toLowerCase().includes(q)) hits.push({ tag: '口语', title: s.title, sub: 'Part 2 Cue Card', href: `#/speaking/p2/${s.id}` });
      }
      const top = hits.slice(0, 10);
      searchDrop.innerHTML = top.length
        ? top.map(h => `<a class="search-item" href="${h.href}"><span class="badge">${h.tag}</span><div style="min-width:0;flex:1"><div style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(h.title)}</div><div class="tiny muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(h.sub || '')}</div></div></a>`).join('')
        : '<div class="small muted center" style="padding:14px">未找到匹配内容</div>';
      searchDrop.classList.remove('hidden');
    });
    searchDrop.addEventListener('click', () => { searchDrop.classList.add('hidden'); searchIn.value = ''; });
    document.addEventListener('click', e => { if (!e.target.closest('.search-wrap')) searchDrop.classList.add('hidden'); });
  }

  // ---- Study timer
  let lastActive = Date.now();
  ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'].forEach(ev => window.addEventListener(ev, () => lastActive = Date.now(), { passive: true }));
  setInterval(() => {
    if (document.visibilityState === 'visible' && Date.now() - lastActive < 120000) {
      act().sec += 5;
      if (act().sec % 30 === 0) Store.save();
      if (act().sec % 60 === 0) updateChrome();
    }
  }, 5000);
  window.addEventListener('beforeunload', () => Store.saveNow());

  window.VOCAB = window.VOCAB || []; window.GRAMMAR = window.GRAMMAR || []; window.READING = window.READING || [];
  window.LISTENING = window.LISTENING || { dictation: [], passages: [] };
  window.WRITING = window.WRITING || { prompts: [], templates: [], criteria: [], basics: [] };
  window.SPEAKING = window.SPEAKING || { part1: [], part2: [], part3: [], phrases: [], pronunciation: [] };

  route();
})();

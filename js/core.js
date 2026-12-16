/* ============ IELTS Journey · core ============ */
(function () {
  const KEY = 'ielts-journey-v1';
  const TTS_KEY = 'ielts-journey-tts-v1';
  const TTS_FIELDS = ['accent', 'rate', 'ttsMode', 'voiceName', 'azureKey', 'azureRegion', 'azureVoice', 'aiTtsBase', 'aiTtsKey', 'aiTtsModel', 'aiTtsVoice'];
  const DEFAULT = () => ({
    settings: { theme: 'light', accent: 'en-GB', rate: 0.9, newPerDay: 15, examDate: '', stage: 1, placementDone: false, name: '', targetBand: 7, dailyGoalMin: 60, ttsMode: 'smart', voiceName: '', azureKey: '', azureRegion: 'eastasia', azureVoice: 'en-GB-SoniaNeural', aiTtsBase: 'https://api.openai.com/v1', aiTtsKey: '', aiTtsModel: 'tts-1', aiTtsVoice: 'nova' },
    vocab: {}, customWords: [], grammar: {}, reading: {},
    listening: { dict: {}, passages: {} },
    writing: { drafts: {}, basics: {}, history: [] },
    speaking: { practiced: {}, recordings: 0 },
    milestones: {}, activity: {}, mistakes: [], todayDone: { date: '', items: {} },
    created: Date.now()
  });

  function deepMerge(base, add) {
    for (const k in add) {
      if (add[k] && typeof add[k] === 'object' && !Array.isArray(add[k]) && base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) deepMerge(base[k], add[k]);
      else base[k] = add[k];
    }
    return base;
  }

  function loadTtsLocal() {
    try { return JSON.parse(localStorage.getItem(TTS_KEY) || '{}') || {}; }
    catch (e) { return {}; }
  }
  function saveTtsLocal(settings) {
    try {
      const data = {};
      TTS_FIELDS.forEach(k => { if (settings[k] !== undefined) data[k] = settings[k]; });
      localStorage.setItem(TTS_KEY, JSON.stringify(data));
    } catch (e) { console.error(e); }
  }

  let state;
  try { state = deepMerge(DEFAULT(), JSON.parse(localStorage.getItem(KEY) || '{}')); }
  catch (e) { state = DEFAULT(); }
  // Always restore dedicated local TTS config so it persists reliably across reloads/resets
  Object.assign(state.settings, loadTtsLocal());

  let saveTimer = null;
  const Store = {
    get state() { return state; },
    save() { clearTimeout(saveTimer); saveTimer = setTimeout(() => Store.saveNow(), 150); },
    saveNow() {
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { console.error(e); }
      saveTtsLocal(state.settings);
    },
    saveTts() { saveTtsLocal(state.settings); Store.saveNow(); },
    reset() {
      const keptTts = loadTtsLocal();
      state = DEFAULT();
      Object.assign(state.settings, keptTts);
      Store.saveNow();
    },
    export() { return JSON.stringify(state, null, 1); },
    import(json) {
      const keptTts = loadTtsLocal();
      state = deepMerge(DEFAULT(), JSON.parse(json));
      // Keep local API keys if imported backup has empty keys
      if (!state.settings.azureKey && keptTts.azureKey) state.settings.azureKey = keptTts.azureKey;
      if (!state.settings.aiTtsKey && keptTts.aiTtsKey) state.settings.aiTtsKey = keptTts.aiTtsKey;
      Store.saveNow();
    }
  };

  /* ---------- date helpers ---------- */
  const pad = n => String(n).padStart(2, '0');
  function today(d = new Date()) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function dayNum(d = new Date()) { return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
  function act(date = today()) {
    if (!state.activity[date]) state.activity[date] = { sec: 0, words: 0, reviews: 0, quiz: 0, correct: 0, total: 0 };
    return state.activity[date];
  }
  function log(field, n = 1) { act()[field] = (act()[field] || 0) + n; Store.save(); }
  function streak() {
    let s = 0; const d = new Date();
    const active = k => { const a = state.activity[k]; return a && (a.sec >= 300 || a.words > 0 || a.reviews > 0 || a.quiz > 0); };
    if (!active(today(d))) d.setDate(d.getDate() - 1);
    while (active(today(d))) { s++; d.setDate(d.getDate() - 1); }
    return s;
  }

  /* ---------- utils ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const LEVELS = { 1: '基础巩固', 2: '进阶提升', 3: '雅思核心', 4: '高分冲刺' };
  const levelBadge = l => `<span class="badge l${l}">L${l} ${LEVELS[l] || ''}</span>`;
  const norm = s => String(s).toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const fmtTime = sec => { sec = Math.max(0, Math.round(sec)); return pad(Math.floor(sec / 60)) + ':' + pad(sec % 60); };
  const wordCount = t => (String(t).trim().match(/[A-Za-z0-9'’-]+/g) || []).length;

  function toast(msg, ms = 2000) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), ms);
  }
  function modal(html, onMount) {
    const m = $('#modal'), b = $('#modalBody');
    b.innerHTML = html + '<div class="row mt" style="justify-content:flex-end"><button class="btn ghost" data-close>关闭</button></div>';
    m.classList.add('show');
    const close = () => m.classList.remove('show');
    b.querySelectorAll('[data-close]').forEach(x => x.onclick = close);
    m.onclick = e => { if (e.target === m) close(); };
    onMount && onMount(b, close);
    return close;
  }

  /* ---------- Multi-Engine Natural TTS ---------- */
  const synth = window.speechSynthesis;
  let voices = [];
  function loadVoices() { if (synth) voices = synth.getVoices(); }
  if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }

  const NOVELTY_RE = /(albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|kathy|ralph|junior|flo|grandma|grandpa|eddy|reed|rocko|sandy|shelley)/i;
  function voiceScore(v) {
    const n = v.name || '';
    if (NOVELTY_RE.test(n)) return -100;
    if (/online\s*\(natural\)|neural/i.test(n)) return 100;
    if (/premium/i.test(n)) return 92;
    if (/enhanced|siri/i.test(n)) return 88;
    if (/google\s+(uk|us)\s+english/i.test(n)) return 82;
    if (/google/i.test(n)) return 75;
    if (/(libby|sonia|ryan|jenny|aria|guy|ava|zoe|serena|stephanie|jamie|emma|arthur|martha|samantha|karen|moira|tessa)/i.test(n)) return 55;
    if (/daniel/i.test(n)) return 30;
    return 20;
  }
  function voiceTag(v) {
    const s = voiceScore(v);
    if (s >= 95) return '神经自然';
    if (s >= 85) return '系统增强';
    if (s >= 75) return '云端高清';
    if (s >= 50) return '自然';
    return '标准';
  }
  function listVoices() {
    if (synth && !voices.length) loadVoices();
    return voices
      .filter(v => v.lang && v.lang.toLowerCase().startsWith('en') && voiceScore(v) > -50)
      .sort((a, b) => voiceScore(b) - voiceScore(a) || a.name.localeCompare(b.name));
  }
  function pickVoice(accent, speakerIdx = 0) {
    if (synth && !voices.length) loadVoices();
    const st = state.settings;
    if (speakerIdx === 0 && st.voiceName) {
      const exact = voices.find(v => v.name === st.voiceName);
      if (exact) return exact;
    }
    const lang = accent || st.accent || 'en-GB';
    let list = voices.filter(v => v.lang && v.lang.replace('_', '-').toLowerCase().startsWith(lang.toLowerCase()) && voiceScore(v) > -50);
    if (!list.length) list = listVoices();
    list.sort((a, b) => voiceScore(b) - voiceScore(a) || a.name.localeCompare(b.name));
    if (!list.length) return null;
    // For multi-speaker dialogues, pick top N distinct voices
    const topPool = list.slice(0, Math.min(4, list.length));
    return topPool[speakerIdx % topPool.length];
  }

  let curAudio = null;
  const aiCache = new Map();
  function stopAudio() {
    if (curAudio) { try { curAudio.pause(); curAudio.src = ''; } catch (e) {} curAudio = null; }
  }
  function playAudioUrl(url, rate, token) {
    return new Promise((resolve, reject) => {
      if (token !== TTS._token) return resolve();
      stopAudio();
      const a = new Audio(url);
      curAudio = a;
      a.playbackRate = Math.max(0.5, Math.min(1.8, rate || 1));
      a.onended = () => { if (curAudio === a) curAudio = null; resolve(); };
      a.onerror = () => { if (curAudio === a) curAudio = null; reject(new Error('audio_error')); };
      const p = a.play();
      if (p && p.catch) p.catch(err => { if (curAudio === a) curAudio = null; reject(err); });
    });
  }
  function isSingleWord(t) {
    return /^[A-Za-z][A-Za-z'-]{0,28}$/.test(String(t || '').trim());
  }
  function xmlEsc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
  }
  async function speakAzureTts(text, opts, token) {
    const st = state.settings;
    const region = (st.azureRegion || 'eastasia').trim();
    const primary = st.azureVoice || 'en-GB-SoniaNeural';
    const langMatch = primary.match(/^([a-z]{2}-[A-Z]{2})/);
    const lang = langMatch ? langMatch[1] : (opts.accent || st.accent || 'en-GB');
    const pools = {
      'en-GB': ['en-GB-SoniaNeural', 'en-GB-RyanNeural', 'en-GB-LibbyNeural', 'en-GB-ThomasNeural'],
      'en-US': ['en-US-JennyNeural', 'en-US-GuyNeural', 'en-US-AriaNeural', 'en-US-AndrewMultilingualNeural'],
      'en-AU': ['en-AU-NatashaNeural', 'en-AU-WilliamNeural']
    };
    const pool = [primary, ...(pools[lang] || pools['en-GB']).filter(v => v !== primary)];
    const voice = pool[(opts.voiceIdx || 0) % pool.length];
    const rate = opts.rate || st.rate || 0.95;
    const pct = Math.max(-50, Math.min(80, Math.round((rate - 1) * 100)));
    const rateStr = (pct >= 0 ? '+' : '') + pct + '%';
    const key = `azure|${region}|${voice}|${rateStr}|${text}`;
    let blobUrl = aiCache.get(key);
    if (!blobUrl) {
      const endpoint = /^https?:\/\//i.test(region)
        ? region
        : `https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`;
      const ssml = `<speak version="1.0" xml:lang="${lang}"><voice xml:lang="${lang}" name="${voice}"><prosody rate="${rateStr}">${xmlEsc(text)}</prosody></voice></speak>`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Ocp-Apim-Subscription-Key': st.azureKey.trim(),
          'Content-Type': 'application/ssml+xml',
          'X-Microsoft-OutputFormat': 'audio-24khz-96kbitrate-mono-mp3'
        },
        body: ssml
      });
      if (!res.ok) throw new Error('azure_tts_' + res.status);
      const blob = await res.blob();
      blobUrl = URL.createObjectURL(blob);
      if (aiCache.size > 100) { const first = aiCache.keys().next().value; URL.revokeObjectURL(aiCache.get(first)); aiCache.delete(first); }
      aiCache.set(key, blobUrl);
    }
    if (token !== TTS._token) return;
    await playAudioUrl(blobUrl, 1, token);
  }
  async function speakAiTts(text, opts, token) {
    const st = state.settings;
    const base = (st.aiTtsBase || 'https://api.openai.com/v1').replace(/\/+$/, '');
    const voicesCycle = [st.aiTtsVoice || 'nova', 'onyx', 'shimmer', 'echo', 'alloy', 'fable'];
    const voice = voicesCycle[(opts.voiceIdx || 0) % voicesCycle.length];
    const key = `${st.aiTtsModel}|${voice}|${text}`;
    let blobUrl = aiCache.get(key);
    if (!blobUrl) {
      const res = await fetch(`${base}/audio/speech`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${st.aiTtsKey}` },
        body: JSON.stringify({ model: st.aiTtsModel || 'tts-1', input: text, voice, speed: Math.max(0.5, Math.min(1.5, opts.rate || st.rate || 0.95)) })
      });
      if (!res.ok) throw new Error('ai_tts_' + res.status);
      const blob = await res.blob();
      blobUrl = URL.createObjectURL(blob);
      if (aiCache.size > 80) { const first = aiCache.keys().next().value; URL.revokeObjectURL(aiCache.get(first)); aiCache.delete(first); }
      aiCache.set(key, blobUrl);
    }
    if (token !== TTS._token) return;
    await playAudioUrl(blobUrl, 1, token);
  }
  function speakLocal(text, opts, token) {
    if (!synth) { toast('当前浏览器不支持语音朗读，建议使用 Edge / Chrome / Safari'); return Promise.resolve(); }
    return new Promise(resolve => {
      const parts = String(text).match(/[^.!?;]+[.!?;]*["”']?\s*/g) || [String(text)];
      let i = 0;
      const next = () => {
        if (token !== TTS._token || i >= parts.length) return resolve();
        const chunk = parts[i++].trim();
        if (!chunk) return next();
        const u = new SpeechSynthesisUtterance(chunk);
        const v = pickVoice(opts.accent, opts.voiceIdx || 0);
        if (v) { u.voice = v; u.lang = v.lang; } else u.lang = opts.accent || state.settings.accent;
        u.rate = opts.rate || state.settings.rate;
        u.pitch = opts.pitch || 1;
        u.onend = next; u.onerror = next;
        synth.speak(u);
      };
      next();
    });
  }

  const TTS = {
    supported: true,
    _token: 0,
    listVoices,
    voiceTag,
    pickVoice,
    stop() { TTS._token++; stopAudio(); synth && synth.cancel(); },
    async speak(text, opts = {}) {
      const clean = String(text || '').trim();
      if (!clean) return;
      if (!opts.queue) TTS.stop();
      const token = TTS._token;
      const st = state.settings;
      const mode = opts.mode || st.ttsMode || 'smart';
      const accent = opts.accent || st.accent || 'en-GB';
      const rate = opts.rate || st.rate || 0.9;

      // 0. Azure Cognitive Services Neural TTS
      if (mode === 'azure' && st.azureKey) {
        try { await speakAzureTts(clean, Object.assign({}, opts, { rate }), token); return; }
        catch (e) { console.warn('Azure TTS fallback:', e); toast('Azure 语音调用失败 (' + e.message.replace('azure_tts_', '') + ')，请检查区域与 Key'); }
      }
      // 1. AI Neural TTS (OpenAI / compatible)
      if (mode === 'ai' && st.aiTtsKey) {
        try { await speakAiTts(clean, Object.assign({}, opts, { rate }), token); return; }
        catch (e) { console.warn('AI TTS fallback:', e); }
      }
      // 2. Smart mode: real studio dictionary audio for single English words
      if (mode === 'smart' && isSingleWord(clean) && navigator.onLine !== false) {
        const type = accent.toLowerCase().includes('us') ? 2 : 1; // 1=UK, 2=US
        const url = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(clean)}&type=${type}`;
        try { await playAudioUrl(url, rate, token); return; }
        catch (e) { /* offline or blocked -> fall through cleanly */ }
      }
      // 3. Highest-ranked natural browser voice
      if (token !== TTS._token) return;
      await speakLocal(clean, opts, token);
    }
  };
  // speak a sequence of lines with callback per line
  async function speakLines(lines, onLine, opts = {}) {
    TTS.stop(); const token = TTS._token;
    const speakers = [...new Set(lines.map(l => l.speaker))];
    for (let i = 0; i < lines.length; i++) {
      if (token !== TTS._token) return false;
      onLine && onLine(i);
      const idx = speakers.indexOf(lines[i].speaker);
      await TTS.speak(lines[i].text, Object.assign({ queue: true, voiceIdx: idx, pitch: idx % 2 ? 1.06 : 0.96 }, opts));
      await new Promise(r => setTimeout(r, opts.gap || 320));
    }
    onLine && onLine(-1);
    return token === TTS._token;
  }

  /* ---------- SRS (simplified SM-2) ---------- */
  const SRS = {
    card(id) { return state.vocab[id]; },
    isNew(id) { return !state.vocab[id]; },
    rate(id, q) { // q: 0 again, 1 hard, 2 good, 3 easy
      const now = dayNum();
      let c = state.vocab[id];
      const isNew = !c;
      if (!c) c = state.vocab[id] = { reps: 0, interval: 0, ease: 2.5, due: now, lapses: 0, first: today() };
      if (q === 0) { c.reps = 0; c.interval = 0; c.lapses++; c.ease = Math.max(1.3, c.ease - 0.2); }
      else if (q === 1) { c.interval = Math.max(1, Math.round(c.interval * 1.2)); c.ease = Math.max(1.3, c.ease - 0.15); c.reps++; }
      else if (q === 2) { c.interval = c.reps === 0 ? 1 : c.reps === 1 ? 3 : Math.round(c.interval * c.ease); c.reps++; }
      else { c.interval = c.reps === 0 ? 4 : Math.round(Math.max(c.interval, 1) * c.ease * 1.3); c.ease += 0.15; c.reps++; }
      c.due = now + c.interval; c.last = today();
      if (isNew) log('words'); else log('reviews');
      Store.save();
      return c;
    },
    dueIds() { const now = dayNum(); return Object.keys(state.vocab).filter(id => state.vocab[id].due <= now && Words.get(id)); },
    status(id) {
      const c = state.vocab[id];
      if (!c) return 'new';
      if (c.interval >= 21) return 'mastered';
      return 'learning';
    },
    preview(id, q) { // returns interval label
      const c = state.vocab[id] || { reps: 0, interval: 0, ease: 2.5 };
      let iv;
      if (q === 0) return '今天';
      if (q === 1) iv = Math.max(1, Math.round(c.interval * 1.2));
      else if (q === 2) iv = c.reps === 0 ? 1 : c.reps === 1 ? 3 : Math.round(c.interval * c.ease);
      else iv = c.reps === 0 ? 4 : Math.round(Math.max(c.interval, 1) * c.ease * 1.3);
      return iv >= 30 ? Math.round(iv / 30) + '个月' : iv + '天';
    }
  };

  const Words = {
    all() { return (window.VOCAB || []).concat(state.customWords.map(w => Object.assign({ level: 0, topic: 'custom' }, w))); },
    _map: null,
    get(id) {
      if (!Words._map || Words._map.size !== Words.all().length) Words._map = new Map(Words.all().map(w => [w.id, w]));
      return Words._map.get(id);
    },
    invalidate() { Words._map = null; }
  };

  /* ---------- mistakes ---------- */
  function addMistake(m) {
    const key = m.type + ':' + m.ref + ':' + m.q;
    state.mistakes = state.mistakes.filter(x => (x.type + ':' + x.ref + ':' + x.q) !== key);
    state.mistakes.unshift(Object.assign({ date: today(), count: 1 }, m));
    if (state.mistakes.length > 500) state.mistakes.length = 500;
    Store.save();
  }

  /* ---------- Quiz renderer ---------- */
  // questions: [{type:'mcq'|'tfng'|'fill', q, options, answer, explain}]
  function renderQuiz(container, questions, opts = {}) {
    const answers = {};
    container.innerHTML = questions.map((qq, i) => {
      const type = qq.type || 'mcq';
      let body = '';
      if (type === 'mcq') body = `<div class="opts">${qq.options.map((o, j) => `<button class="opt" data-q="${i}" data-v="${j}">${String.fromCharCode(65 + j)}. ${esc(o.replace(/^[A-H][.)]\s+/, ''))}</button>`).join('')}</div>`;
      else if (type === 'tfng') {
        const opts2 = qq.answer === 'YES' || qq.answer === 'NO' ? ['YES', 'NO', 'NOT GIVEN'] : ['TRUE', 'FALSE', 'NOT GIVEN'];
        body = `<div class="tfng">${opts2.map(o => `<button class="opt" data-q="${i}" data-v="${o}">${o}</button>`).join('')}</div>`;
      } else body = `<input type="text" class="fill-input" data-q="${i}" placeholder="输入答案" autocomplete="off" spellcheck="false" />`;
      return `<div class="q" data-qi="${i}"><div class="q-title">${opts.numberOffset ? '' : ''}${i + 1}. ${esc(qq.q)}</div>${body}<div class="res"></div></div>`;
    }).join('') + `<div class="sticky-submit" data-bar><span class="small muted" data-progress></span><button class="btn lg" data-submit>${icon('check-circle', 15)} 提交答卷</button></div><div data-score class="mt"></div><div data-next-step></div>`;

    container.addEventListener('click', e => {
      const b = e.target.closest('.opt'); if (!b || container.dataset.done) return;
      const i = b.dataset.q;
      $$(`.opt[data-q="${i}"]`, container).forEach(x => x.classList.remove('selected'));
      b.classList.add('selected'); answers[i] = b.dataset.v; upd();
    });
    container.addEventListener('input', e => { if (e.target.matches('.fill-input')) { answers[e.target.dataset.q] = e.target.value; upd(); } });
    function upd() { const n = Object.keys(answers).filter(k => String(answers[k]).trim() !== '').length; $('[data-progress]', container).textContent = `已作答 ${n}/${questions.length}`; }
    upd();

    $('[data-submit]', container).onclick = () => {
      const unanswered = questions.length - Object.keys(answers).filter(k => String(answers[k]).trim()).length;
      if (unanswered > 0 && !confirm(`还有 ${unanswered} 题未作答，确定提交吗？`)) return;
      container.dataset.done = '1';
      let correct = 0; const results = [];
      questions.forEach((qq, i) => {
        const type = qq.type || 'mcq';
        const ans = answers[i];
        let ok = false, correctText = '';
        if (type === 'mcq') { ok = String(ans) === String(qq.answer); correctText = String.fromCharCode(65 + qq.answer) + '. ' + qq.options[qq.answer];
          $$(`.opt[data-q="${i}"]`, container).forEach(x => { if (x.dataset.v === String(qq.answer)) x.classList.add('correct'); else if (x.dataset.v === String(ans)) x.classList.add('wrong'); });
        } else if (type === 'tfng') { ok = ans === qq.answer; correctText = qq.answer;
          $$(`.opt[data-q="${i}"]`, container).forEach(x => { if (x.dataset.v === qq.answer) x.classList.add('correct'); else if (x.dataset.v === ans) x.classList.add('wrong'); });
        } else {
          const acc = (Array.isArray(qq.answer) ? qq.answer : [qq.answer]).map(norm);
          ok = acc.includes(norm(ans || '')); correctText = (Array.isArray(qq.answer) ? qq.answer : [qq.answer]).join(' / ');
          const inp = $(`.fill-input[data-q="${i}"]`, container); inp.classList.add(ok ? 'correct' : 'wrong'); inp.disabled = true;
        }
        if (ok) correct++;
        results.push({ ok, ans, correctText });
        const res = $(`.q[data-qi="${i}"] .res`, container);
        res.innerHTML = `<div class="explain">${ok ? icon('check-circle') + ' 正确' : icon('x-circle') + ' 正确答案：<b>' + esc(correctText) + '</b>'}${qq.explain ? '<br>' + esc(qq.explain) : ''}</div>`;
        if (!ok && opts.mistakeType) addMistake({ type: opts.mistakeType, ref: opts.ref || '', refTitle: opts.refTitle || '', q: qq.q, options: qq.options, your: ans == null ? '(未作答)' : (type === 'mcq' ? qq.options[ans] : ans), correct: correctText, explain: qq.explain || '' });
      });
      const pct = Math.round(correct / questions.length * 100);
      $('[data-score]', container).innerHTML = `<div class="score-banner ${pct >= 80 ? 'good' : pct >= 60 ? 'mid' : 'bad'}">${icon(pct >= 80 ? 'award' : pct >= 60 ? 'trending-up' : 'bookmark', 18)} 得分 ${correct} / ${questions.length}（${pct}%）${pct >= 80 ? ' · 表现出色！' : pct >= 60 ? ' · 继续加油' : ' · 建议复习后重做'}</div>`;
      const bar = $('[data-bar]', container);
      if (bar) bar.classList.add('hidden');
      const a = act(); a.quiz++; a.correct += correct; a.total += questions.length; Store.save();
      opts.onSubmit && opts.onSubmit(correct, questions.length, results);
      if (opts.nextStepKey) {
        const ns = $('[data-next-step]', container);
        if (ns) ns.innerHTML = nextStepBanner(opts.nextStepKey, opts.completedLabel);
      }
      $('[data-score]', container).scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
  }

  /* ---------- crisp Lucide-style SVG icons ---------- */
  const ICONS = {
    'check': '<polyline points="20 6 9 17 4 12"/>',
    'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    'x-circle': '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',
    'award': '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    'trending-up': '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    'bookmark': '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
    'volume': '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    'play': '<polygon points="6 3 20 12 6 21 6 3"/>',
    'stop': '<rect x="5" y="5" width="14" height="14" rx="2"/>',
    'slow': '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 9 14"/>',
    'clock': '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    'hourglass': '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
    'calendar': '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    'flag': '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
    'bulb': '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    'target': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    'map': '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
    'flask': '<path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/>',
    'repeat': '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    'plus': '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    'sparkles': '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
    'star': '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    'book': '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    'book-open': '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    'cards': '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9h10"/><path d="M7 13h6"/>',
    'keyboard': '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M7 16h10"/>',
    'file-text': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    'edit': '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    'headphones': '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
    'mic': '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/>',
    'message': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    'brain': '<path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-1.54Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-1.54Z"/>',
    'waveform': '<path d="M4 14v-4"/><path d="M8 18V6"/><path d="M12 20V4"/><path d="M16 16V8"/><path d="M20 13v-2"/>',
    'languages': '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
    'layers': '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    'ruler': '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
    'save': '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',
    'bar-chart': '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    'settings': '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    'trash': '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    'arrow-right': '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>'
  };
  function icon(name, size = 15) {
    const body = ICONS[name] || ICONS.sparkles;
    return `<svg class="ui-ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  /* ---------- reading band estimate ---------- */
  function bandFromPct(p) {
    if (p >= 97) return 9; if (p >= 92) return 8.5; if (p >= 87) return 8; if (p >= 80) return 7.5; if (p >= 75) return 7;
    if (p >= 67) return 6.5; if (p >= 57) return 6; if (p >= 47) return 5.5; if (p >= 37) return 5; if (p >= 27) return 4.5; return 4;
  }

  function markDone(mod) { const a = act(); a.mods = a.mods || {}; a.mods[mod] = (a.mods[mod] || 0) + 1; Store.save(); }
  function doneToday(mod) { const a = state.activity[today()]; return !!(a && a.mods && a.mods[mod]); }

  /* ---------- unified step-by-step daily learning plan ---------- */
  function dailySteps() {
    const st = state.settings;
    const lvl = st.stage || 1;
    const a = act();
    const due = SRS.dueIds().length;
    const newLeft = Math.max(0, st.newPerDay - (a.words || 0));
    const grammarList = window.GRAMMAR || [];
    const readingList = window.READING || [];
    const dictSets = (window.LISTENING && window.LISTENING.dictation) || [];
    const passages = (window.LISTENING && window.LISTENING.passages) || [];

    const nextGrammar = grammarList.find(g => g.level === lvl && !(state.grammar[g.id] && state.grammar[g.id].best >= 0.8))
      || grammarList.find(g => !(state.grammar[g.id] && state.grammar[g.id].best >= 0.8))
      || grammarList[0];
    const nextReading = readingList.find(r => r.level === lvl && !state.reading[r.id])
      || readingList.find(r => !state.reading[r.id])
      || readingList[0];
    const nextDict = dictSets.find(d => d.level === lvl && !state.listening.dict[d.id]) || dictSets[0];
    const nextPassage = passages.find(p => p.level === lvl && !state.listening.passages[p.id]) || passages[0];

    const steps = [
      {
        key: 'vocab_review', num: 1, ico: 'repeat', title: '复习到期单词',
        desc: due > 0 ? `今日有 ${due} 个到期词需间隔重复巩固` : '今日没有到期单词，可直接进入下一步',
        est: due > 0 ? `${Math.max(3, Math.ceil(due / 3))} 分钟` : '0 分钟',
        done: due === 0, href: '#/vocab/review', cta: due > 0 ? `复习 ${due} 个单词` : '查看复习'
      },
      {
        key: 'vocab_learn', num: 2, ico: 'cards', title: `学习新词 (L${lvl})`,
        desc: newLeft > 0 ? `今日目标 ${st.newPerDay} 词，还剩 ${newLeft} 词` : `已完成今日 ${a.words || 0} 个新词`,
        est: '15 分钟', done: newLeft === 0 || doneToday('vocab_learn'),
        href: `#/vocab/learn/${lvl}`, cta: newLeft > 0 ? `学 ${newLeft} 个新词` : '继续学新词'
      },
      {
        key: 'vocab_quiz', num: 3, ico: 'file-text', title: `词汇速测 (L${lvl})`,
        desc: '12 题选择题检验记忆效果，答错自动收进错题本',
        est: '5 分钟', done: doneToday('vocab_quiz'),
        href: `#/vocab/quiz/${lvl}`, cta: '开始词汇测试'
      },
      {
        key: 'grammar', num: 4, ico: 'book', title: nextGrammar ? `语法：${nextGrammar.title}` : '语法系统课',
        desc: nextGrammar ? (nextGrammar.summary || '精讲规则并完成 8 题测验') : '巩固核心语法体系',
        est: '15 分钟', done: doneToday('grammar'),
        href: nextGrammar ? `#/grammar/${nextGrammar.id}` : '#/grammar', cta: '去学语法'
      },
      {
        key: 'listening', num: 5, ico: 'headphones',
        title: (lvl <= 2 && nextDict) ? `听写：${nextDict.title}` : (nextPassage ? `听力：${nextPassage.title}` : '听力训练'),
        desc: lvl <= 2 ? '逐句精听听写，实时逐词核对拼写' : '雅思风格听力模拟 + 原文精听',
        est: '15 分钟', done: doneToday('listening'),
        href: (lvl <= 2 && nextDict) ? `#/listening/dict/${nextDict.id}` : (nextPassage ? `#/listening/passage/${nextPassage.id}` : '#/listening'),
        cta: '开始听力'
      },
      {
        key: 'reading', num: 6, ico: 'book-open', title: nextReading ? `阅读：${nextReading.title}` : '精读阅读',
        desc: nextReading ? `约 ${nextReading.wordCount || ''} 词 · ${nextReading.questions.length} 题（支持点击查词）` : '分级原创阅读精练',
        est: '20 分钟', done: doneToday('reading'),
        href: nextReading ? `#/reading/${nextReading.id}` : '#/reading', cta: '开始阅读'
      },
      {
        key: 'writing', num: 7, ico: 'edit', title: lvl <= 2 ? '造句翻译练习' : '雅思写作训练',
        desc: lvl <= 2 ? '完成 1 组 10 句中译英，打牢句子正确率' : '完成 1 篇大小作文草稿并对照 Band 7.5+ 范文',
        est: '15 分钟', done: doneToday('writing'),
        href: lvl <= 2 ? '#/writing/basics' : '#/writing', cta: '去练写作'
      },
      {
        key: 'speaking', num: 8, ico: 'mic', title: lvl === 1 ? '发音纠错跟读' : lvl === 2 ? '口语 Part 1 问答' : '口语 Part 2 话题卡',
        desc: '大声开口跟读或麦克风录音回听',
        est: '10 分钟', done: doneToday('speaking'),
        href: lvl === 1 ? '#/speaking/pron' : lvl === 2 ? '#/speaking/p1' : '#/speaking/p2', cta: '开口练习'
      }
    ];
    return steps;
  }

  function nextDailyStep(afterKey) {
    const steps = dailySteps();
    const idx = afterKey ? steps.findIndex(s => s.key === afterKey) : -1;
    if (idx !== -1) {
      for (let i = idx + 1; i < steps.length; i++) if (!steps[i].done) return steps[i];
    }
    return steps.find(s => !s.done) || null;
  }

  function nextStepBanner(completedKey, completedLabel) {
    const steps = dailySteps();
    const doneCnt = steps.filter(s => s.done).length;
    const next = nextDailyStep(completedKey);
    if (!next) {
      return `
        <div class="next-banner done mt">
          <div class="row between">
            <div>
              <span class="badge ok">今日进度 ${doneCnt}/${steps.length}</span>
              <h3 style="margin:6px 0 2px">${icon('award', 17)} 太棒了！今日全部学习步骤已完成</h3>
              <div class="small muted">保持每天稳定打卡，离雅思 7.0 又近了一步。</div>
            </div>
            <a class="btn" href="#/home">返回今日概览 ${icon('arrow-right', 14)}</a>
          </div>
        </div>`;
    }
    return `
      <div class="next-banner mt">
        <div class="row between">
          <div>
            <div class="row" style="gap:6px">
              <span class="badge ok">${icon('check', 12)} ${esc(completedLabel || '当前步骤已完成')}</span>
              <span class="badge">今日进度 ${doneCnt}/${steps.length}</span>
            </div>
            <h3 style="margin:8px 0 3px">下一步 · Step ${next.num}：${esc(next.title)}</h3>
            <div class="small muted">${esc(next.desc)}（约 ${esc(next.est)}）</div>
          </div>
          <div class="row">
            <a class="btn lg" href="${next.href}">前往 Step ${next.num}：${esc(next.cta)} ${icon('arrow-right', 15)}</a>
            <a class="btn ghost small" href="#/home">回概览</a>
          </div>
        </div>
      </div>`;
  }

  window.Core = { icon, dailySteps, nextDailyStep, nextStepBanner, markDone, doneToday, Store, today, dayNum, act, log, streak, esc, $, $$, shuffle, LEVELS, levelBadge, norm, fmtTime, wordCount, toast, modal, TTS, speakLines, SRS, Words, addMistake, renderQuiz, bandFromPct };
  window.Views = {};
})();

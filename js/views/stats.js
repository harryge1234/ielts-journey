/* ============ 学习统计与系统设置 ============ */
Views.stats = {
  title: '统计与设置',
  render(el) {
    const { Store, esc, streak, SRS, Words, LEVELS } = Core;
    const S = Store.state, st = S.settings;

    const actValues = Object.values(S.activity);
    const totalMin = Math.round(actValues.reduce((s, a) => s + (a.sec || 0), 0) / 60);
    const activeDays = actValues.filter(a => (a.sec || 0) >= 60 || a.words || a.reviews || a.quiz).length;
    const totalCorrect = actValues.reduce((s, a) => s + (a.correct || 0), 0);
    const totalQs = actValues.reduce((s, a) => s + (a.total || 0), 0);
    const acc = totalQs ? Math.round(totalCorrect / totalQs * 100) : 0;

    el.innerHTML = `
      <div class="grid grid-4 mb">
        <div class="stat-box"><b>${totalMin} 分钟</b><span>累计学习时长</span></div>
        <div class="stat-box"><b>${activeDays} 天</b><span>累计打卡天数</span></div>
        <div class="stat-box"><b>${streak()} 天</b><span>当前连续打卡</span></div>
        <div class="stat-box"><b>${totalQs ? acc + '%' : '—'}</b><span>测验总正确率</span></div>
      </div>

      <div class="card mb">
        <h3>${Core.icon('bar-chart', 16)} 词汇各级别掌握情况</h3>
        <div class="grid grid-4 mt">
          ${[1, 2, 3, 4].map(l => {
            const list = Words.all().filter(w => w.level === l);
            const learned = list.filter(w => S.vocab[w.id]).length;
            const mastered = list.filter(w => SRS.status(w.id) === 'mastered').length;
            const pct = list.length ? Math.round(learned / list.length * 100) : 0;
            return `<div class="card" style="box-shadow:none">
              <div class="row between"><span class="badge l${l}">L${l}</span><span class="small muted">${pct}%</span></div>
              <b class="small">${LEVELS[l]}</b>
              <div class="tiny muted mb">已学 ${learned}/${list.length} · 掌握 ${mastered}</div>
              <div class="progress"><div style="width:${pct}%"></div></div>
            </div>`;
          }).join('')}
        </div>
      </div>

      <div class="card mb">
        <h3>${Core.icon('settings', 16)} 学习设置</h3>
        <div class="grid grid-2 mt">
          <div><label>你的称呼（可选）</label><input type="text" id="setName" value="${esc(st.name || '')}" placeholder="如：小明" /></div>
          <div><label>当前学习阶段</label>
            <select id="setStage">
              <option value="1">Stage 1 · 基础巩固 (4.0-4.5)</option>
              <option value="2">Stage 2 · 进阶提升 (5.0-5.5)</option>
              <option value="3">Stage 3 · 雅思核心 (6.0-6.5)</option>
              <option value="4">Stage 4 · 高分冲刺 (7.0+)</option>
            </select>
          </div>
          <div><label>每日新词目标</label><input type="number" id="setNew" min="5" max="100" value="${st.newPerDay}" /></div>
          <div><label>每日学习时长目标（分钟）</label><input type="number" id="setGoal" min="15" max="300" value="${st.dailyGoalMin}" /></div>
          <div><label>目标考试日期（可选）</label><input type="date" id="setDate" value="${esc(st.examDate || '')}" /></div>
          <div><label>默认朗读口音</label>
            <select id="setAcc">
              <option value="en-GB">英式英语 (en-GB · 雅思主流)</option>
              <option value="en-US">美式英语 (en-US)</option>
              <option value="en-AU">澳式英语 (en-AU)</option>
            </select>
          </div>
          <div><label>默认朗读语速</label>
            <select id="setRate">
              <option value="0.75">慢速 (0.75x · 适合初学)</option>
              <option value="0.9">适中偏慢 (0.9x · 推荐)</option>
              <option value="1">标准语速 (1.0x)</option>
              <option value="1.15">快速 (1.15x · 考前冲刺)</option>
            </select>
          </div>
        </div>
        <div class="row mt">
          <button class="btn" id="saveSet">${Core.icon('save')} 保存基本设置</button>
        </div>
      </div>

      <div class="card mb">
        <div class="card-title">
          <h3>${Core.icon('volume', 16)} 自然语音引擎与声线设置</h3>
          <span class="badge ok" id="ttsStatusPill"></span>
        </div>
        <p class="muted small">所有语音配置（含 Azure / AI 密钥、区域、音色与语速）均<b>自动实时保存在本地浏览器</b>，刷新或重启页面后立即生效，重置学习进度也不会丢失。</p>
        <div class="grid grid-2 mt">
          <div>
            <label>朗读引擎模式</label>
            <select id="setTtsMode">
              <option value="smart">智能自然模式（真人单词原声 + 优选自然声线）</option>
              <option value="azure">Azure 微软神经语音（超拟真英音/美音 · 支持双人对话）</option>
              <option value="ai">OpenAI / 兼容神经网络语音 API</option>
              <option value="local">纯离线系统声线</option>
            </select>
          </div>
          <div>
            <label>句子朗读声线（按自然度排序）</label>
            <select id="setVoice"></select>
          </div>
        </div>

        <div id="azureTtsBox" class="${st.ttsMode === 'azure' ? '' : 'hidden'} mt" style="padding:14px;border-radius:14px;background:var(--panel-2)">
          <div class="small muted mb">填入 Azure Speech 服务的区域（Region）与密钥（Key），仅保存在本地浏览器，不经过任何第三方服务器。听力双人对话将自动匹配男女双音色。</div>
          <div class="grid grid-3">
            <div>
              <label>服务区域 (Region)</label>
              <input type="text" id="azRegion" list="azRegions" value="${esc(st.azureRegion || 'eastasia')}" placeholder="如 eastasia / eastus" />
              <datalist id="azRegions">
                <option value="eastasia">eastasia (香港)</option>
                <option value="southeastasia">southeastasia (新加坡)</option>
                <option value="japaneast">japaneast (日本东部)</option>
                <option value="eastus">eastus (美国东部)</option>
                <option value="eastus2">eastus2 (美国东部2)</option>
                <option value="westus">westus (美国西部)</option>
                <option value="westus2">westus2 (美国西部2)</option>
                <option value="uksouth">uksouth (英国南部)</option>
                <option value="westeurope">westeurope (西欧)</option>
              </datalist>
            </div>
            <div>
              <label>订阅密钥 (Key 1 / Key 2)</label>
              <input type="password" id="azKey" value="${esc(st.azureKey || '')}" placeholder="输入 Azure Speech Key" style="width:100%;padding:10px 14px;border-radius:12px;border:1px solid var(--border);background:var(--panel);color:var(--text)" />
            </div>
            <div>
              <label>首选微软神经音色</label>
              <select id="azVoice">
                <option value="en-GB-SoniaNeural">Sonia · 英式女声（清晰自然 · 雅思推荐）</option>
                <option value="en-GB-LibbyNeural">Libby · 英式女声（温暖亲切）</option>
                <option value="en-GB-RyanNeural">Ryan · 英式男声（沉稳地道）</option>
                <option value="en-GB-ThomasNeural">Thomas · 英式男声（学术感）</option>
                <option value="en-US-JennyNeural">Jenny · 美式女声（通用自然）</option>
                <option value="en-US-AriaNeural">Aria · 美式女声（表现力强）</option>
                <option value="en-US-GuyNeural">Guy · 美式男声（新闻播音）</option>
                <option value="en-US-AndrewMultilingualNeural">Andrew · 多语种神经男声</option>
                <option value="en-AU-NatashaNeural">Natasha · 澳式女声（雅思听力常见）</option>
                <option value="en-AU-WilliamNeural">William · 澳式男声</option>
              </select>
            </div>
          </div>
        </div>

        <div id="aiTtsBox" class="${st.ttsMode === 'ai' ? '' : 'hidden'} mt" style="padding:14px;border-radius:14px;background:var(--panel-2)">
          <div class="small muted mb">填入支持 OpenAI <code>/v1/audio/speech</code> 格式的接口地址与 Key（仅保存在你的本地浏览器，不会上传任何服务器）。</div>
          <div class="grid grid-2">
            <div><label>API Base URL</label><input type="text" id="aiBase" value="${esc(st.aiTtsBase || 'https://api.openai.com/v1')}" placeholder="https://api.openai.com/v1" /></div>
            <div><label>API Key</label><input type="password" id="aiKey" value="${esc(st.aiTtsKey || '')}" placeholder="sk-..." style="width:100%;padding:10px 14px;border-radius:12px;border:1px solid var(--border);background:var(--panel);color:var(--text)" /></div>
            <div><label>模型</label><input type="text" id="aiModel" value="${esc(st.aiTtsModel || 'tts-1')}" placeholder="tts-1 或 gpt-4o-mini-tts" /></div>
            <div><label>AI 人声</label>
              <select id="aiVoice">
                <option value="nova">Nova（自然温暖女声 · 推荐）</option>
                <option value="shimmer">Shimmer（清晰柔和女声）</option>
                <option value="alloy">Alloy（中性自然）</option>
                <option value="fable">Fable（英式叙事感 · 适合雅思）</option>
                <option value="echo">Echo（沉稳男声）</option>
                <option value="onyx">Onyx（低沉磁性男声）</option>
              </select>
            </div>
          </div>
        </div>

        <div class="row mt">
          <button class="btn" id="saveVoice">${Core.icon('save')} 保存语音设置</button>
          <button class="btn secondary small" id="testWord">${Core.icon('volume', 14)} 试听单词（真人原声）</button>
          <button class="btn ghost small" id="testVoice">${Core.icon('volume', 14)} 试听长句效果</button>
        </div>

        <div class="tip small mt">
          ${Core.icon('bulb')} <b>免费解锁接近真人的长句朗读技巧：</b><br>
          1. 用 <b>Microsoft Edge</b> 打开本网站，可免费直接使用微软 Azure 神经英音（如 <code>Microsoft Libby / Sonia / Ryan Online (Natural)</code>），自然度接近真人。<br>
          2. 在 macOS「系统设置 → 辅助功能 → 朗读内容 → 系统声音」中下载 <b>增强版/Premium</b> 英文语音（如 <code>Serena</code> / <code>Jamie</code> / <code>Stephanie</code>），刷新页面即可在上方下拉框中选中。
        </div>
      </div>

      <div class="card">
        <h3>${Core.icon('save', 16)} 学习数据备份与恢复</h3>
        <p class="muted small">所有学习进度都保存在你的本地浏览器中（无需注册登录）。建议定期导出 JSON 备份文件，换电脑或清理浏览器缓存时可一键恢复。</p>
        <div class="row mt">
          <button class="btn secondary" id="expBtn">${Core.icon('download', 14)} 导出学习数据 (.json)</button>
          <label class="btn ghost" style="cursor:pointer;margin:0">${Core.icon('upload', 14)} 导入备份文件<input type="file" id="impIn" accept=".json" style="display:none" /></label>
          <div class="spacer"></div>
          <button class="btn danger small" id="rstBtn">${Core.icon('trash', 14)} 重置全部进度</button>
        </div>
      </div>
    `;

    el.querySelector('#setStage').value = String(st.stage);
    el.querySelector('#setAcc').value = st.accent;
    el.querySelector('#setRate').value = String(st.rate);
    el.querySelector('#setTtsMode').value = st.ttsMode || 'smart';
    el.querySelector('#azVoice').value = st.azureVoice || 'en-GB-SoniaNeural';
    el.querySelector('#aiVoice').value = st.aiTtsVoice || 'nova';

    function populateVoices() {
      const sel = el.querySelector('#setVoice');
      if (!sel) return;
      const list = Core.TTS.listVoices();
      const autoPick = Core.TTS.pickVoice(st.accent, 0);
      sel.innerHTML = `<option value="">自动优选最高自然度${autoPick ? `（当前：${esc(autoPick.name)}）` : ''}</option>` +
        list.map(v => `<option value="${esc(v.name)}">[${Core.TTS.voiceTag(v)}] ${esc(v.name)} (${esc(v.lang)})</option>`).join('');
      sel.value = st.voiceName || '';
    }
    populateVoices();
    if (window.speechSynthesis) setTimeout(populateVoices, 300);

    function updateTtsPill() {
      const pill = el.querySelector('#ttsStatusPill');
      if (!pill) return;
      if (st.ttsMode === 'azure') {
        pill.className = st.azureKey ? 'badge ok' : 'badge bad';
        pill.textContent = st.azureKey ? `已本地保存 · Azure (${st.azureRegion} / ${st.azureVoice})` : 'Azure 未填写密钥';
      } else if (st.ttsMode === 'ai') {
        pill.className = st.aiTtsKey ? 'badge ok' : 'badge bad';
        pill.textContent = st.aiTtsKey ? `已本地保存 · AI TTS (${st.aiTtsVoice})` : 'AI TTS 未填写密钥';
      } else if (st.ttsMode === 'local') {
        pill.className = 'badge';
        pill.textContent = `已本地保存 · 离线声线`;
      } else {
        pill.className = 'badge ok';
        pill.textContent = `已本地保存 · 智能自然模式`;
      }
    }

    function applyVoiceFields(persist = true) {
      st.accent = el.querySelector('#setAcc').value;
      st.rate = Number(el.querySelector('#setRate').value);
      st.ttsMode = el.querySelector('#setTtsMode').value;
      st.voiceName = el.querySelector('#setVoice').value;
      st.azureRegion = el.querySelector('#azRegion').value.trim() || 'eastasia';
      st.azureKey = el.querySelector('#azKey').value.trim();
      st.azureVoice = el.querySelector('#azVoice').value;
      st.aiTtsBase = el.querySelector('#aiBase').value.trim() || 'https://api.openai.com/v1';
      st.aiTtsKey = el.querySelector('#aiKey').value.trim();
      st.aiTtsModel = el.querySelector('#aiModel').value.trim() || 'tts-1';
      st.aiTtsVoice = el.querySelector('#aiVoice').value;
      if (persist) Store.saveTts();
      updateTtsPill();
    }

    // Auto-persist every TTS setting change immediately so page reloads never lose config
    el.querySelector('#setTtsMode').onchange = e => {
      el.querySelector('#azureTtsBox').classList.toggle('hidden', e.target.value !== 'azure');
      el.querySelector('#aiTtsBox').classList.toggle('hidden', e.target.value !== 'ai');
      applyVoiceFields(true);
    };
    ['#setAcc', '#setRate', '#setVoice', '#azVoice', '#aiVoice'].forEach(sel => {
      el.querySelector(sel).onchange = () => applyVoiceFields(true);
    });
    ['#azRegion', '#azKey', '#aiBase', '#aiKey', '#aiModel'].forEach(sel => {
      el.querySelector(sel).oninput = () => applyVoiceFields(true);
    });
    updateTtsPill();

    el.querySelector('#saveSet').onclick = () => {
      st.name = el.querySelector('#setName').value.trim();
      st.stage = Number(el.querySelector('#setStage').value);
      st.newPerDay = Math.max(5, Math.min(100, Number(el.querySelector('#setNew').value) || 15));
      st.dailyGoalMin = Math.max(15, Math.min(300, Number(el.querySelector('#setGoal').value) || 60));
      st.examDate = el.querySelector('#setDate').value;
      applyVoiceFields(true);
      App.updateChrome(); Core.toast('设置已保存到本地！');
    };
    el.querySelector('#saveVoice').onclick = () => {
      applyVoiceFields(true);
      populateVoices(); Core.toast('语音配置已永久保存到本地！');
    };
    el.querySelector('#testWord').onclick = () => {
      applyVoiceFields(true);
      if (st.ttsMode === 'azure' && !st.azureKey) return Core.toast('请先填入 Azure 订阅密钥 (Key)');
      Core.TTS.speak('knowledge', { accent: st.accent, rate: st.rate, mode: st.ttsMode });
    };
    el.querySelector('#testVoice').onclick = () => {
      applyVoiceFields(true);
      if (st.ttsMode === 'azure' && !st.azureKey) return Core.toast('请先填入 Azure 订阅密钥 (Key)');
      Core.TTS.speak('Welcome to IELTS Journey. Consistent daily practice is the most effective way to achieve Band 7.', { accent: st.accent, rate: st.rate, mode: st.ttsMode });
    };
    el.querySelector('#expBtn').onclick = () => {
      const blob = new Blob([Store.export()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `ielts-journey-backup-${Core.today()}.json`;
      a.click();
      Core.toast('已导出备份文件');
    };
    el.querySelector('#impIn').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try { Store.import(r.result); Core.toast('导入成功！'); App.route(); }
        catch (err) { Core.toast('导入失败：文件格式不正确'); }
      };
      r.readAsText(f);
    };
    el.querySelector('#rstBtn').onclick = () => {
      if (confirm('警告：这将清除你所有的学习进度、词库记忆和作文草稿，无法撤销！确定重置吗？')) {
        Store.reset(); Core.toast('已重置所有数据'); App.go('#/home');
      }
    };
  }
};

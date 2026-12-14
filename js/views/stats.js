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
          <button class="btn" id="saveSet">${Core.icon('save')} 保存设置</button>
          <button class="btn ghost small" id="testVoice">${Core.icon('volume', 14)} 测试朗读效果</button>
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

    el.querySelector('#saveSet').onclick = () => {
      st.name = el.querySelector('#setName').value.trim();
      st.stage = Number(el.querySelector('#setStage').value);
      st.newPerDay = Math.max(5, Math.min(100, Number(el.querySelector('#setNew').value) || 15));
      st.dailyGoalMin = Math.max(15, Math.min(300, Number(el.querySelector('#setGoal').value) || 60));
      st.examDate = el.querySelector('#setDate').value;
      st.accent = el.querySelector('#setAcc').value;
      st.rate = Number(el.querySelector('#setRate').value);
      Store.save(); Core.toast('设置已保存！');
    };
    el.querySelector('#testVoice').onclick = () => {
      Core.TTS.speak('Welcome to IELTS Journey. Consistency is the key to achieving Band 7.', { accent: el.querySelector('#setAcc').value, rate: Number(el.querySelector('#setRate').value) });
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

/* ============ 学习路线 & 分级测试 ============ */
Views.plan = {
  title: '学习路线',
  render(el, args) {
    if (args[0] === 'test') return renderTest(el);
    const { Store, esc } = Core;
    const S = Store.state, st = S.settings;

    el.innerHTML = `
      <div class="card mb">
        <div class="row between">
          <div>
            <h2>${Core.icon('map', 18)} 从初中水平到雅思 7.0 路线图</h2>
            <p class="muted small">共 4 个阶段，全程约 10–14 个月（每天 1–1.5 小时）。点击阶段按钮可切换当前学习阶段，勾选里程碑记录进度。</p>
          </div>
          <a class="btn secondary" href="#/plan/test">${Core.icon('flask')} 重新做分级测试</a>
        </div>
      </div>

      ${ROADMAP.map(stage => {
        const isCurr = st.stage === stage.stage;
        const doneCount = stage.milestones.filter((_, i) => S.milestones[`${stage.stage}-${i}`]).length;
        const pct = Math.round(doneCount / stage.milestones.length * 100);
        return `
          <div class="stage ${isCurr ? 'current' : ''}">
            <div class="stage-dot" style="background:${stage.color}">${stage.stage}</div>
            <div class="card">
              <div class="row between">
                <div>
                  <h3>Stage ${stage.stage} · ${esc(stage.name)} <span class="muted small" style="font-weight:400">${esc(stage.en)}</span></h3>
                  <div class="row small muted">
                    <span class="badge l${stage.stage}">${esc(stage.level)}</span>
                    <span class="badge">${esc(stage.band)}</span>
                    <span>${Core.icon('hourglass', 13)} ${esc(stage.duration)}</span>
                  </div>
                </div>
                ${isCurr
                  ? '<span class="badge ok" style="font-size:.82rem;padding:4px 12px">当前阶段</span>'
                  : `<button class="btn ghost small" data-set-stage="${stage.stage}">设为当前阶段</button>`}
              </div>

              <p class="mt">${esc(stage.goal)}</p>

              <div class="grid grid-2 mt">
                <div>
                  <h4 class="small muted">${Core.icon('calendar', 13)} 每日学习建议</h4>
                  <ul class="small" style="padding-left:1.2em;margin:6px 0">
                    ${stage.daily.map(d => `<li>${esc(d)}</li>`).join('')}
                  </ul>
                </div>
                <div>
                  <div class="row between"><h4 class="small muted">${Core.icon('flag', 13)} 阶段里程碑</h4><span class="tiny muted">${doneCount}/${stage.milestones.length} (${pct}%)</span></div>
                  <div class="progress mb" style="margin-top:4px"><div style="width:${pct}%"></div></div>
                  ${stage.milestones.map((m, i) => {
                    const k = `${stage.stage}-${i}`;
                    const chk = !!S.milestones[k];
                    return `<label class="milestone small"><input type="checkbox" data-ms="${k}" ${chk ? 'checked' : ''} style="width:auto"><span>${esc(m)}</span></label>`;
                  }).join('')}
                </div>
              </div>

              <div class="tip small mt">${Core.icon('bulb')} <b>阶段心法：</b>${esc(stage.advice)}</div>
            </div>
          </div>`;
      }).join('')}
    `;

    el.querySelectorAll('[data-set-stage]').forEach(btn => {
      btn.onclick = () => {
        st.stage = Number(btn.dataset.setStage);
        st.placementDone = true;
        Store.save();
        Core.toast(`已切换到 Stage ${st.stage}`);
        App.route();
      };
    });
    el.querySelectorAll('[data-ms]').forEach(cb => {
      cb.onchange = () => {
        S.milestones[cb.dataset.ms] = cb.checked;
        Store.save();
        App.route();
      };
    });
  }
};

function renderTest(el) {
  const { Store, renderQuiz } = Core;
  const S = Store.state;
  el.innerHTML = `
    <div class="row mb"><a class="btn ghost small" href="#/plan">← 返回学习路线</a></div>
    <div class="card">
      <h2>${Core.icon('flask', 18)} 入学分级测试（20 题）</h2>
      <p class="muted small">覆盖基础语法、核心词汇到雅思学术表达。凭第一直觉作答即可，不要查词典，这样定位最准确。</p>
      <div id="testBox" class="mt"></div>
      <div id="testResult" class="mt"></div>
    </div>
  `;
  const qs = PLACEMENT.map(q => ({ type: 'mcq', q: q.q, options: q.options, answer: q.answer }));
  renderQuiz(el.querySelector('#testBox'), qs, {
    onSubmit(correct, total) {
      let stage = 1, band = '4.0 - 4.5';
      if (correct >= 17) { stage = 4; band = '6.5+'; }
      else if (correct >= 13) { stage = 3; band = '5.5 - 6.0'; }
      else if (correct >= 8) { stage = 2; band = '5.0'; }
      const info = ROADMAP[stage - 1];
      S.settings.stage = stage;
      S.settings.placementDone = true;
      Store.save();
      el.querySelector('#testResult').innerHTML = `
        <div class="card" style="background:var(--primary-soft);border-color:var(--primary)">
          <h3>${Core.icon('target', 16)} 评估结果：推荐从 Stage ${stage} · ${info.name} 开始</h3>
          <p>你答对了 <b>${correct}/${total}</b> 题，当前大约相当于 <b>雅思 ${band}</b> 水平。</p>
          <p class="small">${Core.esc(info.goal)}</p>
          <div class="row mt">
            <a class="btn" href="#/home">进入今日学习</a>
            <a class="btn ghost" href="#/plan">查看学习路线</a>
          </div>
        </div>`;
    }
  });
}

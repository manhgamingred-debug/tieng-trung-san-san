/* ==========================================================================
   Hán Ngữ Studio — Bộ điều phối Chính (Dashboard, Routing, Cài đặt, Phím tắt)
   ========================================================================== */

window.HANYU_UI = (function () {
  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  let currentView = "dashboard";
  let dictSearch = "";
  let dictLevel = "ALL";

  function toast(msg, type = "info") {
    const stack = document.getElementById("toastStack");
    if (!stack) return;
    const el = document.createElement("div");
    el.className = "toast " + (type || "");
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 3400);
  }

  const I = (name, size = 16) => window.HANYU_ICONS.icon(name, size);
  const HB = (n) => window.HANYU_ICONS.hskBadge(n);

  function hydrateStaticIcons() {
    document.querySelectorAll("[data-ico]").forEach((el) => {
      const name = el.dataset.ico;
      const size = el.classList.contains("nav-icon") ? 18 : 16;
      el.innerHTML = I(name, size);
    });
  }

  function applyThemeAndToggles() {
    const s = window.HANYU_STORE.getState().settings;
    document.documentElement.setAttribute("data-theme", s.theme === "dark" ? "dark" : "light");
    const themeBtn = document.getElementById("toggleThemeBtn");
    if (themeBtn) themeBtn.innerHTML = I(s.theme === "dark" ? "sun" : "moon", 16);

    const toneBtn = document.getElementById("toggleToneColorsBtn");
    if (toneBtn) toneBtn.classList.toggle("active", !!s.toneColors);

    const soundBtn = document.getElementById("toggleSoundBtn");
    if (soundBtn) soundBtn.innerHTML = I(s.soundEffects ? "volume" : "volumeOff", 16);

    const fxBtn = document.getElementById("toggleFxBtn");
    if (fxBtn) fxBtn.classList.toggle("fx-active", s.animations !== false);
    if (window.HANYU_FX) window.HANYU_FX.applySetting();

    const aiDot = document.getElementById("aiStatusDot");
    if (aiDot) aiDot.classList.toggle("connected", !!(s.geminiKey && s.geminiKey.trim()));
  }

  function refreshHeader() {
    const st = window.HANYU_STORE.getState();
    const stats = st.stats;
    const goal = Math.max(5, Number(st.settings.dailyGoal) || 20);
    const todayPct = Math.min(100, Math.round((stats.todayCount / goal) * 100));

    const elStreak = document.getElementById("topStreak");
    if (elStreak) {
      const sVal = stats.streak || 0;
      elStreak.textContent = String(sVal);
      const pill = elStreak.closest(".stat-pill.streak");
      if (pill) {
        pill.classList.toggle("has-streak", sVal > 0);
        for (let lv = 1; lv <= 6; lv++) pill.classList.remove("flame-tier-" + lv);
        if (sVal > 0 && window.HANYU_FX) {
          const ft = window.HANYU_FX.getFlameTier(sVal);
          pill.classList.add("flame-tier-" + ft.level);
          pill.title = `Chuỗi ${sVal} ngày · Cấp ${ft.level}/6: ${ft.name} (Bấm để xem 6 cấp lửa)`;
        }
      }
      const sIco = document.getElementById("topStreakIcon");
      if (sIco && window.HANYU_FX) {
        sIco.innerHTML = sVal > 0 ? window.HANYU_FX.renderMiniFlameSvg(16, sVal) : I("flame", 16);
      }
    }
    const elToday = document.getElementById("topToday");
    if (elToday) elToday.textContent = `${stats.todayCount || 0}/${goal}`;
    const elGoalFill = document.getElementById("topGoalFill");
    if (elGoalFill) elGoalFill.style.width = `${todayPct}%`;

    // Rank card
    const { current, next } = window.HANYU_STORE.getRank();
    const rIcon = document.getElementById("rankIcon");
    const rTitle = document.getElementById("rankTitle");
    const rXp = document.getElementById("rankXp");
    const rFill = document.getElementById("rankProgressFill");
    const rNext = document.getElementById("rankNextLabel");
    if (rIcon) rIcon.textContent = current.icon;
    if (rTitle) rTitle.textContent = current.title;
    if (rXp) rXp.textContent = String(stats.xp || 0);
    if (next) {
      const span = Math.max(1, next.minXp - current.minXp);
      const pct = Math.min(100, Math.round(((stats.xp - current.minXp) / span) * 100));
      if (rFill) rFill.style.width = `${pct}%`;
      if (rNext) rNext.textContent = `Còn ${Math.max(0, next.minXp - stats.xp)} XP lên ${next.title.split("·")[0].trim()}`;
    } else {
      if (rFill) rFill.style.width = "100%";
      if (rNext) rNext.textContent = "Đỉnh cao Trạng Nguyên · 状元";
    }

    // Badges
    const mCount = (st.mistakes || []).length;
    const mBadge = document.getElementById("mistakeNavBadge");
    if (mBadge) {
      mBadge.textContent = String(mCount);
      mBadge.style.display = mCount > 0 ? "inline-block" : "none";
    }

    const now = Date.now();
    const allVocab = window.HANYU_STORE.getAllVocab();
    const vBadge = document.getElementById("vocabNavBadge");
    if (vBadge) vBadge.textContent = String(allVocab.length);
    const dueCount = allVocab.filter((w) => !st.srs[w.id] || st.srs[w.id].nextReview <= now).length;
    const dBadge = document.getElementById("dueNavBadge");
    if (dBadge) {
      dBadge.textContent = dueCount > 99 ? "99+" : String(dueCount);
      dBadge.style.display = dueCount > 0 ? "inline-block" : "none";
    }

    // Cập nhật tiến độ 3 Giáo án HSK 1, 2, 3 trên sidebar
    if (window.HANYU_SYLLABUS_VIEW) {
      ["HSK1", "HSK2", "HSK3"].forEach((cid) => {
        const p = window.HANYU_SYLLABUS_VIEW.getCourseProgress(cid);
        const el = document.getElementById(cid.toLowerCase() + "NavBadge");
        if (el) el.textContent = `${p.done}/${p.total}`;
      });
    }

    // Storage pill
    const sText = document.getElementById("storageStatusText");
    if (sText) {
      sText.textContent = window.HANYU_STORE.isServerConnected()
        ? "Đã đồng bộ ổ đĩa cục bộ"
        : "Lưu tự động trên trình duyệt";
    }

    applyThemeAndToggles();
  }

  function renderDashboard(container) {
    const st = window.HANYU_STORE.getState();
    const stats = st.stats;
    const acc = stats.totalAnswered
      ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100)
      : 0;
    const masteredVocab = Object.values(st.srs || {}).filter((x) => x.box >= 2).length;
    const allVocab = window.HANYU_STORE.getAllVocab();
    const writingCount = (stats.writingMastered || []).length;
    const mistakes = st.mistakes || [];
    const history = st.history || [];

    // Lọc từ điển tra cứu nhanh
    const q = dictSearch.trim().toLowerCase();
    const filteredVocab = allVocab.filter((w) => {
      if (dictLevel !== "ALL" && w.level !== dictLevel) return false;
      if (!q) return true;
      return (
        w.hanzi.includes(q) ||
        (w.pinyin || "").toLowerCase().includes(q) ||
        (w.meaning || "").toLowerCase().includes(q)
      );
    });

    const toneEnabled = st.settings.toneColors;
    const py = (p) => window.HANYU_DATA.colorizePinyinHtml(p, toneEnabled);

    container.innerHTML = `
      <!-- 1. HERO SEARCH & BẮT ĐẦU NHANH (PHONG CÁCH HANZII × HELLOCHINESE) -->
      <section class="hero-hanzii">
        <h2>你好！Học tiếng Trung cùng Tiếng Trung San San</h2>
        <p>Tra từ điển Hán–Việt, học theo 3 giáo án riêng <strong>HSK 1 · HSK 2 · HSK 3</strong> và rèn trọn bộ 4 kỹ năng Nghe – Nói – Đọc – Viết.</p>
        <div class="hanzii-search-bar">
          <span style="color:var(--text-soft); display:inline-grid; place-items:center;">${I("search", 18)}</span>
          <input type="text" id="dashQuickDictInput" placeholder="Nhập chữ Hán (学习), Pinyin, nghĩa Việt hoặc Hán–Việt..." autocomplete="off" />
          <button type="button" class="btn btn-primary btn-sm" id="dashQuickDictBtn">Tra từ</button>
        </div>
        <div class="chip-row">
          <span class="muted-text" style="font-size:12px; align-self:center;">Từ khóa:</span>
          ${["学习", "你好", "谢谢", "把", "比", "茶", "爱"]
            .map((w) => `<button type="button" class="chip" data-dash-dict="${w}" lang="zh-Hans">${w}</button>`)
            .join("")}
          <button type="button" class="chip" id="dashOpenCompareChip">Phân biệt từ ⇄</button>
        </div>
        <div class="btn-row" style="justify-content:center;">
          <button class="btn btn-primary" id="heroStartHsk1">${HB(1)} Học Giáo án HSK 1</button>
          <button class="btn btn-outline" id="heroStartHsk2">${HB(2)} Giáo án HSK 2</button>
          <button class="btn btn-outline" id="heroStartHsk3">${HB(3)} Giáo án HSK 3</button>
          <button class="btn btn-soft" id="dashGoVocab">${I("bookOpen", 15)} Kho từ minh họa (${allVocab.length})</button>
          <button class="btn btn-soft" id="dashGoFoundations">${I("music", 15)} Nhập môn Pinyin</button>
        </div>
      </section>

      <!-- 2. BỐ CỤC 2 CỘT HIỆU QUẢ (GIỐNG HANZII) -->
      <div class="dash-hub-grid">
        <!-- Cột trái: Giáo án HSK 1-2-3 + Luyện 4 kỹ năng + Chỉ số -->
        <div class="dash-col">
          <div class="card">
            <div class="card-header">
              <h3 class="card-title title-with-ico">${I("compass", 18)} Lộ trình 3 Giáo án HSK riêng biệt</h3>
              <span class="badge badge-indigo">15 bài học</span>
            </div>
            <div class="grid-3">
              ${["HSK1", "HSK2", "HSK3"]
                .map((cid) => {
                  const c = window.HANYU_SYLLABUS.COURSES[cid];
                  const p = window.HANYU_SYLLABUS_VIEW.getCourseProgress(cid);
                  return `
                    <button class="dash-course-card" data-open-course="${cid.toLowerCase()}" style="padding:14px;">
                      <div>
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                          <span class="title-with-ico">${HB(c.levelNum)} <strong style="font-size:13px;">${c.code}</strong></span>
                          <span style="font-size:11.5px; font-weight:700; color:var(--jade);">${p.done}/${p.total}</span>
                        </div>
                        <h3 style="margin:0 0 4px; font-size:14.5px; font-weight:800;">${esc(c.title.replace(/^Giáo án HSK \d+\s*—\s*/, ""))}</h3>
                      </div>
                      <div>
                        <div class="rank-progress-track" style="margin-bottom:6px;">
                          <div class="rank-progress-fill" style="width:${p.pct}%"></div>
                        </div>
                        <div style="font-size:12px; font-weight:700; color:var(--navy);">Mở giáo án →</div>
                      </div>
                    </button>`;
                })
                .join("")}
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title title-with-ico">${I("target", 18)} Luyện nhanh 4 kỹ năng</h3>
            </div>
            <div class="skill-mini-grid">
              <button class="skill-mini-card" data-dash-nav="practice">
                <div class="mode-icon-box indigo" style="margin:0; flex-shrink:0;">${I("clipboard", 19)}</div>
                <div><strong>Bài tập & Thi thử HSK</strong><span>Nghe, Đọc, Ngữ pháp, Bấm giờ</span></div>
              </button>
              <button class="skill-mini-card" data-dash-nav="speaking">
                <div class="mode-icon-box amber" style="margin:0; flex-shrink:0;">${I("mic", 19)}</div>
                <div><strong>Luyện nói (Micro)</strong><span>Nghe mẫu & chấm phát âm %</span></div>
              </button>
              <button class="skill-mini-card" data-dash-nav="writing">
                <div class="mode-icon-box" style="margin:0; flex-shrink:0;">${I("pen", 19)}</div>
                <div><strong>Tập viết chữ Hán</strong><span>Chấm chuẩn từng nét bút thuận</span></div>
              </button>
              <button class="skill-mini-card" data-dash-nav="flashcards">
                <div class="mode-icon-box jade" style="margin:0; flex-shrink:0;">${I("layers", 19)}</div>
                <div><strong>Flashcard SRS</strong><span>Ghi nhớ ngắt quãng lâu dài</span></div>
              </button>
            </div>
          </div>

          <div class="grid-4" style="gap:10px;">
            <div class="kpi-card" style="padding:13px;">
              <div class="kpi-label">Đã luyện</div>
              <div class="kpi-value" style="font-size:22px;">${stats.totalAnswered || 0}</div>
              <div class="kpi-sub">Đúng <strong style="color:var(--jade);">${acc}%</strong></div>
            </div>
            <div class="kpi-card" style="padding:13px;">
              <div class="kpi-label">Từ SRS</div>
              <div class="kpi-value" style="font-size:22px; color:var(--jade);">${masteredVocab}<span style="font-size:13px; color:var(--text-soft);">/${allVocab.length}</span></div>
              <div class="kpi-sub">Đã ghi nhớ</div>
            </div>
            <div class="kpi-card" style="padding:13px;">
              <div class="kpi-label">Chữ viết</div>
              <div class="kpi-value" style="font-size:22px; color:var(--accent);">${writingCount}<span style="font-size:13px; color:var(--text-soft);">/${window.HANYU_DATA.WRITING_CHARS.length}</span></div>
              <div class="kpi-sub">Thuộc bút thuận</div>
            </div>
            <div class="kpi-card" style="padding:13px;">
              <div class="kpi-label">Lỗi cần ôn</div>
              <div class="kpi-value" style="font-size:22px; color:${mistakes.length ? "var(--danger)" : "var(--jade)"};">${mistakes.length}</div>
              <div class="kpi-sub">Sổ lỗi sai</div>
            </div>
          </div>
        </div>

        <!-- Cột phải: Chuỗi ngày học + Sổ lỗi sai + Kết quả gần đây -->
        <div class="dash-col">
          <div class="card streak-dash-card">
            ${(() => {
              const sVal = stats.streak || 0;
              const ft = window.HANYU_FX ? window.HANYU_FX.getFlameTier(sVal || 1) : { level: 1, name: "Tia Lửa Khởi Đầu", minDays: 1, outer: "#EA580C", mid: "#F59E0B", accent: "#EA580C" };
              const nextFt = window.HANYU_FX ? window.HANYU_FX.getNextFlameTier(sVal) : null;
              const evoPct = nextFt ? Math.min(100, Math.max(8, Math.round(((sVal - ft.minDays) / Math.max(1, nextFt.minDays - ft.minDays)) * 100))) : 100;
              return `
                <div class="card-header" style="margin-bottom:6px; flex-wrap:wrap;">
                  <h3 class="card-title title-with-ico">${window.HANYU_FX ? window.HANYU_FX.renderMiniFlameSvg(18, sVal || 1) : I("flame", 17)} Điểm danh giữ lửa</h3>
                  <div class="btn-row" style="gap:6px;">
                    <span class="badge badge-fire">Chuỗi ${sVal} ngày</span>
                    <button type="button" class="btn btn-fire-soft btn-sm" id="dashDailyFlameBtn" style="padding:4px 9px; font-size:11.5px;">
                      ${window.HANYU_FX ? window.HANYU_FX.renderMiniFlameSvg(13, sVal || 1) : ""} ${window.HANYU_STORE.hasCheckedInToday() ? "6 cấp lửa" : "Điểm danh +XP"}
                    </button>
                  </div>
                </div>
                <div style="margin-bottom:8px;">
                  <div style="display:flex; justify-content:space-between; font-size:11.5px; font-weight:700; margin-bottom:4px;">
                    <span style="color:${ft.accent};">Cấp ${ft.level}/6 · ${ft.name}</span>
                    <span class="muted-text">${nextFt ? `Còn ${nextFt.minDays - sVal} ngày → ${nextFt.name}` : "Đỉnh cao Phượng Hoàng!"}</span>
                  </div>
                  <div class="rank-progress-track">
                    <div class="rank-progress-fill" style="width:${evoPct}%; background:linear-gradient(90deg, ${ft.outer}, ${ft.mid});"></div>
                  </div>
                </div>`;
            })()}
            <div class="week-streak-row">
              ${(() => {
                const studied = new Set(stats.studyDates || []);
                if (stats.lastStudyDate) studied.add(stats.lastStudyDate);
                const now = new Date();
                const dayOfWeek = now.getDay();
                const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
                const labels = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
                const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
                return labels
                  .map((lbl, i) => {
                    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + mondayOffset + i);
                    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
                    const isDone = studied.has(key);
                    const isToday = key === todayKey;
                    const dotContent = isDone
                      ? (window.HANYU_FX ? window.HANYU_FX.renderMiniFlameSvg(15, stats.streak || 1) : "✓")
                      : "";
                    return `<div class="week-day-pill ${isDone ? "done" : ""} ${isToday ? "today" : ""}">
                      <span>${lbl}</span>
                      <span class="week-day-dot">${dotContent}</span>
                    </div>`;
                  })
                  .join("");
              })()}
            </div>
            ${window.HANYU_EXTRAS_VIEW ? window.HANYU_EXTRAS_VIEW.renderHeatmapHtml() : ""}
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title title-with-ico">${I("bookmark", 17)} Sổ lỗi sai (${mistakes.length})</h3>
              ${mistakes.length ? `<button class="btn btn-primary btn-sm" id="dashReviewMistakes">Ôn ngay →</button>` : ""}
            </div>
            ${
              mistakes.length
                ? mistakes
                    .slice(0, 4)
                    .map(
                      (m) => `
                    <div class="vocab-row" style="padding:9px 2px;">
                      <div>
                        <div style="font-weight:700; font-size:14px;" lang="zh-Hans">${esc(m.hanzi || m.answer)} <span class="badge badge-red">×${m.wrongCount}</span></div>
                        <div class="muted-text" style="font-size:12px;">Đúng: <strong>${esc(m.answer)}</strong> ${m.pinyin ? `(${py(m.pinyin)})` : ""}</div>
                      </div>
                      <button class="icon-btn" style="width:30px; height:30px;" data-dash-speak="${esc(m.hanzi || m.answer)}" title="Nghe">${I("volume", 14)}</button>
                    </div>`
                    )
                    .join("")
                : `<div class="muted-text" style="font-size:13px;">Chưa có lỗi sai tồn đọng. Tuyệt vời!</div>`
            }
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title title-with-ico">${I("barChart", 17)} Kết quả gần đây</h3>
            </div>
            ${
              history.length
                ? history
                    .slice(0, 4)
                    .map((h) => {
                      const p = Math.round((h.score / Math.max(1, h.total)) * 100);
                      return `
                      <div class="vocab-row" style="padding:8px 2px;">
                        <div style="min-width:0;">
                          <div style="font-weight:700; font-size:13px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(h.title)}</div>
                          <div class="muted-text" style="font-size:11.5px;">${new Date(h.at).toLocaleDateString("vi-VN")}</div>
                        </div>
                        <span class="badge ${p >= 80 ? "badge-jade" : p >= 50 ? "badge-amber" : "badge-red"}">${h.score}/${h.total}</span>
                      </div>`;
                    })
                    .join("")
                : `<div class="muted-text" style="font-size:13px;">Chưa có bài làm hoàn chỉnh nào.</div>`
            }
          </div>
        </div>
      </div>

      <!-- 3. TRA CỨU NHANH KHO TỪ VỰNG -->
      <div class="card">
        <div class="card-header" style="flex-wrap:wrap;">
          <h3 class="card-title title-with-ico">${I("bookOpen", 17)} Kho từ vựng tích hợp (<span id="dictCountLabel">${filteredVocab.length}</span> từ)</h3>
          <div class="btn-row">
            <button class="btn btn-primary btn-sm" id="btnOpenVocabGallery">Xem thẻ hình ảnh & ví dụ →</button>
            <input type="text" id="dictSearchInput" class="input" style="width:210px; padding:7px 11px; font-size:13px;" placeholder="Tìm Hán tự, Pinyin hoặc nghĩa..." value="${esc(dictSearch)}" />
            <select id="dictLevelSelect" class="input" style="width:auto; padding:7px 10px; font-size:13px;">
              <option value="ALL" ${dictLevel === "ALL" ? "selected" : ""}>Tất cả cấp độ</option>
              <option value="HSK0" ${dictLevel === "HSK0" ? "selected" : ""}>Nhập môn</option>
              <option value="HSK1" ${dictLevel === "HSK1" ? "selected" : ""}>HSK 1</option>
              <option value="HSK2" ${dictLevel === "HSK2" ? "selected" : ""}>HSK 2</option>
              <option value="HSK3" ${dictLevel === "HSK3" ? "selected" : ""}>HSK 3</option>
              <option value="CUSTOM" ${dictLevel === "CUSTOM" ? "selected" : ""}>Bộ đề riêng</option>
            </select>
          </div>
        </div>
        <div id="dictListContainer" style="max-height:360px; overflow-y:auto;"></div>
      </div>
    `;

    function renderDictRows() {
      const term = dictSearch.trim().toLowerCase();
      const items = allVocab.filter((w) => {
        if (dictLevel !== "ALL" && w.level !== dictLevel) return false;
        if (!term) return true;
        return (
          w.hanzi.includes(term) ||
          (w.pinyin || "").toLowerCase().includes(term) ||
          (w.meaning || "").toLowerCase().includes(term)
        );
      });
      const countEl = container.querySelector("#dictCountLabel");
      if (countEl) countEl.textContent = String(items.length);
      const listEl = container.querySelector("#dictListContainer");
      if (!listEl) return;
      listEl.innerHTML = items.length
        ? items
            .slice(0, 50)
            .map(
              (w) => {
                const hv = window.HANYU_HANZII ? window.HANYU_HANZII.getHanViet(w.hanzi) : "";
                return `
              <div class="vocab-row">
                <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
                  ${window.HANYU_ILLUST ? `<div style="flex-shrink:0;">${window.HANYU_ILLUST.renderSvg(w, "illust-mini")}</div>` : ""}
                  <div class="vocab-hanzi" lang="zh-Hans">${esc(w.hanzi)}</div>
                  <div>
                    <div>${py(w.pinyin)} ${hv ? `<span class="dict-hv-mini">[${esc(hv)}]</span>` : ""} · <strong>${esc(w.meaning)}</strong> <span class="badge">${esc(w.level)}</span></div>
                    ${w.example ? `<div class="muted-text" style="font-size:12.5px;">${esc(w.example)} — ${esc(w.exVi || "")}</div>` : ""}
                  </div>
                </div>
                <div class="btn-row" style="gap:6px;">
                  <button class="icon-btn" data-dash-speak="${esc(w.hanzi)}" title="Phát âm">${I("volume", 15)}</button>
                  <button class="icon-btn" data-dash-detail="${esc(w.id)}" title="Xem chi tiết">${I("info", 15)}</button>
                </div>
              </div>`;
              }
            )
            .join("")
        : `<div class="muted-text" style="padding:18px; text-align:center;">Không tìm thấy từ vựng phù hợp.</div>`;

      listEl.querySelectorAll("[data-dash-speak]").forEach((btn) => {
        btn.addEventListener("click", () => window.HANYU_SPEECH.speak(btn.dataset.dashSpeak));
      });
      listEl.querySelectorAll("[data-dash-detail]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const w = allVocab.find((x) => x.id === btn.dataset.dashDetail);
          if (w) openWordModal(w);
        });
      });
    }
    renderDictRows();

    // Events
    container.querySelector("#heroStartHsk1").addEventListener("click", () => navigate("hsk1"));
    container.querySelector("#heroStartHsk2").addEventListener("click", () => navigate("hsk2"));
    container.querySelector("#heroStartHsk3").addEventListener("click", () => navigate("hsk3"));
    container.querySelector("#dashGoVocab").addEventListener("click", () => navigate("vocab"));
    container.querySelector("#dashGoFoundations").addEventListener("click", () => navigate("foundations"));
    container.querySelector("#btnOpenVocabGallery").addEventListener("click", () => {
      if (window.HANYU_VOCAB_VIEW) window.HANYU_VOCAB_VIEW.setFilter(dictLevel, "ALL");
      navigate("vocab");
    });

    const qdInput = container.querySelector("#dashQuickDictInput");
    const runQuickDict = () => {
      const val = (qdInput.value || "").trim();
      window.HANYU_DICT.openSearch(val || "学习", "word");
      navigate("dictionary");
    };
    container.querySelector("#dashQuickDictBtn").addEventListener("click", runQuickDict);
    qdInput.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); runQuickDict(); } });
    container.querySelectorAll("[data-dash-dict]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.HANYU_DICT.openSearch(btn.dataset.dashDict, "word");
        navigate("dictionary");
      });
    });
    container.querySelector("#dashOpenCompareChip").addEventListener("click", () => {
      window.HANYU_DICT.openSearch("", "compare");
      navigate("dictionary");
    });

    container.querySelectorAll("[data-open-course]").forEach((btn) => {
      btn.addEventListener("click", () => navigate(btn.dataset.openCourse));
    });
    container.querySelectorAll("[data-dash-nav]").forEach((btn) => {
      btn.addEventListener("click", () => navigate(btn.dataset.dashNav));
    });

    const revM = container.querySelector("#dashReviewMistakes");
    if (revM) {
      revM.addEventListener("click", () =>
        navigate("practice", () => window.HANYU_PRACTICE.startSession("mistakes"))
      );
    }

    const dailyFlameBtn = container.querySelector("#dashDailyFlameBtn");
    if (dailyFlameBtn) {
      dailyFlameBtn.addEventListener("click", () => triggerDailyFlameCheckIn(false));
    }

    container.querySelectorAll("[data-dash-speak]").forEach((btn) => {
      if (!btn.closest("#dictListContainer")) {
        btn.addEventListener("click", () => window.HANYU_SPEECH.speak(btn.dataset.dashSpeak));
      }
    });

    container.querySelector("#dictSearchInput").addEventListener("input", (e) => {
      dictSearch = e.target.value;
      renderDictRows();
    });
    container.querySelector("#dictLevelSelect").addEventListener("change", (e) => {
      dictLevel = e.target.value;
      renderDictRows();
    });
  }

  function openWordModal(word) {
    const modal = document.getElementById("wordDetailModal");
    const title = document.getElementById("wordModalTitle");
    const body = document.getElementById("wordModalBody");
    const toneOn = window.HANYU_STORE.getState().settings.toneColors;
    const py = (p) => window.HANYU_DATA.colorizePinyinHtml(p, toneOn);
    const firstHan = (word.hanzi.match(/[\u4e00-\u9fff]/) || [""])[0];

    const hv = word.hv || (window.HANYU_HANZII ? window.HANYU_HANZII.getHanViet(word.hanzi) : "");
    title.textContent = `${word.hanzi} · ${word.level || "Từ vựng"}`;
    body.innerHTML = `
      <div style="text-align:center; margin-bottom:14px;">
        ${window.HANYU_ILLUST ? `<div style="display:flex; justify-content:center; margin-bottom:10px;">${window.HANYU_ILLUST.renderSvg(word, "illust-modal")}</div>` : ""}
        <div lang="zh-Hans" style="font-family:var(--font-zh); font-size:52px; line-height:1.15; color:var(--accent);">${esc(word.hanzi)}</div>
        <div style="font-size:21px; margin-top:4px;">${py(word.pinyin)} ${hv ? `<span class="dict-hv-badge" style="vertical-align:middle;">${esc(hv)}</span>` : ""}</div>
        <div style="font-size:18px; font-weight:800; margin-top:4px;">${esc(word.meaning)}</div>
        <div class="btn-row" style="justify-content:center; margin-top:10px;">
          <button class="btn btn-primary btn-sm" id="wmSpeak">${I("volume", 15)} Phát âm</button>
          <button class="btn btn-outline btn-sm" id="wmSpeakSlow">${I("gauge", 15)} Chậm (0.65×)</button>
          <button class="btn btn-soft btn-sm" id="wmOpenDict">${I("search", 15)} Chiết tự</button>
          ${firstHan ? `<button class="btn btn-soft btn-sm" id="wmWrite">${I("pen", 15)} Tập viết “${esc(firstHan)}”</button>` : ""}
        </div>
      </div>
      ${
        word.example
          ? `<div class="inline-notice">
              <div style="font-weight:600; font-size:16px; font-family:var(--font-zh-sans);">${esc(word.example)}</div>
              <div>${py(word.exPinyin || "")}</div>
              <div class="muted-text">${esc(word.exVi || "")}</div>
            </div>`
          : ""
      }
      ${word.tip ? `<div class="inline-notice" style="margin-top:8px;">${I("bulb", 15)} <strong>Mẹo nhớ:</strong> ${esc(word.tip)}</div>` : ""}
    `;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");

    body.querySelector("#wmSpeak").addEventListener("click", () => window.HANYU_SPEECH.speak(word.hanzi));
    body.querySelector("#wmSpeakSlow").addEventListener("click", () => window.HANYU_SPEECH.speak(word.hanzi, { slow: true }));
    const od = body.querySelector("#wmOpenDict");
    if (od) {
      od.addEventListener("click", () => {
        closeWordModal();
        window.HANYU_DICT.openSearch(word.hanzi, "hanzi");
        navigate("dictionary");
      });
    }
    const wr = body.querySelector("#wmWrite");
    if (wr) {
      wr.addEventListener("click", () => {
        closeWordModal();
        const existing = window.HANYU_DATA.WRITING_CHARS.find((c) => c.char === firstHan) || {
          char: firstHan,
          pinyin: word.pinyin,
          level: word.level || "HSK1",
          meaning: word.meaning,
          strokes: 0,
          radical: "",
          order: word.tip || ""
        };
        window.HANYU_STUDY.selectWriteChar(existing);
        navigate("writing");
      });
    }
  }

  function closeWordModal() {
    const modal = document.getElementById("wordDetailModal");
    if (modal) {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }
  }

  function openSettings() {
    const modal = document.getElementById("settingsModal");
    const s = window.HANYU_STORE.getState().settings;
    document.getElementById("geminiKeyInput").value = s.geminiKey || "";
    const sel = document.getElementById("geminiModelSelect");
    sel.innerHTML = window.HANYU_GEMINI.ALLOWED_MODELS.map(
      (m) => `<option value="${esc(m.id)}" ${s.geminiModel === m.id ? "selected" : ""}>${esc(m.label)}</option>`
    ).join("");
    document.getElementById("dailyGoalInput").value = s.dailyGoal || 20;
    document.getElementById("speechRateSelect").value = String(s.speechRate || 1);
    const autoChk = document.getElementById("autoUpdateCheckbox");
    if (autoChk) autoChk.checked = s.autoUpdate !== false;
    const animChk = document.getElementById("animationsCheckbox");
    if (animChk) animChk.checked = s.animations !== false;
    if (window.HANYU_UPDATER) window.HANYU_UPDATER.updateVersionLabels();
    const resEl = document.getElementById("aiTestResult");
    resEl.style.display = "none";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeSettings() {
    const modal = document.getElementById("settingsModal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  function navigate(viewName, afterNavCb) {
    currentView = viewName;
    document.querySelectorAll("#mainNav .nav-item").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === viewName);
    });
    document.querySelectorAll("#mobileBottomNav .mbn-item").forEach((b) => {
      b.classList.toggle("active", b.dataset.mbn === viewName);
    });
    const sidebar = document.getElementById("sidebar");
    if (sidebar) sidebar.classList.remove("open");
    const sbBd = document.getElementById("sidebarBackdrop");
    if (sbBd) sbBd.classList.remove("open");

    const container = document.getElementById("viewContainer");
    if (!container) return;

    if (viewName === "dashboard") {
      renderDashboard(container);
    } else if (viewName === "hsk1") {
      window.HANYU_SYLLABUS_VIEW.renderCourse(container, "HSK1");
    } else if (viewName === "hsk2") {
      window.HANYU_SYLLABUS_VIEW.renderCourse(container, "HSK2");
    } else if (viewName === "hsk3") {
      window.HANYU_SYLLABUS_VIEW.renderCourse(container, "HSK3");
    } else if (viewName === "vocab") {
      window.HANYU_VOCAB_VIEW.render(container);
    } else if (viewName === "dictionary") {
      window.HANYU_DICT.render(container);
    } else if (viewName === "speaking") {
      window.HANYU_EXTRAS_VIEW.renderSpeaking(container);
    } else if (viewName === "foundations") {
      window.HANYU_STUDY.renderFoundations(container);
    } else if (viewName === "practice") {
      if (!afterNavCb) window.HANYU_PRACTICE.resetSession();
      window.HANYU_PRACTICE.render();
    } else if (viewName === "writing") {
      window.HANYU_STUDY.renderWriting(container);
    } else if (viewName === "flashcards") {
      window.HANYU_STUDY.renderFlashcards(container, false);
    } else if (viewName === "decks") {
      window.HANYU_DECKS_AI.renderDecks(container);
    } else if (viewName === "ai-studio") {
      window.HANYU_DECKS_AI.renderAiStudio(container);
    }

    if (typeof afterNavCb === "function") afterNavCb();
    if (window.HANYU_FX) window.HANYU_FX.animateView(container);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function bindGlobalEvents() {
    document.querySelectorAll("#mainNav .nav-item").forEach((btn) => {
      btn.addEventListener("click", () => navigate(btn.dataset.view));
    });

    const toggleSidebar = (force) => {
      const sb = document.getElementById("sidebar");
      const bd = document.getElementById("sidebarBackdrop");
      const open = force !== undefined ? force : !sb.classList.contains("open");
      sb.classList.toggle("open", open);
      if (bd) bd.classList.toggle("open", open);
    };

    document.getElementById("mobileMenuBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleSidebar();
    });

    const mobileClose = document.getElementById("mobileCloseBtn");
    if (mobileClose) mobileClose.addEventListener("click", () => toggleSidebar(false));

    const sbBackdrop = document.getElementById("sidebarBackdrop");
    if (sbBackdrop) sbBackdrop.addEventListener("click", () => toggleSidebar(false));

    document.querySelectorAll("#mobileBottomNav .mbn-item").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const target = btn.dataset.mbn;
        if (target === "menu") {
          e.stopPropagation();
          toggleSidebar();
        } else {
          navigate(target);
        }
      });
    });

    document.addEventListener("click", (e) => {
      const sb = document.getElementById("sidebar");
      if (sb && sb.classList.contains("open") && !sb.contains(e.target) && e.target.id !== "mobileMenuBtn") {
        sb.classList.remove("open");
      }
    });

    document.getElementById("toggleToneColorsBtn").addEventListener("click", () => {
      const s = window.HANYU_STORE.getState().settings;
      s.toneColors = !s.toneColors;
      window.HANYU_STORE.save();
      applyThemeAndToggles();
      navigate(currentView);
    });

    const topStreakBtn = document.getElementById("topStreakPill");
    if (topStreakBtn) {
      topStreakBtn.addEventListener("click", () => triggerDailyFlameCheckIn(false));
    }

    const fxBtnEl = document.getElementById("toggleFxBtn");
    if (fxBtnEl) {
      fxBtnEl.addEventListener("click", () => {
        const s = window.HANYU_STORE.getState().settings;
        s.animations = s.animations === false ? true : false;
        window.HANYU_STORE.save();
        applyThemeAndToggles();
        if (s.animations && window.HANYU_FX) window.HANYU_FX.burst(fxBtnEl, 16);
        toast(s.animations ? "Đã bật hiệu ứng chuyển động & pháo giấy" : "Đã tắt hiệu ứng (chế độ tối giản)");
      });
    }

    document.getElementById("toggleSoundBtn").addEventListener("click", () => {
      const s = window.HANYU_STORE.getState().settings;
      s.soundEffects = !s.soundEffects;
      window.HANYU_STORE.save();
      applyThemeAndToggles();
      toast(s.soundEffects ? "Đã bật âm thanh hiệu ứng" : "Đã tắt âm thanh hiệu ứng");
    });

    document.getElementById("toggleThemeBtn").addEventListener("click", () => {
      const s = window.HANYU_STORE.getState().settings;
      s.theme = s.theme === "dark" ? "light" : "dark";
      window.HANYU_STORE.save();
      applyThemeAndToggles();
    });

    document.getElementById("openSettingsBtn").addEventListener("click", openSettings);
    document.getElementById("closeSettingsBtn").addEventListener("click", closeSettings);
    document.getElementById("settingsModal").addEventListener("click", (e) => {
      if (e.target.id === "settingsModal") closeSettings();
    });

    document.getElementById("closeWordModalBtn").addEventListener("click", closeWordModal);
    document.getElementById("wordDetailModal").addEventListener("click", (e) => {
      if (e.target.id === "wordDetailModal") closeWordModal();
    });

    document.getElementById("toggleKeyVisBtn").addEventListener("click", () => {
      const inp = document.getElementById("geminiKeyInput");
      const btn = document.getElementById("toggleKeyVisBtn");
      if (inp.type === "password") {
        inp.type = "text";
        btn.textContent = "Ẩn";
      } else {
        inp.type = "password";
        btn.textContent = "Hiện";
      }
    });

    document.getElementById("saveAiConfigBtn").addEventListener("click", () => {
      const s = window.HANYU_STORE.getState().settings;
      s.geminiKey = document.getElementById("geminiKeyInput").value.trim();
      s.geminiModel = document.getElementById("geminiModelSelect").value;
      s.dailyGoal = Math.max(5, Math.min(200, Number(document.getElementById("dailyGoalInput").value) || 20));
      s.speechRate = Number(document.getElementById("speechRateSelect").value) || 1;
      const autoChk = document.getElementById("autoUpdateCheckbox");
      if (autoChk) s.autoUpdate = !!autoChk.checked;
      const animChk = document.getElementById("animationsCheckbox");
      if (animChk) s.animations = !!animChk.checked;
      window.HANYU_STORE.save();
      refreshHeader();
      if (window.HANYU_UPDATER) window.HANYU_UPDATER.updateVersionLabels();
      toast("Đã lưu cài đặt thành công!", "ok");
      if (currentView === "ai-studio") navigate("ai-studio");
    });

    const autoChkEl = document.getElementById("autoUpdateCheckbox");
    if (autoChkEl) {
      autoChkEl.addEventListener("change", () => {
        const s = window.HANYU_STORE.getState().settings;
        s.autoUpdate = !!autoChkEl.checked;
        window.HANYU_STORE.save();
        if (window.HANYU_UPDATER) window.HANYU_UPDATER.updateVersionLabels();
        toast(s.autoUpdate ? "Đã bật tự động cập nhật phiên bản mới" : "Đã tắt tự động tải lại khi có bản mới");
      });
    }

    const animChkEl = document.getElementById("animationsCheckbox");
    if (animChkEl) {
      animChkEl.addEventListener("change", () => {
        const s = window.HANYU_STORE.getState().settings;
        s.animations = !!animChkEl.checked;
        window.HANYU_STORE.save();
        applyThemeAndToggles();
        toast(s.animations ? "Đã bật hiệu ứng chuyển động & pháo giấy" : "Đã tắt hiệu ứng");
      });
    }

    const demoFxEl = document.getElementById("demoFxBtn");
    if (demoFxEl) {
      demoFxEl.addEventListener("click", () => {
        if (window.HANYU_FX) window.HANYU_FX.demo(demoFxEl);
      });
    }

    const chkBtn = document.getElementById("checkUpdateNowBtn");
    if (chkBtn) {
      chkBtn.addEventListener("click", () => {
        if (window.HANYU_UPDATER) window.HANYU_UPDATER.checkNow({ manual: true });
      });
    }

    const sbChkBtn = document.getElementById("sidebarCheckUpdateBtn");
    if (sbChkBtn) {
      sbChkBtn.addEventListener("click", () => {
        if (window.HANYU_UPDATER) window.HANYU_UPDATER.checkNow({ manual: true });
      });
    }

    document.getElementById("testAiConfigBtn").addEventListener("click", async () => {
      const s = window.HANYU_STORE.getState().settings;
      s.geminiKey = document.getElementById("geminiKeyInput").value.trim();
      s.geminiModel = document.getElementById("geminiModelSelect").value;
      window.HANYU_STORE.save();
      refreshHeader();

      const resEl = document.getElementById("aiTestResult");
      resEl.style.display = "block";
      resEl.className = "inline-notice";
      resEl.textContent = "⏳ Đang kiểm tra kết nối tới Gemini API...";
      try {
        const msg = await window.HANYU_GEMINI.testConnection();
        resEl.className = "inline-notice ok";
        resEl.textContent = "✅ Kết nối thành công! " + msg;
        window.HANYU_SPEECH.playSfx("correct");
      } catch (err) {
        resEl.className = "inline-notice err";
        resEl.textContent = "❌ " + err.message;
      }
    });

    document.getElementById("exportDataBtn").addEventListener("click", () => {
      const blob = new Blob([window.HANYU_STORE.exportJson()], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `tieng-trung-san-san-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast("Đã tải xuống tệp sao lưu tiến độ!", "ok");
    });

    document.getElementById("importDataInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          window.HANYU_STORE.importJson(reader.result);
          refreshHeader();
          navigate(currentView);
          toast("Đã khôi phục dữ liệu học tập thành công!", "ok");
          closeSettings();
        } catch (err) {
          toast(err.message, "err");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    // Global keyboard shortcuts
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeSettings();
        closeWordModal();
        if (window.HANYU_FX) window.HANYU_FX.closeDailyFlameModal();
        return;
      }
      if (currentView === "practice") {
        window.HANYU_PRACTICE.handleKeydown(e);
      } else if (currentView === "flashcards") {
        window.HANYU_STUDY.handleFlashcardKeydown(e);
      }
    });
  }

  function triggerDailyFlameCheckIn(autoOnly) {
    if (autoOnly && window.HANYU_STORE.hasCheckedInToday()) return;
    const res = window.HANYU_STORE.checkInDaily();
    refreshHeader();
    if (currentView === "dashboard") {
      const container = document.getElementById("viewContainer");
      if (container) renderDashboard(container);
    }
    if (window.HANYU_FX) {
      window.HANYU_FX.showDailyFlameModal(res);
      if (res.leveledUp && res.newRank) {
        setTimeout(() => window.HANYU_FX.celebrateRankUp(res.newRank), 1400);
      }
    }
  }

  async function boot() {
    await window.HANYU_STORE.init();
    hydrateStaticIcons();
    bindGlobalEvents();
    refreshHeader();
    navigate("dashboard");
    if (window.HANYU_UPDATER) window.HANYU_UPDATER.start();
    if (!window.HANYU_STORE.hasCheckedInToday()) {
      setTimeout(() => triggerDailyFlameCheckIn(true), 420);
    }
  }

  document.addEventListener("DOMContentLoaded", boot);

  return {
    navigate,
    refreshHeader,
    toast,
    openSettings
  };
})();

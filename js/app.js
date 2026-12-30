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

    const aiDot = document.getElementById("aiStatusDot");
    if (aiDot) aiDot.classList.toggle("connected", !!(s.geminiKey && s.geminiKey.trim()));
  }

  function refreshHeader() {
    const st = window.HANYU_STORE.getState();
    const stats = st.stats;
    const goal = Math.max(5, Number(st.settings.dailyGoal) || 20);
    const todayPct = Math.min(100, Math.round((stats.todayCount / goal) * 100));

    const elStreak = document.getElementById("topStreak");
    if (elStreak) elStreak.textContent = String(stats.streak || 0);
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
      <section class="hero-banner">
        <div>
          <h2>你好！Chào mừng đến với Tiếng Trung San San</h2>
          <p>Học tiếng Trung bài bản theo 3 giáo án riêng biệt <strong>HSK 1 · HSK 2 · HSK 3</strong> (mỗi giáo án 5 bài học đầy đủ Từ vựng, Hội thoại, Ngữ pháp, Luyện tập & Tập viết chữ Hán) kèm từ điển Hán–Việt & chiết tự.</p>
          <div class="btn-row">
            <button class="btn btn-primary btn-lg" id="heroStartHsk1">${HB(1)} Vào Giáo án HSK 1</button>
            <button class="btn btn-outline btn-lg" id="heroStartHsk2" style="background:rgba(255,255,255,0.12); color:#fff; border-color:rgba(255,255,255,0.3);">${HB(2)} Giáo án HSK 2</button>
            <button class="btn btn-outline btn-lg" id="heroStartHsk3" style="background:rgba(255,255,255,0.12); color:#fff; border-color:rgba(255,255,255,0.3);">${HB(3)} Giáo án HSK 3</button>
          </div>
        </div>
      </section>

      <!-- Thanh tra cứu Từ điển nhanh kiểu Hanzii + Lịch học T2->CN -->
      <div class="grid-2" style="margin-bottom:20px; align-items:stretch;">
        <div class="card" style="display:flex; flex-direction:column; justify-content:space-between; gap:10px;">
          <div>
            <h3 class="card-title title-with-ico" style="margin-bottom:8px;">${I("search", 17)} Tra từ điển Hán–Việt & Chiết tự nhanh</h3>
            <div class="hanzii-search-bar" style="padding:4px 6px 4px 14px;">
              <input type="text" id="dashQuickDictInput" placeholder="Nhập chữ Hán (学习), Pinyin, Hán–Việt..." autocomplete="off" />
              <button type="button" class="btn btn-primary btn-sm" id="dashQuickDictBtn">Tra từ</button>
            </div>
          </div>
          <div class="chip-row" style="margin:0;">
            ${["学习", "你好", "谢谢", "把", "比", "茶", "爱"]
              .map((w) => `<button type="button" class="chip" data-dash-dict="${w}" lang="zh-Hans">${w}</button>`)
              .join("")}
            <button type="button" class="chip" id="dashOpenCompareChip">Phân biệt từ ⇄</button>
          </div>
        </div>

        <div class="card">
          <div class="card-header" style="margin-bottom:4px;">
            <h3 class="card-title title-with-ico">${I("flame", 17)} Mỗi ngày một bước (Tuần này)</h3>
            <span class="badge badge-jade">Chuỗi ${stats.streak || 0} ngày</span>
          </div>
          <div class="week-streak-row">
            ${(() => {
              const studied = new Set(stats.studyDates || []);
              if (stats.lastStudyDate) studied.add(stats.lastStudyDate);
              const now = new Date();
              const dayOfWeek = now.getDay(); // 0=CN..6=T7
              const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
              const labels = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
              const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
              return labels
                .map((lbl, i) => {
                  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + mondayOffset + i);
                  const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
                  const isDone = studied.has(key);
                  const isToday = key === todayKey;
                  return `<div class="week-day-pill ${isDone ? "done" : ""} ${isToday ? "today" : ""}">
                    <span>${lbl}</span>
                    <span class="week-day-dot">${isDone ? "✓" : ""}</span>
                  </div>`;
                })
                .join("");
            })()}
          </div>
          ${window.HANYU_EXTRAS_VIEW ? window.HANYU_EXTRAS_VIEW.renderHeatmapHtml() : ""}
        </div>
      </div>

      <div class="grid-4" style="margin-bottom:20px;">
        <div class="kpi-card">
          <div class="kpi-label">Câu đã luyện tập</div>
          <div class="kpi-value">${stats.totalAnswered || 0}</div>
          <div class="kpi-sub">Độ chính xác: <strong style="color:var(--jade);">${acc}%</strong></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Từ vựng ghi nhớ (SRS)</div>
          <div class="kpi-value" style="color:var(--jade);">${masteredVocab}<span style="font-size:15px; color:var(--text-soft);">/${allVocab.length}</span></div>
          <div class="kpi-sub">Học qua Quiz & Flashcard</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Chữ Hán đã viết thạo</div>
          <div class="kpi-value" style="color:var(--accent);">${writingCount}<span style="font-size:15px; color:var(--text-soft);">/${window.HANYU_DATA.WRITING_CHARS.length}</span></div>
          <div class="kpi-sub">Luyện trên lưới 米字格</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Sổ lỗi sai cần ôn</div>
          <div class="kpi-value" style="color:${mistakes.length ? "var(--danger)" : "var(--jade)"};">${mistakes.length}</div>
          <div class="kpi-sub">${mistakes.length ? "Bấm bên dưới để xử lý ngay" : "Tuyệt vời! Chưa có lỗi tồn"}</div>
        </div>
      </div>

      <!-- 3 Giáo án HSK riêng biệt -->
      <div class="card" style="margin-bottom:20px;">
        <div class="card-header">
          <h3 class="card-title title-with-ico">${I("compass", 18)} 3 Giáo án học riêng biệt: HSK 1 · HSK 2 · HSK 3</h3>
          <button class="btn btn-soft btn-sm" id="dashGoFoundations">${I("music", 15)} Nhập môn & Pinyin</button>
        </div>
        <div class="grid-3">
          ${["HSK1", "HSK2", "HSK3"]
            .map((cid) => {
              const c = window.HANYU_SYLLABUS.COURSES[cid];
              const p = window.HANYU_SYLLABUS_VIEW.getCourseProgress(cid);
              return `
                <button class="dash-course-card" data-open-course="${cid.toLowerCase()}">
                  <div>
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                      <span class="title-with-ico">${HB(c.levelNum)} <strong style="font-size:13px;">Giáo án ${c.code}</strong></span>
                      <span style="font-size:12px; font-weight:700; color:var(--jade);">${p.done}/${p.total} bài</span>
                    </div>
                    <h3 style="margin:0 0 6px; font-size:16px; font-weight:800;">${esc(c.title.replace(/^Giáo án HSK \d+\s*—\s*/, ""))}</h3>
                    <p class="muted-text" style="margin:0; font-size:13px;">${esc(c.subtitle)}</p>
                  </div>
                  <div>
                    <div class="rank-progress-track" style="margin-bottom:8px;">
                      <div class="rank-progress-fill" style="width:${p.pct}%"></div>
                    </div>
                    <div style="font-size:12.5px; font-weight:700; color:var(--accent);">Mở giáo án ${c.code} (5 bài học) →</div>
                  </div>
                </button>`;
            })
            .join("")}
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:20px; align-items:start;">
        <!-- Sổ lỗi sai -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title title-with-ico">${I("bookmark", 17)} Sổ lỗi sai gần đây (${mistakes.length})</h3>
            ${mistakes.length ? `<button class="btn btn-primary btn-sm" id="dashReviewMistakes">Ôn ngay →</button>` : ""}
          </div>
          ${
            mistakes.length
              ? mistakes
                  .slice(0, 5)
                  .map(
                    (m) => `
                  <div class="vocab-row">
                    <div>
                      <div style="font-weight:700;">${esc(m.hanzi || m.answer)} <span class="badge badge-red">Sai ${m.wrongCount} lần</span></div>
                      <div class="muted-text" style="font-size:12.5px;">Đáp án: <strong>${esc(m.answer)}</strong> ${m.pinyin ? `(${py(m.pinyin)})` : ""}</div>
                    </div>
                    <button class="icon-btn" data-dash-speak="${esc(m.hanzi || m.answer)}" title="Nghe">${I("volume", 15)}</button>
                  </div>`
                  )
                  .join("")
              : `<div class="muted-text" style="padding:14px 0;">Chưa có lỗi sai nào được ghi nhận. Khi bạn làm sai bất kỳ câu nào, hệ thống sẽ tự gom về đây để bạn ôn lại!</div>`
          }
        </div>

        <!-- Lịch sử làm bài -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title title-with-ico">${I("barChart", 17)} Kết quả luyện tập gần đây</h3>
          </div>
          ${
            history.length
              ? history
                  .slice(0, 5)
                  .map((h) => {
                    const p = Math.round((h.score / Math.max(1, h.total)) * 100);
                    return `
                    <div class="vocab-row">
                      <div>
                        <div style="font-weight:700; font-size:13.5px;">${esc(h.title)}</div>
                        <div class="muted-text" style="font-size:12px;">${new Date(h.at).toLocaleString("vi-VN")}</div>
                      </div>
                      <span class="badge ${p >= 80 ? "badge-jade" : p >= 50 ? "badge-amber" : "badge-red"}">${h.score}/${h.total} (${p}%)</span>
                    </div>`;
                  })
                  .join("")
              : `<div class="muted-text" style="padding:14px 0;">Bạn chưa hoàn thành phiên luyện tập nào hôm nay. Hãy bắt đầu 1 lượt bài tập 5 phút nhé!</div>`
          }
        </div>
      </div>

      <!-- Tra cứu nhanh kho từ vựng -->
      <div class="card">
        <div class="card-header" style="flex-wrap:wrap;">
          <h3 class="card-title title-with-ico">${I("search", 17)} Kho từ vựng tích hợp (<span id="dictCountLabel">${filteredVocab.length}</span> từ)</h3>
          <div class="btn-row">
            <input type="text" id="dictSearchInput" class="input" style="width:230px; padding:7px 11px; font-size:13px;" placeholder="Tìm Hán tự, Pinyin hoặc nghĩa..." value="${esc(dictSearch)}" />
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
        <div id="dictListContainer" style="max-height:340px; overflow-y:auto;"></div>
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
                <div style="display:flex; align-items:center; gap:14px; flex-wrap:wrap;">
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
    container.querySelector("#dashGoFoundations").addEventListener("click", () => navigate("foundations"));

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

    const revM = container.querySelector("#dashReviewMistakes");
    if (revM) {
      revM.addEventListener("click", () =>
        navigate("practice", () => window.HANYU_PRACTICE.startSession("mistakes"))
      );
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

    const hv = window.HANYU_HANZII ? window.HANYU_HANZII.getHanViet(word.hanzi) : "";
    title.textContent = `${word.hanzi} · ${word.level || "Từ vựng"}`;
    body.innerHTML = `
      <div style="text-align:center; margin-bottom:14px;">
        <div lang="zh-Hans" style="font-family:var(--font-zh); font-size:58px; line-height:1.15; color:var(--accent);">${esc(word.hanzi)}</div>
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
      window.HANYU_STORE.save();
      refreshHeader();
      toast("Đã lưu cài đặt thành công!", "ok");
      if (currentView === "ai-studio") navigate("ai-studio");
    });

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
        return;
      }
      if (currentView === "practice") {
        window.HANYU_PRACTICE.handleKeydown(e);
      } else if (currentView === "flashcards") {
        window.HANYU_STUDY.handleFlashcardKeydown(e);
      }
    });
  }

  async function boot() {
    await window.HANYU_STORE.init();
    hydrateStaticIcons();
    bindGlobalEvents();
    refreshHeader();
    navigate("dashboard");
  }

  document.addEventListener("DOMContentLoaded", boot);

  return {
    navigate,
    refreshHeader,
    toast,
    openSettings
  };
})();

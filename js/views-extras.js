/* ==========================================================================
   Tiếng Trung San San — Tính năng Học tập Nâng cao (Du Chinese, HelloChinese,
   SuperChinese, Hack Chinese, Skritter & AllSet Learning Grammar Wiki)
   - Popover chạm từ tra ngay (Tap-to-Lookup) ngay trong đoạn đọc & hội thoại
   - Phòng Luyện Nói & Chấm Phát Âm bằng Micro (Shadowing)
   - Sổ tay Ngữ pháp, Lượng từ, Chữ gần giống & Lỗi hay mắc
   - Biểu đồ nhiệt học tập 28 ngày (Heatmap kiểu Hack Chinese)
   ========================================================================== */

window.HANYU_EXTRAS_VIEW = (function () {
  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const I = (name, size = 16) => window.HANYU_ICONS.icon(name, size);

  function pyHtml(py) {
    const enabled = window.HANYU_STORE.getState().settings.toneColors;
    return window.HANYU_DATA.colorizePinyinHtml(py, enabled);
  }

  /* ============ 1. TAP-TO-LOOKUP POPOVER (DU CHINESE / PLECO STYLE) ============ */
  let popEl = null;

  function ensurePopover() {
    if (popEl) return popEl;
    popEl = document.createElement("div");
    popEl.id = "tapLookupPopover";
    popEl.className = "tap-popover";
    popEl.style.display = "none";
    document.body.appendChild(popEl);
    document.addEventListener("click", (e) => {
      if (
        popEl.style.display !== "none" &&
        !popEl.contains(e.target) &&
        !e.target.closest(".tap-word")
      ) {
        popEl.style.display = "none";
      }
    });
    return popEl;
  }

  function showTapPopover(anchorEl, wordStr) {
    const pop = ensurePopover();
    const info = window.HANYU_EXTRAS.lookupToken(wordStr);
    window.HANYU_SPEECH.speak(info.hanzi);

    pop.innerHTML = `
      <div class="tap-pop-head">
        <div>
          <span class="tap-pop-zh" lang="zh-Hans">${esc(info.hanzi)}</span>
          ${info.level ? `<span class="badge badge-red">${esc(info.level)}</span>` : ""}
        </div>
        <button type="button" class="icon-btn" id="tapPopClose" style="width:26px; height:26px; border:none;">${I("x", 14)}</button>
      </div>
      <div class="tap-pop-meta">
        ${info.pinyin ? pyHtml(info.pinyin) : ""}
        ${info.hv ? `<span class="dict-hv-mini">[${esc(info.hv)}]</span>` : ""}
      </div>
      <div class="tap-pop-meaning">${esc(info.meaning || "Chạm Từ điển để tra sâu hơn")}</div>
      <div class="btn-row" style="gap:6px; margin-top:8px;">
        <button type="button" class="btn btn-primary btn-sm" id="tapPopSpeak" style="padding:4px 10px; font-size:12px;">${I("volume", 13)} Nghe</button>
        <button type="button" class="btn btn-outline btn-sm" id="tapPopDict" style="padding:4px 10px; font-size:12px;">${I("search", 13)} Chiết tự</button>
        <button type="button" class="btn btn-soft btn-sm" id="tapPopSave" style="padding:4px 10px; font-size:12px;">${I("bookmark", 13)} Lưu</button>
      </div>
    `;

    pop.style.display = "block";
    const rect = anchorEl.getBoundingClientRect();
    const pw = 268;
    const left = Math.max(12, Math.min(window.innerWidth - pw - 12, rect.left + rect.width / 2 - pw / 2));
    const top = rect.top > 180 ? rect.top - pop.offsetHeight - 8 : rect.bottom + 8;
    pop.style.left = `${left}px`;
    pop.style.top = `${Math.max(10, top)}px`;

    pop.querySelector("#tapPopClose").addEventListener("click", () => { pop.style.display = "none"; });
    pop.querySelector("#tapPopSpeak").addEventListener("click", () => window.HANYU_SPEECH.speak(info.hanzi));
    pop.querySelector("#tapPopDict").addEventListener("click", () => {
      pop.style.display = "none";
      window.HANYU_DICT.openSearch(info.hanzi, "hanzi");
      window.HANYU_UI.navigate("dictionary");
    });
    pop.querySelector("#tapPopSave").addEventListener("click", () => {
      const st = window.HANYU_STORE.getState();
      if (!st.customDecks || !st.customDecks.length) {
        st.customDecks = [{ id: "deck_saved_" + Date.now(), name: "Sổ từ đã lưu", level: "CUSTOM", description: "", createdAt: Date.now(), words: [] }];
      }
      const d = st.customDecks[0];
      if (!d.words.some((w) => w.hanzi === info.hanzi)) {
        d.words.unshift({
          id: "tap_" + Date.now(),
          level: info.level || "CUSTOM",
          topic: "Đọc hiểu",
          hanzi: info.hanzi,
          pinyin: info.pinyin || "",
          meaning: info.meaning || "",
          pos: "Từ vựng",
          example: "",
          exPinyin: "",
          exVi: "",
          tip: ""
        });
        window.HANYU_STORE.save();
        window.HANYU_UI.toast(`Đã lưu “${info.hanzi}” vào “${d.name}”!`, "ok");
      } else {
        window.HANYU_UI.toast(`“${info.hanzi}” đã có trong “${d.name}”.`, "info");
      }
    });
  }

  function attachTapLookup(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll("[data-tap-word]").forEach((span) => {
      span.addEventListener("click", (e) => {
        e.stopPropagation();
        showTapPopover(span, span.dataset.tapWord);
      });
    });
  }

  /* ============ 2. PHÒNG LUYỆN NÓI & CHẤM PHÁT ÂM (MICRO) ============ */
  let spLevel = "ALL";
  let spIdx = 0;
  let spListening = false;
  let spResult = null; // { transcript, score, charDiffHtml }
  let spRecObj = null;

  function scorePronunciation(target, spoken) {
    const clean = (s) => String(s || "").replace(/[.,!?，。！？、\s]/g, "");
    const t = Array.from(clean(target));
    const s = Array.from(clean(spoken));
    if (!t.length) return { score: 0, html: "" };
    const sSet = new Set(s);
    let matched = 0;
    const html = t
      .map((ch, i) => {
        const exact = s[i] === ch;
        const near = !exact && sSet.has(ch);
        if (exact || near) matched += exact ? 1 : 0.75;
        const cls = exact ? "sp-ok" : near ? "sp-near" : "sp-miss";
        return `<span class="${cls}" lang="zh-Hans">${esc(ch)}</span>`;
      })
      .join("");
    const score = Math.min(100, Math.round((matched / t.length) * 100));
    return { score, html };
  }

  function renderSpeaking(container) {
    const all = window.HANYU_EXTRAS.SPEAKING_PHRASES;
    const pool = spLevel === "ALL" ? all : all.filter((p) => p.level === spLevel);
    if (spIdx >= pool.length) spIdx = 0;
    const phrase = pool[spIdx] || all[0];
    const hasSR = !!(window.SpeechRecognition || window.webkitSpeechRecognition);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="title-with-ico">${I("mic", 24)} Phòng Luyện Nói & Chấm Phát Âm (Shadowing)</h2>
          <p>Nghe giọng mẫu → bấm micro đọc theo → máy tự nhận diện chữ Hán & chấm điểm phát âm từng âm tiết.</p>
        </div>
        <span class="badge badge-indigo">Câu ${spIdx + 1} / ${pool.length}</span>
      </div>

      <div class="chip-row">
        ${["ALL", "HSK1", "HSK2", "HSK3"]
          .map((lv) => `<button class="chip ${spLevel === lv ? "active" : ""}" data-splvl="${lv}">${lv === "ALL" ? "Tất cả (15 câu)" : lv}</button>`)
          .join("")}
      </div>

      <div class="quiz-shell">
        <div class="question-card" style="text-align:center;">
          <span class="badge badge-red" style="margin-bottom:8px;">${esc(phrase.level)} · Luyện nói Shadowing</span>
          <div class="hanzi-big" style="font-size:36px; line-height:1.4;" lang="zh-Hans">
            ${spResult ? spResult.html : window.HANYU_EXTRAS.renderInteractiveSentenceHtml(phrase.zh)}
          </div>
          <div style="font-size:17px; margin:6px 0;">${pyHtml(phrase.py)}</div>
          <div class="muted-text" style="font-size:14.5px; margin-bottom:18px;">“${esc(phrase.vi)}”</div>

          <div class="btn-row" style="justify-content:center; margin-bottom:18px;">
            <button class="btn btn-outline" id="btnSpListen">${I("volume", 16)} Nghe mẫu (1.0×)</button>
            <button class="btn btn-soft" id="btnSpListenSlow">${I("gauge", 16)} Nghe chậm (0.65×)</button>
          </div>

          <div style="padding:18px; border-radius:16px; background:var(--bg); border:1px solid var(--border); margin-bottom:16px;">
            <button class="btn ${spListening ? "btn-danger-soft" : "btn-primary"} btn-lg" id="btnSpMic" ${hasSR ? "" : "disabled"} style="border-radius:999px; padding:14px 28px;">
              ${I("mic", 18)} ${spListening ? "Đang lắng nghe... Bấm để dừng" : "Bấm đọc theo Micro"}
            </button>
            ${!hasSR ? `<div class="muted-text" style="margin-top:8px; font-size:12.5px;">Trình duyệt này chưa hỗ trợ Micro (hãy mở bằng Chrome / Edge / Safari mới nhất).</div>` : ""}

            ${
              spResult
                ? `<div style="margin-top:16px;">
                    <div style="font-size:34px; font-weight:800; color:${spResult.score >= 80 ? "var(--jade)" : spResult.score >= 55 ? "var(--amber)" : "var(--danger)"};">${spResult.score}%</div>
                    <div class="muted-text" style="font-size:13px;">
                      Máy nghe được: <strong lang="zh-Hans">${esc(spResult.transcript || "(trống)")}</strong>
                    </div>
                    <div style="font-size:13px; margin-top:6px; font-weight:600; color:${spResult.score >= 80 ? "var(--jade)" : "var(--accent)"};">
                      ${spResult.score >= 85 ? "Phát âm rất chuẩn! (+15 XP)" : spResult.score >= 60 ? "Khá tốt! Hãy thử đọc lại rõ các chữ màu đỏ nhé (+8 XP)." : "Thử nghe chậm 0.65× rồi đọc lại chậm từng chữ nhé!"}
                    </div>
                  </div>`
                : `<div class="muted-text" style="margin-top:10px; font-size:12.5px;">Mẹo: Chạm vào bất kỳ từ nào trong câu phía trên để tra nhanh nghĩa & âm Hán–Việt.</div>`
            }
          </div>

          <div class="btn-row" style="justify-content:space-between;">
            <button class="btn btn-outline btn-sm" id="btnSpPrev">← Câu trước</button>
            <button class="btn btn-primary btn-sm" id="btnSpNext">Câu tiếp theo →</button>
          </div>
        </div>
      </div>
    `;

    attachTapLookup(container);

    container.querySelectorAll("[data-splvl]").forEach((btn) => {
      btn.addEventListener("click", () => {
        spLevel = btn.dataset.splvl;
        spIdx = 0;
        spResult = null;
        renderSpeaking(container);
      });
    });

    container.querySelector("#btnSpListen").addEventListener("click", () => window.HANYU_SPEECH.speak(phrase.zh));
    container.querySelector("#btnSpListenSlow").addEventListener("click", () => window.HANYU_SPEECH.speak(phrase.zh, { slow: true }));
    container.querySelector("#btnSpPrev").addEventListener("click", () => {
      spIdx = (spIdx - 1 + pool.length) % pool.length;
      spResult = null;
      renderSpeaking(container);
    });
    container.querySelector("#btnSpNext").addEventListener("click", () => {
      spIdx = (spIdx + 1) % pool.length;
      spResult = null;
      renderSpeaking(container);
    });

    const micBtn = container.querySelector("#btnSpMic");
    if (micBtn && hasSR) {
      micBtn.addEventListener("click", () => {
        if (spListening && spRecObj) {
          try { spRecObj.stop(); } catch (e) {}
          spListening = false;
          renderSpeaking(container);
          return;
        }
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        spRecObj = new SR();
        spRecObj.lang = "zh-CN";
        spRecObj.interimResults = false;
        spRecObj.maxAlternatives = 1;
        spListening = true;
        spResult = null;
        renderSpeaking(container);

        spRecObj.onresult = (ev) => {
          const transcript = (ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : "").trim();
          const scored = scorePronunciation(phrase.zh, transcript);
          spResult = { transcript, score: scored.score, html: scored.html };
          spListening = false;
          if (scored.score >= 60) {
            window.HANYU_SPEECH.playSfx(scored.score >= 85 ? "complete" : "correct");
            window.HANYU_STORE.recordAnswer({ isCorrect: true, xpGain: scored.score >= 85 ? 15 : 8 });
            window.HANYU_UI.refreshHeader();
            if (window.HANYU_FX) {
              if (scored.score >= 85) window.HANYU_FX.confetti("normal");
              else window.HANYU_FX.burst(container.querySelector(".question-card"), 18);
              window.HANYU_FX.floatXp(scored.score >= 85 ? 15 : 8);
            }
          } else {
            window.HANYU_SPEECH.playSfx("wrong");
            if (window.HANYU_FX) window.HANYU_FX.shake(container.querySelector(".question-card"));
          }
          renderSpeaking(container);
        };
        spRecObj.onerror = () => {
          spListening = false;
          window.HANYU_UI.toast("Không nghe rõ giọng nói (kiểm tra quyền Micro). Hãy thử lại nhé!", "warn");
          renderSpeaking(container);
        };
        spRecObj.onend = () => {
          if (spListening) {
            spListening = false;
            renderSpeaking(container);
          }
        };
        spRecObj.start();
      });
    }
  }

  /* ============ 3. SỔ TAY NGỮ PHÁP, LƯỢNG TỪ & CHỮ GẦN GIỐNG (ALLSET WIKI) ============ */
  function renderWikiHtml(filterLvl) {
    const lv = filterLvl || "ALL";
    const mws = window.HANYU_EXTRAS.MEASURE_WORDS.filter((m) => lv === "ALL" || m.level === lv);
    const sims = window.HANYU_EXTRAS.SIMILAR_HANZI.filter((s) => lv === "ALL" || s.level === lv);
    const pits = window.HANYU_EXTRAS.GRAMMAR_PITFALLS.filter((p) => lv === "ALL" || p.level === lv);

    return `
      <div class="card" style="margin-bottom:16px;">
        <div class="card-header" style="flex-wrap:wrap;">
          <div>
            <h3 class="card-title">Sổ tay Lượng từ cốt lõi (${mws.length} lượng từ)</h3>
            <p class="muted-text" style="margin:2px 0 0; font-size:12.5px;">Công thức: <strong>Số từ / 这 / 那 + Lượng từ + Danh từ</strong></p>
          </div>
          <button class="btn btn-primary btn-sm" id="btnWikiMwQuiz">Luyện trắc nghiệm Lượng từ →</button>
        </div>
        <div class="grid-3">
          ${mws
            .map(
              (m) => `
              <div class="kpi-card" style="cursor:pointer;" data-dict-speak="${esc(m.example)}">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-family:var(--font-zh); font-size:30px; font-weight:700; color:var(--accent);" lang="zh-Hans">${esc(m.mw)}</span>
                  <span class="badge">${esc(m.level)}</span>
                </div>
                <div style="margin:2px 0 4px;">${pyHtml(m.pinyin)} <span class="dict-hv-mini">[${esc(m.hv)}]</span></div>
                <div style="font-size:12.5px; color:var(--text-muted); margin-bottom:6px;">${esc(m.usage)}</div>
                <div style="font-size:13.5px; font-weight:700;" lang="zh-Hans">${esc(m.example)} <span class="muted-text" style="font-weight:500;">(${esc(m.exVi)})</span></div>
              </div>`
            )
            .join("")}
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="card-header" style="flex-wrap:wrap;">
          <div>
            <h3 class="card-title">Chữ Hán gần giống dễ nhầm (${sims.length} nhóm)</h3>
            <p class="muted-text" style="margin:2px 0 0; font-size:12.5px;">So sánh trực quan từng nét khác biệt để không đọc nhầm trong đề thi HSK.</p>
          </div>
          <button class="btn btn-indigo btn-sm" id="btnWikiSimQuiz">Luyện phân biệt chữ →</button>
        </div>
        <div class="grid-2">
          ${sims
            .map(
              (s) => `
              <div class="kpi-card">
                <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap; margin-bottom:6px;">
                  ${s.chars
                    .map(
                      (c) => `<span class="badge" style="font-size:14px; padding:4px 10px; background:var(--accent-soft); color:var(--accent);" lang="zh-Hans">${esc(c.char)} <small style="color:var(--text);">${esc(c.meaning)}</small></span>`
                    )
                    .join("")}
                </div>
                <div style="font-size:12.5px; margin-bottom:6px;">
                  ${s.chars.map((c) => `<div><strong lang="zh-Hans">${esc(c.char)}</strong> (${pyHtml(c.pinyin)} · ${esc(c.hv)}): ${esc(c.diff)}</div>`).join("")}
                </div>
                <div style="font-size:12px; color:var(--indigo);">${I("bulb", 13)} ${esc(s.tip)}</div>
              </div>`
            )
            .join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Lỗi ngữ pháp người Việt hay mắc nhất (${pits.length} lỗi)</h3>
        </div>
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${pits
            .map(
              (p) => `
              <div class="kpi-card">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                  <strong>${esc(p.title)}</strong>
                  <span class="badge badge-amber">${esc(p.level)}</span>
                </div>
                <div style="font-size:14px; margin-bottom:2px;"><span style="color:var(--danger); font-weight:700;">✗ Sai:</span> <span lang="zh-Hans" style="text-decoration:line-through; opacity:0.85;">${esc(p.wrong)}</span></div>
                <div style="font-size:14px; margin-bottom:4px;"><span style="color:var(--jade); font-weight:700;">✓ Đúng:</span> <strong lang="zh-Hans">${esc(p.right)}</strong></div>
                <div class="muted-text" style="font-size:12.5px;">${esc(p.explain)}</div>
              </div>`
            )
            .join("")}
        </div>
      </div>
    `;
  }

  /* ============ 4. BIỂU ĐỒ NHIỆT 28 NGÀY (HACK CHINESE STYLE) ============ */
  function renderHeatmapHtml() {
    const st = window.HANYU_STORE.getState();
    const dates = new Set(st.stats.studyDates || []);
    if (st.stats.lastStudyDate) dates.add(st.stats.lastStudyDate);
    const now = new Date();
    const cells = [];
    for (let i = 27; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      const active = dates.has(key);
      const isToday = i === 0;
      const lvl = active ? (isToday && st.stats.todayCount >= 10 ? 3 : 2) : 0;
      cells.push(`<span class="hm-cell hm-${lvl} ${isToday ? "hm-today" : ""}" title="${d.toLocaleDateString("vi-VN")}${active ? " — Có học" : ""}"></span>`);
    }
    return `
      <div class="hm-grid">${cells.join("")}</div>
      <div class="muted-text" style="font-size:11.5px; margin-top:6px;">28 ngày gần nhất · Ô đậm là ngày bạn có luyện tập</div>
    `;
  }

  return {
    attachTapLookup,
    renderSpeaking,
    renderWikiHtml,
    renderHeatmapHtml
  };
})();

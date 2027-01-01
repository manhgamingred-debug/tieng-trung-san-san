/* ==========================================================================
   Tiếng Trung San San — Kho Từ Vựng Minh Họa & Ví dụ Thực tế (HSK 0–3)
   Hiển thị 235+ từ kèm hình ảnh minh họa SVG sắc nét, âm Hán–Việt, câu ví dụ,
   lọc theo cấp độ / chủ đề và luyện ngay Trắc nghiệm / Nghe / Flashcard.
   ========================================================================== */

window.HANYU_VOCAB_VIEW = (function () {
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

  function stripToneMarks(s) {
    return String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase();
  }

  function highlightTerm(text, term) {
    const safe = esc(text);
    if (!term || !/[\u4e00-\u9fff]/.test(term)) return safe;
    const escTerm = esc(term).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp(escTerm, "g"), `<span class="dict-kw-hl">${esc(term)}</span>`);
  }

  let levelFilter = "ALL"; // ALL | HSK0 | HSK1 | HSK2 | HSK3 | CUSTOM
  let topicFilter = "ALL";
  let searchQuery = "";
  let viewMode = "grid"; // grid | list
  let showExamples = true;
  let visibleLimit = 24;

  function setFilter(level, topic) {
    if (level !== undefined) levelFilter = level;
    if (topic !== undefined) topicFilter = topic;
    visibleLimit = 24;
  }

  function saveWordQuick(word) {
    const st = window.HANYU_STORE.getState();
    if (!st.customDecks || !st.customDecks.length) {
      st.customDecks = [{
        id: "deck_saved_" + Date.now(),
        name: "Sổ từ đã lưu",
        level: "CUSTOM",
        description: "Các từ bạn lưu khi học",
        createdAt: Date.now(),
        words: []
      }];
    }
    const target = st.customDecks[0];
    if (target.words.some((w) => w.hanzi === word.hanzi)) {
      window.HANYU_UI.toast(`Từ “${word.hanzi}” đã có trong “${target.name}”.`, "info");
      return;
    }
    target.words.unshift(Object.assign({}, word, { id: "saved_" + Date.now() }));
    window.HANYU_STORE.save();
    window.HANYU_SPEECH.playSfx("correct");
    window.HANYU_UI.toast(`Đã lưu “${word.hanzi}” vào “${target.name}”!`, "ok");
  }

  function getFilteredWords() {
    const all = window.HANYU_STORE.getAllVocab();
    const byLevel = levelFilter === "ALL" ? all : all.filter((w) => (w.level || "CUSTOM") === levelFilter);
    const byTopic = topicFilter === "ALL" ? byLevel : byLevel.filter((w) => (w.topic || "Khác") === topicFilter);

    const q = searchQuery.trim();
    if (!q) return { all, byLevel, items: byTopic };

    const low = q.toLowerCase();
    const norm = stripToneMarks(q);
    const items = byTopic.filter((w) => {
      const hv = w.hv || (window.HANYU_HANZII ? window.HANYU_HANZII.getHanViet(w.hanzi) : "");
      return (
        w.hanzi.includes(q) ||
        (w.pinyin || "").toLowerCase().includes(low) ||
        stripToneMarks(w.pinyin).includes(norm) ||
        (w.meaning || "").toLowerCase().includes(low) ||
        stripToneMarks(w.meaning).includes(norm) ||
        (hv && stripToneMarks(hv).includes(norm)) ||
        (w.example || "").includes(q)
      );
    });
    return { all, byLevel, items };
  }

  function renderCardHtml(w) {
    const hv = w.hv || (window.HANYU_HANZII ? window.HANYU_HANZII.getHanViet(w.hanzi) : "");
    const firstHan = (w.hanzi.match(/[\u4e00-\u9fff]/) || [""])[0];
    const illustHtml = window.HANYU_ILLUST ? window.HANYU_ILLUST.renderSvg(w, "illust-card-banner") : "";

    if (viewMode === "list") {
      return `
        <article class="vocab-list-item">
          <button type="button" class="vocab-list-thumb" data-vc-speak="${esc(w.hanzi)}" title="Bấm để nghe phát âm">
            ${window.HANYU_ILLUST ? window.HANYU_ILLUST.renderSvg(w, "illust-thumb") : ""}
          </button>
          <div style="flex:1; min-width:0;">
            <div style="display:flex; flex-wrap:wrap; align-items:baseline; gap:8px;">
              <span class="vocab-card-hanzi" style="font-size:24px;" lang="zh-Hans">${esc(w.hanzi)}</span>
              <span style="font-size:15px;">${pyHtml(w.pinyin)}</span>
              ${hv ? `<span class="dict-hv-mini">[${esc(hv)}]</span>` : ""}
              <span class="badge badge-red">${esc(w.level || "HSK")}</span>
              ${w.topic ? `<span class="badge">${esc(w.topic)}</span>` : ""}
            </div>
            <div style="font-size:15.5px; font-weight:800; margin:2px 0 4px;">${esc(w.meaning)}</div>
            ${
              showExamples && w.example
                ? `<div class="vocab-list-ex" data-vc-speak="${esc(w.example)}" title="Bấm để nghe ví dụ">
                    <span class="zh-ex" lang="zh-Hans">${highlightTerm(w.example, w.hanzi)}</span>
                    <span class="muted-text"> — ${esc(w.exVi || "")}</span>
                  </div>`
                : ""
            }
          </div>
          <div class="btn-row" style="gap:6px; flex-shrink:0;">
            <button type="button" class="icon-btn" data-vc-speak="${esc(w.hanzi)}" title="Nghe từ">${I("volume", 15)}</button>
            <button type="button" class="icon-btn" data-vc-dict="${esc(w.hanzi)}" title="Chiết tự & Từ điển">${I("search", 15)}</button>
            ${firstHan ? `<button type="button" class="icon-btn" data-vc-write="${esc(w.id)}" title="Tập viết">${I("pen", 15)}</button>` : ""}
            <button type="button" class="icon-btn" data-vc-save="${esc(w.id)}" title="Lưu vào sổ từ">${I("bookmark", 15)}</button>
          </div>
        </article>`;
    }

    return `
      <article class="vocab-visual-card">
        <div class="vocab-card-media" data-vc-speak="${esc(w.hanzi)}" title="Bấm vào hình để nghe phát âm">
          ${illustHtml}
          <span class="vocab-media-lvl badge ${w.level === "HSK1" ? "badge-jade" : w.level === "HSK2" ? "badge-indigo" : w.level === "HSK3" ? "badge-amber" : "badge-red"}">${esc(w.level === "HSK0" ? "Nhập môn" : (w.level || "HSK"))}</span>
          ${w.pos ? `<span class="vocab-media-pos">${esc(w.pos)}</span>` : ""}
          <button type="button" class="vocab-media-audio" data-vc-speak="${esc(w.hanzi)}" aria-label="Phát âm">${I("volume", 14)}</button>
        </div>

        <div class="vocab-card-body">
          <div class="vocab-card-head">
            <div class="vocab-card-hanzi" lang="zh-Hans">${esc(w.hanzi)}</div>
            <div class="vocab-card-py-line">
              <span>${pyHtml(w.pinyin)}</span>
              ${hv ? `<span class="dict-hv-mini">[${esc(hv)}]</span>` : ""}
            </div>
            <div class="vocab-card-meaning">${esc(w.meaning)}</div>
          </div>

          ${
            showExamples && w.example
              ? `<div class="vocab-card-example" data-vc-speak="${esc(w.example)}" title="Bấm để nghe câu ví dụ">
                  <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:6px;">
                    <div class="vc-ex-zh" lang="zh-Hans">${highlightTerm(w.example, w.hanzi)}</div>
                    <span class="vc-ex-ico">${I("volume", 13)}</span>
                  </div>
                  ${w.exPinyin ? `<div class="vc-ex-py">${pyHtml(w.exPinyin)}</div>` : ""}
                  ${w.exVi ? `<div class="vc-ex-vi">${esc(w.exVi)}</div>` : ""}
                </div>`
              : ""
          }

          ${w.tip ? `<div class="vocab-card-tip">${I("bulb", 13)} <span>${esc(w.tip)}</span></div>` : ""}

          <div class="vocab-card-actions">
            <button type="button" class="btn btn-soft btn-sm" data-vc-speak="${esc(w.hanzi)}">${I("volume", 13)} Nghe</button>
            <button type="button" class="btn btn-soft btn-sm" data-vc-dict="${esc(w.hanzi)}">${I("search", 13)} Chiết tự</button>
            ${firstHan ? `<button type="button" class="btn btn-soft btn-sm" data-vc-write="${esc(w.id)}">${I("pen", 13)} Viết</button>` : ""}
            <button type="button" class="icon-btn" style="width:30px; height:30px; margin-left:auto;" data-vc-save="${esc(w.id)}" title="Lưu vào sổ từ">${I("bookmark", 14)}</button>
          </div>
        </div>
      </article>`;
  }

  function render(container) {
    const { all, byLevel, items } = getFilteredWords();

    // Đếm số từ từng cấp độ
    const counts = { ALL: all.length, HSK0: 0, HSK1: 0, HSK2: 0, HSK3: 0, CUSTOM: 0 };
    all.forEach((w) => {
      const k = counts[w.level] !== undefined ? w.level : "CUSTOM";
      counts[k] += 1;
    });

    // Danh sách chủ đề trong cấp độ hiện tại
    const topicCounts = {};
    byLevel.forEach((w) => {
      const tp = w.topic || "Khác";
      topicCounts[tp] = (topicCounts[tp] || 0) + 1;
    });
    const topicList = Object.keys(topicCounts);
    if (topicFilter !== "ALL" && !topicCounts[topicFilter]) {
      topicFilter = "ALL";
    }

    const shown = items.slice(0, visibleLimit);
    const remaining = Math.max(0, items.length - shown.length);

    const levelTabs = [
      { id: "ALL", label: `Tất cả (${counts.ALL})` },
      { id: "HSK1", label: `HSK 1 (${counts.HSK1})` },
      { id: "HSK2", label: `HSK 2 (${counts.HSK2})` },
      { id: "HSK3", label: `HSK 3 (${counts.HSK3})` },
      { id: "HSK0", label: `Nhập môn (${counts.HSK0})` }
    ];
    if (counts.CUSTOM > 0) levelTabs.push({ id: "CUSTOM", label: `Bộ đề riêng (${counts.CUSTOM})` });

    const currentLabel =
      (levelFilter === "ALL" ? "HSK 0–3" : levelFilter === "HSK0" ? "Nhập môn" : levelFilter) +
      (topicFilter !== "ALL" ? ` · ${topicFilter}` : "");

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="title-with-ico">${I("bookOpen", 24)} Kho Từ Vựng Minh Họa (${all.length} từ)</h2>
          <p>Học từ vựng trực quan bằng ảnh thật sinh động, đồ họa nổi khối sắc nét, âm Hán–Việt, câu ví dụ thực tế và phát âm chuẩn HSK 1 · HSK 2 · HSK 3.</p>
        </div>
        <div class="btn-row">
          <button class="btn btn-primary btn-sm" id="btnVocabQuizFiltered" ${items.length < 2 ? "disabled" : ""}>${I("clipboard", 15)} Trắc nghiệm (${items.length} từ)</button>
          <button class="btn btn-outline btn-sm" id="btnVocabListenFiltered" ${items.length < 2 ? "disabled" : ""}>${I("headphones", 15)} Luyện nghe</button>
          <button class="btn btn-jade btn-sm" id="btnVocabFcFiltered" ${items.length < 1 ? "disabled" : ""}>${I("layers", 15)} Flashcard bộ này</button>
        </div>
      </div>

      <!-- Bộ lọc cấp độ, tìm kiếm & chủ đề -->
      <div class="card" style="margin-bottom:18px;">
        <div class="vocab-toolbar">
          <div class="hanzii-search-bar" style="flex:1; min-width:220px; padding:4px 4px 4px 12px;">
            <span style="color:var(--text-soft); display:inline-grid; place-items:center;">${I("search", 16)}</span>
            <input type="text" id="vocabSearchInput" value="${esc(searchQuery)}" placeholder="Tìm chữ Hán (苹果), Pinyin (pingguo), Hán–Việt hoặc nghĩa..." autocomplete="off" />
            ${searchQuery ? `<button type="button" class="icon-btn" id="btnVocabClearSearch" style="width:28px; height:28px; border:none; background:transparent;">${I("x", 15)}</button>` : ""}
          </div>
          <div class="btn-row" style="gap:6px;">
            <button type="button" class="btn ${showExamples ? "btn-primary" : "btn-soft"} btn-sm" id="btnToggleEx">${showExamples ? "Đang hiện ví dụ" : "Hiện ví dụ"}</button>
            <button type="button" class="btn ${viewMode === "grid" ? "btn-primary" : "btn-soft"} btn-sm" id="btnModeGrid">Thẻ ảnh</button>
            <button type="button" class="btn ${viewMode === "list" ? "btn-primary" : "btn-soft"} btn-sm" id="btnModeList">Danh sách</button>
          </div>
        </div>

        <div class="chip-row" style="margin:12px 0 8px;">
          ${levelTabs
            .map(
              (t) => `<button type="button" class="chip ${levelFilter === t.id ? "active" : ""}" data-vlvl="${esc(t.id)}">${esc(t.label)}</button>`
            )
            .join("")}
        </div>

        <div class="chip-row" style="margin:0;">
          <button type="button" class="chip ${topicFilter === "ALL" ? "active" : ""}" data-vtopic="ALL">Tất cả chủ đề (${byLevel.length})</button>
          ${topicList
            .map(
              (tp) => `<button type="button" class="chip ${topicFilter === tp ? "active" : ""}" data-vtopic="${esc(tp)}">${esc(tp)} (${topicCounts[tp]})</button>`
            )
            .join("")}
        </div>
      </div>

      <!-- Thống kê đang hiển thị -->
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
        <div class="muted-text" style="font-size:13px;">
          Đang hiển thị <strong>${shown.length} / ${items.length}</strong> từ (${esc(currentLabel)}) — bấm vào <strong>hình minh họa</strong> hoặc <strong>câu ví dụ</strong> để nghe phát âm.
        </div>
      </div>

      ${
        shown.length
          ? `<div class="${viewMode === "grid" ? "vocab-card-grid" : "vocab-list-stack"}">
              ${shown.map(renderCardHtml).join("")}
            </div>`
          : `<div class="card empty-state">
              <h3>Không tìm thấy từ vựng phù hợp</h3>
              <p>Hãy thử xóa bộ lọc hoặc nhập từ khóa khác (vd: 苹果, 茶, 猫, 学习...).</p>
              <button class="btn btn-primary btn-sm" id="btnResetVocabFilters">Xem lại toàn bộ từ vựng</button>
            </div>`
      }

      ${
        remaining > 0
          ? `<div class="btn-row" style="justify-content:center; margin-top:20px;">
              <button class="btn btn-primary" id="btnVocabLoadMore">Xem thêm (+24 từ · còn ${remaining} từ)</button>
              <button class="btn btn-outline" id="btnVocabShowAll">Hiển thị tất cả (${items.length} từ)</button>
            </div>`
          : ""
      }
    `;

    // Bind events
    const inp = container.querySelector("#vocabSearchInput");
    if (inp) {
      inp.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        visibleLimit = 24;
        render(container);
        const nextInp = container.querySelector("#vocabSearchInput");
        if (nextInp) {
          nextInp.focus();
          nextInp.setSelectionRange(nextInp.value.length, nextInp.value.length);
        }
      });
    }

    const clr = container.querySelector("#btnVocabClearSearch");
    if (clr) {
      clr.addEventListener("click", () => {
        searchQuery = "";
        visibleLimit = 24;
        render(container);
      });
    }

    container.querySelector("#btnToggleEx").addEventListener("click", () => {
      showExamples = !showExamples;
      render(container);
    });
    container.querySelector("#btnModeGrid").addEventListener("click", () => {
      viewMode = "grid";
      render(container);
    });
    container.querySelector("#btnModeList").addEventListener("click", () => {
      viewMode = "list";
      render(container);
    });

    container.querySelectorAll("[data-vlvl]").forEach((btn) => {
      btn.addEventListener("click", () => {
        levelFilter = btn.dataset.vlvl;
        topicFilter = "ALL";
        visibleLimit = 24;
        render(container);
      });
    });

    container.querySelectorAll("[data-vtopic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        topicFilter = btn.dataset.vtopic;
        visibleLimit = 24;
        render(container);
      });
    });

    const resetBtn = container.querySelector("#btnResetVocabFilters");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        levelFilter = "ALL";
        topicFilter = "ALL";
        searchQuery = "";
        visibleLimit = 24;
        render(container);
      });
    }

    const loadMoreBtn = container.querySelector("#btnVocabLoadMore");
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", () => {
        visibleLimit += 24;
        render(container);
      });
    }
    const showAllBtn = container.querySelector("#btnVocabShowAll");
    if (showAllBtn) {
      showAllBtn.addEventListener("click", () => {
        visibleLimit = items.length;
        render(container);
      });
    }

    // Luyện tập ngay bộ đang lọc
    const btnQuiz = container.querySelector("#btnVocabQuizFiltered");
    if (btnQuiz) {
      btnQuiz.addEventListener("click", () => {
        window.HANYU_UI.navigate("practice", () =>
          window.HANYU_PRACTICE.startCustomWordsSession("vocab", items, `Trắc nghiệm · ${currentLabel}`, "vocab")
        );
      });
    }
    const btnListen = container.querySelector("#btnVocabListenFiltered");
    if (btnListen) {
      btnListen.addEventListener("click", () => {
        window.HANYU_UI.navigate("practice", () =>
          window.HANYU_PRACTICE.startCustomWordsSession("listen", items, `Luyện nghe · ${currentLabel}`, "vocab")
        );
      });
    }
    const btnFc = container.querySelector("#btnVocabFcFiltered");
    if (btnFc) {
      btnFc.addEventListener("click", () => {
        window.HANYU_STUDY.openCustomWordsInFlashcards(items.slice(0, 35), currentLabel);
        window.HANYU_UI.navigate("flashcards");
      });
    }

    // Card interactions
    container.querySelectorAll("[data-vc-speak]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        window.HANYU_SPEECH.speak(el.dataset.vcSpeak);
      });
    });

    container.querySelectorAll("[data-vc-dict]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        window.HANYU_DICT.openSearch(btn.dataset.vcDict, "word");
        window.HANYU_UI.navigate("dictionary");
      });
    });

    container.querySelectorAll("[data-vc-write]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const w = all.find((x) => x.id === btn.dataset.vcWrite);
        if (!w) return;
        const firstHan = (w.hanzi.match(/[\u4e00-\u9fff]/) || [""])[0];
        if (!firstHan) return;
        const existing = window.HANYU_DATA.WRITING_CHARS.find((c) => c.char === firstHan) || {
          char: firstHan,
          pinyin: w.pinyin,
          level: w.level || "HSK1",
          meaning: w.meaning,
          strokes: 0,
          radical: "",
          order: w.tip || ""
        };
        window.HANYU_STUDY.selectWriteChar(existing);
        window.HANYU_UI.navigate("writing");
      });
    });

    container.querySelectorAll("[data-vc-save]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const w = all.find((x) => x.id === btn.dataset.vcSave);
        if (w) {
          saveWordQuick(w);
          if (window.HANYU_FX) window.HANYU_FX.burst(btn, 14);
        }
      });
    });
  }

  return { render, setFilter };
})();

/* ==========================================================================
   Tiếng Trung San San — Từ điển Hán–Việt, Chiết tự & Phân biệt từ (Chuẩn Hanzii)
   Bao gồm: Thanh tra cứu đa năng (Hán/Pinyin/Việt/Hán-Việt/Bộ thủ/Giọng nói),
   Tab Từ vựng, Tab Hán tự & Chiết tự (HanziWriter bút thuận), Tab Ví dụ (Ẩn Pinyin/Nghĩa),
   và Tab Phân biệt từ & Ngữ pháp.
   ========================================================================== */

window.HANYU_DICT = (function () {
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

  // Trạng thái từ điển
  let query = "学习";
  let activeTab = "word"; // word | hanzi | examples | compare | wiki
  let wikiLevel = "ALL";
  let activeCharIdx = 0;
  let showRadicalPicker = false;
  let activeRadicalFilter = "";
  let hideExamplePy = false;
  let hideExampleVi = false;
  let aiLookupText = "";
  let aiLookupLoading = false;
  let dictHwWriter = null;

  const HOT_WORDS = ["学习", "你好", "谢谢", "把", "比", "喜欢", "朋友", "茶", "休", "爱", "决定", "习惯"];

  function searchVocab(q, radicalFilter) {
    const all = window.HANYU_STORE.getAllVocab();
    if (radicalFilter) {
      return all.filter((w) => {
        if (w.hanzi.includes(radicalFilter)) return true;
        return Array.from(w.hanzi).some((ch) => {
          const det = window.HANYU_HANZII.CHAR_DETAILS[ch];
          const wc = window.HANYU_DATA.WRITING_CHARS.find((c) => c.char === ch);
          return (det && det.radical.includes(radicalFilter)) || (wc && wc.radical === radicalFilter);
        });
      });
    }
    const raw = (q || "").trim();
    if (!raw) return all.slice(0, 12);
    const low = raw.toLowerCase();
    const norm = stripToneMarks(raw);

    const scored = [];
    all.forEach((w) => {
      const hv = w.hv || window.HANYU_HANZII.getHanViet(w.hanzi);
      let score = 0;
      if (w.hanzi === raw) score = 100;
      else if (w.hanzi.includes(raw)) score = 75;
      else if (stripToneMarks(w.pinyin).replace(/\s+/g, "") === norm.replace(/\s+/g, "")) score = 70;
      else if ((w.pinyin || "").toLowerCase().includes(low) || stripToneMarks(w.pinyin).includes(norm)) score = 55;
      else if (hv && (hv.toLowerCase() === low || stripToneMarks(hv).includes(norm))) score = 50;
      else if ((w.meaning || "").toLowerCase().includes(low) || stripToneMarks(w.meaning).includes(norm)) score = 45;
      if (score > 0) scored.push({ word: w, score });
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.map((s) => s.word);
  }

  function gatherExamples(term) {
    const q = (term || "").trim();
    const out = [];
    const seen = new Set();
    const pushEx = (zh, py, vi, src) => {
      if (!zh || seen.has(zh)) return;
      if (q && !zh.includes(q) && !stripToneMarks(vi || "").includes(stripToneMarks(q))) return;
      seen.add(zh);
      out.push({ zh, py: py || "", vi: vi || "", src });
    };

    window.HANYU_STORE.getAllVocab().forEach((w) => {
      if (w.example) pushEx(w.example, w.exPinyin, w.exVi, w.level || "Từ vựng");
    });
    window.HANYU_DATA.CLOZE_EXERCISES.forEach((c) => {
      pushEx(c.sentence.replace(/_{2,}/, c.answer), c.pinyin.replace(/_{2,}/, ""), c.translation, `${c.level} · ${c.grammar}`);
    });
    window.HANYU_DATA.SCRAMBLE_EXERCISES.forEach((s) => {
      pushEx(s.answer, s.pinyin, s.translation, `${s.level} · ${s.grammar}`);
    });
    window.HANYU_DATA.READING_PASSAGES.forEach((r) => {
      r.sentences.forEach((s) => pushEx(s.zh, s.py, s.vi, `${r.level} · Đọc hiểu`));
    });
    if (window.HANYU_SYLLABUS) {
      Object.values(window.HANYU_SYLLABUS.COURSES).forEach((c) => {
        c.lessons.forEach((l) => {
          (l.dialogue || []).forEach((d) => pushEx(d.zh, d.py, d.vi, `${c.code} · Bài ${l.number}`));
        });
      });
    }
    return out;
  }

  function getActiveHanziList(matches) {
    const directChars = Array.from(query || "").filter((c) => /[\u4e00-\u9fff]/.test(c));
    if (directChars.length) return [...new Set(directChars)];
    if (matches.length) {
      return [...new Set(Array.from(matches[0].hanzi).filter((c) => /[\u4e00-\u9fff]/.test(c)))];
    }
    return ["学", "习"];
  }

  function saveWordToDefaultDeck(word) {
    const st = window.HANYU_STORE.getState();
    if (!st.customDecks || !st.customDecks.length) {
      st.customDecks = [{
        id: "deck_saved_" + Date.now(),
        name: "Sổ từ đã lưu",
        level: "CUSTOM",
        description: "Các từ bạn lưu khi tra từ điển",
        createdAt: Date.now(),
        words: []
      }];
    }
    const targetDeck = st.customDecks[0];
    if (targetDeck.words.some((w) => w.hanzi === word.hanzi)) {
      window.HANYU_UI.toast(`Từ “${word.hanzi}” đã có trong “${targetDeck.name}”.`, "info");
      return;
    }
    targetDeck.words.unshift(Object.assign({}, word, { id: "saved_" + Date.now() }));
    window.HANYU_STORE.save();
    window.HANYU_SPEECH.playSfx("correct");
    window.HANYU_UI.toast(`Đã lưu “${word.hanzi}” vào bộ “${targetDeck.name}”!`, "ok");
  }

  function openSearch(term, tab) {
    if (term !== undefined) {
      query = String(term);
      activeCharIdx = 0;
      activeRadicalFilter = "";
      aiLookupText = "";
    }
    if (tab) activeTab = tab;
  }

  function render(container) {
    const matches = searchVocab(query, activeRadicalFilter);
    const primary = matches[0] || null;
    const hanziChars = getActiveHanziList(matches);
    if (activeCharIdx >= hanziChars.length) activeCharIdx = 0;
    const activeChar = hanziChars[activeCharIdx] || "学";
    const examples = gatherExamples(primary ? primary.hanzi : query);

    const cmpMatches = window.HANYU_HANZII.WORD_COMPARISONS.filter((c) => {
      if (!query.trim()) return true;
      const q = query.trim();
      return (
        c.pair.some((p) => p.includes(q) || q.includes(p)) ||
        c.keywords.some((k) => k.includes(q) || q.includes(k)) ||
        stripToneMarks(c.same + " " + c.diff.join(" ")).includes(stripToneMarks(q))
      );
    });
    const comparisonsToShow = cmpMatches.length ? cmpMatches : window.HANYU_HANZII.WORD_COMPARISONS;

    let tabBody = "";

    if (activeTab === "word") {
      if (primary) {
        const hv = window.HANYU_HANZII.getHanViet(primary.hanzi);
        const charsOfWord = Array.from(primary.hanzi).filter((c) => /[\u4e00-\u9fff]/.test(c));
        const tradList = charsOfWord.map((c) => (window.HANYU_HANZII.CHAR_DETAILS[c] && window.HANYU_HANZII.CHAR_DETAILS[c].traditional) || c).join("");
        const showTrad = tradList && tradList !== primary.hanzi;

        tabBody = `
          <div class="dict-detail-grid">
            <div style="display:flex; flex-direction:column; gap:16px;">
              <!-- Thẻ Từ chính kiểu Hanzii -->
              <div class="card dict-head-card">
                <div class="dict-head-row">
                  ${window.HANYU_ILLUST ? `<div class="dict-illust-trigger" data-dict-speak="${esc(primary.hanzi)}" title="Bấm để nghe phát âm">${window.HANYU_ILLUST.renderSvg(primary, "illust-dict")}</div>` : ""}
                  <div style="flex:1; min-width:0;">
                    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:10px;">
                      <div>
                        <div style="display:flex; align-items:baseline; flex-wrap:wrap; gap:10px;">
                          <span class="dict-headword" lang="zh-Hans">${esc(primary.hanzi)}</span>
                          ${showTrad ? `<span class="dict-trad" lang="zh-Hant">【${esc(tradList)}】</span>` : ""}
                          <span class="badge badge-red">${esc(primary.level || "HSK")}</span>
                          ${primary.pos ? `<span class="badge badge-indigo">${esc(primary.pos)}</span>` : ""}
                        </div>
                        <div class="dict-meta-line">
                          <span class="dict-py-bracket">[${pyHtml(primary.pinyin)}]</span>
                          ${hv ? `<span class="dict-hv-badge">[${esc(hv)}]</span>` : ""}
                        </div>
                      </div>
                      <div class="btn-row" style="gap:6px;">
                        <button class="btn btn-primary btn-sm" id="btnDictSpeak">${I("volume", 15)} Phát âm</button>
                        <button class="btn btn-outline btn-sm" id="btnDictSpeakSlow">${I("gauge", 15)} 0.65×</button>
                        <button class="btn btn-soft btn-sm" id="btnDictSave">${I("bookmark", 15)} Lưu từ</button>
                      </div>
                    </div>
                  </div>
                </div>

                <hr class="divider" style="margin:14px 0;" />

                <div style="font-size:18px; font-weight:800; margin-bottom:10px;">
                  ${esc(primary.meaning)}
                </div>

                ${
                  primary.example
                    ? `<div class="dict-example-box" data-dict-speak="${esc(primary.example)}">
                        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
                          <div>
                            <div class="passage-zh" style="font-size:18.5px;" lang="zh-Hans">${highlightTerm(primary.example, primary.hanzi)}</div>
                            ${!hideExamplePy ? `<div class="passage-py">${pyHtml(primary.exPinyin || "")}</div>` : ""}
                            ${!hideExampleVi ? `<div class="passage-vi">${esc(primary.exVi || "")}</div>` : ""}
                          </div>
                          <button class="icon-btn" type="button" title="Nghe ví dụ">${I("volume", 15)}</button>
                        </div>
                      </div>`
                    : ""
                }

                ${
                  primary.tip
                    ? `<div class="inline-notice" style="margin-top:12px;">
                        ${I("bulb", 15)} <strong>Mẹo ghi nhớ & Ngữ pháp:</strong> ${esc(primary.tip)}
                      </div>`
                    : ""
                }

                <!-- Thanh chuyển nhanh sang Chiết tự từng chữ -->
                <div class="btn-row" style="margin-top:14px; justify-content:space-between;">
                  <div class="btn-row" style="gap:6px;">
                    <span class="muted-text" style="font-size:12.5px;">Xem chiết tự & bút thuận:</span>
                    ${charsOfWord
                      .map(
                        (ch, idx) =>
                          `<button class="btn btn-outline btn-sm" data-jump-hanzi="${idx}" lang="zh-Hans" style="font-family:var(--font-zh); font-size:16px; padding:4px 12px;">${esc(ch)}</button>`
                      )
                      .join("")}
                  </div>
                  <button class="btn btn-indigo btn-sm" id="btnDictAiDeep" ${aiLookupLoading ? "disabled" : ""}>
                    ${aiLookupLoading ? "AI đang phân tích..." : I("sparkles", 14) + " AI phân tích kết hợp từ"}
                  </button>
                </div>

                ${aiLookupText ? `<div class="ai-explain-box" style="margin-top:12px;">${esc(aiLookupText)}</div>` : ""}
              </div>

              <!-- Các kết quả phù hợp khác -->
              ${
                matches.length > 1
                  ? `<div class="card">
                      <div class="card-header"><h3 class="card-title">Kết quả liên quan (${matches.length - 1} từ)</h3></div>
                      <div>
                        ${matches
                          .slice(1, 15)
                          .map((w) => {
                            const wHv = window.HANYU_HANZII.getHanViet(w.hanzi);
                            return `
                              <div class="vocab-row" style="cursor:pointer;" data-pick-word="${esc(w.hanzi)}">
                                <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
                                  <div class="vocab-hanzi" lang="zh-Hans" style="color:var(--accent);">${esc(w.hanzi)}</div>
                                  <div>
                                    <div>${pyHtml(w.pinyin)} ${wHv ? `<span class="dict-hv-mini">[${esc(wHv)}]</span>` : ""} · <strong>${esc(w.meaning)}</strong></div>
                                    ${w.example ? `<div class="muted-text" style="font-size:12.5px;">${esc(w.example)}</div>` : ""}
                                  </div>
                                </div>
                                <span class="badge">${esc(w.level || "HSK")}</span>
                              </div>`;
                          })
                          .join("")}
                      </div>
                    </div>`
                  : ""
              }
            </div>

            <!-- Cột phải: Xem nhanh Hán tự + Phân biệt từ -->
            <div style="display:flex; flex-direction:column; gap:16px;">
              <div class="card">
                <div class="card-header">
                  <h3 class="card-title">Chiết tự nhanh</h3>
                  <button class="btn btn-soft btn-sm" id="btnOpenFullHanzi">Xem bút thuận →</button>
                </div>
                ${charsOfWord
                  .map((ch) => {
                    const det = window.HANYU_HANZII.getCharDetail(ch);
                    return `
                      <div class="vocab-row" style="padding:10px 4px;">
                        <div style="display:flex; gap:12px; align-items:center;">
                          <div lang="zh-Hans" style="width:46px; height:46px; border-radius:11px; background:var(--accent-soft); color:var(--accent); font-family:var(--font-zh); font-size:28px; display:grid; place-items:center; flex-shrink:0;">${esc(ch)}</div>
                          <div>
                            <div><strong>${det.hv ? esc(det.hv) : esc(ch)}</strong> · <span class="muted-text" style="font-size:12.5px;">Bộ ${esc(det.radical)}</span></div>
                            <div class="muted-text" style="font-size:12.5px;">${esc(det.components.length ? det.components.join(" + ") : det.meaning)}</div>
                          </div>
                        </div>
                      </div>`;
                  })
                  .join("")}
              </div>

              ${
                cmpMatches.length
                  ? `<div class="card" style="border-left:4px solid var(--indigo);">
                      <div class="card-header">
                        <h3 class="card-title">Phân biệt từ dễ nhầm</h3>
                        <button class="btn btn-soft btn-sm" id="btnOpenCompareTab">Xem chi tiết</button>
                      </div>
                      <div style="font-size:16px; font-weight:800; color:var(--indigo); margin-bottom:6px;" lang="zh-Hans">${esc(cmpMatches[0].pair.join("  ⇄  "))}</div>
                      <p class="muted-text" style="margin:0; font-size:13px;">${esc(cmpMatches[0].diff[0])}</p>
                    </div>`
                  : ""
              }
            </div>
          </div>
        `;
      } else {
        tabBody = `
          <div class="card" style="text-align:center; padding:32px 20px;">
            <h3 style="margin:0 0 8px;">Không có sẵn từ “${esc(query)}” trong kho HSK 0–3 cục bộ</h3>
            <p class="muted-text" style="max-width:520px; margin:0 auto 16px;">
              Nếu là chữ Hán, bạn vẫn có thể bấm tab <strong>Hán tự & Chiết tự</strong> để xem ngay <strong>bút thuận chuẩn 9.000+ chữ</strong>, hoặc nhờ Gemini AI tra nghĩa, âm Hán–Việt & ví dụ tức thì!
            </p>
            <div class="btn-row" style="justify-content:center;">
              ${/[\u4e00-\u9fff]/.test(query) ? `<button class="btn btn-primary" id="btnJumpToHanziTab">Xem bút thuận chuẩn cho “${esc(query)}”</button>` : ""}
              <button class="btn btn-indigo" id="btnDictAiDeep" ${aiLookupLoading ? "disabled" : ""}>
                ${aiLookupLoading ? "Gemini AI đang tra từ..." : I("sparkles", 15) + " Nhờ Gemini AI tra từ này"}
              </button>
            </div>
            ${aiLookupText ? `<div class="ai-explain-box" style="text-align:left; margin-top:16px;">${esc(aiLookupText)}</div>` : ""}
          </div>
        `;
      }
    } else if (activeTab === "hanzi") {
      const det = window.HANYU_HANZII.getCharDetail(activeChar);
      const hasHw = typeof window.HanziWriter !== "undefined";

      tabBody = `
        <!-- Chọn từng chữ trong từ ghép -->
        <div class="chip-row">
          ${hanziChars
            .map(
              (ch, i) =>
                `<button class="chip ${i === activeCharIdx ? "active" : ""}" data-select-hchar="${i}" lang="zh-Hans" style="font-family:var(--font-zh); font-size:18px; padding:5px 16px;">${esc(ch)}</button>`
            )
            .join("")}
        </div>

        <div class="writing-layout">
          <!-- Trái: Bút thuận động HanziWriter (chuẩn Hanzii) -->
          <div class="canvas-stage">
            <div class="mizige-frame">
              <div class="hw-stage-box" id="dictHwBox">
                <svg class="hw-grid-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <rect x="0.8" y="0.8" width="98.4" height="98.4" fill="none" stroke="rgba(200,62,43,0.45)" stroke-width="1.2"/>
                  <line x1="50" y1="1" x2="50" y2="99" stroke="rgba(200,62,43,0.28)" stroke-width="0.7" stroke-dasharray="2.5 2"/>
                  <line x1="1" y1="50" x2="99" y2="50" stroke="rgba(200,62,43,0.28)" stroke-width="0.7" stroke-dasharray="2.5 2"/>
                  <line x1="1" y1="1" x2="99" y2="99" stroke="rgba(200,62,43,0.18)" stroke-width="0.6" stroke-dasharray="2.5 2"/>
                  <line x1="99" y1="1" x2="1" y2="99" stroke="rgba(200,62,43,0.18)" stroke-width="0.6" stroke-dasharray="2.5 2"/>
                </svg>
                <div class="hw-target" id="dictHwTarget"></div>
              </div>
            </div>

            <div class="btn-row" style="justify-content:center;">
              <button class="btn btn-primary btn-sm" id="btnDictHwPlay">${I("play", 14)} Xem bút thuận</button>
              <button class="btn btn-outline btn-sm" id="btnDictHwPractice">${I("pen", 14)} Tập viết chữ này</button>
              <button class="btn btn-soft btn-sm" id="btnDictHwSpeak">${I("volume", 14)} Nghe</button>
            </div>
          </div>

          <!-- Phải: Bảng Chiết tự, Lục thư, Hán–Việt, Nét bút & Từ ghép -->
          <div style="display:flex; flex-direction:column; gap:16px;">
            <div class="card">
              <div style="display:flex; align-items:baseline; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
                <span class="dict-headword" lang="zh-Hans">${esc(activeChar)}</span>
                ${det.traditional && det.traditional !== activeChar ? `<span class="dict-trad" lang="zh-Hant">【${esc(det.traditional)}】</span>` : ""}
                ${det.pinyin ? `<span class="dict-py-bracket">[${pyHtml(det.pinyin)}]</span>` : ""}
                ${det.hv ? `<span class="dict-hv-badge">Hán Việt: ${esc(det.hv)}</span>` : ""}
              </div>

              <div class="hanzi-meta-table">
                <div><span>Bộ thủ</span><strong>${esc(det.radical)}</strong></div>
                <div><span>Số nét chuẩn</span><strong id="dictOfficialStrokes">Đang tải...</strong></div>
                <div><span>Cấu trúc</span><strong>${esc(det.structure)}</strong></div>
                <div><span>Lục thư</span><strong>${esc(det.lucThu)}</strong></div>
                ${det.strokeSeq ? `<div style="grid-column:1/-1;"><span>Chuỗi nét bút</span><strong style="font-family:var(--font-zh-sans); letter-spacing:2px; font-size:15px;">${esc(det.strokeSeq)}</strong></div>` : ""}
              </div>

              ${
                det.components && det.components.length
                  ? `<div style="margin-top:14px;">
                      <div style="font-size:12.5px; font-weight:700; color:var(--text-muted); margin-bottom:6px;">Chiết tự bộ thành phần:</div>
                      <div class="btn-row" style="gap:8px;">
                        ${det.components.map((cp) => `<span class="badge badge-indigo" style="font-size:13px; padding:5px 11px;">${esc(cp)}</span>`).join("")}
                      </div>
                    </div>`
                  : ""
              }

              <div class="inline-notice" style="margin-top:14px;">
                ${I("bulb", 15)} <strong>Nghĩa & Mẹo nhớ:</strong> ${esc(det.meaning)} — ${esc(det.mnemonic)}
              </div>

              ${
                det.compounds && det.compounds.length
                  ? `<div style="margin-top:14px;">
                      <div style="font-size:12.5px; font-weight:700; color:var(--text-muted); margin-bottom:6px;">Từ ghép thông dụng:</div>
                      <div class="chip-row" style="margin-bottom:0;">
                        ${det.compounds
                          .map((cp) => {
                            const zhPart = (cp.match(/[\u4e00-\u9fff]+/) || [""])[0];
                            return `<button class="chip" data-pick-word="${esc(zhPart)}">${esc(cp)}</button>`;
                          })
                          .join("")}
                      </div>
                    </div>`
                  : ""
              }
            </div>

            <!-- Sơ đồ từng nét 1 -> N -->
            ${
              hasHw
                ? `<div class="card">
                    <div style="font-size:13px; font-weight:700; margin-bottom:4px;">Phân tích từng nét chuẩn (bấm từng ô để xem nét riêng):</div>
                    <div class="stroke-fan-strip" id="dictStrokeStrip"><span class="muted-text" style="font-size:12.5px;">Đang tải...</span></div>
                  </div>`
                : ""
            }
          </div>
        </div>
      `;
    } else if (activeTab === "examples") {
      tabBody = `
        <div class="card">
          <div class="card-header" style="flex-wrap:wrap;">
            <h3 class="card-title">Câu ví dụ thực tế (${examples.length} câu)</h3>
            <div class="btn-row" style="gap:8px;">
              <button class="btn ${hideExamplePy ? "btn-primary" : "btn-soft"} btn-sm" id="btnHideExPy">${hideExamplePy ? "Hiện Pinyin" : "Ẩn Pinyin (Tự kiểm tra)"}</button>
              <button class="btn ${hideExampleVi ? "btn-primary" : "btn-soft"} btn-sm" id="btnHideExVi">${hideExampleVi ? "Hiện nghĩa Việt" : "Ẩn nghĩa Việt"}</button>
            </div>
          </div>

          ${
            examples.length
              ? `<div style="display:flex; flex-direction:column; gap:10px;">
                  ${examples
                    .slice(0, 25)
                    .map(
                      (ex) => `
                      <div class="passage-sentence" data-dict-speak="${esc(ex.zh)}" style="margin-bottom:0; display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
                        <div style="flex:1;">
                          <div class="passage-zh" style="font-size:18px;" lang="zh-Hans">${highlightTerm(ex.zh, primary ? primary.hanzi : query)}</div>
                          ${!hideExamplePy && ex.py ? `<div class="passage-py">${pyHtml(ex.py)}</div>` : ""}
                          ${!hideExampleVi && ex.vi ? `<div class="passage-vi">${esc(ex.vi)}</div>` : ""}
                          <span class="badge" style="margin-top:5px;">${esc(ex.src)}</span>
                        </div>
                        <button class="icon-btn" type="button" title="Nghe câu này">${I("volume", 15)}</button>
                      </div>`
                    )
                    .join("")}
                </div>`
              : `<div class="empty-state"><p>Chưa tìm thấy câu ví dụ chứa “${esc(query)}” trong giáo trình.</p></div>`
          }
        </div>
      `;
    } else if (activeTab === "wiki") {
      tabBody = `
        <div class="chip-row">
          ${["ALL", "HSK0", "HSK1", "HSK2", "HSK3"]
            .map((lv) => `<button type="button" class="chip ${wikiLevel === lv ? "active" : ""}" data-wiki-lvl="${lv}">${lv === "ALL" ? "Tất cả HSK 0–3" : lv === "HSK0" ? "Nhập môn" : lv}</button>`)
            .join("")}
        </div>
        ${window.HANYU_EXTRAS_VIEW.renderWikiHtml(wikiLevel)}
      `;
    } else {
      // Tab Phân biệt từ & Ngữ pháp
      tabBody = `
        <div style="display:flex; flex-direction:column; gap:14px;">
          ${comparisonsToShow
            .map(
              (c) => `
              <div class="card">
                <div class="card-header" style="margin-bottom:10px;">
                  <div style="display:flex; align-items:center; flex-wrap:wrap; gap:10px;">
                    <span class="badge badge-indigo">${esc(c.level)}</span>
                    <h3 class="card-title" style="font-size:18px; color:var(--accent);" lang="zh-Hans">${esc(c.pair.join("  ⇄  "))}</h3>
                    <span class="pinyin-text muted-text" style="font-size:13.5px;">[${esc(c.pinyins.join(" / "))}]</span>
                  </div>
                </div>

                <div class="grid-2" style="gap:12px; margin-bottom:12px;">
                  <div class="inline-notice" style="margin:0; background:var(--jade-soft); border-color:var(--jade);">
                    <strong style="color:var(--jade);">Giống nhau:</strong><br/>${esc(c.same)}
                  </div>
                  <div class="inline-notice" style="margin:0; background:var(--bg);">
                    <strong style="color:var(--accent);">Khác nhau trọng tâm:</strong>
                    <ul style="margin:6px 0 0; padding-left:18px;">
                      ${c.diff.map((d) => `<li style="margin-bottom:4px;">${esc(d)}</li>`).join("")}
                    </ul>
                  </div>
                </div>

                ${c.examples
                  .map(
                    (ex) => `
                    <div class="passage-sentence" data-dict-speak="${esc(ex.zh)}" style="margin-bottom:0; display:flex; justify-content:space-between; align-items:center; gap:10px;">
                      <div>
                        <div class="passage-zh" style="font-size:17.5px;" lang="zh-Hans">${esc(ex.zh)}</div>
                        <div class="passage-py">${pyHtml(ex.py)}</div>
                        <div class="passage-vi">${esc(ex.vi)}</div>
                      </div>
                      <button class="icon-btn" type="button" title="Nghe ví dụ">${I("volume", 15)}</button>
                    </div>`
                  )
                  .join("")}
              </div>`
            )
            .join("")}
        </div>
      `;
    }

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="title-with-ico">${I("search", 24)} Từ điển Hán–Việt, Chiết tự & Phân biệt từ</h2>
          <p>Tra nhanh theo Chữ Hán, Pinyin, Nghĩa Việt, Âm Hán–Việt hoặc Bộ thủ — kèm bút thuận chuẩn quốc gia (miễn phí 100%).</p>
        </div>
      </div>

      <!-- Thanh tìm kiếm Pill kiểu Hanzii -->
      <div class="hanzii-search-wrap">
        <div class="hanzii-search-bar">
          <span style="color:var(--text-soft); display:inline-grid; place-items:center;">${I("search", 18)}</span>
          <input type="text" id="dictMainInput" value="${esc(query)}" placeholder="Nhập chữ Hán (学习), Pinyin (xuexi), nghĩa Việt hoặc Hán–Việt (HỌC TẬP)..." autocomplete="off" />
          ${query ? `<button type="button" class="icon-btn" id="btnDictClear" title="Xóa" style="border:none; background:transparent;">${I("x", 16)}</button>` : ""}
          <button type="button" class="icon-btn ${showRadicalPicker ? "active-tool" : ""}" id="btnDictRadicalToggle" title="Tra cứu theo bộ thủ">${I("puzzle", 16)}</button>
          <button type="button" class="icon-btn" id="btnDictVoice" title="Tìm bằng giọng nói tiếng Trung">${I("headphones", 16)}</button>
          <button type="button" class="btn btn-primary btn-sm" id="btnDictSubmit">Tra từ</button>
        </div>

        ${
          showRadicalPicker
            ? `<div class="radical-picker-panel">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                  <strong style="font-size:13.5px;">Tra cứu theo Bộ thủ (phân theo số nét)</strong>
                  ${activeRadicalFilter ? `<button class="btn btn-soft btn-sm" id="btnClearRadFilter">Bỏ lọc bộ “${esc(activeRadicalFilter)}”</button>` : ""}
                </div>
                <div class="radical-picker-rows">
                  ${window.HANYU_HANZII.RADICAL_GROUPS.map(
                    (g) => `
                    <span class="rad-stroke-num">${g.strokes}</span>
                    ${g.items
                      .map(
                        (r) =>
                          `<button type="button" class="rad-cell ${activeRadicalFilter === r ? "active" : ""}" data-rad-pick="${esc(r)}" lang="zh-Hans">${esc(r)}</button>`
                      )
                      .join("")}`
                  ).join("")}
                </div>
              </div>`
            : ""
        }

        <div class="chip-row" style="margin:10px 0 0;">
          <span class="muted-text" style="font-size:12px; align-self:center;">Từ khóa phổ biến:</span>
          ${HOT_WORDS.map(
            (hw) => `<button type="button" class="chip ${query === hw ? "active" : ""}" data-hot-word="${esc(hw)}" lang="zh-Hans">${esc(hw)}</button>`
          ).join("")}
        </div>
      </div>

      <!-- 4 Tab kết quả kiểu Hanzii -->
      <div class="tabs">
        <button class="tab-btn ${activeTab === "word" ? "active" : ""}" data-dtab="word">Từ vựng (${matches.length})</button>
        <button class="tab-btn ${activeTab === "hanzi" ? "active" : ""}" data-dtab="hanzi">Hán tự & Chiết tự</button>
        <button class="tab-btn ${activeTab === "examples" ? "active" : ""}" data-dtab="examples">Ví dụ (${examples.length})</button>
        <button class="tab-btn ${activeTab === "compare" ? "active" : ""}" data-dtab="compare">Phân biệt từ (${comparisonsToShow.length})</button>
        <button class="tab-btn ${activeTab === "wiki" ? "active" : ""}" data-dtab="wiki">Lượng từ & Sổ tay</button>
      </div>

      ${tabBody}
    `;

    // Events thanh tìm kiếm
    const inp = container.querySelector("#dictMainInput");
    const doSearch = () => {
      query = inp.value.trim();
      activeRadicalFilter = "";
      activeCharIdx = 0;
      aiLookupText = "";
      render(container);
    };
    container.querySelector("#btnDictSubmit").addEventListener("click", doSearch);
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        doSearch();
      }
    });

    const clrBtn = container.querySelector("#btnDictClear");
    if (clrBtn) {
      clrBtn.addEventListener("click", () => {
        query = "";
        activeRadicalFilter = "";
        aiLookupText = "";
        render(container);
        const nextInp = document.getElementById("dictMainInput");
        if (nextInp) nextInp.focus();
      });
    }

    container.querySelector("#btnDictRadicalToggle").addEventListener("click", () => {
      showRadicalPicker = !showRadicalPicker;
      render(container);
    });

    const clrRad = container.querySelector("#btnClearRadFilter");
    if (clrRad) {
      clrRad.addEventListener("click", () => {
        activeRadicalFilter = "";
        render(container);
      });
    }

    container.querySelectorAll("[data-rad-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeRadicalFilter = btn.dataset.radPick;
        query = btn.dataset.radPick;
        activeTab = "word";
        showRadicalPicker = false;
        render(container);
      });
    });

    container.querySelector("#btnDictVoice").addEventListener("click", () => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        window.HANYU_UI.toast("Trình duyệt hiện tại chưa hỗ trợ nhập giọng nói.", "warn");
        return;
      }
      const rec = new SR();
      rec.lang = "zh-CN";
      window.HANYU_UI.toast("Hãy nói từ tiếng Trung bạn muốn tra...", "info");
      rec.onresult = (ev) => {
        const spoken = ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : "";
        if (spoken) {
          query = spoken.replace(/[。，！？.]/g, "");
          activeRadicalFilter = "";
          render(container);
        }
      };
      rec.onerror = () => window.HANYU_UI.toast("Không nhận diện được giọng nói, hãy thử lại.", "warn");
      rec.start();
    });

    container.querySelectorAll("[data-hot-word], [data-pick-word]").forEach((btn) => {
      btn.addEventListener("click", () => {
        query = btn.dataset.hotWord || btn.dataset.pickWord;
        activeRadicalFilter = "";
        activeCharIdx = 0;
        activeTab = "word";
        aiLookupText = "";
        render(container);
      });
    });

    container.querySelectorAll("[data-dtab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.dtab;
        render(container);
      });
    });

    // Tab Từ vựng events
    if (primary) {
      const sp1 = container.querySelector("#btnDictSpeak");
      if (sp1) sp1.addEventListener("click", () => window.HANYU_SPEECH.speak(primary.hanzi));
      const sp2 = container.querySelector("#btnDictSpeakSlow");
      if (sp2) sp2.addEventListener("click", () => window.HANYU_SPEECH.speak(primary.hanzi, { slow: true }));
      const sv = container.querySelector("#btnDictSave");
      if (sv) sv.addEventListener("click", () => saveWordToDefaultDeck(primary));
    }

    container.querySelectorAll("[data-jump-hanzi]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCharIdx = Number(btn.dataset.jumpHanzi);
        activeTab = "hanzi";
        render(container);
      });
    });

    const openFullH = container.querySelector("#btnOpenFullHanzi");
    if (openFullH) openFullH.addEventListener("click", () => { activeTab = "hanzi"; render(container); });
    const jumpH = container.querySelector("#btnJumpToHanziTab");
    if (jumpH) jumpH.addEventListener("click", () => { activeTab = "hanzi"; render(container); });
    const openCmp = container.querySelector("#btnOpenCompareTab");
    if (openCmp) openCmp.addEventListener("click", () => { activeTab = "compare"; render(container); });

    const aiDeepBtn = container.querySelector("#btnDictAiDeep");
    if (aiDeepBtn) {
      aiDeepBtn.addEventListener("click", async () => {
        const target = primary ? `${primary.hanzi} (${primary.pinyin})` : query;
        aiLookupLoading = true;
        aiLookupText = "";
        render(container);
        try {
          const reply = await window.HANYU_GEMINI.chatTutor({
            message: `Hãy phân tích từ tiếng Trung "${target}" theo phong cách từ điển Hanzii cho người Việt: 1) Chữ Hán + Pinyin chuẩn + Âm Hán–Việt in hoa; 2) Nghĩa chính & loại từ; 3) 4 cụm kết hợp từ thông dụng (kèm Pinyin & nghĩa); 4) 2 câu ví dụ tự nhiên; 5) Lưu ý phân biệt nếu có từ dễ nhầm.`,
            history: []
          });
          aiLookupText = reply;
        } catch (err) {
          aiLookupText = "Lỗi: " + err.message;
        } finally {
          aiLookupLoading = false;
          render(container);
        }
      });
    }

    // Audio clicks for examples
    container.querySelectorAll("[data-dict-speak]").forEach((el) => {
      el.addEventListener("click", () => window.HANYU_SPEECH.speak(el.dataset.dictSpeak));
    });

    const hidePyBtn = container.querySelector("#btnHideExPy");
    if (hidePyBtn) hidePyBtn.addEventListener("click", () => { hideExamplePy = !hideExamplePy; render(container); });
    const hideViBtn = container.querySelector("#btnHideExVi");
    if (hideViBtn) hideViBtn.addEventListener("click", () => { hideExampleVi = !hideExampleVi; render(container); });

    container.querySelectorAll("[data-wiki-lvl]").forEach((btn) => {
      btn.addEventListener("click", () => {
        wikiLevel = btn.dataset.wikiLvl;
        render(container);
      });
    });
    const wikiMwBtn = container.querySelector("#btnWikiMwQuiz");
    if (wikiMwBtn) {
      wikiMwBtn.addEventListener("click", () => {
        window.HANYU_UI.navigate("practice", () => window.HANYU_PRACTICE.startSession("measure", { level: wikiLevel }));
      });
    }
    const wikiSimBtn = container.querySelector("#btnWikiSimQuiz");
    if (wikiSimBtn) {
      wikiSimBtn.addEventListener("click", () => {
        window.HANYU_UI.navigate("practice", () => window.HANYU_PRACTICE.startSession("similar", { level: wikiLevel }));
      });
    }

    // Tab Hán tự & Chiết tự: mount HanziWriter
    if (activeTab === "hanzi") {
      container.querySelectorAll("[data-select-hchar]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCharIdx = Number(btn.dataset.selectHchar);
          render(container);
        });
      });

      const spH = container.querySelector("#btnDictHwSpeak");
      if (spH) spH.addEventListener("click", () => window.HANYU_SPEECH.speak(activeChar));

      const prH = container.querySelector("#btnDictHwPractice");
      if (prH) {
        prH.addEventListener("click", () => {
          const det = window.HANYU_HANZII.getCharDetail(activeChar);
          const found = window.HANYU_DATA.WRITING_CHARS.find((c) => c.char === activeChar) || {
            char: activeChar,
            pinyin: det.pinyin || "",
            level: "CUSTOM",
            meaning: det.meaning || "",
            strokes: 0,
            radical: det.radical || "",
            order: det.mnemonic || ""
          };
          window.HANYU_STUDY.selectWriteChar(found);
          window.HANYU_UI.navigate("writing");
        });
      }

      if (typeof window.HanziWriter !== "undefined") {
        const targetEl = container.querySelector("#dictHwTarget");
        const boxEl = container.querySelector("#dictHwBox");
        const sz = Math.round(boxEl.getBoundingClientRect().width) || 320;
        targetEl.innerHTML = "";
        dictHwWriter = window.HanziWriter.create(targetEl, activeChar, {
          width: sz,
          height: sz,
          padding: 18,
          showCharacter: true,
          showOutline: true,
          strokeColor: "#1C1917",
          radicalColor: "#C83E2B",
          outlineColor: "#DDD4C7",
          strokeAnimationSpeed: 0.9,
          delayBetweenStrokes: 260
        });

        const playBtn = container.querySelector("#btnDictHwPlay");
        if (playBtn) playBtn.addEventListener("click", () => dictHwWriter && dictHwWriter.animateCharacter());

        window.HanziWriter.loadCharacterData(activeChar)
          .then((charData) => {
            if (!charData || !charData.strokes) return;
            const stEl = container.querySelector("#dictOfficialStrokes");
            if (stEl) stEl.textContent = `${charData.strokes.length} nét chuẩn`;
            const strip = container.querySelector("#dictStrokeStrip");
            if (strip) {
              strip.innerHTML = "";
              const mSize = 46;
              const tf = window.HanziWriter.getScalingTransform(mSize, mSize, 3);
              charData.strokes.forEach((_, i) => {
                const b = document.createElement("button");
                b.type = "button";
                b.className = "stroke-step-box";
                b.title = `Xem Nét ${i + 1}`;
                const paths = charData.strokes
                  .map((d, j) => `<path d="${d}" fill="${j === i ? "#C83E2B" : j < i ? "#5C534B" : "#E8E0D5"}"/>`)
                  .join("");
                b.innerHTML = `<div class="stroke-step-num">${i + 1}</div><svg width="${mSize}" height="${mSize}" viewBox="0 0 ${mSize} ${mSize}"><g transform="${tf.transform}">${paths}</g></svg>`;
                b.addEventListener("click", () => dictHwWriter && dictHwWriter.animateStroke(i));
                strip.appendChild(b);
              });
            }
          })
          .catch(() => {});
      }
    }
  }

  return { render, openSearch };
})();

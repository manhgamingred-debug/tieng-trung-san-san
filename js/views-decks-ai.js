/* ==========================================================================
   Hán Ngữ Studio — Quản lý Bộ đề riêng & Phòng Gia sư / Sinh Đề Gemini AI
   ========================================================================== */

window.HANYU_DECKS_AI = (function () {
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

  /* ================= 1. QUẢN LÝ BỘ ĐỀ & TỪ VỰNG RIÊNG ================= */
  let selectedDeckId = null;
  let aiDeckGenerating = false;

  function renderDecks(container) {
    const st = window.HANYU_STORE.getState();
    const decks = st.customDecks || [];
    if (!selectedDeckId && decks.length) selectedDeckId = decks[0].id;
    let activeDeck = decks.find((d) => d.id === selectedDeckId) || decks[0] || null;
    if (activeDeck) selectedDeckId = activeDeck.id;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="title-with-ico">${I("folder", 24)} Bộ Đề & Danh Sách Từ Vựng Của Tôi</h2>
          <p>Tự nhập từ vựng từ giáo trình của bạn, dán hàng loạt hoặc nhờ Gemini AI tạo bộ từ theo chủ đề — sau đó luyện ngay bằng Trắc nghiệm, Nghe, Flashcard & Tập viết!</p>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:20px; align-items:start;">
        <!-- Tạo bộ đề thủ công -->
        <div class="card">
          <div class="card-header"><h3 class="card-title title-with-ico">${I("plus", 17)} Tạo bộ từ vựng mới</h3></div>
          <label class="field-label" for="newDeckName">Tên bộ từ vựng</label>
          <input type="text" id="newDeckName" class="input" placeholder="VD: Bài 5 Giáo trình Hán ngữ / Từ vựng công ty" />
          <label class="field-label" for="newDeckDesc">Mô tả ngắn (tùy chọn)</label>
          <input type="text" id="newDeckDesc" class="input" placeholder="VD: Ôn thi giữa kỳ" />
          <button class="btn btn-primary" id="btnCreateDeck" style="margin-top:12px;">Tạo bộ đề mới</button>
        </div>

        <!-- Tạo bộ đề bằng AI -->
        <div class="card" style="border-color:var(--indigo);">
          <div class="card-header">
            <h3 class="card-title title-with-ico">${I("sparkles", 17)} Nhờ Gemini AI tạo bộ từ vựng</h3>
            <span class="badge badge-indigo">Cần API Key</span>
          </div>
          <label class="field-label" for="aiDeckTopic">Nhập chủ đề hoặc danh sách từ tiếng Việt</label>
          <input type="text" id="aiDeckTopic" class="input" placeholder="VD: Đặt đồ ăn nhà hàng, hoặc: táo, xoài, dưa hấu, trà sữa" />
          <div class="grid-2" style="margin-top:4px;">
            <div>
              <label class="field-label" for="aiDeckLevel">Trình độ</label>
              <select id="aiDeckLevel" class="input">
                <option value="HSK1">HSK 1 (Cơ bản)</option>
                <option value="HSK2" selected>HSK 2 (Sơ trung cấp)</option>
                <option value="HSK3">HSK 3 (Trung cấp)</option>
              </select>
            </div>
            <div>
              <label class="field-label" for="aiDeckCount">Số từ</label>
              <select id="aiDeckCount" class="input">
                <option value="6">6 từ</option>
                <option value="8" selected>8 từ</option>
                <option value="12">12 từ</option>
              </select>
            </div>
          </div>
          <button class="btn btn-indigo" id="btnAiGenerateDeck" style="margin-top:12px; width:100%;" ${aiDeckGenerating ? "disabled" : ""}>
            ${aiDeckGenerating ? "Gemini AI đang soạn từ vựng..." : I("sparkles", 15) + " AI tự điền Hán tự + Pinyin + Ví dụ"}
          </button>
        </div>
      </div>

      <!-- Danh sách các bộ đề -->
      <div class="chip-row">
        ${decks
          .map(
            (d) =>
              `<button class="chip ${activeDeck && d.id === activeDeck.id ? "active" : ""}" data-sel-deck="${esc(d.id)}">${esc(d.name)} (${d.words.length})</button>`
          )
          .join("")}
      </div>

      ${
        activeDeck
          ? `<div class="card">
              <div class="card-header" style="flex-wrap:wrap;">
                <div>
                  <h3 class="card-title" style="font-size:19px;">${esc(activeDeck.name)}</h3>
                  <p class="muted-text" style="margin:3px 0 0;">${esc(activeDeck.description || "Bộ từ vựng tự tạo")} · <strong>${activeDeck.words.length} từ</strong></p>
                </div>
                <div class="btn-row">
                  <button class="btn btn-primary btn-sm" id="btnDeckQuiz">${I("clipboard", 14)} Trắc nghiệm</button>
                  <button class="btn btn-jade btn-sm" id="btnDeckListen">${I("headphones", 14)} Luyện Nghe</button>
                  <button class="btn btn-outline btn-sm" id="btnDeckFlashcard">${I("layers", 14)} Flashcard</button>
                  <button class="btn btn-indigo btn-sm" id="btnDeckAiQuiz">${I("sparkles", 14)} AI tạo đề từ bộ này</button>
                  <button class="btn btn-danger-soft btn-sm" id="btnDeleteDeck">${I("trash", 14)} Xóa bộ</button>
                </div>
              </div>

              <!-- Thêm từ nhanh -->
              <div style="background:var(--bg); border:1px solid var(--border); border-radius:14px; padding:14px; margin-bottom:16px;">
                <div style="font-weight:700; font-size:13.5px; margin-bottom:8px;">Thêm từ vào bộ “${esc(activeDeck.name)}”</div>
                <div class="grid-4">
                  <input type="text" id="wHanzi" class="input" placeholder="Chữ Hán (vd: 咖啡)" />
                  <input type="text" id="wPinyin" class="input" placeholder="Pinyin (vd: kāfēi)" />
                  <input type="text" id="wMeaning" class="input" placeholder="Nghĩa Việt (vd: cà phê)" />
                  <input type="text" id="wExample" class="input" placeholder="Câu ví dụ (tùy chọn)" />
                </div>
                <div class="btn-row" style="margin-top:10px; justify-content:space-between;">
                  <button class="btn btn-primary btn-sm" id="btnAddWord">${I("plus", 14)} Thêm 1 từ</button>
                  <button class="btn btn-soft btn-sm" id="btnToggleBulk">${I("fileText", 14)} Nhập nhiều dòng cùng lúc</button>
                </div>

                <div id="bulkImportArea" style="display:none; margin-top:12px; padding-top:12px; border-top:1px solid var(--border);">
                  <label class="field-label" style="margin-top:0;">Dán danh sách mỗi dòng 1 từ theo định dạng: <code>Chữ Hán | Pinyin | Nghĩa tiếng Việt | Ví dụ (tùy chọn)</code></label>
                  <textarea id="bulkText" class="input" rows="4" placeholder="电脑 | diànnǎo | máy tính | 我的新电脑很好用。&#10;手机 | shǒujī | điện thoại | 请给我看你的手机。"></textarea>
                  <button class="btn btn-jade btn-sm" id="btnDoBulkImport" style="margin-top:8px;">Nhập hàng loạt vào bộ đề</button>
                </div>
              </div>

              <!-- Danh sách từ trong bộ -->
              ${
                activeDeck.words.length
                  ? `<div>
                      ${activeDeck.words
                        .map(
                          (w, idx) => `
                          <div class="vocab-row">
                            <div style="display:flex; align-items:center; gap:14px; flex-wrap:wrap;">
                              <div class="vocab-hanzi">${esc(w.hanzi)}</div>
                              <div>
                                <div style="font-size:15px;">${pyHtml(w.pinyin)} · <strong>${esc(w.meaning)}</strong></div>
                                ${w.example ? `<div class="muted-text" style="font-size:12.5px;">${esc(w.example)} ${w.exVi ? "— " + esc(w.exVi) : ""}</div>` : ""}
                              </div>
                            </div>
                            <div class="btn-row" style="gap:6px;">
                              <button class="icon-btn" data-speak-w="${esc(w.hanzi)}" title="Phát âm">${I("volume", 15)}</button>
                              <button class="icon-btn" data-write-w="${idx}" title="Tập viết chữ này">${I("pen", 15)}</button>
                              <button class="icon-btn" data-del-w="${idx}" title="Xóa từ">${I("x", 15)}</button>
                            </div>
                          </div>`
                        )
                        .join("")}
                    </div>`
                  : `<div class="empty-state"><p>Bộ đề này chưa có từ nào. Hãy thêm từ ở khung trên!</p></div>`
              }
            </div>`
          : `<div class="card empty-state"><div style="margin-bottom:8px; color:var(--text-soft);">${I("folder", 36)}</div><h3>Chưa có bộ đề riêng nào</h3><p>Hãy tạo bộ từ vựng đầu tiên ở phía trên.</p></div>`
      }
    `;

    // Events
    container.querySelector("#btnCreateDeck").addEventListener("click", () => {
      const name = (container.querySelector("#newDeckName").value || "").trim();
      const desc = (container.querySelector("#newDeckDesc").value || "").trim();
      if (!name) {
        window.HANYU_UI.toast("Hãy nhập tên cho bộ từ vựng!", "warn");
        return;
      }
      const newDeck = {
        id: "deck_" + Date.now(),
        name,
        level: "CUSTOM",
        description: desc,
        createdAt: Date.now(),
        words: []
      };
      st.customDecks.unshift(newDeck);
      selectedDeckId = newDeck.id;
      window.HANYU_STORE.save();
      window.HANYU_UI.toast(`Đã tạo bộ đề "${name}"!`, "ok");
      renderDecks(container);
    });

    container.querySelector("#btnAiGenerateDeck").addEventListener("click", async () => {
      const topic = (container.querySelector("#aiDeckTopic").value || "").trim();
      const level = container.querySelector("#aiDeckLevel").value;
      const count = Number(container.querySelector("#aiDeckCount").value);
      if (!topic) {
        window.HANYU_UI.toast("Hãy nhập chủ đề hoặc danh sách từ cần AI tạo!", "warn");
        return;
      }
      aiDeckGenerating = true;
      renderDecks(container);
      try {
        const res = await window.HANYU_GEMINI.generateCustomVocab({ topicOrList: topic, level, count });
        const deckId = "deck_ai_" + Date.now();
        const words = (res.words || []).map((w, i) => ({
          id: `${deckId}_w${i}`,
          level,
          topic: res.deckName || topic,
          hanzi: w.hanzi,
          pinyin: w.pinyin,
          meaning: w.meaning,
          pos: w.pos || "Từ vựng",
          example: w.example || "",
          exPinyin: w.exPinyin || "",
          exVi: w.exVi || "",
          tip: w.tip || ""
        }));
        const newDeck = {
          id: deckId,
          name: res.deckName || `AI · ${topic}`,
          level,
          description: res.description || `Tạo bởi Gemini AI (${level})`,
          createdAt: Date.now(),
          words
        };
        st.customDecks.unshift(newDeck);
        selectedDeckId = deckId;
        window.HANYU_STORE.save();
        window.HANYU_SPEECH.playSfx("complete");
        window.HANYU_UI.toast(`Đã tạo bộ "${newDeck.name}" gồm ${words.length} từ!`, "ok");
      } catch (err) {
        window.HANYU_UI.toast(err.message, "err");
      } finally {
        aiDeckGenerating = false;
        renderDecks(container);
      }
    });

    container.querySelectorAll("[data-sel-deck]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedDeckId = btn.dataset.selDeck;
        renderDecks(container);
      });
    });

    if (!activeDeck) return;

    container.querySelector("#btnDeckQuiz").addEventListener("click", () => {
      window.HANYU_UI.navigate("practice", () =>
        window.HANYU_PRACTICE.startSession("vocab", { level: "deck:" + activeDeck.id })
      );
    });
    container.querySelector("#btnDeckListen").addEventListener("click", () => {
      window.HANYU_UI.navigate("practice", () =>
        window.HANYU_PRACTICE.startSession("listen", { level: "deck:" + activeDeck.id })
      );
    });
    container.querySelector("#btnDeckFlashcard").addEventListener("click", () => {
      window.HANYU_STUDY.openDeckInFlashcards(activeDeck.id);
      window.HANYU_UI.navigate("flashcards");
    });
    container.querySelector("#btnDeckAiQuiz").addEventListener("click", () => {
      aiGenPresetDeckId = activeDeck.id;
      aiStudioTab = "generator";
      window.HANYU_UI.navigate("ai-studio");
    });
    container.querySelector("#btnDeleteDeck").addEventListener("click", () => {
      if (!confirm(`Xóa bộ từ vựng "${activeDeck.name}"?`)) return;
      st.customDecks = st.customDecks.filter((d) => d.id !== activeDeck.id);
      selectedDeckId = st.customDecks[0] ? st.customDecks[0].id : null;
      window.HANYU_STORE.save();
      window.HANYU_UI.toast("Đã xóa bộ từ vựng.", "ok");
      renderDecks(container);
    });

    container.querySelector("#btnAddWord").addEventListener("click", () => {
      const hanzi = (container.querySelector("#wHanzi").value || "").trim();
      const pinyin = (container.querySelector("#wPinyin").value || "").trim();
      const meaning = (container.querySelector("#wMeaning").value || "").trim();
      const example = (container.querySelector("#wExample").value || "").trim();
      if (!hanzi || !meaning) {
        window.HANYU_UI.toast("Cần nhập ít nhất Chữ Hán và Nghĩa tiếng Việt!", "warn");
        return;
      }
      activeDeck.words.unshift({
        id: `${activeDeck.id}_${Date.now()}`,
        level: activeDeck.level || "CUSTOM",
        topic: activeDeck.name,
        hanzi,
        pinyin: pinyin || "",
        meaning,
        pos: "Từ vựng",
        example,
        exPinyin: "",
        exVi: "",
        tip: ""
      });
      window.HANYU_STORE.save();
      window.HANYU_UI.toast(`Đã thêm "${hanzi}" vào bộ đề!`, "ok");
      renderDecks(container);
    });

    container.querySelector("#btnToggleBulk").addEventListener("click", () => {
      const area = container.querySelector("#bulkImportArea");
      area.style.display = area.style.display === "none" ? "block" : "none";
    });

    container.querySelector("#btnDoBulkImport").addEventListener("click", () => {
      const text = (container.querySelector("#bulkText").value || "").trim();
      if (!text) return;
      const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      let added = 0;
      lines.forEach((line, i) => {
        const parts = line.split(/\s*\|\s*|\t|,\s*/);
        if (parts.length >= 2) {
          const hanzi = parts[0].trim();
          const pinyin = parts.length >= 3 ? parts[1].trim() : "";
          const meaning = parts.length >= 3 ? parts[2].trim() : parts[1].trim();
          const example = parts[3] ? parts[3].trim() : "";
          if (hanzi && meaning) {
            activeDeck.words.push({
              id: `${activeDeck.id}_b_${Date.now()}_${i}`,
              level: activeDeck.level || "CUSTOM",
              topic: activeDeck.name,
              hanzi,
              pinyin,
              meaning,
              pos: "Từ vựng",
              example,
              exPinyin: "",
              exVi: "",
              tip: ""
            });
            added += 1;
          }
        }
      });
      if (added > 0) {
        window.HANYU_STORE.save();
        window.HANYU_UI.toast(`Đã nhập thành công ${added} từ mới!`, "ok");
        renderDecks(container);
      } else {
        window.HANYU_UI.toast("Không nhận diện được dòng hợp lệ. Dùng dấu | ngăn cách: Chữ Hán | Pinyin | Nghĩa", "warn");
      }
    });

    container.querySelectorAll("[data-speak-w]").forEach((btn) => {
      btn.addEventListener("click", () => window.HANYU_SPEECH.speak(btn.dataset.speakW));
    });

    container.querySelectorAll("[data-write-w]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const w = activeDeck.words[Number(btn.dataset.writeW)];
        if (!w) return;
        const firstHan = (w.hanzi.match(/[\u4e00-\u9fff]/) || [w.hanzi[0]])[0];
        window.HANYU_STUDY.selectWriteChar({
          char: firstHan,
          pinyin: w.pinyin,
          level: "CUSTOM",
          meaning: w.meaning,
          strokes: 0,
          radical: "",
          order: w.tip || ""
        });
        window.HANYU_UI.navigate("writing");
      });
    });

    container.querySelectorAll("[data-del-w]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDeck.words.splice(Number(btn.dataset.delW), 1);
        window.HANYU_STORE.save();
        renderDecks(container);
      });
    });
  }

  /* ================= 2. PHÒNG GIA SƯ & SINH ĐỀ GEMINI AI ================= */
  let aiStudioTab = "generator"; // generator | tutor
  let aiGenLoading = false;
  let aiGenPresetDeckId = "";
  let aiGenPresetTopic = "";
  let aiGenPresetLevel = "HSK1";
  let aiGenPresetWords = null;
  let tutorLoading = false;

  function presetAiGenerator({ topic, level, words }) {
    aiStudioTab = "generator";
    aiGenPresetDeckId = "";
    aiGenPresetTopic = topic || "";
    aiGenPresetLevel = level || "HSK1";
    aiGenPresetWords = words || null;
  }

  function renderAiStudio(container) {
    const st = window.HANYU_STORE.getState();
    const cfg = window.HANYU_GEMINI.getConfig();
    const hasKey = !!cfg.apiKey;
    const decks = st.customDecks || [];
    const aiSets = st.aiSets || [];
    const chat = st.tutorChat || [];

    const keyBanner = !hasKey
      ? `<div class="card" style="margin-bottom:18px; border-left:4px solid var(--amber); background:var(--amber-soft);">
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
            <div>
              <strong class="title-with-ico">${I("key", 16)} Chưa kết nối Gemini API Key</strong>
              <p class="muted-text" style="margin:3px 0 0; color:var(--text);">Nhập API Key miễn phí từ Google AI Studio để kích hoạt Sinh đề tự động, Gia sư giải thích lỗi sai và Chấm nét viết chữ Hán.</p>
            </div>
            <button class="btn btn-primary btn-sm" id="btnOpenSettingsFromAi">Nhập Gemini API Key</button>
          </div>
        </div>`
      : "";

    let tabBody = "";
    if (aiStudioTab === "generator") {
      tabBody = `
        <div class="grid-2" style="align-items:start;">
          <div class="card">
            <div class="card-header">
              <h3 class="card-title title-with-ico">${I("sparkles", 17)} Sinh bộ bài tập mới với Gemini</h3>
              <span class="badge badge-indigo">${esc(cfg.model)}</span>
            </div>

            <label class="field-label" for="aiTopicInput">Chủ đề hoặc điểm ngữ pháp muốn luyện</label>
            <input type="text" id="aiTopicInput" class="input" value="${esc(aiGenPresetTopic)}" placeholder="VD: Đặt món ăn nhà hàng, Hỏi đường, Câu chữ 把, Phân biệt 了 và 过..." />

            <div class="grid-2">
              <div>
                <label class="field-label" for="aiLevelSelect">Trình độ</label>
                <select id="aiLevelSelect" class="input">
                  <option value="HSK0" ${aiGenPresetLevel === "HSK0" ? "selected" : ""}>Nhập môn (Pinyin / cơ bản)</option>
                  <option value="HSK1" ${aiGenPresetLevel === "HSK1" ? "selected" : ""}>HSK 1</option>
                  <option value="HSK2" ${aiGenPresetLevel === "HSK2" ? "selected" : ""}>HSK 2</option>
                  <option value="HSK3" ${aiGenPresetLevel === "HSK3" ? "selected" : ""}>HSK 3</option>
                </select>
              </div>
              <div>
                <label class="field-label" for="aiModeSelect">Dạng bài tập</label>
                <select id="aiModeSelect" class="input">
                  <option value="mixed" selected>Hỗn hợp (Trắc nghiệm + Điền từ + Sắp xếp)</option>
                  <option value="vocab">Trắc nghiệm từ vựng & Pinyin</option>
                  <option value="cloze">Điền từ vào chỗ trống (Ngữ pháp)</option>
                  <option value="scramble">Sắp xếp câu hoàn chỉnh</option>
                </select>
              </div>
            </div>

            <div class="grid-2">
              <div>
                <label class="field-label" for="aiCountSelect">Số câu hỏi</label>
                <select id="aiCountSelect" class="input">
                  <option value="5" selected>5 câu (Nhanh)</option>
                  <option value="8">8 câu (Tiêu chuẩn)</option>
                  <option value="10">10 câu (Chuyên sâu)</option>
                </select>
              </div>
              <div>
                <label class="field-label" for="aiBaseDeckSelect">Gắn bộ từ vựng riêng (tùy chọn)</label>
                <select id="aiBaseDeckSelect" class="input">
                  <option value="">-- Không bắt buộc --</option>
                  ${decks
                    .map(
                      (d) =>
                        `<option value="${esc(d.id)}" ${aiGenPresetDeckId === d.id ? "selected" : ""}>${esc(d.name)} (${d.words.length} từ)</option>`
                    )
                    .join("")}
                </select>
              </div>
            </div>

            <div class="chip-row" style="margin-top:12px; margin-bottom:12px;">
              ${["Giao tiếp đi du lịch", "Mua sắm mặc cả", "Câu chữ 把 & 被", "Lượng từ HSK 1–2", "Phỏng vấn công việc"]
                .map((sug) => `<button type="button" class="chip" data-suggest-topic="${esc(sug)}">${esc(sug)}</button>`)
                .join("")}
            </div>

            <button class="btn btn-primary btn-lg" id="btnRunAiGen" style="width:100%;" ${aiGenLoading ? "disabled" : ""}>
              ${aiGenLoading ? "Gemini đang biên soạn bộ bài tập..." : I("sparkles", 16) + " Tạo bộ bài tập & Làm ngay"}
            </button>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title title-with-ico">${I("folder", 17)} Kho đề AI đã tạo (${aiSets.length})</h3>
            </div>
            ${
              aiSets.length
                ? `<div>
                    ${aiSets
                      .map(
                        (s) => `
                        <div class="vocab-row">
                          <div>
                            <div style="font-weight:700;">${esc(s.title)}</div>
                            <div class="muted-text" style="font-size:12px;">${esc(s.level)} · ${s.questions.length} câu · ${new Date(s.createdAt).toLocaleDateString("vi-VN")}</div>
                          </div>
                          <div class="btn-row" style="gap:6px;">
                            <button class="btn btn-primary btn-sm" data-play-aiset="${esc(s.id)}">Làm bài</button>
                            <button class="icon-btn" data-del-aiset="${esc(s.id)}" title="Xóa đề">${I("x", 15)}</button>
                          </div>
                        </div>`
                      )
                      .join("")}
                  </div>`
                : `<div class="empty-state">
                    <div style="margin-bottom:8px; color:var(--indigo);">${I("sparkles", 34)}</div>
                    <p>Chưa có bộ đề AI nào. Nhập một chủ đề bên trái để Gemini soạn đề trắc nghiệm, điền từ và sắp xếp câu hoàn toàn mới!</p>
                  </div>`
            }
          </div>
        </div>
      `;
    } else {
      tabBody = `
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title title-with-ico">${I("graduation", 18)} Hỏi đáp Gia sư Tiếng Trung AI</h3>
              <p class="muted-text" style="margin:2px 0 0; font-size:12.5px;">Hỏi phân biệt từ đồng nghĩa, sửa câu bạn tự đặt, hoặc nhờ dịch câu tự nhiên như người bản xứ.</p>
            </div>
            ${chat.length ? `<button class="btn btn-soft btn-sm" id="btnClearChat">Xóa lịch sử</button>` : ""}
          </div>

          <div class="chip-row">
            ${[
              "Phân biệt 一点儿 và 有点儿 kèm ví dụ dễ nhớ",
              "Sửa giúp tôi câu này: 我昨天去商店买了很多水果了",
              "Khi nào dùng 的, 地, 得 trong tiếng Trung?",
              "Cho 5 câu giao tiếp lịch sự khi đi ăn nhà hàng Trung Quốc"
            ]
              .map((q) => `<button type="button" class="chip" data-quick-ask="${esc(q)}">${esc(q)}</button>`)
              .join("")}
          </div>

          <div class="chat-box" id="tutorChatBox">
            ${
              chat.length
                ? chat
                    .map(
                      (m) => `<div class="chat-msg ${m.role === "user" ? "user" : "ai"}">${esc(m.text)}</div>`
                    )
                    .join("")
                : `<div class="chat-msg ai">你好！(Nǐ hǎo!) Chào bạn, mình là Gia sư Tiếng Trung của Tiếng Trung San San. Bạn đang thắc mắc điểm ngữ pháp, cách phát âm hay muốn mình sửa câu tiếng Trung nào? Cứ hỏi nhé!</div>`
            }
            ${tutorLoading ? `<div class="chat-msg ai">Gia sư AI đang soạn câu trả lời...</div>` : ""}
          </div>

          <div class="input-row">
            <input type="text" id="tutorInput" class="input" placeholder="Nhập câu hỏi ngữ pháp hoặc câu tiếng Trung cần sửa..." ${tutorLoading ? "disabled" : ""} />
            <button class="btn btn-primary" id="btnSendTutor" ${tutorLoading ? "disabled" : ""}>Gửi</button>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="title-with-ico">${I("sparkles", 24)} Phòng AI Gia Sư & Tự Sinh Đề Thi (Gemini)</h2>
          <p>Tạo đề luyện tập không giới hạn theo đúng chủ đề bạn thích và hỏi đáp ngữ pháp 24/7.</p>
        </div>
      </div>

      ${keyBanner}

      <div class="tabs">
        <button class="tab-btn ${aiStudioTab === "generator" ? "active" : ""}" data-aitab="generator">${I("sparkles", 14)} Tạo bộ bài tập AI</button>
        <button class="tab-btn ${aiStudioTab === "tutor" ? "active" : ""}" data-aitab="tutor">${I("graduation", 14)} Trò chuyện Gia sư AI</button>
      </div>

      ${tabBody}
    `;

    const openSet = container.querySelector("#btnOpenSettingsFromAi");
    if (openSet) openSet.addEventListener("click", () => window.HANYU_UI.openSettings());

    container.querySelectorAll("[data-aitab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        aiStudioTab = btn.dataset.aitab;
        renderAiStudio(container);
      });
    });

    if (aiStudioTab === "generator") {
      container.querySelectorAll("[data-suggest-topic]").forEach((btn) => {
        btn.addEventListener("click", () => {
          container.querySelector("#aiTopicInput").value = btn.dataset.suggestTopic;
        });
      });

      container.querySelector("#btnRunAiGen").addEventListener("click", async () => {
        const topic = (container.querySelector("#aiTopicInput").value || "").trim();
        const level = container.querySelector("#aiLevelSelect").value;
        const mode = container.querySelector("#aiModeSelect").value;
        const count = Number(container.querySelector("#aiCountSelect").value);
        const deckId = container.querySelector("#aiBaseDeckSelect").value;
        const deck = decks.find((d) => d.id === deckId);

        aiGenLoading = true;
        renderAiStudio(container);
        try {
          const result = await window.HANYU_GEMINI.generateExerciseSet({
            topic: topic || (deck ? deck.name : "Giao tiếp tiếng Trung hằng ngày"),
            level,
            mode,
            count,
            customWords: deck ? deck.words : aiGenPresetWords
          });
          const aiSet = {
            id: "aiset_" + Date.now(),
            title: result.title || topic || "Bài tập Gemini AI",
            level: result.level || level,
            createdAt: Date.now(),
            questions: result.questions
          };
          st.aiSets.unshift(aiSet);
          if (st.aiSets.length > 30) st.aiSets.length = 30;
          window.HANYU_STORE.save();
          aiGenPresetDeckId = "";
          aiGenPresetTopic = "";
          aiGenPresetWords = null;
          window.HANYU_SPEECH.playSfx("complete");
          window.HANYU_UI.toast(`Đã sinh bộ đề "${aiSet.title}" (${aiSet.questions.length} câu)!`, "ok");
          window.HANYU_UI.navigate("practice", () =>
            window.HANYU_PRACTICE.startSession("ai", { aiSet })
          );
        } catch (err) {
          window.HANYU_UI.toast(err.message, "err");
        } finally {
          aiGenLoading = false;
          if (document.querySelector('[data-view="ai-studio"].active')) {
            renderAiStudio(container);
          }
        }
      });

      container.querySelectorAll("[data-play-aiset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const found = aiSets.find((x) => x.id === btn.dataset.playAiset);
          if (found) {
            window.HANYU_UI.navigate("practice", () =>
              window.HANYU_PRACTICE.startSession("ai", { aiSet: found })
            );
          }
        });
      });

      container.querySelectorAll("[data-del-aiset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          st.aiSets = st.aiSets.filter((x) => x.id !== btn.dataset.delAiset);
          window.HANYU_STORE.save();
          renderAiStudio(container);
        });
      });
    } else {
      const chatBox = container.querySelector("#tutorChatBox");
      if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;

      const sendMsg = async (textOverride) => {
        const inp = container.querySelector("#tutorInput");
        const msg = (textOverride !== undefined ? textOverride : inp.value).trim();
        if (!msg || tutorLoading) return;
        st.tutorChat.push({ role: "user", text: msg, at: Date.now() });
        tutorLoading = true;
        renderAiStudio(container);
        try {
          const reply = await window.HANYU_GEMINI.chatTutor({
            message: msg,
            history: st.tutorChat.slice(0, -1)
          });
          st.tutorChat.push({ role: "ai", text: reply, at: Date.now() });
          if (st.tutorChat.length > 40) st.tutorChat = st.tutorChat.slice(-40);
          window.HANYU_STORE.save();
        } catch (err) {
          st.tutorChat.push({ role: "ai", text: "⚠️ " + err.message, at: Date.now() });
        } finally {
          tutorLoading = false;
          renderAiStudio(container);
        }
      };

      container.querySelector("#btnSendTutor").addEventListener("click", () => sendMsg());
      container.querySelector("#tutorInput").addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          sendMsg();
        }
      });
      container.querySelectorAll("[data-quick-ask]").forEach((btn) => {
        btn.addEventListener("click", () => sendMsg(btn.dataset.quickAsk));
      });
      const clr = container.querySelector("#btnClearChat");
      if (clr) {
        clr.addEventListener("click", () => {
          st.tutorChat = [];
          window.HANYU_STORE.save();
          renderAiStudio(container);
        });
      }
    }
  }

  return {
    renderDecks,
    renderAiStudio,
    presetAiGenerator
  };
})();

/* ==========================================================================
   Hán Ngữ Studio — Nhập môn Pinyin, Tập viết Chữ Hán & Flashcard SRS
   ========================================================================== */

window.HANYU_STUDY = (function () {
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

  /* ================= 1. NHẬP MÔN & PINYIN LAB ================= */
  let foundTab = "tones"; // tones | pinyin | radicals
  let activePinyinItem = window.HANYU_DATA.PINYIN_INITIALS[0];

  function renderFoundations(container) {
    const D = window.HANYU_DATA;

    const toneSvg = `
      <!-- SVG 4 Thanh điệu chuẩn -->
      <svg viewBox="0 0 440 128" style="width:100%; max-width:560px; display:block; margin:6px auto 0; font-family:var(--font-pinyin);">
        <line x1="26" y1="26" x2="424" y2="26" stroke="var(--border)" stroke-dasharray="4 4" />
        <line x1="26" y1="64" x2="424" y2="64" stroke="var(--border)" stroke-dasharray="4 4" />
        <line x1="26" y1="102" x2="424" y2="102" stroke="var(--border)" stroke-dasharray="4 4" />
        <text x="8" y="30" font-size="11" font-weight="600" fill="var(--text-soft)">5</text>
        <text x="8" y="68" font-size="11" font-weight="600" fill="var(--text-soft)">3</text>
        <text x="8" y="106" font-size="11" font-weight="600" fill="var(--text-soft)">1</text>
        <!-- Tone 1: 55 -->
        <path d="M 38 28 L 114 28" stroke="var(--tone-1)" stroke-width="4.5" stroke-linecap="round" fill="none"/>
        <text x="76" y="16" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--tone-1)">1 · mā (55)</text>
        <!-- Tone 2: 35 -->
        <path d="M 140 66 Q 176 46 214 28" stroke="var(--tone-2)" stroke-width="4.5" stroke-linecap="round" fill="none"/>
        <text x="177" y="16" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--tone-2)">2 · má (35)</text>
        <!-- Tone 3: 214 -->
        <path d="M 240 74 Q 272 108 314 44" stroke="var(--tone-3)" stroke-width="4.5" stroke-linecap="round" fill="none"/>
        <text x="277" y="16" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--tone-3)">3 · mǎ (214)</text>
        <!-- Tone 4: 51 -->
        <path d="M 342 28 L 414 100" stroke="var(--tone-4)" stroke-width="4.5" stroke-linecap="round" fill="none"/>
        <text x="378" y="16" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--tone-4)">4 · mà (51)</text>
      </svg>
    `;

    let bodyHtml = "";
    if (foundTab === "tones") {
      bodyHtml = `
        <div class="card" style="margin-bottom:18px;">
          <div class="card-header">
            <h3 class="card-title">Biểu đồ cao độ 4 Thanh điệu chuẩn (Thang 5 bậc Triệu Nguyên Nhậm)</h3>
            <button class="btn btn-primary btn-sm" id="btnStartToneDrill">${I("headphones", 15)} Luyện phân biệt thanh điệu →</button>
          </div>
          ${toneSvg}
        </div>

        <div class="tone-grid">
          ${D.TONES.map(
            (t) => `
            <div class="tone-card" style="border-top-color:${t.color};" data-speak="${esc(t.example.hanzi)}">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="tone-mark-symbol" style="color:${t.color};">${esc(t.symbol || "")} · ${t.contour}</span>
                <span style="color:var(--text-muted);">${I("volume", 15)}</span>
              </div>
              <div class="tone-char" style="color:${t.color}; margin-top:8px;">${esc(t.example.hanzi)}</div>
              <div class="tone-py pinyin-text" style="color:${t.color};">${esc(t.example.pinyin)} <span style="font-family:var(--font-ui); font-size:13px; color:var(--text-muted); font-weight:500;">(${esc(t.example.meaning)})</span></div>
              <div style="font-weight:700; font-size:13px; margin:8px 0 4px;">${esc(t.name)}</div>
              <div class="muted-text" style="font-size:12.5px;">${esc(t.desc)}</div>
              <div style="font-size:12px; margin-top:6px; color:var(--indigo);">${I("bulb", 13)} ${esc(t.viTip)}</div>
            </div>`
          ).join("")}
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title title-with-ico">${I("ruler", 17)} Quy tắc biến điệu chuẩn cần nhớ</h3>
          </div>
          <div class="grid-3">
            <div class="kpi-card">
              <div style="font-weight:700; margin-bottom:4px;">1. Hai Thanh 3 đi liền nhau</div>
              <div class="muted-text" style="font-size:13px;">Chữ thứ nhất đổi sang <strong>Thanh 2</strong>.<br/>VD: 你好 (<span class="pinyin-text">nǐ hǎo → <strong>ní hǎo</strong></span>).</div>
            </div>
            <div class="kpi-card">
              <div style="font-weight:700; margin-bottom:4px;">2. Biến điệu của 不 (<span class="pinyin-text">bù</span>)</div>
              <div class="muted-text" style="font-size:13px;">Trước Thanh 4 đọc thành <strong class="pinyin-text">bú</strong>.<br/>VD: 不是 (<span class="pinyin-text">bú shì</span>), 不客气 (<span class="pinyin-text">bú kèqi</span>).</div>
            </div>
            <div class="kpi-card">
              <div style="font-weight:700; margin-bottom:4px;">3. Biến điệu của 一 (<span class="pinyin-text">yī</span>)</div>
              <div class="muted-text" style="font-size:13px;">Trước Thanh 4 đọc <strong class="pinyin-text">yí</strong> (一个 <span class="pinyin-text">yí gè</span>); trước Thanh 1/2/3 đọc <strong class="pinyin-text">yì</strong> (一杯 <span class="pinyin-text">yì bēi</span>).</div>
            </div>
          </div>
        </div>
      `;
    } else if (foundTab === "pinyin") {
      bodyHtml = `
        <div class="card" style="margin-bottom:18px; border-left:4px solid var(--accent);">
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px;">
            <div>
              <span class="badge badge-red">Mẹo phát âm cho người Việt</span>
              <div style="display:flex; align-items:baseline; gap:12px; margin-top:6px;">
                <span class="pinyin-text" style="font-size:32px; font-weight:800; color:var(--accent);">${esc(activePinyinItem.symbol)}</span>
                <span style="font-family:var(--font-zh); font-size:28px;">${esc(activePinyinItem.sample)}</span>
                <span style="font-size:18px;">(${pyHtml(activePinyinItem.pinyin)})</span>
              </div>
              <p style="margin:6px 0 0; font-size:14px;">${esc(activePinyinItem.tip)}</p>
            </div>
            <div class="btn-row">
              <button class="btn btn-primary btn-sm" id="btnSpeakActivePy">${I("volume", 15)} Nghe mẫu</button>
              <button class="btn btn-outline btn-sm" id="btnSpeakActivePySlow">${I("gauge", 15)} Chậm (0.65×)</button>
            </div>
          </div>
        </div>

        <div class="card" style="margin-bottom:18px;">
          <div class="card-header"><h3 class="card-title">21 Thanh mẫu (Phụ âm đầu · 声母) — Bấm từng ô để nghe</h3></div>
          <div class="pinyin-grid">
            ${D.PINYIN_INITIALS.map(
              (item, idx) => `
              <button class="pinyin-tile ${activePinyinItem.symbol === item.symbol ? "active" : ""}" data-py-type="init" data-py-idx="${idx}">
                <div class="sym pinyin-text">${esc(item.symbol)}</div>
                <div class="zh">${esc(item.sample)}</div>
                <div class="py pinyin-text">${esc(item.pinyin)}</div>
              </button>`
            ).join("")}
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">16 Vận mẫu cốt lõi (Nguyên âm · 韵母)</h3></div>
          <div class="pinyin-grid">
            ${D.PINYIN_FINALS.map(
              (item, idx) => `
              <button class="pinyin-tile ${activePinyinItem.symbol === item.symbol ? "active" : ""}" data-py-type="final" data-py-idx="${idx}">
                <div class="sym pinyin-text">${esc(item.symbol)}</div>
                <div class="zh">${esc(item.sample)}</div>
                <div class="py pinyin-text">${esc(item.pinyin)}</div>
              </button>`
            ).join("")}
          </div>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="card" style="margin-bottom:16px;">
          <p class="muted-text" style="margin:0;">
            ${I("bulb", 15)} <strong>Bí quyết nhận diện chữ Hán nhanh:</strong> Hơn 80% chữ Hán là chữ hình thanh (gồm 1 bộ thủ gợi ý <em>nghĩa</em> + 1 phần gợi <em>âm đọc</em>).
            Nắm vững 24 bộ thủ phổ biến nhất này giúp bạn đoán nghĩa từ mới cực nhanh!
          </p>
        </div>
        <div class="grid-3">
          ${D.RADICALS.map(
            (r) => `
            <div class="radical-card">
              <div class="radical-glyph">${esc(r.char)}</div>
              <div>
                <div style="font-weight:700; font-size:14.5px;">${esc(r.name)} <span class="badge">${r.strokes} nét</span></div>
                <div style="font-size:13px; color:var(--accent); font-weight:600; margin:2px 0;">Nghĩa: ${esc(r.meaning)}</div>
                <div class="muted-text" style="font-size:12.5px;">VD: ${esc(r.examples)}</div>
              </div>
            </div>`
          ).join("")}
        </div>
      `;
    }

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="title-with-ico">${I("music", 24)} Nhập môn Tiếng Trung: Thanh điệu, Pinyin & Bộ thủ</h2>
          <p>Nền tảng vững chắc cho người mới bắt đầu — bấm vào từng thẻ để nghe phát âm chuẩn.</p>
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${foundTab === "tones" ? "active" : ""}" data-ftab="tones">1. Bốn Thanh điệu</button>
        <button class="tab-btn ${foundTab === "pinyin" ? "active" : ""}" data-ftab="pinyin">2. Bảng Pinyin tương tác</button>
        <button class="tab-btn ${foundTab === "radicals" ? "active" : ""}" data-ftab="radicals">3. 24 Bộ thủ chữ Hán</button>
      </div>

      ${bodyHtml}
    `;

    container.querySelectorAll("[data-ftab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        foundTab = btn.dataset.ftab;
        renderFoundations(container);
      });
    });

    container.querySelectorAll("[data-speak]").forEach((el) => {
      el.addEventListener("click", () => window.HANYU_SPEECH.speak(el.dataset.speak));
    });

    const btnToneDrill = container.querySelector("#btnStartToneDrill");
    if (btnToneDrill) {
      btnToneDrill.addEventListener("click", () => {
        window.HANYU_UI.navigate("practice", () => window.HANYU_PRACTICE.startSession("tones"));
      });
    }

    container.querySelectorAll("[data-py-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const list = btn.dataset.pyType === "init" ? D.PINYIN_INITIALS : D.PINYIN_FINALS;
        activePinyinItem = list[Number(btn.dataset.pyIdx)];
        window.HANYU_SPEECH.speak(activePinyinItem.sample);
        renderFoundations(container);
      });
    });

    const sp1 = container.querySelector("#btnSpeakActivePy");
    if (sp1) sp1.addEventListener("click", () => window.HANYU_SPEECH.speak(activePinyinItem.sample));
    const sp2 = container.querySelector("#btnSpeakActivePySlow");
    if (sp2) sp2.addEventListener("click", () => window.HANYU_SPEECH.speak(activePinyinItem.sample, { slow: true }));
  }

  /* ================= 2. TẬP VIẾT CHỮ HÁN (WRITING STUDIO) ================= */
  let writeLevel = "ALL";
  let activeWriteItem = window.HANYU_DATA.WRITING_CHARS[0];
  let padInstance = null;
  let padOpts = { gridStyle: "mizige", showGhost: true, inkColor: "#1C1917", brushWidth: 11 };
  let aiGradeText = "";
  let aiGradeLoading = false;

  function selectWriteChar(charObj) {
    activeWriteItem = charObj;
    aiGradeText = "";
    aiGradeLoading = false;
  }

  function renderWriting(container) {
    const st = window.HANYU_STORE.getState();
    const masteredSet = new Set(st.stats.writingMastered || []);
    let chars = window.HANYU_DATA.WRITING_CHARS;
    if (writeLevel !== "ALL") {
      chars = chars.filter((c) => c.level === writeLevel);
    }
    const isMastered = masteredSet.has(activeWriteItem.char);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="title-with-ico">${I("pen", 24)} Phòng Tập Viết Chữ Hán (米字格)</h2>
          <p>Luyện tô nét trực tiếp bằng chuột hoặc cảm ứng theo quy tắc bút thuận chuẩn.</p>
        </div>
        <div class="badge badge-jade">${I("check", 13)} Đã thành thạo: ${masteredSet.size} chữ</div>
      </div>

      <div class="writing-layout">
        <!-- Cột trái: Bảng vẽ -->
        <div class="canvas-stage">
          <div class="mizige-frame">
            <canvas id="hanziPad" width="320" height="320"></canvas>
          </div>

          <div class="btn-row" style="justify-content:center; width:100%;">
            <button class="btn btn-outline btn-sm" id="btnPadUndo">${I("undo", 14)} Hoàn tác</button>
            <button class="btn btn-outline btn-sm" id="btnPadClear">${I("trash", 14)} Xóa</button>
            <button class="btn btn-outline btn-sm" id="btnPadReplay">${I("play", 14)} Xem lại nét</button>
          </div>

          <div class="card" style="width:100%; padding:14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; font-size:13px;">
              <span>Số nét bạn đã vẽ: <strong id="padStrokeCount" style="color:var(--accent);">0</strong> / ${activeWriteItem.strokes || "?"}</span>
              <label style="display:flex; align-items:center; gap:6px; cursor:pointer;">
                <input type="checkbox" id="chkPadGhost" ${padOpts.showGhost ? "checked" : ""} /> Bóng mẫu
              </label>
            </div>

            <div class="btn-row" style="justify-content:space-between; font-size:12.5px;">
              <select id="selPadGrid" class="input" style="width:auto; padding:5px 8px; font-size:12.5px;">
                <option value="mizige" ${padOpts.gridStyle === "mizige" ? "selected" : ""}>Lưới Mễ tự (米字格)</option>
                <option value="tianzige" ${padOpts.gridStyle === "tianzige" ? "selected" : ""}>Lưới Điền tự (田字格)</option>
                <option value="none" ${padOpts.gridStyle === "none" ? "selected" : ""}>Ô trắng</option>
              </select>

              <div class="btn-row" style="gap:6px;">
                ${["#1C1917", "#C83E2B", "#24578A"]
                  .map(
                    (col) =>
                      `<button type="button" data-ink="${col}" style="width:22px; height:22px; border-radius:50%; background:${col}; border:2px solid ${
                        padOpts.inkColor === col ? "var(--amber)" : "var(--border)"
                      }; cursor:pointer;" title="Chọn màu mực"></button>`
                  )
                  .join("")}
              </div>
            </div>

            <div style="margin-top:12px;">
              <button class="btn btn-indigo" style="width:100%;" id="btnAiGradeWriting" ${aiGradeLoading ? "disabled" : ""}>
                ${aiGradeLoading ? "Gemini AI đang chấm nét chữ..." : I("sparkles", 15) + " Nhờ Gemini AI chấm chữ vừa viết"}
              </button>
              ${aiGradeText ? `<div class="ai-explain-box" style="margin-top:10px;">${esc(aiGradeText)}</div>` : ""}
            </div>
          </div>
        </div>

        <!-- Cột phải: Thông tin chữ + Chọn chữ -->
        <div style="display:flex; flex-direction:column; gap:16px;">
          <div class="card">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:14px;">
              <div style="display:flex; gap:16px; align-items:center;">
                <div style="width:82px; height:82px; border-radius:16px; background:var(--accent-soft); color:var(--accent); font-family:var(--font-zh); font-size:52px; display:grid; place-items:center; flex-shrink:0;">
                  ${esc(activeWriteItem.char)}
                </div>
                <div>
                  <div class="btn-row" style="gap:8px; margin-bottom:4px;">
                    <span style="font-size:22px; font-weight:700;">${pyHtml(activeWriteItem.pinyin)}</span>
                    <span class="badge badge-red">${esc(activeWriteItem.level)}</span>
                    ${activeWriteItem.strokes ? `<span class="badge">${activeWriteItem.strokes} nét</span>` : ""}
                    ${activeWriteItem.radical ? `<span class="badge badge-amber">Bộ ${esc(activeWriteItem.radical)}</span>` : ""}
                  </div>
                  <div style="font-size:16px; font-weight:700;">${esc(activeWriteItem.meaning)}</div>
                  ${activeWriteItem.example ? `<div class="muted-text" style="font-size:13px; margin-top:2px;">Ví dụ: ${esc(activeWriteItem.example)}</div>` : ""}
                </div>
              </div>

              <div class="btn-row">
                <button class="btn btn-outline btn-sm" id="btnSpeakWriteChar">${I("volume", 15)} Phát âm</button>
                <button class="btn ${isMastered ? "btn-jade" : "btn-soft"} btn-sm" id="btnToggleWriteMastered">
                  ${isMastered ? I("check", 14) + " Đã thuộc nét" : I("plus", 14) + " Đánh dấu thuộc"}
                </button>
              </div>
            </div>

            ${
              activeWriteItem.order
                ? `<div class="inline-notice" style="margin-top:14px;">
                    <strong>Hướng dẫn bút thuận:</strong> ${esc(activeWriteItem.order)}
                  </div>`
                : ""
            }

            <div class="inline-notice" style="margin-top:10px; background:var(--bg); font-size:12.5px;">
              <strong>7 Quy tắc vàng viết chữ Hán:</strong> Ngang trước sổ sau · Phẩy trước mác sau · Trên trước dưới sau · Trái trước phải sau · Ngoài trước trong sau · Vào nhà trước đóng cửa sau · Giữa trước hai bên sau.
            </div>
          </div>

          <div class="card">
            <div class="card-header" style="margin-bottom:10px; flex-wrap:wrap;">
              <h3 class="card-title">Chọn chữ để luyện viết</h3>
              <div class="input-row" style="max-width:300px; flex:1; min-width:220px;">
                <input type="text" id="customCharInput" class="input" style="padding:6px 10px; font-size:13px;" placeholder="Gõ chữ Hán (vd: 谢, 龙)" maxlength="4" />
                <button class="btn btn-primary btn-sm" id="btnPracticeCustomChar" style="white-space:nowrap; flex-shrink:0;">Tập viết</button>
              </div>
            </div>

            <div class="chip-row" style="margin-bottom:12px;">
              ${["ALL", "HSK0", "HSK1", "HSK2", "HSK3"]
                .map(
                  (lv) =>
                    `<button class="chip ${writeLevel === lv ? "active" : ""}" data-wlvl="${lv}">${lv === "ALL" ? "Tất cả" : lv === "HSK0" ? "Nhập môn" : lv}</button>`
                )
                .join("")}
            </div>

            <div class="char-picker-grid">
              ${chars
                .map(
                  (c) => `
                  <button class="char-pick-btn ${c.char === activeWriteItem.char ? "active" : ""} ${masteredSet.has(c.char) ? "mastered" : ""}" data-wchar="${esc(c.char)}" title="${esc(c.pinyin)} - ${esc(c.meaning)}">
                    ${esc(c.char)}
                  </button>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    `;

    // Khởi tạo Canvas
    const canvasEl = container.querySelector("#hanziPad");
    padInstance = new window.HanziCanvas(canvasEl, {
      onStrokeChange: (count) => {
        const el = document.getElementById("padStrokeCount");
        if (el) el.textContent = String(count);
      }
    });
    padInstance.setOptions(padOpts);
    padInstance.setTarget(activeWriteItem.char);

    // Events
    container.querySelector("#btnPadUndo").addEventListener("click", () => padInstance.undo());
    container.querySelector("#btnPadClear").addEventListener("click", () => {
      padInstance.clear();
      aiGradeText = "";
      const box = container.querySelector(".ai-explain-box");
      if (box) box.remove();
    });
    container.querySelector("#btnPadReplay").addEventListener("click", () => padInstance.replay());
    container.querySelector("#chkPadGhost").addEventListener("change", (e) => {
      padOpts.showGhost = e.target.checked;
      padInstance.setOptions({ showGhost: padOpts.showGhost });
    });
    container.querySelector("#selPadGrid").addEventListener("change", (e) => {
      padOpts.gridStyle = e.target.value;
      padInstance.setOptions({ gridStyle: padOpts.gridStyle });
    });
    container.querySelectorAll("[data-ink]").forEach((btn) => {
      btn.addEventListener("click", () => {
        padOpts.inkColor = btn.dataset.ink;
        padInstance.setOptions({ inkColor: padOpts.inkColor });
        container.querySelectorAll("[data-ink]").forEach((b) => {
          b.style.borderColor = b.dataset.ink === padOpts.inkColor ? "var(--amber)" : "var(--border)";
        });
      });
    });

    container.querySelector("#btnSpeakWriteChar").addEventListener("click", () => {
      window.HANYU_SPEECH.speak(activeWriteItem.char);
    });

    container.querySelector("#btnToggleWriteMastered").addEventListener("click", () => {
      const nowMastered = window.HANYU_STORE.toggleWritingMastered(activeWriteItem.char);
      window.HANYU_SPEECH.playSfx(nowMastered ? "correct" : "click");
      window.HANYU_UI.refreshHeader();
      renderWriting(container);
    });

    container.querySelectorAll("[data-wlvl]").forEach((btn) => {
      btn.addEventListener("click", () => {
        writeLevel = btn.dataset.wlvl;
        renderWriting(container);
      });
    });

    container.querySelectorAll("[data-wchar]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = window.HANYU_DATA.WRITING_CHARS.find((c) => c.char === btn.dataset.wchar);
        if (found) {
          selectWriteChar(found);
          window.HANYU_SPEECH.speak(found.char);
          renderWriting(container);
        }
      });
    });

    container.querySelector("#btnPracticeCustomChar").addEventListener("click", () => {
      const val = (container.querySelector("#customCharInput").value || "").trim();
      const firstHan = (val.match(/[\u4e00-\u9fff]/) || [])[0];
      if (!firstHan) {
        window.HANYU_UI.toast("Hãy nhập ít nhất 1 chữ Hán (ví dụ: 谢, 龙, 学)!", "warn");
        return;
      }
      const existing = window.HANYU_DATA.WRITING_CHARS.find((c) => c.char === firstHan);
      if (existing) {
        selectWriteChar(existing);
      } else {
        selectWriteChar({
          char: firstHan,
          pinyin: "Chữ tự chọn",
          level: "CUSTOM",
          meaning: "Luyện viết tự do",
          strokes: 0,
          radical: "",
          order: "Áp dụng 7 quy tắc bút thuận cơ bản (Ngang trước sổ sau, trên trước dưới sau, trái trước phải sau)."
        });
      }
      window.HANYU_SPEECH.speak(firstHan);
      renderWriting(container);
    });

    container.querySelector("#btnAiGradeWriting").addEventListener("click", async () => {
      if (!padInstance || padInstance.getStrokeCount() === 0) {
        window.HANYU_UI.toast("Hãy vẽ chữ Hán vào ô trước khi nhờ AI chấm điểm nhé!", "warn");
        return;
      }
      const b64 = padInstance.exportInkPngBase64();
      aiGradeLoading = true;
      aiGradeText = "";
      // Không re-render cả canvas kẻo mất nét đang vẽ! Cập nhật nhẹ nút & hộp kết quả
      const btn = container.querySelector("#btnAiGradeWriting");
      btn.disabled = true;
      btn.textContent = "Gemini AI đang chấm nét chữ...";
      try {
        const result = await window.HANYU_GEMINI.gradeHandwriting({
          targetChar: activeWriteItem.char,
          pinyin: activeWriteItem.pinyin,
          meaning: activeWriteItem.meaning,
          canvasBase64Png: b64
        });
        aiGradeText = result;
        window.HANYU_SPEECH.playSfx("correct");
      } catch (err) {
        aiGradeText = "Lỗi: " + err.message;
      } finally {
        aiGradeLoading = false;
        btn.disabled = false;
        btn.innerHTML = I("sparkles", 15) + " Nhờ Gemini AI chấm chữ vừa viết";
        let box = container.querySelector(".ai-explain-box");
        if (!box) {
          box = document.createElement("div");
          box.className = "ai-explain-box";
          box.style.marginTop = "10px";
          btn.parentElement.appendChild(box);
        }
        box.textContent = aiGradeText;
      }
    });
  }

  /* ================= 3. FLASHCARD SRS THÔNG MINH ================= */
  let fcFilter = "DUE"; // DUE | ALL | HSK0 | HSK1 | HSK2 | HSK3 | deck:<id>
  let fcQueue = [];
  let fcIdx = 0;
  let fcFlipped = false;

  function buildFlashcardQueue(filter) {
    fcFilter = filter || fcFilter;
    const st = window.HANYU_STORE.getState();
    const now = Date.now();
    let list = [];

    if (fcFilter === "DUE") {
      const all = window.HANYU_STORE.getAllVocab();
      list = all.filter((w) => {
        const rec = st.srs[w.id];
        return !rec || rec.nextReview <= now;
      });
    } else if (fcFilter === "ALL") {
      list = window.HANYU_STORE.getAllVocab();
    } else if (fcFilter.startsWith("deck:")) {
      const deckId = fcFilter.slice(5);
      const deck = (st.customDecks || []).find((d) => d.id === deckId);
      list = deck ? deck.words.slice() : [];
    } else {
      list = window.HANYU_DATA.VOCAB.filter((w) => w.level === fcFilter);
    }

    // Ưu tiên từ chưa thuộc (box thấp) lên trước
    list.sort((a, b) => {
      const ba = (st.srs[a.id] && st.srs[a.id].box) || 0;
      const bb = (st.srs[b.id] && st.srs[b.id].box) || 0;
      return ba - bb;
    });

    fcQueue = list.slice(0, 30);
    fcIdx = 0;
    fcFlipped = false;
  }

  function renderFlashcards(container, forceRebuild) {
    if (forceRebuild || !fcQueue.length) {
      buildFlashcardQueue(fcFilter);
    }
    const st = window.HANYU_STORE.getState();
    const decks = st.customDecks || [];
    const word = fcQueue[fcIdx];

    const filters = [
      { id: "DUE", label: "Cần ôn hôm nay" },
      { id: "HSK0", label: "Nhập môn" },
      { id: "HSK1", label: "HSK 1" },
      { id: "HSK2", label: "HSK 2" },
      { id: "HSK3", label: "HSK 3" },
      { id: "ALL", label: "Tất cả từ" },
      ...decks.map((d) => ({ id: "deck:" + d.id, label: d.name }))
    ];

    let cardSection = "";
    if (!word) {
      cardSection = `
        <div class="card empty-state">
          <div style="width:62px; height:62px; margin:0 auto 12px; border-radius:18px; background:var(--jade-soft); color:var(--jade); display:grid; place-items:center;">${I("checkCircle", 30)}</div>
          <h3>Bạn đã ôn hết thẻ trong bộ này!</h3>
          <p>Chọn một trình độ khác hoặc quay lại sau khi đến lịch ôn tập SRS.</p>
          <button class="btn btn-primary" id="btnFcReloadAll">Ôn lại toàn bộ từ vựng</button>
        </div>`;
    } else {
      const srsInfo = st.srs[word.id] || { box: 0, correct: 0, wrong: 0 };
      const firstHan = (word.hanzi.match(/[\u4e00-\u9fff]/) || [""])[0];

      cardSection = `
        <div style="text-align:center; margin-bottom:8px; font-size:13px; color:var(--text-muted);">
          Thẻ <strong>${fcIdx + 1} / ${fcQueue.length}</strong> · Mức ghi nhớ: <span class="badge badge-jade">Box ${srsInfo.box}/5</span> · Phím tắt: <strong>Space</strong> lật thẻ · <strong>1–4</strong> đánh giá · <strong>A</strong> nghe
        </div>

        <div class="flashcard-scene">
          <div class="flashcard-inner ${fcFlipped ? "flipped" : ""}" id="flashcardCard">
            <!-- Mặt trước -->
            <div class="flashcard-face flashcard-front">
              <span class="badge badge-red" style="position:absolute; top:18px; left:20px;">${esc(word.level || "HSK")} · ${esc(word.topic || "Từ vựng")}</span>
              <button class="icon-btn" id="btnFcSpeakFront" style="position:absolute; top:14px; right:16px;" title="Phát âm (A)">${I("volume", 16)}</button>
              <div style="font-family:var(--font-zh); font-size:68px; line-height:1.2;">${esc(word.hanzi)}</div>
              <div class="muted-text" style="margin-top:16px; font-size:13px;">Bấm vào thẻ (hoặc Space) để xem Pinyin & Nghĩa</div>
            </div>

            <!-- Mặt sau -->
            <div class="flashcard-face flashcard-back">
              <div style="width:100%; display:flex; justify-content:space-between; align-items:center;">
                <span class="badge badge-indigo">${esc(word.pos || "Từ vựng")}</span>
                <div class="btn-row" style="gap:6px;">
                  <button class="btn btn-soft btn-sm" id="btnFcSpeakBack">${I("volume", 14)} Nghe từ</button>
                  ${word.example ? `<button class="btn btn-soft btn-sm" id="btnFcSpeakEx">${I("message", 14)} Ví dụ</button>` : ""}
                </div>
              </div>

              <div style="margin:8px 0;">
                <div style="font-family:var(--font-zh); font-size:40px; line-height:1.15;">${esc(word.hanzi)}</div>
                <div style="font-size:21px; margin-top:4px;">${pyHtml(word.pinyin)}</div>
                <div style="font-size:20px; font-weight:800; color:var(--accent); margin-top:6px;">${esc(word.meaning)}</div>
              </div>

              <div style="width:100%; background:var(--bg); border:1px solid var(--border); border-radius:12px; padding:10px 12px; text-align:left; font-size:13px;">
                ${
                  word.example
                    ? `<div style="font-weight:600; font-family:var(--font-zh-sans); font-size:15px;">${esc(word.example)}</div>
                       <div style="margin:2px 0;">${pyHtml(word.exPinyin || "")}</div>
                       <div class="muted-text">${esc(word.exVi || "")}</div>`
                    : ""
                }
                ${word.tip ? `<div style="margin-top:6px; color:var(--indigo);">${I("bulb", 13)} ${esc(word.tip)}</div>` : ""}
              </div>

              ${
                firstHan
                  ? `<button class="btn btn-outline btn-sm" id="btnFcWriteThis" style="margin-top:8px;">${I("pen", 14)} Tập viết chữ “${esc(firstHan)}”</button>`
                  : ""
              }
            </div>
          </div>
        </div>

        ${
          fcFlipped
            ? `<div class="srs-rating-grid">
                <button class="srs-btn q1" data-rate="1"><strong>1. Quên</strong><span>Ôn lại ngay (1p)</span></button>
                <button class="srs-btn q2" data-rate="2"><strong>2. Khó</strong><span>10 phút nữa</span></button>
                <button class="srs-btn q3" data-rate="3"><strong>3. Nhớ tốt</strong><span>1–3 ngày</span></button>
                <button class="srs-btn q4" data-rate="4"><strong>4. Rất dễ</strong><span>4–14 ngày</span></button>
              </div>`
            : `<div style="text-align:center;">
                <button class="btn btn-primary btn-lg" id="btnFcFlip">Lật thẻ xem đáp án (Space)</button>
              </div>`
        }
      `;
    }

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="title-with-ico">${I("layers", 24)} Flashcard Thông Minh (Lặp lại ngắt quãng SRS)</h2>
          <p>Học từ vựng nhớ lâu theo đường cong quên lãng — từ khó sẽ tự động quay lại sớm hơn.</p>
        </div>
      </div>

      <div class="chip-row">
        ${filters
          .map(
            (f) => `<button class="chip ${fcFilter === f.id ? "active" : ""}" data-fc-filter="${esc(f.id)}">${esc(f.label)}</button>`
          )
          .join("")}
      </div>

      ${cardSection}
    `;

    container.querySelectorAll("[data-fc-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        buildFlashcardQueue(btn.dataset.fcFilter);
        renderFlashcards(container, false);
      });
    });

    const reloadAll = container.querySelector("#btnFcReloadAll");
    if (reloadAll) {
      reloadAll.addEventListener("click", () => {
        buildFlashcardQueue("ALL");
        renderFlashcards(container, false);
      });
    }

    if (!word) return;

    const flipCard = () => {
      fcFlipped = !fcFlipped;
      if (fcFlipped) window.HANYU_SPEECH.speak(word.hanzi);
      renderFlashcards(container, false);
    };

    const cardEl = container.querySelector("#flashcardCard");
    if (cardEl) {
      cardEl.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        flipCard();
      });
    }

    const flipBtn = container.querySelector("#btnFcFlip");
    if (flipBtn) flipBtn.addEventListener("click", flipCard);

    const spFront = container.querySelector("#btnFcSpeakFront");
    if (spFront) spFront.addEventListener("click", (e) => { e.stopPropagation(); window.HANYU_SPEECH.speak(word.hanzi); });
    const spBack = container.querySelector("#btnFcSpeakBack");
    if (spBack) spBack.addEventListener("click", (e) => { e.stopPropagation(); window.HANYU_SPEECH.speak(word.hanzi); });
    const spEx = container.querySelector("#btnFcSpeakEx");
    if (spEx) spEx.addEventListener("click", (e) => { e.stopPropagation(); window.HANYU_SPEECH.speak(word.example); });

    const btnWrite = container.querySelector("#btnFcWriteThis");
    if (btnWrite) {
      btnWrite.addEventListener("click", (e) => {
        e.stopPropagation();
        const firstHan = (word.hanzi.match(/[\u4e00-\u9fff]/) || [""])[0];
        const found = window.HANYU_DATA.WRITING_CHARS.find((c) => c.char === firstHan) || {
          char: firstHan,
          pinyin: word.pinyin,
          level: word.level || "HSK1",
          meaning: word.meaning,
          strokes: 0,
          radical: "",
          order: word.tip || ""
        };
        selectWriteChar(found);
        window.HANYU_UI.navigate("writing");
      });
    }

    container.querySelectorAll("[data-rate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const q = Number(btn.dataset.rate);
        window.HANYU_STORE.rateFlashcard(word.id, q);
        window.HANYU_SPEECH.playSfx(q >= 3 ? "correct" : "click");
        if (q === 1) {
          // Đưa thẻ quên quay lại gần cuối để ôn lại trong phiên này
          fcQueue.push(word);
        }
        fcIdx += 1;
        fcFlipped = false;
        window.HANYU_UI.refreshHeader();
        renderFlashcards(container, false);
      });
    });
  }

  function handleFlashcardKeydown(e) {
    if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
    const word = fcQueue[fcIdx];
    if (!word) return;
    if (e.code === "Space") {
      e.preventDefault();
      fcFlipped = !fcFlipped;
      if (fcFlipped) window.HANYU_SPEECH.speak(word.hanzi);
      renderFlashcards(document.getElementById("viewContainer"), false);
    } else if (e.key.toLowerCase() === "a") {
      e.preventDefault();
      window.HANYU_SPEECH.speak(word.hanzi);
    } else if (fcFlipped && ["1", "2", "3", "4"].includes(e.key)) {
      e.preventDefault();
      const q = Number(e.key);
      window.HANYU_STORE.rateFlashcard(word.id, q);
      window.HANYU_SPEECH.playSfx(q >= 3 ? "correct" : "click");
      if (q === 1) fcQueue.push(word);
      fcIdx += 1;
      fcFlipped = false;
      window.HANYU_UI.refreshHeader();
      renderFlashcards(document.getElementById("viewContainer"), false);
    }
  }

  function openDeckInFlashcards(deckId) {
    buildFlashcardQueue("deck:" + deckId);
  }

  function openLevelInFlashcards(levelId) {
    buildFlashcardQueue(levelId);
  }

  function openCustomWordsInFlashcards(words, label) {
    fcFilter = "LESSON";
    fcQueue = (words || []).slice();
    fcIdx = 0;
    fcFlipped = false;
    if (label && window.HANYU_UI && window.HANYU_UI.toast) {
      window.HANYU_UI.toast(`Đang ôn Flashcard: ${label} (${fcQueue.length} thẻ)`);
    }
  }

  return {
    renderFoundations,
    renderWriting,
    renderFlashcards,
    handleFlashcardKeydown,
    selectWriteChar,
    openDeckInFlashcards,
    openLevelInFlashcards,
    openCustomWordsInFlashcards
  };
})();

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

  /* ================= 2. TẬP VIẾT CHỮ HÁN (WRITING STUDIO — CHUẨN BÚT THUẬN) ================= */
  let writeLevel = "ALL";
  let writeMode = "guided"; // guided (HanziWriter chuẩn bút thuận) | freehand (Bút lông tự do + AI)
  let activeWriteItem = window.HANYU_DATA.WRITING_CHARS[16]; // Bắt đầu bằng chữ 你 (7 nét trực quan!)
  let padInstance = null;
  let hwInstance = null;
  let padOpts = {
    gridStyle: "mizige",
    showGhost: true,
    highlightRadical: true,
    inkColor: "#1C1917",
    brushWidth: 11
  };
  let aiGradeText = "";
  let aiGradeLoading = false;

  function selectWriteChar(charObj) {
    activeWriteItem = charObj;
    aiGradeText = "";
    aiGradeLoading = false;
  }

  function buildGridSvgHtml(gridStyle) {
    if (gridStyle === "none") {
      return `<svg class="hw-grid-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
        <rect x="0.8" y="0.8" width="98.4" height="98.4" fill="none" stroke="#E5DDD0" stroke-width="1.2"/>
      </svg>`;
    }
    const diag =
      gridStyle === "mizige"
        ? `<line x1="1" y1="1" x2="99" y2="99" stroke="rgba(200,62,43,0.18)" stroke-width="0.6" stroke-dasharray="2.5 2"/>
           <line x1="99" y1="1" x2="1" y2="99" stroke="rgba(200,62,43,0.18)" stroke-width="0.6" stroke-dasharray="2.5 2"/>`
        : "";
    return `<svg class="hw-grid-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
      <rect x="0.8" y="0.8" width="98.4" height="98.4" fill="none" stroke="rgba(200,62,43,0.45)" stroke-width="1.2"/>
      <line x1="50" y1="1" x2="50" y2="99" stroke="rgba(200,62,43,0.28)" stroke-width="0.7" stroke-dasharray="2.5 2"/>
      <line x1="1" y1="50" x2="99" y2="50" stroke="rgba(200,62,43,0.28)" stroke-width="0.7" stroke-dasharray="2.5 2"/>
      ${diag}
    </svg>`;
  }

  function renderStrokeBreakdownStrip(stripEl, charData, onClickStep) {
    if (!stripEl || !charData || !Array.isArray(charData.strokes)) return;
    stripEl.innerHTML = "";
    const size = 46;
    const transform = window.HanziWriter.getScalingTransform(size, size, 3);
    const total = charData.strokes.length;

    for (let i = 0; i < total; i++) {
      const box = document.createElement("button");
      box.type = "button";
      box.className = "stroke-step-box";
      box.dataset.stepIdx = String(i);
      box.title = `Bấm xem riêng Nét ${i + 1}`;

      const pathsHtml = charData.strokes
        .map((d, j) => {
          let fill = "#E8E0D5";
          if (j < i) fill = "#5C534B";
          if (j === i) fill = "#C83E2B";
          return `<path d="${d}" fill="${fill}"/>`;
        })
        .join("");

      box.innerHTML = `
        <div class="stroke-step-num">${i + 1}</div>
        <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
          <g transform="${transform.transform}">${pathsHtml}</g>
        </svg>
      `;
      box.addEventListener("click", () => onClickStep(i));
      stripEl.appendChild(box);
    }
  }

  function renderWriting(container) {
    const st = window.HANYU_STORE.getState();
    const masteredSet = new Set(st.stats.writingMastered || []);
    let chars = window.HANYU_DATA.WRITING_CHARS;
    if (writeLevel !== "ALL") {
      chars = chars.filter((c) => c.level === writeLevel);
    }
    const isMastered = masteredSet.has(activeWriteItem.char);
    const hasHw = typeof window.HanziWriter !== "undefined";
    const effectiveMode = writeMode === "guided" && hasHw ? "guided" : "freehand";

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="title-with-ico">${I("pen", 24)} Phòng Tập Viết Chữ Hán Chuẩn Bút Thuận (米字格)</h2>
          <p>Nét chữ Khải thư chuẩn quy phạm quốc gia Trung Quốc — minh họa từng nét và chấm đúng/sai theo thứ tự bút thuận.</p>
        </div>
        <div class="badge badge-jade">${I("check", 13)} Đã thành thạo: ${masteredSet.size} chữ</div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${effectiveMode === "guided" ? "active" : ""}" data-wmode="guided" ${hasHw ? "" : "disabled"}>
          ${I("checkCircle", 14)} Luyện chuẩn bút thuận (Chấm đúng từng nét)
        </button>
        <button class="tab-btn ${effectiveMode === "freehand" ? "active" : ""}" data-wmode="freehand">
          ${I("pen", 14)} Viết tự do bút lông + AI chấm chữ
        </button>
      </div>

      <div class="writing-layout">
        <!-- Cột trái: Khung luyện viết -->
        <div class="canvas-stage">
          ${
            effectiveMode === "guided"
              ? `
                <div class="mizige-frame">
                  <div class="hw-stage-box" id="hwStageBox">
                    <div id="hwGridLayer">${buildGridSvgHtml(padOpts.gridStyle)}</div>
                    <div class="hw-target" id="hwTarget"></div>
                  </div>
                </div>

                <div class="hw-status-bar" id="hwStatusBar">Đang tải dữ liệu nét chuẩn cho chữ “${esc(activeWriteItem.char)}”...</div>

                <div class="btn-row" style="justify-content:center; width:100%;">
                  <button class="btn btn-primary btn-sm" id="btnHwAnimate">${I("play", 14)} Xem mẫu nét</button>
                  <button class="btn btn-outline btn-sm" id="btnHwAnimateSlow">${I("gauge", 14)} Mẫu 0.65×</button>
                  <button class="btn btn-outline btn-sm" id="btnHwHint">${I("bulb", 14)} Gợi ý nét</button>
                  <button class="btn btn-soft btn-sm" id="btnHwReset">${I("refresh", 14)} Viết lại</button>
                </div>

                <div class="card" style="width:100%; padding:14px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; font-size:13px; flex-wrap:wrap; gap:8px;">
                    <span>Tiến độ: <strong id="hwProgressTxt" style="color:var(--accent);">0 / ${activeWriteItem.strokes || "?"} nét</strong></span>
                    <span class="muted-text" style="font-size:12.5px;">Sai: <strong id="hwMistakeTxt">0</strong></span>
                  </div>
                  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; font-size:12.5px;">
                    <label style="display:flex; align-items:center; gap:5px; cursor:pointer;">
                      <input type="checkbox" id="chkHwOutline" ${padOpts.showGhost ? "checked" : ""} /> Khung chữ mờ
                    </label>
                    <label style="display:flex; align-items:center; gap:5px; cursor:pointer;">
                      <input type="checkbox" id="chkHwRadical" ${padOpts.highlightRadical ? "checked" : ""} /> Tô đỏ bộ thủ
                    </label>
                    <select id="selPadGrid" class="input" style="width:auto; padding:4px 8px; font-size:12px;">
                      <option value="mizige" ${padOpts.gridStyle === "mizige" ? "selected" : ""}>Mễ tự (米字格)</option>
                      <option value="tianzige" ${padOpts.gridStyle === "tianzige" ? "selected" : ""}>Điền tự (田字格)</option>
                      <option value="none" ${padOpts.gridStyle === "none" ? "selected" : ""}>Ô trắng</option>
                    </select>
                  </div>
                </div>
              `
              : `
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
              `
          }
        </div>

        <!-- Cột phải: Thông tin chữ + Bảng phân tích từng nét + Chọn chữ -->
        <div style="display:flex; flex-direction:column; gap:16px;">
          <div class="card">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:14px;">
              <div style="display:flex; gap:16px; align-items:center;">
                <div lang="zh-Hans" style="width:82px; height:82px; border-radius:16px; background:var(--accent-soft); color:var(--accent); font-family:var(--font-zh); font-size:52px; display:grid; place-items:center; flex-shrink:0;">
                  ${esc(activeWriteItem.char)}
                </div>
                <div>
                  <div class="btn-row" style="gap:8px; margin-bottom:4px;">
                    <span style="font-size:22px; font-weight:700;">${pyHtml(activeWriteItem.pinyin)}</span>
                    <span class="badge badge-red">${esc(activeWriteItem.level)}</span>
                    <span class="badge" id="officialStrokeBadge">${activeWriteItem.strokes ? activeWriteItem.strokes + " nét" : "Đang kiểm tra nét..."}</span>
                    ${activeWriteItem.radical ? `<span class="badge badge-amber">Bộ ${esc(activeWriteItem.radical)}</span>` : ""}
                  </div>
                  <div style="font-size:16px; font-weight:700;">${esc(activeWriteItem.meaning)}</div>
                  ${activeWriteItem.example ? `<div class="muted-text" style="font-size:13px; margin-top:2px;">Ví dụ: <span lang="zh-Hans">${esc(activeWriteItem.example)}</span></div>` : ""}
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
                    <strong>Thứ tự bút thuận chuẩn:</strong> <span lang="zh-Hans">${esc(activeWriteItem.order)}</span>
                  </div>`
                : ""
            }

            <!-- Dải phân tích từng nét chuẩn sách tập viết (1 -> N) -->
            <div id="strokeBreakdownWrap" style="margin-top:14px; display:${hasHw ? "block" : "none"};">
              <div style="font-size:12.5px; font-weight:700; color:var(--text-muted);">
                Phân tích từng nét chuẩn (nét đỏ là nét viết ở bước đó — bấm từng ô để xem mẫu nét riêng):
              </div>
              <div class="stroke-fan-strip" id="strokeFanStrip">
                <span class="muted-text" style="font-size:12.5px;">Đang tải sơ đồ nét chuẩn...</span>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header" style="margin-bottom:10px; flex-wrap:wrap;">
              <h3 class="card-title">Chọn chữ để luyện viết</h3>
              <div class="input-row" style="max-width:300px; flex:1; min-width:220px;">
                <input type="text" id="customCharInput" class="input" style="padding:6px 10px; font-size:13px;" placeholder="Gõ chữ Hán bất kỳ (vd: 谢, 龙)" maxlength="4" />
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

            <div class="char-picker-grid" lang="zh-Hans">
              ${chars
                .map(
                  (c) => `
                  <button class="char-pick-btn ${c.char === activeWriteItem.char ? "active" : ""} ${masteredSet.has(c.char) ? "mastered" : ""}" data-wchar="${esc(c.char)}" title="${esc(c.pinyin)} — ${esc(c.meaning)}">
                    ${esc(c.char)}
                  </button>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    `;

    // Chuyển đổi chế độ viết
    container.querySelectorAll("[data-wmode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        writeMode = btn.dataset.wmode;
        renderWriting(container);
      });
    });

    // Luôn tải dải phân tích từng nét chuẩn (nếu HanziWriter sẵn sàng)
    let officialTotalStrokes = activeWriteItem.strokes || 0;
    let currentQuizStroke = 0;
    let quizMistakes = 0;

    function highlightStepBox(stepIdx) {
      container.querySelectorAll(".stroke-step-box").forEach((b) => {
        b.classList.toggle("active-step", Number(b.dataset.stepIdx) === stepIdx);
      });
    }

    if (hasHw) {
      window.HanziWriter.loadCharacterData(activeWriteItem.char)
        .then((charData) => {
          if (!charData || !charData.strokes) return;
          officialTotalStrokes = charData.strokes.length;
          const badge = container.querySelector("#officialStrokeBadge");
          if (badge) badge.textContent = `${officialTotalStrokes} nét chuẩn`;
          const progTxt = container.querySelector("#hwProgressTxt");
          if (progTxt) progTxt.textContent = `${currentQuizStroke} / ${officialTotalStrokes} nét`;

          const strip = container.querySelector("#strokeFanStrip");
          renderStrokeBreakdownStrip(strip, charData, (idx) => {
            if (hwInstance) {
              hwInstance.cancelQuiz();
              hwInstance.animateStroke(idx, {
                onComplete: () => startHwQuiz()
              });
            }
          });
          highlightStepBox(0);
        })
        .catch(() => {
          const strip = container.querySelector("#strokeFanStrip");
          if (strip) strip.innerHTML = `<span class="muted-text" style="font-size:12.5px;">Không tải được dữ liệu nét trực tuyến (chế độ ngoại tuyến).</span>`;
        });
    }

    function setHwStatus(msg, stateCls) {
      const bar = container.querySelector("#hwStatusBar");
      if (!bar) return;
      bar.className = "hw-status-bar " + (stateCls || "");
      bar.textContent = msg;
    }

    function startHwQuiz() {
      if (!hwInstance) return;
      currentQuizStroke = 0;
      quizMistakes = 0;
      const progTxt = container.querySelector("#hwProgressTxt");
      const misTxt = container.querySelector("#hwMistakeTxt");
      if (progTxt) progTxt.textContent = `0 / ${officialTotalStrokes || activeWriteItem.strokes || "?"} nét`;
      if (misTxt) misTxt.textContent = "0";
      highlightStepBox(0);
      setHwStatus(`Viết Nét 1 của chữ “${activeWriteItem.char}” theo đúng chiều bút thuận`, "");

      hwInstance.quiz({
        showHintAfterMisses: 2,
        leniency: 1.05,
        highlightOnComplete: true,
        onCorrectStroke: (data) => {
          currentQuizStroke = data.strokeNum + 1;
          const total = data.strokeNum + 1 + data.strokesRemaining;
          officialTotalStrokes = total;
          if (progTxt) progTxt.textContent = `${currentQuizStroke} / ${total} nét`;
          window.HANYU_SPEECH.playSfx("click");
          highlightStepBox(currentQuizStroke);
          if (data.strokesRemaining > 0) {
            setHwStatus(`Chính xác Nét ${currentQuizStroke}! Tiếp tục viết Nét ${currentQuizStroke + 1} / ${total}`, "ok");
          }
        },
        onMistake: (data) => {
          quizMistakes = data.totalMistakes;
          if (misTxt) misTxt.textContent = String(quizMistakes);
          window.HANYU_SPEECH.playSfx("wrong");
          if (window.HANYU_FX) window.HANYU_FX.shake(container.querySelector(".mizige-frame"));
          setHwStatus(`Chưa đúng Nét ${data.strokeNum + 1}! Hãy vẽ đúng vị trí và chiều nét (sai 2 lần sẽ tự gợi ý).`, "err");
        },
        onComplete: (summary) => {
          window.HANYU_SPEECH.playSfx("complete");
          window.HANYU_SPEECH.speak(activeWriteItem.char);
          if (window.HANYU_FX) {
            const frame = container.querySelector(".mizige-frame");
            window.HANYU_FX.glow(frame);
            window.HANYU_FX.burst(frame, 28);
            window.HANYU_FX.confetti("normal");
            window.HANYU_FX.floatXp(15, frame);
          }
          setHwStatus(
            `Xuất sắc! Hoàn thành chuẩn ${officialTotalStrokes} nét chữ “${activeWriteItem.char}” (nhầm ${summary.totalMistakes} lần).`,
            "ok"
          );
          if (!window.HANYU_STORE.getState().stats.writingMastered.includes(activeWriteItem.char)) {
            window.HANYU_STORE.toggleWritingMastered(activeWriteItem.char);
            window.HANYU_UI.refreshHeader();
            const mBtn = container.querySelector("#btnToggleWriteMastered");
            if (mBtn) {
              mBtn.className = "btn btn-jade btn-sm";
              mBtn.innerHTML = I("check", 14) + " Đã thuộc nét";
            }
          } else {
            window.HANYU_STORE.recordAnswer({ isCorrect: true, xpGain: 8 });
            window.HANYU_UI.refreshHeader();
          }
        }
      });
    }

    if (effectiveMode === "guided") {
      const targetEl = container.querySelector("#hwTarget");
      const stageBox = container.querySelector("#hwStageBox");
      const boxSize = Math.round(stageBox.getBoundingClientRect().width) || 320;

      function createWriter(animSpeed, delayMs, onReady) {
        targetEl.innerHTML = "";
        hwInstance = window.HanziWriter.create(targetEl, activeWriteItem.char, {
          width: boxSize,
          height: boxSize,
          padding: 18,
          showCharacter: false,
          showOutline: padOpts.showGhost,
          strokeColor: "#1C1917",
          radicalColor: padOpts.highlightRadical ? "#C83E2B" : "#1C1917",
          outlineColor: "#DDD4C7",
          drawingColor: "#24578A",
          drawingWidth: 16,
          highlightColor: "#C83E2B",
          strokeAnimationSpeed: animSpeed || 0.9,
          delayBetweenStrokes: delayMs || 280,
          onLoadCharDataSuccess: (data) => {
            officialTotalStrokes = data.strokes.length;
            if (onReady) onReady(data);
          },
          onLoadCharDataError: () => {
            setHwStatus("Không tải được dữ liệu nét chữ này. Hãy chuyển sang tab Viết tự do.", "err");
          }
        });
      }

      createWriter(0.9, 280, () => startHwQuiz());

      container.querySelector("#btnHwAnimate").addEventListener("click", () => {
        setHwStatus(`Đang chạy minh họa chuẩn bút thuận chữ “${activeWriteItem.char}”...`, "");
        createWriter(1.0, 260, () => {
          hwInstance.animateCharacter({
            onComplete: () => setTimeout(() => startHwQuiz(), 550)
          });
        });
      });

      container.querySelector("#btnHwAnimateSlow").addEventListener("click", () => {
        setHwStatus(`Đang chạy minh họa chậm (0.65×) từng nét chữ “${activeWriteItem.char}”...`, "");
        createWriter(0.45, 520, () => {
          hwInstance.animateCharacter({
            onComplete: () => setTimeout(() => startHwQuiz(), 650)
          });
        });
      });

      container.querySelector("#btnHwHint").addEventListener("click", () => {
        if (!hwInstance) return;
        const idx = Math.min(currentQuizStroke, Math.max(0, officialTotalStrokes - 1));
        hwInstance.animateStroke(idx);
      });

      container.querySelector("#btnHwReset").addEventListener("click", () => {
        if (!hwInstance) return;
        hwInstance.hideCharacter();
        startHwQuiz();
      });

      container.querySelector("#chkHwOutline").addEventListener("change", (e) => {
        padOpts.showGhost = e.target.checked;
        if (hwInstance) {
          if (padOpts.showGhost) hwInstance.showOutline();
          else hwInstance.hideOutline();
        }
      });

      container.querySelector("#chkHwRadical").addEventListener("change", (e) => {
        padOpts.highlightRadical = e.target.checked;
        renderWriting(container);
      });

      container.querySelector("#selPadGrid").addEventListener("change", (e) => {
        padOpts.gridStyle = e.target.value;
        const gridEl = container.querySelector("#hwGridLayer");
        if (gridEl) gridEl.innerHTML = buildGridSvgHtml(padOpts.gridStyle);
      });
    } else {
      // Khởi tạo Canvas tự do
      hwInstance = null;
      const canvasEl = container.querySelector("#hanziPad");
      padInstance = new window.HanziCanvas(canvasEl, {
        onStrokeChange: (count) => {
          const el = document.getElementById("padStrokeCount");
          if (el) el.textContent = String(count);
        }
      });
      padInstance.setOptions(padOpts);
      padInstance.setTarget(activeWriteItem.char);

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

      container.querySelector("#btnAiGradeWriting").addEventListener("click", async () => {
        if (!padInstance || padInstance.getStrokeCount() === 0) {
          window.HANYU_UI.toast("Hãy vẽ chữ Hán vào ô trước khi nhờ AI chấm điểm nhé!", "warn");
          return;
        }
        const b64 = padInstance.exportInkPngBase64();
        aiGradeLoading = true;
        aiGradeText = "";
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
          meaning: "Luyện viết theo bút thuận chuẩn GB",
          strokes: 0,
          radical: "",
          order: "Hệ thống tự động tải thứ tự từng nét chuẩn quy phạm Trung Quốc cho chữ này (xem sơ đồ bên dưới)."
        });
      }
      window.HANYU_SPEECH.speak(firstHan);
      renderWriting(container);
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

              <div class="fc-back-hero">
                ${window.HANYU_ILLUST ? window.HANYU_ILLUST.renderSvg(word, "illust-fc") : ""}
                <div style="text-align:left; min-width:0;">
                  <div lang="zh-Hans" style="font-family:var(--font-zh); font-size:38px; line-height:1.12; color:var(--accent);">${esc(word.hanzi)}</div>
                  <div style="font-size:19px; margin-top:3px;">${pyHtml(word.pinyin)} ${(word.hv || (window.HANYU_HANZII && window.HANYU_HANZII.getHanViet(word.hanzi))) ? `<span class="dict-hv-badge" style="vertical-align:middle;">${esc(word.hv || window.HANYU_HANZII.getHanViet(word.hanzi))}</span>` : ""}</div>
                  <div style="font-size:18.5px; font-weight:800; margin-top:4px;">${esc(word.meaning)}</div>
                </div>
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
        if (window.HANYU_FX) {
          if (q >= 3) {
            window.HANYU_FX.burst(btn, 16);
            window.HANYU_FX.floatXp(8, btn);
          } else if (q === 1) {
            window.HANYU_FX.shake(container.querySelector(".flashcard-scene"));
          }
        }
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

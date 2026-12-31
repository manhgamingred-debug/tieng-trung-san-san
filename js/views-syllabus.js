/* ==========================================================================
   Tiếng Trung San San — Màn hình Giáo án Riêng biệt HSK 1 · HSK 2 · HSK 3
   Mỗi cấp độ có giáo án riêng gồm 5 Bài học với lộ trình 4 bước:
   1) Từ vựng & Hội thoại mẫu -> 2) Ngữ pháp trọng tâm ->
   3) Luyện tập riêng bài -> 4) Tập viết chữ Hán & Hoàn thành bài
   ========================================================================== */

window.HANYU_SYLLABUS_VIEW = (function () {
  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const I = (name, size = 16) => window.HANYU_ICONS.icon(name, size);
  const HB = (n) => window.HANYU_ICONS.hskBadge(n);

  function pyHtml(py) {
    const enabled = window.HANYU_STORE.getState().settings.toneColors;
    return window.HANYU_DATA.colorizePinyinHtml(py, enabled);
  }

  // Ghi nhớ bài đang mở & tab đang xem riêng cho từng giáo án HSK 1 / HSK 2 / HSK 3
  const selectedLessonIdx = { HSK1: 0, HSK2: 0, HSK3: 0 };
  const selectedLessonTab = { HSK1: "vocab", HSK2: "vocab", HSK3: "vocab" }; // vocab | grammar | practice | writing
  const dialogueOpts = { showPy: true, showVi: true };

  function getCourseProgress(courseId) {
    const course = window.HANYU_SYLLABUS.COURSES[courseId];
    if (!course) return { done: 0, total: 0, pct: 0 };
    const total = course.lessons.length;
    const done = course.lessons.filter((l) => window.HANYU_STORE.isLessonCompleted(l.id)).length;
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function renderCourse(container, courseId) {
    const course = window.HANYU_SYLLABUS.COURSES[courseId];
    if (!course) return;

    const lIdx = Math.min(selectedLessonIdx[courseId] || 0, course.lessons.length - 1);
    const lesson = course.lessons[lIdx];
    const activeTab = selectedLessonTab[courseId] || "vocab";

    const prog = getCourseProgress(courseId);
    const isDone = window.HANYU_STORE.isLessonCompleted(lesson.id);
    const words = window.HANYU_SYLLABUS.getLessonWords(lesson);
    const clozes = window.HANYU_SYLLABUS.getLessonCloze(lesson);
    const scrambles = window.HANYU_SYLLABUS.getLessonScramble(lesson);
    const readings = window.HANYU_SYLLABUS.getLessonReadings(lesson);
    const writingChars = lesson.writingChars || [];
    const masteredChars = new Set(window.HANYU_STORE.getState().stats.writingMastered || []);

    let tabContent = "";

    if (activeTab === "vocab") {
      tabContent = `
        <div class="grid-2" style="align-items:start;">
          <!-- Danh sách từ vựng của bài -->
          <div class="card">
            <div class="card-header">
              <h3 class="card-title title-with-ico">${I("bookOpen", 17)} Từ vựng trọng tâm (${words.length} từ)</h3>
              <button class="btn btn-soft btn-sm" id="btnLessonFlashcardsQuick">${I("layers", 15)} Flashcard bài này</button>
            </div>
            <div>
              ${words
                .map((w, idx) => {
                  const hv = window.HANYU_HANZII ? window.HANYU_HANZII.getHanViet(w.hanzi) : "";
                  return `
                  <div class="vocab-row">
                    <div style="display:flex; align-items:center; gap:11px; flex-wrap:wrap; flex:1; min-width:0;">
                      ${window.HANYU_ILLUST ? `<div style="flex-shrink:0;">${window.HANYU_ILLUST.renderSvg(w, "illust-mini")}</div>` : ""}
                      <div class="vocab-hanzi" lang="zh-Hans" style="min-width:58px; color:var(--accent);">${esc(w.hanzi)}</div>
                      <div style="min-width:0; flex:1;">
                        <div style="font-size:15px;">${pyHtml(w.pinyin)} ${hv ? `<span class="dict-hv-mini">[${esc(hv)}]</span>` : ""} · <strong>${esc(w.meaning)}</strong></div>
                        ${w.example ? `<div class="muted-text" style="font-size:12.5px; margin-top:2px;">${esc(w.example)} — ${esc(w.exVi || "")}</div>` : ""}
                        ${w.tip ? `<div style="font-size:12px; color:var(--indigo); margin-top:2px;">${I("bulb", 13)} ${esc(w.tip)}</div>` : ""}
                      </div>
                    </div>
                    <div class="btn-row" style="gap:6px; flex-shrink:0;">
                      <button class="icon-btn" data-speak-txt="${esc(w.hanzi)}" title="Phát âm từ">${I("volume", 15)}</button>
                      ${w.example ? `<button class="icon-btn" data-speak-txt="${esc(w.example)}" title="Nghe câu ví dụ">${I("message", 15)}</button>` : ""}
                      <button class="icon-btn" data-write-word="${idx}" title="Tập viết chữ">${I("pen", 15)}</button>
                    </div>
                  </div>`;
                })
                .join("")}
            </div>
          </div>

          <!-- Hội thoại mẫu của bài -->
          <div class="card">
            <div class="card-header" style="flex-wrap:wrap;">
              <div>
                <h3 class="card-title title-with-ico">${I("message", 17)} ${esc(lesson.dialogueTitle || "Hội thoại mẫu")}</h3>
                <p class="muted-text" style="margin:2px 0 0; font-size:12.5px;">Bấm từng câu để nghe giọng đọc chuẩn.</p>
              </div>
              <div class="btn-row" style="gap:6px;">
                <button class="btn btn-primary btn-sm" id="btnSpeakAllDlg">${I("volume", 15)} Nghe cả đoạn</button>
                <button class="btn btn-outline btn-sm" id="btnSpeakAllDlgSlow">${I("gauge", 15)} 0.65×</button>
              </div>
            </div>

            <div class="btn-row" style="margin-bottom:12px; gap:8px;">
              <button class="btn btn-soft btn-sm" id="btnToggleDlgPy">${dialogueOpts.showPy ? "Ẩn Pinyin" : "Hiện Pinyin"}</button>
              <button class="btn btn-soft btn-sm" id="btnToggleDlgVi">${dialogueOpts.showVi ? "Ẩn dịch Việt" : "Hiện dịch Việt"}</button>
            </div>

            <div style="display:flex; flex-direction:column; gap:10px;">
              ${(lesson.dialogue || [])
                .map(
                  (line) => `
                  <div class="passage-sentence" data-speak-txt="${esc(line.zh)}" style="margin-bottom:0;">
                    <div style="display:flex; gap:10px; align-items:flex-start;">
                      <span class="badge ${line.speaker === "A" ? "badge-red" : "badge-indigo"}" style="margin-top:4px; flex-shrink:0;">${esc(line.speaker)}</span>
                      <div style="flex:1;">
                        <div class="passage-zh" style="font-size:18px;" lang="zh-Hans">${window.HANYU_EXTRAS ? window.HANYU_EXTRAS.renderInteractiveSentenceHtml(line.zh) : esc(line.zh)}</div>
                        ${dialogueOpts.showPy ? `<div class="passage-py">${pyHtml(line.py)}</div>` : ""}
                        ${dialogueOpts.showVi ? `<div class="passage-vi">${esc(line.vi)}</div>` : ""}
                      </div>
                      <button type="button" class="icon-btn" data-speak-txt="${esc(line.zh)}" title="Nghe câu này" style="width:30px; height:30px; flex-shrink:0;">${I("volume", 14)}</button>
                    </div>
                  </div>`
                )
                .join("")}
            </div>

            <div style="margin-top:16px; padding-top:14px; border-top:1px solid var(--border); display:flex; justify-content:flex-end;">
              <button class="btn btn-primary btn-sm" data-goto-ltab="grammar">Sang Bước 2: Ngữ pháp bài →</button>
            </div>
          </div>
        </div>
      `;
    } else if (activeTab === "grammar") {
      tabContent = `
        <div style="display:flex; flex-direction:column; gap:14px;">
          ${(lesson.grammar || [])
            .map(
              (g) => `
              <div class="card">
                <h3 class="card-title title-with-ico" style="font-size:17px; margin-bottom:10px;">${I("ruler", 17)} ${esc(g.title)}</h3>
                <div class="grammar-formula-box">${esc(g.formula)}</div>
                <p style="margin:10px 0 12px; font-size:14px;">${esc(g.explain)}</p>
                <div style="display:flex; flex-direction:column; gap:8px;">
                  ${(g.examples || [])
                    .map(
                      (ex) => `
                      <div class="passage-sentence" data-speak-txt="${esc(ex.zh)}" style="margin-bottom:0; display:flex; justify-content:space-between; align-items:center; gap:10px;">
                        <div>
                          <div class="passage-zh" style="font-size:18px;">${esc(ex.zh)}</div>
                          <div class="passage-py">${pyHtml(ex.py)}</div>
                          <div class="passage-vi">${esc(ex.vi)}</div>
                        </div>
                        <button class="icon-btn" type="button" title="Nghe câu ví dụ">${I("volume", 15)}</button>
                      </div>`
                    )
                    .join("")}
                </div>
              </div>`
            )
            .join("")}

          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px;">
            <button class="btn btn-outline btn-sm" data-goto-ltab="vocab">← Xem lại Từ vựng</button>
            <button class="btn btn-primary" data-goto-ltab="practice">Sang Bước 3: Làm bài tập Bài ${lesson.number} →</button>
          </div>
        </div>
      `;
    } else if (activeTab === "practice") {
      tabContent = `
        <div class="card" style="margin-bottom:16px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px; border-left:4px solid var(--accent);">
          <div>
            <h3 class="card-title title-with-ico">${I("target", 17)} Bài kiểm tra tổng hợp riêng cho ${esc(lesson.title)}</h3>
            <p class="muted-text" style="margin:3px 0 0;">Tổng hợp toàn bộ từ vựng, nghe phát âm, điền từ ngữ pháp và sắp xếp câu của riêng bài học này.</p>
          </div>
          <button class="btn btn-primary btn-lg" data-lesson-practice="mixed">Làm bài tổng hợp Bài ${lesson.number} →</button>
        </div>

        <div class="grid-3">
          <button class="mode-card" data-lesson-practice="vocab">
            <div class="mode-icon-box">${I("bookOpen", 20)}</div>
            <h3>Trắc nghiệm Từ vựng Bài ${lesson.number}</h3>
            <p>Kiểm tra ${words.length} từ vựng & Pinyin trọng tâm trong bài.</p>
            <span class="badge badge-red">${words.length} từ</span>
          </button>

          <button class="mode-card" data-lesson-practice="listen">
            <div class="mode-icon-box amber">${I("headphones", 20)}</div>
            <h3>Luyện Nghe Bài ${lesson.number}</h3>
            <p>Nghe giọng đọc tiếng Trung chuẩn và nhận diện mặt chữ & nghĩa.</p>
            <span class="badge badge-amber">Nghe phản xạ</span>
          </button>

          <button class="mode-card" data-lesson-practice="cloze">
            <div class="mode-icon-box indigo">${I("puzzle", 20)}</div>
            <h3>Điền từ Ngữ pháp Bài ${lesson.number}</h3>
            <p>Thực hành ngay các điểm ngữ pháp vừa học trong bài.</p>
            <span class="badge badge-indigo">${clozes.length || "5"} câu áp dụng</span>
          </button>

          <button class="mode-card" data-lesson-practice="scramble">
            <div class="mode-icon-box indigo">${I("shuffle", 20)}</div>
            <h3>Sắp xếp câu Bài ${lesson.number}</h3>
            <p>Ghép thẻ từ đúng trật tự câu chuẩn của ${esc(course.code)}.</p>
            <span class="badge badge-indigo">${scrambles.length || "4"} câu ghép</span>
          </button>

          <button class="mode-card" id="btnPracticeLessonFc">
            <div class="mode-icon-box jade">${I("layers", 20)}</div>
            <h3>Flashcard riêng Bài ${lesson.number}</h3>
            <p>Lật thẻ 3D ghi nhớ nhanh toàn bộ ${words.length} từ của bài.</p>
            <span class="badge badge-jade">SRS thông minh</span>
          </button>

          ${
            readings.length
              ? `<button class="mode-card" data-lesson-practice="reading">
                  <div class="mode-icon-box jade">${I("fileText", 20)}</div>
                  <h3>Đọc hiểu Bài ${lesson.number}</h3>
                  <p>Đoạn văn đọc hiểu ${esc(course.code)} kèm phát âm và câu hỏi kiểm tra.</p>
                  <span class="badge badge-jade">${readings.length} bài đọc</span>
                </button>`
              : `<button class="mode-card" id="btnPracticeLessonAi">
                  <div class="mode-icon-box indigo">${I("sparkles", 20)}</div>
                  <h3>Gemini AI sinh thêm bài tập Bài ${lesson.number}</h3>
                  <p>Tự động soạn thêm câu hỏi mới bám sát đúng từ vựng & ngữ pháp của bài này.</p>
                  <span class="badge badge-indigo">Gemini AI</span>
                </button>`
          }
        </div>

        ${
          readings.length
            ? `<div class="card" style="margin-top:16px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
                <div>
                  <strong class="title-with-ico">${I("sparkles", 16)} Muốn làm thêm câu hỏi mới cho ${esc(lesson.title)}?</strong>
                  <div class="muted-text" style="font-size:13px;">Nhờ Gemini AI tự động tạo thêm 5–10 câu trắc nghiệm, điền từ & sắp xếp câu bám sát bài này.</div>
                </div>
                <button class="btn btn-indigo btn-sm" id="btnPracticeLessonAi">${I("sparkles", 15)} Sinh bài tập AI cho Bài ${lesson.number}</button>
              </div>`
            : ""
        }
      `;
    } else {
      // Bước 4: Tập viết chữ Hán của bài + Hoàn thành bài
      const charCards = writingChars
        .map((ch) => {
          const info = window.HANYU_DATA.WRITING_CHARS.find((c) => c.char === ch) || {
            char: ch,
            pinyin: "",
            meaning: "Chữ Hán trong bài",
            strokes: 0,
            order: "Bấm để mở bảng vẽ 米字格 luyện viết."
          };
          const ok = masteredChars.has(ch);
          return `
            <div class="card" style="padding:16px; display:flex; flex-direction:column; justify-content:space-between; gap:10px;">
              <div style="display:flex; gap:12px; align-items:center;">
                <div style="width:60px; height:60px; border-radius:14px; background:var(--accent-soft); color:var(--accent); font-family:var(--font-zh); font-size:36px; display:grid; place-items:center; flex-shrink:0;">
                  ${esc(info.char)}
                </div>
                <div>
                  <div style="font-weight:700; font-size:15px;">${pyHtml(info.pinyin)} ${ok ? '<span class="badge badge-jade">✓ Đã thuộc</span>' : ""}</div>
                  <div style="font-size:13.5px; font-weight:600;">${esc(info.meaning)}</div>
                  ${info.strokes ? `<div class="muted-text" style="font-size:12px;">${info.strokes} nét · Bộ ${esc(info.radical || "-")}</div>` : ""}
                </div>
              </div>
              <div class="muted-text" style="font-size:12.5px;">${esc(info.order || "")}</div>
              <div class="btn-row">
                <button class="btn btn-primary btn-sm" data-open-write-char="${esc(info.char)}">${I("pen", 15)} Mở bảng tập viết</button>
                <button class="btn btn-soft btn-sm" data-speak-txt="${esc(info.char)}">${I("volume", 15)} Nghe</button>
              </div>
            </div>`;
        })
        .join("");

      tabContent = `
        <div class="card" style="margin-bottom:16px;">
          <div class="card-header" style="margin-bottom:6px;">
            <h3 class="card-title title-with-ico">${I("pen", 17)} Chữ Hán cần tập viết trong ${esc(lesson.title)} (${writingChars.length} chữ)</h3>
          </div>
          <p class="muted-text" style="margin:0;">Bấm vào bất kỳ chữ nào để mở phòng tập viết lưới Mễ tự cách (米字格) kèm hướng dẫn thứ tự nét và AI chấm chữ.</p>
        </div>

        <div class="grid-3" style="margin-bottom:18px;">
          ${charCards || `<div class="muted-text">Hãy sang phòng Tập viết chữ Hán để luyện viết bất kỳ chữ nào trong bài.</div>`}
        </div>

        <div class="card" style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px; background:${isDone ? "var(--jade-soft)" : "var(--surface)"}; border-color:${isDone ? "var(--jade)" : "var(--border)"};">
          <div>
            <h3 class="card-title title-with-ico">${isDone ? I("checkCircle", 18) + " Bạn đã hoàn thành bài học này!" : I("award", 18) + " Hoàn thành bài học này?"}</h3>
            <p class="muted-text" style="margin:4px 0 0;">Đánh dấu hoàn thành để cập nhật tiến độ Giáo án ${esc(course.code)} và nhận ngay +30 XP.</p>
          </div>
          <div class="btn-row">
            <button class="btn ${isDone ? "btn-outline" : "btn-jade"} btn-lg" id="btnToggleLessonComplete">
              ${isDone ? I("refresh", 16) + " Bỏ đánh dấu hoàn thành" : I("check", 16) + " Đánh dấu hoàn thành Bài " + lesson.number + " (+30 XP)"}
            </button>
            ${
              lIdx + 1 < course.lessons.length
                ? `<button class="btn btn-primary btn-lg" id="btnNextLesson">Sang Bài ${lesson.number + 1} →</button>`
                : ""
            }
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <!-- Banner Giáo án riêng -->
      <div class="course-banner ${course.accentClass}">
        <div style="flex:1; min-width:260px;">
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px; flex-wrap:wrap;">
            <span class="course-pill">${HB(course.levelNum)} GIÁO ÁN RIÊNG · ${esc(course.code)}</span>
            <span class="course-pill">${prog.done}/${prog.total} bài hoàn thành (${prog.pct}%)</span>
          </div>
          <h2>${esc(course.title)}</h2>
          <p>${esc(course.subtitle)}</p>
          <div style="font-size:12.5px; opacity:0.9; margin-bottom:12px;" class="title-with-ico">${I("target", 14)} ${esc(course.targetSummary)}</div>
          <div class="course-progress-track">
            <div class="course-progress-fill" style="width:${prog.pct}%"></div>
          </div>
        </div>

        <div class="btn-row" style="flex-direction:column; align-items:stretch; min-width:210px;">
          <button class="btn btn-primary" id="btnCourseMock">${I("trophy", 16)} Thi tổng hợp ${esc(course.code)}</button>
          <button class="btn btn-outline" id="btnCourseFlashcards" style="background:rgba(255,255,255,0.14); color:#fff; border-color:rgba(255,255,255,0.3);">${I("layers", 16)} Flashcard toàn bộ ${esc(course.code)}</button>
          <button class="btn btn-outline" id="btnCourseAi" style="background:rgba(255,255,255,0.14); color:#fff; border-color:rgba(255,255,255,0.3);">${I("sparkles", 16)} AI sinh đề ${esc(course.code)}</button>
        </div>
      </div>

      <!-- Lộ trình 5 Bài học trong Giáo án -->
      <div class="lesson-roadmap">
        ${course.lessons
          .map((l, idx) => {
            const done = window.HANYU_STORE.isLessonCompleted(l.id);
            const active = idx === lIdx;
            return `
              <button class="lesson-step-card ${active ? "active" : ""} ${done ? "done" : ""}" data-select-lesson="${idx}">
                <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
                  <span class="lesson-num">Bài ${l.number}</span>
                  <span class="lesson-status">${done ? "✓ Xong" : l.duration}</span>
                </div>
                <div class="lesson-step-title">${esc(l.title.replace(/^Bài \d+:\s*/, ""))}</div>
                <div class="lesson-step-zh">${esc(l.zhTitle)}</div>
              </button>`;
          })
          .join("")}
      </div>

      <!-- Khung chi tiết Bài học đang chọn -->
      <div class="card" style="margin-bottom:16px; padding:18px 20px;">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:12px;">
          <div>
            <div class="btn-row" style="gap:8px; margin-bottom:4px;">
              <span class="badge ${course.badgeClass}">${esc(course.code)} · Bài ${lesson.number}/${course.lessons.length}</span>
              <span class="badge">${I("clock", 12)} ${esc(lesson.duration)}</span>
              ${isDone ? `<span class="badge badge-jade">${I("check", 12)} Đã hoàn thành</span>` : ""}
            </div>
            <h3 style="margin:4px 0; font-size:21px; font-weight:800;">${esc(lesson.title)} <span style="font-family:var(--font-zh); font-weight:500; color:var(--text-muted); font-size:18px;">· ${esc(lesson.zhTitle)}</span></h3>
            <p class="muted-text" style="margin:2px 0 0;"><strong>Mục tiêu bài học:</strong> ${esc(lesson.goal)}</p>
          </div>
          <button class="btn ${isDone ? "btn-jade" : "btn-outline"} btn-sm" id="btnQuickComplete">
            ${isDone ? I("check", 14) + " Đã xong Bài " + lesson.number : I("plus", 14) + " Đánh dấu hoàn thành"}
          </button>
        </div>
      </div>

      <!-- 4 Bước học của Bài -->
      <div class="tabs">
        <button class="tab-btn ${activeTab === "vocab" ? "active" : ""}" data-ltab="vocab">1. Từ vựng & Hội thoại (${words.length})</button>
        <button class="tab-btn ${activeTab === "grammar" ? "active" : ""}" data-ltab="grammar">2. Ngữ pháp trọng tâm (${(lesson.grammar || []).length})</button>
        <button class="tab-btn ${activeTab === "practice" ? "active" : ""}" data-ltab="practice">3. Luyện tập Bài ${lesson.number}</button>
        <button class="tab-btn ${activeTab === "writing" ? "active" : ""}" data-ltab="writing">4. Tập viết & Hoàn thành</button>
      </div>

      ${tabContent}
    `;

    // Bind Course Banner buttons
    container.querySelector("#btnCourseMock").addEventListener("click", () => {
      window.HANYU_UI.navigate("practice", () => window.HANYU_PRACTICE.startSession("mixed", { level: courseId }));
    });
    container.querySelector("#btnCourseFlashcards").addEventListener("click", () => {
      window.HANYU_STUDY.openLevelInFlashcards(courseId);
      window.HANYU_UI.navigate("flashcards");
    });
    container.querySelector("#btnCourseAi").addEventListener("click", () => {
      window.HANYU_DECKS_AI.presetAiGenerator({
        topic: `Ôn tập tổng hợp giáo án ${course.code}`,
        level: courseId,
        words: window.HANYU_DATA.VOCAB.filter((w) => w.level === courseId)
      });
      window.HANYU_UI.navigate("ai-studio");
    });

    // Lesson switcher
    container.querySelectorAll("[data-select-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedLessonIdx[courseId] = Number(btn.dataset.selectLesson);
        selectedLessonTab[courseId] = "vocab";
        renderCourse(container, courseId);
      });
    });

    // Tab switcher
    container.querySelectorAll("[data-ltab], [data-goto-ltab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedLessonTab[courseId] = btn.dataset.ltab || btn.dataset.gotoLtab;
        renderCourse(container, courseId);
      });
    });

    // Complete toggle
    const handleComplete = () => {
      const nowDone = window.HANYU_STORE.toggleLessonCompleted(lesson.id);
      window.HANYU_SPEECH.playSfx(nowDone ? "complete" : "click");
      if (nowDone && window.HANYU_FX) {
        window.HANYU_FX.confetti("mega");
        window.HANYU_FX.floatXp(30);
      }
      window.HANYU_UI.toast(
        nowDone ? `Chúc mừng! Bạn đã hoàn thành ${lesson.title} (+30 XP)` : `Đã bỏ đánh dấu hoàn thành ${lesson.title}`,
        nowDone ? "ok" : "info"
      );
      window.HANYU_UI.refreshHeader();
      renderCourse(container, courseId);
    };
    const quickComp = container.querySelector("#btnQuickComplete");
    if (quickComp) quickComp.addEventListener("click", handleComplete);
    const fullComp = container.querySelector("#btnToggleLessonComplete");
    if (fullComp) fullComp.addEventListener("click", handleComplete);

    const nextLessonBtn = container.querySelector("#btnNextLesson");
    if (nextLessonBtn) {
      nextLessonBtn.addEventListener("click", () => {
        selectedLessonIdx[courseId] = lIdx + 1;
        selectedLessonTab[courseId] = "vocab";
        renderCourse(container, courseId);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Audio clicks
    container.querySelectorAll("[data-speak-txt]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        window.HANYU_SPEECH.speak(el.dataset.speakTxt);
      });
    });

    if (window.HANYU_EXTRAS_VIEW) {
      window.HANYU_EXTRAS_VIEW.attachTapLookup(container);
    }

    const dlgAll = (lesson.dialogue || []).map((d) => d.zh).join(" ");
    const btnDlg = container.querySelector("#btnSpeakAllDlg");
    if (btnDlg) btnDlg.addEventListener("click", () => window.HANYU_SPEECH.speak(dlgAll));
    const btnDlgSlow = container.querySelector("#btnSpeakAllDlgSlow");
    if (btnDlgSlow) btnDlgSlow.addEventListener("click", () => window.HANYU_SPEECH.speak(dlgAll, { slow: true }));
    const btnTogPy = container.querySelector("#btnToggleDlgPy");
    if (btnTogPy) {
      btnTogPy.addEventListener("click", () => {
        dialogueOpts.showPy = !dialogueOpts.showPy;
        renderCourse(container, courseId);
      });
    }
    const btnTogVi = container.querySelector("#btnToggleDlgVi");
    if (btnTogVi) {
      btnTogVi.addEventListener("click", () => {
        dialogueOpts.showVi = !dialogueOpts.showVi;
        renderCourse(container, courseId);
      });
    }

    // Write word buttons
    container.querySelectorAll("[data-write-word]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const w = words[Number(btn.dataset.writeWord)];
        if (!w) return;
        const firstHan = (w.hanzi.match(/[\u4e00-\u9fff]/) || [w.hanzi[0]])[0];
        const found = window.HANYU_DATA.WRITING_CHARS.find((c) => c.char === firstHan) || {
          char: firstHan,
          pinyin: w.pinyin,
          level: courseId,
          meaning: w.meaning,
          strokes: 0,
          radical: "",
          order: w.tip || ""
        };
        window.HANYU_STUDY.selectWriteChar(found);
        window.HANYU_UI.navigate("writing");
      });
    });

    container.querySelectorAll("[data-open-write-char]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = btn.dataset.openWriteChar;
        const found = window.HANYU_DATA.WRITING_CHARS.find((c) => c.char === ch) || {
          char: ch,
          pinyin: "",
          level: courseId,
          meaning: "Chữ Hán trong bài",
          strokes: 0,
          radical: "",
          order: ""
        };
        window.HANYU_STUDY.selectWriteChar(found);
        window.HANYU_UI.navigate("writing");
      });
    });

    // Lesson-scoped Flashcards
    const openLessonFc = () => {
      window.HANYU_STUDY.openCustomWordsInFlashcards(words, `${course.code} · ${lesson.title}`);
      window.HANYU_UI.navigate("flashcards");
    };
    const fcQ = container.querySelector("#btnLessonFlashcardsQuick");
    if (fcQ) fcQ.addEventListener("click", openLessonFc);
    const fcP = container.querySelector("#btnPracticeLessonFc");
    if (fcP) fcP.addEventListener("click", openLessonFc);

    // Lesson-scoped Practice launchers
    container.querySelectorAll("[data-lesson-practice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const m = btn.dataset.lessonPractice;
        window.HANYU_UI.navigate("practice", () =>
          window.HANYU_PRACTICE.startLessonSession(m, courseId, lesson)
        );
      });
    });

    // Lesson-scoped AI Generator
    const aiP = container.querySelector("#btnPracticeLessonAi");
    if (aiP) {
      aiP.addEventListener("click", () => {
        window.HANYU_DECKS_AI.presetAiGenerator({
          topic: `${course.code} - ${lesson.title} (${lesson.zhTitle})`,
          level: courseId,
          words
        });
        window.HANYU_UI.navigate("ai-studio");
      });
    }
  }

  function openCourseLesson(courseId, lessonIdx) {
    if (lessonIdx !== undefined) selectedLessonIdx[courseId] = lessonIdx;
    selectedLessonTab[courseId] = "vocab";
  }

  return {
    renderCourse,
    getCourseProgress,
    openCourseLesson
  };
})();

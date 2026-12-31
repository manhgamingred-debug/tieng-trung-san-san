/* ==========================================================================
   Hán Ngữ Studio — Trung tâm Luyện Bài Tập (7 chế độ tương tác + Đề AI)
   ========================================================================== */

window.HANYU_PRACTICE = (function () {
  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const I = (name, size = 16) => window.HANYU_ICONS.icon(name, size);

  function pyHtml(py) {
    const enabled = window.HANYU_STORE.getState().settings.toneColors;
    return window.HANYU_DATA.colorizePinyinHtml(py, enabled);
  }

  // Trạng thái phiên làm bài hiện tại
  let selectedLevel = "ALL"; // ALL | HSK0 | HSK1 | HSK2 | HSK3 | deck:<id>
  let session = null;
  let mockTimerId = null;

  function stopMockTimer() {
    if (mockTimerId) {
      clearInterval(mockTimerId);
      mockTimerId = null;
    }
  }

  function normalizePinyin(s) {
    return String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ü/gi, "u")
      .replace(/[^a-zA-Z0-9]/g, "")
      .toLowerCase();
  }

  function buildMeasureWordQuestions(levelFilter, count = 8) {
    let pool = window.HANYU_EXTRAS.MEASURE_WORDS;
    if (levelFilter && ["HSK1", "HSK2", "HSK3"].includes(levelFilter)) {
      pool = pool.filter((m) => m.level === levelFilter);
    }
    return shuffle(pool)
      .slice(0, Math.min(count, pool.length))
      .map((m) => ({
        kind: "cloze",
        mistakeKey: `mw_${m.mw}`,
        level: m.level,
        tag: `${m.level} · Lượng từ (量词)`,
        prompt: "Chọn lượng từ phù hợp nhất điền vào chỗ trống:",
        sentence: m.question,
        pinyin: "",
        translation: `${m.example} (${m.exVi})`,
        speechText: m.question.replace(/_{2,}/, m.answer),
        options: shuffle(m.options).map((o) => ({ label: o, value: o })),
        answer: m.answer,
        explanation: `${m.mw} (${m.pinyin} · ${m.hv}): ${m.usage} Ví dụ: ${m.example} (${m.exVi}).`
      }));
  }

  function buildSimilarHanziQuestions(levelFilter, count = 8) {
    let pool = window.HANYU_EXTRAS.SIMILAR_HANZI;
    if (levelFilter && ["HSK0", "HSK1", "HSK2", "HSK3"].includes(levelFilter)) {
      const sub = pool.filter((s) => s.level === levelFilter);
      if (sub.length >= 2) pool = sub;
    }
    return shuffle(pool)
      .slice(0, Math.min(count, pool.length))
      .map((s) => ({
        kind: "mcq",
        mistakeKey: s.id,
        level: s.level,
        tag: `${s.level} · Chữ gần giống`,
        prompt: s.quizPrompt,
        displayMain: s.chars.map((c) => c.char).join(" / "),
        isMeaningPrompt: false,
        speechText: s.answer,
        hanzi: s.answer,
        pinyin: (s.chars.find((c) => c.char === s.answer) || {}).pinyin || "",
        translation: (s.chars.find((c) => c.char === s.answer) || {}).meaning || "",
        options: shuffle(s.options).map((o) => ({ label: o, value: o })),
        answer: s.answer,
        explanation: `${s.tip} (${s.chars.map((c) => `${c.char}: ${c.meaning}`).join(" · ")})`
      }));
  }

  function buildTypingQuestions(levelFilter, count = 8) {
    const pool = getVocabPool(levelFilter);
    return shuffle(pool)
      .slice(0, Math.min(count, pool.length))
      .map((w) => ({
        kind: "typing",
        wordId: w.id,
        wordObj: w,
        level: w.level,
        tag: `${w.level} · Gõ Pinyin nhớ từ`,
        prompt: "Nhìn chữ Hán và gõ Pinyin tương ứng (có dấu hoặc không dấu đều được):",
        displayMain: w.hanzi,
        hanzi: w.hanzi,
        pinyin: w.pinyin,
        translation: w.meaning,
        speechText: w.hanzi,
        answer: w.pinyin,
        options: [],
        explanation: `${w.hanzi} đọc là “${w.pinyin}” — nghĩa: ${w.meaning}. ${w.tip || ""}`
      }));
  }

  function getVocabPool(levelFilter) {
    const st = window.HANYU_STORE.getState();
    if (levelFilter && levelFilter.startsWith("deck:")) {
      const deckId = levelFilter.slice(5);
      const deck = (st.customDecks || []).find((d) => d.id === deckId);
      return deck ? deck.words : [];
    }
    if (!levelFilter || levelFilter === "ALL") {
      return window.HANYU_DATA.VOCAB;
    }
    return window.HANYU_DATA.VOCAB.filter((w) => w.level === levelFilter);
  }

  function buildVocabMcqFromWords(pool, count = 8, listenOnly = false) {
    const allVocab = window.HANYU_STORE.getAllVocab();
    if (!pool || pool.length < 2) return [];
    const chosen = shuffle(pool).slice(0, Math.min(count, pool.length));

    return chosen.map((word) => {
      const distractors = shuffle(
        allVocab.filter((w) => w.hanzi !== word.hanzi && w.meaning !== word.meaning)
      ).slice(0, 3);

      if (listenOnly) {
        const opts = shuffle([word, ...distractors]).map((w) => ({
          label: `${w.hanzi} — ${w.meaning}`,
          value: w.hanzi
        }));
        return {
          kind: "listen",
          wordId: word.id,
          wordObj: word,
          level: word.level,
          tag: "Nghe phát âm",
          prompt: "Nghe phát âm tiếng Trung và chọn đáp án đúng:",
          speechText: word.hanzi,
          hanzi: word.hanzi,
          pinyin: word.pinyin,
          translation: word.meaning,
          options: opts,
          answer: word.hanzi,
          explanation: `${word.hanzi} (${word.pinyin}): ${word.meaning}. Ví dụ: ${word.example} (${word.exVi})`
        };
      }

      const viToZh = Math.random() < 0.4;
      if (viToZh) {
        const opts = shuffle([word, ...distractors]).map((w) => ({
          label: w.hanzi,
          sub: w.pinyin,
          value: w.hanzi
        }));
        return {
          kind: "mcq",
          wordId: word.id,
          wordObj: word,
          level: word.level,
          tag: `${word.level} · Chọn chữ Hán`,
          prompt: `Từ tiếng Trung nào có nghĩa là: "${word.meaning}"?`,
          displayMain: word.meaning,
          isMeaningPrompt: true,
          speechText: word.hanzi,
          hanzi: word.hanzi,
          pinyin: word.pinyin,
          translation: word.meaning,
          options: opts,
          answer: word.hanzi,
          explanation: `${word.hanzi} (${word.pinyin}) = ${word.meaning}. ${word.tip || ""} Ví dụ: ${word.example}`
        };
      } else {
        const opts = shuffle([word, ...distractors]).map((w) => ({
          label: w.meaning,
          value: w.meaning
        }));
        return {
          kind: "mcq",
          wordId: word.id,
          wordObj: word,
          level: word.level,
          tag: `${word.level} · Từ vựng`,
          prompt: "Chọn nghĩa tiếng Việt đúng cho từ sau:",
          displayMain: word.hanzi,
          displayPinyin: word.pinyin,
          speechText: word.hanzi,
          hanzi: word.hanzi,
          pinyin: word.pinyin,
          translation: word.meaning,
          options: opts,
          answer: word.meaning,
          explanation: `${word.hanzi} (${word.pinyin}) = ${word.meaning}. ${word.tip || ""} Ví dụ: ${word.example} — ${word.exVi}`
        };
      }
    });
  }

  function buildVocabMcqQuestions(levelFilter, count = 8, listenOnly = false) {
    return buildVocabMcqFromWords(getVocabPool(levelFilter), count, listenOnly);
  }

  function buildToneQuestions(count = 8) {
    const drills = shuffle(window.HANYU_DATA.TONE_DRILLS).slice(0, count);
    return drills.map((d) => ({
      kind: "tone",
      level: "HSK0",
      tag: "Nhập môn · Thanh điệu",
      prompt: `Nghe kỹ và chọn đúng Pinyin (thanh điệu) cho chữ "${d.hanzi}" (${d.meaning}):`,
      displayMain: d.hanzi,
      speechText: d.hanzi,
      hanzi: d.hanzi,
      pinyin: d.pinyin,
      translation: d.meaning,
      options: d.group.map((g) => ({ label: g, value: g, isPinyin: true })),
      answer: d.pinyin,
      explanation: `Chữ ${d.hanzi} đọc là "${d.pinyin}" (Thanh ${d.tone}), nghĩa là "${d.meaning}".`
    }));
  }

  function buildClozeQuestions(levelFilter, count = 8) {
    let pool = window.HANYU_DATA.CLOZE_EXERCISES;
    if (levelFilter && ["HSK1", "HSK2", "HSK3"].includes(levelFilter)) {
      pool = pool.filter((c) => c.level === levelFilter);
    }
    return shuffle(pool)
      .slice(0, Math.min(count, pool.length))
      .map((c) => ({
        kind: "cloze",
        mistakeKey: c.id,
        level: c.level,
        tag: `${c.level} · ${c.grammar}`,
        prompt: "Chọn từ thích hợp điền vào chỗ trống:",
        sentence: c.sentence,
        pinyin: c.pinyin,
        translation: c.translation,
        speechText: c.sentence.replace(/_{2,}|（\s*）|\(\s*\)/, c.answer),
        options: shuffle(c.options).map((o) => ({ label: o, value: o })),
        answer: c.answer,
        explanation: c.explanation
      }));
  }

  function buildScrambleQuestions(levelFilter, count = 6) {
    let pool = window.HANYU_DATA.SCRAMBLE_EXERCISES;
    if (levelFilter && ["HSK1", "HSK2", "HSK3"].includes(levelFilter)) {
      pool = pool.filter((s) => s.level === levelFilter);
    }
    return shuffle(pool)
      .slice(0, Math.min(count, pool.length))
      .map((s) => ({
        kind: "scramble",
        mistakeKey: s.id,
        level: s.level,
        tag: `${s.level} · ${s.grammar}`,
        prompt: "Sắp xếp các từ dưới đây thành câu tiếng Trung hoàn chỉnh:",
        tokens: shuffle(s.tokens.map((t, i) => ({ id: i, text: t }))),
        answer: s.answer,
        pinyin: s.pinyin,
        translation: s.translation,
        speechText: s.answer,
        explanation: s.explanation
      }));
  }

  function buildMixedQuestions(levelFilter) {
    const q1 = buildVocabMcqQuestions(levelFilter, 3, false);
    const q2 = buildVocabMcqQuestions(levelFilter, 2, true);
    const q3 = levelFilter === "HSK0" ? buildToneQuestions(3) : buildClozeQuestions(levelFilter, 3);
    const q4 = levelFilter === "HSK0" ? [] : buildScrambleQuestions(levelFilter, 2);
    return shuffle([...q1, ...q2, ...q3, ...q4]);
  }

  function buildMistakeQuestions() {
    const st = window.HANYU_STORE.getState();
    const mistakes = st.mistakes || [];
    const allVocab = window.HANYU_STORE.getAllVocab();
    if (!mistakes.length) return [];

    return mistakes.slice(0, 10).map((m) => {
      // Nếu là câu cloze có sẵn trong giáo trình
      const cloze = window.HANYU_DATA.CLOZE_EXERCISES.find((c) => c.id === m.key);
      if (cloze) {
        return {
          kind: "cloze",
          mistakeKey: cloze.id,
          resolveOnCorrect: true,
          level: cloze.level,
          tag: `Ôn lỗi sai · ${cloze.grammar}`,
          prompt: "Điền lại từ chính xác vào chỗ trống:",
          sentence: cloze.sentence,
          pinyin: cloze.pinyin,
          translation: cloze.translation,
          speechText: cloze.sentence.replace("___", cloze.answer),
          options: shuffle(cloze.options).map((o) => ({ label: o, value: o })),
          answer: cloze.answer,
          explanation: cloze.explanation
        };
      }
      // Nếu là câu scramble có sẵn
      const scr = window.HANYU_DATA.SCRAMBLE_EXERCISES.find((s) => s.id === m.key);
      if (scr) {
        return {
          kind: "scramble",
          mistakeKey: scr.id,
          resolveOnCorrect: true,
          level: scr.level,
          tag: `Ôn lỗi sai · ${scr.grammar}`,
          prompt: "Sắp xếp lại câu bạn từng làm nhầm:",
          tokens: shuffle(scr.tokens.map((t, i) => ({ id: i, text: t }))),
          answer: scr.answer,
          pinyin: scr.pinyin,
          translation: scr.translation,
          speechText: scr.answer,
          explanation: scr.explanation
        };
      }
      // Nếu là từ vựng hoặc lỗi chung -> dựng trắc nghiệm 4 lựa chọn
      const distractors = shuffle(
        allVocab.filter((w) => w.meaning !== m.answer && w.hanzi !== m.answer)
      )
        .slice(0, 3)
        .map((w) => (m.isHanziAnswer ? w.hanzi : w.meaning));

      return {
        kind: "mcq",
        mistakeKey: m.key,
        resolveOnCorrect: true,
        level: m.level || "HSK1",
        tag: "Ôn lại lỗi sai",
        prompt: m.prompt || "Chọn đáp án đúng cho mục bạn từng làm sai:",
        displayMain: m.hanzi || m.prompt,
        displayPinyin: m.pinyin || "",
        speechText: m.hanzi || m.answer,
        hanzi: m.hanzi || "",
        pinyin: m.pinyin || "",
        translation: m.meaning || m.answer,
        options: shuffle([m.answer, ...distractors]).map((v) => ({ label: v, value: v })),
        answer: m.answer,
        explanation: m.explanation || `${m.hanzi || ""} (${m.pinyin || ""}): ${m.meaning || m.answer}`
      };
    });
  }

  function startLessonSession(mode, courseId, lesson) {
    const returnView = courseId === "HSK1" ? "hsk1" : courseId === "HSK2" ? "hsk2" : "hsk3";
    const words = window.HANYU_SYLLABUS.getLessonWords(lesson);
    const clozes = window.HANYU_SYLLABUS.getLessonCloze(lesson);
    const scrambles = window.HANYU_SYLLABUS.getLessonScramble(lesson);
    const readings = window.HANYU_SYLLABUS.getLessonReadings(lesson);

    if (mode === "reading") {
      const list = readings.length ? readings : window.HANYU_DATA.READING_PASSAGES.filter((r) => r.level === courseId);
      if (!list.length) {
        window.HANYU_UI.toast("Bài học này chưa có bài đọc riêng.", "warn");
        return;
      }
      session = {
        mode: "reading",
        title: `${courseId} · ${lesson.title}`,
        returnView,
        passages: list,
        currentPassage: list[0],
        showPinyin: true,
        showTranslation: false,
        answers: {},
        submitted: false
      };
      render();
      return;
    }

    let questions = [];
    let title = `${courseId} · ${lesson.title}`;
    const mapCloze = (list) =>
      list.map((c) => ({
        kind: "cloze",
        mistakeKey: c.id,
        level: c.level,
        tag: `${courseId} · ${c.grammar}`,
        prompt: "Chọn từ thích hợp điền vào chỗ trống:",
        sentence: c.sentence,
        pinyin: c.pinyin,
        translation: c.translation,
        speechText: c.sentence.replace(/_{2,}|（\s*）|\(\s*\)/, c.answer),
        options: shuffle(c.options).map((o) => ({ label: o, value: o })),
        answer: c.answer,
        explanation: c.explanation
      }));
    const mapScramble = (list) =>
      list.map((s) => ({
        kind: "scramble",
        mistakeKey: s.id,
        level: s.level,
        tag: `${courseId} · ${s.grammar}`,
        prompt: "Sắp xếp các từ dưới đây thành câu tiếng Trung hoàn chỉnh:",
        tokens: shuffle(s.tokens.map((t, i) => ({ id: i, text: t }))),
        answer: s.answer,
        pinyin: s.pinyin,
        translation: s.translation,
        speechText: s.answer,
        explanation: s.explanation
      }));

    if (mode === "vocab") {
      title += " (Từ vựng)";
      questions = buildVocabMcqFromWords(words, words.length, false);
    } else if (mode === "listen") {
      title += " (Nghe phát âm)";
      questions = buildVocabMcqFromWords(words, words.length, true);
    } else if (mode === "cloze") {
      title += " (Điền từ ngữ pháp)";
      questions = mapCloze(clozes.length ? clozes : window.HANYU_DATA.CLOZE_EXERCISES.filter((c) => c.level === courseId).slice(0, 5));
    } else if (mode === "scramble") {
      title += " (Sắp xếp câu)";
      questions = mapScramble(scrambles.length ? scrambles : window.HANYU_DATA.SCRAMBLE_EXERCISES.filter((s) => s.level === courseId).slice(0, 4));
    } else {
      // Tổng hợp riêng bài học này
      title += " (Bài tập tổng hợp)";
      const qV = buildVocabMcqFromWords(words, 4, false);
      const qL = buildVocabMcqFromWords(words, 2, true);
      const qC = mapCloze(clozes);
      const qS = mapScramble(scrambles);
      questions = shuffle([...qV, ...qL, ...qC, ...qS]);
    }

    if (!questions.length) {
      window.HANYU_UI.toast("Chưa có câu hỏi cho mục này.", "warn");
      return;
    }

    session = {
      mode: "lesson_" + mode,
      lessonCourseId: courseId,
      lessonObj: lesson,
      lessonMode: mode,
      returnView,
      title,
      level: courseId,
      questions,
      idx: 0,
      correctCount: 0,
      combo: 0,
      answered: false,
      lastCorrect: false,
      userAnswer: null,
      scramblePicked: [],
      showPyHint: false,
      aiExplainText: "",
      aiExplainLoading: false,
      finished: false
    };

    render();
    autoSpeakIfListening();
  }

  function startCustomWordsSession(mode, words, title, returnView) {
    const pool = (words || []).slice();
    if (pool.length < 2) {
      window.HANYU_UI.toast("Cần ít nhất 2 từ vựng để bắt đầu bài luyện tập.", "warn");
      return;
    }
    const questions = buildVocabMcqFromWords(pool, Math.min(10, pool.length), mode === "listen");
    stopMockTimer();
    session = {
      mode,
      title: title || "Luyện tập bộ từ đã chọn",
      level: "CUSTOM",
      returnView: returnView || "vocab",
      customPool: pool,
      customMode: mode,
      customTitle: title,
      questions,
      idx: 0,
      correctCount: 0,
      combo: 0,
      answered: false,
      lastCorrect: false,
      userAnswer: null,
      scramblePicked: [],
      showPyHint: false,
      aiExplainText: "",
      aiExplainLoading: false,
      finished: false,
      isMock: false,
      timeLeftSec: 0
    };
    render();
    autoSpeakIfListening();
  }

  function exitCurrentSession() {
    stopMockTimer();
    const back = session && session.returnView;
    window.HANYU_SPEECH.stop();
    session = null;
    if (back) {
      window.HANYU_UI.navigate(back);
    } else {
      render();
    }
  }

  function startSession(mode, opts = {}) {
    const lvl = opts.level || selectedLevel;
    selectedLevel = lvl;

    if (mode === "reading") {
      let passages = window.HANYU_DATA.READING_PASSAGES;
      if (["HSK1", "HSK2", "HSK3"].includes(lvl)) {
        passages = passages.filter((p) => p.level === lvl);
      }
      if (!passages.length) passages = window.HANYU_DATA.READING_PASSAGES;
      const passage = opts.passage || passages[0];
      session = {
        mode: "reading",
        title: "Đọc hiểu tiếng Trung",
        passages,
        currentPassage: passage,
        showPinyin: true,
        showTranslation: false,
        answers: {},
        submitted: false
      };
      render();
      return;
    }

    let questions = [];
    let title = "Luyện bài tập";

    if (mode === "ai" && opts.aiSet) {
      title = `Đề AI · ${opts.aiSet.title}`;
      questions = opts.aiSet.questions.map((q, idx) => {
        if (q.kind === "scramble") {
          const toks = Array.isArray(q.tokens) && q.tokens.length ? q.tokens : q.answer.split("");
          return {
            kind: "scramble",
            mistakeKey: `ai_${opts.aiSet.id}_${idx}`,
            level: opts.aiSet.level || "AI",
            tag: q.tag || "AI · Sắp xếp câu",
            prompt: q.prompt || "Sắp xếp thành câu tiếng Trung hoàn chỉnh:",
            tokens: shuffle(toks.map((t, i) => ({ id: i, text: t }))),
            answer: q.answer,
            pinyin: q.pinyin,
            translation: q.translation,
            speechText: q.speechText || q.answer,
            explanation: q.explanation
          };
        }
        const rawOpts = Array.isArray(q.options) && q.options.length >= 2 ? q.options : [q.answer];
        if (!rawOpts.includes(q.answer)) rawOpts[0] = q.answer;
        return {
          kind: q.kind === "cloze" ? "cloze" : "mcq",
          mistakeKey: `ai_${opts.aiSet.id}_${idx}`,
          level: opts.aiSet.level || "AI",
          tag: q.tag || (q.kind === "cloze" ? "AI · Điền từ" : "AI · Trắc nghiệm"),
          prompt: q.prompt,
          sentence: q.sentence || "",
          displayMain: q.kind === "cloze" ? "" : (q.sentence || ""),
          pinyin: q.pinyin,
          translation: q.translation,
          speechText: q.speechText || q.answer,
          options: shuffle(rawOpts).map((o) => ({ label: o, value: o })),
          answer: q.answer,
          explanation: q.explanation
        };
      });
    } else if (mode === "vocab") {
      title = "Trắc nghiệm Từ vựng & Pinyin";
      questions = buildVocabMcqQuestions(lvl, 8, false);
    } else if (mode === "listen") {
      title = "Luyện Nghe phát âm";
      questions = buildVocabMcqQuestions(lvl, 8, true);
    } else if (mode === "tones") {
      title = "Phân biệt 4 Thanh điệu";
      questions = buildToneQuestions(8);
    } else if (mode === "cloze") {
      title = "Điền từ vào chỗ trống (Ngữ pháp)";
      questions = buildClozeQuestions(lvl, 8);
    } else if (mode === "scramble") {
      title = "Sắp xếp câu tiếng Trung";
      questions = buildScrambleQuestions(lvl, 6);
    } else if (mode === "mixed") {
      title = `Đề tổng hợp (${lvl === "ALL" ? "HSK 0–3" : lvl})`;
      questions = buildMixedQuestions(lvl);
    } else if (mode === "measure") {
      title = "Luyện Lượng từ (量词)";
      questions = buildMeasureWordQuestions(lvl, 10);
    } else if (mode === "similar") {
      title = "Phân biệt chữ Hán gần giống";
      questions = buildSimilarHanziQuestions(lvl, 8);
    } else if (mode === "typing") {
      title = "Luyện gõ Pinyin nhớ từ";
      questions = buildTypingQuestions(lvl, 8);
    } else if (mode === "mock") {
      const mLvl = ["HSK1", "HSK2", "HSK3"].includes(lvl) ? lvl : "HSK1";
      title = `Thi thử ${mLvl} (Bấm giờ 8 phút)`;
      const pListen = buildVocabMcqQuestions(mLvl, 4, true).map((q) => Object.assign(q, { tag: `Phần 1 · Nghe ${mLvl}` }));
      const pVocab = buildVocabMcqQuestions(mLvl, 4, false).map((q) => Object.assign(q, { tag: `Phần 2 · Đọc ${mLvl}` }));
      const pGram = buildClozeQuestions(mLvl, 2).concat(buildScrambleQuestions(mLvl, 2)).map((q) => Object.assign(q, { tag: `Phần 3 · Ngữ pháp ${mLvl}` }));
      questions = [...pListen, ...pVocab, ...pGram];
    } else if (mode === "mistakes") {
      title = "Ôn tập Sổ lỗi sai";
      questions = buildMistakeQuestions();
    }

    if (!questions.length) {
      window.HANYU_UI.toast("Chưa đủ dữ liệu cho chế độ này (hãy chọn trình độ khác hoặc thêm từ vào bộ đề).", "warn");
      return;
    }

    stopMockTimer();
    session = {
      mode,
      title,
      level: lvl,
      questions,
      idx: 0,
      correctCount: 0,
      combo: 0,
      answered: false,
      lastCorrect: false,
      userAnswer: null,
      scramblePicked: [],
      showPyHint: false,
      aiExplainText: "",
      aiExplainLoading: false,
      finished: false,
      isMock: mode === "mock",
      timeLeftSec: mode === "mock" ? 480 : 0
    };

    if (session.isMock) {
      mockTimerId = setInterval(() => {
        if (!session || session.finished) {
          stopMockTimer();
          return;
        }
        session.timeLeftSec -= 1;
        const tEl = document.getElementById("mockTimerBadge");
        if (tEl) {
          const mm = String(Math.floor(Math.max(0, session.timeLeftSec) / 60)).padStart(2, "0");
          const ss = String(Math.max(0, session.timeLeftSec) % 60).padStart(2, "0");
          tEl.textContent = `${mm}:${ss}`;
        }
        if (session.timeLeftSec <= 0) {
          stopMockTimer();
          session.finished = true;
          window.HANYU_UI.toast("Đã hết giờ làm bài thi thử!", "warn");
          window.HANYU_STORE.addHistory({ title: session.title, mode: "mock", score: session.correctCount, total: session.questions.length });
          render();
        }
      }, 1000);
    }

    render();
    autoSpeakIfListening();
  }

  function autoSpeakIfListening() {
    if (!session || session.finished || session.mode === "reading") return;
    const q = session.questions[session.idx];
    if (q && (q.kind === "listen" || q.kind === "tone")) {
      setTimeout(() => window.HANYU_SPEECH.speak(q.speechText), 250);
    }
  }

  function submitMcqAnswer(value) {
    if (!session || session.answered) return;
    const q = session.questions[session.idx];
    const isCorrect = String(value).trim() === String(q.answer).trim();
    session.answered = true;
    session.lastCorrect = isCorrect;
    session.userAnswer = value;
    if (isCorrect) {
      session.correctCount += 1;
      session.combo = (session.combo || 0) + 1;
    } else {
      session.combo = 0;
    }

    window.HANYU_SPEECH.playSfx(isCorrect ? (session.combo >= 3 && session.combo % 3 === 0 ? "combo" : "correct") : "wrong");
    if (q.speechText) {
      setTimeout(() => window.HANYU_SPEECH.speak(q.speechText), 180);
    }

    window.HANYU_STORE.recordAnswer({
      isCorrect,
      xpGain: 10,
      wordId: q.wordId,
      mistakeInfo: {
        key: q.mistakeKey || q.wordId || `${q.kind}_${q.answer}`,
        type: q.kind,
        level: q.level,
        prompt: q.prompt,
        hanzi: q.hanzi || q.sentence || "",
        pinyin: q.pinyin || "",
        meaning: q.translation || "",
        answer: q.answer,
        isHanziAnswer: /[\u4e00-\u9fff]/.test(q.answer),
        explanation: q.explanation,
        resolveOnCorrect: !!q.resolveOnCorrect
      }
    });

    window.HANYU_UI.refreshHeader();
    render();

    if (window.HANYU_FX) {
      const card = document.querySelector(".question-card");
      if (isCorrect) {
        const hitBtn = document.querySelector(".option-btn.correct") || card;
        window.HANYU_FX.pop(hitBtn);
        window.HANYU_FX.burst(hitBtn, session.combo >= 3 ? 24 : 16);
        window.HANYU_FX.floatXp(10, hitBtn);
        if (session.combo >= 2) window.HANYU_FX.showCombo(session.combo);
      } else {
        window.HANYU_FX.shake(card);
      }
    }
  }

  function submitScramble() {
    if (!session || session.answered) return;
    const q = session.questions[session.idx];
    const built = session.scramblePicked.map((t) => t.text).join("");
    if (!built) {
      window.HANYU_UI.toast("Hãy bấm chọn các từ bên dưới để ghép câu trước!", "warn");
      return;
    }
    const norm = (s) => String(s).replace(/\s+/g, "").replace(/[.,!?，。！？]/g, "");
    const isCorrect = built === q.answer || norm(built) === norm(q.answer);
    session.answered = true;
    session.lastCorrect = isCorrect;
    session.userAnswer = built;
    if (isCorrect) {
      session.correctCount += 1;
      session.combo = (session.combo || 0) + 1;
    } else {
      session.combo = 0;
    }

    window.HANYU_SPEECH.playSfx(isCorrect ? (session.combo >= 3 ? "combo" : "correct") : "wrong");
    setTimeout(() => window.HANYU_SPEECH.speak(q.speechText || q.answer), 180);

    window.HANYU_STORE.recordAnswer({
      isCorrect,
      xpGain: 15,
      mistakeInfo: {
        key: q.mistakeKey || `scr_${q.answer}`,
        type: "scramble",
        level: q.level,
        prompt: q.prompt,
        hanzi: q.answer,
        pinyin: q.pinyin,
        meaning: q.translation,
        answer: q.answer,
        isHanziAnswer: true,
        explanation: q.explanation,
        resolveOnCorrect: !!q.resolveOnCorrect
      }
    });

    window.HANYU_UI.refreshHeader();
    render();

    if (window.HANYU_FX) {
      const card = document.querySelector(".question-card");
      if (isCorrect) {
        const zone = document.getElementById("scrambleAnswerZone") || card;
        window.HANYU_FX.pop(zone);
        window.HANYU_FX.burst(zone, 22);
        window.HANYU_FX.floatXp(15, zone);
        if (session.combo >= 2) window.HANYU_FX.showCombo(session.combo);
      } else {
        window.HANYU_FX.shake(card);
      }
    }
  }

  function nextQuestion() {
    if (!session) return;
    if (session.idx + 1 >= session.questions.length) {
      session.finished = true;
      window.HANYU_SPEECH.playSfx("complete");
      window.HANYU_STORE.addHistory({
        title: session.title,
        mode: session.mode,
        score: session.correctCount,
        total: session.questions.length
      });
      window.HANYU_UI.refreshHeader();
      render();
      if (window.HANYU_FX) {
        const pct = Math.round((session.correctCount / Math.max(1, session.questions.length)) * 100);
        if (pct >= 60) window.HANYU_FX.confetti(pct >= 85 ? "mega" : "normal");
      }
      return;
    }
    session.idx += 1;
    session.answered = false;
    session.lastCorrect = false;
    session.userAnswer = null;
    session.scramblePicked = [];
    session.showPyHint = false;
    session.aiExplainText = "";
    session.aiExplainLoading = false;
    render();
    autoSpeakIfListening();
  }

  async function askAiExplain() {
    if (!session || session.aiExplainLoading) return;
    const q = session.questions[session.idx];
    session.aiExplainLoading = true;
    session.aiExplainText = "";
    render();
    try {
      const text = await window.HANYU_GEMINI.explainMistake({
        question: `${q.prompt} ${q.sentence || q.displayMain || ""}`,
        userAnswer: session.userAnswer,
        correctAnswer: q.answer,
        extraContext: `Pinyin: ${q.pinyin || ""} | Nghĩa: ${q.translation || ""}`
      });
      session.aiExplainText = text;
    } catch (err) {
      session.aiExplainText = "⚠️ " + err.message;
    } finally {
      session.aiExplainLoading = false;
      render();
    }
  }

  function renderLobby(container) {
    const st = window.HANYU_STORE.getState();
    const decks = st.customDecks || [];
    const mistakesCount = (st.mistakes || []).length;
    const aiSets = st.aiSets || [];

    const levelChips = [
      { id: "ALL", label: "Tất cả (HSK 0–3)" },
      { id: "HSK0", label: "Nhập môn" },
      { id: "HSK1", label: "HSK 1" },
      { id: "HSK2", label: "HSK 2" },
      { id: "HSK3", label: "HSK 3" },
      ...decks.map((d) => ({ id: "deck:" + d.id, label: `📚 ${d.name} (${d.words.length})` }))
    ];

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="title-with-ico">${I("clipboard", 24)} Trung tâm Làm Bài Tập Tiếng Trung</h2>
          <p>Chọn trình độ hoặc bộ từ vựng của bạn, sau đó chọn dạng bài muốn rèn luyện.</p>
        </div>
        ${mistakesCount > 0 ? `<button class="btn btn-primary" id="btnStartMistakes">${I("refresh", 15)} Ôn Sổ lỗi sai (${mistakesCount})</button>` : ""}
      </div>

      <div class="card" style="margin-bottom: 18px;">
        <div class="card-header" style="margin-bottom: 10px;">
          <h3 class="card-title">1. Chọn trình độ / Bộ từ vựng</h3>
          <span class="badge badge-indigo">Phím tắt: 1–4 chọn đáp án · Enter câu tiếp · R nghe lại</span>
        </div>
        <div class="chip-row" style="margin-bottom: 0;">
          ${levelChips
            .map(
              (c) =>
                `<button class="chip ${selectedLevel === c.id ? "active" : ""}" data-lvl="${esc(c.id)}">${esc(c.label.replace(/^📚\s*/, ""))}</button>`
            )
            .join("")}
        </div>
      </div>

      <div class="practice-section-title">${I("timer", 16)} 1. Thi thử HSK & Đánh giá tổng hợp</div>
      <div class="card" style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px; border-left:4px solid var(--navy);">
        <div>
          <h3 class="card-title">Thi thử HSK có bấm giờ (Thang 200 điểm · Đạt ≥ 120)</h3>
          <p class="muted-text" style="margin:4px 0 0;">Mô phỏng đề thi thật 8 phút gồm 3 phần: Nghe → Đọc hiểu / Từ vựng → Ngữ pháp & Sắp xếp câu.</p>
        </div>
        <div class="btn-row">
          <button class="btn btn-jade btn-sm" data-mock-lvl="HSK1">Thi thử HSK 1</button>
          <button class="btn btn-primary btn-sm" data-mock-lvl="HSK2">Thi thử HSK 2</button>
          <button class="btn btn-outline btn-sm" data-mock-lvl="HSK3">Thi thử HSK 3</button>
          <button class="btn btn-soft btn-sm" data-mode="mixed">Đề tự do</button>
        </div>
      </div>

      <div class="practice-section-title">${I("bookOpen", 16)} 2. Từ vựng, Nghe & Phản xạ phát âm</div>
      <div class="grid-4">
        <button class="mode-card" data-mode="vocab">
          <div class="mode-icon-box">${I("bookOpen", 20)}</div>
          <h3>Trắc nghiệm Từ vựng</h3>
          <p>Hán tự ↔ Nghĩa Việt ↔ Pinyin có phát âm chuẩn.</p>
          <span class="badge badge-red">8 câu</span>
        </button>

        <button class="mode-card" data-mode="typing">
          <div class="mode-icon-box indigo">${I("keyboard", 20)}</div>
          <h3>Gõ Pinyin nhớ từ</h3>
          <p>Tự gõ Pinyin (không dấu vẫn chấm đúng) kiểu Skritter.</p>
          <span class="badge badge-indigo">Active Recall</span>
        </button>

        <button class="mode-card" data-mode="listen">
          <div class="mode-icon-box amber">${I("headphones", 20)}</div>
          <h3>Luyện Nghe phát âm</h3>
          <p>Nghe giọng đọc (1.0× & 0.65×) chọn mặt chữ & nghĩa.</p>
          <span class="badge badge-amber">8 câu nghe</span>
        </button>

        <button class="mode-card" data-mode="tones">
          <div class="mode-icon-box jade">${I("music", 20)}</div>
          <h3>Phân biệt 4 Thanh điệu</h3>
          <p>Rèn tai nghe chuẩn <span class="pinyin-text">mā / má / mǎ / mà</span>.</p>
          <span class="badge badge-jade">Nhập môn</span>
        </button>
      </div>

      <div class="practice-section-title">${I("puzzle", 16)} 3. Ngữ pháp, Đọc hiểu & Phân biệt</div>
      <div class="grid-3">
        <button class="mode-card" data-mode="cloze">
          <div class="mode-icon-box indigo">${I("puzzle", 20)}</div>
          <h3>Điền từ vào chỗ trống</h3>
          <p>Trợ từ (的/地/得, 了/过), câu chữ 把/被, so sánh 比, liên từ HSK 1–3.</p>
          <span class="badge badge-indigo">Ngữ pháp trọng tâm</span>
        </button>

        <button class="mode-card" data-mode="scramble">
          <div class="mode-icon-box indigo">${I("shuffle", 20)}</div>
          <h3>Sắp xếp câu hoàn chỉnh</h3>
          <p>Ghép thẻ từ đúng trật tự ngữ pháp tiếng Trung (thời gian, địa điểm, câu phức).</p>
          <span class="badge badge-indigo">Tư duy đặt câu</span>
        </button>

        <button class="mode-card" data-mode="reading">
          <div class="mode-icon-box jade">${I("fileText", 20)}</div>
          <h3>Đọc hiểu (Chạm từ tra ngay)</h3>
          <p>Chạm trực tiếp từng từ trong đoạn văn để xem Pinyin, Hán–Việt & nghĩa.</p>
          <span class="badge badge-jade">${window.HANYU_DATA.READING_PASSAGES.length} bài đọc</span>
        </button>

        <button class="mode-card" data-mode="measure">
          <div class="mode-icon-box amber">${I("ruler", 20)}</div>
          <h3>Luyện Lượng từ (量词)</h3>
          <p>Chinh phục 18 lượng từ cốt lõi (个, 本, 杯, 件, 条, 双, 张, 只, 辆, 把, 座...).</p>
          <span class="badge badge-amber">18 lượng từ</span>
        </button>

        <button class="mode-card" data-mode="similar">
          <div class="mode-icon-box">${I("eye", 20)}</div>
          <h3>Phân biệt chữ gần giống</h3>
          <p>Tránh nhầm lẫn: 买/卖, 喝/渴, 日/目, 人/入/八, 午/牛, 请/清/情/晴, 未/末.</p>
          <span class="badge badge-red">12 nhóm chữ</span>
        </button>
      </div>

      ${
        aiSets.length
          ? `<div class="card" style="margin-top: 18px;">
              <div class="card-header">
                <h3 class="card-title title-with-ico">${I("sparkles", 17)} Bộ đề do Gemini AI tạo gần đây</h3>
                <button class="btn btn-outline btn-sm" id="btnGoAiGen">+ Tạo đề AI mới</button>
              </div>
              <div class="grid-2">
                ${aiSets
                  .slice(0, 6)
                  .map(
                    (s) => `
                    <div class="vocab-row" style="border:1px solid var(--border); border-radius:12px;">
                      <div>
                        <div style="font-weight:700;">${esc(s.title)}</div>
                        <div class="muted-text" style="font-size:12px;">${esc(s.level)} · ${s.questions.length} câu</div>
                      </div>
                      <button class="btn btn-indigo btn-sm" data-play-ai="${esc(s.id)}">Làm bài</button>
                    </div>`
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }
    `;

    container.querySelectorAll("[data-lvl]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedLevel = btn.dataset.lvl;
        renderLobby(container);
      });
    });

    container.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => startSession(btn.dataset.mode, { level: selectedLevel }));
    });

    container.querySelectorAll("[data-mock-lvl]").forEach((btn) => {
      btn.addEventListener("click", () => startSession("mock", { level: btn.dataset.mockLvl }));
    });

    const btnMistake = container.querySelector("#btnStartMistakes");
    if (btnMistake) {
      btnMistake.addEventListener("click", () => startSession("mistakes"));
    }

    const btnGoAi = container.querySelector("#btnGoAiGen");
    if (btnGoAi) {
      btnGoAi.addEventListener("click", () => window.HANYU_UI.navigate("ai-studio"));
    }

    container.querySelectorAll("[data-play-ai]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = aiSets.find((x) => x.id === btn.dataset.playAi);
        if (found) startSession("ai", { aiSet: found });
      });
    });
  }

  function renderReadingSession(container) {
    const p = session.currentPassage;
    const allAnswered = p.questions.every((_, i) => session.answers[i] !== undefined);
    let score = 0;
    if (session.submitted) {
      p.questions.forEach((q, i) => {
        if (session.answers[i] === q.answer) score += 1;
      });
    }

    container.innerHTML = `
      <div class="quiz-shell" style="max-width:860px;">
        <div class="btn-row" style="justify-content:space-between; margin-bottom:14px;">
          <button class="btn btn-outline btn-sm" id="btnExitQuiz">← Quay lại danh sách bài tập</button>
          <div class="chip-row" style="margin:0;">
            ${session.passages
              .map(
                (item) =>
                  `<button class="chip ${item.id === p.id ? "active" : ""}" data-passage="${esc(item.id)}">${esc(item.level)}: ${esc(item.title.split("·")[0].trim())}</button>`
              )
              .join("")}
          </div>
        </div>

        <div class="card" style="margin-bottom:18px;">
          <div class="card-header">
            <div style="min-width:0;">
              <span class="badge badge-jade">${esc(p.level)}</span>
              <h2 style="margin:6px 0 0; font-size:20px; line-height:1.3;">${esc(p.title)}</h2>
            </div>
            <div class="btn-row">
              <button class="btn btn-primary btn-sm" id="btnReadAll">${I("volume", 15)} Nghe cả đoạn</button>
              <button class="btn btn-outline btn-sm" id="btnReadSlow">${I("gauge", 15)} Chậm (0.65×)</button>
              <button class="btn btn-soft btn-sm" id="btnTogglePy">${session.showPinyin ? "Ẩn Pinyin" : "Hiện Pinyin"}</button>
              <button class="btn btn-soft btn-sm" id="btnToggleVi">${session.showTranslation ? "Ẩn dịch" : "Xem bản dịch"}</button>
            </div>
          </div>

          <p class="muted-text" style="margin-top:0; font-size:12.5px; line-height:1.5;">${I("bulb", 14)} <strong>Chạm trực tiếp vào từng từ</strong> để xem Pinyin, Âm Hán–Việt & nghĩa ngay lập tức (hoặc bấm biểu tượng loa để nghe cả câu).</p>

          <div>
            ${p.sentences
              .map(
                (s, idx) => `
                <div class="passage-sentence" style="cursor:default;">
                  <div class="passage-zh" style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                    <span lang="zh-Hans">${window.HANYU_EXTRAS ? window.HANYU_EXTRAS.renderInteractiveSentenceHtml(s.zh) : esc(s.zh)}</span>
                    <button type="button" class="icon-btn" data-speak-sent="${idx}" title="Nghe câu này" style="width:30px; height:30px; flex-shrink:0;">${I("volume", 14)}</button>
                  </div>
                  ${session.showPinyin ? `<div class="passage-py">${pyHtml(s.py)}</div>` : ""}
                  ${session.showTranslation ? `<div class="passage-vi">${esc(s.vi)}</div>` : ""}
                </div>`
              )
              .join("")}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Câu hỏi đọc hiểu (${p.questions.length} câu)</h3>
            ${session.submitted ? `<span class="badge badge-jade">Kết quả: ${score}/${p.questions.length}</span>` : ""}
          </div>

          ${p.questions
            .map(
              (q, qIdx) => `
              <div style="margin-bottom:18px; padding-bottom:16px; border-bottom:1px solid var(--border);">
                <div style="font-weight:700; margin-bottom:10px;">Câu ${qIdx + 1}: ${esc(q.q)}</div>
                <div class="options-grid" style="margin-top:8px;">
                  ${q.options
                    .map((opt, oIdx) => {
                      const picked = session.answers[qIdx] === opt;
                      let cls = "";
                      if (session.submitted) {
                        if (opt === q.answer) cls = "correct";
                        else if (picked && opt !== q.answer) cls = "wrong";
                      } else if (picked) {
                        cls = "active";
                      }
                      const pickedStyle = !session.submitted && picked ? "border-color:var(--accent); background:var(--accent-soft);" : "";
                      return `<button class="option-btn ${cls}" style="${pickedStyle}" data-rq="${qIdx}" data-opt="${esc(opt)}" ${session.submitted ? "disabled" : ""}>
                        <span class="option-key">${String.fromCharCode(65 + oIdx)}</span>
                        <span>${esc(opt)}</span>
                      </button>`;
                    })
                    .join("")}
                </div>
                ${
                  session.submitted
                    ? `<div class="feedback-box ${session.answers[qIdx] === q.answer ? "" : "wrong"}" style="margin-top:10px;">
                        <div class="feedback-text"><strong>Giải thích:</strong> ${esc(q.explanation)}</div>
                      </div>`
                    : ""
                }
              </div>`
            )
            .join("")}

          <div class="btn-row" style="justify-content:flex-end;">
            ${
              !session.submitted
                ? `<button class="btn btn-primary btn-lg" id="btnSubmitReading" ${allAnswered ? "" : "disabled"}>Chấm bài đọc hiểu</button>`
                : `<button class="btn btn-outline" id="btnRetryReading">Làm lại bài này</button>`
            }
          </div>
        </div>
      </div>
    `;

    container.querySelector("#btnExitQuiz").addEventListener("click", exitCurrentSession);

    container.querySelectorAll("[data-passage]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextP = session.passages.find((x) => x.id === btn.dataset.passage);
        if (nextP) {
          session.currentPassage = nextP;
          session.answers = {};
          session.submitted = false;
          render();
        }
      });
    });

    const fullText = p.sentences.map((s) => s.zh).join(" ");
    container.querySelector("#btnReadAll").addEventListener("click", () => window.HANYU_SPEECH.speak(fullText));
    container.querySelector("#btnReadSlow").addEventListener("click", () => window.HANYU_SPEECH.speak(fullText, { slow: true }));
    container.querySelector("#btnTogglePy").addEventListener("click", () => {
      session.showPinyin = !session.showPinyin;
      render();
    });
    container.querySelector("#btnToggleVi").addEventListener("click", () => {
      session.showTranslation = !session.showTranslation;
      render();
    });

    container.querySelectorAll("[data-speak-sent]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const s = p.sentences[Number(el.dataset.speakSent)];
        if (s) window.HANYU_SPEECH.speak(s.zh);
      });
    });

    if (window.HANYU_EXTRAS_VIEW) {
      window.HANYU_EXTRAS_VIEW.attachTapLookup(container);
    }

    container.querySelectorAll("[data-rq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        session.answers[Number(btn.dataset.rq)] = btn.dataset.opt;
        render();
      });
    });

    const btnSub = container.querySelector("#btnSubmitReading");
    if (btnSub) {
      btnSub.addEventListener("click", () => {
        session.submitted = true;
        session.showTranslation = true;
        let ok = 0;
        p.questions.forEach((q, i) => {
          const isRight = session.answers[i] === q.answer;
          if (isRight) ok += 1;
          window.HANYU_STORE.recordAnswer({ isCorrect: isRight, xpGain: 15 });
        });
        window.HANYU_STORE.addHistory({
          title: `Đọc hiểu: ${p.title.split("·")[0].trim()}`,
          mode: "reading",
          score: ok,
          total: p.questions.length
        });
        window.HANYU_SPEECH.playSfx(ok === p.questions.length ? "complete" : "correct");
        window.HANYU_UI.refreshHeader();
        render();
        if (window.HANYU_FX && ok > 0) {
          if (ok === p.questions.length) window.HANYU_FX.confetti("mega");
          else window.HANYU_FX.burst(btnSub, 22);
          window.HANYU_FX.floatXp(ok * 15);
        }
      });
    }

    const btnRetry = container.querySelector("#btnRetryReading");
    if (btnRetry) {
      btnRetry.addEventListener("click", () => {
        session.answers = {};
        session.submitted = false;
        render();
      });
    }
  }

  function renderFinished(container) {
    stopMockTimer();
    const total = session.questions.length;
    const pct = Math.round((session.correctCount / Math.max(1, total)) * 100);
    const hskScore200 = Math.round((session.correctCount / Math.max(1, total)) * 200);
    const passedMock = hskScore200 >= 120;
    const iconName = pct >= 85 ? "trophy" : pct >= 60 ? "award" : "target";
    const comment = session.isMock
      ? passedMock
        ? `CHÚC MỪNG ĐỖ ${esc(session.level)}! Điểm quy đổi ${hskScore200}/200 (Ngưỡng đạt: 120/200).`
        : `Chưa đạt ngưỡng 120/200 (hiện tại ${hskScore200}/200). Hãy ôn Sổ lỗi sai rồi thử lại nhé!`
      : pct >= 90
      ? "Xuất sắc! Bạn nắm rất chắc phần này (太棒了 · Tài bàng le!)."
      : pct >= 70
      ? "Làm tốt lắm! Tiếp tục phát huy nhé (很好 · Hěn hǎo!)."
      : "Cố lên nhé! Các câu nhầm đã được lưu tự động vào Sổ lỗi sai để bạn ôn lại (加油 · Jiāyóu!).";

    container.innerHTML = `
      <div class="quiz-shell">
        <div class="card" style="text-align:center; padding:36px 26px;">
          <div style="width:68px; height:68px; margin:0 auto 14px; border-radius:20px; background:var(--amber-soft); color:var(--amber); display:grid; place-items:center;">${I(iconName, 34)}</div>
          <h2 style="margin:0 0 6px; font-size:25px;">Hoàn thành: ${esc(session.title)}</h2>
          <p class="muted-text" style="max-width:480px; margin:0 auto 22px;">${comment}</p>

          <div class="grid-3" style="max-width:520px; margin:0 auto 24px;">
            <div class="kpi-card">
              <div class="kpi-label">Số câu đúng</div>
              <div class="kpi-value" style="color:var(--jade);">${session.correctCount}/${total}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">${session.isMock ? "Điểm HSK (/200)" : "Độ chính xác"}</div>
              <div class="kpi-value" style="color:${session.isMock ? (passedMock ? "var(--jade)" : "var(--danger)") : "var(--accent)"};">${session.isMock ? `${hskScore200}/200` : `${pct}%`}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">XP nhận được</div>
              <div class="kpi-value" style="color:var(--amber);">+${session.correctCount * 10 + (total - session.correctCount) * 2}</div>
            </div>
          </div>

          <div class="btn-row" style="justify-content:center;">
            <button class="btn btn-primary btn-lg" id="btnReplayMode">${I("refresh", 16)} Làm lượt mới</button>
            <button class="btn btn-outline btn-lg" id="btnBackToLobby">${session.returnView === "vocab" ? "← Quay lại Kho từ minh họa" : session.returnView ? "← Quay lại Giáo án" : "Về danh sách bài tập"}</button>
            <button class="btn btn-soft btn-lg" id="btnGoHome">Tổng quan</button>
          </div>
        </div>
      </div>
    `;

    container.querySelector("#btnReplayMode").addEventListener("click", () => {
      const m = session.mode;
      const lvl = session.level;
      if (session.lessonObj) {
        startLessonSession(session.lessonMode, session.lessonCourseId, session.lessonObj);
      } else if (session.customPool) {
        startCustomWordsSession(session.customMode, session.customPool, session.customTitle, session.returnView);
      } else if (m === "ai") {
        session.idx = 0;
        session.correctCount = 0;
        session.answered = false;
        session.finished = false;
        session.scramblePicked = [];
        session.aiExplainText = "";
        render();
      } else {
        startSession(m, { level: lvl });
      }
    });
    container.querySelector("#btnBackToLobby").addEventListener("click", exitCurrentSession);
    container.querySelector("#btnGoHome").addEventListener("click", () => {
      session = null;
      window.HANYU_UI.navigate("dashboard");
    });
  }

  function renderActiveQuestion(container) {
    const q = session.questions[session.idx];
    const pct = Math.round(((session.idx + (session.answered ? 1 : 0)) / session.questions.length) * 100);

    let stimulusHtml = "";
    if (q.kind === "listen") {
      stimulusHtml = `
        <div style="text-align:center; padding:18px 0;">
          <button class="audio-hero-btn" id="btnSpeakMain">${I("volume", 18)} Nghe phát âm</button>
          <button class="btn btn-outline btn-sm" id="btnSpeakSlow" style="margin-left:8px;">${I("gauge", 15)} Chậm (0.65×)</button>
          ${session.answered ? `<div class="hanzi-big" style="margin-top:16px;">${esc(q.hanzi)}</div><div style="font-size:18px;">${pyHtml(q.pinyin)}</div>` : ""}
        </div>`;
    } else if (q.kind === "tone") {
      stimulusHtml = `
        <div style="text-align:center; padding:10px 0;">
          <div class="hanzi-big">${esc(q.displayMain)}</div>
          <div class="btn-row" style="justify-content:center; margin-top:8px;">
            <button class="audio-hero-btn" id="btnSpeakMain" style="padding:10px 20px; font-size:14.5px;">${I("volume", 16)} Nghe thanh điệu</button>
            <button class="btn btn-outline btn-sm" id="btnSpeakSlow">${I("gauge", 15)} 0.65×</button>
          </div>
        </div>`;
    } else if (q.kind === "cloze") {
      const filled = session.answered
        ? `<span class="blank-slot" style="color:var(--jade); border-color:var(--jade);">${esc(q.answer)}</span>`
        : `<span class="blank-slot">___</span>`;
      const htmlSent = esc(q.sentence).replace(/_{2,}|（\s*）|\(\s*\)/, filled);
      stimulusHtml = `
        <div class="sentence-box">${htmlSent}</div>
        <div style="text-align:center;">
          ${session.showPyHint || session.answered ? `<div style="font-size:15px; margin-bottom:4px;">${pyHtml(q.pinyin)}</div>` : ""}
          ${session.answered ? `<div class="muted-text">${esc(q.translation)}</div>` : `<button class="btn btn-soft btn-sm" id="btnHintPy">${I("bulb", 14)} Xem gợi ý Pinyin</button>`}
          ${session.answered ? `<div style="margin-top:8px;"><button class="btn btn-outline btn-sm" id="btnSpeakMain">${I("volume", 15)} Nghe câu hoàn chỉnh</button></div>` : ""}
        </div>`;
    } else if (q.kind === "scramble") {
      stimulusHtml = `
        <div style="text-align:center; margin:8px 0 4px;">
          <div style="font-size:16px; font-weight:700; color:var(--indigo);">Nghĩa: “${esc(q.translation)}”</div>
          ${session.showPyHint || session.answered ? `<div style="font-size:14.5px; margin-top:4px;">${pyHtml(q.pinyin)}</div>` : `<button class="btn btn-soft btn-sm" id="btnHintPy" style="margin-top:8px;">${I("bulb", 14)} Gợi ý Pinyin</button>`}
        </div>
        <div class="scramble-answer-zone" id="scrambleAnswerZone">
          ${
            session.scramblePicked.length
              ? session.scramblePicked
                  .map(
                    (tok, idx) =>
                      `<button class="word-tile placed" data-unpick="${idx}" ${session.answered ? "disabled" : ""}>${esc(tok.text)}</button>`
                  )
                  .join("")
              : `<span class="muted-text" style="font-size:13.5px;">Bấm các thẻ từ bên dưới theo đúng thứ tự để ghép câu...</span>`
          }
        </div>
        <div class="scramble-bank">
          ${q.tokens
            .map((tok) => {
              const used = session.scramblePicked.some((p) => p.id === tok.id);
              return `<button class="word-tile ${used ? "used" : ""}" data-pick="${tok.id}" ${session.answered || used ? "disabled" : ""}>${esc(tok.text)}</button>`;
            })
            .join("")}
        </div>
        ${
          !session.answered
            ? `<div class="btn-row" style="margin-top:14px; justify-content:space-between;">
                <button class="btn btn-soft btn-sm" id="btnClearScramble">${I("undo", 14)} Xếp lại</button>
                <button class="btn btn-primary" id="btnCheckScramble">Kiểm tra câu (Enter)</button>
              </div>`
            : ""
        }`;
    } else if (q.kind === "typing") {
      stimulusHtml = `
        <div style="text-align:center; padding:8px 0;">
          <div class="hanzi-big" lang="zh-Hans">${esc(q.displayMain)}</div>
          <div class="muted-text" style="margin-bottom:12px;">Nghĩa: <strong>${esc(q.translation)}</strong></div>
          ${
            !session.answered
              ? `<div class="input-row" style="max-width:360px; margin:0 auto;">
                  <input type="text" id="typingPinyinInput" class="input" placeholder="Gõ Pinyin (vd: xuexi hoặc xuéxí)" autocomplete="off" style="text-align:center; font-size:16px;" />
                  <button class="btn btn-primary" id="btnCheckTyping" style="white-space:nowrap; flex-shrink:0;">Kiểm tra</button>
                </div>`
              : `<div style="font-size:19px;">Đáp án chuẩn: ${pyHtml(q.answer)}</div>`
          }
        </div>`;
    } else {
      // Standard Vocab / AI MCQ
      stimulusHtml = `
        <div style="text-align:center; padding:8px 0;">
          ${q.isMeaningPrompt && q.wordObj && window.HANYU_ILLUST ? `<div style="display:flex; justify-content:center; margin-bottom:10px;">${window.HANYU_ILLUST.renderSvg(q.wordObj, "illust-quiz")}</div>` : ""}
          ${
            q.displayMain
              ? `<div class="${q.isMeaningPrompt ? "sentence-box" : "hanzi-big"}">${esc(q.displayMain)}</div>`
              : ""
          }
          ${q.displayPinyin ? `<div style="font-size:18px; margin-bottom:10px;">${pyHtml(q.displayPinyin)}</div>` : ""}
          ${
            !q.isMeaningPrompt && q.speechText
              ? `<div class="btn-row" style="justify-content:center;">
                  <button class="btn btn-outline btn-sm" id="btnSpeakMain">${I("volume", 15)} Phát âm</button>
                  <button class="btn btn-soft btn-sm" id="btnSpeakSlow">${I("gauge", 15)} Chậm (0.65×)</button>
                </div>`
              : ""
          }
        </div>`;
    }

    const optionsHtml =
      q.kind !== "scramble" && q.kind !== "typing"
        ? `<div class="options-grid">
            ${q.options
              .map((opt, i) => {
                let cls = "";
                if (session.answered) {
                  if (opt.value === q.answer) cls = "correct";
                  else if (opt.value === session.userAnswer && opt.value !== q.answer) cls = "wrong";
                }
                const labelContent = opt.isPinyin ? pyHtml(opt.label) : esc(opt.label);
                return `<button class="option-btn ${cls}" data-opt-idx="${i}" ${session.answered ? "disabled" : ""}>
                  <span class="option-key">${i + 1}</span>
                  <div>
                    <div>${labelContent}</div>
                    ${opt.sub && session.answered ? `<div style="font-size:12.5px; font-weight:500;">${pyHtml(opt.sub)}</div>` : ""}
                  </div>
                </button>`;
              })
              .join("")}
          </div>`
        : "";

    const feedbackHtml = session.answered
      ? `<div class="feedback-box ${session.lastCorrect ? "" : "wrong"}">
          <div style="display:flex; gap:14px; align-items:flex-start; flex-wrap:wrap;">
            ${q.wordObj && !q.isMeaningPrompt && window.HANYU_ILLUST ? `<div style="flex-shrink:0;">${window.HANYU_ILLUST.renderSvg(q.wordObj, "illust-thumb")}</div>` : ""}
            <div style="flex:1; min-width:200px;">
              <div class="feedback-title title-with-ico">${session.lastCorrect ? I("checkCircle", 17) + " Chính xác! (+10 XP)" : I("xCircle", 17) + " Chưa đúng — Đáp án chuẩn: " + esc(q.answer)}</div>
              ${q.pinyin ? `<div class="feedback-text">${pyHtml(q.pinyin)}${q.translation ? ` — <em>${esc(q.translation)}</em>` : ""}</div>` : ""}
              <div class="feedback-text">${esc(q.explanation)}</div>
            </div>
          </div>
          <div class="btn-row" style="margin-top:12px; justify-content:space-between;">
            <div class="btn-row">
              <button class="btn btn-indigo btn-sm" id="btnAskAiExplain" ${session.aiExplainLoading ? "disabled" : ""}>
                ${session.aiExplainLoading ? "Gia sư AI đang giải thích..." : I("sparkles", 15) + " Hỏi Gia sư AI giải thích sâu"}
              </button>
              ${q.speechText ? `<button class="btn btn-outline btn-sm" id="btnSpeakFeedback">${I("volume", 15)} Nghe lại</button>` : ""}
            </div>
            <button class="btn btn-primary" id="btnNextQuestion">${session.idx + 1 >= session.questions.length ? "Xem tổng kết →" : "Câu tiếp theo (Enter) →"}</button>
          </div>
          ${session.aiExplainText ? `<div class="ai-explain-box">${esc(session.aiExplainText)}</div>` : ""}
        </div>`
      : "";

    container.innerHTML = `
      <div class="quiz-shell">
        <div class="quiz-progress-row">
          <button class="btn btn-outline btn-sm" id="btnExitQuiz">✕ Thoát</button>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          <span style="font-size:13px; font-weight:700; color:var(--text-muted);">${session.idx + 1} / ${session.questions.length}</span>
        </div>

        <div class="question-card">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
            <span class="badge badge-red">${esc(q.tag || session.title)}</span>
            <div class="btn-row" style="gap:8px;">
              ${session.isMock ? `<span class="badge badge-amber" id="mockTimerBadge">${String(Math.floor(Math.max(0, session.timeLeftSec) / 60)).padStart(2, "0")}:${String(Math.max(0, session.timeLeftSec) % 60).padStart(2, "0")}</span>` : ""}
              <span class="muted-text" style="font-size:12.5px;">Đúng: <strong>${session.correctCount}</strong></span>
            </div>
          </div>

          <div style="font-size:16px; font-weight:700; margin-bottom:8px;">${esc(q.prompt)}</div>

          ${stimulusHtml}
          ${optionsHtml}
          ${feedbackHtml}
        </div>
      </div>
    `;

    // Bind events
    container.querySelector("#btnExitQuiz").addEventListener("click", exitCurrentSession);

    const speakMain = container.querySelector("#btnSpeakMain");
    if (speakMain) speakMain.addEventListener("click", () => window.HANYU_SPEECH.speak(q.speechText));
    const speakSlow = container.querySelector("#btnSpeakSlow");
    if (speakSlow) speakSlow.addEventListener("click", () => window.HANYU_SPEECH.speak(q.speechText, { slow: true }));
    const speakFb = container.querySelector("#btnSpeakFeedback");
    if (speakFb) speakFb.addEventListener("click", () => window.HANYU_SPEECH.speak(q.speechText));

    const hintBtn = container.querySelector("#btnHintPy");
    if (hintBtn) {
      hintBtn.addEventListener("click", () => {
        session.showPyHint = true;
        render();
      });
    }

    container.querySelectorAll("[data-opt-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const opt = q.options[Number(btn.dataset.optIdx)];
        if (opt) submitMcqAnswer(opt.value);
      });
    });

    container.querySelectorAll("[data-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.pick);
        const tok = q.tokens.find((t) => t.id === id);
        if (tok) {
          window.HANYU_SPEECH.playSfx("click");
          session.scramblePicked.push(tok);
          render();
        }
      });
    });

    container.querySelectorAll("[data-unpick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.unpick);
        session.scramblePicked.splice(idx, 1);
        render();
      });
    });

    const clearScr = container.querySelector("#btnClearScramble");
    if (clearScr) {
      clearScr.addEventListener("click", () => {
        session.scramblePicked = [];
        render();
      });
    }

    const checkScr = container.querySelector("#btnCheckScramble");
    if (checkScr) checkScr.addEventListener("click", submitScramble);

    const typInp = container.querySelector("#typingPinyinInput");
    const checkTyp = container.querySelector("#btnCheckTyping");
    if (typInp && checkTyp) {
      typInp.focus();
      const submitTyping = () => {
        if (session.answered) return;
        const raw = typInp.value.trim();
        if (!raw) {
          window.HANYU_UI.toast("Hãy gõ Pinyin trước khi kiểm tra!", "warn");
          return;
        }
        const ok = normalizePinyin(raw) === normalizePinyin(q.answer);
        session.answered = true;
        session.lastCorrect = ok;
        session.userAnswer = raw;
        if (ok) {
          session.correctCount += 1;
          session.combo = (session.combo || 0) + 1;
        } else {
          session.combo = 0;
        }
        window.HANYU_SPEECH.playSfx(ok ? (session.combo >= 3 ? "combo" : "correct") : "wrong");
        window.HANYU_SPEECH.speak(q.hanzi);
        window.HANYU_STORE.recordAnswer({
          isCorrect: ok,
          xpGain: 12,
          wordId: q.wordId,
          mistakeInfo: {
            key: q.wordId || `typ_${q.hanzi}`,
            type: "typing",
            level: q.level,
            prompt: q.prompt,
            hanzi: q.hanzi,
            pinyin: q.answer,
            meaning: q.translation,
            answer: q.answer,
            explanation: q.explanation
          }
        });
        window.HANYU_UI.refreshHeader();
        render();
        if (window.HANYU_FX) {
          const card = document.querySelector(".question-card");
          if (ok) {
            window.HANYU_FX.burst(card, 20);
            window.HANYU_FX.floatXp(12, card);
            if (session.combo >= 2) window.HANYU_FX.showCombo(session.combo);
          } else {
            window.HANYU_FX.shake(card);
          }
        }
      };
      checkTyp.addEventListener("click", submitTyping);
      typInp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          submitTyping();
        }
      });
    }

    const nextBtn = container.querySelector("#btnNextQuestion");
    if (nextBtn) nextBtn.addEventListener("click", nextQuestion);

    const aiBtn = container.querySelector("#btnAskAiExplain");
    if (aiBtn) aiBtn.addEventListener("click", askAiExplain);
  }

  function render() {
    const container = document.getElementById("viewContainer");
    if (!container) return;
    if (!session) {
      renderLobby(container);
    } else if (session.mode === "reading") {
      renderReadingSession(container);
    } else if (session.finished) {
      renderFinished(container);
    } else {
      renderActiveQuestion(container);
    }
  }

  function handleKeydown(e) {
    if (!session || session.mode === "reading" || session.finished) return;
    if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;

    const q = session.questions[session.idx];
    if (!session.answered && q.kind !== "scramble") {
      const idx = ["1", "2", "3", "4"].indexOf(e.key);
      if (idx >= 0 && q.options[idx]) {
        e.preventDefault();
        submitMcqAnswer(q.options[idx].value);
        return;
      }
    }
    if (e.key === "Enter") {
      e.preventDefault();
      if (session.answered) nextQuestion();
      else if (q.kind === "scramble") submitScramble();
    } else if (e.key.toLowerCase() === "r" && q.speechText) {
      e.preventDefault();
      window.HANYU_SPEECH.speak(q.speechText);
    }
  }

  function resetSession() {
    stopMockTimer();
    session = null;
  }

    return {
    render,
    startSession,
    startLessonSession,
    startCustomWordsSession,
    handleKeydown,
    resetSession
  };
})();

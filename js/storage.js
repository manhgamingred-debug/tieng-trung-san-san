/* ==========================================================================
   Hán Ngữ Studio — Quản lý Tiến độ, SRS Flashcard, Sổ lỗi sai & Lưu đĩa cục bộ
   ========================================================================== */

window.HANYU_STORE = (function () {
  const LS_KEY = "hanyu_studio_state_v1";
  let syncTimer = null;
  let serverAvailable = false;

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function defaultState() {
    return {
      version: 1,
      settings: {
        theme: "light", // light | dark
        toneColors: true,
        soundEffects: true,
        speechRate: 1.0,
        dailyGoal: 20,
        autoUpdate: true,
        animations: true,
        geminiKey: "",
        geminiModel: "gemini-helium"
      },
      stats: {
        xp: 0,
        streak: 0,
        lastStudyDate: null,
        lastCheckInDate: null,
        todayDate: todayStr(),
        todayCount: 0,
        totalAnswered: 0,
        totalCorrect: 0,
        writingMastered: [], // mảng ký tự đã đánh dấu thuộc nét
        completedLessons: [], // mảng ID bài học đã hoàn thành trong Giáo án HSK 1/2/3
        studyDates: [] // các ngày YYYY-MM-DD đã học để hiển thị lịch T2 -> CN
      },
      // SRS map: wordId -> { box: 0..5, nextReview: timestampMs, correct: n, wrong: n }
      srs: {},
      // Sổ lỗi sai: { key, type, level, prompt, answer, pinyin, meaning, explanation, wrongCount, lastWrongAt }
      mistakes: [],
      // Lịch sử làm bài gần đây
      history: [],
      // Bộ đề từ vựng tự tạo của người dùng
      customDecks: [
        {
          id: "deck_sample_cafe",
          name: "Giao tiếp quán trà sữa & cà phê (Mẫu)",
          level: "CUSTOM",
          description: "Bộ mẫu để bạn thử ngay hoặc chỉnh sửa, thêm từ mới của riêng mình.",
          createdAt: Date.now(),
          words: [
            { id: "cd_1", level: "CUSTOM", topic: "Quán nước", hanzi: "奶茶", pinyin: "nǎichá", meaning: "trà sữa", pos: "Danh từ", example: "我要一杯少糖的珍珠奶茶。", exPinyin: "Wǒ yào yì bēi shǎotáng de zhēnzhū nǎichá.", exVi: "Cho tôi một ly trà sữa trân châu ít đường.", tip: "奶 (sữa) + 茶 (trà)." },
            { id: "cd_2", level: "CUSTOM", topic: "Quán nước", hanzi: "少糖", pinyin: "shǎotáng", meaning: "ít đường", pos: "Cụm từ", example: "请给我少冰少糖。", exPinyin: "Qǐng gěi wǒ shǎobīng shǎotáng.", exVi: "Làm ơn cho tôi ít đá ít đường.", tip: "少 (ít) + 糖 (đường)." },
            { id: "cd_3", level: "CUSTOM", topic: "Quán nước", hanzi: "去冰", pinyin: "qùbīng", meaning: "không đá (bỏ đá)", pos: "Cụm từ", example: "这杯绿茶要去冰。", exPinyin: "Zhè bēi lǜchá yào qùbīng.", exVi: "Ly trà xanh này không lấy đá.", tip: "去 (bỏ đi) + 冰 (đá lạnh)." },
            { id: "cd_4", level: "CUSTOM", topic: "Quán nước", hanzi: "打包", pinyin: "dǎbāo", meaning: "gói mang về", pos: "Động từ", example: "请问这里吃还是打包？", exPinyin: "Qǐngwèn zhèlǐ chī háishi dǎbāo?", exVi: "Xin hỏi dùng tại chỗ hay mang về?", tip: "Rất hay nghe khi gọi đồ ăn ở Trung Quốc!" },
            { id: "cd_5", level: "CUSTOM", topic: "Quán nước", hanzi: "买单", pinyin: "mǎidān", meaning: "tính tiền, thanh toán", pos: "Động từ", example: "服务员，买单！", exPinyin: "Fúwùyuán, mǎidān!", exVi: "Phục vụ ơi, tính tiền!", tip: "Cũng hay nói 结账 (jiézhàng)." }
          ]
        }
      ],
      // Các bộ bài tập do Gemini AI sinh ra (lưu để làm lại)
      aiSets: [],
      // Lịch sử trò chuyện với Gia sư AI
      tutorChat: []
    };
  }

  let state = defaultState();

  function mergeDeep(target, source) {
    if (!source || typeof source !== "object") return target;
    const out = Array.isArray(target) ? target.slice() : Object.assign({}, target);
    Object.keys(source).forEach((k) => {
      if (
        source[k] &&
        typeof source[k] === "object" &&
        !Array.isArray(source[k]) &&
        target[k] &&
        typeof target[k] === "object" &&
        !Array.isArray(target[k])
      ) {
        out[k] = mergeDeep(target[k], source[k]);
      } else if (source[k] !== undefined) {
        out[k] = source[k];
      }
    });
    return out;
  }

  function normalizeDailyState() {
    const today = todayStr();
    if (state.stats.todayDate !== today) {
      state.stats.todayDate = today;
      state.stats.todayCount = 0;
    }
    // Kiểm tra đứt streak nếu quá 1 ngày không học
    if (state.stats.lastStudyDate && state.stats.lastStudyDate !== today) {
      const last = new Date(state.stats.lastStudyDate + "T00:00:00");
      const now = new Date(today + "T00:00:00");
      const diffDays = Math.round((now - last) / 86400000);
      if (diffDays > 1) {
        state.stats.streak = 0;
      }
    }
  }

  function saveLocalImmediate() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("LocalStorage save error:", e);
    }
  }

  function save() {
    normalizeDailyState();
    saveLocalImmediate();
    if (serverAvailable) {
      clearTimeout(syncTimer);
      syncTimer = setTimeout(() => {
        fetch("/api/state", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(state)
        }).catch(() => {});
      }, 350);
    }
  }

  async function init() {
    // 1. Tải từ localStorage trước để hiển thị tức thì
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) {
        state = mergeDeep(defaultState(), JSON.parse(raw));
      }
    } catch (e) {
      console.warn("LS parse fallback:", e);
    }

    // 2. Đồng bộ với máy chủ cục bộ (server.ps1) chỉ khi chạy trên localhost / 127.0.0.1
    const isLocalHost =
      location.protocol.startsWith("http") &&
      (location.hostname === "127.0.0.1" || location.hostname === "localhost");
    if (isLocalHost) {
      try {
        const ping = await fetch("/api/ping", { cache: "no-store" });
        if (ping.ok) {
          serverAvailable = true;
          const res = await fetch("/api/state", { cache: "no-store" });
          if (res.ok) {
            const diskData = await res.json();
            if (diskData && diskData.version) {
              // Ưu tiên bản có nhiều XP / bài làm hơn hoặc hợp nhất thông minh
              const diskXp = diskData.stats ? diskData.stats.xp || 0 : 0;
              const lsXp = state.stats ? state.stats.xp || 0 : 0;
              if (diskXp >= lsXp || !localStorage.getItem(LS_KEY)) {
                state = mergeDeep(defaultState(), diskData);
                saveLocalImmediate();
              } else {
                save();
              }
            }
          }
        }
      } catch (e) {
        serverAvailable = false;
      }
    }

    normalizeDailyState();
    return state;
  }

  function hasCheckedInToday() {
    return state.stats.lastCheckInDate === todayStr();
  }

  function checkInDaily() {
    const today = todayStr();
    if (state.stats.lastCheckInDate === today) {
      return {
        isNewDay: false,
        streak: Math.max(1, state.stats.streak || 1),
        bonusXp: 0,
        studyDates: state.stats.studyDates || [today]
      };
    }

    const prevRank = getRank().current;
    const prevDate = state.stats.lastStudyDate || state.stats.lastCheckInDate;
    if (prevDate === today) {
      state.stats.streak = Math.max(1, state.stats.streak || 1);
    } else if (prevDate) {
      const last = new Date(prevDate + "T00:00:00");
      const now = new Date(today + "T00:00:00");
      const diffDays = Math.round((now - last) / 86400000);
      state.stats.streak = diffDays === 1 ? (state.stats.streak || 0) + 1 : 1;
    } else {
      state.stats.streak = 1;
    }

    state.stats.lastCheckInDate = today;
    state.stats.lastStudyDate = today;
    if (!Array.isArray(state.stats.studyDates)) state.stats.studyDates = [];
    if (!state.stats.studyDates.includes(today)) {
      state.stats.studyDates.push(today);
      if (state.stats.studyDates.length > 60) state.stats.studyDates = state.stats.studyDates.slice(-60);
    }

    const s = state.stats.streak || 1;
    const bonusXp = s >= 60 ? 50 : s >= 30 ? 35 : s >= 14 ? 25 : s >= 7 ? 20 : s >= 3 ? 15 : 10;
    state.stats.xp = (state.stats.xp || 0) + bonusXp;
    save();

    const newRank = getRank().current;
    return {
      isNewDay: true,
      streak: state.stats.streak,
      bonusXp,
      prevRank,
      newRank,
      leveledUp: !!(newRank && prevRank && newRank.minXp > prevRank.minXp),
      studyDates: state.stats.studyDates
    };
  }

  function recordAnswer({ isCorrect, xpGain, wordId, mistakeInfo }) {
    const prevRank = getRank().current;
    const today = todayStr();
    if (state.stats.todayDate !== today) {
      state.stats.todayDate = today;
      state.stats.todayCount = 0;
    }
    state.stats.todayCount += 1;
    state.stats.totalAnswered += 1;
    if (isCorrect) {
      state.stats.totalCorrect += 1;
      state.stats.xp += xpGain || 10;
    } else {
      state.stats.xp += 2; // thưởng nỗ lực nhỏ
    }

    // Cập nhật chuỗi ngày học (Streak)
    if (state.stats.lastStudyDate !== today) {
      if (state.stats.lastStudyDate) {
        const last = new Date(state.stats.lastStudyDate + "T00:00:00");
        const now = new Date(today + "T00:00:00");
        const diffDays = Math.round((now - last) / 86400000);
        state.stats.streak = diffDays === 1 ? state.stats.streak + 1 : 1;
      } else {
        state.stats.streak = 1;
      }
      state.stats.lastStudyDate = today;
    }
    if (!Array.isArray(state.stats.studyDates)) state.stats.studyDates = [];
    if (!state.stats.studyDates.includes(today)) {
      state.stats.studyDates.push(today);
      if (state.stats.studyDates.length > 60) state.stats.studyDates = state.stats.studyDates.slice(-60);
    }

    // Cập nhật SRS nếu gắn với từ vựng
    if (wordId) {
      const cur = state.srs[wordId] || { box: 0, nextReview: 0, correct: 0, wrong: 0 };
      if (isCorrect) {
        cur.correct += 1;
        cur.box = Math.min(5, cur.box + 1);
        const days = [0, 1, 3, 7, 14, 30][cur.box] || 1;
        cur.nextReview = Date.now() + days * 86400000;
      } else {
        cur.wrong += 1;
        cur.box = Math.max(0, cur.box - 1);
        cur.nextReview = Date.now() + 10 * 60000; // 10 phút sau ôn lại
      }
      state.srs[wordId] = cur;
    }

    // Ghi nhận hoặc xóa bớt khỏi Sổ lỗi sai
    if (!isCorrect && mistakeInfo && mistakeInfo.key) {
      const idx = state.mistakes.findIndex((m) => m.key === mistakeInfo.key);
      if (idx >= 0) {
        state.mistakes[idx].wrongCount += 1;
        state.mistakes[idx].lastWrongAt = Date.now();
      } else {
        state.mistakes.unshift(
          Object.assign(
            { wrongCount: 1, lastWrongAt: Date.now() },
            mistakeInfo
          )
        );
        if (state.mistakes.length > 150) state.mistakes.length = 150;
      }
    } else if (isCorrect && mistakeInfo && mistakeInfo.key && mistakeInfo.resolveOnCorrect) {
      state.mistakes = state.mistakes.filter((m) => m.key !== mistakeInfo.key);
    }

    save();

    const newRank = getRank().current;
    if (newRank && prevRank && newRank.minXp > prevRank.minXp && window.HANYU_FX) {
      setTimeout(() => window.HANYU_FX.celebrateRankUp(newRank), 350);
    }
  }

  function rateFlashcard(wordId, quality) {
    // quality: 1 = Quên (1p), 2 = Khó (10p), 3 = Tốt (1-3 ngày), 4 = Dễ (4-14 ngày)
    const cur = state.srs[wordId] || { box: 0, nextReview: 0, correct: 0, wrong: 0 };
    let delayMs = 60000;
    if (quality === 1) {
      cur.box = 0;
      cur.wrong += 1;
      delayMs = 60 * 1000;
    } else if (quality === 2) {
      cur.box = Math.max(1, cur.box);
      cur.correct += 1;
      delayMs = 10 * 60 * 1000;
    } else if (quality === 3) {
      cur.box = Math.min(5, cur.box + 1);
      cur.correct += 1;
      delayMs = [1, 1, 3, 7, 14, 30][cur.box] * 86400000;
    } else {
      cur.box = Math.min(5, cur.box + 2);
      cur.correct += 1;
      delayMs = [4, 4, 7, 14, 21, 45][cur.box] * 86400000;
    }
    cur.nextReview = Date.now() + delayMs;
    state.srs[wordId] = cur;
    recordAnswer({ isCorrect: quality >= 2, xpGain: quality >= 3 ? 8 : 4 });
  }

  function addHistory(entry) {
    state.history.unshift(
      Object.assign({ id: "h_" + Date.now(), at: Date.now() }, entry)
    );
    if (state.history.length > 40) state.history.length = 40;
    save();

    const newRank = getRank().current;
    if (newRank && prevRank && newRank.minXp > prevRank.minXp && window.HANYU_FX) {
      setTimeout(() => window.HANYU_FX.celebrateRankUp(newRank), 350);
    }
  }

  function toggleWritingMastered(char) {
    const arr = state.stats.writingMastered;
    const idx = arr.indexOf(char);
    if (idx >= 0) {
      arr.splice(idx, 1);
      save();
      return false;
    } else {
      arr.push(char);
      recordAnswer({ isCorrect: true, xpGain: 15 });
      return true;
    }
  }

  function toggleLessonCompleted(lessonId) {
    if (!Array.isArray(state.stats.completedLessons)) {
      state.stats.completedLessons = [];
    }
    const arr = state.stats.completedLessons;
    const idx = arr.indexOf(lessonId);
    if (idx >= 0) {
      arr.splice(idx, 1);
      save();
      return false;
    } else {
      arr.push(lessonId);
      recordAnswer({ isCorrect: true, xpGain: 30 });
      return true;
    }
  }

  function isLessonCompleted(lessonId) {
    return Array.isArray(state.stats.completedLessons) && state.stats.completedLessons.includes(lessonId);
  }

  function getRank() {
    const ranks = window.HANYU_DATA.RANKS;
    const xp = state.stats.xp || 0;
    let current = ranks[0];
    let next = ranks[1] || null;
    for (let i = 0; i < ranks.length; i++) {
      if (xp >= ranks[i].minXp) {
        current = ranks[i];
        next = ranks[i + 1] || null;
      }
    }
    return { current, next };
  }

  function getAllVocab() {
    const customWords = [];
    (state.customDecks || []).forEach((d) => {
      (d.words || []).forEach((w) => {
        customWords.push(Object.assign({}, w, { deckId: d.id, deckName: d.name }));
      });
    });
    return window.HANYU_DATA.VOCAB.concat(customWords);
  }

  function exportJson() {
    return JSON.stringify(state, null, 2);
  }

  function importJson(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== "object" || !parsed.stats) {
      throw new Error("Tệp sao lưu không đúng định dạng Tiếng Trung San San.");
    }
    state = mergeDeep(defaultState(), parsed);
    save();
    return state;
  }

  return {
    init,
    getState: () => state,
    save,
    hasCheckedInToday,
    checkInDaily,
    recordAnswer,
    rateFlashcard,
    addHistory,
    toggleWritingMastered,
    toggleLessonCompleted,
    isLessonCompleted,
    getRank,
    getAllVocab,
    exportJson,
    importJson,
    isServerConnected: () => serverAvailable
  };
})();

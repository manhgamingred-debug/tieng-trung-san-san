/* ==========================================================================
   Hán Ngữ Studio — Hệ thống Phát âm Tiếng Trung (TTS) & Hiệu ứng Âm thanh
   ========================================================================== */

window.HANYU_SPEECH = (function () {
  let zhVoice = null;
  let audioCtx = null;

  function pickVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    // Ưu tiên giọng Bắc Kinh / Phổ thông chất lượng cao trên Windows / Edge / Chrome
    const preferred = [
      (v) => /zh[-_]CN/i.test(v.lang) && /Xiaoxiao|Yunjian|Yunxi|Natural|Google/i.test(v.name),
      (v) => /zh[-_]CN/i.test(v.lang) && /Huihui|Kangkang|Yaoyao|Microsoft/i.test(v.name),
      (v) => /zh[-_]CN/i.test(v.lang),
      (v) => /^zh/i.test(v.lang)
    ];
    for (const fn of preferred) {
      const found = voices.find(fn);
      if (found) return found;
    }
    return null;
  }

  function initVoices() {
    zhVoice = pickVoice();
    if ("speechSynthesis" in window && typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
      window.speechSynthesis.onvoiceschanged = () => {
        zhVoice = pickVoice();
      };
    }
  }

  function speak(text, opts = {}) {
    if (!text) return;
    if (!("speechSynthesis" in window)) {
      if (window.HANYU_UI && window.HANYU_UI.toast) {
        window.HANYU_UI.toast("Trình duyệt chưa hỗ trợ đọc giọng nói (Web Speech).", "warn");
      }
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(String(text));
      utter.lang = "zh-CN";
      if (!zhVoice) zhVoice = pickVoice();
      if (zhVoice) utter.voice = zhVoice;
      const baseRate = (window.HANYU_STORE && window.HANYU_STORE.getState().settings.speechRate) || 1.0;
      utter.rate = opts.slow ? Math.max(0.55, baseRate * 0.65) : (opts.rate || baseRate);
      utter.pitch = 1.0;
      if (opts.onStart) utter.onstart = opts.onStart;
      if (opts.onEnd) utter.onend = opts.onEnd;
      if (opts.onEnd) utter.onerror = opts.onEnd;
      if (window.HANYU_FX && opts.anchorEl) {
        window.HANYU_FX.pulseSpeak(opts.anchorEl);
      } else if (window.HANYU_FX && document.activeElement && document.activeElement.tagName === "BUTTON") {
        window.HANYU_FX.pulseSpeak(document.activeElement);
      }
      window.speechSynthesis.speak(utter);
    } catch (e) {
      console.warn("TTS error:", e);
    }
  }

  function stop() {
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
  }

  function ensureAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, startOffset, duration, type, volume) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime + startOffset);
    gain.gain.exponentialRampToValueAtTime(volume || 0.08, ctx.currentTime + startOffset + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + startOffset + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + startOffset);
    osc.stop(ctx.currentTime + startOffset + duration + 0.02);
  }

  function playSfx(kind) {
    const st = window.HANYU_STORE ? window.HANYU_STORE.getState() : null;
    if (st && st.settings && !st.settings.soundEffects) return;
    try {
      if (kind === "correct") {
        playTone(587.33, 0, 0.14, "sine", 0.08);
        playTone(880.0, 0.09, 0.22, "sine", 0.09);
      } else if (kind === "wrong") {
        playTone(230, 0, 0.15, "triangle", 0.08);
        playTone(185, 0.11, 0.22, "triangle", 0.08);
      } else if (kind === "complete") {
        playTone(523.25, 0, 0.14, "sine", 0.08);
        playTone(659.25, 0.1, 0.14, "sine", 0.08);
        playTone(783.99, 0.2, 0.16, "sine", 0.09);
        playTone(1046.5, 0.32, 0.32, "sine", 0.1);
      } else if (kind === "combo") {
        playTone(659.25, 0, 0.11, "sine", 0.08);
        playTone(880.0, 0.08, 0.13, "sine", 0.09);
        playTone(1174.66, 0.16, 0.22, "sine", 0.09);
      } else if (kind === "levelup") {
        playTone(523.25, 0, 0.12, "triangle", 0.09);
        playTone(659.25, 0.1, 0.12, "triangle", 0.09);
        playTone(783.99, 0.2, 0.14, "triangle", 0.1);
        playTone(1046.5, 0.31, 0.16, "sine", 0.11);
        playTone(1318.5, 0.44, 0.36, "sine", 0.11);
      } else if (kind === "ignite") {
        // Âm thanh nhóm lửa ấm áp + hợp âm bùng sáng
        playTone(329.63, 0, 0.13, "triangle", 0.08);
        playTone(440.0, 0.07, 0.14, "triangle", 0.09);
        playTone(587.33, 0.14, 0.18, "sine", 0.09);
        playTone(880.0, 0.22, 0.3, "sine", 0.1);
      } else if (kind === "click") {
        playTone(520, 0, 0.05, "sine", 0.03);
      }
    } catch (e) {}
  }

  initVoices();

  return {
    speak,
    stop,
    playSfx,
    hasZhVoice: () => !!pickVoice()
  };
})();

/* ==========================================================================
   Tiếng Trung San San — Hệ thống Hiệu ứng Tương tác & Chúc mừng (HANYU_FX)
   Pháo giấy Canvas 60fps, bay điểm +XP, chuỗi Combo, thăng cấp, rung lỗi sai,
   sóng âm phát âm & chuyển cảnh mượt (tôn trọng cài đặt tắt hiệu ứng).
   ========================================================================== */

window.HANYU_FX = (function () {
  const PALETTE = ["#C83E37", "#2B4677", "#1E8E5A", "#D97706", "#4F46E5", "#F59E0B", "#EC4899", "#0EA5E9"];
  const FIRE_PALETTE = ["#FF4500", "#FF6B1A", "#F97316", "#F59E0B", "#FDE047", "#FFF7ED"];
  const DAILY_QUOTES = [
    { zh: "每天进步一点点！", py: "Měitiān jìnbù yìdiǎndiǎn!", vi: "Mỗi ngày tiến bộ một chút!" },
    { zh: "坚持就是胜利！", py: "Jiānchí jiùshì shènglì!", vi: "Kiên trì chính là chiến thắng!" },
    { zh: "千里之行，始于足下。", py: "Qiānlǐ zhī xíng, shǐ yú zúxià.", vi: "Hành trình vạn dặm bắt đầu từ bước chân đầu tiên." },
    { zh: "学而时习之，不亦说乎！", py: "Xué ér shí xí zhī, bú yì yuè hū!", vi: "Học mà thường xuyên ôn luyện, chẳng vui sao!" },
    { zh: "加油，今天也要保持火花！", py: "Jiāyóu, jīntiān yě yào bǎochí huǒhuā!", vi: "Cố lên, hôm nay hãy tiếp tục giữ ngọn lửa nhé!" }
  ];
  let canvas = null;
  let ctx = null;
  let particles = [];
  let rafId = null;
  let lastComboEl = null;
  let rankUpTimer = null;

  function isEnabled() {
    try {
      const s = window.HANYU_STORE && window.HANYU_STORE.getState().settings;
      if (s && s.animations === false) return false;
    } catch (_) {}
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    return true;
  }

  function applySetting() {
    document.documentElement.classList.toggle("fx-off", !isEnabled());
  }

  function ensureCanvas() {
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "fxCanvas";
      canvas.className = "fx-canvas";
      canvas.setAttribute("aria-hidden", "true");
      document.body.appendChild(canvas);
      ctx = canvas.getContext("2d");
      window.addEventListener("resize", resizeCanvas);
      resizeCanvas();
    }
    return canvas;
  }

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawStar(c, x, y, r) {
    c.beginPath();
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? r : r * 0.42;
      const a = (i * Math.PI) / 4;
      const px = x + Math.cos(a) * rad;
      const py = y + Math.sin(a) * rad;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.closePath();
    c.fill();
  }

  function loop() {
    if (!ctx || !canvas) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += 1;
      if (p.sway) {
        p.x += p.vx + Math.sin(p.life * 0.14 + p.phase) * p.sway;
      } else {
        p.x += p.vx;
      }
      p.y += p.vy;
      p.vy += p.g;
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.rot += p.vrot;
      p.tilt += p.vtilt;

      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      if (alpha <= 0.01 || p.y > h + 40 || p.y < -60) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);

      if (p.shape === "ember") {
        // Tia lửa phát sáng bay lên ấm áp
        const r = Math.max(1.4, p.size * (0.45 + 0.55 * alpha));
        ctx.globalAlpha = alpha * 0.35;
        ctx.beginPath();
        ctx.arc(0, 0, r * 2.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === "ribbon") {
        const scaleY = Math.cos(p.tilt);
        ctx.scale(1, Math.max(0.25, Math.abs(scaleY)));
        ctx.fillRect(-p.size / 2, -p.size * 0.32, p.size, p.size * 0.64);
      } else if (p.shape === "star") {
        drawStar(ctx, 0, 0, p.size * 0.62);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (particles.length > 0) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = null;
      ctx.clearRect(0, 0, w, h);
    }
  }

  function kickLoop() {
    if (!rafId && particles.length > 0) {
      rafId = requestAnimationFrame(loop);
    }
  }

  function getPoint(anchorEl) {
    if (anchorEl && anchorEl.getBoundingClientRect) {
      const r = anchorEl.getBoundingClientRect();
      if (r.width > 0 || r.height > 0) {
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      }
    }
    return { x: window.innerWidth / 2, y: Math.min(260, window.innerHeight * 0.32) };
  }

  function burst(anchorEl, count = 20) {
    if (!isEnabled()) return;
    ensureCanvas();
    const { x, y } = getPoint(anchorEl);
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const speed = 2.6 + Math.random() * 4.4;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.4,
        g: 0.14,
        drag: 0.96,
        size: 6 + Math.random() * 5,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        shape: i % 3 === 0 ? "star" : i % 2 === 0 ? "dot" : "ribbon",
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.22,
        tilt: Math.random() * Math.PI,
        vtilt: 0.12 + Math.random() * 0.15,
        life: 0,
        maxLife: 36 + Math.floor(Math.random() * 20)
      });
    }
    kickLoop();
  }

  function confetti(intensity = "normal") {
    if (!isEnabled()) return;
    ensureCanvas();
    const w = window.innerWidth;
    const h = window.innerHeight;
    const total = intensity === "mega" ? 110 : 68;
    const origins =
      intensity === "mega"
        ? [
            { x: w * 0.15, y: h * 0.45, ang: -1.1 },
            { x: w * 0.5, y: h * 0.26, ang: -1.57 },
            { x: w * 0.85, y: h * 0.45, ang: -2.04 }
          ]
        : [
            { x: w * 0.18, y: h * 0.42, ang: -1.05 },
            { x: w * 0.82, y: h * 0.42, ang: -2.09 }
          ];

    for (let i = 0; i < total; i++) {
      const o = origins[i % origins.length];
      const spread = (Math.random() - 0.5) * 1.15;
      const speed = 5.5 + Math.random() * 6.8;
      particles.push({
        x: o.x + (Math.random() - 0.5) * 24,
        y: o.y + (Math.random() - 0.5) * 24,
        vx: Math.cos(o.ang + spread) * speed,
        vy: Math.sin(o.ang + spread) * speed - 1.5,
        g: 0.17,
        drag: 0.985,
        size: 7 + Math.random() * 6,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        shape: i % 5 === 0 ? "star" : i % 4 === 0 ? "dot" : "ribbon",
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.2,
        tilt: Math.random() * Math.PI,
        vtilt: 0.15 + Math.random() * 0.18,
        life: 0,
        maxLife: 78 + Math.floor(Math.random() * 36)
      });
    }
    kickLoop();
  }

  function floatXp(amount, anchorEl, customText) {
    if (!isEnabled()) return;
    const pts = Number(amount) || 0;
    if (!pts && !customText) return;
    const el = document.createElement("div");
    el.className = "fx-float-xp";
    el.textContent = customText || `+${pts} XP`;
    const pt = anchorEl
      ? getPoint(anchorEl)
      : getPoint(document.getElementById("topToday") || document.querySelector(".topbar-stats"));
    el.style.left = Math.max(40, Math.min(window.innerWidth - 60, pt.x)) + "px";
    el.style.top = Math.max(48, Math.min(window.innerHeight - 80, pt.y - 10)) + "px";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 950);
  }

  function showCombo(streak) {
    if (!isEnabled() || streak < 2) return;
    if (lastComboEl) lastComboEl.remove();

    const praise =
      streak >= 8 ? "Xuất thần · 神了!" :
      streak >= 5 ? "Đỉnh cao · 太棒了!" :
      streak >= 3 ? "Chuẩn xác · 很好!" :
      "Tiếp đà · 加油!";

    const el = document.createElement("div");
    el.className = "fx-combo-pill" + (streak >= 5 ? " mega" : "");
    const ico = window.HANYU_ICONS ? window.HANYU_ICONS.icon("flame", 16) : "";
    el.innerHTML = `${ico} <strong>Combo ×${streak}</strong> <span>${praise}</span>`;
    document.body.appendChild(el);
    lastComboEl = el;
    setTimeout(() => {
      if (el.parentNode) el.remove();
      if (lastComboEl === el) lastComboEl = null;
    }, 1550);
  }

  function celebrateRankUp(rankObj) {
    if (!rankObj) return;
    if (window.HANYU_SPEECH) window.HANYU_SPEECH.playSfx("levelup");
    if (!isEnabled()) {
      if (window.HANYU_UI) window.HANYU_UI.toast(`Chúc mừng thăng cấp: ${rankObj.title}!`, "ok");
      return;
    }
    confetti("mega");

    const old = document.getElementById("fxRankUpBanner");
    if (old) old.remove();
    if (rankUpTimer) clearTimeout(rankUpTimer);

    const el = document.createElement("div");
    el.id = "fxRankUpBanner";
    el.className = "fx-rankup-banner";
    el.innerHTML = `
      <div class="fx-rankup-crest">${rankObj.icon || "★"}</div>
      <div>
        <div class="fx-rankup-kicker">CHÚC MỪNG THĂNG CẤP!</div>
        <div class="fx-rankup-title">${rankObj.title}</div>
      </div>
    `;
    el.addEventListener("click", () => el.remove());
    document.body.appendChild(el);
    rankUpTimer = setTimeout(() => {
      if (el.parentNode) el.remove();
    }, 4200);
  }

  function triggerAnim(el, cls, ms) {
    if (!isEnabled() || !el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), ms);
  }

  function shake(el) {
    triggerAnim(el, "fx-shake", 420);
  }

  function pop(el) {
    triggerAnim(el, "fx-pop", 360);
  }

  function glow(el) {
    triggerAnim(el, "fx-glow-jade", 950);
  }

  function pulseSpeak(el) {
    if (!isEnabled() || !el) return;
    triggerAnim(el, "fx-speaking", 720);
  }

  function animateView(container) {
    if (!isEnabled() || !container) return;
    container.classList.remove("fx-view-enter");
    void container.offsetWidth;
    container.classList.add("fx-view-enter");

    // Stagger nhẹ cho các thẻ đầu tiên trong màn hình (tối đa 12 thẻ để luôn mượt 60fps)
    const cards = container.querySelectorAll(
      ".vocab-visual-card, .mode-card, .dash-course-card, .skill-mini-card, .tone-card, .radical-card"
    );
    const limit = Math.min(cards.length, 12);
    for (let i = 0; i < limit; i++) {
      cards[i].classList.add("fx-stagger-item");
      cards[i].style.setProperty("--stagger-i", String(i));
    }
  }

  function fireEmbers(anchorEl, count = 42) {
    if (!isEnabled()) return;
    ensureCanvas();
    const pt = getPoint(anchorEl);
    for (let i = 0; i < count; i++) {
      const spreadX = (Math.random() - 0.5) * 86;
      particles.push({
        x: pt.x + spreadX,
        y: pt.y + (Math.random() - 0.3) * 24,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(2.1 + Math.random() * 4.4),
        g: -0.025, // lực đẩy nhiệt hướng lên
        drag: 0.985,
        sway: 0.45 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
        size: 2.6 + Math.random() * 3.8,
        color: FIRE_PALETTE[Math.floor(Math.random() * FIRE_PALETTE.length)],
        shape: i % 5 === 0 ? "star" : "ember",
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.14,
        tilt: 0,
        vtilt: 0,
        life: 0,
        maxLife: 46 + Math.floor(Math.random() * 36)
      });
    }
    kickLoop();
  }

  function renderMiniFlameSvg(size = 16) {
    return `<svg class="ui-icon flame-mini-svg" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">
      <path class="fl-outer" d="M12.3 2.2c.4 3.4 5.5 5.6 5.5 11.1A6.3 6.3 0 1 1 5.2 13c0-2.6 1.5-4.7 2.9-6.3.1 1.7 1.1 2.7 1.9 2.3.5-2.7 1.4-5.1 2.3-6.8Z" fill="#EA580C"/>
      <path class="fl-mid" d="M12 7.5c.8 2.2 3.6 3.7 3.6 7a3.8 3.8 0 0 1-7.6 0c0-1.6.9-2.8 1.8-3.8.2 1 .8 1.4 1.3 1.2.2-1.5.5-3 .9-4.4Z" fill="#F59E0B"/>
      <path class="fl-core" d="M12 12.6c.7 1 1.8 1.8 1.8 3.2a1.9 1.9 0 0 1-3.8 0c0-1.2.9-2.2 2-3.2Z" fill="#FEF08A"/>
    </svg>`;
  }

  function renderHeroFlameSvg(streak = 1) {
    const isLegend = streak >= 14;
    const isHot = streak >= 7;
    const outer = isLegend ? "#7C3AED" : isHot ? "#DC2626" : "#EA580C";
    const mid = isLegend ? "#EC4899" : isHot ? "#F97316" : "#F59E0B";
    const core = isLegend ? "#FEF08A" : "#FEF9C3";
    return `
      <div class="flame-hero-stage ${isLegend ? "tier-legend" : isHot ? "tier-hot" : ""}">
        <div class="flame-aura"></div>
        <span class="flame-spark s1"></span>
        <span class="flame-spark s2"></span>
        <span class="flame-spark s3"></span>
        <span class="flame-spark s4"></span>
        <span class="flame-spark s5"></span>
        <span class="flame-spark s6"></span>
        <svg class="flame-hero-svg" width="96" height="108" viewBox="0 0 96 108" aria-hidden="true">
          <ellipse cx="48" cy="98" rx="28" ry="6" fill="rgba(234, 88, 12, 0.24)"/>
          <path class="fl-outer" d="M49 8 C54 25 78 36 78 61 C78 80 65 94 48 94 C31 94 18 80 18 61 C18 46 27 35 34 26 C34 36 39 40 42 36 C44 25 46 16 49 8 Z" fill="${outer}"/>
          <path class="fl-mid" d="M49 30 C54 43 68 51 68 67 C68 80 59 90 48 90 C37 90 28 80 28 67 C28 57 34 49 39 43 C39 50 43 53 45 50 C46 43 47 36 49 30 Z" fill="${mid}"/>
          <path class="fl-core" d="M48 54 C53 62 58 68 58 76 C58 83 54 88 48 88 C42 88 38 83 38 76 C38 68 43 62 48 54 Z" fill="${core}"/>
        </svg>
      </div>`;
  }

  function closeDailyFlameModal() {
    const el = document.getElementById("dailyFlameModal");
    if (el) el.remove();
  }

  function showDailyFlameModal(info) {
    closeDailyFlameModal();
    const streak = Math.max(1, Number(info && info.streak) || 1);
    const bonusXp = Number(info && info.bonusXp) || 0;
    const isNewDay = !!(info && info.isNewDay);
    const studied = new Set((info && info.studyDates) || []);
    const now = new Date();
    const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    studied.add(todayKey);

    const dayOfWeek = now.getDay();
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const labels = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
    const weekHtml = labels
      .map((lbl, i) => {
        const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + mondayOffset + i);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        const done = studied.has(key);
        const isToday = key === todayKey;
        return `<div class="week-day-pill ${done ? "done" : ""} ${isToday ? "today" : ""}">
          <span>${lbl}</span>
          <span class="week-day-dot">${done ? renderMiniFlameSvg(14) : ""}</span>
        </div>`;
      })
      .join("");

    const tierLabel =
      streak >= 14 ? "Ngọn lửa truyền thuyết" :
      streak >= 7 ? "Lửa bền bỉ · Tuần lễ vàng" :
      streak >= 3 ? "Ngọn lửa rực cháy" :
      "Thắp lửa ngày mới";

    const quote = DAILY_QUOTES[(now.getDate() + streak) % DAILY_QUOTES.length];
    const closeIco = window.HANYU_ICONS ? window.HANYU_ICONS.icon("x", 16) : "×";

    const backdrop = document.createElement("div");
    backdrop.id = "dailyFlameModal";
    backdrop.className = "modal-backdrop open daily-flame-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.innerHTML = `
      <div class="modal-card modal-sm daily-flame-card">
        <button type="button" class="icon-btn daily-flame-close" id="btnCloseDailyFlame" aria-label="Đóng">${closeIco}</button>
        <div class="daily-flame-body">
          <span class="daily-flame-tier">${tierLabel}</span>
          ${renderHeroFlameSvg(streak)}
          <div class="daily-flame-count-row">
            <span class="daily-flame-num">${streak}</span>
            <span class="daily-flame-unit">ngày liên tiếp</span>
          </div>
          <div class="daily-flame-sub">
            ${
              isNewDay
                ? `Điểm danh hôm nay thành công! <span class="badge badge-amber" style="margin-left:4px;">+${bonusXp} XP</span>`
                : `Ngọn lửa học tiếng Trung hôm nay đang cháy rực!`
            }
          </div>

          <div class="week-streak-row" style="width:100%; margin:14px 0 12px;">
            ${weekHtml}
          </div>

          <div class="daily-flame-quote">
            <div lang="zh-Hans" style="font-family:var(--font-zh-sans); font-weight:700; font-size:15px;">${quote.zh}</div>
            <div class="pinyin-text" style="font-size:12.5px; color:var(--accent);">${quote.py}</div>
            <div class="muted-text" style="font-size:12.5px;">${quote.vi}</div>
          </div>

          <div class="btn-row" style="justify-content:center; margin-top:16px; width:100%;">
            <button type="button" class="btn btn-fire btn-lg" id="btnDailyFlameGo" style="flex:1;">Bắt đầu học ngay!</button>
            <button type="button" class="btn btn-outline" id="btnDailyFlameSurge" title="Thổi bùng thêm tia lửa">${renderMiniFlameSvg(16)} Thổi lửa</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);

    const flameStage = backdrop.querySelector(".flame-hero-stage");
    if (window.HANYU_SPEECH) window.HANYU_SPEECH.playSfx("ignite");
    setTimeout(() => {
      fireEmbers(flameStage, 48);
      if (isNewDay && bonusXp > 0) floatXp(bonusXp, flameStage, `+${bonusXp} XP Điểm danh!`);
    }, 120);

    backdrop.querySelector("#btnCloseDailyFlame").addEventListener("click", closeDailyFlameModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeDailyFlameModal();
    });
    backdrop.querySelector("#btnDailyFlameSurge").addEventListener("click", () => {
      if (window.HANYU_SPEECH) window.HANYU_SPEECH.playSfx("ignite");
      fireEmbers(flameStage, 56);
      pop(flameStage);
    });
    backdrop.querySelector("#btnDailyFlameGo").addEventListener("click", () => {
      fireEmbers(flameStage, 30);
      closeDailyFlameModal();
    });
  }

  function demo(anchorEl) {
    if (!isEnabled()) {
      if (window.HANYU_UI) window.HANYU_UI.toast("Bạn đang tắt chế độ hiệu ứng. Hãy bật lại để xem thử!", "info");
      return;
    }
    if (window.HANYU_SPEECH) window.HANYU_SPEECH.playSfx("levelup");
    confetti("mega");
    fireEmbers(anchorEl, 36);
    floatXp(20, anchorEl, "+20 XP · 太棒了!");
    showCombo(5);
  }

  return {
    isEnabled,
    applySetting,
    burst,
    confetti,
    fireEmbers,
    renderMiniFlameSvg,
    renderHeroFlameSvg,
    showDailyFlameModal,
    closeDailyFlameModal,
    floatXp,
    showCombo,
    celebrateRankUp,
    shake,
    pop,
    glow,
    pulseSpeak,
    animateView,
    demo
  };
})();

/* ==========================================================================
   Tiếng Trung San San — Hệ thống Hiệu ứng Tương tác & Chúc mừng (HANYU_FX)
   Pháo giấy Canvas 60fps, bay điểm +XP, chuỗi Combo, thăng cấp, rung lỗi sai,
   sóng âm phát âm & chuyển cảnh mượt (tôn trọng cài đặt tắt hiệu ứng).
   ========================================================================== */

window.HANYU_FX = (function () {
  const PALETTE = ["#C83E37", "#2B4677", "#1E8E5A", "#D97706", "#4F46E5", "#F59E0B", "#EC4899", "#0EA5E9"];
  const FLAME_TIERS = [
    {
      level: 1, minDays: 1, name: "Tia Lửa Khởi Đầu", zh: "星火", bonusXp: 10,
      outer: "#F97316", mid: "#FBBF24", core: "#FEF9C3", accent: "#EA580C",
      embers: ["#FB923C", "#FBBF24", "#FDE047", "#FFF7ED"],
      desc: "Khởi động hành trình học mỗi ngày."
    },
    {
      level: 2, minDays: 3, name: "Lửa Rực Cháy", zh: "烈火", bonusXp: 15,
      outer: "#DC2626", mid: "#F97316", core: "#FEF08A", accent: "#DC2626",
      embers: ["#EF4444", "#F97316", "#FBBF24", "#FEF08A"],
      desc: "Hai nhánh lửa phụ bừng lên mạnh mẽ."
    },
    {
      level: 3, minDays: 7, name: "Lửa Vàng Bền Bỉ", zh: "金焰", bonusXp: 20,
      outer: "#C83E37", mid: "#F59E0B", core: "#FFFFFF", accent: "#D97706",
      embers: ["#F59E0B", "#FDE047", "#FB923C", "#FFFFFF", "#DC2626"],
      desc: "Hào quang thái dương 1 tuần rực rỡ."
    },
    {
      level: 4, minDays: 14, name: "Lửa Lam Ngọc", zh: "青莲火", bonusXp: 25,
      outer: "#1D4ED8", mid: "#0EA5E9", core: "#E0F2FE", accent: "#0284C7",
      embers: ["#2563EB", "#0EA5E9", "#38BDF8", "#67E8F9", "#FFFFFF"],
      desc: "Nhiệt độ đỉnh cao chuyển sắc xanh lam ngọc!"
    },
    {
      level: 5, minDays: 30, name: "Lửa Tử Kim", zh: "紫金神火", bonusXp: 35,
      outer: "#6D28D9", mid: "#EC4899", core: "#FEF08A", accent: "#7C3AED",
      embers: ["#7C3AED", "#EC4899", "#F59E0B", "#FDE047", "#E9D5FF"],
      desc: "Hào quang tử kim hoàng gia sau 30 ngày kiên trì."
    },
    {
      level: 6, minDays: 60, name: "Phượng Hoàng Bất Diệt", zh: "凤凰真火", bonusXp: 50,
      outer: "#BE123C", mid: "#F59E0B", core: "#FFFFFF", accent: "#BE123C",
      embers: ["#F43F5E", "#F59E0B", "#FDE047", "#38BDF8", "#A855F7", "#FFFFFF"],
      desc: "Đôi cánh Phượng Hoàng & vòng hào quang huyền thoại!"
    }
  ];

  function getFlameTier(streak) {
    const s = Math.max(1, Number(streak) || 1);
    let tier = FLAME_TIERS[0];
    for (let i = 0; i < FLAME_TIERS.length; i++) {
      if (s >= FLAME_TIERS[i].minDays) tier = FLAME_TIERS[i];
    }
    return tier;
  }

  function getNextFlameTier(streak) {
    const s = Math.max(0, Number(streak) || 0);
    for (let i = 0; i < FLAME_TIERS.length; i++) {
      if (s < FLAME_TIERS[i].minDays) return FLAME_TIERS[i];
    }
    return null;
  }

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

  function fireEmbers(anchorEl, count = 42, streakOrLevel = 1) {
    if (!isEnabled()) return;
    ensureCanvas();
    const tier = getFlameTier(streakOrLevel);
    const colors = tier.embers;
    const total = count + (tier.level - 1) * 9;
    const pt = getPoint(anchorEl);
    for (let i = 0; i < total; i++) {
      const spreadX = (Math.random() - 0.5) * (76 + tier.level * 12);
      particles.push({
        x: pt.x + spreadX,
        y: pt.y + (Math.random() - 0.3) * 28,
        vx: (Math.random() - 0.5) * (1.3 + tier.level * 0.2),
        vy: -(2.0 + Math.random() * (3.8 + tier.level * 0.45)),
        g: -0.025, // lực đẩy nhiệt hướng lên
        drag: 0.985,
        sway: 0.45 + Math.random() * 0.85,
        phase: Math.random() * Math.PI * 2,
        size: 2.5 + Math.random() * (3.4 + tier.level * 0.35),
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: tier.level >= 3 && i % 3 === 0 ? "star" : i % 5 === 0 ? "star" : "ember",
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.16,
        tilt: 0,
        vtilt: 0,
        life: 0,
        maxLife: 48 + Math.floor(Math.random() * 38)
      });
    }
    kickLoop();
  }

  function renderMiniFlameSvg(size = 16, streak = 1) {
    const t = getFlameTier(streak);
    const crownDot =
      t.level >= 5
        ? `<circle cx="12" cy="3.2" r="1.5" fill="#FDE047"/>`
        : "";
    const wings =
      t.level >= 6
        ? `<path d="M5 13 C2.2 11 2 7.8 4.4 6.4 C4.3 8.8 5.2 10.6 6.8 11.8 Z" fill="#F59E0B" opacity="0.9"/>
           <path d="M19 13 C21.8 11 22 7.8 19.6 6.4 C19.7 8.8 18.8 10.6 17.2 11.8 Z" fill="#F59E0B" opacity="0.9"/>`
        : "";
    return `<svg class="ui-icon flame-mini-svg tier-${t.level}" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">
      ${wings}
      <path class="fl-outer" d="M12.3 2.6c.4 3.3 5.4 5.5 5.4 10.8A6.2 6.2 0 1 1 5.3 13.1c0-2.5 1.5-4.6 2.9-6.2.1 1.7 1.1 2.7 1.9 2.3.5-2.6 1.3-5 2.2-6.6Z" fill="${t.outer}"/>
      <path class="fl-mid" d="M12 7.8c.8 2.1 3.5 3.6 3.5 6.8a3.7 3.7 0 0 1-7.4 0c0-1.5.9-2.7 1.8-3.7.2 1 .8 1.4 1.2 1.2.2-1.4.5-2.9.9-4.3Z" fill="${t.mid}"/>
      <path class="fl-core" d="M12 12.7c.7 1 1.8 1.8 1.8 3.1a1.9 1.9 0 0 1-3.7 0c0-1.2.8-2.1 1.9-3.1Z" fill="${t.core}"/>
      ${crownDot}
    </svg>`;
  }

  function renderHeroFlameSvg(streak = 1) {
    const t = getFlameTier(streak);
    const lv = t.level;

    // Cấp 2+: Hai nhánh lửa phụ nhảy múa hai bên
    const sideWisps =
      lv >= 2
        ? `<path class="fl-wisp-l" d="M26 78 C12 70 10 52 21 40 C20 50 24 57 30 62 Z" fill="${t.outer}" opacity="0.88"/>
           <path class="fl-wisp-r" d="M94 78 C108 70 110 52 99 40 C100 50 96 57 90 62 Z" fill="${t.outer}" opacity="0.88"/>`
        : "";

    // Cấp 3+: Tia hào quang xoay sau ngọn lửa
    const sunRays =
      lv >= 3
        ? `<g class="fl-rays" stroke="${t.mid}" stroke-width="${lv >= 5 ? 2.4 : 2}" stroke-linecap="round" opacity="${lv >= 5 ? 0.55 : 0.42}">
             <line x1="60" y1="6" x2="60" y2="16"/>
             <line x1="60" y1="108" x2="60" y2="116"/>
             <line x1="8" y1="62" x2="18" y2="62"/>
             <line x1="102" y1="62" x2="112" y2="62"/>
             <line x1="22" y1="24" x2="30" y2="32"/>
             <line x1="90" y1="92" x2="98" y2="100"/>
             <line x1="98" y1="24" x2="90" y2="32"/>
             <line x1="30" y1="92" x2="22" y2="100"/>
           </g>`
        : "";

    // Cấp 4+: Vòng quỹ đạo lửa phát sáng
    const orbitRing =
      lv >= 4
        ? `<ellipse class="fl-orbit" cx="60" cy="68" rx="44" ry="15" fill="none" stroke="${lv === 4 ? "#38BDF8" : lv === 5 ? "#F59E0B" : "#FDE047"}" stroke-width="${lv >= 5 ? 2.2 : 1.8}" stroke-dasharray="${lv === 6 ? "8 5" : "5 4"}" opacity="0.72"/>`
        : "";

    // Cấp 5+: Vương miện sao & cánh lửa tử kim / phượng hoàng
    const crownStars =
      lv >= 5
        ? `<polygon class="fl-crown" points="60,4 62.5,11 69.5,11.5 64,15.8 65.8,22.5 60,18.5 54.2,22.5 56,15.8 50.5,11.5 57.5,11" fill="#FDE047"/>`
        : "";

    // Cấp 6: Đôi cánh Phượng Hoàng rực rỡ hai bên!
    const phoenixWings =
      lv >= 6
        ? `<g class="fl-wings">
             <path d="M40 76 C18 72 4 54 6 30 C14 42 22 46 31 44 C18 36 14 22 22 12 C28 24 36 32 45 40 Z" fill="url(#phxWingGradL)" opacity="0.92"/>
             <path d="M80 76 C102 72 116 54 114 30 C106 42 98 46 89 44 C102 36 106 22 98 12 C92 24 84 32 75 40 Z" fill="url(#phxWingGradR)" opacity="0.92"/>
           </g>`
        : "";

    const defs = `
      <defs>
        <linearGradient id="flOuterG_${lv}" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="${t.outer}"/>
          <stop offset="65%" stop-color="${lv === 6 ? "#EC4899" : lv === 5 ? "#A855F7" : t.outer}"/>
          <stop offset="100%" stop-color="${t.mid}"/>
        </linearGradient>
        <linearGradient id="flMidG_${lv}" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="${t.mid}"/>
          <stop offset="100%" stop-color="${t.core}"/>
        </linearGradient>
        <linearGradient id="phxWingGradL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FDE047"/>
          <stop offset="48%" stop-color="#F97316"/>
          <stop offset="100%" stop-color="#BE123C"/>
        </linearGradient>
        <linearGradient id="phxWingGradR" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FDE047"/>
          <stop offset="48%" stop-color="#F97316"/>
          <stop offset="100%" stop-color="#BE123C"/>
        </linearGradient>
      </defs>`;

    const sparkCount = Math.min(8, 4 + lv);
    let sparksHtml = "";
    for (let i = 1; i <= sparkCount; i++) {
      sparksHtml += `<span class="flame-spark s${i}" style="background:${t.embers[(i - 1) % t.embers.length]}; box-shadow:0 0 9px ${t.accent};"></span>`;
    }

    return `
      <div class="flame-hero-stage tier-${lv}">
        <div class="flame-aura"></div>
        ${lv >= 5 ? `<div class="flame-halo-ring"></div>` : ""}
        ${sparksHtml}
        <svg class="flame-hero-svg tier-${lv}" width="120" height="120" viewBox="0 0 120 120" aria-hidden="true">
          ${defs}
          ${sunRays}
          ${phoenixWings}
          ${orbitRing}
          <ellipse cx="60" cy="107" rx="${26 + lv * 2.5}" ry="6" fill="${t.outer}" opacity="0.22"/>
          ${sideWisps}
          <path class="fl-outer" d="M61 16 C67 34 91 45 91 70 C91 89 77 103 60 103 C43 103 29 89 29 70 C29 55 38 44 45 35 C45 45 50 49 53 45 C55 34 57 25 61 16 Z" fill="url(#flOuterG_${lv})"/>
          <path class="fl-mid" d="M61 38 C66 51 80 59 80 75 C80 88 71 98 60 98 C49 98 40 88 40 75 C40 65 46 57 51 51 C51 58 55 61 57 58 C58 51 59 44 61 38 Z" fill="url(#flMidG_${lv})"/>
          <path class="fl-core" d="M60 62 C65 70 70 76 70 84 C70 91 66 96 60 96 C54 96 50 91 50 84 C50 76 55 70 60 62 Z" fill="${t.core}"/>
          ${crownStars}
        </svg>
      </div>`;
  }

  function closeDailyFlameModal() {
    const el = document.getElementById("dailyFlameModal");
    if (el) el.remove();
  }

  function showDailyFlameModal(info) {
    closeDailyFlameModal();
    const realStreak = Math.max(1, Number(info && info.streak) || 1);
    const bonusXp = Number(info && info.bonusXp) || 0;
    const isNewDay = !!(info && info.isNewDay);
    const studied = new Set((info && info.studyDates) || []);
    const now = new Date();
    const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    studied.add(todayKey);

    const dayOfWeek = now.getDay();
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const labels = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

    let previewStreak = realStreak;
    const quote = DAILY_QUOTES[(now.getDate() + realStreak) % DAILY_QUOTES.length];
    const closeIco = window.HANYU_ICONS ? window.HANYU_ICONS.icon("x", 16) : "×";

    const backdrop = document.createElement("div");
    backdrop.id = "dailyFlameModal";
    backdrop.className = "modal-backdrop open daily-flame-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    document.body.appendChild(backdrop);

    function renderModalInner(fireBurstNow) {
      const t = getFlameTier(previewStreak);
      const realTier = getFlameTier(realStreak);
      const nextTier = getNextFlameTier(realStreak);
      const isPreviewing = previewStreak !== realStreak;

      const weekHtml = labels
        .map((lbl, i) => {
          const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + mondayOffset + i);
          const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
          const done = studied.has(key);
          const isToday = key === todayKey;
          return `<div class="week-day-pill ${done ? "done" : ""} ${isToday ? "today" : ""}">
            <span>${lbl}</span>
            <span class="week-day-dot">${done ? renderMiniFlameSvg(14, previewStreak) : ""}</span>
          </div>`;
        })
        .join("");

      let progHtml = "";
      if (nextTier) {
        const span = Math.max(1, nextTier.minDays - realTier.minDays);
        const pct = Math.min(100, Math.max(8, Math.round(((realStreak - realTier.minDays) / span) * 100)));
        const remain = nextTier.minDays - realStreak;
        progHtml = `
          <div class="flame-evo-progress">
            <div style="display:flex; justify-content:space-between; font-size:11.5px; font-weight:700; margin-bottom:4px;">
              <span style="color:var(--text-muted);">Cấp ${realTier.level}/6 · ${realTier.name}</span>
              <span style="color:${nextTier.accent};">Còn ${remain} ngày → ${nextTier.name}</span>
            </div>
            <div class="rank-progress-track">
              <div class="rank-progress-fill" style="width:${pct}%; background:linear-gradient(90deg, ${realTier.outer}, ${realTier.mid});"></div>
            </div>
          </div>`;
      } else {
        progHtml = `
          <div class="flame-evo-progress">
            <div style="font-size:12px; font-weight:800; color:${realTier.accent};">Đã đạt Cấp 6/6 tối thượng · Phượng Hoàng Bất Diệt!</div>
          </div>`;
      }

      const tierChipsHtml = FLAME_TIERS.map((ft) => {
        const active = t.level === ft.level;
        const unlocked = realStreak >= ft.minDays;
        return `<button type="button" class="flame-tier-chip ${active ? "active" : ""} ${unlocked ? "unlocked" : ""}" data-preview-days="${ft.minDays}" title="${ft.name} (${ft.minDays}+ ngày · +${ft.bonusXp} XP/ngày)">
          ${renderMiniFlameSvg(13, ft.minDays)}
          <span>${ft.minDays}d</span>
        </button>`;
      }).join("");

      backdrop.innerHTML = `
        <div class="modal-card modal-sm daily-flame-card flame-card-tier-${t.level}">
          <button type="button" class="icon-btn daily-flame-close" id="btnCloseDailyFlame" aria-label="Đóng">${closeIco}</button>
          <div class="daily-flame-body">
            <span class="daily-flame-tier" style="color:${t.accent};">Cấp ${t.level}/6 · ${t.name} (${t.zh})</span>
            ${renderHeroFlameSvg(previewStreak)}
            <div class="daily-flame-count-row">
              <span class="daily-flame-num" style="background:linear-gradient(135deg, ${t.outer}, ${t.mid}); -webkit-background-clip:text; background-clip:text;">${isPreviewing ? `${t.minDays}+` : realStreak}</span>
              <span class="daily-flame-unit">${isPreviewing ? "ngày (Xem trước)" : "ngày liên tiếp"}</span>
            </div>
            <div class="daily-flame-sub">
              ${
                isPreviewing
                  ? `${t.desc} <span class="badge" style="margin-left:4px;">+${t.bonusXp} XP/ngày</span>`
                  : isNewDay
                  ? `Điểm danh hôm nay thành công! <span class="badge badge-amber" style="margin-left:4px;">+${bonusXp} XP</span>`
                  : `${t.desc}`
              }
            </div>

            ${progHtml}

            <div class="flame-tier-strip" aria-label="6 cấp tiến hóa ngọn lửa">
              ${tierChipsHtml}
            </div>

            <div class="week-streak-row" style="width:100%; margin:10px 0 10px;">
              ${weekHtml}
            </div>

            <div class="daily-flame-quote">
              <div lang="zh-Hans" style="font-family:var(--font-zh-sans); font-weight:700; font-size:14.5px;">${quote.zh}</div>
              <div class="pinyin-text" style="font-size:12px; color:var(--accent);">${quote.py}</div>
              <div class="muted-text" style="font-size:12px;">${quote.vi}</div>
            </div>

            <div class="btn-row" style="justify-content:center; margin-top:14px; width:100%;">
              <button type="button" class="btn btn-fire btn-lg" id="btnDailyFlameGo" style="flex:1; background:linear-gradient(135deg, ${t.outer}, ${t.mid});">Bắt đầu học ngay!</button>
              <button type="button" class="btn btn-outline" id="btnDailyFlameSurge" title="Thổi bùng thêm tia lửa">${renderMiniFlameSvg(16, previewStreak)} Thổi lửa</button>
            </div>
          </div>
        </div>
      `;

      const flameStage = backdrop.querySelector(".flame-hero-stage");
      if (fireBurstNow) {
        if (window.HANYU_SPEECH) window.HANYU_SPEECH.playSfx(t.level >= 5 ? "levelup" : "ignite");
        setTimeout(() => {
          fireEmbers(flameStage, 44, previewStreak);
          if (!isPreviewing && isNewDay && bonusXp > 0) {
            floatXp(bonusXp, flameStage, `+${bonusXp} XP Điểm danh!`);
          }
        }, 90);
      }

      backdrop.querySelector("#btnCloseDailyFlame").addEventListener("click", closeDailyFlameModal);
      backdrop.querySelectorAll("[data-preview-days]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const d = Number(btn.dataset.previewDays);
          previewStreak = d === realTier.minDays && previewStreak !== realStreak ? realStreak : d;
          renderModalInner(true);
        });
      });
      backdrop.querySelector("#btnDailyFlameSurge").addEventListener("click", () => {
        if (window.HANYU_SPEECH) window.HANYU_SPEECH.playSfx(t.level >= 5 ? "levelup" : "ignite");
        fireEmbers(flameStage, 54, previewStreak);
        if (t.level >= 5) confetti("normal");
        pop(flameStage);
      });
      backdrop.querySelector("#btnDailyFlameGo").addEventListener("click", () => {
        fireEmbers(flameStage, 32, previewStreak);
        closeDailyFlameModal();
      });
    }

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeDailyFlameModal();
    });

    renderModalInner(true);
  }

  function demo(anchorEl) {
    if (!isEnabled()) {
      if (window.HANYU_UI) window.HANYU_UI.toast("Bạn đang tắt chế độ hiệu ứng. Hãy bật lại để xem thử!", "info");
      return;
    }
    const s = (window.HANYU_STORE && window.HANYU_STORE.getState().stats.streak) || 3;
    if (window.HANYU_SPEECH) window.HANYU_SPEECH.playSfx("levelup");
    confetti("mega");
    fireEmbers(anchorEl, 38, s);
    floatXp(20, anchorEl, "+20 XP · 太棒了!");
    showCombo(5);
  }

  return {
    FLAME_TIERS,
    getFlameTier,
    getNextFlameTier,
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

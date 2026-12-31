/* ==========================================================================
   Tiếng Trung San San — Hệ thống Hiệu ứng Tương tác & Chúc mừng (HANYU_FX)
   Pháo giấy Canvas 60fps, bay điểm +XP, chuỗi Combo, thăng cấp, rung lỗi sai,
   sóng âm phát âm & chuyển cảnh mượt (tôn trọng cài đặt tắt hiệu ứng).
   ========================================================================== */

window.HANYU_FX = (function () {
  const PALETTE = ["#C83E37", "#2B4677", "#1E8E5A", "#D97706", "#4F46E5", "#F59E0B", "#EC4899", "#0EA5E9"];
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
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.g;
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.rot += p.vrot;
      p.tilt += p.vtilt;

      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      if (alpha <= 0.01 || p.y > h + 40) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);

      if (p.shape === "ribbon") {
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

  function demo(anchorEl) {
    if (!isEnabled()) {
      if (window.HANYU_UI) window.HANYU_UI.toast("Bạn đang tắt chế độ hiệu ứng. Hãy bật lại để xem thử!", "info");
      return;
    }
    if (window.HANYU_SPEECH) window.HANYU_SPEECH.playSfx("levelup");
    confetti("mega");
    floatXp(20, anchorEl, "+20 XP · 太棒了!");
    showCombo(5);
  }

  return {
    isEnabled,
    applySetting,
    burst,
    confetti,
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

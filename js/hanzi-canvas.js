/* ==========================================================================
   Hán Ngữ Studio — Bảng Vẽ Tập Viết Chữ Hán (米字格 Mizige Brush Canvas)
   Hỗ trợ chuột, cảm ứng, bút stylus, mô phỏng nét bút lông/bút máy thanh đậm,
   bóng chữ mẫu mờ, hoàn tác, phát lại từng nét, và xuất PNG cho AI chấm nét.
   ========================================================================== */

window.HanziCanvas = class HanziCanvas {
  constructor(canvasEl, opts = {}) {
    this.canvas = canvasEl;
    this.ctx = canvasEl.getContext("2d");
    this.onStrokeChange = opts.onStrokeChange || (() => {});

    this.size = 320;
    this.dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));

    this.targetChar = "永";
    this.gridStyle = "mizige"; // mizige | tianzige | none
    this.showGhost = true;
    this.ghostOpacity = 0.22;
    this.inkColor = "#1C1917";
    this.brushWidth = 11;

    this.strokes = [];
    this.currentStroke = null;
    this.isDrawing = false;
    this.isReplaying = false;

    this.setupResolution();
    this.bindEvents();
    this.render();
  }

  setupResolution() {
    const rect = this.canvas.getBoundingClientRect();
    const cssSize = rect.width > 120 ? Math.round(rect.width) : 320;
    this.size = cssSize;
    this.canvas.width = cssSize * this.dpr;
    this.canvas.height = cssSize * this.dpr;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  setTarget(char) {
    this.targetChar = char || "中";
    this.clear();
  }

  setOptions(opts) {
    if (opts.gridStyle !== undefined) this.gridStyle = opts.gridStyle;
    if (opts.showGhost !== undefined) this.showGhost = opts.showGhost;
    if (opts.ghostOpacity !== undefined) this.ghostOpacity = opts.ghostOpacity;
    if (opts.inkColor !== undefined) this.inkColor = opts.inkColor;
    if (opts.brushWidth !== undefined) this.brushWidth = Number(opts.brushWidth) || 11;
    this.render();
  }

  getPoint(e) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * this.size,
      y: ((e.clientY - rect.top) / rect.height) * this.size,
      t: performance.now(),
      p: e.pressure && e.pressure > 0 ? e.pressure : 0.5
    };
  }

  bindEvents() {
    this.canvas.style.touchAction = "none";

    this.canvas.addEventListener("pointerdown", (e) => {
      if (this.isReplaying) return;
      e.preventDefault();
      this.canvas.setPointerCapture(e.pointerId);
      this.isDrawing = true;
      const pt = this.getPoint(e);
      this.currentStroke = { color: this.inkColor, baseWidth: this.brushWidth, points: [pt] };
      this.strokes.push(this.currentStroke);
      this.render();
      this.onStrokeChange(this.strokes.length);
    });

    this.canvas.addEventListener("pointermove", (e) => {
      if (!this.isDrawing || !this.currentStroke) return;
      e.preventDefault();
      const pt = this.getPoint(e);
      const pts = this.currentStroke.points;
      const prev = pts[pts.length - 1];
      const dist = Math.hypot(pt.x - prev.x, pt.y - prev.y);
      if (dist >= 1.5) {
        pts.push(pt);
        this.render();
      }
    });

    const endStroke = () => {
      if (!this.isDrawing) return;
      this.isDrawing = false;
      this.currentStroke = null;
      this.render();
    };

    this.canvas.addEventListener("pointerup", endStroke);
    this.canvas.addEventListener("pointercancel", endStroke);
  }

  undo() {
    if (this.isReplaying || !this.strokes.length) return;
    this.strokes.pop();
    this.render();
    this.onStrokeChange(this.strokes.length);
  }

  clear() {
    this.isReplaying = false;
    this.strokes = [];
    this.currentStroke = null;
    this.render();
    this.onStrokeChange(0);
  }

  drawGrid(ctx, s) {
    // Nền giấy tuyên chỉ ấm nhẹ
    ctx.fillStyle = "#FFFDF9";
    ctx.fillRect(0, 0, s, s);

    if (this.gridStyle === "none") {
      ctx.strokeStyle = "#E5DDD0";
      ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, s - 2, s - 2);
      return;
    }

    // Khung đỏ chu sa truyền thống
    ctx.save();
    ctx.strokeStyle = "rgba(200, 62, 43, 0.45)";
    ctx.lineWidth = 2;
    ctx.strokeRect(2, 2, s - 4, s - 4);

    // Đường trục nét đứt giữa (Tianzige)
    ctx.strokeStyle = "rgba(200, 62, 43, 0.28)";
    ctx.lineWidth = 1.1;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(s / 2, 2);
    ctx.lineTo(s / 2, s - 2);
    ctx.moveTo(2, s / 2);
    ctx.lineTo(s - 2, s / 2);
    ctx.stroke();

    // Đường chéo (Mizige - 米字格)
    if (this.gridStyle === "mizige") {
      ctx.strokeStyle = "rgba(200, 62, 43, 0.18)";
      ctx.beginPath();
      ctx.moveTo(2, 2);
      ctx.lineTo(s - 2, s - 2);
      ctx.moveTo(s - 2, 2);
      ctx.lineTo(2, s - 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawGhostChar(ctx, s) {
    if (!this.showGhost || !this.targetChar) return;
    ctx.save();
    ctx.fillStyle = `rgba(110, 96, 84, ${this.ghostOpacity})`;
    const fontSize = Math.round(s * 0.74);
    ctx.font = `400 ${fontSize}px "LXGW WenKai Screen", "KaiTi", "Kaiti SC", "STKaiti", "Noto Sans SC", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(this.targetChar, s / 2, s / 2 + s * 0.03);
    ctx.restore();
  }

  drawSingleStroke(ctx, stroke, maxPoints) {
    const pts = maxPoints !== undefined ? stroke.points.slice(0, maxPoints) : stroke.points;
    if (!pts.length) return;
    ctx.save();
    ctx.fillStyle = stroke.color || this.inkColor;
    ctx.strokeStyle = stroke.color || this.inkColor;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const bw = stroke.baseWidth || this.brushWidth;
    if (pts.length === 1) {
      ctx.beginPath();
      ctx.arc(pts[0].x, pts[0].y, bw * 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    for (let i = 1; i < pts.length; i++) {
      const p0 = pts[i - 1];
      const p1 = pts[i];
      const dt = Math.max(1, p1.t - p0.t);
      const dist = Math.hypot(p1.x - p0.x, p1.y - p0.y);
      const velocity = dist / dt; // px/ms
      // Bút đi nhanh thì nét mảnh lại một chút, đầu & cuối nét đậm tự nhiên
      const speedFactor = Math.max(0.58, Math.min(1.18, 1.15 - velocity * 0.28));
      const endTaper = i < 3 ? 0.92 : i > pts.length - 4 ? 0.78 : 1.0;
      ctx.lineWidth = bw * speedFactor * endTaper;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  render(limitStrokeIdx, limitPointIdx) {
    const ctx = this.ctx;
    const s = this.size;
    ctx.clearRect(0, 0, s, s);
    this.drawGrid(ctx, s);
    this.drawGhostChar(ctx, s);

    const maxS = limitStrokeIdx !== undefined ? limitStrokeIdx : this.strokes.length - 1;
    for (let i = 0; i <= maxS && i < this.strokes.length; i++) {
      const maxP = i === limitStrokeIdx ? limitPointIdx : undefined;
      this.drawSingleStroke(ctx, this.strokes[i], maxP);
    }
  }

  replay() {
    if (!this.strokes.length || this.isReplaying) return;
    this.isReplaying = true;
    let sIdx = 0;
    let pIdx = 1;

    const tick = () => {
      if (!this.isReplaying) return;
      if (sIdx >= this.strokes.length) {
        this.isReplaying = false;
        this.render();
        return;
      }
      this.render(sIdx, pIdx);
      pIdx += 2;
      if (pIdx > this.strokes[sIdx].points.length) {
        sIdx += 1;
        pIdx = 1;
        setTimeout(() => requestAnimationFrame(tick), 220);
      } else {
        requestAnimationFrame(tick);
      }
    };
    requestAnimationFrame(tick);
  }

  exportInkPngBase64() {
    // Xuất ảnh sạch trên nền trắng có lưới mờ nhẹ (KHÔNG in chữ bóng mẫu để AI chấm đúng nét người viết!)
    const off = document.createElement("canvas");
    off.width = 360;
    off.height = 360;
    const octx = off.getContext("2d");
    octx.fillStyle = "#FFFFFF";
    octx.fillRect(0, 0, 360, 360);

    // Lưới nhạt để AI đánh giá bố cục ô vuông
    octx.strokeStyle = "#EEEEEE";
    octx.lineWidth = 1;
    octx.strokeRect(4, 4, 352, 352);
    octx.beginPath();
    octx.moveTo(180, 4);
    octx.lineTo(180, 356);
    octx.moveTo(4, 180);
    octx.lineTo(356, 180);
    octx.stroke();

    const scale = 360 / this.size;
    octx.save();
    octx.scale(scale, scale);
    this.strokes.forEach((st) => this.drawSingleStroke(octx, st));
    octx.restore();

    const dataUrl = off.toDataURL("image/png");
    return dataUrl.split(",")[1];
  }

  getStrokeCount() {
    return this.strokes.length;
  }
};

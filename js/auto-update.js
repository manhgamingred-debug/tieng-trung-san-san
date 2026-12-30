/* ==========================================================================
   Tiếng Trung San San — Hệ thống Tự động Cập nhật (Auto-Update Client)
   Tự kiểm tra version.json (no-store) khi mở web, khi quay lại tab điện thoại,
   và định kỳ mỗi 5 phút; tự xóa cache cũ & nạp bản mới mà không mất tiến độ.
   ========================================================================== */

window.HANYU_UPDATER = (function () {
  const CURRENT_VERSION = window.HANYU_APP_VERSION || "2026.12.31.0045";
  const RELOAD_GUARD_KEY = "hanyu_auto_updated_to";
  const CHECK_THROTTLE_MS = 45 * 1000;
  const PERIODIC_MS = 5 * 60 * 1000;

  let lastCheckAt = 0;
  let lastRemote = null;
  let countdownTimer = null;
  let dismissedVersion = null;
  let initialized = false;

  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function cleanUrlQueryParam() {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("_u")) {
        url.searchParams.delete("_u");
        const clean = url.pathname + (url.searchParams.toString() ? "?" + url.searchParams.toString() : "") + url.hash;
        window.history.replaceState({}, "", clean);
      }
    } catch (_) {}
  }

  function isAutoEnabled() {
    try {
      const s = window.HANYU_STORE && window.HANYU_STORE.getState().settings;
      return !s || s.autoUpdate !== false;
    } catch (_) {
      return true;
    }
  }

  function isUserBusy() {
    const active = document.activeElement;
    if (active && ["INPUT", "TEXTAREA", "SELECT"].includes(active.tagName)) return true;
    if (document.querySelector(".question-card")) return true;
    return false;
  }

  function stopCountdown() {
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }
  }

  function hideBanner() {
    stopCountdown();
    const el = document.getElementById("updateBanner");
    if (el) el.style.display = "none";
  }

  async function applyUpdate(targetVersion) {
    stopCountdown();
    try {
      if (window.HANYU_STORE && window.HANYU_STORE.save) {
        window.HANYU_STORE.save();
      }
    } catch (_) {}

    try {
      sessionStorage.setItem(RELOAD_GUARD_KEY, String(targetVersion || Date.now()));
    } catch (_) {}

    try {
      if ("caches" in window && window.caches && window.caches.keys) {
        const keys = await window.caches.keys();
        await Promise.all(keys.map((k) => window.caches.delete(k)));
      }
    } catch (_) {}

    try {
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
    } catch (_) {}

    const url = new URL(window.location.href);
    url.searchParams.set("_u", String(targetVersion || Date.now()));
    window.location.replace(url.toString());
  }

  function showUpdateBanner(remote, autoReload) {
    const banner = document.getElementById("updateBanner");
    if (!banner) return;
    stopCountdown();

    const ver = remote.version || "mới";
    const notes = remote.notes ? ` — ${remote.notes}` : "";
    let seconds = 4;

    const renderBanner = () => {
      const ico = window.HANYU_ICONS ? window.HANYU_ICONS.icon("refresh", 15) : "";
      const countdownText = autoReload
        ? `Đang tự động cập nhật sau <strong>${seconds}s</strong> (giữ nguyên tiến độ)`
        : `Đã có phiên bản mới <strong>v${esc(ver)}</strong>${esc(notes)}`;

      banner.style.display = "flex";
      banner.innerHTML = `
        <div class="update-banner-text">
          <span class="update-banner-ico">${ico}</span>
          <span>${autoReload ? `<strong>Bản mới v${esc(ver)}</strong>: ` : ""}${countdownText}</span>
        </div>
        <div class="update-banner-actions">
          <button type="button" class="btn btn-primary btn-sm" id="btnApplyUpdateNow">Cập nhật ngay</button>
          <button type="button" class="btn btn-soft btn-sm" id="btnDismissUpdate">${autoReload ? "Để sau" : "Đóng"}</button>
        </div>
      `;

      const applyBtn = banner.querySelector("#btnApplyUpdateNow");
      if (applyBtn) applyBtn.addEventListener("click", () => applyUpdate(ver));
      const dismissBtn = banner.querySelector("#btnDismissUpdate");
      if (dismissBtn) {
        dismissBtn.addEventListener("click", () => {
          dismissedVersion = ver;
          hideBanner();
        });
      }
    };

    renderBanner();

    if (autoReload) {
      countdownTimer = setInterval(() => {
        seconds -= 1;
        if (seconds <= 0) {
          applyUpdate(ver);
        } else {
          renderBanner();
        }
      }, 1000);
    }
  }

  function updateVersionLabels() {
    const pillText = document.getElementById("versionStatusText");
    if (pillText) {
      pillText.textContent = `v${CURRENT_VERSION} · ${isAutoEnabled() ? "Tự động cập nhật" : "Cập nhật thủ công"}`;
    }
    const modalVer = document.getElementById("settingsVersionLabel");
    if (modalVer) {
      const notes = lastRemote && lastRemote.notes ? ` — ${lastRemote.notes}` : "";
      modalVer.textContent = `Phiên bản hiện tại: v${CURRENT_VERSION}${notes}`;
    }
  }

  async function checkNow(opts = {}) {
    const manual = !!opts.manual;
    const now = Date.now();
    if (!manual && now - lastCheckAt < CHECK_THROTTLE_MS) return null;
    lastCheckAt = now;

    if (window.location.protocol === "file:") {
      if (manual && window.HANYU_UI) {
        window.HANYU_UI.toast(`Đang mở tệp nội bộ (v${CURRENT_VERSION}).`, "info");
      }
      return null;
    }

    try {
      const res = await fetch(`./version.json?_t=${now}`, {
        cache: "no-store",
        headers: { "Cache-Control": "no-cache" }
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const remote = await res.json();
      lastRemote = remote;
      updateVersionLabels();

      if (remote && remote.version && String(remote.version) !== String(CURRENT_VERSION)) {
        if (!manual && dismissedVersion === remote.version) return remote;
        let alreadyReloadedTo = "";
        try {
          alreadyReloadedTo = sessionStorage.getItem(RELOAD_GUARD_KEY) || "";
        } catch (_) {}

        const canAutoReload =
          !manual &&
          isAutoEnabled() &&
          !isUserBusy() &&
          alreadyReloadedTo !== String(remote.version);

        showUpdateBanner(remote, canAutoReload);
        if (manual && window.HANYU_UI) {
          window.HANYU_UI.toast(`Đã tìm thấy bản mới v${remote.version}! Bấm “Cập nhật ngay” để nạp.`, "ok");
        }
        return remote;
      }

      if (manual && window.HANYU_UI) {
        window.HANYU_UI.toast(`Bạn đang dùng phiên bản mới nhất (v${CURRENT_VERSION})!`, "ok");
      }
      return remote;
    } catch (_) {
      if (manual && window.HANYU_UI) {
        window.HANYU_UI.toast("Chưa thể kiểm tra máy chủ (có thể đang mất mạng).", "warn");
      }
      return null;
    }
  }

  function start() {
    if (initialized) return;
    initialized = true;
    cleanUrlQueryParam();
    updateVersionLabels();

    setTimeout(() => checkNow({ manual: false }), 2500);

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") {
        checkNow({ manual: false });
      }
    });

    window.addEventListener("online", () => {
      checkNow({ manual: false });
    });

    setInterval(() => {
      if (document.visibilityState === "visible") {
        checkNow({ manual: false });
      }
    }, PERIODIC_MS);
  }

  return {
    getCurrentVersion: () => CURRENT_VERSION,
    getLastRemote: () => lastRemote,
    updateVersionLabels,
    checkNow,
    applyUpdate,
    start
  };
})();

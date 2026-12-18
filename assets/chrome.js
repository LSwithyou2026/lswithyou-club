/* ==========================================================================
   club.liangshuang.me Chrome — 4-Item Liquid Glass Nav + Member 001 Analytics
   ========================================================================== */
(function () {
  const THEME_KEY = "ls-club-v5-theme";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch {}
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    btn.setAttribute("aria-label", theme === "dark" ? "切换到浅色模式" : "切换到深色模式");
    btn.innerHTML =
      theme === "dark"
        ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
        : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }

  let savedTheme = null;
  try { savedTheme = localStorage.getItem(THEME_KEY); } catch {}
  applyTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light");

  window.showToast = function (msg) {
    let el = document.getElementById("club-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "club-toast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__clubToast);
    window.__clubToast = setTimeout(() => el.classList.remove("show"), 2400);
  };

  window.copyText = function (text, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => window.showToast(msg || "已复制"),
        () => fallbackCopy(text, msg)
      );
    } else {
      fallbackCopy(text, msg);
    }
  };

  function fallbackCopy(text, msg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); window.showToast(msg || "已复制"); } catch {}
    document.body.removeChild(ta);
  }

  /* Member 001 Behavior & Dwell-Time Hook (Ready for Umami / PostHog / Cloudflare Worker) */
  const pageEnterTs = Date.now();
  window.trackMemberEvent = function (eventName, extra) {
    const memberId = sessionStorage.getItem("ls-club-member-id") || "guest";
    const payload = Object.assign(
      { memberId, event: eventName, path: location.pathname, ts: new Date().toISOString() },
      extra || {}
    );
    try {
      const log = JSON.parse(localStorage.getItem("ls-club-telemetry-preview") || "[]");
      log.push(payload);
      localStorage.setItem("ls-club-telemetry-preview", JSON.stringify(log.slice(-60)));
    } catch {}
    if (window.umami && typeof window.umami.track === "function") {
      window.umami.track(eventName, payload);
    }
    if (window.posthog && typeof window.posthog.capture === "function") {
      window.posthog.capture(eventName, payload);
    }
  };

  window.addEventListener("pagehide", () => {
    const dwellSec = Math.round((Date.now() - pageEnterTs) / 1000);
    window.trackMemberEvent("page_leave", { dwellSec });
  });

  window.mountClubChrome = function (activeKey, rootPrefix) {
    const p = rootPrefix || "./";
    const items = [
      { key: "home", label: "首页", href: p },
      { key: "join", label: "加入", href: p + "join/" },
      { key: "member", label: "成员区", href: p + "member/" },
    ];

    const headerEl = document.getElementById("siteHeader");
    if (headerEl) {
      headerEl.innerHTML = `
      <header class="nav-wrap" role="banner">
        <nav class="nav-pill" aria-label="Club Navigation">
          <a class="mobile-brand" href="${p}">LSwithyou Club</a>
          <div class="nav-links" id="nav-links">
            <span class="nav-droplet" id="nav-droplet" aria-hidden="true"></span>
            ${items.map((it) => `<a class="nav-link${activeKey === it.key ? " is-active" : ""}" href="${it.href}">${it.label}</a>`).join("")}
            <a class="nav-link" href="https://liangshuang.me/" target="_blank" rel="noopener">主站 ↗</a>
          </div>
          <div class="nav-actions">
            <button class="icon-btn" id="theme-toggle" type="button" aria-label="切换明暗模式"></button>
            <button class="mobile-toggle" id="mobile-toggle" type="button" aria-label="打开菜单">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 8h16M4 16h16"/></svg>
            </button>
          </div>
        </nav>
      </header>

      <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
        <div class="mobile-drawer-card">
          <div class="mobile-nav-list">
            ${items.map((it) => `<a class="mobile-nav-link${activeKey === it.key ? " is-active" : ""}" href="${it.href}">${it.label}<span>→</span></a>`).join("")}
            <a class="mobile-nav-link" href="https://liangshuang.me/" target="_blank" rel="noopener">主站<span>↗</span></a>
          </div>
        </div>
      </div>`;
    }

    const footerEl = document.getElementById("siteFooter");
    if (footerEl) {
      footerEl.innerHTML = `
      <footer class="finale-footer" role="contentinfo">
        <div class="container">
          <div class="finale-wordmark" aria-label="LSWITHYOU CLUB">LSWITHYOU CLUB</div>
          <div class="footer-bar">
            <div class="footer-links">
              <a href="${p}">首页</a>
              <a href="${p}join/">加入</a>
              <a href="${p}member/">成员区</a>
              <a href="https://liangshuang.me/" target="_blank" rel="noopener">liangshuang.me ↗</a>
            </div>
            <div>在这里，我们和你一起成长</div>
          </div>
        </div>
      </footer>

      <div class="modal-backdrop" id="ticket-modal-backdrop" aria-hidden="true" role="dialog" aria-modal="true">
        <div class="ticket-modal">
          <button class="modal-close-x" id="ticket-modal-close" type="button" aria-label="关闭">×</button>
          <div class="ticket-paper" id="ticket-paper">
            <div class="ticket-left">
              <div>
                <div class="ticket-mode-switch" role="tablist" aria-label="确认参与方式">
                  <button class="ticket-mode-btn is-active" id="tk-mode-club" type="button" data-tkmode="club">进阶群 · 长期同频</button>
                  <button class="ticket-mode-btn" id="tk-mode-1v1" type="button" data-tkmode="1v1">1v1 · 单次咨询</button>
                </div>
                <h3 class="display-md" id="tk-title" style="margin-bottom:10px;">撕开票根，进来聊聊</h3>
                <p id="tk-desc" style="margin:0;font-size:14.5px;line-height:1.75;color:var(--muted);">
                  不用端着写长简历。确认好方向后撕开票根，加微信只用发一句「你现在的年级/阶段 + 最近想聊的一个小问题」就行。
                </p>
              </div>
              <div class="ticket-unlocked" id="tk-unlocked">
                <div style="font-size:13.5px;color:var(--muted);">微信：<strong style="color:var(--fg);font-family:var(--font-mono);">LSwithyou2026</strong>（备注 <strong id="tk-note-word" style="color:var(--fg);">club</strong>）</div>
                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                  <button class="btn btn-primary" id="tk-copy-wx" type="button" style="height:38px;padding:0 16px;font-size:13.5px;">复制微信号</button>
                  <button class="btn btn-ghost" id="tk-copy-tpl" type="button" style="height:38px;padding:0 16px;font-size:13.5px;">复制一句开场白</button>
                </div>
              </div>
            </div>
            <button class="ticket-seam" id="tk-seam" type="button" aria-label="点击撕开">
              <span class="seam-btn" aria-hidden="true">✂</span>
            </button>
            <div class="ticket-right">
              <div>
                <div class="mono" style="font-size:12px;color:var(--muted);">LSWITHYOU</div>
                <div class="num" id="tk-price" style="font-size:26px;font-weight:700;letter-spacing:-0.03em;margin-top:8px;">¥199</div>
                <div id="tk-price-sub" style="font-size:12.5px;color:var(--muted);margin-top:2px;">一次性长期入场</div>
              </div>
              <button class="btn btn-ghost" id="tk-tear-btn" type="button" style="width:100%;height:38px;font-size:13px;">点击撕开 ✂</button>
            </div>
          </div>
        </div>
      </div>`;
    }

    applyTheme(document.documentElement.getAttribute("data-theme") || "light");
    const tBtn = document.getElementById("theme-toggle");
    if (tBtn) {
      tBtn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme") || "light";
        applyTheme(cur === "dark" ? "light" : "dark");
      });
    }

    const mToggle = document.getElementById("mobile-toggle");
    const mDrawer = document.getElementById("mobile-drawer");
    if (mToggle && mDrawer) {
      mToggle.addEventListener("click", () => mDrawer.classList.toggle("is-open"));
      mDrawer.addEventListener("click", (e) => { if (e.target === mDrawer) mDrawer.classList.remove("is-open"); });
    }

    // Gliding spring droplet in Navbar
    const navWrap = document.getElementById("nav-links");
    const droplet = document.getElementById("nav-droplet");
    const navLinks = navWrap ? Array.from(navWrap.querySelectorAll(".nav-link")) : [];
    if (navWrap && droplet && navLinks.length) {
      let s = { x: 0, w: 56, vx: 0, vw: 0, tx: 0, tw: 56, init: false, running: false };
      const getActive = () => navLinks.find((l) => l.classList.contains("is-active")) || navLinks[0];
      function setTarget(el, immediate) {
        const wr = navWrap.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        if (!r.width) return;
        s.tx = r.left - wr.left;
        s.tw = r.width;
        if (!s.init || immediate) {
          s.x = s.tx; s.w = s.tw; s.vx = 0; s.vw = 0; s.init = true;
          droplet.style.opacity = "1";
          droplet.style.width = `${s.w}px`;
          droplet.style.transform = `translate3d(${s.x}px, -50%, 0)`;
          return;
        }
        if (!s.running) { s.running = true; requestAnimationFrame(step); }
      }
      function step() {
        s.vx = (s.vx + (s.tx - s.x) * 0.22) * 0.68;
        s.vw = (s.vw + (s.tw - s.w) * 0.22) * 0.68;
        s.x += s.vx; s.w += s.vw;
        droplet.style.width = `${Math.max(24, s.w)}px`;
        droplet.style.transform = `translate3d(${s.x}px, -50%, 0)`;
        if (Math.abs(s.tx - s.x) > 0.2 || Math.abs(s.vx) > 0.1 || Math.abs(s.tw - s.w) > 0.2) {
          requestAnimationFrame(step);
        } else {
          s.x = s.tx; s.w = s.tw; s.running = false;
          droplet.style.width = `${s.w}px`;
          droplet.style.transform = `translate3d(${s.x}px, -50%, 0)`;
        }
      }
      navLinks.forEach((l) => l.addEventListener("pointerenter", () => setTarget(l, false)));
      navWrap.addEventListener("pointerleave", () => setTarget(getActive(), false));
      setTarget(getActive(), true);
      window.addEventListener("resize", () => setTarget(getActive(), true));
    }

    // Tear-off Ticket Modal
    const backdrop = document.getElementById("ticket-modal-backdrop");
    const paper = document.getElementById("ticket-paper");
    const closeBtn = document.getElementById("ticket-modal-close");
    const seam = document.getElementById("tk-seam");
    const tearBtn = document.getElementById("tk-tear-btn");
    const copyWx = document.getElementById("tk-copy-wx");
    const copyTpl = document.getElementById("tk-copy-tpl");

    let mode = "club";
    const modeBtns = Array.from(document.querySelectorAll("[data-tkmode]"));

    function syncTicketMode(nextMode) {
      mode = nextMode === "1v1" ? "1v1" : "club";
      const is1v1 = mode === "1v1";
      modeBtns.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-tkmode") === mode));
      document.getElementById("tk-title").textContent = is1v1 ? "1v1 深度咨询登记" : "撕开票根，进来聊聊";
      document.getElementById("tk-desc").textContent = is1v1
        ? "适合眼下有具体卡点需要一对一拆解的朋友。确认后撕开票根，加微信备注「1v1」发一句阶段与卡点即可排期。"
        : "不用端着写长简历。确认进进阶群后撕开票根，加微信只用发一句「年级/阶段 + 最近想聊的一个小问题」就行。";
      document.getElementById("tk-price").textContent = "¥199";
      document.getElementById("tk-price-sub").textContent = is1v1 ? "单次内测价 · 先登记优先" : "一次性长期入场";
      document.getElementById("tk-note-word").textContent = is1v1 ? "1v1" : "club";
    }

    modeBtns.forEach((b) => {
      b.addEventListener("click", () => syncTicketMode(b.getAttribute("data-tkmode")));
    });

    window.openClubTicket = function (nextMode) {
      if (!backdrop || !paper) return;
      paper.classList.remove("is-torn");
      if (tearBtn) tearBtn.textContent = "点击撕开 ✂";
      syncTicketMode(nextMode || "club");
      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
    };

    function closeTicket() {
      if (!backdrop) return;
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
    }

    function tearIt() {
      if (!paper || paper.classList.contains("is-torn")) return;
      paper.classList.add("is-torn");
      if (tearBtn) tearBtn.textContent = "已撕开 ✓";
      window.showToast("票根已撕开");
    }
    if (seam) seam.addEventListener("click", tearIt);
    if (tearBtn) tearBtn.addEventListener("click", tearIt);
    if (closeBtn) closeBtn.addEventListener("click", closeTicket);
    if (backdrop) backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeTicket(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeTicket(); });

    if (copyWx) {
      copyWx.addEventListener("click", () => {
        const tag = mode === "1v1" ? "1v1" : "club";
        window.copyText("LSwithyou2026", `已复制 LSwithyou2026（备注「${tag}」）`);
      });
    }
    if (copyTpl) {
      copyTpl.addEventListener("click", () => {
        const tpl = mode === "1v1"
          ? "爽爽你好，备注 1v1，我现在处于【年级/阶段】，最近卡住的一个具体问题是：【写一句】"
          : "爽爽你好，备注 club，我现在处于【年级/阶段】，最近最想聊的一个话题是：【写一句】";
        window.copyText(tpl, "已复制开场白");
      });
    }

    window.trackMemberEvent("page_view", { page: activeKey });
  };
})();

/* ==========================================================================
   LSwithyou Club v3 Engine — 1:1 Twin Motion & Optical Liquid Glass of 4322
   - Procedural SVG Convex-Bevel Refraction Filter (Chromium)
   - Cursor Fresnel Specular Sheen + Spring-Physics Nav Droplet
   - Scroll-Parting Word Cloud, Card Spotlights, Scroll-Assembling Finale Wordmark
   - Blur-to-Sharp .emerge Reveal + Default Velvety Dark Mode (#181818)
   ========================================================================== */

(function () {
  const THEME_KEY = "lswithyou-club-theme-v3";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
      btn.setAttribute("aria-label", theme === "dark" ? "切换至浅色模式" : "切换至深色模式");
      btn.setAttribute("title", theme === "dark" ? "切换至浅色模式" : "切换至深色模式");
      btn.innerHTML =
        theme === "dark"
          ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>`
          : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (e) {}
    applyTheme(saved || "dark");
  }

  window.toggleShuangTheme = function () {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    const next = cur === "dark" ? "light" : "dark";
    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
      btn.classList.add("rotated");
      setTimeout(() => btn.classList.remove("rotated"), 320);
    }
    applyTheme(next);
  };

  window.showToast = function (msg) {
    let el = document.getElementById("globalToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "globalToast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  };

  window.copyText = function (text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => window.showToast(successMsg || "已复制到剪贴板"),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  };

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      window.showToast(successMsg || "已复制到剪贴板");
    } catch (e) {
      window.showToast("请手动复制：" + text);
    }
    document.body.removeChild(ta);
  }

  /* Procedural SVG Convex-Bevel Displacement Filter for Chromium Optical Liquid Glass */
  function initSvgLiquidLens() {
    const isChromium = /Chrome|Edg|Chromium/.test(navigator.userAgent) && !/Firefox/.test(navigator.userAgent);
    if (!isChromium || document.getElementById("liquid-glass-filter")) return;
    try {
      const w = 256;
      const h = 64;
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const img = ctx.createImageData(w, h);
      const data = img.data;
      const r = h / 2;
      const bevel = 14;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const cx = Math.max(r, Math.min(w - r, x));
          const dx = x - cx;
          const dy = y - r;
          const dist = Math.hypot(dx, dy);
          const edgeDist = Math.max(0, r - dist);
          let gx = 0;
          let gy = 0;
          if (edgeDist < bevel && dist > 0.001) {
            const k = Math.pow(1 - edgeDist / bevel, 1.85);
            gx = (dx / dist) * k;
            gy = (dy / dist) * k;
          }
          const idx = (y * w + x) * 4;
          data[idx] = Math.round(128 + gx * 120);
          data[idx + 1] = Math.round(128 + gy * 120);
          data[idx + 2] = 128;
          data[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      const url = canvas.toDataURL("image/png");

      const svgNS = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("aria-hidden", "true");
      svg.style.cssText = "position:absolute;width:0;height:0;pointer-events:none;";
      svg.innerHTML = `
        <defs>
          <filter id="liquid-glass-filter" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
            <feImage id="lg-displacement-img" href="${url}" result="disp" preserveAspectRatio="none" />
            <feDisplacementMap in="SourceGraphic" in2="disp" scale="11" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      `;
      document.body.appendChild(svg);
      document.documentElement.classList.add("has-svg-lens");
    } catch (e) {}
  }

  /* Spring-Physics Gliding Liquid Droplet + Fresnel Pointer Sheen */
  function initLiquidNavbar() {
    const pill = document.getElementById("navPill");
    const track = document.getElementById("navTrack");
    const droplet = document.getElementById("navDroplet");
    if (!pill) return;

    pill.addEventListener("pointermove", (e) => {
      const rect = pill.getBoundingClientRect();
      pill.style.setProperty("--lg-x", `${e.clientX - rect.left}px`);
      pill.style.setProperty("--lg-y", `${e.clientY - rect.top}px`);
    });

    const onScroll = () => {
      pill.classList.toggle("is-scrolled", window.scrollY > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (!track || !droplet) return;
    const items = Array.from(track.querySelectorAll(".nav-item"));
    const activeEl = track.querySelector(".nav-item.is-active") || items[0];
    if (!activeEl) return;

    let targetX = activeEl.offsetLeft;
    let targetW = activeEl.offsetWidth;
    let curX = targetX;
    let curW = targetW;
    let velX = 0;
    let velW = 0;
    let rafId = null;

    function tick() {
      const stiffness = 0.22;
      const damping = 0.68;
      velX = (velX + (targetX - curX) * stiffness) * damping;
      velW = (velW + (targetW - curW) * stiffness) * damping;
      curX += velX;
      curW += velW;

      const speed = Math.min(Math.abs(velX), 26);
      const stretchX = 1 + speed * 0.008;
      const squashY = 1 - speed * 0.004;

      droplet.style.width = `${Math.max(24, curW)}px`;
      droplet.style.transform = `translate3d(${curX}px, 0, 0) scale(${stretchX.toFixed(3)}, ${squashY.toFixed(3)})`;

      if (Math.abs(targetX - curX) > 0.15 || Math.abs(velX) > 0.15 || Math.abs(targetW - curW) > 0.15) {
        rafId = requestAnimationFrame(tick);
      } else {
        droplet.style.width = `${targetW}px`;
        droplet.style.transform = `translate3d(${targetX}px, 0, 0) scale(1, 1)`;
        rafId = null;
      }
    }

    function moveTo(el, instant) {
      if (!el) return;
      targetX = el.offsetLeft;
      targetW = el.offsetWidth;
      if (instant) {
        curX = targetX;
        curW = targetW;
        velX = 0;
        velW = 0;
        droplet.style.width = `${curW}px`;
        droplet.style.transform = `translate3d(${curX}px, 0, 0)`;
        droplet.classList.add("is-ready");
        return;
      }
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    items.forEach((el) => {
      el.addEventListener("pointerenter", () => moveTo(el, false));
      el.addEventListener("focus", () => moveTo(el, false));
    });
    track.addEventListener("pointerleave", () => moveTo(activeEl, false));
    window.addEventListener("resize", () => moveTo(activeEl, true));
    requestAnimationFrame(() => moveTo(activeEl, true));
  }

  /* Blur-to-sharp .emerge Scroll Reveal */
  let emergeObserver = null;
  function revealInView() {
    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    document.querySelectorAll(".emerge:not(.is-visible)").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh + 60 && r.bottom > -40) el.classList.add("is-visible");
    });
  }

  window.refreshEmerge = function () {
    const els = document.querySelectorAll(".emerge:not(.is-visible)");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (!emergeObserver) {
      emergeObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              emergeObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.02, rootMargin: "40px 0px 40px 0px" }
      );
      window.addEventListener("scroll", revealInView, { passive: true });
      window.addEventListener("hashchange", () => setTimeout(revealInView, 80));
    }
    els.forEach((el) => emergeObserver.observe(el));
    revealInView();
  };

  /* Cursor Spotlight on Showcase Cards */
  window.initSpotlights = function () {
    document.querySelectorAll(".showcase-card").forEach((card) => {
      if (card.dataset.spotBound) return;
      card.dataset.spotBound = "1";
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  };

  /* Scroll-Parting Kinetic Word Cloud + Scroll-Assembling Giant Footer Wordmark */
  function initScrollMotion() {
    const wcSec = document.getElementById("wordcloud");
    const wcSides = wcSec ? Array.from(wcSec.querySelectorAll(".wc-side")) : [];
    const finale = document.getElementById("finaleFooter");
    const chars = finale ? Array.from(finale.querySelectorAll(".name-char:not(.is-space)")) : [];
    const btt = document.getElementById("backToTop");

    const charSeeds = chars.map((_, i) => ({
      dx: ((i % 2 === 0 ? -1 : 1) * (18 + ((i * 17) % 34))),
      dy: 22 + ((i * 23) % 38),
      rot: ((i % 2 === 0 ? -1 : 1) * (4 + ((i * 7) % 10))),
    }));

    function updateScroll() {
      const vh = window.innerHeight || 800;

      if (btt) btt.classList.toggle("show", window.scrollY > 360);

      if (wcSec && wcSides.length) {
        const rect = wcSec.getBoundingClientRect();
        const prog = Math.max(0, Math.min(1, (vh * 0.55 - rect.top) / (vh * 0.95)));
        wcSides.forEach((el) => {
          const dir = el.dataset.wcDir === "left" ? -1 : 1;
          const row = Number(el.dataset.wcRow || 0);
          const tx = dir * prog * 138 * (1 + row * 0.22);
          const op = 1 - prog * 0.68;
          el.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0)`;
          el.style.opacity = op.toFixed(3);
        });
      }

      if (finale && chars.length) {
        const rect = finale.getBoundingClientRect();
        const raw = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.62)));
        const eased = 1 - Math.pow(1 - raw, 3);
        const inv = 1 - eased;
        chars.forEach((ch, i) => {
          const s = charSeeds[i];
          ch.style.transform = `translate3d(${(s.dx * inv).toFixed(1)}px, ${(s.dy * inv).toFixed(1)}px, 0) rotate(${(s.rot * inv).toFixed(2)}deg)`;
          ch.style.opacity = (0.28 + eased * 0.72).toFixed(3);
        });
      }
    }

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    requestAnimationFrame(updateScroll);
  }

  /* Mount Header + Pure-Black Finale Footer */
  window.mountChrome = function (activePage, rootPrefix) {
    const p = rootPrefix || "./";
    const navItems = [
      { id: "home", short: "首页", label: "首页", sub: "深夜场域与入场券", href: `${p}` },
      { id: "roundtables", short: "圆桌", label: "深夜圆桌", sub: "多方交锋与时间轴", href: `${p}roundtables/` },
      { id: "notes", short: "手记", label: "爽爽手记", sub: "一手实战与复盘", href: `${p}notes/` },
      { id: "members", short: "成员", label: "花名册", sub: "脱敏样本与公约", href: `${p}members/` },
    ];

    const headerMount = document.getElementById("siteHeader");
    if (headerMount) {
      headerMount.innerHTML = `
        <div class="nav-wrap">
          <header class="nav-pill" id="navPill" role="banner">
            <div class="nav-glass-lens" aria-hidden="true"></div>
            <div class="nav-glass-sheen" aria-hidden="true"></div>

            <a class="nav-brand-mobile" href="${p}">LSwithyou</a>

            <nav class="nav-track" id="navTrack" aria-label="主导航">
              <div class="nav-droplet" id="navDroplet" aria-hidden="true"></div>
              ${navItems
                .map(
                  (item) =>
                    `<a class="nav-item ${item.id === activePage ? "is-active" : ""}" href="${item.href}">${item.short}</a>`
                )
                .join("")}
              <a class="nav-item" href="https://liangshuang.me/" target="_blank" rel="noopener noreferrer">Shuang ↗</a>
            </nav>

            <div class="nav-divider" aria-hidden="true"></div>

            <div class="nav-actions">
              <button id="themeToggleBtn" class="nav-icon-btn" type="button" onclick="window.toggleShuangTheme()" aria-label="切换主题"></button>
              <a class="nav-cta-mini" href="${p}#join">加入</a>
              <button class="nav-icon-btn mobile-menu-trigger" type="button" id="openSheetBtn" aria-label="打开导航">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="4" y1="8" x2="20" y2="8"/><line x1="4" y1="16" x2="20" y2="16"/></svg>
              </button>
            </div>
          </header>
        </div>

        <div class="glass-backdrop" id="sheetBackdrop"></div>
        <nav class="mobile-sheet" id="mobileSheet" aria-label="移动端导航">
          <ul class="mobile-nav-list">
            ${navItems
              .map(
                (item) => `
              <li>
                <a class="mobile-nav-link" href="${item.href}">
                  <span>${item.label}</span>
                  <span>${item.sub}</span>
                </a>
              </li>
            `
              )
              .join("")}
            <li>
              <a class="mobile-nav-link" href="https://liangshuang.me/" target="_blank" rel="noopener noreferrer">
                <span>个人官网 Shuang ↗</span>
                <span>liangshuang.me</span>
              </a>
            </li>
          </ul>
        </nav>
      `;

      const sheet = document.getElementById("mobileSheet");
      const backdrop = document.getElementById("sheetBackdrop");
      const openBtn = document.getElementById("openSheetBtn");
      const close = () => {
        sheet.classList.remove("open");
        backdrop.classList.remove("open");
      };
      if (openBtn) {
        openBtn.addEventListener("click", () => {
          const isOpen = sheet.classList.toggle("open");
          backdrop.classList.toggle("open", isOpen);
        });
      }
      backdrop.addEventListener("click", close);
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") close();
      });
    }

    const footerMount = document.getElementById("siteFooter");
    if (footerMount) {
      const word = "LSWITHYOU CLUB";
      const wordHtml = Array.from(word)
        .map((c) => (c === " " ? `<span class="name-char is-space"></span>` : `<span class="name-char">${c}</span>`))
        .join("");

      footerMount.innerHTML = `
        <footer class="finale-section" id="finaleFooter" role="contentinfo">
          <div class="container">
            <div class="name-assembly" aria-label="LSWITHYOU CLUB">${wordHtml}</div>

            <div class="finale-tier">
              <div class="finale-links">
                <a href="${p}">首页</a>
                <a href="${p}roundtables/">深夜圆桌</a>
                <a href="${p}notes/">爽爽手记</a>
                <a href="${p}members/">活人花名册</a>
                <a href="${p}#join">入场券</a>
              </div>
              <div class="social-circles">
                <button type="button" class="social-circle" title="复制微信号 LSwithyou2026" onclick="window.copyText('LSwithyou2026', '已复制微信号 LSwithyou2026 · 备注「club」即可')">微</button>
                <a class="social-circle" href="https://x.com/LiangShuang2026" target="_blank" rel="noopener noreferrer" title="X @LiangShuang2026">X</a>
                <a class="social-circle" href="https://liangshuang.me/" target="_blank" rel="noopener noreferrer" title="个人官网 liangshuang.me">主</a>
              </div>
            </div>

            <div class="finale-tier">
              <span>LSwithyou 进阶群 · 信息本身不值钱，值钱的是这里的人、信任和一起搞事的氛围。</span>
              <div class="finale-links mono" style="font-size:12px;">
                <span>v3.0</span>
                <a href="${p}sitemap.xml">sitemap.xml</a>
                <a href="${p}llms.txt">llms.txt</a>
                <a href="https://liangshuang.me/" target="_blank" rel="noopener noreferrer">Shuang ↗</a>
              </div>
            </div>

            <div class="finale-tier" style="font-size:12.5px;color:#6E6E73;">
              <span>免责声明：本站所有涉及理财、Web3、商业保险及健康饮食的内容均为主理人与成员的个人学习笔记与多方观点记录，不构成任何投资、医疗或买卖建议。</span>
              <span class="nowrap">© 2026 LSwithyou</span>
            </div>
          </div>
        </footer>

        <button type="button" class="back-to-top" id="backToTop" aria-label="返回顶部" onclick="window.scrollTo({ top: 0, behavior: 'smooth' })">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 15l-6-6-6 6"/></svg>
        </button>
      `;
    }

    initTheme();
    initSvgLiquidLens();
    initLiquidNavbar();
    initScrollMotion();
    window.initSpotlights();
    requestAnimationFrame(window.refreshEmerge);
    setTimeout(window.refreshEmerge, 140);
  };
})();

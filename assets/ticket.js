/* ==========================================================================
   Sleek Apple Wallet Membership Pass Component (#join)
   ========================================================================== */

(function () {
  window.mountTicket = function (mountId) {
    const mount = document.getElementById(mountId);
    if (!mount) return;

    mount.innerHTML = `
      <div class="pass-card emerge">
        <div class="pass-main">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:13px;color:var(--muted);">
              <span>LSwithyou 进阶群</span>
              <span class="nowrap">现约 38 位成员</span>
            </div>
            <h3 class="pass-title">深夜圆桌长期入场券</h3>
            <p class="pass-desc">
              199 元是一道轻门槛的活人筛选器。省掉在免费群里过滤广告和噪音的时间，直接坐上每周固定一晚的真问题圆桌。
            </p>
          </div>
          <div class="pass-specs">
            <div>
              <div class="pass-spec-label">夜话时段</div>
              <div class="pass-spec-val num nowrap">21:00 — 01:00</div>
            </div>
            <div>
              <div class="pass-spec-label">当前门票</div>
              <div class="pass-spec-val pass-price num nowrap">¥199</div>
            </div>
            <div>
              <div class="pass-spec-label">主理人</div>
              <div class="pass-spec-val nowrap">梁爽（爽爽）</div>
            </div>
          </div>
        </div>

        <div class="pass-stub">
          <div>
            <div style="font-size:12px;color:var(--muted);">主理人微信</div>
            <div class="pass-wx mono">LSwithyou2026</div>
            <p style="margin:0;font-size:13.5px;line-height:1.65;color:var(--muted);">
              加微信备注「club」，确认同频后转账 199 元即可入群。本站不设登录与在线收款。
            </p>
          </div>

          <div style="display:flex;flex-direction:column;gap:10px;">
            <button type="button" class="btn btn-accent" style="width:100%;" onclick="window.copyText('LSwithyou2026', '已复制微信号 LSwithyou2026 · 备注「club」即可')">
              复制微信号
            </button>
            <button type="button" class="btn btn-ghost" style="width:100%;" id="openJoinStepsBtn">
              查看入群步骤
            </button>
          </div>

          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 12px;font-size:11.5px;color:var(--muted);padding-top:14px;border-top:1px solid var(--line);">
            <span class="nowrap">club.liangshuang.me</span>
            <span class="nowrap">上海 · 线上</span>
          </div>
        </div>
      </div>

      <div class="nonpromise-strip emerge">
        <span>明确不承诺：</span>
        <span class="nowrap">— 不卖系统网课</span>
        <span class="nowrap">— 不装全能导师</span>
        <span class="nowrap">— 不发投资买卖信号</span>
        <span class="nowrap">— 不公开原始录音</span>
        <span class="nowrap">— 不靠倒计时逼单</span>
      </div>

      <div class="modal-overlay" id="joinStepsModal" role="dialog" aria-modal="true" aria-label="入群步骤说明">
        <div class="modal-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;">
            <span style="font-size:16px;font-weight:600;">加入 LSwithyou 进阶群</span>
            <button type="button" id="closeJoinStepsBtn" class="nav-icon-btn" style="width:auto;padding:0 10px;font-size:13px;">关闭</button>
          </div>
          <ol style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:12px;font-size:14.5px;line-height:1.7;color:var(--muted-strong);">
            <li>复制主理人微信号 <strong style="color:var(--fg);">LSwithyou2026</strong>，在微信中添加好友并备注「<strong>club</strong>」。</li>
            <li>简短聊一句你目前的阶段或想交流的话题，确认同频后转账 <strong>199 元</strong> 即可进群。</li>
            <li>进群后修改群昵称为「昵称 + 城市 + 阶段」，按破冰模板打个招呼，即可参加当周深夜圆桌。</li>
          </ol>
          <div style="margin-top:22px;">
            <button type="button" class="btn btn-accent" style="width:100%;" onclick="window.copyText('LSwithyou2026', '已复制微信号 LSwithyou2026')">
              复制 LSwithyou2026
            </button>
          </div>
        </div>
      </div>
    `;

    const modal = document.getElementById("joinStepsModal");
    const openBtn = document.getElementById("openJoinStepsBtn");
    const closeBtn = document.getElementById("closeJoinStepsBtn");
    if (openBtn && modal) {
      openBtn.addEventListener("click", () => modal.classList.add("open"));
      closeBtn.addEventListener("click", () => modal.classList.remove("open"));
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("open");
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") modal.classList.remove("open");
      });
    }
    if (window.refreshEmerge) window.refreshEmerge();
  };
})();

/* StudyAI cross-platform branding, touch and rendering polish. */
(function () {
  if (window.__studyAIPolishV1) return;
  window.__studyAIPolishV1 = true;

  const css = `
    html, body, body *, body *::before, body *::after {
      -webkit-tap-highlight-color: transparent !important;
      tap-highlight-color: transparent !important;
    }
    html { background-attachment: scroll !important; }
    body { background-attachment: scroll !important; }
    button, a, [role="button"], input, select, textarea, summary {
      touch-action: manipulation;
    }
    :focus:not(:focus-visible) {
      outline: none !important;
    }
    img { image-rendering: auto; }
    .side .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 2px 8px 16px;
      min-height: 56px;
      font-size: 22px;
      letter-spacing: -.7px;
    }
    .side .studyaiBrandLogo {
      display: block;
      width: 42px;
      height: 42px;
      flex: 0 0 42px;
      object-fit: cover;
      border-radius: 12px;
      box-shadow: 0 5px 15px rgba(8,12,35,.22);
    }
    .side .studyaiBrandText { display: grid; gap: 2px; min-width: 0; }
    .side .studyaiBrandWord {
      color: #fff;
      font-family: Sora, sans-serif;
      font-size: 21px;
      line-height: 1.15;
      font-weight: 850;
      white-space: nowrap;
    }
    .side .studyaiBrandWord i {
      font-style: normal;
      background: linear-gradient(90deg,#ff62ad,#8b8aff);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    .side .studyaiBrandText .brandSub { margin-top: 1px; }
    .drawerBrand { display: flex; align-items: center; gap: 9px; min-width: 0; }
    .drawerBrand .studyaiBrandLogo {
      display: block; width: 36px; height: 36px; flex: 0 0 36px;
      object-fit: cover; border-radius: 11px;
    }
    .drawerBrand span { font-weight: 950; }
    #saiInstallSettingsCard .saiInstallSettingsIcon img { display:block; width:100%; height:100%; object-fit:cover; border-radius:11px; }
    #saiInstallDialog .saiInstallLogo img {
      display: block; width: 100%; height: 100%; object-fit: cover;
      border-radius: 14px;
    }
    @media (hover: none), (pointer: coarse) {
      .btn:hover, .click:hover, .stat:hover, .nav a:hover,
      .quickAction:hover, .scCircle:hover, .scMoment:hover,
      .scStoryTile:hover, .fcTools button:hover {
        transform: none !important;
      }
      .btn:hover { box-shadow: 0 8px 18px rgba(99,91,255,.22); }
      .btn:hover::before { transform: translateX(-120%) !important; }
      .card, .heroHome, .appDrawer, .tutorPop {
        -webkit-backdrop-filter: none !important;
        backdrop-filter: none !important;
      }
    }
    @media (max-width: 900px) {
      .card { -webkit-backdrop-filter: none !important; backdrop-filter: none !important; }
    }
    /* Restore lively dashboard motion on touch devices too. */
    @media (hover: none), (pointer: coarse) {
      .heroHome { animation-duration: 8s !important; }
      .heroHome::before { animation: inherit !important; animation-duration: 5s !important; }
      .progress span { animation-duration: 2.4s !important; }
      .floatTutor { animation-duration: 3.2s !important; }
      .floatTutor::after { animation: inherit !important; animation-duration: 4s !important; }
      .aiOrb { animation-duration: 3s !important; }
      .tutorHead { animation-duration: 8s !important; }
      #community .scProfileHero { animation-duration: 8s !important; }
      #community .scProfileHero::after { animation-duration: 5s !important; }
    }
    /* Bright, quick blue–pink accent motion without covering controls. */
    .heroHome { background-size: 220% 220%; }
    .heroActions .saiInstallEntry {
      min-width: 168px !important;
      min-height: 46px !important;
      padding: 11px 20px !important;
      font-size: 13px !important;
      border: 1px solid rgba(255,255,255,.78) !important;
      box-shadow: 0 0 0 2px rgba(99,91,255,.14), 0 9px 26px rgba(99,91,255,.34), 0 0 20px rgba(255,79,163,.24) !important;
      animation: saiInstallButtonFlow 2.2s ease-in-out infinite, saiInstallGlow 1.8s ease-in-out infinite alternate !important;
    }
    @keyframes saiInstallGlow {
      from { filter: drop-shadow(0 0 2px rgba(79,124,255,.55)); }
      to { filter: drop-shadow(0 0 9px rgba(255,79,163,.8)); }
    }
    @media (max-width: 600px) {
      .heroActions .saiInstallEntry { min-width: 158px !important; min-height: 44px !important; padding: 10px 15px !important; font-size: 12px !important; }
    }

    /* Keep the StudyAI wordmark visible beside the More Pages control. */
    .studyTopbar { gap: 10px !important; min-width: 0 !important; }
    .studyTopbar .brand, .studyTopbar .drawerBrand,
    .studyTopbar [class*="brand"] { flex: 0 0 auto !important; min-width: max-content !important; }
    .studyTopbar button, .studyTopbar a { flex-shrink: 0; }
    .studyTopbar [class*="more"], .studyTopbar [id*="more"] { max-width: 42vw; }
    /* Keep the notification bell above nearby header controls. */
    #saiNotifBell {
      position: relative !important; z-index: 1200 !important;
      display: inline-flex !important; visibility: visible !important;
      opacity: 1 !important; align-items: center !important; justify-content: center !important;
      min-width: 42px !important; min-height: 42px !important;
      border-radius: 14px !important; flex: 0 0 auto !important;
      background: linear-gradient(135deg,#635bff,#ff4fa3) !important;
      color: #fff !important; box-shadow: 0 7px 20px rgba(99,91,255,.24) !important;
    }
    #saiNotifBell b[hidden] { display: none !important; }
    /* Make the install action clearer and more polished without changing its behavior. */
    .heroActions .saiInstallEntry {
      background: linear-gradient(110deg,#635bff 0%,#8b5cf6 48%,#ff4fa3 100%) !important;
      color: #fff !important; font-weight: 800 !important; letter-spacing: .1px !important;
      border: 1px solid rgba(255,255,255,.9) !important;
      border-radius: 16px !important;
      box-shadow: 0 10px 24px rgba(99,91,255,.28), inset 0 1px 0 rgba(255,255,255,.3) !important;
    }
    @media (max-width: 600px) {
      .studyTopbar { gap: 7px !important; }
      .studyTopbar [class*="more"], .studyTopbar [id*="more"] { max-width: 34vw; }
      #saiNotifBell { min-width: 38px !important; min-height: 38px !important; }
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        scroll-behavior: auto !important;
        animation-duration: .01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: .01ms !important;
      }
    }
  `;
  const style = document.createElement('style');
  style.id = 'studyai-cross-platform-polish';
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  function setBrandImage(img) {
    img.src = './studyai-logo.svg';
    img.alt = 'StudyAI';
    img.width = 42;
    img.height = 42;
    img.decoding = 'async';
  }

  function applyBranding() {
    const sideBrand = document.querySelector('.side .brand');
    if (sideBrand && !sideBrand.querySelector('.studyaiBrandLogo')) {
      const logo = document.createElement('img');
      logo.className = 'studyaiBrandLogo';
      setBrandImage(logo);
      const text = document.createElement('span');
      text.className = 'studyaiBrandText';
      text.innerHTML = '<span class="studyaiBrandWord">Study<i>AI</i></span><span class="brandSub">Student workspace</span>';
      sideBrand.replaceChildren(logo, text);
    }

    const drawerBrand = document.querySelector('.drawerBrand');
    if (drawerBrand && !drawerBrand.querySelector('.studyaiBrandLogo')) {
      const logo = document.createElement('img');
      logo.className = 'studyaiBrandLogo';
      setBrandImage(logo);
      drawerBrand.prepend(logo);
    }

    /* Keep a crawler-friendly PNG favicon; SVG remains the in-app brand asset. */
    let favicon = document.querySelector('link[rel~="icon"]');
    if (!favicon) {
      favicon = document.createElement('link');
      favicon.rel = 'icon';
      document.head.appendChild(favicon);
    }
    favicon.type = 'image/png';
    favicon.sizes = '192x192';
    favicon.href = './icon-192.png';

    let appleIcon = document.querySelector('link[rel="apple-touch-icon"]');
    if (!appleIcon) {
      appleIcon = document.createElement('link');
      appleIcon.rel = 'apple-touch-icon';
      document.head.appendChild(appleIcon);
    }
    appleIcon.href = './icon-192.png';
    document.querySelectorAll('.saiInstallLogo, .saiInstallSettingsIcon').forEach(holder => {
      if (holder.querySelector('img')) return;
      const logo = document.createElement('img');
      setBrandImage(logo);
      holder.replaceChildren(logo);
    });
  }

  const queuedImages = new Set();
  let imageFrame = 0;
  function prepareImage(img) {
    if (!img || img.tagName !== 'IMG' || img.dataset.eager === 'true') return;
    if (img.dataset.saiImageReady === '1') return;
    img.dataset.saiImageReady = '1';
    img.decoding = 'async';
    if (!img.loading) {
      const rect = img.getBoundingClientRect();
      if (rect.top > window.innerHeight * 1.35 || rect.bottom < -window.innerHeight) {
        img.loading = 'lazy';
      }
    }
  }
  function queueImages(root) {
    if (!root || root.nodeType !== 1) return;
    if (root.tagName === 'IMG') queuedImages.add(root);
    if (root.querySelectorAll) root.querySelectorAll('img').forEach(img => queuedImages.add(img));
    if (imageFrame) return;
    imageFrame = requestAnimationFrame(() => {
      imageFrame = 0;
      queuedImages.forEach(prepareImage);
      queuedImages.clear();
    });
  }


  function removeFloatingStudyReminder() {
    document.querySelectorAll('body *').forEach(el => {
      if (!el || el.id === 'saiNotificationSettings' || el.closest('#saiNotificationSettings')) return;
      const text = (el.innerText || el.textContent || '').trim().replace(/\\s+/g, ' ');
      if (!/^(📚\\s*)?study reminder(s)?(\\s*[•·|].*)?$/i.test(text)) return;
      const cs = getComputedStyle(el);
      if (cs.position !== 'fixed') return;
      if (el.querySelector('button, input, a, select, textarea')) return;
      el.remove();
    });
  }

  function start() {
    applyBranding();
    queueImages(document.documentElement);
    if ('MutationObserver' in window && document.body) {
      const observer = new MutationObserver(records => {
        for (const record of records) {
          for (const node of record.addedNodes) {
            if (node.nodeType === 1) {
              if (node.matches?.('.side .brand,.drawerBrand,.saiInstallLogo') ||
                  node.querySelector?.('.side .brand,.drawerBrand,.saiInstallLogo')) {
                applyBranding();
              }
              queueImages(node);\n              removeFloatingStudyReminder();
            }
          }
        }
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
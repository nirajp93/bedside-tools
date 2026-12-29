/* bedside.tools shared theme.
   Every page loads this once, in <head>:  <script src="/theme.js"></script>
   It follows the system light/dark setting unless the visitor picked Light or Dark,
   and that choice is remembered across every tool on the site.
   Pages only need to use the shared colour names: --bg --card --ink --muted --line --accent --accent-ink --warn --warnbg
   Extra names any tool may use (light and dark both set here): --fill (subtle panel), --ok --okbg, --bad --badbg,
   --scrim (overlay behind a sheet), --ecg-paper --ecg-grid --ecg-grid5 --ecg-ink (ECG tracings),
   --hrt-surface --hrt-muscle --hrt-cavity --hrt-art --hrt-vein --hrt-cor --hrt-node --hrt-risk --hrt-line (heart drawings).
   --us-bg --us-mark --us-ink --us-halo (ultrasound frames: dark in both themes, so marks on them have their own names).
   --xtal-y --xtal-b (crystal colours under a red compensator: yellow and blue).
   --accent-bg (a pale accent fill behind accent text, e.g. a selected chip).
   --mec2 --mec2bg (contraception MEC category 2, between --ok and --warn); --bc-hormone --bc-copper --bc-skin (contraception drawings).
   --risk-1 --risk-2 --risk-3 --risk-4 (risk heat map tints under --ink text: low, moderate, high, very high).
   It also collapses each page's footer text (disclaimer, privacy, last reviewed, sources) into a
   "Disclaimers and sources" dropdown, so tools write a plain <footer> and get the same control.
   It also makes every page installable and available offline: it adds the manifest and home-screen icon
   links and registers /sw.js, so tools add nothing of their own for that either.
   It also remembers, on this device only, which tool was last open and what was on screen in it, so the
   home page can offer "Continue". Tools add nothing for this; a section is recognised by its id.
   It also sets the site's fonts: Atkinson Hyperlegible Next for text and Atkinson Hyperlegible Mono for labels
   and numbers, and Source Serif 4 (--serif) for reading surfaces (Learn chapters, Go deeper, trials) and the bedside.tools wordmark, loaded
   from /fonts/ (no outside request). Pages use the names --sans and --mono and never
   name a font themselves, so a change here reaches every page.
   It also adds the navigation bar that stays at the top of every tool: Back (one step: the previous tab in
   this tool, or the previous page), the bedside.tools mark (home), and the tool's name once its heading has
   scrolled away (tap: back to the top). Each tab change in a tool is one Back step. The bar's height is the
   name --bt-bar; a tool's own sticky elements use top:var(--bt-bar,0px) so they sit under it.
   It also sets how every control answers a tap: no double-tap zoom delay, a pressed state, no zoom when a
   field is focused on a phone, and a fade on a tab row that scrolls sideways.
   It also opens a figure from a link: /<tool>/#fig-<id> taps the element with data-fig="<id>" once the page
   has run, so other tools can link straight to a technique or diagram (see docs/design.md, exam links).
   It also puts the site's question search on every tool: a search button at the right of the bar opens the same
   search as the home page (tool list and matching in /search.js), so any question can be asked from any page.
   It also makes number entry safe on every page: a decimal comma counts as a point, and a lab box holding a typed
   value outside that lab's plausible range reads as blank and says "Check this value" (see the block near the end).
   It also loads /labs.js on pages with a [data-lab-import] block: the shared "Import labs" paste sheet (see labs.js).
   It also sets the type scale (--fs-xs 12 to --fs-num 30) and corner radii (--r-xs to --r-pill), and, for tools marked
   <html data-ds="2">, the shared warning box (.guard, .guard.bad, data-word) and trial card (.trial) styles.
   It also runs the Example state: a tool marks its input area with data-example and each example value with
   data-ex / data-ex-tap, and theme.js opens the page on that case and clears it on the reader's first change.
   It also carries the handbook look for every page (squarer corners, selected choices and tabs in ink);
   there is no other look. */
(function () {
  var KEY = 'bt-theme';
  var root = document.documentElement;
  var sysDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : { matches: false };

  function saved() {
    try { var v = localStorage.getItem(KEY); return v === 'light' || v === 'dark' ? v : 'auto'; } catch (e) { return 'auto'; }
  }
  function apply(mode) {
    if (mode === 'auto') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', mode);
  }
  apply(saved()); // before first paint
  // Content Security Policy: the site's promise of no outside requests, enforced by the browser on every page
  // (GitHub Pages cannot send the header, so it is set here, before anything else in <head> loads).
  try {
    if (!document.querySelector('meta[http-equiv="Content-Security-Policy"]')) {
      var csp = document.createElement('meta');
      csp.httpEquiv = 'Content-Security-Policy';
      csp.content = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; " +
        "font-src 'self'; media-src 'self' blob: data:; connect-src 'self'; worker-src 'self'; manifest-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'";
      document.head.appendChild(csp);
    }
  } catch (e) {}
  var SLUG = location.pathname.split('/')[1] || '';
  var TOOL = !!SLUG && SLUG.indexOf('.') < 0;
  if (TOOL) root.classList.add('bt-has-bar'); // before first paint, so nothing moves when the bar is added

  var DARK = '--field:#3A474B;--mark:#5C4A00;--bg:#0E1314;--card:#151B1D;--ink:#E9EEEE;--muted:#9DA9AB;--line:#263033;--accent:#62C3D6;--accent-ink:#0E1314;--warn:#FFB877;--warnbg:#3A2A14;--fill:#1C2427;--body:#2E383B;--ok:#8FD694;--okbg:#16301A;--bad:#FF9B93;--badbg:#3A1A18;--scrim:rgba(0,0,0,.6);--ecg-paper:#1D1718;--ecg-grid:#3A2A2B;--ecg-grid5:#5C3A3B;--ecg-ink:#F2F2F3;--hrt-surface:#B4756A;--hrt-muscle:#96564C;--hrt-cavity:#33201E;--hrt-art:#C4584D;--hrt-vein:#5E82AD;--hrt-cor:#5E0F0A;--hrt-node:#F2C744;--hrt-risk:#BDB4FF;--hrt-line:#E9C9C2;--us-bg:#050506;--us-mark:#FFC857;--us-ink:#F2F2F3;--us-halo:#050506;--xtal-y:#F2C744;--xtal-b:#7FA8F0;--accent-bg:#12313A;--mec2:#C0DD97;--mec2bg:#27400F;--bc-hormone:#7F77DD;--bc-copper:#D08A4A;--bc-skin:#B8946F;--risk-1:#1D3D22;--risk-2:#4A3D0C;--risk-3:#5E3512;--risk-4:#6B2420;color-scheme:dark';
  var RANGE = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
  var css =
    '@font-face{font-family:"Atkinson Hyperlegible Next";font-style:normal;font-weight:200 800;font-display:swap;src:url(/fonts/atkinson-hyperlegible-next.woff2) format("woff2");unicode-range:' + RANGE + '}' +
    '@font-face{font-family:"Atkinson Hyperlegible Mono";font-style:normal;font-weight:200 800;font-display:swap;src:url(/fonts/atkinson-hyperlegible-mono.woff2) format("woff2");unicode-range:' + RANGE + '}' +
    '@font-face{font-family:"Source Serif 4";font-style:normal;font-weight:200 900;font-display:swap;src:url(/fonts/source-serif-4.woff2) format("woff2");unicode-range:' + RANGE + '}' +
    ':root{--sans:"Atkinson Hyperlegible Next",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;--mono:"Atkinson Hyperlegible Mono",ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;--serif:"Source Serif 4",Georgia,"Times New Roman",serif}' +
    ':root{--field:#C2CBCD;--mark:#FFF1B8;--accent-ink:#FFFFFF;--fill:#EEF2F2;--body:#E0E6E7;--ok:#2E7D32;--okbg:#EAF4EB;--bad:#B3261E;--badbg:#FBEAE8;--scrim:rgba(17,17,19,.5);--ecg-paper:#FFF8F6;--ecg-grid:#F3C9C4;--ecg-grid5:#E59A92;--ecg-ink:#111113;--hrt-surface:#EBB7AA;--hrt-muscle:#CF8173;--hrt-cavity:#F6D9D2;--hrt-art:#D9675B;--hrt-vein:#8FB0D6;--hrt-cor:#9E1B14;--hrt-node:#F2C744;--hrt-risk:#3F3A78;--hrt-line:#5A2A22;--us-bg:#050506;--us-mark:#FFC857;--us-ink:#F2F2F3;--us-halo:#050506;--xtal-y:#E8B400;--xtal-b:#2F6FD6;--accent-bg:#E3F0F2;--mec2:#4D7C17;--mec2bg:#EEF5E4;--bc-hormone:#AFA9EC;--bc-copper:#C47A3D;--bc-skin:#E8C9A8;--risk-1:#D3E9D5;--risk-2:#FBEDB9;--risk-3:#F6CFA8;--risk-4:#F1B9B3;color-scheme:light}' +
    '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){' + DARK + '}}' +
    ':root[data-theme="dark"]{' + DARK + '}' +
    '.bt-theme{display:inline-grid;grid-template-columns:repeat(3,auto);gap:4px;padding:4px;margin-top:8px;background:var(--line);border-radius:var(--r-ctl)}' +
    '.bt-theme button{height:44px;min-width:60px;padding:0 12px;border:0;border-radius:4px;background:transparent;font:inherit;font-size:13px;font-weight:500;color:var(--muted);cursor:pointer}' +
    '.bt-theme button[aria-pressed="true"]{background:var(--card);color:var(--ink);font-weight:600}' +
    // Type scale and corner radii: tools use these names, never a raw px size (docs/design.md, Type and shape).
    ':root{--fs-xs:12px;--fs-sm:13px;--fs-ui:14px;--fs-md:15px;--fs-base:16px;--fs-lg:18px;--fs-xl:21px;--fs-2xl:26px;--fs-num:30px;' +
    '--r-xs:2px;--r-sm:4px;--r-ctl:6px;--r-card:8px;--r-sheet:12px;--r-pill:999px}' +
    // Shared components for tools on the current design system (<html data-ds="2">). Older tools keep their own copies until converted.
    '[data-ds="2"] .guard{background:var(--warnbg);color:var(--ink);padding:10px 12px;border-radius:var(--r-ctl);margin-top:8px;font-size:var(--fs-ui);line-height:1.45}' +
    '[data-ds="2"] .guard::before{content:"Check";display:block;font-family:var(--mono);font-size:var(--fs-xs);font-weight:500;letter-spacing:.06em;text-transform:uppercase;color:var(--warn);margin-bottom:2px}' +
    '[data-ds="2"] .guard[data-word]::before{content:attr(data-word)}' +
    '[data-ds="2"] .guard.bad{background:var(--badbg)}[data-ds="2"] .guard.bad::before{color:var(--bad)}' +
    '[data-ds="2"] .trial{border:0;padding:12px 0 0;border-top:1px solid var(--line)}' +
    '[data-ds="2"] .trial p{margin:0 0 8px;font-family:var(--serif);font-size:var(--fs-base);line-height:1.6}' +
    '[data-ds="2"] .trial p>b:only-child{font-family:var(--sans);font-size:var(--fs-md)}' +
    '[data-ds="2"] .trial .k{display:block;font-family:var(--mono);font-size:var(--fs-xs);font-weight:500;letter-spacing:.05em;text-transform:uppercase;color:var(--muted);line-height:1.5}' +
    '.disc{border:0;padding:0;margin:0}' +
    '.disc summary{min-height:44px;display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:500;line-height:1.4;letter-spacing:0;text-transform:none;color:var(--ink);cursor:pointer;list-style:none}' +
    '.disc summary::-webkit-details-marker{display:none}' +
    '.disc summary::before{content:none}' +
    '.disc summary::after{content:"";width:7px;height:7px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:rotate(45deg) translateY(-2px);transition:transform .15s}' +
    '.disc[open] summary::after{transform:rotate(225deg) translateY(-2px)}' +
    // Taps: no double-tap-zoom wait, no grey flash; the pressed state below is the feedback instead.
    'html{touch-action:manipulation;-webkit-tap-highlight-color:transparent;-webkit-text-size-adjust:100%;text-size-adjust:100%}' +
    // Navigation bar on every tool.
    ':root{--bt-bar:0px}:root.bt-has-bar{--bt-bar:48px}' +
    '.bt-has-bar a.back[href="/"]{display:none}' +
    '.bt-has-bar [id]{scroll-margin-top:calc(var(--bt-bar) + 8px)}' +
    '.bt-bar{position:sticky;top:0;z-index:10;height:48px;box-sizing:border-box;background:var(--bg);border-bottom:2px solid var(--ink);font-family:var(--sans)}' +
    '.bt-bar-in{max-width:1120px;height:100%;margin:0 auto;padding:0 6px;display:flex;align-items:center;gap:2px;box-sizing:border-box}' +
    '.bt-bar a,.bt-bar button{height:44px;min-width:44px;display:inline-flex;align-items:center;gap:8px;border:0;border-radius:10px;background:transparent;margin:0;padding:0 10px;font:inherit;line-height:1;color:var(--ink);text-decoration:none;cursor:pointer;flex:none}' +
    '.bt-bar .bt-back{font-size:15px;font-weight:500;color:var(--accent);padding:0 10px 0 6px;gap:2px}' +
    '.bt-bar .bt-home{font-family:var(--serif);font-size:18px;font-weight:700;letter-spacing:-.01em}' +
    '.bt-mark{width:22px;height:22px;border-radius:4px;background:var(--accent);color:var(--accent-ink);display:inline-flex;align-items:center;justify-content:center;flex:none}' +
    '.bt-bar .bt-top{margin-left:auto;flex:0 1 auto;min-width:0;font-family:var(--mono);font-size:12px;font-weight:500;color:var(--muted);gap:6px;opacity:0;visibility:hidden;transition:opacity .15s}' +
    '.bt-bar .bt-top.on{opacity:1;visibility:visible}' +
    '.bt-bar .bt-top span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}' +
    '.bt-bar svg{flex:none}' +
    // Search on every tool: a button at the right of the bar opens the same question search as the home page.
    '.bt-bar .bt-find-btn{color:var(--ink);padding:0;justify-content:center}' +
    'dialog.bt-find{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:var(--bg);color:var(--ink);font-family:var(--sans);font-size:16px;line-height:1.5;overflow:auto;overscroll-behavior:contain}' +
    'dialog.bt-find::backdrop{background:var(--scrim)}' +
    '.bt-find-top{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:6px;padding:8px 10px 8px 16px;background:var(--bg);border-bottom:1px solid var(--line)}' +
    '.bt-find-field{flex:1;min-width:0;display:flex;align-items:center;gap:10px;height:46px;padding:0 14px;border:1.5px solid var(--ink);border-radius:var(--r-ctl);background:var(--card);color:var(--muted)}' +
    '.bt-find-field:focus-within{border-color:var(--accent)}' +
    '.bt-find-field svg{flex:none}' +
    '.bt-find-field input{flex:1;min-width:0;border:0;background:transparent;font:inherit;font-size:16px;color:var(--ink);padding:0;margin:0}' +
    '.bt-find-field input:focus{outline:none}' +
    '.bt-find-field input::-webkit-search-cancel-button{display:none}' +
    '.bt-find-x{height:44px;min-width:44px;padding:0 10px;border:0;border-radius:10px;background:transparent;font:inherit;font-size:15px;font-weight:500;color:var(--accent);cursor:pointer}' +
    '.bt-find-out{padding:14px 16px 32px;display:flex;flex-direction:column;gap:14px}' +
    '.bt-find-best{display:flex;align-items:center;gap:12px;padding:14px 16px;border:0;border-radius:var(--r-card);background:var(--accent-bg);color:var(--ink);text-decoration:none;min-height:44px}' +
    '.bt-find-best .bt-find-txt{flex:1;min-width:0}' +
    '.bt-find-best .bt-find-name{font-size:19px;font-weight:700}' +
    '.bt-find-best svg{flex:none;color:var(--accent)}' +
    '.bt-find-eye{display:block;margin:0 0 2px;font-family:var(--mono);font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}' +
    '.bt-find-list{border-top:1px solid var(--line);border-bottom:1px solid var(--line)}' +
    '.bt-find-row{display:flex;align-items:center;gap:10px;min-height:56px;padding:10px 0;color:var(--ink);text-decoration:none;border-top:1px solid var(--line)}' +
    '.bt-find-row:first-child{border-top:0}' +
    '.bt-find-row .bt-find-txt{flex:1;min-width:0}' +
    '.bt-find-row svg{flex:none;color:var(--muted)}' +
    '.bt-find-name{display:block;font-weight:700}' +
    '.bt-find-desc{display:block;font-size:13px;color:var(--muted)}' +
    '::placeholder{color:var(--muted);opacity:1}' +
    '::selection{background:var(--accent-bg);color:var(--ink)}input,textarea{caret-color:var(--accent)}' +
    '.bt-find-why{margin-top:2px;font-variant-numeric:tabular-nums}' +
    '.bt-find-here{font-family:var(--mono);font-size:12px;color:var(--accent);white-space:nowrap}' +
    '.bt-find mark{background:var(--accent-bg);color:inherit;border-radius:3px}' +
    '.bt-find-hint{margin:0;font-size:13px;color:var(--muted)}' +
    '.bt-find-hint a{color:var(--accent)}' +
    '@media (min-width:720px){dialog.bt-find{width:min(680px,calc(100% - 32px));height:auto;max-height:min(80vh,760px);margin:72px auto auto;border:1px solid var(--line);border-radius:var(--r-sheet)}.bt-find-top{border-radius:var(--r-sheet) var(--r-sheet) 0 0}}' +
    '@media (prefers-reduced-motion:reduce){.bt-bar .bt-top{transition:none}}' +
    '@media print{.bt-bar{display:none}}';
  // Added after the page's own styles (see ready), so one rule reaches every tool whatever it declared.
  var LATE =
    'a:active,button:active,summary:active,[role="tab"]:active,[role="button"]:active,select:active{opacity:.55}' +
    'button,summary,[role="tab"],[role="button"]{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}' +
    'button,summary,select,[role="tab"],[role="button"],label[for]{cursor:pointer}' +
    // A field under 16px makes a phone zoom the page when it is focused, which moves every button after it.
    '@media (pointer:coarse){input:not([type="checkbox"]):not([type="radio"]):not([type="range"]),select,textarea{font-size:max(16px,1em)!important}}' +
    'h1,h2,h3{text-wrap:balance}p,li,dd,figcaption{text-wrap:pretty}' +
    '.bt-has-bar header h1{font-weight:700}' +
    // A tab row wider than the screen fades at the edge that has more.
    '.bt-snug,.bt-snug>*{gap:2px!important}.bt-snug [role="tab"]{padding-left:6px!important;padding-right:6px!important;min-width:44px}' +
    '.bt-more-r{-webkit-mask-image:linear-gradient(to right,#000 calc(100% - 36px),transparent);mask-image:linear-gradient(to right,#000 calc(100% - 36px),transparent)}' +
    '.bt-more-l{-webkit-mask-image:linear-gradient(to left,#000 calc(100% - 36px),transparent);mask-image:linear-gradient(to left,#000 calc(100% - 36px),transparent)}' +
    // The handbook look, on every page (html:root keeps the old opt-in rules' specificity): squarer
    // corners, choices drawn as ruled boxes, and the selected choice or tab in ink (as on the home page).
    // Phones: a diagram in a card uses 12 px of the card's padding on each side, so its 12-unit labels
    // render near 12 px on a 390 px screen (docs/design.md, Type and shape).
    '@media (max-width:480px){html:root .card:not(.figcard) svg.fig,html:root .card:not(.figcard) .fig>svg{width:calc(100% + 24px);max-width:none;margin-left:-12px;margin-right:-12px}}' +
    // Long checkboxes and wrapping choices must fit small phone screens.
    '@media (max-width:374px){html:root .checks:has(>.chk){grid-template-columns:minmax(0,1fr)}' +
      'html:root .states.wrapit>.sbtn,html:root .wf>.sbtn{max-width:100%;white-space:normal;overflow-wrap:anywhere;padding-block:6px}}' +
    'html:root .card{border-radius:var(--r-card)}' +
    'html:root .tabs{border-bottom-color:var(--ink)}' +
    'html:root .tabs .tab[aria-selected="true"],html:root .tabs [role="tab"][aria-selected="true"]{border-bottom-color:var(--ink);color:var(--ink);font-weight:700}' +
    'html:root .pill,html:root .chip,html:root .sbtn,html:root .rchip,html:root .lpill{border-radius:var(--r-ctl);border-color:var(--field)}' +
    'html:root .pill[aria-pressed="true"],html:root .chip[aria-pressed="true"],html:root .sbtn[aria-pressed="true"],html:root .rchip[aria-pressed="true"],html:root .lpill[aria-pressed="true"],html:root .pill[aria-current="true"],html:root .chip.on{background:var(--ink);border-color:var(--ink);color:var(--card);font-weight:600}' +
    'html:root .opt{border-radius:var(--r-ctl)}' +
    // Buttons a tool styles under its own names take control corners; small labels take tag corners. Circles stay round.
    'html:root .btn,html:root .play,html:root .fchip,html:root .vk-chip,html:root .rowb button,html:root .ctx button,html:root .chips a,html:root .chips button,html:root .jump a,html:root .casenav button,html:root #app-trainer .tab,html:root #app-trainer .pill,html:root #app-mec .chip,html:root #app-guide .chip,html:root #app-guide .tabs button,html:root #app-guide .seg{border-radius:var(--r-ctl)}' +
    'html:root .tier,html:root .flag,html:root .badge,html:root .tag,html:root .st,html:root .tp,html:root .band,html:root #app-mec .badge,html:root #app-guide .tier{border-radius:var(--r-sm)}' +
    // A choice that is itself a warning keeps its warning colour when selected (icp: .sbtn.w).
    'html:root .sbtn.w[aria-pressed="true"]{background:var(--warnbg);border-color:var(--warn);color:var(--warn)}' +
    '.bt-more-l.bt-more-r{-webkit-mask-image:linear-gradient(to right,transparent,#000 36px,#000 calc(100% - 36px),transparent);mask-image:linear-gradient(to right,transparent,#000 36px,#000 calc(100% - 36px),transparent)}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  function paint() {
    var mode = root.getAttribute('data-theme') || 'auto';
    var dark = mode === 'dark' || (mode === 'auto' && sysDark.matches);
    var buttons = document.querySelectorAll('[data-theme-set]');
    for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-theme-set') === mode));
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0E1314' : '#F6F8F8');
  }
  function set(mode) {
    try { if (mode === 'auto') localStorage.removeItem(KEY); else localStorage.setItem(KEY, mode); } catch (e) {}
    apply(mode);
    paint();
  }

  /* ---- Navigation bar, Back steps and tab rows (tools only) ---- */
  function mainTabs() {
    var tl = document.querySelector('[role="tablist"]');
    return tl ? Array.prototype.slice.call(tl.querySelectorAll('[role="tab"]')) : [];
  }
  function activeTab(tabs) {
    for (var i = 0; i < tabs.length; i++) if (tabs[i].getAttribute('aria-selected') === 'true') return i;
    return 0;
  }
  function fadeRows() {
    var rows = document.querySelectorAll('[role="tablist"]');
    for (var i = 0; i < rows.length; i++) (function (el) {
      // The row that scrolls may be the list itself or the wrapper inside it.
      var over = function (x) { return x.scrollWidth > x.clientWidth + 4; };
      var find = function () { return over(el) ? el : (el.firstElementChild && over(el.firstElementChild) ? el.firstElementChild : null); };
      // A row a little too wide first tries tighter tab padding, so every tab shows; if that is not enough it keeps
      // its own spacing and scrolls, with the fade.
      if (find() && !el.classList.contains('bt-snug')) { el.classList.add('bt-snug'); if (find()) el.classList.remove('bt-snug'); }
      var sc = find();
      if (!sc || sc.__bt) return;
      sc.__bt = 1;
      var upd = function () {
        sc.classList.toggle('bt-more-l', sc.scrollLeft > 4);
        sc.classList.toggle('bt-more-r', sc.scrollLeft + sc.clientWidth < sc.scrollWidth - 4);
      };
      sc.addEventListener('scroll', upd, { passive: true });
      window.addEventListener('resize', upd);
      upd();
    })(rows[i]);
  }
  function nav() {
    var hadPage = false; // was another page of this site open before this one, in this tab?
    try { hadPage = sessionStorage.getItem('bt-in') === '1'; sessionStorage.setItem('bt-in', '1'); } catch (e) {}
    if (!TOOL) return;
    var bar = document.createElement('nav');
    bar.className = 'bt-bar';
    bar.setAttribute('aria-label', 'Site');
    bar.innerHTML = '<div class="bt-bar-in">' +
      '<button type="button" class="bt-back" aria-label="Back one step"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Back</button>' +
      '<a class="bt-home" href="/" aria-label="bedside.tools home"><span class="bt-mark" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span>bedside.tools</a>' +
      '<button type="button" class="bt-top" aria-label="Back to the top of this page" tabindex="-1"><span></span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 14l6-6 6 6"/></svg></button>' +
      '<button type="button" class="bt-find-btn" aria-label="Search bedside.tools" aria-haspopup="dialog"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button>' +
      '</div>';
    document.body.insertBefore(bar, document.body.firstChild);

    // The tool's name appears in the bar once its heading has scrolled away; tapping it returns to the top.
    var top = bar.querySelector('.bt-top'), h1 = document.querySelector('h1');
    top.firstChild.textContent = h1 ? h1.textContent.trim() : document.title;
    top.setAttribute('aria-label', top.firstChild.textContent + ', back to top');
    var showTop = function (on) { top.classList.toggle('on', on); top.tabIndex = on ? 0 : -1; };
    if (h1 && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { showTop(!en[0].isIntersecting && en[0].boundingClientRect.top < 60); }, { rootMargin: '-48px 0px 0px 0px' }).observe(h1);
    } else {
      window.addEventListener('scroll', function () { showTop(window.scrollY > 160); }, { passive: true });
    }
    top.addEventListener('click', function () {
      var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    });

    // Each tab change is one Back step, so Back returns to the tab that was open before, then to the page before.
    var depth = 0, auto = false;
    var st = function (i, d) { var o = {}, h = history.state; if (h && typeof h === 'object') for (var k in h) o[k] = h[k]; o.btTab = i; o.btDepth = d; return o; };
    try {
      var tabs0 = mainTabs();
      if (tabs0.length) {
        if (history.state && typeof history.state.btDepth === 'number') depth = history.state.btDepth;
        history.replaceState(st(activeTab(tabs0), depth), '');
        document.addEventListener('click', function (e) {
          if (auto || !e.target.closest) return;
          var t = e.target.closest('[role="tab"]'); if (!t) return;
          var tabs = mainTabs(), i = tabs.indexOf(t); if (i < 0) return;
          var was = activeTab(tabs);
          // After the tool's own handler has run: record the step only if the tab really changed.
          setTimeout(function () {
            var now = activeTab(mainTabs());
            if (now === was) return;
            try { history.replaceState(st(was, depth), ''); depth++; history.pushState(st(now, depth), ''); } catch (err) {}
          }, 0);
        }, true);
        window.addEventListener('popstate', function (e) {
          var s = e.state; if (!s || typeof s.btTab !== 'number') return;
          depth = s.btDepth || 0;
          var tabs = mainTabs();
          if (tabs[s.btTab] && activeTab(tabs) !== s.btTab) { auto = true; try { tabs[s.btTab].click(); } finally { auto = false; } }
        });
      }
    } catch (e) {}
    bar.querySelector('.bt-back').addEventListener('click', function () {
      if (depth > 0 || (hadPage && history.length > 1)) {
        var here = location.href, d = depth;
        history.back();
        // Nothing behind this page after all (opened from a link or the home screen): go home.
        if (d === 0) setTimeout(function () { if (location.href === here && document.visibilityState === 'visible') location.href = '/'; }, 500);
      } else location.href = '/';
    });

    try { finder(bar.querySelector('.bt-find-btn')); } catch (e) {}

    fadeRows();
    window.addEventListener('load', fadeRows);
    // Keep the open tab in view in a row that scrolls.
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[role="tab"]');
      if (t && t.scrollIntoView) setTimeout(function () { try { t.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (err) {} fadeRows(); }, 0);
    });
  }

  /* ---- Search on every tool ----
     The button at the right of the navigation bar opens the site's question search (the same list and matching
     as the home page, from /search.js, loaded the first time it is needed and kept offline by /sw.js).
     Typing finds the best tool or section; tapping a result opens it. Runs on the device: nothing typed is sent
     or saved. "/" opens it from the keyboard; Escape, Cancel or the phone's Back closes it. */
  function finder(btn) {
    if (!btn || !window.HTMLDialogElement) { if (btn) btn.hidden = true; return; }
    var S = null, waiting = [], pending = null;
    function load(then) {
      if (window.BT_SEARCH) { S = window.BT_SEARCH; then(); return; }
      waiting.push(then);
      if (waiting.length > 1) return;
      var js = document.createElement('script');
      js.src = '/search.js';
      js.onload = function () { S = window.BT_SEARCH || null; var w = waiting; waiting = []; w.forEach(function (f) { f(); }); };
      js.onerror = function () { var w = waiting; waiting = []; w.forEach(function (f) { f(); }); };
      document.head.appendChild(js);
    }
    var icon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
    var chev = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
    var dlg = document.createElement('dialog');
    dlg.className = 'bt-find';
    dlg.setAttribute('aria-label', 'Search bedside.tools');
    dlg.innerHTML = '<div class="bt-find-top"><label class="bt-find-field">' + icon +
      '<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Ask a question or search</span>' +
      '<input type="search" placeholder="Ask anything, e.g. K 6.5" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"></label>' +
      '<button type="button" class="bt-find-x">Cancel</button></div><div class="bt-find-out" aria-live="polite"></div>';
    document.body.appendChild(dlg);
    var q = dlg.querySelector('input'), out = dlg.querySelector('.bt-find-out');

    function href(t, sec) { return '/' + t.slug + '/' + (sec ? '#' + sec[1] : ''); }
    function mark(text, hit) {
      return String(text).split(/([^A-Za-z0-9₀-₉.]+)/).map(function (p) {
        var w = S.words(p)[0]; return w && hit && hit.has(w) ? '<mark>' + S.esc(p) + '</mark>' : S.esc(p);
      }).join('');
    }
    function here(t) { return t.slug === SLUG ? '<span class="bt-find-here">This tool</span>' : ''; }
    function render() {
      var term = q.value.trim();
      if (!S) { out.innerHTML = '<p class="bt-find-hint">' + (waiting.length ? 'Loading search…' : 'Search is not saved on this device yet. Open the <a href="/">home page</a> once with a connection.') + '</p>'; return; }
      if (!term) { out.innerHTML = '<p class="bt-find-hint">Ask in your own words, for example “how fast can I correct sodium” or “Eliquis before surgery”. Results come from every tool on the site.</p>'; return; }
      var r = S.ask(term, SLUG), html = '';
      if (!r.best && !r.rest.length) { out.innerHTML = '<p class="bt-find-hint">No tool covers that yet. <a href="/#all">See all tools</a></p>'; return; }
      var note = S.labNote ? S.labNote(r) : {};
      if (note.hint) html += '<p class="bt-find-hint" style="margin:0 0 10px">' + S.esc(note.hint) + '</p>';
      if (r.best) {
        var t = r.best.d.t, sec = r.best.d.sec;
        html += t.live
          ? '<a class="bt-find-best" href="' + href(t, sec) + '"><span class="bt-find-txt"><span class="bt-find-name">' + S.esc(sec ? sec[0] : t.name) + '</span><span class="bt-find-desc">' + (sec ? 'in ' + S.esc(t.name) : S.esc(t.desc)) + '</span>' + (note.line ? '<span class="bt-find-desc bt-find-why">' + S.esc(note.line) + '</span>' : '') + '</span>' + here(t) + chev + '</a>'
          : '<div class="bt-find-best" aria-disabled="true"><span class="bt-find-txt"><span class="bt-find-name">' + S.esc(t.name) + '</span><span class="bt-find-desc">' + S.esc(t.desc) + '</span><span class="bt-find-desc">Not built yet</span></span></div>';
      }
      if (r.rest.length) {
        html += '<section><h2 class="bt-find-eye" style="margin:0 0 8px">' + (r.best ? 'Also relevant' : 'Closest matches') + '</h2><div class="bt-find-list">' + r.rest.map(function (x) {
          var t = x.d.t, sec = x.d.sec;
          var inner = '<span class="bt-find-txt"><span class="bt-find-name">' + mark(sec ? sec[0] : t.name, x.hit) + '</span><span class="bt-find-desc">' + (sec ? 'in ' + S.esc(t.name) : S.esc(t.desc)) + '</span></span>';
          return t.live ? '<a class="bt-find-row" href="' + href(t, sec) + '">' + inner + here(t) + chev + '</a>' : '<div class="bt-find-row" aria-disabled="true">' + inner + '<span class="bt-find-desc">Soon</span></div>';
        }).join('') + '</div></section>';
      }
      out.innerHTML = html + '<p class="bt-find-hint">Matching happens on this device. Nothing you type is sent or saved.</p>';
    }
    function open() {
      if (dlg.open) return;
      try { var o = {}, h = history.state; if (h && typeof h === 'object') for (var k in h) o[k] = h[k]; o.btFind = 1; history.pushState(o, ''); } catch (e) {}
      dlg.showModal();
      q.focus(); q.select();
      load(render); render();
    }
    // Close, then run "then" once the extra Back step added on opening has been undone.
    function close(then) {
      if (!dlg.open) { if (then) then(); return; }
      if (history.state && history.state.btFind) { pending = then || null; history.back(); }
      else { dlg.close(); if (then) then(); }
    }
    window.addEventListener('popstate', function (e) {
      if (dlg.open && !(e.state && e.state.btFind)) { dlg.close(); var f = pending; pending = null; if (f) setTimeout(f, 0); }
    });
    btn.addEventListener('click', open);
    dlg.querySelector('.bt-find-x').addEventListener('click', function () { close(); });
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) { close(); return; }
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      var u = new URL(a.href, location.href);
      if (u.pathname === location.pathname && u.hash) close(function () { if (location.hash === u.hash) { var el = document.getElementById(u.hash.slice(1)); if (el) el.scrollIntoView(); } else location.hash = u.hash; });
      else close(function () { location.href = u.href; });
    });
    q.addEventListener('input', render);
    q.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { var first = out.querySelector('a[href]'); if (first) first.click(); }
    });
    document.addEventListener('keydown', function (e) {
      var t = e.target, typing = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
      if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); open(); }
    });
    // Fetch the search file once the page is idle, so the first tap is instant and it is saved for offline use.
    var idle = window.requestIdleCallback || function (f) { setTimeout(f, 2500); };
    window.addEventListener('load', function () { idle(function () { load(function () {}); }); });
  }

  function ready() {
    var late = document.createElement('style');
    late.textContent = LATE;
    document.head.appendChild(late);
    try { nav(); } catch (e) {}
    // Lab import: pages with a [data-lab-import] block get /labs.js (paste results, confirm, fill). Others load nothing.
    if (document.querySelector('[data-lab-import], input[data-lab]')) { var lj = document.createElement('script'); lj.src = '/labs.js'; document.head.appendChild(lj); }
    // A link ending in #fig-<id> opens that figure, as if its chip had been tapped: exam links from other
    // tools (/exam-cardiac/#fig-pulsus) and any figure chip on the site. Tools add nothing for this.
    try {
      var openFig = function () {
        var m = /^#fig-([a-z0-9-]+)$/.exec(location.hash || '');
        if (!m) return;
        var el = document.querySelector('[data-fig="' + m[1] + '"]');
        if (el) el.click();
      };
      setTimeout(openFig, 0);
      window.addEventListener('hashchange', openFig);
    } catch (e) {}
    // Footer disclaimers, privacy note and sources are collapsed into one dropdown on every page.
    // A page that already has its own <details class="disc"> in the footer is left alone.
    var foot = document.querySelector('footer');
    if (foot && !foot.querySelector('details.disc')) {
      var disc = document.createElement('details');
      disc.className = 'disc';
      var sum = document.createElement('summary');
      sum.textContent = 'Disclaimers and sources';
      disc.appendChild(sum);
      while (foot.firstChild) disc.appendChild(foot.firstChild);
      foot.appendChild(disc);
    }
    // Pages without their own theme control get one at the end of the footer.
    if (!document.querySelector('[data-theme-set]')) {
      var host = document.querySelector('footer') || document.body;
      var group = document.createElement('div');
      group.className = 'bt-theme';
      group.setAttribute('role', 'group');
      group.setAttribute('aria-label', 'Theme');
      ['auto', 'light', 'dark'].forEach(function (m) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('data-theme-set', m);
        b.textContent = m.charAt(0).toUpperCase() + m.slice(1);
        group.appendChild(b);
      });
      host.appendChild(group);
    }
    document.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-theme-set],[data-theme-flip]') : null;
      if (!t) return;
      if (t.hasAttribute('data-theme-set')) set(t.getAttribute('data-theme-set'));
      else set((root.getAttribute('data-theme') || (sysDark.matches ? 'dark' : 'light')) === 'dark' ? 'light' : 'dark');
    });
    paint();
  }
  // Installable app and offline copy, the same on every page.
  function headTag(tag, key, val, attr, to) {
    if (document.head.querySelector(tag + '[' + key + '="' + val + '"]')) return;
    var el = document.createElement(tag);
    el.setAttribute(key, val);
    el.setAttribute(attr, to);
    document.head.appendChild(el);
  }
  headTag('link', 'rel', 'manifest', 'href', '/manifest.webmanifest');
  headTag('link', 'rel', 'apple-touch-icon', 'href', '/icons/apple-touch-icon.png');
  headTag('link', 'rel', 'icon', 'href', '/icons/icon-192.png');
  headTag('meta', 'name', 'theme-color', 'content', '#F6F8F8');
  // Fetch the two font files early so text does not change face after it appears.
  ['next', 'mono'].forEach(function (f) {
    var l = document.createElement('link');
    l.rel = 'preload'; l.as = 'font'; l.type = 'font/woff2'; l.crossOrigin = 'anonymous';
    l.href = '/fonts/atkinson-hyperlegible-' + f + '.woff2';
    document.head.appendChild(l);
  });
  // Number entry safety, the same on every page (docs/standards.md, "Number entry"). Tools read box.value as usual.
  // 1. A decimal comma counts as a point: "6,5" is read as 6.5, never cut to 6. A comma followed by exactly three
  //    digits and nothing else ("1,200") is a thousands separator and is dropped.
  // 2. A lab box (data-lab="<key>") holding a typed value outside that lab's plausible range (the range /labs.js
  //    uses for imports) reads as blank, so no answer is built from a likely typo, and the box says why.
  // Both work by reading through the input's value, so every tool and every box added later is covered.
  (function () {
    var desc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    if (!desc || !desc.get || HTMLInputElement.prototype.__btNum) return;
    var raw = function (el) { return desc.get.call(el); };
    function numeric(el) { return el.inputMode === 'decimal' || el.inputMode === 'numeric' || el.hasAttribute('data-lab'); }
    function fix(v) {
      if (v.indexOf(',') < 0) return v;
      var t = v.trim();
      if (/^-?\d{1,3}(,\d{3})+$/.test(t)) return t.replace(/,/g, '');
      if (/^-?\d*,\d+$/.test(t)) return t.replace(',', '.');
      return v;
    }
    function check(el, v) {
      var key = el.getAttribute('data-lab'), L = window.btLabs;
      if (!key || !L || !L.range || v.trim() === '') return null;
      var n = Number(v), r = L.range(key);
      if (!r || !isFinite(n) || (n >= r.lo && n <= r.hi)) return null;
      return r;
    }
    Object.defineProperty(HTMLInputElement.prototype, '__btNum', { value: true });
    Object.defineProperty(HTMLInputElement.prototype, 'value', {
      configurable: true, enumerable: desc.enumerable,
      get: function () {
        var v = raw(this);
        if (!v || this.type === 'number' || !numeric(this)) return v;
        v = fix(v);
        return check(this, v) ? '' : v;
      },
      set: function (x) { desc.set.call(this, x); if (this.hasAttribute && this.hasAttribute('data-lab')) note(this); }
    });
    function fmt(x) { return String(x).replace('-', '−'); }
    function note(el) {
      var v = fix(raw(el) || ''), r = check(el, v), id = el.id ? 'bt-chk-' + el.id : '', box = id ? document.getElementById(id) : null;
      if (!r) { if (box) box.remove(); el.removeAttribute('aria-invalid'); return; }
      if (!box) {
        box = document.createElement('p');
        box.className = 'bt-chk'; box.setAttribute('role', 'status');
        if (id) box.id = id;
        el.insertAdjacentElement('afterend', box);
        if (id) el.setAttribute('aria-describedby', ((el.getAttribute('aria-describedby') || '') + ' ' + id).trim());
      }
      el.setAttribute('aria-invalid', 'true');
      box.textContent = 'Check this value: outside ' + fmt(r.lo) + '\u2013' + fmt(r.hi) + (r.unit ? ' ' + r.unit : '') + '. Not used.';
    }
    document.addEventListener('input', function (e) { var t = e.target; if (t && t.tagName === 'INPUT' && t.hasAttribute('data-lab')) note(t); }, true);
    // Values typed before /labs.js arrived get their note once it has.
    document.addEventListener('bt-labs-ready', function () {
      [].forEach.call(document.querySelectorAll('input[data-lab]'), function (el) {
        note(el);
        if (check(el, fix(raw(el) || ''))) el.dispatchEvent(new Event('input', { bubbles: true }));
      });
    });
    var st = document.createElement('style');
    st.textContent = '.bt-chk{margin:4px 0 0;color:var(--warn);font-size:var(--fs-xs);line-height:1.35;font-weight:600}' +
      'input[aria-invalid="true"]{border-color:var(--warn)!important;box-shadow:0 0 0 1px var(--warn)}';
    document.head.appendChild(st);
  })();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });
    // Pages open from the saved copy at once. If the site has a newer copy of this page and nothing has been
    // touched yet, show it straight away; otherwise it shows the next time the page is opened.
    var touched = false, t0 = Date.now();
    ['pointerdown', 'keydown', 'input'].forEach(function (t) { window.addEventListener(t, function () { touched = true; }, { capture: true, passive: true }); });
    // Once the page is in use, a newer copy is never swapped in under the reader: a bar offers it instead, so an
    // answer corrected on the site is not acted on in its old form for the rest of the visit.
    function updated() {
      if (document.getElementById('bt-upd')) return;
      var bar = document.createElement('div');
      bar.id = 'bt-upd'; bar.setAttribute('role', 'status');
      bar.innerHTML = '<span>This page has been updated.</span><button type="button">Reload</button><button type="button" aria-label="Dismiss">\u00d7</button>';
      var b = bar.querySelectorAll('button');
      b[0].addEventListener('click', function () { location.reload(); });
      b[1].addEventListener('click', function () { bar.remove(); });
      document.body.appendChild(bar);
    }
    var ust = document.createElement('style');
    ust.textContent = '#bt-upd{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:60;max-width:520px;margin:0 auto;display:flex;align-items:center;gap:8px;padding:6px 6px 6px 14px;background:var(--ink);color:var(--bg);border-radius:var(--r-card);font:500 var(--fs-ui)/1.3 var(--sans);box-shadow:0 4px 16px var(--scrim)}' +
      '#bt-upd span{flex:1}#bt-upd button{min-height:44px;min-width:44px;padding:0 12px;border:0;border-radius:var(--r-ctl);background:transparent;color:var(--bg);font:inherit;cursor:pointer}' +
      '#bt-upd button:first-of-type{background:var(--accent);color:var(--accent-ink);font-weight:700}';
    document.head.appendChild(ust);
    navigator.serviceWorker.addEventListener('message', function (e) {
      if (!e.data || e.data.bt !== 'page-updated' || e.data.path !== location.pathname) return;
      if (touched || Date.now() - t0 > 4000 || window.scrollY > 40) { updated(); return; }
      try {
        var k = 'bt-fresh', last = +sessionStorage.getItem(k) || 0;
        if (Date.now() - last < 15000) return; // never loop
        sessionStorage.setItem(k, String(Date.now()));
      } catch (err) { return; }
      location.reload();
    });
  }

  // Last-opened tool for the home page's "Continue" banner. Saved on this device only (key bt-last):
  // the tool's slug and the ids of the elements that had reached the top of the screen when the page was left.
  var slug = SLUG;
  if (TOOL) {
    var remember = function () {
      try {
        var ids = [], els = document.querySelectorAll('[id]'), mid = 140; // px from the top: a section counts once its start has reached the top of the screen
        for (var i = 0; i < els.length; i++) {
          if (!els[i].getClientRects().length) continue;
          var top = Math.round(els[i].getBoundingClientRect().top);
          if (top < mid) ids.push([els[i].id, top, i]);
        }
        // Furthest down the page last; of two side by side, the first one last (the home page reads from the end).
        ids.sort(function (a, b) { return a[1] - b[1] || b[2] - a[2]; });
        localStorage.setItem('bt-last', JSON.stringify({ s: slug, ids: ids.slice(-40).map(function (x) { return x[0]; }) }));
      } catch (e) {}
    };
    window.addEventListener('pagehide', remember);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') remember(); });
    window.addEventListener('load', remember);
  }

  /* ---- Example state (docs/design.md, "Example state"): a tool opens on a worked example ----
     A tool marks its input area with data-example="<one-line case>" and, inside it, each example value:
       <input data-ex="6.8">, <input type="checkbox" data-ex>, <select data-ex="value">, <button data-ex-tap> (a choice
       in a [role=group] of aria-pressed buttons), and data-ex-out on the answer area (the case is named above it).
       Controls the tool builds in script are named on the area: data-ex-set='{"#c-tremor": "4", "[data-k=cancer]": true}'.
     theme.js fills the example once the tool has run, tags the area "Example", and on the reader's first change
     inside the area (typing, a tick, a choice) clears every example value first, putting each choice group back
     to the choice it opened on, so example and real values never mix. Import labs and a tool's own case loader
     call window.btExample.leave() first. "Show example" brings it back. Tools write no code for any of this. */
  var EXS = { on: false, zone: null, groups: [], selects: [] };
  function exFire(el, t) { el.dispatchEvent(new Event(t, { bubbles: true })); }
  function exTag() {
    var z = EXS.zone; if (!z) return;
    var tag = document.getElementById('bt-ex-tag');
    if (!tag) {
      tag = document.createElement('span'); tag.id = 'bt-ex-tag'; tag.className = 'bt-ex';
      var again = document.createElement('button'); again.type = 'button'; again.id = 'bt-ex-again'; again.className = 'bt-ex-again'; again.textContent = 'Show example';
      again.addEventListener('click', function () { exLeave(); exFill(); });
      var lab = z.querySelector('.label');
      if (!lab) { lab = document.createElement('p'); lab.className = 'label'; z.insertBefore(lab, z.firstChild); }
      lab.classList.add('bt-ex-host'); lab.appendChild(tag); lab.appendChild(again);
      // The case, said once, right above the answer it produced.
      var out = z.querySelector('[data-ex-out]');
      if (out) { var cap = document.createElement('p'); cap.id = 'bt-ex-cap'; cap.className = 'bt-ex-cap'; out.insertAdjacentElement('beforebegin', cap); }
    }
    tag.textContent = EXS.on ? 'Example' : 'Your values';
    // The label row is 44 px tall either way (.bt-ex-host), so nothing below moves when the example ends.
    document.getElementById('bt-ex-again').hidden = EXS.on;
    var cap2 = document.getElementById('bt-ex-cap');
    if (cap2) {
      cap2.innerHTML = '';
      if (EXS.on) { var t = document.createElement('span'); t.className = 'bt-ex'; t.style.marginLeft = '0'; t.textContent = 'Example'; cap2.appendChild(t); cap2.appendChild(document.createTextNode(' ' + (z.getAttribute('data-example') || ''))); }
      cap2.hidden = !EXS.on;
    }
    root.classList.toggle('bt-ex-on', EXS.on);
  }
  // Every example value as [element, value]; value true = tick the box or tap the choice.
  function exItems() {
    var z = EXS.zone, out = [];
    [].forEach.call(z.querySelectorAll('[data-ex]'), function (el) { out.push([el, el.type === 'checkbox' || el.type === 'radio' ? true : el.getAttribute('data-ex')]); });
    [].forEach.call(z.querySelectorAll('[data-ex-tap]'), function (el) { out.push([el, true]); });
    // Elements a tool builds in script are named on the area instead: data-ex-set='{"selector": "value" or true}'.
    try {
      var set = JSON.parse(z.getAttribute('data-ex-set') || '{}');
      Object.keys(set).forEach(function (sel) { var el = z.querySelector(sel); if (el) out.push([el, set[sel]]); });
    } catch (e) {}
    return out;
  }
  function exTap(el) { return el.tagName === 'BUTTON'; }
  function exKey(b) { return b.getAttribute('data-v') || b.getAttribute('data-k') || b.textContent.trim(); }
  function exFill() {
    var z = EXS.zone; if (!z) return;
    // Marked controls first, then the ones named in data-ex-set, looked up afresh because the values just
    // entered may have made the tool build them.
    var n = [].slice.call(z.querySelectorAll('[data-ex], [data-ex-tap]')).length;
    exItems().slice(0, n).forEach(put);
    // One at a time, each looked up just before it is set: a tap can make the tool redraw the controls after it.
    var set = {}; try { set = JSON.parse(z.getAttribute('data-ex-set') || '{}'); } catch (e) {}
    Object.keys(set).forEach(function (sel) { var el = z.querySelector(sel); if (el) put([el, set[sel]]); });
    EXS.on = true; exTag();
  }
  function put(it) {
      var el = it[0], v = it[1];
      if (exTap(el)) {
        // Remember what the group opened on by its value, not its button: some tools redraw their buttons.
        var g = el.closest('[role="group"], .seg') || el.parentNode;
        var gr = EXS.groups.filter(function (x) { return x[0] === g; })[0];
        if (!gr) { var d0 = g.querySelector('[aria-pressed="true"]'); gr = [g, d0 ? exKey(d0) : null, []]; EXS.groups.push(gr); }
        if (el.getAttribute('aria-pressed') !== 'true') { gr[2].push(exKey(el)); el.click(); }
      } else if (el.type === 'checkbox' || el.type === 'radio') { if (!el.checked) el.click(); }
      else {
        if (el.tagName === 'SELECT' && !EXS.selects.some(function (x) { return x[0] === el; })) EXS.selects.push([el, el.value]);
        el.value = v; exFire(el, 'input'); exFire(el, 'change');
      }
  }
  function exLeave(keep) {
    if (!EXS.on) return;
    EXS.on = false;
    // In reverse, so controls the tool built from earlier values are cleared before those values are.
    exItems().reverse().forEach(function (it) {
      var el = it[0];
      if (exTap(el)) return; // choice groups go back to where they opened, below
      if (el === keep && (el.type === 'checkbox' || el.type === 'radio')) return;
      if (el.type === 'checkbox' || el.type === 'radio') { if (el.checked) el.click(); }
      else if (el.tagName === 'SELECT') { var d = EXS.selects.filter(function (x) { return x[0] === el; })[0]; el.value = d ? d[1] : ''; exFire(el, 'change'); }
      else { el.value = ''; exFire(el, 'input'); exFire(el, 'change'); }
    });
    // Each group: tap off every choice the example tapped (several, in a row that takes more than one), then
    // put back the one it opened on. Buttons are found by value each time, because tools redraw them.
    EXS.groups.forEach(function (g) {
      var mineK = keep && g[0].contains(keep) ? exKey(keep) : null;
      var find = function (k) { return [].filter.call(g[0].querySelectorAll('button'), function (b) { return exKey(b) === k; })[0]; };
      g[2].slice().reverse().forEach(function (k) {
        if (k === g[1] || k === mineK) return;
        var b = find(k); if (b && b.getAttribute('aria-pressed') === 'true') b.click();
      });
      g[2] = [];
      if (mineK !== null || g[1] === null) return;
      var now = g[0].querySelector('[aria-pressed="true"]');
      if (now && exKey(now) === g[1]) return;
      var back = find(g[1]); if (back) back.click();
    });
    exTag();
  }
  function exStart() {
    var z = document.querySelector('[data-example]');
    if (!z || EXS.zone) return;
    EXS.zone = z;
    exFill();
    // The reader's own first change inside the area ends the example; it is cleared before that change applies.
    var mine = function (e) {
      if (!EXS.on || !e.isTrusted || !z.contains(e.target)) return;
      var t = e.target.closest ? e.target.closest('input, select, textarea, button') : null;
      if (!t || !z.contains(t) || t.closest('[data-ex-out]') || t.id === 'bt-ex-again' || t.classList.contains('bt-lab-btn')) return;
      if (t.tagName === 'BUTTON' && !t.hasAttribute('aria-pressed') && !t.closest('[role="group"]') && !t.hasAttribute('data-ex-leave') && !/^(clear|reset|start over)$/i.test(t.textContent.trim())) return;
      if (e.type === 'beforeinput' && t.tagName === 'INPUT' && t.type !== 'checkbox' && exItems().some(function (it) { return it[0] === t; })) { exLeave(t); return; }
      exLeave(t);
      // Clearing can make the tool redraw the very control the reader tapped. Then the tap would land on a
      // detached copy and be lost: cancel it and tap the new one instead.
      if (e.type === 'click' && !t.isConnected) {
        var k = t.id ? '#' + (window.CSS && CSS.escape ? CSS.escape(t.id) : t.id) : t.getAttribute('data-k') ? '[data-k="' + t.getAttribute('data-k') + '"]' : t.getAttribute('data-v') ? '[data-v="' + t.getAttribute('data-v') + '"]' : null;
        var nu = k ? z.querySelector(t.tagName.toLowerCase() + k) : null;
        if (!nu && t.tagName === 'BUTTON') nu = [].filter.call(z.querySelectorAll('button'), function (b) { return b.textContent.trim() === t.textContent.trim(); })[0];
        e.preventDefault(); e.stopPropagation();
        if (nu) setTimeout(function () { nu.click(); }, 0);
      }
    };
    ['beforeinput', 'click', 'change'].forEach(function (ty) { document.addEventListener(ty, mine, true); });
  }
  window.btExample = { leave: function () { exLeave(); }, active: function () { return EXS.on; } };
  document.addEventListener('DOMContentLoaded', function () { setTimeout(exStart, 0); });
  if (document.readyState !== 'loading') setTimeout(exStart, 0);
  (function () {
    var st = document.createElement('style');
    st.textContent = '.bt-ex{display:inline-block;font-family:var(--mono);font-size:var(--fs-xs);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);border:1px dashed var(--muted);border-radius:var(--r-pill);padding:0 8px;margin-left:8px;vertical-align:1px;font-weight:500}' +
      '.bt-ex-host{display:flex;flex-wrap:wrap;align-items:center;min-height:44px;margin-top:-12px;margin-bottom:-4px}.bt-ex-again[hidden]{display:none}' +
      '.bt-ex-again{margin-left:6px;min-height:44px;padding:0 4px;border:0;background:none;color:var(--accent);font:inherit;font-family:var(--sans);font-size:var(--fs-sm);letter-spacing:0;text-transform:none;cursor:pointer}' +
      '.bt-ex-cap{margin:4px 0 10px;color:var(--muted);font-size:var(--fs-sm);line-height:1.5}.bt-ex-cap .bt-ex{margin-right:6px}' +
      '';
    document.head.appendChild(st);
  })();

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
  if (sysDark.addEventListener) sysDark.addEventListener('change', paint);
  // Another tab changed the theme: follow it.
  window.addEventListener('storage', function (e) { if (e.key === KEY) { apply(saved()); paint(); } });
})();

/* ---- Explain for: Science / Patient (site-wide voice, owner's rule 2026-12-13) ----
   Any page can carry two versions of an explanation: data-v="sci" (the mechanism and evidence, for the
   clinician learning it) and data-v="pt" (plain words to say to a patient). Only one shows at a time, chosen
   by one switch that is remembered across every tool on this device, like light/dark.
   A tool marks where the switch goes with an empty <div data-voice-switch></div> (as many as it likes; they
   stay in step). Pages with no data-v="sci"/"pt" content get no switch. JS-drawn content reads window.BT_VOICE() and
   listens for the 'bt-voice' event on document to redraw. */
(function () {
  var KEY = 'bt-voice', root = document.documentElement;
  function saved() { try { return localStorage.getItem(KEY) === 'pt' ? 'pt' : 'sci'; } catch (e) { return 'sci'; } }
  function apply(v) { root.setAttribute('data-voice', v); }
  apply(saved()); // before first paint
  var st = document.createElement('style');
  st.textContent =
    'html[data-voice="pt"] [data-v="sci"],html:not([data-voice="pt"]) [data-v="pt"]{display:none!important}' +
    '.bt-voice{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 12px}' +
    '.bt-voice .bt-vl{font-family:var(--mono);font-size:var(--fs-xs,12px);letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}' +
    '.bt-voice .bt-vg{display:inline-grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;background:var(--line);border-radius:var(--r-ctl,6px)}' +
    '.bt-voice button{min-height:44px;min-width:96px;padding:0 14px;border:0;border-radius:4px;background:transparent;font:inherit;font-size:var(--fs-ui,14px);font-weight:500;color:var(--muted);cursor:pointer}' +
    '.bt-voice button[aria-pressed="true"]{background:var(--card);color:var(--ink);font-weight:600}' +
    '.bt-voice .bt-vh{flex-basis:100%;font-size:var(--fs-sm,13px);color:var(--muted);margin:0}';
  document.head.appendChild(st);
  var NAMES = { sci: 'Science', pt: 'Patient' };
  var HINT = { sci: 'Mechanism, nuance and evidence, for you.', pt: 'Plain words and analogies to say to a patient.' };
  function paint() {
    var v = root.getAttribute('data-voice');
    var b = document.querySelectorAll('[data-voice-set]');
    for (var i = 0; i < b.length; i++) b[i].setAttribute('aria-pressed', String(b[i].getAttribute('data-voice-set') === v));
    var h = document.querySelectorAll('.bt-voice .bt-vh');
    for (var j = 0; j < h.length; j++) h[j].textContent = HINT[v];
  }
  function set(v, quiet) {
    try { if (v === 'sci') localStorage.removeItem(KEY); else localStorage.setItem(KEY, v); } catch (e) {}
    apply(v); paint();
    if (!quiet) { try { document.dispatchEvent(new CustomEvent('bt-voice', { detail: v })); } catch (e) {} }
  }
  window.BT_VOICE = function () { return root.getAttribute('data-voice') === 'pt' ? 'pt' : 'sci'; };
  // Tools with their own Go deeper renderer call btVoiceDeep(details, chapterId) after drawing it. It reads the
  // tool's NUANCE and PT_DEEP (written by scripts/apply-voice.mjs), adds "The nuance" to the science rows and an
  // "Explain it to a patient" version beside them. Works on .dpx rows and on <dl> rows.
  window.btVoiceDeep = function (det, id) {
    if (!det || det.getAttribute('data-vd')) return det;
    det.setAttribute('data-vd', '1');
    var N = window.NUANCE && window.NUANCE[id], P = window.PT_DEEP && window.PT_DEEP[id];
    var body = det.querySelector('.dpx, dl'); if (!body) return det;
    var dl = body.tagName === 'DL';
    function e(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
    function row(k, t) { return dl ? '<dt>' + k + '</dt><dd>' + e(t) + '</dd>' : '<div><span class="dl">' + k + '</span><p>' + e(t) + '</p></div>'; }
    if (N) body.insertAdjacentHTML('beforeend', row('The nuance', N));
    if (!P) return det;
    var sum = det.querySelector('summary');
    if (sum) sum.innerHTML = '<span data-v="sci">' + sum.innerHTML + '</span><span data-v="pt">Explain it to a patient</span>';
    body.setAttribute('data-v', 'sci');
    var tag = dl ? 'dl' : 'div';
    body.insertAdjacentHTML('afterend', '<' + tag + ' class="' + body.className + '" data-v="pt">' +
      row('Say it simply', P[0]) + row('Picture it', P[1]) + row('Check they got it', P[2]) + '</' + tag + '>');
    return det;
  };
  function build() {
    // A tool that marks two-voice content but places no switch gets one at the top of each tab panel holding
    // such content (or, with no tabs, just before the first card that holds it).
    var marked = document.querySelectorAll('[data-v="sci"],[data-v="pt"]'); // tools also use data-v for their own values
    for (var m = 0; m < marked.length; m++) {
      var el = marked[m], panel = el.closest('[role="tabpanel"]');
      var spot = panel || el.closest('.card') || el.parentNode;
      if (!spot || (panel && panel.querySelector('[data-voice-switch]')) || (!panel && document.querySelector('[data-voice-switch]'))) continue;
      var nh = document.createElement('div');
      nh.setAttribute('data-voice-switch', '');
      if (panel) panel.insertBefore(nh, panel.firstChild); else spot.parentNode.insertBefore(nh, spot);
    }
    var hosts = document.querySelectorAll('[data-voice-switch]');
    for (var i = 0; i < hosts.length; i++) {
      var h = hosts[i];
      if (h.firstChild) continue;
      h.className += ' bt-voice';
      h.innerHTML = '<span class="bt-vl" id="bt-vl' + i + '">Explain for</span><span class="bt-vg" role="group" aria-labelledby="bt-vl' + i + '">' +
        ['sci', 'pt'].map(function (k) { return '<button type="button" data-voice-set="' + k + '">' + NAMES[k] + '</button>'; }).join('') +
        '</span><p class="bt-vh"></p>';
    }
    paint();
  }
  function ready() {
    build();
    document.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-voice-set]') : null;
      if (t) set(t.getAttribute('data-voice-set'));
      else setTimeout(build, 30); // a tool may draw its Learn chapters on demand; give them a switch too
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
  window.addEventListener('storage', function (e) { if (e.key === KEY) { apply(saved()); paint(); try { document.dispatchEvent(new CustomEvent('bt-voice', { detail: saved() })); } catch (x) {} } });
})();

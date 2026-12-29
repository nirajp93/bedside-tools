/* bedside.tools lab import.
   Loaded by /theme.js only on pages that have an element with data-lab-import; tools never load it themselves.
   A tool marks:
     - the block that gets the "Import labs" button:   <div class="card" data-lab-import> ... </div>
     - each input a lab can fill:                       <input id="k" data-lab="k">
       data-lab="<key>@prev" takes the previous value of that lab (for "last" fields), when the paste has one.
   The button fills the data-lab inputs inside the same tab panel ([role="tabpanel"]), or the whole page if
   there is none. Each filled input gets an "input" and a "change" event, so the tool recalculates as if typed.

   Privacy: the pasted text is read here, in the browser, and never sent or stored. Only recognised lab values,
   their units and collection times are kept, and only until the sheet closes; everything else in the paste
   (names, record numbers, dates of birth, free text) is dropped as it is read. The text box is cleared on close.

   Units: values are filled in the units the site uses (US conventional). A value pasted in SI units is
   converted with factors from molar mass; a unit not recognised for that lab leaves the row unticked and flagged.
   Keys: na k cl hco3 bun cr glu ca ica mg phos alb ph pco2 pao2 lac bohb osm egfr hgb hct mcv retic plt wbc inr fib
   bili tc hdl ldl tg apob hscrp a1c tsh ft4 ft3 ferr iron tibc tsat b12 hapto pth nh3 uacr bnp ntprobnp,
   and urine una uk ucl uosm ucr uun uca uglu (a line that says urine never fills a serum field).
   ph_a and pco2_a are arterial-only: filled only from a gas not marked venous (by its line or a "VBG" header). */
(function () {
  if (window.btLabs) return;

  /* key, name shown, aliases (lower case; longer first where one is a prefix of another), unit the site uses,
     other units accepted as [regex, factor to the site unit], plausible range in the site unit, decimals */
  var D = [
    ['ica', 'Ionized calcium', ['calcium, ionized', 'ionized calcium', 'calcium ionized', 'ionised calcium', 'ica', 'ca, ionized', 'ca++', 'ca2+'], 'mmol/L', [[/mg\/dl/, 1 / 4.008]], [0.3, 3], 2],
    ['na', 'Sodium', ['sodium', 'na+', 'na'], 'mEq/L', [[/mmol\/l/, 1]], [95, 190], 0],
    ['k', 'Potassium', ['potassium', 'k+', 'k'], 'mEq/L', [[/mmol\/l/, 1]], [1, 10], 1],
    ['cl', 'Chloride', ['chloride', 'cl-', 'cl'], 'mEq/L', [[/mmol\/l/, 1]], [60, 150], 0],
    ['hco3', 'Bicarbonate', ['bicarbonate', 'bicarb', 'total co2', 'co2, total', 'tco2', 'hco3-', 'hco3', 'co2'], 'mEq/L', [[/mmol\/l/, 1]], [2, 55], 0],
    ['bun', 'BUN', ['blood urea nitrogen', 'urea nitrogen', 'bun', 'urea'], 'mg/dL', [[/mmol\/l/, 2.8, 'urea']], [1, 300], 0],
    ['cr', 'Creatinine', ['creatinine', 'creat', 'cr'], 'mg/dL', [[/[uµμ]mol\/l/, 1 / 88.42]], [0.1, 30], 2],
    ['glu', 'Glucose', ['glucose, poc', 'poc glucose', 'glucose', 'glu', 'bg'], 'mg/dL', [[/mmol\/l/, 18.016]], [10, 3000], 0],
    ['ca', 'Calcium', ['calcium, total', 'total calcium', 'calcium', 'ca'], 'mg/dL', [[/mmol\/l/, 4.008]], [3, 20], 1],
    ['mg', 'Magnesium', ['magnesium', 'mg'], 'mg/dL', [[/mmol\/l/, 2.431]], [0.3, 10], 1],
    ['phos', 'Phosphate', ['phosphorus', 'phosphate', 'phos', 'po4'], 'mg/dL', [[/mmol\/l/, 3.097]], [0.3, 20], 1],
    ['alb', 'Albumin', ['albumin', 'alb'], 'g/dL', [[/g\/l/, 0.1]], [0.5, 7], 1],
    ['ph', 'pH', ['ph, venous', 'ph, arterial', 'ph'], '', [], [6.5, 7.9], 2],
    ['pco2', 'PCO2', ['pco2, venous', 'pco2, arterial', 'pco2', 'paco2', 'pvco2'], 'mmHg', [[/kpa/, 7.5006]], [8, 160], 0],
    ['lac', 'Lactate', ['lactic acid', 'lactate'], 'mmol/L', [[/mg\/dl/, 1 / 9.008]], [0.2, 30], 1],
    ['bohb', 'Beta-hydroxybutyrate', ['beta-hydroxybutyrate', 'beta hydroxybutyrate', 'b-hydroxybutyrate', 'betahydroxybutyrate', 'bohb', 'bhb'], 'mmol/L', [], [0, 20], 1],
    ['osm', 'Osmolality', ['osmolality, serum', 'serum osmolality', 'osmolality', 'osm'], 'mOsm/kg', [[/mosm\/l/, 1]], [200, 450], 0],
    ['egfr', 'eGFR', ['egfr', 'gfr, estimated', 'estimated gfr', 'gfr'], 'mL/min', [], [1, 200], 0],
    ['hgb', 'Hemoglobin', ['hemoglobin', 'haemoglobin', 'hgb', 'hb'], 'g/dL', [[/g\/l/, 0.1]], [2, 25], 1],
    ['plt', 'Platelets', ['platelet count', 'platelets', 'plt'], 'K/uL', [[/10\^?9\/l|x10e9/, 1]], [1, 2000], 0],
    ['wbc', 'White cells', ['white blood cell count', 'wbc'], 'K/uL', [[/10\^?9\/l|x10e9/, 1]], [0.05, 500], 1],
    ['bili', 'Bilirubin', ['bilirubin, total', 'total bilirubin', 'bilirubin', 'tbili', 't bili', 'bili'], 'mg/dL', [[/[uµμ]mol\/l/, 1 / 17.1]], [0.1, 60], 1],
    ['tc', 'Total cholesterol', ['cholesterol, total', 'total cholesterol', 'cholesterol'], 'mg/dL', [[/mmol\/l/, 38.67]], [40, 1000], 0],
    ['hdl', 'HDL cholesterol', ['hdl cholesterol', 'hdl-c', 'hdl'], 'mg/dL', [[/mmol\/l/, 38.67]], [5, 200], 0],
    ['ldl', 'LDL cholesterol', ['ldl cholesterol, calculated', 'ldl cholesterol', 'ldl, calculated', 'ldl calculated', 'ldl, direct', 'ldl-c', 'ldl'], 'mg/dL', [[/mmol\/l/, 38.67]], [5, 600], 0],
    ['tg', 'Triglycerides', ['triglycerides', 'triglyceride', 'trig', 'tg'], 'mg/dL', [[/mmol\/l/, 88.57]], [10, 20000], 0],
    ['apob', 'Apolipoprotein B', ['apolipoprotein b', 'apo b', 'apob'], 'mg/dL', [[/g\/l/, 100]], [10, 400], 0],
    ['hscrp', 'hs-CRP', ['c-reactive protein, high sensitivity', 'crp, high sensitivity', 'high sensitivity crp', 'hs-crp', 'hscrp', 'hs crp'], 'mg/L', [], [0, 300], 1],
    ['fib', 'Fibrinogen', ['fibrinogen', 'fib'], 'mg/dL', [[/g\/l/, 100]], [20, 1500], 0],
    ['hct', 'Hematocrit', ['hematocrit', 'haematocrit', 'hct'], '%', [], [5, 75], 1],
    ['mcv', 'MCV', ['mean corpuscular volume', 'mcv'], 'fL', [], [40, 150], 0],
    ['retic', 'Reticulocytes', ['reticulocyte count', 'reticulocytes', 'retic count', 'retic'], '%', [], [0, 40], 1],
    ['a1c', 'A1C', ['hemoglobin a1c', 'haemoglobin a1c', 'hgb a1c', 'hba1c', 'a1c'], '%', [], [3, 20], 1],
    ['tsh', 'TSH', ['thyroid stimulating hormone', 'thyrotropin', 'tsh'], 'mIU/L', [[/[uµμ]iu\/ml/, 1]], [0.001, 500], 2],
    ['ft4', 'Free T4', ['thyroxine, free', 'free thyroxine', 'free t4', 't4, free', 'ft4'], 'ng/dL', [[/pmol\/l/, 1 / 12.87]], [0.1, 10], 2],
    ['ft3', 'Free T3', ['triiodothyronine, free', 'free t3', 't3, free', 'ft3'], 'pg/mL', [[/pmol\/l/, 0.651]], [0.5, 30], 1],
    ['ferr', 'Ferritin', ['ferritin'], 'ng/mL', [[/[uµμ]g\/l/, 1]], [1, 100000], 0],
    ['tibc', 'TIBC', ['total iron binding capacity', 'iron binding capacity', 'tibc'], 'µg/dL', [[/[uµμ]mol\/l/, 5.585]], [50, 800], 0],
    ['tsat', 'Transferrin saturation', ['transferrin saturation', 'iron saturation', '% saturation', 'tsat'], '%', [], [1, 100], 0],
    ['iron', 'Iron', ['iron, serum', 'serum iron', 'iron'], 'µg/dL', [[/[uµμ]mol\/l/, 5.585]], [5, 1000], 0],
    ['b12', 'Vitamin B12', ['vitamin b12', 'cobalamin', 'b12'], 'pg/mL', [[/pmol\/l/, 1.355]], [20, 5000], 0],
    ['hapto', 'Haptoglobin', ['haptoglobin'], 'mg/dL', [[/g\/l/, 100]], [0, 600], 0],
    ['pth', 'PTH', ['parathyroid hormone', 'pth, intact', 'intact pth', 'pth'], 'pg/mL', [[/pmol\/l/, 9.43]], [1, 5000], 0],
    ['nh3', 'Ammonia', ['ammonia', 'nh3'], 'µmol/L', [[/[uµμ]g\/dl/, 0.587]], [5, 1000], 0],
    ['uacr', 'Urine albumin/creatinine', ['albumin/creatinine ratio', 'albumin creatinine ratio', 'microalbumin/creatinine ratio', 'microalb/creat ratio', 'uacr', 'acr'], 'mg/g', [], [0, 20000], 0],
    ['ntprobnp', 'NT-proBNP', ['n-terminal pro-bnp', 'nt-probnp', 'nt-pro bnp', 'nt probnp', 'ntprobnp', 'probnp, n-terminal'], 'pg/mL', [], [5, 70000], 0],
    ['bnp', 'BNP', ['b-type natriuretic peptide', 'bnp'], 'pg/mL', [], [1, 10000], 0],
    ['pao2', 'PaO2', ['po2, arterial', 'pao2', 'po2'], 'mmHg', [[/kpa/, 7.5006]], [20, 700], 0],
    ['una', 'Urine sodium', [], 'mEq/L', [[/mmol\/l/, 1]], [0, 400], 0],
    ['uk', 'Urine potassium', [], 'mEq/L', [[/mmol\/l/, 1]], [0, 250], 0],
    ['ucl', 'Urine chloride', [], 'mEq/L', [[/mmol\/l/, 1]], [0, 400], 0],
    ['uosm', 'Urine osmolality', [], 'mOsm/kg', [[/mosm\/l/, 1]], [30, 1500], 0],
    ['ucr', 'Urine creatinine', [], 'mg/dL', [[/mmol\/l/, 11.31]], [1, 600], 0],
    ['uun', 'Urine urea nitrogen', [], 'mg/dL', [], [10, 3000], 0],
    ['uca', 'Urine calcium', [], 'mg/dL', [], [0, 100], 1],
    ['uglu', 'Urine glucose', [], 'mg/dL', [], [0, 5000], 0],
    ['ph_a', 'pH, arterial', [], '', [], [6.5, 7.9], 2],
    ['pco2_a', 'PaCO2', [], 'mmHg', [[/kpa/, 7.5006]], [8, 160], 0],
    ['inr', 'INR', ['inr'], '', [], [0.5, 15], 1]
  ];
  var URINE = { na: 'una', k: 'uk', cl: 'ucl', osm: 'uosm', cr: 'ucr', bun: 'uun', ca: 'uca', glu: 'uglu' };
  var BY = {};
  D.forEach(function (d) { BY[d[0]] = d; });
  /* All aliases, longest first, so "calcium, ionized" wins over "calcium" and "total co2" over "co2". */
  var ALIASES = [];
  D.forEach(function (d) { d[2].forEach(function (a) { ALIASES.push([a, d[0]]); }); });
  ALIASES.sort(function (x, y) { return y[0].length - x[0].length; });

  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  var NAME_RE = new RegExp('^(?:' + ALIASES.map(function (a) { return escRe(a[0]); }).join('|') + ')(?![a-z0-9])', 'i');
  var DATE = /\b\d{1,2}\/\d{1,2}(?:\/\d{2,4})?(?:\s+\d{3,4}\b|\s+\d{1,2}:\d{2}(?::\d{2})?(?:\s*[ap]m)?)?/gi;
  var TIME = /\b\d{1,2}:\d{2}(?::\d{2})?(?:\s*[ap]m)?\b/gi;
  var RANGE = /(?:^|\s|\()(?:\d+(?:\.\d+)?\s*[-–]\s*\d+(?:\.\d+)?|[<>]=?\s*\d+(?:\.\d+)?)(?=\s|\)|$)/g;
  var POW = /\b(?:x\s*)?10\s*[\^*]?\s*(?:3|9)(?=\s*\/)|\bx?10e\d+\b/gi;

  function aliasKey(text) {
    var t = text.toLowerCase();
    for (var i = 0; i < ALIASES.length; i++) {
      var a = ALIASES[i][0];
      if (t.indexOf(a) === 0 && !/[a-z0-9]/.test(t.charAt(a.length))) return [ALIASES[i][1], a.length];
    }
    return null;
  }

  /* Read pasted text. Returns {rows: [{key, values: [newest, older...], unit, when, flag}], ignored: n}. */
  function parse(text) {
    var found = {}, order = [], ignored = 0, when = '', gas = '';
    text.split(/\r?\n/).forEach(function (raw) {
      var line = raw.replace(/\t+/g, '  ').trim();
      if (!line) return;
      /* A label before the labs ("BMP:", "Labs today:") is dropped, unless the line itself starts with a lab. */
      if (!aliasKey(line)) line = line.replace(/^[A-Za-z][A-Za-z0-9 \/]{1,24}:\s*(?=[A-Za-z])/, '');
      if (/^(?:venous blood gas|vbg|venous gas)\b/i.test(line)) { gas = 'v'; ignored++; return; }
      if (/^(?:arterial blood gas|abg|arterial gas)\b/i.test(line)) { gas = 'a'; ignored++; return; }
      var head = /^(?:collected|collection|drawn|resulted|specimen collected)\b[^0-9]*(.*)$/i.exec(line);
      if (head) { var d = (head[1].match(DATE) || head[1].match(TIME) || [''])[0]; when = d.trim(); ignored++; return; }
      /* A note may hold several labs on one line ("Na 134, K 6.8 | Cr 3.4"): split where a lab name starts. */
      var parts = line.split(/\s*[|;]\s*|,\s+(?=[A-Za-z])/);
      var segs = [], cur = '';
      parts.forEach(function (p) {
        if (!cur) { cur = p; return; }
        if (/\d/.test(cur) && (NAME_RE.test(p) || /^(?:random\s+|spot\s+)?(?:urine|urinary)\s/i.test(p)) && !/^(?:ionized|ionised|total|venous|arterial|serum|plasma|poc|whole blood|estimated)\b/i.test(p)) { segs.push(cur); cur = p; }
        else cur += ', ' + p;
      });
      if (cur) segs.push(cur);
      var hit = false;
      segs.forEach(function (seg) {
        seg = seg.replace(/^[\s\-•*·>]+/, '');
        var urine = /^(?:random\s+|spot\s+|24[- ]?h(?:ou)?r?\s+)?(?:urine|urinary)\s+/i.exec(seg);
        if (urine) seg = seg.slice(urine[0].length);
        var a = aliasKey(seg);
        if (!a) return;
        var key = a[0], rest = ' ' + seg.slice(a[1]) + ' ';
        /* Urine results never fill a serum field: they go to their own keys, or are dropped if the site has none. */
        if ((urine || /\b(?:urine|urinary|ua)\b/i.test(seg)) && key !== 'uacr') { key = URINE[key]; if (!key) return; }
        if (key === 'retic' && /\babs/i.test(seg)) return;
        var venous = gas === 'v' || /venous|\bvbg\b|pvco2|pvo2|\(v\)/i.test(seg);
        if (key === 'pao2' && venous) return;
        rest = rest.replace(/^[\s,:]*(?:serum|plasma|ser\/plas|whole blood|blood|level|lvl|poc|venous|arterial|random)\b/i, ' ');
        var unitText = rest.toLowerCase();
        var stamp = (rest.match(DATE) || [''])[0].trim() || when;
        rest = rest.replace(DATE, ' ').replace(TIME, ' ').replace(POW, ' ').replace(RANGE, ' ');
        rest = rest.replace(/(?:mm|m|u|µ|μ|p|n)?(?:mol|eq|osm)\/(?:l|kg|mol)\b|(?:m|u|µ|μ|n|p)?g\/(?:dl|l|ml|g)\b|(?:m|u|µ|μ)iu\/m?l\b|k\/u?l\b|mmhg\b|kpa\b|ml\/min(?:\/1\.73\s*m2)?/gi, ' ');
        var nums = (rest.match(/(?:^|[\s(:=])(\d+(?:\.\d+)?)(?=\s|[)*,HL]|$)/g) || []).map(function (n) { return parseFloat(n.replace(/^[\s(:=]/, '')); });
        if (!nums.length) return;
        hit = true;
        var d = BY[key], factor = 1, flag = '';
        var named = /mmol\/mol|[uµμ]iu\/ml|miu\/l|pmol\/l|ng\/dl|ng\/ml|pg\/ml|[uµμ]g\/dl|[uµμ]g\/l|mg\/l|mg\/g|mmol\/l|mg\/dl|[uµμ]mol\/l|g\/l|g\/dl|kpa|mmhg|meq\/l|mosm\/(?:l|kg)|10\^?9\/l|x10e9|k\/u?l|ml\/min/.exec(unitText);
        if (named) {
          var site = d[3].toLowerCase(), u = named[0];
          if (site && site !== '%' && site !== 'fl' && u.replace(/[µμ]/g, 'u') !== site.replace(/[µμ]/g, 'u')) {
            var conv = d[4].filter(function (c) { return c[0].test(u) && (!c[2] || /urea/i.test(seg) || key !== 'bun'); })[0];
            if (key === 'bun' && /mmol\/l/.test(u) && !/urea/i.test(seg)) conv = null;
            if (conv) factor = conv[1]; else flag = 'unit ' + u + ' not recognised for ' + d[1].toLowerCase();
          }
        }
        var vals = nums.map(function (n) { return +(n * factor).toFixed(d[6]); });
        if (!flag && (vals[0] < d[5][0] || vals[0] > d[5][1])) flag = 'outside the usual range for this test';
        if (found[key]) {
          found[key].values = found[key].values.concat(vals);
          if ((key === 'pco2' || key === 'ph') && !venous) {
            if (found[key + '_a']) found[key + '_a'].values = found[key + '_a'].values.concat(vals);
            else { found[key + '_a'] = { key: key + '_a', values: vals, when: stamp, flag: flag, converted: factor !== 1 ? named[0] : '' }; order.push(key + '_a'); }
          }
          return;
        }
        found[key] = { key: key, values: vals, when: stamp, flag: flag, converted: factor !== 1 ? named[0] : '' };
        order.push(key);
        /* Arterial-only fields (data-lab="pco2_a", "ph_a") are filled only from a gas not marked venous. */
        if ((key === 'pco2' || key === 'ph') && !venous && !found[key + '_a']) {
          found[key + '_a'] = { key: key + '_a', values: vals, when: stamp, flag: flag, converted: factor !== 1 ? named[0] : '' };
          order.push(key + '_a');
        }
      });
      if (!hit) ignored++;
    });
    return { rows: order.map(function (k) { return found[k]; }), ignored: ignored };
  }

  /* ---------- the sheet ---------- */
  var css =
    '.bt-lab-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px}' +
    '.bt-lab-btn{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border:1px solid var(--accent);border-radius:10px;background:var(--card);color:var(--accent);font:inherit;font-weight:600;cursor:pointer}' +
    '.bt-lab-btn.solid{background:var(--accent);color:var(--accent-ink)}' +
    '.bt-lab-done{font-size:13px;color:var(--muted);margin:0}' +
    '.bt-lab-sheet::backdrop{background:var(--scrim)}' +
    '.bt-lab-sheet{position:fixed;inset:auto 0 0;width:100%;max-width:560px;margin:0 auto;max-height:88vh;overflow-y:auto;background:var(--card);color:var(--ink);border:1px solid var(--line);border-bottom:0;border-radius:20px 20px 0 0;padding:8px 16px calc(20px + env(safe-area-inset-bottom,0px));font-family:var(--sans);box-sizing:border-box}' +
    '.bt-lab-sheet *{box-sizing:border-box}' +
    '.bt-lab-head{display:flex;justify-content:space-between;align-items:center;gap:8px}' +
    '.bt-lab-head h2{font-size:18px;margin:0}' +
    '.bt-lab-x{min-height:44px;min-width:44px;border:0;background:transparent;color:var(--accent);font:inherit;font-weight:600;cursor:pointer}' +
    '.bt-lab-sheet textarea{width:100%;min-height:140px;margin-top:8px;border:1px solid var(--line);border-radius:10px;padding:10px;font-family:var(--mono);font-size:16px;line-height:1.4;background:var(--card);color:var(--ink);resize:vertical}' +
    '.bt-lab-note{font-size:13px;color:var(--muted);margin:8px 0 0}' +
    '.bt-lab-err{font-size:14px;color:var(--bad);margin:6px 0 0}' +
    '.bt-lab-acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.bt-lab-acts .bt-lab-btn{flex:1}' +
    '.bt-lab-list{margin-top:12px;border-top:1px solid var(--line)}' +
    '.bt-lab-item{display:grid;grid-template-columns:32px minmax(0,1fr) auto;gap:4px 8px;align-items:center;min-height:48px;padding:6px 0;border-bottom:1px solid var(--line);cursor:pointer}' +
    '.bt-lab-item input{width:20px;height:20px;accent-color:var(--accent);margin:0}' +
    '.bt-lab-item b{font-weight:600}.bt-lab-v{font-family:var(--mono);font-weight:600;text-align:right}' +
    '.bt-lab-sub{display:block;font-family:var(--mono);font-size:11.5px;color:var(--muted);font-weight:400}' +
    '.bt-lab-sub.flag{color:var(--bad)}' +
    '.bt-lab-sheet :focus-visible,.bt-lab-btn:focus-visible{outline:2px solid var(--accent);outline-offset:2px}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6"/></svg>';
  var sheet = null, opener = null, scope = null, result = null;

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fields(sc) { return Array.prototype.slice.call(sc.querySelectorAll('[data-lab]')); }
  function wanted(sc) { var w = {}; fields(sc).forEach(function (f) { w[f.getAttribute('data-lab').split('@')[0]] = 1; }); return w; }

  function close() {
    if (!sheet) return;
    sheet.querySelector('textarea').value = '';
    sheet.close();
    sheet.remove();
    sheet = scope = result = null;
    if (opener && opener.isConnected) opener.focus();
    opener = null;
  }
  function wrapTab(e) {
    if (e.key !== 'Tab') return;
    var controls = Array.from(sheet.querySelectorAll('button,textarea,input')).filter(function (el) {
      return !el.disabled && el.getClientRects().length;
    });
    var first = controls[0], last = controls[controls.length - 1];
    if (e.shiftKey ? document.activeElement === first : document.activeElement === last) {
      e.preventDefault();
      (e.shiftKey ? last : first).focus();
    }
  }

  function open(btn, sc) {
    if (sheet) return;
    opener = btn; scope = sc;
    sheet = el('dialog', 'bt-lab-sheet');
    sheet.setAttribute('aria-labelledby', 'bt-lab-t');
    sheet.innerHTML =
      '<div class="bt-lab-head"><h2 id="bt-lab-t">Import labs</h2><button type="button" class="bt-lab-x">Close</button></div>' +
      '<textarea id="bt-lab-ta" aria-label="Pasted results" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>' +
      '<p class="bt-lab-err" role="alert" hidden></p>' +
      '<div class="bt-lab-acts">' + (navigator.clipboard && navigator.clipboard.readText ? '<button type="button" class="bt-lab-btn" data-act="clip">Paste</button>' : '') +
      '<button type="button" class="bt-lab-btn solid" data-act="read">Read values</button></div>' +
      '<div class="bt-lab-out" hidden><div class="bt-lab-list"></div><p class="bt-lab-note bt-lab-ign"></p><div class="bt-lab-acts"><button type="button" class="bt-lab-btn solid" data-act="fill"></button></div></div>';
    document.body.appendChild(sheet);
    sheet.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
    sheet.addEventListener('keydown', wrapTab);
    sheet.querySelector('.bt-lab-x').addEventListener('click', close);
    var ta = sheet.querySelector('textarea'), err = sheet.querySelector('.bt-lab-err');
    ta.addEventListener('input', function () { err.hidden = true; });
    sheet.addEventListener('click', function (e) {
      if (e.target === sheet) {
        var box = sheet.getBoundingClientRect();
        if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) close();
        return;
      }
      var b = e.target.closest('[data-act]');
      if (!b) return;
      var act = b.getAttribute('data-act');
      if (act === 'clip') {
        navigator.clipboard.readText().then(function (t) { if (ta.isConnected) { ta.value = t; read(); } }).catch(function () { if (ta.isConnected) ta.focus(); });
      } else if (act === 'read') read();
      else if (act === 'fill') fill();
    });
    sheet.showModal();
    ta.focus();
  }

  function read() {
    var ta = sheet.querySelector('textarea'), err = sheet.querySelector('.bt-lab-err'), out = sheet.querySelector('.bt-lab-out');
    if (!ta.value.trim()) { err.textContent = 'Nothing to read yet.'; err.hidden = false; out.hidden = true; return; }
    var w = wanted(scope), r = parse(ta.value);
    var rows = r.rows.filter(function (x) { return w[x.key]; });
    var other = r.rows.length - rows.length;
    if (!rows.length) {
      err.textContent = r.rows.length ? 'None of these values are used on this page.' : 'No lab values found.';
      err.hidden = false; out.hidden = true; return;
    }
    result = rows;
    sheet.querySelector('.bt-lab-list').innerHTML = rows.map(function (x, i) {
      var d = BY[x.key], v = x.values[0];
      var sub = [];
      if (x.when) sub.push(esc(x.when));
      if (x.values.length > 1) sub.push('earlier ' + x.values.slice(1, 4).join(', '));
      if (x.converted) sub.push('converted from ' + esc(x.converted));
      return '<label class="bt-lab-item"><input type="checkbox" data-i="' + i + '"' + (x.flag ? '' : ' checked') + '>' +
        '<span><b>' + esc(d[1]) + '</b>' + (sub.length ? '<span class="bt-lab-sub">' + sub.join(' · ') + '</span>' : '') +
        (x.flag ? '<span class="bt-lab-sub flag">Check: ' + esc(x.flag) + '</span>' : '') + '</span>' +
        '<span class="bt-lab-v">' + v + (d[3] ? ' <span class="bt-lab-sub" style="display:inline">' + esc(d[3]) + '</span>' : '') + '</span></label>';
    }).join('');
    sheet.querySelector('.bt-lab-ign').textContent = r.ignored + ' line' + (r.ignored === 1 ? '' : 's') + ' ignored' + (other ? ' · ' + other + ' value' + (other === 1 ? '' : 's') + ' not used here' : '');
    sheet.querySelector('.bt-lab-out').hidden = false;
    count();
    sheet.querySelector('.bt-lab-list').addEventListener('change', count);
  }
  function count() {
    var n = sheet.querySelectorAll('.bt-lab-list input:checked').length;
    var b = sheet.querySelector('[data-act="fill"]');
    b.textContent = 'Fill ' + n + ' value' + (n === 1 ? '' : 's');
  }
  function fill() {
    var ticks = sheet.querySelectorAll('.bt-lab-list input:checked');
    if (!ticks.length) { var err = sheet.querySelector('.bt-lab-err'); err.textContent = 'No values ticked.'; err.hidden = false; return; }
    if (window.btExample) window.btExample.leave(); // imported values never mix with a worked example
    var filled = 0, whens = {};
    Array.prototype.forEach.call(ticks, function (t) {
      var x = result[+t.getAttribute('data-i')];
      fields(scope).forEach(function (f) {
        var spec = f.getAttribute('data-lab').split('@');
        if (spec[0] !== x.key) return;
        var v = spec[1] === 'prev' ? x.values[1] : x.values[0];
        if (v == null) return;
        f.value = String(v);
        f.dispatchEvent(new Event('input', { bubbles: true }));
        f.dispatchEvent(new Event('change', { bubbles: true }));
        filled++;
      });
      if (x.when) whens[x.when] = 1;
    });
    var note = opener.parentNode.querySelector('.bt-lab-done');
    var w = Object.keys(whens);
    note.textContent = 'Filled ' + filled + ' field' + (filled === 1 ? '' : 's') + (w.length === 1 ? ' from ' + w[0] : '');
    close();
  }

  function mount() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-lab-import]'), function (box) {
      if (box.querySelector('.bt-lab-row')) return;
      var row = el('div', 'bt-lab-row');
      var btn = el('button', 'bt-lab-btn', ICON + 'Import labs');
      btn.type = 'button';
      var done = el('p', 'bt-lab-done');
      done.setAttribute('aria-live', 'polite');
      row.appendChild(btn); row.appendChild(done);
      var label = box.querySelector(':scope > .label');
      if (label) label.insertAdjacentElement('afterend', row); else box.insertBefore(row, box.firstChild);
      btn.addEventListener('click', function () { open(btn, box.closest('[role="tabpanel"]') || document); });
    });
  }

  /* Plausible range of each lab in the site unit, for /theme.js's typed-value check (a value typed outside it is
     treated as blank and the box says "Check this value"). */
  function range(key) { var d = BY[String(key || '').split('@')[0].replace(/_a$/, '')]; return d ? { lo: d[5][0], hi: d[5][1], unit: d[3], name: d[1] } : null; }
  window.btLabs = { parse: parse, keys: Object.keys(BY), range: range };
  try { document.dispatchEvent(new Event('bt-labs-ready')); } catch (e) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();

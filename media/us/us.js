/* bedside.tools shared ultrasound viewer.
   Loaded by /theme.js only on pages that have a [data-us] control, and saved for offline use by /sw.js.
   A tool writes a chip and nothing else:
     <button type="button" class="us-chip" data-us="Tamponade:tamponade-bedside,tamponade-a4c;Plethoric IVC:ivc-plethoric-breath">Real scans</button>
   data-us is a list of groups split by ";", each "Label:id,id". With one group the label may be left out.
   Tapping the chip opens one sheet: a row to pick the finding (when there is more than one), then the
   scan(s) for it. Clips start only on a tap, loop muted, and stop when the sheet closes.
   Every file is in /media/us/; its caption is the one already checked in the cardiac ultrasound module,
   and its credit and licence are shown under the picture and added to the page's footer sources.
   Colours come from the shared names in /theme.js only. */
(function () {
  if (window.__btUS) return; window.__btUS = 1;
  var BASE = '/media/us/';
  var MEDIA = {"plax-normal":["v","Good view","Long axis, breath held out.","G"],"plax-breathing":["v","Tip","Breathing normally: lung slides across and hides the heart. Ask for a breath out and hold.","G"],"psax-normal":["v","Good view","Short axis, breath held.","G"],"psax-breathing":["v","Tip","Same patient breathing: the heart drifts in and out of the cut.","G"],"sub-normal":["v","Tip","Subcostal four-chamber: the view sharpens as the patient breathes in.","G"],"a4c-normal":["v","Good view","Apical four-chamber in expiration.","G"],"a4c-lung":["v","Tip","Breathing normally: lung covers the apex.","G"],"ivc-normal":["v","Normal","IVC narrowing as the patient breathes in.","T"],"ivc-plethoric-sniff":["v","Abnormal","IVC with no change on a sniff (authors' case: high right-sided pressure).","G"],"ivc-plethoric-breath":["v","Abnormal","IVC with no change on a deep breath.","G"],"lv-reduced-plax":["v","Abnormal","Mildly dilated LV, severely reduced squeeze, long axis.","N"],"lv-reduced-psax":["v","Abnormal","Same patient, short axis: the walls barely thicken.","N"],"epss-wide":["i","Abnormal","M-mode at the mitral tips in systolic heart failure. The pink arrow is the gap between the open leaflet and the septum; the blue arrow marks the A wave (authors' arrows).","S"],"rv-strain-1":["v","Abnormal","Large pulmonary emboli in a patient who was not hypotensive. The RV free wall barely moves while the apex is spared (McConnell sign, per the authors).","Q"],"rv-dilated-a4c":["v","Abnormal","Submassive pulmonary embolism, four-chamber: RV larger than LV.","D"],"rv-dilated-plax":["v","Abnormal","Same case, long axis.","D"],"rv-dilated-still-labelled":["i","Labelled","Same case with the authors' outlines of RV, LV and LA.","D"],"tapse-normal":["i","Normal","TAPSE on M-mode: 3.1 cm.","W"],"tapse-measure":["i","Abnormal","TAPSE in a patient with pulmonary emboli: reduced, under 17 mm (authors' measurement).","Z"],"tamponade-bedside":["v","Abnormal","Large effusion with tamponade on a bedside machine: the RV collapses in diastole and the RA in systole (authors).","B"],"tamponade-a4c":["v","Abnormal","Tamponade, apical four-chamber.","G"],"tamponade-psax":["v","Abnormal","Tamponade, short axis at the base.","G"],"fat-sub-4c":["v","Look-alike","A dark band beside the RV that proved to be fat, not fluid.","N"],"colour-tr":["v","Flag","Colour Doppler: prominent tricuspid regurgitation.","E"],"vegetation":["v","Refer","Tricuspid vegetation.","E"],"lv-thrombus-1":["v","Refer","Two mobile LV thrombi in a dilated heart.","MI"],"lv-thrombus-2":["v","Refer","LV thrombus after myocardial infarction.","L"],"takotsubo":["v","Refer","Regional wall motion: the apex balloons while the base squeezes (Takotsubo).","H"],"constriction-a4c":["v","Refer","Constrictive pericarditis, apical four-chamber.","G"],"ivc-thrombus":["v","Refer","Thrombus in the IVC.","Z"],"plax-good":["v","Normal","Normal heart, long axis.","C"],"psax-good":["v","Normal","Normal heart, short axis at the papillary muscles.","C"],"a4c-good":["v","Normal","Normal heart, apical four-chamber.","C"],"sub-good":["v","Normal","Normal heart, subcostal view.","C"],"as-plax":["v","Flag","Severe aortic stenosis, long axis: a thick aortic valve that barely opens, with thick LV walls.","C"],"flail-plax":["v","Flag","Flail mitral leaflet, long axis.","C"],"eff-plax":["v","Abnormal","Very large pericardial effusion, long axis: the heart swings inside it.","C"],"eff-a4c":["v","Abnormal","Pericardial effusion, apical four-chamber.","C"],"tamponade-sub":["v","Abnormal","Large effusion from a tamponade case.","C"],"lv-poor-a2c":["v","Abnormal","Dilated LV with poor function, apical two-chamber.","C"],"septum-d":["v","Abnormal","Chronic thromboembolic pulmonary hypertension, short axis at peak exercise: the RV is markedly dilated and the LV is pushed out of round.","K"],"septum-before":["v","Compare","Same patient before exercise: both ventricles close to their normal shape.","K"]};
  var CREDIT = {"G":["Ginghina C, Beladan C, Iancu M, Calin A, Popescu B. Respiratory maneuvers in echocardiography. Cardiovasc Ultrasound 2009;7:42.","CC BY 2.0"],"N":["Nguyen T, Kumar K, Francis A, Walker J, Raabe M, Zieroth S, Jassal D. Pseudo cardiac tamponade in the setting of excess pericardial fat. Cardiovasc Ultrasound 2009;7:3.","CC BY 2.0"],"Q":["Shafiq Q, Assaly R, Kanjwal Y. McConnell sign in a patient with massive acute pulmonary embolism. Case Rep Cardiol 2011;201097.","CC BY 3.0"],"MI":["Mine T, Sato I, Miyake H. Multiple left ventricular thrombi in a patient with dilated cardiomyopathy and cerebral infarction. J Med Case Rep 2014;8:306.","CC BY 4.0"],"L":["Lacalzada J, Mari B, Izquierdo M, Sanchez-Grande A, de la Rosa A, Laynez I. Recurrent intraventricular thrombus after myocardial infarction. BMC Res Notes 2013;6:348.","CC BY 2.0"],"E":["Seif D, Meeks A, Mailhot T, Perera P. Emergency department diagnosis of infective endocarditis using bedside emergency ultrasound. Crit Ultrasound J 2013;5:1.","CC BY 2.0"],"T":["Tinss, Wikimedia Commons, \"Inferior vena cava ultrasound\".","CC BY-SA 4.0"],"W":["Wolff-BI, Wikimedia Commons, \"Echokardiographie M-Mode 4KB TAPSE\".","CC BY-SA 3.0"],"B":["Brinley, Alvarado, Fox. Bedside echo for malignant cardiac tamponade. JETem 2017, doi:10.21980/J82S38.","CC BY 4.0"],"D":["Diez, Bryczkowski. RV dilation in submassive PE. JETem 2018, doi:10.21980/J82P84.","CC BY 4.0"],"H":["Hourmozdi, Suszanski, Pflaum. Takotsubo (stress) cardiomyopathy. JETem 2017, doi:10.21980/J8Z309.","CC BY 4.0"],"Z":["Zawada, Kunstadt, Alvarado. TAPSE in a patient with pulmonary emboli. JETem 2018, doi:10.21980/J8M052.","CC BY 4.0"],"S":["Shafi, Drachman, Bui, Chadha. POCUS for the diagnosis of systolic heart failure. JETem 2018, doi:10.21980/J8HD1R.","CC BY 4.0"],"C":["CardioNetworks ECHOpedia (echopedia.org), AMC Echolab, Amsterdam, via Wikimedia Commons.","CC BY-SA 3.0"],"K":["Cotrim C, Loureiro M, Miranda R, Almeida S, Almeida A, Simoes O, Cordeiro P, Carrageta M. Should right ventricle dilatation during exercise have clinical implications in patients with chronic thromboembolic pulmonary hypertension? Cardiovasc Ultrasound 2007;5:50.","CC BY 2.0"]};
  var PIC = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3 L2.5 12.5 A6.5 6.5 0 0 0 13.5 12.5 Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.5 10.5 Q8 9 10.5 10.5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';
  var css = '' +
    '.us-row{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 2px}' +
    '.us-chip{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border:1px solid var(--line);border-radius:999px;background:var(--card);color:var(--ink);font:inherit;font-size:14px;line-height:1.25;cursor:pointer;text-align:left}' +
    '.us-chip svg{flex:none;color:var(--accent)}' +
    '.us-scrim{position:fixed;inset:0;background:var(--scrim);z-index:40}' +
    '.us-sheet{position:fixed;left:0;right:0;bottom:0;z-index:41;max-height:92vh;overflow:auto;background:var(--card);color:var(--ink);border:1px solid var(--line);border-bottom:0;border-radius:14px 14px 0 0;padding:6px 16px 24px;max-width:640px;margin:0 auto;font-family:var(--sans);overscroll-behavior:contain}' +
    '.us-sheet[hidden],.us-scrim[hidden]{display:none}' +
    '.us-hd{display:flex;align-items:center;justify-content:space-between;gap:12px;position:sticky;top:0;background:var(--card);padding:6px 0 8px;z-index:1}' +
    '.us-hd h2{font-size:17px;margin:0;line-height:1.3}' +
    '.us-x{min-width:44px;min-height:44px;border:1px solid var(--line);border-radius:999px;background:var(--card);color:var(--ink);font:inherit;font-size:20px;cursor:pointer}' +
    '.us-seg{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}' +
    '.us-seg button{min-height:44px;padding:0 14px;border:1px solid var(--line);border-radius:999px;background:var(--card);color:var(--ink);font:inherit;font-size:14px;cursor:pointer}' +
    '.us-seg button[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}' +
    '.us-fig{margin:0 0 16px}' +
    '.us-scr{position:relative;background:var(--us-bg);border-radius:12px;overflow:hidden;aspect-ratio:4/3;display:flex;align-items:center;justify-content:center}' +
    '.us-scr video,.us-scr img{width:100%;height:100%;object-fit:contain;display:block}' +
    '.us-play{position:absolute;inset:0;width:100%;border:0;background:transparent;cursor:pointer;color:var(--us-ink)}' +
    '.us-play i{position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;border:2px solid var(--us-ink);background:var(--us-halo);opacity:.86}' +
    '.us-play i:after{content:"";position:absolute;left:22px;top:17px;border-style:solid;border-width:11px 0 11px 17px;border-color:transparent transparent transparent var(--us-ink)}' +
    '.us-fig.playing .us-play i{opacity:0}' +
    '.us-fig figcaption{font-size:15px;line-height:1.45;margin-top:8px}' +
    '.us-tag{display:inline-block;font-family:var(--mono);font-size:12px;letter-spacing:.02em;padding:1px 8px;border-radius:999px;border:1px solid var(--line);color:var(--muted);margin-right:8px}' +
    '.us-tag.w{color:var(--warn);border-color:var(--warn);background:var(--warnbg)}' +
    '.us-by{display:block;font-family:var(--mono);font-size:12px;color:var(--muted);margin-top:4px}' +
    '.us-note{font-size:13px;color:var(--muted);margin:4px 0 0}' +
    '@media (min-width:700px){.us-sheet{bottom:24px;border-radius:14px;border-bottom:1px solid var(--line)}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function parse(spec) {
    return spec.split(';').map(function (g) {
      g = g.trim(); if (!g) return null;
      var i = g.indexOf(':'), label = i > -1 ? g.slice(0, i).trim() : '', ids = (i > -1 ? g.slice(i + 1) : g).split(',').map(function (x) { return x.trim(); }).filter(function (x) { return MEDIA[x]; });
      return ids.length ? { label: label, ids: ids } : null;
    }).filter(Boolean);
  }
  function shortBy(k) {
    var c = CREDIT[k][0];
    if (k === 'C') return 'CardioNetworks ECHOpedia';
    if (c.indexOf('Wikimedia') > -1) return c.split(',')[0];
    var first = c.split('.')[0].split(',')[0];
    return first + (c.split('.')[0].indexOf(',') > -1 ? ' et al.' : '');
  }
  function fig(id) {
    var m = MEDIA[id], warn = /Refer|Abnormal|Flag|Look-alike/.test(m[1]);
    var scr = m[0] === 'v'
      ? '<video muted loop playsinline preload="none" poster="' + BASE + id + '.jpg" src="' + BASE + id + '.mp4" aria-label="' + esc(m[2]) + '"></video><button type="button" class="us-play" aria-label="Play or pause clip"><i></i></button>'
      : '<img loading="lazy" src="' + BASE + id + '.jpg" alt="' + esc(m[2]) + '">';
    return '<figure class="us-fig"><div class="us-scr">' + scr + '</div><figcaption><span class="us-tag' + (warn ? ' w' : '') + '">' + esc(m[1]) + (m[0] === 'i' ? ' · still' : ' · clip') + '</span>' + esc(m[2]) +
      '<span class="us-by">' + esc(shortBy(m[3])) + ' · ' + esc(CREDIT[m[3]][1]) + '</span></figcaption></figure>';
  }

  var scrim, sheet, title, seg, body, opener, groups = [];
  function build() {
    scrim = document.createElement('div'); scrim.className = 'us-scrim'; scrim.hidden = true;
    sheet = document.createElement('div'); sheet.className = 'us-sheet'; sheet.hidden = true;
    sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-labelledby', 'us-title');
    sheet.innerHTML = '<div class="us-hd"><h2 id="us-title"></h2><button type="button" class="us-x" aria-label="Close">×</button></div><div class="us-seg" role="group" aria-label="Finding"></div><div class="us-body"></div>' +
      '<p class="us-note">Real scans from open-access teaching articles. One example of each finding; real patients vary.</p>';
    document.body.appendChild(scrim); document.body.appendChild(sheet);
    title = sheet.querySelector('h2'); seg = sheet.querySelector('.us-seg'); body = sheet.querySelector('.us-body');
    scrim.addEventListener('click', close);
    sheet.querySelector('.us-x').addEventListener('click', close);
    seg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) show(+b.dataset.i); });
    body.addEventListener('click', function (e) {
      var b = e.target.closest('.us-play'); if (!b) return;
      var f = b.closest('.us-fig'), v = f.querySelector('video');
      if (v.paused) { stop(v); var p = v.play(); f.classList.add('playing'); if (p && p.catch) p.catch(function () { f.classList.remove('playing'); }); }
      else { v.pause(); f.classList.remove('playing'); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) close(); });
  }
  function stop(except) {
    if (!body) return;
    Array.prototype.forEach.call(body.querySelectorAll('video'), function (v) { if (v !== except && !v.paused) { v.pause(); v.closest('.us-fig').classList.remove('playing'); } });
  }
  function show(i) {
    stop();
    Array.prototype.forEach.call(seg.children, function (b) { b.setAttribute('aria-pressed', String(+b.dataset.i === i)); });
    body.innerHTML = groups[i].ids.map(fig).join('');
  }
  function open(chip) {
    if (!sheet) build();
    groups = parse(chip.getAttribute('data-us')); if (!groups.length) return;
    opener = chip;
    title.textContent = chip.getAttribute('data-us-title') || chip.textContent.trim();
    seg.hidden = groups.length < 2;
    seg.innerHTML = groups.map(function (g, i) { return '<button type="button" data-i="' + i + '" aria-pressed="false">' + esc(g.label || ('Scan ' + (i + 1))) + '</button>'; }).join('');
    show(0);
    scrim.hidden = false; sheet.hidden = false; sheet.scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
    sheet.querySelector('.us-x').focus();
  }
  function close() {
    stop(); body.innerHTML = '';
    scrim.hidden = true; sheet.hidden = true;
    document.documentElement.style.overflow = '';
    if (opener && opener.focus) opener.focus();
  }
  function decorate(root) {
    Array.prototype.forEach.call((root || document).querySelectorAll('[data-us]:not([data-us-ok])'), function (c) {
      c.setAttribute('data-us-ok', '');
      if (c.classList.contains('us-chip') && !c.querySelector('svg')) c.insertAdjacentHTML('afterbegin', PIC);
    });
  }
  function credits() {
    var used = {};
    Array.prototype.forEach.call(document.querySelectorAll('[data-us]'), function (c) { parse(c.getAttribute('data-us')).forEach(function (g) { g.ids.forEach(function (id) { used[MEDIA[id][3]] = 1; }); }); });
    var keys = Object.keys(used); if (!keys.length) return;
    var host = document.querySelector('footer details.disc') || document.querySelector('footer'); if (!host) return;
    var p = host.querySelector('.us-credits');
    if (!p) { p = document.createElement('p'); p.className = 'us-credits'; host.appendChild(p); }
    var txt = 'Ultrasound images (via Wikimedia Commons or the journal, cropped, trimmed and re-encoded): ' + keys.sort().map(function (k) { return CREDIT[k][0] + ' ' + CREDIT[k][1] + '.'; }).join(' ') + ' Adapted files keep their source licence (CC BY-SA files are shared under CC BY-SA).';
    if (p.textContent !== txt) p.textContent = txt;
  }
  document.addEventListener('click', function (e) { var c = e.target.closest && e.target.closest('[data-us]'); if (c) { e.preventDefault(); open(c); } });
  decorate(); credits();
  // Tools that draw cards after input get chips decorated as they appear.
  if (window.MutationObserver) new MutationObserver(function () { decorate(); credits(); }).observe(document.body, { childList: true, subtree: true });
  window.btUS = { open: open, media: MEDIA, credit: CREDIT, refresh: function () { decorate(); credits(); } };
})();

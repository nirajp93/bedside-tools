#!/usr/bin/env node
/* Diagram label check, for moving a tool's drawings to 12 px labels (docs/design.md, Type and shape).
     python3 -m http.server 8000 &      then
     node scripts/check-labels.mjs http://localhost:8000 <slug> [slug ...]
   Opens each tool at 390 px, clicks through its tabs, buttons and figure states, and lists SVG labels that
   leave the drawing, have under 3 units of room in the box they sit in, or collide with another label.
   Slow (a few minutes a tool); not part of CI. Set CHROME_PATH to use an installed Chrome. */
import { chromium } from 'playwright';
const [,, base, ...slugs] = process.argv;
const b = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
const p = await ctx.newPage();

const CHECK = () => {
  const out = [];
  const vis = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  [...document.querySelectorAll('svg')].filter(vis).forEach(svg => {
    if (svg.closest('.bt-bar') || !svg.querySelector('text')) return;
    const vb = svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.width ? svg.viewBox.baseVal : null;
    const id = (svg.closest('[id]') || {}).id || '';
    const scale = vb ? svg.getBoundingClientRect().width / vb.width : 1;
    const texts = [...svg.querySelectorAll('text')].filter(t => t.textContent.trim() && t.getComputedTextLength() > 0);
    const rects = [...svg.querySelectorAll('rect')].map(r => ({ r, bb: r.getBBox() })).filter(o => o.bb.width > 8 && o.bb.height > 8);
    const boxes = [];
    texts.forEach(t => {
      if (t.closest('[transform*="rotate"]') || t.getAttribute('transform')) return;
      let bb; try { bb = t.getBBox(); } catch (e) { return; }
      const ctm = t.getCTM(), sctm = svg.getCTM();
      // bbox in svg user space (ignore nested translate by mapping corners)
      const m = sctm.inverse().multiply(ctm);
      const x0 = m.a * bb.x + m.e, y0 = m.d * bb.y + m.f, x1 = x0 + bb.width * m.a, y1 = y0 + bb.height * m.d;
      const box = { x0, y0, x1, y1, s: t.textContent.trim().slice(0, 40), fs: getComputedStyle(t).fontSize };
      boxes.push(box);
      if (vb && (x0 < vb.x - 0.5 || x1 > vb.x + vb.width + 0.5)) out.push(`${id} | "${box.s}" leaves the drawing (${x0.toFixed(0)}..${x1.toFixed(0)} of ${vb.width})`);
      // the smallest rect containing the text's centre
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      const host = rects.filter(o => { const rm = sctm.inverse().multiply(o.r.getCTM()); const rx = rm.a * o.bb.x + rm.e, ry = rm.d * o.bb.y + rm.f; o.X0 = rx; o.Y0 = ry; o.X1 = rx + o.bb.width * rm.a; o.Y1 = ry + o.bb.height * rm.d; return cx > o.X0 && cx < o.X1 && cy > o.Y0 && cy < o.Y1; })
        .sort((a, c) => (a.X1 - a.X0) * (a.Y1 - a.Y0) - (c.X1 - c.X0) * (c.Y1 - c.Y0))[0];
      if (host && vb && (host.X1 - host.X0) < vb.width * 0.9 && (x0 < host.X0 + 3 || x1 > host.X1 - 3)) out.push(`${id} | "${box.s}" has under 3 units of room in its box (${Math.min(x0 - host.X0, host.X1 - x1).toFixed(1)})`);
    });
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i], c = boxes[j];
      const w = Math.min(a.x1, c.x1) - Math.max(a.x0, c.x0), h = Math.min(a.y1, c.y1) - Math.max(a.y0, c.y0);
      if (w > 1 && h > 2) out.push(`${id} | "${a.s}" collides with "${c.s}"`);
    }
  });
  return out;
};

for (const slug of slugs) {
  const found = new Map();
  const note = arr => arr.forEach(s => found.set(s, (found.get(s) || 0) + 1));
  const load = async () => { await p.goto(`${base}/${slug}/`, { waitUntil: 'networkidle' }); await p.waitForTimeout(200); };
  await load();
  const nTabs = await p.$$eval('[role="tab"]', a => a.length);
  for (let ti = 0; ti < Math.max(1, nTabs); ti++) {
    await load();
    const clickTab = async () => { if (nTabs) { await p.locator('[role="tab"]').nth(ti).click(); await p.waitForTimeout(150); } };
    await clickTab();
    await p.evaluate(() => document.querySelectorAll('details').forEach(d => d.open = true));
    note(await p.evaluate(CHECK));
    const nb = await p.$$eval('main button, body > div button, section button', bs => bs.filter(x => x.offsetParent && !x.closest('.bt-bar') && x.getAttribute('role') !== 'tab').length);
    for (let bi = 0; bi < Math.min(nb, 120); bi++) {
      try {
        const btns = p.locator('button:visible').filter({ hasNot: p.locator('[role="tab"]') });
        const handles = await p.$$('button');
        const vis = [];
        for (const h of handles) if (await h.evaluate(x => !!x.offsetParent && !x.closest('.bt-bar') && x.getAttribute('role') !== 'tab' && !x.closest('footer'))) vis.push(h);
        if (bi >= vis.length) break;
        await vis[bi].click({ timeout: 1000 });
        await p.waitForTimeout(120);
        note(await p.evaluate(CHECK));
        // figure sheet open? step through its states
        const states = await p.$$('.sbtn, [data-s]');
        for (const st of states) { if (await st.evaluate(x => !!x.offsetParent)) { await st.click({ timeout: 1000 }).catch(() => {}); await p.waitForTimeout(80); note(await p.evaluate(CHECK)); } }
        await p.keyboard.press('Escape');
      } catch (e) { /* element went away; continue */ }
    }
  }
  console.log(`\n== ${slug}: ${found.size} finding(s)`);
  [...found.keys()].sort().forEach(k => console.log('  ' + k));
}
await b.close();

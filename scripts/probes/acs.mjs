import assert from 'node:assert/strict';

// NSTE-ACS, early PCI. Prasugrel US prescribing information, section 2.
export default async function verify(page) {
  for (const [id, value] of Object.entries({age:'62', wt:'70', crcl:'85'}))
    await page.locator('#' + id).fill(value);
  const cyp = page.locator('input[data-t="cyp"]');
  const card = page.locator('#c-p2y12');
  async function expectCard(drugs, caution) {
    const text = await card.innerText();
    assert.match(text, drugs);
    assert.equal((text.match(/coronary anatomy/gi) || []).length, caution ? 1 : 0, text);
  }
  await expectCard(/Ticagrelor or prasugrel/i, true);
  await cyp.check();
  await expectCard(/\nPrasugrel\n/, true);
  await cyp.uncheck();
  await expectCard(/Ticagrelor or prasugrel/i, true);
  await page.locator('input[data-t="stroke"]').check();
  await expectCard(/\nTicagrelor\n/, false);

  // Plavix prescribing information, contraindications and CYP2C19 inhibitors.
  const flag = key => page.locator('input[data-t="'+key+'"]');
  await flag('stroke').uncheck();
  await flag('omep').check();
  assert.doesNotMatch(await card.innerText(), /avoid omeprazole/i);
  await flag('oac').check();
  assert.match(await card.innerText(), /avoid omeprazole or esomeprazole/i);
  await flag('omep').uncheck();
  assert.doesNotMatch(await card.innerText(), /avoid omeprazole/i);
  const summary = page.locator('#hrows');
  assert.match(await summary.innerText(), /triple therapy/i);
  for (const oac of [true,false]) {
    await flag('oac').setChecked(oac);
    await flag('bleed').check();
    assert.match(await summary.innerText(), /active bleeding/i);
    assert.doesNotMatch(await summary.innerText(), /triple therapy|1 to 4 weeks/i);
    assert.equal(await page.locator('#herofig svg').count(),0);
    assert.doesNotMatch(await page.locator('#out').innerText(), /triple therapy|mg daily|mg now|1 to 4 weeks/i);
    await flag('bleed').uncheck();
    assert.equal(await page.locator('#herofig svg').count(),1);
    assert.equal(/triple therapy/i.test(await summary.innerText()),oac);
  }
  const failures = await page.evaluate(() => {
    const bad = [];
    for (const type of ['nste','stemi']) for (const strat of ['pci','late','med','lysis','cabg']) {
      if (type==='nste' ? strat==='lysis' : strat==='late') continue;
      for (const oac of [true,false]) {
        const cards = decide({type,strat,age:70,wt:75,crcl:70,bleed:true,oac}).cards;
        if (cards.some(c=>c.list && c.list.length) || cards[3].path) bad.push([type,strat,oac]);
      }
    }
    return bad;
  });
  assert.deepEqual(failures,[]);
}

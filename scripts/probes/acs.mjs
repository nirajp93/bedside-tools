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
}

import assert from 'node:assert/strict';

// NICE NG234, Box 1, 1.3.2, 1.4.1 and 1.5.2–3. Separate current function
// from a change in gait. Another neurological flag always takes priority.
export default async function verify(page) {
  const choice = (group, value) => page.locator('[data-g="'+group+'"] [data-v="'+value+'"]');
  const answer = () => page.locator('#cord-answer').innerText();
  await page.locator('#p-night').uncheck();
  for (const box of await page.locator('#cord-in input[type=checkbox]').all()) await box.uncheck();
  if (await choice('ca','known').getAttribute('aria-pressed') !== 'true') await choice('ca','known').click();
  await page.locator('#p-night').check();
  await choice('walk','no').click();
  assert.doesNotMatch(await answer(), /within 1 week|no neurological symptoms/i);
  assert.match(await answer(), /assess now/i);
  await choice('change','new').press('Space');
  assert.match(await answer(), /oncological emergency/i);
  assert.match(await answer(), /within 24 hours/i);
  assert.match(await answer(), /immobili[sz]/i);
  await choice('change','stable').click();
  assert.match(await answer(), /within 1 week/i);
  await page.locator('#n-gait').check();
  assert.match(await answer(), /oncological emergency/i);
  await page.locator('#n-gait').uncheck();
  await choice('walk','aid').click();
  assert.doesNotMatch(await answer(), /within 1 week/i);
  await choice('change','unsure').click();
  assert.match(await answer(), /assess now/i);
  await page.locator('#p-night').uncheck();
  await choice('change','new').click();
  assert.match(await answer(), /oncological emergency/i);
  await choice('ca','none').click();
  assert.match(await answer(), /emergency spinal imaging/i);
  await choice('walk','walks').click();
  assert.equal(await choice('change','stable').isVisible(), false);
  assert.match(await answer(), /tick the symptoms/i);
  const cases = await page.evaluate(() => {
    const results = [];
    for (const ca of ['known', 'none', null]) for (const walk of ['no', 'aid'])
      for (const pain of [[], ['p-night']]) for (const change of [null,'unsure','new','stable'])
        for (const neuro of [[], ...['n-gait','n-weak','n-sens','n-sph','n-rad','n-sig'].map(v=>[v])]) {
          const o = window.__cord({ca,walk,neuro,pain,change});
          results.push({ca,walk,neuro,pain,change,kind:o.kind});
        }
    return results;
  });
  for (const c of cases) {
    const expected = c.neuro.length || c.change==='new' ? (c.ca==='none'?'noca':'mscc')
      : c.change!=='stable' ? 'clarify' : c.pain.length ? 'mets' : 'empty';
    assert.equal(c.kind, expected, JSON.stringify(c));
  }
}

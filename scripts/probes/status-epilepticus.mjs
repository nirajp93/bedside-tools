import assert from 'node:assert/strict';

// Hirsch et al., PMID 29399791. Do not infer NORSE from treatment stage alone.
export default async function verify(page) {
  const stage = page.locator('#rungs button');
  await stage.nth(3).click();
  const plan = page.locator('#plan-out');
  const text = await plan.innerText();
  assert.doesNotMatch(text, /No cause found: start first-line immunotherapy/i);
  assert.match(text, /new.onset refractory/i);
  assert.match(text, /no active epilepsy/i);
  assert.match(text, /structural, toxic or metabolic cause/i);
  assert.match(text, /only if.{0,65}NORSE/i);
  assert.match(text, /common infections/i);
  assert.match(text, /tertiary epilepsy or neurocritical care center/i);
  await stage.nth(2).click();
  assert.doesNotMatch(await plan.innerText(), /immunotherapy/i);
  await stage.nth(3).click();
  assert.equal((await plan.innerText()).match(/immunotherapy/gi)?.length, 1);

  // Do not offer an immediate IV-only plan when access is unavailable.
  await page.click('#t-prac');
  await page.click('button[data-load="0"]');
  const noIV = page.locator('#tseg [data-t="noiv"]');
  assert.equal(await noIV.getAttribute('aria-pressed'),'true');
  assert.match(await plan.innerText(), /midazolam.*IM now/i);
  await page.click('#seeseg [data-see="ncs"]');
  for (let level=0;level<3;level++) {
    // No selected rung means no drug given. The first button means one given.
    if (level) await stage.nth(level-1).click();
    const output = await plan.innerText();
    assert.match(output,/no IV access/i);
    assert.match(output,/EEG now/i);
    assert.doesNotMatch(output,/IV now|load a second-line drug while you wait|midazolam.*IM now/i);
  }
  await stage.nth(0).click();
  await stage.nth(0).click();
  assert.equal(await stage.nth(0).getAttribute('aria-pressed'),'false');
  await noIV.press('Space');
  assert.match(await plan.innerText(), /lorazepam.*IV now/i);
  await noIV.press('Space');
  assert.doesNotMatch(await plan.innerText(), /lorazepam.*IV now/i);
}

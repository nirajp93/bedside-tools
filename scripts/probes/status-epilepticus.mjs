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
}

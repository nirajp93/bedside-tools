import assert from 'node:assert/strict';

// ASH 2020 transfusion support, recommendation 4. Suspected hyperhemolysis
// must take precedence over low reticulocytes in the bedside summary.
export default async function verify(page) {
  const toggle = v => page.locator('[data-multi="hx"] [data-v="'+v+'"]').press('Space');
  const summary = page.locator('#herodp');
  await page.locator('#reset').click();
  await page.fill('#base','9');
  await page.fill('#hbnow','6');
  await page.locator('[data-k="retic"] [data-v="low"]').click();
  await toggle('tx3');
  await toggle('below');
  for (const hb of ['6','7','7.5','8.5','']) {
    await page.fill('#hbnow', hb);
    for (const el of [summary, page.locator('#plan')]) {
      const text = await el.innerText();
      assert.match(text, /suspected hyperhemolysis/i);
      assert.match(text, /life-threatening anemia with ongoing hemolysis/i);
      assert.doesNotMatch(text, /transfuse to a safe level|uncomplicated crisis/i);
    }
  }
  await page.fill('#hbnow','6');
  await toggle('below');
  assert.match(await summary.innerText(), /delayed hemolytic/i);
  await toggle('tx3');
  assert.doesNotMatch(await summary.innerText(), /suspected hyperhemolysis|transfuse to a safe level/i);
  await toggle('below');
  await toggle('tx3');
  assert.match(await summary.innerText(), /suspected hyperhemolysis/i);
}

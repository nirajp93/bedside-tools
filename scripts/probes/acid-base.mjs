import assert from 'node:assert/strict';

export default async function verify(page) {
  const trigger = page.locator('.bt-lab-row button').first();
  const sheet = page.locator('.bt-lab-sheet');
  await trigger.click();
  await sheet.locator('textarea').fill('pH 7.35\nNa 140\nK 4.1');
  await sheet.locator('[data-act=read]').click();
  await sheet.locator('.bt-lab-item').first().waitFor();
  for (const key of ['Tab', 'Shift+Tab']) {
    for (let i=0;i<10;i++) {
      await page.keyboard.press(key);
      assert.ok(await sheet.evaluate(el => el.contains(document.activeElement)), 'Focus escaped on ' + key);
    }
  }
  await page.keyboard.press('Escape');
  await sheet.waitFor({state:'detached'});
  assert.ok(await trigger.evaluate(el => el === document.activeElement));
  await trigger.click();
  assert.equal(await sheet.locator('textarea').inputValue(), '');
  await sheet.locator('textarea').fill('Na 141');
  await sheet.locator('[data-act=read]').click();
  await sheet.locator('[data-act=fill]').click();
  await sheet.waitFor({state:'detached'});
  assert.equal(await page.locator('input[data-lab="na"]').first().inputValue(), '141');
}

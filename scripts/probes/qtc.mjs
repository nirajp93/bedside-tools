import assert from 'node:assert/strict';

export default async function verify(page) {
  await page.locator('#t-learn').click();
  const image = page.locator('#learn-ap .plate img').first();
  await image.scrollIntoViewIfNeeded();
  await image.evaluate(el => el.decode());
  for (const width of [320,390,1100]) {
    await page.setViewportSize({width,height:844});
    const box = await image.boundingBox();
    assert.ok(box.width > 0 && box.x >= 0 && box.x + box.width <= width, 'Clipped image at '+width);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  }
}

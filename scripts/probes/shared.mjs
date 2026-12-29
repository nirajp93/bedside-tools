import assert from 'node:assert/strict';

export default async function verify(page, slug) {
  await page.setViewportSize({width:320,height:720});
  await page.evaluate(() => document.fonts.ready);
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  assert.ok(width <= 321, slug + ' scrolls horizontally at 320 px ('+width+' px)');
}

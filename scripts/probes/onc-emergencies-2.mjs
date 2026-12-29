import checkWalking from './cord-walking.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

export default async function verify(page) {
  await checkWalking(page);
  const images = JSON.parse(readFileSync(new URL('../../offline-images.json', import.meta.url)));
  assert.ok(images.includes('/media/onc-emergencies-2/mscc-axial.webp'), 'Missing offline cord diagram');
  await page.locator('#t-brain').click();
  const severe = page.locator('#brain-sx [data-v="sev"]');
  await severe.press('Space');
  assert.equal(await severe.getAttribute('aria-pressed'), 'true');
  for (const width of [320, 390, 430, 1100]) {
    await page.setViewportSize({width, height:844});
    await page.evaluate(() => document.fonts.ready);
    const box = await severe.boundingBox();
    assert.ok(box && box.x >= 0 && box.x + box.width <= width && box.height >= 44,
      'Selected symptom must fit at ' + width + ' px');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
}

import assert from 'node:assert/strict';

// Public CI uses no private endpoint or credentials.
export default async function verify(page, base){
  const external = [];
  await page.route('**/*', r => {
    const url = new URL(r.request().url());
    if (url.origin === base) return r.continue();
    external.push(url.origin);
    return r.abort();
  });
  await page.goto(base + '/');
  const link = page.locator('#navPrivate');
  assert.equal(await link.count(), 1);
  assert.equal(await link.isVisible(), false);
  for (const suffix of ['', '#prepare', '#connect=wrong.example.ts.net', '#connect=wrong.example.ts.net@invalid.example', '#save=wrong.example.ts.net']){
    await page.goto(base + '/my-tools.html' + suffix, { waitUntil:'commit' });
    await page.waitForURL(base + '/', {timeout:5000});
    assert.equal(await page.evaluate(() => localStorage.getItem('bt-private-host')), null);
    assert.equal(await link.isVisible(), false);
  }
  assert.deepEqual(external, []);
  // A simulated shortcut must not push the public tool count off the phone.
  await page.evaluate(() => localStorage.setItem('bt-private-host','wrong.example.ts.net'));
  await page.reload();
  await link.waitFor({timeout:3000});
  for(const width of [320,390]){
    await page.setViewportSize({width,height:760});
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  }
  await link.click();
  await page.waitForURL(base + '/', { timeout:5000 });
  assert.deepEqual(external, []);
}

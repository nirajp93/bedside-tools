import assert from 'node:assert/strict';

// Acyclovir injection, DailyMed b1bb347d-74f4-4976-8450-a375a271718f, Table 5.
// Fixed example gives BSA 1.73 m² and indexed CrCl = 86.5 / creatinine.
// Independent expectations on each side of all three cutoffs, including equality.
export default async function verify(page) {
  const tests = [
    ['8.66','50%','q24h'], ['8.65','50%','q24h'], ['8.64','100%','q24h'],
    ['3.47','100%','q24h'], ['3.46','100%','q24h'], ['3.45','100%','q12h'],
    ['1.74','100%','q12h'], ['1.73','100%','q12h'], ['1.72','100%','q8h']
  ];
  await page.locator('#sexseg button[data-v="m"]').click();
  for (const [id,value] of Object.entries({age:'40',ht:'173',wt:'62.28'}))
    await page.locator('#'+id).fill(value);
  const failures = [];
  for (const [scr,share,interval] of tests) {
    await page.locator('#scr').fill(scr);
    await page.locator('#t-drugs').click();
    const text = await page.locator('#drug-acyclovir .ansl').innerText();
    if (!text.includes('Share of the dose: '+share) || !text.includes('Interval: '+interval))
      failures.push('Scr '+scr+' expected '+share+' '+interval+', saw '+text);
    await page.locator('#t-est').click();
  }
  assert.deepEqual(failures, []);
}

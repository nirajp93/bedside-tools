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

  // Lovenox US label §2.3, Table 1. At 40 years and 64.8 kg the
  // Cockcroft-Gault value is 90 / creatinine for this adult male.
  await page.fill('#wt','64.8');
  for (const [scr, below] of [['3.04',true],['3.0001',true],['3',false],['2.99',false]]) {
    await page.fill('#scr',scr);
    await page.locator('#t-drugs').click();
    const card = page.locator('#drug-enoxaparin');
    const treatment = await card.locator('.ansl').innerText();
    assert.match(treatment, below ? /1 mg\/kg daily/ : /1 mg\/kg every 12 h/);
    if (below) assert.doesNotMatch(await card.locator('.val').innerText(), /CrCl 30 mL/);
    await page.locator('#t-est').click();
  }
  async function checkApixaban(pattern, blocked) {
    await page.locator('#t-drugs').click();
    const card = page.locator('#drug-apixaban');
    assert.match(await card.locator('.ansl').innerText(), pattern);
    if (blocked) assert.doesNotMatch(await card.textContent(), /mg twice daily|no renal dose change/i);
    await page.locator('#t-est').click();
  }
  await checkApixaban(/5 mg twice daily/,false);
  await page.fill('#age','17');
  await checkApixaban(/adult|age 18/i,true);
  await page.fill('#age','40');
  await page.check('#unst');
  await checkApixaban(/changing/i,true);
  await page.uncheck('#unst');
  for (const [v, re] of [['crrt',/CRRT/],['pd',/peritoneal/i],['hd',/hemodialysis/i],['none',/5 mg twice daily/]]) {
    await page.locator('#dialseg [data-v="'+v+'"]').click();
    await checkApixaban(re, v==='crrt'||v==='pd');
    if (v==='hd') {
      await page.locator('#t-drugs').click();
      assert.doesNotMatch(await page.locator('#drug-gabapentin .ansl').innerText(), /maintenance by CrCl/i);
      await page.locator('#t-est').click();
    }
  }

  // Exercise both open and closed inequalities without confounding them
  // with the patient estimation equation. These test arithmetic only.
  const edges = await page.evaluate(() => {
    const cases = [];
    for (const d of DRUGS.filter(d=>d.th)) {
      for (const x of new Set(d.th.map(t=>t[0]))) {
        for (const delta of [-0.4,-0.0001,0,0.0001,0.4]) {
          const v = x + delta;
          const expected = d.th.filter(([t,op])=>op==='>' ? v<=t : v<t).length;
          const label = bandValue(d,v);
          const displayed = typeof label==='number' ? bandOf(d,label)===expected : label===(delta<0?'<':'>')+x;
          if (!displayed || bandOf(d,v)!==expected) cases.push([d.id,v,label]);
        }
      }
    }
    return cases;
  });
  assert.deepEqual(edges,[]);
}

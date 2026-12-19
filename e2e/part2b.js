  await page.goto(BASE);
  await page.evaluate(n => { localStorage.setItem('dc', JSON.stringify({ files: { 'nb.nb': n }, open: ['nb.nb'], act: 'nb.nb', fs: 15, mode: 2 })); }, NB);
  await page.reload();
  let clicked = false;
  const re2 = /sum 165\.5[\s\S]*top Food[\s\S]*lua cell\s+2[\s\S]*scm cell[\s\S]*clj cell[\s\S]*php cell/;
  const [okn, txtn] = await waitFor(page, re2, 240000, async (p) => {
    if (clicked) return;
    const fr = await (await p.$('#pf')).contentFrame();
    if (fr && await fr.$('text=Run all')) { await fr.click('text=Run all'); clicked = true; }
  });
  log((okn ? 'PASS ' : 'FAIL ') + 'notebook :: ' + txtn.replace(/\s+/g, ' ').slice(-260));

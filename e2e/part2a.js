(async () => {
  const browser = await pw.chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 900, height: 1200 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 120)));
  for (const [name, code, re, ms] of tests) {
    errs.length = 0;
    await page.goto(BASE);
    await page.evaluate(([n, c]) => { localStorage.setItem('dc', JSON.stringify({ files: { [n]: c }, open: [n], act: n, fs: 15, mode: 2 })); }, [name, code]);
    await page.reload();
    const [ok, txt] = await waitFor(page, re, ms);
    log((ok ? 'PASS ' : 'FAIL ') + name + ' :: ' + txt.replace(/\s+/g, ' ').slice(0, 110) + (ok || !errs.length ? '' : ' || ERR ' + errs[0]));
  }

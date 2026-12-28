(async () => {
  const browser = await pw.chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 900, height: 1200 } });
  const page = await ctx.newPage();
  const errs = [];
  const cons = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 140)));
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') cons.push(m.text().slice(0, 160)); });
  const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
  for (const [name, code, re, ms, sin] of tests) {
    if (only && !only.includes(name)) continue;
    errs.length = 0;
    cons.length = 0;
    await page.goto(BASE);
    await page.evaluate(([n, c, s]) => { localStorage.setItem('dc', JSON.stringify({ files: { [n]: c }, open: [n], act: n, fs: 15, mode: 2, stdin: s })); }, [name, code, sin || '']);
    await page.reload();
    const [ok, txt] = await waitFor(page, re, ms);
    log((ok ? 'PASS ' : 'FAIL ') + name + ' :: ' + txt.replace(/\s+/g, ' ').slice(0, 110) + (ok ? '' : ' || ERR ' + errs.slice(0, 3).join(' ; ') + ' || CONS ' + cons.slice(-4).join(' ; ')));
  }

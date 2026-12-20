  if (!only || only.includes('notebook')) {
    errs.length = 0;
    cons.length = 0;
    await page.goto(BASE);
    await page.evaluate(n => { localStorage.setItem('dc', JSON.stringify({ files: { 'nb.nb': n }, open: ['nb.nb'], act: 'nb.nb', fs: 15, mode: 2 })); }, NB);
    await page.reload();
    let clicked = false;
    const re2 = /sum 165\.5[\s\S]*top Food[\s\S]*lua cell\s+2[\s\S]*scm cell[\s\S]*clj cell[\s\S]*php cell/;
    const [okn, txtn] = await waitFor(page, re2, 240000, async (p) => {
      if (clicked) return;
      const fr = await (await p.$('#pf')).contentFrame();
      if (fr) {
        const hit = await fr.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => /Run all/.test(x.textContent)); if (b) { b.click(); return true; } return false; });
        if (hit) clicked = true;
      }
    });
    log((okn ? 'PASS ' : 'FAIL ') + 'notebook :: clicked=' + clicked + ' :: ' + txtn.replace(/\s+/g, ' ').slice(0, 300));
    if (!okn) {
      log('  ERR ' + errs.slice(0, 3).join(' ; ') + ' || CONS ' + cons.slice(-4).join(' ; '));
      try {
        const hh = await page.$('#pf');
        const fr = hh && await hh.contentFrame();
        const bh = fr ? await fr.evaluate(() => (document.body ? document.body.innerHTML.slice(0, 350) : 'NO BODY')) : 'NO FRAME';
        log('  HTML ' + bh.replace(/\s+/g, ' '));
      } catch (e) { log('  HTML unavailable'); }
    }
  }

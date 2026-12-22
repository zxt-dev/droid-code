  if (!only || only.includes('visibility')) {
    await page.goto(BASE);
    await page.evaluate(() => localStorage.setItem('dc', JSON.stringify({ files: { 'v.js': 'console.log("vis")' }, open: ['v.js'], act: 'v.js', fs: 15, mode: 2 })));
    await page.reload();
    await waitFor(page, /vis/, 30000);
    const hh = await page.$('#pf');
    const fr = await hh.contentFrame();
    const info = await fr.evaluate(() => {
      const s = document.querySelector('script');
      const cs = getComputedStyle(s);
      return cs.display + ' scriptHeight=' + s.getBoundingClientRect().height + ' bodyHeight=' + document.body.getBoundingClientRect().height + ' compat=' + document.compatMode;
    });
    log('INFO script visibility :: ' + info);
  }
  if (!only || only.includes('languages')) {
    await page.goto(BASE);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.click('#bM');
    await page.click('button:has-text("Languages")');
    await page.click('button:has-text("Lua")');
    const [okl, txtl] = await waitFor(page, /Hello from Lua/, 60000);
    log((okl ? 'PASS ' : 'FAIL ') + 'languages-menu :: ' + txtl.replace(/\s+/g, ' ').slice(0, 100));
  }
  await browser.close();
})().catch(e => {
  console.log('CRASH ' + String(e).slice(0, 300));
});

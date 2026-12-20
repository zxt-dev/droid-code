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

  await browser.close();
})().catch(e => {
  console.log('CRASH ' + String(e).slice(0, 300));
});

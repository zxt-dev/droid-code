  if (!only || only.includes('editor')) {
    const ed = async (files, act) => {
      await page.goto(BASE);
      await page.evaluate(([f, a]) => { localStorage.setItem('dc', JSON.stringify({ files: f, open: Object.keys(f), act: a, fs: 15, mode: 0 })); }, [files, act]);
      await page.reload();
      await page.waitForTimeout(1000);
    };
    await ed({ 'a.js': 'hello world', 'b.js': 'say hello there' }, 'a.js');
    await page.evaluate(() => { document.getElementById('q').value = 'hello'; document.querySelector('#fb button[title="Search all files"]').click(); });
    const sr = await page.evaluate(() => document.getElementById('sres').innerText);
    log((/a\.js:1/.test(sr) && /b\.js:1/.test(sr) ? 'PASS ' : 'FAIL ') + 'search-all :: ' + sr.replace(/\s+/g, ' ').slice(0, 100));
    await ed({ 'b.js': '1', 'src/a.js': '2' }, 'b.js');
    await page.evaluate(() => document.getElementById('bM').click());
    const tr = await page.evaluate(() => document.getElementById('list').innerText);
    log((/src/.test(tr) && /a\.js/.test(tr) ? 'PASS ' : 'FAIL ') + 'file-tree :: ' + tr.replace(/\s+/g, ' ').slice(0, 80));
    await ed({ 'x.js': 'function calculateTotal(){}\ncalc' }, 'x.js');
    await page.evaluate(() => { const t = document.getElementById('ta'); t.focus(); t.setSelectionRange(t.value.length, t.value.length); t.dispatchEvent(new Event('input')); });
    const au = await page.evaluate(() => { const a = document.getElementById('ac'); return a.style.display + ' ' + a.innerText; });
    log((/flex/.test(au) && /calculateTotal/.test(au) ? 'PASS ' : 'FAIL ') + 'autocomplete :: ' + au.replace(/\s+/g, ' ').slice(0, 80));
    await ed({ 'bad.js': 'let x = ;' }, 'bad.js');
    await page.waitForTimeout(4000);
    const lt = await page.evaluate(() => document.getElementById('lint').innerText);
    log((/Line 1/.test(lt) ? 'PASS ' : 'FAIL ') + 'error-check :: ' + lt.slice(0, 80));
    await ed({ 'f.js': 'const a=1;function f( ){return   a}' }, 'f.js');
    await page.evaluate(() => window.dcFormat());
    await page.waitForTimeout(7000);
    const ft = await page.evaluate(() => document.getElementById('ta').value);
    log((/const a = 1;/.test(ft) ? 'PASS ' : 'FAIL ') + 'format :: ' + ft.replace(/\s+/g, ' ').slice(0, 80));
  }

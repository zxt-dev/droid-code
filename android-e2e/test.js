const pw = require('/tmp/pwa/node_modules/playwright-core');
const JAVA = 'import java.util.*;\npublic class Main {\n  record P(String n, int s) {}\n  public static void main(String[] a) {\n    var l = List.of(new P("Ana", 90), new P("Ben", 75));\n    for (var p : l) System.out.println(p.n() + ": " + p.s());\n  }\n}\n';
const GO = 'package main\n\nimport "fmt"\n\nfunc main() {\n\tfor i := 1; i <= 3; i++ {\n\t\tfmt.Println("Go says", i)\n\t}\n}\n';
const CPP = '#include <iostream>\nusing namespace std;\nint main() { for (int i = 1; i <= 3; i++) cout << "C++ says " << i << endl; return 0; }\n';
const tests = [
  ['hello.js', 'console.log("js", 6*7)', /js 42/, null, 60000],
  ['Main.java', JAVA, /Ana: 90[\s\S]*Ben: 75/, 'Run Java', 150000],
  ['hello.go', GO, /Go says 3/, null, 120000],
  ['hello.cpp', CPP, /C\+\+ says 3/, null, 90000],
  ['hello.py', 'import numpy as np\nprint("np", np.array([1,2,3]).mean())', /np 2\.0/, null, 180000],
  ['hello.php', '<?php echo "php " . PHP_MAJOR_VERSION;', /php 8/, null, 120000],
  ['hello.rb', 'puts "rb #{6*7}"', /rb 42/, null, 120000],
];
async function frameText(page) {
  try {
    const h = await page.$('#pf');
    if (!h) return '';
    const fr = await h.contentFrame();
    if (!fr) return '';
    return await fr.evaluate(() => (document.body ? document.body.innerText : ''));
  } catch (e) { return ''; }
}
(async () => {
  const browser = await pw.chromium.connectOverCDP('http://127.0.0.1:9222');
  const page = browser.contexts()[0].pages()[0];
  console.log('PAGE ' + page.url());
  for (const [name, code, re, btn, ms] of tests) {
    await page.evaluate(([n, c]) => { localStorage.setItem('dc', JSON.stringify({ files: { [n]: c }, open: [n], act: n, fs: 15, mode: 2 })); }, [name, code]);
    await page.reload();
    let clicked = false, txt = '', ok = false;
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      txt = await frameText(page);
      if (btn && !clicked) {
        try {
          const h = await page.$('#pf');
          const fr = await h.contentFrame();
          const hit = await fr.evaluate(b => { const x = [...document.querySelectorAll('button')].find(y => y.textContent.includes(b)); if (x) { x.click(); return true; } return false; }, btn);
          if (hit) clicked = true;
        } catch (e) {}
      }
      if (re.test(txt)) { ok = true; break; }
      await page.waitForTimeout(1500);
    }
    console.log((ok ? 'PASS ' : 'FAIL ') + name + ' :: ' + txt.replace(/\s+/g, ' ').slice(0, 170));
  }
  await browser.close();
})().catch(e => { console.log('CRASH ' + String(e).slice(0, 300)); });

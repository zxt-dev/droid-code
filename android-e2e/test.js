const WebSocket = require('/tmp/pwa/node_modules/ws');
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
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const list = await (await fetch('http://127.0.0.1:9222/json')).json();
  const target = list.find(t => t.type === 'page');
  console.log('TARGET ' + (target && target.url));
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise(r => ws.on('open', r));
  let id = 0;
  const pend = {};
  const ctxs = {};
  ws.on('message', m => {
    const d = JSON.parse(m);
    if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; }
    else if (d.method === 'Runtime.executionContextCreated') { const c = d.params.context; if (c.auxData && c.auxData.isDefault) ctxs[c.auxData.frameId] = c.id; }
    else if (d.method === 'Runtime.executionContextDestroyed') { for (const k in ctxs) if (ctxs[k] === d.params.executionContextId) delete ctxs[k]; }
    else if (d.method === 'Runtime.executionContextsCleared') { for (const k in ctxs) delete ctxs[k]; }
  });
  const send = (method, params) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method: method, params: params || {} })); });
  await send('Page.enable');
  await send('Runtime.enable');
  const tree = await send('Page.getFrameTree');
  const mainId = tree.result.frameTree.frame.id;
  const evalMain = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); return r.result && r.result.result ? r.result.result.value : undefined; };
  const evalFrame = async (expr) => {
    const k = Object.keys(ctxs).find(x => x !== mainId);
    if (!k) return undefined;
    const r = await send('Runtime.evaluate', { expression: expr, contextId: ctxs[k], returnByValue: true });
    return r.result && r.result.result ? r.result.result.value : undefined;
  };
  console.log('NATIVE ' + (await evalMain('!!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform())')) + ' ONLINE ' + (await evalMain('navigator.onLine')));
  for (const [name, code, re, btn, ms] of tests) {
    const state = JSON.stringify({ files: { [name]: code }, open: [name], act: name, fs: 15, mode: 2 });
    await evalMain('localStorage.setItem("dc", ' + JSON.stringify(state) + ')');
    await send('Page.reload');
    await sleep(4000);
    let ok = false, txt = '', clicked = false;
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      txt = (await evalFrame('document.body ? document.body.innerText : ""')) || '';
      if (btn && !clicked) {
        const hit = await evalFrame('(() => { const x = [...document.querySelectorAll("button")].find(y => y.textContent.includes(' + JSON.stringify(btn) + ')); if (x) { x.click(); return true; } return false; })()');
        if (hit) clicked = true;
      }
      if (re.test(txt)) { ok = true; break; }
      await sleep(1500);
    }
    console.log((ok ? 'PASS ' : 'FAIL ') + name + ' :: ' + txt.replace(/\s+/g, ' ').slice(0, 170));
  }
  ws.close();
})().catch(e => { console.log('CRASH ' + String(e).slice(0, 300)); });

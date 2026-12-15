const { JSDOM } = require('/tmp/c/node_modules/jsdom');
const fs = require('fs');
const dom = new JSDOM('<!doctype html><body></body>', { runScripts: 'outside-only', pretendToBeVisual: true });
const w = dom.window;
const logs = [];
w.console.log = (...a) => logs.push(a.join(' '));
w.eval(fs.readFileSync('/tmp/c/node_modules/scittle/dist/scittle.js', 'utf8'));
console.log('scittle keys:', typeof w.scittle, w.scittle && Object.keys(w.scittle).join(','));
function run(code) {
  logs.length = 0;
  try {
    const r = w.scittle.core.eval_string(code);
    console.log('CODE=' + JSON.stringify(code.slice(0, 40)), 'LOGS=' + JSON.stringify(logs), 'RESULT=' + String(r), 'TYPE=' + typeof r);
  } catch (e) { console.log('ERR=' + String((e && e.message) || e).slice(0, 200)); }
}
run('(defn sq [x] (* x x)) (println "sq" (sq 7)) (mapv sq [1 2 3])');
run('(println "Hello from Clojure") (println (map inc [1 2 3]))');
run('(println (frequencies "hello")) {:a 1 :b [1 2]}');
run('(/ 1 0) (undefined-fn 1)');

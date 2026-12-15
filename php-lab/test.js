const proc = process;
globalThis.process = undefined;
globalThis.window = globalThis;
globalThis.self = globalThis;
require('/tmp/p/php-bundle.js');
(async () => {
  const P = globalThis.PHPWasm;
  console.log('exports:', Object.keys(P.loader).join(','));
  const url = 'http://127.0.0.1:8099/php_8_3.wasm';
  const rt = await P.loadPHPRuntime(Object.assign({}, P.loader, { dependencyFilename: url }), {});
  const php = new P.PHP(rt);
  const r = await php.run({ code: '<?php echo "Hello from PHP " . PHP_VERSION . "\\n"; foreach ([1,2,3] as $i) { echo $i, "\\n"; } echo strtoupper("ok");' });
  console.log('TEXT=' + JSON.stringify(r.text), 'ERR=' + JSON.stringify(r.errors));
  const r2 = await php.run({ code: '<?php echo intdiv(1, 0);' });
  console.log('FATAL TEXT=' + JSON.stringify(r2.text), 'ERR=' + JSON.stringify(r2.errors));
  proc.exit(0);
})().catch(e => { console.log('FAIL', String((e && e.stack) || e).slice(0, 700)); proc.exit(1); });

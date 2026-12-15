const path = require('path');
(async () => {
  const { loadPyodide } = require('/tmp/py/node_modules/pyodide');
  const py = await loadPyodide({ indexURL: '/tmp/py/idx/' });
  const code = 'import numpy as np\nimport pandas as pd\na = np.array([1, 2, 3, 4])\nprint("mean", a.mean(), "sum", a.sum())\ndf = pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]})\nprint(df.describe().loc["mean"].tolist())\nprint(df.head(2).to_string())\n';
  await py.loadPackagesFromImports(code);
  let out = '';
  py.setStdout({ batched: s => { out += s + ' | '; } });
  await py.runPythonAsync(code);
  console.log('OUT=' + out);
  console.log('loaded:', Object.keys(py.loadedPackages).join(','));
  process.exit(0);
})().catch(e => { console.log('FAIL', String((e && e.stack) || e).slice(0, 600)); process.exit(1); });

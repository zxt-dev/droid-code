module.exports.tests = [
  ['hello.js', 'console.log("js", 6*7)', /js 42/, 40000],
  ['hello.ts', 'const f = (n: number): number => n * 2;\nconsole.log("ts", f(21))', /ts 42/, 60000],
  ['hello.lua', 'print("lua", 6*7)', /lua\s+42/, 60000],
  ['hello.scm', '(display "scm ")\n(display (* 6 7))', /scm 42/, 60000],
  ['family.pro', 'parent(tom,bob).\nparent(bob,ann).\ngrand(X,Z) :- parent(X,Y), parent(Y,Z).\n?- grand(tom,W).', /W = ann/, 60000],
  ['hello.clj', '(println "clj" (map inc [1 2 3]))', /clj \(2 3 4\)/, 60000],
  ['hello.php', '<?php echo "php " . PHP_MAJOR_VERSION . "." . PHP_MINOR_VERSION;', /php 8\.3/, 90000],
  ['hello.py', 'print("py", sum(range(5)))', /py 10/, 120000],
  ['hello.sql', 'CREATE TABLE t(n INT);\nINSERT INTO t VALUES (1),(2),(3);\nSELECT sum(n) AS total FROM t;', /total[\s\S]*6/, 120000],
  ['page.html', '<h1>Hello page</h1><script>document.body.append(" js ok")</script>', /Hello page[\s\S]*js ok/, 40000],
  ['mix.html', '<script type="text/sql">CREATE TABLE g(n TEXT, s INT);INSERT INTO g VALUES(\'a\',3),(\'b\',4);SELECT * FROM g;</script>\n<script type="text/python">print("total", db.execute("select sum(s) from g").fetchone()[0])</script>', /total 7/, 120000],
  ['hello.rb', 'puts "rb #{6*7}"', /rb 42/, 150000],
  ['data.py', 'import numpy as np\nimport pandas as pd\nprint("np", np.array([1,2,3]).mean())\nprint(pd.DataFrame({"a":[1,2]}).sum().tolist())', /np 2\.0[\s\S]*\[3\]/, 180000],
  ['data.md', '# Title\n\nsome **bold**', /Title/, 40000],
  ['data.json', '{"a":[1,2,{"b":3}]}', /a/, 40000],
  ['data.csv', 'x,y\n1,2\n3,4', /x[\s\S]*y/, 40000],
];
module.exports.NB = '#%% sql\nCREATE TABLE exp(item TEXT, cost REAL);\nINSERT INTO exp VALUES(\'Food\',120.5),(\'Bus\',45);\nSELECT * FROM exp;\n#%% python\nprint("sum", db.execute("select sum(cost) from exp").fetchone()[0])\n#%% js\nconst r = await sql("select item from exp order by cost desc limit 1");\nconsole.log("top", r[0].item)\n#%% lua\nprint("lua cell", 1+1)\n#%% scm\n(display "scm cell")\n#%% clj\n(println "clj cell")\n#%% php\necho "php cell";\n';

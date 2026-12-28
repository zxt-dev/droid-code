const BIN={},BINX=/^(glb|stl|png|jpe?g|gif|webp|bmp|ico|mp3|wav|ogg|mp4|webm)$/;
const J=v=>JSON.stringify(v).replace(/</g,'\\u003c');
const DK='<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><style>body{margin:0;padding:12px;background:#0d1117;color:#e6edf3;font:15px system-ui,sans-serif}a{color:#58a6ff}pre,code{background:#161b22;border-radius:6px}pre{padding:10px;overflow:auto;white-space:pre-wrap}table{border-collapse:collapse}td,th{border:1px solid #30363d;padding:6px 10px}summary{cursor:pointer}</style>';
const SC=u=>'<script src="'+u+'"></script>',JS=s=>'<script>'+s+'</script>';
const CDN={react:'https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js',dom:'https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js',babel:'https://cdn.jsdelivr.net/npm/@babel/standalone@7.26.4/babel.min.js',marked:'https://cdnjs.cloudflare.com/ajax/libs/marked/12.0.2/marked.min.js',mermaid:'https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js',py:'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js',three:'https://cdn.jsdelivr.net/npm/three@0.128.0/'};
const ERRJS=String.raw`onerror=function(m,s,l){var d=document.createElement("div");d.style.cssText="position:fixed;left:0;right:0;bottom:0;background:#b62324;color:#fff;font:12px monospace;padding:6px 10px;z-index:99999;white-space:pre-wrap";d.textContent="Error: "+m+" (line "+l+")";(document.body||document.documentElement).appendChild(d)};`;
const CONS=String.raw`var o=document.getElementById("o");function w(t,c){var d=document.createElement("div");d.style.color=c||"inherit";d.textContent=t;o.appendChild(d)}console.log=function(){w([].map.call(arguments,function(x){return typeof x==="object"?JSON.stringify(x,null,1):String(x)}).join(" "))};console.error=function(){w([].join.call(arguments," "),"#ff7b72")};onerror=function(m,s,l){w("Error: "+m+" (line "+l+")","#ff7b72")};`;
const TREE=String.raw`var t=__T__;function R(v,k){var p=k===undefined?"":"<span style=color:#79c0ff>"+k+"</span>: ";if(v&&typeof v==="object"){var a=Array.isArray(v),en=Object.entries(v);return "<details open style=margin-left:14px><summary>"+p+(a?"["+en.length+"]":"{"+en.length+"}")+"</summary>"+en.map(function(x){return R(x[1],x[0])}).join("")+"</details>"}return "<div style=margin-left:28px>"+p+"<span style=color:"+(typeof v==="string"?"#a5d6ff":"#ff7b72")+">"+String(typeof v==="string"?JSON.stringify(v):v).replace(/</g,"&lt;")+"</span></div>"}
try{document.getElementById("o").innerHTML=R(JSON.parse(t))}catch(x){document.getElementById("o").innerHTML="<pre style=color:#ff7b72>"+x.message+"</pre>"}`;
const PY=String.raw`(async function(){var o=document.getElementById("o"),t="";try{var p=await loadPyodide();function w(s){t+=s+"\n";o.textContent=t}p.setStdout({batched:w});p.setStderr({batched:w});o.textContent="";await p.runPythonAsync(__C__);if(!t)o.textContent="(no output)"}catch(x){o.textContent=String(x)}})()`;
const VIEW=String.raw`var e=EXT,src=SRC,L=document.getElementById("m"),R=new THREE.WebGLRenderer({antialias:true});R.setSize(innerWidth,innerHeight);R.setPixelRatio(devicePixelRatio);document.body.appendChild(R.domElement);
var S=new THREE.Scene();S.background=new THREE.Color(0x0d1117);var C=new THREE.PerspectiveCamera(50,innerWidth/innerHeight,.01,1e5);
S.add(new THREE.HemisphereLight(0xffffff,0x444455,1));var dl=new THREE.DirectionalLight(0xffffff,.8);dl.position.set(3,5,4);S.add(dl);
var O=new THREE.OrbitControls(C,R.domElement);O.enableDamping=true;
var mat=new THREE.MeshStandardMaterial({color:0x58a6ff,roughness:.5,metalness:.1,side:THREE.DoubleSide});
function add(o){var gl=e==="glb"||e==="gltf";o.traverse(function(x){if(x.isMesh){if(x.geometry&&!x.geometry.attributes.normal)x.geometry.computeVertexNormals();if(!gl)x.material=mat}});
var b=new THREE.Box3().setFromObject(o),c=b.getCenter(new THREE.Vector3()),s=b.getSize(new THREE.Vector3()),m=Math.max(s.x,s.y,s.z)||1;
o.position.sub(c);S.add(o);var g=new THREE.GridHelper(m*2,20,0x30363d,0x21262d);g.position.y=-s.y/2;S.add(g);
C.position.set(m*1.2,m*.9,m*1.5);C.near=m/100;C.far=m*100;C.updateProjectionMatrix();O.update();L.textContent="Drag to rotate, pinch to zoom"}
fetch(src).then(function(r){return r.arrayBuffer()}).then(function(b){
if(e==="obj")add(new THREE.OBJLoader().parse(new TextDecoder().decode(b)));
else if(e==="stl")add(new THREE.Mesh(new THREE.STLLoader().parse(b),mat));
else new THREE.GLTFLoader().parse(e==="gltf"?new TextDecoder().decode(b):b,"",function(g){add(g.scene)},function(er){L.textContent="Error: "+er.message})
}).catch(function(er){L.textContent="Error: "+er});
(function a(){requestAnimationFrame(a);O.update();R.render(S,C)})();
addEventListener("resize",function(){R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()});`;
function inj(c){const s=JS(ERRJS);return /<head[^>]*>|<html[^>]*>/i.test(c)?c.replace(/<head[^>]*>|<html[^>]*>/i,m=>m+s):s+c}
function m3d(e,B,c){const src=B||'data:text/plain;base64,'+btoa(unescape(encodeURIComponent(c)));
 return DK.replace('padding:12px','padding:0;overflow:hidden')+'<div id=m style="position:fixed;top:8px;left:8px;font:12px sans-serif;color:#8b949e">Loading model...</div>'+['build/three.min.js','examples/js/controls/OrbitControls.js','examples/js/loaders/OBJLoader.js','examples/js/loaders/STLLoader.js','examples/js/loaders/GLTFLoader.js'].map(f=>SC(CDN.three+f)).join('')+JS(VIEW.replace('EXT',()=>J(e)).replace('SRC',()=>J(src)))}
function react(c){
 const code=c.replace(/^\s*import\s[^;]*?from\s*['"][^'"]+['"];?\s*$/gm,'').replace(/^\s*import\s*['"][^'"]+['"];?\s*$/gm,'').replace(/export\s+default\s+/,'window.__A=').replace(/^export\s+/gm,'');
 return '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><style>body{margin:0;font-family:system-ui,sans-serif}</style><div id=root></div>'+JS(ERRJS)+SC(CDN.react)+SC(CDN.dom)+SC(CDN.babel)+'<script type="text/babel">const {useState,useEffect,useRef,useMemo,useCallback,useReducer,useContext,createContext,Fragment}=React;\n'+code.replace(/<\/script/gi,'<\\/script')+'\n;ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(window.__A||(typeof App!=="undefined"?App:function(){return null})))</script>'}
function csv(c,d){const r=d===','?/,(?=(?:[^"]*"[^"]*")*[^"]*$)/:/\t/;return DK+'<div style="overflow:auto"><table>'+c.trim().split(/\r?\n/).map((l,i)=>{const t=i?'td':'th';return '<tr>'+l.split(r).map(x=>'<'+t+'>'+esc(x.replace(/^"|"$/g,''))+'</'+t+'>').join('')+'</tr>'}).join('')+'</table></div>'}
function droid(c){
 const x=new DOMParser().parseFromString(c,'text/xml');
 if(x.querySelector('parsererror'))return DK+'<pre style="color:#ff7b72">XML error: check for a missing closing tag.</pre>';
 const A=(e,k)=>e.getAttribute('android:'+k)||'',N=v=>{const m=/^(-?[\d.]+)(dp|dip|sp|px)?$/.exec(v);return m?m[1]+'px':''},
 C=v=>/^#/.test(v)?(v.length===9?'#'+v.slice(3)+v.slice(1,3):v):'',
 M={padding:'padding',paddingTop:'padding-top',paddingBottom:'padding-bottom',paddingLeft:'padding-left',paddingRight:'padding-right',paddingStart:'padding-left',paddingEnd:'padding-right',layout_margin:'margin',layout_marginTop:'margin-top',layout_marginBottom:'margin-bottom',layout_marginLeft:'margin-left',layout_marginRight:'margin-right',layout_marginStart:'margin-left',layout_marginEnd:'margin-right'};
 function node(e,ph){
  const t=e.tagName.split('.').pop(),k=[...e.children],s=['box-sizing:border-box','align-items:flex-start'],a=v=>s.push(v);
  const w=A(e,'layout_width'),h=A(e,'layout_height'),wt=A(e,'layout_weight'),g=A(e,'gravity'),lg=A(e,'layout_gravity');
  const hor=A(e,'orientation')==='horizontal'||(t==='LinearLayout'&&!A(e,'orientation'));
  if(wt)a('flex:'+wt+' 1 0');
  if(w==='match_parent')a(ph?(wt?'':'flex:1 1 0'):'align-self:stretch');else if(N(w))a('width:'+N(w));
  if(h==='match_parent')a(ph?'align-self:stretch':(wt?'':'flex:1 1 0'));else if(N(h))a('height:'+N(h));
  for(const q in M){const v=N(A(e,q));if(v)a(M[q]+':'+v)}
  const bg=C(A(e,'background')),tc=C(A(e,'textColor')),ts=N(A(e,'textSize')),st=A(e,'textStyle');
  if(bg)a('background:'+bg);if(tc)a('color:'+tc);if(ts)a('font-size:'+ts);
  if(/bold/.test(st))a('font-weight:700');if(/italic/.test(st))a('font-style:italic');
  if(/center/.test(lg))a('align-self:center');else if(/end|right/.test(lg))a('align-self:flex-end');
  const ctr=/\bcenter\b/.test(g),ch=ctr||/center_horizontal/.test(g),cv=ctr||/center_vertical/.test(g);
  if(ch)a(hor?'justify-content:center':'align-items:center');
  if(cv)a(hor?'align-items:center':'justify-content:center');
  if(ch&&!k.length)a('text-align:center');
  if(/end|right/.test(g)&&!k.length)a('text-align:right');
  const raw=e.getAttribute('tools:text')||A(e,'text'),txt=esc(raw.replace(/^@(string\/)?/,'')).replace(/\\n/g,'<br>'),hint=esc(A(e,'hint').replace(/^@(string\/)?/,'')),Z=s.join(';');
  if(k.length||/Layout$|ScrollView|CardView/.test(t)){
   const ex=/CardView/.test(t)?';background:#fff;border-radius:12px;box-shadow:0 2px 6px #0003':/ScrollView/.test(t)?';overflow:auto':'';
   return '<div style="display:flex;flex-direction:'+(hor?'row':'column')+ex+';'+Z+'">'+k.map(n=>node(n,hor)).join('')+'</div>'}
  if(/Button/.test(t)&&!/Image/.test(t))return '<button style="background:#6750a4;color:#fff;border:0;border-radius:20px;padding:10px 20px;font:inherit;'+Z+'">'+txt+'</button>';
  if(/EditText/.test(t))return '<input placeholder="'+hint+'" value="'+esc(raw)+'" style="font:inherit;padding:10px;border:0;border-bottom:2px solid #6750a4;background:#f3edf7;'+Z+'">';
  if(/^Image/.test(t))return '<div style="background:#ddd;min-width:48px;min-height:48px;display:flex;align-items:center;justify-content:center;color:#888;'+Z+'">&#128444;</div>';
  if(/CheckBox|Radio|Switch|Toggle/.test(t))return '<label style="display:flex;gap:8px;align-items:center;'+Z+'"><input type="'+(/Radio/.test(t)?'radio':'checkbox')+'">'+txt+'</label>';
  if(/Progress/.test(t))return '<progress style="'+Z+'"></progress>';
  if(/Recycler|ListView|GridView/.test(t))return '<div style="border:2px dashed #bbb;padding:16px;color:#888;'+Z+'">'+t+'</div>';
  return '<div style="'+Z+'">'+txt+'</div>'}
 return '<!doctype html><meta charset=utf-8><style>body{margin:0;padding:12px;background:#1b1f24;font:14px Roboto,system-ui,sans-serif}</style><div style="width:360px;max-width:100%;min-height:640px;margin:0 auto;background:#fff;color:#212121;border-radius:20px;display:flex;flex-direction:column;overflow:hidden">'+node(x.documentElement,false)+'</div>'}
function build(n,e,c){const B=BIN[n];
 if(/^(png|jpe?g|gif|webp|bmp|ico)$/.test(e))return DK+'<img src="'+B+'" style="max-width:100%">';
 if(/^(mp4|webm)$/.test(e))return DK+'<video src="'+B+'" controls style="max-width:100%"></video>';
 if(/^(mp3|wav|ogg)$/.test(e))return DK+'<audio src="'+B+'" controls></audio>';
 if(/^(glb|gltf|stl|obj)$/.test(e))return m3d(e,B,c);
 if(e==='nb')return nbDoc(c);if(e==='html'||e==='htm')return mixDoc(c);
 if(e==='svg')return DK+'<div style="text-align:center;background:#fff">'+c+'</div>';
 if(e==='md'||e==='markdown')return DK+'<div id=o></div>'+SC(CDN.marked)+JS('o.innerHTML=marked.parse('+J(c)+')');
 if(e==='jsx'||e==='tsx')return react(c);
 if(e==='js'||e==='mjs')return langDoc('js',c);
 if(e==='css')return '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><style>'+c+'</style><h1>Heading</h1><p>Paragraph with a <a href="#">link</a> and <b>bold</b>.</p><button>Button</button> <input placeholder="Input"><ul><li>One</li><li>Two</li></ul><div class="card box container">.card .box .container</div>';
 if(e==='py')return wrapDoc(c,'text/python');if(e==='sql')return wrapDoc(c,'text/sql');
 if(e==='json')return DK+'<div id=o></div>'+JS(TREE.replace('__T__',()=>J(c)));
 if(e==='csv'||e==='tsv')return csv(c,e==='csv'?',':'\t');
 if(e==='mmd'||e==='mermaid')return DK+'<pre class=mermaid>'+esc(c)+'</pre>'+SC(CDN.mermaid)+JS('mermaid.initialize({startOnLoad:true,theme:"dark"})');
 if(e==='xml'&&/xmlns:android|<(Linear|Frame|Relative|Constraint)Layout/.test(c))return droid(c);
 if(e==='ts')return langDoc('ts',c);if(e==='lua')return langDoc('lua',c);if(pyLocal()&&/^(c|cpp|cc|h)$/.test(e))return langDoc('c',c);if(e==='java'&&nativeJava())return javaDoc();if(e==='rb')return langDoc('rb',c);if(e==='php')return langDoc('php',c);if(e==='clj'||e==='cljs'||e==='cljc')return langDoc('clj',c);if(e==='scm'||e==='ss'||e==='scheme')return langDoc('scm',c);if(e==='pro'||e==='prolog'||(e==='pl'&&(/:-|\?-/.test(c)||(!/;\s*$/m.test(c)&&/\)\s*\.\s*$/m.test(c)))))return langDoc('pl',c);if(e==='go'&&pyLocal())return langDoc('go',c);if(CLOUD[e])return cloudDoc(e);if(/^(kt|java|dart|swift)$/.test(e))return DK+'<p>Native '+e+' code needs an Android emulator, so it cannot run in a browser. For a visual preview, put the screen in an Android XML layout (.xml) or use a web or React version. Java source cannot run here, but JavaScript can.</p>';
 return DK+'<p style="color:#8b949e">No visual preview for .'+esc(e)+' files. Supported: html (can embed Python and SQL), jsx, js, css, py, sql, md, svg, json, csv, mermaid, Android XML layouts, obj/stl/glb/gltf, images.</p>'}
const MN=['Code only','Split view','Preview only'],MI=['⌨','◫','👁'];
function setMode(m){S.mode=m;document.body.className='m'+m;$('pv').hidden=!m;$('ed').style.display=m===2?'none':'';$('bR').textContent=MI[m];persist();if(m)pvNow()}
function cyc(){setMode(((S.mode==null?1:S.mode)+1)%3);msg(MN[S.mode])}
let pt;let pvInit=false;function pvSoon(now){if(!pvInit){pvInit=true;return setMode(S.mode==null?1:S.mode)}if(BIN[S.act]&&S.mode!==2)return setMode(2);if(S.mode){clearTimeout(pt);pt=setTimeout(pvNow,now?0:600)}}
function pvNow(){const n=S.act,e=ext(n);document.body.classList.toggle('nb',e==='nb');let d;try{const hk=/^html?$/.test(e)?null:Object.keys(S.files).find(k=>/\.html?$/i.test(k)&&S.files[k].indexOf(n)>=0);d=hk?build(hk,ext(hk),S.files[hk]):build(n,e,T.value)}catch(x){d=DK+'<pre style="color:#ff7b72">'+esc(String(x))+'</pre>'}$('pf').srcdoc=d}

const SETUP=String.raw`import sqlite3,json,textwrap,warnings
warnings.filterwarnings("ignore")
def __guard(sec):
    import sys, time
    end=time.time()+sec
    def local(frame,event,arg):
        if time.time()>end:
            raise TimeoutError("Stopped: your program ran for more than %d seconds" % sec)
        return local
    def tracer(frame,event,arg):
        if frame.f_code.co_filename=="<exec>":
            return local
    sys.settrace(tracer)
def __unguard():
    import sys
    sys.settrace(None)
db=sqlite3.connect(":memory:")
def __dd(c): return textwrap.dedent(c)
def __one(cur,out):
    if cur.description: out.append({"cols":[d[0] for d in cur.description],"rows":[list(r) for r in cur.fetchall()]})
def __sql(code):
    out=[];cur=db.cursor();buf=""
    for part in code.split(";"):
        buf+=part+";"
        if sqlite3.complete_statement(buf):
            if buf.strip(" ;\n\t")!="":
                cur.execute(buf);__one(cur,out)
            buf=""
    if buf.strip(" ;\n\t")!="":
        cur.execute(buf.rstrip(";"));__one(cur,out)
    db.commit()
    return json.dumps(out,default=str)
`;
const MIX=String.raw`(async function(){
var bl=[].slice.call(document.querySelectorAll('script[type="text/python"],script[type="text/sql"]')),FILES=__F__,SETUP=__S__;
var st=document.createElement("div");st.style.cssText="position:fixed;top:0;right:0;background:#161b22;color:#8b949e;font:11px monospace;padding:3px 8px;z-index:99998";st.textContent="Loading Python...";(document.body||document.documentElement).appendChild(st);
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function tbl(r){return "<table style='border-collapse:collapse;margin:6px 0'><tr>"+r.cols.map(function(c){return "<th style='border:1px solid #888;padding:4px 8px'>"+esc(c)+"</th>"}).join("")+"</tr>"+r.rows.map(function(x){return "<tr>"+x.map(function(v){return "<td style='border:1px solid #888;padding:4px 8px'>"+esc(String(v))+"</td>"}).join("")+"</tr>"}).join("")+"</table>"}
try{var p=await getPy();for(var k in FILES)p.FS.writeFile(k,FILES[k]);await p.runPythonAsync(SETUP);var SI=__SI__.split("\n"),si=0;p.setStdin({stdin:function(){return si<SI.length?SI[si++]:null}});
window.py=function(c){return p.runPythonAsync(c)};
window.sql=async function(q){var r=JSON.parse(p.globals.get("__sql")(q)),l=r[r.length-1];return l?l.rows.map(function(x){var o={};l.cols.forEach(function(c,i){o[c]=x[i]});return o}):[]};
st.textContent="Python ready";setTimeout(function(){st.remove()},1500);
for(var i=0;i<bl.length;i++){var b=bl[i],out=document.createElement("div"),t=b.dataset.target&&document.getElementById(b.dataset.target);
if(t)t.appendChild(out);else if(b.parentNode===document.head||!document.body||!document.body.contains(b))(document.body||document.documentElement).appendChild(out);else b.parentNode.insertBefore(out,b.nextSibling);
try{if(b.type==="text/sql"){out.innerHTML=JSON.parse(p.globals.get("__sql")(b.textContent)).map(tbl).join("")}
else{var pre=document.createElement("pre");pre.style.cssText="margin:6px 0;white-space:pre-wrap";out.appendChild(pre);var w=function(s){pre.textContent+=s+"\n"};p.setStdout({batched:w});p.setStderr({batched:w});var cd=p.globals.get("__dd")(b.textContent);await p.loadPackagesFromImports(cd);p.runPython("__guard(15)");try{await p.runPythonAsync(cd)}finally{p.runPython("__unguard()")}if(!pre.textContent)pre.remove()}}
catch(x){out.innerHTML="<pre style=color:#ff7b72;white-space:pre-wrap>"+esc(String(x.message||x))+"</pre>"}}
}catch(x){st.style.background="#b62324";st.style.color="#fff";st.textContent="Python error: "+(x.message||x)}
})()`;
const txtFiles=()=>Object.fromEntries(Object.entries(S.files).filter(([k])=>!BIN[k]));
const mixJS=()=>shimJS()+JS(getpyJS())+JS(MIX.replace('__F__',()=>J(txtFiles())).replace('__S__',()=>J(SETUP)).replace('__SI__',()=>SIN()));
function proj(c){const F=S.files,g=s=>F[s.replace(/^\.?\//,'')];
 c=c.replace(/<link\b[^>]*href=["']([^"']+)["'][^>]*>/gi,(m,h)=>/\.css$/i.test(h)&&g(h)!=null?'<style>'+g(h)+'</style>':m);
 c=c.replace(/<script\b([^>]*?)\ssrc=["']([^"']+)["']([^>]*)>\s*<\/script>/gi,(m,a,s,b)=>g(s)!=null?'<script'+a+b+'>'+g(s)+'</script>':m);
 return c.replace(/(<(?:img|video|audio|source)\b[^>]*\ssrc=["'])([^"']+)/gi,(m,p,s)=>BIN[s]?p+BIN[s]:m)}
function mixDoc(c){let h=proj(c);if(/type=["']text\/(python|sql)["']/i.test(h))h+=mixJS();return inj(h)}
function wrapDoc(c,t){return DK+'<body><script type="'+t+'">'+c.replace(/<\/script/gi,'<\\/script')+'</script>'+mixJS()}
const DEMO=String.raw`<!doctype html>
<html><body style="font-family:sans-serif;padding:12px">
<h2>HTML + JS + Python + SQL</h2>
<script type="text/sql">
CREATE TABLE game(name TEXT, score INT);
INSERT INTO game VALUES('Ana',90),('Ben',75),('Cy',82);
SELECT * FROM game ORDER BY score DESC;
</script>
<script type="text/python">
avg = db.execute("select avg(score) from game").fetchone()[0]
print("Average score:", avg)
</script>
<button id="b">Top player (JS asks SQL)</button> <b id="r"></b>
<script>
b.onclick=async()=>{const x=await sql("select name from game order by score desc limit 1");r.textContent=x[0].name}
</script>
</body></html>
`;
document.getElementById('bD').onclick=()=>{hide();newFile('mixed-demo.html',DEMO)};

const NBCSS='.cell{border:1px solid #30363d;border-radius:10px;margin:10px 0;background:#0d1117}.hd{display:flex;gap:6px;padding:6px;background:#161b22;border-radius:10px 10px 0 0;align-items:center}.cell textarea{display:block;width:100%;box-sizing:border-box;background:#0d1117;color:#e6edf3;border:0;font:14px ui-monospace,monospace;padding:8px;resize:none;outline:0;min-height:60px;white-space:pre;overflow:auto}.out{padding:8px;border-top:1px solid #30363d;font-size:14px}.out:empty{display:none}#bar{position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;gap:6px;background:#0d1117;padding:6px 0}button,select{font:inherit;background:#21262d;color:#e6edf3;border:1px solid #30363d;border-radius:8px;min-height:36px;min-width:36px;padding:0 10px}#st{position:fixed;right:6px;bottom:6px;background:#161b22;color:#8b949e;font:12px monospace;padding:4px 8px;border-radius:6px;display:none}';
const NBJS=String.raw`var RAW=__NB__,FILES=__F__,SETUP=__S__,PYURL=__PY__,MDURL=__MD__,cells=[],PYO=null,pyP=null,tm,AF=Object.getPrototypeOf(async function(){}).constructor;
var root=document.getElementById("nb"),stt=document.getElementById("st");
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function btn(t,f){var b=el("button",null,t);b.onclick=f;return b}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function setSt(t){stt.textContent=t;stt.style.display=t?"block":"none"}
function norm(s){s=(s||"").toLowerCase();return{py:"python",python:"python",sql:"sql",js:"js",javascript:"js",html:"html",md:"md",markdown:"md",text:"md",ts:"ts",typescript:"ts",lua:"lua",c:"c",cpp:"c",go:"go",ruby:"rb",rb:"rb",scheme:"scm",scm:"scm",prolog:"pl",pl:"pl",php:"php",clj:"clj",clojure:"clj"}[s]||"python"}
function parse(t){var o=[],cur=null;t.split("\n").forEach(function(l){var m=/^#%%\s*(\w*)/.exec(l);if(m){cur={l:norm(m[1]),c:[]};o.push(cur)}else{if(!cur){if(!l.trim())return;cur={l:"python",c:[]};o.push(cur)}cur.c.push(l)}});return o.map(function(x){return{l:x.l,c:x.c.join("\n").replace(/\n+$/,"")}})}
function ser(){return cells.map(function(c){return "#%% "+c.l+"\n"+c.c}).join("\n")+"\n"}
function sync(){clearTimeout(tm);tm=setTimeout(function(){parent.postMessage({nb:ser()},"*")},300)}
function fit(t){t.style.height="auto";t.style.height=Math.max(60,t.scrollHeight)+"px"}
function loadJs(u){return new Promise(function(ok,no){var s=document.createElement("script");s.src=u;s.onload=ok;s.onerror=function(){no(new Error("Could not load "+u+" (internet needed)"))};document.head.appendChild(s)})}
function tbl(r){return "<table style='border-collapse:collapse;margin:6px 0'><tr>"+r.cols.map(function(c){return "<th style='border:1px solid #888;padding:4px 8px'>"+esc(c)+"</th>"}).join("")+"</tr>"+r.rows.map(function(x){return "<tr>"+x.map(function(v){return "<td style='border:1px solid #888;padding:4px 8px'>"+esc(v)+"</td>"}).join("")+"</tr>"}).join("")+"</table>"}
function ensurePy(){if(!pyP){pyP=(async function(){setSt("Loading Python (first time ~10 MB)...");PYO=await getPy();for(var k in FILES)PYO.FS.writeFile(k,FILES[k]);await PYO.runPythonAsync(SETUP);var SI=__SI__.split("\n"),si=0;PYO.setStdin({stdin:function(){return si<SI.length?SI[si++]:null}});
window.py=function(c){return PYO.runPythonAsync(c)};
window.sql=async function(q){var r=JSON.parse(PYO.globals.get("__sql")(q)),l=r[r.length-1];return l?l.rows.map(function(x){var o={};l.cols.forEach(function(c,i){o[c]=x[i]});return o}):[]};
setSt("")})();pyP.catch(function(){pyP=null;setSt("")})}return pyP}
async function runCell(i){var c=cells[i],od=document.getElementById("o"+i),pre,oc=console.log,oe=console.error;od.innerHTML="";
function w(t,err){if(!pre){pre=el("pre");pre.style.cssText="margin:0;white-space:pre-wrap";od.appendChild(pre)}var s=el("div",null,t);if(err)s.style.color="#ff7b72";pre.appendChild(s)}
try{
if(c.l==="md"){if(!window.marked)await loadJs(MDURL);od.innerHTML=marked.parse(c.c)}
else if(c.l==="html"){od.appendChild(document.createRange().createContextualFragment(c.c))}
else if(c.l==="sql"){await ensurePy();var r=JSON.parse(PYO.globals.get("__sql")(c.c));od.innerHTML=r.map(tbl).join("")||"<i>OK</i>"}
else if(c.l==="python"){await ensurePy();PYO.setStdout({batched:function(s){w(s)}});PYO.setStderr({batched:function(s){w(s,1)}});var cd=PYO.globals.get("__dd")(c.c);setSt("Loading packages...");await PYO.loadPackagesFromImports(cd);setSt("");PYO.runPython("__guard(15)");var v;try{v=await PYO.runPythonAsync(cd)}finally{PYO.runPython("__unguard()")}if(v!==undefined&&v!==null)w(String(v))}
else if(["ts","lua","c","go","rb","scm","pl","php","clj"].indexOf(c.l)>=0){await runLang(c.l,c.c,w)}
else{if(/\b(sql|py)\(/.test(c.c))await ensurePy();
console.log=function(){w([].map.call(arguments,function(x){return typeof x==="object"?JSON.stringify(x,null,1):String(x)}).join(" "))};console.error=function(){w([].join.call(arguments," "),1)};
var v2=/\bawait\b/.test(c.c)?await new AF(c.c)():(0,eval)(c.c);if(v2!==undefined)w(typeof v2==="object"?JSON.stringify(v2,null,1):String(v2))}
}catch(x){w(String(x.message||x),1)}finally{console.log=oc;console.error=oe}}
function mv(i,d){var j=i+d;if(j<0||j>=cells.length)return;var t=cells[i];cells[i]=cells[j];cells[j]=t;draw();sync()}
function draw(){root.innerHTML="";cells.forEach(function(c,i){var d=el("div","cell"),h=el("div","hd"),s=el("select");
["python","sql","js","ts","lua","c","go","rb","scm","pl","php","clj","html","md"].forEach(function(k){var o=el("option",null,{python:"Python",sql:"SQL",js:"JS",ts:"TypeScript",lua:"Lua",c:"C/C++",go:"Go",rb:"Ruby",scm:"Scheme",pl:"Prolog",php:"PHP",clj:"Clojure",html:"HTML",md:"Text"}[k]);o.value=k;if(k===c.l)o.selected=true;s.appendChild(o)});
s.onchange=function(){c.l=s.value;sync()};
h.appendChild(btn("▶",function(){runCell(i)}));h.appendChild(s);var sp=el("span");sp.style.flex="1";h.appendChild(sp);
h.appendChild(btn("↑",function(){mv(i,-1)}));h.appendChild(btn("↓",function(){mv(i,1)}));h.appendChild(btn("✕",function(){cells.splice(i,1);draw();sync()}));
var t=el("textarea");t.value=c.c;t.spellcheck=false;t.setAttribute("autocapitalize","off");t.setAttribute("autocorrect","off");t.oninput=function(){c.c=t.value;fit(t);sync()};
var o=el("div","out");o.id="o"+i;d.appendChild(h);d.appendChild(t);d.appendChild(o);root.appendChild(d);fit(t)})}
var bar=document.getElementById("bar");
bar.appendChild(btn("▶ Run all",async function(){for(var i=0;i<cells.length;i++)await runCell(i)}));
[["python","+ Python"],["sql","+ SQL"],["js","+ JS"],["ts","+ TS"],["lua","+ Lua"],["c","+ C"],["go","+ Go"],["rb","+ Ruby"],["scm","+ Scheme"],["pl","+ Prolog"],["php","+ PHP"],["clj","+ Clojure"],["html","+ HTML"],["md","+ Text"]].forEach(function(a){bar.appendChild(btn(a[1],function(){cells.push({l:a[0],c:""});draw();sync();window.scrollTo(0,document.body.scrollHeight)}))});
cells=parse(RAW);if(!cells.length)cells=[{l:"python",c:""}];draw();`;
function nbDoc(c){return DK+'<style>'+NBCSS+'</style><div id=bar></div><div id=nb></div><div id=st></div>'+shimJS()+JS(getpyJS())+JS(langJS())+JS(NBJS.replace('__NB__',()=>J(c)).replace('__F__',()=>J(txtFiles())).replace('__S__',()=>J(SETUP)).replace('__SI__',()=>SIN()).replace('__PY__',()=>J(CDN.py)).replace('__MD__',()=>J(CDN.marked)))}
addEventListener('message',e=>{const d=e.data;if(d&&typeof d.nb==='string'&&e.source===$('pf').contentWindow&&ext(S.act)==='nb'){T.value=d.nb;S.files[S.act]=d.nb;upd();persist()}});
const NBDEMO=String.raw`#%% md
# Notebook demo
Edit any cell, tap the play button to run it, or Run all.
#%% sql
CREATE TABLE game(name TEXT, score INT);
INSERT INTO game VALUES('Ana',90),('Ben',75),('Cy',82);
SELECT * FROM game ORDER BY score DESC;
#%% python
avg = db.execute("select avg(score) from game").fetchone()[0]
print("Average:", avg)
avg
#%% js
const top = await sql("select name from game order by score desc limit 1");
console.log("Top player:", top[0].name)
#%% html
<b style="color:#58a6ff">HTML cells render live</b>
`;
document.getElementById('bNB').onclick=()=>{hide();newFile('notebook.nb',NBDEMO);setTimeout(()=>{setMode(2);msg('Edit cells here. Use the view button to see the code.')},120)};

const GETPY=String.raw`var PYL=__L__,PYU=__U__;
function ljs(u){return new Promise(function(ok,no){var s=document.createElement("script");s.src=u;s.onload=ok;s.onerror=function(){no(new Error("load "+u))};document.head.appendChild(s)})}
async function getPy(){var p;
if(PYL){try{await ljs(PYL+"pyodide.js");p=await loadPyodide({indexURL:PYL});await p.loadPackage("sqlite3");return p}catch(e){}}
await ljs(PYU);p=await loadPyodide();await p.loadPackage("sqlite3");return p}`;
const pyLocal=()=>{const C=window.Capacitor;return C&&C.isNativePlatform&&C.isNativePlatform()?location.origin+'/pyodide/':''};
const getpyJS=()=>GETPY.replace('__L__',()=>J(pyLocal())).replace('__U__',()=>J(CDN.py));

const CDNL={babel:'https://cdn.jsdelivr.net/npm/@babel/standalone@7.26.4/babel.min.js',fengari:'https://cdn.jsdelivr.net/npm/fengari-web@0.1.4/dist/fengari-web.js'},JSCPPURL='';
if(JSCPPURL)CDNL.jscpp=JSCPPURL;
const VEND={babel:'babel.min.js',fengari:'fengari-web.js',jscpp:JSCPPURL.split('/').pop()};
const libMap=()=>{const nat=!!pyLocal(),o=location.origin+'/vendor/',m={};for(const k in CDNL)m[k]=(nat?[o+VEND[k]]:[]).concat([CDNL[k]]);
 if(nat){m.jscpp=[o+'JSCPP.js'];m.wasmexec=[o+'wasm_exec.js'];m.yaegi=[o+'yaegi.wasm']}
 const RB='https://cdn.jsdelivr.net/npm/@ruby/3.3-wasm-wasi@2.10.1/dist/';
 m.ruby=(nat?[o+'ruby-browser.umd.js']:[]).concat([RB+'browser.umd.js']);m.rubywasm=(nat?[o+'ruby.wasm']:[]).concat([RB+'ruby+stdlib.wasm']);const TP='https://cdn.jsdelivr.net/npm/tau-prolog@0.3.4/modules/';m.tau=(nat?[o+'tau-core.js']:[]).concat([TP+'core.js']);m.taulists=(nat?[o+'tau-lists.js']:[]).concat([TP+'lists.js']);m.biwa=(nat?[o+'biwascheme-min.js']:[]).concat(['https://cdn.jsdelivr.net/npm/biwascheme@0.8.3/release/biwascheme-min.js']);m.phpbundle=[new URL('php-bundle.js',location.href).href];m.phpwasm=(nat?[o+'php_8_3.wasm']:[]).concat(['https://cdn.jsdelivr.net/npm/@php-wasm/web-8-3@3.1.68/asyncify/8_3_37/php_8_3.wasm']);m.scittle=(nat?[o+'scittle.js']:[]).concat(['https://cdn.jsdelivr.net/npm/scittle@0.8.34/dist/scittle.js']);return m};
const CLOUD={java:'^Java \\(JDK',kt:'^Kotlin \\(2',go:'^Go \\(1\\.2',rs:'^Rust \\(1\\.85',cs:'^C# ',swift:'^Swift',dart:'^Dart',rb:'^Ruby',php:'^PHP \\(8',pl:'^Perl',r:'^R \\(4\\.4',hs:'^Haskell',scala:'^Scala \\(3',sh:'^Bash',bash:'^Bash',groovy:'^Groovy',clj:'^Clojure',ex:'^Elixir',exs:'^Elixir',erl:'^Erlang',ml:'^OCaml',pas:'^Pascal',f90:'^Fortran',d:'^D \\(',lisp:'^Common Lisp',cob:'^COBOL',bas:'^Basic',vb:'^Visual',fs:'^F#',asm:'^Assembly',pro:'^Prolog',c:'^C \\(GCC 14',cpp:'^C\\+\\+ \\(GCC 14',cc:'^C\\+\\+ \\(GCC 14'};
const HARD={java:91,kt:111,go:107,rs:108,cs:51,swift:83,dart:90};
const LANGJS=String.raw`var LIBS=__LB__,STDIN=__SI__,AF2=Object.getPrototypeOf(async function(){}).constructor,LOADED={},LUAPRE='local js=require("js");print=function(...)local t={}for i=1,select("#",...)do t[#t+1]=tostring((select(i,...)))end js.global.console:log(table.concat(t,"\\t"))end;';
function lj(u){return new Promise(function(ok,no){var s=document.createElement("script");s.src=u;s.onload=ok;s.onerror=function(){no(new Error("Could not load "+u+" (internet needed the first time)"))};document.head.appendChild(s)})}
function loadAny(us){return us.reduce(function(p,u){return p.catch(function(){return lj(u)})},Promise.reject())}
function LUAEXTRA(){var ls=STDIN?STDIN.split("\n").map(function(x){return JSON.stringify(x)}).join(","):"";return "local __in={"+ls+"};io=io or {};local __i=0;io.read=function(f)__i=__i+1;local l=__in[__i];if l==nil then return nil end;if f==\"n\" or f==\"*n\" then return tonumber(l) end;return l end;if debug and debug.sethook then local __end=js.global.Date:now()+15000;debug.sethook(function()if js.global.Date:now()>__end then error(\"Stopped: your program ran for more than 15 seconds\")end end,\"\",100000) end;"}
function runWorker(src,w){return new Promise(function(done){
var wc='var SI='+JSON.stringify((STDIN||"").split("\n"))+',si=0,AF=Object.getPrototypeOf(async function(){}).constructor;self.prompt=function(m){if(m)postMessage({t:"log",s:String(m)});return si<SI.length?SI[si++]:null};function fmt(a){return [].map.call(a,function(x){try{return typeof x==="object"?JSON.stringify(x,null,1):String(x)}catch(e){return String(x)}}).join(" ")}console.log=function(){postMessage({t:"log",s:fmt(arguments)})};console.info=console.log;console.warn=console.log;console.error=function(){postMessage({t:"err",s:fmt(arguments)})};onmessage=async function(e){try{var v=/\\bawait\\b/.test(e.data)?await new AF(e.data)():(0,eval)(e.data);if(v!==undefined)postMessage({t:"log",s:"=> "+fmt([v])})}catch(x){postMessage({t:"err",s:String(x&&x.message||x)})}postMessage({t:"done"})}';
var wk,fin=false,tm;
try{wk=new Worker(URL.createObjectURL(new Blob([wc],{type:"text/javascript"})))}catch(e){w("Could not start the runner: "+e.message,"#ff7b72");return done()}
function end(m){if(fin)return;fin=true;clearTimeout(tm);try{wk.terminate()}catch(e){}window.__stop=null;if(m)w(m,"#ff7b72");done()}
tm=setTimeout(function(){end("Stopped: your program ran for more than 15 seconds")},15000);
window.__stop=function(){end("Stopped.")};
wk.onmessage=function(m){var d=m.data;if(d.t==="log")w(d.s);else if(d.t==="err")w(d.s,"#ff7b72");else end()};
wk.onerror=function(e){end("Error: "+e.message)};
wk.postMessage(src)})}
async function runLang(l,code,w){
var lb={ts:"babel",lua:"fengari",c:"jscpp",rb:"ruby",go:"wasmexec",pl:"tau",scm:"biwa",php:"phpbundle",clj:"scittle"}[l];
if(l!=="js"&&!LIBS[lb])throw new Error("This language runs offline only in the Android app. On the website, save it as a file with the right ending and use Run in cloud.");if(l!=="js"&&!LOADED[lb]){await loadAny(LIBS[lb]);if(lb==="tau")await loadAny(LIBS.taulists);LOADED[lb]=1}
var oc=console.log,oe=console.error;
console.log=function(){w([].map.call(arguments,function(x){return typeof x==="object"?JSON.stringify(x,null,1):String(x)}).join(" "))};
console.error=function(){w([].join.call(arguments," "),"#ff7b72")};
try{
if(l==="js"){await runWorker(code,w)}
else if(l==="ts"){var js=Babel.transform(code,{presets:["typescript"],filename:"a.ts"}).code;await runWorker(js,w)}
else if(l==="lua"){try{fengari.load(LUAPRE+LUAEXTRA()+code)()}finally{try{fengari.load("debug.sethook()")()}catch(e){}}}
else if(l==="clj"){var cr=scittle.core.eval_string(code);if(cr!==undefined&&cr!==null)w("=> "+String(cr))}
else if(l==="php"){
if(!window.__php){var P=window.PHPWasm;if(!P)throw new Error("PHP engine did not load");var last=null,okp=false;
for(var pi=0;pi<LIBS.phpwasm.length&&!okp;pi++){try{var rt=await P.loadPHPRuntime(P.loader,{locateFile:function(u){return function(){return u}}(LIBS.phpwasm[pi])});window.__php=new P.PHP(rt);okp=true}catch(e){last=e}}
if(!okp)throw new Error("Could not start PHP: "+(last&&last.message||last))}
var psrc=/<\?/.test(code)?code:"<?php "+code;
try{var pr=await window.__php.run({code:psrc});w(pr.text)}catch(e){var pm=String(e.message||e),so=/=== Stdout ===([\s\S]*?)(=== Stderr ===|$)/.exec(pm);w((so?so[1]:pm).replace(/<br \/>|<\/?b>/g,"").trim(),"#ff7b72")}}
else if(l==="pl"){await new Promise(function(done){
var out="",qs=[],prog=[];
code.split("\n").forEach(function(x){var m=/^\s*\?-\s*(.+)$/.exec(x);m?qs.push(m[1]):prog.push(x)});
var s=pl.create(100000),st=new pl.type.Stream({put:function(t){out+=t;return true},flush:function(){return true}},"append","user_output","text",false,"eof_code");
s.streams["user_output"]=st;s.standard_output=st;s.current_output=st;
if(!qs.length&&/^\s*main\s*(:-|\.)/m.test(code))qs.push("main.");
function fin(){if(!out)out="(add queries like  ?- parent(X,Y).  or a main predicate)";w(out.replace(/\n+$/,""));done()}
function next(){if(!qs.length)return fin();var q=qs.shift().trim();out+="?- "+q+"\n";s.query(q,{success:function(){more(0)},error:function(e){out+="error: "+e+"\n";next()}})}
function more(n){s.answer({success:function(a){out+=pl.format_answer(a)+"\n";if(n<9)more(n+1);else next()},fail:function(){out+=(n?"":"false.")+"\n";next()},error:function(e){out+="error: "+e+"\n";next()},limit:function(){out+="(limit reached)\n";next()}})}
s.consult(":- use_module(library(lists)). "+prog.join("\n"),{success:next,error:function(e){out+="error: "+e+"\n";fin()}})})}
else if(l==="scm"){await new Promise(function(done){var out="",P=BiwaScheme.Port,fired=false;
P.current_output=new P.CustomOutput(function(s){out+=s});
function fin(r){if(fired)return;fired=true;if(r!==undefined&&r!==BiwaScheme.undef)out+=(out&&!/\n$/.test(out)?"\n":"")+"=> "+BiwaScheme.to_write(r);w(out);done()}
var it=new BiwaScheme.Interpreter(function(e){out+="Error: "+e.message+"\n";fin()});
it.evaluate(code,fin)})}
else if(l==="go"){if(!window.__go){if(typeof Go==="undefined")throw new Error("Go engine did not load");var G2=new Go(),rs=await fetch(LIBS.yaegi[0]);if(!rs.ok)throw new Error("Go engine file missing");var gi=await WebAssembly.instantiateStreaming(rs,G2.importObject);G2.run(gi.instance);await new Promise(function(r){setTimeout(r,100)});window.__go=1}
var gr=goRun(code);if(gr.out)w(gr.out);if(gr.err)w(gr.err,"#ff7b72")}
else if(l==="rb"){var R=window["ruby-wasm-wasi"];if(!R||!R.DefaultRubyVM)throw new Error("Ruby engine did not load");
if(!window.__rb){var resp=null;for(var i=0;i<LIBS.rubywasm.length&&!resp;i++){try{var rr=await fetch(LIBS.rubywasm[i]);if(rr.ok)resp=rr}catch(e){}}
if(!resp)throw new Error("Could not load Ruby (internet needed the first time)");
var mod=await WebAssembly.compileStreaming(resp);var rv=await R.DefaultRubyVM(mod);window.__rb=rv.vm}
var res=window.__rb.eval("$__src=<<'RBEOF'\n"+code+"\nRBEOF\nrequire 'stringio'\n$__in=<<'RBIN'\n"+STDIN+"\nRBIN\n$stdin=StringIO.new($__in)\n$stdout=StringIO.new;$stderr=$stdout\nbegin;eval($__src);rescue Exception=>e;$stdout.puts(e.class.to_s+': '+e.message);end\n$o=$stdout.string;$stdout=STDOUT;$stderr=STDERR;$o");
w(String(res))}
else{var b="";var rc=JSCPP.run(code,STDIN,{stdio:{write:function(s){b+=s}}});w(b+(rc?"\n(exit code "+rc+")":""))}
}finally{console.log=oc;console.error=oe}}`;
const CBTN='<p><button onclick="parent.postMessage({cloud:1},\'*\')" style="padding:12px 18px;font-size:16px">Run with full compiler (cloud)</button></p>';
const langDoc=(l,c)=>DK+'<div id=o style="font:14px monospace;white-space:pre-wrap"></div>'+JS(CONS)+shimJS()+JS(langJS())+JS('runLang('+J(l)+','+J(c)+',w).catch(function(x){w(String(x.message||x),"#ff7b72")})')+(l==='c'||l==='rb'||l==='go'||l==='php'?CBTN:'')+(l==='js'||l==='ts'?STOPB:'');
const cloudDoc=e=>DK+'<p><b>.'+esc(e)+'</b> files run in the cloud on the free public Judge0 server. This needs internet, and your code is sent there when you tap the button.'+(e==='java'?' Name the class <b>Main</b>.':'')+'</p>'+CBTN.replace('Run with full compiler (cloud)','Run in cloud');
async function cloudRun(){
 const n=S.act,e=ext(n),rx=CLOUD[e];if(!rx)return;
 if(!localStorage.getItem('dccloud')){if(!confirm('Run '+n+' in the cloud?\n\nYour code is sent over the internet to the free public Judge0 server (ce.judge0.com) to be compiled and run. Do not send secrets. Continue?'))return;localStorage.setItem('dccloud','1')}
 const pf=$('pf'),back='<p><button onclick="parent.postMessage({cloud:1},\'*\')" style="padding:10px 16px">Run again</button></p>';
 pf.srcdoc=DK+'<p>Running '+esc(n)+' in the cloud...</p>';
 try{let id=HARD[e];
  try{const L=await (await fetch('https://ce.judge0.com/languages')).json();L.forEach(x=>{if(new RegExp(rx).test(x.name))id=x.id})}catch(x){}
  if(!id)throw new Error('This language is not available in the cloud runner');
  const r=await (await fetch('https://ce.judge0.com/submissions?base64_encoded=false&wait=true',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({source_code:S.files[n],language_id:id})})).json();
  const bad=r.compile_output||r.stderr||r.message;
  pf.srcdoc=DK+'<p style="color:#8b949e">'+esc((r.status&&r.status.description)||'Done')+(r.time?' · '+esc(r.time)+'s':'')+'</p><pre>'+esc(r.stdout||'(no output)')+'</pre>'+(bad?'<pre style="color:#ff7b72">'+esc(bad)+'</pre>':'')+back}
 catch(x){pf.srcdoc=DK+'<pre style="color:#ff7b72">'+esc(String(x.message||x))+'</pre>'+back}}
addEventListener('message',e=>{if(e.data&&e.data.cloud&&e.source===$('pf').contentWindow)cloudRun()});

const SHIM=String.raw`(function(){var of=window.fetch.bind(window),P={},n=0,BASE=__B__;
window.addEventListener("message",function(e){var d=e.data;if(d&&d.lfid&&P[d.lfid]){var p=P[d.lfid];delete P[d.lfid];d.err?p[1](new Error("local file missing")):p[0](d.buf)}});
window.fetch=function(u,o){var s=String(u&&u.url||u);
if(BASE&&(s.indexOf(BASE+"/pyodide/")===0||s.indexOf(BASE+"/vendor/")===0)){return new Promise(function(ok,no){var id=++n;P[id]=[function(b){var t=/\.wasm$/.test(s)?"application/wasm":/\.json$/.test(s)?"application/json":"application/octet-stream";ok(new Response(b,{status:200,headers:{"Content-Type":t}}))},function(er){if(s.indexOf(BASE+"/pyodide/")===0){of("https://cdn.jsdelivr.net/pyodide/v0.26.4/full/"+s.slice(BASE.length+9)).then(ok,no)}else no(er)}];parent.postMessage({lf:s,id:id},"*")})}
return of(u,o)}})();`;
const shimJS=()=>JS(SHIM.replace('__B__',()=>J(pyLocal()?location.origin:'')));
addEventListener('message',async e=>{const d=e.data;if(!d||!d.lf||e.source!==$('pf').contentWindow)return;
 const b=location.origin;try{if(d.lf.indexOf(b+'/pyodide/')!==0&&d.lf.indexOf(b+'/vendor/')!==0)throw 0;
  const r=await fetch(d.lf);if(!r.ok)throw 0;const buf=await r.arrayBuffer();e.source.postMessage({lfid:d.id,buf:buf},'*',[buf])}catch(x){e.source.postMessage({lfid:d.id,err:1},'*')}});

const nativeJava=()=>{const C=window.Capacitor;return !!(C&&C.isNativePlatform&&C.isNativePlatform()&&typeof C.nativePromise==='function')};
const JBTN=t=>'<p><button onclick="parent.postMessage({java:1},\'*\')" style="padding:12px 18px;font-size:16px">'+t+'</button></p>';
const javaDoc=()=>DK+'<p><b>.java</b> runs offline in this app: it is compiled on your phone with the Eclipse Java compiler. Put <code>main</code> in a class named <b>Main</b> (or a public class).</p>'+JBTN('Run Java');
async function javaRun(){const pf=$('pf'),n=S.act;
 pf.srcdoc=DK+'<p>Compiling and running '+esc(n)+'... (the first run takes a few seconds)</p>';
 try{const r=await Capacitor.nativePromise('JavaRunner','run',{code:S.files[n],input:S.stdin||''});
  pf.srcdoc=DK+(r.err?'<pre style="color:#ff7b72">'+esc(r.err)+'</pre>':'')+'<pre>'+esc(r.out||(r.err?'':'(no output)'))+'</pre>'+JBTN('Run again')}
 catch(x){pf.srcdoc=DK+'<pre style="color:#ff7b72">'+esc(String(x.message||x))+'</pre><p>If this says the plugin is missing, use the cloud instead.</p>'+CBTN.replace('Run with full compiler (cloud)','Run in cloud')}}
addEventListener('message',e=>{if(e.data&&e.data.java&&e.source===$('pf').contentWindow)javaRun()});

Object.assign(CLOUD,{kts:'^Kotlin \\(2',gvy:'^Groovy',f95:'^Fortran',for:'^Fortran',oct:'^Octave',fsx:'^F#',lsp:'^Common Lisp',m:'^Objective-C',mm:'^Objective-C',pm:'^Perl',exs:'^Elixir'});

const SIN=()=>J(S.stdin||'');
const langJS=()=>LANGJS.replace('__LB__',()=>J(libMap())).replace('__SI__',()=>SIN());
const STOPB='<p><button onclick="window.__stop&&window.__stop()" style="padding:10px 16px">&#9632; Stop</button></p>';

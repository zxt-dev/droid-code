function onReady(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()}
(function(){
const SUPPORT_URL='';const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const row=document.querySelector('#sheet .row');
const add=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;row.appendChild(b)};
const css=document.createElement('style');
css.textContent='html.th-light{--bg:#fff;--p:#f3f4f6;--b:#d0d7de;--t:#1f2328;--m:#656d76;--a:#0969da}html.th-amoled{--bg:#000;--p:#0a0a0a;--b:#222}html.th-light #ta{caret-color:#000}html.th-light .k{color:#cf222e}html.th-light .s{color:#0a3069}html.th-light .c{color:#6e7781}html.th-light .n{color:#0550ae}html.th-light .f{color:#8250df}html.th-light .t{color:#116329}html.th-light .a{color:#953800}';
document.head.appendChild(css);
const TH=['dark','light','amoled'];
function applyTheme(){document.documentElement.className='th-'+(S.theme||'dark');const m=document.querySelector('meta[name=theme-color]');if(m)m.content=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()||'#0d1117'}
add('Theme',()=>{S.theme=TH[(TH.indexOf(S.theme||'dark')+1)%3];applyTheme();persist();msg('Theme: '+S.theme)});
onReady(applyTheme);
const SN=[
['HTML page',['<!doctype html>','<html>','<head>','<meta name="viewport" content="width=device-width,initial-scale=1">','<title>Page</title>','</head>','<body>','  ','</body>','</html>',''].join('\n')],
['HTML + Python + SQL',['<script type="text/sql">','CREATE TABLE t(name TEXT, n INT);','INSERT INTO t VALUES(\'a\',1),(\'b\',2);','SELECT * FROM t;','</script>','<script type="text/python">','print(db.execute("select sum(n) from t").fetchone()[0])','</script>',''].join('\n')],
['Flexbox center','display:flex;\nalign-items:center;\njustify-content:center;\n'],
['Fetch JSON (JS)','const r = await fetch("https://api.github.com");\nconst data = await r.json();\nconsole.log(data);\n'],
['Python function','def name(x):\n    return x\n\nprint(name(1))\n'],
['Python loop','for i in range(5):\n    print(i)\n'],
['SQL table','CREATE TABLE t(id INTEGER PRIMARY KEY, name TEXT);\nINSERT INTO t(name) VALUES(\'a\'),(\'b\');\nSELECT * FROM t;\n'],
['React component','function App(){\n  const [n,setN]=useState(0);\n  return <button onClick={()=>setN(n+1)}>Taps: {n}</button>;\n}\nexport default App;\n'],
['Android XML layout',['<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"','  android:layout_width="match_parent"','  android:layout_height="match_parent"','  android:orientation="vertical"','  android:padding="16dp">','  <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="Hello" android:textSize="24sp"/>','  <Button android:layout_width="match_parent" android:layout_height="wrap_content" android:text="Tap me"/>','</LinearLayout>',''].join('\n')],
['Notebook cell','#%% python\n']];
const sn=document.createElement('div');sn.className='ov';sn.hidden=true;sn.innerHTML='<div class="pane"></div>';document.body.appendChild(sn);
sn.firstChild.innerHTML='<b>Snippets</b>'+SN.map((s,i)=>'<button data-i="'+i+'" style="text-align:left">'+esc(s[0])+'</button>').join('');
sn.onclick=e=>{if(e.target===sn)return hide();const b=e.target.closest('button');if(!b)return;const s=SN[+b.dataset.i];hide();setTimeout(()=>{if(S.mode===2)setMode(1);ins(s[1])},150)};
add('Snippets',()=>show(sn));
const crcT=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t.push(c>>>0)}return t})();
const crc=b=>{let r=-1;for(let i=0;i<b.length;i++)r=crcT[(r^b[i])&255]^(r>>>8);return(r^-1)>>>0};
const u16=n=>[n&255,(n>>8)&255],u32=n=>[n&255,(n>>8)&255,(n>>16)&255,(n>>>24)&255];
function zip(files){const te=new TextEncoder(),parts=[],cd=[];let off=0;
 for(const f of files){const nb=te.encode(f[0]),d=f[1],c=crc(d),sz=u32(d.length),nl=u16(nb.length);
  const h=new Uint8Array([0x50,0x4b,3,4,20,0,0,8,0,0,0,0,33,0,...u32(c),...sz,...sz,...nl,0,0]);
  const g=new Uint8Array([0x50,0x4b,1,2,20,0,20,0,0,8,0,0,0,0,33,0,...u32(c),...sz,...sz,...nl,0,0,0,0,0,0,0,0,0,0,0,0,...u32(off)]);
  parts.push(h,nb,d);cd.push(g,nb);off+=h.length+nb.length+d.length}
 let cs=0;cd.forEach(x=>cs+=x.length);const n=files.length;
 const e=new Uint8Array([0x50,0x4b,5,6,0,0,0,0,...u16(n),...u16(n),...u32(cs),...u32(off),0,0]);
 return new Blob([...parts,...cd,e],{type:'application/zip'})}
async function saveBlob(b,n){const C=window.Capacitor,P=C&&C.Plugins;
 try{if(C&&C.isNativePlatform&&C.isNativePlatform()&&P&&P.Filesystem&&P.Share){const d=await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result.split(',')[1]);f.readAsDataURL(b)});const w=await P.Filesystem.writeFile({path:n,data:d,directory:'CACHE'});await P.Share.share({title:n,url:w.uri,dialogTitle:'Save '+n});return}
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);msg('Saved to Downloads')}catch(x){msg('Export failed: '+(x.message||x))}}
add('Export ZIP',()=>{const te=new TextEncoder(),f=[];for(const k in S.files)f.push([k,te.encode(S.files[k])]);
 for(const k in BIN){const m=/^data:[^;]*;base64,(.*)$/.exec(BIN[k]);if(m)f.push([k,Uint8Array.from(atob(m[1]),c=>c.charCodeAt(0))])}
 if(!f.length)return msg('Nothing to export');saveBlob(zip(f),'droid-code-project.zip')});
async function publish(){
 if(!window.GH||!GH.tok())return msg('Connect GitHub first (GitHub button)');
 if(!/^html?$/.test(ext(S.act)))return msg('Open an HTML file first');
 try{const u=await GH.api('/user'),nm=(prompt('Site name (letters, numbers, dashes)',S.act.replace(/\.\w+$/,'').replace(/[^\w-]/g,'-')||'my-site')||'').trim();if(!nm)return;
  const rp=u.login+'/'+nm;let r;
  try{r=await GH.api('/repos/'+rp)}catch(e){r=await GH.api('/user/repos',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:nm,auto_init:true,description:'Published from Droid Code'})});await new Promise(z=>setTimeout(z,2000))}
  const br=r.default_branch||'main',html=S.files[S.act],fl={'index.html':html};
  for(const k in S.files)if(k!==S.act&&!/\.nb$/.test(k)&&html.indexOf(k)>=0)fl[k]=S.files[k];
  msg('Publishing '+Object.keys(fl).length+' file(s)...');
  for(const p in fl){let sha;try{sha=(await GH.api('/repos/'+rp+'/contents/'+p+'?ref='+br)).sha}catch(e){}await GH.put(rp,p,fl[p],sha,br,'Publish from Droid Code')}
  try{await GH.api('/repos/'+rp+'/pages',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({source:{branch:br,path:'/'}})})}catch(e){}
  const url='https://'+u.login+'.github.io/'+nm+'/';
  try{await navigator.clipboard.writeText(url)}catch(e){}
  prompt('Live in about a minute. Link (copied if allowed):',url)}catch(x){msg(x.message)}}
add('Publish',publish);
if(SUPPORT_URL)add('♥ Support',()=>(window.GH?GH.openUrl:u=>window.open(u,'_blank'))(SUPPORT_URL));
})();

onReady(()=>{Object.assign(L,{lua:'lua',pl:'py',r:'py',scala:'js',groovy:'js',cc:'js',hpp:'js',ex:'py',exs:'py',hs:'sql'});KW.lua=new Set('and break do else elseif end false for function goto if in local nil not or repeat return then true until while'.split(' '));RE.lua=mk(CM.sql)});

onReady(()=>{CM.lisp=/;[^\n]*/;RE.lisp=mk(CM.lisp);KW.lisp=new Set('define lambda if cond else let let* letrec begin set! quote and or not display newline'.split(' '));CM.pl=/%[^\n]*/;RE.pl=mk(CM.pl);KW.pl=new Set('is mod rem not'.split(' '));Object.assign(L,{scm:'lisp',ss:'lisp',scheme:'lisp',pro:'pl',prolog:'pl',pl:'pl'})});

(function(){
const native=()=>{const C=window.Capacitor;return !!(C&&C.isNativePlatform&&C.isNativePlatform())};
const LG=[
['Python','py','dev',String.raw`print("Hello from Python")
for i in range(3):
    print(i)
`],
['JavaScript','js','dev',String.raw`console.log("Hello from JavaScript");
for (let i = 0; i < 3; i++) console.log(i);
`],
['TypeScript','ts','dev',String.raw`const greet = (n: string): string => "Hello, " + n;
console.log(greet("TypeScript"));
`],
['SQL','sql','dev',String.raw`CREATE TABLE t(n INT);
INSERT INTO t VALUES (1),(2),(3);
SELECT sum(n) AS total FROM t;
`],
['Lua','lua','dev',String.raw`print("Hello from Lua")
for i = 1, 3 do print(i) end
`],
['Ruby','rb','dev',String.raw`puts "Hello from Ruby"
3.times { |i| puts i }
`],
['Scheme','scm','dev',String.raw`(display "Hello from Scheme")
(newline)
(display (* 6 7))
`],
['Prolog','pro','dev',String.raw`parent(tom, bob).
parent(bob, ann).
grand(X, Z) :- parent(X, Y), parent(Y, Z).
?- grand(tom, W).
`],
['C++','cpp','app',String.raw`#include <iostream>
using namespace std;
int main() {
    for (int i = 1; i <= 3; i++) cout << "C++ says " << i << endl;
    return 0;
}
`],
['C','c','app',String.raw`#include <stdio.h>
int main() {
    printf("Hello from C\n");
    return 0;
}
`],
['Go','go','app',String.raw`package main

import "fmt"

func main() {
	for i := 1; i <= 3; i++ {
		fmt.Println("Go says", i)
	}
}
`],
['Java','java','app',String.raw`public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from Java");
        for (int i = 1; i <= 3; i++) System.out.println(i);
    }
}
`],
['Kotlin','kt','cloud',String.raw`fun main() {
    println("Hello from Kotlin")
    for (i in 1..3) println(i)
}
`],
['Rust','rs','cloud',String.raw`fn main() {
    println!("Hello from Rust");
    for i in 1..=3 {
        println!("{}", i);
    }
}
`],
['Swift','swift','cloud',String.raw`print("Hello from Swift")
for i in 1...3 { print(i) }
`],
['C#','cs','cloud',String.raw`using System;
class Program {
    static void Main() {
        Console.WriteLine("Hello from C#");
    }
}
`],
['PHP','php','dev',String.raw`<?php
echo "Hello from PHP\n";
for ($i = 1; $i <= 3; $i++) { echo $i . "\n"; }
`],
['Dart','dart','cloud',String.raw`void main() {
  print('Hello from Dart');
}
`],
['R','r','cloud',String.raw`cat("Hello from R\n")
for (i in 1:3) print(i)
`],
['Perl','pl','cloud',String.raw`print "Hello from Perl\n";
for my $i (1..3) { print "$i\n"; }
`],
['Haskell','hs','cloud',String.raw`main :: IO ()
main = do
  putStrLn "Hello from Haskell"
  mapM_ print [1..3]
`],
['Scala','scala','cloud',String.raw`object Main extends App {
  println("Hello from Scala")
}
`],
['Bash','sh','cloud',String.raw`echo "Hello from Bash"
for i in 1 2 3; do echo $i; done
`],
['Groovy','groovy','cloud',String.raw`println "Hello from Groovy"
`],
['Clojure','clj','dev',String.raw`(println "Hello from Clojure")
(println (map inc [1 2 3]))
`],
['Elixir','ex','cloud',String.raw`IO.puts("Hello from Elixir")
Enum.each(1..3, fn i -> IO.puts(i) end)
`],
['Erlang','erl','cloud',String.raw`main(_) ->
    io:format("Hello from Erlang~n").
`],
['OCaml','ml','cloud',String.raw`let () = print_endline "Hello from OCaml"
`],
['F#','fs','cloud',String.raw`printfn "Hello from F#"
`],
['Visual Basic','vb','cloud',String.raw`Module Program
    Sub Main()
        System.Console.WriteLine("Hello from VB.NET")
    End Sub
End Module
`],
['Pascal','pas','cloud',String.raw`program Hello;
begin
  writeln('Hello from Pascal');
end.
`],
['Fortran','f90','cloud',String.raw`program hello
  print *, "Hello from Fortran"
end program hello
`],
['COBOL','cob','cloud',String.raw`IDENTIFICATION DIVISION.
PROGRAM-ID. HELLO.
PROCEDURE DIVISION.
    DISPLAY "Hello from COBOL".
    STOP RUN.
`],
['D','d','cloud',String.raw`import std.stdio;
void main() {
    writeln("Hello from D");
}
`],
['Common Lisp','lisp','cloud',String.raw`(format t "Hello from Lisp~%")
`],
['Octave','oct','cloud',String.raw`disp("Hello from Octave")
x = 1:3
`],
['BASIC','bas','cloud',String.raw`print "Hello from BASIC"
`]
];
const where=w=>w==='dev'?'● on device':w==='app'?(native()?'● on device':'☁ cloud (on device in the Android app)'):'☁ cloud';
const ov=document.createElement('div');ov.className='ov';ov.hidden=true;ov.innerHTML='<div class="pane"></div>';document.body.appendChild(ov);
function draw(){ov.firstChild.innerHTML='<b>Pick a language</b><div style="color:var(--m);font-size:13px">Creates a starter file. On-device languages run right here; cloud ones need internet and ask before sending your code.</div>'+LG.map((l,i)=>'<button data-i="'+i+'" style="text-align:left">'+esc(l[0])+' <small style="color:var(--m)">'+where(l[2])+'</small></button>').join('')}
ov.onclick=e=>{if(e.target===ov)return hide();const b=e.target.closest('button');if(!b)return;const l=LG[+b.dataset.i];hide();setTimeout(()=>{newFile(l[1]==='java'?'Main.java':'hello.'+l[1],l[3]);if(!S.mode)setMode(1)},150)};
const row=document.querySelector('#sheet .row'),btn=document.createElement('button');btn.textContent='Languages';btn.onclick=()=>{draw();show(ov)};row.appendChild(btn);
})();

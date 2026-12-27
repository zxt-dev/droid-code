(function(){
function init(){
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const row=document.querySelector('#sheet .row');
const add=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;row.appendChild(b)};
const lj=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error('Could not load '+u+' (internet needed the first time)'));document.head.appendChild(s)});
const lany=us=>us.reduce((p,u)=>p.catch(()=>lj(u)),Promise.reject());
const lineStart=(v,n)=>{let i=0;for(let k=1;k<n;k++){const j=v.indexOf('\n',i);if(j<0)break;i=j+1}return i};

/* autocomplete */
const ac=document.createElement('div');ac.id='ac';
ac.style.cssText='display:none;gap:6px;padding:4px 6px;background:var(--p);border-top:1px solid var(--b);overflow-x:auto;white-space:nowrap';
document.getElementById('sym').before(ac);
function acUpdate(){
 const v=T.value,c=T.selectionStart,m=/[A-Za-z_$][\w$]*$/.exec(v.slice(0,c));
 if(!m||m[0].length<2||T.selectionStart!==T.selectionEnd){ac.style.display='none';return}
 const pre=m[0],set=new Set(KW[curLang()]?[...KW[curLang()]]:[]);
 (v.match(/[A-Za-z_$][\w$]{2,}/g)||[]).forEach(w=>set.add(w));
 const r=[...set].filter(w=>w.startsWith(pre)&&w!==pre).sort((a,b)=>a.length-b.length).slice(0,8);
 if(!r.length){ac.style.display='none';return}
 ac.innerHTML=r.map(w=>'<button style="min-height:34px;font-family:ui-monospace,monospace" data-w="'+E(w)+'">'+E(w)+'</button>').join('');
 ac.dataset.pre=pre;ac.style.display='flex'}
ac.addEventListener('pointerdown',e=>e.preventDefault());
ac.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const pre=ac.dataset.pre,s=T.selectionStart;T.focus();T.setSelectionRange(s-pre.length,s);ins(b.dataset.w);ac.style.display='none'});
T.addEventListener('input',acUpdate);T.addEventListener('click',acUpdate);

/* error check shown in the status bar */
const lintEl=document.createElement('span');lintEl.id='lint';
lintEl.style.cssText='flex:1;text-align:center;font-weight:600;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:0 8px';
document.getElementById('st').insertBefore(lintEl,document.getElementById('lb'));
let lintLine=0,lintTimer,lastAct='';
lintEl.onclick=()=>{if(!lintLine)return;const i=lineStart(T.value,lintLine);T.focus();T.setSelectionRange(i,i);sc(i);sync()};
function setLint(m,ln){lintLine=ln||0;lintEl.textContent=m?'⚠ '+m:''}
async function lint(){
 const e=ext(S.act),v=T.value;
 if(e==='json'){try{JSON.parse(v);setLint('')}catch(x){const m=/position (\d+)/.exec(x.message),ln=m?v.slice(0,+m[1]).split('\n').length:0;setLint((ln?'Line '+ln+': ':'')+x.message.split(' in JSON')[0].slice(0,60),ln)}return}
 if(e==='js'||e==='mjs'){
  try{
   if(!window.acorn)await lany(['vendor/acorn.min.js','https://cdn.jsdelivr.net/npm/acorn@8.15.0/dist/acorn.min.js']);
   acorn.parse(v,{ecmaVersion:'latest',sourceType:'module',allowAwaitOutsideFunction:true,allowReturnOutsideFunction:true,allowHashBang:true});setLint('')
  }catch(x){setLint(x.loc?'Line '+x.loc.line+': '+String(x.message).replace(/\s*\(\d+:\d+\)$/,'').slice(0,60):'',x.loc?x.loc.line:0)}
  return}
 setLint('')}
T.addEventListener('input',()=>{clearTimeout(lintTimer);lintTimer=setTimeout(lint,700)});
setInterval(()=>{if(S.act!==lastAct){lastAct=S.act;lint()}},700);

/* format code */
const PARS={js:'babel',mjs:'babel',jsx:'babel',json:'json',ts:'typescript',tsx:'typescript',html:'html',htm:'html',css:'css',scss:'scss',md:'markdown',yaml:'yaml',yml:'yaml'};
const NEED={babel:['babel','estree'],json:['babel','estree'],typescript:['typescript','estree'],html:['html'],css:['postcss'],scss:['postcss'],markdown:['markdown'],yaml:['yaml']};
async function format(){
 const p=PARS[ext(S.act)];
 if(!p)return msg('Formatting supports JS, TS, JSON, HTML, CSS, Markdown and YAML');
 try{
  msg('Formatting...');
  const CD='https://cdn.jsdelivr.net/npm/prettier@3.6.2/';
  if(!window.prettier)await lany(['vendor/prettier/standalone.js',CD+'standalone.js']);
  window.__pp=window.__pp||{};
  for(const n of NEED[p]){if(!window.__pp[n]){await lany(['vendor/prettier/plugins/'+n+'.js',CD+'plugins/'+n+'.js']);window.__pp[n]=1}}
  const out=await prettier.format(T.value,{parser:p,plugins:Object.values(window.prettierPlugins||{})});
  T.focus();T.select();
  if(!document.execCommand('insertText',false,out)){T.value=out;T.dispatchEvent(new Event('input'))}
  msg('Formatted')
 }catch(x){msg('Could not format: '+String(x.message||x).split('\n')[0].slice(0,80))}}
window.dcFormat=format;
add('Format',format);

/* search all files */
const fb=document.getElementById('fb'),ba=document.createElement('button');
ba.textContent='All';ba.title='Search all files';fb.appendChild(ba);
const ov=document.createElement('div');ov.className='ov';ov.id='sres';ov.hidden=true;ov.innerHTML='<div class="pane"></div>';document.body.appendChild(ov);
let sres=[],sq='';
ba.onclick=()=>{
 const q=document.getElementById('q').value;if(!q)return msg('Type something to find');
 const lq=q.toLowerCase();sres=[];sq=q;
 for(const n of Object.keys(S.files)){S.files[n].split('\n').forEach((l,i)=>{if(sres.length<150&&l.toLowerCase().includes(lq))sres.push([n,i+1,l.trim().slice(0,90)])})}
 ov.firstChild.innerHTML='<b>'+sres.length+' match(es) for "'+E(q)+'"</b>'+sres.map((r,i)=>'<button data-i="'+i+'" style="text-align:left"><small style="color:var(--m)">'+E(r[0])+':'+r[1]+'</small><br>'+E(r[2])+'</button>').join('');
 show(ov)};
ov.onclick=e=>{
 if(e.target===ov)return hide();
 const b=e.target.closest('button');if(!b)return;
 const r=sres[+b.dataset.i];hide();
 setTimeout(()=>{openFile(r[0]);const v=T.value,i=lineStart(v,r[1])+Math.max(0,(v.split('\n')[r[1]-1]||'').toLowerCase().indexOf(sq.toLowerCase()));T.focus();T.setSelectionRange(i,i+sq.length);sc(i);sync()},150)};

/* program input (stdin) */
const io=document.createElement('div');io.className='ov';io.hidden=true;
io.innerHTML='<div class="pane"><b>Program input</b><div style="color:var(--m);font-size:13px">One line per answer. Used by input() in Python, prompt() in JavaScript, Scanner in Java, cin and scanf in C and C++, io.read in Lua and gets in Ruby.</div><textarea id="sin" rows="5" style="font:16px ui-monospace,monospace;background:var(--bg);color:var(--t);border:1px solid var(--b);border-radius:8px;padding:8px"></textarea><div class="row"><button id="sok">Save and run again</button></div></div>';
document.body.appendChild(io);
add('Input',()=>{document.getElementById('sin').value=S.stdin||'';show(io)});
io.onclick=e=>{if(e.target===io)return hide();if(e.target.id==='sok'){S.stdin=document.getElementById('sin').value;persist();hide();setTimeout(()=>pvSoon(1),150)}};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

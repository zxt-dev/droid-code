(function(){
const K='dcgh',MIME={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',gif:'image/gif',webp:'image/webp',ico:'image/x-icon',bmp:'image/bmp'},SKIP=/\.(woff2?|ttf|otf|zip|gz|pdf|mp3|mp4|wav|ogg|webm|jar|apk|so|exe|bin|wasm|class|jks|keystore|lock)$/i;
let tok=localStorage.getItem(K)||'',me=null,repos=null;
const el=document.createElement('div');el.className='ov';el.hidden=true;el.innerHTML='<div class="pane" id="ghp"></div>';document.body.appendChild(el);
const P=()=>document.getElementById('ghp'),G=()=>S.gh||(S.gh={});
const dec=b=>new TextDecoder().decode(Uint8Array.from(atob(b.replace(/\s/g,'')),c=>c.charCodeAt(0)));
const enc=s=>{const u=new TextEncoder().encode(s);let x='';for(let i=0;i<u.length;i+=8192)x+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(x)};
const hs=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return h};
async function api(p,o){o=o||{};const r=await fetch(p[0]==='/'?'https://api.github.com'+p:p,Object.assign({},o,{headers:Object.assign({Authorization:'Bearer '+tok,Accept:'application/vnd.github+json'},o.headers)}));if(!r.ok){const t=await r.json().catch(()=>({}));throw new Error(r.status+' '+(t.message||r.statusText))}return r.json()}
const changed=()=>Object.keys(G()).filter(n=>n in S.files&&hs(S.files[n])!==G()[n].h);
function render(){
 if(!tok){P().innerHTML='<b>Connect GitHub</b><div style="color:var(--m);font-size:14px">Step 1: sign in to GitHub and tap Generate token (settings are pre-filled).</div><button id="gT" style="background:#238636;border-color:#238636;min-height:48px">1. Create token on GitHub</button><div style="color:var(--m);font-size:14px">Step 2: copy the token, come back here and paste it.</div><button id="gV" style="min-height:48px">2. Paste token from clipboard</button><div class="row"><input id="gt" type="password" placeholder="or paste token here" autocomplete="off"><button id="gc">Connect</button></div>';return}
 if(!me){P().textContent='Loading...';api('/user').then(u=>{me=u;return loadRepos()}).catch(x=>{msg(x.message);tok='';localStorage.removeItem(K);render()});return}
 draw();status()}
function draw(){
 P().innerHTML='<div class="row"><b style="flex:1">'+esc(me.login)+'</b><button id="gR">↻</button><button id="gX">Sign out</button></div><div class="row"><button id="gC">Commit changes ('+changed().length+')</button><button id="gP">Push this file…</button></div><div style="color:var(--m);font-size:13px">Open loads a repo and previews it. The badge is the latest build result.</div>'
 +(repos||[]).map((r,i)=>'<div class="fi"><span><b>'+esc(r.name)+'</b>'+(r.private?' 🔒':'')+'</span><b id="st'+i+'">…</b><button data-o="'+i+'">Open</button>'+(r.has_pages?'<button data-l="'+i+'">Live</button>':'')+'</div>').join('')}
async function loadRepos(){repos=await api('/user/repos?sort=pushed&per_page=40&affiliation=owner,collaborator,organization_member');draw();status()}
function status(){(repos||[]).slice(0,25).forEach(async(r,i)=>{const t=document.getElementById('st'+i);try{const w=(await api('/repos/'+r.full_name+'/actions/runs?per_page=1')).workflow_runs[0];if(t)t.textContent=!w?'—':w.status!=='completed'?'⏳':w.conclusion==='success'?'✅':'❌'}catch(x){if(t)t.textContent='—'}})}
async function openRepo(r){
 msg('Loading '+r.name+'...');
 try{const br=r.default_branch,t=await api('/repos/'+r.full_name+'/git/trees/'+br+'?recursive=1');
 const fl=t.tree.filter(x=>x.type==='blob'&&x.size<150000&&!SKIP.test(x.path)&&!/(^|\/)(node_modules|\.git)\//.test(x.path)).slice(0,60);
 if(!fl.length)return msg('No files found');
 const clash=fl.filter(x=>x.path in S.files).length;
 if(clash&&!confirm(clash+' local file(s) with the same names will be replaced. Continue?'))return;
 for(let i=0;i<fl.length;i+=8)await Promise.all(fl.slice(i,i+8).map(async x=>{const b=await api('/repos/'+r.full_name+'/git/blobs/'+x.sha),e=ext(x.path);
  if(BINX.test(e)){if(MIME[e])BIN[x.path]='data:'+MIME[e]+';base64,'+b.content.replace(/\s/g,'')}
  else{const tx=dec(b.content);S.files[x.path]=tx;G()[x.path]={repo:r.full_name,p:x.path,sha:x.sha,br:br,h:hs(tx)}}}));
 persist();
 const tx=fl.filter(x=>x.path in S.files),ent=(tx.find(x=>/^index\.html?$/i.test(x.path))||tx.find(x=>/\.html?$/i.test(x.path))||tx[0]);
 hide();setTimeout(()=>{if(ent)openFile(ent.path);if(!S.mode)setMode(1);msg('Loaded '+fl.length+' files from '+r.name)},60)
 }catch(x){msg(x.message)}}
async function put(rp,path,text,sha,br,m){const b={message:m,content:enc(text),branch:br};if(sha)b.sha=sha;return api('/repos/'+rp+'/contents/'+path.split('/').map(encodeURIComponent).join('/'),{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)})}
async function commit(){const ch=changed();if(!ch.length)return msg('No changes to commit');
 const m=prompt('Commit message ('+ch.length+' file(s))','Update from Droid Code');if(!m)return;
 for(const n of ch){const g=G()[n];try{const d=await put(g.repo,g.p||n,S.files[n],g.sha,g.br,m);g.sha=d.content.sha;g.h=hs(S.files[n])}catch(x){msg(n+': '+x.message);return}}
 persist();msg('Committed '+ch.length+' file(s). Checking build...');draw();setTimeout(status,6000);setTimeout(status,25000)}
async function pushAs(){const cur=G()[S.act],v=prompt('Push '+S.act+' to (owner/repo:path)',cur?cur.repo+':'+cur.p:me.login+'/');if(!v)return;
 const a=v.split(':'),rp=a[0].trim(),path=(a[1]||S.act).trim().replace(/^\//,'');if(!/^[^/]+\/[^/]+$/.test(rp))return msg('Use owner/repo:path');
 try{const r=await api('/repos/'+rp),br=r.default_branch;let sha;try{sha=(await api('/repos/'+rp+'/contents/'+path+'?ref='+br)).sha}catch(x){}
  const m=prompt('Commit message','Update '+path);if(!m)return;
  const d=await put(rp,path,T.value,sha,br,m);G()[S.act]={repo:rp,p:path,sha:d.content.sha,br:br,h:hs(T.value)};persist();msg('Pushed to '+rp);draw();setTimeout(status,6000)}catch(x){msg(x.message)}}
el.addEventListener('click',async e=>{
 if(e.target===el)return hide();
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='gT')openUrl(TURL);else if(b.id==='gV')paste();else if(b.id==='gc'){tok=document.getElementById('gt').value.trim();if(!tok)return;localStorage.setItem(K,tok);me=null;render()}
 else if(b.id==='gX'){tok='';me=null;repos=null;localStorage.removeItem(K);render()}
 else if(b.id==='gR'){try{await loadRepos()}catch(x){msg(x.message)}}
 else if(b.id==='gC')commit();
 else if(b.id==='gP')pushAs();
 else if(b.dataset.o!==undefined)openRepo(repos[+b.dataset.o]);
 else if(b.dataset.l!==undefined){const r=repos[+b.dataset.l];openUrl('https://'+r.owner.login+'.github.io/'+(r.name.toLowerCase()===r.owner.login.toLowerCase()+'.github.io'?'':r.name+'/'))}});
const TURL='https://github.com/settings/tokens/new?scopes=repo,workflow&description=Droid%20Code&default_expires_at=90';
const openUrl=u=>{const C=window.Capacitor;if(C&&C.isNativePlatform&&C.isNativePlatform()&&C.Plugins&&C.Plugins.Browser)C.Plugins.Browser.open({url:u});else window.open(u,'_blank')};
async function paste(q){try{const t=((await navigator.clipboard.readText())||'').trim();if(/^(ghp_|github_pat_|gho_|ghu_)\w+$/.test(t)){tok=t;localStorage.setItem(K,tok);me=null;render()}else if(!q)msg('Copy the token first, then tap again')}catch(x){if(!q)msg('Cannot read the clipboard. Long-press the box and paste.')}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!el.hidden&&!tok)paste(true)});
window.GH={api:api,put:put,tok:()=>tok,openUrl:openUrl};const go=()=>{show(el);render()};['bG','bGH'].forEach(i=>document.getElementById(i).onclick=go);
})();

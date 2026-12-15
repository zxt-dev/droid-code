// Gateway receiver for Droid Code. Lets another app (such as Forge Engine) hand it a
// set of files to preview in one click. Optional: Droid Code works the same without it.
// Only the page that opened this one (window.opener) is listened to, and the person
// must approve every bundle. Message format v1 is described in the Forge Engine repo
// (docs/GATEWAY.md).
(function () {
  const opener = window.opener;
  if (!opener || opener === window) return;
  const tell = (m) => { try { opener.postMessage(m, '*'); } catch (e) { /* opener is gone */ } };
  const clean = (p) => String(p).replace(/\\/g, '/').split('/').filter((x) => x && x !== '.' && x !== '..').join('/');

  addEventListener('message', (e) => {
    if (e.source !== opener || !e.data || e.data.v !== 1) return;
    if (e.data.type === 'gateway:ping') return tell({ type: 'gateway:ready', v: 1 });
    if (e.data.type !== 'gateway:bundle') return;
    const d = e.data, text = d.files || {}, bin = d.binaries || {};
    const names = Object.keys(text).concat(Object.keys(bin));
    if (!names.length || names.length > 200) return;
    const from = String(d.from || 'Another app').slice(0, 40);
    if (!confirm(from + ' wants to add ' + names.length + ' files to this editor. Files with the same name are replaced. Allow?')) return;
    let first = null;
    for (const k of Object.keys(text)) { const n = clean(k); if (n) { S.files[n] = String(text[k]); if (k === d.open) first = n; } }
    for (const k of Object.keys(bin)) {
      const n = clean(k);
      if (!n || !BINX.test(ext(n)) || !/^data:/.test(bin[k])) continue;
      BIN[n] = bin[k]; S.files[n] = '(binary file)';
      if (k === d.open) first = n;
    }
    if (typeof rList === 'function') rList();
    openFile(first || clean(names[0]));
    setMode(2);   // full-screen preview; the button at the top right goes back to code
    if (typeof msg === 'function') msg(names.length + ' files from ' + from);
  });
  tell({ type: 'gateway:ready', v: 1 });
})();

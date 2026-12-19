const pw = require('playwright');
const { tests, NB } = require('./cases.js');
const BASE = 'http://localhost:8000/index.html';
const lines = [];
function log(s) { lines.push(s); console.log(s); }
async function frameText(page) {
  try {
    const h = await page.$('#pf');
    if (!h) return '';
    const fr = await h.contentFrame();
    if (!fr) return '';
    return await fr.evaluate(() => (document.body ? document.body.innerText : ''));
  } catch (e) { return ''; }
}
async function waitFor(page, re, ms, before) {
  const t0 = Date.now();
  let txt = '';
  while (Date.now() - t0 < ms) {
    if (before) { try { await before(page); } catch (e) {} }
    txt = await frameText(page);
    if (re.test(txt)) return [true, txt];
    await page.waitForTimeout(1500);
  }
  return [false, txt];
}

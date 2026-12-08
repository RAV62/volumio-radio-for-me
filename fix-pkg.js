// fix-pkg.js - restores Cyrillic in package.json after CP1251 damage.
// The script file itself is pure ASCII: Russian text appears only as
// character codes, so it can be saved in any encoding (UTF-8 or ANSI).
// Run: node fix-pkg.js   (in the plugin repo folder)
'use strict';
const fs = require('fs');
const T = "\u0402\u0403\u201a\u0453\u201e\u2026\u2020\u2021\u20ac\u2030\u0409\u2039\u040a\u040c\u040b\u040f\u0452\u2018\u2019\u201c\u201d\u2022\u2013\u2014\u0098\u2122\u0459\u203a\u045a\u045c\u045b\u045f\u00a0\u040e\u045e\u0408\u00a4\u0490\u00a6\u00a7\u0401\u00a9\u0404\u00ab\u00ac\u00ad\u00ae\u0407\u00b0\u00b1\u0406\u0456\u0491\u00b5\u00b6\u00b7\u0451\u2116\u0454\u00bb\u0458\u0405\u0455\u0457\u0410\u0411\u0412\u0413\u0414\u0415\u0416\u0417\u0418\u0419\u041a\u041b\u041c\u041d\u041e\u041f\u0420\u0421\u0422\u0423\u0424\u0425\u0426\u0427\u0428\u0429\u042a\u042b\u042c\u042d\u042e\u042f\u0430\u0431\u0432\u0433\u0434\u0435\u0436\u0437\u0438\u0439\u043a\u043b\u043c\u043d\u043e\u043f\u0440\u0441\u0442\u0443\u0444\u0445\u0446\u0447\u0448\u0449\u044a\u044b\u044c\u044d\u044e\u044f"; // T[i] = CP1251 char for byte 0x80+i
const C2B = {};
for (let i = 0; i < T.length; i++) C2B[T[i]] = 0x80 + i;
C2B['\u0098'] = 0x98;
function undo(s) {
  if (typeof s !== 'string' || !s) return null;
  let moji = false; const bytes = [];
  for (const ch of s) {
    const c = ch.codePointAt(0);
    if (c < 0x80) { bytes.push(c); continue; }
    const b = C2B[ch];
    if (b === undefined) return null; // char outside CP1251 - not our damage
    moji = true; bytes.push(b);
  }
  if (!moji) return null;
  let out;
  try { out = Buffer.from(bytes).toString('utf8'); } catch (e) { return null; }
  if (out.indexOf('\uFFFD') !== -1) return null;   // lost bytes - leave as is
  if (!/[\u0400-\u04FF]/.test(out)) return null;  // no Cyrillic - leave as is
  return out;
}
function walk(o, p) {
  for (const k of Object.keys(o)) {
    const v = o[k];
    if (typeof v === 'string') {
      const r = undo(v);
      if (r) { console.log('fixed ' + p + '.' + k + ': ' + r); o[k] = r; }
    } else if (v && typeof v === 'object') walk(v, p + '.' + k);
  }
}
const j = JSON.parse(fs.readFileSync('package.json', 'utf8'));
walk(j, 'package');
fs.writeFileSync('package.json', JSON.stringify(j, null, 2) + '\n');
console.log('--- result ---');
console.log('name: ' + j.name);
if (j.description) console.log('description: ' + j.description);

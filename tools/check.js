// Prüft data/fragen.js auf Format und Plausibilität.
// Aufruf: node tools/check.js [pfad/zu/fragen.js]
const fs = require('fs');
const path = process.argv[2] || require('path').join(__dirname, '..', 'data', 'fragen.js');
global.window = {};
eval(fs.readFileSync(path, 'utf8'));
const FW = window.FW;
const err = [];
const fid = new Set(FW.fields.map(f => f.id));
const seen = new Set();
const req = ['id', 'f', 't', 'k', 's', 'u', 'z', 'ai', 'h', 'th', 'st', 'n', 'ki', 'sim', 'src'];
for (const q of FW.q) {
  if (seen.has(q.id)) err.push('doppelte id ' + q.id);
  seen.add(q.id);
  for (const k of req) if (q[k] === undefined) err.push(q.id + ': fehlt ' + k);
  if (!fid.has(q.f)) err.push(q.id + ': unbekanntes Feld ' + q.f);
  if (!Array.isArray(q.h) || q.h.length !== FW.yrs.length) err.push(q.id + ': h passt nicht zu yrs');
  if (!['off', 'prog', 'claim', 'done'].includes(q.s)) err.push(q.id + ': Status ' + q.s);
  for (const v of [q.u, q.z, q.ai]) if (typeof v !== 'number' || v < 0 || v > 100) err.push(q.id + ': Wert außerhalb 0-100');
  for (const n of q.n || []) if (!/^\d{4}(-\d{2})?$/.test(n[0])) err.push(q.id + ': Datum ' + n[0]);
  if (q.v && q.v > FW.version) err.push(q.id + ': v größer als FW.version');
}
const avg = a => a.reduce((s, x) => s + x, 0) / a.length;
const fsU = FW.fields.map(f => avg(FW.q.filter(q => q.f === f.id).map(q => q.u)));
console.log(`Version ${FW.version}, Stand ${FW.stand}: ${FW.q.length} Fragen in ${FW.fields.length} Feldern, Index ${avg(fsU).toFixed(1)}`);
if (err.length) { console.error(err.join('\n')); process.exit(1); }
console.log('OK');

// Zusätzliche Listen: Zukunftstechnologien, Beispiele, Blindspots, eigene Funde
const err2 = [];
const https = u => /^https:\/\/[^\s"'<>]+$/.test(u || '');
for (const [name, L] of [['zt', FW.zt], ['spin', FW.spin], ['blind', FW.blind]]) {
  for (const x of L || []) {
    if (!x.t) err2.push(name + ': Titel fehlt');
    for (const [l, u] of x.q || []) if (!l || !https(u)) err2.push(name + ' „' + x.t + '“: Quelle ohne https-URL');
  }
}
const ids = new Set(FW.q.map(q => q.id));
for (const e of FW.eigen || []) {
  if (!Array.isArray(e) || e.length < 5) { err2.push('eigen: Eintrag braucht [Datum, Frage-id, versucht, Ergebnis, Art]'); continue; }
  if (!/^\d{4}-\d{2}(-\d{2})?$/.test(e[0])) err2.push('eigen: Datum ' + e[0]);
  if (!ids.has(e[1])) err2.push('eigen: unbekannte Frage ' + e[1]);
  if (!['teil', 'luecke', 'nichts'].includes(e[4])) err2.push('eigen: Art ' + e[4]);
}
if (err2.length) { console.error(err2.join('\n')); process.exit(1); }

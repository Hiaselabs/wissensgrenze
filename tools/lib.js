// Gemeinsame Funktionen: data/fragen.js lesen und im gleichen Format zurückschreiben.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const FILE = path.join(__dirname, '..', 'data', 'fragen.js');

function load(file = FILE) {
  const src = fs.readFileSync(file, 'utf8');
  const head = src.slice(0, src.indexOf('window.FW='));
  const ctx = { window: {} };
  vm.runInNewContext(src, ctx, { filename: file });
  if (!ctx.window.FW) throw new Error('window.FW fehlt in ' + file);
  return { FW: ctx.window.FW, head };
}

// Reihenfolge der Felder je Frage, damit die Datei lesbar bleibt
const ORDER = ['id', 'f', 't', 'k', 's', 'u', 'z', 'ai', 'kk', 'ang', 'angl', 'wer', 'th', 'st', 'n', 'ki', 'src', 'h', 'sim', 'v', 'r'];
function sortKeys(a) {
  const o = {};
  for (const k of ORDER) if (a[k] !== undefined) o[k] = a[k];
  for (const k of Object.keys(a)) if (!(k in o)) o[k] = a[k];
  return o;
}

function save(data, file = FILE) {
  const { FW, head } = data;
  const lines = a => a.map(x => JSON.stringify(x)).join(',\n');
  let out = head + 'window.FW={\n' +
    'version:' + JSON.stringify(FW.version) + ',\n' +
    'stand:' + JSON.stringify(FW.stand) + ',\n' +
    'yrs:' + JSON.stringify(FW.yrs) + ',\n' +
    'now:' + JSON.stringify(FW.now) + ',\n' +
    'log:[\n' + lines(FW.log) + '\n],\n' +
    'fields:[\n' + lines(FW.fields) + '\n],\n';
  if (FW.zt) out += 'zt:[\n' + lines(FW.zt) + '\n],\n';
  if (FW.spin) out += 'spin:[\n' + lines(FW.spin) + '\n],\n';
  if (FW.blind) out += 'blind:[\n' + lines(FW.blind) + '\n],\n';
  if (FW.eigen) out += 'eigen:[' + (FW.eigen.length ? '\n' + lines(FW.eigen) + '\n' : '') + '],\n';
  out += 'q:[\n' + FW.q.map(q => JSON.stringify(sortKeys(q))).join(',\n') + '\n]};\n';
  fs.writeFileSync(file, out, 'utf8');
}

module.exports = { load, save, FILE };

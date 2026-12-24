#!/usr/bin/env node
// Macht aus der FrontierWatch-Artefaktseite die Fassung für GitHub (lokale Schriften und Karte, ohne Artefakt-Hülle).
// Aufruf: node tools/frontier.js <artefakt-index.html> <ziel.html> [weitere Ziele …]
const fs = require('fs'), path = require('path');
const [src, ...ziele] = process.argv.slice(2);
if (!src || !ziele.length) { console.error('Aufruf: node tools/frontier.js <artefakt.html> <ziel.html> …'); process.exit(2); }
let s = fs.readFileSync(src, 'utf8');
const i = s.indexOf('<!DOCTYPE html>');
if (i < 0) { console.error('Abbruch: <!DOCTYPE html> nicht gefunden'); process.exit(1); }
s = s.slice(i).trimEnd();
if (/<\/body>\s*<\/html>$/i.test(s)) s = s.replace(/\s*<\/body>\s*<\/html>$/i, '');
s = s.replace(/<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\s*<link rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin>\s*<link href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link rel="stylesheet" href="fonts/fonts.css">');
if (/fonts\.(googleapis|gstatic)\.com/.test(s) || !s.includes('fonts/fonts.css')) { console.error('Abbruch: Schriften konnten nicht umgestellt werden'); process.exit(1); }
// Die Weltkarte kommt aus lib/karte.js statt von cdnjs und jsdelivr (kein Fremdserver, rund 115 KB)
if (ziele.every(z => fs.existsSync(path.join(path.dirname(z), 'lib/karte.js')))) {
  s = s.replace(/await loadAny\(\['https:\/\/cdnjs[^\]]*\/d3\/[^\]]*\]\)/, "await loadAny(['lib/karte.js'])").replace(/&&await loadAny\(\['https:\/\/cdnjs[^\]]*\]\)/g, '');
}
if (/['"]https:\/\/(cdnjs|cdn\.jsdelivr|unpkg)/.test(s)) console.warn('Hinweis: Die Seite lädt noch Skripte von fremden Servern.');
// Der Browser darf nur laden, was im Repo liegt, und nirgendwohin senden
if (!s.includes('Content-Security-Policy')) s = s.replace(/<meta charset=["']?utf-8["']?\s*\/?>/i, m => m + '\n' + `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self' 'unsafe-inline' file:; style-src 'self' 'unsafe-inline' file:; font-src 'self' data: file:; img-src 'self' data: blob: file:; media-src 'self' data: blob: file:; connect-src 'self'; frame-src 'none'; worker-src 'self' blob:; manifest-src 'self'; form-action 'none'; base-uri 'none'">`);
if (s.length < 300000 || !s.includes('const CATRAW=')) { console.error('Abbruch: Datei wirkt unvollständig'); process.exit(1); }
for (const m of s.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)) { if (!/type="?(application|module)/.test(m[0].slice(0, 80))) new Function(m[1]); }
for (const z of ziele) fs.writeFileSync(z, s + '\n');
console.log('OK: ' + ziele.join(', ') + ', Stand ' + (s.match(/STAND='([\d-]+)'/) || [])[1]);

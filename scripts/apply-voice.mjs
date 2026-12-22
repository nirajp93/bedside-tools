// Adds the Science / Patient voices to a tool's "Go deeper" blocks (see docs/teaching.md).
// Usage: node scripts/apply-voice.mjs <slug> <voice.json>
// voice.json: {"<chapter id>": {"nuance": "science row", "pt": ["Say it simply", "Picture it", "Check they got it"]}, ...}
// Writes <script id="voice-data"> (NUANCE, PT_DEEP) before the tool's deeper-data block and switches its Go deeper
// renderer to the two-voice version. Safe to run again: the voice-data block is replaced.
import { readFileSync, writeFileSync } from 'node:fs';
const [slug, src] = process.argv.slice(2);
if (!slug || !src) { console.error('usage: node scripts/apply-voice.mjs <slug> <voice.json>'); process.exit(1); }
const file = `${slug}/index.html`;
let s = readFileSync(file, 'utf8');
const V = JSON.parse(readFileSync(src, 'utf8'));
const ids = [...s.matchAll(/"([a-z0-9-]+)": \[\[/g)].map(m => m[1]);
const deeper = s.match(/<script[^>]*id="deeper-data"[^>]*>[\s\S]*?<\/script>/);
if (!deeper) throw new Error(slug + ': no deeper-data block');
let known = new Set([...deeper[0].matchAll(/"([a-z0-9-]+)": \[\[/g)].map(m => m[1]));
// Tools with their own Go deeper renderer keep other shapes ({m,w,t} objects, [m,w,t] arrays, window.DEEPER):
// read the keys from the data itself. Their renderer calls window.btVoiceDeep(details, id) from theme.js.
const custom = s.includes('btVoiceDeep(');
if (custom) {
  const body = deeper[0].replace(/^<script[^>]*>/, '').replace(/<\/script>$/, '').replace(/\/\*[\s\S]*?\*\//g, '').trim()
    .replace(/^(window\.\w+|var \w+)\s*=\s*/, '').replace(/;\s*$/, '');
  known = new Set(Object.keys(JSON.parse(body)));
}
const NUANCE = {}, PT = {};
for (const [id, v] of Object.entries(V)) {
  if (!known.has(id)) throw new Error(slug + ': unknown chapter ' + id);
  if (v.nuance) NUANCE[id] = v.nuance;
  if (v.pt) { if (v.pt.length !== 3) throw new Error(slug + ' ' + id + ': pt needs 3 rows'); PT[id] = v.pt; }
}
const esc = o => JSON.stringify(o, null, 0).replace(/</g, '\\u003c');
const block = `<script id="voice-data">\n/* Two voices for Go deeper (theme.js "Explain for" switch). NUANCE: extra science row; PT_DEEP: say it simply, picture it, check they got it. Text only: no dose or threshold beyond the tool's own cards. */\nvar NUANCE = ${esc(NUANCE)};\nvar PT_DEEP = ${esc(PT)};\n</script>\n`;
s = s.replace(/<script id="voice-data">[\s\S]*?<\/script>\n/, '');
if (custom) s = s.replace('<script src="/theme.js"></script>\n', '<script src="/theme.js"></script>\n' + block);
else s = s.replace('<script id="deeper-data">', block + '<script id="deeper-data">');
const OLD = 'd.innerHTML = "<summary>Go deeper: mechanism and rationale</summary><div class=\\"dpx\\">" + D[id].map(function(r){ return "<div><span class=\\"dl\\">" + r[0] + "</span><p>" + r[1] + "</p></div>"; }).join("") + "</div>";';
const NEW = 'var rows = D[id].concat(window.NUANCE && NUANCE[id] ? [["The nuance", NUANCE[id]]] : []), P = window.PT_DEEP && PT_DEEP[id]; d.innerHTML = "<summary>" + (P ? "<span data-v=\\"sci\\">Go deeper: mechanism and rationale</span><span data-v=\\"pt\\">' + 'Explain it to a patient</span>" : "Go deeper: mechanism and rationale") + "</summary><div class=\\"dpx\\"" + (P ? " data-v=\\"sci\\"" : "") + ">" + rows.map(function(r){ return "<div><span class=\\"dl\\">" + r[0] + "</span><p>" + r[1] + "</p></div>"; }).join("") + "</div>" + (P ? "<div class=\\"dpx\\" data-v=\\"pt\\">" + [["Say it simply", P[0]], ["Picture it", P[1]], ["Check they got it", P[2]]].map(function(r){ return "<div><span class=\\"dl\\">" + r[0] + "</span><p>" + r[1] + "</p></div>"; }).join("") + "</div>" : "");';
if (custom) {}
else if (s.includes(OLD)) s = s.replace(OLD, NEW);
else if (!s.includes('Explain it to a patient')) throw new Error(slug + ': Go deeper renderer not recognised');
writeFileSync(file, s);
const missing = [...known].filter(k => !PT[k]);
console.log(`${slug}: ${Object.keys(PT).length}/${known.size} chapters with patient voice` + (missing.length ? `; missing ${missing.join(', ')}` : ''));

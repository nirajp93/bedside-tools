#!/usr/bin/env node
/* Converts a tool to the current design system (docs/design.md, "Type and shape").
     node scripts/migrate-tokens.mjs <slug> [slug ...]
   - every px font-size becomes the nearest --fs-* step (nothing under 12 px)
   - every px border-radius becomes an --r-* name (0 and 50% stay)
   - the tool's own .guard and .trial rules are removed (theme.js supplies them)
   - <html> gets data-ds="2"
   Review the page in light and dark afterwards: this changes sizes, not content. */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

export const fs = px => px <= 12.5 ? 'xs' : px <= 13.5 ? 'sm' : px <= 14.5 ? 'ui' : px <= 15.5 ? 'md'
  : px <= 16.5 ? 'base' : px <= 18.5 ? 'lg' : px <= 23 ? 'xl' : px <= 28 ? '2xl' : 'num';
export const rad = px => px === 0 ? '0' : px <= 4 ? 'var(--r-xs)' : px <= 9 ? 'var(--r-sm)' : px <= 12 ? 'var(--r-ctl)'
  : px <= 18 ? 'var(--r-card)' : px <= 40 ? 'var(--r-sheet)' : 'var(--r-pill)';

const SHARED = /(^|(?<=\}))[ \t]*\.(guard|trial)(::before|\.bad(::before)?|[ \t]+p|[ \t]+\.k)?[ \t]*\{[^}]*\}\n?/gm;

for (const slug of process.argv.slice(2)) {
  const file = join(ROOT, slug, 'index.html');
  let s = readFileSync(file, 'utf8');
  let n = { fs: 0, r: 0, rules: 0 };
  s = s.replace(/font-size:\s*([\d.]+)px/g, (_, v) => (n.fs++, `font-size:var(--fs-${fs(+v)})`));
  s = s.replace(/border-radius:\s*([^;}"']+)/g, (m, v) => {
    if (!/\d+(\.\d+)?px/.test(v)) return m;
    n.r++;
    return 'border-radius:' + v.trim().replace(/([\d.]+)px/g, (_, p) => rad(+p));
  });
  // Shared component rules: only inside <style>, only the plain selectors theme.js now owns.
  s = s.replace(/<style[^>]*>[\s\S]*?<\/style>/g, block => block.replace(SHARED, () => (n.rules++, '')));
  s = s.replace(/<html(?![^>]*data-ds)([^>]*)>/, '<html$1 data-ds="2">');
  writeFileSync(file, s);
  console.log(`${slug}: ${n.fs} font sizes, ${n.r} radii, ${n.rules} shared rules removed`);
}

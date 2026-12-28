import fs from 'node:fs';
const src = fs.readFileSync('src/lib/routes.ts', 'utf8');
const pairs = [...src.matchAll(/\['([^']*)', '([^']*)'\]/g)].map(m => [m[1], m[2]]);
const fileFor = p => { const a=`src/pages/${p}index.astro`; const b=`src/pages/${p.replace(/\/$/, '')}.astro`; return fs.existsSync(a) ? a : b; };
const missing = [];
for (const [id, en] of pairs) {
  for (const p of [id, en]) if (!fs.existsSync(fileFor(p))) missing.push(fileFor(p));
}
if (missing.length) { console.error('Halaman pasangan hilang:\n' + missing.join('\n')); process.exit(1); }
console.log(`paritas i18n ${pairs.length} pasangan`);

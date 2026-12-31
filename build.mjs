import { build, context } from 'esbuild';
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync } from 'node:fs';

const out = 'dist';
rmSync(out, { recursive: true, force: true });
mkdirSync(`${out}/fonts`, { recursive: true });
cpSync('public', out, { recursive: true });
const f = (pkg, file, to) => cpSync(`node_modules/@fontsource/${pkg}/files/${pkg}-${file}-normal.woff2`, `${out}/fonts/${to}.woff2`);
f('sofia-sans-extra-condensed', 'latin-800', 'big-latin');
f('sofia-sans-extra-condensed', 'latin-ext-800', 'big-ext');
f('sofia-sans-extra-condensed', 'cyrillic-800', 'big-cyr');
f('big-shoulders-stencil', 'latin-800', 'stencil');
f('sofia-sans', 'latin-500', 'text-500');
f('sofia-sans', 'latin-700', 'text-700');
f('sofia-sans', 'cyrillic-500', 'text-500-cyr');
f('sofia-sans', 'cyrillic-700', 'text-700-cyr');

const opts = { entryPoints: ['src/main.js'], bundle: true, format: 'esm', target: 'es2022', minify: true, outfile: `${out}/kerf.js`, legalComments: 'eof' };
if (process.argv.includes('--serve')) {
  await build({ ...opts, entryPoints: ['src/phone/track-worker.js'], format: 'iife', outfile: `${out}/track-worker.js` });
  const c = await context({ ...opts, sourcemap: 'inline', minify: false });
  const s = await c.serve({ servedir: out, port: 8080 });
  console.log(`http://localhost:${s.port}`);
} else {
  await build(opts);
  await build({ ...opts, entryPoints: ['src/phone/track-worker.js'], format: 'iife', outfile: `${out}/track-worker.js` });
  console.log(`${out}/kerf.js ${(readFileSync(`${out}/kerf.js`).length / 1024).toFixed(0)} KB`);
  const licences = ['three', 'fflate', '@fontsource/sofia-sans', '@fontsource/sofia-sans-extra-condensed', '@fontsource/big-shoulders-stencil']
    .map((p) => `${p}\n\n${readFileSync(`node_modules/${p}/LICENSE`, 'utf8')}`).join('\n\n----\n\n');
  writeFileSync(`${out}/licenses.txt`, licences);
}

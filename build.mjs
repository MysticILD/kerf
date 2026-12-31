import { build, context } from 'esbuild';
import { createHash } from 'node:crypto';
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
  // Browsers keep files for a while. With their contents in the address, an update never mixes old with new.
  let page = readFileSync(`${out}/index.html`, 'utf8');
  for (const f of ['kerf.js', 'kerf.css']) page = page.replace(`"${f}"`, `"${f}?${createHash('sha1').update(readFileSync(`${out}/${f}`)).digest('hex').slice(0, 8)}"`);
  writeFileSync(`${out}/index.html`, page);
  writeFileSync(`${out}/version.txt`, `Kerf build ${page.match(/kerf\.js\?(\w+)/)[1]}\n`); // to see which one is online
  console.log(`${out}/kerf.js ${(readFileSync(`${out}/kerf.js`).length / 1024).toFixed(0)} KB`);
  const licences = ['three', 'fflate', '@fontsource/sofia-sans', '@fontsource/sofia-sans-extra-condensed', '@fontsource/big-shoulders-stencil']
    .map((p) => `${p}\n\n${readFileSync(`node_modules/${p}/LICENSE`, 'utf8')}`).join('\n\n----\n\n');
  const hits = `Hit sounds (hits/)\n\nMade with recordings from the Versilian Community Sample Library by Versilian Studios, https://github.com/sgossner/VCSL, released under CC0 1.0, and computed noise. How: tools/make-hits.py.\n\n----\n\n`;
  writeFileSync(`${out}/licenses.txt`, hits + licences);
}

import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const out = path.join(root, 'public/vendor');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'core'), { recursive: true });
fs.mkdirSync(path.join(out, 'lang'), { recursive: true });

function findFiles(dir, pred, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) findFiles(p, pred, acc);
    else if (pred(p)) acc.push(p);
  }
  return acc;
}
const modules = path.join(root, 'node_modules');
const workers = findFiles(path.join(modules, 'tesseract.js'), p => /worker\.min\.js$/.test(p));
if (workers[0]) fs.copyFileSync(workers[0], path.join(out, 'worker.min.js'));
const cores = findFiles(path.join(modules, 'tesseract.js-core'), p => /tesseract-core.*\.(wasm|js)(\.gz)?$/.test(p));
for (const f of cores) fs.copyFileSync(f, path.join(out, 'core', path.basename(f)));
for (const [pkg, lang] of [['@tesseract.js-data/eng', 'eng'], ['@tesseract.js-data/guj', 'guj']]) {
  const files = findFiles(path.join(modules, pkg), p => /\.traineddata(\.gz)?$/.test(p));
  for (const f of files) fs.copyFileSync(f, path.join(out, 'lang', `${lang}.traineddata${f.endsWith('.gz') ? '.gz' : ''}`));
}
console.log('Copied available local OCR assets.');

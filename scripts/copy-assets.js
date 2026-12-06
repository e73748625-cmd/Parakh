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
function copyOne(files, destination, label) {
  if (!files.length) throw new Error(`Could not find ${label} in installed npm packages.`);
  fs.copyFileSync(files[0], destination);
}
const modules = path.join(root, 'node_modules');
copyOne(findFiles(path.join(modules, 'tesseract.js'), p => /(^|[\\/])tesseract\.min\.js$/.test(p)), path.join(out, 'tesseract.min.js'), 'Tesseract browser library');
copyOne(findFiles(path.join(modules, 'tesseract.js'), p => /(^|[\\/])worker\.min\.js$/.test(p)), path.join(out, 'worker.min.js'), 'Tesseract worker');
const cores = findFiles(path.join(modules, 'tesseract.js-core'), p => /tesseract-core.*\.(wasm|js)(\.gz)?$/.test(p));
if (!cores.length) throw new Error('Could not find Tesseract core assets in tesseract.js-core.');
for (const f of cores) fs.copyFileSync(f, path.join(out, 'core', path.basename(f)));
for (const [pkg, lang] of [['@tesseract.js-data/eng', 'eng'], ['@tesseract.js-data/guj', 'guj']]) {
  const files = findFiles(path.join(modules, pkg), p => /\.traineddata(\.gz)?$/.test(p));
  copyOne(files, path.join(out, 'lang', `${lang}.traineddata${files[0]?.endsWith('.gz') ? '.gz' : ''}`), `${lang} language data`);
}
console.log('Copied local Tesseract.js, core, worker, and language assets.');

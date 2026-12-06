import fs from 'node:fs';
import path from 'node:path';
const required = [
  'public/index.html',
  'public/js/app.js',
  'public/js/analysis.js',
  'public/css/styles.css',
  'public/vendor/tesseract.min.js',
  'public/vendor/worker.min.js'
];
const missing = required.filter(p => !fs.existsSync(path.resolve(p)));
for (const lang of ['eng','guj']) {
  if (!fs.existsSync(`public/vendor/lang/${lang}.traineddata.gz`) && !fs.existsSync(`public/vendor/lang/${lang}.traineddata`)) {
    missing.push(`public/vendor/lang/${lang}.traineddata(.gz)`);
  }
}
if (!fs.existsSync('public/vendor/core') || !fs.readdirSync('public/vendor/core').some(name => /tesseract-core.*\.(wasm|js)(\.gz)?$/.test(name))) {
  missing.push('public/vendor/core/tesseract-core.(wasm|js)(.gz)');
}
if (missing.length) {
  console.error(`Build verification failed. Missing required files:\n- ${missing.join('\n- ')}\nCheck the pinned Tesseract packages and scripts/copy-assets.js.`);
  process.exit(1);
}
console.log('Build assets verified.');

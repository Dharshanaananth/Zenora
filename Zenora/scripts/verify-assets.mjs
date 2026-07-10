import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const files = [
  'index.html',
  'about.html',
  'products.html',
  'manufacturing.html',
  'contact.html',
  'components/navbar.html',
  'components/footer.html',
  'js/main.js',
  'js/product-catalog.js',
  'css/styles.css',
];

const refs = new Set();
const re = /(?:src|href)=["']([^"'#?]+)["']|url\(["']?([^"')]+)["']?\)|fetch\(["']([^"']+)["']/gi;

for (const file of files) {
  const filePath = path.join(root, file);
  if (!fs.existsSync(filePath)) {
    console.log(`MISSING FILE: ${file}`);
    continue;
  }
  const text = fs.readFileSync(filePath, 'utf8');
  let match;
  while ((match = re.exec(text))) {
    refs.add((match[1] || match[2] || match[3]).trim());
  }
}

const missing = [];
for (const ref of [...refs].sort()) {
  if (/^(https?:|\/\/|tel:|mailto:|#|\?|data:)/.test(ref)) continue;
  const normalized = ref.replace(/^\//, '');
  const target = path.join(root, normalized);
  if (!fs.existsSync(target)) missing.push(ref);
}

if (missing.length) {
  console.log('Missing refs:');
  missing.forEach((item) => console.log(`  - ${item}`));
  process.exit(1);
}

console.log('All local asset references resolve.');

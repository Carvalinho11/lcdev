// Gera dist/ só com os arquivos públicos do site (usado pelo Cloudflare Pages).
// Uso: npm run build
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'dist');
const PUBLIC = ['index.html', 'css', 'js', 'assets', '_headers'];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

for (const item of PUBLIC) {
  const src = path.join(ROOT, item);
  if (!fs.existsSync(src)) continue;
  fs.cpSync(src, path.join(OUT, item), { recursive: true });
  console.log('  +', item);
}
console.log('dist/ pronto');

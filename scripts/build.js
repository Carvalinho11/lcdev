// Gera dist/ só com os arquivos públicos do site (usado pelo Cloudflare Pages).
// Uso: npm run build
//
// Cache: css/style.css e js/main.js recebem ?v=<hash do conteúdo> no index.html.
// Assim o navegador pode guardá-los por muito tempo e, a cada mudança,
// baixa a versão nova na hora (o HTML é sempre revalidado, via _headers).
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'dist');
const PUBLIC = ['index.html', 'css', 'js', 'assets', '_headers'];
const VERSIONED = ['css/style.css', 'js/main.js'];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

for (const item of PUBLIC) {
  const src = path.join(ROOT, item);
  if (!fs.existsSync(src)) continue;
  fs.cpSync(src, path.join(OUT, item), { recursive: true });
  console.log('  +', item);
}

const htmlPath = path.join(OUT, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');
for (const file of VERSIONED) {
  const hash = crypto.createHash('sha256')
    .update(fs.readFileSync(path.join(ROOT, file)))
    .digest('hex').slice(0, 10);
  const before = html;
  html = html.split(`"${file}"`).join(`"${file}?v=${hash}"`);
  if (html === before) throw new Error(`Referência a ${file} não encontrada no index.html`);
  console.log(`  ~ ${file}?v=${hash}`);
}
// Cloudflare Web Analytics: só na versão publicada (o localhost não conta visita)
const ANALYTICS = `<!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "9228ff58892f417ba8aae638708d27d4"}'></script><!-- End Cloudflare Web Analytics -->`;
if (!html.includes('</body>')) throw new Error('</body> não encontrado no index.html');
html = html.replace('</body>', `${ANALYTICS}\n</body>`);
console.log('  ~ Web Analytics');

fs.writeFileSync(htmlPath, html);
console.log('dist/ pronto');

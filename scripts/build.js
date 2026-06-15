const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const templatePath = path.join(root, 'public', 'index.template.html');
const distDir = path.join(root, 'dist');
const outputPath = path.join(distDir, 'index.html');

function normalizeSiteUrl(value) {
  return String(value || '').trim().replace(/\/$/, '');
}

const kakaoKey = String(process.env.KAKAO_JS_KEY || '').trim();
const siteUrl = normalizeSiteUrl(process.env.SITE_URL || '');

if (!kakaoKey) {
  console.warn('[WARN] KAKAO_JS_KEY is empty. Kakao.Share will fall back to device share/link copy.');
}
if (!siteUrl) {
  console.warn('[WARN] SITE_URL is empty. Share URLs will use the current browser URL.');
}

let html = fs.readFileSync(templatePath, 'utf8');
html = html.replaceAll('__KAKAO_JS_KEY__', kakaoKey);
html = html.replaceAll('__SITE_URL__', siteUrl);

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });
fs.writeFileSync(outputPath, html, 'utf8');

const ogSrc = path.join(root, 'public', 'og-image.png');
const ogDest = path.join(distDir, 'og-image.png');
if (fs.existsSync(ogSrc)) {
  fs.copyFileSync(ogSrc, ogDest);
}

const unresolved = html.match(/__(KAKAO_JS_KEY|SITE_URL)__/g);
if (unresolved) {
  console.warn('[WARN] Unresolved placeholders remain:', unresolved.join(', '));
}

console.log('[OK] Build complete:', outputPath);
console.log('[OK] Output directory:', distDir);

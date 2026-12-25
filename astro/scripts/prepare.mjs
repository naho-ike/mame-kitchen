// Astro でページを組み立てる前の下準備。
// 写真はリポジトリ直下の images/ にあるので public/ に写し、
// 記事のURL転送の一覧（build.js が作ったもの）を Cloudflare Pages の _redirects にする
import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const astroRoot = path.resolve(here, '..');
const repoRoot = path.resolve(astroRoot, '..');
const dataFile = path.join(astroRoot, 'src', 'data', 'site.json');

if (!fs.existsSync(dataFile)) {
  console.error('src/data/site.json がありません。先に build.js でNotionから読み込んでください');
  process.exit(1);
}

const publicImages = path.join(astroRoot, 'public', 'images');
fs.rmSync(publicImages, { recursive: true, force: true });
if (fs.existsSync(path.join(repoRoot, 'images'))) {
  fs.cpSync(path.join(repoRoot, 'images'), publicImages, { recursive: true });
}

const { redirects = [] } = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
fs.writeFileSync(path.join(astroRoot, 'public', '_redirects'), redirects.length ? redirects.join('\n') + '\n' : '');
console.log(`写真を用意しました / URLの転送 ${redirects.length / 2}件`);

// 試作用URLでは、すべてのページを検索エンジンに載せない（本番では何もしない）
const headersFile = path.join(astroRoot, 'public', '_headers');
if (process.env.SITE_PREVIEW === '1') {
  fs.writeFileSync(headersFile, '/*\n  X-Robots-Tag: noindex, nofollow\n');
  console.log('試作用：検索エンジンに載せない設定にしました');
} else {
  fs.rmSync(headersFile, { force: true });
}

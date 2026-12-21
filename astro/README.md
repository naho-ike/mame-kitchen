# mameの穏やかなキッチン（Astro版・試作）

いまのサイト（リポジトリ直下の `build.js`）と同じページを、Astro で組み立てる試作です。

## 仕組み

```
Notion
  ↓  build.js（GitHub Actions）… Notionを読み、本文・道具カード・リンクの置き換えまで済ませる
astro/src/data/site.json  … 記事と愛用品のデータ（ビルドのたびに自動で更新）
  ↓  Astro（Cloudflare Pages）… データからページの形を組み立てる
astro/dist/
```

Notionの鍵は GitHub にだけ置き、Cloudflare には渡しません。Cloudflare は
`site.json` と写真（リポジトリ直下の `images/`）だけを使って組み立てます。

## ファイル

| 場所 | 中身 |
|---|---|
| `src/layouts/Base.astro` | 全ページ共通の枠。リンクプレビュー（OGP）、アクセス解析、商品リンクのクリック記録 |
| `src/components/SiteHeader.astro` | サイト名・紹介文・広告の表示・ナビ |
| `src/components/Card.astro` | 記事一覧のカード |
| `src/pages/index.astro` | トップ（検索・分類の絞り込み） |
| `src/pages/posts/[slug]/index.astro` | 記事ページ（`/posts/<URL名>/`） |
| `src/pages/tools.astro` | 愛用品（`/tools`） |
| `src/pages/404.astro` | 見つからないとき |
| `src/pages/sitemap.xml.ts` | 検索エンジン向けのページ一覧 |
| `src/styles/site.css` | 見た目（いまのサイトと同じ） |
| `scripts/prepare.mjs` | 写真の用意と、URL転送（`_redirects`）の書き出し |

## 手元で動かす

```
cd astro
npm ci
npm run build      # dist/ にできる
npm run dev        # 書きながら確かめる
```

## Cloudflare Pages の設定

| 項目 | 値 |
|---|---|
| ビルドコマンド | `cd astro && npm ci && npm run build` |
| ビルド出力ディレクトリ | `astro/dist` |
| 環境変数 | `NODE_VERSION` = `22` |

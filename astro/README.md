# mameの穏やかなキッチン（Astro版）

mamegurashi.com で公開しているページは、ここ（Astro）で組み立てています。
Notion の読み込みはリポジトリ直下の `build.js` が行います。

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
| `src/styles/site.css` | 前のデザインから引き継いだ見た目 |
| `src/styles/design.css` | 新しいデザイン（グレージュ）。site.css の上から重ねる |
| `src/site.ts` | サイト名、分類、トップの写真、キーワード、書いた人の紹介 |
| `scripts/prepare.mjs` | 写真の用意と、URL転送（`_redirects`）の書き出し |

## 手元で動かす

```
cd astro
npm ci
npm run build      # dist/ にできる
npm run dev        # 書きながら確かめる
```

## Cloudflare Pages の設定

本番（mamegurashi.com、プロジェクト `mame-kitchen`、本番ブランチ `main`）

| 項目 | 値 |
|---|---|
| ビルドコマンド | `cd astro && npm ci && npm run build` |
| ビルド出力ディレクトリ | `astro/dist` |
| 環境変数 | `NODE_VERSION` = `22` |

試作（プロジェクト `mame-kitchen-preview`）は、上に加えて `SITE_PREVIEW` = `1`。
検索エンジンに載せず（noindex）、アクセス解析も読み込まない。

## 前のデザインに戻すとき

`build.js` はリポジトリ直下にも前のデザインのページ（`index.html` など）を作り続けている。
Cloudflare の `mame-kitchen` の設定で、ビルドコマンドを空に、出力ディレクトリを `/`
（空欄）に戻して再デプロイすれば、前のデザインに戻る。

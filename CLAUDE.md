# ragutomo 記事追加ルール

新しい記事を追加するときは、以下のルールを必ず守ること。

## 1. テンプレートをベースにする

- 新しい記事（`article-*.html`）を作るときは、必ず最新の `article-template.html` をベースにすること。ゼロから書かない。

## 2. 記事に含めるべき要素（漏れなく）

`article-template.html` に含まれている以下の要素をすべて残す・正しく設定すること:

- OGPタグ（`og:title` / `og:description` / `og:image` / `og:url` など、記事ごとの内容に合わせる）
- ファビコン（`favicon.svg` へのリンク）
- Vercel Analyticsタグ（計測スクリプト）
- シェアボタン（X / LINE）— 記事URL・タイトルに合わせて更新
- 関連記事3本（記事テーマに関連するものを選ぶ）
- ポジション診断バナー（`position-quiz.html` への導線）
- Article構造化データ（JSON-LD）— 記事ごとの見出し・日付・画像に合わせて更新

## 3. 記事と同時に更新する3箇所

記事ファイルを作成したら、同じ作業の中で必ず以下も更新すること:

1. `index.html` — スライダーの先頭に新記事を追加
2. `articles.html` — 記事一覧の先頭に新記事を追加
3. `sitemap.xml` — 末尾に新記事のURL（`<url>` エントリ）を追加

## 4. ツールの使い方

- `Artifact` や `Skill` は使わない。通常のファイル編集ツール（Read / Write / Edit）で直接更新すること。

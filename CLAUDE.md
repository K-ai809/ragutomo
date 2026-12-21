# ragutomo 記事追加ルール

新しい記事を追加するときは、以下のルールを必ず守ること。

## 1. テンプレートをベースにする

- 新しい記事（`article-*.html`）を作るときは、必ず最新の `article-template.html` を**複製**して作ること。ゼロから書かない。
- 記事HTML内にインライン `<style>` ブロックを書いて背景色・文字色を上書きしないこと。色は `style.css` のトークン（`--colour-*`）に一本化する（ライトテーマ固定・コントラスト維持のため）。

## 2. 記事に含めるべき要素（漏れなく）

`article-template.html` に含まれている以下の要素をすべて残す・正しく設定すること:

- OGPタグ（`og:title` / `og:description` / `og:image` / `og:url` など、記事ごとの内容に合わせる）
- ファビコン（`favicon.svg` へのリンク）
- Vercel Analyticsタグ（計測スクリプト）
- シェアボタン（X / LINE / **URLをコピー**）— 記事URL・タイトルに合わせて更新
- 関連記事3本（記事テーマに関連するものを選ぶ）
- ポジション診断バナー（`position-quiz.html` への導線）
- Article構造化データ（JSON-LD）— 記事ごとの見出し・日付・画像に合わせて更新
- 折りたたみ目次（`<details class="toc-details" open>` ＋ `<summary class="toc-title">`）— PCでは開いたまま、スマホでは script.js が初期状態を閉じる

## 3. 記事と同時に更新する3箇所

記事ファイルを作成したら、同じ作業の中で必ず以下も更新すること:

1. `index.html` — スライダーの先頭に新記事を追加
2. `articles.html` — 記事一覧の先頭に新記事を追加
3. `sitemap.xml` — 末尾に新記事のURL（`<url>` エントリ）を追加

## 4. ツールの使い方

- `Artifact` や `Skill` は使わない。通常のファイル編集ツール（Read / Write / Edit）で直接更新すること。

## 5. モバイル対応ルール（全ページ共通・崩してはいけない）

- **テーマはライト固定**：`color-scheme: light` 準拠。白〜極薄グレー背景には濃い文字（#1f2937 または #222）、赤・濃色背景には白文字（#fff）。ダークモード用の `@media (prefers-color-scheme: dark)` は追加しない。
- **`<head>` メタ**：`viewport` は `width=device-width, initial-scale=1.0, viewport-fit=cover`。加えて `<meta name="color-scheme" content="light">` と `<meta name="format-detection" content="telephone=no">` を必ず入れる。
- **表（テーブル）**：横スクロール可能にする（`.article-body table` は `display: block; overflow-x: auto;` 済み）。色付き表の配色は統一し直さないこと。
- **折りたたみ目次**：記事の目次は `<details class="toc-details" open>` 形式（PC＝開いたまま、スマホ＝閉じた初期状態）。
- **シェアボタン**：X・LINE に加え「URLをコピー」ボタン（`data-share="copy"`。script.js がコピー＋「コピーしました！」トーストを処理）を必ず付ける。
- **スマホ幅の調整は `@media (max-width: 768px)` 内のみ**：タップ領域 44px、`padding-bottom: calc(88px + env(safe-area-inset-bottom))`、`scroll-snap-type: x mandatory`、`clamp()` 見出し・本文 16px、入力系 `font-size: 16px`（iOSの勝手ズーム防止）、トップへ戻るボタンの小型化・半透明。PC幅（769px以上）のレイアウトは変更しない。

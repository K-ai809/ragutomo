# ragutomo 記事追加ルール

新しい記事を追加するときは、以下のルールを必ず守ること。

## 1. テンプレートをベースにする

- 新しい記事（`article-*.html`）を作るときは、必ず最新の `article-template.html` を**複製**して作ること。ゼロから書かない。**`article-template.html` を `sitemap.xml` に載せてはいけない**。
- 記事HTML内にインライン `<style>` ブロックを書いて背景色・文字色を上書きしないこと。色は `style.css` のトークン（`--colour-*`）に一本化する（ライトテーマ固定・コントラスト維持のため）。

## 2. キャラクター吹き出しは2人固定

- 吹き出しキャラは **「ラグビー博士」（`assets/icon-hakase.svg`）＋「ラグビー初心者」（`assets/icon-beginner.svg`）の2人のみ**。アバターは文字1字ではなくSVGアイコンの `<img>` を使う。
- 編集者キャラ（ラグビー・タン）の吹き出し（`speech-bubble--editor`）は**禁止**。
- ※記事メタ欄の「執筆：ラグビー・タン」・フッターの運営者プロフィール・JSON-LDの `author` はサイト運営者表記として維持する。

## 2b. 見やすさの工夫（内容は削らない）

- **文章の深さ・情報量・熱量は削らない**。内容が薄くなる要約・削除・分量目安（字数・読了時間制限）は禁止。
- 適用するのは見やすさの工夫のみ：
  - ① 冒頭に「3行まとめ（要点ボックス `.summary-points`）」を置く（試合前予想＝「注目ポイント3選」、試合後レビュー＝「3行スコア＆ハイライト」にラベルを流用）。
  - ② 1段落が長すぎる塊は、意味の区切りで改行して2〜4文ずつに分ける。
  - ③ 要点は箇条書き・`strong` 太字マーカーを活用する。
  - ④ 博士＆初心者（新SVGアイコン）の掛け合いを適切な区切りで配置する。
  - ⑤ **長大な得点経過タイムライン／全スタッツ／スタメン表など詳細データ表のみ** `<details class="detail-accordion">` で折りたたむ（通常の解説文は折りたたまない）。

## 2c. Instagram埋め込み枠（`.insta-embed-card`）

- **試合前予想（注目選手）と試合後レビュー（MVP）の記事では必ず残し**、ラベル（「注目選手ピックアップ」／「この試合のMVP」）とキャプションを調整すること。
- **管理用の案内文（「ここにコードを貼り付けてください」等）やコード文字列を画面に見える形で絶対に書かないこと。** 未設定時は `.insta-embed-area` の中を空（HTMLコメントのみ）にし、カードは「テキスト＋解説だけの綺麗なMVP／注目選手紹介カード」として自然に完結させる。埋め込みコードを `.insta-embed-area` に貼ると枠が自動で表示される（CSSの `:has` 制御）。
- 通常記事で不要な場合はこのセクションごと削除してよい。
- `embed.js` は**埋め込みを実際に使う記事の末尾だけで読み込む**（通常記事では読み込まない）。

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

## 3b. 記事カードのカテゴリ（data-category）一覧

- カテゴリは `data-category="..."` で指定する。現在の値とボタン表記:
  - `beginner`＝初心者 / `watch`＝観戦・グルメ / `player`＝選手・大学 / `analysis`＝考察 / `report`＝試合レポート / `highschool`＝高校ラグビー
- 1つの記事カードは**スペース区切りで複数カテゴリを持てる**（例: `data-category="player highschool"`）。絞り込みJS（script.js の `initCategoryFilter` と articles.html のインライン絞り込み）はスペース区切り対応済み。
- カテゴリを新設するときは、`articles.html` と `index.html` の両方の `.category-filter` にボタンを追加すること（`.category-filter` は `flex-wrap: wrap` 済みなので折り返しは自動）。
- タグバッジ（`#高校ラグビー` など）は日本語ラベルの `article-tag` で表示し、カテゴリ値（英語）とは独立して自由に付けてよい。

## 4. ツールの使い方

- `Artifact` や `Skill` は使わない。通常のファイル編集ツール（Read / Write / Edit）で直接更新すること。

## 5. モバイル対応ルール（全ページ共通・崩してはいけない）

- **テーマはライト固定**：`color-scheme: light` 準拠。白〜極薄グレー背景には濃い文字（#1f2937 または #222）、赤・濃色背景には白文字（#fff）。ダークモード用の `@media (prefers-color-scheme: dark)` は追加しない。
- **`<head>` メタ**：`viewport` は `width=device-width, initial-scale=1.0, viewport-fit=cover`。加えて `<meta name="color-scheme" content="light">` と `<meta name="format-detection" content="telephone=no">` を必ず入れる。
- **表（テーブル）**：横スクロール可能にする（`.article-body table` は `display: block; overflow-x: auto;` 済み）。色付き表の配色は統一し直さないこと。
- **折りたたみ目次**：記事の目次は `<details class="toc-details" open>` 形式（PC＝開いたまま、スマホ＝閉じた初期状態）。
- **シェアボタン**：X・LINE に加え「URLをコピー」ボタン（`data-share="copy"`。script.js がコピー＋「コピーしました！」トーストを処理）を必ず付ける。
- **スマホ幅の調整は `@media (max-width: 768px)` 内のみ**：タップ領域 44px、`padding-bottom: calc(88px + env(safe-area-inset-bottom))`、`scroll-snap-type: x mandatory`、`clamp()` 見出し・本文 16px、入力系 `font-size: 16px`（iOSの勝手ズーム防止）、トップへ戻るボタンの小型化・半透明。PC幅（769px以上）のレイアウトは変更しない。

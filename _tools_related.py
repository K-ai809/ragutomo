# -*- coding: utf-8 -*-
"""related-articles + quiz banner + Article JSON-LD"""
import re, os, glob

BASE = os.path.dirname(os.path.abspath(__file__))

ARTICLES = {
    "article-01-manner.html":       ("初観戦でも安心！ラグビー観戦マナー入門", "初心者"),
    "article-02-first-watch.html":  ("ルール不要！初観戦で絶対見るべき瞬間5選", "初心者"),
    "article-03-tackle.html":       ("タックルが劇的に上達！安全に倒す4ステップと心構え", "初心者"),
    "article-04-gourmet.html":      ("観戦がもっと楽しくなる！リーグワン5大スタジアム周辺グルメ＆スタグル完全ガイド", "初心者"),
    "article-05-future-japan.html": ("この名前を覚えておけ！次世代の日本ラグビーを背負う注目日本人選手5人特集", "注目選手"),
    "article-06-comeback.html":     ("あの感動をもう一度！ケガとブランクを乗り越えたい「完全復活期待」の選手5人", "注目選手"),
    "article-07-highschool-star.html": ("花園の怪物たちは今？高校時代に無双したスター選手の現在地を追う", "注目選手"),
    "article-08-world-class-jp.html":  ("強豪国を震わせる！世界に通じる日本人選手4選、その武器とこれから", "注目選手"),
    "article-09-univ-jobs.html":    ("大学ラグビー部の就職が強すぎる件。内定先カテゴリーを一挙まとめ", "大学ラグビー"),
    "article-10-job-hunting.html":  ("企業がラガーマンを欲しがる理由。就活で強い5つの資質を人事目線で解説", "大学ラグビー"),
    "article-11-pro-univ-rank.html":("プロ選手を量産する大学はここだ。リーグワン輩出数ランキングと強豪校の秘密", "大学ラグビー"),
    "article-12-league-one-world.html": ("リーグワンは世界で何位なのか？海外トップリーグと徹底比較してみた結果", "日本ラグビー"),
    "article-13-2627-prediction.html":  ("2026-27リーグワン順位予想｜優勝争いとダークホースを徹底考察", "日本ラグビー"),
    "article-14-boom-to-now.html":  ("2019年の熱狂は消えたのか？日本ラグビーの「今」を本気で考える", "日本ラグビー"),
    "article-15-meiji-doshisha.html": ("後半の38点が全てだった！明治×同志社50-17準々決勝レポート", "試合レポート"),
}

RELATED = {
    "article-01-manner.html":       ["article-02-first-watch.html", "article-04-gourmet.html", "article-12-league-one-world.html"],
    "article-02-first-watch.html":  ["article-01-manner.html", "article-04-gourmet.html", "article-13-2627-prediction.html"],
    "article-03-tackle.html":       ["article-01-manner.html", "article-02-first-watch.html", "article-07-highschool-star.html"],
    "article-04-gourmet.html":      ["article-01-manner.html", "article-02-first-watch.html", "article-13-2627-prediction.html"],
    "article-05-future-japan.html": ["article-08-world-class-jp.html", "article-07-highschool-star.html", "article-11-pro-univ-rank.html"],
    "article-06-comeback.html":     ["article-05-future-japan.html", "article-07-highschool-star.html", "article-08-world-class-jp.html"],
    "article-07-highschool-star.html": ["article-05-future-japan.html", "article-06-comeback.html", "article-09-univ-jobs.html"],
    "article-08-world-class-jp.html":  ["article-05-future-japan.html", "article-12-league-one-world.html", "article-13-2627-prediction.html"],
    "article-09-univ-jobs.html":    ["article-10-job-hunting.html", "article-11-pro-univ-rank.html", "article-07-highschool-star.html"],
    "article-10-job-hunting.html":  ["article-09-univ-jobs.html", "article-11-pro-univ-rank.html", "article-06-comeback.html"],
    "article-11-pro-univ-rank.html":["article-09-univ-jobs.html", "article-10-job-hunting.html", "article-05-future-japan.html"],
    "article-12-league-one-world.html": ["article-13-2627-prediction.html", "article-14-boom-to-now.html", "article-08-world-class-jp.html"],
    "article-13-2627-prediction.html":  ["article-12-league-one-world.html", "article-14-boom-to-now.html", "article-15-meiji-doshisha.html"],
    "article-14-boom-to-now.html":  ["article-12-league-one-world.html", "article-13-2627-prediction.html", "article-15-meiji-doshisha.html"],
    "article-15-meiji-doshisha.html": ["article-13-2627-prediction.html", "article-11-pro-univ-rank.html", "article-14-boom-to-now.html"],
}

RELATED_TMPL = """
      <!-- ===== あわせて読みたい ===== -->
      <section class="related-box" aria-labelledby="related-title">
        <h2 class="related-title" id="related-title">あわせて読みたいおすすめ記事</h2>
        <div class="related-grid">
{cards}
        </div>
      </section>

      <!-- ===== ポジション診断バナー ===== -->
      <section class="quiz-banner" aria-label="ポジション診断">
        <p class="quiz-banner-lead">あなたはどのポジション？</p>
        <h2 class="quiz-banner-title">30秒ポジション診断</h2>
        <p class="quiz-banner-text">10問の質問に答えるだけで、あなたに合ったラグビーのポジションがわかります。</p>
        <a href="position-quiz.html" class="btn btn-primary btn-lg quiz-banner-btn">ポジション診断を試す（無料）</a>
      </section>
"""

CARD = """          <a class="related-card" href="{href}">
            <span class="related-badge">{badge}</span>
            <span class="related-card-title">{title}</span>
          </a>"""

def build_related(fname):
    cards = []
    for href in RELATED.get(fname, ["article-01-manner.html", "article-02-first-watch.html", "article-04-gourmet.html"]):
        title, badge = ARTICLES[href]
        cards.append(CARD.format(href=href, badge=badge, title=title))
    return RELATED_TMPL.format(cards="\n".join(cards))

JSONLD_TMPL = """  <script type="application/ld+json">
  {{
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": {headline},
    "author": {{ "@type": "Person", "name": "ラグビー・タン" }},
    "publisher": {{ "@type": "Organization", "name": "ラグ友", "url": "https://ragutomo.vercel.app" }},
    "url": "https://ragutomo.vercel.app/{fname}"{date}
  }}
  </script>
"""

count = 0
for path in sorted(glob.glob(os.path.join(BASE, "article-*.html"))):
    fname = os.path.basename(path)
    with open(path, encoding="utf-8") as fh:
        html = fh.read()
    orig = html

    if 'related-box' not in html:
        block = build_related(fname)
        idx = html.find("    </article>")
        html = html[:idx] + block + "\n" + html[idx:]

    if fname != "article-template.html" and 'application/ld+json' not in html:
        title = ARTICLES[fname][0]
        m = re.search(r'<time\s+datetime="(\d{4}-\d{2}-\d{2})"', html)
        date = ',\n    "datePublished": "%s"' % m.group(1) if m else ""
        idx = html.find("</head>")
        html = html[:idx] + JSONLD_TMPL.format(headline='"' + title + '"', fname=fname, date=date) + html[idx:]

    if html != orig:
        with open(path, "w", encoding="utf-8", newline="") as fh:
            fh.write(html)
        count += 1

print("updated:", count)

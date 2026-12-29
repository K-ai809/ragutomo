/**
 * ラグ友 - 共通JavaScript
 * ハンバーガーメニュー、カルーセル、ポジション診断、用語検索など
 */

(function() {
  'use strict';

  // ==========================================
  // 記事シェアボタン（X / LINE）
  // ==========================================
  function initShareButtons() {
    const pageUrl = encodeURIComponent(location.href.split('#')[0]);
    const pageTitle = encodeURIComponent(document.title);

    $$('.share-btn[data-share="x"]').forEach(btn => {
      btn.href = `https://twitter.com/intent/tweet?text=${pageTitle}&url=${pageUrl}`;
    });
    $$('.share-btn[data-share="line"]').forEach(btn => {
      btn.href = `https://social-plugins.line.me/lineit/share?url=${pageUrl}`;
    });

    // 「URLをコピー」ボタン（タップでコピー＋「コピーしました！」トースト）
    $$('.share-btn[data-share="copy"]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const url = location.href.split('#')[0];
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(url);
          } else {
            // 古いブラウザ向けフォールバック
            const ta = document.createElement('textarea');
            ta.value = url;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
          }
          showCopyToast('コピーしました！');
        } catch (e) {
          showCopyToast('コピーできませんでした');
        }
      });
    });
  }

  // コピー完了トースト（再利用可能な1個だけ生成）
  function showCopyToast(message) {
    let toast = $('.copy-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'copy-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(showCopyToast._timer);
    showCopyToast._timer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 1800);
  }

  // ==========================================
  // 折りたたみ目次（スマホでは初期状態を閉じる / PCは開いたまま）
  // ==========================================
  function initTocDetails() {
    $$('.toc-details').forEach(details => {
      if (window.matchMedia('(max-width: 768px)').matches) {
        details.removeAttribute('open');
      }
    });
  }

  // ==========================================
  // ユーティリティ関数
  // ==========================================
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  const debounce = (fn, delay) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn(...args), delay);
    };
  };

  const throttle = (fn, limit) => {
    let inThrottle;
    return (...args) => {
      if (!inThrottle) {
        fn(...args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  };

  // ==========================================
  // ハンバーガーメニュー
  // ==========================================
  function initHamburgerMenu() {
    const toggle = $('.menu-toggle');
    const drawer = $('.mobile-drawer');
    const overlay = $('.mobile-drawer-overlay');
    const body = document.body;

    if (!toggle || !drawer || !overlay) return;

    const openDrawer = () => {
      drawer.classList.add('open');
      overlay.classList.add('visible');
      toggle.setAttribute('aria-expanded', 'true');
      body.style.overflow = 'hidden';
    };

    const closeDrawer = () => {
      drawer.classList.remove('open');
      overlay.classList.remove('visible');
      toggle.setAttribute('aria-expanded', 'false');
      body.style.overflow = '';
    };

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (drawer.classList.contains('open')) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    overlay.addEventListener('click', closeDrawer);

    // ドロワー内のリンククリックで閉じる
    drawer.addEventListener('click', (e) => {
      if (e.target.matches('.mobile-nav-link, .mobile-drawer-cta .btn')) {
        closeDrawer();
      }
    });

    // ESCキーで閉じる
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        closeDrawer();
      }
    });

    // リサイズ時にPC幅なら閉じる
    window.addEventListener('resize', throttle(() => {
      if (window.innerWidth >= 768 && drawer.classList.contains('open')) {
        closeDrawer();
      }
    }, 100));
  }

  // ==========================================
  // カルーセル（横スライド）
  // ==========================================
  function initCarousel() {
    const viewports = $$('.carousel-viewport');
    if (viewports.length === 0) return;

    viewports.forEach(viewport => {
      const track = viewport.querySelector('.carousel-track');
      if (!track) return;

      let isDown = false;
      let startX;
      let scrollLeft;

      // マウスドラッグ
      viewport.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - viewport.offsetLeft;
        scrollLeft = viewport.scrollLeft;
        viewport.style.cursor = 'grabbing';
      });

      viewport.addEventListener('mouseleave', () => {
        isDown = false;
        viewport.style.cursor = 'grab';
      });

      viewport.addEventListener('mouseup', () => {
        isDown = false;
        viewport.style.cursor = 'grab';
      });

      viewport.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - viewport.offsetLeft;
        const walk = (x - startX) * 1.5;
        viewport.scrollLeft = scrollLeft - walk;
      });

      // タッチ対応
      viewport.addEventListener('touchstart', (e) => {
        isDown = true;
        startX = e.touches[0].pageX - viewport.offsetLeft;
        scrollLeft = viewport.scrollLeft;
      }, { passive: true });

      viewport.addEventListener('touchend', () => {
        isDown = false;
      });

      viewport.addEventListener('touchmove', (e) => {
        if (!isDown) return;
        const x = e.touches[0].pageX - viewport.offsetLeft;
        const walk = (x - startX) * 1.5;
        viewport.scrollLeft = scrollLeft - walk;
      }, { passive: true });

      // キーボードナビゲーション
      viewport.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
          viewport.scrollBy({ left: -300, behavior: 'smooth' });
        } else if (e.key === 'ArrowRight') {
          viewport.scrollBy({ left: 300, behavior: 'smooth' });
        }
      });
    });
  }

  // ==========================================
  // 記事カテゴリフィルター
  // ==========================================
  function initCategoryFilter() {
    const filterContainer = $('.category-filter');
    if (!filterContainer) return;

    const buttons = $$('.category-btn', filterContainer);
    const cards = $$('.article-card');

    if (buttons.length === 0 || cards.length === 0) return;

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const category = btn.dataset.category;

        // アクティブ状態切り替え
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // カード表示/非表示
        cards.forEach(card => {
          // data-category はスペース区切りで複数カテゴリを持てる（例: "player highschool"）
          const cardCategories = (card.dataset.category || '').split(/\s+/);
          if (category === 'all' || cardCategories.indexOf(category) !== -1) {
            card.style.display = '';
            card.hidden = false;
          } else {
            card.style.display = 'none';
            card.hidden = true;
          }
        });
      });
    });
  }

  // ==========================================
  // ポジション診断
  // ==========================================
  const QUIZ_DATA = {
    questions: [
      {
        id: 'q1',
        text: 'あなたの体格に近いのはどれ？',
        options: [
          { value: 'large', label: '大柄・がっしりしている', icon: '🏋️' },
          { value: 'medium', label: '標準的・バランス型', icon: '⚖️' },
          { value: 'small', label: '小柄・スリム', icon: '🏃' },
          { value: 'tall', label: '高身長・手足が長い', icon: '📏' }
        ]
      },
      {
        id: 'q2',
        text: 'プレー中に最もやりがいを感じるのは？',
        options: [
          { value: 'contact', label: '激しいコンタクト・ぶつかり合い', icon: '💪' },
          { value: 'speed', label: 'スピードで抜き去る・走り切る', icon: '⚡' },
          { value: 'skill', label: '正確なパス・キック・判断', icon: '🎯' },
          { value: 'support', label: '仲間を支える・カバーする', icon: '🤝' }
        ]
      },
      {
        id: 'q3',
        text: '自分の性格に近いのは？',
        options: [
          { value: 'leader', label: '引っ張っていく・責任を取る', icon: '👑' },
          { value: 'specialist', label: '専門分野を極める・職人肌', icon: '🔧' },
          { value: 'teamplayer', label: 'チームのために動く・献身的', icon: '🤲' },
          { value: 'challenger', label: 'チャンスを狙う・攻撃的', icon: '🚀' }
        ]
      },
      {
        id: 'q4',
        text: '試合での理想的な役割は？',
        options: [
          { value: 'fw', label: 'スクラム・ラック・モールで土台を作る', icon: '🏗️' },
          { value: 'hb', label: 'ゲームをコントロール・司令塔', icon: '🧭' },
          { value: 'ctb', label: 'ラインを突破・スペースを作る', icon: '🔪' },
          { value: 'tb', label: 'トライを奪う・フィニッシャー', icon: '🏁' }
        ]
      },
      {
        id: 'q5',
        text: '練習で一番楽しい・得意なのは？',
        options: [
          { value: 'scrum', label: 'スクラム・セットプレーの組み立て', icon: '🤼' },
          { value: 'tackle', label: 'タックル・ジャッカル・守備', icon: '🛡️' },
          { value: 'pass', label: 'パス・キック・ハンドリング', icon: '🏉' },
          { value: 'run', label: 'ラン・ステップ・オープンプレー', icon: '🏃‍♂️' }
        ]
      }
    ],

    // 15ポジションの定義
    positions: {
      'PR1': { name: 'プロップ（左・1番)', role: 'スクラムの左の柱。強靭なネックと脚力でスクラムを支える職人。', type: 'FW職人', keywords: ['large', 'contact', 'specialist', 'fw', 'scrum'] },
      'PR3': { name: 'プロップ（右・3番)', role: 'スクラムの右の柱。タイトヘッドとしてスクラムの安定性を担う。', type: 'FW職人', keywords: ['large', 'contact', 'specialist', 'fw', 'scrum'] },
      'HO2': { name: 'フッカー（2番)', role: 'スクラムでボールをフック。ラインアウトスローインも担う要。', type: 'FW職人', keywords: ['medium', 'skill', 'specialist', 'fw', 'scrum'] },
      'LO4': { name: 'ロック（左・4番)', role: '高身長を活かしたラインアウトジャンパー。スクラムのエンジン。', type: 'FW職人', keywords: ['tall', 'contact', 'specialist', 'fw', 'scrum'] },
      'LO5': { name: 'ロック（右・5番)', role: 'ラインアウトの要。ジャンプ力とスクラムでの推進力が武器。', type: 'FW職人', keywords: ['tall', 'contact', 'specialist', 'fw', 'scrum'] },
      'FL6': { name: 'フランカー（左・6番)', role: 'タックル数チームトップクラス。ジャッカルでボールを奪う守備の要。', type: '万能FW', keywords: ['large', 'contact', 'teamplayer', 'fw', 'tackle'] },
      'FL7': { name: 'フランカー（右・7番)', role: 'オープンサイド。素早いサポートとジャッカルで攻守の起点に。', type: '万能FW', keywords: ['medium', 'speed', 'challenger', 'fw', 'tackle'] },
      'NO8': { name: 'ナンバーエイト（8番)', role: 'スクラム最後尾からボールコントロール。パワフルなキャリーでゲイン。', type: '万能FW', keywords: ['large', 'contact', 'leader', 'fw', 'run'] },
      'SH9': { name: 'スクラムハーフ（9番)', role: 'FWとBKの架け橋。テンポの速い球出しでゲームをコントロール。', type: '司令塔', keywords: ['small', 'skill', 'specialist', 'hb', 'pass'] },
      'SO10': { name: 'スタンドオフ（10番)', role: 'チームの司令塔。キック・パス・ランで攻撃のリズムを作る。', type: '司令塔', keywords: ['medium', 'skill', 'leader', 'hb', 'pass'] },
      'CTB12': { name: 'インサイドCTB（12番)', role: 'SOと連携し強力なランでゲインラインを突破。守備も強靭。', type: '突破型BK', keywords: ['large', 'contact', 'challenger', 'ctb', 'run'] },
      'CTB13': { name: 'アウトサイドCTB（13番)', role: '外側のスペースを攻略。スピードとステップでディフェンスを切り裂く。', type: '突破型BK', keywords: ['medium', 'speed', 'skill', 'ctb', 'run'] },
      'WTB11': { name: 'ウィング（左・11番)', role: 'サイドラインを駆け上がりトライを奪うフィニッシャー。', type: 'スピードスター', keywords: ['small', 'speed', 'challenger', 'tb', 'run'] },
      'WTB14': { name: 'ウィング（右・14番)', role: 'カウンターアタックの切り札。トップスピードで一気に決める。', type: 'スピードスター', keywords: ['small', 'speed', 'challenger', 'tb', 'run'] },
      'FB15': { name: 'フルバック（15番)', role: '最後の砦。ハイボール処理とカウンターでゲームを読む。', type: 'ゲームメイカー', keywords: ['tall', 'skill', 'teamplayer', 'tb', 'pass'] }
    }
  };

  function initPositionQuiz() {
    const quizContainer = $('.position-quiz');
    if (!quizContainer) return;

    let currentQuestion = 0;
    const answers = {};
    const questions = QUIZ_DATA.questions;
    const TOTAL_QUESTIONS = questions.length; // 5問固定

    const progressBar = $('.quiz-progress-fill', quizContainer);
    const progressText = $('.quiz-progress-text', quizContainer);
    const questionEl = $('.quiz-question', quizContainer);
    const prevBtn = $('.quiz-prev', quizContainer);
    const nextBtn = $('.quiz-next', quizContainer);
    const resultEl = $('.quiz-result', quizContainer);

    function renderQuestion() {
      const q = questions[currentQuestion];
      const progress = ((currentQuestion + 1) / TOTAL_QUESTIONS) * 100;

      progressBar.style.width = `${progress}%`;
      progressText.textContent = `第${currentQuestion + 1}問 / 全${TOTAL_QUESTIONS}問`;

      questionEl.innerHTML = `
        <p class="quiz-question-text">${q.text}</p>
        <div class="quiz-options" role="radiogroup" aria-label="${q.text}">
          ${q.options.map((opt, i) => `
            <label class="quiz-option" data-value="${opt.value}" role="radio" tabindex="0">
              <span class="quiz-option-icon" aria-hidden="true">${opt.icon}</span>
              <span class="quiz-option-label">${opt.label}</span>
              <input type="radio" name="${q.id}" value="${opt.value}" ${answers[q.id] === opt.value ? 'checked' : ''} aria-hidden="true">
            </label>
          `).join('')}
        </div>
      `;

      prevBtn.style.display = currentQuestion === 0 ? 'none' : 'inline-flex';
      nextBtn.textContent = currentQuestion === TOTAL_QUESTIONS - 1 ? '診断する' : '次へ';
      nextBtn.disabled = false;

      // オプションのイベント設定
      $$('.quiz-option', questionEl).forEach(option => {
        option.addEventListener('click', () => selectOption(option, q.id));
        option.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectOption(option, q.id);
          }
        });
      });

      // 既選択のハイライト
      if (answers[q.id]) {
        $$('.quiz-option', questionEl).forEach(opt => {
          if (opt.dataset.value === answers[q.id]) {
            opt.classList.add('selected');
          }
        });
      }
    }

    function selectOption(option, questionId) {
      const value = option.dataset.value;
      answers[questionId] = value;

      $$('.quiz-option', questionEl).forEach(opt => {
        opt.classList.toggle('selected', opt.dataset.value === value);
        const input = opt.querySelector('input');
        if (input) input.checked = opt.dataset.value === value;
      });

      // オートアドバンスは行わず、ユーザーの「次へ」操作を待つ
      // （誤操作・競合防止のため）
    }

    function canProceed() {
      // 現在の質問が回答済みかチェック
      const currentQ = questions[currentQuestion];
      return !!answers[currentQ.id];
    }

    function goNext() {
      if (currentQuestion < TOTAL_QUESTIONS - 1) {
        currentQuestion++;
        renderQuestion();
      } else {
        showResult();
      }
    }

    function goPrev() {
      if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
      }
    }

    function calculateResult() {
      const scores = {};

      // 各ポジションのスコア計算
      Object.entries(QUIZ_DATA.positions).forEach(([key, pos]) => {
        let score = 0;
        pos.keywords.forEach(keyword => {
          Object.values(answers).forEach(answer => {
            if (answer === keyword) score++;
          });
        });
        scores[key] = score;
      });

      // 最高スコアのポジションを取得
      const maxScore = Math.max(...Object.values(scores));
      const topPositions = Object.entries(scores)
        .filter(([_, score]) => score === maxScore)
        .map(([key]) => key);

      // 同点の場合は最初の質問の回答で優先度付け
      const firstAnswer = answers['q1'];
      const priorityOrder = {
        'large': ['PR1', 'PR3', 'NO8', 'FL6', 'CTB12', 'LO4', 'LO5', 'HO2', 'FL7', 'SH9', 'SO10', 'CTB13', 'WTB11', 'WTB14', 'FB15'],
        'medium': ['HO2', 'FL7', 'SO10', 'CTB13', 'FL6', 'NO8', 'PR1', 'PR3', 'SH9', 'CTB12', 'LO4', 'LO5', 'WTB11', 'WTB14', 'FB15'],
        'small': ['SH9', 'WTB11', 'WTB14', 'SO10', 'CTB13', 'FL7', 'HO2', 'FB15', 'CTB12', 'FL6', 'NO8', 'PR1', 'PR3', 'LO4', 'LO5'],
        'tall': ['LO4', 'LO5', 'FB15', 'CTB13', 'NO8', 'FL6', 'PR1', 'PR3', 'HO2', 'SO10', 'CTB12', 'SH9', 'WTB11', 'WTB14', 'FL7']
      };

      const order = priorityOrder[firstAnswer] || priorityOrder['medium'];
      const sorted = topPositions.sort((a, b) => order.indexOf(a) - order.indexOf(b));

      return QUIZ_DATA.positions[sorted[0]];
    }

    function showResult() {
      const result = calculateResult();

      questionEl.style.display = 'none';
      prevBtn.style.display = 'none';
      nextBtn.style.display = 'none';
      resultEl.style.display = 'block';

      resultEl.innerHTML = `
        <h2 class="quiz-result-position">${result.name}</h2>
        <p class="quiz-result-role">${result.type}</p>
        <p class="quiz-result-desc">${result.role}</p>
        <div class="quiz-result-stats">
          <div class="quiz-stat">
            <span class="quiz-stat-value">${result.name.includes('プロップ') || result.name.includes('フッカー') || result.name.includes('ロック') || result.name.includes('フランカー') || result.name.includes('ナンバー') ? '★★★' : result.name.includes('スクラムハーフ') || result.name.includes('スタンドオフ') ? '★★☆' : '★☆☆'}</span>
            <span class="quiz-stat-label">フィジカル</span>
          </div>
          <div class="quiz-stat">
            <span class="quiz-stat-value">${result.name.includes('ウィング') || (result.name.includes('フランカー') && result.name.includes('7')) ? '★★★' : result.name.includes('CTB') || result.name.includes('フルバック') ? '★★☆' : '★☆☆'}</span>
            <span class="quiz-stat-label">スピード</span>
          </div>
          <div class="quiz-stat">
            <span class="quiz-stat-value">${result.name.includes('スタンドオフ') || result.name.includes('スクラムハーフ') || result.name.includes('フルバック') || result.name.includes('フッカー') ? '★★★' : result.name.includes('CTB') || result.name.includes('ロック') ? '★★☆' : '★☆☆'}</span>
            <span class="quiz-stat-label">スキル</span>
          </div>
          <div class="quiz-stat">
            <span class="quiz-stat-value">${result.name.includes('スタンドオフ') || (result.name.includes('フランカー') && result.name.includes('6')) || result.name.includes('ナンバー') ? '★★★' : result.name.includes('フルバック') || result.name.includes('CTB') ? '★★☆' : '★☆☆'}</span>
            <span class="quiz-stat-label">判断力</span>
          </div>
        </div>
        <div class="quiz-result-share">
          <p class="quiz-result-share-label">診断結果をシェアしよう！</p>
          <div class="share-buttons">
            <a class="share-btn share-btn-x" data-share="quiz-x" href="#" target="_blank" rel="noopener" aria-label="診断結果をX（Twitter）でシェア">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              診断結果をXでシェア
            </a>
            <a class="share-btn share-btn-line" data-share="quiz-line" href="#" target="_blank" rel="noopener" aria-label="診断結果をLINEで送る">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.775.038 1.08l-.164 1.02c-.05.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975 1.74-1.912 2.548-3.86 2.548-5.968zm-8.51 3.337h-2.36v-3.87l-3.05 3.87h-2.29V6.32h2.36v3.862l3.04-3.861h2.3z"/></svg>
              友達にLINEで送る
            </a>
          </div>
        </div>
        <button class="btn btn-primary btn-lg quiz-restart">もう一度診断する</button>
      `;

      // 診断結果シェアボタン（ポジション名を投稿文に自動挿入）
      const quizX = $('[data-share="quiz-x"]', resultEl);
      const quizLine = $('[data-share="quiz-line"]', resultEl);
      const quizText = encodeURIComponent(`ラグ友のポジション診断をしたら、私は「${result.name}」タイプでした！あなたはどのポジション？`);
      const quizPageUrl = encodeURIComponent(`${location.origin}${location.pathname}`);
      if (quizX) {
        quizX.href = `https://twitter.com/intent/tweet?text=${quizText}&url=${quizPageUrl}`;
      }
      if (quizLine) {
        quizLine.href = `https://social-plugins.line.me/lineit/share?url=${quizPageUrl}&text=${quizText}`;
      }

      // 再診断ボタン
      const restartBtn = $('.quiz-restart', resultEl);
      if (restartBtn) {
        restartBtn.addEventListener('click', restartQuiz);
      }
    }

    function restartQuiz() {
      currentQuestion = 0;
      Object.keys(answers).forEach(key => delete answers[key]);

      questionEl.style.display = 'block';
      prevBtn.style.display = 'inline-flex';
      nextBtn.style.display = 'inline-flex';
      resultEl.style.display = 'none';

      renderQuestion();
    }

    // ナビゲーションボタン
    prevBtn.addEventListener('click', goPrev);
    nextBtn.addEventListener('click', () => {
      if (currentQuestion === TOTAL_QUESTIONS - 1) {
        // 最後の質問：全問回答済みなら診断、未回答ならアラート
        if (Object.keys(answers).length === TOTAL_QUESTIONS) {
          showResult();
        } else {
          alert('すべての質問にお答えください');
        }
      } else {
        // 中間の質問：現在の質問が回答済みなら次へ、未回答ならアラート
        if (canProceed()) {
          goNext();
        } else {
          alert('選択肢を選んでから「次へ」を押してください');
        }
      }
    });

    // 初期化
    renderQuestion();
  }

  // ==========================================
  // 用語辞典検索・フィルター
  // ==========================================
  function initGlossary() {
    const searchInput = $('.glossary-search-input');
    const categoryButtons = $$('.glossary-category-btn');
    const listContainer = $('.glossary-list');
    const countEl = $('#glossary-count');

    if (!searchInput || !listContainer) return;

    const data = window.GLOSSARY_DATA || [];
    let activeCategory = 'all';
    let renderedItems = [];

    // バッジHTML生成
    function renderBadges(badges) {
      if (!badges || badges.length === 0) return '';
      return badges.map(b => {
        if (b.type === 'danger') {
          return `<span class="badge-danger-level" data-level="${b.level}">★${b.level} ${b.level === 1 ? '低危険' : b.level === 2 ? '中危険' : '高危険'}</span>`;
        }
        if (b.type === 'restart') {
          return `<span class="badge-restart">${b.text}</span>`;
        }
        return '';
      }).join(' ');
    }

    // 用語カードHTML生成
    function renderItem(item) {
      const badgesHtml = renderBadges(item.badges);
      const badgeHtml = badgesHtml ? `<div class="glossary-badges" style="margin-top: var(--space-sm); display: flex; flex-wrap: wrap; gap: var(--space-sm);">${badgesHtml}</div>` : '';
      return `
        <article class="glossary-item" data-category="${item.category}" role="listitem">
          <div class="glossary-term-row" style="display: flex; flex-wrap: wrap; align-items: baseline; gap: var(--space-sm); margin-bottom: var(--space-xs);">
            <h3 class="glossary-term" style="font-size: var(--text-lg); font-weight: 700; color: var(--colour-text);">${item.term}</h3>
            ${item.kana ? `<span class="glossary-term-kana" style="font-size: var(--text-sm); color: var(--colour-text-muted);">（${item.kana}）</span>` : ''}
            ${item.en ? `<span class="glossary-term-en" style="font-size: var(--text-sm); color: var(--colour-text-subtle); font-family: var(--font-mono);">[${item.en}]</span>` : ''}
          </div>
          <p class="glossary-definition" style="font-size: var(--text-base); line-height: var(--leading-relaxed); color: var(--colour-text);">${item.definition}</p>
          ${badgeHtml}
          <span class="glossary-category-tag" style="margin-top: var(--space-sm);">${categoryLabel(item.category)}</span>
        </article>
      `;
    }

    // カテゴリー日本語ラベル
    function categoryLabel(cat) {
      const labels = {
        'basic': '基本ルール',
        'foul': '反則・ペナルティ',
        'play': 'プレー・フェーズ',
        'position': 'ポジション',
        'tactics': '戦術・その他',
        'score': '得点・キック',
        'setpiece': 'セットピース'
      };
      return labels[cat] || cat;
    }

    // 全件レンダリング
    function renderAll() {
      listContainer.innerHTML = data.map(renderItem).join('');
      renderedItems = $$('.glossary-item', listContainer);
      updateCount();
    }

    // 件数更新
    function updateCount() {
      if (!countEl) return;
      const visible = renderedItems.filter(item => !item.hidden && !item.classList.contains('hidden')).length;
      const total = data.length;
      countEl.textContent = `${visible} / ${total}件の用語が見つかりました`;
    }

    // フィルター実行
    const filterItems = debounce(() => {
      const query = searchInput.value.toLowerCase().trim();

      renderedItems.forEach(item => {
        const termEl = item.querySelector('.glossary-term');
        const kanaEl = item.querySelector('.glossary-term-kana');
        const enEl = item.querySelector('.glossary-term-en');
        const defEl = item.querySelector('.glossary-definition');
        const category = item.dataset.category;

        const term = termEl?.textContent.toLowerCase() || '';
        const kana = kanaEl?.textContent.toLowerCase() || '';
        const en = enEl?.textContent.toLowerCase() || '';
        const definition = defEl?.textContent.toLowerCase() || '';

        const matchesSearch = query === '' ||
          term.includes(query) ||
          kana.includes(query) ||
          en.includes(query) ||
          definition.includes(query);

        const matchesCategory = activeCategory === 'all' || category === activeCategory;

        if (matchesSearch && matchesCategory) {
          item.classList.remove('hidden');
          item.hidden = false;
        } else {
          item.classList.add('hidden');
          item.hidden = true;
        }
      });
      updateCount();
    }, 150);

    searchInput.addEventListener('input', filterItems);

    categoryButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        categoryButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.dataset.category;
        filterItems();
      });
    });

    // 初期化
    renderAll();
  }

  // ==========================================
  // スムーススクロール（アンカーリンク）
  // ==========================================
  function initSmoothScroll() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;

      const href = link.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const headerHeight = $('.site-header')?.offsetHeight || 0;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });

      // フォーカス移動（アクセシビリティ）
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.removeAttribute('tabindex');
    });
  }

  // ==========================================
  // 目次（TOC）モバイル折りたたみ
  // ==========================================
  function initTocToggle() {
    const toc = $('.toc');
    if (!toc) return;

    const closeBtn = $('.toc-close', toc);
    const list = $('.toc-list', toc);
    if (!closeBtn || !list) return;

    // モバイルでは初期状態で折りたたむ
    const checkMobile = () => {
      if (window.innerWidth < 768) {
        list.style.display = 'none';
        closeBtn.style.display = 'flex';
        closeBtn.setAttribute('aria-expanded', 'false');
        closeBtn.setAttribute('aria-label', '目次を開く');
      } else {
        list.style.display = '';
        closeBtn.style.display = 'none';
      }
    };

    closeBtn.addEventListener('click', () => {
      const isHidden = list.style.display === 'none';
      list.style.display = isHidden ? 'flex' : 'none';
      closeBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
      closeBtn.setAttribute('aria-label', isHidden ? '目次を閉じる' : '目次を開く');
      // アイコン回転
      const icon = closeBtn.querySelector('svg');
      if (icon) {
        icon.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
      }
    });

    // リサイズ対応
    window.addEventListener('resize', throttle(checkMobile, 100));
    checkMobile();
  }

  // ==========================================
  // 現在のページをナビでハイライト
  // ==========================================
  function initActiveNav() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = $$('.nav-link, .mobile-nav-link');

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPath || (currentPath === '' && href === 'index.html')) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  // ==========================================
  // 読了プログレスバー（記事ページのみ）
  // 画面最上部に固定の細い赤バー。スクロールに応じて 0%〜100% で伸縮。
  // ==========================================
  function initReadingProgress() {
    // 記事ページ判定：記事本文コンテナが存在するページでのみ発動
    const articleBody = $('.article-body');
    if (!articleBody) return;

    // バー要素を自動生成（二重生成防止）
    let bar = $('#reading-progress');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'reading-progress';
      bar.setAttribute('aria-hidden', 'true');
      document.body.appendChild(bar);
    }

    const update = () => {
      // 記事本文を基準に進捗を計算（ページ全体ではなく本文の読了率）
      const docTop = document.documentElement.scrollTop || window.pageYOffset;
      const start = Math.max(0, articleBody.offsetTop - 100);
      const scrollable = Math.max(1, articleBody.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, (docTop - start) / scrollable));
      bar.style.width = `${(progress * 100).toFixed(2)}%`;
    };

    window.addEventListener('scroll', throttle(update, 50), { passive: true });
    window.addEventListener('resize', throttle(update, 100));
    update();
  }

  // ==========================================
  // 「上へ戻る」ボタン（記事ページで自動生成）
  // 300px 以上スクロールで右下にふわっと表示、クリックで最上部へスムーズスクロール。
  // ==========================================
  function initToTopButton() {
    const articleBody = $('.article-body');
    if (!articleBody) return;

    // ボタン要素を自動生成（二重生成防止）
    let btn = $('#to-top');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'to-top';
      btn.className = 'to-top';
      btn.type = 'button';
      btn.setAttribute('aria-label', 'ページ最上部へ戻る');
      btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"></polyline></svg>';
      document.body.appendChild(btn);
    }

    const toggleVisibility = () => {
      const docTop = document.documentElement.scrollTop || window.pageYOffset;
      btn.classList.toggle('is-visible', docTop >= 300);
    };

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // アクセシビリティ：見出し（h1）へフォーカスを戻す
      const heading = $('h1');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
        heading.removeAttribute('tabindex');
      }
    });

    window.addEventListener('scroll', throttle(toggleVisibility, 100), { passive: true });
    toggleVisibility();
  }

  // ==========================================
  // 初期化
  // ==========================================
  function init() {
    // DOMContentLoaded後に実行
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    initHamburgerMenu();
    initCarousel();
    initCategoryFilter();
    initPositionQuiz();
    initGlossary();
    initSmoothScroll();
    initTocToggle();
    initActiveNav();
    initReadingProgress();
    initToTopButton();
    initShareButtons();
    initTocDetails();
  }

  init();

  // グローバル公開（必要に応じて）
  window.Ragutomo = {
    debounce,
    throttle
  };
})();
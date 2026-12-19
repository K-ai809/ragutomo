/**
 * ラグ友 - ラグビー用語辞典データ
 * 観戦・実況で頻出する用語を網羅（約95語）
 * カテゴリー: basic(基本ルール), foul(反則・ペナルティ), play(プレー・フェーズ), position(ポジション), tactics(戦術・その他), score(得点・キック), setpiece(セットピース)
 */

window.GLOSSARY_DATA = [
  // ===== 基本ルール (basic) =====
  {
    term: "スクラム",
    kana: "すくらむ",
    en: "Scrum",
    definition: "フォワード8人ずつが組み合い、ボールをトンネルに入れて争うセットプレー。試合の再開方法の一つ。",
    category: "basic",
    badges: []
  },
  {
    term: "ラインアウト",
    kana: "らいんあうと",
    en: "Lineout",
    definition: "タッチラインからボールを投げ入れ、両チームのジャンパーが空中で争うセットプレー。",
    category: "basic",
    badges: []
  },
  {
    term: "キックオフ",
    kana: "きっくおふ",
    en: "Kick-off",
    definition: "試合開始・前半終了・後半開始・トライ後の再開時に、センターラインから蹴り出すキック。相手陣10m以上進む必要がある。",
    category: "basic",
    badges: []
  },
  {
    term: "ドロップアウト",
    kana: "どろっぷあうと",
    en: "Drop-out",
    definition: "守備側がインゴールでボールをデッドにしたとき、22mラインからドロップキックで再開すること。",
    category: "basic",
    badges: []
  },
  {
    term: "タッチ",
    kana: "たっち",
    en: "Touch",
    definition: "ボールまたはボールを持った選手がタッチライン・タッチインゴールラインの外に出ること。ラインアウトで再開。",
    category: "basic",
    badges: []
  },
  {
    term: "タッチファインダー",
    kana: "たっちふぁいんだー",
    en: "Touch finder",
    definition: "意図的にタッチライン外へ蹴り出し、有利な位置でラインアウトを得るキック。",
    category: "basic",
    badges: []
  },
  {
    term: "インゴール",
    kana: "いんごーる",
    en: "In-goal",
    definition: "ゴールラインからデッドボールラインまでのエリア。ここでボールを押さえるとトライになる。",
    category: "basic",
    badges: []
  },
  {
    term: "22メートルライン",
    kana: "にじゅうにめーとるらいん",
    en: "22-metre line",
    definition: "ゴールラインから22mの位置に引かれたライン。ドロップアウトやキックの基準になる。",
    category: "basic",
    badges: []
  },
  {
    term: "ハーフウェイライン",
    kana: "はーふうぇいらいん",
    en: "Halfway line",
    definition: "フィールドを半分に分けるセンターライン。キックオフはここから行う。",
    category: "basic",
    badges: []
  },
  {
    term: "アドバンテージ",
    kana: "あどばんてーじ",
    en: "Advantage",
    definition: "反則があっても、被害側が有利な状態なら笛を吹かずプレーを続行するルール。利益がなければ元の反則に戻る。",
    category: "basic",
    badges: []
  },
  {
    term: "シンビン",
    kana: "しんびん",
    en: "Sin bin",
    definition: "イエローカードを受けた選手が10分間退場すること。その間は人数不利で戦う。",
    category: "basic",
    badges: []
  },
  {
    term: "レッドカード",
    kana: "れっどかーど",
    en: "Red card",
    definition: "重大な反則・危険なプレーで即座に退場。その後の試合には出場できず、チームは人数不利のまま戦う。",
    category: "basic",
    badges: []
  },
  {
    term: "TMO",
    kana: "てぃーえむおー",
    en: "Television Match Official",
    definition: "テレビ映像を使ってレフリーの判定を補助するオフィシャル。トライ・ファールプレー等を確認。",
    category: "basic",
    badges: []
  },

  // ===== 反則・ペナルティ (foul) =====
  {
    term: "ノックオン",
    kana: "のっくおん",
    en: "Knock-on",
    definition: "ボールを前方に落とす、または前方にはじく反則。相手のスクラムで再開。",
    category: "foul",
    badges: [{type: "danger", level: 1}, {type: "restart", text: "スクラム"}]
  },
  {
    term: "スローフォワード",
    kana: "すろーふぉわーど",
    en: "Forward pass / Throw forward",
    definition: "ボールを前方にパス・投げる反則。ラグビーではパスは後方・横のみ許される。相手のスクラムで再開。",
    category: "foul",
    badges: [{type: "danger", level: 1}, {type: "restart", text: "スクラム"}]
  },
  {
    term: "オフサイド",
    kana: "おふさいど",
    en: "Offside",
    definition: "プレーに参加できない位置にいる反則。オフサイドラインより前でプレーするとペナルティ。",
    category: "foul",
    badges: [{type: "danger", level: 2}, {type: "restart", text: "ペナルティキック"}]
  },
  {
    term: "ハイタックル",
    kana: "はいたくる",
    en: "High tackle",
    definition: "相手の肩より上（首・頭）をタックルする危険な反則。レフリーの判断でイエロー/レッドカードの対象。",
    category: "foul",
    badges: [{type: "danger", level: 3}, {type: "restart", text: "ペナルティキック"}]
  },
  {
    term: "ノットロールアウェイ",
    kana: "のっとろーるあうぇい",
    en: "Not rolling away",
    definition: "タックル後、速やかに離れずプレーを妨げる反則。ラック・モールでも同様。",
    category: "foul",
    badges: [{type: "danger", level: 2}, {type: "restart", text: "ペナルティキック"}]
  },
  {
    term: "ノットリリースザボール",
    kana: "のっとりりーすざぼーる",
    en: "Not releasing the ball",
    definition: "タックルされた選手がボールを即座に放さない（離さない）反則。",
    category: "foul",
    badges: [{type: "danger", level: 2}, {type: "restart", text: "ペナルティキック"}]
  },
  {
    term: "危険なプレー",
    kana: "きけんなぷれー",
    en: "Dangerous play",
    definition: "チップタックル、スピアタックル、パンチ、頭部への接触など、怪我のリスクが高い行為。即座にペナルティ・カードの対象。",
    category: "foul",
    badges: [{type: "danger", level: 3}, {type: "restart", text: "ペナルティキック"}]
  },
  {
    term: "オブストラクション",
    kana: "おぶすとらくしょん",
    en: "Obstruction",
    definition: "ボールを持っていない相手を妨害・ブロックする反則。スクリーニング等も含む。",
    category: "foul",
    badges: [{type: "danger", level: 2}, {type: "restart", text: "ペナルティキック"}]
  },
  {
    term: "コラapsing",
    kana: "こらapsing",
    en: "Collapsing",
    definition: "スクラム・モール・ラックを故意に崩す危険な反則。首の怪我につながるため厳罰。",
    category: "foul",
    badges: [{type: "danger", level: 3}, {type: "restart", text: "ペナルティキック"}]
  },
  {
    term: "アーリーエンゲージ",
    kana: "あーりーえんげーじ",
    en: "Early engagement",
    definition: "スクラムでレフリーの『セット』の合図前に組み合う反則。フリーキック。",
    category: "foul",
    badges: [{type: "danger", level: 1}, {type: "restart", text: "フリーキック"}]
  },
  {
    term: "ハンドリングエラー",
    kana: "はんどりんぐえらー",
    en: "Handling error",
    definition: "キャッチミス・パスミス・ドロップなど、ボールを制御できずに失うプレーの総称。",
    category: "foul",
    badges: []
  },
  {
    term: "ペナルティキック",
    kana: "ぺなりてぃきっく",
    en: "Penalty kick",
    definition: "重大な反則に対する再開方法。ゴールを狙う、タッチキックで陣地を取る、スクラムを選ぶ、タップキックで即プレーの4択。",
    category: "foul",
    badges: []
  },
  {
    term: "フリーキック",
    kana: "ふりーきっく",
    en: "Free kick",
    definition: "軽微な反則（ノットロール等）に対する再開方法。ゴールを狙えない、直接タッチキックでラインアウト不可。",
    category: "foul",
    badges: []
  },

  // ===== プレー・フェーズ (play) =====
  {
    term: "ラック",
    kana: "らっく",
    en: "Ruck",
    definition: "地面にあるボールを、味方と相手が足で押し出し合うフェーズ。手で触れるのは反則。",
    category: "play",
    badges: []
  },
  {
    term: "モール",
    kana: "もーる",
    en: "Maul",
    definition: "ボールを持った選手を味方が抱え込み、相手も加わって前進するフェーズ。ボールは地面についていない。",
    category: "play",
    badges: []
  },
  {
    term: "ブレイクダウン",
    kana: "ぶれいくだうん",
    en: "Breakdown",
    definition: "タックル後のラック・モールの争奪戦全般。ターンオーバーのチャンスでもあり、ペナルティの温床でもある。",
    category: "play",
    badges: []
  },
  {
    term: "ジャッカル",
    kana: "じゃっかる",
    en: "Jackal",
    definition: "タックル後、相手のボールを地面で奪い取るプレー。膝をついて手でボールを扱う必要がある。",
    category: "play",
    badges: []
  },
  {
    term: "ターンオーバー",
    kana: "たーんおーばー",
    en: "Turnover",
    definition: "相手の攻撃からボールを奪い、自陣の攻撃に転じること。ジャッカルやカウンターラックで発生。",
    category: "play",
    badges: []
  },
  {
    term: "カウンターラック",
    kana: "かうんたーらっく",
    en: "Counter-ruck",
    definition: "相手のラックに守備側が押し込み、ボールを奪い返すプレー。",
    category: "play",
    badges: []
  },
  {
    term: "オフロードパス",
    kana: "おふろーどぱす",
    en: "Offload pass",
    definition: "タックルされながら、あるいはタックル直前に味方へパスをつなぐプレー。連続攻撃の鍵。",
    category: "play",
    badges: []
  },
  {
    term: "ラインブレイク",
    kana: "らいんぶれいく",
    en: "Line break",
    definition: "ディフェンスラインを突破し、オープンなスペースへ抜け出すこと。トライの大きなチャンス。",
    category: "play",
    badges: []
  },
  {
    term: "ゲインライン",
    kana: "げいんらいん",
    en: "Gain line",
    definition: "スクラム・ラック・モールなどで、ボールが置かれた仮想ライン。ここを越える=ゲイン、越えさせない=守備成功。",
    category: "play",
    badges: []
  },
  {
    term: "タックル",
    kana: "たくる",
    en: "Tackle",
    definition: "ボール保持者を抱え込み、地面に倒す守備の基本動作。肩より下で行う必要がある。",
    category: "play",
    badges: []
  },
  {
    term: "ダブルタックル",
    kana: "だぶるたくる",
    en: "Double tackle",
    definition: "2人で同時に1人のボール保持者をタックルすること。確実に止め、ジャッカルのチャンスを作る。",
    category: "play",
    badges: []
  },
  {
    term: "チョークタックル",
    kana: "ちょーくたくる",
    en: "Choke tackle",
    definition: "ボール保持者を立ったまま抱え込み、ボールを離させずモールに持ち込むタックル。",
    category: "play",
    badges: []
  },
  {
    term: "シザーズ",
    kana: "しざーず",
    en: "Scissors",
    definition: "ランニングラインを交差させてディフェンスを混乱させるアタックの動き。",
    category: "play",
    badges: []
  },
  {
    term: "ループ",
    kana: "るーぷ",
    en: "Loop",
    definition: "パスを出した選手が、受け手の後ろを回り込んで再びボールを受け取る動き。",
    category: "play",
    badges: []
  },
  {
    term: "スイッチ",
    kana: "すいっち",
    en: "Switch",
    definition: "2人のアタッカーが走るコースを入れ替え、ディフェンスのマークを外すプレー。",
    category: "play",
    badges: []
  },

  // ===== ポジション (position) =====
  {
    term: "プロップ",
    kana: "ぷろっぷ",
    en: "Prop",
    definition: "1番（ルーズヘッド）と3番（タイトヘッド）。スクラムの両柱。強靭なネックと脚力が必須。",
    category: "position",
    badges: []
  },
  {
    term: "フッカー",
    kana: "ふっかー",
    en: "Hooker",
    definition: "2番。スクラム中央でボールをフック（足で掻き出す）する役割。ラインアウトのスローインも担う。",
    category: "position",
    badges: []
  },
  {
    term: "ロック",
    kana: "ろっく",
    en: "Lock",
    definition: "4番・5番。高身長でラインアウトのジャンパー。スクラムではプロップの後ろで推進力を生む「エンジン」。",
    category: "position",
    badges: []
  },
  {
    term: "フランカー",
    kana: "ふらんかー",
    en: "Flanker",
    definition: "6番（ブラインドサイド）・7番（オープンサイド）。タックル・ジャッカル・サポートなど守備の要。",
    category: "position",
    badges: []
  },
  {
    term: "ナンバーエイト",
    kana: "なんばーえいと",
    en: "Number eight",
    definition: "8番。スクラム最後尾でボールをコントロール。自らキャリーしてゲインラインを突破する攻撃の起点。",
    category: "position",
    badges: []
  },
  {
    term: "スクラムハーフ",
    kana: "すくらむはーふ",
    en: "Scrum-half",
    definition: "9番。FWとBKの架け橋。ラック・スクラムから素早い球出しでテンポを作る「司令塔の補佐」。",
    category: "position",
    badges: []
  },
  {
    term: "スタンドオフ",
    kana: "すたんどおふ",
    en: "Fly-half / Stand-off",
    definition: "10番。チームの司令塔。キック・パス・ランで攻撃をコントロールし、守備でも最後の砦になる。",
    category: "position",
    badges: []
  },
  {
    term: "インサイドCTB",
    kana: "いんさいどせんたー",
    en: "Inside centre",
    definition: "12番。10番と連携し、強力なランでゲインラインを突破。守備でも相手10・12をマークする要。",
    category: "position",
    badges: []
  },
  {
    term: "アウトサイドCTB",
    kana: "あうとさいどせんたー",
    en: "Outside centre",
    definition: "13番。外側のスペースを攻略。スピードとステップでディフェンスを切り裂き、トライに直結させる。",
    category: "position",
    badges: []
  },
  {
    term: "ウィング",
    kana: "うぃんぐ",
    en: "Wing",
    definition: "11番（左）・14番（右）。サイドラインを駆け上がりトライを奪うフィニッシャー。守備では最後尾をカバー。",
    category: "position",
    badges: []
  },
  {
    term: "フルバック",
    kana: "ふるばっく",
    en: "Fullback",
    definition: "15番。最後の砦。ハイボール処理、カウンターアタック、キックでの陣地回復など多彩な役割を担う。",
    category: "position",
    badges: []
  },
  {
    term: "ルーズヘッド",
    kana: "るーずへっど",
    en: "Loosehead prop",
    definition: "1番プロップ。スクラム左側。相手タイトヘッドの外側に頭を入れるため、スクラムが安定しやすい。",
    category: "position",
    badges: []
  },
  {
    term: "タイトヘッド",
    kana: "たいつへっど",
    en: "Tighthead prop",
    definition: "3番プロップ。スクラム右側。相手ルーズヘッドの内側に頭を入れ、スクラムの安定性を担う最重要ポジション。",
    category: "position",
    badges: []
  },
  {
    term: "ブラインドサイド",
    kana: "ぶらいんどさいど",
    en: "Blindside flanker",
    definition: "6番フランカー。スクラムの狭い側（ブラインド）を守る。大柄でタックル・キャリーが強い選手が多い。",
    category: "position",
    badges: []
  },
  {
    term: "オープンサイド",
    kana: "おーぷんさいど",
    en: "Openside flanker",
    definition: "7番フランカー。スクラムの広い側（オープン）を守る。素早く、ジャッカル・ターンオーバーが得意。",
    category: "position",
    badges: []
  },

  // ===== 戦術・その他 (tactics) =====
  {
    term: "50:22",
    kana: "ごーまるにーにー",
    en: "50:22",
    definition: "自陣50mライン内から蹴ったキックが、相手22mライン以内でタッチしたら、蹴ったチームのラインアウトになる新ルール。",
    category: "tactics",
    badges: []
  },
  {
    term: "ハイパント",
    kana: "はいぱんと",
    en: "High punt / Up-and-under",
    definition: "高く上げて、チェイス（追跡）してプレッシャーをかけるキック。相手の処理ミスを誘う。",
    category: "tactics",
    badges: []
  },
  {
    term: "グラバーキック",
    kana: "ぐらばーきっく",
    en: "Grubber kick",
    definition: "地面を転がす低いキック。不規則バウンドで相手を困らせ、自ら拾ってトライを狙う。",
    category: "tactics",
    badges: []
  },
  {
    term: "ボックスキック",
    kana: "ぼっくすきっく",
    en: "Box kick",
    definition: "スクラムハーフがラック・スクラムの横から蹴る、後方への高いキック。陣地回復・チェイスの起点。",
    category: "tactics",
    badges: []
  },
  {
    term: "クロスフィールドキック",
    kana: "くろすふぃーるどきっく",
    en: "Cross-field kick",
    definition: "フィールドを横断するように蹴るキック。ウィングやフルバックへパス代わりに展開する。",
    category: "tactics",
    badges: []
  },
  {
    term: "キックパス",
    kana: "きっくぱす",
    en: "Kick pass",
    definition: "手でパスする代わりにキックで味方へつなぐプレー。スペースが広いときに有効。",
    category: "tactics",
    badges: []
  },
  {
    term: "ポッド",
    kana: "ぽっど",
    en: "Pod",
    definition: "3〜4人のフォワードがグループになってキャリーする攻撃ユニット。ゲインライン突破の基本単位。",
    category: "tactics",
    badges: []
  },
  {
    term: "ワイドアタック",
    kana: "わいどあたっく",
    en: "Wide attack",
    definition: "フィールド幅いっぱいにボールを展開し、外側のスペースを攻略する戦術。",
    category: "tactics",
    badges: []
  },
  {
    term: "ショートサイド",
    kana: "しょーとさいど",
    en: "Short side / Blind side",
    definition: "セットピース・ラックから見て、タッチラインまでの距離が短い側。守備が薄いため狙い目。",
    category: "tactics",
    badges: []
  },
  {
    term: "ゲームマネジメント",
    kana: "げーむまねじめんと",
    en: "Game management",
    definition: "スコア・時間・風・レフリーの傾向などを踏まえ、キック選択・テンポ・リスク管理で試合をコントロールすること。",
    category: "tactics",
    badges: []
  },
  {
    term: "セットピース",
    kana: "せっとぴーす",
    en: "Set piece",
    definition: "スクラムとラインアウトの総称。決まった形で始まるため、戦術的な仕掛けが可能。",
    category: "tactics",
    badges: []
  },
  {
    term: "フェーズ",
    kana: "ふぇーず",
    en: "Phase",
    definition: "ラック・モールからボールを出し、次のラック・モールを作る一連の攻撃サイクル。何フェーズ継続できるかが鍵。",
    category: "tactics",
    badges: []
  },
  {
    term: "テンポ",
    kana: "てんぽ",
    en: "Tempo",
    definition: "攻撃のリズム・速さ。クイックテンポでディフェンスを追い越すか、スローテンポで崩すかの使い分け。",
    category: "tactics",
    badges: []
  },
  {
    term: "ディフェンスライン",
    kana: "でぃふぇんすらいん",
    en: "Defensive line",
    definition: "守備側が横一列に並ぶライン。ラインスピード（前進速度）とドフト（間隔）が重要。",
    category: "tactics",
    badges: []
  },
  {
    term: "ドリフトディフェンス",
    kana: "どりふとでぃふぇんす",
    en: "Drift defence",
    definition: "外側へ流れながら守るディフェンス。外のスペースを消すが、内側のカットインに弱い。",
    category: "tactics",
    badges: []
  },
  {
    term: "ブラッシュディフェンス",
    kana: "ぶらっしゅでぃふぇんす",
    en: "Blitz defence / Rush defence",
    definition: "一斉に前へ出てプレッシャーをかける守備。ゲインライン前で止めるが、裏のスペースをケアする必要あり。",
    category: "tactics",
    badges: []
  },

  // ===== 得点・キック (score) =====
  {
    term: "トライ",
    kana: "とらい",
    en: "Try",
    definition: "インゴールでボールを押さえて得点すること。5点。コンバージョンキックの権利を得る。",
    category: "score",
    badges: []
  },
  {
    term: "コンバージョン",
    kana: "こんばーじょん",
    en: "Conversion",
    definition: "トライ後のゴールキック。成功で2点追加。トライを決めた位置の延長線上から蹴る。",
    category: "score",
    badges: []
  },
  {
    term: "ペナルティゴール",
    kana: "ぺなりてぃごーる",
    en: "Penalty goal",
    definition: "ペナルティキックでゴールを狙い、成功で3点。",
    category: "score",
    badges: []
  },
  {
    term: "ドロップゴール",
    kana: "どろっぷごーる",
    en: "Drop goal",
    definition: "プレー中にドロップキックでゴールを狙い、成功で3点。フィールドゴールとも。",
    category: "score",
    badges: []
  },
  {
    term: "ペナルティトライ",
    kana: "ぺなりてぃとらい",
    en: "Penalty try",
    definition: "反則がなければトライできた明らかな場面で、レフリーが認めるトライ。自動的に7点（コンバージョン不要）。ゴールポスト下で与えられる。",
    category: "score",
    badges: []
  },
  {
    term: "ゴールキック",
    kana: "ごーるきっく",
    en: "Goal kick",
    definition: "コンバージョン・ペナルティゴール・ドロップゴールの総称。プレースキックまたはドロップキックで行う。",
    category: "score",
    badges: []
  },
  {
    term: "プレースキック",
    kana: "ぷれーすきっく",
    en: "Place kick",
    definition: "ティーや砂の上にボールを置いて蹴るキック。コンバージョン・ペナルティゴールで使用。",
    category: "score",
    badges: []
  },
  {
    term: "ドロップキック",
    kana: "どろっぷきっく",
    en: "Drop kick",
    definition: "ボールを一度地面に落としてバウンドした瞬間に蹴るキック。ドロップゴール・キックオフ・ドロップアウトで使用。",
    category: "score",
    badges: []
  },

  // ===== セットピース詳細 (setpiece) =====
  {
    term: "スクラムハーフの投入",
    kana: "すくらむはーふのとうにゅう",
    en: "Scrum feed",
    definition: "スクラムハーフがトンネルへボールを入れること。真っ直ぐ入れる必要があり、曲げるとフリーキック。",
    category: "setpiece",
    badges: []
  },
  {
    term: "コール",
    kana: "こーる",
    en: "Call",
    definition: "レフリーのスクラム指示『クラウチ・バインド・セット』の3段階。これに従って組み合う。",
    category: "setpiece",
    badges: []
  },
  {
    term: "ラインアウトスロー",
    kana: "らいんあうとすろー",
    en: "Lineout throw",
    definition: "フッカーがタッチラインから真っ直ぐボールを投げ入れること。ノットストレートは相手のスクラムかフリーキック。",
    category: "setpiece",
    badges: []
  },
  {
    term: "ジャンパー",
    kana: "じゃんぱー",
    en: "Jumper",
    definition: "ラインアウトで空中でボールを争う選手。ロック（4・5番）やフランカー、No.8が務める。",
    category: "setpiece",
    badges: []
  },
  {
    term: "リフター",
    kana: "りふたー",
    en: "Lifter / Supporter",
    definition: "ラインアウトでジャンパーを持ち上げ・支える選手。プロップやフランカーが担う。",
    category: "setpiece",
    badges: []
  },
  {
    term: "クイックスロー",
    kana: "くいくすろー",
    en: "Quick throw",
    definition: "ラインアウトが形成される前に、タッチラインから素早く投げ入れて攻撃を仕掛けること。同一チームの選手が受ける必要あり。",
    category: "setpiece",
    badges: []
  },
  {
    term: "ノットストレート",
    kana: "のっとすとれーと",
    en: "Not straight",
    definition: "スクラム投入・ラインアウトスローが真っ直ぐでない反則。相手のフリーキックまたはスクラム。",
    category: "setpiece",
    badges: [{type: "danger", level: 1}, {type: "restart", text: "フリーキック"}]
  },
  {
    term: "ウィーリング",
    kana: "うぃーりんぐ",
    en: "Wheeling",
    definition: "スクラムが90度以上回転すること。故意ならペナルティ、自然ならリセットして再スクラム。",
    category: "setpiece",
    badges: [{type: "danger", level: 2}, {type: "restart", text: "ペナルティキック"}]
  }
];
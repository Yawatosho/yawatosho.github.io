// 一覧の表示順。url を省略すると GitHub Pages の /{id}/ に移動します。
export const games = [
  {
    id: 'one-shot-open', path: 'one_shot_open', title: '司書さんなら一発で開けるよね？', genre: '目測チャレンジ', tags: ['はじめて'],
    pitch: '全524ページの本。327ページはどのあたり？',
    text: '探偵さんが指定したページを、本の厚みだけを頼りに狙おう。開く位置を決めたら「ここで開く！」をタップ。司書さんが開いた見開きの左右どちらかに目標のページがあれば、PERFECT！',
    tip: '上が本の始め、下が終わり。まずは目標が半分より上か下かを考えてみよう。左右の三角マーカーをドラッグすると、位置を少しずつ調整できる。制限時間はないので、じっくり狙ってみよう。',
    next: ['tsume','librarian-type']
  },
  {
    id: 'biblib', analyticsId: 'bilib', title: 'BibLib（びぶりぶ）', genre: '本ならべパズル', tags: ['パズル','対戦','はじめて'],
    pitch: '本を抜いて、はさんで、魔法の連鎖！',
    text: '0から9までの本を順番にそろえると、棚ごと消える。消える前に次の棚もそろえて、連続コンボを決めよう。',
    tip: 'まずは数字がひとつだけ離れている棚を探そう。連番はまとめて動かせる。ひよっこ司書リリーの物語のほか、PCなら1台でふたり対戦も楽しめる。',
    youtube: 'y9BNp9cK1oY', shots: [['classic','数字を順番にそろえる本棚'],['battle','リリーと探偵さんの対戦画面']],
    next: ['tsume','lily']
  },
  {
    id: 'karuta-heroes', path: 'karuta_heroes', title: 'NDC KARUTA HEROES', genre: 'カルタバトル', tags: ['対戦','クイズ'],
    pitch: '札を奪え。連撃で決めろ。',
    text: '図書館の分類番号が読み上げられたら、相手より先に対応する札を取ろう。5人の英雄が火花を散らす、格闘ゲーム仕立てのカルタ対戦。',
    tip: 'まずは好きなキャラクターで物語に挑もう。ストーリーをクリアすると、ギャラリーで見られるアートワークがランダムに1枚解放される。',
    youtube: 'RKejlP9Ft7s', shots: [['../news/ndc_update','敵と札を取り合う対戦画面'],['../news/artwork04','クリア特典のアートワークの一例']], next: ['karuta2','ndc']
  },
  {
    id: 'tower', title: 'LIBRARY RUSH', genre: '戦略シミュレーション', tags: ['シミュレーション','はじめて'],
    pitch: '行列が止まらない。次は誰を助ける？',
    text: 'カウンターは大忙し！ 次々にやって来る利用者を案内して、みんなの満足度を守り抜こう。',
    tip: '長い列を見つけたら、どこで人が詰まっているかに注目。限られた人手でどれだけ長く図書館を回せるか、自己ベストに挑もう。',
    shots: [['rush','カウンターの列と職員を見渡せるプレイ画面']], next: ['library-management-sim','reference']
  },
  {
    id: 'librarian-type', title: 'あなたはどの図書館員タイプ？', genre: 'タイプ診断', tags: ['診断・推理','はじめて'],
    pitch: '12の質問でわかる、あなたの個性。',
    text: '直感で選んでいくと、16種類の図書館員のうち、あなたにぴったりのタイプが判明。友達との相性もチェックできる。',
    tip: '診断は2〜3分。図書館の知識は必要なし。結果に納得したらシールボードをのぞいて、ほかの人の反応も見てみよう。',
    shots: [['../news/call-number_lib','診断結果の一例'],['pair','司書さんと探偵さんの相性チェック']], next: ['reference','one-shot-open']
  },
  {
    id: 'ndc', path: 'ndc_street_session', title: 'NDC STREET SESSION', genre: 'アーケードクイズ', tags: ['クイズ'],
    pitch: 'ビートに乗って、コンボをつなげ！',
    text: '本のテーマと3桁の数字、どう結びつく？ 司書さんと探偵さんが駆ける街で、9種類のクイズに挑む。連続正解でハイスコアを狙おう。',
    tip: 'スタートは30秒。正解を重ねるほどレベルが上がり、選択肢の違いも細かくなる。初めは百の位に注目。たとえば小説や詩などの文学は900番台だ。',
    youtube: '1oNm-XRdHoA', shots: [['story','ストーリーモードで街を歩く司書さんと探偵さん'],['gear','プレイを助けるギアを選ぶ画面']], next: ['study','karuta-heroes']
  },
  {
    id: 'tsume', path: 'tsumehaika', title: 'ツメハイカ', genre: 'ロジックパズル', tags: ['パズル','はじめて'],
    pitch: 'この10冊、何手で並べられる？',
    text: '動かせるのは1冊か、隣り合う2冊。背表紙の番号が小さい順になるように、決められた手数で本を並べ替えよう。',
    tip: '2冊を一緒に動かすとき、左右の順番は変わらない。最後の一手でどこを埋めるか、ゴールから逆算してみよう。通常の問題集は全360問。',
    next: ['biblib','lily']
  },
  {
    id: 'reference', title: 'ほんとの質問', full: 'THE REFERENCE INTERVIEW GAME｜ほんとの質問', genre: '会話ミステリー', tags: ['診断・推理','はじめて'],
    pitch: 'その人が、本当に探しているものは？',
    text: 'カウンターで始まる小さな謎解き。相談者との会話から手がかりを拾って、言葉の奥に隠れた「ほんとの質問」を見つけよう。',
    tip: 'どんな本かを尋ねる前に、何のために使うのかを聞いてみよう。レファレンス・インタビューで100点を取ると、その相談者の後日談も読める。',
    youtube: 'y-apdr55_0k', shots: [['after','後日談のイラスト']], next: ['librarian-type','library-management-sim']
  },
  {
    id: 'lily', title: 'ひよっこ司書の本棚レスキューミッション', genre: 'まちがい探し', tags: ['パズル'],
    pitch: '棚にまぎれた、まいごの一冊を探せ！',
    text: 'リリーと一緒に本棚を救おう。並び順がおかしい本を見つけるか、バラバラの棚を自分で並べ直すか、ふたつのミッションが待っている。',
    tip: '目印は背表紙に付いたラベル。すぐ隣の本と見比べながら、番号の流れが途切れるところを探そう。', next: ['biblib','tsume']
  },
  {
    id: 'library-management-sim', title: 'University Library Maker', genre: '経営シミュレーション', tags: ['シミュレーション'],
    pitch: '3年後、どんな図書館を残す？',
    text: 'あなたに任されたのは大学の図書館。限られた予算をどこに使うか、学生や研究者のことを考えて決めていこう。',
    tip: '最初にひとつ、力を入れたいことを決めてみよう。別の方針でやり直せば、同じ3年間でも違った大学図書館が見えてくる。',
    youtube: 'e9gWDB7oOco', next: ['tower','reference']
  },
  {
    id: 'karuta2', title: 'スーパー日本十進分類カルタ', genre: '早取りカルタ', tags: ['クイズ','対戦'],
    pitch: '3桁を聞いた瞬間、指が動く。',
    text: '読み上げられた分類番号に合う札を、一瞬で見抜こう。ハイスコア、CPU対戦、エンドレスの3モードで腕試し。',
    tip: 'PCではキーボードでも札が取れる。手になじむ操作方法を見つけて、ランキングの上位を狙おう。', shots: [['karuta','キーボード操作の案内']], next: ['karuta-heroes','ndc']
  },
  {
    id: 'study', title: '司書さんと覚える日本十進分類', genre: 'クイズ・入門', tags: ['クイズ','はじめて'],
    pitch: '「猫の本」は何番の棚にある？',
    text: '本のテーマを番号で表す日本十進分類法（NDC）を、司書さんと少しずつ攻略。講座でつかんだコツをクイズで試そう。',
    tip: '数字が苦手でも、最初は大きな10のグループから。気になるテーマを見つけたら、トレーニングでおさらいしよう。', shots: [['guide','司書さんによるNDC講座']], next: ['ndc','karuta2']
  }
]

// ブログ版は既存の紹介URLからのみアクセスできるようにする。
export const legacy = [
  {
    id: 'order', blog: 'order', title: 'The Order of Books', genre: 'タイムアタック', tags: ['パズル'],
    pitch: '乱れた書架に、秩序を取り戻せ。',
    text: '知の守護者の書架は混乱のまっただ中。背表紙の請求記号を読み、本を正しい順番に戻すまでのタイムを競おう。',
    tip: '最初は正確さを優先。ラベルのどの段から比べればいいかが分かってきたら、スピードを上げよう。', next: ['tsume','lily']
  },
  {
    id: 'missorder', blog: 'missorder', title: 'まいご本を救え！', full: 'まいご本を救え！ひよっこ司書の本棚レスキューミッション', genre: 'まちがい探し', tags: ['パズル'],
    pitch: '一冊だけ、帰る場所が違う。',
    text: 'ずらりと並んだ請求記号の中に、順番を間違えた本がある。視線を走らせ、素早く探し当てよう。',
    tip: '本棚レスキューの原点。並べ替えにも挑戦したくなったら、リリーと遊べる続編へ。', next: ['lily','tsume']
  },
  {
    id: '100masu', blog: '100masu', title: '100マスNDC', genre: 'タイムアタック', tags: ['クイズ'],
    pitch: '分類表を、まるごと頭から引き出そう。',
    text: '百の位と十の位が交わるマスに、ぴったりの分類を答えよう。100マスすべてを埋めるまでの時間と正確さが勝負。',
    tip: '最後の判定でタイムが補正される。焦らず確実に埋めて、間違えたところはトレーニングで復習しよう。', next: ['study','karuta2']
  },
  {
    id: 'karuta-classic', blog: 'karuta', title: '日本十進分類カルタ', genre: '早取りカルタ', tags: ['クイズ','対戦'],
    pitch: '耳で聞いて、目で探す。初代カルタ。',
    text: '読み上げられる番号から本のテーマを思い浮かべ、対応する札を取ろう。シンプルな操作で反射神経と記憶力を試せる。',
    tip: '慣れてきたら、遊べるモードや操作方法が増えたスーパー版にも挑戦してみよう。', next: ['karuta2','karuta-heroes']
  },
  {
    id: 'ndc-academy', blog: 'ndc_academy', title: 'NDC Academy', genre: '10問クイズ', tags: ['クイズ'],
    pitch: '1問10秒。10問連続で正解できる？',
    text: '番号からテーマを当てるか、テーマから番号を当てるか。得意な方向を選んで日本十進分類の実力を試そう。',
    tip: '一度クリアしたら、次は逆方向で。同じ組み合わせでも、出題の向きが変わると意外な難問に。', next: ['study','ndc']
  },
  {
    id: 'ndc-training', blog: 'ndc_academy_toremo', title: 'NDC Academy for Training', genre: '反復クイズ', tags: ['クイズ'],
    pitch: '苦手な数字だけ、集中特訓。',
    text: '覚えたい分類に絞って何度でも挑める、NDC Academyの練習版。よく迷う番号を得意分野に変えよう。',
    tip: '好きな分野から始めて範囲を広げよう。覚えたら、時間制限のあるクイズにチャレンジ。', next: ['study','ndc']
  },
  {
    id: 'stewardship-wheel', blog: 'oaweek2025', title: 'Stewardship Wheel', genre: 'ルーレット', tags: ['診断・ほか','はじめて'],
    pitch: '知識は、誰のもの？',
    text: 'ルーレットの行き先を決めるのは、運とみんなの一票。知識の持ち主をめぐる、英語のミニゲーム。',
    tip: 'Spinで回したあとは、Voteで自分の意見を選んでみよう。投票が次のルーレットの確率に影響する。', next: ['library-management-sim','librarian-type']
  }
]

export const featured = ['ndc','biblib','tower','librarian-type']

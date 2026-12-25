// お知らせを追加するときは、この配列の先頭に新しい項目を追加してください。
// date は YYYY-MM-DD、image はサイトルートからの画像パス。変更後は node scripts/build.mjs を実行。
window.NEWS_ITEMS = [
  {
    id: "20261223-five-laws-slot",
    date: "2026-12-23",
    title: "新作『図書館は成長する有機野菜である』を公開しました",
    detail: "「図書館は成長する……パン生地である」！？ 回る言葉をタイミングよく止めて、図書館学の五法則を完成させる全5問のスロットゲームです。全問正解を狙うもよし、気になる言葉で止めてみるもよし。できあがったあなただけの五法則は、Xでシェアできます。",
    url: "https://yawatosho.github.io/five_laws_slot/",
    image: "/assets/covers/five-laws-slot.webp",
    imageAlt: "「有機野菜」で止まったスロットの横で、ニンジンを掲げる探偵さんと驚く司書さん"
  },
  {
    id: "20261220-one-shot-open",
    date: "2026-12-20",
    title: "新作『司書さんなら一発で開けるよね？』を公開しました",
    detail: "「全524ページの本から327ページを開いて！」探偵さんからの挑戦に、あなたならどこに指を置きますか？ 本の厚みを見て、開く位置を決めるだけの目測ゲームです。スマホは縦持ちがおすすめ。ぴったり当てたら、結果をXでシェアできます。",
    url: "https://yawatosho.github.io/one_shot_open/",
    image: "/assets/covers/one-shot-open.webp",
    imageAlt: "青い本を挟んで向かい合う探偵さんと司書さん。全524ページの本から327ページを開いて！"
  },
  {
    id: "20261213-library-management-sim",
    date: "2026-12-13",
    title: "『University Library Maker』に月末予測と司書さんのボイス全32本を追加しました",
    detail: "今月は本を買う？ それとも職員の負担を減らす？ 行動を決める前に、月末の予算と職員の疲労・士気がどう変わるかを確認できるようになりました。月次レポートや季節のあいさつでは、司書さんの声も楽しめます。PCとスマホの両方で、操作性も改善しました。",
    url: "https://yawatosho.github.io/library-management-sim/",
    image: "/assets/covers/library-management-sim.webp",
    imageAlt: "大学図書館で案内する司書さんとUniversity Library Makerのロゴ"
  },
  {
    id: "20261212-street-session",
    date: "2026-12-12",
    title: "トレーラーで見る『NDC STREET SESSION』の世界",
    detail: "音楽に合わせて街を駆ける司書さんと探偵さん。9種類の分類クイズに挑むプレイ映像や、連続正解でスコアが伸びる瞬間をトレーラーでお届けします。",
    url: "https://yawatosho.github.io/ndc_street_session/",
    image: "/assets/covers/ndc.webp",
    imageAlt: "ストリート衣装の司書さんと探偵さん",
    trailer: true
  },
  {
    id: "20261129-tsumehaika",
    date: "2026-11-29",
    title: "本棚のパズル『ツメハイカ』を公開しました",
    detail: "1冊か、隣り合う2冊を抜いて、好きな場所へ。10冊の本を指定の手数で並べ直すパズルです。全360問の問題集に加えて、毎日違う配置を楽しめる「今日の一問」を用意しました。",
    url: "https://yawatosho.github.io/tsumehaika/",
    image: "/assets/covers/tsume.webp",
    imageAlt: "ツメハイカと色とりどりの背表紙"
  },
  {
    id: "20261128-biblib",
    date: "2026-11-28",
    title: "本ならべパズル「BibLib（びぶりぶ）」をスマホ対応しました",
    detail: "本並べパズルゲーム「BibLib（びぶりぶ）」をスマホの縦画面プレイに対応させました。ぜひ遊んでみてください。",
    url: "https://yawatosho.github.io/biblib/",
    image: "/assets/media/phone.webp",
    imageAlt: "びぶりぶスマホ対応"
  },
  {
    id: "20261125-ndccolab",
    date: "2026-11-25",
    title: "「スーパー日本十進分類カルタ」をNDCコラボに認定いただきました",
    detail: "「スーパー日本十進分類カルタ」を、日本図書館協会の日本十進分類法100周年記念事業の「NDCコラボ」に認定いただきました！",
    url: "https://yawatosho.github.io/karuta2/",
    image: "/assets/media/collab.webp",
    imageAlt: "日本十進分類法100周年事業"
  },

  {
    id: "20261122-biblib",
    date: "2026-11-22",
    title: "本ならべパズル「BibLib（びぶりぶ）」をリリースしました",
    detail: "本ならべパズルゲーム「BibLib（びぶりぶ）」をリリースしました！図書館を舞台に、0から9までの数字が書かれた本を順番に並べて消していくパズルゲームです。ゲームには、ストーリー、エンドレス、タイムアタック、対戦の4つのモードを用意しています。ぜひ遊んでみてください。",
    url: "https://yawatosho.github.io/biblib/",
    image: "/assets/covers/biblib.webp",
    imageAlt: "本ならべパズル「BibLib（びぶりぶ）」"
  },
  {
    id: "20261019-Librarian-Type",
    date: "2026-10-19",
    title: "「あなたはどの図書館員タイプ？」に相性チェックとシールボードを作りました",
    detail: "「あなたはどの図書館員タイプ？」に相性チェックとシールボードを作りました。診断結果画面にあなたの図書館員タイプと相性のいい図書館員タイプが表示されます。また、任意のタイプ同士の相性をチェックすることも可能です。また、シールボードでは自分のタイプとその診断結果の納得度をシールで示すことができます。他の人のシールも見ることができます。ぜひ遊んでみてください。",
    url: "https://yawatosho.github.io/librarian-type/",
    image: "/assets/media/pair.webp",
    imageAlt: "「あなたはどの図書館員タイプ？」相性チェックリリース"
  },
  {
    id: "20261010-NDC-karuta",
    date: "2026-10-10",
    title: "「NDC KARUTA HEROES」の演出を大幅に強化しました",
    detail: "「NDC KARUTA HEROES」の演出を大幅に強化しました！ぜひ遊んでみてください！",
    url: "https://yawatosho.github.io/karuta_heroes/",
    image: "./assets/news/ndc_update.webp",
    imageAlt: "「NDC Karuta Heroes」アップデート"
  },
  {
    id: "20260908-NDC-Study",
    date: "2026-09-08",
    title: "「司書さんと覚える日本十進分類」に、NDC講座を追加しました",
    detail: "「司書さんと覚える日本十進分類」に、NDC講座を追加しました！「NDCってなに？」というところから、司書さんと一緒に少しずつ日本十進分類を覚えていけます。クイズの前のおさらいにも、NDCを勉強してみたい方にもぜひ。",
    url: "https://yawatosho.github.io/study/",
    image: "/assets/media/guide.webp",
    imageAlt: "NDC講座リリース"
  },
  {
    id: "20260831-Librarian-Type",
    date: "2026-08-31",
    title: "「あなたはどの図書館員タイプ？」にタイプ一覧ページを追加しました",
    detail: "図書館員のタイプ診断「あなたはどの図書館員タイプ？」に16種類の図書館員タイプの一覧ページを追加しました。タイトル画面または診断結果画面からアクセスできます。「司書さんと探偵さん」バージョンのカードも閲覧できます。ぜひ気になるタイプをのぞいてみてください！",
    url: "https://yawatosho.github.io/librarian-type/",
    image: "./assets/news/call-number_lib.webp",
    imageAlt: "「あなたはどの図書館員タイプ？」タイプ一覧リリース"
  },
  {
    id: "20260830-Librarian-Type",
    date: "2026-08-30",
    title: "「あなたはどの図書館員タイプ？」をリリースしました",
    detail: "図書館員のタイプ診断「あなたはどの図書館員タイプ？」をリリースしました。12の質問に答えると、16種類の「図書館員タイプ」のどれかに分類されます。2〜3分くらいで終わる簡単な診断ゲームですので、よかったら遊んでみてください。",
    url: "https://yawatosho.github.io/librarian-type/",
    image: "/assets/covers/librarian-type.webp",
    imageAlt: "「あなたはどの図書館員タイプ？」ロゴ"
  },
{
    id: "20260827-Karuta-Heroes",
    date: "2026-08-27",
    title: "「NDC Karuta Heroes」のアートワークを追加しました",
    detail: "「NDC Karuta Heroes」のストーリークリア時にランダムで解放されるアートワークを5枚追加しました",
    url: "https://yawatosho.github.io/karuta_heroes/",
    image: "/assets/media/art.webp",
    imageAlt: "「NDC Karuta Heroes」アートワーク"
  },
  {
    id: "20260823-NDC-Karuta",
    date: "2026-08-23",
    title: "「スーパー日本十進分類カルタ」がキーボード操作に対応しました",
    detail: "「スーパー日本十進分類カルタ」がPCでのプレイ時、キーボードで操作できるようになりました。理論上はキーボード操作の方が速いはずですので、ぜひハイスコアに挑戦してください！",
    url: "https://yawatosho.github.io/karuta2/",
    image: "/assets/media/karuta.webp",
    imageAlt: "「スーパー日本十進分類カルタ」キーボード操作"
  },
  {
    id: "20260822-reference-interview",
    date: "2026-08-22",
    title: "「THE REFERENCE INTERVIEW GAME」に後日談とケースEX4,5を追加しました",
    detail: "「THE REFERENCE INTERVIEW GAME｜ほんとの質問」に後日談とケースE4,5を追加しました。後日談は、各ケースを100点にすることでそれぞれ開放され、開放後はいつでも確認できます。ケースEX4,5はいつもとはちょっと違った仕掛けの相談です。",
    url: "https://yawatosho.github.io/reference/",
    image: "/assets/media/after.webp",
    imageAlt: "「THE REFERENCE INTERVIEW GAME」後日談"
  },
  {
    id: "20260816-reference-interview",
    date: "2026-08-16",
    title: "「THE REFERENCE INTERVIEW GAME」にエンディングとケースEX2,3を追加しました",
    detail: "「THE REFERENCE INTERVIEW GAME｜ほんとの質問」にエンディングとケースEX2,3を追加しました。エンディングは、ケースEX以外を全て100点にすることで開放され、開放後はいつでも確認できます。ケースEX2,3は大学図書館の業務に関する相談です。",
    url: "https://yawatosho.github.io/reference/",
    image: "./assets/news/ending-illustration2.webp",
    imageAlt: "「THE REFERENCE INTERVIEW GAME」エンディング"
  },
  {
    id: "20260815-karuta-heroes-artwork",
    date: "2026-08-15",
    title: "「NDC KARUTA HEROES」にアートワーク機能を追加しました",
    detail: "「NDC KARUTA HEROES」の「STORY MODE」クリア時にアートワークを獲得できるコレクション機能を追加しました。アートワークはランダムで1枚解放されます。解放されたアートワークは、ギャラリーからいつでも確認可能です。",
    url: "https://yawatosho.github.io/karuta_heroes/",
    image: "./assets/news/artwork04.webp",
    imageAlt: "NDC KARUTA HEROESのアートワーク"
  }
];

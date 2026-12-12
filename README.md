# YAWATOSHO GAMES

図書館で遊ぶ無料ブラウザゲームのポータル。[やわらか図書館学](https://yawatosho.hateblo.jp/) のゲームプロジェクトです。

[ポータル](https://yawatosho.github.io/) · [ゲーム一覧](https://yawatosho.github.io/#games) · [今日の一問](https://yawatosho.github.io/#daily) · [お知らせ](https://yawatosho.github.io/news.html)

## ローカルでの更新と確認

Node.js で静的 HTML とサイトマップを生成します。依存パッケージはありません。生成済みファイルはそのまま GitHub Pages で配信できます。

```sh
node scripts/build.mjs
node scripts/check.mjs
python3 -m http.server 8842 --bind 127.0.0.1
```

[ローカル版](http://127.0.0.1:8842/) をブラウザで開いてください。サイトルートからの絶対パスを使うため、HTML を直接開くと画像などが表示されません。ゲーム本体の URL はローカルでも既存の公開先です。

- 作品の追加・紹介文・順番は `scripts/games.mjs` で管理。配列の先頭8件が初期表示です。既存の id は URL、お気に入り、計測のため維持します。ゲーム本体と id が異なる場合は path に Pages のディレクトリ名、ブログ版なら blog に記事のパスを指定します。next に関連する別作品の id を2つ登録してください。
- `assets/covers/{id}.webp` は一覧用の 672×378、同名の JPG は共有用の 1200×630 です。追加画像は `assets/media/` に置き、shots に拡張子なしの名前と代替テキストのペアを登録します。
- 特集は featured の並びで調整します。最初の作品は初期表示用です。背景は `assets/feature/{id}.webp` と `{id}-sm.webp`、透過ロゴは `{id}-logo.webp` で用意し、作品別 CSS で位置を確認します。動画を載せる場合は `assets/media/{id}.mp4` と日本語字幕 `{id}.vtt` を用意し、video に長さを記入します。
- お知らせは `news-data.js` に追加します。日付の降順でトップに3件、アーカイブに全件を表示します。url をゲーム本体と一致させるとプレイボタンが付きます。
- 生成元は `scripts/build.mjs`、見た目は `styles.css`、ブラウザ上の操作は `script.js` です。変更後に生成と検査を行い、生成物も一緒に管理します。配信先のゲームとは別リポジトリです。
- ゲーム側からの案内は `RETURN_LINK_SNIPPET.html` を参照。古い /games/ リンクも一覧へ転送します。
- 日替わりは `assets/daily.json` に初期の背番号と手数だけを格納します。日本時間の2027年11月24日分まで収録。ゲーム側の問題追加時に同期してください。
- 文字には Barlow Condensed のサブセットを使っています。ライセンスは `assets/fonts/OFL-BarlowCondensed.txt` にあります。

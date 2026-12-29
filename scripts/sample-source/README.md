# 島の観測所 / Island Observatory

このフォルダを作業用の場所へ展開し、Node.js 24.15.0 以降の 24 系または 26 系で、次のコマンドを実行します。依存パッケージの取得には初回のみ通信が必要な場合があります。

```sh
npm ci
npm run build
```

`dist/index.html` をブラウザで開きます。出力された `dist` フォルダごと渡せば、受け取った人は Node.js やサーバーなしで操作できます。設定を変えるときは `ui.config.yaml` を編集して `npm run build` をもう一度実行します。

- `examples/gallery` に画面、状態、挿絵、地図と読み物があります。`main.ts` が操作画面、`directory/build.mjs` が一覧、`edition/build.mjs` が静的版の入口です。
- `ui-foundation.tgz` はこのサンプルに対応するローカル版です。CLI が `.ui/generated` を生成し、設定との一致とアプリのソースを検査してから Angular がビルドします。生成物は編集しません。
- `coast`、`flow`、`print` が画面と連動します。一覧からダウンロードする設定では、このアプリ専用の検査例外を取り除き、対象を `src` にしています。
- 風速は架空のデータです。申請の変更はページを閉じるか再読み込みすると消えます。観測会の予約は送信しません。

## Run the sample

Use Node.js 24.15.0 or later in the 24.x line, or 26.x. Run the two commands above in this directory. The initial package installation may need a network connection. Open `dist/index.html` or share the entire `dist` folder for offline viewing.

The lockfile installs the bundled local library. Edit `ui.config.yaml` or the app in `examples/gallery` and rerun `npm run build`. The CLI regenerates and checks the foundation before Angular compiles the application. The download omits app-specific source checks. Sample data is fictional, edits last until refresh and the visit form never sends a reservation.

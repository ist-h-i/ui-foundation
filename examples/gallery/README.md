# 島の観測所と申請の編集 / Island Observatory and request editor

[日本語の一覧](http://127.0.0.1:4183/samples.html) · [English directory](http://127.0.0.1:4183/samples-en.html) · [デザイン設定 / YAML](../ui.config.showcase.yaml) · [比較と設計判断 / Design research](../../docs/verification/observatory-design.ja.md)

6つの操作画面と手帖の静的版を3つのデザインで試せます。各言語で21通りです。リポジトリのルートで次のコマンドを実行します。

```sh
npm ci
npm start
```

ビルド後は `dist/samples/index.html` を直接開くこともできます。渡す場合は `dist/samples` フォルダ全体をコピーします。設定画面を開くと再生を一時停止します。同じ操作画面でデザインを切り替えると、入力、時刻、選択中の地点を保ちます。別ページへの移動と再読み込みでは下書きが消えます。データは架空で、保存や予約の外部送信はありません。

Run the commands above in the source checkout. Open the directory or open `dist/samples/samples-en.html` offline. Share the whole `dist/samples` folder. Changing the design in **Profile** keeps the current selection, time and edits in this app. Opening settings pauses playback. Leaving or reloading the page clears drafts. All data is fictional and stays in the browser.

| デザイン / Design | 用途と表現 / Direction | 設計意図 / Context | 設定値 / Tokens |
| --- | --- | --- | --- |
| A　光と余白 / Daylight | 写真と白い面の間で主要数値を読む。青で現在位置を示す。 / Daylight photography, large readings and blue selection. | [coast](../ui/context/profiles/coast.yaml) | [coast](../ui/tokens/profiles/coast.yaml) |
| B　風の軌跡 / Slipstream | 暗い背景に軌道と変化量を描き、選択と確定を黄緑で示す。 / Violet traces and a lime focus on the active decision. | [flow](../ui/context/profiles/flow.yaml) | [flow](../ui/tokens/profiles/flow.yaml) |
| C　版画と活字 / Woodcut | 版画、活字、罫線と朱の印で読む順序を伝える。 / Illustrations, serif headings, rules and vermilion marks. | [print](../ui/context/profiles/print.yaml) | [print](../ui/tokens/profiles/print.yaml) |

## [毎時の風速 / Hourly wind](http://127.0.0.1:4183/gallery.html?scene=signal&profile=coast)

東の岬の8時から19時までを同じ尺度で比較します。PCでは時刻ごとのボタン、狭い表示ではグラフ上のスライダーで選びます。14時は9.2 m/sです。別地点には14時の値だけを表示します。

Select a reading from 08:00 to 19:00 at East cape. The plot switches from buttons to a slider in a narrow pane. Other stations only have a 14:00 reading.

![東の岬と毎時の風速 / East cape and hourly wind](signal.png)

## [申請の編集 / Edit a request](http://127.0.0.1:4183/gallery.html?scene=edit&profile=flow)

申請の区分や補足を変更し、保存前後の値を比べます。別の下書きに切り替えてから戻り、未保存の内容を確認できます。小さな画面では一覧と編集を行き来します。

Change a category or note, inspect the difference, switch drafts and return to the unfinished edit. Narrow screens separate the list from the editor.

![申請一覧、編集中の下書きと変更内容 / Request list, draft and changes](edit.png)

## [衛星の軌道 / Satellite animation](http://127.0.0.1:4183/gallery.html?scene=orbit&profile=flow)

「再生」で12分間の通過を12秒に縮めた模式図が動きます。一時停止後も時刻を指定できます。21時06分の最高仰角は62°です。動きを減らす設定では手動で移動できます。

Play or pause a simulated 12-minute pass in 12 seconds. Seek to 21:06 for the maximum elevation of 62°. Manual seeking works with reduced motion.

![時刻と仰角が連動する衛星の軌道 / Satellite pass with time and elevation](orbit.png)

## [静的版　島の手帖・夏号 / Static summer edition](http://127.0.0.1:4183/journal-print-ja.html)

全三話を一続きのHTMLで読みます。目次から各章へ移動し、JavaScriptを切ったまま配色と言語を切り替えられます。印刷はブラウザーの印刷機能を使います。

Read all three chapters in one HTML document. Use the contents, change design or language and print from the browser with JavaScript disabled. [English edition](http://127.0.0.1:4183/journal-print-en.html)

![印刷できる手帖の目次と朝の章 / Contents and first chapter of the printable journal](static.png)

## [観測地点 / Station readings](http://127.0.0.1:4183/gallery.html?scene=dense&profile=print)

地図と表から同じ5地点を選べます。並べ替えても地点番号と選択を維持します。

Select from the map or table. Sorting keeps the same station numbers and selection.

![地図と観測値の比較 / Station map and readings](dense.png)

## [夜の観測会 / Star party](http://127.0.0.1:4183/gallery.html?scene=guided&profile=coast)

集合場所と開始時刻を確かめ、日付と人数を選びます。「選び直す」で選択中の日付に戻ります。

Check the meeting point and start time, then choose a date and group size. Going back restores focus to the selected date.

![観測会の日付と人数 / Date and group size for the visit](guided.png)

## [島の手帖 / Interactive journal](http://127.0.0.1:4183/gallery.html?scene=journal&profile=print)

目次で朝・昼・夕を選ぶと、見出し、本文、挿絵、代替テキストが連動します。静的版と同じ[原稿](edition/chapters.ts)を使います。

Choose a time of day to change the heading, story, illustration and alt text. Both editions share the same entries.

![灯台のある岬 / Journal entry with a lighthouse](journal.png)

## 画面ごと使う / Rebuild the full app

`npm run samples:starter` で作業用フォルダを新規に書き出します。出力先にはこのソース版のCLIを収めたローカルパッケージ、依存関係のロック、設定、Angularの画面、図版、静的版のビルド処理があります。別の場所へコピーし、そこで `npm ci` と `npm run build` を実行します。`dist/index.html` を開きます。

Run `npm run samples:starter` from the library checkout. It exports a fresh folder with a local package, dependency lock, settings, Angular sources, artwork and static publishing code. Copy it to your workspace and run `npm ci` and `npm run build` there. Open `dist/samples-en.html`.

## 設定を使う / Reuse the design settings

[分割した設定](../ui.config.gallery.yaml)から `npm run config:examples` で[単一ファイル](../ui.config.showcase.yaml)を作成します。設定例の値は作例と共通です。ダウンロード用のファイルでは検査先を `src` とし、この作例に限った検査例外を外します。通常の `init` は `guided` と `dense` を生成します。既存の設定に取り込む場合は[利用ガイド](../../docs/ui-library-consumer-guide.ja.md#3つのデザインを使う)を参照してください。

The download uses the same values as the split gallery configuration. It scans `src` and omits this app's exceptions. The standard CLI starter still generates `guided` and `dense`. See the [consumer guide](../../docs/ui-library-consumer-guide.en.md#use-the-three-designs).

[画面構成](../../templates/angular/composition.css)と[グラフ](../../templates/angular/reading-plot.ts)は生成対象です。[状態と再生](main.ts)、[申請](applications/editor.ts)、[地図](weather/weather.html)、画像生成ツールで制作した島の[挿絵と素材](art/)は作例側にあります。

The generator supplies the layout rules and reading plot. The sample owns the state, editorial content, art and map. [Interaction checks](../../tests/ui/gallery-experience.spec.ts) · [Offline checks](../../tests/ui/gallery-directory.spec.ts) · [Static edition checks](../../tests/ui/gallery-static.spec.ts)

# 島の観測所 / Island Observatory

UI Foundation の Angular 部品と分割設定を使った、架空の観測所のデモです。リポジトリ直下で以下を実行します。

```sh
npm ci
npm start
```

[日本語で開く](http://127.0.0.1:4183/gallery.html) · [Open in English](http://127.0.0.1:4183/gallery.html?lang=en)

上部のメニューで画面と推奨プロファイルを一緒に切り替えます。右上の「表示設定」を開くと、同じ画面で5つのプロファイルを比較できます。Escで閉じます。入力内容と選択は再読み込みまで保持します。実際の予約は送信しません。

Run the commands above from the source checkout. Choose a scene to load its suggested design. Use **Profile** to restyle that scene with any of the five profiles. This demo uses fictional data and keeps changes in memory. Refreshing the page resets the session.

[分割設定 / Configuration](../ui.config.gallery.yaml) · [画面構成 / Templates](gallery.html) · [状態と再生 / Interaction](main.ts) · [操作試験 / Browser tests](../../tests/ui/profile-gallery.spec.ts) · [設計判断と出典 / Sources (Japanese)](../../docs/verification/observatory-design.ja.md)

## [衛星の軌道 / Satellite](http://127.0.0.1:4183/gallery.html?scene=orbit)

横軸は時刻、縦軸は仰角です。12分間の通過を12秒に縮めた模式図で、21時06分に最高点の62°に達します。動き低減時もスライダーで時刻を指定できます。

Play a simulated 12-minute pass in 12 seconds. The marker, path and readout share one clock. Seek to 21:06 to see the maximum elevation of 62°. Manual seeking also works with reduced motion.

[設計意図 / Context](../ui/context/profiles/orbit.yaml) · [設定値 / Tokens](../ui/tokens/profiles/orbit.yaml)

![夜空の衛星の軌道 / Satellite path](orbit.png)

## [島の手帖 / Journal](http://127.0.0.1:4183/gallery.html?scene=journal)

目次で朝・昼・夕を選ぶと文章と挿絵が変わります。Choose dawn, noon or dusk to change the text, print and image description.

[設計意図 / Context](../ui/context/profiles/journal.yaml) · [設定値 / Tokens](../ui/tokens/profiles/journal.yaml)

![灯台のある岬 / Field journal](journal.png)

## [毎時の風速 / Hourly wind](http://127.0.0.1:4183/gallery.html?scene=signal)

8時から19時までの値を同じ目盛りで比較できます。狭い画面では下のスライダーで時刻を選びます。Compare twelve hourly readings on one scale. Select a bar or use the time slider on narrow screens.

[設計意図 / Context](../ui/context/profiles/signal.yaml) · [設定値 / Tokens](../ui/tokens/profiles/signal.yaml)

![時間別風速 / Wind speed by hour](signal.png)

## [夜の観測会 / Observatory night](http://127.0.0.1:4183/gallery.html?scene=guided)

集合場所と開始時刻を確かめて、日付と人数を選びます。「選び直す」で選択中の日付に戻ります。Check the meeting point and start time, then choose a date and group size. Editing returns focus to the selected date.

[設計意図 / Context](../ui/context/profiles/guided.yaml) · [設定値 / Tokens](../ui/tokens/profiles/guided.yaml)

![観測会の確認 / Observatory visit](guided.png)

## [観測地点 / Observation stations](http://127.0.0.1:4183/gallery.html?scene=dense)

表と略図のどちらからでも地点を選べます。風速順に並べ替えても選択を保持します。東の岬だけは14時前後の記録も確認できます。Select a station on the map or in the table. Sorting keeps that selection. Only East cape has observations beyond the 14:00 snapshot.

[設計意図 / Context](../ui/context/profiles/dense.yaml) · [設定値 / Tokens](../ui/tokens/profiles/dense.yaml)

![観測値の一覧 / Station readings](dense.png)

## アプリへの取り込み / Reuse

挿絵はこの架空の島のために画像生成ツールで作成したものです。地図と軌道はSVGとHTMLです。プロファイルや部品を導入しても、これらの素材はアプリに組み込まれません。

The illustrations were generated for this fictional island. The map and trajectory use SVG and HTML. These assets stay in the gallery when you reuse a profile or component.

新規アプリでは `guided` と `dense` が生成されます。追加するプロファイルの設計意図と設定値を対応する `ui/` 配下にコピーし、設定の入口の `sources.profiles` に2つの参照を追加します。

既存アプリでは[プリミティブ](../ui/tokens/primitives.yaml)と[共通の役割](../ui/tokens/semantic.yaml)を照合し、既存値を保って不足分を補います。追加先の全プロファイルで各役割を解決できるようにします。例えば、旧版の設定に `orbit` や `journal` を加えるときは、未定義なら共通の設定に `color.divider: disabled-wash` を追加します。生成前に `ui-foundation sync --dry-run` で確認します。

New apps start with `guided` and `dense`. Copy the two YAML files for each additional profile under the corresponding `ui/` folders and add their paths under `sources.profiles` in your root configuration.

For existing apps, check both the [primitives](../ui/tokens/primitives.yaml) and the [base semantic mapping](../ui/tokens/semantic.yaml). Add missing definitions without overwriting existing values. Every profile must resolve every role. For example, when adding `orbit` or `journal` to an older starter, add `color.divider: disabled-wash` to the base mapping if the role is missing. Preview with `ui-foundation sync --dry-run`. The app owns the scenes, state and animation.

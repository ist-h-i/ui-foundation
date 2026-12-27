# 島の観測所 / Island Observatory

UI Foundation の Angular 部品と分割設定を使った、架空の観測所のデモです。リポジトリ直下で以下を実行します。

```sh
npm ci
npm start
```

[日本語で開く](http://127.0.0.1:4183/gallery.html) · [Open in English](http://127.0.0.1:4183/gallery.html?lang=en)

上部のメニューは画面と推奨プロファイルを一緒に切り替えます。「表示設定」では画面を保ったまま、すべてのプロファイルを比較できます。入力した内容はタブを開いている間だけ保持します。予約の送信や外部通信は行いません。

Run the commands above from the source checkout. Choose a scene to load its suggested design. Use **Profile** to restyle that scene with any of the five profiles. This demo uses fictional data and keeps changes in memory. Refreshing the page resets the session.

[分割設定 / Configuration](../ui.config.gallery.yaml) · [画面構成 / Templates](gallery.html) · [状態と再生 / Interaction](main.ts) · [操作試験 / Browser tests](../../tests/ui/profile-gallery.spec.ts)

## 01　動く図解 / Motion

再生と一時停止を切り替え、スライダーで時刻を指定します。OSの「視差効果を減らす」設定でも手動で位置を確認できます。図と数値は同じ再生位置を参照します。

Play, pause and seek with the slider. Reduced motion keeps manual seeking available. The diagram and readout share one playback clock.

[設計意図 / Context](../ui/context/profiles/orbit.yaml) · [設定値 / Tokens](../ui/tokens/profiles/orbit.yaml)

![夜空の衛星の軌道 / Satellite path](orbit.png)

## 02　島の手帖 / Editorial

朝・昼・夕の章を選んで本文と灯台の挿絵を切り替えます。Choose a chapter to change the story and the sun’s position.

[設計意図 / Context](../ui/context/profiles/journal.yaml) · [設定値 / Tokens](../ui/tokens/profiles/journal.yaml)

![灯台のある岬 / Field journal](journal.png)

## 03　データ分析 / Analytics

風速の棒を選ぶと時刻と測定値が読めます。Choose a bar to read the observation time and wind speed.

[設計意図 / Context](../ui/context/profiles/signal.yaml) · [設定値 / Tokens](../ui/tokens/profiles/signal.yaml)

![時間別風速 / Wind speed by hour](signal.png)

## 04　段階入力 / Guided form

日付と人数を選び、確認画面から戻って変更できます。Choose a date and group size, review and edit the details.

[設計意図 / Context](../ui/context/profiles/guided.yaml) · [設定値 / Tokens](../ui/tokens/profiles/guided.yaml)

![観測会の確認 / Observatory visit](guided.png)

## 05　業務一覧 / Dense table

風速順に並べ替えても選択した観測地点が保持されます。Select a station and sort by wind speed without losing the selection.

[設計意図 / Context](../ui/context/profiles/dense.yaml) · [設定値 / Tokens](../ui/tokens/profiles/dense.yaml)

![観測値の一覧 / Station readings](dense.png)

## アプリへの取り込み / Reuse

新規アプリでは `guided` と `dense` が生成されます。追加例を使うには、採用するプロファイルの設計意図と設定値だけを対応する `ui/` 配下にコピーし、設定の入口の `sources.profiles` に2つの参照を追加します。既存アプリでは参照する[プリミティブ](../ui/tokens/primitives.yaml)も照合し、既存値を置き換えずに不足分を追加してください。生成前に `ui-foundation sync --dry-run` で確認します。

New apps start with `guided` and `dense`. To reuse another profile, copy its two YAML files under the corresponding `ui/` folders and add their paths under `sources.profiles` in your root configuration. Check the [primitive definitions](../ui/tokens/primitives.yaml) and add missing references without overwriting your palette. Preview with `ui-foundation sync --dry-run`. Profile settings affect presentation. The app owns the scenes, state and animation.

# 島の観測所で採った設計と、14リポジトリの取り込み状況

[作例と起動方法](../../examples/gallery/README.md) · [共通設計基準](../design.md#全ページと部品に共通する設計基準) · [操作試験](../../tests/ui/profile-gallery.spec.ts)

## 採用した目標画面と生成側の責務

風速と申請編集を3デザイン、スマートフォン幅390 CSS pxとPC幅1360 CSS pxで比べた12画面が今回の基準。元の画像案は変更していない。Webの操作領域にブラウザー外の時刻、電池、ホームバーを描き足さず、操作とデータを実装する。画像は写真や挿絵の素材としてだけ使い、見出し、数値、時刻、表、フォーカス、状態表示は実際に変化する。

| 見比べた画面 | 採った判断 | 実装上の確認先 |
| --- | --- | --- |
| [Flighty](https://flighty.com/) | 写真と操作領域の境界を決め、灯台と時刻を隠さない。グラフは一定の背景に載せる。 | [風速のレイアウト](../../examples/gallery/weather/weather.css) |
| [Tide Guide](https://tideguide.com/) | 数値、単位、選択時刻をひとまとまりにし、同じ時刻を図で追えるようにする。 | [測定値と図](../../templates/angular/reading-plot.ts)と[目盛りの実座標](../../tests/ui/gallery-experience.spec.ts) |
| [Moonlitt の掲載画面](https://www.apple.com/newsroom/2026/06/apple-reveals-winners-of-the-2026-apple-design-awards/) | AとCでは空の面積と図版の切り取り位置を画面幅に合わせる。文字を灯台や鳥に重ねない。 | [図版と測定値](../../examples/gallery/weather/weather.html) |
| [Apple ヘルスケア](https://support.apple.com/ja-jp/104997) | 申請名、区分、補足を関係のある項目としてまとめ、保存操作を区別する。 | [入力と変更点](../../examples/gallery/applications/editor.html) |
| [Adobe Premiere](https://helpx.adobe.com/uk/premiere/mobile/get-started/workspace-overview.html) | Bでは作業面と周辺操作に明度差をつけ、強い色を選択と確定に絞る。 | [表示設定B](../../examples/ui/tokens/profiles/flow.yaml) |
| [Mercury Insights](https://mercury.com/insights) | PCでは時間変化を左、同じ時刻の地点差を右に置く。スマートフォンでは別の画面に移動しても地点を保つ。 | [地点と時刻の状態](../../examples/gallery/weather/weather.ts)と[一覧の移動](../../examples/gallery/main.ts) |

各社の画面を見て構成を決めた。各社の素材は配布例に含めていない。実際の利用者の好みや、比較した製品と同等の操作性を証明する試験は行っていない。

- **生成側**では、値の書体、図の系列、選択、罫線、補助欄、余白などを[用途ごとの役割](../../src/roles.ts)で解決する。[構成用CSS](../../templates/angular/composition.css)は、同じナビの位置、複数欄、入力群、数値の大きさを利用可能な幅に合わせる。`ReadingPlot` は等間隔のデータだけを受け取り、不足した地点の推移を作らない。
- **サンプル側**では、[設定](../../examples/ui.config.gallery.yaml)、図版、5地点、申請データ、保存条件と原稿を所有する。[一覧](../../examples/gallery/directory/build.mjs)は6画面と[静的版](../../examples/gallery/edition/build.mjs)を各3デザインに展開する。衛星の再生も手帖の静的版も各デザインで使える。`print` は見た目の名前で、印刷機能の有無とは独立している。
- **別アプリでの再現**には [スターターの書き出し](../../scripts/export-sample-source.mjs)を使う。ローカルのパッケージと設定から作り直し、専用のフォルダで実行できる。単一YAMLのダウンロードでは作例固有の検査例外を外す。

## 初期の5画面で不足していたこと

基準は `feat/hig-ui-consistency` の `6bd33e704c2332b75844d6ee53b99ddddaa4382e`。5画面には表示設定、入力保持、並べ替え、再生時計が既にあった。一方、訪問者には「段階入力」から目的を推測する必要があり、予約時刻は確認後にしか読めなかった。風速は狭幅で3段に分かれ、衛星の図の視線と数値には食い違いがあった。**同じ部品を配置しても、判断に必要な情報の順番、図の意味、読ませたい部分の強弱は画面側で決める必要がある。**

## 14件をどう数えたか

第1段階の **5件は比較用の試作で実行、9件は公開ソース・入口・設計等の調査**。過去の実行結果は再測定していない。14件を一律に製品へ導入したという根拠はない。[製品の依存宣言](../../package.json)と[研究用の依存宣言](../../research/integration/package.json)、[公開部品2件の固定取得処理](../../research/integration/affect.mjs)を別々に照合した。[直接利用時の検査](../../src/check/scanner.ts)が名前を認識するだけでは採用に数えない。

[ADR 0012](../adr/0012-playback.md)が参照する第1段階の資料は別ブランチにあり、基準コミットの祖先には含まれない。ローカルにその履歴があれば次で当時の区分と参照元を追える。

```sh
git show 2a3c554601c4d5839e759752ff04da3cdfeed671:research/dynamic-ui/capabilities.ja.md
git ls-tree -r --name-only 2a3c554601c4d5839e759752ff04da3cdfeed671 research/dynamic-ui/references
```

表の上流リンクは比較に使った版を識別する。実装欄は現在のコードから確認できる対応関係を示す。同じ考え方を独自に実装した場合を含み、コードの移植や外部機能との同等性は意味しない。

| ID・上流の固定版 | 当時の扱いと調べた点 | 現在の実装・判断 | 作例に反映する範囲 |
| --- | --- | --- | --- |
| R01 [Motion 15.0.2](https://github.com/motiondivision/motion/blob/559d53523890635f3e71639df924e24556589479/packages/motion-dom/src/animation/generators/inertia.ts#L37-L82) | 実装比較。速度と境界による慣性・ばね | [任意モーション](../adr/0009-optional-motion.md)は[時間固定・初速ゼロ](../../templates/angular/motion-model.ts)。反転時に表示位置を引き継ぐ | 選択値や衛星を目標より先に動かす反発を入れない |
| R02 [Anime.js 5.0.1](https://github.com/juliangarnier/anime/blob/bfe397900d3a6309f39c82213e82b86d54a9b0bb/src/timer/timer.js#L468-L476) | 実装比較。時刻の再指定と通知抑止 | [数値再生の比較](../../research/playback-comparison/README.md)を経て[時刻の所有者](../../templates/angular/playback.ts)を一つにした | 衛星・軌跡・読み上げ値を同じ進捗から算出 |
| R03 [Ola 1.2.2](https://github.com/franciscop/ola/blob/b269059c570405421acfcc55c84b3347cbeb0674/ola.js#L25-L85) | 調査。再指定時の位置と速度の継承 | [途中反転](../../templates/angular/motion.ts)と[試験](../../tests/ui/motion.spec.ts)では位置の連続性を扱う。速度継承は導入していない | 手動の時刻変更を即時反映し、直前の速度で移動を続けない |
| R04 [Shifty 3.0.9](https://github.com/jeremyckahn/shifty/blob/35d8bc5fb831f6447e6728e28b07db33ed34c99b/src/tweenable.ts#L793-L872) | 調査。停止と取消しの終了理由 | [モーション実行処理](../../templates/angular/motion-runtime.ts)は終了理由を分けて後片付けする | 画面変更時は再生を止め、到達や破棄を送信の契機にしない |
| R05 [CreateJS TweenJS 1.0.2](https://github.com/CreateJS/TweenJS/blob/65799233212c916a620307dd4326d35867d7cfea/src/tweenjs/AbstractTween.js#L308-L352) | 調査。跳躍とアクション抑止の違い。過去のnpm入口解決は失敗 | [読取専用の再生契約](../adr/0012-playback.md)と[副作用の試験](../../tests/ui/playback.spec.ts)。別製品の tween.js と区別 | 時刻を前後しても予約状態や外部処理を進めない |
| R06 [Konva 10.14.0](https://github.com/konvajs/konva/blob/b836e3c6a0cdda3995e67a6f8a3acf62213e270b/src/shapes/Transformer.ts#L1434-L1489) | 実装比較。選択・変形ハンドル・命中判定 | [描画比較](../../scripts/verification/drawing-comparison.mjs)と[標準の座標変換](../../templates/angular/drawing-surface-gesture.ts)を区別。後者は独自処理 | 比較表の地点と図を対応させる。編集機能は不要 |
| R07 [Two.js 0.8.26](https://github.com/jonobr1/two.js/blob/cee84c4aa7d20eceb2f0c75d6f342f2ff3002910/src/renderers/svg.js#L327-L365) | 調査。モデルと描画先の分離 | [描画面](../../templates/angular/drawing-surface.ts)でSVGと任意のCanvasに同じ内容を渡す。[再生試験](../../tests/ui/playback-drawing.spec.ts)あり | 並べ替え後も位置は地点データ、強調は同じ選択状態から導く |
| R08 [Lume 0.3.0-alpha.46](https://github.com/lume/lume/blob/96826eaeea8dd7692430bd76d2cf45fa25a31bcd/src/core/Motor.ts#L114-L191) | 調査。タスク消滅時に更新停止 | [再生制御](../../templates/angular/playback.ts)が非表示や動き低減を扱う。3D描画は対象外 | 表や静止画に常駐時計を作らず、衛星は明示再生に限定 |
| R09 [affectUI 2ade127c](https://github.com/flohoeller/affectui/blob/2ade127c5eaf36fa367a3e9353037c1b9f2a736c/components/decision-inbox.tsx) | 実装比較。[処理詳細](https://github.com/flohoeller/affectui/blob/2ade127c5eaf36fa367a3e9353037c1b9f2a736c/components/tool-call-card.tsx)と判断を集約 | [ADR 0010](../adr/0010-interaction-and-execution.md)に参照を明記。[実行結果](../../templates/angular/execution-model.ts)は結果不明も区別。公開TSXを製品に含めない | 予約は選択・確認・修正まで。追加で[選択とタブの区別](https://github.com/flohoeller/affectui/blob/6c9f337169745e9b6cdc04b13d60ac1ca86f7076/components/segmented-control.tsx#L232-L244)を照合し、日付はネイティブのラジオを使う |
| R10 [Motion Canvas Core 3.17.2](https://github.com/motion-canvas/motion-canvas/blob/e735a995aa738ca682feb4204a39ee7db7b5d279/packages/core/src/tweening/tween.ts#L6-L29) | 実装比較。並行進行と終端補正 | [試作用エンジン](../../research/integration/engine.js)と[再生比較](../../research/playback-comparison/run.mjs)に限定 | 事前フレームの最近点を使わず、指定した時刻で直接評価 |
| R11 [Manim Community 0.22.1](https://github.com/ManimCommunity/manim/blob/16ea443e2a5f1d79db0a721161411ce916d6e733/manim/animation/composition.py#L133-L195) | 調査。開始・終了の事前計算、逆方向の評価 | [区間の探索](../../templates/angular/playback-model.ts)と[境界の試験](../../tests/model/playback.test.ts)。Python実行環境は追加しない | 端点、最高点、途中への巻き戻しで表示を照合 |
| R12 [Lottie Web 5.13.0](https://github.com/airbnb/lottie-web/blob/bede03d25d232826e0c9dca1733d542d8a7754fb/player/js/animation/AnimationItem.js#L454-L535) | 調査。時刻指定とフレーム指定の違い | [絶対時刻からの復元](../../templates/angular/playback-model.ts)を採用。専用形式や式の評価は持ち込まない | 12秒の再生を12分の観測時刻へ変換し、数値と図を同期 |
| R13 [gifenc 1.0.3](https://github.com/mattdesl/gifenc/blob/15e2c3e65ed03c977b42fec48de59b05ee9b9f54/src/index.js#L50-L119) | 調査。パレットと時間の量子化、書き出し | 書き出しは保留。製品の依存・再生制御で利用していない | 時刻指定可能な図を維持。画像は静止画で、GIFへの変換は不要 |
| R14 [Remotion Skills 4.0.550](https://github.com/remotion-dev/skills/blob/5aa7ec5dea3e3f8dcb97345393b05a4f43648e1a/skills/remotion-interactivity/timeline-structure.md#L1-L30) | 調査。場面とトラックの分割、必要な案内だけをたどる構成 | [統合判断](../adr/0013-dynamic-ui-integration.md)と[用途別の案内](../../skills/ui-development/SKILL.md)に対応。スキル本文は再配布しない | 画面ごとの判断を、共通部品と利用側の責務に分けて案内 |

[以前の時刻評価](../../research/playback-comparison/README.md)では、4秒の例を12,022回指定し、全方式で同じ時刻の初回との差は0だった。一方、60 fpsの事前計算では4,001時点のうち折れ線22点、離散値10点で参照値との差が1単位を超えた。これはその保存・補間方法での誤差で、描画速度やエンジン全般の優劣を示さない。

## 6体系から、どの基準を優先したか

[配置・文字・グリッド・余白の比較表](../design.md#6つの設計体系から採用した考え方)を前提にした。各社の寸法を足し合わせず、余白は全画面で [8・12・16・24・32 の同じ尺度](../../tests/config/design-scale.test.ts)を使う。主操作の最小寸法は44 CSS px。軸の座標、画像内の焦点、文字サイズ、罫線の幅は余白と区別する。

| 優先する判断 | この作例での使い方 |
| --- | --- |
| [Apple HIG のレイアウト](https://developer.apple.com/design/human-interface-guidelines/layout)・[アクセシビリティ](https://developer.apple.com/design/human-interface-guidelines/accessibility) | 重要な情報と操作の順番を最初に決める。画面を変えてもナビは同じ位置に保ち、設定は必要な時だけ開く。拡大時も選択、確認、修正を可能にする |
| [Material 3 のレイアウト](https://m3.material.io/foundations/layout/grids-spacing/grids)・[利用できる幅](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes) | 端末名で分けず、12本の棒を個別に操作できる内幅で操作方法を切り替える。時刻の並びと選択は保つ |
| [Fluent 2 の近接と階層](https://fluent2.microsoft.design/layout) | 日時と集合場所は一組に、参加日・人数・確認はそれぞれ独立したまとまりにする |
| [Carbon の文字体系](https://carbondesignsystem.com/elements/typography/overview/) | 読ませる手帖と、速く比較する表で、見出しの大きさと本文幅を使い分ける。数値は等幅の数字を使う |
| [Atlassian のグリッド](https://atlassian.design/foundations/grid/) | ページの揃え位置と部品の内側の余白を分ける。外枠は共通、表と地図は各領域で補助表示の可否を決める |
| [Ant Design の配置](https://ant.design/docs/spec/layout/)・[グリッド](https://ant.design/components/grid/) | 地点名を左、値を右に揃える。拡大時は地点名を上段に移し、単位と数値を残す |

## 7プロダクトで比べたもの

同じ題材や操作の画面に絞って比較した。製品名や撮影元の画像は作例に含めていない。Luma は終了したイベント、Cal.com、Linear、Apple 天気は公式記事やガイドの掲載画像を参照した。現在の決済、予約、ログイン後の操作や利用者の成績は比較対象外。

| 参照した画面 | 改善前の負担 | 今回の変更と確かめ方 |
| --- | --- | --- |
| [Luma の観望会](https://luma.com/1ba8qq1k) | いつ、どこへ行くかを確認まで判断しづらい | 「夜の観測会」の挿絵、19時開始、観測ドーム前集合を参加日より先に示す。送信しないことも操作の近くで明示 |
| [Cal.com の予約画面](https://cal.com/blog/parent-teacher-conferences) | 3日を比較するために選択欄を開く必要がある | 3日を常時見せる。人数は選択欄に残す。選び直すと選んだ日へ戻る |
| [Plausible の推移と流入元一覧](https://plausible.io/plausible.io) | 折り返した棒の隣接時刻と一覧の値を比べづらい | 共通のゼロと12時点の連続した横軸を保つ。狭幅では各棒の真下でスライダーを動かせる。地点表は数値の横に補助の棒を置く |
| [Linear の一覧](https://linear.app/docs/conceptual-model)・[改訂の考え方](https://linear.app/now/behind-the-latest-design-refresh) | 設定や説明が先に目を引き、作業対象が埋もれる | 目的を示すナビと折りたたみ式の設定を分ける。選択行には下線と左端の印を添え、ソート後も同じ地点に追従 |
| [Apple 天気のMac用ガイド](https://support.apple.com/ja-jp/guide/weather-mac/welcome/mac) | 地点と観測値の対応を別の場所で読み直す | 表と略図の選択を連動させる。東の岬は14時の値が毎時の記録と一致する。他4地点は単一時点しか持たないことを示す |
| [BRUTUS.jp の神津島特集](https://brutus.jp/post-99424/) | 章を変えても図版の役割が弱い | 朝・昼・夕で別の情景を描く。目次・見出し・本文・代替テキストを同じ選択から切り替え、狭幅での切り抜きを確認 |
| [Stellarium Web の星図](https://stellarium.com/sky/?lat=34.2&lng=139.13&elev=25) | 図の真上と、最高仰角62°の数値が一致しない | 横軸を時刻、縦軸を仰角にした説明図を採用。21時06分の最高点と両端、途中への巻き戻しを確認。実際の衛星軌道の予報には使えない |

## 第1段階で最初の表示から分かるようにしたこと

小さな画面では下部の注記や選択欄がまだ見えない場合がある。観測値を本物と取り違えないよう、一覧と時間別の両方で、見出しのそばに「架空データ」と記す。観測会は候補日を先に示し、確認中は選んだ日だけを示す。手帖では本文を読む前に現在の時間帯と全三話のうちの一話だと分かるようにする。文字を拡大したときも[最初の表示と章の切り替え](../../tests/ui/profile-gallery.spec.ts)を確認する。

## 第1段階でどこへ取り込んだか

- **共通にしたもの**　[ラジオ選択肢の表示](../../templates/angular/styles.css)は短い選択肢の比較を助ける任意のクラス。ネイティブ入力と標準のラベルを維持する。[画面設計手順](../../skills/ui-development/references/screen-design.md)に、先に見せる判断材料、比較軸、戻り先、欠測、動き低減の確認を追加した。
- **設定例に置いたもの**　[用途別の役割](../../examples/ui/tokens/semantic.yaml)で共通外周、ナビ、主題、区切り線を指定する。既存アプリへの必須設定は増やさず、プロファイル固有の色や密度を保つ。
- **作例が持つもの**　[観測データと選択](../../examples/gallery/main.ts)、[図と操作](../../examples/gallery/gallery.html)、[構図](../../examples/gallery/gallery.css)、[挿絵](../../examples/gallery/art/)はアプリの責務。Primitives の寸法を画面で直に使わず、図の座標や画像の焦点などの例外は[理由と範囲](../../examples/ui/checks/exceptions.yaml)を限定した。
- **検証の範囲**　[操作の試験](../../tests/ui/profile-gallery.spec.ts)と[拡大の試験](../../tests/ui/design-consistency.spec.ts)を参照。静的検査の一致、ブラウザでの操作、目視した構成、実ユーザーの評価は別々に扱う。自動検査で読みやすさや好みの優劣まで保証することはできない。

## 共通部品で見直した点

[カタログの外周](../../tests/fixture-app/catalog.css)も幅46rem以下で `space.frame-narrow` を使う。一般の部品ページと、統合例の見出し・本文が対象。入力作業に合わせて余白を詰めるアプリ、描画・再生の編集画面、実行時の計測専用画面では、それぞれが決めた幅を保つ。

[時間軸](../../templates/angular/chart-options.ts)は、日付と時刻を一緒に置くと表示枠に収まらない場合に、同じ軸の時刻をそろえて改行する。明示した範囲または表示中の系列の両端を優先し、表示が重複しないときだけ中点も候補にする。目盛りは時間の尺度で、観測があったことを意味しない。[併設の表](../../templates/angular/chart.ts)には全件の値を残す。指定タイムゾーンでの日時とミリ秒の原値を照合できる。タイムゾーンの指定に不備があっても、原値は百分率などに変換せず残す。[文字拡大とタイムゾーンの試験](../../tests/ui/foundation.spec.ts)と[系列の種類を変える試験](../../tests/ui/specialist-chart-explorer.spec.ts)で確かめる。

小型のグラフで目盛りを隠しても、軸の種類・範囲・観測点の座標を保つ。例えば10時、10時1分、14時の3点を同じ間隔で描くと、最初の1分間の変化を緩やかに見せてしまう。先頭から2点目の距離が全区間の1/240になることを確かめる。横のカテゴリ名は表示用の文字だけを折り返し、非表示系列の名前も含めて隣り合うラベルと両端が収まる幅を取る。[元データと選択の試験](../../tests/model/foundation-chart-presentation.test.ts)で改行が選択キーに混ざらないことを確かめる。

[月の選択](../../templates/angular/calendar.ts)、[メニューの操作対象](../../templates/angular/menu.ts)、[展開した本文](../../templates/angular/panels.ts)には、名前と操作の範囲が一緒に伝わる役割を持たせる。[操作の試験](../../tests/ui/design-consistency.spec.ts)は名前で対象を探し、キーボードでの開閉とフォーカスの戻り先も確認する。

[通知](../../templates/angular/notifications.ts)を画面の端に固定すると、狭いダイアログでは押したボタン自体を覆う場合がある。[通知の例](../../tests/fixture-app/dialog-variants-catalog.ts)では、利用者が求めた通知を本文中のボタンの直後に表示する。キーボードで通知の操作へ進み、閉じた後に元のボタンが見えるところまでを確かめる。背景の通知で別の入力からフォーカスを奪わない。

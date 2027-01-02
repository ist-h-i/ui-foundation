# UI Foundation 開発 Wiki

画面を作る人は[利用ガイド](../docs/ui-library-consumer-guide.ja.md)で必要な入口を選び、部品を直す人は[用途別の対応表](#用途から部品と検査を探す)から生成元と操作例を開けます。変更前に[未完了の GitHub Issue](#未完了の-github-issue)で、同じ操作に残る問題を確認してください。

**調査の基点**　[957257c1](https://github.com/ist-h-i/ui-foundation/tree/957257c12afd5fc38ffea890fda032c4cdacd0ae) の [package.json](../package.json) は `0.10.1` です。以下の相対リンクは閲覧中の版を指します。npm の公開状況、利用アプリの導入版、今回の変更に対する試験結果は個別に確認します。

## 一覧で選び、詳細を直して保存する

[一覧・詳細の例](../tests/fixture-app/composition-catalog.ts)では、検索した行から詳細へ進みます。画面を狭くしたとき、先に確認したいのは「選んだ行に戻れるか」「書きかけの内容を残して再試行できるか」です。

1. **一覧の位置を保つ。** 親が選択中の ID と検索条件を持ち、[表](../templates/angular/data-table-view.ts)と[DataView のカード表示](../templates/angular/collection-views.ts)を切り替えます。表示順を変えたときも同じ対象を開けるか確かめます。
2. **編集を続ける。** [PageFrame](../templates/angular/page-frame.ts) は領域の寸法を測ります。固定フッターを使うなら、詳細を開いた後に Tab で「閉じる」へ進み、操作が隠れないか確認します。[#109](https://github.com/ist-h-i/ui-foundation/issues/109) には親がスクロールする例もあります。
3. **結果に応じて戻る。** [ActionControl](../templates/angular/action-control.ts) は処理中の再操作を抑えます。確定した失敗なら下書きを残して修正や再試行へ進めます。応答がない場合は、アプリ側で元の要求の結果を照会し、再送が安全かを判断します。[画面の切替](../tests/ui/composition.spec.ts)と[保存の再試行](../tests/ui/consumer-dialog-retry.spec.ts)を別々に確認できます。

[要件](../docs/project-brief.ja.md)が共通化するのは状態と操作の意味です。保存、通信、認可、実データの Undo、二重更新の防止は利用アプリが担います。処理中のボタンを無効にしても、サーバーが同じ要求を再度受け付ける可能性は残ります。

## 設定から利用アプリまで

利用アプリではルートに置いた `ui.config.yaml` を使います。基盤の開発時は [examples/ui.config.repository.yaml](../examples/ui.config.repository.yaml) が正本です。[CLI リファレンス](../docs/commands.ja.md)と[生成契約](../docs/design.md)でオプションと例外を確認できます。表のコマンドは利用アプリで `ui-foundation` に続けて指定します。

| 目的 | 操作と判断の分かれ目 | 実装と確認先 |
|---|---|---|
| 導入する | `init --language ja` で日本語の分割設定を作成。新規の既定は英語。従来の設定で言語を省略すると日本語を維持する。開発元の承認と例外は引き継がない | [CLI](../src/cli.ts)・[言語の決定](../docs/adr/0005-generated-default-language.md)・[ひな形の試験](../tests/generation/languages.test.ts) |
| 設定を調べる | `inspect overview` から `inspect profile dense --context-only` や `inspect token color.action` へ。利用者の説明と機械が解決する値を切り分ける | [調査処理](../src/inspect.ts)・[定義位置と変更例](../tests/generation/inspect.test.ts) |
| 旧設定を分ける | 単一ファイルの版1も利用可能。分割時は先に同期・検査し、`migrate --split --dry-run` で確認してから移行。再同期の前に `diff --format json` の `changed: false` と検査結果を確認する | [参照先の解決](../src/config-sources.ts)・[移行](../src/migrate.ts)・[競合時の試験](../tests/generation/migrate.test.ts) |
| 見た目を変える | 具体値をプリミティブに置き、色や余白の用途を各プロファイルで割り当てる。部品と Tailwind は同じ意味トークンを使う。入れ子ではスコープごとに全対応を再定義する | [必須の役割](../src/roles.ts)・[設定検証](../src/config.ts)・[CSS 生成](../src/tokens.ts)・[実際の切替](../tests/ui/profiles.spec.ts) |
| 同期する | `sync --dry-run` で対象を確かめて `sync`。生成先と `project-ui` の所有権を照合する。従来の所有情報がない状態で生成先も移すときだけ `--from-output` が必要 | [同期](../src/sync.ts)・[生成先変更](../tests/generation/output-migration.test.ts)・[生成ガイドの元](../skills/ui-development/SKILL.md) |
| 部品を組み込む | `inspect component Dialog` で公開入口を確認。`explain generated-internal-import` で内部参照の直し方を調べる。必須の CSS、外部依存、配信資産を確認する | [入口の定義](../src/angular-entries.json)・[公開 API](../docs/ui-library-api.json)・[依存の試験](../tests/generation/entry-dependencies.test.ts) |
| 検査する | `check --format json --require-source-checks` で生成一致と指定ソースを確認する。`--baseline` で既存の指摘と新規違反を区別する。基準の更新は別途判断する | [静的検査の範囲](../docs/static-checks.ja.md)・[検査器](../src/check/scanner.ts)・[配布後の照合](../tests/static/portable.test.ts) |

**同期を中断したとき**　`dry-run` も排他ロックを取ります。通常の書き込みエラーでは復元を試みますが、強制終了後に復元できたとは限りません。残ったロックを PID や経過時間だけで消さず、[復旧手順](../docs/commands.ja.md#同時実行と中断からの復旧)で所有情報、退避ファイルと手元の変更を照合します。[排他処理](../src/sync-lock.ts)と[中断時の試験](../tests/generation/sync-lock.test.ts)を参照してください。

> **照合** 数値
> **利用ガイドに記載した Angular と CDK の検証版** `distribution__package--contract`
> [README の検証環境](../README.md#L84) `Angular/CDK {} and`
> [日本語ガイド](../docs/ui-library-consumer-guide.ja.md#L29) `Angular/CDK {}、`
> [英語ガイド](../docs/ui-library-consumer-guide.en.md#L17) `Angular and CDK {},`
> **確認事項** 同じリリースの検証環境を参照しているか確かめる。利用可能な版の範囲とは区別する。

## 用途から部品と検査を探す

各行の部品名は**生成元の実装**にリンクしています。アプリからの import には[部品一覧](../docs/components.ja.md)と[用途別入口](../docs/ui-library-consumer-guide.ja.md#用途別の入口)を使います。入力・出力の詳細は[公開 API の解説](../docs/ui-components.md)、画面の組み合わせは[カタログ](../tests/fixture-app/catalog.ts)で確認できます。

| 利用者の作業 | 部品と判断基準 | 確認する例 |
|---|---|---|
| 画面を分けて戻る | [PageFrame](../templates/angular/page-frame.ts)、[Grid と Stack](../templates/angular/layout.ts)、[Card](../templates/angular/card.ts)、[Tabs](../templates/angular/tabs.ts)、[開閉領域](../templates/angular/disclosure.ts)。非表示になる領域の入力とフォーカスを確認する | [レイアウト](../tests/ui/layout-catalog.spec.ts) |
| 現在地を知り、移動する | [Navigation](../templates/angular/navigation.ts)、[Menu](../templates/angular/menu.ts)、[コマンド検索](../templates/angular/command-palette.ts)。階層を戻ったときの位置と RTL での移動方向を見る | [ナビゲーション](../tests/ui/navigation-catalog.spec.ts) |
| 操作を実行する | [ActionControl](../templates/angular/action-control.ts)、[Toolbar](../templates/angular/toolbar.ts)。操作の重要度と危険性を分ける。処理中もフォーカスを保つのは `retainFocusWhileBusy` を指定した場合 | [操作状態とコピー](../tests/ui/actions-state.spec.ts) |
| 内容を読んで持ち出す | [Typography と統計値](../templates/angular/display.ts)、[CodeBlock](../templates/angular/display-content.ts)、[CopyButton](../templates/angular/actions.ts)。整形失敗やコピー拒否でも対象を識別できるか確認する | [表示と整形](../tests/ui/display-catalog.spec.ts) |
| 一時的な表示を閉じる | [Dialog](../templates/angular/dialog.ts)、[Drawer](../templates/angular/drawer.ts)、[Popup](../templates/angular/floating-panel.ts)、[Tour](../templates/angular/tour.ts)。子が使った Escape、IME 変換、親の終了保留を尊重する | [入れ子の終了](../tests/ui/overlay-catalog.spec.ts)・[浮動表示](../tests/ui/floating-catalog.spec.ts) |
| 処理結果を確かめる | [AsyncRegion](../templates/angular/async-region.ts)、[ActionFeedback](../templates/angular/action-feedback.ts)、[一時通知](../templates/angular/notifications.ts)、[通知一覧](../templates/angular/notification-center.ts)。消えた後も必要な情報を確認できる場所を決める | [状態表示](../tests/ui/feedback-catalog.spec.ts) |
| 入力して誤りを直す | [FormField](../templates/angular/form-field.ts)、[フォーム配置](../templates/angular/form-layout.ts)、[テキスト](../templates/angular/text-controls.ts)、[構造化入力](../templates/angular/structured-input.ts)。必須条件、ヒント、エラーを同じ欄に結び付ける | [フォームの構成](../tests/ui/form-composition.spec.ts)・[構造化入力](../tests/ui/structured-forms.spec.ts) |
| 候補を選ぶ | [Select と Combobox](../templates/angular/selection-input.ts)、[Listbox](../templates/angular/listbox.ts)、[数値と色](../templates/angular/choice-controls.ts)。未選択、絞り込み後の選択値、入力途中の値を区別する | [候補と色](../tests/ui/choice-catalog.spec.ts)・[選択の視認性](../tests/ui/filter-select-legibility.spec.ts) |
| 手順を進めて条件を保存する | [Wizard](../templates/angular/wizard.ts)、[InlineEdit](../templates/angular/inline-edit.ts)、[FilterBuilder](../templates/angular/filter-builder.ts)。古い移動承認や保存応答を新しい対象に適用しない | [段階と編集の契約](../docs/ui-library-choice-expansion-spec.ja.md) |
| 日付と予定を扱う | [カレンダー](../templates/angular/calendar.ts)と[期間入力](../templates/angular/date-range-picker.ts)では暦日を保持。[Scheduler](../templates/angular/scheduler.ts)と[Agenda](../templates/angular/agenda.ts)では時間帯と移動の応答を確認する | [日付書式と下書き](../tests/ui/foundation-date-format-retention.spec.ts)・[夏時間](../tests/model/scheduler.test.ts) |
| 多数の項目を移動する | [一覧](../templates/angular/collection-views.ts)、[並べ替え](../templates/angular/sortable-list.ts)、[左右移動](../templates/angular/transfer-list.ts)、[履歴](../templates/angular/timeline.ts)。追加取得の失敗と終端を分ける | [一覧](../tests/ui/collection-catalog.spec.ts)・[移動と履歴](../tests/ui/transfer-timeline.spec.ts) |
| 長い一覧をキーで進む | [仮想行](../templates/angular/virtual-rows.ts)と[ラジオ選択](../templates/angular/virtual-radio.ts)。固定行を再測定し、画面外の値も利用アプリに保持する | [高速 Tab](../tests/ui/virtual-fast-tab.spec.ts)・[選択の再表示](../tests/ui/virtual-radio.spec.ts) |
| 階層を展開する | [Tree](../templates/angular/tree.ts)、[TreeSelect](../templates/angular/tree-select.ts)、[Cascader](../templates/angular/cascader.ts)、[組織図](../templates/angular/organization-chart.ts)。未取得の子と取得済みの空の枝を区別する | [階層の仕様](../docs/ui-library-tree-expansion-spec.ja.md)・[実操作](../tests/ui/tree-catalog.spec.ts) |
| 表で比較し、行を修正する | [基本表](../templates/angular/data-table.ts)、[DataGrid](../templates/angular/data-grid.ts)、[TreeGrid](../templates/angular/tree-grid.ts)、[セルと行の編集](../templates/angular/table-editors.ts)。比較に必要な列を保ち、不正な入力は下書きに残す | [表の契約](../docs/ui-library-table-expansion-spec.ja.md)・[行編集](../tests/model/table-advanced-model.test.ts) |
| ファイルを選び、内容を見る | [ファイル選択](../templates/angular/file-upload.ts)、[ファイル一覧](../templates/angular/file-explorer.ts)、[PDF](../templates/angular/pdf-viewer.ts)。一部拒否時の親フォームの値、文書変更時の worker 解放を確認する | [一括受理](../tests/model/foundation-file-draft.test.ts)・[PDF の切替](../tests/ui/pdf-resource.spec.ts) |
| 画像や動画を扱う | [画像表示](../templates/angular/image-media.ts)、[切り抜き](../templates/angular/image-cropper.ts)、[音声と動画](../templates/angular/media-player.ts)。対象変更や破棄後に古い処理を残さない | [媒体の寿命](../tests/ui/media-lifetime.spec.ts) |
| 符号を読み取って使う | [QR コード](../templates/angular/qr-code.ts)と[バーコード](../templates/angular/barcode.ts)の入口を分ける。表示幅と解読値を確認する | [狭幅時の表示](../tests/ui/barcode-responsive.spec.ts)・[解読](../tests/fixture-app/media-decoder.ts) |
| 数値、地図、工程を読む | [ReadingPlot](../templates/angular/reading-plot.ts)、[Chart](../templates/angular/chart.ts)、[MapView](../templates/angular/map.ts)、[Gantt](../templates/angular/gantt.ts)。表や要約を残し、描画エンジンも別に確認する | [読み取り](../tests/ui/reading-plot.spec.ts)・[専門部品](../tests/ui/specialist-catalog.spec.ts) |
| 文書を編集し、差分を見る | [コード](../templates/angular/code-editor.ts)、[Markdown](../templates/angular/markdown-editor.ts)、[リッチテキスト](../templates/angular/rich-text-editor.ts)、[差分](../templates/angular/diff-viewer.ts)、[JSON](../templates/angular/json-viewer.ts)。入力と読込失敗からの復旧を見る | [実入力](../tests/ui/code-editor-native.spec.ts)・[復旧](../tests/ui/specialist-recovery.spec.ts) |
| 表計算を続ける | [Spreadsheet](../templates/angular/spreadsheet.ts)と[計算用 worker](../templates/angular/sheet-formula.worker.ts)。起動失敗後も元の式とセルを残して再計算できるか調べる | [worker の起動と復旧](../tests/ui/specialist-workers.spec.ts) |
| カードを移動する、メッセージを送る | [Kanban](../templates/angular/kanban.ts)の移動要求と[Chat](../templates/angular/chat.ts)の送信をアプリに渡す。本文の下書きと送信結果は別に保つ | [現在列](../tests/ui/kanban-current-column.spec.ts)・[入力のリセット](../tests/ui/composer-reset-errors.spec.ts) |

## 複数の部品を組み合わせるとき

> [!WARNING]
> **第6段階の標準例** `integration__screen-state--adr`　[実装計画には「保留中」](../docs/implementation-plan.md#L43) とありますが、[再評価で5用途を開発版の標準例に採用](../docs/verification/dynamic-ui-standard.ja.md#L3) しました。
> **確認事項** 標準例の通信と業務データは模擬したものです。導入先で認可、保存の確定、結果照会をどう接続するか確認してください。

次の5用途は2026年12月21日の [ADR 0013](../docs/adr/0013-dynamic-ui-integration.md#L3) と[採用範囲を調べた記録](history/dynamic-adoption.json)からたどれます。

| 例 | 共通部品が扱うこと | アプリが決めること |
|---|---|---|
| [審査一覧](../tests/fixture-app/integration/business.ts) | [幅調整や移動](../templates/angular/interaction.ts)の仮表示、確定、取消し | 権限を失ったときの操作と、別の画面が保存した版との照合 |
| [並列処理](../tests/fixture-app/integration/agents.ts) | [実行状態](../templates/angular/execution-model.ts)と完了済みの結果を区別する | 同じ要求を識別し、照会や一部だけの再試行が可能かを判断する |
| [図面と時間軸](../tests/fixture-app/playback-catalog.ts) | [図形の履歴](../templates/angular/drawing-history.ts)、[下書き](../templates/angular/editing-drafts.ts)、[再生位置](../templates/angular/playback-project.ts)を分ける | 文書の置換前に失う入力を調べ、保存や競合解消を行う |
| [観測](../tests/fixture-app/integration/analysis.ts) | [同じ時刻で図形を表示](../templates/angular/playback-drawing.ts)し、表で値も確認する | データの欠損、訂正、古い応答を識別する |
| [読み物](../tests/fixture-app/integration/site.ts) | [現在章の変更と明示的な移動](../templates/angular/chapter-navigation.ts)を分け、[動き](../templates/angular/motion.ts)を選べるようにする | 本文と要点を残し、履歴を追加する操作とフォーカス先を決める |

**設計の適用範囲**　[動き](../docs/adr/0009-optional-motion.md)、[直接操作と実行](../docs/adr/0010-interaction-and-execution.md)、[図面](../docs/adr/0011-drawing-editor.md)、[再生](../docs/adr/0012-playback.md)の各 ADR は原文で提案のままです。標準例を採用した事実から、個別提案すべての承認や現行版での試験合格は判断できません。

## 設計を変える前に確認する境界

- **入力と終了**　[ADR 0001](../docs/adr/0001-overlay-escape.md) は、子が入力を取り消す前に親を閉じてしまう問題を扱います。[OverlayRegistry](../templates/angular/overlay.ts) は未処理の Escape だけを最上位に渡します。OS からの終了要求は別の経路です。
- **仮想化と選択**　[CDK の公開 API](../docs/adr/0002-collections-cdk.md)に接続し、[固定行の描画](../docs/adr/0003-virtual-native-tab.md)と[ラジオの選択モデル](../docs/adr/0004-virtual-controlled-radio.md)を分けます。描画する行を絞る分、画面外の値や空行をまたぐ Tab 移動を実データに近い条件で確認します。
- **フォーム、翻訳と方向**　[共通契約](../docs/ui-library-runtime-foundation-spec.ja.md)に従い、[入力値](../templates/angular/value-control.ts)と[表示言語](../templates/angular/locale.ts)を独立させます。表示言語や日付書式を変えても不正な下書きを残します。[安定メッセージ ID](../docs/ui-message-migration.ja.md)と[アプリ側の辞書検査](../src/check/i18n.ts)を併せて確認します。
- **依存と配信**　[状態モデル](../docs/adr/0006-angular-state-and-io.md)を Angular から分離し、[アイコンの個別登録](../docs/adr/0007-generated-icon-loading.md)と[用途別入口](../docs/adr/0008-angular-feature-entries.md)を使います。互換用の `angular/index` は専門部品も型解決するため、全依存が必要です。`icons/lucide` は設定で選んだ場合に生成します。QR、バーコード、表計算では[開発用のビルドと配布版の参照先](../src/browser-engines.ts)が異なります。配布候補から利用アプリを作り、[入口ごとの依存](../scripts/package-verification/entry-matrix.mjs)、worker、配信資産、第三者の通知を確認します。

## 未完了の GitHub Issue

2027年1月1日 15時54分（日本時間）の GitHub Issue 40件のうち、未解決は次の5件でした。報告時の版と再現条件を示します。現行版での再現は未確認です。[最新の一覧](https://github.com/ist-h-i/ui-foundation/issues?q=is%3Aissue%20is%3Aopen)で状態と追試を確認してください。

| 課題と報告時の条件 | 次に調べること | 実装と調査記録 |
|---|---|---|
| [#104 コピー拒否時の全文選択](https://github.com/ist-h-i/ui-foundation/issues/104)・0.5.1、[0.8.0 の追試](https://github.com/ist-h-i/ui-foundation/issues/104#issuecomment-7932509505) | 行番号や隣の出力を含めず、拒否された本文だけを再生成せずに選べるか | [CodeBlock](../templates/angular/display-content.ts)・[調査](history/copy-selection.json) |
| [#109 固定フッターによる遮蔽](https://github.com/ist-h-i/ui-foundation/issues/109)・0.6.0、[0.8.0 の追試](https://github.com/ist-h-i/ui-foundation/issues/109#issuecomment-7932565943) | 360×600 CSS px、文字200%で詳細へ移動し、Tab 後のフォーカス位置を確認する。親スクロールとフッターの高さも変えてみる | [PageFrame](../templates/angular/page-frame.ts)・[調査](history/footer-focus.json) |
| [#120 複数行の編集例](https://github.com/ist-h-i/ui-foundation/issues/120)・0.7.0 利用先の独自表 | 列の比較に向く局所スクロールと、対象名を見ながら独立した欄を編集する縦並びを比較する。切替時の入力保持を見る | [表の仕様](../docs/ui-library-table-expansion-spec.ja.md)・[調査](history/row-editing.json) |
| [#122 連続コピーの成功表示](https://github.com/ist-h-i/ui-foundation/issues/122)・0.8.0、[0.9.0 と 0.10.1 の追試](https://github.com/ist-h-i/ui-foundation/issues/122#issuecomment-8218873709) | 2件成功、後の失敗、完了順の逆転を分ける。追試は合成した書き込みで、OS のクリップボードでの順序は未確認 | [CopyButton](../templates/angular/actions.ts)・[調査](history/copy-order.json) |
| [#134 画面下端の処理中表示](https://github.com/ist-h-i/ui-foundation/issues/134)・0.9.0 | 固定フッターのない 320×640 CSS px、文字200%で、操作名とフォーカスに加えて折り返した「処理中」が読めるか | [ActionControl](../templates/angular/action-control.ts)・[調査](history/busy-visibility.json) |

### 終了した GitHub Issue から背景を調べる

- **操作と表示**　[#81 フォーカス保持](https://github.com/ist-h-i/ui-foundation/issues/81)、[#103 処理中の折り返し](https://github.com/ist-h-i/ui-foundation/issues/103)、[#119 コピー失敗時の操作位置](https://github.com/ist-h-i/ui-foundation/issues/119)が扱った範囲と、上の5件で残る条件を分けて確認します。[#100 仮想行の末尾](https://github.com/ist-h-i/ui-foundation/issues/100)と[#131 同じ色の重複](https://github.com/ist-h-i/ui-foundation/issues/131)は、寸法の再測定や値の正規化を変えるときの回帰例です。
- **導入と配布**　[#2 部品の拡張](https://github.com/ist-h-i/ui-foundation/issues/2)、[#37 設定例の分離](https://github.com/ist-h-i/ui-foundation/issues/37)、[#31 翻訳 ID](https://github.com/ist-h-i/ui-foundation/issues/31)、[#32 検査範囲](https://github.com/ist-h-i/ui-foundation/issues/32)、[#121 公開入口](https://github.com/ist-h-i/ui-foundation/issues/121)を起点に、[設定の履歴](history/config-contracts.json)、[検査の履歴](history/source-diagnostics.json)、[配布の履歴](history/angular-dependencies.json)をたどれます。

## モデルマップの領域

| 領域 | モデルIDの接頭辞 |
| --- | --- |
| 設計とテーマ | `foundation__`、`design__`、`icons__`、`locale__` |
| 生成と配布 | `angular__`、`generation__`、`distribution__` |
| 入力と操作 | `actions__`、`forms__`、`dates__`、`interaction__` |
| 一覧と表 | `collections__`、`table__`、`schedule__` |
| 画面構成と移動 | `layout__`、`navigation__`、`overlay__`、`accessibility__`、`display__` |
| 処理と通知 | `integration__`、`workflow__`、`feedback__`、`messaging__` |
| 作図・再生・メディア | `drawing__`、`playback__`、`specialist__`、`media__`、`motion__` |
| 検査の範囲 | `checks__`、`verification__` |

### コピー成功時に完了を表示する条件

| モデル | 条件 | 処理の流れ | テスト |
| --- | --- | --- | --- |
| `actions__copy--specification / copy@1` | 対象は同じ | [コピー対象を記憶](../templates/angular/actions.ts#L257) `const target = this.target()` → [書き込みを待つ](../templates/angular/actions.ts#L263) `await this.writer(target.text)` → [結果を表示](../templates/angular/actions.ts#L271) `this.feedback.set({ target, result })` | [完了メッセージを確認](../tests/ui/actions-catalog.spec.ts#L34) |
| `actions__copy--specification / copy@1` | 処理中に下書きを変更 | [コピー対象を記憶](../templates/angular/actions.ts#L257) `const target = this.target()` → [書き込みを待つ](../templates/angular/actions.ts#L263) `await this.writer(target.text)` → [古い結果を破棄](../templates/angular/actions.ts#L270) `if (target !== this.target()) return` | [A → B → A でも表示なし](../tests/ui/actions-catalog.spec.ts#L30) |

## 変更と検証を引き継ぐ

1. **変更前**　[モデル](models/records.json)と[実装の対応先](models/profile.json)から対象の仕様と制約を開き、設計や Issue を読み直します。例えば `layout__page--specification` の `item_id` は `page`、観測した版は1です。[操作試験](../tests/ui/layout-catalog.spec.ts)が確認する下書き保持と、#109 の遮蔽条件は別です。
2. **変更時**　設定、生成元かガイドを直し、基盤では `npm run ui:sync` → `npm run ui:check` の順で確認します。生成物の直接編集は避けます。利用者の操作、例外、判断の根拠や参照先が変われば、この Wiki の該当箇所も直します。既存 ID を保ち、意味か適用範囲が変わったモデルだけ版を上げます。版を合わせる前に、実装と既存のテストが改訂後の内容を扱うか確認します。
3. **検証時**　[通常の試験](../scripts/test.mjs)では設定、生成、静的検査、モデル、部品、ブラウザー操作と SVG 描画を扱います。[警告の照合](../docs/ui-warning-reviews.ja.md)、[複数ブラウザー](../docs/cross-browser-runtime-verification.ja.md)、[Windows の対象条件](../.github/workflows/windows-checker.yml)、[配布物](../scripts/test-package.mjs)は変更内容に合わせて確認します。`check-ui.cjs` は生成物全体の一致を調べません。`NOT_CONFIGURED` や警告だけでも終了値が0の場合があります。表示、操作、axe の対象状態、目視の結果を個別に記録します。
4. **記録時**　[履歴](history/)には調査や変更の単位で、対象の版、根拠、該当する Issue を残します。GitHub で追う課題はそちらで更新します。内部での事実調査、人が決めた内容、その反映と検証を区別します。[記録方法](../.agents/skills/traceability-visualization/references/work.md)に従い、質問や独立レビューでは記録を変更しません。

### 現在の対応と論点を読む

リポジトリのルートで [traceability-visualization](../.agents/skills/traceability-visualization/SKILL.md) を使います。

```sh
node .agents/skills/traceability-visualization/references/work.mjs wiki
node .agents/skills/traceability-visualization/references/work.mjs topics
node .agents/skills/traceability-visualization/references/work.mjs view
```

`wiki` は現在のモデルと記録を読み直します。`models[].work_ids` では同じ版の活動を、`work[].tickets` では活動や最新の論点に結び付いたチケットを探せます。GitHub の開閉状態はリンク先で確かめてください。

### 調査範囲と限界

- [要求マトリクス](../docs/ui-library-matrix.json)は初期の14分類・181行です。[API カタログ](../docs/ui-library-api.json)は Angular 直下の TypeScript 239ファイルと `icons/` 内の17ファイルを収録し、`public_components` に232件、`public_exports` に型なども含めて721件を載せています。各ファイルのハッシュと生成元を照合し、初期要求の実装参照と公開部品の定義先がモデルからたどれることを確認しました。初期の要求行と現在の公開名は一対一に対応しません。
- [モデルの読込範囲](models/profile.json)は `src/`、`templates/angular/`、指定した生成・検証スクリプトと既存テストです。部品、共通モデル、スタイルとエンジンを用途単位で関連付けました。両ディレクトリの README は入力に含まれますが、実装には数えません。個々の入力属性や全依存を網羅した解析は行っていません。
- 処理中の状態、コピー結果、固定領域の3件は操作試験から抽出した要求です。正式な承認は未確認のため、モデルでは `unknown` としています。
- `@trace` は既存テストが扱う仕様や制約の版を示します。各部品の全操作、利用アプリの実データ、現行版の合否はこの索引だけでは分かりません。[調査記録](history/catalog-scope.json)と対象版での実行結果を照合してください。

## 論点ベース

「論点を見せて」で、今の問いと判断後の経緯をたどれます。GitHub Issue の開閉や資料の警告は、論点の結論を示しません。

- [シーク直後の映像と表示時刻](issues/topic-playback-first-frame-accuracy-2.json)　フレーム単位の編集に進む前に、最初の画素と通知時刻を照合します。[時間軸での位置指定](../templates/angular/playback-editor-timeline.ts#L104-L105)から[編集画面のシーク](../templates/angular/playback-editor.ts#L144-L151)、[キーを追加するときの時刻](../templates/angular/playback-editor-inspector.ts#L297-L301)までを確認します。通常再生の測定結果だけでは、編集位置の精度は分かりません。

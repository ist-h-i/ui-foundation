# UI部品の公開API

[English](ui-components.en.md)

生成したAngularソースの入力・イベント・操作と、利用アプリが所有する状態・処理の契約を説明します。全体の選び方は[コンポーネント一覧](components.ja.md)、導入と依存関係は[利用ガイド](ui-library-consumer-guide.ja.md)を参照してください。

利用アプリは、使用する standalone 部品に合わせて[同期後の公開入口](ui-library-consumer-guide.ja.md#公開入口と-angular-のビルド)を選びます。共通CSSは生成した`tokens.css`、`angular/styles.css`と、Tailwindを使う場合は`tailwind.css`を読み込みます。HTTP、データの復元、業務判断、保存・送信・Undoはアプリが所有します。型検査・build・実操作・自動アクセシビリティ・表示や意味の確認は区別し、利用者の理解や実業務の有効性を自動検査だけで保証しません。

基本表と列の型は `angular/data-table`、選択部品は `angular/selection`、ファイル選択は `angular/file-upload` から読み込みます。表計算には `angular/spreadsheet`、PDF プレビューには `angular/pdf-viewer` の `PDFViewer` を追加します。差分と JSON は `angular/diff-viewer` と `angular/json-viewer`、QR コードとバーコードは `angular/qr-code` と `angular/barcode` から個別に利用できます。

## トークンとプロファイル

具体値はYAMLの`primitives`、役割との対応は`semantic`、利用者別の上書きは`profiles.<id>.semantic`に置く。必須roleと型は[設計](design.md)を参照。部品のCSSは`--ui-color-action`、`--ui-text-body`、`--ui-space-control-x`等の意味トークンを参照し、色・文字・余白・寸法・角丸・border・weight・line height・motionの具体値を持たない。`--ui-font-body`は書体であり、文字サイズは`--ui-text-body`。旧テーマ変数やdensityの互換層は持たない。

生成したTailwindテーマの`bg-color-action`、`text-color-on-action`、`px-control-x`、`py-control-y`、`font-family-body`、`text-size-body`、`font-weight-body`、`rounded-control`も同じ意味トークンへ接続する。色／文字サイズ、書体／太さをutility名で区別する。利用アプリの`styles.css`をTailwind CLIの入力にし、トークン、adapter、部品CSS、アプリCSSを読み込んで実際のutilityを生成する。

`:root`は既定プロファイル。`data-ui-profile="guided"`または`"dense"`を持つスコープでは全意味トークンを再定義する。プロファイル切替UIのID・labelは、同じYAMLから生成した`.ui/generated/profiles.ts`の`uiProfiles`を使う。設定例の既定はguided。選択で同じmain要素の属性を変更し、入力・選択・取得状態・処理中・実行結果をアプリのsignalと同じDOMへ保持する。生成メタデータにないIDはアプリ側で選択を受け付けない。

guidedは青の主操作、初期本文18px、広い余白、12pxの操作角丸。denseは緑の主操作、初期本文16px、狭い余白、4pxの操作角丸。文字サイズはremで定義し、root文字サイズの変更に追随する。入れ子でも各スコープの全意味トークンを適用する。プロファイルのcontext/guidanceはAIが構成を判断する材料であり、runtimeの部品は対象利用者や画面構成を自動推定しない。

## 画面内での組み合わせ

| 場面 | 共通部品の使い方 |
| --- | --- |
| 一覧の操作列 | `Toolbar` の `uiToolbarControls` に検索・選択を置く。検索欄は通常の Tab 順で操作し、ロービングフォーカスは操作ボタンだけに適用する。幅が狭くても表示する操作は `ToolbarItem.keepVisible` で指定する。背景や枠のある領域へ組み込む場合は `appearance="plain"` を使える。 |
| フォーム外の入力 | `Select`、`SearchInput`、`Combobox`、日付・時刻の入力、`TreeSelect`、`Cascader` は `presentation="standalone"` でフォーム用の見出しや余白を省ける。`labelledBy` で表示中の項目名を参照できる。`Select` はその場合に `label` を省略できる。フォームでは `requirementDisplay="all"`、`required-only`、`none` を指定できる。実際の必須条件は `required` で指定する。 |
| 表とカードの切り替え | `DataTableView` と `DataView` の `mode="server"` へ、同じ検索・ページ状態から取得した行と総件数を渡す。`DataView` の `dataState` で初回取得・失敗・再取得を表現し、必要なら `uiDataViewToolbar` に画面共通の操作を置く。 |
| 一覧と詳細 | `PageFrame` は配置先の幅でサイドバーを一列に切り替える。任意の領域の幅を参照した表示切り替えは `ResponsiveVisibility.widthContainer` を使う。`uiPageTitle` でアプリの見出しを投影できる。 |
| 行末の操作とタブ | `Menu.anchor` に既存の起動要素を渡せる。起動要素には用途が分かる名前を付ける。`TabPanel.status` は「未保存」などの補足をタブの横に表示して読み上げに関連付ける。`Tabs.actionsPosition="before-panel"` で閉じる・並べ替える操作をタブの近くへ移せる。 |
| 補足と状態 | `Badge.text` は「NEW」「要確認」などの短い文言を表示する。`Card.surface="transparent"` や `Statistic.presentation="inline"` で既存の背景に置ける。`Alert`、`EmptyState`、`ResultState`、`ProgressBar` の `presentation="inline"` は行内や小さな領域向け。 |
| 配色 | `color.card-surface`、`color.field-surface`、`color.secondary-action-surface`、`color.popup-surface`、`color.indicator-surface` はプロファイルごとに指定できる。通常・補助・情報の `Typography` とインラインの `HelpText` は置いた場所の背景を使う。`Typography` の `wrap="nowrap"` は局所スクロールを既定とする。省スペースのラベルで局所スクロールが不要な場合は `overflow="visible"` を選べる。 |

`NotificationHost` は同じ辺の通知が横に収まらなければ縦に並べる。`PageFrame` 内では計測した固定ヘッダーとフッターの分を空ける。移動できない予定を表示する場合は `movable` を無効にすると、移動案内と移動操作を省く。

`FilterBuilder` は `ng-template uiFilterValue` で値の入力欄を、`uiFilterActions` で操作列を組み替えられる。`Wizard` は `uiWizardTemplate` の `header`、`navigation`、`actions` を差し替えられる。閉じた段階のエラーを表示してから移動するときは `FormErrorSummary.focusOnNavigate="after-render"` を使う。

`TableRowAction` の `visible`、`placement`、`emphasis`、`tone` で各行の操作を表現する。仮想表では行の高さを保つため、一つのメニューにまとめる。`TreeSelect` は `TreeNodeTemplate` を、`Kanban` と `FileExplorer` は各部品の型付き項目テンプレートを受け付ける。

`FileUpload presentation="trigger"` は選択ボタンだけを置く用途向け。`MessageComposer`、`Chat` は `allowAttachments` を切り替えられる。`MediaPlayer.controls` は `both`、`native`、`custom`、`PDFViewer.controls` は `full`、`minimal`、`external` を選べる。`external` の PDF 操作は `uiPdfToolbar` へ投影し、ビューアーのページ・倍率 API に接続する。

開発用の `/catalog/composition` で、検索条件や選択を保った表・カードの切り替えを確認できます。広い領域では一覧と詳細を並べ、狭い領域では詳細を表示して、閉じると一覧の該当行にフォーカスを戻します。保存再試行では詳細の下書きを保持します。

## 公開API

### PageFrame

`<ui-page-frame title="申請の編集">`。`headingLevel: 1 | 2`（既定1）。`[uiPageContext]` に判断材料、`[uiPageActions]` にページ操作、残りを本文として投影する。main要素はアプリが所有する。不要なサブタイトルは追加しない。

### ActionControl / ActionLink

`<button uiAction>`（ActionControl）と `<a uiAction href="…">`（ActionLink）。`variant: 'primary' | 'secondary' | 'danger'`（既定secondary）、`busy: boolean`、`disabled: boolean`。buttonのtype既定値はbuttonで、明示したsubmit/resetを保つ。busyの間は再操作を抑止し、aria-busyと見える処理中表示を持つ。投影されたラベルは残す。ActionLinkはhrefを受け取り、無効・処理中の間は実際の遷移と利用者のclick/auxclick処理を抑止し、タブ順から外す。hrefを復元すると既定tabindex=0で再び操作できる。busy/disabledの所有権は部品に接続するアプリ側。RouterLinkや独自キーボードハンドラーとの合成は未検証。

再試行ボタンに `retainFocusWhileBusy` を指定すると、処理中も Tab で移動でき、ボタンのアクセシブル名を保ちます。処理中の文言を表示し、`aria-busy` と `aria-disabled` を設定して再操作を抑止します。この指定を使う場合は `aria-disabled` の更新を部品に任せてください。別の条件でボタンを無効にするには `disabled` を指定します。成功後にボタンを取り除くアプリは、その時点までボタンにフォーカスが残っていた場合に移動先を指定してください。

consumerのイベント処理より前に抑止するため、ActionControl/ActionLinkはRenderer2のcapture listenerを持ち、DestroyRefで解除する。フォーカス保持を指定した場合は、処理中のボタンの ARIA 属性も部品が管理する。サーバーレンダリング／hydrationは検証対象外。

ラベルは部品内の `.ui-action-label` に投影する。長い操作名や区切りのない文字列は折り返す。操作名と処理中表示が同じ行に収まらない場合は、アイコンと操作名をまとめたまま、処理中表示を次の行に送る。

任意の `emphasis: 'primary' | 'secondary' | 'tertiary' | null` と `tone: 'normal' | 'danger' | null` で、視覚的な強調度と操作の性質を分離する。省略した軸は旧variantに従い、旧dangerはprimary/dangerに解決する。旧dangerと明示normalの競合時はdangerを維持し、data-action-tone-conflictで識別する。通常操作へ変える場合は旧danger指定を除く。旧APIのみの利用はdata-variantと表示を維持し、新指定時のみdata-emphasis/data-toneを付与する。tertiaryはラベルに下線を付け、ネイティブのボタンやリンクとして動作する。危険操作の名称を明示し、認可・確認・復旧はアプリが担う。SplitButtonの主操作には両軸を伝搬し、ConfirmDialog/ConfirmPopoverは確定操作のみに任意のconfirmToneを指定できる。

IconButtonとToggleButtonで新しい軸を指定すると、無効時や処理中も選択状態を表示する。強制配色では枠線の太さとラベルの下線で強調度を表し、選択中は強調度の枠線を維持し、その内側に選択を示す線を表示する。ConfirmDialogを危険トーンで開いたときは、操作可能な取消ボタンにダイアログ内の初期フォーカスを置く。開いた後にトーンを変えても、その時点のフォーカスを保つ。

### FormField / FieldControl

「必須」「任意」はラベルの横に収まらなければ、一語のまま次の行に移ります。翻訳が欄より長い場合は欄内で折り返します。

`<ui-form-field controlId="name" label="申請名" [required]="true" hint="…" [error]="error()"><input uiFieldControl …></ui-form-field>`。FormFieldは一つのHTML標準input/select/textareaを扱い、FieldControlがid、required、aria-invalid、aria-describedbyを接続する。追加の説明IDは `describedBy`（空白区切り）に渡す。controlIdはアプリ内で一意、空白なしとする。labelは空にせず、input/select/textareaにuiFieldControlを付ける。値と入力イベントは標準HTML／Angular formsでアプリが所有する。checkbox/selectの選択状態も標準要素を使う。radioグループは後述RadioGroupを使う。複合コントロール、独自ControlValueAccessorは初版の範囲外。Angular formsとの接続は標準要素にformControl等を置ける構造で、初版試験はnative value/input/changeのみ。

FormFieldのhostへ `[hidden]="true"` を指定すると、チェックボックスのレイアウトを含めて非表示とし、入力はタブ順から外れる。入力のインスタンスは維持し、再表示時に値・選択状態を保持する。

入力形式や編集できない理由など、操作前に必要な情報は `hintPosition="before"` で入力欄の前に示します。ラベルは常に表示し、入力後に参照する補足には既定の `after` を使えます。エラーは該当する項目の近くに、訂正方法が分かる文言で表示します。補足の位置を切り替えても `aria-describedby` が参照するIDは変わりません。Checkbox・Switchの横並び配置では、ラベルと操作部を同じ行に置き、その上に補足を表示します。`labelPosition="above"` ではラベルと操作部の間に補足が入ります。

`[controlCharacters]="12"` はネイティブの入力欄と、該当する場合はSelect・Comboboxのアンカーの幅を文字数の目安で指定します。実際の幅は、配置先の余裕やネイティブ部品の最小寸法に従います。隣接する操作ボタン、補足文、選択済みの値、ポップアップ内の検索欄には適用しません。既定の `null` では幅を制限しません。値の検証や `maxLength` は用途に応じて指定します。Checkbox・Switch・Slider・Knobの寸法はプロファイルに従います。SliderとKnobでは補足の位置を指定できます。RadioGroup・MultiSelect・RangeSliderなど、fieldsetでまとめる部品は独自のラベルと補足の配置を維持します。`FieldHintPosition` 型はcore、forms、全件入口から読み込めます。

閲覧だけを目的とする場合は、通常のテキストやDescriptionsを使えます。一時的に編集できない場合は、理由と次にできる操作を画面上に明示します。入力の保持、エラーを表示する時機、最終検証は利用アプリが管理します。入力の意味や条件をプレースホルダーだけで伝えないでください。

### AsyncRegion

`<ui-async-region [state]="state()" [retryAvailable]="true" (retry)="reload()">…</ui-async-region>`。

`AsyncRegionState` は `{kind: 'ready'}` または `{kind: 'loading' | 'empty' | 'error' | 'refreshing' | 'partial' | 'stale'; message: string}`。loading/empty/errorでは本文をhiddenにし、ready/refreshing/partial/staleでは本文を残す。本文のインスタンスは作り直さず入力を維持する。partialは一部欠損、staleは既存結果を残した更新失敗。messageで欠損や影響を説明する。`retryAvailable`（既定false）、`retryBusy`（既定false）、`retryLabel`（既定「再試行」）、`retry` output。正常な独立領域をアプリが分ける。描画例外の隔離は保証しない。

### ExecutionStatus

`ExecutionStatus` は 0.8.0 から `angular/execution` で使えます。並行する処理を独立した単位に分け、処理ごとに一つの表示を置きます。読み取りだけの領域には `angular/async-region` の `AsyncRegion`、単発の保存結果には `ActionFeedback` を使えます。既存の `angular/notices` も使えます。

```html
<ui-execution-status [state]="job()" label="出張精算" [message]="explanation()"
  [allowed]="permissions()" (intent)="decide($event)">
  <p>東京から新大阪までの往復　28,900 円</p>
  <label>引き継ぎメモ <input class="ui-field-control"></label>
</ui-execution-status>
```

`state`、`label`、`message` は必須です。ラベルは操作対象、説明は判断の根拠、操作の影響、欠損や復旧方法を伝えます。業務文言はアプリ側で翻訳します。処理済み件数が正の場合はその件数も表示します。表示の切替で投影した入力欄を作り直しません。部品自身の操作ボタンがフォーカスを持ったまま消える場合は、その処理の状態表示へ戻します。投影した部品の削除や画面遷移時の復帰先はアプリ側で指定します。

| 状態 | `allowed` で許可できる操作 | 次の判断 |
| --- | --- | --- |
| `running`、`retrying` | なし | 進捗や結果を待つ。再試行中も処理済みの内容を残す |
| `review` | `approve`、`return` | 承認または差し戻しの意図を通知する |
| `approving`、`returning` | なし | 回答の確定を待つ。未処理のまま拒否されたと確認できた場合は `review` に戻せる |
| `failed`、`partial` | `retry` | 失敗が確定し、安全に再実行できる範囲だけ再試行する |
| `unknown` | `inspect` | 元の処理の結果を照会する |
| `checking` | なし | 照会で確定できなければ `unknown` に戻す |
| `succeeded`、`returned` | なし | 完了、または差し戻しが確定した。後着の応答で変更しない |

- `beginExecution(key, requestId)` は処理中の初期状態を返します。キーは空白だけの文字列を避け、要求番号はキーごとに単調増加する非負の安全な整数を使います。画面に戻ったときも古い番号を再利用しません。
- `executionActions(state, allowed)` は上表とアプリが許可した操作の共通部分を返します。`ExecutionStatus` の入力 `allowed` の既定は空です。関数には必ず配列を渡します。`intent` は `{key, requestId, sequence, action}`。アプリは受信時の最新状態と権限で `requestExecution(state, intent, allowed, nextRequestId)` を呼び、同じ参照が返れば送信しません。異なる場合は通信の前に新しい状態を反映します。処理先でも認可と重複防止が必要です。
- `receiveExecution(state, update)` に `{key, requestId, sequence, phase, completed}` を渡します。`sequence` は要求内で 1 から増える通番、`completed` は再試行をまたぐ累計です。差分を扱う場合はアプリで完全なスナップショットに変換します。別の要求、重複、逆順、件数の減少、許可されない遷移では同じ参照を返します。進捗を示す `running` は再試行中の表示を維持します。
- 通信が切れたときは `stopExecutionObservation(state, {key, requestId})` で、その要求が処理中の場合だけ `unknown` に移します。確定済みの結果、サーバーが発行した通番、成功分は保持されます。関数自体は通信に触れません。購読の終了と処理先での取消しはアプリが扱います。
- 照会用の `requestId` を更新しても、対象の `operationId` と `operation` は維持されます。承認の結果は `succeeded`、差し戻しの結果は `returned` を照合します。通信の中断や画面を閉じたことから成功・失敗・取消しを推測しません。

### InteractionSession

0.8.0 以降の `angular/interaction` は `MoveHandle`、`ResizeHandle`、`PanelRect`、`Splitter` と操作セッションの型・実装を公開します。既存の入口も利用できます。

- ボタンの `uiMoveHandle` と `uiResizeHandle` は `[target]` で指定した要素の矩形を、表示領域を基準に CSS ピクセルで扱います。`rectChange` でプレビューと取消しの復元を即時反映します。分割領域は同じ目的で `ratioChange` を使います。
- 自動配置と確定済みの矩形を区別したい場合は、ハンドルの読み取り専用シグナル `previewRect()` を表示に使い、`null` の間は確定済みの値または CSS の自動配置に戻します。親から配置を初期化するときは `[uiHandleRevision]` の値を更新すると、同じ要素が同じ座標に戻る場合でも前の操作を無効にできます。プレビューのたびには更新しません。
- 矢印キーはその都度確定します。ハンドルでは Shift で移動量が増えます。分割領域は Home と End で両端に移動できます。Space の後は仮調整になり、Enter で確定、Escape で取消しです。仮調整中以外の分割領域の Enter は従来どおり折り畳み・展開に使います。
- ドラッグは同じポインターを離したときに確定します。Escape、捕捉の喪失、`pointercancel`、フォーカス喪失、操作の無効化で元の値に戻します。外部からの差し替えを上書きしません。分割方向の変更時は表示中の比率を保ちます。破棄時に復元や確定の出力はないため、画面をまたぐ値はアプリで確定済みの値と分けて保持します。
- 開始値と異なる場合だけ `rectCommitted` または `ratioCommitted` で `{phase: 'commit', id, source, initial, value}` を一度通知します。保存が必要な場合はここからのみ要求します。`source` は `pointer`、`keyboard`、`button`。折り畳みの変更は `collapsedChange` で受けます。
- 独自の編集では `new InteractionSession<T>(equal?)` に不変の値を渡します。比較の既定は `Object.is`。開始は `begin(source, initial)`、変更は `preview(id, value)`、終了は `commit(id)` または `cancel(id, reason)` です。`active` で暫定値を読めます。取消し時の `initial` が復元先です。開始できない場合と確定する差分がない場合は `null`、古い ID の変更は `false`、終了は `null` です。`dispose()` 後は再開できません。操作 ID は画面内の識別用で、保存の要求番号とは別に管理します。

### ActionFeedback

`<ui-action-feedback [state]="feedback()" recoveryLabel="元に戻す" (recover)="undo()" />`。

`ActionFeedbackState` は `{kind: 'idle'}` または `{kind: 'success' | 'error' | 'unknown' | 'warning'; message: string}`。結果不明を成功・失敗として表示しない。warningで不可逆操作の対象・影響を事前説明できる。`recoveryLabel` が空なら復旧操作を表示しない。`recoveryBusy`、`recoveryDisabled` は既定false、`recover` output。Undoは実際に復元できる場合だけアプリが接続する。障害のメッセージを自動で消さない。

AsyncRegionとActionFeedbackは、初期のready/idleでも空のlive regionを保持し、状態更新時にそのテキストを変更する。視覚表示は同じメッセージを表示する。支援技術による実際の読み上げは初版の自動試験だけでは確認できない。

### RadioGroup / RadioOption

`<ui-radio-group name="priority" label="優先度" [value]="priority()" (valueChange)="priority.set($event)" [required]="true" hint="…" [error]="error()">` 内で `<label class="ui-radio-option"><input uiRadioOption value="normal">通常</label>` を投影する。native fieldset/legendと同じnameのradioを使う。`name` はアプリ内で一意、空白なし、labelは空にしない。valueはstring|null、valueChangeはstring。disabledをグループまたは個別RadioOptionに指定できる。値と検証の所有者はアプリで、ネイティブの矢印キー選択を使う。

少数の候補を見比べる場合、各ラベルに `ui-radio-option--choice` を追加できます。横並びでは同じ幅になり、選択中の枠とキーボードフォーカスの外枠を分けて表示します。標準のラジオボタンは残ります。長い説明や文字拡大で収まらない場合はグループ全体を縦に並べます。通常のラベルにこのクラスは不要です。

```html
<ui-radio-group name="visit" label="参加日" direction="horizontal" [value]="day()" (valueChange)="day.set($event)">
  <label class="ui-radio-option ui-radio-option--choice"><input uiRadioOption value="12">8月12日</label>
  <label class="ui-radio-option ui-radio-option--choice"><input uiRadioOption value="13">8月13日</label>
</ui-radio-group>
```

### Navigation / Breadcrumb / NavigationItem

`<nav uiNavigation label="主要画面">`へnative ul/li/linkを投影する。`direction='horizontal'|'vertical'`、`narrow='wrap'|'scroll'`で方向と狭幅時の配置を指定する。アイコンもリンク内へ投影できる。Navigationはlabel必須、Breadcrumbは既定label「パンくず」。`<a uiNavigationItem href="…" [currentPage]="true">` は現在地をaria-current="page"で示す。リンク先と現在のページはアプリが決定する。Angular Routerとの合成は未検証。

Breadcrumbは従来のnative ol/li投影、または`items: readonly BreadcrumbItem[]`を選ぶ。項目は一意なid/labelと任意のhref/current、currentは最大1件、省略時は最後。`separator`は装飾、`maxItems`は3以上の整数で折畳み操作を含む表示件数、`expanded/expandedChange`で中間階層を開閉する。折畳みはリンクを破棄せずnative detailsへ入れ、全階層へ到達できる。hrefなしの現在地はspan。実行可能なjavascript/data/vbscript URLと空URLを拒否する。

リンク文字は`color.link`を使い、主操作背景の`color.action`と分離する。通常の透明背景ではsurface／background上へ配置し、hover／現在地の背景にはbackgroundを使用する。部品側でlist itemとリンクの幅を制御し、長い日本語・連続英字を折り返す。文言の短縮・省略やoverflowの隠蔽を利用側に要求しない。

### Tabs / TabPanel

`<ui-tabs label="申請の情報" [selected]="panelId()" (selectedChange)="panelId.set($event)"><ui-tab-panel panelId="summary" label="概要">…</ui-tab-panel>…</ui-tabs>`。panelIdはアプリ内で一意で、空白や自動生成tab IDとの衝突を拒否する。selectedは空なら最初の有効panel、指定する場合は存在するpanelId。個別disabledを飛ばし、指定panelがdisabledなら最初の有効panelを表示する。選択値自体の更新はアプリが行う。

`orientation='horizontal'|'vertical'`（既定horizontal）、`scrollable`（既定false）はtablist内の局所scroll。横方向のscrollでは長いtabラベルも一行で保ち、行高を他tabへ波及させない。手動アクティベーションで横は左右（RTL反転）、縦は上下、Home/Endはfocusだけ、Enter/Space/クリックは選択。Tabは表示panelへ移る。パネルはhiddenで入力のインスタンスを保持し、入れ子のTabsは所有するTabPanelだけを扱う。

TabPanelの`closable`（既定false）とTabsの`closeRequested: string`はDeleteまたは選択中の閉じる操作でidを返す。アプリが未保存判断を行い、panelデータとselectedを同時に更新する。`reorderable/orderChange`はAlt＋方向キーまたは前後の操作で新しいid順を返し、アプリは`@for(...;track panelId)`で実データを並べ替える。ライブラリは入力を再生成しない。`allowEmpty`（既定false）、`focusFallback: HTMLElement|null`は最後のpanel除去と退避先の明示に使う。空になった時はtablistと選択中の操作を表示せず、指定した退避先へfocusを移す。動的除去/disabledで自前focusが失われた際は次/前の有効tabへ移す。別領域にあるfocusは奪わない。

選択中タブの文字と下線は`color.tab-selected`、タブの背景はsurfaceを使う。文字／背景のコントラストを検証し、ボタンの背景色へ結び付けない。

### Disclosure

`<ui-disclosure title="詳細条件" [open]="expanded()" (openChange)="expanded.set($event)">…</ui-disclosure>`。native details/summaryを使う。title必須、openは既定false。開閉状態の所有者はアプリ。HTML標準のキーボード操作を維持する。

内容にフォーカスがある状態で閉じると、非表示にする前に `summary` にフォーカスを戻す。投影されたフォームを開閉のたびに作り直さない。`angular/motion` の `DisclosureMotion` を読み込むと `[uiMotion]` に `'standard'`、`'spring'`、`'none'` を指定できる。再指定時は表示中の高さから動かす。開く途中に内容へフォーカスが移ると、入力をすぐに操作できるよう全体を表示する。ばねの揺れ幅は最大でも画面の高さを基準とし、閉じ切った後に再び開かない。

TabsとDisclosureのhostに `[hidden]="true"` を指定すると、表示とキーボードのタブ順から外れる。再表示しても入力値と選択・開閉状態を保持する。

### SideNav / NavigationRail / BottomNavigation / Dock

`<ui-side-nav>`（同じ実装の`ui-navigation-rail`）は必須`navId/label`、`items: readonly NavigationNode[]`、`current`、`expandedIds/expandedIdsChange`、`collapsed/collapsedChange`、任意の正のpixel `width`、`selected: NavigationNode`を持つ。NavigationNodeはid/label、任意のhref/icon/description/disabled/visible/再帰children。IDは全階層で一意、循環を拒否する。native nav/list/details/summaryとリンクを使い、menu-widgetの矢印操作をサイトリンクへ強制しない。親にもhrefがあれば開いた階層内に親へのリンクを表示する。disabledの親はUI展開を拒否し、disabledのリンクは説明可能なまま遷移を拒否する。visible=falseの階層は表示しない。

widthは展開時の幅、省略時はsize.sidebar。全体の折畳みはsize.navigation-railへ切り替え、開いていた階層を記憶する。アイコン/頭文字の表示でも完全なラベルを保つ。折畳み中に親summaryを選ぶとナビを展開してその親を開く。外部collapse/親の終了/項目除去では自前focusだけを残った親summaryまたは折畳み操作へ退避する。

`<ui-bottom-navigation>`（`ui-dock`）は必須label、items/current、`showLabels=true`、`fixed=false`、物理`edge='top'|'bottom'|'left'|'right'`、selectedを持つ。項目は同じNavigationNodeの平坦な移動先で、children付き入力はエラーとしてSideNavへ誘導する。ラベル非表示でもリンクの名前を残し、左右端は縦配置、上下端は横配置で局所scrollする。固定領域が本文を覆わない余白はアプリの画面構成で確保する。URL遷移、現在地、Router、履歴はアプリが所有する。

### AnchorNavigation

`<ui-anchor-navigation>`には`label`と`items: readonly AnchorNavigationItem[]`を指定する。各項目は`id`、`label`、移動先のDOM要素または`null`を表す`target`、任意の`children`を持つ。IDは全階層で一意にする。平坦な項目は従来どおり折り返して配置され、子項目は入れ子のリストに表示される。目次の見出しや開閉操作に付けたIDを`labelledBy`へ渡すと、その文言で目次を識別できる。項目の文言は移動先の見出しとそろえる。移動先は同一文書内でHTMLのIDを持ち、`scrollRoot`がある場合はその内部に置く。移動先が未設定・非表示・`inert`・文書から切断のいずれかであればリンクを無効にし、ラベルを表示する。標準の`href`を使用し、修飾キー付きクリックはブラウザーに委ねる。

`scrollRoot: HTMLElement | null`、非負のピクセル値`offset=0`、`position: 'static' | 'sticky' | 'fixed'`、`behavior: 'auto' | 'smooth'`、`updateHash=true`を指定できる。子項目でも`currentChange`と`selected`を受け取れる。

通常のクリックはtargetへ実scrollし、見出しへfocusし、必要なら元のhistory.stateを保ってhashを更新する。offsetはscroll-margin-block-startへ接続し、移動と現在位置はscrollportのscroll-padding-block-start（比率・calcを含む）も合わせる。local rootのscrollTopにも同じ余白を反映する。reduced motion時はsmoothを使わない。scroll/resize/targetの表示/根dir/profile/style変更で現在位置を追跡する。stickyはhost自体を直近scroll領域内に配置する。破棄/対象変更で自前のmargin/tabindexだけを元へ戻し、その間のアプリ変更を上書きしない。CSS値の保存・所有判定・復元は!importantの優先度も含める。固定領域の予約余白、業務上の現在地解釈、URL同期の追加制約はアプリが決める。windowの移動では画面がhtmlのscroll-padding-block-startを設定する。デモはResizeObserverで実ナビ高さを予約し、static/破棄時に自分の値だけ復元する。local scrollRootのoffsetは実際のレイアウトに合わせる。

### Menubar / MegaMenu

`<ui-menubar>`は必須controlId/label、`items: readonly MenuItem[]`、itemsChange/selected、`disabled=false`、`closeOnSelect=true`を持つ。常時見えるrootは横方向のroving focus、rootのcommand/check/radioと再帰Menuを組み合わせる。rootのgroup/separatorは拒否し、popupのchildrenに置く。子popupを持つrootはtype=itemとし、checkbox/radioの選択項目はpopup内に置く。disabled項目はfocusで説明を確認でき、実行を拒否する。選択はrootを含むid pathとitemを返す。itemsChangeはcheck/radioの新しいdataであり、実行成功を意味しない。

rootの左右（RTL反転）/Home/End/typeahead、popupの上下/Enter/Space、前方キーによる子展開、後方/Escapeによる親へのfocus復帰を接続する。popup内のleafで前方キーを押すと次rootへ移り、そこにpopupがあれば最初の項目へ入る。最上位popupで後方キーは前root。rootとpopupのTab/Shift+Tabで全popupを閉じ、Menubar全体の外へ退出する。root移動直後の`tabindex`描画待ちにも依存しない。root間や深い階層の連続キー、項目除去時の自前focusを検証する。既存Menuの`menubar/rootNavigation`と`openMenu/dismiss/focusTrigger`はこの合成にも使う。

`<ui-mega-menu>`は実anchorを使うnative popupで、Popover共通契約（controlId/anchor/open/trigger/placement/busy/終了理由/保留/対象喪失）を継承する。必須label、`groups: readonly MegaMenuGroup[]`（group=id/label/description/items）、正の整数`columns=3`、current、closeOnSelect=true、closeLabel、selectedを追加する。各groupの見出し/説明、native links/detailsによる子階層と親リンクを実描画し、size.mega-menu/size.navigation-columnで最大列数と折返しを決める。通常のサイト移動なので矢印によるmenu操作を強制しない。Tabで全リンクとsummaryへ到達し、外側/終了時のfocusは共通popupが管理する。遷移先とcurrentの更新はアプリへ返す。通常リンクの移動先がfocusを受け取る場合はnative遷移を優先し、Escape/取消では起動要素へ戻す。

### CommandPalette

`<ui-command-palette>`は必須controlId/label、`commands: readonly PaletteCommand[]`、open/openChange、query/queryChange、recentIds/historyChange、正の整数historyLimit=10を持つ。PaletteCommandは一意id/label、任意description/group/keywords/shortcut/disabled/visible/icon。検索語を空白で分割し、label/description/group/keywordsすべてを対象にAND検索する。groupをまとめ、検索が空なら最近呼び出した項目を優先する。履歴は呼出し履歴であり成功した業務処理の履歴と断定しない。永続化はアプリが行う。

native modal Dialogと入力focusを維持するcombobox/listbox、group名と候補説明を使う。上下は候補移動、EnterはcommandRequested、disabledは表示して実行を拒否する。defaultPrevented/IME変換中のキーは処理しない。検索draftと同じnative editorをclose/reopenや候補差替えでも保持する。busy/error/busyLabel/retryLabelを接続し、busy中の再要求を抑止、エラー後は選択と検索を保って再試行する。エラーの先頭を検索領域の下に表示し、長い本文はキーボードで局所スクロールして読める。再試行へのTab経路を保ち、エラー応答で検索focusや入力を移さない。自前focusの再試行buttonを要求後に除去する前に、保持した検索欄へfocusを戻す。closeRequested/completedはDialogの終了保留/結果、`close()`は取消、`complete(value)`はアプリ結果を返す。closeOnSelectは既定falseで、既定では実行要求だけで閉じない。明示trueは即時完了できるアプリ操作に限って接続する。closeOnOutsideClick=false、size=largeが既定。searchLabel/resultsLabel/defaultGroup/emptyLabelも差替え可能。アプリ補助操作は内容投影でDialog内へ置ける。

`shortcut: string|null=null`は開くキーの明示opt-in、`shortcutScope: HTMLElement|null`は監視範囲（既定は同じOverlayHost、なければbody）。Control/Alt/Metaのどれかを含む厳密な修飾キーと文字/数字/F1..12/Enter/Space/方向キーの組合せを使う（例Control+k、Meta+Shift+k）。Shiftだけ、重複修飾子、曖昧なCtrl等は拒否する。候補のshortcutはpaletteが開いている間だけ実行する。通常の入力、既に処理したキー、IME、repeat、別modalの外側にあるpaletteは横取りしない。画面固有のショートカット衝突、OS/SR予約キー、実コマンドとbackend結果はアプリが確認する。全ショートカットに表示上の操作経路も残す。

狭幅・拡大ではDialog見出しを閉じる操作と折り返し、検索label/input/statusを内部スクロール中も固定する。開く・矢印移動・エラー・再検索の描画後に、選択中の操作名を検索領域の実高さに合わせて表示する。長い説明やshortcutの下端だけを表示して操作名を隠さない。文字サイズ変更はResizeObserverへ接続し、破棄ではobserverと予約した描画処理を解除する。

### Dialog

`<dialog uiDialog label="申請の削除" [open]="dialogOpen()" (openChange)="dialogOpen.set($event)">…</dialog>`。native dialog上のcomponentでshowModal/closeを接続し、背景操作の抑止とフォーカス管理はブラウザーのmodal dialogを使用する。label必須。cancelled/closed outputでEscapeと閉じる動作を受け取る。アプリに閉じるボタンを置き、openをfalseへ更新する。SSR/hydration、多重モーダルは未検証。

### DataTable / TableContainer

`<ui-table-container label="申請の一覧表"><table uiTable caption="申請一覧"><thead>…</thead><tbody>…</tbody></table></ui-table-container>`。captionと領域labelは必須。thのscope、ソートのaria-sort、各行のキー、セルの意味、欠損を「未取得」と示す責任はアプリ。ソートや行選択を基盤が自動実装するとは扱わない。横スクロールは表の領域内に収め、キーボードからも領域へフォーカスできる。

### Pagination

`<ui-pagination [page]="page()" [totalPages]="totalPages()" (pageChange)="page.set($event)" label="申請一覧のページ" />`。pageは1以上、totalPagesは0以上のsafe integer。totalPages>0ではpage<=totalPages、既知の0件ではpage=1を渡す。範囲外や不明な数値は『ページ情報を表示できません』と示して操作を抑止する。取得前の総頁数を0に置き換えず、AsyncRegion等で状態を分ける。disabledは既定false。前後操作と現在頁／総頁を示し、全頁分のボタンを大量生成しない。

## 共通ライブラリの拡張

以下は拡張部品の公開APIと利用上の制約です。

Angular 入力部品を使うアプリは同じ版の `@angular/forms` を導入します。アイコンは生成された Lucide の図形データを使用します。[利用ガイド](ui-library-consumer-guide.ja.md#アイコンの登録)

### DataTableView と Pagination

`columnFilters=true`では「列で絞り込む」を初期状態で閉じて表示します。適用中の列数は閉じたまま確認でき、開閉で条件と未確定の入力を保持します。非表示列に条件が残る場合も同じ領域で解除できます。固定見出しには列条件を置かず、データ行との重なりを防ぎます。

既存の`table[uiTable]`（native HTMLのDataTable adapter）に加えて、列とレコードを渡す`<ui-data-table>`（DataTableView）を提供します。`rows`、`columns`、`keyField`、`tableId`、`caption`は必須です。行キーは一意な文字列または有限の数値、列IDは一意な非空文字列とします。欠損、無効な数値／日付、0とfalseを区別します。欠損は両ソート方向で最後へ置きます。

`TableColumn<T>`は`id/field/header/type/format/sortable/filterable/options/width/minWidth/maxWidth/pinned`。`TableState`は`page/pageSize/search/sort/filters/columnOrder/hiddenColumns/columnWidths/pinnedColumns`を持ち、`createTableState()`で初期化します。状態は`state` inputと`stateChange` outputでアプリが保持し、永続化／復元へ接続します。部品はHTTPやlocalStorageへ書き込みません。

- `sortable/sortMode`はOFF／単一／複数ソート。昇順→降順→解除の順で循環します。
- `columnFilters/globalSearch/searchColumns`は列の文字・数値・日付・選択肢条件と対象列を指定した全体検索。`TableFilter`はAND/ORと複数条件を表現します。未入力の比較は条件として実行せず、選んだ演算子を保持します。現UIでは列条件を追加・削除し、複数条件をAND/ORで編集できます。
- `pagination/pageSizeOptions`はページ操作と件数。clientの絞込みでページ数が減れば有効なページへ補正して状態を返します。`mode='server'`では供給された行へローカル検索／ソート／ページ分割をせず、状態を返します。totalItemsはアプリが供給します。
- `autoWidth/autoFit='content'|'available'`は内容／領域に合わせた幅。DOMで測った幅を上下限へ収め、収まり切らないときは表領域内でスクロールします。`resizableColumns`のスライダーはpointerとキーボードで操作できます。
- `stickyHeader/columnControls`は固定見出し、表示・順序・左右固定・幅・リセットの設定。左右固定はRTLにも論理方向で適用します。最後の一列はUIから隠せません。
- `selectionMode/selectedKeys/selectedKeysChange/rowSelectable/selectAllScope`はnative checkbox/radioで選択します。選択不可行を除外し、他ページの選択を保持します。serverの全選択対象は供給されたページです。
- `expandedKeys/expandedKeysChange/rowActions/rowAction`は詳細表示と操作。詳細は同じDOMをhiddenにし、そのページに留まる間の入力を保持します。アプリが別ページへ移した行の入力保持はアプリが所有します。
- `striped/borders/hoverRows/rowSpacing/wrapCells/ellipsis`と`dataState/retryAvailable/retry`は表示と取得・更新・失敗・部分欠損。busyはqueryと選択を抑止し、前回の内容を残します。部分欠損で安全に実行できる業務操作はアプリが決めます。

セルは`<ng-template uiTableCell="amount" [uiTableTemplateOf]="rows" let-row let-value="value">`、詳細は`uiTableDetail`で差し替えます。`uiTableTemplateOf`はtemplate contextの型推論に使います。アプリはTableTemplateもimportします。

Paginationは既存の`page/totalPages/pageChange`に加え`totalItems/pageSize/pageSizeOptions/pageSizeChange/showFirstLast/busy/disabled/label`を受け取ります。既知の件数から総ページ数を計算し、先頭／前／次／末尾の境界と無効な設定を抑止します。件数変更に伴うサーバー取得やページ状態の保存はアプリの責任です。

### フォームと候補入力

TextInput、Textarea、NumberInput、PasswordInput、SearchInput、Checkbox、Switch、Select、MultiSelect、Comboboxはnative要素を使うControlValueAccessorです。`controlId`と`label`は必須です。単体表示のSelectで`labelledBy`を指定した場合は`label`を省略できます。共通で`hint/error/required/disabled/busy/readonly/value/valueChange/name`を持ちます。`[formControl]`／`formControlName`または制御された`value/valueChange`を使い、同じ部品で二つの値の所有者を併用しません。`writeValue`でアプリへ値を返さず、disabled・readonly・busyでは編集を抑止します。表示エラーの文言と表示時機、送信時の最終検証はアプリが所有します。FormFieldで表示するCVAにはlabelPositionも接続し、native fieldsetの選択群はlegendとdirectionを使います。

- TextInput: placeholder、maxLength、autocomplete、inputMode、clearable、showCount。文字数とmaxlengthはネイティブのUTF-16単位で扱います。`inputMode="numeric"` などを指定しても値は文字列のままで、先頭のゼロを保持します。既定の `null` ではブラウザーに入力モードの選択を任せます。`TextInputMode` 型はformsまたは全件入口から読み込めます。
- Textarea: rows、autoResize、maxHeight、maxLength、showCount、placeholder、autocomplete、inputMode。autocompleteとinputModeの属性は既定で付与しません。最大高さを超えた内容は内部でスクロールし、手動拡大も許可します。autoResizeは入力/CVA更新だけでなく幅、profile、hidden復帰も再計算します。
- NumberInput: min/max/step/fractionDigits/grouping/locale/unit。編集はnative number、桁区切りと小数桁は補助表示へ適用します。CVA validatorは範囲・刻み・必須とbadInputを扱い、範囲変更時も再検証します。無効な数値ドラフトで古い値を有効扱いしません。
- PasswordInput: autocomplete、表示切替とアプリが渡すstrength。強度の安全性を部品が保証したとは扱いません。
- SearchInput: debounceMs、loading、suggestions/suggestionsQuery/suggestionsRequestId、`searchRequest:{query,requestId}`。入力値は即時更新し、待ち時間後は最新語を一度返します。Enter／検索ボタンは待機を取消して即時に返し、IME変換Enterは処理しません。native searchイベントとの衝突を避けた出力名です。非同期応答はqueryとrequestIdの両方を渡し、同じ語に戻った場合も新しいIDを待ちます。同値CVA resetは応答と待機を無効にします。静的候補だけはsuggestionsRequestId=nullにします。クリア操作の名前は「検索語をクリア」で、aria-controlsで対象の入力を示します。
- Checkbox: boolとindeterminate。Switch: bool、busy、native role=switch。操作後の値とCVA touchedを接続します。
- Select: optionsのlabel/value/disabled/group、placeholder、clearable。標準select/optgroupを使います。未選択の標準文言は `uiFoundation.select.noSelection` で指定します。一つの部品だけ変える場合は `placeholder` を指定できます。矢印は装飾としてnative selectの論理終端に配置し、文字領域と端余白を分けます。
- MultiSelect／`ui-checkbox-group`: options、searchable、showSelectAll、maxSelected、選択済み表示と個別解除、direction=vertical/horizontal、columns。検索で見えなくなった選択を保ち、無効／削除済みの選択も個別解除できます。group外へのfocusoutは`updateOn:'blur'`へ通知します。
- Combobox: options、freeInput、loading、placeholder、`queryChange:{query,requestId}`、optionsQuery／optionsRequestId。非同期のアプリは応答に両方の識別情報を付け、同じ検索語の古い応答も選択させません。非自由入力の編集で古い選択をnullへ戻し、未確定ドラフトはvalidatorでinvalid。外部resetは同値でもドラフトを初期化します。矢印/Home/End/Enter/Escape/Tabとaria-activedescendantを接続し、無効候補とIME Enterを避けます。`ng-template[uiComboboxOption]`のtyped contextは`$implicit:SelectOption`、active/selected。候補templateは表示内容だけに使い、入れ子の別操作を置きません。native popoverとOverlayRegistry、placementとviewport反転/クランプを使い、native modal内にも留めます。最初のEscapeは候補、その後のEscapeはDialogへ届きます。Tab/outside/選択で同期して登録を解除し、入力focusを別の操作から奪いません。

FormLayout（`[uiFormLayout]`）はcolumns、direction、gap=none/compact/normal/wide、labelPosition=above/inline、labelWidth（正のpx、nullはsize.form-label）を持ちます。FormFieldのlabelPosition=inherit/above/inlineは既定でlayoutを継承し、inline幅は入力を保つため領域の40%まで、viewport 40rem以下では文字入力を縦に戻します。native checkboxは明示above/inlineも指定できます。InputGroupは前後の`uiInputBefore/uiInputAfter`とconnected、FormErrorSummaryはerrors（controlId/label/message）とvisible/titleを受け取り、navigateを通知し、表示済みのネイティブ入力欄にフォーカスを移します。遷移先や閉じた領域に入力欄がある場合は、利用アプリが表示を切り替えてからフォーカスを移してください。複数項目の訂正が必要な場合は、送信の試行後に概要から各項目へ移動できるようにします。FormGroupはgroupId/label/hint/disabledと同じlayout設定を持つnative fieldset/legendです。disabledはnative子操作を無効にし、値を消しません。Angularのvalidationからも除外する場合はアプリがFormGroup.disable()を使います。他の入力カテゴリは[コンポーネント一覧](components.ja.md)から参照できます。

### 構造化入力とフォーム操作

MaskedInput、OTPInput、TagInputも共通CVAに接続します。書式/未確定draftのvalidatorと表示説明を持ち、業務検証と実送信はアプリが所有します。利用側はAngular formsの値をシリアライズします。

- MaskedInput: mask（必須、9=ASCII数字、A=Unicode文字、*=文字またはASCII数字、バックスラッシュでliteralをescape）、placeholderCharacter（1グラフェム）、showPlaceholders、clearIncompleteOnBlur、autocomplete。CVA値は区切りを含まないraw string、native inputは書式付き文字列です。native FormDataは表示文字列を読むため、raw値を送る場合はCVA値を使います。未入力部分はplaceholder/書式の説明として示し、値へ混入させません。途中の値は保持し、明示clearIncompleteOnBlur=trueだけが離脱時に消します。不正文字/超過はdraftに残し、前の受理値でvalidを偽装しません。固定区切りの削除/再入力とcaret、Unicode/IME、CVAの同値resetを扱います。1〜128 slots、256 partsまで。書式変更時も値を捨てず再検証します。
- OTPInput: digits=1..64（既定6）、kind=numeric/alphanumeric（ASCII英数字）、stripPasteSeparators（既定false）。native text/inputmode/patternとautocomplete=one-time-codeを使います。先頭0、全コードの貼付けを保ち、超過/文字種違いも切り詰めません。明示設定した貼付けだけ空白・ハイフンを除きます。OSからの自動入力と認証成否はこのDOM/操作検証の範囲に含めません。
- TagInput／ui-token-input: readonly string[]、options、freeInput、allowDuplicates、caseSensitive、maxTokens（nullまたは0以上の整数）。native editor/datalist、追加/個別削除を使います。重複/候補外/上限で拒否したdraftと、復元された不正なcollectionは残して修正できます。未追加のdraftもvalidatorで区別し、resetがdraftを消します。collectionのrequiredを検証し、空のeditorへnative requiredを付けません。削除前はeditorへfocusを残します。データ更新の結果はアプリから受け取ります。
- RadioGroup: name/label/value/valueChange/required/disabled/hint/errorとdirection。CVAまたは制御された値で初期選択を渡し、各input[uiRadioOption]のvalue/disabledを使います。native矢印で無効候補を飛ばし、グループ退出をtouchedへ接続します。CVA reset後の値はFormControlのnullable/nonNullableとアプリのreset値に従います。
- FormActions: native submit/reset/cancel、formId（外部formとの関連）、busy/disabled、showSubmit/showReset/showCancel、各label、direction/align、groupのlabel。cancelledは意思表示です。native resetはAngular FormGroupDirective/アプリのreset契約へ届きます。busyで各操作と投影したclickを抑止し、組込み操作のfocusを自領域へ留め、完了後は同じ操作へ戻します。外部focusは奪いません。投影した追加操作のdisabled表示/フォーム対象は利用側が接続します。保存成功・戻る先・取消の結果を部品で先取りしません。通常の申請フォームで一括消去が不要なら `[showReset]="false"` を指定します。リセットを提供する場合は消える範囲を明示し、主操作の近くに誤って押しやすい形で置かないでください。

一次資料: [HTML autofill](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill)、[APG Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/)。

### Calendar と日付入力

日付は`YYYY-MM-DD`、月は`YYYY-MM`、年は文字列、時刻は`HH:mm[:ss]`。日付だけの値を地域時刻へ変換しません。CalendarとDatePickerはmin/max、disabledDates/dateDisabled、weekStartsOn（0～6）、localeを受け取ります。Calendarはvalue/CVA、today、initialMonth、displayMonth/monthChange、view=month/year、selectedDatesと`ng-template[uiCalendarDay]`を持ちます。日セルのcontextはdate（$implicit）/day/inMonth/selected/disabled。日セル内に別の操作要素を入れず、選択操作はCalendarに任せます。

Calendarの`today`とDateRangePickerの`initialMonth`を省略した場合は、部品作成時の端末ローカル日付／月を使用します。午前0時をまたいでも自動で選択や表示月を変更しません。業務のタイムゾーンや日付更新が必要なアプリは明示値を渡します。localeは表示書式だけを変更し、確定済みcivil値と日付演算はタイムゾーンでずれません。

Calendarの日付は一つのタブ停止を持つgrid。左右／上下、Home/End、PageUp/PageDown、Shift+PageUp/PageDownで日・週・月・年を移動します。選択不可日はfocusで確認でき、確定はできません。狭幅・文字拡大時は日付一覧の名前付き領域で横スクロールし、数字を分割しません。初期focus・キー移動の後は対象日を表示領域へ収め、RTLでも確定前に日付を確認できます。前月・次月・年の月ボタンで切り替える際は、そのボタンのfocusを保ちながら新しい日付のtab-entryを表示領域へ収めます。追加の日セル情報は`dayDescription(date)`でも伝え、日付ボタンの名前に含めます。DatePickerのnative dialogを開くと選択日へfocusを置き、Escapeまたは確定後に起動ボタンへ戻します。ネイティブdialogは同じプロファイル／RTLスコープ内に残します。

DatePicker/DateRangePickerの`inputFormat`変更時に未確定の不正入力がある場合は、その入力と表示中の書式を保持します。有効な修復入力、明示reset/clear、カレンダー選択で新書式へ移り、書式変更だけでinvalidを解除しません。期間入力は内部の両端のvalidatorを親フォームへ伝え、部分入力がある間は確定済みの期間を保持して親をinvalidにします。preset/clear/reset/カレンダー選択で修復できます。日時の刻みはmin（未指定時はcivil epoch）を起点に日付と時刻の両方で計算します。

DatePickerの`inputFormat`はnative、yyyy-MM-dd、yyyy/MM/dd、dd/MM/yyyy、MM/dd/yyyy。手動書式は明示して解析し、地域から曖昧な順序を推測しません。無効ドラフトは表示を残してvalidatorをinvalidにし、clear/resetで復旧できます。`format`は補助表示のlocale/iso。TimePickerはseconds/stepSeconds/hourFormat=12|24/timeAllowedを持ち、刻みと時間範囲を検証します。DateTimePickerはtimeZoneを明示し、native datetime-local文字列を保持します。Instantへの変換、DSTの重複／欠落時刻の業務上の扱いはアプリが所有し、部品は暗黙変換しません。MonthPicker/YearPickerはmin/maxとclearを持ちます。日付・時刻の補助説明が空のときは説明要素を描画せず、入力の間隔だけを保ちます。

DateRangePickerの値は`{start,end}`。min/max、maxDays（両端を含む）、disabledDates/dateDisabled、presets、months、weekStartsOn、locale、initialMonth、clearableを受け取ります。順序、期間上限、期間内部の選択不可日を検証し、入力を保持します。複数月の起点を連動し、開始／終了の選択先を明示します。Schedulerの資源・予定移動は別要求です。

### GridList と Icon

GridListはitems/keyField/labelField/controlId/labelと、`ng-template uiGridItem [uiGridItemOf]="items"`を受け取ります。contextはitem（$implicit）/index/selected。columns=nullは実際の領域幅と意味トークンsize.grid-itemで列数を計算し、columns/maxColumns/minimumItemWidth/itemSize/gap/breakpointsで配置を制御します。breakpointsは`{minWidth,columns}`の領域幅条件です。selectionMode、selectedKeys/selectedKeysChange、itemSelectable、showSelectAll、busy/disabled、emptyMessageを持ちます。選択はnative checkbox/radio。busyは部品の選択操作を抑止し、投影した業務操作はアプリが接続します。

Iconはname、size=small/medium/large、severity、decorative、label。装飾アイコンは支援技術から隠し、意味を持つものはlabelを必須とします。`provideUiIcons()` で基本の12種類を登録します。ルートで使うアイコンだけを登録するには、各アイコンの形状をまとめて `selected(...shapes)` に渡します。Lucide 自体のディレクティブやプロバイダーと登録や描画設定を共有する場合は、連携を有効にし、利用ガイドに示す順序でプロバイダーを登録してください。表示された SVG のパスを確認します。 [アイコンの登録](ui-library-consumer-guide.ja.md#アイコンの登録)

### Cardと領域

`<ui-card cardId="record" title="申請内容" [collapsible]="true" [(collapsed)]="folded">`。`showHeader/showBody/showFooter/showMedia/showActions`はそれぞれの領域をhiddenで制御します。`orientation=vertical|horizontal`、`appearance=outlined|plain|raised`、`padding=none|compact|normal`、`title/subtitle/label`、`loading/loadingLabel`を持ちます。折り畳み・非表示・読込みで入力のインスタンスを維持し、操作中の領域が消えると展開操作またはarticleへfocusを移します。loadingは本文の業務操作を自動で無効にしません。アプリが取得状態の意味に合わせて操作を設定します。

`ui-card-header/body/footer/media/actions`の投影部品は`align=start|center|end`と`padding`を受け取ります。代わりに`<ng-template uiCardTemplate="header|body|footer|media|actions" let-context>`で各領域を差し替えられます。一領域に一テンプレート、contextはtitle/subtitle/collapsed/loading。同じ領域のテンプレートがある場合はそのテンプレートを使います。CardTemplateと投影部品をconsumerのimportsに含めます。Card全体で一つの内側余白を取り、表示する領域間に同じ間隔を置きます。空の領域と空の読込み説明は余白を取りません。非表示・折り畳み時も投影した入力DOMは保持します。

### MenuとOverlay

`Menu` とその型は `angular/navigation-menus` から読み込みます。0.10.1 では `OverlayHost`、`OverlayRegistry`、`OverlayPlacement`、`OverlayCloseReason` を `angular/overlay` から名前付きで読み込みます。

Menuは`ui-menu/ui-dropdown-menu/ui-context-menu`。`menuId/label`必須、`items`は一意のidを持つ再帰MenuItemで、type=item|checkbox|radio|group|separator、label/icon/disabled/visible/checked/radioGroup/value/childrenを受け取ります。選択は`selected:{item,path}`、チェック変更は`itemsChange`。`open/openChange`、`trigger=click|hover|context`、`placement`、`closeOnSelect`、`disabled`を制御します。radioは明示radioGroup、未指定時は同じ親のグループで排他的に選択します。存在しない/重複ID、循環、空ラベルは拒否します。

矢印、Home/End、Enter/Space、文字検索で操作し、RTLでは階層方向を反転します。無効項目はfocusで確認できますが実行しません。Escapeはfocusのある階層から一段ずつ戻り、親項目へ復帰します。TabはMenuを終了して隣の操作へ移動します。子階層の「親メニューに戻る」はtouchの代替操作です。contextは対象の右クリック、Shift+F10/ContextMenu、500ms長押し、常設の起動ボタンに対応します。context対象は`uiMenuContext`へ投影します。hoverは起動ボタンと内容の間を移動でき、外れた後の200msで終了します。

hover表示は編集中の入力からfocusを奪いません。triggerはメニュー全体の起動を設定し、子階層はクリック・矢印・Enter/Spaceで展開します。狭幅で子メニューが親を覆う場合も、クリック直前のhoverで別項目へ切り替えません。項目の削除・非表示更新では残る同階層の項目、親項目、起動ボタンの順にfocusを修復します。親Dialog終了やanchorのhidden/inert/破棄では内部popupを`scope-exit`で終了します。異なるOverlayHostの外側クリックも、一つのpointerイベントで最上位だけを終了します。

native popoverでトップレイヤーへ移しますが、DOMのプロファイルとRTLスコープを維持します。OverlayHostは任意のスコープでOverlayRegistryを提供し、各scopeを同じDocumentの最上位順で調停します。位置はanchor、visual viewport、RTL、外周余白に応じて反転/制限し、scroll/resizeへ追随します。native modalのinertnessとTabはブラウザーが担当します。MoveHandle/ResizeHandle（button[uiMoveHandle/uiResizeHandle]）はtarget、uiHandleDisabled、rectChangeを受け取り、pointer captureまたは矢印キー、Shiftで移動/リサイズします。

### Dialogの拡張と各種Dialog

`Dialog`、`DialogTemplate` と関連型は `angular/dialog` から名前付きで読み込みます。`ConfirmDialog`、`AlertDialog`、`FormDialog` と動的ダイアログのサービス・ホスト・参照・トークンには `angular/dialog-variants` を使います。

Dialogは`dialog[uiDialog]`。`open/openChange/modal`、`showHeader/showFooter`、`closable/closeOnEscape/closeOnOutsideClick`、`size=small|normal|large|full`、`position=center|top|bottom|start|end`、`draggable/resizable/maximizable/busy`を受け取ります。元の投影内容だけで利用する場合、showHeaderの既定はfalse。ヘッダー・フッターは`uiDialogHeader/uiDialogFooter`または`ng-template[uiDialogTemplate]`のheader/body/footerで差し替えます。template contextはbusyとfinish(reason,value,returnValue)。ヘッダーの移動、最大化、閉じる操作と独立したサイズ操作を配置できます。最大化中・busy中の移動とサイズ変更はnative buttonを無効にし、通常サイズへ戻ると再開できます。移動・サイズ変更の連続キーは描画待ちを挟まなくても累積し、各操作後の位置を次のキーの基準にします。

showHeader=falseでもclosable=trueの共通の閉じる操作を表示し、draggable/maximizableの操作を本文の前に配置します。追加した閉じる操作だけを理由に、本文の初期focusを変更しません。表示中のmodal切替はnative close→show/showModalでトップレイヤーの状態を変更し、切替だけではcompletedを通知しません。非modal時も通常のpositioned controlより前に表示し、操作内容が隠れないようにします。

`finish(reason,value?,returnValue?)`は`closeRequested:DialogCloseRequest`を同期通知します。アプリの`preventDefault()`で終了を保留でき、未保存確認後にfinishを呼びます。busy中はユーザーの終了を抑止します。確定済み処理の後は`complete(value,returnValue)`でconfirm理由の終了を行い、UIのbusy抑止を越えて確定結果を返せますが、アプリのcloseRequestedによる保留は維持します。明示inputのopen=falseはprogrammatic終了です。`completed:{reason,value,returnValue}`、既存のcancelled/closedを通知し、呼出元へfocusを復帰します。終了理由はescape/outside/close-button/confirm/cancel/programmatic/native。アプリが直接native close()やmethod=dialogを使う場合はnative理由となり、finishの保留契約を通りません。

ConfirmDialogはlabel/message、confirmLabel/cancelLabel、busy、closeOnOutsideClick、open、closeRequested/completedで確認意図を返します。AlertDialogはrole=alertdialogで明示応答するまで保持し、Escapeと外側クリックで閉じません。いずれも通知した確認結果をHTTP更新の成功とは扱いません。

FormDialogはlabel、open、busy、dirty、valid、error、saveLabel、closeOnOutsideClickと投影入力を受け取ります。dirtyでの終了要求を保留し、「編集を続ける／保存せずに閉じる」を表示します。入力モデルはアプリが所有し、閉じる操作だけではdraftをresetしません。saveRequestedでアプリへ検証・保存を委ね、成功時にアプリがcompleteを呼びます。失敗はerrorで伝え、入力を保持します。保存ボタンから始めたbusyでは状態説明へfocusを保持し、busyが解けても開いている場合は保存ボタン（無効なら入力）へ戻します。利用者が別の入力や操作へ移したfocusは奪いません。アプリの追加closeRequestedによる保留も可能です。open=falseはアプリの明示指示なので、未保存確認を経る終了はfinishを使います。

DynamicDialogServiceはDynamicDialogHostを先に配置し、`open<T>({component,label,data,inputs,modal,...})`でAngular componentを実際に描画します。contentはUI_DYNAMIC_DIALOG_DATAとUI_DYNAMIC_DIALOG_REFをinjectでき、ref.finish(reason,value)またはEscape等で終了し、ref.resultがDialogResultを返します。updateInputsはcomponentを作り直さず入力を更新します。一scopeに一host、一つの動的Dialogを扱い、未接続や重複openはエラーにします。host破棄時もresultを解決します。

### Snackbar・Toast・通知ホスト

`Snackbar`、`NotificationHost`、`NotificationScope`、`NotificationService` と関連型は 0.9.0 から `angular/notification` で読み込めます。

Snackbarは`ui-snackbar/ui-toast`。`open/openChange/message/severity/autoDismiss/durationSeconds/position/showCloseButton/actionLabel/pauseOnHover/pauseOnFocus`、action、dismissed=close|action|timeoutを受け取ります。ONの既定は5秒で、有限の正の秒数を必要とします。OFFは秒数を参照せず、0やNaNもタイマーへ使用しません。hoverとfocusが重なったpauseは両方を解除してから残り時間を再開します。action/closeは通知を終了し、操作中だったfocusを呼出元へ戻します。focusReturnで復帰先を明示できます。

NotificationService.notify(request)で通知をFIFOへ追加し、NotificationHostのmaxConcurrency、dedup=ignore|replace|allow、positionを設定します。queuedの通知は描画されるまでタイマーを開始しません。dedupKey、未指定時はmessage/severity/positionの組合せで同一とみなします。replaceは同じIDのrevisionを更新して表示時間を再開し、古いaction/timeoutの終了が新しい通知を消しません。dismiss(id)とclearで明示終了できます。位置はtop/bottomとstart/center/endの六種類で、start/endはRTLの論理方向です。

拡大時に通知が操作中のボタンを覆う場合は、ボタンの近くに `<ui-notification-host inline />` を置きます。リクエストの `position` を省略すると、ホストの既定位置を使わず、本文中に通知の場所を確保します。リクエストで位置を指定した通知は従来どおり画面の端に表示します。既定は `inline=false` です。文字を拡大し、横向きの低いダイアログでも、Tab で移ったボタンの輪郭と、通知を閉じた後の戻り先が見えることを確認してください。背景通知で編集中の欄をスクロールさせないでください。

中央配置は入れ子の異なるdirにも対応します。画面より長い通知は表示領域内でスクロールでき、本文と操作へ到達できます。dismiss/clearは自scopeで操作中の通知からだけfocusを復帰し、別scopeの通知操作へ干渉しません。IDはNotificationServiceごとのローカル識別子です。

同時表示数を減らして待機へ戻した通知や位置の変更で描画し直した通知は、次の表示で設定時間から開始します。これらは全体の経過時間を保証するTTLではありません。同じNotificationServiceに一つのhostを置きます。modal内の操作付き通知はuiNotificationScopeまたは専用NotificationService providerと、そのDOM内のNotificationHostを使います。native modalの外の通知は背景として扱い、背景操作を許可しません。実際のUndo、バックエンド保存、通知本文の業務意味、重複キーの設計はアプリが所有します。

## 配置とコンテナ

`PageFrame`（`ui-page-frame` / `ui-app-shell`）はheader/sidebar/body/footer/actionsを投影し、各表示とheader/sidebar/footerのsticky表示を制御する。`uiPageHeader`・`uiPageContext`・`uiPageSidebar`・`uiPageFooter`・`uiPageActions`が投影先。非表示で子の入力を破棄しない。sidebarの標準幅は`size.sidebar`を使用し、狭幅では本文の前に積む。stickyは配置されたスクロール領域内で作用する。header/footerの実高さに追随してsidebarのoffsetと表示高さを計算し、文字拡大などで固定領域と操作1件分の空間を確保できないscroll領域の高さでは通常フローに戻す（documentの場合はviewport）。外部から領域を非表示にする場合は`focusFallback`を指定でき、指定が使えない場合は同じmodal内の外側操作へfocusを移す。

`Container`（`ui-container` / `ui-section`）はcontent/full/明示pxの最大幅、semanticのpadding、start/center/endの配置、surface/muted/transparent背景、heading/headingLevelを扱う。最大幅は利用領域内に収める。`Stack`（`ui-stack` / `ui-flex` / `ui-space`）はvertical/horizontal・gap・align・justify・wrapを扱う。gap/paddingはnone/compact/normal/wideで意味トークンを選び、nowrapを選んだ利用アプリは内容の収め方を決める。

`Grid`はcolumns/rows/gapとコンテナ幅別の`breakpoints`を持つ。幅の境界は含み、該当する最大のminWidthを使用する。`uiGridCell`はcolumn/row/columnSpan/rowSpanと幅別placementsを持ち、結合は現在の列数・明示行数に収める。入力をDOMに保持したままResizeObserverで配置を更新する。breakpointの重複、空/小数の列行数、負の幅・位置は拒否する。

`Panel`（`ui-panel` / `ui-fieldset`）はtitle、`uiPanelActions`、bordered、collapsible/collapsed/collapsedChange、disabledを持つ。本文のnative fieldsetとinert、操作領域のinertで無効状態を表し、collapseとdisableで投影した入力を保持する。`Accordion` / `AccordionItem`はsingle/multiple、initialExpandedまたはexpanded/expandedChange、itemId/title、開閉アイコン、disabledを持つ。入れ子のitemは直近のAccordionに属する。Enter/Spaceで開閉し、Up/Down/Home/Endは利用可能な見出しへ移動する。非表示前に本文focusを見出しへ戻す。展開した本文は見出しを名前とする`group`になる。入れ子の一覧など、目印が必要な項目だけ`[region]="true"`を指定し、ランドマークの増えすぎを避ける。

`Splitter`は`uiSplitPrimary`と本文の2領域を保持し、horizontal（左右）/vertical（上下）、initialRatioまたはratio/ratioChange、minRatio/maxRatio、step、height、resizable、disabled、collapsible/collapsed/collapsedChangeを扱う。比率はハンドルを除いた利用可能領域の百分率。min/maxは0〜100の有効区間で、collapse時はprimaryを0とする。ratioが0/100の領域はhiddenにしてfocusから除外し、内容を保持する。0%からの展開は直前の正の比率（未操作なら有効なinitialRatioまたは範囲の中間）へ戻す。pointer capture・cancel/destroyと操作中の方向変更を扱い、キーと縮小/拡大/開閉ボタンを代替操作にする。左右分割のLeft/RightはRTLの物理方向、上下分割のUp/Down、Home/Endは境界、Enterはcollapseと保持比率への復帰。折畳み中もratioを保持し、利用アプリからの明示ratio更新を優先する。

`Divider` / `Spacer`は方向、semanticの間隔、線種とラベル、growを扱う。`ScrollArea`は方向・高さ・position/positionChangeを持ち、nativeのキーボードスクロールと実scroll座標を使用する。`StickyRegion`（`ui-sticky-region` / `ui-affix`）の対象は直近のnativeスクロール領域で、edge/offset/enabledを制御する。任意の離れたDOMへportalを作らず、固定はその要素の通常位置がoffsetを越えた時点から作用する。

`AspectRatio`は正のratioとcontain/cover/fillを持ち、直接投影するnative img/video/iframeを収める。`ResponsiveVisibility`はviewportのminWidth/maxWidth（含む）の範囲で投影内容を保持して表示し、非表示前のfocusFallbackを受け取る。業務上必須の入力や操作を画面幅だけで消すかどうかは利用アプリが判断する。

配置パターンの参照: [APG Accordion](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/)、[APG Window Splitter](https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter/)。APGのWindow Splitterは例の整備・task forceレビューが継続中と記されており、ここでの対応は記載されたrole/value/keyboard契約と対象操作の実証を示す。

## 操作部品

`ActionControl`（`button[uiAction]`）のvariant/type/busy/disabledに、size=small/medium/large、width=auto/full、icon、iconPosition=start/end、`uiActionIcon`の投影を接続する。サイズは現profileのsemantic値に追随し、小サイズも最小操作寸法を縮めない。既定では処理中・無効のボタンに native disabled を適用し、capture guard で click を抑止する。`ActionLink`（`a[uiAction]`）はhref、external、target、relを持ち、externalは「外部リンク」を示し既定target=_blank、noopener/noreferrerを追加する。指定したrelを保持し、無効/処理中はhrefとTab順を外す。

`IconButton`（`button[uiIconButton]`）はicon/label必須、shape=square/round、sizeとselected=null/boolean。選択状態を持つ場合はaria-pressedを接続する。`ToggleButton`（`button[uiToggleButton]`）はlabel、checked/checkedChange、on/offLabel、on/offIconを持つ。labelを一定にしてaria-pressedを伝え、状態文言と装飾iconを差し替える。共通icon/iconPositionも使用できる。`ButtonGroup`はlabel、direction、gap、connected、共通sizeを持ち、投影したnative uiActionの明示sizeは共通設定より優先する。

`SegmentedControl`はcontrolId/label、options=value/label/icon/disabled、multiple、direction、equalWidthを持つ。単一はnative radio、複数はcheckboxで、CVA/required/option/mode validation、disabled/busy/readonly、hint/errorと退出時touchedを接続する。値は単一string/null、複数readonly string[]。選択方式を変える際の値変換は利用アプリが決める。等幅配置もラジオ・アイコン・短い単語の必要幅を保ち、狭い画面や文字拡大で幅が足りなければ選択肢単位で行を折り返す。legendの長い連続英字も部品の幅で折り返す。

`SplitButton`は主操作actionとMenuのselectedを分け、items、placement、open/openChange、closeOnSelect、busy/disabledを持つ。`FloatingActionButton`（`ui-floating-action-button` / `ui-speed-dial`）は主操作、補助items、四隅の論理position、up/down/left/rightのpopup direction、open/openChangeを持つ。native modal外では背景操作の抑止を越えない。

`Toolbar`（`ui-toolbar` / `ui-action-bar`）はcontrolId/label、typed itemsの操作/区切り、direction、overflow=menu/wrap、fixed=none/top/bottom、disabledを持つ。実測幅で収まらない操作をMenuへ移す。横方向はRTLを含むLeft/Right、縦方向はUp/Down、Home/Endでroving focus。移動先が非表示になる前に可視の主操作/Moreへ復帰し、popup内の操作が主配置へ戻る場合はその操作へ戻す。fixedはnative stickyの最寄りscroll領域で作用する。

`CopyButton`はtext、label、busy/disabled、successMessage/errorMessage、正のdurationSeconds（既定3）、copied/failedを持つ。既定は実Clipboard APIのwriteTextで、成功したpromiseの後だけ成功を伝える。不可用/拒否を失敗として表示し、再試行できる。処理中の重複と破棄後の古い結果を抑止し、自前buttonにfocusがある場合は処理中に操作内へ退避して完了後に復帰する。外側のfocusは奪わず、結果表示は完了時から設定時間で消す。`UI_CLIPBOARD_WRITER`で環境のwriterを注入できるが、実コピーの意味とpromiseの成否はそのadapterが所有する。画面外のclip内容は取得しない。

右寄せの操作行で単独の `CopyButton` を使うときは、親の flex 行で `ui-copy-button` に残り幅を割り当て、結果をボタンの下に配置します。開始側に寄せる場合は `align-items: flex-start` と `text-align: start` を使います。 次の例はアプリのグローバルスタイルシートに記述します。

```css
.copy-row > ui-copy-button {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}
.copy-row > ui-copy-button > [role="status"] {
  align-self: stretch;
  contain: inline-size;
  text-align: end;
}
```


操作パターン: [APG Button](https://www.w3.org/WAI/ARIA/apg/patterns/button/)、[APG Toolbar](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/)、[APG Radio Group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/)、[Clipboard API](https://www.w3.org/TR/clipboard-apis/#async-clipboard-api)。

## 通知一覧と状態表示

0.10.1 では `NotificationCenter` は `angular/notification-center`、`ActionFeedback` は `angular/action-feedback`、`Tour` は `angular/tour` から読み込みます。

`NotificationCenter`はcontrolId/label、typed `items`（id/title/message/category/read/severity/disabled/busy）、filter/categoryと変更出力、disabled/loading/hasMore/error、追加取得/再試行の文言を持つ。未読件数と分類を表示し、`readRequested:{id,read}`、`deleteRequested:id`、`loadMoreRequested`を利用アプリへ返す。部品は既読・削除・取得成功を先取りせず、アプリから受け取る一覧を表示する。取得中は既存一覧を保持して連打を抑止し、失敗時は再試行する。行がfilter/削除で消える前、操作がbusyで無効になる前に可視操作または状態説明へfocusを移す。

`Alert`（`ui-alert` / `ui-banner` / `ui-inline-message`）はopen/openChange、title/message、severity、announcement=polite/assertive/off、closable/closeLabel、actionLabel/action、busy/disabledとfocusFallbackを持つ。本文と`uiAlertActions`を投影でき、明示終了まで保持する。通知を出しただけでfocusを奪わず、閉じる際だけ内側のfocusを外へ移す。組込みの確認／閉じる操作を外部から非表示にすると、その操作にあったfocusだけを本文へ移します。残る操作や補助入力、領域外のfocusは保持します。投影した独自操作のbusy契約は利用アプリが接続する。

`ActionFeedback`は既存state（idle/success/error/warning/unknown）、recoveryLabel/recover/recoveryBusy/recoveryDisabledにbusy/busyMessage、focusFallbackを接続する。結果不明を成功と扱わず、説明と入力を保持する。`AsyncRegion`はready/loading/empty/error/refreshing/partial/stale、retryAvailable/retryBusy/retryを持ち、取得/欠損の意味を区別する。通常の内容をDOMに保持し、更新中・部分欠損・古い情報では取得済みの内容を表示する。内容と通知の切替前にfocusを退避し、処理中に無効になる復旧操作は状態説明へfocusを残す。

`EmptyState`はkind=empty/search、title/message、image/imageAltと補助操作を持つ。図が取得できなくても説明を残す。`ResultState`はstatus=info/success/warning/error/unknown、title/message/details、native detailsの展開状態、次の操作を持つ。両部品ともbusy/disabled/actionと投影内容・補助操作に対応する。

`ProgressBar`はnative progressにcontrolId/label、value/total/valueTextと取消要求を接続する。totalは正の有限値、valueは有限値またはnull。不定はvalue属性を外し、数値は0〜totalへ収める。`Spinner`（`ui-spinner` / `ui-circular-progress`）は同じ進捗、label、small/medium/large/正のpxのsize、activeとdelayMillisecondsを持つ。表示前の停止と破棄でtimerを取消し、動き低減では回転しない。`Skeleton`はline/rectangle/circle、rows、width/height/diameter、motionを持ち、装飾として支援技術から除外する。円は狭い親へ収めても縦横比を保つ。

`LoadingOverlay`（`ui-loading-overlay` / `ui-block-ui`）は投影した対象領域だけをactiveでinertにし、messageとcancelLabel/cancelRequested、cancelBusy/disabledを表示する。入力を破棄せず、外側の操作を抑止しない。抑止開始時に対象内のfocusだけを退避し、解除後に元の入力、focusFallback、利用可能な内容内操作の順で復帰する。説明が領域より大きい場合は先頭からscrollでき、取消操作へキーボードで到達できる。取消イベントはUIの意思表示であり、処理が停止した保証ではない。

`Tour`（`ui-tour` / `ui-coachmark`）は実HTMLElementをtargetとするtyped steps（id/title/message/placement）、open/openChange、index/indexChange、seen/seenChange、next/back/finish/closeLabelを持つ。対象にscrollし非modal popoverを配置する。対象の操作・入力を許し、次/戻る/再開と表示済みIDをアプリへ返す。closedはcompleted/dismissed/escape/target-unavailable/scope-exitを返す。popup内のfocusは終了後に起動操作へ戻し、対象や外部へ既に移ったfocusは奪わない。外部open=falseも同じfocus復帰を行う。native modalへの移行やCSS不可視で対象が利用できなくなった案内は終了する。表示済みの永続化と再開位置、業務手順の完了判断は利用アプリが所有する。

`uiAction`などdirective付き要素をtarget/focusFallbackに使う場合、Angularのqueryは`viewChild<unknown, ElementRef<HTMLElement>>(name, {read: ElementRef})`のnativeElementを明示して取得する。directiveのtemplate referenceをHTMLElementとして扱わない。

参考: [APG Alert](https://www.w3.org/WAI/ARIA/apg/patterns/alert/)、[HTML progress](https://html.spec.whatwg.org/multipage/form-elements.html#the-progress-element)、[native modalと背景のinert](https://html.spec.whatwg.org/multipage/interaction.html#modal-dialogs-and-inert-subtrees)。

## 文字・情報・数値表示

`Typography`はnative h1〜h6/p/span/strong/em等へ`uiTypography`/`uiHeading`/`uiText`を付けるdirectiveです。意味と見出し階層は実タグで決まり、`uiTypography=body/heading/small/page-title/section-title/subheading`（未指定時は従来どおりnative tagに応じた既定値）、tone=neutral/muted/info/success/warning/error、align=start/center/end/justify、wrap=wrap/nowrap/balance、emphasis=normal/strong/italicが見た目を制御します。native strong/emの意味を保ちます。nowrapは内容を局所scrollでき、既にtabindexやnative操作を持たない要素へtab stopを追加します。アプリが指定したtabindexは保持します。

`Badge`はcount、maximum、showZero、dot、label、toneと、inline/top・bottom×start・center・endのpositionを持ちます。上限表示が99+でも完全数値を説明し、dotはlabelを説明に使います。位置は論理方向でRTLへ接続します。投影した対象の上に重ねる場合も枠内へ収めます。

`Tag`（ui-tag/ui-chip）はlabel/icon/tone、selectable、selected/selectedChange、removable/removed、disabled/busy、focusFallbackを持ちます。選択と削除は別のnative buttonです。選択はaria-pressedで示し、削除要求の前に内側のfocusを外へ退避します。組込み操作が動的に除去/無効化されたらTagへfocusを保持し、外側のfocusを奪いません。実際のデータ削除・検証・失敗からの復旧は利用アプリが所有します。

`Avatar`はname/src/alt、decorative、locale、size=small/medium/large、shape=circle/squareを持ちます。画像取得が失敗するとグラフェムを分断しない氏名頭文字と代替説明を表示し、src変更で画像を再試行します。`imageFailed`は失敗したsrcを返します。代替の頭文字は画像の寸法から文字サイズを求め、拡大時も折返さず枠内へ収めます。`AvatarGroup`はtyped items(id/name/src/alt)、maximum、label、size/shape/localeを持ち、上限を超えた担当者はnative detailsから氏名付きで確認できます。上限変更でsummaryが消える場合はGroupへfocusを保持します。

`Descriptions`（ui-descriptions/ui-key-value）はnative dl/dt/dd、typed items(id/label/value)、columns、direction=horizontal/vertical、label、missingLabel、emptyLabelを持ちます。null/undefined、0、false、空の文字列を区別します。狭幅では1列へ折返します。`DescriptionTemplate`（ng-template[uiDescriptionValue]）は$implicit:DescriptionItem、value、missingを型付きで渡します。

`Statistic`（ui-statistic/ui-metric-card）はlabel/value/unit、comparison/comparisonLabel、deltaMode=absolute/percent、deltaLabel/deltaTone、localeとIntl.NumberFormatOptionsのformat、missingLabel/unavailableDeltaLabelを持ちます。有限数またはnullを受け付け、0件と未取得を区別します。百分率は(value−comparison)/abs(comparison)で、比較値0・欠損・表現可能範囲を超える増減は比較不能と説明します。増加を業務上の成功と推定せず、意味色はアプリが指定します。

`Meter`はcontrolId/label、value/minimum/maximum、low/high/optimum、unit/locale、Intl書式のformat、missingLabelをnative meterへ接続します。minimum < maximum、範囲内の有限値、low ≤ highを検証し、nullは数値メーターを作らず未取得と表示します。進捗には既存ProgressBarを使います。`MeterGroup`はcontrolId/label、typed items(id/label/value/tone)、maximum、unit/locale/formatを持ち、取得済みの合計と未知項目数、各区分のnative meterと装飾の比例帯を表示します。重複IDや上限超過の合計を拒否します。補償加算と最終丸め誤差の範囲だけを考慮し、0.1＋0.2が上限0.3の区分を拒否しません。値と合計/上限を同じIntl書式へ接続します。量＋単位／上限、合計／上限はLTRのbdiで周囲の方向から隔離し、単位内部はbdiの自動方向を使います。RTLでも数値の比率の順を保ちます。未知を空き容量0と扱いません。

`HelpText`は投影内容、id、position=inline/above/belowを持ち、入力のaria-describedbyへ明示接続します。`ShortcutHint`はkeys、任意の読み上げlabel、position=inline/belowをnative kbdへ接続します。⌘等の記号には説明labelを指定できます。キーコマンドの実行はアプリが接続します。

`ReadMore`（ui-read-more/ui-truncated-text）はcontrolId/text、正のlines、expanded/expandedChange、expandLabel/collapseLabelを持ちます。実描画のoverflowをResizeObserverで測定し、必要な場合だけnative buttonで全文/折畳みを切り替えます。全文をDOMから捨てず、視覚的な行数制限を行います。短文/行数/幅変更で操作が消える場合はReadMoreへfocusを保持します。

`CodeBlock`はsource、language、label、format=preserve/json、indent、任意の同期formatter(source,language)、lineNumbers、wrap、direction=ltr/rtl/auto（既定ltr）、copyable/copyLabel/copyDurationSeconds、copied/copyFailedを持ちます。pre/codeの文字補間で表示し、HTMLとして実行しません。JSON整形は重複キーや数値/文字列の生トークンを保持して空白だけを変更します。整形失敗は原文と説明を表示します。行番号はsourceの各行と同じrowへ置き、折返した継続行に新しい番号を付けません。空行も行高と番号を保ちます。行番号は支援技術と選択コピーから除き、コードは名前付き局所scroll領域に収めます。実CopyButtonで表示内容をコピーし、失敗時も原文を保ちます。コピーの応答待ちで自前buttonが無効になる前にCopyButton内へfocusを保持し、操作内にfocusが残っている場合だけ完了後にbuttonへ復帰します。操作の外部除去時はコード領域へfocusを保持します。破棄後にClipboard処理が完了しても部品の結果出力は発火しません。開始したOSの書込みを取り消す保証はありません。`InlineCode`はnative code[uiInlineCode]へ同じ書体を接続します。ハイライトや言語補完はこの表示部品の契約に含みません。

`Watermark`はcontrolId/content、repeat、position=top/center/bottom×start/center/end、opacity、tileWidth/tileHeightを持ちます。繰返しはnative SVG patternで実領域を覆い、単発は論理位置へ置きます。opacity=nullは意味トークン、明示値は0〜1、tile寸法は正のpxまたは用途別profile寸法を使います。装飾を支援技術から除外し、pointer-events:noneで下の入力/操作を遮りません。透かしは認証やコピー防止の保証ではありません。

追加の必須役割はfont.code、size.avatar、opacity.watermarkです。設定正本から両profileへ解決し、code書体/avatar寸法はTailwindの対応namespaceへ、opacityはsemantic CSSへ直接接続します。

参考: [HTML meter](https://html.spec.whatwg.org/multipage/form-elements.html#the-meter-element)、[HTML code/kbd](https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-code-element)、[APG disclosure](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/)、[W3C bidi isolation](https://www.w3.org/International/articles/inline-bidi-markup/)。
### ReadingPlot

`ui-reading-plot` は、0を基準に比較する等間隔の1系列用です。時刻が不規則な系列や複数系列は `Chart` を使います。未取得の点を除いて間隔を詰めたり、欠測をゼロに変えたりしないでください。

`src/app.ts` から次の公開入口を読み込み、スタンドアロン部品の `imports` に `ReadingPlot` を加えます。例では `readings` が `readonly ReadingPoint[]`、`selected` が選択位置を持つ書き込み可能なシグナルです。

```ts
import { ReadingPlot, type ReadingPoint } from '../.ui/generated/angular/display';
```

```html
<ui-reading-plot label="観測時刻" kind="line" [points]="readings" [maximum]="10"
  [selected]="selected()" (selectedChange)="selected.set($event)"
  unavailableLabel="この期間の記録はありません。" />
```

- 各点には `value`（値）、`label`（選択時の短い表示）、`tick`（省略目盛り）、`description`（時刻・値・単位を含む読み上げ）を指定します。例は `{ value: 9.2, label: '14:00', tick: '14時', description: '14時、風速 9.2 m/s' }` です。
- `maximum` は正の有限値、`selected` は0から始まる有効な整数位置です。点が2つ未満、範囲外、非有限値、空の文言、選択位置の不整合がある場合は、操作を外し `unavailableLabel` を表示します。0は有効な値です。
- `kind` の既定値は `bar` です。`line` では各点を通り、区間外の山や谷を描かない曲線にします。軸は利用先のロケールで整形し、時刻は左から右へ進みます。
- 12点以下で幅が44remを超えるときは各点がボタンになります。それ以外は矢印キーやタッチで選べるスライダーです。`selectedChange` は新しい位置を通知します。選択中の値と単位はアプリ側でも見える場所に表示します。

## 端の領域と浮動表示

0.10.1 では `Drawer` と `BottomSheet` は `angular/drawer`、`Popover`、`Tooltip`、`HoverCard`、`ConfirmPopover`、`PopupTemplate` とポップアップの型は `angular/popup` から読み込みます。

`dialog[uiDrawer]`のDrawerと`dialog[uiBottomSheet]`のBottomSheetはnative Dialogの実装を継承する。`label`、`open/openChange`、`modal`、`closeOnEscape`、`closeOnOutsideClick`、`closable`、`busy`、終了保留の`closeRequested.preventDefault()`、`completed`の理由/値、`finish()`とアプリの結果後の`complete()`はDialogと同じ。`showHeader`はtrueが既定。`uiDialogTemplate=header/body/footer`のtyped contextと領域の投影をそのまま使う。

Drawerの`edge=left/right/top/bottom`は物理位置（既定right）。RTLで左右を反転しない。`width/height`は正の有限pixelまたはnull。nullでは左右端の幅は`size.drawer-inline`、上下端の高さは`size.drawer-block`、反対方向はviewport。viewportを超えず内部scrollを持つ。明示寸法/edge変更は以前の移動/resizeを解除し、内容を作り直さない。Dialogのmove/resize/maximizeを選んだ場合は同じnative keyboard handleを使う。通常のDialogのpositionよりedgeを優先し、最大化はviewportになる。Drawer/BottomSheetがhidden/inert/切離しで利用不能になる場合はnative closeでmodalの背景抑止を解除し、理由nativeを返す。この後始末をUIの終了保留で妨げない。nonmodalの外部終了では、すでに別の操作へ移ったfocusを奪わない。

BottomSheetの`stages`は昇順の正の比率（最大1、既定[.4,.7,1]）、`stage/stageChange`は有効index（既定1）。高さはviewportまたは明示`height`に選択比率を掛けた値。native rangeと`reduceLabel/expandLabel`のbuttons、`setStage(index)`が段階を変更する。`stageLabel`と現在の段階/百分率の説明を残す。高さ調整は本文の後に配置し、単一のラベル、native range、−/＋の操作で表示する。増減操作にはreduceLabel/expandLabelの読み上げ名とtitleを接続する。busyでは段階の再操作を抑止し、無効になる組込み操作のfocusを領域へ保持する。端の段階で無効になる増減buttonからはrangeへ移す。閉じ方と操作領域はDialogの契約で、pointerのドラッグに依存しない。

Popover/Tooltip/HoverCard/ConfirmPopoverの対象は実`HTMLElement|null`の`anchor`。directive/component付き要素はtemplate referenceがcomponentになる場合があるため、`viewChild(...,{read:ElementRef})`の`nativeElement`を渡す。対象と内容は同じdocument、modal内は同じnative modalのDOM内へ置く。top layerへ入っても元のDOMのprofile/RTLを継承し、anchorへ瞬間移動しない。`controlId`は空白を含まない固有のID。

共通`trigger=click/hover/focus/manual`（Popover/ConfirmPopoverはclick、Tooltip/HoverCardはhover）、`placement`（既定bottom-start、共通Overlayの6種）、`open/openChange`、`disabled`、`busy`、`closeOnEscape/closeOnOutsideClick`（true）、`showDelayMs/hideDelayMs`（有限・0以上・native timer上限内）、`focusFallback`を扱う。hoverにはkeyboard focusと明示clickの経路がある。`show()`で明示開始できる。対象の変更/位置変更を再配置し、対象/内容のhidden/inert/modal scope喪失で後始末する。

`close(reason)`は同期の`PopupCloseRequest`を出力し、アプリが保留できる。busyはUI終了を保留する。`closed`は`{reason,value}`、理由はescape/outside/scope-exit/target-unavailable/close-button/cancel/confirm/programmatic/leave。明示`open=false`、対象喪失と破棄はtimer/listener/Overlayを後始末する。外部操作のfocusを奪わず、自前focusが内容に残る終了では可用なanchorまたは`focusFallback`へ戻す。scope喪失を終了保留で延命しない。native popupを同期で閉じ、次のEscapeを親Dialogへ渡す。

Popover/HoverCardは非modal dialogと`label`、`showHeader/showCloseButton`（true）、`closeLabel/busyLabel`、`focusOnOpen`（true）を持つ。click/明示開始では操作へfocusを移し、hover/focusからの自動表示ではanchorのfocusを残す。自動表示済みのHoverCardをclick/Enterで明示起動した場合も操作へ入れる。Tabも内容へ移動できる。`uiPopupTemplate=header/body/actions`のcontextは`busy/close()`。投影は`uiPopupHeader/uiPopupActions`と本文。内容を閉じてもDOMと入力を保持する。trigger/RTL/profileの実行中の変更でも自前focusと配置を維持する。anchorのaria-controls/haspopup/expandedを部品が所有するので他のcontrollerと共有しない。破棄/対象変更で自分の属性だけを復元する。明示破棄は内容の入力保持を保証せず、利用アプリにopen=trueが残る場合は再作成した部品も開く。

Tooltipは必須`message`だけを表示し、操作を投影しない。既定500ms/100ms、HoverCardは300ms/150ms（明示で変更できる）。Tooltipのrole=tooltipはfocusを受け取らず、anchorの既存`aria-describedby`へ自分のIDだけを足し、対象変更/破棄でそのIDだけを外す。未処理のEscapeは表示前timerも破棄し、同じhover/focusが続く間は再開しない。入力が消費したキーやIME変換中のキーでは待機表示を取り消さない。内容へpointerが移っても保持する。必須の説明はTooltipだけに依存させず常設の説明にも置く。

ConfirmPopoverは必須`label/message`、`confirmLabel/cancelLabel/busyLabel`、`error`を持つ。確認を主操作の色、取消を補助操作の色で表示し、初期focusは取消。`confirmRequested`はUIの意思表示で、自動で閉じない。確認要求から次の描画までは部品内で二重要求と通常の終了を抑止し、その後の処理状態はアプリのbusyに従う。アプリがbusy/error/retryを接続し、結果後に`complete(value)`または明示open=falseを行う。取消はcancelで閉じる。処理失敗は入力とerrorを残し、再試行できる。ライブラリはbackendの保存成功・実Undoを保証しない。

共通Escapeは子のキー処理の後で最上位Overlayへ渡し、defaultPreventedまたはIME変換中のキーでは終了しない。busy/終了保留の連続Escapeも保持する。native Dialogはmodalの背景抑止とTabを所有する。native cancelの拒否だけでは連続した閉じ要求を必ず保留できないため、アプリのキー契約を共通Registryで扱う。最上位がbusyや終了保留で閉じない場合も、そのEscapeを消費し、下位のDialogへ送らない。OSの戻る操作など、キー以外の終了要求の保留を保証しない。

対象/内容の監視はdocumentElementを含む。根のdir/profile/style変更でもPopupを再配置し、根がhidden/inertとなる場合もMenu/Popupの後始末とDrawer/Sheetのnative modal解除を行う。根の利用可能状態を戻した後、別の操作へ移ったfocusを奪わない。

参照は[HTML popover](https://html.spec.whatwg.org/multipage/popover.html)、[APG modal Dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)、[APG Tooltip](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/)。Tooltip patternはwork in progress。native意味/実操作/axe/描画と実screen reader・利用者理解を区別する。

## 数値・色・編集・段階・条件

数値・色・インライン編集は `angular/form-controls`、ウィザードは `angular/form-workflow`、条件の組み立ては `angular/filters` から読み込む。操作デモは`/catalog/choices`。共通の`controlId`/`label`/`hint`/`error`/`required`/`disabled`/`busy`/`readonly`/`name`とCVAまたは`value`/`valueChange`を接続する。CVAの外部resetはUIの未完了要求を失効させるが、アプリの通信を取消さない。

| 部品 | 設定と値 | 操作とアプリへの出力 |
| --- | --- | --- |
| Slider | 数値。`min`/`max`/`step`/`unit`/`ticks: SliderTick[]`/`labelPosition`/`hintPosition` | native rangeの矢印/Home/End。minを起点としてsnapし、datalist目盛りと文字ラベルを表示。 |
| RangeSlider | `{start,end}`。上記の範囲と目盛り、`startLabel`/`endLabel` | native rangeを2個使い、開始≦終了を守る。動く範囲が変わってもDOM順は変えない。 |
| Knob | 数値。上記の範囲/刻み/単位/`labelPosition`/`hintPosition` | SVGの270度の指針、native range、pointer capture、増減button。`size.knob`がprofileごとの寸法。 |
| Rating | 数値。`stars`（1〜20）、`halfSteps`/`clearable`/`clearLabel` | native radio群で整数/0.5段階、0へ解除。必須時は0が不正。readonlyで操作を抑止して値の説明を残す。 |
| ColorPicker | 文字列。`format: hex/rgb/hsl`/`allowAlpha`/`freeSelection`/`palette: ColorChoice[]`/`valueLabel`/`freeLabel`/`alphaLabel`/`paletteLabel` | raw text/native color/alpha range/palette。focus中の文字を保持し、妥当なblurで指定書式へ変換する。 |
| InlineEdit | 文字列。`multiline`/`rows`/`maxLength`/`validateValue`/`editLabel`/`saveLabel`/`cancelLabel`/`emptyLabel`/`busyLabel` | `saveRequested:{requestId,value,previousValue}`と`editingChange`。アプリが`complete(id,value?)`/`fail(id,message)`を返す。 |
| Wizard / Stepper | `controlId`/`label`/`current`/`direction`/`disabled`/`busy`/`deferTransitions`/`nonlinear`と各操作・状態label | `currentChange`、`transitionRequested:{requestId,from,to,reason}`、`completionAccepted`。`approve`/`reject`/`restart`。 |
| WizardStep | `stepId`/`label`/`disabled`/`canProceed`/`next` | 本文を投影。未表示でもmounted/hiddenで入力を残し、移動時に自前の見出しへfocusする。 |
| FilterBuilder / QueryBuilder | 再帰`FilterGroup`、`fields:FilterField[]`、各group/field/operator/value/add/remove/save/clear/restore/状態label | `saveRequested:{requestId,value}`/`savedCleared`。`completeSave`/`failSave`は一致する要求だけを適用。 |

数値の設定はfinite `min<max`と表現できる正のstep。maxが刻みに合わなければ到達できる最後の値まで使う。不正modelは保持したままvalidatorと説明で示し、native描画だけ安全な範囲へ収める。ユーザーの編集時にsnapし、Rangeの逆転したmodelは実編集時に有効範囲から修正できる。値/設定と目盛りの重複を検査し、設定不正では編集を抑止する。nativeのreadonly代替はdisabledによる操作抑止で、値の文字説明は残る。

Colorはhex3/4/6/8桁、rgbのbyte/%、hslの角度/百分率とalphaを解析する。RGBAへ揃えて表示書式を変換するため、hexのalphaはbyte精度、rgb/hslは小数3桁まで。未完成raw入力を無言で戻さない。透明度OFFでは透明なmodelを無言で不透明へ書換えず、明示errorと新しい選択で修正する。`freeSelection=false`はpalette選択と値の読取りだけ。native colorのOS選択UIは環境に依存し、補助的な文字入力とpalette経路を維持する。

InlineEditはEnter（複数行ではControl/Meta＋Enter）で保存要求、Escapeで取消。IME変換中はこれらを実行しない。保存待ちで同じeditorをreadonlyにして入力とfocusを保持し、連打を抑止する。保存失敗はそのdraftへ戻り再試行できる。確認済みcompleteはCVAへ公開し、通常の編集commitとは分けてbusy中でも反映する。reset/破棄後の古い結果はfalse。`[value]`の外部変更が部品へ反映された場合も旧要求を失効させ、同じeditorを新しい値へ同期する。complete/failは要求時のpreviousValueも照合する。自分のfocusだけを編集開始/終了時に移し、結果ボタンなど外部focusは奪わない。最大文字数はUnicode codepoint数で、grapheme数ではない。

Wizardの`next=undefined`は次の有効な投影段階、`null`は完了、ID指定は分岐。線形設定では訪問済み段階へだけ直接戻れ、`nonlinear=true`では未訪問も選べる。戻るは実移動履歴を使う。保留中に進行可否、from/to、分岐、利用可能な段階が変われば旧承認を失効させる。`deferTransitions=false`はUI移動を即時受理し、trueはアプリのapprove/rejectを待つ。完了はUIの段階終了で、backend提出成功ではない。外部currentの無効IDは最初の有効段階へ表示を戻す。入力の検証・業務分岐・永続化・未保存判断はアプリが決める。親wizardは入れ子wizardの段階を所有しない。

### StepNavigation

ページをまたぐ手続き等でアプリが遷移とフォーム状態を管理する場合は、公開入口 `angular/step-navigation.ts`からStepNavigationを利用する。label、安定IDとstatus/statusLabel、任意のnavigable/disabledを持つitems、currentId（またはnull）、現在位置を示す翻訳済みcurrentLabel、direction、busyを指定する。各段階には順番を表示し、現在の段階には状態とは独立した文言を表示する。状態文言はアプリで翻訳する。現在位置と状態は独立しており、現在の段階がエラーでも表現できる。明示的に移動可能・有効かつ現在位置ではない段階だけがstepRequestedでIDを通知する。次の描画までは最初の移動要求だけを通知する。続けて別の段階を選んだ場合も次の描画まで通知しない。処理中の状態と遷移結果はアプリが管理する。フォーカス中の自部品の操作が利用不能になる場合は進行状況グループへフォーカスを戻し、外部のフォーカスは奪わない。遷移の採否と結果の状態はアプリが管理する。投影された段階本文・入力保持・遷移承認が必要な場合はWizardを使う。本部品は既存Wizardの動作を変更しない。


Filterはtext/number/date/boolean/choiceのfield、型に合う演算子、再帰and/or、安定した重複しないIDを使う。欠損はnull/undefined/型不正で、0/false/空文字と区別する。dateは有効なYYYY-MM-DDまたはDateのUTC日で比較。`compileFilter`は妥当な条件をコピーし、rowのown propertyのみを評価する。空グループは評価から除外、ルートが空なら制限なし。任意コード・SQL・通信を実行しない。不正構造/値/未知fieldはvalidatorと欄の説明へ残す。保存した条件の復元はUI snapshotで、backend保存結果をアプリがcompleteSaveとして返す。fieldsのID/説明/型/選択肢が部品へ反映された時点で保留要求を失効させ、条件データを残して再検証する。completeSave/failSaveでも同じ定義と妥当な条件を要求する。busy/pendingで操作を抑止し、保存失敗draft、reset/外部条件変更/破棄後の古い結果、除去前の自前focusを確認する。復元されたfield/operator/boolean/choiceは、nativeの選択表示を実際のモデルへ合わせる。保存待ち・失敗・成功の自前focus先は、描画後に文字とfocus枠が画面内で読めるように表示する。別の入力や外部操作へ移したfocusと画面位置は応答で動かさない。

Filterの結合条件は「すべて／いずれか」、固定演算子は「と異なる／超える／未満」などの短い既定表示を使います。入れ子・狭幅・文字拡大でも現在値の肯定／否定や境界を読めるようにし、serialized operator IDと条件の評価は表示文言で変更しません。

InlineEditとFilterBuilderの`invalidatePending()`は、下書きや保存済みsnapshotを消さずにUIの保留要求だけを失効させる。親signalの変更と応答処理を同じturnで行う場合、Angularが子inputへ反映する前の親の状態は子から観測できない。アプリは親値を置換する前にこのメソッドを呼ぶか、子inputへの反映後に応答を処理する。CVAのwriteValue/resetは同期して失効する。I/O中止、サーバー上の更新取消、外部の同値再書込みの識別はアプリの責任である。

## 一覧・選択・仮想化・移動

生成Angular consumerは`@angular/cdk`をAngularの互換版で導入する。対応する検証版と依存一覧は[利用ガイド](ui-library-consumer-guide.ja.md#依存関係)を参照する。公開scrolling/drag-drop APIを使用し、CDK内部のprivate APIやstyleを変更しない。

List/ui-list、Masonry/ui-masonry、DataView/ui-data-viewは`items`、`keyField`、`labelField`、`label`、任意`descriptionField/iconField/emptyMessage`を持つ。キーは重複しない非空string/finite number、内容はapp-owned immutable snapshot。`ng-template uiCollectionItem [uiCollectionItemOf]=items`のcontextは`$implicit/index/pageIndex/count/key/label`。ListItem相当の主/補助/行操作を差替えられる。Listは`separators/spacing`、Masonryは`columns/maxColumns/minimumItemWidth/breakpoints/gap`でCSS複数列に高さの異なる行を置く。

DataViewの`state/stateChange: CollectionViewState`はquery/sort/page/pageSize/layoutを保持する。`locale/searchable/sortable/paginated/pageSizes/disabled/busy`を設定。機能OFFはその条件を実処理から外し、保存値はapp stateへ残す。未使用pager設定は検証しない。clientモードでページ分割が有効な場合は、範囲外のpageを最寄りの有効なpageに補正してstateChangeへ返す。serverモードではアプリがページを管理する。context indexはfiltered/sorted一覧の絶対index、pageIndexはページ内index。layoutだけ変えた場合は安定keyの同じ入力DOMを保持する。

Listbox/ui-listboxとSelectionList/ui-selection-listは同じCVA部品。`ListChoice {value,label,disabled?,group?}`、single値string|null、multiple値readonly string[]|null。`multiple/searchable/showSelectAll/maxSelected/clearable/locale/virtual/itemHeight/height/overscan`と共通ValueControl入力を使う。`uiListChoice`のcontextは`$implicit/selected/active/index`、表示内容だけを差し替える。選択中の行は末尾のチェック、操作中の行は枠で示す。チェックは部品が描くため、テンプレートに重ねて追加しない。矢印/Home/End/文字検索でfocus、Space/Enterで選択、Ctrl/Meta+Aで可視の有効候補を選択。hidden/disabled選択は残す。max超過の復元値は解除で修復できる。不正shape/重複/unknownは検証errorに残し、アプリが明示form.resetで修復する。仮想group metadataは描画済optionを所有し、未描画active IDを公開しない。仮想行の幅は公開viewportのclientWidthへ合わせ、長い既定ラベルをその幅内で省略表示する。通常表示の行幅は親領域に従う。`itemHeight=null`の仮想行高はsize.collection-itemを下限とし、既定のグループ名と選択肢の文字行・paddingを実測して全行へ同じ高さを適用する。profile・文字サイズ・グループ有無の変更で再測定する。明示itemHeightと投影内容の固定行高はアプリの契約であり、大きい内容は行内でスクロールできる。

VirtualListは`items/keyField/labelField/label/itemHeight/height/overscan/emptyLabel/radioGroups`と`rangeChange/positionChange`、公開`scrollToIndex/scrollToOffset`を使う。寸法nullは意味tokenの測定。`ng-template uiVirtualItem [uiVirtualItemOf]=items`のcontextは`$implicit/index/count`。固定高さの内部は局所scroll、editor stateはappが安定keyに接続する。仮想化で自前focus行が消えた場合はviewportへ移し、外部focusを奪わない。公開viewportのclientWidthをResizeObserverで測り、自前の行幅だけに適用する。長い既定ラベルは行内で省略し、アプリの大きな投影内容は行内でスクロールできる。CDK内部の要素やCSSを変更しない。

VirtualListとVirtualDataTableの投影操作は、Tab/Shift+Tabの標準動作より前に現在行と隣接行を固定行windowへ描画する。各キーのRAF待機は不要。Tab順とfocus移動はブラウザが所有し、consumerが処理済みのキー、IME変換中、修飾付きTab、内側viewportの操作を奪わない。pointer/wheelや明示スクロールで現在行の保持を解除し、行が消えた際は自前focusだけをviewportへ退避する。`rangeChange`は描画予定範囲の通知であり、DOM更新完了の通知ではない。多数の連続行にTab対象がない投影など、未描画の全論理行のTab順は別途アプリで検証する。同期探索は最大データ件数に比例するview生成を伴うため、極端な件数や高コストな投影はアプリで追加確認する。

仮想行を跨ぐnative radioには `radioGroups: readonly VirtualRadioGroup[] | Signal<readonly VirtualRadioGroup[]>` を渡す。`{name, form?, value: string|null, members: [{key: CollectionKey, value: string, disabled?, hidden?}]}` のkeyは行key、valueはnative input.value。form省略はviewportの継承form ownerで、指定時はnative form.idと一致させる。一groupの全memberを一viewport内で記述し、disabled/hiddenには描画外も含む実効状態を渡す。native changeを受けてappがcanonical valueを更新する。動的なmodelはreadonly Signal自体を `[radioGroups]="groups"` へ渡す。配列は静的modelまたは通常の親binding反映後に使い、連続キー中の最新値にはSignalを使う。表のselectedKeysも配列とSignalの両方を受け付ける。adapterはcheckedとTab入口をその値へ同期し、選択stateを別途保存しない。未選択時の入口はFirefoxでは先頭、WebKitでは移動方向の端、Chromiumでは移動方向とfocus履歴へ従い、同一行内のoption順はmetadata配列順によらずDOMに従う。

表の組込みsingle選択は同じadapterをselectedKeysへ接続し、selectedKeysChangeをappが反映する。native form.resetもappがcanonical valueを初期値へ戻す。拒否・遅延中は現在のcanonical valueを再適用する。Tab/Shift+Tabは既定動作を保ち、Arrowでは現在行と前後のeligible member行を最大3行だけ用意してnativeの方向・wrap・input/changeに任せる。全memberを同時DOMへ保持しない。

例: appで `groups = computed(() => [{name: 'decision', value: decision(), members: [{key: 0, value: 'yes'}, {key: 499, value: 'no'}]}])` を定義し、`[radioGroups]="groups"` と各投影 `<input type="radio" name="decision" [value]="row.value" [checked]="decision()===row.value" (change)="decision.set(row.value)">` を接続する。複数選択肢が同じ行keyを使う場合もnative valueを一意にする。不明な行key、重複group/value、不明な選択値は設定エラーを表示し、modelを自動で消去しない。

この契約はgroupの外部member/別viewport共有、正のtabindex、shadow DOM/別documentを含めない。member記述と実DOMのname/form/value/無効・非表示状態をappが一致させる。これらの追加構成は個別の検証が必要。同期探索のコストは最大データ件数に比例し、metadataも全member分を保持する。極端な件数・高コストな投影の性能は保証しない。

`SortableList`（`ui-sortable-list`、別名 `ui-order-list`）は`items/keyField/labelField/controlId/label/orientation/disabled/busy/readonly/canMove/emptyMessage`、`itemsChange/moved`を持つ。候補更新はappがitemsChangeを受けて接続。`moved {item,fromIndex,toIndex,items,reason}`のreasonはbutton/pointer/keyboard。canMove例外は拒否。公開CDKのhandle/touch-delay、native位置変更button、ハンドルclick→矢印/Home/Endの仮配置→Enter確定/Escape取消を使う。pointer開始sourceが差替わった場合は旧dropを拒否。指を離す前の取消は更新を公開せず、pointer releaseの説明を残す。実Undo/サーバー更新の成功ではない。

個別入口 `angular/sortable-list` から `SortableList`、`CollectionItem`、`CollectionItemContext`、`CollectionKey`、`CollectionMove`、`moveCollection` を読み込める。行のキーを一意に保ち、変更時は新しい配列を渡す。`angular/motion` の `SortableListMotion` と `[uiMotion]` を使うと、更新後も残る行の移動と取消し時の復帰に `'standard'`、`'inertia'`、`'none'` を指定できる。仮配置はすぐ反映する。保存要求は `moved` を起点に一度だけ送り、応答はアプリで照合する。[利用例と動き低減](ui-library-consumer-guide.ja.md#開閉と並べ替えに動きを付ける)を参照。

InfiniteScrollは`label/loading/finished/error/disabled/autoLoad/observerRoot/rootMargin/resetKey/contentVersion/loadingMessage/endMessage`、`loadRequested {id,reason}`、`completeLoad(id)/failLoad(id,message)/invalidatePending()`を持つ。reasonはbutton/intersection/retry。初期versionで自動要求は一度、アプリの実追加/カーソル進行でversionを更新するとvisible sentinelでも次を取得できる。空応答でversionを進めない。manual/retryは同一versionでも要求できる。明示invalidateはUIの待機を失効して自動監視を再登録し、通信をabortしない。アプリはcallbackに元のhostをcaptureし、再作成した別hostへ古いidを渡さない。

### TransferとTimelineの契約

TransferList / PickListは左右移動・検索・複数選択・順序変更、Timeline / ActivityLogは日時・種別・詳細展開・追加取得を扱う。

TransferList / PickList

- selector `ui-transfer-list` / `ui-pick-list`、`TransferList<T>`。CVA値は `readonly (string | number)[] | null`。キー順が選択済みの順序。`items` / `keyField` / `labelField`、`controlId` / `label` は必須。
- `disabledField` / `hiddenField` は任意のbooleanプロパティ。未設定値はfalse。非表示項目とdisabled選択はCVA値から削除しない。変更不可をnative checkbox/actionのdisabledで示す。
- `sourceLabel` / `targetLabel`、`searchable`、`locale`、`reorderable`、`maxSelected`、共通ValueControlの `required` / `readonly` / `disabled` / `busy` / `hint` / `error` を接続。
- 両側の native checkbox が一括移動する一時的なチェック状態。全選択のscopeは**今の検索に一致する表示中・有効な項目すべて**。disabled/非表示/検索外の値を解除しない。検索外に保持したチェックも、別scopeの一括移動で移動しない。
- 一括追加で上限を超えると全件拒否する。一括削除で上限超過を修復できる。requiredエラーでもユーザーの削除は許可する。配列以外・重複・unknownキーは表示説明とValidatorを出し、その値を保持する。ユーザー操作で不正値を勝手に正規化しない。アプリの `FormControl.reset()` で修復。
- `canTransfer: (TransferChange<T>) => boolean` は移動batch、`canReorder: (TransferReorder<T>) => boolean` はcanonical移動位置を判定。省略時許可、指定時はtrueのみ許可。例外とundefinedはfail closed。関数は同期・純粋で、I/O/実保存/実Undo/業務上の認可はアプリが所有する。
- `transferred` / `reordered` と継承 `valueChange` が意図と変更値を返す。順序のキー解決で、フィルタした画面indexを元配列へ流用しない。
- 接続CDK dragの候補↔選択、選択内並べ替えに加え、追加・削除・上へ・下へのnative buttons。移動ハンドルを押すとdraftを開始し、左右キーで両側、上下/Home/Endで対象位置、Enter/Spaceで確定、Escapeで取消。RTLで左右の意味を対応。draft中にCVA値を確定しない。
- pointerとdraftはOverlayRegistryの `kind:'operation'` をregister。子が消費したEscapeとIMEを尊重。終了・取消・破棄で同期解除する。CDK endedはdroppedに先行するのでsnapshotをepoch付きmicrotaskで清掃。候補/値/状態/検索/ポリシー/方向更新後の古いdropは拒否。`invalidatePending()` はアプリの同一turn更新前の明示失効。
- `ng-template uiTransferItem [uiTransferItemOf]="items"` は補助内容。typed context は `$implicit` / `key` / `label` / `side` / `index` / `pageIndex` / `count` / `checked` / `selected`。indexは左の元catalogまたは右の元選択配列index。pageIndexは現在の表示index。native checkbox labelは部品が維持し、投影template内の操作を所有focus helperの対象にしない。

Timeline / ActivityLog

- selector `ui-timeline` / `ui-activity-log`、`Timeline<T>`。`items` / `keyField` / `labelField` / `label`、`dateTimeField` / `typeField` / `timeZone` 必須。アプリの配列順で表示する。並び順や業務種別の意味はアプリが決める。
- 日時はオフセット付きISO文字列、有限epoch milliseconds、または有効なDate。civil date/オフセット無しのlocal datetimeは拒否。`Intl.DateTimeFormat(locale, {...dateTimeOptions, timeZone})` で表示し、native `time.datetime` にUTC ISOを残す。null/undefinedは未取得、無効値は明示エラー。元の項目を保持する。`dateTimeOptions` 既定はmedium日時/short時刻。
- `typeField` の説明を文字で表示し色だけに依存しない。欠損と不正値を区別する。`detailsField` または詳細templateがある場合にnative `details` / `summary` を出す。折畳み中も詳細DOM/編集を保持。
- `expandedKeys` / `expandedKeysChange` で外部制御、省略時はローカル状態。focusが閉じられる詳細内に残る場合だけそのsummaryへ戻す。外部focusは奪わない。
- `ng-template uiTimelineItem [uiTimelineItemOf]="items"` のslot既定 `item`、`uiTimelineItemSlot="details"` は詳細。typed contextは `$implicit` / `key` / `label` / `index` / `pageIndex` / `count` / `type` / `dateTime` / `expanded`。
- `loadMore` をtrueにすると同じ `InfiniteScroll` hostを使う。`loading` / `finished` / `loadError` / `disabled` / `autoLoad` / `observerRoot` / `rootMargin` / `resetKey` / `contentVersion` / `loadingMessage` / `endMessage` を委譲。
- `loadRequested` は同じ要求元hostが発行した未完了要求のidとreason。idの恒久・別bundle間の一意性を保証しない。アプリは実取得して結果を確認し、**同じTimeline host**の `completeLoad(id)` / `failLoad(id,message)` でackする。受理を確認してデータを追加する。finished/追加items/I/O/backend/実取消はアプリが所有。部品は成功やデータ追加を先取りしない。
- ackは同じ未完了id・同じresetKey・同じInfiniteScroll hostにのみ適用。終端/失敗/再試行、古いquery、loader再作成、破棄後を区別する。`invalidatePending()` はアプリの同一turn条件変更前の明示失効。

共通: 意味tokenのみ、guided/denseを外部profileで切替、RTL/狭幅/文字拡大。色/余白のprimitive直参照、全ソースAST逸脱検査、backend成功/スクリーンリーダー/Firefox/Safari/実利用評価の合格主張はしません。

### DrawingSurface

[図形編集の実装例](ui-library-consumer-guide.ja.md#図形編集)では `angular/drawing` の編集領域と `angular/drawing-tools` の4部品を組み合わせます。親が `angular/drawing-model` の `DrawingState` を保持し、各部品の `intent` に対する採否を決めます。`angular/drawing-layout` と `angular/drawing-canvas` は、自動配置や Canvas 描画が必要な画面で利用します。

- `DrawingToolbar` でツールを選びます。編集コマンドは「実行」で確定します。`fitRequested` が `page` なら `fit()`、`selection` なら `fitSelection()` を呼びます。
- `DrawingObjectList` は名前・IDで絞り込み、20件ずつ表示します。複数選択に切り替えるか、Shift を押しながら項目を選びます。接続元と接続先の順に2件を選んで接続し、1件なら自己接続を作れます。
- `DrawingLayers` で編集中のページとレイヤーを切り替えます。レイヤーを隠すかロックすると、そのレイヤーの対象は選択から外れます。
- `DrawingInspector` では対象の名前、座標、文字、色、頂点、接続位置などを変更できます。対象が未選択のときは用紙寸法、余白、グリッド間隔を編集します。数値や名前の入力は Enter またはフォーカス移動で確定し、Escape で取り消します。複数行の文字は Ctrl / Cmd + Enter で確定できます。
- 編集領域では矢印キーで移動し、Space を押してから矢印キーを使うと位置を仮調整できます。Enter で確定、Escape で取消しです。
- 読み取り専用の図で1件だけを選択しているときは、その対象をもう一度押しても `select` が届きます。時系列の図では、選択中の時刻を押してその秒の先頭に戻す操作に使えます。編集用のドラッグと複数選択の扱いは変わりません。

## 全カテゴリの拡張API

以下は公開barrelの型、各制御項目、失敗・復旧、native操作、生成consumerの供給条件を記す。

- [Tree / TreeSelect / Cascader / OrganizationChart](ui-library-tree-expansion-spec.ja.md)
- [Scheduler / Agenda](ui-library-scheduler-expansion-spec.ja.md)
- [DataTableの全機能、DataGrid/TreeGrid、列設定・編集・検索・出力](ui-library-table-expansion-spec.ja.md)
- [File / PDF / Image / media / QR・Barcode](ui-library-media-expansion-spec.ja.md)
- [Chart / Map / Gantt / Kanban / Spreadsheet / editor / explorer / flow / chat](ui-library-specialist-expansion-spec.ja.md)
- [全入力のフォーム接続・locale/日付書式・RTL/CDK・profile](ui-library-runtime-foundation-spec.ja.md)
- [生成後の独立consumer・runtime依存・worker/asset/NOTICE](ui-library-consumer-guide.ja.md)

[prop・event・method・型とexport一覧](ui-library-api.json)も参照できる。これはAPI目録で、全ソースのAST逸脱やアクセシビリティを検査するものではない。compiler inferenceと継承入力はstrict consumerで確認する。

列条件は文字拡大に応じて比較方法と値を別の行へ配置します。native日付欄の内部表示が狭くなる場合も、列条件とセル・行編集は入力した日付全体を関連付けた説明で確認できます。DataGrid/TreeGridの列は値と常設編集操作の幅を確保し、狭幅では局所scrollで確認します。Schedulerの週・月表示も予定名・日時を読むカード幅を保ち、表示日へ移動する操作を提供します。

ColumnFilterの複数条件は「すべて／いずれか」を選び、関連する説明で全条件／1つ以上の一致を確認します。日付の説明は有効な入力draftを表示し、native inputのカーソル保持用bindingは変更しません。表の並べ替え見出しは枠を重ねず、focus枠と状態記号を保ちます。FormDialogは未保存確認の操作と、自分が移した保存状態・復帰先を見える位置へ表示します。

CommandPaletteの閉じる操作は検索欄と同じ固定領域に配置し、狭幅・文字拡大・候補とエラーのscroll中も表示します。close-buttonの理由、アプリの同期veto、busy中の終了禁止をDialogの契約に接続します。

CommandPaletteの再試行ボタンは既定で「再試行」と表示し、アクセス可能な名前には「選択中のコマンドを再試行」を保持します。retryLabelで指定した文言は、表示と名前の両方に反映します。

CommandPaletteの局所スクロール内にある再試行ボタンは、フォーカス枠をボタンの内側に表示します。

選択欄の共通表示は、フローの接続先、ファイルの表示方式、時間軸、コレクションの並び順・件数、予定の表示・重複時刻、メディアの速度・字幕・拡大率・比率にも適用します。native selectの意味と操作を保ち、矢印は論理終端の余白に置き、強制配色時はOSの表示に戻します。

予定の重複時刻の選択は「要確認／早い方／遅い方」と表示し、同じ現地日時が二度現れる場合の扱いであることを開始・終了の選択欄へ関連付けて説明します。reject/earlier/laterの値と利用側の判断は保持します。

音声・動画の選択欄は狭幅で左右の余白をcontrol-gapに合わせ、文字200%でも「日本語字幕」の全文と矢印の余白を確保します。デスクトップの余白とnative selectの値・track制御は保持します。


仮想表のラッパー `DataTableView` でも、動的な `selectedKeys` は readonly Signal 自体を渡す。`virtualRadioGroups` は投影セル用の同じモデルを受け付け、子へSignalを保持して渡す。メンバーは現在の検索・ページ適用後の行に限定し、表示外の選択はアプリで保持する。検索やページ変更時は、アプリが表示中のメンバーと、その中の選択値（なければnull）を計算する。通常表の投影radioはブラウザのnative groupを使う。


仮想radioのTab資格の内部方針は報告UAから選ぶ。未知・偽装UA、未検証のブラウザー版・OS・実機・支援技術や、すべてのcontrolがTab対象にならないOS設定では成立を保証しない。WebKitではcheckedがhidden/disabledのgroupへTabで入らず、Arrowは端で折り返さない。選択値はその場合もアプリのcanonical modelに残す。採用する環境で同じengineのnative radioと比較し、ブラウザー更新時も確認する。

### 操作群と退避先の表示

ToolbarItemとTableBulkActionには任意のemphasis・toneを指定できる。Toolbarは実表示と幅測定用の操作へ両軸を渡す。退避先のMenuではメニュー内の共通の強調度を使うが、明示したtoneをMenuItemに保持し、ポップアップ内の実行項目に反映する。Menubarのルートにある実行項目も対象とし、サブメニューを開く項目には適用しない。操作名で対象と結果を識別できるようにし、危険色だけを認可や確認の代わりにしない。メニューの開閉ボタンへ操作項目のtoneを伝搬しない。FloatingActionButtonでは主操作に両軸を渡し、補助メニューの開閉は独立させる。FormDialogの未保存変更の破棄には従来のdanger variantを使い、利用側で既存の属性を指定するCSSを維持する。CopyButtonは通常の副操作、ButtonGroupは投影した操作の指定、SegmentedControlは選択部品としての契約を維持する。WizardとFormActionsの固定操作、アプリが所有する遷移・永続化・認可・確認・復旧の契約も維持する。

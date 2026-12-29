# UIソースの静的検査

[English](static-checks.en.md)

YAML から検査ポリシーと Node.js 用の検査ツールを生成します。`check-ui.cjs` に処理の概要があり、そこから `checker/` 内の役割別のモジュールを読み込みます。外部ライブラリは `checker/vendor/` にあります。通常の UI 開発では検査結果と該当する設定だけを確認します。

ソース検査を有効にすると、CLI と生成した検査ツールはアプリまたは上位ワークスペースの `@angular/compiler` 22 系と `typescript` 6.0 系（または 21 系と 5.9 系）を読み込みます。CI でも検査前にアプリの開発用依存関係をインストールしてください。標準型定義には、読み込んだ TypeScript に付属するものを使います。検査ツールは依存関係を自動でインストールしません。更新後に `sync` を実行すると、旧版が生成した `checker-lib/` のうち、所有情報と内容が一致するファイルを削除します。

指定ソースで確定できる違反を失敗にし、実行時の値や未知の供給元を静的に確定できない箇所を警告として残します。警告は違反の確定でも、安全性の証明でもありません。利用アプリでは、残す警告の理由と再確認条件を記録してください。

## 設定と配布

`ui.config.yaml` の `sources.checks` から、検査方針、承認、例外をそれぞれ参照します。このページの検査方針の例は `ui/checks/policy.yaml` の内容です。既存の単一ファイルでは、方針の各項目と `approved_components`、`exceptions` を `checks` の下に置きます。検査対象はアプリのルートからの相対パスで指定します。glob、絶対パス、親への移動、symlink は使えません。

```yaml
# ui/checks/policy.yaml
source_roots: [src]
tsconfig: tsconfig.app.json
```

```yaml
# ui/checks/approved-components.yaml
- module: '@vendor/ui'
  export: AdoptedButton
  reason: このプロジェクトで採用した外部操作部品
```

```yaml
# ui/checks/exceptions.yaml
- file: src/scroll-specimen.css
  rule: literal-token
  source: 'width:400px'
  reason: 狭い領域でのスクロールを再現する試験用の固定寸法
```

`tsconfig`、承認一覧、例外一覧は省略できます。`source_roots`は空にできず、各rootに少なくとも一つの対象ソースが必要です。生成先、`.agents`、`.git`、`node_modules`、build/dist/coverage等は対象から除きます。検査器が確認するのは指定したソースです。`checks`がない従来の設定は`NOT_CONFIGURED`と表示し、設定・生成一致検査を維持します。`init`の新規設定は`src`を対象とします。

新規アプリの`init`は、開発元固有の例外や外部部品承認を引き継ぎません。

```sh
# 利用アプリの正本を編集してから同期・検査
./node_modules/.bin/ui-foundation sync
./node_modules/.bin/ui-foundation check
./node_modules/.bin/ui-foundation check --format json
# 取り込み先のソース検査（例は既定のoutput）
node .ui/generated/check-ui.cjs --config ui.config.yaml
node .ui/generated/check-ui.cjs --root /absolute/application --config ui.config.yaml --format json
```

取り込み先の`package.json`へ`"ui:check": "ui-foundation check --config ui.config.yaml --require-source-checks"`を追加し、CIやbuildの前段で実行します。CLIは取り込み先のpackage.jsonを自動編集しません。outputを移行したら、アプリ側のimportを更新します。検査器はNode専用で、アプリのブラウザーbundleには含めません。

同梱版はYAMLを検証し、生成policyとの一致を確認してソースを検査します。生成物を再構築する一致検査と未所有ファイル検出はui-foundation本体のCLIが担当します。同梱版の成功は生成一致の証拠にはなりません。更新は設定やパッケージ版を変更し、`./node_modules/.bin/ui-foundation sync`で反映します。生成・所有権・冪等性・output移行は既存の生成契約に従います。

## 翻訳漏れの検査

安定メッセージ ID を使うアプリでは、検査方針に `i18n` を追加します。旧方式を固定しているアプリではこのキーを省略します。検査対象は `checks.source_roots` 内の Angular テンプレートと TypeScript、および指定した辞書です。

```yaml
source_roots: [src]
i18n:
  functions: [t]
  pipes: [translate]
  dictionaries:
    - file: src/orders.messages.json
      complete: true
```

実際に使う翻訳関数と pipe を登録します。関数には `t('order.count', {count: 3})` のように ID と名前付き引数を渡します。pipe には左側に ID、コロンの後に名前付き引数を渡します。独自部品の表示用入力も検査する場合は `display_bindings: [toastMessage]` のように指定します。 生成側の `injectUiMessageText()` または `injectUiMessage()` を部品のフィールドに保持すると、テンプレートやホストバインディングからの直接呼び出しも検査します。判定対象は静的に確認できる ID と名前付き引数です。同名のテンプレート変数がある箇所で部品フィールドを使う場合は、`this` を明示します。

アプリ所有の ID は、平坦な JSON にまとめます。文字列の `{name}` は必須の引数名を表します。型まで検査する場合は `parameters` に `string`、`number`、`boolean`、`null` のいずれかを指定します。基盤の ID と引数は、配布物に含まれる定義で検査します。アプリ側の辞書は指定したファイルを合わせて一つの範囲として調べます。特定の言語の辞書に欠落がないかを調べる場合は、その言語の完全な辞書だけを指定してください。

```json
{
  "order.save": "注文を保存",
  "order.count": { "parameters": { "count": "number" } }
}
```

次の例ではボタンの表示と読み上げに直書き警告が出ます。`count` には型不一致のエラーが出ます。

<!-- i18n-check: before -->
```html
<button data-testid="save-order" aria-label="Save order">保存</button>
<p>{{ t('order.count', {count: '3'}) }}</p>
<p>{{ 'uiFoundation.actionControl.busy' | uiStableMessage }}</p>
<p>{{ order.reference }}</p>
```

アプリの辞書を経由して文言を表示し、件数は数値で渡します。Angular の翻訳機能を使う箇所では、`i18n` や `i18n-aria-label` も利用できます。

<!-- i18n-check: after -->
```html
<button data-testid="save-order" [attr.aria-label]="t('order.save')">{{ 'order.save' | translate }}</button>
<p>{{ t('order.count', {count: 3}) }}</p>
<p>{{ 'uiFoundation.actionControl.busy' | uiStableMessage }}</p>
<p>{{ order.reference }}</p>
```

| 診断 | 対応 |
| --- | --- |
| `i18n-raw-text` 警告 | 表示や読み上げに使う固定文言を翻訳経由にします。サーバーの状態コードに対応してアプリ側で定義した固定エラー文言も対象です。テスト ID、ルート設定、受信データそのものは対象外です。 |
| `i18n-message-reference`・`i18n-message-arguments` エラー | ID、指定した辞書、呼び出し側の引数名と型を確認します。全体を表す辞書から ID を削除すると、テンプレートが同じでも検査は失敗します。 |
| `i18n-fragment` 警告 | 文全体を一つのメッセージとして登録し、差し込む値は名前付き引数で渡します。 |
| `i18n-unconfirmed` 警告 | 実行時の ID、引数、読み込まれる辞書を確認します。利用できるメッセージの一部だけを検査するときは、指定する辞書に `complete: false` を設定します。 |
| `i18n-legacy-key` エラー | 基盤の安定 ID、または登録したアプリ用の翻訳経路とアプリ所有の ID を使います。 |

YAML を変更したら、インストール済みの CLI で `sync` を実行し、`check --format json` で診断を確認します。本体 CLI と生成済み検査器は同じソース検査を行います。既存エラーは確認済みの基準を使って段階的に直し、意図的に残す箇所の例外には理由と再確認条件を記録します。遅延ロードの辞書と実行中の言語切替は利用アプリで確認してください。

## ワークスペースの検査範囲と既存違反

プロジェクトルートに `angular.json` があるときは、登録された各プロジェクトの `sourceRoot`（省略時は `root`）を `checks.source_roots` と照合します。範囲外のプロジェクトは名前とパスを `uncovered-project` 警告で表示します。検査範囲は設定で指定したルートです。意図的に対象外とする場合は、`checks.excluded_projects` に名前と理由を記録します。

```yaml
source_roots: [src, projects/admin/src]
excluded_projects:
  - name: playground
    reason: 専用のCIジョブで検査するため
```

ソース検査を必須にする場合は `--require-source-checks` を指定します。`NOT_CONFIGURED` のときは終了コードが1になります。この指定と `--baseline <プロジェクト相対のJSONパス>` は、本体 CLI の `check` と生成済み検査器で使えます。

既存アプリで新規違反から修正するときは、まず `check --format json` の全件結果を確認し、基準として保存します。既存違反がある全件検査は終了コード1です。JSON に保存するソース検査結果が含まれていることを確認してください。`check --baseline ui-check-baseline.json` は新規違反と検査の失敗を終了コード1にします。既存違反は `source.existing_diagnostics`（生成済み検査器では直下の `existing_diagnostics`）に表示します。照合にはファイル・ルール・構文から特定した違反内容と位置、それぞれの出現件数を使います。CSS の条件、テンプレートの親要素、TypeScript の操作対象や分岐が異なれば新規違反です。無関係な行の挿入や、対応する CSS の値や HTML 開始タグ内の意味を変えない改行で、新規扱いにはなりません。診断には元のソース断片も表示します。違反内容や位置を特定できない診断は、基準を使う場合も確定違反として扱います。照合に必要な情報を記録していない旧形式の基準は、全件検査で取り直してください。警告・読み取りや解析の失敗・不正な例外は引き続き報告し、本体 CLI は生成一致も検査します。全件を判定する場合は指定を外します。基準の変更は差分を確認して明示的に行います。

`generated-internal-import` は、設定した tsconfig のパスエイリアスも含めて、import や再エクスポートの解決先が生成内部ファイルなら警告します。同じ名前を複数の入口で公開している場合は、専門エンジンが不要な入口を優先します。複数の機能を参照する場合は、案内に沿って import を分けます。0.10.0 では `Tooltip` に `angular/popup`、`Snackbar` に `angular/notification` が使えます。`angular/floating-panel` や `angular/notifications` から直接読み込むと引き続き警告します。`angular/overlay` と `angular/dialog` は [利用ガイド](ui-library-consumer-guide.ja.md#公開入口と-angular-のビルド) にある名前を指定して読み込みます。`angular/overlays`、`angular/notices`、`angular/index` も公開入口として扱います。全件入口のビルドではすべての専門部品の依存関係を解決する必要があります。アプリ独自の部品や公開入口を経由するラッパーも使えます。必要な内部参照を残すときは、範囲を絞った例外に理由と再確認条件を記録します。

## 画面単位で検査を導入する

```yaml
source_roots: [apps/portal/src/screen.ts]
local_component_roots: [apps/portal/src, packages/shared/src]
tsconfig: apps/portal/tsconfig.app.json
unchecked_local_components: warning
```

`source_roots` は品質検査にかけるファイルを選びます。`local_component_roots` は、TypeScript が解決したソース宣言をアプリ内の部品と判定する範囲です。省略時はプロジェクトルートが境界です。モノレポではワークスペースを検査器のプロジェクトルートとし、アプリと共有部品を含む、直接解決可能なソースディレクトリを指定できます。指定先はプロジェクト内に実在する必要があります。絶対パス、親への移動、glob、生成・ビルド・依存ディレクトリ、ソースの symlink は拒否します。既存の読み取り制限にかかるワークスペースのパッケージリンクは、プロジェクト内のソースへ直接解決する設定か、別途対応が必要です。

検査対象の画面が範囲外の自作部品や directive をテンプレートで使うと、画面と宣言の組み合わせごとに `unchecked-local-component` を出します。利用箇所、宣言元、selector を確認できます。`warning` ならこの診断だけでは終了コードは 0 です。既定の `error` では 1 になります。呼び出し側の検査は続き、子部品本体は検査対象に加えた時点で集計されます。未検査の部品を、CSS カスタムプロパティの供給元やホストの状態が網羅されている根拠には使いません。import しただけの部品にはこの診断を出しません。

段階導入では、移行した子部品のファイルまたはディレクトリを `source_roots` に追加します。アプリ全体を検査して既存の品質違反を管理する場合は、全体を対象にしてレビュー済みベースラインを使います。未検査部品の診断はベースラインや理由付き例外の対象外です。自作の子部品向けに記録した旧 `unapproved-component` 例外は、警告モードへの切り替え、または子部品の検査対象への追加と同時に削除してください。外部部品の承認や他の例外は、それぞれの根拠を確認します。

外部部品の承認には、実際にインストールされたパッケージのモジュール名と公開 export 名を `approved_components` に指定します。検査器は別名、namespace、再 export、解決可能な Angular のスコープを辿ります。ローカルの barrel や tsconfig のエイリアスはパッケージの承認名に使えません。テンプレートのスコープが参照するパッケージの再 export は承認に使えます。`standalone: false` を明示した画面の NgModule を現在の TypeScript Program で解決できない場合は、宣言元の NgModule を `source_roots` に追加してください。NgModule の imports や exports を静的に解決できない場合は、スコープが未確認であることを診断します。未解決の宣言やプロジェクト内の宣言ファイルだけでは、アプリ内の部品と判定できません。

## 対象と結果

TypeScriptとAngularの構文を読み、inline/外部template・styles、host metadata、`HostBinding`、class/style/ngClass/ngStyle、静的に識別できるDOM style操作を検査します。コメントや通常の業務文字列をCSSとして検索せず、アプリのコードを実行しません。

`HostBinding`は実Angular exportのidentityで識別し、import alias・namespace・明示した再exportを追跡します。Angular宣言がない取り込み先でも、明示した名前付きimport/reexportを最大32 symbolまで辿ります。利用できない宣言に依存するmember decoratorは未確認を残し、CSS writerの完全性も認定しません。有限keyは全候補を調べ、引数なしはmember名を使い、未知keyや不正な型は警告にします。条件付きkeyは無条件の供給元にせず、class/idの排他的な選択と計算元・instanceの対応を保ちます。選択の積は128候補で打ち切り、未確認を報告します。`attr.style`・`attr.class`は検査し、`attr.style.color`等の通常属性をstyle宣言と混同しません。同名のローカル関数やshadowをAngular APIと認定しません。

DOM styleの論理代入は書込み得る右辺を検査します。`+=`は既存値を未確認とし、既知断片だけを検査します。断片を完全なCSS供給値に昇格させません。その他の未解決な複合代入とstorageを更新する`++`/`--`は警告を残します。数値の単項`+`・`-`・`~`は演算結果を使い、非ゼロの値をゼロとして許可しません。

DOMの `Element.animate()` を直接呼ぶとき、第2引数の数値と、オプションの `duration`・`delay`・`endDelay`・`easing` をCSSのモーショントークンと同じ規則で検査します。時間の数値はミリ秒として扱い、ゼロと自動の再生時間は許可します。スプレッド構文と参照元の分かる `const` は、値ごとに分岐と上書きをたどります。全分岐で上書きされる指定は除きます。同じブロックで呼び出しより前に行った単純代入は、定数の別名も含めて追跡します。スプレッドや数値としてコピーした値は、コピー時点で評価します。代入の右辺では更新前の値を読みます。省略できる値を `??` で補うときは既定値も検査します。判定は項目ごとに行います。同じ条件を繰り返す場合や初回の探索が大きい場合は、変更されていない真偽値の変数や引数を1経路につき4個まで固定して再評価します。条件演算子、論理否定、条件付きスプレッドで真偽だけを調べる場合、`false`、`null`、`undefined` は同じ扱いです。`strictNullChecks: false` では、必須の `boolean` 引数にも既定値付きの引数にも `null` を渡せます。`??` などで `false` と `null` や `undefined` を区別する必要があり、値を確定できない場合は警告を残します。初回と各再評価の読み取りはそれぞれ128回までです。上限を超えたときは、条件を固定すると省ける読み取りが多いと見込まれる分岐から再評価します。すべての組み合わせを試すわけではありません。確定できない項目には `unresolved` 警告を出します。他の項目の固定値は引き続き検査します。配列や深く入れ子になったプロパティを経由する値は確定できない場合があります。条件付きの書き換え、メソッド呼び出し、外部への引き渡しなどで値が確定しない場合は `unresolved` 警告になります。実行時のプロファイルと動き低減時の挙動を確認してください。キーフレームのデータや、別の用途の同名メソッドは対象外です。

0.8.0 以降の `angular/execution` で、状態を返す `requestExecution`、`receiveExecution` または `stopExecutionObservation` を式文として呼び捨てた場合は `unresolved` 警告を出します。名前付き import の別名と名前空間 import のプロパティを型検査で生成元の関数宣言まで照合します。括弧、`void`、`await` で戻り値を捨てる場合も含みます。アプリ側の同名関数、同じ型のアダプター、関数を別の値に代入した後の呼び出しや、受け取った戻り値の使い方は判定しません。要求前の状態更新、サーバーの認可、結果照会、二重送信の防止は別途実際の操作で確認してください。

`angular/drawing-model` の `applyDrawingIntent` と `markDrawingSaved` も返り値を捨てる式文を同じ規則で警告します。`konva`・`dagre`・`@dagrejs/dagre` とそのサブパスの直接の値の import・再公開・文字列リテラルの動的 import は確認を求めます。型だけの参照と同名のローカル解決は除きます。ラッパーを介した呼出し、変数で組み立てるパス、変更要求を受け入れたか、保存応答と送信版が一致するか、操作説明が実際の挙動と合うかは別途確認します。

時間軸では `@motion-canvas/*`、`remotion`、`@remotion/*` への直接の値参照を警告します。型専用の参照や同名のローカルモジュールは対象外です。生成した `applyPlaybackIntent`、`appendPlaybackData`、`applyPlaybackEdit`、`keyframeDrawing`、`applyPlaybackProjectIntent`、`markPlaybackSaved` を宣言まで解決でき、式文で戻り値を捨てた場合も警告します。

`effect`、`computed`、`requestAnimationFrame`、`setInterval` の第1引数に直接書いた関数内で、生成済みコントローラーの `frame()` または `state()` を読み、タイマーや `save`、`approve`、`notify`、`send`、`submit`、`fetch` を呼ぶ場合は確認を促します。タイマー自体が観測元の場合も対象です。名前で探すため同名の無関係な処理を含む可能性があります。別名・関数の引き渡し・入れ子・ラッパー経由の検出、再生時の通信や副作用の不在は保証しません。実際のシーク、逆再生、破棄時の要求を別に検証します。

`motion`・`motion-dom`・`framer-motion`・`animejs`・`ola`・`shifty`・`tweenjs` とそのサブパスから値を直接import、再exportした場合や、文字列リテラルで動的importした場合は、確認を促す警告を出します。型専用と明示した参照と、ローカルの実装に解決できた名前は除きます。一致する名前の解決先が不明な場合も警告します。必要な操作に対応している場合は生成された `angular/motion` を使い、専門機能の依存は `approved_components` と分けて判断してください。

DOMの `Animation` に対する `await animation.finished`、`animation.finished.then(handler)`、`onfinish` へのハンドラー代入、`addEventListener('finish', handler)` は `unresolved` 警告になります。DOM の `finished` を継承した型と `onfinish` への論理代入も確認します。表示の後片付けにも使うため、この警告だけで誤用とは判定できません。保存や承認の成功は、アニメーションが中断・省略された場合も含め、業務処理の結果を根拠にしているか確認してください。ハンドラーの解除、`finished()` のようなシグナル呼び出しは対象外です。別の変数に移したPromiseや関数間の制御フロー、`transitionend`・`animationend` は追跡しません。

CSSはPostCSS、SCSSは[postcss-scssの仕様](https://github.com/postcss/postcss-scss)に従って構文解析します。Sassのコンパイル、変数計算、mixin展開は実行しません。解決できない変数・mixin等は未確認として報告します。

| 対象 | 検査する内容 |
| --- | --- |
| トークン | 色、書体、文字サイズ、行高、太さ、余白、角丸、寸法、境界、動き、透明度。具体値、primitive直接参照、未定義semantic、用途違いを検出する。 |
| CSS値 | 省略形、論理プロパティ、関数、fallback。`calc(var(--ui-space-page) + 12px)`の固定値も検査する。ゼロ、継承・リセット、適合する構造用キーワード、無次元の計算係数は許可する。 |
| Tailwind | 保護対象utilityと状態・レスポンシブ等のvariant。固定版の組み込み構文解析で得た宣言をCSSと同じ値検査へ通す。 |
| native寸法 | HTML/SVGの`width`・`height`。Angular部品の同名の業務入力とは区別する。Angular テンプレートで SVG 内の `rect` の幅・高さ属性は図形座標として扱う。外枠の寸法、CSS の幅・高さ、塗り・線は引き続き検査する。 |
| Angular部品・directive | native HTML、生成部品、対象内で宣言された自作部品、Angular標準のcore/common/forms/routerを許可する。範囲外の自作部品には未検査の診断を出す。外部部品の利用にはパッケージの公開名で明示承認が必要。 |

Tailwindの生成テーマutilityはpolicyのsemanticへ接続します。ローカルclassは対応するCSS宣言を検査し、Emulated/ShadowDomの部品内classを他部品へ許可しません。global CSSと明示した`ViewEncapsulation.None`のclassは共有できます。アプリのTailwind設定・plugin・importは実行しません。数値utilityや具体的な任意値は違反です。任意値はTailwindの型指定と既定動作で用途を判定し、例えば文字サイズは`text-(length:--ui-text-body)`、境界幅は`border-(length:--ui-border-control)`とします。slash modifierの未解決変数は警告です。名前付きbreakpointはframeworkの構造として許可し、`min-[900px]`や`@min-[40rem]/sidebar`等の明示寸法は複合variantを含めて個別例外を必要とします。

外部部品はimport aliasや再exportを辿って参照identityを検査します。alias名や属性の綴りだけでは承認しません。service・pipe・モデルをUI部品と混同せず、外部描画エンジン一般の採否を網羅する検査とも区別します。

結果にはファイル、行・列、ルール、理由、修正案、検査件数、未確認箇所、適用した例外を出し、JSONも提供します。違反、設定不備、対象欠損、読み取り・解析失敗は終了1です。通常の`ui:check`と同梱版は警告のみなら終了0とし、警告の件数と場所を結果へ残します。

## 有限な式の追跡

定数、配列、文字列結合、有限の条件分岐を読み取ります。条件が動的でも値が確定する全分岐を検査します。名前が固定されたclassのtoggleは新しいclass名を作りません。入力の既定値、型注釈だけ、書き換え可能な初期値を、実行時の値の保証には使いません。

実symbolで参照元を確認したreadonlyのAngular `computed`、閉じたprivate helperの引数と正常return、限定したMap書込み、配列・添字ループ等を解析します。throw guardのmembership、own-key、安全な整数範囲による絞込みも、組込み関数の同一性と変更経路を確認した範囲で使います。値やhelperのescape、書換え、未知のcallback、未対応の制御フローは警告を維持します。guard済みASCII識別子の固定prefix付きclassも、固定版Tailwind registryとutility grammarへ到達しないことを確認した場合だけ判定を完了します。

露出したinstanceのmethodは、通常本文や明示的な差替えの既知returnを追加検査しても値域を閉じません。const callable alias、同期function、限定した`Object.assign`の既知own dataを対応させ、未知receiver・factory・spread・accessor・key・複数sourceは未確認に残します。同期IIFE等で同じ実行frameと確認できる初期化前の確定失敗は値候補にせず、後から実行されるclosure、async/generator、反射、未知callsiteと区別します。任意のmethodやgetterを実行する検査ではありません。

## CSS上書きと継承の契約

CSSカスタムプロパティは、消費側に届き得る既知の値候補を検査します。cascadeの勝者を選ばず、未知writerや動的CSSを含む全供給元の網羅を証明しません。状態、祖先、media/supports等の条件付き定義だけで無条件の消費を確認済みにはしません。未解決style bag、reset、循環、不確かな継承があれば警告を保ち、同時に既知候補の具体値やtoken違反を検出します。

候補はCSS owner、適用instance、実native要素、hostの計算元、selector/条件、lookup層を区別して保持します。aliasの依存値を消費する子・兄弟・疑似要素や別instanceから借りず、定義した計算元で評価します。複数の`styles`や`styleUrl(s)`、共有stylesheet、親template、同一要素directive、host metadata/HostBindingの既知供給も、この対応を保って追跡します。本文が同じ別stylesheetの到達判定を流用しません。

単純なtag/class/idと有限のclass/id bindingは、対応する要素・分岐ごとに確認します。同じselectorに一致する要素の一部だけで供給の完全性を認定せず、値がない要素や未知のclass/idも保持します。複雑selectorは既知の終端条件に矛盾しない候補を検査して未確認を残します。Angularのカンマ区切りselectorは代替であり、同時成立するclass/tagへ集約しません。

同じ物理hostでは、親からのincomingと子自身のownを最初のlookupで分け、依存aliasは必要な全層を参照します。HostBindingのkey選択はclass値が未確定でも独立した対応を保ち、排他的なclass/idを別の供給元として組み合わせません。親から渡した値を子の新しいwriterとして反射させず、子自身のCSS/metadata/HostBindingは候補に保ちます。親scoped CSSを子の定義poolへコピーしません。実native祖先の供給は実際の子孫への候補として渡し、兄弟やhostへ逆流させません。`@property`登録による継承境界と、host自身の書込み・疑似要素自身の定義を区別します。

`ng-container`は透過させ、描画しないtemplate要素のstyleは供給元にしません。明示した`ng-template`内部のviewは別outletへ移動できるため、外側hostとのDOM祖先関係やdocument到達を確定しません。view内部の実祖先・同一要素・component host自身の既知候補は保持します。

外部document CSS、Noneの共有CSS、Emulated/ShadowDomのscoped CSSは到達範囲を分けます。documentのselectorをshadow tree内部へ適用せず、hostへ届くcustom property継承と内部へのselector適用を区別します。標準ShadowDom自身のstylesとAngularのSharedStylesHostが配るNone CSSは内部の候補に含めます。外側hostの配置が未確定でも標準ShadowDom内部の共有到達を確認できる場合があります。未知encapsulation、隔離renderer、未確定の配置をdocument/共有先と推定しません。

外部global CSSや親None CSSが子内部nativeを消費する場合は、到達を確認できた実nativeと同じinstanceのhost resolverへ結びます。hostのaliasをleafの同名値で再計算せず、追加したnative消費のために同じhostを重複検査しません。None CSSの未変換`:host`は、そのNone部品自身のhost定義として扱いません。有効なglobal selectorやhost bindingは検査します。共有CSSの`:host`が囲むShadowRootのhostへ作用する全経路、hostを経由しない任意の子内部scoped CSS、動的adopted stylesheet等は網羅しません。

循環はalias名だけでなく計算するresolver環境と参照名の組で判定します。別計算元の同名aliasは追跡し、同一計算元の真の循環は未確認にします。alias深さ32・一宣言の候補訪問512、親追跡の深さ8・親分岐32・受信ownerの展開予算128を超えた場合も未探索を保持し、alias外の具体値は引き続き検査します。診断や用途カテゴリを計算値のcacheへ混ぜません。

## 理由付き例外

配置寸法、データ色、円形表現、支援技術用クリップ等で標準の許容条件に該当しない場合は、用途と生成経路を確認して個別例外の要否を判断します。通常のUI値はsemanticへ戻します。用途例外はトークン要件への限定した許可であり、実寸法、操作、任意入力の安全性を承認するものではありません。

例外はファイル、ルール、`source`のコード片で一つの診断だけに一致させます。同じコード片が繰り返される場合は`line`・`column`で限定できます。位置の変更、一致なし、複数一致、重複指定は設定エラーです。JSONの完全な`source`を使い、理由には用途とトークン化しない根拠を書きます。例外は別一覧に残り、入力ソースは変更しません。全ファイルの除外、検出結果からの自動承認、読み取り・解析失敗を隠す例外は認めません。

alias経由の違反の`source`には消費宣言と` :: 名前=候補値`を含めます。固定値だけの例外が、追加された上書きや別の依存値を承認しないようにします。既存例外が新しい候補にも一致すれば複数一致で失敗します。生成元の構造・データ用途例外は、その根拠ソースやhelperの変更を回帰で検出します。この根拠保全を、同梱版による任意データフローの証明とは扱いません。

## 検証の範囲と完成の意味

静的検査の完成は、指定ソースへこれらのルールを実行し、残る警告の理由と再確認条件を追えることです。任意の実行時データフロー、未知CSS供給元、全cascade、外部描画エンジン内部、実利用での理解、視覚品質・アクセシビリティ全体の合格は別の検証です。DOM実測、画像decode、非同期更新、操作順序等の有限な実ブラウザー試験が成功しても、それだけで静的Unknownを解消しません。

## 例外を追加する前に確認すること

- Angularの宣言元が不明なら、テンプレートの imports と、パス別名を解決する `checks.tsconfig` を確認します。スコープ内のAngular標準directiveが要素セレクターで一致すれば、`router-outlet` のような要素も認識します。属性だけの一致やタグ名だけでは許可しません。検査内の自作ルートは通常の宣言として扱い、bootstrap呼び出し自体は検証しません。CDKのドラッグ操作などは構造を担っていても外部directiveです。公開名ごとに役割と理由を確認し、外部の視覚部品では色・寸法・状態の適合も確認します。
- 幅の100vw、高さの100dvhなど、軸が合う全画面寸法やそこから変数を引く上限、gridや幅・インライン寸法（最小・最大を含む）の `min(100%, var(--ui-size-grid-item))` に直接指定する親幅の上限 は構造値です。演算内の固定余白、フォールバック、変数の供給値は引き続き検査します。円形の50%、safe-areaとの合成、明示的なクエリ境界、データ描画は用途を示せる範囲で個別に判断し、単位や関数名だけで許可しません。
- 読み上げ専用の配置は同じ規則に絶対配置、縦横1px、overflow:hidden、white-space:nowrap、clip-path:inset(50%)が揃う場合に限り寸法・クリップと任意のmargin:-1pxを認めます。SVGは標準選択矢印の静的な属性とパスが一致する場合だけ線幅2を描画座標として扱います。読み上げや実際の見え方は別途確認します。
- アプリ固有の操作列には、長さのプリミティブを `semantic` の `size.app-action-column` に割り当て、`var(--ui-size-app-action-column)` を使えます。既存の用途に合う場合は `size.sidebar` や `size.content` を優先します。予約された名前をCSSで宣言するだけでは登録されません。
- 同一宣言で複数の変数が未解決でも、集計対象は発行された警告だけです。JSONの `unresolved_properties` は変数別に `diagnostic_indexes`（同じレポートの diagnostics の0始まりの添字）と `declaration_files`（検査したCSSで同名宣言が見つかったファイル）を示します。本体CLIでは source 内、生成検査器では直下です。宣言の候補があっても適用範囲や実行時の値は未確定です。候補がなければ検査範囲、Sass展開や動的な供給元も確認します。警告数や終了判定は集計によって変わりません。

### Angularの全体スタイルから継承する変数

単一アプリの `angular.json` でビルド時に読み込む全体スタイルを特定し、検査対象に含まれるファイルのトップレベルの `:root` を調べます。ローカルの候補がないコンポーネントのスタイルでは、参照先をルート要素の定義からたどり、使用先のプロパティに対して色・寸法などの用途を検査します。子要素の上書きで親の式を再計算しません。検査範囲外のファイルを読み足すこともありません。

同じ名前の競合、登録プロパティ、条件付き定義、循環、動的な書き込み、外部の読み込みなどで供給を確認できなければ、警告を維持します。全体SCSSから相対パスの `@use './layout'` で直接参照する検査内の `_layout.scss` では候補だけを調べます。Sassは実行しません。複数プロジェクト、ビルド構成別のstyles差し替え、非注入のスタイル、Shadow DOMにはこの推定を使いません。

既知の候補が固定値や用途違いであれば、上書きの可能性に関する警告と同時にエラーが出ることがあります。JSONの `document_root_properties` はエラーを宣言元のファイル・行・列・変数名ごとにまとめます。`diagnostic_indexes` から使用箇所を確認できます。1つの定義に複数の使用箇所や数値が含まれるため、エラー数と修正が必要な定義数は異なります。実行時に採用される値までは確定しません。

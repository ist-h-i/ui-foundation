# プロファイルと二段階トークンの設計

[English](design.en.md)

## 目的

利用者の目的・経験・利用環境に応じて、同じUI部品の色、余白、文字、寸法、形状を大きく変更できる開発基盤を作る。AIは設定案と画面構成を提案し、確定したYAMLから通常のプログラムが生成・検査する。実行時のLLM APIは持たない。

二段階トークンとプロファイルを初版の構造とする。旧preset/density設定、旧CSS変数、旧生成経路の互換層は作らない。

## 設定の正本

利用アプリは設定本体 `ui.config.yaml` と `sources` の参照先をまとめて Git で管理します。`init` は分割した設定を作ります。CLI には設定本体のパスを指定します。

### 分割設定の構成

```yaml
schema_version: 2
output: .ui/generated
default_profile: guided
default_language: ja
sources:
  context: ui/context/project.yaml
  profiles:
    guided:
      context: ui/context/profiles/guided.yaml
      semantic: ui/tokens/profiles/guided.yaml
    dense:
      context: ui/context/profiles/dense.yaml
      semantic: ui/tokens/profiles/dense.yaml
  primitives: ui/tokens/primitives.yaml
  semantic: ui/tokens/semantic.yaml
  checks:
    policy: ui/checks/policy.yaml
    approved_components: ui/checks/approved-components.yaml
    exceptions: ui/checks/exceptions.yaml
```

各ファイルには該当する項目の中身を書きます。例えばプリミティブのファイルは具体値の名前から書き始めます。承認や例外の一覧が空なら `[]` を指定します。

| `sources` で指定する項目 | 参照先の内容 |
| --- | --- |
| `context` | アプリの目的、目標、制約 |
| `profiles.<id>.context` | `label`、`context`（対象者、利用状況、目標、制約）、`guidance` |
| `profiles.<id>.semantic` | `color.action: green` など用途別の上書き。上書きがなければ `{}` |
| `primitives`、`semantic` | 具体値の定義と全プロファイル共通の用途別の参照を別々のファイルに記述 |
| `checks.policy` | 検査範囲やその他の検査設定 |
| `checks.approved_components`、`checks.exceptions` | 承認した外部部品と理由付きの例外を別々の一覧に記述 |

1つのプロファイルIDに2つのファイルを対応付けます。この形式では両方のパスが必要です。例えば `dense` の設計指針は `ui/context/profiles/dense.yaml` へ、用途別の上書きは `ui/tokens/profiles/dense.yaml` へ記述します。後者は用途名から書き始めます。用途の参照先を上書きすると、その用途を既定の参照先にしている項目にも反映されます。

参照先は設定本体のディレクトリを基準とする相対パスで、配下の `.yaml` または `.yml` を指定します。生成先や検査対象のパスはアプリのルートが基準です。シンボリックリンク、生成先、同じファイルの再利用、同じ項目の二重定義、YAMLの別名、参照の入れ子は使えません。

CLI と生成した検査器は同じ処理で設定を読み込みます。既存のバージョン1の単一ファイルも使えます。分割する場合は [Git への保存と移行の確認手順](ui-library-consumer-guide.ja.md#設定の分割と復元) に従います。分割によって解決済みの値や検査方針は変わりません。

### 設定項目

- `schema_version: 1` は単一ファイル、`schema_version: 2` は参照先を指定する形式。
- `context`：product、goals、constraints。AIが読む判断材料。
- `output`：プロジェクト内の生成専用ディレクトリ。
- `default_profile`：既定のプロファイルID。
- `icons.lucide_interop`：任意の真偽値。`true` で Lucide DI と接続する専用入口を生成する。省略時は個別データと標準の描画部品を生成する。
- `default_language`：任意の `en` / `ja`。生成部品の初期文言とIntl localeを選ぶ。`init` は `en`、`init --language ja` は `ja` を保存する。項目のない既存設定は日本語を維持する。time zone・native日付入力書式・業務データ・見た目のトークンは変更しない。
- `primitives`：名前から`{ type, value }`への対応。具体値を置く唯一の層。
- `semantic`：役割名からプリミティブ名への参照。全プロファイルの基となる対応。
- `profiles`：IDからlabel、context（audience、usage、goals、constraints）、guidance、semantic上書きへの対応。

生成した `angular/locale-defaults.ts` は同期の所有範囲とし、言語はYAMLで変更する。runtime provider・scope・明示propの優先関係は維持する。旧CLIへ戻す場合は新項目を含まない保存済みYAMLと、対応するパッケージ・生成物を合わせて復元する。

context/guidanceの文章からCLIが見た目を推測しない。プロファイルは年齢や役割から自動選択しない。利用アプリが初期設定または明示的な選択で適用する。新しい配色や尺度もAIが提案でき、特定の美学や固定パレットを強制しない。

プリミティブ型は`color`（不透明な3桁/6桁の16進数カラーコード）、`length`（0以上のpx/rem/em値）、`fontFamily`（ローカル書体リスト）、`number`（有限の非負数）、`duration`（0以上のms/s値）、`easing`（CSS標準の名前）。自由なCSSコード、URL、var()式は入力しない。セマンティックはプリミティブを直接参照し、意味トークン同士の参照や循環は持たない。

セマンティックの名前は`カテゴリ.kebab-caseの役割`。追加の役割も定義できる。基礎部品が必要とする役割は以下。参照先の型を検証する。

| カテゴリ | 必須の役割 | 型 |
| --- | --- | --- |
| color | text, muted, surface, background, border, action, action-hover, on-action, link, tab-selected, danger, danger-hover, on-danger, success, success-surface, warning, warning-surface, error-surface, focus, disabled-surface, backdrop, shadow | color |
| font | body, code | fontFamily |
| text | body, small, heading, avatar | length |
| leading | body, heading, control | number |
| weight | body, heading, control | number |
| space | page, section, field, control-x, control-y, control-gap, table-x, table-y | length |
| radius | control, surface | length |
| size | control, icon, dialog, content, table-column-min, table-viewport, input-max-height, form-label, grid-item, sidebar, avatar, elevation-blur, overlay-min, dialog-min, drawer-inline, drawer-block, navigation-rail, mega-menu, navigation-column, knob, collection-item, collection-viewport, media-viewport, visualization-viewport | length |
| border | control, focus, focus-offset | length |
| motion | duration | duration |
| motion | easing | easing |
| opacity | watermark, map-region | number |

不透明度の値域は0〜1です。

Avatarの文字には`text.avatar`、地図領域の透明度には`opacity.map-region`を使う。これらを持たない既存設定は役割を追加してから再同期する。設定例では前者を既存のAvatar寸法と同じプリミティブ、後者を0.25へ対応させ、両プロファイルの従来の表示を維持している。

未対応のバージョン、未知の構造項目、重複キー、参照切れ、型違い、必須役割不足、default_profileに指定した未知のID、危険な値を位置と理由を示して拒否する。各プロファイルで定義済みの文字/背景ペアのコントラストを検査する。この数値検査をUXやアクセシビリティ全体の合格とは扱わない。

`size.collection-item`と`size.collection-viewport`は固定高さの仮想一覧、`size.media-viewport`は媒体、`size.visualization-viewport`は図の領域に使う正の長さ。表の`size.table-viewport`と用途を分け、プロファイルごとに独立したプリミティブへ対応させられる。サンプルで同じ480pxへ対応する媒体・図・表も、部品からは各用途のセマンティックを読む。カタログの数値・地図座標・画像のピクセル・QRの符号化画素はデータであり、UIの色や寸法の正本とは分ける。

`color.action`／`color.action-hover`は主操作の背景、`color.on-action`はその文字色。ナビゲーションとパンくずのリンク文字は`color.link`、選択中タブの文字と下線は`color.tab-selected`を使う。同じ具体色を採用する場合は同じプリミティブを参照する。リンクは透明背景の通常時にsurface／background上、hover／現在地ではbackground上で使い、両背景との4.5:1を検査する。選択タブは明示したsurface背景との4.5:1を検査する。明るい主操作の背景を使っても、リンクや選択中タブの文字色へ流用しない。利用アプリが独自の背景を追加する場合は、その組合せも利用側で確認する。

## 生成と利用

```text
利用者・目的・利用環境
  → 人/AIがプリミティブと対応関係を提案
  → YAMLを確定
  → 型検証・各プロファイルの解決
      ├─ tokens.css（プリミティブと全プロファイルの意味トークン）
      ├─ tailwind.css（@theme inlineによる同じ意味トークンへの接続）
      ├─ angular/（意味トークンを使う部品と構造CSS）
      ├─ profiles.ts / resolved.json / policy.json / manifest.json
      ├─ check-ui.cjs / checker/ / CHECKER-NOTICE.txt
      └─ .agents/skills/project-ui/（利用者の文脈とAIの設計手順）
```

CSS変数は`--ui-p-...`と`--ui-カテゴリ-役割`。部品と画面はセマンティックだけを参照する。Tailwindの`bg-color-action`、`px-control-x`、`font-family-body`等も同じ変数へ接続する。数値を直接指定するユーティリティや任意値の使用を、標準の設計手順にしない。

Tailwindでは色と文字サイズが`text-*`、書体と太さが`font-*`を共有するため、生成するユーティリティは用途を区別する。色は`bg-color-action`／`text-color-on-action`、文字サイズは`text-size-body`、書体は`font-family-body`、太さは`font-weight-body`。同じbodyやcontrolの役割名を追加しても互いを上書きしない。余白とsize等で同じテーマ変数を生成する追加の役割は、位置を示して拒否する。旧ユーティリティ名の別名は作らない。

`:root`へ既定プロファイルを出力する。`data-ui-profile="ID"`を持つスコープではそのプロファイルの全セマンティック対応を再定義する。部分上書きだけを継承させないため、入れ子でも外側のプロファイルが漏れない。存在しないIDの選択は利用アプリ側で防ぐ。

Tailwind v4のテーマ定義はトップレベルの`@theme inline`。YAMLを直接Tailwindに渡さず、CSSを生成して読み込む。[公式仕様](https://tailwindcss.com/docs/theme#referencing-other-variables)、[CLI](https://tailwindcss.com/docs/installation/tailwind-cli)を参照する。

`init`は既存ファイルを上書きせずひな形を作る。`sync --dry-run`は書き込みなしで差分を示す。`sync`は同じ入力・ツール版で同じ内容を生成する。前回manifestとの照合で手編集、未所有ファイルとの衝突、symlink/プロジェクト外の出力を拒否する。`check`は設定と生成物の一致およびmanifest所有範囲を実際に検査する。任意の`checks`を指定すると、設定したAngular/CSS/SCSSソースの静的逸脱検査も実行する。対象、例外、未確認は[静的検査](static-checks.ja.md)に従う。

アプリ固有の操作列幅など、プロファイルごとに管理する寸法には既存カテゴリ内で用途を定義する。例えば `size.app-action-column` から長さのプリミティブを参照する。画面に収める上限やグリッドの親幅制約は構造として扱い、式の中の余白や列幅には用途に合うセマンティックを使う。

固定Skillのownership.jsonはschema_version・output・manifest_pathを持ち、output内のv1 manifestがそのSHAを所有する。manifest自身のSHAはregistryへ入れない。output変更時はこの機械情報から旧manifestを読み、旧・新生成先とSkillの全ファイルを検査してから移行する。旧manifestが所有するファイルだけを列挙して削除し、新manifestの作成、registryの更新、旧manifestの廃止の順で所有情報を確定する。通常のI/O失敗は両manifestとregistryを含む書き込みを試みた全ファイルを復元する。syncとdry-runはrootの`.ui-foundation-sync.lock`を排他的に取得し、二重起動を拒否する。通常復元が完了すれば自分のmarkerを解除し、強制終了や不完全な復元ではmarkerを残して次のsyncを停止する。PIDや経過時間だけで自動解除しない。複数ファイル全体や強制終了に対するトランザクションの原子性・自動復元は保証しない。復旧は[ベータの利用・更新契約](npm-beta-readiness.ja.md#同時実行と中断)に従う。

registryなしの従来v1は同じoutputでのsyncで更新する。初回更新とoutput変更が同時ならsync専用の`--from-output <旧生成先>`が必要で、dry-runと併用できる。registryの破損・SHA不一致は旧パスを明示しても無視しない。自然言語で書かれたcontextの解析やプロジェクト全体のmanifest探索、同内容の未所有ファイルの採用は行わない。プロジェクトルートごとに、固定Skillの有効な所有者は一つとする。大文字・小文字のみの移動は拒否し、親子ディレクトリ間の移動でも存在するすべてのファイルの所有権検査を維持する。

生成ディレクトリとSkillはCLIが所有する。機能コード、業務試験、独自の拡張は同期対象にしない。生成物をGitで追跡する。既存の安全な処理中・エラー・復旧・フォーカス・入力保持の部品挙動は新トークンへ接続し、互換APIを追加しない。

## 画面構成とAI

プロファイルのguidanceは情報の優先順位、一覧/段階的入力、補助説明等の判断材料を持つ。AIは利用者の目的と対象機能を確認し、必要な構成を実装する。YAMLに全画面のDOMや業務仕様を記述せず、CLIが文章から画面を自動生成したとは扱わない。

`size.sidebar`はPageFrameのsidebar幅を用途別に指定する。ContainerやGridの標準余白・gapは既存space役割を使用し、利用アプリが明示する幅/比率/スクロール座標は配置制御として扱う。

`size.drawer-inline`と`size.drawer-block`はDrawerの標準幅/高さ。左右端の幅と上下端の高さを別用途とし、guided/denseへ正本YAMLで明示対応する。明示的なピクセル寸法とBottomSheetのviewport比率は配置制御であり、色/文字/余白のプリミティブを部品から参照するものではない。

## 視覚的な階層の任意トークン

文書の構造に沿ってHTMLの見出しレベルを決めます。ページの主題には `page-title`、関連する内容をまとめる節には `section-title`、節内の区切りには `subheading` を選べます。たとえば、ページに `h1` がある場合は、節の見出しを `<h2 uiTypography="section-title">…</h2>` とします。Typographyの役割を省略したときは、HTMLの見出しに `heading`、それ以外に `body` を適用します。

| 任意の役割 | 同じプロファイルでの代替役割 |
| --- | --- |
| `color.card-surface` | `color.surface` |
| `color.canvas` | `color.surface` |
| `color.field-surface` | `color.surface` |
| `color.secondary-action-surface` | `color.surface` |
| `color.popup-surface` | `color.surface` |
| `color.indicator-surface` | `color.background` |
| `color.divider` | `color.border` |
| `color.line` | `color.divider` |
| `color.selected-surface` | `color.surface` |
| `color.selected-text` | `color.link` |
| `color.cursor-surface` | `color.selected-surface` |
| `color.cursor-text` | `color.selected-text` |
| `font.heading` | `font.body` |
| `font.measure` | `font.body` |
| `text.page-title` | `text.heading` |
| `text.section-title` | `text.heading` |
| `text.subheading` | `text.body` |
| `text.caption` | `text.small` |
| `text.label` | `text.body` |
| `text.micro` | `text.small` |
| `text.brand` | `text.subheading` |
| `weight.medium` | `weight.control` |
| `space.navigation-gap` | `space.control-gap` |
| `space.frame-narrow` | `space.control-x` |
| `border.current` | `border.focus` |
| `text.measure` | `text.heading` |
| `text.measure-wide` | `text.heading` |
| `radius.action` | `radius.control` |
| `radius.choice` | `radius.control` |
| `size.workspace` | `size.content` |
| `size.inspector` | `size.sidebar` |
| `color.series` | `color.text` |
| `color.series-end` | `color.text` |
| `leading.solid` | `leading.heading` |
| `radius.pill` | `radius.surface` |
| `radius.mark` | `radius.control` |
| `size.chart` | `size.visualization-viewport` |
| `size.chart-small` | `size.table-column-min` |
| `size.bar` | `size.icon` |
| `size.progress` | `size.icon` |
| `size.masthead` | `size.navigation-rail` |
| `size.action` | `size.control` |
| `size.nav-height` | `size.navigation-rail` |
| `size.nav-item` | `size.table-column-min` |
| `opacity.series` | `opacity.map-region` |
| `opacity.guide` | `opacity.map-region` |

明示した設定が優先されます。見出しに使う役割は、見出し用の行高と太さを共有します。PageFrameのタイトルは `page-title` を参照します。Container、Card、Dialog、Drawer、フローティングパネル、メガメニュー、フィードバック、通知センター、ツアー、Scheduler、Wizardの段階の組込み見出しは `section-title` を参照します。Statisticの数値は、数値の強調に従来の `heading` を使います。

関連する操作の間には `space.control-gap`、項目間には `space.field`、節の間や節全体の内側余白には `space.section` を使います。新しい設定例では、両プロファイルで項目間と節間の余白を区別します。既存アプリは現在のYAMLを使い続け、余白と見出しのサイズはその設定から決まります。

## 全ページと部品に共通する設計基準

利用者が対象を見分け、判断材料を読み、操作の結果を確認し、必要なら作業を再開できることを優先します。[Apple HIG のレイアウト](https://developer.apple.com/design/human-interface-guidelines/layout)に沿って情報の重要度と整列を先に決め、文字が大きくなったら配置を変えます。装飾や密度の違いは、この順序を崩さない範囲でプロファイルに持たせます。

### 6つの設計体系から採用した考え方

| 体系と公式資料 | 余白・グリッド | 文字・幅の変化 | UI Foundation での判断 |
| --- | --- | --- | --- |
| Apple HIG [配置](https://developer.apple.com/design/human-interface-guidelines/layout)・[文字](https://developer.apple.com/design/human-interface-guidelines/typography)・[操作](https://developer.apple.com/design/human-interface-guidelines/accessibility) | 共通の端をそろえ、字下げと近さで関係を示す | Dynamic Type に合わせて横並びを縦積みにし、行を伸ばす | 判断に必要な値を残す。補足だけを段階的に開示する |
| Google Material 3 [余白](https://m3.material.io/foundations/layout/grids-spacing/spacing)・[グリッド](https://m3.material.io/foundations/layout/grids-spacing/grids)・[文字](https://m3.material.io/styles/typography/type-scale-tokens) | まとまりごとに余白を変える。[Android の基準](https://developer.android.com/design/ui/mobile/guides/layout-and-content/grids-and-units)は配置に8dp、細部に4dp | 見出しやラベルを用途別に定義し、[利用できる幅](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes)で構成を変える | 操作を対象の近くに置く。端末名で列数を決めない |
| Microsoft Fluent 2 [配置](https://fluent2.microsoft.design/layout)・[文字](https://fluent2.microsoft.design/typography) | 4px基準とアイコン用の補正。12列は選択肢の一つ | Webの Body 1 は14px／20px。余白や配置は領域に合わせる | 列間と外側を区別する。アイコン固有の補正値を一般の間隔に持ち込まない |
| IBM Carbon [余白](https://carbondesignsystem.com/elements/spacing/overview/)・[2x Grid](https://carbondesignsystem.com/elements/2x-grid/overview/)・[文字](https://carbondesignsystem.com/elements/typography/overview/) | グリッドは8pxの基本単位。広い領域では16列も使う | 業務と表現重視の文字体系を分け、幅に合わせて列を変える | 同じ尺度の中で、一覧と読み物の密度・見出しを変える |
| Atlassian [余白](https://atlassian.design/foundations/spacing/)・[グリッド](https://atlassian.design/foundations/grid/)・[文字](https://atlassian.design/foundations/typography/) | 8px基準のトークンと、主領域の2・6・12列 | 見出し・本文・コードを区別。幅で列数と余白を変える | ページの整列は外側の領域で決め、部品内部は用途別の余白で組む |
| Ant Design [配置](https://ant.design/docs/spec/layout/)・[グリッド](https://ant.design/components/grid/)・[文字](https://ant.design/docs/spec/font/) | 基準単位8、24分割のグリッド | 基本文字14px／行高22px。幅に応じて列の占有範囲を変える | 表では列と数値の桁をそろえる。比較する値を狭幅でも残す |

各社の列数や寸法は比較のための値です。pt・dp・CSS px は別の単位です。以下の数値はこのリポジトリの設定例で採用した Web 向けの設計判断です。

### 余白は一つの尺度から選ぶ

全5プロファイルの余白は **8・12・16・24・32 CSS px** から選びます。余白なしは0です。部品とページのコードでは表の役割を使い、値を直接記述しません。

| 用途 | 役割 | guided | dense | coast・flow・print |
| --- | --- | ---: | ---: | ---: |
| ラベルと入力、関連操作の間 | `space.control-gap` | 12 | 8 | 8 |
| 項目間 | `space.field` | 24 | 16 | 24 |
| 節間 | `space.section` | 32 | 24 | 32 |
| ページ外周 | `space.page` | 32 | 16 | 32 |
| 操作の内側、横／縦 | `space.control-x` ／ `space.control-y` | 16／8 | 12／8 | 16／8 |
| 表のセル、横／縦 | `space.table-x` ／ `space.table-y` | 16／12 | 12／8 | 16／12 |
| 画面をまたぐ外周、通常／狭幅 | `space.frame` ／ `space.frame-narrow` | 32／16 | 32／16 | 32／16 |
| 共通ナビの間隔、通常／狭幅 | `space.navigation` ／ `space.navigation-gap` | 24／12 | 24／12 | 24／12 |

- 近い操作、項目、節の順に間隔を広げます。Stack の `compact`・`normal`・`wide` も同じ順です。FormLayout などで親が間隔を決めたら子の末尾余白は重ねません。
- 狭幅の外周や表の左右、編集パネル内の短いボタンは `space.control-gap` まで詰められます。余白を半分にしたり、枠線の太さを余白に流用したりしません。フォーカス枠の逃げ、選択欄の矢印、階層の字下げ、描画座標、仮想行の位置は、それぞれ必要な寸法から計算します。
- 既存アプリの尺度を保ちます。設定例とギャラリーでは、余白がこの尺度内に収まり、操作・項目・節の順に広がることを回帰試験で確認します。利用アプリの独自尺度や既存の同値設定は引き続き有効です。

### 文字とグリッド

- 操作や選択を下線で示すときは、漢字の下端や英字の下に伸びる部分と線を離します。ボタンとナビの下線には `text-underline-position: under` を使い、文字を拡大しても文字と線が重ならず、線が操作領域から切れないか実画面で確認します。
- ページ・節・小見出し・本文・補足の順に、guided は 2／1.5／1.25／1.125／1rem、dense は 1.625／1.25／1.125／1／0.875rem、3つの作例設定は 2／1.5／1.25／1／0.875rem です。本文行高は guided が1.6、他は1.5、見出しの行高は1.35です。手帖と観測会では広い画面の主題を3remで示し、狭い画面では `text.heading` に切り替えます。
- 一列から始め、内容の最小幅の合計と列間が収まるときだけ横に並べます。標準の本文領域の上限は `size.content`（1120px）、同等の項目の基準幅は `size.grid-item`（256px）です。例えば項目間24pxなら、内幅536pxで2項目、816pxで3項目が入ります。長いラベルや拡大した文字に必要な幅がこれを超えるときは先に折り返します。
- 比較の要らない情報は読み順を保って縦に並べます。時刻、数値、短い識別子は途中で分割せず、説明との境界で折り返します。表や図で二次元の移動が必要な場合はその領域に限り、キーボードでも内容に到達できるようにします。選択欄の表示が切れる場合は、選択内容の全文を近くで読めるようにします。

### 同じ製品で見せ方を変えるとき

3つの設定のうち、A（`coast`）は写真と白い面をつなぎ、青で現在位置を示します。B（`flow`）は暗い背景に淡い紫の系列を置き、黄緑を選択と確定に使います。C（`print`）は明朝の見出し、罫線、朱の印で情報を分けます。色以外にもチェック印、下線、現在時刻の文字を添えます。いずれも入力欄は編集状態を保ち、余白の尺度は同じです。

- トークンを読み込んだ親に `ui-composition` を指定します。`ui-workspace` はコンテナ幅が56rem以上のとき、主欄の横に `size.inspector` の補助欄を置きます。狭いときは主欄から順に縦へ並べます。
- `ui-scene` ではナビのDOMを共有します。幅56rem未満で操作を下端に移し、16rem以下で固定を解除します。見出しを移すときも、非表示の操作にフォーカスを残さないようにします。
- ページ内検索で操作を見つけられるようにする場合は、`hidden="until-found"` をボタンやリンクを囲む `div`、`header`、`nav` などに指定します。ボタン自体を隠すと、その直下のテキストを検索できないことがあります。
- 風速は数値に `text.measure` と `text.measure-wide` を使います。選択時刻は `color.cursor-text` と `color.cursor-surface`、データの系列は `color.series` と `color.series-end` です。軸の間隔はデータから計算します。表と地図の番号は並べ替えても変えません。
- 申請では入力欄と保存前後の差を隣に置きます。狭いときは縦に読み、一覧と詳細を行き来できます。主操作は1つに絞ります。データを送信する製品では保存中、失敗、結果不明を区別し、確認できるまで入力を消しません。
- 細い `color.divider` は装飾用です。入力の境界とフォーカスには専用の色を使います。図版に文字を重ねる場合は、実際の画像、切り取り位置、文字拡大時の背景を確認します。

新しい共通の役割は任意です。古い設定で省略した場合は、各プロファイル内の役割から値を補います。リポジトリの `examples/gallery/README.md` で操作画面6種と静的版、`docs/verification/observatory-design.ja.md` で設計判断と出典を確認できます。

### 操作と確認

1. 主操作は縦横44 CSS px以上を確保し、文字に合わせて広げます。AppleのiOS標準44ptと、[WCAG 2.2のターゲット最小サイズ](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)（例外を伴う24 CSS px）は別の基準です。
2. [通常文字のコントラスト](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)は4.5対1以上。選択・エラー・処理中を文字や形でも伝え、[フォーカス位置](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)を見える状態に保ちます。動きを減らしても同じ情報に到達できること、切り替え後も入力と処理結果が残ることを確認します。
3. [幅320 CSS pxでの再配置](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)と[文字200%](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)を個別に確認し、組み合わせても検証します。画面全体の横幅に加え、値の途中改行、操作の重なり、見出し順、選択中の項目と復旧操作を確認します。自動検査の結果と目視・実操作の結果は分けます。

# usage：npmパッケージからアプリへ組み込む

[English consumer guide](ui-library-consumer-guide.en.md)

生成した Angular の公開入口を利用アプリへ組み込み、必要な画面だけで部品を使うためのガイドです。要求カタログの全部品を一つの業務画面に配置する必要はありません。ツリーの選択、予定、一覧編集、添付、専門エディターなどを用途ごとの画面に分け、利用者の目的、欠損の影響、失敗時に保持する入力、復旧経路を先に決めます。

設定項目をまとめて確認するには [日本語の単一ファイル例](../examples/ui.config.example.yaml) を参照してください。設定の正本はアプリの設定本体と、そこから明示的に参照するYAMLです。[部品契約](ui-components.md)、[トークンと生成契約](design.md)、[CLIコマンド](commands.ja.md)と併せて読みます。生成した `.ui/generated/` は手編集せず、設定やパッケージ版を変更してCLIで同期・検査します。

## 導入から画面を作るまで

このガイドは、公開npmパッケージを自分のAngularアプリへ導入する開発者向けです。基本部品の導入に開発元のチェックアウトは不要です。[数式・QR・バーコードのローカルアーカイブ](#専門機能ごとの追加依存)を作る場合は、CLI と同じ版のソースが必要です。部品選びは[コンポーネント一覧](components.ja.md)、引数やエラー対処は[CLIコマンド一覧](commands.ja.md)を参照してください。

1. パッケージと、生成コードを使うアプリの依存関係を導入する。
2. `init`で設定を作り、アプリの目的と見た目をYAMLへ設定する。
3. `sync --dry-run`で確認し、`sync`で部品・スタイル・Skill・検査器を生成する。
4. 生成した部品とCSSをアプリへ組み込み、画面と業務処理を実装する。AIを使う場合は[生成Skillを読み込ませる](#aiに読み込ませて開発する)。
5. `check`、アプリの型検査・ビルド・操作確認を行う。変更時も設定を直して再同期する。

### パッケージを導入する

新規導入ではアプリのルートで次のコマンドを実行します。既存アプリでは初期化を省き、[0.10.0 からの更新](#npm-0100-からの更新)または [0.9.0 からの移行](#npm-090-からの移行)の手順を使います。`package.json` と `package-lock.json` を一緒に Git へ登録すると、開発環境や CI で `npm ci` を使って同じ版を導入できます。

```sh
npm install --save-dev --save-exact @hiroshi.inoue/ui-foundation@0.10.1
./node_modules/.bin/ui-foundation --help
./node_modules/.bin/ui-foundation init --language ja
```

CLI と `check-ui.cjs` は Node.js 22.22.3 以降の 22 系、24.15.0 以降の 24 系、26 系に対応します。`0.10.1` の検証環境は Node.js 26.15.1、macOS arm64、Angular/CDK 22.3.2、TypeScript 6.0.3 です。**生成 UI に必要な依存関係は、アプリ側で導入します。** 全件入口を使う場合は、画面で使う部品の数にかかわらず、専門部品のエンジンまで型解決できる必要があります。 [依存関係](#依存関係) · [利用契約](npm-beta-readiness.ja.md)

npm install後は`node_modules/@hiroshi.inoue/ui-foundation/docs/`で、導入した版の利用者文書を読めます。`sync` するとリリースノートを除く利用者文書が `.agents/skills/project-ui/references/docs/` へコピーされ、アプリ用のSkillと`project-context.md`も生成されます。開発元の計画・ADR・要求マトリクス・監査・検証履歴は配布せず、導入時の必須入力にはしません。

`init` は設定本体の `ui.config.yaml` と、その隣の `ui/` 配下に各ファイルを作ります。以下のコマンドはすべてアプリのルートから実行します。

### 目的と見た目を設定する

設定本体の `sources` から[編集対象のファイル](design.md#分割設定の構成)をたどります。設定本体とすべての参照先をまとめて Git で管理します。

| 項目 | 設定する内容 |
| --- | --- |
| `context` | 作るアプリの目的・目標・制約。開発者やAIの判断材料 |
| `primitives` | 色、長さ、書体などの具体値 |
| `semantic` | 本文、主操作、ページ余白など、用途と具体値の対応 |
| `profiles` | ID ごとに設計指針を `ui/context/profiles/`、用途別の上書きを `ui/tokens/profiles/` に置く |
| `default_profile` | 既定として使うプロファイルID |
| `output` | 生成専用ディレクトリ。ひな形は`.ui/generated` |
| `checks` | 静的検査するアプリソースや、理由付きの例外 |

`guided`／`dense`は設定例のIDです。名前自体に特別な機能はなく、2種類に限定されません。`guided`を選んでも手順画面が自動生成されるわけではありません。画面構成は開発者やAIが実装し、`context`や`guidance`の文章からCLIが色や寸法を推測することもありません。

例えば `guided` の角丸を変えるには、`ui/tokens/primitives.yaml` の既存の定義を次のように変更します。

```yaml
round-guided: { type: length, value: 8px }
```

既定で適用する ID は `ui.config.yaml` 直下の `default_profile` で選びます。変更した角丸を確認するには `guided` を指定して同期します。

## 設定の分割と復元

設定の移行は任意で、バージョン1から2への一方向です。バージョン1の単一ファイルも、プロファイルごとに1ファイルを使う従来のバージョン2の設定も引き続き使えます。`sync` と `check` は設定を自動分割しません。単一ファイルから分割する場合は、まず設定、パッケージとロックファイル、生成物、Skill を Git に保存してください。デザインの変更は移行と分けます。バージョン2の設定に同じ移行コマンドを実行しても構成は変わりません。

更新した CLI を使い、以下の `ui.config.yml` を実際の設定パスに置き換えます。既定のファイル名は `ui.config.yaml` です。

最初に同期予定を確認し、検査器を更新します。検査でエラーが出たら移行前に解消します。次に分割予定を確認し、問題がなければ設定を分割します。

```sh
./node_modules/.bin/ui-foundation sync --dry-run --config ui.config.yml
./node_modules/.bin/ui-foundation sync --config ui.config.yml
./node_modules/.bin/ui-foundation check --config ui.config.yml
./node_modules/.bin/ui-foundation migrate --split --dry-run --config ui.config.yml
./node_modules/.bin/ui-foundation migrate --split --config ui.config.yml
./node_modules/.bin/ui-foundation diff --config ui.config.yml --format json
./node_modules/.bin/ui-foundation check --config ui.config.yml
```

分割後は、設定ファイルと同じ階層の `ui/` にある各ファイルを、バージョン2の設定本体から参照します。分割先に同じ内容のファイルがあれば再利用し、内容が異なる場合は停止します。

移行だけなら `diff` は `changed: false` となり、検査結果も移行前と一致します。違いがあれば再同期する前にGitの差分を調べてください。コメント、承認内容、例外の理由を確認し、設定本体と参照先をまとめてコミットします。CIには引き続き設定本体のパスを指定します。

元に戻す場合は、移行前に保存した一式を Git から復元します。移行と無関係の変更は残してください。

## 静的検査の導入と更新

検査対象は `sources.checks.policy` の参照先で指定します。新規の `init` は `ui/checks/policy.yaml` に `src` を設定します。対象ディレクトリには、実際のTypeScript・Angular template・CSS/SCSS等の対象ファイルが必要です。アプリの配置が異なる場合は変更してください。`tsconfig` は省略できます。指定する場合は、アプリに存在する設定ファイルへのプロジェクト相対パスを使います。

```yaml
source_roots: [src]
# tsconfig: tsconfig.app.json
```

利用アプリのルートで、設定から部品・スタイル・Skill・検査器を一緒に生成します。設定変更や生成元の更新後も同じ手順で同期します。

```sh
./node_modules/.bin/ui-foundation sync --dry-run --config ui.config.yaml
./node_modules/.bin/ui-foundation sync --config ui.config.yaml
./node_modules/.bin/ui-foundation check --config ui.config.yaml
```

`output` の既定値は `.ui/generated/` です。`check-ui.cjs` だけをコピーしても実行できません。`checker/`、`policy.json`、`CHECKER-NOTICE.txt` を含む生成ディレクトリ全体と `.agents/skills/project-ui/` を Git で管理します。所有範囲や移行は[生成契約](design.md#生成と利用)に従います。

画面を追加するときは `angular.json` のソースルートと `checks.source_roots` を照合します。例えば `projects/admin/src` を追加した場合、`uncovered-project` が出たら検査対象へ加えます。アプリのCIでソース検査を必須にする実行例です。

```sh
./node_modules/.bin/ui-foundation check --require-source-checks
node .ui/generated/check-ui.cjs --require-source-checks
```

生成物の一致も検査するには1行目のコマンドを使います。同期済みの設定でソースだけを検査するには2行目を使います。既存違反を段階的に直す場合は確認済みの JSON 基準を `--baseline ui-check-baseline.json` で指定します。新規違反は修正し、警告は個別に確認します。内部参照の警告が出たら、必要な名前を公開している機能別の入口に変更します。意図した例外には理由と再確認条件を残します。 [検査範囲・差分判定と例外](static-checks.ja.md)

安定メッセージ ID を使うアプリは、表示や読み上げの翻訳漏れと、辞書の ID・引数を検査できます。[翻訳漏れの検査を有効にする](static-checks.ja.md#翻訳漏れの検査)

ソース検査を有効にすると、CLI と生成した検査ツールはアプリまたは上位ワークスペースの `@angular/compiler` 22 系と `typescript` 6.0 系（または 21 系と 5.9 系）を読み込みます。CI でも検査前にアプリの開発用依存関係をインストールしてください。生成後は UI Foundation 本体のチェックアウトなしで実行できます。検査ツールはブラウザーバンドルから除外してください。

```sh
node .ui/generated/check-ui.cjs --config ui.config.yaml
node .ui/generated/check-ui.cjs --config ui.config.yaml --format json
```

利用アプリの既存 `package.json` の `scripts` へ、次の項目を追加し、CIやbuildの前段で実行します。このコマンドは設定から生成先を読み取ります。

```json
{
  "scripts": {
    "ui:check": "ui-foundation check --config ui.config.yaml --require-source-checks"
  }
}
```

上の`ui:check`は利用アプリで追加するスクリプトの例です。ui-foundationをインストールしても、このスクリプトがアプリへ自動追加されるわけではありません。このスクリプトは、生成一致と設定したアプリソースを確認します。本体CLIの `check` は設定・生成物の一致と指定ソースを検査します。同梱版は設定と生成policyの一致・指定ソースを検査し、生成物全体の一致や所有範囲の確認は代替しません。policy未同期を検出したら、生成物を手直しせず本体CLIで再同期します。

### 判定と修正の進め方

- 確定した違反、設定不備、対象欠損、読み取り・解析失敗は終了コード1です。診断のファイル・行・ルール・理由を確認し、アプリのソースや正本設定を修正します。
- 静的に確定できない箇所は警告として残り、警告だけなら終了コード0です。動的な値やCSSの供給元等を確認し、必要な実行時・操作検証を別に行います。終了0を視覚品質・アクセシビリティ・実利用の合格に広げません。
- `checks` がない既存設定は `NOT_CONFIGURED` です。ソース検査を導入する場合は対象を設定して再同期します。
- 外部部品の承認や配置寸法等の例外には、用途に応じた理由と対象を明示します。警告を消すための全ファイル除外や一律承認は行いません。

対象・除外、承認部品、理由付き例外、JSONの使い方、静的に確認できない範囲は[静的検査の設定・配布・判定範囲](static-checks.ja.md)にまとめています。

## AIに読み込ませて開発する

標準のAI向けSkill・参照手順・生成contextの説明は英語です。人間向けのこのガイドやAPI・設計資料には日英版を用意し、標準Skillは英語版を参照します。アプリに同期される入口は `SKILL.md` です。アプリがYAMLに記述した文脈やラベルは原文を保持します。

ファイルを参照できる開発AIに、生成したSkillと設計指針を渡して画面の作成・修正を依頼できます。ui-foundationは、AIが提供部品と採用したデザイン設定を使うための開発指針を生成します。AIモデルの起動・選択やAPIへの接続は行いません。

### 1. 初回のsyncを終えて、参照するファイルを確認する

パッケージ導入、YAMLの編集、最初の`sync`を終えてから、AIの作業対象を**利用先アプリのルート**にします。`init`だけではSkillはまだ生成されません。

入口は `.agents/skills/project-ui/SKILL.md` です。隣の `project-context.md` には、アプリの目的・制約、プロファイルごとの設計指針、既定値、生成先 `output`、設定本体のパス `config_path` が入ります。解決済みのトークン値、用途別の上書き、承認一覧、例外一覧は含みません。

| 作業 | 必要に応じて確認する内容 |
| --- | --- |
| 画面設計 | `ui-foundation inspect overview` で全体を確認し、適用中の ID で `ui-foundation inspect profile <id> --context-only` を実行。CLI が使えないときは同期済みの `project-context.md` |
| 部品実装 | `inspect component <name>` と Skill の `references/docs/` 内の該当する API・依存条件 |
| デザイン変更 | `inspect token <role>`、`inspect primitive <name>` と該当する YAML。上書き一覧が必要なら `inspect profile <id>` |
| 検査エラーの修正 | 指摘されたルール、対象コードと関連する検査設定・承認・例外 |

CLI は表示項目を絞った場合も設定全体を検証します。別名の YAML を使う場合は同期時と同じ `--config` を指定します。`output` を変更しても Skill の生成先は固定です。

### 2. AIへファイルの読み込みを依頼する

AIツールのファイル参照・添付機能、またはローカルファイルの読み取り機能を使います。Skillを自動探索するか、どのタイミングで選ぶかはAIツール側の仕様によるため、このガイドではパスを明示して読み込ませます。インストールや`sync`の成功だけで、AIが内容を読んだとは扱いません。

例えば次のように依頼します。

```text
.agents/skills/project-ui/SKILL.md を読み、アプリの目的と適用中のプロファイルを確認してください。
inspect overview と inspect profile <id> --context-only を使い、
CLIが利用できないときは同期済みの project-context.md を参照してください。
トークンや検査設定は作業に必要なものだけを確認してください。
使う部品のAPIと依存条件は、Skillが参照するreferences/docs/の英語版から確認してください。
読めたファイル、採用するプロファイル、生成先を簡潔に示してください。
不足するファイルや参照できない資料がある場合は、その箇所を報告してください。
```

AIの返答では、読み込んだパス、設定に存在するプロファイルID、現在の生成先が自分のアプリと一致していることを確認します。ファイルを読めない場合は、そのAIツールで参照可能な形で必要な資料を渡します。AIが示した内容が実際のファイルと一致するかも確認してください。

### 3. 画面作成や設定変更を依頼する

読み込み後は、作りたい機能、使うデータ、既存処理との接続、確認したい操作を伝えます。例えば、既に一覧取得・保存処理を持つアプリなら次のように依頼できます。

```text
読み込んだproject-uiの手順に従い、申請の一覧と編集画面を作ってください。
プロファイルは概要にある default_profile を使ってください。
既存の一覧取得・保存処理と、生成済みの公開部品を使ってください。
検索、対象の選択、入力、保存結果を確認できる構成にしてください。
処理中・エラー・一部情報の欠損も扱い、入力を保持してください。
変更したアプリのファイル、使った部品、実行した検証と未確認事項を報告してください。
```

画面構成と業務処理は、AIがアプリのソースへ実装します。生成部品の公開入口とセマンティックトークンを使い、生成ディレクトリや生成Skillへ業務コードを置かないようにします。

見た目を変える依頼では、例えば「本文を大きくし、入力欄の間隔を広げたい」と目的を伝え、AIに正本YAMLの変更案を出してもらいます。採用する具体値と対応関係を該当する YAML へ反映し、同期済みの設定なら `diff --format json` で差分を確認してから、次の順で同期・検査します。生成したCSSや`project-context.md`を直接書き換えて合わせる手順にはしません。

```sh
./node_modules/.bin/ui-foundation sync --dry-run
./node_modules/.bin/ui-foundation sync
./node_modules/.bin/ui-foundation check --format json
```

別名のYAMLを使う場合は全コマンドへ同じ`--config`を指定します。`context`や`guidance`の説明を変えただけではトークン値は変わりません。AIが目的から具体値を提案し、人が採用した設定をCLIが生成する、という分担です。

### 4. 診断をAIへ渡し、変更後の結果を確認する

`check --format json` の関連する診断と終了コードを AI へ渡すと、生成差分やソース診断を根拠に修正を依頼できます。本体CLIの`differences`と`source.diagnostics`を使い、警告や`NOT_CONFIGURED`を合格へ読み替えないようにします。[検査結果の読み方](commands.ja.md#終了コード警告not_configured)も参照してください。

AIの作業後は、アプリの差分、採用した設定、実行した型検査・ビルド・主要操作を確認します。静的検査だけでは画面の見た目や使いやすさを判定できないため、実画面も確認します。

設定やパッケージ版を変更して再同期した場合は、更新された`SKILL.md`、`project-context.md`、必要な参照文書をAIへ読み直させます。新しい会話でも、上の読み込み依頼から始められます。

## 設定を画面へ適用する

`sync`が出力した`tokens.css`には、`default_profile`を`:root`へ適用する定義が入っています。別のプロファイルを使う領域だけ、設定に存在するIDを`data-ui-profile`へ指定します。

```html
<main class="app-screen" data-ui-profile="guided">
  <!-- この領域へ生成部品を配置する -->
</main>
```

初期値に固定して使うなら、切替UIを実装する必要はありません。実行時に切り替える場合は、生成した`profiles.ts`の`uiProfiles`から有効なIDとラベルを読み、属性を変更します。入力や取得状態を作り直さない構成にしてください。属性の変更はYAMLへ保存されず、次の起動時の初期値を変えるには設定またはアプリの保存処理が必要です。

### CSSとTailwindを読み込む

アプリのグローバルCSSへ生成CSSを読み込みます。次はアプリのルート直下へ生成し、`src/styles.css`へ記述する場合の例です。ファイルの位置を変えた場合は相対パスも合わせます。Angularのグローバルスタイル設定へこのファイルを登録してください。

```css
@import "tailwindcss" source(none);
@import "../.ui/generated/tokens.css";
@import "../.ui/generated/tailwind.css";
@import "../.ui/generated/angular/styles.css";

@source "./**/*.ts";
@source "./**/*.html";
@source "../.ui/generated/angular/**/*.ts";

.app-screen {
  font-family: var(--ui-font-body);
  font-size: var(--ui-text-body);
  line-height: var(--ui-leading-body);
  color: var(--ui-color-text);
  background: var(--ui-color-background);
  padding: var(--ui-space-page);
}
```

Tailwind v4を処理するビルド環境が必要です。生成部品のTypeScript内にもinline templateがあるので、アプリのHTMLだけでなく生成ソースも`@source`に含めます。Tailwindを使わないアプリは、Tailwind用のimportと`@source`を省き、`tokens.css`と`angular/styles.css`をグローバルCSSとして取り込み、画面のCSSから同じセマンティック変数を使います。専門部品の追加CSSやworkerは[CSSと配布資産](#css-と配布資産)を確認してください。

### 3つのデザインを使う

このソース版の[デザイン設定例](../examples/ui.config.showcase.yaml)は `coast`（光と余白）、`flow`（風の軌跡）、`print`（版画と活字）の3つを収録しています。初期値は `coast` です。通常の `init` で作る `guided` と `dense` は、業務画面の出発点として引き続き使えます。

**画面ごと試す場合**は、UI Foundation のソースツリーで `npm ci`、`npm run samples:starter` を実行します。表示された出力先を作業用にコピーし、そこで `npm ci` と `npm run build` を実行します。生成・静的検査・Angularのコンパイルが終わったら `dist/index.html` を開きます。生成物を直接調整する手順はありません。ローカルパッケージ、設定、6画面の実装、挿絵、静的版の原稿が揃っています。

**設定を使う場合**は、このソース版のパッケージを入れた新しいAngularアプリで、上の単一ファイルを `ui.config.yaml` として保存します。この場合は `init` を省きます。作例では `default_language: ja` を指定しています。部品の標準文言と書式を英語にする場合は、最初の `sync` の前に `default_language: en` に変更してください。検査先の初期値は `src` です。既存の設定は上書きせず、別フォルダで生成結果を比較してください。ダウンロード用設定には作例固有の検査例外を含めません。

```sh
./node_modules/.bin/ui-foundation sync
./node_modules/.bin/ui-foundation check
```

画面構成を使う場合はグローバルCSSで `angular/styles.css` の直後に次のファイルを読み込みます。写真、原稿、数値、選択や保存の処理は利用アプリが用意します。

```css
@import "../.ui/generated/angular/composition.css";
```

次は、見出し、数値、単位、補足をアプリから受け取る例です。コンテナ幅が56rem以上では補足が右側（RTLでは左側）に並び、狭いときは主欄の後に続きます。

```html
<main class="ui-composition" data-ui-profile="coast">
  <div class="ui-workspace">
    <section class="ui-panel">
      <h1 class="ui-title">{{ title }}</h1>
      <div class="ui-reading"><strong>{{ value }}</strong><span>{{ unit }}</span></div>
    </section>
    <aside class="ui-panel">{{ summary }}</aside>
  </div>
</main>
```

`ui-reading` は値を表示するためのCSSクラスです。時系列を選択するには [ReadingPlot](ui-components.md#readingplot) を使います。画面に入力欄があるときは、同じ親要素の `data-ui-profile` を切り替え、下書きや編集位置を維持します。

### 時刻が進んでも操作位置を保つ

`angular/composition.css` には、内容が変わる部分に幅を確保する `data-ui-reserve` があります。表示する値は子の `span` 1つに入れます。属性には、同じ書体で一番幅の広い表記を入れます。見本はサイズの計算だけに使います。

```html
<strong data-ui-reserve="00°"><span>{{ elevation }}°</span></strong>
```

数字には `font-variant-numeric: tabular-nums` を使います。`font` を一括指定する場合は、その後に指定してください。動きのある作例では、時刻・仰角と「再生」「一時停止」のラベルにこの仕組みを使います。言語と文字倍率を変え、桁が減っても同じ場所を押して止められることを確かめます。

## 公開入口と Angular のビルド

新規開発では部品・サービス・型を用途別の公開入口から読み込みます。次の例は **0.10.1** で生成先が既定の場合の `src/app.ts` です。

```ts
import { Tooltip, type PopupTrigger } from '../.ui/generated/angular/popup';
import { Snackbar, NotificationHost, NotificationService, type NotificationOptions } from '../.ui/generated/angular/notification';
```

`ui-foundation inspect component Tooltip` や `ui-foundation inspect component Snackbar` で入口を確認できます。0.10.1 の全公開 API は [API 目録](ui-library-api.json) の `public_exports` で `name` を検索してください。推奨パスは `angular/<entry>` です。`kind: "type"` は `import type` で読み込みます。`also_from` は同じ定義を公開する他の入口です。アイコンの `shape` や `provideUiIcons` のように同名で定義が異なる場合は `entry` も確認します。`files` には内部実装も含まれます。

### npm 0.10.0 からの更新

画面のコードや YAML はそのまま使えます。更新前に、アプリ、パッケージ定義、ロックファイル、追加アーカイブ、YAML、生成物、スキルをまとめて保存します。

1. `npm install --save-dev --save-exact @hiroshi.inoue/ui-foundation@0.10.1` を実行し、使用中の[数式・QR・バーコードのアーカイブ](#専門機能ごとの追加依存)も 0.10.1 にそろえます。
2. `init` は省きます。`sync --dry-run` で差分を確認し、`sync` で生成先のバージョン情報とスキルの資料を更新します。`check`、アプリのビルド、主要な操作を確認します。
3. 0.10.0 に戻す場合は、更新前の一式を復元し、更新で追加したファイルが残っていないことを確認します。`npm ci`、`check`、ビルドと操作確認をやり直します。

### npm 0.9.0 からの移行

1. アプリのコード、依存定義、ロックファイル、ローカルアーカイブ、設定、生成物、Skill をまとめて Git に保存します。
2. `npm install --save-dev --save-exact @hiroshi.inoue/ui-foundation@0.10.1` を実行します。数式・QR・バーコードを使う場合は[対応するアーカイブ](#専門機能ごとの追加依存)も 0.10.1 にそろえます。
3. 既存の設定で `sync --dry-run` の差分を確認し、`sync` と `check` を実行します。`init` は不要です。
4. `PlaybackTimeline` の `selectedTrack` と `selection` を `InputSignal<T>` として保持している場合は、値の読み取りに `Signal<T>` を使います。入力自体は `selectedTrackSource` と `selectionSource` で参照できます。テンプレートの入力名は変わりません。型検査とビルドを実行し、選択とキーボード操作を確認します。

0.9.0 に戻すには、手順1で保存した一式を復元し、`npm ci`、`check`、ビルドを再実行します。

### npm 0.8.0 からの移行

下表で「0.9.0」と記した入口と `queryTable` を使うには、生成ツールを 0.9.0 に更新して再同期します。`angular/overlays`（ポップアップ・オーバーレイ・ドロワー）、`angular/notices`（通知・操作結果・ツアー）、`angular/index` の既存の import はそのまま利用できます。

1. `package.json`、ロックファイル、利用中のローカルアーカイブ、設定本体と参照先、生成物、Skill をまとめて Git に保存します。[CLI と依存関係の変更点](npm-beta-release-notes.ja.md#090)も確認してください。
2. `npm install --save-dev --save-exact @hiroshi.inoue/ui-foundation@0.9.0` を実行し、利用中の[数式・QR・バーコードのローカルアーカイブ](#専門機能ごとの追加依存)も 0.9.0 にそろえます。`init` は省き、既存の設定を使います。
3. 今回公開された参照に対する `generated-internal-import` の例外だけを外します。`sync --dry-run` で差分を確認してから `sync` と `check` を実行します。`--config` には同じ設定本体のパスを指定してください。[単一ファイルの分割](#設定の分割と復元)は更新後に別途行えます。
4. ローカルの別名を維持し、型の読み込みや再エクスポートも含めて画面ごとに移行します。`check`、Angular の厳密な型検査、アプリのビルドを実行し、フォーカス、Escape、通知を閉じる操作を確認します。型検査に必要な依存でも、ツリーシェイキングで未使用コードが除去されることがあります。依存関係と配信サイズは開発・本番の両ビルドで確認します。

0.8.0 に戻すときは、0.9.0 で追加した入口を使うアプリの import を元に戻し、Git に保存したパッケージ、ロックファイル、追加アーカイブ、設定、生成物、Skill をまとめて復元します。[復旧手順](npm-beta-readiness.ja.md#更新と復旧)

0.7.0 では `SortableList` を `angular/collections` から読み込みます。0.6.0 と 0.7.0 では `angular/sortable-list` は内部実装で、`angular/motion` は含まれません。`angular/dialog` と `angular/dialog-variants` は 0.7.0 から公開しています。

### 用途別の入口

| 公開入口 | 用途 |
| --- | --- |
| `angular/action-control.ts` | ボタンの `ActionControl`、リンクの `ActionLink` とその型を個別に読み込む。この入口をサポートする版で使えます。 |
| `angular/core.ts` | 操作部品、Card、ネイティブ入力欄と、対応するアイコン・翻訳 API を使う。 |
| `angular/forms.ts` | テキスト入力、複数行入力、ラベル付きのネイティブ入力欄を使う。 |
| `angular/layout.ts` | `Stack` などの配置部品とレイアウト用の型を使う。 |
| `angular/disclosure.ts` | `Disclosure` で内容を開閉する。 |
| `angular/interaction.ts` | `Splitter`、`MoveHandle`、`ResizeHandle` と `InteractionSession` を使う。 |
| `angular/async-region.ts` | `AsyncRegion` と `AsyncRegionState` を単独で読み込む。 |
| `angular/execution.ts` | `ExecutionStatus` と要求・応答の状態遷移を使う。 |
| `angular/sortable-list.ts` | `SortableList`、行テンプレート、並べ替えの型と関数を使う。 |
| `angular/motion.ts` | 開閉用の `DisclosureMotion` と並べ替え用の `SortableListMotion` を必要に応じて使う。 |
| `angular/playback-model.ts` | `PlaybackDocument` の検証と指定時刻の値の評価を行う。 |
| `angular/playback.ts` | `PlaybackController`、`PlaybackControls` と `PlaybackScroll` で時刻と操作を共有する。 |
| `angular/playback-editor.ts` | `PlaybackEditor` でシーン、トラック、キーフレームを編集する。 |
| `angular/playback-media.ts` | `MediaPlaybackSync` で音声または動画1本の時刻に合わせる。 |
| `angular/playback-drawing.ts` | `projectDrawing` の結果は表示専用。編集時は元のワークスペースに `applyPlaybackProjectIntent` を適用する。 |
| `angular/drawing.ts` | `DrawingSurface` で SVG を編集する。 |
| `angular/drawing-model.ts` | `DrawingState`、`DrawingIntent`、履歴、検証、保存用 JSON を扱う。 |
| `angular/drawing-tools.ts` | `DrawingToolbar`、`DrawingObjectList`、`DrawingLayers`、`DrawingInspector` を配置する。 |
| `angular/drawing-layout.ts` | `layoutDrawing` で自動配置の操作を作る。 |
| `angular/drawing-canvas.ts` | `drawingCanvas` を編集領域へ渡す。 |
| `angular/step-navigation.ts` | 導入した版にこの入口がある場合、個別に読み込んで手続きの進行状況を表示できる。 |
| `angular/page-frame.ts` | PageFrame |
| `angular/navigation.ts` | Navigation, NavigationItem, Breadcrumb |
| `angular/feedback.ts` | Alert, EmptyState, ResultState, ProgressBar, Spinner, Skeleton, LoadingOverlay |
| `angular/data-table.ts` | DataTable, TableContainer, TableColumn, createTableState, `queryTable` (0.9.0) |
| `angular/selection.ts` | Select, MultiSelect, Listbox, ListChoiceTemplate, Combobox, Checkbox, Switch |
| `angular/display.ts` | Descriptions, DescriptionTemplate, Typography, Badge, Tag, Avatar, Statistic, Meter |
| `angular/file-upload.ts` | FileUpload, UploadList, selectFiles, uploadProgress |
| `angular/dialog.ts` | Dialog, DialogTemplate, DialogCloseRequest, DialogCloseReason, DialogResult, DialogContext |
| `angular/dialog-variants.ts` | ConfirmDialog, AlertDialog, FormDialog, DynamicDialogHost, DynamicDialogService, DynamicDialogRef, DynamicDialogConfiguration, UI_DYNAMIC_DIALOG_DATA, UI_DYNAMIC_DIALOG_REF |
| `angular/action-tools.ts` | IconButton, SplitButton, CopyButton, Toolbar |
| `angular/navigation-menus.ts` | SideNav, AnchorNavigation, Menu, Menubar, MegaMenu, CommandPalette |
| `angular/containers.ts` | Tabs, TabPanel, Panel, Accordion, AccordionItem |
| `angular/popup.ts` | 0.9.0 · Tooltip, Popover, HoverCard, ConfirmPopover, PopupTemplate, PopupCloseRequest, PopupTrigger, PopupArea, PopupContext, PopupCloseReason, PopupResult |
| `angular/notification.ts` | 0.9.0 · Snackbar, NotificationHost, NotificationService, NotificationScope, NotificationOptions, ScopedNotificationRecord, NotificationRequest, NotificationRecord, NotificationSeverity, NotificationPosition, NotificationDismissReason, NotificationDedup |
| `angular/overlay.ts` | 0.9.0 · OverlayHost, OverlayRegistry, OverlayPlacement, OverlayCloseReason |
| `angular/drawer.ts` | 0.9.0 · Drawer, BottomSheet |
| `angular/action-feedback.ts` | 0.9.0 · ActionFeedback, ActionFeedbackState |
| `angular/notification-center.ts` | 0.9.0 · NotificationCenter, CenterNotification, NotificationReadChange |
| `angular/tour.ts` | 0.9.0 · Tour, TourStep, TourCloseReason |
| `angular/overlays.ts` | 互換 · `popup`, `overlay`, `drawer`, MoveHandle, ResizeHandle, PanelRect |
| `angular/notices.ts` | 互換 · `notification`, `notification-center`, `action-feedback`, `tour`, AsyncRegion, AsyncRegionState |
| `angular/content.ts` | ReadMore, CodeBlock, InlineCode, Watermark, Timeline |
| `angular/form-controls.ts` | RadioGroup, NumberInput, PasswordInput, SearchInput, OTPInput, Slider, InlineEdit |
| `angular/date-controls.ts` | Calendar, DatePicker, TimePicker, DateRangePicker, DateInputFormat |
| `angular/form-workflow.ts` | FormLayout, FormGroup, FormErrorSummary, Wizard, WizardStep |
| `angular/filters.ts` | FilterBuilder, FilterField, FilterRule, compileFilter |
| `angular/collections.ts` | GridList, List, DataView, VirtualList, InfiniteScroll, TransferList |
| `angular/trees.ts` | Tree, TreeSelect, Cascader, OrganizationChart, TreeNode |
| `angular/advanced-table.ts` | DataTableView, Pagination, DataGrid, TreeGrid, VirtualDataTable, CellEditor, TableGridCell |
| `angular/media.ts` | Image, ImageViewer, Lightbox, Gallery, Carousel, ImageCropper, MediaPlayer |
| `angular/boards.ts` | Kanban, KanbanCardTemplate, BoardColumn, BoardCard |
| `angular/file-browser.ts` | FileExplorer, FileExplorerItemTemplate, ExplorerNode |
| `angular/messaging.ts` | Chat, MessageList, MessageComposer, ChatMessage |
| `angular/feature-models.ts` | ChartSeries, MapMarker, SheetModel, CodeLanguage, checkedRichDocument |
| `angular/index.ts` | 互換 · すべての専門機能の依存を解決できるアプリ向けの全件入口。 |

`sync` は引き続き全ソースを生成します。上記の個別入口は Angular、CDK、RxJS の基本構成で利用できます。生成ディレクトリ全体を `tsconfig` の `include` に追加すると、未使用のエンジンも型検査の対象になります。アプリのソースを起点にし、型も含めて使う入口から読み込んでください。次の例では、表計算や PDF プレビュー用の依存・ワーカーは不要です。

```ts
import { Dialog, type DialogResult } from '../.ui/generated/angular/dialog';
import { ConfirmDialog } from '../.ui/generated/angular/dialog-variants';
import { DataTable, TableContainer, type TableColumn } from '../.ui/generated/angular/data-table';
import { FileUpload } from '../.ui/generated/angular/file-upload';
import { Select, MultiSelect, Listbox } from '../.ui/generated/angular/selection';
```

ダイアログだけを使う場合は、上の例の先頭行だけで部品と結果の型を読み込めます。`angular/dialog` からは、表にある6つのうち必要なものを名前付きで読み込みます。別名や型だけの指定にも対応しています。テンプレート文字列、スタイル、初期フォーカス用の内部定数は対象外です。確認画面や動的ダイアログには `angular/dialog-variants` を使います。どちらも ECharts や PDF.js は不要です。

`angular/overlay` では表の4つのうち必要なものを名前付きで読み込みます。位置計算用の関数は内部実装です。`Menu` と `MenuItem` は `angular/navigation-menus` から読み込みます。`angular/floating-panel` や `angular/notifications` は内部実装です。

0.6.0 から更新する際、既に `Dialog` を `angular/dialog` から名前付きで読み込んでいる場合、パスの変更は不要です。新たに公開された参照に対する `generated-internal-import` の例外だけを削除し、0.7.0 で `sync --dry-run`、`sync`、`check`、アプリのビルドを順に実行してください。未使用の専門部品で解決エラーが出たら、ほかのファイルや再エクスポートに残った全件入口と、型検査の対象範囲を確認します。`ChartSeries` などのモデルは `angular/feature-models` から取得できます。

`action-control`、`layout`、`disclosure` が実行時に参照する Angular パッケージは `@angular/core` です。共通の生成トークンと部品用 CSS を読み込んでください。

ボタンやリンクだけを使う画面では、生成先が既定の `.ui/generated/` の場合は次のように指定できます。この入口からは、遅延ルートの開発ビルドでも操作部品に必要な翻訳だけを読み込みます。アイコンを使う場合は [必要なアイコンを登録](#アイコンの登録) してください。

```ts
import { ActionControl, ActionLink } from '../.ui/generated/angular/action-control';
```

この公開入口に対応した版へ更新するときは、この import 用の `generated-internal-import` 例外があれば設定から削除し、`sync` と `check` を順に実行してください。

カードとラベル付きのフォーム項目には `core` を使います。生成先が既定の場合、次のように読み込みます。

```ts
import { Card, FormField, FieldControl } from '../.ui/generated/angular/core';
```

`core` は Angular core・common・CDK と CDK の peer である Angular Forms、RxJS を参照します。アプリのビルドと起動に必要な Angular パッケージも用意してください。TypeScript の検査対象にはアプリのソースを指定し、生成コードは import を通じて取り込みます。全生成ソースを glob で指定すると、専門部品の依存関係まで型検査対象になります。共通のトークンと部品用 CSS を読み込んでください。`core` を使うための `sideEffects` 指定や専門部品の CSS・worker は不要です。既存の全件入口も引き続き利用できます。

Angular CLI 22.3.2で作り、Angular FormsとRxJSを含むアプリなら、基本部品とフォームには CDK を追加します。

```sh
npm install --save-exact @angular/cdk@22.3.2
```

フォーム用の入口は `core` と同じ依存構成で使えます。

最初はテキスト入力を一つ組み込めます。次は`src/app.ts`に置くstandalone componentの例です。既存のアプリでは、自分の画面へimportとtemplateを組み込んでください。

```ts
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {TextInput} from '../.ui/generated/angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TextInput, ReactiveFormsModule],
  template: `
    <main class="app-screen">
      <ui-text-input controlId="application-name" label="申請名"
        [formControl]="name" />
    </main>
  `,
})
export class App {
  readonly name = new FormControl<string | null>('');
}
```

この例ではアプリが`name`を所有します。保存先への送信や成功・失敗の処理は、アプリ側で接続します。次は、型付きテンプレートを使うTreeの例です。importの相対パスはソースファイルの位置に合わせて変更します。

```ts
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {
  Tree, TreeSelect, TreeNodeTemplate,
  type TreeNode,
} from '../.ui/generated/angular/trees';

interface Department { amount: number; description: string; }

@Component({
  selector: 'department-screen',
  standalone: true,
  imports: [Tree, TreeSelect, TreeNodeTemplate, ReactiveFormsModule],
  template: `
    <ui-tree treeId="departments" label="部署一覧" [nodes]="nodes">
      <ng-template [uiTreeNodeTemplate]="nodes" let-node let-level="level">
        {{node.label}} {{node.data?.amount?.toFixed(0)}} {{level}}
      </ng-template>
    </ui-tree>
    <ui-tree-select controlId="department" label="代表部署"
      [nodes]="nodes" [formControl]="selected" />
  `,
})
export class DepartmentScreen {
  readonly nodes: readonly TreeNode<Department>[] = [
    {id: 'operations', label: '運用', data: {amount: 2, description: '第二部署'}},
  ];
  readonly selected = new FormControl<readonly string[] | null>(null);
}
```

`TreeNodeTemplate` の `[uiTreeNodeTemplate]`、`SchedulerEventTemplate` の `[uiSchedulerEvent]`、`TableTemplate` の該当契約へ型付きの配列を渡すと、template context の型を Angular が検査できます。`TreeNode<Department>.data.amount` に `toUpperCase()` を使うと strictTemplates で失敗します。型を `any` へ広げるとこの検査を失います。

公開barrelを読むアプリの入口を`include: ["consumer.ts"]`のように指定できます。生成物の全 glob を root file に追加する必要はありません。実アプリではアプリ自身の入口と画面を `include` に指定します。

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ES2022",
    "moduleResolution": "bundler",
    "lib": ["ES2022", "DOM"],
    "strict": true,
    "experimentalDecorators": true,
    "skipLibCheck": true,
    "noEmitOnError": true
  },
  "angularCompilerOptions": {
    "strictTemplates": true,
    "strictInjectionParameters": true
  },
  "include": ["consumer.ts"]
}
```

アプリ側の Angular builder を使う場合はその標準 linker を使用します。esbuildなどで独自にビルドする場合は、`ngc`の出力をbundleし、partial-compiledなAngular依存を`@angular/compiler-cli/linker/babel`でlinkする構成が必要です。ブラウザー向けESM、code splitting、productionの`ngDevMode: false`を適切に設定してください。生成した TypeScript をリンクなしにそのまま配信する構成にはしません。

### 配置を確定する、処理の結果を照会する

`angular/interaction`、`angular/async-region`、`angular/execution` は 0.8.0 から使えます。0.7.0 では `Splitter` は `angular/containers`、`MoveHandle` と `ResizeHandle` は `angular/overlays`、`AsyncRegion` は `angular/notices` から読み込みます。ここで紹介する確定通知と実行状態は、生成した版が対応している場合に使ってください。

分割領域では、親が確定済みの比率を持ち、変更を確定したときだけ更新します。操作中の比率は部品が表示します。矢印キーで一段階ずつ変更できます。Space の後は Enter で確定、Escape で取消しです。[移動とサイズ変更の契約](ui-components.md#interactionsession) も同じです。

```html
<ui-splitter splitterId="review" primaryLabel="申請内容" secondaryLabel="領収書"
  [ratio]="savedRatio()" (ratioCommitted)="savedRatio.set($event.value)">
  <section uiSplitPrimary>申請内容</section>
  <section>領収書</section>
</ui-splitter>
```

承認と領収書の照合のように、別々に進む処理はキーごとに状態を保持します。[実行表示](ui-components.md#executionstatus) の `intent` に対して、最新の権限で処理できるかを調べ、通信を始める前に画面の状態を更新します。状態が変わらなければ要求を送りません。

```ts
import type { WritableSignal } from '@angular/core';
import {
  receiveExecution, requestExecution, stopExecutionObservation, type ExecutionAction, type ExecutionIntent,
  type ExecutionState, type ExecutionUpdate,
} from '../.ui/generated/angular/execution';

export function decide(job: WritableSignal<ExecutionState>, intent: ExecutionIntent,
    allowed: readonly ExecutionAction[],
    send: (action: ExecutionAction, state: ExecutionState) => void) {
  const before = job();
  const next = requestExecution(before, intent, allowed, before.requestId + 1);
  if (next === before) return;
  job.set(next);
  send(intent.action, next);
}

export function accept(job: WritableSignal<ExecutionState>, snapshot: ExecutionUpdate) {
  job.update(current => receiveExecution(current, snapshot));
}

export function disconnected(job: WritableSignal<ExecutionState>, request: ExecutionState) {
  job.update(current => stopExecutionObservation(current, request));
}
```

`send` はアプリ側で用意します。照会では元の `operationId` に対して読み取りを行います。未着や通信切断で結果が確定しないときは、切断した要求に対して `disconnected` を呼び、再照会できるようにします。別の要求への応答を現在の番号に付け替えたり、権限が確認できないまま操作を再表示したりしないでください。画面を閉じるときは購読を終了し、下書きと要求の対応を保持します。実処理の取消しにはサービス側の応答が必要です。

### フォーカス、再生の保留、現在章

- `button[uiAction]` に `[disabled]="done()"` と `[focusOnDisable]="result"` を指定すると、フォーカスを持つボタンが無効になった時に `<p #result tabindex="-1" role="status">{{ message() }}</p>` などの残る要素へフォーカスを移せます。ボタンの撤去、パネルを閉じる操作、ダイアログ間の移動はアプリ側が扱います。一時的な処理中は `busy` と `retainFocusWhileBusy` を併用し、要求の重複もアプリ側で防ぎます。
- 編集を保留する時や競合時は先に再生を止めます。`ui-playback-controls` の `[disabledReason]` に理由と再開方法を利用者の言語で渡すと、空白以外の文字がある間は操作群が無効になります。再開時に解除します。独自のボタンや他の呼出元にもガードを設けます。この入力だけでは再生の一時停止や通信の取消しは行いません。
- 章の目次には `angular/navigation` の `ChapterNavigation` を `nav[uiChapterNavigation]` として使います。`[chapterIds]` に一意な見出しの ID を読む順に渡し、見出しには `tabindex="-1"` を付けます。本文だけをスクロールする場合はフォーカス可能なスクロール領域を `[chapterRoot]` に指定します。手動移動も含めた現在章は `(currentChapterChange)` から `a[uiNavigationItem]` の `[currentLocation]` に反映し、明示移動や履歴の通知には `(chapterActivated)` を使います。静止時にもリンク・本文・現在地を残し、履歴やフォーカスの制御を重複させないでください。

### 同期再生

活動履歴の Timeline は日時を扱います。再生位置は文書の先頭からのミリ秒、キーの時刻はシーン内のミリ秒です。`angular/playback-model` の `validatePlayback` は検証済みの入力を凍結します。`evaluatePlayback` で同じ時刻から表示を復元します。対象と属性ごとにトラックを作り、キーを昇順で指定してください。区間外は端点の値です。補間は step、linear、ease、spring、inertia です。文字・真偽値はキーで切り替わります。色は RGB または RGBA の16進表記です。

```ts
import {Component, DestroyRef, inject} from '@angular/core';
import {PlaybackController, PlaybackControls} from '../.ui/generated/angular/playback';

@Component({
  selector: 'app-player', standalone: true, imports: [PlaybackControls],
  template: `<ui-playback-controls [controller]="player" />
    <span>{{ player.frame().samples[0].value }}%</span>`,
})
export class Player {
  readonly player = new PlaybackController({version:1, scenes:[{
    id:'one', name:'Transfer', durationMs:4000, tracks:[{
      id:'count', name:'Progress', target:'info', property:'value', kind:'number',
      keys:[{timeMs:0,value:0},{timeMs:4000,value:100}]
    }]
  }]});
  constructor() { inject(DestroyRef).onDestroy(() => this.player.destroy()); }
}
```

- 操作には `play(-1)`、`pause()`、`seek(ms)`、`stop()`、`setSpeed(rate)`、`setLoop({startMs,endMs})` を使います。フォーカスできるスクロール領域の `[uiPlaybackScroll]="player"` より直接操作を優先します。動きの低減時は再生位置や場面を選べます。
- `appendPlaybackData` で検証済みの系列を作り、`player.receive(data)` で新しい版を渡します。`goLive()` は最新を追従し、停止・シークはデータ版を固定します。欠損は null です。フレームの評価から保存や通知を送信しないでください。
- `angular/playback-editor` の PlaybackEditor には document、timeMs、session、targets を渡し、edit・seek・trackSelected を処理します。受理した文書を `player.replace(next)` で反映し、拒否時は入力を残します。pageId があるトラックはそのページの図形を参照します。
- `PlaybackEditor` は連続操作でも直前に受け付けた選択を使います。`PlaybackTimeline` を単独で使う場合も、`[selectedTrack]` と `[selection]` にシグナルそのものを渡し、`keysSelected` を受け付けた時点で両方を更新すると、次の描画を待たずに連続選択できます。拒否したときは更新しません。値を渡す従来の書き方では、入力の反映後に選択が切り替わります。移動後に別のキーを選択したときはその選択を守り、親の文書に反映されなかった移動先にはシークしません。移動の反映を待つ間も選択と解除ができます。時刻で別のキーを誤って編集するのを防ぐため、同じトラックでの次の移動や削除は次の描画後に行ってください。
- `PlaybackTimeline` のテンプレートの入力名と `selectedTrack()`、`selection()` の戻り値は従来どおりです。TypeScript でこの2つのメンバーを `InputSignal<T>` として保持していた場合は、現在値の参照に `Signal<T>` を使ってください。入力自体を参照する `selectedTrackSource` と `selectionSource` は `InputSignal<T | Signal<T>>` です。
- 図面は `angular/playback-drawing` の createPlaybackWorkspace で開きます。projectDrawing の結果は DrawingSurface の表示専用です。元の状態に applyPlaybackProjectIntent を適用します。playbackProject(state) を保存し、送信した contentId の成功を確認して markPlaybackSaved を呼びます。必要な画面だけ drawingCanvas を渡します。図面のツールバーは `[showHistory]="false"` で履歴ボタンを隠し、プロジェクト単位で元に戻します。
- 表示中の版を保存するときだけ `{type:'capture', data}` をプロジェクトに適用します。系列が支配する x・y の複製は座標が重なるため拒否されます。動き低減時は媒体自身の操作で音声を再生でき、連動する場面は手動で移動できます。
- `angular/playback-media` の MediaPlaybackSync を読み込み、既存の音声または動画1本に `[uiPlaybackMedia]="player"` を設定します。mediaSyncChange を監視し、媒体の観測時刻で更新します。接続中に前の時刻を確認するには停止とシークを使います。連続逆再生やループは使えません。保存先・認可・要求結果の照会は利用アプリが担当します。

### 編集と再生を同じ画面で使う

文書を開くたびに固有のセッションを作り、再生編集の `[session]` に同じオブジェクトを渡します。図形編集は編集状態のセッションを使います。文書 ID が同じでも、原本を読み直すときは新しいセッションにします。

1. `drawing-tools` と `playback-editor` の `DraftOwner` ごとに `pendingDrafts()` を集めます。反映前の入力と反映済みの未保存変更を分け、両方が空の場合だけ保存済みと表示します。入力欄を破棄する前に処理します。
2. 読み直し、削除、移動の前に確認し、`revealDraft(draft)` で元の欄に戻ります。対象が消えた入力は退避先で確認できます。利用者が選んだ入力だけ `discardDraft(draft)` で破棄します。変換中・反映中や戻り値が false のときは置換を中止します。
3. 読込前にセッション、文書の版、各 `draftRevision()`、時刻と要求番号を記録し、応答の検証後に再照合します。置換の成功が決まるまで入力と履歴を残します。下書きの識別子は画面内だけで使い、保存先には送りません。

並べ替えは `itemsChange` で画面を更新し、確定通知 `moved` と二重に保存しないようにします。結果不明の処理は元の操作 ID を照会し、権限と確定結果を確認してから次に進みます。保存・認可・照会はアプリの責任です。再生の観測から送信しません。図表の任意導入時も標準の表と選択状態を残し、撤去時は遅延 import、型参照、依存を一緒に外します。

#### 複数の機能を組み合わせたときの確認

- **フォーカスの復帰**　常に表示されて操作できるネイティブの `<button #opener>` には `viewChild.required<ElementRef<HTMLButtonElement>>('opener')` を使います。型引数が一つの形式には `read` を指定できません。`@if` 内では `viewChild<ElementRef<HTMLButtonElement>>('opener')` を使い、コンポーネントのインジェクターを渡した `afterNextRender` で存在を確かめます。フォーカスが移らなければ次に操作できるボタン、常設の `tabindex="-1"` 付き見出しの順に試します。編集中に権限を失った後、一覧に戻って再び開いても保存できないことを確認します。書き込み前にも権限を照合します。
- **下書きと履歴**　位置を入力して再読込を要求します。確認画面への移動で `change` や `blur` が発生しても入力を確定しません。再読込を止めて元の欄で編集を続け、版の競合を起こします。入力文字列、表示位置、確定文書の座標を別々に確認します。プレビューが動いても確定位置と履歴は維持します。文字変換を終え、競合を解決して明示的に反映した後、1回の「元に戻す」で直前の確定位置に戻ることを確認します。
- **時系列**　ES2022 では昇順の時刻を末尾から調べ、指定時刻以下の最初の時刻を返します。空の系列と先頭より前は `null` とします。時刻ゼロ、両端、点の間、末尾より後を試します。親側で系列の切替や訂正のたびに世代を進めます。いったん別の系列に切り替えてから戻し、訂正後に古い応答を届かせます。古い世代や版を退け、表と図の訂正値と選択を維持できることを確認します。
- **狭い画面**　縦方向の `<ui-stack [wrap]="false">` 内でチャートの親に `inline-size: 100%` と `min-inline-size: 0` を指定します。デスクトップから幅 320 CSS px、文字 200% に変更し、チャートの読込前後と非導入時にページの幅を測ります。横スクロールは幅広い表や図の中に限ります。ページのはみ出しを隠さず、メモ、見出し、選択操作に届くことを確認します。
- **出力の高さ**　空の結果欄は内容に応じて伸ばします。文字には `font-size: var(--ui-text-body)`、操作部品に高さをそろえる場合は `min-block-size: var(--ui-size-control)` を使います。両方とも長さですが、用途を分けて指定します。
- **拡大後の確認**　専門チャートをオフにしたとき、読込失敗時、撤去後のそれぞれで、標準図と表が同じ訂正値、選択、メモを保つことを確認します。図の両端で文字が切れたり重なったりする場合は、ラベルを図の外に配置して折り返せるようにします。章へ移動してから幅や文字サイズを変え、次の操作の前にフォーカスと見出しが画面内にあるか確かめます。読者が別の位置へ移動した後は元の章へ引き戻さないでください。
- **静的な読み物**　全文と図解を残し、`<a href="#methods">手順</a>` から `<h2 id="methods" tabindex="-1">手順</h2>` に移動できるようにします。初期表示、リンク移動、履歴の戻る・進むごとに URL の断片、現在章、見出しの画面内表示、フォーカスを確認します。描画後に固定ヘッダーの下に対象を表示し、`preventScroll: true` でフォーカスします。履歴の復元中に新しい履歴は追加しません。手動の静的表示、`prefers-reduced-motion` の変更だけ、両方の併用を試します。自動の動きが止まり、アニメーションの読込に失敗してもリンクと全文を利用できることを確認します。

### 読み取り専用のグラフと表を連動させる

表、グラフ、再生位置で同じ観測値を選ぶときは、親で確定した選択と表示範囲を一つの `Signal<DrawingState>` にまとめます。たとえば `DrawingSurface` に `[readonly]="true" [state]="diagram()" [navigationState]="diagram"` と指定します。`intent` を受理したら同じシグナルを更新し、拒否した操作は反映しません。これで、表を選んですぐに PageDown や PageUp を押したときも、拡大中に連続して移動したときも、直前に受理された位置が基準になります。表やスライダーから選択が変わった場合も、確定した対象の中心が図の外にあれば、その対象に移動するための `viewport` を通知します。親は移動を受理するときだけ表示範囲を更新します。同じ時刻を選び直した場合も、受理のたびに新しい `selection` オブジェクトを渡します。拡大・縮小やパンだけのときは同じオブジェクトを保つと、調べている場所に留まれます。

同じ観測値には安定した ID を使います。選択が `null` なら先頭から始まります。移動の基準が見つからない場合や文書のセッション、ページが切り替わった場合は前後への移動を見送ります。編集時と `navigationState` を省略した場合は `state` を使います。音声・動画を接続していない `PlaybackControls` は、描画までに元の時刻に戻った場合も、つまみを確定した時刻に合わせます。

### 図形編集

ネットワーク図、付箋ボード、帳票、画面レイアウト、承認フローは同じ編集領域で扱えます。次の例は 0.8.0 から使える描画用の入口を利用し、生成先を `.ui/generated` としています。空のページから始め、ツールでノードを選んで「追加」を2回押してください。対象一覧で複数選択を有効にしてもう一方を選び、「接続線を追加」を実行します。左から右に配置した後に「元に戻す」を押すと、配置だけを取り消せます。

編集領域と各パネルは親の `DrawingState` を共有します。各部品は確定した操作を `intent` で通知します。親で権限や業務条件を確認し、`applyDrawingIntent` が受け付けた状態を渡し直します。この例では編集を許可した文書を開いています。

```ts
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ActionControl } from '../.ui/generated/angular/action-control';
import { DrawingSurface } from '../.ui/generated/angular/drawing';
import {
  applyDrawingIntent, createDrawingState, type DrawingIntent,
} from '../.ui/generated/angular/drawing-model';
import {
  DrawingInspector, DrawingLayers, DrawingObjectList, DrawingToolbar,
} from '../.ui/generated/angular/drawing-tools';
import { layoutDrawing } from '../.ui/generated/angular/drawing-layout';
import { drawingCanvas } from '../.ui/generated/angular/drawing-canvas';

@Component({
  selector: 'app-drawing', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ActionControl, DrawingSurface, DrawingToolbar, DrawingLayers, DrawingObjectList, DrawingInspector],
  template: `
    <ui-drawing-toolbar [state]="state()" (intent)="apply($event)"
      (fitRequested)="$event === 'page' ? surface.fit() : surface.fitSelection()" />
    <button uiAction (click)="arrange()">左から右に配置</button>
    <button uiAction [disabled]="canvasFailed()" [attr.aria-pressed]="useCanvas()"
      (click)="useCanvas.set(!useCanvas())">Canvas</button>
    @if (canvasFailed()) { <p role="status">Canvas を利用できないため、SVG で編集を続けます。</p> }
    @if (rejected()) { <p role="alert">変更を適用できません。選択対象とレイヤーのロックを確認してください。</p> }
    <ui-drawing-surface #surface label="ネットワーク構成図" [state]="state()" (intent)="apply($event)"
      [canvas]="useCanvas() ? raster : null" (canvasFailed)="fallback()" />
    <ui-drawing-layers [state]="state()" (intent)="apply($event)" />
    <ui-drawing-object-list [state]="state()" (intent)="apply($event)" />
    <ui-drawing-inspector [state]="state()" (intent)="apply($event)" />
  `,
})
export class AppDrawing {
  readonly state = signal(createDrawingState());
  readonly useCanvas = signal(false);
  readonly canvasFailed = signal(false);
  readonly raster = drawingCanvas;
  readonly rejected = signal(false);

  apply(intent: DrawingIntent) {
    const next = applyDrawingIntent(this.state(), intent);
    this.rejected.set(!next.accepted);
    if (next.accepted) this.state.set(next.state);
  }

  arrange() { this.apply(layoutDrawing(this.state(), 'LR')); }

  fallback() {
    this.useCanvas.set(false);
    this.canvasFailed.set(true);
  }
}
```

- 標準の SVG だけを使う場合は、Canvas ボタン、`drawing-canvas` の import、`[canvas]` と `(canvasFailed)`、関連する状態とメソッドを省きます。この例は切替用に Canvas 実装も読み込みます。いずれも図形編集のための追加パッケージは不要です。
- ポインターと矢印キーの移動はともに `move` です。未選択の対象をドラッグすると `select`、`move` の順に届きます。順序と `targets` を保って処理すると、選択が拒否された場合に直前の対象を動かさずに済みます。ハンドルの調整、属性編集、自動配置は `update` です。配置を適用したら `surface.fit()` を呼びます。次の描画で用紙と表示対象の線やラベルまで含めます。倍率は25〜400%です。最小倍率でも収まらない図面では一覧と `fitSelection()` を併用します。
- 右方向の配置は `LR`、下方向は `TB` です。自動配置を使わない画面では `drawing-layout` を省けます。ツール、一覧、レイヤー、属性編集も個別に配置できます。読み取り専用・操作不可・処理中にする際は、すべての部品とアプリ側の操作に同じ制限を適用します。
- 座標は左上が原点で、文書の単位は CSS px です。属性欄では 96 px を 25.4 mm に換算できます。図形の色や寸法は文書データです。ツールや入力欄の色・余白には UI のセマンティックトークンを使います。
- 保存するのは `serializeDrawing(state.document)` の戻り値です。読み込み時は `parseDrawing(json)` を通してから `createDrawingState` に渡し、検証失敗時は開いている文書を残します。保存要求に文書と `contentId` を対応付け、成功が確認できた要求の送信時の ID で `markDrawingSaved(current, sentId)` を呼びます。送信後の変更は `contentId !== savedId` で判定できます。結果が分からないときは同じ要求を照会し、競合時は入力を残して解決方法を提示します。

### 開閉と並べ替えに動きを付ける

この例で使う `angular/motion` と `angular/sortable-list` は 0.8.0 から公開しています。必要な画面だけでディレクティブを読み込みます。次の例では、メモを閉じても入力を保持し、確認順の変更を画面内に反映します。

```ts
import { Component, signal } from '@angular/core';
import { Disclosure } from '../.ui/generated/angular/disclosure';
import { SortableList } from '../.ui/generated/angular/sortable-list';
import { DisclosureMotion, SortableListMotion } from '../.ui/generated/angular/motion';

@Component({
  selector: 'app-review',
  standalone: true,
  imports: [Disclosure, DisclosureMotion, SortableList, SortableListMotion],
  template: `
    <ui-disclosure title="メモ" [open]="expanded()" (openChange)="expanded.set($event)"
      [uiMotion]="'standard'">
      <label>確認事項 <textarea class="ui-field-control"></textarea></label>
    </ui-disclosure>
    <ui-sortable-list controlId="review-order" label="確認する順番"
      keyField="id" labelField="name" [items]="queue()" (itemsChange)="queue.set($event)"
      [uiMotion]="'inertia'" />
  `,
})
export class Review {
  readonly expanded = signal(false);
  readonly queue = signal<readonly { id: number; name: string }[]>([
    { id: 1, name: '備品の購入' }, { id: 2, name: '出張の精算' },
  ]);
}
```

- 既定ではどちらの部品もすぐに切り替わります。動きを使わない画面では `angular/motion` と `[uiMotion]` を省けます。利用中に止めるには `'none'` に切り替えます。動き低減の指定時や Web Animations を利用できない環境でも同じ操作ができます。
- `'standard'` はプロファイルの `--ui-motion-duration` と `--ui-motion-easing` を使います。開閉用の `'spring'` と行移動用の `'inertia'` は同じ時間内で専用の曲線を使います。慣性は確定位置までの減速です。指の速度は使いません。途中で行き先を変えると表示中の位置から動き直します。
- 詳細の開閉中は、その下にあるボタンも動きます。保存などを続けて押す画面では、ボタンを詳細の上など位置が変わらない場所に置くか、開閉の動きを省きます。
- 行のキーは更新後も同じ項目を指す一意の値にします。並びを更新するときは新しい配列を渡します。押している間は残った行の並びを維持し、操作を終えたときに新しい行を挿入します。ハンドルを押してからドロップまでにデータが変わると、そのドラッグを取り消します。
- 移動ボタンを続けて押すと、親画面が反映した順序で同じキーの位置と移動可否を確かめます。保存中の再操作を禁止する場合は `[busy]` を設定します。
- キーボードで移動した行が画面外に出るときは、一覧がスクロールして対象を表示します。行全体が収まらない場合は、操作中のボタンを優先します。画面を破棄しても編集を続けられるようにするには、利用側で下書きを行のキーごとに保持します。
- `(itemsChange)` で順序を反映し、保存する場合は続く `(moved)` で一度だけ要求を送ります。保存後に画面を閉じる場合は、先に `(itemsChange)` の中で一覧を破棄しないでください。破棄済みの一覧は `(moved)` を通知できません。応答は要求 ID ごとに照合します。表示の終了から保存結果を推測しないでください。取消し、通信の失敗、結果不明の場合も編集中の内容を保護します。

### ページ遷移はアプリ側で組み込む

ナビゲーション、パンくず、メニューなどはUI部品です。Angular Routerのルート定義、`RouterOutlet`、認証・未保存状態に応じた遷移制御は利用アプリが実装します。生成部品と`RouterLink`などの合成は未検証です。リンクを置くだけでSPAの画面遷移が実装されるとは扱わず、採用する構成で現在地表示、無効・処理中のリンク、戻る操作などを確認してください。

## アイコンの登録

アイコンを1種類だけ使う場合は、表示する部品やルートにその図形を登録します。遅延ルート専用の図形は、そのルートのファイルで読み込みます。

```ts
import { Icon, selected } from '../.ui/generated/angular/icons';
import { shape as search } from '../.ui/generated/angular/icons/search';

// @Component({ imports: [Icon], providers: [selected(search)], ... })
// <ui-icon name="search" />
```

既定12種類を使うには `angular/icons/defaults` の `provideUiIcons()` を登録します。従来の `angular/core` と `angular/index` からも利用できます。遅延ルートで検索と矢印を使う場合は、そのルートで `icons/search` と `icons/chevron-right` の図形を読み、`selected(search, chevronRight)` を登録します。子の injector に登録すると、そのスコープでは子の登録を使います。

生の `svg[lucideIcon]` や `provideLucideIcons`・`provideLucideConfig` と登録や設定を共有しているアプリは、更新時に `@lucide/angular@1.52.0` を導入し、YAML に `icons: { lucide_interop: true }` を指定して同期してください。登録用の import を `angular/icons/lucide` に切り替え、この入口の `provideUiIcons(...extraIcons)` を使うと登録を共有できます。既存の Lucide レジストリを使う場合は、同じ入口の `provideUiLucideInterop()` を追加します。アプリが `@lucide/angular` のクラスを直接 import したルートには、そのパッケージの読み込みが発生します。

アプリのルートで通常の `selected(...)` と空の `provideLucideIcons()` を並べると、`ui-icon` は選択した図形を使います。生の Lucide と同じ登録順で空にしたい場合は、互換入口の `provideUiIcons(...)` の後に空の `provideLucideIcons()` を置いてください。

## 依存関係

`0.10.1` の検証構成は Angular/CDK `22.3.2`、RxJS `7.8.2`、`@lucide/angular@1.52.0`、TypeScript `6.0.3` を使用します。Node の要求版は `package.json` の `engines` に従います。Tailwindを使う場合の検証版は`tailwindcss@4.3.0`です。リポジトリ上の `devDependencies` 分類だけを見て生成部品の runtime engine を省かないでください。利用する生成ソースをアプリで解決できる依存と、再現可能な lockfile が必要です。

### 専門機能ごとの追加依存

使う入口の行だけを確認し、下のバージョン表から該当パッケージを導入します。`angular/index.ts` を使う場合は全行の依存が必要です。実行時に遅延読み込みする部品もビルド時には依存を解決します。地図、PDF、表計算のワーカーと配布ファイルは[配布資産の表](#css-と配布資産)を参照してください。

| 生成先の入口 | アプリに追加するパッケージ・資産 |
| --- | --- |
| `angular/map` | `maplibre-gl`, `@types/geojson`, MapLibre の CSS・ワーカー・共有モジュール |
| `angular/chart`, `angular/gantt` | `echarts` |
| `angular/pdf-viewer` | `pdfjs-dist`, PDF ワーカー・補助資産・対応ソース |
| `angular/code-editor` | `@codemirror/{autocomplete,commands,lang-javascript,lang-json,lang-markdown,state,view}` |
| `angular/markdown-editor` | `angular/code-editor` の依存一式と `marked` |
| `angular/rich-text-editor` | `prosemirror-{commands,history,keymap,model,schema-basic,state,view}` |
| `angular/diff-viewer` | `@codemirror/{merge,state,view}` |
| `angular/json-viewer` | `jsonc-parser` |
| `angular/scheduler`, `angular/agenda` | `temporal-polyfill` |
| `angular/spreadsheet` | `@hiroshi.inoue/ui-foundation-spreadsheet` (`fast-formula-parser`) 数式ワーカーを別途ビルドして配布。 |
| `angular/qr-code` | `@hiroshi.inoue/ui-foundation-qr-code` (`qrcode`) |
| `angular/barcode` | `@hiroshi.inoue/ui-foundation-barcode` (`jsbarcode`) |

数式・QR・バーコードには、CLI と同じ版のローカル npm アーカイブを使います。CLI をビルドしたチェックアウトで `node --import tsx scripts/pack-engines.ts` を実行し、`dist/optional` から必要なものだけを利用先の `vendor` にコピーしてください。例えば 0.10.1 の QR 用なら `npm install --offline ./vendor/hiroshi.inoue-ui-foundation-qr-code-0.10.1.tgz` を実行し、選んだアーカイブと lockfile を一緒に管理します。これらの追加パッケージは `private: true` で作成されます。

上表の用途別入口を使います。全件入口は未使用機能の依存解決も必要になる場合があります。`angular/engines` には型宣言と、同じ版を指定する短い ESM ファイルを生成します。欠落や版違いはバンドル時に失敗します。型検査だけでは導入を確認できません。`ngc` の出力を別途バンドルする場合は `angular/engines` をコンパイル先の同じ相対位置にコピーします。撤去時は利用箇所・ワーカー・配布資産を先に外します。配布する各アーカイブの原文と生成先の通知を保持してください。リポジトリ内の検証アプリでは同じエンジン本体を直接使います。

### 追加パッケージのバージョン

| パッケージ | 検証版 | 用途 |
| --- | --- | --- |
| `@codemirror/autocomplete` | `6.20.3` | 補完 |
| `@codemirror/commands` | `6.11.1` | エディター操作 |
| `@codemirror/lang-javascript` | `6.2.5` | JavaScript 言語 |
| `@codemirror/lang-json` | `6.0.2` | JSON 言語 |
| `@codemirror/lang-markdown` | `6.5.2` | Markdown 言語 |
| `@codemirror/merge` | `6.12.2` | 差分 |
| `@codemirror/state` | `6.7.6` | エディター状態 |
| `@codemirror/view` | `6.43.13` | エディター描画 |
| `echarts` | `6.1.0` | Chart / Sparkline / Gantt |
| `jsonc-parser` | `3.3.1` | JSON 構造 |
| `maplibre-gl` | `6.12.0` | 地図描画 |
| `marked` | `18.1.0` | Markdown |
| `prosemirror-commands` | `1.7.2` | RichText 操作 |
| `prosemirror-history` | `1.5.1` | RichText 履歴 |
| `prosemirror-keymap` | `1.2.3` | RichText キー操作 |
| `prosemirror-model` | `1.25.12` | RichText 文書 |
| `prosemirror-schema-basic` | `1.2.5` | RichText schema |
| `prosemirror-state` | `1.4.4` | RichText 状態 |
| `prosemirror-view` | `1.42.6` | RichText 描画 |
| `pdfjs-dist` | `6.4.299` | PDF |
| `temporal-polyfill` | `1.0.5` | Scheduler の時刻・time zone |

地図または全件入口を使うアプリの型検査用に `npm install --save-dev @types/geojson@7946.0.16` を実行します。公開入口の `angular/index.ts` は地図部品も参照するため、基本部品だけを使う場合も GeoJSON の型が必要です。ビルド用の Angular compiler/CLI、TypeScript、使用する bundler/linker もアプリの toolchain に用意します。

## CSS と配布資産

画面の配置や余白は利用アプリ側で設定します。この例ではセクションの余白をアプリの CSS で指定し、ボタンの強調度は公開 API の `emphasis` で選びます。Tailwind を使う場合、`p-section` は同じ余白トークンを参照します。

```html
<section class="app-actions">
  <button uiAction emphasis="primary">保存</button>
</section>
```

```css
.app-actions { padding: var(--ui-space-section); }
```

自作CLI・テンプレート・Skill・生成コードはMIT License（2026 Hiroshi Inoue）です。npm内の`LICENSE`と、生成outputおよび生成Skillの`UI-FOUNDATION-LICENSE.txt`を保持します。最終成果物へ生成outputの本文を`ui-foundation/LICENSE.txt`としてコピーしてください。利用アプリのroot LICENSEは変更せず、第三者資産の通知・対応ソースをこのMIT本文で置き換えません。

この節で`assets/`と示すコピー元は、インストール済みの`node_modules/@hiroshi.inoue/ui-foundation/assets/`です。`assets/third-party/` は全内容を配布成果物に含めます。PDF 資産を配布する場合は `assets/pdf-source/` の全内容も含めます。前者の`FOUNDATION-NOTICES.txt`と`THIRD-PARTY-NOTICES.txt`、後者の原notice・対応ソースarchive・recipe・font mappingを保持してください。PDFとMapLibreのworkerに付随する原LICENSEも下表に従って含めます。CLIの`CLI-NOTICE.txt`や生成checkerの`CHECKER-NOTICE.txt`は対象が別であり、アプリ配布用の基盤・第三者通知を代替しません。

新たに見た目を指定するときは、現在の操作APIを使えます。既存の `variant="primary"` と `variant="secondary"` はそのまま使えます。`variant="danger"` を同じ表示の新APIへ移すには、`emphasis="primary" tone="danger"` を指定します。グループ内での優先度に応じて強調度を選び、操作の結果はラベルで伝えます。[操作の仕様](ui-components.md#actioncontrol--actionlink)

部品の inline CSS に加え、生成した `tokens.css`、`angular/styles.css`、専門部品を使う画面では `angular/specialist.css` を global CSS として取り込みます。MapView には実使用版の `maplibre-gl/dist/maplibre-gl.css` も必要です。アプリの utility CSS も用途別セマンティックトークンを使います。primitive 値の直接参照や旧 preset/density API の互換層は追加しません。

次の表は配布資産の配置例です。アプリの public base path に合わせ、URL とファイル配置を一緒に変更します。

| コピー元・ビルド入口 | public 配置例 | 部品側の指定 |
| --- | --- | --- |
| `pdfjs-dist/build/pdf.worker.mjs` | `/assets/pdf/pdf.worker.mjs` | `PDFViewer.workerUrl` |
| `pdfjs-dist/{cmaps,standard_fonts,wasm,iccs}/` | `/assets/pdf/` 配下に同じ directory | `PDFViewer.assetsBaseUrl` |
| `pdfjs-dist/LICENSE` | `/assets/pdf/LICENSE` | 原文を保持 |
| `assets/pdf-source/` | `/assets/pdf/source/` | 実 archive、原 notice、recipe、font mapping を全コピー |
| `maplibre-gl/dist/maplibre-gl-worker.mjs` | `/assets/maplibre/maplibre-gl-worker.mjs` | `MapView.workerUrl` |
| `maplibre-gl/dist/maplibre-gl-shared.mjs` | 上記 worker と同じ directory | worker の相対 import を保持 |
| `maplibre-gl/dist/maplibre-gl.css`、`maplibre-gl/LICENSE.txt` | `/assets/maplibre/` | CSS と原 notice |
| 生成した `sheet-formula.worker.ts` を別 ESM entry として compile/bundle | `/assets/sheet-formula.worker.js` | `Spreadsheet.workerUrl` |
| `assets/third-party/` | `/assets/third-party/` | `FOUNDATION-NOTICES.txt`と`THIRD-PARTY-NOTICES.txt`を含む全内容を保持 |

```html
<ui-pdf-viewer label="申請資料" [source]="pdfSource()"
  workerUrl="/assets/pdf/pdf.worker.mjs" assetsBaseUrl="/assets/pdf/" />
<ui-map label="対象地点" [markers]="markers"
  workerUrl="/assets/maplibre/maplibre-gl-worker.mjs" />
<ui-spreadsheet label="計算表" [sheet]="sheet"
  workerUrl="/assets/sheet-formula.worker.js" />
```

`PDFViewer.source` は `PdfSource | null`、`MapView.markers` は `readonly MapMarker[]`、`Spreadsheet.sheet` は `SheetModel` です。PDF の worker と本体は同じ exact 版にします。module worker の `.mjs` / `.js` は JavaScript MIME、Wasm は `application/wasm` で配信し、SPA の HTML fallback が worker URL を置き換えないようにします。worker の URL は実ファイルへ到達する public URL を明示し、bundle の chunk 配置から推測しません。

PDF の補助資産は上記四 directory の全内容と原 notice を維持します。`standard_fonts` の Liberation TTF に対応する実 source package は `assets/pdf-source/` が正本です。URL リストだけに置き換えず、11 ファイルをそのまま配布します。版・フォント・コピー対象を変更する際は、同梱の`FONT-MAPPING.json`、原notice、source archive、recipeとの対応と各原ライセンスの供給条件を確認します。source kitの配布は、FontForgeによる再ビルドや法的判断の完了を示すものではありません。

MapView の既定 style は外部データを持たない背景で、マーカー・領域を描画できます。地図タイルや style を必要とする業務では `baseStyle` をアプリが選び、データ取得先、利用条件、帰属、障害時の代替一覧を管理します。外部 map service の契約や認証は部品から自動で作りません。

アプリの CSP は module script、worker、配信した補助資産の取得先を許可する必要があります。上記の同一 origin 配信では worker の exact URL を `worker-src` の対象にし、PDF/地図データの `connect-src` も実際の取得先へ合わせます。Angular の style/nonce とアプリの既存 CSP を含めて配布先で検証します。workerの起動・資産のHTTP応答と、アプリ全体のCSP policyは別に確認してください。

## Locale、文言、RTL の責任

`provideUiLocale` でアプリ全体にロケールを渡せます。一部の領域に適用する場合は、`UiLocaleScope` を standalone imports に追加し、`[uiLocale]` に設定を渡します。`injectUiLocale()` で現在の設定を取得できます。

`init` は `default_language: en`、`init --language ja` は `default_language: ja` を保存します。この項目のない既存設定は日本語を引き継ぎます。YAMLを変えた場合は再同期します。実行時は `locale` の言語が日本語なら標準の日本語文言を表示し、それ以外の言語では標準の英語文言を表示します。ブラウザー言語から設定を推測することはありません。

外部翻訳を接続すると、ライブラリは安定IDと型付きの名前付き引数を `UiMessageRequest` に入れ、アプリの `translate(request, locale)` を呼びます。対象は部品に備わる操作・状態・診断などの文言です。業務ラベル・候補名・本文・APIエラーはアプリ側で翻訳します。辞書を読み込んでいる間、値が空のとき、または翻訳処理がIDをそのまま返したときは、部品の標準文言が表示されます。

[辞書を遅延取得する接続例](../skills/ui-development/references/examples/locale-adapter.ts)を、`.ui/` と同じ階層にコピーします。アプリの生成先や配信先が異なる場合は import と辞書URLを合わせます。アプリ全体には `options` の Signal を `provideUiLocale` に渡し、画面の一部なら `options()` を `[uiLocale]` に渡します。言語切り替えの操作から `switchLanguage` を呼び、利用言語ごとのJSONを配信します。このファイルをnpm配布物から取り出し、隔離したAngularアプリでコンパイルして実操作を検証します。

辞書には、例えば `uiFoundation.dialog.closeAction` に対応する訳文を登録します。`uiFoundation.card.expand` なら `「{title}」の詳細を表示` のように引数名を使えます。語順、単数・複数形は文全体で決めます。言語と方向は辞書の取得を待たずに切り替わります。遅く届いた辞書は、その辞書の言語にだけ適用されます。入力済みの内容や編集中の部品を作り直す必要はありません。

子領域は親の翻訳処理を継承します。子だけで翻訳処理を指定するか、`translate: null` で標準文言を使えます。`locale` は Intl の書式にも反映されます。業務タイムゾーンは `timeZone` で明示します。暦日はタイムゾーンで別日へ変換しません。明示した部品の入力設定は共通設定より優先されます。[ランタイム仕様](ui-library-runtime-foundation-spec.ja.md) · [日本語キーからの移行](ui-message-migration.ja.md)

native のアプリ所有 `lang` / `dir`、祖先の方向、public CDK `Dir` はアプリの指定を尊重します。scope は自分が設定した属性だけを破棄時に戻し、アプリが変更した属性を保持します。子へ提供する CDK `Directionality` は `.value`、`.valueSignal()`、`.change` の公開契約を使います。RTL の意味は部品の表示だけでなく、アプリの document/画面構成・入力内容にも合わせます。

## フォーム、下書き、非同期結果

フォームの reset は null を含む型で設計します。

```ts
const files = new FormControl<readonly File[] | null>(null);
const period = new FormControl<DateRange | null>(null);
const comment = new FormControl<string | null>('');
```

`DateRange` は公開 barrel から import します。空の reset が domain 上で不適切な場合はアプリが `nonNullable` と有効な reset 値を選びます。Angular の `[formControl]` と CVA は部品ごとの値型を完全には結び付けないため、strict compile 成功だけで接続した control の実値が正しいとは判断できません。入力 API の型、フォーム型、runtime Validator、native 操作を併せて確認します。

FileUpload / Dropzone は `readonly File[] | null` の CVA と Validator を持ちます。未知の復元値を成功したファイル選択へ変換せず、invalid として保持します。混在バッチに拒否がある場合、確定したフォーム値を部分更新しません。一方、`selection` と許可された各ファイルの `uploadRequested` は通知されるため、アップロード処理の採否はアプリ側で別に決めます。native file picker は値を programmatically 復元できず、reset 後は空になります。

`UploadEntry`、`UploadRequest`、`UploadIntent` の `id` と `requestId` を保ったまま、進捗・失敗・取消・再試行の結果をアプリが更新します。再 mount で旧 entry を復元する場合も entry の ID と request epoch を引き継ぎます。遅い旧要求の結果で最新の entry を上書きしません。readonly/disabled と reset は native intake とフォーム値の両方で確認します。

DateRangePicker は開始と終了の draft を持ち、両側が有効になってから range を公開します。開始日の途中入力が invalid のまま終了日を編集しても、以前の確定 range を部分的に置き換えません。アプリは Validator の状態と確定値の違いを扱い、invalid draft を自動保存成功に数えません。 DatePicker の invalid draft や native `badInput` がある間、provider / scope / `inputFormat` から要求された入力書式は保留され、表示中の書式と入力を維持します。利用者がその書式で有効な日付へ修復するか、クリア、CVA reset、カレンダー選択を行うと、新しい設定書式を採用します。書式変更だけで入力を捨てたり、Validator を VALID に戻したりしません。

MessageComposer / Chat の `sendRequested: ChatSendRequest` は送信要求です。結果は公開 `completeSend(requestId, clearDraft?)`、`failSend(requestId, message)`、`markSendUnknown(requestId)` でアプリが返します。送信意図だけで保存済み表示へしません。CVA reset / 明示 value の更新は以前の pending 要求とエラーを解除し、古い request ID の応答は適用されません。unknown の場合は保存済みかをアプリが確認してから次の行動を決めます。

DataGrid の保存、Scheduler の移動、Kanban/Gantt/DrawingSurface の変更、Spreadsheet の cell edit/import も intent をアプリが受け、アプリ所有の controlled データを更新する契約です。部品の ACK、実 backend の保存、永続化、取消、Undo の完了は別々に確認します。

既に表示しているライブラリの状態説明・エラーやファイル拒否理由も、locale / messages の変更へ追随します。業務側が提供したエラーは、文面が辞書 key と一致しても業務文言として保持します。辞書変更は取得・送信・worker の処理を再実行する指示にはならず、入力・選択と現在の要求を維持します。

## ブラウザー境界と検証

重いブラウザー engine は部品内の描画開始後に動的 import されます。アプリの bundler はその import と worker entry を保持し、遅延 chunk も配布します。採用するengineのchunk取得、native workerの起動、画像・音声・字幕の実配信をアプリのHTTP環境で確認してください。

SSR を使うアプリではブラウザー専用画面の import/mount を browser の処理まで defer し、server 側では目的が伝わる fallback とデータの代替表を用意します。Localeのserver DI対応だけでは、カタログ全体のSSR HTML rendering/hydrationを保証しません。SSR を採用するアプリは自分の server bundle と hydration を別に検証します。

compile、生成一致、純モデル、native 操作、axe、視覚・意味レビューを分けて記録します。strictTemplates成功や全カテゴリのimport成功は、すべての部品・状態の実操作を確認したという意味ではありません。axe の incomplete は手動確認を要する観測として残します。実 screen reader、OS IME/touch、Firefox/Safari、業務 backend と利用者理解は、利用アプリの条件に合わせて確認してください。

## 設定変更とパッケージ更新

### 見た目やプロファイルを変える

1. `ui.config.yaml` の `sources` から参照先をたどり、具体値や対応関係を編集する。生成先のCSSやTypeScriptは直接編集しない。
2. `./node_modules/.bin/ui-foundation sync --dry-run`で変更範囲を確認する。
3. `./node_modules/.bin/ui-foundation sync`で生成物とSkillを更新する。
4. `./node_modules/.bin/ui-foundation check --format json`を実行する。
5. 利用アプリの型検査・ビルドを行い、採用した各プロファイルで実画面と主要操作を確認する。

生成物、YAML、Skill、アプリの変更を一緒にGitで管理します。`default_profile`の変更は既定値に反映されますが、画面が`data-ui-profile`で明示指定しているIDは変わりません。

### パッケージの版を更新する

CLI を npm で更新した後、再同期してアプリの部品・Skill・利用者文書を更新します。旧パッケージ版・lockfile・YAML・生成物・Skill を同じ復旧点へ保存し、更新先の依存関係と API の変更を確認してから、上と同じ dry-run・sync・check とアプリ検証を行います。ベータ版から更新するときは、移行元に応じた手順も確認してください。 [0.2.0 からの更新](npm-beta-release-notes.ja.md#030) · [0.2.0 への更新](npm-beta-release-notes.ja.md#020) · [ベータ版からの移行](npm-beta-release-notes.ja.md#010) · [更新と復旧](npm-beta-readiness.ja.md#更新と復旧) · [コマンド一覧](commands.ja.md)


### Gitで管理する生成物の改行を保持する

生成物とSkillをGitで追跡する前に、利用アプリのルートの `.gitattributes` に、全体に適用する属性より後で次を指定します。

```gitattributes
.ui/generated/** -text
.agents/skills/project-ui/** -text
```

属性ファイルと確認コマンドの最初のパスを、設定した生成先に合わせます。属性のパターンは `/` から始め、アプリのルートを基準にします。生成先の先頭が `!` や `#` の場合も同じです。空白を含むパターンは二重引用符で囲み、引用符内の角括弧を文字として扱うには前にバックスラッシュを2個置きます。生成先が `custom output/generated[1]` の例です。

```gitattributes
"/custom output/generated\\[1\\]/**" -text
```

属性と生成物をステージした後、2つのディレクトリ内にあるすべての追跡ファイルが `text: unset` になることを確認します。属性ファイル内で後にあるパターンや、対象ファイルに近いディレクトリの属性が優先される場合があります。次のコマンドの生成先は実際の設定に置き換えてください。

```sh
git --literal-pathspecs ls-files -- 'custom output/generated[1]' .agents/skills/project-ui |
  git check-attr --stdin text
```

バイト列を変えるフィルターやエンコーディング変換も適用しません。第三者ライセンスの原文を含む生成物は、manifestのハッシュで照合します。 [Git属性の優先順位](https://git-scm.com/docs/gitattributes)

既に改行が変換された場合は復旧点を保存し、別ディレクトリで従来の固定パッケージと設定から元のバイト列を再現します。記録済みmanifestと再生成したmanifest（改行以外の差を許容しない）、各復元ファイルのSHA-256を照合します。復元前に既存ファイルとの差が改行のみであることを確認します。改行以外の編集、証拠不足、別の競合があれば上書きせず解消してください。ハッシュを書き換えて編集を採用してはいけません。属性と検証済みの復元内容をコミットし、新規checkoutで `sync --dry-run`、`check`、変更なしの再同期を確認します。

## 保存の再試行を確認する任意のブラウザーテスト

インストールした npm パッケージの `skills/ui-development/references/examples/dialog-retry.ts`、または同期済み Skill の `references/examples/dialog-retry.ts` をコピーします。既存の Playwright テストから `verifyRegistrationRetry` を import し、`page` fixture を渡します。利用アプリの Playwright コマンドでそのテストを実行します。 `baseURL` を設定して画面の相対パスを使うか、画面の URL 全体を渡します。Tab 操作とフォーカスの期待値は画面に合わせ、保存失敗後の移動先も指定します。

画面の URL、操作対象のアクセシブルな名前、表示するエラーを利用アプリに合わせて変更します。保存先の POST パス、リクエスト本文、失敗・成功時の模擬応答も合わせてください。この例は保存失敗後の入力保持、キーボードからの再試行、保存成功後のフォーカス復帰を確認します。

## 画面設計のガイド

画面設計時は配布Skillから、情報階層・部品選定・操作範囲・復旧の英語ガイドを必要に応じて参照できます。具体的な入力・出力・状態は部品仕様を確認してください。局所的な実装修正では該当する契約と検証規範を利用し、不要な画面構成の変更を避けます。

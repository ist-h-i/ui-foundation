# ui-foundation

[English](README.md)

YAMLで色・書体・余白を一度設定すると、AngularのUI部品、Tailwindテーマ、デザインの検査に同じ設定が反映されます。

![上段は「光と余白」「風の軌跡」「島の手帖」。下段は申請の編集と衛星の軌道。](examples/gallery/overview.jpg)

6つの画面を3つのデザインで試せます。衛星の軌道を再生したり、申請を編集したりできます。動きを減らす設定では、スライダーで時刻を選べます。島の手帖はJavaScriptなしでも読めます。 [PC版を見る](examples/gallery/overview-en.jpg)

npm パッケージには作例の YAML と画像が入っています。作例アプリを動かすには、[リポジトリ](https://github.com/ist-h-i/ui-foundation/tree/v0.10.0)の `v0.10.0` を取得し、ルートで `npm ci` と `npm start` を実行し、[サンプル一覧](http://127.0.0.1:4183/samples.html)を開きます。ビルド後は `dist/samples/index.html` からオフラインでも使えます。

- **画面ごと使う**　このソースツリーで `npm run samples:starter` を実行すると、ローカル版のライブラリ、設定、編集可能なAngularアプリ、図版を新しいフォルダに書き出します。出力先のREADMEに沿ってビルドできます。
- **設定だけ試す**　[3デザインの単一YAML](examples/ui.config.showcase.yaml)と[利用ガイド](docs/ui-library-consumer-guide.ja.md#3つのデザインを使う)を参照してください。通常の `init` は案内重視の `guided` と密度重視の `dense` から始まります。

## できること

- **部品を組み合わせて画面を作る**：入力、選択、開閉、キーボード操作、処理中・エラーなどの表示や操作を備えたAngular部品を使えます。表示だけのモックではなく、アプリの状態やイベントにつないで利用する部品です。
- **アプリに合う見た目へ調整する**：色だけでなく文字、余白、形状、部品の寸法などを設定できます。Angular部品とTailwindのユーティリティが同じ設定を参照します。
- **生成と更新をまとめて行う**：CLIの`init`で設定のひな形を作り、`sync`で部品・スタイル・プロジェクト用Skill・検査器を一括生成します。変更前には`sync --dry-run`で差分を確認できます。
- **設計と実装のずれを確認する**：`check`で設定と生成物の不一致を調べ、指定したアプリソースのデザインルール逸脱を静的に検査できます。
- **AIにも設計の意図を渡す**：利用目的、制約、画面設計の指針、採用した設定をプロジェクト用Skillへ反映し、AIが画面を実装するときの判断材料にできます。

## 使える部品

| 用途 | 代表的な部品 |
| --- | --- |
| 入力・フォーム | テキスト入力、選択、日付・期間入力、段階的入力、条件編集 |
| 表・一覧 | データテーブル、編集表、仮想一覧、ツリー、項目の移動 |
| ナビゲーション | メニュー、サイドナビゲーション、タブ、パンくず |
| 操作・通知 | ボタン、ダイアログ、ポップオーバー、通知、進捗表示 |
| レイアウト・表示 | ページ枠、カード、グリッド、ドロワー、アバター、統計値 |
| 日程・業務画面 | カレンダー、予定表、ガント、カンバン |
| ファイル・媒体 | ファイル選択、画像・音声・動画、PDF、QR・バーコード |
| 可視化・編集 | [ReadingPlot](docs/ui-components.md#readingplot)、チャート、地図、表計算、コード・リッチテキスト編集、フロー編集 |

部品の公開名、機能、制約は[コンポーネント一覧](docs/components.ja.md)を参照してください。

## 設定で変えられること

具体値を定義する「プリミティブ」と、その値をどこで使うかを定義する「セマンティック」を分けています。「プロファイル」は、この対応関係を名前付きでまとめた設定集です。独自の値とプロファイルを定義でき、決まったテーマから選ぶ方式には限定されません。

ギャラリーでは、[作例の設定ファイル](examples/ui.config.showcase.yaml)の `profiles` に3案を定義しています。表の値は、各案の指定を共通設定に重ねた結果です。

| 用途 | 光と余白 `coast` | 風の軌跡 `flow` | 版画と活字 `print` |
| --- | --- | --- | --- |
| 背景 `color.background` | `#f3f5f9` | `#0b0e18` | `#fbf6eb` |
| 主操作 `color.action` | `#005ce9` | `#d3fa63` | `#132e36` |
| 強調文字 `color.accent-ink` | `#0a4494` | `#b5c1ff` | `#b83214` |
| 面の角丸 `radius.surface` | `24px` | `12px` | `0px` |
| 主操作の角丸 `radius.action` | `100rem` | `12px` | `3px` |
| 操作部品の基準寸法 `size.control` | `44px` | `44px` | `44px` |

「衛星の軌道」を「光と余白」で開くには、作例一覧からA案を選ぶか、`gallery.html?scene=orbit&profile=coast` を開きます。時刻を選び、「表示設定」で「風の軌跡」に切り替えてください。時刻欄の背景が白から濃紺に変わります。選んだ時刻と、夜空に重なる黄緑の衛星はそのままです。

操作画面はURLの `profile` を優先し、省略時は画面ごとの初期設定を使います。衛星は `flow`、手帖は `print`、ほかの4画面は `coast` で開きます。表示設定を変えてもYAMLには保存されません。

**自分のアプリで使う場合**は、[利用ガイド](docs/ui-library-consumer-guide.ja.md#3つのデザインを使う)に沿って3案の設定を導入します。例えば `default_profile` を `flow` にして `sync` を実行すると、「風の軌跡」が既定になります。`data-ui-profile` を指定した領域は、その指定が優先されます。

`init --language ja` が作る[日本語版の初期設定](examples/ui.config.example.yaml)には、一件ずつ確認する画面向けの `guided` と、一覧で比較する画面向けの `dense` があります。アプリ側で画面構成と操作の流れを決め、用途に合わせて設定を選べます。

## 提供範囲

npmパッケージはCLIと生成元を配布し、利用先へAngularのTypeScriptソース、CSS、プロジェクト用Skill、検査器を生成します。コンパイル済みのAngularライブラリを直接importする方式ではなく、生成した部品を利用アプリでビルドします。Angularや描画エンジンなどの依存は[usageの依存関係](docs/ui-library-consumer-guide.ja.md#依存関係)に従って導入します。

| ui-foundationが提供するもの | 利用アプリが組み込むもの |
| --- | --- |
| UI部品の表示・操作・状態とイベント | 画面構成、業務ロジック、HTTP通信、保存・送信・Undo |
| ナビゲーションやリンクのUI | Angular Routerのルート定義・画面切替・遷移制御。既存部品とのRouter合成は未検証 |
| 設定からの生成と静的検査 | アプリのビルド、実操作・アクセシビリティ・見た目・使いやすさの確認 |

実行時のLLM API、サーバー、DBは提供しません。専門部品のworker、補助資産、外部サービスの認証や配信設定は利用アプリが用意します。静的検査の成功を、UX全体や任意の実行時挙動の保証とは扱いません。

## 言語の選択

README、利用ガイド、設計・API資料は日英で用意します。AI向けの入口は英語の `.agents/skills/project-ui/SKILL.md` です。画面設計では `inspect overview` と `inspect profile <id> --context-only` を使います。同期後は Skill の隣の `project-context.md` でも設計方針を確認できます。設定値や例外は必要なときだけ調べます。

`init` は `default_language: en`、`init --language ja` は `default_language: ja` を保存します。この項目のない既存設定は日本語の既定値を引き継ぎます。実行中に言語を切り替えるときは、アプリの言語を `provideUiLocale` に渡します。部品の定型文言は安定IDと名前付き引数で指定し、業務ラベル・本文・APIエラーはアプリが翻訳します。[外部翻訳との接続と切り替え](docs/ui-library-consumer-guide.ja.md#locale文言rtl-の責任) · [beta.4からの移行](docs/ui-message-migration.ja.md)

## 使い始める

新規導入では Angular アプリのルートで次のコマンドを実行します。既存アプリでは `init` を省き、[0.9.0 からの更新手順](docs/ui-library-consumer-guide.ja.md#npm-090-からの移行)に従ってください。

```sh
npm install --save-dev --save-exact @hiroshi.inoue/ui-foundation@0.10.0
./node_modules/.bin/ui-foundation init --language ja
./node_modules/.bin/ui-foundation sync --dry-run
./node_modules/.bin/ui-foundation sync
```

CLI と `check-ui.cjs` は Node.js 22.22.3 以降の 22 系、24.15.0 以降の 24 系、26 系に対応します。`0.10.0` の検証環境は Node.js 26.15.1、macOS arm64、Angular/CDK 22.3.2、TypeScript 6.0.3 です。対応範囲と更新・復旧の手順は利用契約を参照してください。 [利用契約](docs/npm-beta-readiness.ja.md)

ソース検査を有効にすると、CLI と生成した検査ツールはアプリまたは上位ワークスペースの `@angular/compiler` 22 系と `typescript` 6.0 系（または 21 系と 5.9 系）を読み込みます。CI でも検査前にアプリの開発用依存関係をインストールしてください。

| 知りたいこと | ドキュメント |
| --- | --- |
| 使える部品と機能を探す | [コンポーネント一覧](docs/components.ja.md) |
| 導入・設定・生成・組み込み・更新を進める | [導入ガイド](docs/ui-library-consumer-guide.ja.md) |
| 版ごとの変更点を調べる | [リリースノート](docs/npm-beta-release-notes.ja.md) |
| コマンド、引数、結果、エラー対処を調べる | [CLIコマンド一覧](docs/commands.ja.md) |
| prop・イベントなどの詳細を調べる | [部品API](docs/ui-components.md) |
| 余白・文字・配置の共通基準と設定・生成の契約を調べる | [設計](docs/design.md) |
| 静的検査の対象と限界を調べる | [静的検査](docs/static-checks.ja.md) |

### 設定ファイルの構成

新規導入時は `init` が `ui.config.yaml` と、設計指針・トークン・検査設定を分けた `ui/` 配下の各ファイルを作ります。設定本体と参照先をまとめて Git で管理します。ソースが `src` 以外にある場合は `ui/checks/policy.yaml` の `source_roots` を変更し、再度 `sync` してから `check` してください。

既存アプリは従来の設定を使えます。単一ファイルを分割する場合は、Git に現状を保存し、0.10.0 で同期・検査してから `migrate --split --dry-run` で予定を確認します。元に戻すには Git で保存した一式を復元します。[移行と復元の手順](docs/ui-library-consumer-guide.ja.md#設定の分割と復元)

## 生成物をGitで管理する場合

生成物をコミットする場合は、チェックアウト後もバイト列が変わらないようにします。初回の `git add` より前に、利用アプリのルートの `.gitattributes` へ以下を追加してください。全体に適用する `* text=auto` などの指定より後に記載します。

```gitattributes
.ui/generated/** -text
.agents/skills/project-ui/** -text
```

生成先を変更した場合は、属性の先頭のパターンと確認コマンドの最初のパスを設定に合わせます。属性ファイルもコミットし、`git check-attr text -- .ui/generated/CHECKER-NOTICE.txt .agents/skills/project-ui/ownership.json` で両方が `unset` になることを確認します。生成物にはバイト列を変えるフィルターやエンコーディング変換を適用しません。`CHECKER-NOTICE.txt` には改行形式が混在する第三者ライセンスの原文が含まれることがあり、manifestはそのままのバイト列からハッシュを計算します。 [空白や角括弧を含む生成先での設定例](docs/ui-library-consumer-guide.ja.md#gitで管理する生成物の改行を保持する)

すでにGitで改行が変換されている場合は、まず復旧点を保存します。変換前の検証済みコピーから復元するか、従来の固定パッケージ版と設定を別ディレクトリで使って再生成します。復元前に全対象のSHA-256を既存manifestと照合し、既存ファイルとの差が改行のみであることを確認してから置き換えます。改行以外の編集や証拠不足がある場合は上書きしません。手編集を許容するためにmanifestのハッシュを書き換えてはいけません。属性と復元したファイルをステージし、差分を確認してから、新規チェックアウトで `sync --dry-run` と `check` を実行します。所有権ファイル（`ownership.json`）が変換された場合も、同様にmanifestのハッシュと照合して復元します。manifest自体が変換された場合は、検証済みの原本から復元してください。原本がない場合は、改行形式を揃えたうえで再生成したmanifestの全内容が既存manifestと一致し、復元する全ファイルが記録済みハッシュと一致することを確認します。元のバイト列を確認できない場合は、上書きせず所有権の競合を解消してください。

## ライセンス

自作のCLI・テンプレート・Skill・生成コードは[MIT License](LICENSE)（Copyright © 2026 Hiroshi Inoue）で提供します。利用アプリ自身のコードや第三者資産のライセンスを変更するものではありません。生成先と生成Skillの`UI-FOUNDATION-LICENSE.txt`を保持し、配布成果物へ`ui-foundation/LICENSE.txt`として含めてください。第三者通知と対応ソースも[usageの配布資産](docs/ui-library-consumer-guide.ja.md#css-と配布資産)に従って保持します。

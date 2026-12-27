# CLIコマンドリファレンス

[English](commands.en.md)

公開npmパッケージ`@hiroshi.inoue/ui-foundation`のCLIを、利用アプリのルートから実行するためのリファレンスです。導入・Angularへの組込み・CSSと配布資産は[生成UIの利用ガイド](ui-library-consumer-guide.ja.md)、部品の選び方は[部品一覧](components.ja.md)を参照してください。対応環境と更新・復旧の契約は[公開ベータの利用・更新契約](npm-beta-readiness.ja.md)にまとめています。

以下はパッケージを導入済みのアプリで実行します。アプリのルートとは、アプリ自身の`ui.config.yaml`や`src/`を管理するディレクトリです。CLIは現在のディレクトリをrootにし、親ディレクトリの設定を自動探索しません。

```sh
./node_modules/.bin/ui-foundation --help
```

## 構文とオプション

```text
ui-foundation init [--config ui.config.yaml] [--language en|ja]
ui-foundation migrate --split [--dry-run] [--config ui.config.yaml]
ui-foundation sync [--config ui.config.yaml] [--dry-run] [--from-output previous/path]
ui-foundation check [--config ui.config.yaml] [--format text|json] [--require-source-checks] [--baseline PATH]
ui-foundation inspect overview [--config ui.config.yaml] [--format text|json]
ui-foundation inspect profile <id> [--context-only] [--config ui.config.yaml] [--format text|json]
ui-foundation inspect <component|token|primitive> <name> [--config ui.config.yaml] [--format text|json]
ui-foundation diff [--config ui.config.yaml] [--format text|json]
ui-foundation explain generated-internal-import [--format text|json]
ui-foundation --help
ui-foundation -h
```

表のオプションが対応範囲のすべてです。コマンドの後ろに指定し、値は空白で区切ります。同じオプションの重複、不明な引数、対応しないコマンドへの指定は終了コード1です。`--config=...`形式には対応しません。

| オプション | 対象 | 意味・既定値 |
| --- | --- | --- |
| `--config PATH` | `explain` 以外 | アプリrootからの相対パス。既定は`ui.config.yaml`。`init`では作成先、それ以外では読込み元 |
| `--language en\|ja` | `init`のみ | ひな形の説明文と生成部品の既定言語。既定は英語。日本語は`ja`。YAMLへ`default_language`を保存する |
| `--split` | `migrate` のみ | 必須。既存のバージョン1の設定を分割する |
| `--context-only` | `inspect profile` のみ | 用途別の上書きを出力から除く |
| `--dry-run` | `sync` / `migrate` | 同期予定を検査・表示し、生成物とSkillを変更しない。排他lockは取得する |
| `--from-output PATH` | `sync`のみ | 従来v1の生成先を明示する移行用指定。[限定条件](#生成先の変更と--from-output)を参照 |
| `--format text` | `check` / `inspect` / `diff` / `explain` | 人が読むテキスト。省略時もこの形式 |
| `--format json` | `check` / `inspect` / `diff` / `explain` | JSONを標準出力へ出す |
| `--require-source-checks` | `check`のみ | ソース検査が設定されていなければエラーにする |
| `--baseline PATH` | `check`のみ | 確認済みのソース検査結果と比較する。JSONはアプリルートからの相対パスで指定する |
| `--help` / `-h` | 単独指定のみ | usageを表示する。無引数でも同じ表示 |

`help`というサブコマンドや`sync --help`には対応しません。本体CLIには`--root`、`--force`、`--version`もありません。別rootを対象にする場合は、そのアプリのルートへ移動して実行してください。

無引数・単独の`--help`・`-h`は設定を読み書きせず、usageを標準出力へ表示して終了コード0で終わります。

設定・生成先・旧生成先はプロジェクト内のパスです。絶対パス、`./`や`..`のパス要素、バックスラッシュ、`.git`や`node_modules`内のパス、管理対象のsymlinkは拒否します。生成先を`.agents/skills/project-ui/`と重ねることもできません。例の`.ui/generated/`はひな形の生成先であり、実際の出力はYAMLの`output`で決まります。

## 設定と変更の影響を調べる

次のコマンドはファイルを書き換えません。オプションは調査対象の後ろに指定します。同期時と同じ `--config` を使います。既定では結果を整形して表示します。`--format json` を指定すると、結果を1行のJSONで受け取れます。

| コマンド | 確認できる内容 |
| --- | --- |
| `ui-foundation inspect overview` | 目的、制約、生成先、プロファイルの候補、承認と例外の件数 |
| `ui-foundation inspect profile dense --context-only` | ID、名称、対象者、利用状況、目標、制約、設計指針、既定かどうか、定義位置 |
| `ui-foundation inspect profile dense` | 対象者、設計指針、そのプロファイルで明示的に上書きする項目 |
| `ui-foundation inspect token color.action` | CSS変数、Tailwind変数、各プロファイルで参照するプリミティブ名、値、定義位置 |
| `ui-foundation inspect primitive blue` | 各プロファイルでこの値を使う用途の一覧。既定の参照先を使う用途も含む |
| `ui-foundation inspect component Dialog` | プロジェクトルートからの公開入口、基本部品と専門部品の区分、セレクター、直接宣言した入出力 |
| `ui-foundation explain generated-internal-import` | 内部参照を検出する理由と、公開入口の選び方 |
| `ui-foundation diff --format json` | 前回の同期から変わった設定、検査項目、プリミティブ、プロファイル、用途別の値と参照先 |

YAMLを編集したら、同期前に `diff` を実行します。前回の `resolved.json` とマニフェストのハッシュを照合し、現在の設定を解決した結果と比較します。値が同じでも参照先の変更は表示します。比較元が見つからない場合や、比較元を編集した場合はエラーになります。

設定を別ファイルに移しても、解決結果が同じなら差分はありません。コメント、承認内容、例外の理由は元ファイルの差分で確認します。生成物の一致とアプリのソース検査には `check` を使います。

部品の案内には、導入済みのバージョンのカタログを使います。同じバージョンで同期し、利用するファイルからの相対パスに調整します。継承した入力、別名、実行時の依存関係は[部品ガイド](ui-components.md)とアプリのビルドで確認します。設定の分割方法は[設計ガイド](design.md)を参照してください。

## 既存設定の分割と復元

移行前の状態を Git に保存します。CLI を更新したら、従来の設定で同期し、検査器を更新します。各 `--dry-run` で変更予定を確認し、エラーがあれば次の操作に進む前に解消します。既存ファイルが `ui.config.yml` の場合は次のように指定します。

```sh
ui-foundation sync --dry-run --config ui.config.yml
ui-foundation sync --config ui.config.yml
ui-foundation check --config ui.config.yml
ui-foundation migrate --split --dry-run --config ui.config.yml
ui-foundation migrate --split --config ui.config.yml
ui-foundation diff --config ui.config.yml --format json
ui-foundation check --config ui.config.yml
```

`migrate --split` はバージョン1の単一ファイルを[バージョン2の分割設定](design.md#分割設定の構成)に変換します。参照先は設定本体と同じ階層の `ui/` に保存し、拡張子は元の設定に合わせます。既存のバージョン2の設定と生成物は変更しません。

移行時は同期と共通のロックを取得し、一時領域で変換前後の設定と全プロファイルの解決結果を照合してから、最後に設定本体を更新します。分割先にあるファイルと内容が異なる場合は処理を中止します。コメントは保持します。位置や書式は変わることがあります。

`diff` が `changed: false` になり、検査結果も移行前と一致することを確認してください。違いがあれば再同期の前に調べます。設定本体とすべての参照先をまとめて Git へ登録します。元に戻す場合は、移行前に保存した設定、パッケージとロックファイル、生成物、Skill を Git からまとめて復元します。

移行中は設定を編集しないでください。設定本体を同じディレクトリの `.ui-migrate-<ID>.previous` に一時退避し、内容を再確認してから新しい設定を配置します。その間、設定本体が一時的に見えなくなります。別の保存と競合して元に戻せなかった場合は、両方のファイルとロックを残します。処理が停止したことを確認し、退避ファイル、現在の設定と参照先、ロックを保全してから、一致する設定一式を復元してください。

## `init`：設定のひな形を作成する

```sh
./node_modules/.bin/ui-foundation init --language ja
# 別名で作成する場合
./node_modules/.bin/ui-foundation init --config config/ui.config.yaml
```

- **入力**：パッケージ同梱の設定例。利用アプリ向けに`checks.source_roots: [src]`、空の承認一覧・例外一覧を設定します。開発元固有の検査対象や例外は引き継ぎません。
- **出力**：指定先にバージョン2の設定本体を、その隣の `ui/` に各ファイルを作り、作成したパスごとに `create: <path>` を表示します。
- **副作用**：設定ファイルの新規作成だけを行います。既存の同名ファイルは上書きしません。Angular部品・Skill・アプリの`src/`や依存関係は作成しません。
- **終了コード**：作成できれば0、既存ファイルとの衝突やパス・I/Oエラーは1です。

作成後に設定本体と `sources` の参照先をたどり、利用者、トークン、プロファイル、`output`、検査対象をアプリに合わせて編集します。既に設定がある場合は再度`init`せず、その設定を使います。別名の設定では、以後の`sync`と`check`にも同じ`--config`を指定してください。

## `sync`：設定と生成物を同期する

生成先の `angular/engines/` は QR・バーコード・表計算の接続用 ESM と型宣言を含みます。使用する機能ごとに[利用ガイド](ui-library-consumer-guide.ja.md)で指定する同じ版のエンジンを導入してください。`ngc` の出力を別途バンドルする場合は、このディレクトリをコンパイル先の同じ相対位置にコピーします。配布時は生成先と各アーカイブの通知を保持してください。

```sh
./node_modules/.bin/ui-foundation sync --dry-run
./node_modules/.bin/ui-foundation sync
./node_modules/.bin/ui-foundation check
```

**入力**は正本YAML、インストール済みパッケージのテンプレート・Skill・文書・検査器、前回のmanifestとownership情報、現在の生成物です。設定の構造・型・参照・必須役割・定義された色ペア等を検証してから生成します。設定の文章から見た目を推測する処理はありません。

**出力先**はYAMLの`output`と、固定の`.agents/skills/project-ui/`です。主な生成物は次のとおりです。

| 出力先 | 内容 |
| --- | --- |
| `<output>/` | `tokens.css`、`tailwind.css`、`profiles.ts`、`resolved.json`、`angular/`、`policy.json`、`check-ui.cjs`、`checker/`、通知・ライセンス、`manifest.json` |
| `.agents/skills/project-ui/` | UI開発Skill、`project-context.md`、利用者文書の`references/docs/`、ライセンス、`ownership.json` |

**副作用**として、同期対象に`create`・`update`・`delete`を適用します。前回manifestが所有する不要なファイルは削除対象になります。生成先とSkillに業務コードや独自ファイルを置かないでください。手編集、未所有ファイル、所有情報の破損や不一致を検出すると書込み前に停止します。同じ内容のファイルでも、未所有なら自動採用しません。強制上書きのオプションはありません。

標準出力には`create: <path>`等の予定・実施差分と、次のいずれかを表示します。

| 表示 | 意味 |
| --- | --- |
| `Dry run: no files written.` | 差分はあるが、生成物とSkillには適用していない |
| `Generated UI foundation synchronized.` | 差分を適用した |
| `Generated UI foundation is current.` | 適用する差分がない。dry-runでも同じ表示 |

`--dry-run`も本実行と同じ所有権・衝突検査を行い、rootの`.ui-foundation-sync.lock`を一時作成して解除します。「書込みなし」は生成物とSkillへの変更がないという意味です。lockを作成できないrootではdry-runも実行できません。

終了コードは正常終了が0、設定・所有権・lock・I/O等のエラーが1です。`sync`の成功は指定ソースの検査成功を意味しません。続けて`check`とアプリの型検査・build・操作検証を実行してください。

### 生成先の変更と`--from-output`

現在の`ownership.json`が有効なら、YAMLの`output`を変更して通常のdry-runとsyncを実行します。CLIが旧生成先を読み、旧・新生成先と固定Skillの所有物を検査します。旧manifestが所有するファイルと旧manifestを移行対象にし、ownership情報を更新します。アプリのimportやCSS参照、checker起動パスはアプリ側で更新します。

`--from-output`が必要なのは、`ownership.json`がない従来v1の生成物を初めて更新するときに、同時に`output`も変更する場合です。同じ生成先で更新するだけなら不要です。次の例は、YAMLの`output`を新しい生成先へ変更済みで、旧生成先が`.ui/previous`の場合です。

```sh
./node_modules/.bin/ui-foundation sync --from-output .ui/previous --dry-run
./node_modules/.bin/ui-foundation sync --from-output .ui/previous
```

指定先には有効な旧`manifest.json`が必要です。既にownership情報がある場合、指定先がその`output`と一致しなければ拒否します。このオプションで破損したownership情報やhash不一致を無視することはできません。旧manifestの自動探索や任意ディレクトリの取込みにも使えません。大文字・小文字だけの生成先変更は拒否されるため、別名の中間生成先を使います。

### 同時実行と中断からの復旧

`sync`とdry-runは、同じrootで一つだけ実行してください。既存の`.ui-foundation-sync.lock`があると、設定読込み・生成物書込み前に拒否します。通常終了や通常のI/Oエラーからの復元完了時には、自分のlockだけを解除します。強制終了や復元失敗ではlockが残り、次のsyncを止めます。複数ファイル更新全体の原子性や、強制終了からの自動復元は保証しません。

lockは予定パスと前後hashを持ち、ファイルのバックアップは含みません。PIDや古さだけで削除しないでください。実行者の停止、markerの同一性、実ファイルと保存済みGit・バックアップを照合し、対応する設定・生成物・Skill・manifestの復元を確認してから明示的に退避します。詳細は[同時実行と中断の復旧手順](npm-beta-readiness.ja.md#同時実行と中断)に従います。

## `check`：生成一致と指定ソースを検査する

```sh
./node_modules/.bin/ui-foundation check
./node_modules/.bin/ui-foundation check --config config/ui.config.yaml --format json
```

**入力**は正本YAML、インストール済みパッケージから生成される期待値、現在の生成物・固定Skill、`checks`で指定したアプリソースです。YAMLの検証に加え、期待する全生成ファイルの内容と不足、生成先・Skill内の未所有ファイルを確認し、指定ソースの静的検査を行います。生成物・設定・ソースは変更しません。sync用の排他lockは取得しません。

**テキスト出力**では、生成一致の差分を標準エラーへ`Missing:`・`Changed:`・`Unowned:`で出します。差分がなければ標準出力へ`Configuration and generated files match.`を出し、続けてソース診断と集計、静的検査の限界を表示します。この生成一致の表示だけで、ソース検査の結果を判断しないでください。

**JSON出力**は標準出力の一つのオブジェクトです。

| フィールド | 内容 |
| --- | --- |
| `valid` | 生成一致とソース検査を合わせた判定 |
| `differences` | 生成物の不足・変更・未所有ファイルの配列 |
| `source` | `status`、`valid`、`files`、`checked`、`diagnostics`、`exceptions`を持つソース検査結果 |

診断には`file`、`line`、`column`、`rule`、`severity`、`message`、`suggestion`、`source`等を含みます。設定読込み・引数解析等で例外終了した場合は、通常の結果構造ではなく`{"valid":false,"error":"..."}`を出します。自動処理では終了コードと`valid`、`error`の有無を確認してください。

### 終了コード・警告・`NOT_CONFIGURED`

| 結果 | 終了コードと読み方 |
| --- | --- |
| 生成一致かつソース検査に確定エラーなし | 0。ソースの`status`は`passed`または`warnings` |
| 警告のみ | ほかに失敗がなければ0。`status: "warnings"`。未確認箇所が残る |
| YAMLに`checks`がない | ソースは`status: "not_configured"`、テキストは`NOT_CONFIGURED`。`--require-source-checks` または `--baseline` を指定すると1。指定がなく生成一致が通れば0。 |
| 生成差分、確定違反、検査設定不備、対象欠損、読取り・解析失敗 | 1。生成差分とソース診断の両方を確認する |
| 不明なコマンド・オプション、必須値不足、その他の例外 | 1。エラーメッセージを確認する |

`NOT_CONFIGURED` はソース検査が未設定であることを意味します。分割形式では `sources.checks.policy` が指すファイル（初期値は `ui/checks/policy.yaml`）の `source_roots` に検査対象を設定します。単一ファイルでは `checks.source_roots` を編集します。その後に `sync` と `check` を実行します。`init` が設定する `src` にも対象ソースが必要です。空ディレクトリや存在しないルートでは検査に失敗します。

警告には、未検査のプロジェクト、生成内部への参照、動的な値などが含まれます。指摘ごとに検査範囲・修正方法・確認手順を確認します。既存アプリで新規違反から修正する場合は、確認済みの全件検査結果を `--baseline <プロジェクト相対パス>` で指定します。検査対象・除外・承認・例外・未確認範囲は[静的検査の契約](static-checks.ja.md)を参照してください。終了0は実行時動作、業務上の正しさ、視覚品質、アクセシビリティ全体、利用者の理解を保証しません。

## 生成済み`check-ui.cjs`を実行する

ソース検査を有効にすると、CLI と生成した検査ツールはアプリまたは上位ワークスペースの `@angular/compiler` 22 系と `typescript` 6.0 系（または 21 系と 5.9 系）を読み込みます。CI でも検査前にアプリの開発用依存関係をインストールしてください。

検査の流れは `check-ui.cjs` の冒頭で確認できます。実行には隣の `checker/` も必要です。更新時は `sync` を実行し、`policy.json` や通知を含む生成ディレクトリ全体を一緒に管理してください。`check-ui.cjs` と `checker/` はブラウザーバンドルから除外します。

```sh
node .ui/generated/check-ui.cjs --config ui.config.yaml
node .ui/generated/check-ui.cjs --config ui.config.yaml --format json
node .ui/generated/check-ui.cjs --help
```

| オプション | 意味・既定値 |
| --- | --- |
| `--root PATH` | 検査対象のアプリroot。既定は現在のディレクトリ。絶対・相対パスを指定可能 |
| `--config PATH` | 指定rootからの設定相対パス。既定は`ui.config.yaml` |
| `--format text` / `--format json` | 出力形式。既定はtext |
| `--help` / `-h` | usageを表示する |

生成済み検査器にはサブコマンドを付けません。`--root`はこの検査器だけのオプションです。設定とpolicyは指定rootを基準に読み、検査器の配置場所からrootを推測しません。YAMLの`output`を変えた場合は起動パスも変更します。

| 比較 | パッケージ本体の`check` | 生成済み`check-ui.cjs` |
| --- | --- | --- |
| YAML検証 | 行う | 行う |
| 検査に使うpolicy | 現在のCLIとYAMLから構築 | 生成済みpolicyの構造とYAMLとの一致を確認して使用 |
| 指定ソース検査 | 行う | 行う |
| 生成物全体・Skillの一致と未所有ファイル | 確認する | 代替しない |
| JSONの通常結果 | `{valid, differences, source}` | ソース結果そのもの：`{status, valid, files, checked, diagnostics, exceptions}` |
| JSONの例外結果 | `{valid: false, error}` | `{valid: false, status: "failed", error}` |

生成済み検査器も `--require-source-checks` と `--baseline` を受け付けます。ソース検査の終了条件は本体 CLI のソース検査と共通です。policy未同期のエラーが出たら、対応するパッケージ版で本体CLIのsyncとcheckを実行します。エラー文中の`Run ui:sync`は同期の案内であり、利用アプリに同名のnpm scriptが存在することを前提にしません。

## よくある停止理由と対処

| 表示・状況 | 対処 |
| --- | --- |
| `EEXIST`でinitが停止 | 既存設定を確認して利用する。作り直す場合は先に保存・退避する |
| `ENOENT`、設定を読めない | アプリrootと`--config`、対象ファイルの存在を確認する |
| `Unsafe project-relative path`、symlink関連 | プロジェクト内の実パスを指定し、`./`・親移動・禁止領域・symlinkを避ける |
| `Generated file was edited` | 手編集を保存して内容を確認する。必要な修正は設定・生成元へ移し、対応する元の生成物へ復元してからdry-runする |
| `Unowned file would be overwritten or removed` | 表示されたファイルの持ち主と用途を確認し、業務ファイル・独自拡張は生成領域外で管理する |
| manifest / ownershipの破損・hash不一致 | 対応するYAML・生成物・Skillを保存済みの同じ復旧点から戻す。手編集で所有情報を合わせない |
| `Sync lock exists or its ownership is uncertain` | [中断からの復旧](#同時実行と中断からの復旧)に従って確認する。force解除や自動再試行はしない |
| checkの`Missing` / `Changed` / `Unowned` | CLIの版と正本設定、手編集・未所有物を確認し、dry-runで予定を確認してsyncする |
| source root不足・ソース解析失敗 | 実際の対象パスと構文、必要なら`checks.tsconfig`を修正する。対象を消して成功扱いにしない |
| policyがmissing / invalid / out of sync | 生成物を手修正せず、対応する本体CLIで再同期する |

更新前には、パッケージ版・lockfile・YAML・生成物・Skillを一緒に保存してください。npmパッケージの更新だけでは、コピー済みのAngularコードや検査器は更新されません。[更新と復旧](npm-beta-readiness.ja.md#更新と復旧)に従って再同期し、アプリ側の検証を行います。

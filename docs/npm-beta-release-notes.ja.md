# リリースノート

[English](npm-beta-release-notes.en.md)

`@hiroshi.inoue/ui-foundation@0.10.1` までの利用者向け変更記録です。自作の CLI・テンプレート・Skill・生成コードには MIT License（2026 Hiroshi Inoue）、第三者資産にはそれぞれのライセンスが適用されます。

## 0.10.1

- 日英の README に、Angular テンプレートで申請内容と履歴を開閉する例を追加しました。YAML によるデザインの変更、6 画面と 3 つのデザインの試し方、AI エージェントへの指示、CI での検査までを紹介します。
- 部品の API や YAML の形式に変更はありません。[0.10.0 からの更新手順](ui-library-consumer-guide.ja.md#npm-0100-からの更新)に沿って再同期し、生成元の版とプロジェクト用スキルの資料を更新してください。

## 0.10.0

- [ReadingPlot](ui-components.md#readingplot) で等間隔の測定値を折れ線や棒で表示し、ボタンやスライダーで値を選べます。通知をページ内に配置するには `<ui-notification-host inline />` を使います。
- npm パッケージに3デザインの設定例とプレビュー画像を追加しました。作例アプリはリポジトリから起動できます。
- `PlaybackTimeline` の `selectedTrack` と `selection` を TypeScript で参照する場合は、[更新手順](ui-library-consumer-guide.ja.md#npm-090-からの移行)で型の変更を確認してください。

## 0.9.0

- 新規設定の `guided` は青を基調に余白を広く、`dense` は緑を基調に一覧を読み比べやすくしました。既存の YAML は設定値を維持します。[ギャラリー](https://github.com/ist-h-i/ui-foundation/tree/v0.9.0/examples/gallery)に動く図解、読み物、分析画面を追加しました。描画・再生・カンバンの選択欄で、矢印の位置と余白を共通化しました。

- **新規導入**では `init` がバージョン2の設定本体と `ui/` 配下のファイルを作ります。プロファイルごとに設計指針とトークンの上書きを分けました。初期化スクリプトの `init --split` は `init` に変更し、設定本体と参照先をまとめて Git で管理してください。
- **既存アプリ**では、バージョン1の単一ファイルも、バージョン2の従来の分割設定もそのまま使えます。任意の[移行](ui-library-consumer-guide.ja.md#設定の分割と復元)はバージョン1から2への一方向です。`migrate --flatten` は廃止しました。分割前の状態に戻すには、Git に保存した一式を復元してください。
- 同期時に作る `project-context.md` には設計に必要な情報を残し、トークンの値や上書き、承認と例外の一覧を省きました。画面設計では `inspect overview` と `inspect profile <id> --context-only` を使います。上書きも確認するには `--context-only` を外します。
- 新しい画面では、Tooltip や Popover は `angular/popup`、Snackbar や通知サービスは `angular/notification` から読み込めます。`angular/overlay`、`angular/drawer`、`angular/action-feedback`、`angular/notification-center`、`angular/tour` も公開入口になりました。`queryTable` は `angular/data-table` から使えます。
- [API 目録](ui-library-api.json) の `public_exports` で、型・値ごとの推奨入口と互換入口を確認できます。`angular/index`、`angular/overlays`、`angular/notices` は引き続き利用できるので、既存の画面は段階的に移行できます。
- CodeBlock のコピーに失敗したとき、結果の表示でボタンがずれず、同じ位置で再試行できるようにしました。
- 検査器に同梱する `postcss-selector-parser` を 7.1.8 に更新しました。Angular CDK を使うアプリでは、アプリ側のロックファイルでも `parse5` が 8.1.1 以降になっていることを確認してください。UI Foundation の更新だけではアプリの依存版は変わりません。
- 更新前に設定、生成物、Skill、ロックファイルを保存してください。[更新手順](ui-library-consumer-guide.ja.md#npm-080-からの移行)に従い、CLI と使用する数式・QR・バーコードのローカルアーカイブを 0.9.0 にそろえます。`sync --dry-run` で変更を確認してから、`sync`、`check` とアプリのビルドを実行してください。

## 0.8.0

- 必要な画面にモーション、直接操作、並列処理の状態表示、SVG・Canvas の図面編集、時間軸と媒体の同期再生を追加できます。静的な画面に再生制御の導入は不要です。
- 更新前に YAML、生成物、Skill と lockfile を保存してください。数式・QR・バーコードのエンジンを分離しました。利用する場合は [導入ガイド](ui-library-consumer-guide.ja.md#専門機能ごとの追加依存) に従って同じ版のローカルアーカイブを用意し、同期後にバンドルと実操作を確認してください。全件入口でも追加依存の解決が必要になる場合があります。

## 0.7.0

- ダイアログは `angular/dialog` と `angular/dialog-variants` から名前付きで読み込めます。ほかに機能別の公開入口を 18 件追加しました。内部実装を参照すると、検査器が公開名と読み込み先を案内します。既存の全件入口も引き続き使えます。
- `inspect` で部品の公開入口やトークンの定義元、`diff` で前回の同期からの変更、`explain` で検査ルールを確認できます。
- 0.7.0 で既存の単一ファイルを分割する機能が加わりました。現在の手順と Git からの復元方法は[移行ガイド](commands.ja.md)を参照してください。
- 更新前に設定一式、ロックファイル、生成物、Skill を保存してください。0.7.0 の導入後、新たに公開された参照に対する `generated-internal-import` の例外だけを削除し、`sync --dry-run`、`sync`、`check` とアプリのビルドを実行します。検査器をコピーする場合は `check-ui.cjs` と隣の `checker/` を一緒に扱います。0.6.0 に戻す場合は、0.7.0 で追加した入口への参照を戻し、0.6.0 と保存した単一ファイルの設定、ロックファイル、生成物、Skill をまとめて復元してください。

## 0.6.0

- 検索欄や選択欄を `presentation="standalone"` でツールバーに配置できます。表とカードを切り替える画面では、アプリが管理する検索条件とページを `DataTableView` と `DataView` で共有できます。[画面内での組み合わせ](ui-components.md#画面内での組み合わせ)
- 文字サイズを変えたときの仮想一覧のスクロール位置とキーボードフォーカスを修正しました。狭い領域では通知を縦に並べ、処理中のボタンでは長い操作名と状態表示を折り返します。
- カード、入力欄、補助ボタン、ポップアップ、状態表示の背景色を個別に指定できます。新しい設定は任意です。各プロファイルで[背景色の既定値](design.md)と文字色の組み合わせも検査します。更新時にコントラストのエラーが出たら、指摘された色の組み合わせを 4.5:1 以上に調整してください。
- 全件を独自に翻訳している場合は、[メッセージ一覧](ui-message-arguments.json)の新しい 4 件（`uiFoundation.dataTableView.rowActionsForLabel`（`{label}`）、`uiFoundation.dataTableView.emptyPage`、`uiFoundation.dataView.pageUnavailable`、`uiFoundation.mediaPlayer.playbackPosition`）を追加してください。仮想表でも行ごとのメニューから操作できるため、通常表への切り替えを促す既存の訳から「行操作」を外してください。
- 更新前に設定、ロックファイル、生成物と Skill を保存してください。0.6.0 の導入後に `sync --dry-run` で差分を確認し、`sync`、`check`、アプリのビルドを実行します。0.5.1 からの更新を戻す場合は、0.5.1 と保存したファイルを一緒に復元してください。

## 0.5.1

- 利用先の Skill には実装用の資料をコピーします。リリースノートは npm パッケージの `docs/` で参照してください。更新後の `sync` は未編集の旧リリースノートと旧キー対応表を生成先から削除します。旧辞書を使っている場合は[移行手順](ui-message-migration.ja.md)を確認してください。

## 0.5.0

- ソース検査を有効にした場合、CLI と生成された検査ツールはプロジェクトまたは上位ワークスペースの `@angular/compiler` と `typescript` を使います。Angular 21 系には TypeScript 5.9 系、22 系には 6.0 系が必要です。CI では検査前に開発用依存をインストールしてください。初期設定と生成だけなら不要です。
- `sync` で旧版の未編集の `checker-lib/` を削除します。更新前に設定、ロックファイル、生成物と Skill を保存し、復旧時は 0.4.4 と保存したファイルを一緒に戻してください。
- Angular の用途別の公開入口を追加し、QR コード、バーコード、数式処理のエンジンを個別の ESM に分けました。

## 0.4.4

- Angular 標準の要素ディレクティブを宣言元とテンプレートの範囲で判定します。全画面の寸法、グリッドの親幅上限、読み上げ専用のクリップ、標準の選択矢印は、構造を確認できる場合に限り例外が不要です。更新後に `sync` を実行し、一致しなくなった例外を見直してください。
- 全体スタイルの `:root` から CSS 変数を追跡し、供給を確認できる場合に未解決警告を解消します。上書きが不明な場合は警告を残し、既知の候補が規約に違反していれば新たにエラーを報告します。更新後に検査が失敗することがあります。[変数の宣言元と使用箇所](static-checks.ja.md)を確認してください。

## 0.4.3

- Windows で公開 API を内部ファイルと誤判定する問題を修正しました。検査対象の追加案と import の修正案には `/` を使います。ドライブや UNC 共有の直下でも設定ファイルを読み込めます。更新後に `sync` を実行して `check-ui.cjs` を更新してください。

## 0.4.2

- Windows で検査範囲内の自作部品に `unchecked-local-component` が出る問題と、ファイル数の重複集計を修正しました。更新後に `sync` を実行し、生成済みの `check-ui.cjs` を更新してください。

## 0.4.1

- CLI と生成した `check-ui.cjs` は Node.js 22.22.3 以降の 22 系、24.15.0 以降の 24 系、26 系に対応します。更新後は `sync` で生成物とガイドを更新してください。

## 0.4.0

- Node.js 26.14.0 が必要です。Angular/CDK 22.3.2 と TypeScript 6.0.3 で検証しました。Node.js 24.19.0 を使い続ける場合は `0.3.0` に固定してください。
- 静的検査では Angular のコンポーネントの所属とテンプレートの参照範囲を区別します。更新後は `check` で診断を確認してください。
- Git が旧版の通知ファイルの改行を変換した場合、元のハッシュと照合できれば復旧方法を案内します。更新前にパッケージ、lockfile、YAML、生成物、Skill を保存し、復旧時は Node.js も含めて元の構成に戻してください。

## 0.3.0

- ボタンとリンクには、操作の優先度を示す `emphasis` と危険な操作を示す `tone` を個別に指定できます。既存の `variant` も引き続き使えます。再試行ボタンに `retainFocusWhileBusy` を指定すると、二重実行を防ぎながらボタン名とキーボードフォーカスを保ちます。ボタンとリンクだけを使う画面には、軽量な公開入口 `angular/action-control` を利用できます。
- フォームでは `hintPosition` で入力前に説明を置き、`controlCharacters` で希望する入力幅を指定できます。狭い欄でも「必須」「任意」は一語のまま次の行に移ります。
- ページ・節・小見出しの文字サイズと、項目間・節間の余白を用途別に指定できます。複数ページにまたがる手順は `StepNavigation` で表示し、画面遷移と下書きはアプリで管理します。生成 Skill には部品の選び方と画面構成の手引きを追加しました。
- 静的検査では `flex` の省略記法にも `max-content` などの内在サイズを使えます。固定長には引き続きセマンティックトークンまたは理由付き例外が必要です。
- コマンドパレットでは、狭い画面で文字を拡大しても、再試行に必要なエラー説明と選択中のコマンド名を読めるように余白を調整しました。

0.2.0 から更新する前に、パッケージ、lockfile、YAML、生成物、Skill をまとめて保存してください。生成物を Git で追跡する場合は、利用ガイドの改行属性を設定して元のバイト列を保ちます。ボタンの公開入口や内在サイズのために個別の検査例外を登録していた場合は、該当の例外を取り除きます。`sync --dry-run`、`sync`、`check` の順に実行し、アプリをビルドして利用画面を確認してください。旧版に戻すときは、削除した例外も含めて保存した状態を復元します。導入済みの版は `npm ls @hiroshi.inoue/ui-foundation` で、最後に同期した版は生成先の `manifest.json` にある `tool_version` で確認できます。[利用ガイド](ui-library-consumer-guide.ja.md) · [更新と復旧](npm-beta-readiness.ja.md)

## 0.2.0

- `Stack` などのレイアウト部品は `angular/layout`、`Disclosure` は `angular/disclosure` から読み込めます。どちらも Angular Core で利用でき、CDK や専門部品の依存は不要です。 [Issue #55](https://github.com/ist-h-i/ui-foundation/issues/55)
- `angular/core` や `angular/forms` の `FormField` をネイティブ入力と使う場合、`FormField` は自身のラベル辞書だけを読み込みます。既存の文言 ID と翻訳の上書きは引き続き使えます。 [Issue #54](https://github.com/ist-h-i/ui-foundation/issues/54)
- 生成アイコン、チャート、CodeEditor の言語機能が読み込むコードを削減しました。Lucide 自体のディレクティブやプロバイダーとアイコン登録や描画設定を共有するアプリは、YAML で `icons.lucide_interop` を有効にし、`angular/icons/lucide` のプロバイダーに切り替えてください。 [アイコンの登録と移行](ui-library-consumer-guide.ja.md#アイコンの登録)

旧版のパッケージ、lockfile、YAML、生成物、Skill を一組で保存します。`0.2.0` を導入して `sync --dry-run`、`sync`、`check` を実行し、アプリを再ビルドして利用画面を確認してください。 [更新と復旧](npm-beta-readiness.ja.md#更新と復旧)

## 0.1.0

最初の通常版は Angular/CDK 22.3.0 に対応し、テキスト入力を使うための軽量な公開入口 `angular/forms` を追加しました。この入口は `beta.6` の候補で追加し、あわせて PDF の読み込み、仮想行の操作、文字変換中のフォーム通知、コピー結果の表示を改善しました。

- `beta.4` から更新する場合は、翻訳の日本語キーと上書きを安定メッセージ ID と名前付き引数に移行します。 [文言の移行と復旧](ui-message-migration.ja.md)
- `beta.4` または `beta.5` から更新する場合は、アプリの依存関係を `0.1.0` の検証済みの版に合わせます。テキスト入力には `angular/forms` を利用できます。Angular 21 を継続するアプリは、検証済みの Angular に移行できるまで、現在動作を確認できているパッケージ版を固定してください。 [依存関係](ui-library-consumer-guide.ja.md#依存関係)
- 復旧点を保存して新版を導入し、`sync --dry-run`、`sync`、`check` を実行します。その後、アプリのビルドと主要操作を確認します。 [更新と復旧](npm-beta-readiness.ja.md#更新と復旧)

## beta.5 の破壊的変更

ライブラリ文言を安定IDと型付きの名前付き引数で指定します。標準の日英訳は実行時のロケールで選ばれます。アプリは外部翻訳を接続してライブラリ文言を上書きでき、業務文言は引き続きアプリが翻訳します。旧日本語キーの辞書と旧パイプを廃止し、AI向けの入口は英語の `SKILL.md` に一本化します。

従来の辞書を使い続ける場合は `0.1.0-beta.4` と対応するアプリの状態を固定してください。独自辞書を移す準備ができたら、beta.5 を明示して導入・同期します。beta.5 は `next` タグで公開しました。[旧キーの対応表と移行・復旧手順](ui-message-migration.ja.md)

## beta.4: AI参照の英語化と人間向け文書の日英対応

標準AI Skill、runtime・token参照手順、生成contextの説明、配布外資料への案内を英語に揃えました。既存の日本語Skill入口は互換性のため残し、アプリが記述した文脈やラベルは原文を保ちます。人間向けの設計、詳細API、静的検査、ベータ更新・復旧、Tree・Scheduler・表・媒体・専門部品・共通runtime資料は日英で提供し、標準AI導線は同期後も英語版を選びます。部品runtime APIや言語選択の動作は変更しません。

パッケージ更新後にsync --dry-runで差分を確認し、再同期してコピー済み手順・資料を更新してください。手編集・未所有ファイルの保護は維持します。checkとアプリ検証を行い、復旧時は保存したpackage・lockfile・YAML・生成物・Skillを一組で戻します。第三者の法的原文と対応ソースアーカイブは保持し、PDF source案内には日本語版を追加しました。

## beta.3: English-first UI with Japanese support

English is the primary README, CLI/component guidance and project Skill language. Japanese documentation and the Japanese Skill remain bundled. New `init` configurations select English built-in text and `en-US` formatting without a locale provider; `init --language ja` selects Japanese. Existing YAML that omits `default_language` keeps Japanese defaults after sync.

Both dictionaries are available from the generated entry point. Language switches preserve inputs and retained feedback; app-owned labels, data and backend errors stay under the app's translation system. In English dictionaries, override dynamic messages by their parameterized key (such as `{limit}件まで選択してください。`), not just a completed instance. Detailed specialist references still include Japanese prose.

Upgrade the package and lockfile, review `sync --dry-run`, sync, check, then build and test the app. To opt an existing app into English defaults, explicitly set `default_language: en` and verify app-owned translations plus date/number presentation. Time zone, native input format and tokens are unchanged. Older CLIs reject the new field; rollback restores the matching saved package, YAML, generated files and Skill together.

The release lockfile uses Zod 4.6.7 within Angular Forms' supported range to address the known oversized-collection memory exhaustion advisory affecting versions before 4.6.6. Consuming apps manage their own dependency lockfiles and should select a patched transitive Zod version.

### 日本語の変更内容と更新手順

- README・CLIや部品の案内・標準Skillを英語中心にし、日本語版も同梱しました。
- 新規の `init` は `default_language: en`、`init --language ja` は `ja` を保存します。言語項目のない既存設定は、再同期後も日本語を維持します。
- 部品の文言・状態説明・エラー表示を英日辞書へ接続しました。アプリ所有のラベル・データ・backendエラー本文は翻訳しません。英語の動的文言を上書きする場合は、完成文ではなく差し込みキーを指定します。
- 更新前にパッケージ・lockfile・YAML・生成物・Skillを保存し、更新後にdry-run・sync・checkとアプリの検証を行います。既存アプリの英語化は `default_language: en` の明示的な追加で選びます。旧CLIへ戻す場合は新項目のない保存済みYAMLも一緒に復元します。
- Angular Formsの推移依存Zodを、既知のメモリー消費の脆弱性に対応した4.6.7へ更新しました。利用アプリ側のlockfileでも修正版を選んでください。
- 専門的な参照文書には日本語が残ります。未検証のOS・ブラウザー・業務フローを確認済みとは扱いません。

## beta.2の変更

- npmパッケージの`docs/`と、生成Skillの`references/docs/`を利用者文書に絞りました。導入、CLI、部品一覧、API、設定、静的検査、更新・復旧をパッケージだけで参照できます。
- 開発計画、ADR、要求マトリクス、監査・検証履歴は開発元リポジトリに残し、配布しません。利用側で必要な機能の制約とライセンス・通知・対応ソースの供給条件は利用者文書に保持します。
- READMEとusageの導入例、文書の配置・更新方法、AIへ生成Skillを読み込ませる手順を更新しました。YAMLのschema_version=1と部品APIは維持します。

## beta.1からの更新

更新前に旧CLI版・lockfile・YAML・生成物・Skillを一組で保存し、CLIをbeta.2へ更新してください。npmで更新しただけではコピー済みの生成物や文書は更新されません。

`sync --dry-run`で差分を確認し、`sync`で再同期すると、Skillの利用者文書が最新版になります。beta.1のmanifestが所有する開発文書・ADR・要求マトリクス等は削除対象になります。前回所有したファイルでも手編集を検出した場合は同期が停止し、編集内容を黙って削除しません。必要な追記は生成領域の外へ保存し、所有情報とファイルの対応を確認してから再同期してください。未所有ファイルの採用や強制上書きは行いません。

再同期後に`check`、アプリの型検査・build・主要操作を確認します。生成物だけを部分コピーせず、YAML・生成コード・Skill・アプリの変更を一緒に管理します。第三者通知、worker、PDF source kitの配信条件は[利用ガイド](ui-library-consumer-guide.ja.md#css-と配布資産)に従います。

## 旧版への復旧と制約

問題があれば、保存した旧CLI版だけでなく、対応するlockfile・YAML・生成物・Skillも同じ復旧点へ戻し、旧CLIの`check`とアプリ検証を行います。新旧manifestを混在させたり、未所有ファイルを採用・削除して復旧したことにしません。markerが残る場合は[中断からの復旧手順](npm-beta-readiness.ja.md#同時実行と中断)に従います。

全件入口 `angular/index.ts` で専門部品まで利用するには、ガイドに記載したエンジンなどの解決が必要です。利用アプリのブラウザー、実サービスへの保存、Undo はアプリの配信構成で確認してください。 [依存関係](ui-library-consumer-guide.ja.md#依存関係)

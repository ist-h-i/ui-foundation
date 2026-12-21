# 第6段階の依存関係と置換判断

**追記**　12月21日の開発版で数式、QR、バーコードを用途別に分離した。現在の[選択方法](../ui-library-consumer-guide.ja.md#専門機能ごとの追加依存)と[実測](dynamic-ui-standard.ja.md#配布と依存)を参照。以下は分離を決めた時点の監査記録。

現行候補の決定は、媒体同期と5用途の状態管理を独自実装で維持し、監査に対してはビルド依存の更新と確認漏れの修正を行うこと。**次に分離の効果が見込めるのは数式、QR、バーコードの同梱経路**である。用途別に選べる ECharts 等を全面的に書き直す優先度は低い。

[実施記録](dynamic-ui-recheck.ja.md)・[50件の直接依存の版、宣言、推移依存数と入口ごとの実測](dynamic-ui-dependencies.json)・[ADR 0013](../adr/0013-dynamic-ui-integration.md) を合わせて参照する。後述の分離案は今後の設計候補であり、この変更で既存機能の導入方法は変えていない。

## 何が利用先に届くか

| 層 | 依存する処理 | 影響 |
|---|---|---|
| 開発環境 | リポジトリの package.json は直接50件を devDependencies に固定 | 開発・検証用を含む。開発端末での監査はこの全体が対象 |
| CLI のインストール | npm パッケージの通常依存は0。YAML、検査器、生成用の3エンジン、図形データ等を内包 | 利用しない機能のコードも npm 配布物に含まれ得る。インストール時の依存一覧だけで判断できない |
| 同期 | [生成元](../../src/sync.ts)は未使用の部品や各エンジンも出力 | 通常設定の独立アプリで生成された283ファイルは4,108,900 B。CLIのアーカイブは338ファイル、4,529,791 B。生成後のサイズと圧縮配布量は別の値 |
| 型解決 | 生成ソースを ngc でコンパイルし、同じルートの TypeScript プログラムの読込先も確認 | 専門部品を使わない構成で専門 npm 依存の導入が必要にならないことが重要。型のみの参照も調べる。外部の型を親ディレクトリから拾えば測定を中止する |
| ブラウザー | 機能別の初期出力、動的 import の遅延出力、実際の操作での読込はそれぞれ異なる | アプリの入口で選択できる。配信禁止の環境では遅延読込も制約を受ける。社内のソース審査には配布・同期の分離が必要 |

### 動的UIと評価基盤

| 対象 | 判断と理由 |
|---|---|
| 音声・動画 | [MediaPlaybackSync](../../templates/angular/playback-media.ts) は Angular の既存プレーヤーとブラウザーの再生位置・フレーム通知に接続する。デコーダーや外部のアニメーションエンジンは同梱しない。Firefox の差は動画要素だけの対照でも発生した。シーク前の購読・古い通知の棄却・解除を所有し、ネイティブ再生を維持する。[フレーム通知](https://developer.mozilla.org/en-US/docs/Web/API/HTMLVideoElement/requestVideoFrameCallback) は実画素との完全な同期保証に使わない |
| 実行・編集・再生 | 要求 ID、結果不明の照会、未確定入力、Undo、時刻、SVG・Canvas の投影を独自実装とする。権限と永続化はアプリに残す。標準の図はデータを共有し、専門チャートを外しても描画できる状態を保つ |
| AI 生成 | 実行時の LLM SDK は不要。生成 Skill と利用者ガイドは作成者の入力。判定には既存の静的検査、厳格な Angular コンパイル、実操作、axe、画面とソースの確認を組み合わせる。適切な役割の指定や入力保持は外部 UI ライブラリを置換しても保証されない |
| 比較研究 | [別の lockfile](../../research/integration/package-lock.json) に Motion 15.0.2、Anime.js 5.0.1、Konva 10.14.0、Motion Canvas core 3.17.2、React・React DOM 19.3.1 と各型。affectUI は [参照用の準備](../../research/integration/affect.mjs) で扱う。いずれも標準経路に追加しない。この再評価で他方式の新稿は比較していない。導入、型、配信を検証せず製品に昇格させない |

## 専門ライブラリの判断

[入口行列](../../scripts/package-verification/entry-matrix.mjs) で同じアーカイブを展開し、基本6パッケージと推移分を含む11件に対し増えた導入パス数を示す。任意依存を省いた検査用アプリで、lock に記載されたファイルの実在と版を照合した。下表は入口全体の JS をチャンクごとに gzip した合計 B。初期には静的 import と別エントリーのワーカーを含む。初期通信量や、外した場合に削減できる量を意味しない。全31構成のうち17構成で Chromium 操作を伴う。下の14構成は strict AOT とバンドルが対象で、別途 U4 の専門表示を3ブラウザーで操作した。

| 専門入口 | ライブラリ | 追加導入 | 初期 B | 遅延 B | 置換方針 |
|---|---|---:|---:|---:|---|
| spreadsheet | fast-formula-parser | 0 | 324,162 | 0 | 同梱分離を先に検討。依存参照・循環・関数・エラー・再計算の同等性が必要。限定的な数値集計はアプリの純粋関数で十分 |
| qr-code | qrcode | 0 | 206,814 | 11,316 | 任意の同梱物への分離候補。文字集合、訂正レベル、読取り機器を横断する独立した復号試験が必要 |
| barcode | jsbarcode | 0 | 207,081 | 16,025 | 分離候補。対象規格を絞れる場合だけ独自化を比較し、チェック桁、余白、印刷と読取機で照合する |
| map | MapLibre GL | 25 | 210,005 | 326,515 | 選択式を維持。地点一覧や簡単な座標配置には標準図。実地図の投影・タイル・操作の再実装は見送る。地図配信元の条件は別に確認 |
| chart | ECharts、ZRender | 4 | 215,386 | 365,615 | 標準図・表を優先し、複合系列・軸・ズーム等の要件がある場合に選択。ZRender は推移依存 |
| gantt | ECharts、ZRender | 4 | 211,109 | 264,042 | 単純な期間表示は独自の図を検討。既存のガント機能は維持し、時刻・依存関係・選択を描画から分離する |
| pdf-viewer | PDF.js | 1 | 219,039 | 176,464 | 選択式。フォント・ワーカー・文書互換性を理由に独自パーサーは見送る。表示不要ならダウンロードで足りるか確認 |
| code-editor | CodeMirror | 23 | 239,380 | 292,678 | IME・履歴・構文と大量行の編集を伴う場合に選択。短いテキストには標準入力を使う |
| markdown-editor | CodeMirror、marked | 24 | 261,570 | 292,678 | marked は初期側。書式不要ならプレーンテキストを選ぶ。独自化には構文・リンクの扱い・安全な表示の継続検証が必要 |
| diff-viewer | CodeMirror merge | 11 | 207,775 | 166,281 | [読取専用](../../templates/angular/diff-viewer.ts)で差分の閲覧・移動・検索・コピーが必要なときに選択。短い変更履歴は旧値と新値を表で提示できる |
| json-viewer | jsonc-parser | 1 | 213,474 | 0 | 妥当な JSON の読込みだけなら標準 JSON.parse。重複キー、原文位置、厳密な診断を扱うビューでは維持。[現行の解析](../../templates/angular/json-model.ts)はコメントと末尾カンマを拒否する |
| rich-text-editor | ProseMirror | 11 | 239,027 | 111,046 | スキーマ、選択、IME、貼付けと履歴のため維持。構造化編集の要求が無い場合は通常の入力部品を選ぶ |
| scheduler / agenda | temporal-polyfill | 3 | 260,946 / 260,871 | 0 | タイムゾーンと夏時間を自作しない。対応ブラウザーで標準 API の同等性を検証できた段階で切替を比較 |

- **CodeMirror** は state・view・commands・autocomplete、lang-javascript・lang-json・lang-markdown と merge を別に数える。[言語ごとの動的 import](../../templates/angular/code-editor.ts#L14) は既存の機能。遅延292,678 B は全言語の出力合計であり、1言語を使った際の通信量は未測定。未選択言語の導入・型解決・出力を分離できるかが次の削減候補となる。コード編集の遅延 JS で CodeMirror 群の寄与は738,721 B、Lezer 群327,376 B。Markdown の marked は初期59,248 B。
- **ProseMirror** は model・state・view、commands・keymap・history と schema-basic の7件を一組で扱う。遅延 JS への同系列の寄与は439,809 B。一部分だけ置換する場合も文書と取引の整合を維持する。
- 上記の寄与は esbuild の `bytesInOutput` をライブラリ名で合算した圧縮前の値。共通コードや圧縮後の削減量へ換算していない。型解決、ツリーシェイクで消えた入力、分割されたチャンクを区別する。生成したアイコン形状だけのバイト寄与、CSS・地図タイル・PDFの別資産の通信量はこの値に含めない。

## 利用先の制約に応じた優先順

1. **標準経路を保つ。** 受理した状態、再生位置、画面内の座標を自前で管理する。媒体の業務上の取消し、認可、保存はアプリ側に残す。汎用的な数値系列、静的な図、テキスト表示が目的なら専門機能なしで開始する。選択式のエンジンを使う場合もアプリのデータに外部型を混入させない。
2. **同梱を分離する実験を先に行う。** [CLI のビルド](../../scripts/build-package.ts)と[ブラウザーエンジン生成](../../src/browser-engines.ts)は3件を一緒に持つ。生成後の数式345,506 B、QR 27,103 B、バーコード74,675 B の合計447,284 B は通常生成サイズの約10.9%。参照用に個々を gzip すると計123,141 B。アーカイブ削減量は別の pack 比較が必要。最初の候補は数式で、サイズとワーカーの両面で効果を測れる。3件のうち QR は元パッケージから到達する依存が29件、数式6件、バーコード1件。実際に同梱された推移コードの件数とは異なる。数式には Chevrotain の変更通知を残す。
3. **別パッケージ化と生成時の選択を区別する。** 不要な生成だけ省けば同期先は小さくなる。npm の持込審査を減らすには CLI 本体からも同梱コードを除き、利用先が選んだ拡張をローカルで解決する必要がある。未選択、選択、撤去、欠落、オフライン、他バージョンの混在で、strict AOT・型の負例・NOTICE・ワーカー・読込失敗・再同期後の入力保持を確認する。必要な原文と資産は個別に帰属を検証する。標準利用に未選択のパッケージ解決を要求しない。
4. **実測で負担が大きい専門機能を絞る。** U4 で ECharts 6.1.0 を足すと初期 JS は284,767 → 287,140 B、追加遅延377,235 B。撤去後は初期284,767 B・遅延0に戻る。6.0.0 の遅延362,404 B と比べると14,831 B 増えた。業務上のグラフが標準図と表で成立する範囲でアプリ別に判断する。エディターでは言語別の実通信量、地図では遅延表示、PDF は別資産も含めた計測を優先する。ここでの比較だけでは、書き直した場合の保守費・不具合・性能は確定しない。

### 残りの依存と回帰試験

| パッケージ | 方針 |
|---|---|
| Angular core・common・forms・platform-browser・CDK、RxJS | 当面の共通前提。6件の直接導入から11パス。入口ごとに型や配信への寄与は異なる。ライフサイクル、フォーム、アクセシビリティと相互運用を再実装しない |
| Angular compiler・compiler-cli、TypeScript | アプリのテンプレートと型を検査するため維持。[ソース検査](../../src/check/runtime.ts)は利用先にあるコンパイラーを解決する。今回の実測は Angular 22.3.2・TypeScript 6.0.3。全対応版での合格は主張しない |
| @babel/core、esbuild、tsx、@types/node、@types/qrcode | linker、分割、開発時実行、型検査に使う。開発依存を生成先の実行要件に昇格させない。Babel と compiler-cli の推移依存 semver は修正版へ更新 |
| yaml、PostCSS、postcss-scss、postcss-selector-parser、postcss-value-parser、tailwindcss、@tailwindcss/cli | YAML の解析と CSS 検査、テーマ生成、fixture のビルドを分ける。CLI 通知の yaml 1件、検査器通知11件には重複あり。解析器の独自化はコメント・構文・エラー位置・検査漏れの保守範囲が広い。規則と意味トークンの対応だけを自前で管理する |
| @lucide/icons、@lucide/angular | 13形状を [生成時に選択](../../src/icon-catalog.ts)。形状の出典とライセンスは残す。Angular 連携用の入口は別扱い。自作の候補はデザインとして独自形状が必要なアイコンのみに絞る |
| @playwright/test、@axe-core/playwright、@zxing/library | 回帰の自動操作、アクセシビリティ、コード復号に使う。テストの独立した判定手段を維持する。製品用のエンコーダーで自分の正しさを判定しない |

### 監査で直したことと残る範囲

2026年12月20日の darwin arm64 上の監査では、lock の302パスに対して導入済み229パスを確認し、版の不一致は0件。経路数は [監査スクリプト](../../scripts/audit-package.mjs#L268) の起点と lock に対して集計した。下表の監査範囲間には `get-caller-file` と `tslib` の2パスが重複する。

| 監査の起点 | 必須経路 | 任意込み |
|---|---:|---:|
| 生成先の全機能・専門エンジン | 117 | 129 |
| 利用アプリのビルドツール | 89 | 156 |

この計算は、各起点をすべて選んだ場合の到達パス数。入口行列で標準構成に導入した11件と区別する。候補アーカイブと検証アプリの配布対象について、同梱18件、資産46件、原文等133件の検査で不一致0件、原文を確認できないものが1件あった。この1件はアーカイブ、ブラウザー出力37件、ビルド入力と現物を対応させ、ネイティブコードが含まれない条件で配布判定が `Verified` になった。検証したのはこの配布形態に限る。

別途、[独立アプリ](../../scripts/verification/integration-consumers.mjs) は5用途で10構成、同じサイトの第5段階→候補→復帰で3構成を試した。計13構成について strict AOT と3ブラウザーの操作・JS読込を確認した。入口単位の31構成と対象が重なるため合算しない。

- **セキュリティ**　[GHSA-rfgr-cjwv-66j6](https://github.com/advisories/GHSA-rfgr-cjwv-66j6) は信頼できない版範囲の解析による処理時間の問題。初回 root で moderate 1件。7.8.5 → 7.8.6 は CLI・ブラウザーの公開 API を変更しない。依存一覧が更新後も実ファイルが旧版だったため `npm ci` 後に実体を照合した。研究用の15件も別途検査した。監査件数は照会時点の対象であり、全ソースやアプリに未知の問題がないことの証明にはならない。
- **Wasm**　現行 CPU では動かない Tailwind の任意 wasm32 版に、[lock の inBundle](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/) が不足していた。[4.3.0 のアーカイブ](https://registry.npmjs.org/@tailwindcss/oxide-wasm32-wasi/-/oxide-wasm32-wasi-4.3.0.tgz) と integrity、内包6件を照合した。以前の未解決が5件なのは tslib だけが上位で解決されたため。実行試験はしていない。@napi-rs/wasm-runtime と @tybys/wasm-util にはこのアーカイブ内で独立した原文ファイルを確認できなかった。
- **監査の見逃し**　[@lucide/icons の検査](../../scripts/audit-package.mjs) は従来、CLI・生成先ライブラリのどちらにも分類されずにスキップされた。生成した形状を独立した対象にし、別ライブラリと同文でも見出しと原文が対応するかを検査した。[負の対照](../../tests/package-audit/audit.test.mjs) は他の原文を残したまま欠落を検出する。従来の配布物にアイコンの原文が欠落していたという意味ではない。
- **PDF の任意依存**　PDF.js → @napi-rs/canvas → @napi-rs/canvas-darwin-arm64@1.0.10。[版付きメタデータ](https://github.com/Brooooooklyn/canvas/blob/v1.0.10/npm/darwin-arm64/package.json) と[同じタグのプロジェクト原文](https://github.com/Brooooooklyn/canvas/blob/v1.0.10/LICENSE) は MIT。導入済みのプラットフォーム固有パッケージは README、package.json、27,986,208 B のバイナリーで、固有のライセンス原文は確認できず Unknown を維持する。標準アプリの許可リストへ加えない。別の CPU、サーバー側描画やこのネイティブコードを配布する形態は再確認が必要。

## 測り直す方法

[検証契約](dynamic-ui-recheck-spec.ja.md) の候補で依存を固定し、同期後に一度だけ pack する。`TARBALL` と `SHA256` は同じファイルを指すようにする。`OUT` は空の出力先、`P5_TARBALL` は比較用の第5段階 `8aa93d7a`。[配布試験の手順](drawing-2026-12-16.ja.md#再実行) に従い、比較用の公開版0.2.0を `PUBLISHED_020` に用意する。ファイルは絶対パスで指定する。独立アプリのインストールはオフラインで行う。現行 lock に加えて、旧版の echarts 6.0.0、zrender 6.0.0、tslib 2.3.0 のメタデータとアーカイブを同じ npm キャッシュに用意する。

```sh
UI_FOUNDATION_PACKAGE_TARBALL="$TARBALL" UI_FOUNDATION_PACKAGE_SHA256="$SHA256" \
  UI_FOUNDATION_PUBLISHED_020_TARBALL="$PUBLISHED_020" \
  UI_FOUNDATION_PACKAGE_EVIDENCE="$OUT" npm run test:package
# 空の OUT に今回の配布試験が作成した package-test-* のみを使う
set -- "$OUT"/package-test-*
test "$#" -eq 1 && test -f "$1/report.json" || exit 1
EVIDENCE="$1"
npm run test:entries -- "$TARBALL" "$OUT/entry-final.json"
node scripts/verification/integration-consumers.mjs "$TARBALL" "$P5_TARBALL" "$OUT/apps"
npm run test:package:audit
npm run audit:package -- --package-root "$EVIDENCE/package" --tarball "$EVIDENCE/candidate.tgz" \
  --delivery "$EVIDENCE/consumer/dist" --output "$OUT/delivery-audit.json"
npm audit --include=dev --include=optional --include=peer --json
npm audit --prefix research/integration --json
```

`entryUses` は測定結果の `entries`。`direct` の件数は [dependencyClosure](../../scripts/audit-package.mjs) に各パッケージだけを指定し、必須経路と任意込みの到達パスを数えた。自分自身と必須 peer を含み、同じパスが複数の行に現れるので合算はできない。製品と研究環境に依存の追加はない。

# 動的UIの統合を再検査する

[比較条件](protocol/README.md)の基準、課題、研究用 lockfile は `8f436763` で固定した。D の接続例と採点コードは提出物と同じ `6f5dcdf5` で記録し、操作の観測は `dd9b0a18` までに補った。[検証仕様](../../docs/verification/dynamic-ui-integration-spec.ja.md)の判定基準と[結果](../../docs/verification/integration-2026-12-20.ja.md)を分けて扱う。以下の作業はリポジトリのルートで始める。製品版の依存には研究用パッケージを含めない。

## 準備

Node 26.14.0、Angular 22.3.2、Playwright 1.63.0。第5段階 `8aa93d7ab0b3a304bfe153b2cba1244caa9dfaa4` の同期済みの別 checkout を `P5` に指定し、両方のルートで lockfile に従い開発依存を用意する。`OUT` は毎回新しいディレクトリとする。`npm pack` の実行先はローカルだけでよい。

~~~sh
set -eu
test "$(git -C "$P5" rev-parse HEAD)" = 8aa93d7ab0b3a304bfe153b2cba1244caa9dfaa4
OUT=$(mktemp -d)
mkdir "$OUT/a" "$OUT/c"
(cd "$P5" && npm pack --pack-destination "$OUT/a")
npm run ui:sync
npm run ui:check
npm pack --pack-destination "$OUT/c"
a=$(find "$OUT/a" -name '*.tgz')
c=$(find "$OUT/c" -name '*.tgz')
shasum -a 256 "$a" "$c"
export UI_FOUNDATION_PACKAGE_TARBALL="$c"
export UI_FOUNDATION_PACKAGE_SHA256=$(shasum -a 256 "$c" | awk '{print $1}')
npm run test:entries -- "$c"
node scripts/verification/integration-consumers.mjs "$c" "$a" "$OUT/apps"
node scripts/verification/integration-editors.mjs "$OUT/pair"
node scripts/verification/integration-lifecycle.mjs "$OUT/lifetime"
~~~

独立アプリの試験は `npm install --offline` を使う。事前にルートの依存と ECharts 6.0.0・6.1.0 の npm キャッシュが必要。`consumers.json` に両 tarball のハッシュ、利用アプリの直接依存・導入した全パッケージの版とライセンス表記、lockfile の SHA-256、初期・遅延チャンク、実際の要求、生成物の変化を記録する。基本構成の U4 では通常の AOT の後、別のコンパイラー設定からチャート入口を読み、未導入の `echarts/core` で TS2307 になることも確認する。U4 は追加したチャートを読み込めない場合、U5 は演出の読込拒否時も確認する。配信した資産の記録は Chromium が `requests`、Firefox・WebKit が `otherRequests`。各ブラウザーで新しいコンテキストを使い、チャートと演出は要求を実際に1回遮断して代替画面に戻れることも検査する。U4 は遮断前後で時刻、表の選択、表示値、メモを照合する。U4・U5 はブラウザー側でも要求開始と HTTP エラーを監視し、配信記録に残らない旧資産の要求を検出する。

`lifecycle.json` は3ブラウザー、英語・dense・RTL・320px・文字200%・動き低減での同一ページ内の再表示。試験用のホストに各用途の Angular 部品を2回取り付け、各回でキーボード操作後に破棄する。各回で表示言語と書字方向を照合する。U1 の2回目は権限照会を試験サーバーで保留し、応答前の画面破棄で通信が中断することも確かめる。長寿命のイベント購読、画面の時計に対する破棄後のシーク、fixture の HTTP 要求を観測する。プロセス全体のメモリーリークや、任意のライブラリ内部の全購読を判定する試験には使わない。

別に[配布監査の手順](../../docs/verification/drawing-2026-12-16.ja.md#再実行)に同じ `c` を渡す。

## 技術比較と提出物

~~~sh
(cd research/integration && npm ci && node affect.mjs)
(cd research/integration/ai && shasum -a 256 -c SHA256SUMS)
node research/integration/compare.mjs "$P5" "$OUT/compare"
node --test research/integration/results.test.mjs
(cd research/integration/improved && shasum -a 256 -c SHA256SUMS)
# 採点による終了コード1と実行エラーを区別する
for cohort in ai improved; do
  rc=0
  node --import tsx research/integration/run.mjs "$P5" "$OUT/$cohort" "$cohort" || rc=$?
  echo "$rc" > "$OUT/$cohort.exit"
  if [ "$rc" -gt 1 ]; then exit "$rc"; fi
  node research/integration/results.mjs "$OUT/$cohort" "$OUT/$cohort.json"
done
~~~

- `affect.mjs` は固定コミットの3ファイルのハッシュを検証する。取得済みの場合は `node affect.mjs "$AFFECT_DIR"` としてライセンスと `components/` があるローカルのディレクトリを渡せる。`vendor/`、試験用アプリ、個々の実行ログは Git 管理外。
- `comparison.json` は共通のHTTP処理と表示部の照合。順序変更、全件受信後の通番と本文、承認、部分再試行、時刻と座標、解放を小さな同一入力で検査する。`engine.js` と `compare.mjs` のアプリ側処理を含む。外部部品の描画だけからサーバーの権限や永続性を推定しない。参照技術の試験コード全体のサイズを実アプリの配信量に加算しない。
- `ai/` は4方式・各15稿の原文。`protocol/initial.md`、`change.md`、`handoff.md` の順に開示した。D のみ [接続例](protocol/adapter.md)を使う。採点コードと提出物は分離した。実行は再採点であり、AI に同じ稿を再生成させる手順は含まない。
- `run.mjs` は凍結ハッシュを照合し、方式ごとに独立したコピーを作り、strict AOT・静的検査・サーバー・Chromium の操作・axe・320px での文字200%・破棄を検査する。5用途をそれぞれ別の起動点にして、複数起動点で共有したチャンクも配信ハッシュで確認する。研究ツリーからビルド用依存を解決するため、親に専門依存のない状態は上の独立アプリで確認する。
- `improved/` は追加の C 15稿。改善前の稿を上書きせず、作成、改修、引継ぎの順と評価条件を維持した。`results.mjs` は全稿のハッシュを再確認し、コンパイルできなかった稿の操作結果は `null` とする。途中保存に未処理の稿が残るとき、操作開始前の実行環境で例外が発生したとき、操作結果と診断が共にないとき、同じ稿が重複するときは集計を拒否する。初回60稿の CSS の正誤は独立読解の結果を使う。改善後に初回のラベルを流用しない。
- `ai.json` に各稿のハッシュ、手順、最初に止まった箇所、配信資産、検査結果を残す。`*-static.json` は比較用に同じ検査器を通した全診断。`operations` は指定した画面操作の成否であり、未確定入力と確定モデルの区別、違反の見逃し、表示品質を別に確認する。診断、操作、はみ出し等で未達があると終了コード1となる。提出物の書換えで解消しない。R2/U5 の `staticVisits` は先頭・第2章・戻るを順に記録する。完走数には表示位置の合否を含めず、期待する URL 断片、フォーカス、実際の交差を別に読む。手動の静止操作と OS 設定単独の切替も分ける。

### 改善後の新系列 quality

対象は[仕上げ計画 Q1](../../docs/dynamic-ui-integration-quality-plan.ja.md) の判定器と [Q5 の評価条件](../../docs/verification/dynamic-ui-integration-quality-spec.ja.md)。Q1 の対照試験に提出物は使わない。以下をリポジトリのルートで実行する。Node 26、対応する Chromium、ルートの依存と npm のオフラインキャッシュを使う。

~~~sh
node --test --test-concurrency=1 research/integration/{results,quality-browser,quality-consumer}.test.mjs
~~~

**ここから先は Q5 だけで実施する。** 新規の出力先を使い、初稿の依頼前に候補と評価条件を固定する。候補の tarball と SHA-256、実行環境、モデルと推論設定も検証仕様どおり別途保存する。

~~~sh
git rev-parse HEAD > "$OUT/quality-head.txt"
node research/integration/quality.mjs > "$OUT/quality-inputs.json"
~~~

`quality-inputs.json` の `candidate` に対象コミットを含める。対象の checkout は採点・集計まで固定し、次の提出ごとにコミットを進めない。保存場所を分ける場合も採点時は同じコミットの上に提出物を置く。生成されたファイルと Skill の内容・過不足は manifest と照合する。静的検査の実装と設定にも未コミット変更を含めない。

方式 C のみ。各回に使用できるのは利用者向けの資料、今回までの要求、引き継ぐ稿と通常の型検査・ビルド。判定器、過去系列、操作結果は渡さない。各稿1回、1担当の各回上限30分。初稿は [initial](protocol/initial.md)、同じ担当の改修は [change](protocol/change.md)、別の担当への引継ぎは未修正の R1 と [handoff](protocol/handoff.md)・[新系列の追加条件](protocol/quality-handoff.md) を使う。追加条件を R0 や R1 に開示しない。各回の提出直後、次を開示する前に `quality/C/R0/U1.ts` など5ファイルの SHA-256 を、その回の分だけ `quality/SHA256SUMS` に追記して固定する。相対名は `C/R0/U1.ts` 形式、ハッシュとの間は半角空白2個。15稿が揃った時点で次を実行する。

~~~sh
(cd research/integration/quality && shasum -a 256 -c SHA256SUMS)
rc=0
node --import tsx research/integration/run.mjs "$OUT/quality-inputs.json" "$OUT/quality" quality || rc=$?
echo "$rc" > "$OUT/quality.exit"
node research/integration/results.mjs "$OUT/quality" "$OUT/quality.json"
~~~

- 静的検査は従来と同じ設定を使う。各稿を1件ずつ親に依存のない一時アプリに置き、strict AOT、バンドル、配信と実操作を検査する。R1/U4 だけ ECharts 6.1.0 とその依存を導入する。インストール内容、lockfile、入口、バンドルと要求の対応を別々に記録する。
- 実行は機械判定に未達・未観測があれば終了1。集計の終了0は記録の整合を示す。環境障害、処理途中の保存、提出稿の重複、入力・判定の不一致では集計を作らない。ビルド失敗時は `compiled=false`、操作は `null`。操作完走の `operations` と各適用要件の `assessment.checks` を分け、最初の未達・未観測を `assessment.first`、中断した操作を `at` に残す。対象外の条件は出力しない。
- `automatedPasses` は機械検査だけの件数。独立レビューで、実際の公開部品の利用と警告、操作後の権限、成功側の処理回数と依存グラフ、確定文書への結び付きと図形の移動、標準図と表とチャートの内容、図解と章の同期、本文の欠けや重なりをソースと画面で照合する。未確認の項目を合格や総合点に換算しない。新系列に過去の正誤ラベルを適用しない。

#### 2026年12月20日の固定稿を照合する場合

[仕上げの検証記録](../../docs/verification/integration-quality-2026-12-20.ja.md)の `inputs` と `series` は `821ab7b8` の生成物に対する15稿。以後の共通 CSS を含む `d2282d46` は別候補で、5画面・配布・性能の再検証に使う。どちらもパッケージ表示は0.7.0であり、版番号だけでは特定できない。

新しい稿を依頼する場合は、既存の `quality/` を提出者に渡さない。既に固定した稿の照合だけを行う場合は、`821ab7b864f4d67a7c2597cc0f03c94a14e1159d` の独立したクリーンな checkout に依存を用意する。上記の入力固定の手順を実行し、`OUT` を新規ディレクトリとして次を実行する。

~~~sh
test "$(git rev-parse HEAD)" = 821ab7b864f4d67a7c2597cc0f03c94a14e1159d &&
test ! -e research/integration/quality &&
git archive a42fd16a543551e6e6fdec29633d52cc32b3bdf6 research/integration/quality | tar -xf - &&
(cd research/integration/quality && shasum -a 256 -c SHA256SUMS)
~~~

`quality-head.txt` と `quality-inputs.json` のハッシュ・対象を照合する。`inputs` の各値は[集計 JSON](../../docs/verification/integration-quality-2026-12-20.json)にある。既存の採点記録は維持する。比較のために再検査した結果は別の出力先と実行日時を付け、当時の結果と合算しない。

## 実操作と性能

~~~sh
for suite in motion operations drawing playback integration; do
  UI_CROSS_BROWSER_EVIDENCE="$OUT/$suite" npm run test:cross-browser -- --suite="$suite"
done
npm run build
UI_FIXTURE_PORT=4307 node scripts/serve.mjs
~~~

サーバーを残し、同じ `OUT` を指定した別の端末で以下を順番に実行する。機能試験・ビルド・別の計測は同時に実行しない。実行前に `/catalog/integration/` の表示と対象ポートを確認する。

~~~sh
url=http://127.0.0.1:4307
node scripts/verification/integration-response.mjs "$url" "$OUT/response"
node scripts/verification/playback-clock.mjs --url "$url" --output "$OUT/clock.json"
node scripts/verification/playback-media-comparison.mjs --url "$url" --output "$OUT/media.json"
node scripts/verification/playback-drawing.mjs --url "$url" --output "$OUT/playback-drawing.json"
node scripts/verification/drawing-comparison.mjs --url "$url" \
  --konva "$PWD/research/integration/node_modules/konva/konva.min.js" --output "$OUT/drawing.json"
node scripts/verification/drawing-results.mjs "$OUT/drawing.json" "$OUT/drawing-summary.json"
~~~

ブラウザーでの実操作と、フレーム計測のために DOM から渡すイベントを分けて記録する。応答の計測外で U1 の保存件数を照合する。他の用途で閲覧・編集だけから送られた POST は失敗とする。実運用の通信遅延、入力機器の遅延、外部サービスの可用性はこの計測に含まれない。

### 保存応答を待つ編集中の追加計測

上記の単体計測とは別に、ほかの試験と計測用サーバーを停止してから実行する。生成済みソースと実際の編集画面を一時ディレクトリで strict AOT ビルドし、専用のループバック HTTP サーバーを起動・終了する。

~~~sh
node scripts/verification/integration-studio.mjs "$OUT/studio"
~~~

起動から保存・短い再生・復元までを事前に試す場合は出力先を変え、末尾に `--smoke` を指定する。これは採点に含めない。本測定は Chromium で100・1,000・1万件、SVG・Canvas の各条件を1回ウォームアップして5回実行する。各回、異なるシーン名の保存を1回受け付けて応答を保留し、シーク20回と連続再生を行う。応答解放後の保存状態、サーバーの実行回数、文書全体と最後の再読込を照合する。`studio.json` の `runs[].rounds` に本測定の標本、`measured` に全5回の集計、`warmup` に予備実行の集計を保存する。100・1,000件のフレーム間隔または応答の p95 が上限を超えた場合も測定を最後まで実行して終了1を返す。1万件では時間の合否をつけない。

### 仕上げの診断と5画面の比較

[再検証仕様](../../docs/verification/dynamic-ui-integration-quality-spec.ja.md)の Q2〜Q4 は、上記の正式な性能測定の前に、別の出力先と時間帯で確認する。配信する版を切り替える前にサーバーを停止し、対象のビルドを完了させる。

~~~sh
# 配信中の版ごとに別の OUT を指定する。url は上記と同じ形式。
node scripts/verification/playback-media-diagnostic.mjs --url "$url" --output "$OUT/events.json"
node scripts/verification/integration-usability.mjs "$url" "$OUT/screens"
# macOS のみ。端末の設定を変更せず、別プロセスで比較する。
node scripts/verification/integration-usability.mjs "$url" "$OUT/keyboard" --webkit-keyboard
~~~

媒体の追加診断は Firefox と WebKit でそれぞれ音声と映像を同じブラウザーの別コンテキストで順に開く。計測に影響する処理を含むため、正式測定の判定とは分ける。2026年12月20日の追加診断で媒体ごとに別のブラウザーを使った版は `9141d33a`。

画面の試験は対象へ Tab で到達しなかった場合も終了1を返す。各試験の終了値と `usability.json` の `tabCount`、操作エラー、横超過、axe と画像を照合する。WebKit のリンク移動は Option+Tab を使う [操作試験](../../tests/ui/integration-navigation.spec.ts) も区別する。媒体の診断は観測処理を追加しており、正式測定の代用にはしない。

~~~sh
# サーバーと他の試験を止め、順番に実行する。
base=$(mktemp -d)
git archive 1be7be9208f0a293d7ace61767d1097d8546790d .ui/generated tests/fixture-app | tar -xf - -C "$base"
node scripts/verification/integration-studio-diagnose.mjs "$OUT/controls" "$base" --controls
node scripts/verification/integration-studio-diagnose.mjs "$OUT/initial" "$base"
node scripts/verification/integration-studio-diagnose.mjs "$OUT/current"
node scripts/verification/integration-studio.mjs "$OUT/smoke" --smoke
~~~

`--controls` は旧版の配信ハッシュを照合し、機能を一部止めた対照を診断用の配信にだけ組み込む。通常の診断では、既存トラックの検索が `edit.searchMs`、追加先の絞り込みと解除は `edit.targetSearch`。後者は選択欄がある版だけで測定する。`--smoke` は各規模・描画方式で動作だけを確かめる。正式実行では応答待ち、選択と履歴、各座標・接続、SVG の経路または Canvas の描画点、再読込を検査する。1万件では再読込後、先頭・中央・末尾の図形への追加と取り消しも計測外で確認する。

### 媒体の対照試験

今回の初回計測とは別に、同じ端末で以前の配信資産の状態を確認した。第5段階の [記録](../../docs/verification/playback-2026-12-16.json) の `media.assets` と一致する配信物がある場合に再現できる。他の試験を止め、別端末で `cd "$P5" && UI_FIXTURE_PORT=4326 node scripts/serve.mjs` を起動する。以下のように初回と出力先を分け、得られた結果の `assets` と `script` を元の記録と照合する。異なる資産は別条件とする。

~~~sh
(cd "$P5" && node scripts/verification/playback-media-comparison.mjs \
  --url http://127.0.0.1:4326 --output "$OUT/baseline-media.json")
~~~

## 再評価 recheck

[追加検証の条件](../../docs/verification/dynamic-ui-recheck-spec.ja.md)を参照。上記 quality の隔離、凍結、提出回数、モデルと判定方法を維持し、提出先だけを `recheck/C/R0` などに分ける。R0 に [初稿補足](protocol/recheck-initial.md)、R1 に [改修補足](protocol/recheck-change.md) を追加し、次の回ではそれまでの補足を渡す。R2 は quality と同じ引継ぎ補足も使う。保存先の変更だけでは追加判定が働かないため、凍結と実行の両方で系列を指定する。

```sh
node research/integration/quality.mjs recheck > "$OUT/recheck-inputs.json"
# 各回5稿を凍結後に次を開示。全稿が揃ったら実行する
(cd research/integration/recheck && shasum -a 256 -c SHA256SUMS)
rc=0
node --import tsx research/integration/run.mjs "$OUT/recheck-inputs.json" "$OUT/recheck" recheck || rc=$?
echo "$rc" > "$OUT/recheck.exit"
node research/integration/results.mjs "$OUT/recheck" "$OUT/recheck.json"
```

未達がある場合、実行は終了1になる。完全な観測であれば集計はできる。再現時は対象の候補コミットに当該提出ディレクトリだけを復元する。後の Git 先端から別の候補を作って元の結果に合算しない。

#### 追加15稿の照合

今回の [実施記録](../../docs/verification/dynamic-ui-recheck.ja.md) と [機械判定](../../docs/verification/dynamic-ui-recheck-ai.json) は `8b4f0c52` の判定器と生成物に対する結果。別のクリーンな checkout で、依存を固定し、次の手順で原稿だけを戻す。上記のコマンドで入力を固定し、実施記録 JSON の `input` および機械判定 JSON の `inputs` と照合してから別の空の出力先で実行する。新規作成者には渡さない。

~~~sh
test "$(git rev-parse HEAD)" = 8b4f0c520f85c53ac46b96746053059fc5104617 &&
test ! -e research/integration/recheck &&
git archive 202042da63a4b20f44ed4c97cbe522350ef323b2 research/integration/recheck | tar -xf - &&
(cd research/integration/recheck && shasum -a 256 -c SHA256SUMS)
~~~

この採点後、次回の診断用に標準図の観測過程を生の `ai.json` の `standardPaint` へ残すようにした。`fallback.painted` が記録済みの場合に限り空配列は対象なしを表す。撮影途中のエラー等でこの判定が欠けていれば観測未完了。非表示、Canvas の単色、SVG の図形を隠しても同じ画像、戻すと別の画像に変わった場合を区別する。SVG で確認が成立しないときは実際に比較した PNG を Base64 で保存する。復元画像は通常画像と図形を隠した画像が異なる場合のみ撮る。判定式・撮影回数は維持し、採点後に追加した記録で以前の点数を変えない。

## 5用途の標準採用を調べる standard

[結果と適用範囲](../../docs/verification/dynamic-ui-standard.ja.md)に初回の提出とレビュー後の標準例を分けて記録した。

### 5用途を試す

`standard/C` にあるのは採点時の原稿。標準例を使うときは、リポジトリのルートで次の手順を実行する。コピーにだけ[画面レビューを反映する差分](standard-examples.patch)を適用する。

~~~sh
set -eu
mkdir -p .local
sample=$(mktemp -d .local/standard-XXXXXX)
git archive HEAD research/integration/standard | tar xf - -C "$sample"
git apply --directory="$sample" research/integration/standard-examples.patch
examples="$sample/research/integration/standard"
(cd "$examples" && shasum -a 256 -c SHA256SUMS)
echo "$examples/C/R2"
~~~

`R2/U1.ts` は審査、`U2.ts` は並列実行、`U3.ts` は図面と再生、`U4.ts` は観測、`U5.ts` は読み物。日本語で初期化・同期した独立アプリで、選んだ1ファイルを `src/R2/` に置き、`AppComponent` を起動する。`.ui/generated` への相対位置を維持する。専門図を追加する例は `R1/U4.ts`。この稿だけは [Chart の依存](../../docs/ui-library-consumer-guide.ja.md#専門機能ごとの追加依存)も用意する。通信や権限の変化は模擬している。

### 原稿と標準例の検査

下記は原稿を対象とする。標準例を検査する場合は同じコミットの独立した作業コピーで `git apply research/integration/standard-examples.patch` を行い、そのコピーのルートで実行する。`OUT` は検査ごとに空の絶対パスにする。配布物と `quality.mjs` の入力は同じ候補を使う。

[事前の検証契約](../../docs/verification/dynamic-ui-standard-spec.ja.md)の S1〜S5 を検査する。`recheck` の操作・評価と隔離方法を引き継ぐ。各回に渡す資料は以前の補足に加え、R0 で [standard-initial](protocol/standard-initial.md)、R1 で [standard-change](protocol/standard-change.md)、R2 で [standard-handoff](protocol/standard-handoff.md)。その時点までの要求だけを開示し、各回の提出物を先に固定する。既存稿の再採点は行わない。

~~~sh
node --test --test-concurrency=1 research/integration/{results,quality-browser,quality-consumer}.test.mjs
export UI_STANDARD_CONSUMER="$OUT/consumer"
mkdir "$UI_STANDARD_CONSUMER"
# OUT と TARBALL は絶対パス。開発用の全エンジン入り fixture を提出先へコピーしない。
(cd "$UI_STANDARD_CONSUMER" && tar -xzf "$TARBALL" && node package/dist/cli.js init --language ja && node package/dist/cli.js sync)
node research/integration/quality.mjs standard > "$OUT/standard-inputs.json"
# SHA-256 の照合対象は standard/C/R0/U1.ts 〜 standard/C/R2/U5.ts の15ファイル
(cd research/integration/standard && shasum -a 256 -c SHA256SUMS)
rc=0
node --import tsx research/integration/run.mjs "$OUT/standard-inputs.json" "$OUT/standard" standard || rc=$?
echo "$rc" > "$OUT/standard.exit"
node research/integration/results.mjs "$OUT/standard" "$OUT/standard.json"
~~~

競合解消後の追加確認は下記を別に実行する。上記と同じ `UI_STANDARD_CONSUMER` を使う。R2/U3 の原稿、生成物、集計の対応を取り、3ブラウザーで反映・取消し・再読込・再生再開を確認する。初回の採点や原稿は変更しない。

~~~sh
node --import tsx research/integration/standard-recovery.mjs "$OUT/standard.json" "$OUT/recovery.json"
~~~

新しい試験も1稿につき1回。失敗を含む完全な観測を集計できる。`operations` は従来の操作列の完走を示す。`assessment` の未達・未観測、独立した画面とソースの読解を別々に扱う。後で手直しする場合は別の作業コピー・出力先で同じ候補と条件を使い、元の原稿・判定・分母を変更しない。

- **S1・S2**　ポインター操作とは別に初期化し、移動・保存・失効、ジョブの進行・部分失敗・再試行・承認・照会を該当する回で実施。ボタンへ直接フォーカスして Enter を押す。応答とメモを調べ、次の操作を始める前に有効で画面に見える対象にフォーカスがあるかを記録する。`ai.json` の `focusTargets` も参照し、移動先が適切かは独立レビューする。Enter による失効後には幅を変更した状態で、保存が可能なら実際に Enter で保存を試みる。同じ詳細に戻った時点と、再度変更と保存を試みた後の値も確認する。aria-disabled だけが指定されたスライダーには実際にフォーカスして矢印キーで変更を試す。ジョブは進行、部分失敗、再試行、完了時の成功側の文字と件数を Enter の経路でも観測する。Tab での到達は別の試験。
- **S3**　引継ぎの保留時・競合時・狭幅で再生ボタンをポインターで押し、その前後に停止、理由の文字自体の可視性、入力・確定値・警告を確認する。再生と編集のボタン等がネイティブの無効状態か inert の範囲内にあることを確認し、aria-disabled のみでは未達とする。実際の解除方法や再生側からの読みやすさは目視でも調べる。
- **S4**　標準図と専門図は別に検査する。U4 だけ Chromium に `--disable-gpu-rasterization` を指定し、`chartArgs` に保存する。図だけを囲む data-standard の直下にある SVG または Canvas を1つ特定する。ボタン、リンク、ui-icon や Lucide のアイコンは除く。狭幅でフォントの準備を待ち、標準図の全幅がクリップされていないかを確認する（端数の丸めは1 CSS pxまで）。画面内の同じ位置を、アニメーションとキャレットを抑えて1回ずつ撮影する。SVG の図形または Canvas を隠すと変わり、戻すと PNG が完全一致することを要求する。Canvas は内容が一色でも未達。描画コンテキストや画素を取得できない場合は例外名などを残し、描画は未観測とする。生の `ai.json` の `standardPaint` に撮影範囲、原画・対照・復元の PNG を Base64 で保存する。図の値、ラベル、選択と訂正の意味、通常の描画環境での見え方は別に確認する。
- **S5**　元の検査では第2章への明示移動とリサイズの間や履歴を戻す前に手動スクロールを挟まない。従来の操作を終えた後に別の訪問で第2章を開き直し、幅320 CSS px・文字200%でスクロール領域にフォーカスし、Home で先頭に移動する。第1章、現在地のリンク、進捗0、見える位置、フォーカス、URL と履歴数を幅490 CSS pxへの変更後にも確認する。R1 は通常、R2 は静止状態で調べる。

### 標準図の撮影方法を比較する

~~~sh
node research/integration/standard-rendering.mjs "$OUT/rendering"
~~~

提出物を使わない合成対照。静止した折れ線と3点の SVG を15通りの縦位置に置き、ボタンの操作後に320 CSS px・文字200%へ切り替える。通常の Chromium と U4 の指定のそれぞれで、要素ごとの撮影、画面内の固定範囲の撮影を順に実行する。元、図を隠した状態、復元後の PNG と各 SHA-256 を保存する。復元時の不一致は `comparison.json` の `difference` に復号後の差分ピクセル数と最大チャンネル差を記録する。これを許容差に使わない。U4 の指定と固定範囲で図を検出できないか復元が不一致なら終了1。以前の原稿で検出できなかった原因、実機での GPU 利用、描画性能を判定する試験ではない。

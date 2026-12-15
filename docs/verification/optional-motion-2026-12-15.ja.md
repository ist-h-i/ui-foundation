# 開閉と並べ替えのモーションを選ぶ基準

2026年12月15日（UTC）に動的 UI の第2段階をローカルで検証した。実装は `16a23624bce1ae07c9b11bb727d03c0a79286c5a`、比較元は 0.7.0 の `f822cff813ca66c3306f359bd639f92043ad4b8c`。同じバージョン表記なので、配布候補を SHA-256 `e425e405a0b6efcc6f76b73f5e79054a52fe6de996bc74a5b1191b8c1cf6ac7b` で区別した。

## 選んだ範囲

- [ADR 0009](../adr/0009-optional-motion.md) のとおり、既定の開閉と並べ替えは即時のままにする。位置の変化を追う必要のある画面で [個別入口とディレクティブ](../ui-library-consumer-guide.ja.md#開閉と並べ替えに動きを付ける) を使う。ばねは開閉、慣性は行の確定位置までの減速に限る。
- 保存要求の契機は利用者が確定した移動の通知に一本化する。離れた位置での解放、取消し、低減、破棄や再指定が、アプリの要求件数や結果を勝手に変えないようにする。効果の完了を処理の成功と見なすコードは [検査でレビュー対象にする](../static-checks.ja.md)。
- 直後に押すボタンは開閉の影響を受けない位置に置く。難しければ開閉の動きを省く。行の動きを押下時に止めても、一覧の上にある詳細の高さが変わればボタンは動く。
- 公開入口を増やしても、依存宣言、ロックファイル、設定スキーマ、プロファイル、トークンを増やす必要はなかった。外部エンジンの再検討は、速度継承など現行の範囲を超える要件があり、同じ操作を共通の契約から実行して追加価値を再現できたときに行う。

英語の移動ボタンは表示文字をアクセシブルな名前にも含めた。`Move {label} up` は `Move up ({label})` に変わり、横並びの `Previous` と `Move back` は `Move earlier` と `Move later` になった。英語名を完全一致で探す試験ではこの差を確認する。移動直後に親が `itemsChange` の処理で子を破棄すると `moved` を通知できない。順序の反映と保存の順番は[利用例](../ui-library-consumer-guide.ja.md#開閉と並べ替えに動きを付ける)に合わせる。

## 比較条件と観測

Apple M1、16 GiB、macOS arm64、Node 26.14.0、Angular / CDK 22.3.2、Playwright 1.63。Chromium 153 の試験画面で、同じ3行を同じ初期位置から始め、先頭にある行を末尾に送る操作を繰り返した。1,280 × 900、guided、LTR、180ms。ウォームアップ後に各方式5回、各回6操作。表の値は50 / 95パーセンタイルで、単位はミリ秒。小さい順に並べ、標本数と比率の積を切り上げた順位の値を採用した。30件なら15番目と29番目になる。

| 方式 | 次の描画呼び出しまで | 先頭行の動きを捉えるまで | フレーム間隔 |
|---|---:|---:|---:|
| 即時 | 16.70 / 18.90 | 16.70 / 18.90 | 16.70 / 16.70 |
| 標準 | 16.70 / 18.00 | 33.40 / 34.70 | 16.70 / 16.80 |
| 慣性 | 16.80 / 18.10 | 33.30 / 34.90 | 16.70 / 16.80 |
| Motion | 16.70 / 17.90 | 16.70 / 17.90 | 16.70 / 16.80 |

[比較スクリプト](../../scripts/verification/motion-comparison.mjs) は要素の位置をフレームごとに読み出す。2つの応答時間は、試験用クリックを開始してからの時間。最初の呼び出しで位置が変化しないことがある。先頭行が動くまでの計測には、各操作の `frames` で `Math.abs(frame.top[0] - start[0]) > 0.5` を満たす最初の `elapsed` を使った。位置の単位は CSS px。位置の読み取りと端末の負荷が含まれる。画素が表示されるまでの時間は測っていない。Motion 15.0.2 の比較では、アプリ側の移動前後の照合と移動量の計算を含め、ライブラリの読込時間を除いた。

最初の描画呼び出しでは、標準と慣性は各30操作すべてで先頭行が元の位置から0.5px以内にあった。Motion は30操作すべてで0.5pxを超えて移動していた。先頭行の移動を観測した中央値の差は約1フレーム。フレーム間隔の95パーセンタイルは動きのある3方式で16.8msだった。独自実装の `translate` と、試験用の配置計算と `transform` を組み合わせた Motion では、呼び出す経路とプロパティも違う。補間エンジン単独の速さ、画面に表示された時刻や人の体感はこの比較からは分からない。各測定の開始時点で1分の負荷平均は27.6〜30.6、論理 CPU 数は8。試験中の端末全体の CPU 使用率は5秒ごとに13標本、平均62.2%だった。

終点付近を比較するときは許容幅を併記する。例として Motion の測定3回目の最初の移動では、166.8、184.7、202.1ms時点の残距離はそれぞれ4.253601、0.009766、0px。終点の0.01px以内に入る直前の移動は約4.24px、完全に一致する直前の移動は約0.01pxとなる。1区間の値だけで、滑らかさを順位付けしない。

[ばねで閉じる試験](../../tests/ui/motion.spec.ts) では、表示領域の高さが844px、詳細が3,662.125pxのとき、100msから133msの間に後続のボタンが動く距離に注目した。画面を超える分を先に畳み、同じ時刻における計算値は64.30pxから14.82pxになった。試験では効果を5秒に延ばして一時停止し、180msでの100msと133msに相当する進捗を順に指定した。前者で測ったボタンの中央が、後者でも同じボタン内に収まることを確かめた。この位置の検査ではクリックの成否を判定していない。開始時刻や画面の高さが変わると外れる場合がある。

## 操作と配信

- [3ブラウザーの試験](../../playwright.cross-browser.config.ts) で Chromium、Firefox、WebKit の各58件を確認。途中の再指定、閉じる前のフォーカスと入力、仮移動の取消し、動き低減の変更、画面破棄、RTL と文字の拡大を含む。タップは3ブラウザー、タッチドラッグの注入は Chromium。macOS のアクセシビリティ機能からも試験用の Chromium の開閉と上下移動を操作した。タッチ端末での精度、音声読み上げ、実際の利用者が動きを追えるかは未確認。
- [独立した入口の試験](../../scripts/package-verification/entry-matrix.mjs) で19通りを strict AOT でコンパイルし、全チャンクを確認した。新しい3モジュールの寄与は `motion` のみ 12,820 バイト、ほか18通りは0バイト。4通りで Chromium から操作した。
- CLI はモーションのソース3件を生成する。開閉と一覧を従来どおり利用する、動きを指定しないアプリの一例では、新しい3モジュールの配信は0バイトでも、押下・入力・フォーカスを守る処理や文言で最小化後の JS は 6,708 バイト増えた。未使用の専門依存を増やさないことと、既存 UI の追加コストを区別する。
- [静的検査の負例](../../tests/static/motion.test.ts) で、固定時間、外部ライブラリの直接利用、完了通知による状態更新などを扱った。実行時にしか分からない計算や、検査の追跡上限を超える組合せは未確定になり得る。処理の成功と表示完了を区別できたかはアプリ側の試験でも確認する。

## 測定値の照合

[測定記録](optional-motion-2026-12-15.json)にはウォームアップも含めた。表の値を確認するには、当時のコードと開発用の依存を用意し、ルートで次のコマンドを実行する。記録の再集計には外部エンジンの実体を使わない。

```sh
node --input-type=module - <<'NODE'
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {describeMoves, schedule, verifyMove} from './scripts/verification/motion-comparison.mjs';
const bytes = readFileSync('docs/verification/optional-motion-2026-12-15.json');
assert.equal(createHash('sha256').update(bytes).digest('hex'),
  'be1561f34cdc2c98f4323eea32238df90bc5e0ae4941e5af68a821236e74c071');
const {runs, summary, complete} = JSON.parse(bytes);
assert.ok(complete);
assert.deepEqual(runs.map(({mode, round, phase}) => ({mode, round, phase})),
  schedule({external: true, smoke: false}));
for (const group of runs) {
  assert.equal(group.samples.length, 6);
  for (const move of group.samples) verifyMove(group.mode, move);
}
for (const mode of ['none', 'standard', 'inertia', 'motion']) {
  const moves = runs.filter(r => r.mode === mode && r.phase === 'measure').flatMap(r => r.samples);
  const {response, frame} = describeMoves(moves);
  assert.deepEqual({response, frame}, summary[mode]);
  const t = moves.map(m => m.frames.find(f => Math.abs(f.top[0] - m.start[0]) > 0.5).elapsed);
  t.sort((a, b) => a - b);
  console.log(mode, response.p50, response.p95, t[14], t[28], frame.p50, frame.p95);
}
NODE
```

## 新たに測定する手順

依存と Playwright のブラウザーがそろったルートで実行する。計測結果は未使用のファイルへ書き出す。

```sh
npm run typecheck
npm run test:model
npm run test:static
npm run test:cross-browser -- --suite=motion
out=$(mktemp -d)
node scripts/verification/motion-comparison.mjs --output "$out/positions.json"
npm run package:build
npm pack --ignore-scripts --pack-destination "$out"
npm run test:entries -- "$out"/*.tgz
```

通常は即時、標準、慣性の3条件を測る。4条件の比較では別の研究環境で固定した `motion/dist/motion.js`（SHA-256 `e336d2b1d398ebd0255fe3ec26eb2fceac9bae15bd3dd4b9193801e1bd2145a3`）を `--motion` に指定する。比較用のファイルは開発版にも生成物にも同梱しない。

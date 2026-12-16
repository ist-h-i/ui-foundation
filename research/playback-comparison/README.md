# 同じ時刻での再生値を比較する

[ADR 0012](../../docs/adr/0012-playback.md) の4秒の場面では、[本体の評価関数](../../templates/angular/playback-model.ts) と Anime.js 5.0.1 が、5トラックとも独立した計算式からの差を1単位以内に収めた。今回の数値再生には、本体の評価関数を使い、製品の依存を増やさない。複雑な演出の制作工数や大規模な描画性能を基準に選ぶ場合には別の比較が必要になる。

## 2026年12月16日の結果

表は各トラックの最大絶対誤差。括弧内は差が1単位を超えた時刻の数で、同じ時刻を何度指定しても1回だけ数えた。判定には丸める前の値を使った。

| 方式 | x 座標 | 件数 | 折れ線 | 緩急のある曲線 | 離散値 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 第1段階の組合せ | < 10⁻¹¹ | < 10⁻¹¹ | 対象外 | 対象外 | 対象外 |
| 本体 | < 10⁻¹¹ | < 10⁻¹¹ | < 10⁻¹¹ | < 10⁻¹¹ | 0 |
| Anime.js | < 10⁻¹¹ | < 10⁻¹¹ | < 10⁻¹¹ | < 10⁻¹¹ | 0 |
| Motion Canvas Core 3.17.2、60 fps で事前計算 | < 10⁻¹¹ | < 10⁻¹¹ | 3.325（22回） | 0.0296 | 100（10回） |
| 同、240 fps で事前計算 | < 10⁻¹¹ | < 10⁻¹¹ | 0.881 | 0.00185 | 100（6回） |

- 0〜4,000 ms の整数4,001点を昇順、降順、途中で折り返しや停止を含む19点、順序を入れ替えた全点の順に指定した。計12,022回。どの方式も、同じ時刻を再指定したときの初回との差は0だった。
- x 座標は20から420、件数は0から100まで直線的に進む。別の3トラックでは、待機を挟んだ移動と反転、開始を遅らせた3次補間、2,011 ms で0から100へ、3,513 ms で0に戻る離散値を重ねた。[実行コード](run.mjs) の `reference` はトラック定義や各実装から値を読まず、区間ごとの式で期待値を求める。
- 第1段階は当時の `externalScene()` をそのまま実行した。Anime.js が時刻と件数を、Motion Canvas が座標を受け持つ。単独比較では、Anime.js の停止中のタイムラインに5本のキーフレーム列を与え、`seek` の後に値を読んだ。
- Motion Canvas は `threads`、`all`、`chain`、`tween` で5本を並行実行し、各フレームの値を保存した。第1段階に倣って連続値は前後の標本を線形補間し、離散値は直前の標本を維持した。60 fps では1,573 ms の折れ点が150から146.675にずれ、2,011 ms では100になるべき値が0のままだった。標本数を241から961に増やしても、フレームの途中で変わる離散値は次の標本まで更新されない。この差は今回の保存・補間方法に依存する。時刻をキーごとに保存する方式は未検証。
- [測定記録](results.json) の `over` は重複を含む超過回数、`distinctOver` は重複を除いた数、`historyDelta` は同じ時刻を再指定した場合の最大差。最大誤差の時刻は最初の1件を残した。

比較したのは、Node.js で指定した絶対時刻に対する数値。方向変更は入力時刻の順序で表した。各エンジンの自動再生や逆再生、Motion Canvas のシーン巻き戻し、実時間での停止・介入、DOM の表示差や34 ms の許容条件、音声・映像の同期、長尺や多量のキー、CPU・メモリーの負荷はこの試験では判定できない。表の fps は事前計算の標本頻度で、実画面の描画速度は測っていない。

## 設計だけを参照した例

第1段階の `research/dynamic-ui/references/workflows.ja.md` に記録した次の2件は、今回インストール・実行していない。

- [Manim Community 0.22.1 の AnimationGroup](https://github.com/ManimCommunity/manim/blob/16ea443e2a5f1d79db0a721161411ce916d6e733/manim/animation/composition.py#L146-L195) は各区間の開始と終了を先に求める。重なる区間の境界を、進む場合と戻る場合の両方で調べる参考にした。
- [Remotion Skills の時間軸の設計](https://github.com/remotion-dev/skills/blob/5aa7ec5dea3e3f8dcb97345393b05a4f43648e1a/skills/remotion-interactivity/timeline-structure.md#L1-L30) と [同一フレームからの表示更新](https://github.com/remotion-dev/skills/blob/5aa7ec5dea3e3f8dcb97345393b05a4f43648e1a/skills/remotion-markup/SKILL.md#L18-L44) を参考に、各表示が共有する時刻を一つにした。

## 再実行

リポジトリ直下で開発用の依存を解決した状態から実行する。第1段階の `research/dynamic-ui` に依存が既にある場合は、`node research/playback-comparison/run.mjs <そのディレクトリ>` だけで標準出力に結果が出る。以下は第1段階のコミットを参照できる環境で、一時領域に比較用の依存を用意する手順。

```sh
scratch=$(mktemp -d)
git archive 2a3c554601c4d5839e759752ff04da3cdfeed671 \
  research/dynamic-ui/package.json research/dynamic-ui/package-lock.json \
  research/dynamic-ui/src/playback | tar -x -C "$scratch"
lab="$scratch/research/dynamic-ui"
npm ci --prefix "$lab" --ignore-scripts --no-audit --no-fund
node research/playback-comparison/run.mjs "$lab" > "$scratch/results.json"
diff -u research/playback-comparison/results.json "$scratch/results.json"
```

版、ロック、実行コードと比較対象の SHA-256 は測定記録に含めた。実行時のモジュール結合には開発用の esbuild を使い、生成したコードはメモリー内で実行した。実行コードは本体の誤差超過または同じ時刻での不一致を失敗として扱う。比較先の誤差は記録に残す。

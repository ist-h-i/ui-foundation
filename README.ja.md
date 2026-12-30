# UI Foundation

[English](README.md) · [日本語](README.ja.md)

**デザインは YAML で管理し、Angular の画面は HTML に部品を並べて作れます。**

UI Foundation は、Angular コンポーネントのソース、CSS、Tailwind テーマをアプリ内に生成します。フォームや表、ダイアログを組み合わせて、アプリのデータにつなぎます。キーボード操作やフォーカスの移動は部品に任せられます。

同じ YAML から、AI エージェントが参照する設計指針と、コードがデザインルールに沿っているかを CI で検査するスクリプトも生成できます。

[使い始める](#使い始める) · [部品を探す](docs/components.ja.md) · [6 つの画面を試す](#6-つの画面を-3-つのデザインで試す)

![風速グラフを 2 つのデザインで比較した画面と、挿絵のある島の手帖、申請の編集、衛星の軌道。](examples/gallery/overview.jpg)

## HTML で画面を組み立てる

申請内容と変更履歴を切り替えて読める画面を作ってみましょう。[導入手順](#使い始める)に沿って部品を生成したら、`src/app.html` に次のように書きます。

```html
<ui-accordion>
  <ui-accordion-item
    itemId="details"
    title="申請内容">
    {{ request.summary }}
  </ui-accordion-item>
  <ui-accordion-item
    itemId="history"
    title="変更履歴">
    {{ request.history }}
  </ui-accordion-item>
</ui-accordion>
```

一方の項目を開くと、もう一方が閉じます。上下の矢印キーで見出しの間を移動でき、開閉に合わせて部品が `aria-expanded` を更新します。両方を開いたままにしたい場合は、`ui-accordion` に `mode="multiple"` を指定します。

何を表示し、いつデータを取得・検証・保存するかはアプリ側で決めます。ほかの部品と連動させるときは、`(expandedChange)` で開いている項目の ID を配列で受け取れます。

## YAML でデザインを変える

上の HTML はそのままで、`init` が作成した `ui.config.yaml` の 1 行を変更します。

```yaml
default_profile: dense
```

`./node_modules/.bin/ui-foundation sync --dry-run` で変更内容を確認し、`./node_modules/.bin/ui-foundation sync` を実行してアプリを再ビルドします。各項目の外枠を見ると、**角丸が 24px から 12px に変わります**。同じ設定を使うほかのパネルにも変更が反映されます。`data-ui-profile` でプロファイルを指定した領域では、その指定が優先されます。

[初期設定](examples/ui.config.example.yaml)には、ゆったりした `guided` と、一覧で比較しやすい `dense` があります。独自のデザインを作るときは、色、書体、余白、寸法などの具体値を「プリミティブ」として定義し、`radius.surface` などの用途を表す「セマンティックトークン」に割り当てます。この対応をプロファイルごとに変更できます。部品と Tailwind のユーティリティは同じ値を使い、画面の構成はテンプレートで決められます。

## 6 つの画面を 3 つのデザインで試す

[PC 版の画像](examples/gallery/overview-en.jpg) · [作例の YAML](examples/ui.config.showcase.yaml) · [自分のアプリで使う手順](docs/ui-library-consumer-guide.ja.md#3つのデザインを使う)

毎時の風速の比較、観測地点の選択、観測会の参加日と人数の確認、申請の編集、衛星の軌道の再生、島の手帖の閲覧を試せます。動きを減らす設定では、スライダーで時刻を選べます。手帖には JavaScript なしで読める印刷用の静的版もあります。

**同じ画面でデザインを切り替えてみましょう。** 「衛星の軌道」を「光と余白」で開き、時刻を選んでから「表示設定」で「風の軌跡」に切り替えると、時刻欄の背景が白から濃紺に変わります。選んだ時刻と黄緑の衛星の位置はそのままです。作例アプリでは、デザインを変えても選択や下書きを保ちます。データは架空で、外部には送信しません。ページを再読み込みすると下書きは消えます。

| 用途 | 光と余白 `coast` | 風の軌跡 `flow` | 版画と活字 `print` |
| --- | --- | --- | --- |
| 背景 `color.background` | `#f3f5f9` | `#0b0e18` | `#fbf6eb` |
| 主操作 `color.action` | `#005ce9` | `#d3fa63` | `#132e36` |
| 強調文字 `color.accent-ink` | `#0a4494` | `#b5c1ff` | `#b83214` |
| 面の角丸 `radius.surface` | `24px` | `12px` | `0px` |
| 主操作の角丸 `radius.action` | `100rem` | `12px` | `3px` |
| 操作部品の基準寸法 `size.control` | `44px` | `44px` | `44px` |

### 作例を動かす方法と再利用する方法

npm パッケージには作例の YAML と画像を同梱しています。作例アプリを動かすには、[リポジトリ](https://github.com/ist-h-i/ui-foundation/tree/v0.10.1)の `v0.10.1` を取得し、ルートで次のコマンドを実行します。

```sh
npm ci
npm start
```

- **画面を試す**　[サンプル一覧](http://127.0.0.1:4183/samples.html)を開きます。ビルド後は `dist/samples/index.html` からオフラインでも使えます。共有するときは `dist/samples` フォルダ全体をコピーしてください。
- **アプリごと使う**　リポジトリのルートで `npm run samples:starter` を実行すると、編集できる Angular アプリ、ローカル版のライブラリ、図版、設定を新しいフォルダに書き出します。出力先の README に沿ってビルドします。
- **デザインを使う**　新しい Angular アプリに CLI を導入し、[3 つのデザインをまとめた YAML](examples/ui.config.showcase.yaml) を `ui.config.yaml` として保存します。作例の部品の標準文言と書式は日本語です。英語にする場合は `default_language: ja` を `default_language: en` に変更します。`init` を省いて `sync` を実行します。`default_profile: flow` に変更して再同期すると「風の軌跡」が既定になります。[レイアウト用の CSS を組み込む手順](docs/ui-library-consumer-guide.ja.md#3つのデザインを使う)も参照してください。

「衛星の軌道」を直接開くには `gallery.html?scene=orbit&profile=coast&lang=ja` を使います。URL の `profile` を省くと、衛星は `flow`、手帖は `print`、ほかの 4 画面は `coast` で開きます。画面上で表示設定を変えても YAML には保存されません。

## 使い始める

Angular アプリに[必要な依存関係](docs/ui-library-consumer-guide.ja.md#依存関係)を導入し、CLI が生成したソースをアプリ側でコンパイルします。0.10.1 の検証環境は macOS arm64、Node.js 26.15.1、Angular/CDK 22.3.2、TypeScript 6.0.3 です。CLI と生成した検査ツールは Node.js 22.22.3 以降の 22 系、24.15.0 以降の 24 系、26 系に対応します。

**すでに導入済みの場合**は、更新前の状態を保存し、`init` を省きます。[0.10.0 からの更新](docs/ui-library-consumer-guide.ja.md#npm-0100-からの更新)または [0.9.0 からの移行](docs/ui-library-consumer-guide.ja.md#npm-090-からの移行)を参照してください。

新規導入ではアプリのルートで次のコマンドを実行します。

```sh
npm install --save-dev --save-exact @hiroshi.inoue/ui-foundation@0.10.1
./node_modules/.bin/ui-foundation init --language ja
./node_modules/.bin/ui-foundation sync --dry-run
./node_modules/.bin/ui-foundation sync
```

`init` は `ui.config.yaml` と、設計指針・トークン・検査設定を分けた `ui/` 配下のファイルを作成します。これらをまとめて管理してください。ソースが `src` 以外にある場合は、`ui/checks/policy.yaml` の `source_roots` を変更して再同期します。

Tailwind を使わない場合は、`src/styles.css` で次のファイルを読み込みます。

```css
@import "../.ui/generated/tokens.css";
@import "../.ui/generated/angular/styles.css";
```

このスタイルシートを Angular のビルドに登録します。Tailwind v4 を使う場合は[テーマと検出対象の設定](docs/ui-library-consumer-guide.ja.md#cssとtailwindを読み込む)に従ってください。

`src/app.ts` では、生成した部品を読み込み、表示するデータを用意します。以下は既定の生成先を使った例です。

```ts
import { Component } from '@angular/core';
import { Accordion, AccordionItem } from '../.ui/generated/angular/containers';

@Component({
  selector: 'app-root',
  imports: [Accordion, AccordionItem],
  templateUrl: './app.html',
})
export class App {
  readonly request = {
    summary: '金曜日の会議室の利用を申請します。',
    history: '開始時刻を10時から11時に変更しました。',
  };
}
```

[開閉する部品の例](#html-で画面を組み立てる)を組み込んでアプリを起動し、「申請内容」を開いてから下矢印キー、Enter キーの順に押すと、「変更履歴」に開始時刻の変更が表示されます。

## 画面の用途に合わせて部品を選ぶ

| 用途 | 代表的な部品 |
| --- | --- |
| 入力・フォーム | テキスト入力、数値入力、選択、日付・期間入力、段階的入力、条件編集 |
| 表・一覧 | データテーブル、編集表、仮想一覧、ツリー、項目の移動 |
| ナビゲーション | メニュー、サイドナビゲーション、タブ、パンくず、コマンドパレット |
| 操作・通知 | ボタン、ダイアログ、ポップオーバー、通知、進捗表示 |
| レイアウト・表示 | ページ枠、カード、グリッド、ドロワー、アバター、統計値 |
| 日程・業務画面 | カレンダー、予定表、予定一覧、ガント、カンバン |
| ファイル・メディア | ファイル選択、画像、音声、動画、PDF、QR コード、バーコード |
| 可視化・編集 | [ReadingPlot](docs/ui-components.md#readingplot)、チャート、地図、表計算、コード・リッチテキスト編集、フロー編集 |

[コンポーネント一覧](docs/components.ja.md)で部品を探し、[部品 API](docs/ui-components.md) で入力とイベント、[公開 API 目録](docs/ui-library-api.json)で読み込み先を確認できます。部品によっては[追加の依存関係、ワーカー、配布用ファイル](docs/ui-library-consumer-guide.ja.md#専門機能ごとの追加依存)が必要です。画面遷移、HTTP 通信、保存、取り消しはアプリ側で実装します。

## AI エージェントと設計ルールを共有する

対象ユーザー、目的、制約を YAML に書いておくと、`sync` のたびに設計指針が `.agents/skills/project-ui/project-context.md` に反映されます。同じ場所に、AI エージェント向けの英語の指示書 `SKILL.md` も生成されます。例えば、アプリのルートで次のように依頼できます。

> `.agents/skills/project-ui/SKILL.md` を読み、現在のプロファイルを確認してください。生成済みのアコーディオンを使って、申請画面に変更履歴を追加してください。項目を切り替えても編集中の内容を残してください。デザインルールの検査を実行し、ブラウザで確認した内容も報告してください。

導入した CLI の `inspect overview`、`inspect profile <id> --context-only`、`inspect component Accordion` で設計指針や部品の API を調べられます。スキルを自動で読み込むかどうかは利用するツールによります。生成した UI の実行に LLM サービスは不要です。[AI と開発する手順](docs/ui-library-consumer-guide.ja.md#aiに読み込ませて開発する)

## 手元と CI でデザインルールを検査する

```sh
./node_modules/.bin/ui-foundation check --require-source-checks
```

CLI は YAML と生成物・スキルの一致を確認し、指定したソースで色の直接指定や未定義のトークンなどを検出します。`--require-source-checks` を付けると、ソース検査が未設定の場合もエラーになります。検査方針とソースだけを調べるときは `node .ui/generated/check-ui.cjs --config ui.config.yaml` を使えます。生成物全体の一致は CLI で確認してください。

CI でもアプリの開発用依存関係をインストールします。どちらの検査も、アプリまたは上位ワークスペースの `@angular/compiler` 22 系と `typescript` 6.0 系（または 21 系と 5.9 系）を読み込みます。実行時に決まる値などの警告は個別に確認してください。表示、キーボード操作、アクセシビリティ、エラーからの復旧はアプリを動かして確認します。[静的検査の対象と限界](docs/static-checks.ja.md)

## 運用と配布

- **言語を選ぶ**　`init` の既定値は `default_language: en` です。`init --language ja` で部品の標準文言と書式が日本語になります。この項目のない既存設定も日本語を維持します。実行中に言語を切り替えるには、アプリの言語を表すシグナルを `provideUiLocale` に渡します。部品の文言は安定した ID と名前付き引数で上書きでき、業務ラベル・本文・API エラーはアプリが翻訳します。[翻訳の組み込み](docs/ui-library-consumer-guide.ja.md#locale文言rtl-の責任) · [beta.4 からの移行](docs/ui-message-migration.ja.md)
- **設定を更新する**　アプリのコードは生成先の外に置きます。YAML を変更したら、`sync --dry-run` で差分を確認し、`sync`、`check` の順に実行します。既存の単一ファイルも使えます。分割する場合は Git に現状を保存し、0.10.1 で同期・検査してから `migrate --split --dry-run` で一方向の移行を確認します。[分割と復元](docs/ui-library-consumer-guide.ja.md#設定の分割と復元)
- **生成物を Git で管理する**　生成物とスキルの改行を保持するため、初回の `git add` の前にアプリのルートの `.gitattributes` へ次の指定を追加します。全体に適用するルールより後に書き、生成先を変更した場合は先頭のパスも合わせます。

```gitattributes
.ui/generated/** -text
.agents/skills/project-ui/** -text
```

`git check-attr text -- .ui/generated/CHECKER-NOTICE.txt .agents/skills/project-ui/ownership.json` で、両方が `unset` になることを確認します。すでに Git が改行を変換している場合は、まず復旧点を保存し、同期前に[元のバイト列を復元](docs/ui-library-consumer-guide.ja.md#gitで管理する生成物の改行を保持する)してください。元の内容を manifest と照合できない場合は、上書きせずに作業を止めます。記録されたハッシュは変更しません。

[CLI コマンド一覧](docs/commands.ja.md) · [デザイントークンとプロファイル](docs/design.md) · [リリースノート](docs/npm-beta-release-notes.ja.md) · [対応環境と復旧手順](docs/npm-beta-readiness.ja.md)

## ライセンス

自作の CLI、テンプレート、スキル、生成コードは [MIT License](LICENSE)（Copyright © 2026 Hiroshi Inoue）で提供します。生成先とスキルの `UI-FOUNDATION-LICENSE.txt` を保持し、配布するアプリに `ui-foundation/LICENSE.txt` として含めてください。第三者通知と対応ソースは[配布資産のガイド](docs/ui-library-consumer-guide.ja.md#css-と配布資産)に従って保持します。アプリのコードと第三者資産にはそれぞれのライセンスが適用されます。

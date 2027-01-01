---
context_status: initialized
last_updated: 2027-01-01
evidence_owner: Codex
source_scope: "AGENTS.md, .ask/README.md, .ask/models/profile.json, .ask/models/records.json"
---

# ui-foundation の実装

Verified — YAML の二段階トークンから Angular 部品、CSS、Tailwind テーマとプロジェクト用ガイドを生成する。設定の正本は examples/ui.config.repository.yaml。

## 変更の入口

[開発 Wiki](../../.ask/README.md) で対象の操作、設計上の制約、生成元と検査例を確認する。変更時は正本と実装を照合し、影響する [モデル](../../.ask/models/records.json)、[実装と検査の対応](../../.ask/models/profile.json)、Wiki の該当箇所を更新する。意味や適用範囲が変わったら版を上げる。

## 検証

Verified — npm run ui:sync の後に npm run ui:check。tests/config と tests/generation で契約を、tests/ui と tests/fixture-app で操作を確認する。Windows は .github/workflows/windows-checker.yml。

Unknown — 今回の変更に対する合否は、対象の版で実行した記録から確認する。コマンド、担当範囲、生成手順が変わったらこの文書を更新する。

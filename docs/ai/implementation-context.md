---
context_status: initialized
last_updated: 2027-01-01
evidence_owner: Codex
source_scope: "AGENTS.md, 5872fb9276cf, .ask/models/profile.json, .ask/models/records.json"
---

# ui-foundation の実装

Verified — YAML の二段階トークンから Angular 部品、CSS、Tailwind テーマとプロジェクト用ガイドを生成する。設定の正本は examples/ui.config.repository.yaml。

## 変更の入口

次の対応は初期分析時に確認した範囲。対象の正本を先に読み、変更があれば実装と検査を照合し、モデルの版と対応先を更新する。

|機能|根拠|実装|確認するテスト|
|---|---|---|---|
|プロファイルの設定|docs/design.md|src/config.ts|tests/config/config.test.ts|
|テーマの生成|docs/implementation-plan.md|src/tokens.ts|tests/config/config.test.ts|
|生成物の同期|docs/implementation-plan.md|src/sync.ts|tests/generation/sync.test.ts|
|操作中の状態|tests/ui/actions-state.spec.ts|templates/angular/action-control.ts|tests/ui/actions-state.spec.ts|
|コピー結果|tests/ui/actions-state.spec.ts|templates/angular/actions.ts|tests/ui/actions-state.spec.ts|
|画面の固定領域|tests/ui/layout-catalog.spec.ts|templates/angular/page-frame.ts|tests/ui/layout-catalog.spec.ts|

## 検証

Verified — npm run ui:sync の後に npm run ui:check。tests/config と tests/generation で契約を、tests/ui と tests/fixture-app で操作を確認する。Windows は .github/workflows/windows-checker.yml。

Unknown — 今回の変更に対する合否は、対象の版で実行した記録から確認する。コマンド、担当範囲、生成手順が変わったらこの文書を更新する。

---
context_status: initialized
last_updated: 2027-01-02
evidence_owner: Codex
source_scope: "AGENTS.md, .ask/README.md, .ask/models/profile.json, .ask/models/records.json"
---

# ui-foundation のレビュー

Verified — 生成先を直接編集しない。未保存の入力、狭幅での操作結果、キーボード操作を実画面で確認する。静的検査だけでは表示や復旧操作を確認できない。

[開発 Wiki](../../.ask/README.md)、[実装手順](implementation-context.md) とルートの [AGENTS.md](../../AGENTS.md) を確認し、影響を受ける操作と失敗時の挙動を差分から追う。対象の版、再現条件、影響と検査結果を示す。前提が変わればこの観点も見直す。

## 課題と証拠

[論点ベース](../../.ask/README.md#論点ベース) で、事実調査、人の判断、仕様への反映を区別する。[未完了の GitHub Issue](../../.ask/README.md#未完了の-github-issue) から報告時の条件をたどり、最新の状態や再開履歴は [GitHub](https://github.com/ist-h-i/ui-foundation/issues) で確認する。

Unknown — テストの存在だけでは実行結果、実利用者への効果、リスク受容を確認できない。

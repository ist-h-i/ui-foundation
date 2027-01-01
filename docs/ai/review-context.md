---
context_status: initialized
last_updated: 2027-01-01
evidence_owner: Codex
source_scope: "AGENTS.md, 5872fb9276cf, .ask/models/profile.json, .ask/models/records.json"
---

# ui-foundation のレビュー

Verified — 生成先を直接編集しない。未保存の入力、狭幅での操作結果、キーボード操作を実画面で確認する。静的検査だけでは表示や復旧操作を確認できない。

[実装と検査の対応](implementation-context.md)とルートの AGENTS.md を確認し、影響を受ける操作と失敗時の挙動を差分から追う。対象の版、再現条件、影響と検査結果を示す。前提が変わればこの観点も見直す。

## 課題と証拠

GitHub の既存Issueを優先する。初期時点の番号と状態は取得した端末の .ask/cache/issues/initial.json で参照できる。最新状態や再開履歴は GitHub で確認する。内部の論点は関連する操作で再開し、人間の回答と反映を区別する。

Unknown — テストの存在だけでは実行結果、実利用者への効果、リスク受容を確認できない。

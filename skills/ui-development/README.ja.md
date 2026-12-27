# プロジェクト用UI開発Skill

[English](README.md)

`sync`は`SKILL.md`と`references/`を利用アプリの`.agents/skills/project-ui/`へコピーし、正本YAMLから`project-context.md`を生成します。利用者文書は`references/docs/`に収録されます。

UI Foundation の開発元では、生成した Skill から正本の `docs/` を直接参照します。利用先では、リリースノートはインストール済みの npm パッケージで参照してください。

画面設計では Skill に従って `inspect overview` と `inspect profile <id> --context-only` を使います。同期済みの `project-context.md` からも、トークン値を含まない設計指針を確認できます。部品やトークンは必要なものだけを調べます。配置だけでAIツールの自動選択や読み込みが成立したとは扱いません。設定やパッケージ版を更新したら、dry-runで差分を確認して再同期します。

画面構成や部品選定を行う場合は、Skillから必要時に英語の画面設計ガイドを参照します。局所的な実装修正では該当する既存の実装契約と検証規範を使います。

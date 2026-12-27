# Project UI configuration

Screen design goals and guidance. Edit the source YAML to change configuration. Use inspect token or inspect primitive for specific values. The CLI does not infer visual values from context prose. App-authored context and labels below are preserved in their original language.

```json
{
  "config_path": "examples/ui.config.repository.yaml",
  "context": {
    "constraints": [
      "未取得の情報を確認済みの情報として表示しない",
      "部分障害でも入力内容を保持する"
    ],
    "goals": [
      "必要な情報を確認して、提出・承認・差し戻しを判断する"
    ],
    "product": "申請管理"
  },
  "default_language": "ja",
  "default_profile": "guided",
  "output": ".ui/generated",
  "profiles": {
    "dense": {
      "context": {
        "audience": [
          "手順を把握し、複数件を比較して処理する人"
        ],
        "constraints": [
          "操作の対象と結果を省略しない",
          "入力方法と44px以上の主操作領域を維持する"
        ],
        "goals": [
          "必要な比較情報を保ち、対象の申請を効率よく処理する"
        ],
        "usage": "業務中に一覧の比較と入力を繰り返す"
      },
      "guidance": "一覧では比較する項目を揃え、繰り返し使う操作を対象の近くに置く。詳細説明を折りたたむかどうかは、説明の必要性に応じて判断する。情報を詰め込むために、欠損情報や復旧方法を隠さない。",
      "label": "一覧と入力を繰り返し使う"
    },
    "guided": {
      "context": {
        "audience": [
          "利用頻度が低く、申請手順を確認したい人"
        ],
        "constraints": [
          "説明を増やして主操作を埋もれさせない"
        ],
        "goals": [
          "必須項目と提出前の確認内容を理解する"
        ],
        "usage": "必要な説明を確認しながら一件ずつ申請する"
      },
      "guidance": "目的、必須項目、操作結果を順に示す。初めて使う人に必要な補助説明を入力欄の近くに置く。入力を段階に分けるかどうかは、業務の手順に合わせて判断する。比較に必要な重要な情報は残す。",
      "label": "手順を確認しながら使う"
    }
  }
}
```

# Project UI configuration

Resolved YAML settings for screen design. Edit the source YAML to change configuration. The CLI does not infer visual values from context prose. App-authored context and labels below are preserved in their original language.

```json
{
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
      "label": "一覧と入力を繰り返し使う",
      "semantic": {
        "border.control": {
          "reference": "border-thin",
          "type": "length",
          "value": "1px"
        },
        "border.focus": {
          "reference": "focus-width",
          "type": "length",
          "value": "3px"
        },
        "border.focus-offset": {
          "reference": "focus-offset",
          "type": "length",
          "value": "3px"
        },
        "color.action": {
          "reference": "green",
          "type": "color",
          "value": "#175c3a"
        },
        "color.action-hover": {
          "reference": "green-hover",
          "type": "color",
          "value": "#0f462c"
        },
        "color.backdrop": {
          "reference": "backdrop",
          "type": "color",
          "value": "#172033"
        },
        "color.background": {
          "reference": "canvas",
          "type": "color",
          "value": "#f5f7fa"
        },
        "color.border": {
          "reference": "outline",
          "type": "color",
          "value": "#778496"
        },
        "color.card-surface": {
          "reference": "white",
          "type": "color",
          "value": "#ffffff"
        },
        "color.danger": {
          "reference": "red",
          "type": "color",
          "value": "#a32121"
        },
        "color.danger-hover": {
          "reference": "red-hover",
          "type": "color",
          "value": "#801919"
        },
        "color.disabled-surface": {
          "reference": "disabled-wash",
          "type": "color",
          "value": "#e7ebf0"
        },
        "color.error-surface": {
          "reference": "error-wash",
          "type": "color",
          "value": "#fff0ef"
        },
        "color.field-surface": {
          "reference": "white",
          "type": "color",
          "value": "#ffffff"
        },
        "color.focus": {
          "reference": "green",
          "type": "color",
          "value": "#175c3a"
        },
        "color.indicator-surface": {
          "reference": "canvas",
          "type": "color",
          "value": "#f5f7fa"
        },
        "color.link": {
          "reference": "green",
          "type": "color",
          "value": "#175c3a"
        },
        "color.muted": {
          "reference": "muted",
          "type": "color",
          "value": "#526075"
        },
        "color.on-action": {
          "reference": "white",
          "type": "color",
          "value": "#ffffff"
        },
        "color.on-danger": {
          "reference": "white",
          "type": "color",
          "value": "#ffffff"
        },
        "color.popup-surface": {
          "reference": "white",
          "type": "color",
          "value": "#ffffff"
        },
        "color.secondary-action-surface": {
          "reference": "white",
          "type": "color",
          "value": "#ffffff"
        },
        "color.shadow": {
          "reference": "outline",
          "type": "color",
          "value": "#778496"
        },
        "color.success": {
          "reference": "green",
          "type": "color",
          "value": "#175c3a"
        },
        "color.success-surface": {
          "reference": "success-wash",
          "type": "color",
          "value": "#eaf6ef"
        },
        "color.surface": {
          "reference": "white",
          "type": "color",
          "value": "#ffffff"
        },
        "color.tab-selected": {
          "reference": "green",
          "type": "color",
          "value": "#175c3a"
        },
        "color.text": {
          "reference": "ink",
          "type": "color",
          "value": "#1c293d"
        },
        "color.warning": {
          "reference": "warning-ink",
          "type": "color",
          "value": "#694700"
        },
        "color.warning-surface": {
          "reference": "warning-wash",
          "type": "color",
          "value": "#fff4d6"
        },
        "font.body": {
          "reference": "system-font",
          "type": "fontFamily",
          "value": "system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
        },
        "font.code": {
          "reference": "code-font",
          "type": "fontFamily",
          "value": "ui-monospace, \"SFMono-Regular\", Consolas, monospace"
        },
        "leading.body": {
          "reference": "leading-body",
          "type": "number",
          "value": 1.6
        },
        "leading.control": {
          "reference": "leading-control",
          "type": "number",
          "value": 1.5
        },
        "leading.heading": {
          "reference": "leading-heading",
          "type": "number",
          "value": 1.35
        },
        "motion.duration": {
          "reference": "duration",
          "type": "duration",
          "value": "180ms"
        },
        "motion.easing": {
          "reference": "easing",
          "type": "easing",
          "value": "ease-out"
        },
        "opacity.map-region": {
          "reference": "map-region-opacity",
          "type": "number",
          "value": 0.25
        },
        "opacity.watermark": {
          "reference": "watermark-opacity",
          "type": "number",
          "value": 0.12
        },
        "radius.control": {
          "reference": "round-dense",
          "type": "length",
          "value": "4px"
        },
        "radius.surface": {
          "reference": "surface-dense",
          "type": "length",
          "value": "6px"
        },
        "size.avatar": {
          "reference": "avatar-dense",
          "type": "length",
          "value": "48px"
        },
        "size.collection-item": {
          "reference": "collection-item-dense",
          "type": "length",
          "value": "4rem"
        },
        "size.collection-viewport": {
          "reference": "collection-viewport-dense",
          "type": "length",
          "value": "16rem"
        },
        "size.content": {
          "reference": "content",
          "type": "length",
          "value": "1120px"
        },
        "size.control": {
          "reference": "control-minimum",
          "type": "length",
          "value": "44px"
        },
        "size.dialog": {
          "reference": "dialog",
          "type": "length",
          "value": "640px"
        },
        "size.dialog-min": {
          "reference": "dialog-min",
          "type": "length",
          "value": "280px"
        },
        "size.drawer-block": {
          "reference": "drawer-block-dense",
          "type": "length",
          "value": "400px"
        },
        "size.drawer-inline": {
          "reference": "drawer-inline-dense",
          "type": "length",
          "value": "320px"
        },
        "size.elevation-blur": {
          "reference": "elevation-blur",
          "type": "length",
          "value": "12px"
        },
        "size.form-label": {
          "reference": "form-label-dense",
          "type": "length",
          "value": "9rem"
        },
        "size.grid-item": {
          "reference": "grid-item",
          "type": "length",
          "value": "256px"
        },
        "size.icon": {
          "reference": "icon",
          "type": "length",
          "value": "20px"
        },
        "size.input-max-height": {
          "reference": "input-max-height",
          "type": "length",
          "value": "320px"
        },
        "size.knob": {
          "reference": "knob-dense",
          "type": "length",
          "value": "128px"
        },
        "size.media-viewport": {
          "reference": "table-viewport",
          "type": "length",
          "value": "480px"
        },
        "size.mega-menu": {
          "reference": "mega-menu-dense",
          "type": "length",
          "value": "768px"
        },
        "size.navigation-column": {
          "reference": "navigation-column-dense",
          "type": "length",
          "value": "160px"
        },
        "size.navigation-rail": {
          "reference": "navigation-rail-dense",
          "type": "length",
          "value": "64px"
        },
        "size.overlay-min": {
          "reference": "overlay-min",
          "type": "length",
          "value": "192px"
        },
        "size.sidebar": {
          "reference": "sidebar",
          "type": "length",
          "value": "256px"
        },
        "size.table-column-min": {
          "reference": "table-column-min",
          "type": "length",
          "value": "128px"
        },
        "size.table-viewport": {
          "reference": "table-viewport",
          "type": "length",
          "value": "480px"
        },
        "size.visualization-viewport": {
          "reference": "table-viewport",
          "type": "length",
          "value": "480px"
        },
        "space.control-gap": {
          "reference": "space-8",
          "type": "length",
          "value": "8px"
        },
        "space.control-x": {
          "reference": "space-16",
          "type": "length",
          "value": "16px"
        },
        "space.control-y": {
          "reference": "space-8",
          "type": "length",
          "value": "8px"
        },
        "space.field": {
          "reference": "space-16",
          "type": "length",
          "value": "16px"
        },
        "space.page": {
          "reference": "space-16",
          "type": "length",
          "value": "16px"
        },
        "space.section": {
          "reference": "space-24",
          "type": "length",
          "value": "24px"
        },
        "space.table-x": {
          "reference": "space-12",
          "type": "length",
          "value": "12px"
        },
        "space.table-y": {
          "reference": "space-8",
          "type": "length",
          "value": "8px"
        },
        "text.avatar": {
          "reference": "avatar-dense",
          "type": "length",
          "value": "48px"
        },
        "text.body": {
          "reference": "text-dense",
          "type": "length",
          "value": "1rem"
        },
        "text.heading": {
          "reference": "heading-dense",
          "type": "length",
          "value": "1.5rem"
        },
        "text.page-title": {
          "reference": "heading-dense",
          "type": "length",
          "value": "1.5rem"
        },
        "text.section-title": {
          "reference": "section-title-dense",
          "type": "length",
          "value": "1.25rem"
        },
        "text.small": {
          "reference": "small-dense",
          "type": "length",
          "value": "0.875rem"
        },
        "text.subheading": {
          "reference": "subheading-dense",
          "type": "length",
          "value": "1.125rem"
        },
        "weight.body": {
          "reference": "regular",
          "type": "number",
          "value": 400
        },
        "weight.control": {
          "reference": "semibold",
          "type": "number",
          "value": 600
        },
        "weight.heading": {
          "reference": "bold",
          "type": "number",
          "value": 700
        }
      }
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
      "label": "手順を確認しながら使う",
      "semantic": {
        "border.control": {
          "reference": "border-thin",
          "type": "length",
          "value": "1px"
        },
        "border.focus": {
          "reference": "focus-width",
          "type": "length",
          "value": "3px"
        },
        "border.focus-offset": {
          "reference": "focus-offset",
          "type": "length",
          "value": "3px"
        },
        "color.action": {
          "reference": "blue",
          "type": "color",
          "value": "#1856a6"
        },
        "color.action-hover": {
          "reference": "blue-hover",
          "type": "color",
          "value": "#10427f"
        },
        "color.backdrop": {
          "reference": "backdrop",
          "type": "color",
          "value": "#172033"
        },
        "color.background": {
          "reference": "canvas",
          "type": "color",
          "value": "#f5f7fa"
        },
        "color.border": {
          "reference": "outline",
          "type": "color",
          "value": "#778496"
        },
        "color.card-surface": {
          "reference": "white",
          "type": "color",
          "value": "#ffffff"
        },
        "color.danger": {
          "reference": "red",
          "type": "color",
          "value": "#a32121"
        },
        "color.danger-hover": {
          "reference": "red-hover",
          "type": "color",
          "value": "#801919"
        },
        "color.disabled-surface": {
          "reference": "disabled-wash",
          "type": "color",
          "value": "#e7ebf0"
        },
        "color.error-surface": {
          "reference": "error-wash",
          "type": "color",
          "value": "#fff0ef"
        },
        "color.field-surface": {
          "reference": "white",
          "type": "color",
          "value": "#ffffff"
        },
        "color.focus": {
          "reference": "blue",
          "type": "color",
          "value": "#1856a6"
        },
        "color.indicator-surface": {
          "reference": "canvas",
          "type": "color",
          "value": "#f5f7fa"
        },
        "color.link": {
          "reference": "blue",
          "type": "color",
          "value": "#1856a6"
        },
        "color.muted": {
          "reference": "muted",
          "type": "color",
          "value": "#526075"
        },
        "color.on-action": {
          "reference": "white",
          "type": "color",
          "value": "#ffffff"
        },
        "color.on-danger": {
          "reference": "white",
          "type": "color",
          "value": "#ffffff"
        },
        "color.popup-surface": {
          "reference": "white",
          "type": "color",
          "value": "#ffffff"
        },
        "color.secondary-action-surface": {
          "reference": "white",
          "type": "color",
          "value": "#ffffff"
        },
        "color.shadow": {
          "reference": "outline",
          "type": "color",
          "value": "#778496"
        },
        "color.success": {
          "reference": "green",
          "type": "color",
          "value": "#175c3a"
        },
        "color.success-surface": {
          "reference": "success-wash",
          "type": "color",
          "value": "#eaf6ef"
        },
        "color.surface": {
          "reference": "white",
          "type": "color",
          "value": "#ffffff"
        },
        "color.tab-selected": {
          "reference": "blue",
          "type": "color",
          "value": "#1856a6"
        },
        "color.text": {
          "reference": "ink",
          "type": "color",
          "value": "#1c293d"
        },
        "color.warning": {
          "reference": "warning-ink",
          "type": "color",
          "value": "#694700"
        },
        "color.warning-surface": {
          "reference": "warning-wash",
          "type": "color",
          "value": "#fff4d6"
        },
        "font.body": {
          "reference": "system-font",
          "type": "fontFamily",
          "value": "system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
        },
        "font.code": {
          "reference": "code-font",
          "type": "fontFamily",
          "value": "ui-monospace, \"SFMono-Regular\", Consolas, monospace"
        },
        "leading.body": {
          "reference": "leading-body",
          "type": "number",
          "value": 1.6
        },
        "leading.control": {
          "reference": "leading-control",
          "type": "number",
          "value": 1.5
        },
        "leading.heading": {
          "reference": "leading-heading",
          "type": "number",
          "value": 1.35
        },
        "motion.duration": {
          "reference": "duration",
          "type": "duration",
          "value": "180ms"
        },
        "motion.easing": {
          "reference": "easing",
          "type": "easing",
          "value": "ease-out"
        },
        "opacity.map-region": {
          "reference": "map-region-opacity",
          "type": "number",
          "value": 0.25
        },
        "opacity.watermark": {
          "reference": "watermark-opacity",
          "type": "number",
          "value": 0.12
        },
        "radius.control": {
          "reference": "round-guided",
          "type": "length",
          "value": "12px"
        },
        "radius.surface": {
          "reference": "surface-guided",
          "type": "length",
          "value": "16px"
        },
        "size.avatar": {
          "reference": "avatar-guided",
          "type": "length",
          "value": "64px"
        },
        "size.collection-item": {
          "reference": "collection-item-guided",
          "type": "length",
          "value": "5rem"
        },
        "size.collection-viewport": {
          "reference": "collection-viewport-guided",
          "type": "length",
          "value": "20rem"
        },
        "size.content": {
          "reference": "content",
          "type": "length",
          "value": "1120px"
        },
        "size.control": {
          "reference": "control-minimum",
          "type": "length",
          "value": "44px"
        },
        "size.dialog": {
          "reference": "dialog",
          "type": "length",
          "value": "640px"
        },
        "size.dialog-min": {
          "reference": "dialog-min",
          "type": "length",
          "value": "280px"
        },
        "size.drawer-block": {
          "reference": "drawer-block-guided",
          "type": "length",
          "value": "480px"
        },
        "size.drawer-inline": {
          "reference": "drawer-inline-guided",
          "type": "length",
          "value": "384px"
        },
        "size.elevation-blur": {
          "reference": "elevation-blur",
          "type": "length",
          "value": "12px"
        },
        "size.form-label": {
          "reference": "form-label-guided",
          "type": "length",
          "value": "12rem"
        },
        "size.grid-item": {
          "reference": "grid-item",
          "type": "length",
          "value": "256px"
        },
        "size.icon": {
          "reference": "icon",
          "type": "length",
          "value": "20px"
        },
        "size.input-max-height": {
          "reference": "input-max-height",
          "type": "length",
          "value": "320px"
        },
        "size.knob": {
          "reference": "knob-guided",
          "type": "length",
          "value": "160px"
        },
        "size.media-viewport": {
          "reference": "table-viewport",
          "type": "length",
          "value": "480px"
        },
        "size.mega-menu": {
          "reference": "mega-menu-guided",
          "type": "length",
          "value": "960px"
        },
        "size.navigation-column": {
          "reference": "navigation-column-guided",
          "type": "length",
          "value": "192px"
        },
        "size.navigation-rail": {
          "reference": "navigation-rail-guided",
          "type": "length",
          "value": "72px"
        },
        "size.overlay-min": {
          "reference": "overlay-min",
          "type": "length",
          "value": "192px"
        },
        "size.sidebar": {
          "reference": "sidebar",
          "type": "length",
          "value": "256px"
        },
        "size.table-column-min": {
          "reference": "table-column-min",
          "type": "length",
          "value": "128px"
        },
        "size.table-viewport": {
          "reference": "table-viewport",
          "type": "length",
          "value": "480px"
        },
        "size.visualization-viewport": {
          "reference": "table-viewport",
          "type": "length",
          "value": "480px"
        },
        "space.control-gap": {
          "reference": "space-12",
          "type": "length",
          "value": "12px"
        },
        "space.control-x": {
          "reference": "space-24",
          "type": "length",
          "value": "24px"
        },
        "space.control-y": {
          "reference": "space-12",
          "type": "length",
          "value": "12px"
        },
        "space.field": {
          "reference": "space-24",
          "type": "length",
          "value": "24px"
        },
        "space.page": {
          "reference": "space-32",
          "type": "length",
          "value": "32px"
        },
        "space.section": {
          "reference": "space-32",
          "type": "length",
          "value": "32px"
        },
        "space.table-x": {
          "reference": "space-16",
          "type": "length",
          "value": "16px"
        },
        "space.table-y": {
          "reference": "space-12",
          "type": "length",
          "value": "12px"
        },
        "text.avatar": {
          "reference": "avatar-guided",
          "type": "length",
          "value": "64px"
        },
        "text.body": {
          "reference": "text-guided",
          "type": "length",
          "value": "1.125rem"
        },
        "text.heading": {
          "reference": "heading-guided",
          "type": "length",
          "value": "1.75rem"
        },
        "text.page-title": {
          "reference": "heading-guided",
          "type": "length",
          "value": "1.75rem"
        },
        "text.section-title": {
          "reference": "section-title-guided",
          "type": "length",
          "value": "1.5rem"
        },
        "text.small": {
          "reference": "small-guided",
          "type": "length",
          "value": "1rem"
        },
        "text.subheading": {
          "reference": "subheading-guided",
          "type": "length",
          "value": "1.25rem"
        },
        "weight.body": {
          "reference": "regular",
          "type": "number",
          "value": 400
        },
        "weight.control": {
          "reference": "semibold",
          "type": "number",
          "value": 600
        },
        "weight.heading": {
          "reference": "bold",
          "type": "number",
          "value": 700
        }
      }
    }
  }
}
```

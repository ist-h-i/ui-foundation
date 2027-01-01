# Codex Exec Command Templates

Use these examples from an adopting repository after projecting `AGENTS.md`, the selected skills, and the selected prompt templates.

Use `--task-file task.txt` for the UTF-8 request, including scope and exclusions. Input is inserted once as text. Do not include secrets. Investigation is read-only. For authorized edits, carry the evidence into a separate implementation or verification run.

## Implementation

```bash
node scripts/codex-exec-runner.mjs --prompt skill-implement.md --mode implementation --sandbox workspace-write --task-file task.txt --output codex-implementation.md
```

## Investigation

```bash
node scripts/codex-exec-runner.mjs --prompt skill-investigate.md --mode investigation --sandbox read-only --task-file task.txt
```

## Review

```bash
node scripts/codex-exec-runner.mjs --prompt skill-review.md --mode review --sandbox read-only --diff-base origin/main...HEAD --output codex-review.md
```

Use `--gates-observed` only after checking the target and finding no mapped signals. Repeat `--observed-signal <id>` for known signals. Never combine `--gates-observed` with `--observed-signal`. Use `--observed-signal code_health_review_requested` for an explicit code-health audit, including one with no findings. With neither option, the review must supply supported observations or classification remains open. Add `--final-decision` only for a requested merge judgment. Treat this as diff-only review unless the runner output also provides the checked-out PR head, relevant docs, test results, and context required by the review gates.

## Verification

```bash
node scripts/codex-exec-runner.mjs --prompt skill-verify.md --mode verification --sandbox workspace-write
```

## Handoff

```bash
node scripts/codex-exec-runner.mjs --prompt skill-handoff.md --mode handoff --sandbox read-only
```

## Safety Notes

- Use `read-only` for review or handoff when edits are not required.
- Use `workspace-write` only when implementation or verification needs local edits.
- Do not use `danger-full-access` unless the environment is isolated and the task explicitly requires it.
- Do not pass secrets as broad job-level environment variables.
- Do not chain this template to publish, deploy, release, send notifications, or mutate production state without `risk-gate` and explicit approval.

---
name: commit-message
description: Use when the user asks to write a commit message or commit staged changes. Writes Conventional Commits style messages based on the actual staged diff.
---

# Commit Message

## Steps

1. Run `git diff --staged` (and `git status` if nothing is staged) to see what is
   actually changing. Never write a message from memory of the conversation alone.
2. Check `git log --oneline -10` to match the repo's existing style. If the repo
   doesn't use Conventional Commits, follow what it does use.
3. Write the message:

```
<type>(<optional scope>): <summary in imperative mood, ≤ 72 chars>

<optional body: why the change was made, not what — the diff shows what>
```

## Types

| Type       | Use for                                   |
|------------|-------------------------------------------|
| `feat`     | New user-facing functionality             |
| `fix`      | Bug fix                                   |
| `refactor` | Code change with no behavior change       |
| `docs`     | Documentation only                        |
| `test`     | Adding or fixing tests                    |
| `chore`    | Build, tooling, dependencies              |

## Rules

- Imperative mood: "add", not "added" or "adds".
- No trailing period on the summary line.
- If the diff mixes unrelated changes, suggest splitting into separate commits.

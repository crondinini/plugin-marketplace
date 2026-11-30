---
name: pr-description
description: Use when the user asks to write or open a pull request, or to describe the changes on the current branch. Produces a concise PR title and description from the branch's commits and diff.
---

# PR Description

## Steps

1. Find the base branch (usually `main`) and gather context:
   - `git log --oneline <base>..HEAD`
   - `git diff <base>...HEAD --stat`
   - Read the full diff for anything non-trivial.
2. Write a title under ~70 characters that says what the PR does.
3. Fill in the template below. Drop sections that would be empty.

## Template

```markdown
## Summary
<1–3 sentences: what changed and why>

## Changes
- <notable change>
- <notable change>

## How to test
1. <step>
2. <expected result>

## Notes
<risks, follow-ups, screenshots, anything reviewers should know>
```

## Rules

- Explain the **why**; reviewers can read the diff for the what.
- Call out breaking changes, migrations and new env vars explicitly.
- Don't paste the full commit list — summarize it.

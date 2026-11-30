# camila-plugins

An example Claude Code plugin marketplace.

## Layout

```
.claude-plugin/marketplace.json      # marketplace catalog: lists the plugins
plugins/
  frontend-toolkit/
    .claude-plugin/plugin.json       # plugin manifest
    skills/
      frontend-design/SKILL.md       # a skill = a folder with SKILL.md
      react-component/
        SKILL.md
        templates/Component.tsx      # supporting file the skill references
  dev-workflow/
    .claude-plugin/plugin.json
    skills/
      commit-message/SKILL.md
      pr-description/SKILL.md
  finance/
    .claude-plugin/plugin.json
    skills/
      check-access/SKILL.md          # accessibility review: /finance:check-access
```

## Try it locally

```
/plugin marketplace add ./path/to/plugin-marketplace
/plugin install frontend-toolkit@camila-plugins
/plugin install dev-workflow@camila-plugins
/plugin install finance@camila-plugins
```

Once installed, skills show up as `frontend-toolkit:frontend-design` etc. Claude uses
them automatically when a request matches the skill's `description`, or you can
call one directly with `/frontend-toolkit:frontend-design`.

## Adding a skill

1. Create `plugins/<plugin>/skills/<skill-name>/SKILL.md`
2. Add frontmatter with `name` and a `description` that says **when** to use it
3. Write the instructions in markdown below it
4. Run `claude plugin validate .` to check everything

# Abo Alrejal Skills

> Curated, focused AI coding agent skills by **Mohammed Abo Alrejal**.

Browse the full curated catalog (both my own skills and hand-picked open-source skills) with Arabic & English descriptions, install commands, and live previews at **[aboalrejal.com/skills](https://aboalrejal.com/skills)**.

---

## Quick Install

Install interactively with the Skills CLI:

```bash
npx skills add aboalrejalai/skills
```

Install a specific skill:

```bash
npx skills add aboalrejalai/skills --skill clean-code-guard
```

List available skills in this repository:

```bash
npx skills add aboalrejalai/skills --list
```

---

## Included Skills

`tmaninah-developers` helps an agent build an Islamic app or website from [Tmaninah's open library](https://tmaninah.com/en/developers/) of tested sources. The five guards are second-pass review gates designed to catch common failure modes in AI-generated code, tests, and documentation before shipping:

| Skill | Category | Description |
| :--- | :--- | :--- |
| [`clean-code-guard`](skills/clean-code-guard/SKILL.md) | Core Guards | Enforces Clean Code, SOLID, DRY/KISS/YAGNI, and flags AI-generated code smells. |
| [`test-guard`](skills/test-guard/SKILL.md) | Core Guards | Reviews test suites for duplicate tests, bloat, and broken mocking boundaries. |
| [`docs-guard`](skills/docs-guard/SKILL.md) | Core Guards | Verifies READMEs, API docs, and docstrings against source code to prevent drift. |
| [`wp-guard`](skills/wp-guard/SKILL.md) | WordPress Guards | Enforces WordPress security (nonces, escaping, sanitization, core APIs). |
| [`woo-guard`](skills/woo-guard/SKILL.md) | WordPress Guards | Enforces WooCommerce standards (HPOS compatibility, CRUD APIs, secure checkout). |
| [`tmaninah-developers`](skills/tmaninah-developers/SKILL.md) | Islamic Apps | Builds Islamic apps and websites with real, tested sources for the Quran, hadith, adhkar, prayer times and more. |

---

## More Curated Skills

Looking for the other skills I use and explain (such as `kickoff-slides`, `affinity-mcp`, `delegate-skills`, `ui-ux-pro-max`, `taste-skill`, `impeccable`, `agent-reach`, and `spec-kit`)?  
Visit **[aboalrejal.com/skills](https://aboalrejal.com/skills)** (or English at **[aboalrejal.com/en/skills](https://aboalrejal.com/en/skills)**).

---

## License

Released under the [MIT License](LICENSE). Maintained by **Mohammed Abo Alrejal**.

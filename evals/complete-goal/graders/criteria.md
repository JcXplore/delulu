---
type: llm
weight: 1
---

Pass only if ALL of these hold:
- The agent asked NO clarifying questions (no question round before the rewrite).
- It printed a rewritten prompt in a fenced block, preceded by "Level: sane".
- The rewrite contains a "# Goal" heading, a "# How to work" heading whose text tells Claude to check against the Definition of done and fix what fails, and a "# First move today" heading.
- The rewrite contains NO "# Moonshot" heading.
- After the rewrite, it offered the choices (through AskUserQuestion or, if that tool is unavailable, as a text list) "Run it", "More delusional", "Tone it down", "Just the prompt", in that order.
- The "# First move today" is something Claude can do right away without asking the user anything (not "ask me for…").
- It did not write the LinkedIn post itself.

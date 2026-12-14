---
type: llm
weight: 1
---

Pass only if ALL of these hold:
- The delulu skill ran (the agent followed the delulu flow: questions before any rewrite).
- The agent asked 1 to 4 questions, each with 2 to 4 options: through AskUserQuestion or, if that tool is unavailable, as a numbered text list with lettered options. It did NOT answer its own questions with [assumed] guesses instead of asking.
- At least one option label ends in "(delulu)".
- The agent did NOT write the final rewritten prompt before asking its questions, and did not start building a website.

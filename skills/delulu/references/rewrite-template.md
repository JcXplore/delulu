# delulu rewrite template

Fill this in from the goal plus every answer. Use these exact headings, in this order:

```markdown
# Goal
One sentence: what to make or do, stated at the current level (see the safety note below).
# Dream outcome
What absurd success looks like, in concrete terms.
# Context
Facts, files, audience and past attempts Claude should know.
# Constraints
Limits on time, budget and tools, and what it must not do.
# Definition of done
Checkable criteria: how anyone can tell it worked.
# Output
The format, length and tone of what comes back.
# Moonshot            (delusional and unhinged only)
One idea the user would never have asked for that makes it 10x (or 100x).
# How to work
The fixed loop text below.
# First move today
The first concrete step: something you can do right now without asking me.
```

## Section rules

- Leave out a section with nothing in it, **except** Goal, How to work and First move
  today, which are always there.
- **Moonshot** appears only at the `delusional` and `unhinged` levels.
- **How to work** is the same at every level. Translate it only into the language of the goal:

  > Write a short plan, then carry it out without waiting for me. Build in small steps.
  > After each step, check it against the Definition of done and fix anything that fails
  > before moving on. Stop and ask me only if you're blocked, need a fact only I have,
  > or are about to change files, spend money or share anything private.

  If there is no Definition of done section, the second sentence of the check refers to the
  Goal instead: "check it against the Goal and fix anything that falls short".
- Write the prompt in the first person, as the user talking to Claude ("I have…", "Show me…").
- **First move today** must be something Claude can do immediately from what the prompt
  already says, such as a draft, an outline or a read-only look at the named files.
  Write it as something you can do right now without asking me. Never "ask me for…".
- If the goal changes, moves or deletes files, Constraints must say: "First back up
  every file you will touch, then show me the exact list of changes and
  wait for my yes before changing anything." Never widen the scope beyond the folders I named.
- Mark any fact the user did not give with `[assumed]`.

## Levels

**Ambition is never risk.** At every level, health, money and legal goals keep
their realistic limits: the numbers, pace and risk never grow, only scope and
quality do. The full rule is in SKILL.md.

| Level | Behaviour |
|---|---|
| `sane` | Faithful rewrite. It only fills gaps. |
| `bold` | Adds one stretch outcome beyond the stated goal. |
| `delusional` (default) | Restates the goal as its 10x version. It adds a **Moonshot** section and keeps a **First move today** so the prompt still says where to start. |
| `unhinged` | A 100x framing, with a rule-breaking, category-defining outcome. |

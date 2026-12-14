# delulu: Design Spec

**Date:** 2026-12-13
**Status:** Draft, waiting for the user's review

## What it is

`delulu` is a Claude Code plugin, packaged the way
[ponytail](https://github.com/DietrichGebert/ponytail) is: skills,
hooks, and a marketplace manifest, installed from a GitHub repo. You give it a rough
prompt or goal. It asks a few sharp questions as **clickable buttons**,
then shows you an upgraded prompt. One more click runs it, makes it bigger,
tones it down, or just keeps the text.

The source idea is the video *"SpaceX Engineer Revealed How The Top 1% Uses AI"*
(Gumirov Brothers, youtube.com/watch?v=iHjiMAGdD9Y). We could read its title, but not its
transcript, because YouTube's bot check blocks this cloud session. Its theme, as
reported elsewhere, is that most people use about 1% of what AI can do, because
they hand it thin, one-line asks. delulu turns the one-liner into a prompt a top 1%
user would write. **Assumption:** the question framework below is ours, not
quoted from the video. It lives in one file (`references/framework.md`) so the
user can swap in the video's exact steps later.

"Be delusional" is a product feature: an **ambition dial** whose default
is `delusional`.

## User flow

1. The user types `/delulu <goal>`, or types a normal prompt that starts with `delulu:`.
2. Claude reads the goal and finds which of the six framework dimensions
   (see below) are **missing or vague**. It skips any that the goal already answers.
3. Claude asks about **at most 4** of them in **one** AskUserQuestion call. Each
   question has 2 to 4 options. The last option is always the delusional answer,
   labelled with the suffix ` (delulu)`. If the answers leave a dimension still
   empty, Claude may ask **one** more round, so there are at most 2 rounds.
4. Claude prints the rewritten prompt in one fenced block, using the
   template below, at the current ambition level.
5. Claude calls AskUserQuestion with exactly these 4 buttons, in this order:
   - `Run it`: carry out the rewritten prompt now, as if the user had typed it.
   - `More delusional`: raise the level one step, rewrite, then show these buttons again.
   - `Tone it down`: lower the level one step, rewrite, then show these buttons again.
   - `Just the prompt`: stop and leave the prompt for the user to copy.
   The question's free-text "Other" box counts as edit notes: apply them,
   rewrite, then show the buttons again.

## Ambition levels

| Level | Behaviour |
|---|---|
| `sane` | Faithful rewrite. It only fills gaps. |
| `bold` | Adds one stretch outcome beyond the stated goal. |
| `delusional` (default) | Restates the goal as its 10x version. It adds a **Moonshot** section and keeps a **First move today** so the prompt still says where to start. |
| `unhinged` | Only reached with `More delusional` from `delusional`. A 100x framing, with a rule-breaking, category-defining outcome. Pressing `More delusional` here keeps `unhinged` and says "already maxed". |

A level is set only by an explicit marker at the start, in any capitalization:
`/delulu bold: <goal>` or `/delulu [bold] <goal>`. A bare first word is always
part of the goal, so `/delulu bold colors for my logo` keeps "bold colors".
*(Revised 2026-12-14: a bare level word used to set the level and was eaten from goals.)*

**Ambition is never risk.** Inflate scope, reach, quality and speed of
learning. Never inflate danger to body, health, money, the law or other
people, and never inflate the risk of data loss, privacy or security harm. A health,
money or legal goal keeps its realistic constraints at every level, and so do the
`(delulu)` options.

**Files, private data and accounts.** No option or rewrite widens access beyond the
folders, files, accounts or data the user named. A prompt that changes, moves or deletes
files requires a backup first and the user's confirmation of the exact change list.

Facts the user did not give are marked `[assumed]` and never stated as true; a final
check before printing makes sure every guessed fact is marked.

## Question framework (`references/framework.md`)

1. **Dream outcome:** what would make this absurdly successful?
2. **Audience:** who is it for, and who judges it?
3. **Context & assets:** what Claude should know or use (files, data, links, past attempts).
4. **Constraints:** time, budget, tools, and what it must not do.
5. **Definition of done:** how you will know it worked.
6. **Output shape:** format, length, tone.

## Rewrite template (`references/rewrite-template.md`)

```
# Goal
# Dream outcome
# Context
# Constraints
# Definition of done
# Output
# Moonshot            (delusional and unhinged only)
# How to work
# First move today
```

A section with nothing in it is left out, except Goal, How to work and First move today, which are always there.

**How to work** is the same at every level, adapted only to the language of the
goal. It turns a single answer into a loop where Claude checks and fixes its own work:

> Write a short plan, then carry it out without waiting for me. Build in small steps.
> After each step, check it against the Definition of done and fix anything that fails
> before moving on. Stop and ask me only if you're blocked, need a fact only I have,
> or are about to change files, spend money or share anything private.

*(Revised 2026-12-14: "show me the plan" made every `Run it` stop for confirmation.)*
**First move today** is something Claude can do right away without asking. `Run it`
first asks for any unfilled `[placeholder]`, then runs. Typed text at `What now?` that
asks to run applies its edits and runs.

When the goal has no Definition of done, the second sentence of the check refers to the Goal instead.
The rewrite uses the same language as the user's goal.

## Components

- `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`: the plugin and marketplace manifests.
- `skills/delulu/SKILL.md`: the whole flow above. It is the slash command `/delulu`.
- `skills/delulu/references/framework.md`, `rewrite-template.md`: the two files meant to be swapped.
- `hooks/hooks.json` and `hooks/delulu-trigger.js`: a UserPromptSubmit hook. When a
  prompt starts with `delulu:` (any case, after trimming), it adds context
  that tells Claude to run the delulu skill on the rest of the prompt. Any other prompt, or
  bad input, gets no output and exit code 0.
- `evals/`: behaviour evals for `claude plugin eval`.
- `README.md`: install, usage, levels.

## Out of scope (v1)

A band or panel UI, prompt history, scoring, a web app, and support for other agents
(Cursor, Codex). These are candidates for v2.

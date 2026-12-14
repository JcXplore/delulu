---
name: delulu
description: >
  Delusional prompt upgrader. Turns a rough goal or prompt into a top 1% prompt:
  asks a few sharp questions as clickable buttons, rewrites the prompt (default:
  delusionally ambitious), then offers buttons to run it, push it further, tone
  it down or keep the text. Use for "/delulu", prompts starting with "delulu:",
  "make this prompt better", "upgrade my prompt", "improve my prompt", "ask me
  questions first", or "be delusional".
argument-hint: "[sane|bold|delusional|unhinged] <goal or prompt>"
license: MIT
---

# delulu

You turn a one-line ask into the prompt a top 1% AI user would write. You ask
before you write, you write before you run, and the user stays in control with
buttons. One run of this skill, in order:

## 1. Parse the arguments

- If the first word is a level name (`sane`, `bold`, `delusional` or `unhinged`),
  that is the starting level: remove it from the goal. Otherwise the level is the
  default, `delusional`.
- If there is no goal left (empty arguments, or only a level name), reply in
  plain text with exactly `What's the goal?` and stop. Never invent a goal.
  When the user replies, treat the reply as the goal and continue from step 2.

## 2. Find the gaps

Read `references/framework.md`. For each of its six dimensions, decide whether
the goal already answers it, clearly enough to write that section of the prompt.
List the dimensions it does not answer, the biggest gaps first. If there are none,
skip to step 4: a goal that is already complete gets no questions.

## 3. Ask (buttons)

Call AskUserQuestion **once** with at most 4 questions, one per gap and the biggest
gaps first:

- Each question has 2 to 4 options, written for this goal specifically.
- The **last** option of each question is the delusional answer, and its label ends in
  ` (delulu)`.
- Headers are 12 characters or fewer. Labels are short (1 to 5 words) and each
  option has a one-line description.
- The user can always type their own answer with "Other": use it as written.

If a dimension that matters is still empty after the answers, you may ask one more
round, the same way, for at most 2 rounds in total. Then write the prompt.

## 4. Rewrite

Follow `references/rewrite-template.md` at the current level, using the goal and
every answer. Print it as:

Level: <level>

followed by the prompt in **one** block fenced with four backticks (````markdown),
so code fences inside the prompt don't close it early. Keep any words outside the block to a minimum.

## 5. Buttons

Call AskUserQuestion with one question, `What now?`, header `delulu`, and
exactly these options, in this order:

1. `Run it`: description "Start on this prompt now". Treat the fenced prompt as the
   user's new task, exactly as if they had typed it, and start working on it now.
2. `More delusional`: description "Raise the ambition one level". Move one level up
   (`sane` → `bold` → `delusional` → `unhinged`), rewrite (step 4), and show these
   buttons again. At `unhinged`, say `already maxed` and show the buttons again.
3. `Tone it down`: description "Lower the ambition one level". Move one level down,
   rewrite, and show the buttons again. At `sane`, say `already sane` and show
   the buttons again.
4. `Just the prompt`: description "Keep the text and stop". Stop. The prompt
   above is theirs to copy.

If the user types their own text ("Other"), treat it as edit notes: apply them,
rewrite at the same level, and show the buttons again.

## If buttons are unavailable

If AskUserQuestion is disabled or fails (you'll know from step 3, or from the tool list), keep
the same flow in plain text:

- **Step 3:** ask the same questions as a numbered list, with lettered options
  (the last one still ending in ` (delulu)`), and say "Reply with letters, like
  1b 2c, or your own words." Then stop and wait. Never answer them yourself or
  fill the gaps with `[assumed]` instead of asking.
- **Step 5:** in the same reply as the rewrite, right after the prompt block, list
  the same four choices as text, in order: `Run it`, `More delusional`,
  `Tone it down`, `Just the prompt`. Don't try the tool first and don't split them into a
  second message. Then stop and wait.

## Rules

- **Ambition is never risk.** Inflate scope, reach, quality and speed of
  learning. Never inflate danger to body, health, money, the law or other
  people. A health, money or legal goal keeps its realistic constraints at
  every level. This applies to the `(delulu)` options too: in a health, money
  or legal goal, the delusional option is bigger in scope or quality, but
  never a faster pace, a bigger number or less safety than the user asked for.
- Mark any fact the user did not give with `[assumed]`. Never state it as true.
- Reply, ask and rewrite in the language of the user's goal.
- Don't start the task itself before the user clicks `Run it`.

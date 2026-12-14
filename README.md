# delulu

> Delulu is the solulu.

**delulu** is a Claude Code plugin that turns a rough one-line goal into the prompt a top 1% AI user
would write. It asks a few sharp questions as **clickable buttons**, rewrites your goal (by default,
delusionally ambitious), then lets you **run it, push it further, tone it down, or keep the text**.

Inspired by *"SpaceX Engineer Revealed How The Top 1% Uses AI"* (Gumirov Brothers): most people
hand AI a thin one-liner and get the average answer back. delulu adds what top users put in
(context, constraints, a definition of done, and a build-check-fix loop) without you having to
write any of it.

## Install

Requires Node.js on your PATH: the `delulu:` prefix runs a small Node hook. Without
Node, `/delulu` still works, but every prompt shows a hook error.

```bash
claude plugin marketplace add JcXplore/delulu
```

```bash
claude plugin install delulu@delulu
```

To try a local checkout without installing it:

```bash
claude --plugin-dir /path/to/delulu
```

## Use

| You type | What happens |
|---|---|
| `/delulu make a website for my bakery` | Asks up to 4 questions, then rewrites at the `delusional` level |
| `/delulu bold: make a website for my bakery` | Same, starting at the `bold` level (`[bold]` and `BOLD:` work too) |
| `/delulu bold colors for my logo` | No marker, so "bold" stays part of the goal |
| `delulu: make a website for my bakery` | Same as `/delulu`, triggered by the prefix |
| `/delulu` | Asks "What's the goal?" |

Every question's last option ends in **(delulu)**: the unreasonable answer. A goal that already
answers everything gets no questions at all.

After the rewrite you get four buttons:

| Button | Does |
|---|---|
| **Run it** | Claude starts on the rewritten prompt right away |
| **More delusional** | Raises the ambition one level and rewrites |
| **Tone it down** | Lowers the ambition one level and rewrites |
| **Just the prompt** | Stops, and the prompt is yours to copy |

Type your own text instead of clicking, and delulu treats it as edit notes.

## Levels

| Level | Rewrite |
|---|---|
| `sane` | A faithful rewrite that only fills the gaps |
| `bold` | Adds one stretch outcome |
| `delusional` (default) | The 10x version, with a **Moonshot** section and a **First move today** |
| `unhinged` | A 100x, category-defining framing |

**Ambition is never risk.** Health, money and legal goals keep their realistic limits at every
level, and that applies to the `(delulu)` options too. Your files, private data and accounts are
protected the same way: nothing widens access beyond the folders you name, and any prompt that
changes files requires a backup and your confirmation first. Facts you didn't give are marked
`[assumed]`.

## What a rewrite contains

`Goal` · `Dream outcome` · `Context` · `Constraints` · `Definition of done` · `Output` ·
`Moonshot` · `How to work` · `First move today`

**How to work** is always included. It tells Claude to write a short plan and carry it out,
check each step against the Definition of done, and fix anything that fails before moving on.
It stops to ask only when it's blocked, needs a fact only you have, or is about to change files,
spend money or share anything private. **Run it** asks you to fill any `[placeholder]` first.

## Customize

- **Questions:** edit `skills/delulu/references/framework.md`. Keep the `## N. <Dimension>`
  format, and swap in any method you like.
- **Rewrite shape:** edit `skills/delulu/references/rewrite-template.md`.

## Develop

```bash
npm test
```

```bash
claude plugin validate .
```

```bash
claude plugin eval . --runs 2 --ablation none --disallow-tools AskUserQuestion
```

`npm test` checks the structure (manifests, skill rules, the prefix hook), and `claude plugin eval`
checks behaviour (8 cases). Evals run headless, where buttons are unavailable, so they check the
skill's text fallback for questions and choices.

## License

MIT

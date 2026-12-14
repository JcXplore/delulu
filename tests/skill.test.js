const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const skillDir = path.join(__dirname, '..', 'skills', 'delulu');
const read = rel => fs.readFileSync(path.join(skillDir, rel), 'utf8');

const skill = read('SKILL.md');
const [, front, ...rest] = skill.split(/^---\s*$/m);
const body = rest.join('---');
const fm = {};
for (const key of ['name', 'description', 'argument-hint']) {
  const m = front.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'));
  if (m) fm[key] = m[1].trim();
}
// A folded description (`description: >`) continues on indented lines.
if (fm.description === '>' || fm.description === '|') {
  fm.description = front.split(/^description:.*$/m)[1].split(/^\S/m)[0].trim();
}
const framework = read('references/framework.md');
const template = read('references/rewrite-template.md');

const h2 = md => [...md.matchAll(/^## (.+)$/gm)].map(m => m[1].replace(/^\d+\.\s*/, '').trim());
const h1InFence = md => {
  const fence = md.match(/^```[^\n]*\n([\s\S]*?)^```/m)[1];
  return [...fence.matchAll(/^# (.+)$/gm)].map(m => m[1].replace(/\s*\(.*\)\s*$/, '').trim());
};

test('frontmatter', () => {
  assert.equal(fm.name, 'delulu');
  assert.equal(fm['argument-hint'], '"<goal or prompt>, optionally after a level marker like bold: or [bold]"');
  assert.match(fm.description, /delulu/); assert.match(fm.description, /prompt/i);
});
test('buttons in exact order', () => {
  const idx = ['`Run it`', '`More delusional`', '`Tone it down`', '`Just the prompt`'].map(l => body.indexOf(l));
  assert.ok(idx.every(i => i >= 0)); assert.deepEqual([...idx].sort((a, b) => a - b), idx);
});
test('levels in order, delusional default', () => {
  const idx = ['`sane`', '`bold`', '`delusional`', '`unhinged`'].map(l => body.indexOf(l));
  assert.ok(idx.every(i => i >= 0));
  assert.deepEqual([...idx].sort((a, b) => a - b), idx);
  assert.match(body, /default[^\n]*`delusional`|`delusional`[^\n]*default/i);
});
test('question limits', () => {
  for (const s of ['at most 4', '2 to 4 options', 'at most 2 rounds', '(delulu)']) assert.ok(body.includes(s), s);
});
test('how-to-work loop text is fixed', () => {
  assert.ok(template.includes('check it against the Definition of done and fix anything that fails'));
});
test('safety and honesty rules', () => {
  for (const s of ['Ambition is never risk', '[assumed]', "What's the goal?"]) assert.ok(body.includes(s), s);
});
test('handles empty goal', () => { assert.match(body, /no goal|empty/i); });
test('references exist and are linked', () => {
  for (const f of ['references/framework.md', 'references/rewrite-template.md']) {
    assert.ok(body.includes(f)); assert.ok(fs.existsSync(path.join(skillDir, f)));
  }
});
test('framework has six dimensions in order', () => {
  assert.deepEqual(h2(framework), ['Dream outcome', 'Audience', 'Context & assets', 'Constraints', 'Definition of done', 'Output shape']);
});
test('template headings in order', () => {
  assert.deepEqual(h1InFence(template), ['Goal', 'Dream outcome', 'Context', 'Constraints', 'Definition of done', 'Output', 'Moonshot', 'How to work', 'First move today']);
});
test('text fallback when buttons are unavailable', () => {
  const fb = body.slice(body.indexOf('## If buttons are unavailable'));
  assert.ok(body.includes('## If buttons are unavailable'));
  assert.match(fb, /ask the same questions as a numbered list/i);
  assert.match(fb, /never answer them yourself/i);
  for (const l of ['`Run it`', '`More delusional`', '`Tone it down`', '`Just the prompt`']) assert.ok(fb.includes(l), l);
});
test('safety rule covers the (delulu) options too', () => {
  assert.match(body, /applies to the `\(delulu\)` options too/);
  assert.match(body, /never a faster pace, a bigger number or less safety/);
});
test('template level rules point to the safety rule', () => {
  assert.ok(template.includes('Ambition is never risk'));
});
test('framework delulu examples never drop limits', () => {
  assert.doesNotMatch(framework, /No limits/i);
});
test('rewrite uses a four-backtick fence so code inside survives', () => {
  assert.ok(body.includes('````markdown'));
});
test('text fallback lists the choices in the same reply as the rewrite', () => {
  const fb = body.slice(body.indexOf('## If buttons are unavailable'));
  assert.match(fb, /in the same reply as the rewrite/i);
});

// --- Fixes from the ten-problem review ---
test('1: safety rule covers files, privacy and security', () => {
  for (const s of ['data loss', 'privacy', 'security']) assert.ok(body.includes(s), s);
  assert.match(body, /changes, moves or deletes files[^\n]*\n?[^\n]*backup/i);
  assert.match(body, /confirmation/i);
  assert.match(body, /never widen[^\n]*\n?[^\n]*(folders|accounts|private data)/i);
  assert.ok(template.includes('back up') && template.includes('wait for my yes'));
});
test('2+3: levels need an explicit marker, any case', () => {
  for (const s of ['`bold:`', '`[bold]`']) assert.ok(body.includes(s), s);
  assert.match(body, /any capitalization/i);
  assert.match(body, /bare first word[^\n]*\n?[^\n]*part of the goal/i);
});
test('4: Run it checks placeholders and the first move needs no answer', () => {
  assert.match(body, /unfilled placeholder/i);
  assert.match(template, /something you can do right now without asking me/);
  assert.doesNotMatch(template, /show me the plan/i);
});
test('5: description is narrow', () => {
  for (const s of ['ask me questions first', 'make this prompt better', 'improve my prompt']) {
    assert.ok(!fm.description.includes(s), s);
  }
  assert.match(fm.description, /Not for ordinary coding/);
});
test('6: final check that guesses are marked', () => {
  assert.match(body, /Before printing, check every/);
});
test('7: step 3 does not say once', () => {
  assert.doesNotMatch(body, /AskUserQuestion \*\*once\*\*/);
});
test('8: typed text that asks to run, runs', () => {
  assert.match(body, /asks to run[^\n]*\n?[^\n]*apply[^\n]*\n?[^\n]*run/i);
});
test('text fallback repeats the prompt if the choices land in a separate message', () => {
  const fb = body.slice(body.indexOf('## If buttons are unavailable'));
  assert.match(fb, /separate message, repeat the `Level:` line and the prompt block/);
});

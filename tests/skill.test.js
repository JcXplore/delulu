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
  assert.equal(fm['argument-hint'], '"[sane|bold|delusional|unhinged] <goal or prompt>"');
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

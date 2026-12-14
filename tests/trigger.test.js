const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { spawnSync } = require('child_process');
const { respond } = require('../hooks/delulu-trigger.js');

const out = p => JSON.parse(respond(JSON.stringify({ prompt: p })));

test('prefix triggers skill with the rest as goal', () => {
  const o = out('  DELULU: launch my bakery ');
  assert.equal(o.hookSpecificOutput.hookEventName, 'UserPromptSubmit');
  assert.match(o.hookSpecificOutput.additionalContext, /delulu skill/);
  assert.ok(o.hookSpecificOutput.additionalContext.includes('launch my bakery'));
});
test('unrelated prompt is silent', () => assert.equal(respond(JSON.stringify({ prompt: 'fix the bug' })), null));
test('word inside prompt is silent', () => assert.equal(respond(JSON.stringify({ prompt: 'is delulu: a word?' })), null));
test('bad JSON is silent', () => assert.equal(respond('{not json'), null));
test('missing prompt is silent', () => assert.equal(respond('{}'), null));
test('non-string prompt is silent', () => assert.equal(respond(JSON.stringify({ prompt: 42 })), null));
test('BOM is tolerated', () => assert.ok(respond('﻿' + JSON.stringify({ prompt: 'delulu: x' }))));
test('bare prefix asks for goal', () => assert.match(out('delulu:').hookSpecificOutput.additionalContext, /no goal/i));
test('CLI exits 0 on garbage', () => {
  const r = spawnSync('node', [path.join(__dirname, '../hooks/delulu-trigger.js')], { input: 'garbage' });
  assert.equal(r.status, 0); assert.equal(r.stdout.toString(), '');
});
test('CLI prints context for a delulu prompt', () => {
  const r = spawnSync('node', [path.join(__dirname, '../hooks/delulu-trigger.js')], { input: JSON.stringify({ prompt: 'delulu: run a marathon' }) });
  assert.equal(r.status, 0);
  assert.ok(JSON.parse(r.stdout.toString()).hookSpecificOutput.additionalContext.includes('run a marathon'));
});

test('9: quotes in the goal are escaped', () => {
  const ctx = out('delulu: write a "viral" post').hookSpecificOutput.additionalContext;
  assert.ok(ctx.includes('"write a \\"viral\\" post"'), ctx);
});
test('9: hook command is silent when node is missing', () => {
  const cmd = require('../hooks/hooks.json').hooks.UserPromptSubmit[0].hooks[0].command;
  assert.match(cmd, /command -v node/);
  const r = spawnSync('/bin/sh', ['-c', cmd.replace('${CLAUDE_PLUGIN_ROOT}', path.join(__dirname, '..'))],
    { input: '{"prompt":"hi"}', env: { PATH: '/nonexistent' } });
  assert.equal(r.status, 0); assert.equal(r.stderr.toString(), '');
});

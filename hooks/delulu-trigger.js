#!/usr/bin/env node
// delulu: UserPromptSubmit hook. A prompt starting with "delulu:" runs the delulu
// skill on the rest of the prompt. Any other prompt, or bad input, prints nothing.

const PREFIX = /^delulu:\s*/i;

function respond(raw) {
  let data;
  try {
    data = JSON.parse(String(raw).replace(/^\uFEFF/, ''));
  } catch {
    return null;
  }
  const prompt = typeof data?.prompt === 'string' ? data.prompt.trim() : '';
  if (!PREFIX.test(prompt)) return null;
  const goal = prompt.replace(PREFIX, '').trim();
  const additionalContext = goal
    ? `Use the delulu skill on this goal: ${JSON.stringify(goal)}`
    : 'Use the delulu skill: no goal was given.';
  return JSON.stringify({ hookSpecificOutput: { hookEventName: 'UserPromptSubmit', additionalContext } });
}

if (require.main === module) {
  let input = '';
  process.stdin.on('data', chunk => { input += chunk; });
  process.stdin.on('end', () => {
    const out = respond(input);
    if (out) process.stdout.write(out);
    process.exit(0);
  });
}

module.exports = { respond };

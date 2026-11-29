import test from 'node:test';
import assert from 'node:assert/strict';
import { loadSource } from './load-source.mjs';

// The hero's argument is that the agent asks before it acts, made with the
// agent's own strings. These are what axio prints when a command needs
// permission (umbra-me/axio: the question from src/permissions.rs, the
// answers from src/agent.rs, the hint from src/ui.rs), so a change there is a
// change here.
const { ASK, TURN } = loadSource(new URL('../src/content/transcripts.ts', import.meta.url));

test('example transcripts use a generic model label', () => {
  assert.equal(TURN.model, 'configured model');
  assert.match(TURN.footer, /^configured model · /);
});

test('the approval prompt is the one the agent prints', () => {
  assert.equal(ASK.question, 'Run `cargo test`?');
  assert.equal(ASK.hint, '↑↓ move · Enter choose · Esc means no');
  assert.deepEqual(ASK.options, [
    'Yes',
    "Yes, and don't ask again for Bash(cargo test:*) in this project",
    'Yes, for the rest of this session',
    'No',
  ]);
});

test('an edit is shown as its change, then asked about by its path in the project', () => {
  assert.equal(TURN.question, 'Edit src/session.rs?');
  assert.equal(TURN.answer, 'Yes');
  assert.deepEqual(TURN.diff.map((line) => line.kind), ['ctx', 'del', 'add', 'ctx']);
  // The page plays them in the order the agent prints them since 0.8.0.
  assert.deepEqual(TURN.order, ['read', 'edit', 'ask', 'reply']);
});

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { run, sample } from './tool.mjs';

test('handles representative input and rejects invalid input', () => {
  assert.ok(Math.abs(JSON.parse(run(sample.input)).total - 7.8) < 1e-9);
  assert.throws(() => run('{"inputTokens":1,"cachedInputTokens":2}'), /cached input/);
});

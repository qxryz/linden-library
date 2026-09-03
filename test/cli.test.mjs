import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import test from 'node:test';

const cli = new URL('../cli.mjs', import.meta.url).pathname;
const sample = new URL('../data/sample.json', import.meta.url).pathname;

test('overdue 和 report 能跑', () => {
  const overdue = spawnSync(process.execPath, [cli, 'overdue', sample, '--on', '2026-12-01'], { encoding: 'utf8' });
  assert.equal(overdue.status, 0);
  assert.match(overdue.stdout, /逾期/);
  const result = spawnSync(process.execPath, [cli, 'report', sample, '--on', '2026-12-01'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.match(result.stdout, /借得最多的书/);
});

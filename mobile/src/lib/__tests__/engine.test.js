/** @jest-environment node */
/* global test, expect, __dirname */
const { readFileSync } = require('fs');
const { join } = require('path');
const { execFileSync } = require('child_process');

test('the packed code engine matches its source (if not: npm run engine)', () => {
  const fresh = execFileSync(process.execPath, ['-e', "require('./scripts/engine/build.cjs')().then((t) => process.stdout.write(t))"], { cwd: join(__dirname, '../../..'), encoding: 'utf8', maxBuffer: 1e8 });
  expect(fresh === readFileSync(join(__dirname, '../code/engine.generated.ts'), 'utf8')).toBe(true);
});

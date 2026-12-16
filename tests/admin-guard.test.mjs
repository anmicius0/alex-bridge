import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const ADMIN_DIR = 'src/app/admin';

function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? files(path) : [path];
  });
}

// Layouts do not re-run on client navigation, so every page, route handler
// and server action file must check admin rights itself.
test('every admin page, route and action calls requireAdmin()', () => {
  const guarded = files(ADMIN_DIR).filter((path) =>
    /(?:^|\/)(page\.tsx|route\.ts|actions\.ts)$/.test(path)
  );
  assert.ok(guarded.length > 0);
  const missing = guarded.filter(
    (path) => !/\brequireAdmin\(/.test(readFileSync(path, 'utf8'))
  );
  assert.deepEqual(missing, []);
});

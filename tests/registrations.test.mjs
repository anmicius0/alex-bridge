import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  cancelRegistration,
  createMemoryRegistrations,
  registerForEvent,
} from '../src/lib/registrations.ts';

const known = (slug) => slug === 'kurse/a' || slug === 'kurse/b';

test('register, list (newest first) and export', async () => {
  const store = createMemoryRegistrations();
  assert.deepEqual(await registerForEvent(store, 'u1', 'kurse/a', 'A', known), { ok: true });
  await registerForEvent(store, 'u1', 'kurse/b', 'B', known);
  await registerForEvent(store, 'u2', 'kurse/a', 'A', known);
  assert.deepEqual(
    (await store.listForUser('u1')).map((r) => r.event_slug),
    ['kurse/b', 'kurse/a']
  );
  assert.equal((await store.exportForUser('u1')).length, 2);
  assert.equal(await store.isRegistered('u2', 'kurse/b'), false);
});

test('registering twice is idempotent', async () => {
  const store = createMemoryRegistrations();
  await registerForEvent(store, 'u1', 'kurse/a', 'A', known);
  assert.deepEqual(await registerForEvent(store, 'u1', 'kurse/a', 'A', known), { ok: true });
  assert.equal((await store.listForUser('u1')).length, 1);
});

test('unknown event slugs are rejected and not stored', async () => {
  const store = createMemoryRegistrations();
  const result = await registerForEvent(store, 'u1', 'kurse/nope', 'X', known);
  assert.equal(result.ok, false);
  assert.deepEqual(await store.listForUser('u1'), []);
});

test('cancel removes only the own registration', async () => {
  const store = createMemoryRegistrations();
  await registerForEvent(store, 'u1', 'kurse/a', 'A', known);
  await registerForEvent(store, 'u2', 'kurse/a', 'A', known);
  assert.deepEqual(await cancelRegistration(store, 'u1', 'kurse/a'), { ok: true });
  assert.equal(await store.isRegistered('u1', 'kurse/a'), false);
  assert.equal(await store.isRegistered('u2', 'kurse/a'), true);
});

test('adapter failures become German error results', async () => {
  const store = createMemoryRegistrations();
  store.register = async () => { throw new Error('db down'); };
  const result = await registerForEvent(store, 'u1', 'kurse/a', 'A', known);
  assert.equal(result.ok, false);
  assert.match(result.error, /fehlgeschlagen/);
});

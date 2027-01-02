import test from 'node:test';
import assert from 'node:assert/strict';
import { readSave, writeSave } from '../save.js';

function withStorage(initial = {}, fail = false) {
  const prior = globalThis.localStorage;
  const data = { ...initial };
  globalThis.localStorage = {
    getItem(key) { if (fail) throw new Error('blocked'); return data[key] ?? null; },
    setItem(key, value) { if (fail) throw new Error('blocked'); data[key] = String(value); },
    removeItem(key) { if (fail) throw new Error('blocked'); delete data[key]; },
  };
  return { data, restore: () => { globalThis.localStorage = prior; } };
}

test('readSave repairs malformed shapes, non-finite counts and migrates missing fields', () => {
  const storage = withStorage({ pawverse: JSON.stringify({ xp: Infinity, bones: -1, coins: '50', modeXp: { br: NaN, music: 20 }, stats: [], owned: ['pink', 3], lobby: null, skin: '#abc' }) });
  try {
    const save = readSave();
    assert.equal(save.xp, 0); assert.equal(save.bones, 0); assert.equal(save.coins, 0);
    assert.deepEqual(save.modeXp, { br: 0, music: 20 }); assert.deepEqual(save.stats, {});
    assert.deepEqual(save.owned, ['pink']); assert.deepEqual(save.lobby, {});
    assert.deepEqual(save.cosmetics, []); assert.equal(save.skin, '#abc');
  } finally { storage.restore(); }
});

test('damaged JSON is backed up and returns a usable default save', () => {
  const storage = withStorage({ pawverse: '{broken' });
  try {
    const save = readSave();
    assert.equal(storage.data['pawverse-recovery'], '{broken');
    assert.equal(save.xp, 0); assert.deepEqual(save.modeXp, {});
  } finally { storage.restore(); }
});

test('a successful save clears stale recovery data after repairing a damaged save', () => {
  const storage = withStorage({ pawverse: '{broken' });
  try {
    assert.equal(readSave().xp, 0);
    assert.equal(storage.data['pawverse-recovery'], '{broken');
    assert.equal(writeSave({ xp: 42 }), true);
    assert.equal(storage.data['pawverse-recovery'], undefined);
    assert.equal(readSave().xp, 42);
  } finally { storage.restore(); }
});

test('blocked storage and invalid write input fall back without throwing', () => {
  const storage = withStorage({}, true);
  try {
    assert.doesNotThrow(() => assert.equal(readSave().xp, 0));
    assert.doesNotThrow(() => assert.equal(writeSave(null), false));
  } finally { storage.restore(); }
});

test('writeSave sanitizes nested values and remains JSON serializable', () => {
  const storage = withStorage();
  try {
    const save = { xp: Number.POSITIVE_INFINITY, coins: Number.NaN, modeXp: { snake: Number.NEGATIVE_INFINITY }, stats: { wins: -4 } };
    assert.equal(writeSave(save), true);
    const restored = JSON.parse(storage.data.pawverse);
    assert.equal(restored.xp, 0); assert.equal(restored.coins, 0);
    assert.equal(restored.modeXp.snake, 0); assert.equal(restored.stats.wins, 0);
    assert.deepEqual(restored.owned, ['pink']);
  } finally { storage.restore(); }
});

test('locker acquisition dates and sort choice survive later saves without dating legacy items', () => {
  const storage = withStorage({pawverse: JSON.stringify({owned:['pink','sky'], cosmetics:['br:Old Trail']})});
  try {
    const save = readSave();
    save.owned.push('mint'); save.cosmetics.push('br:New Trail'); save.lockerSort='date';
    assert.equal(writeSave(save), true);
    const first = readSave();
    assert.equal(first.lockerSort, 'date');
    assert.ok(Date.parse(first.lockerDates['owned:mint']));
    assert.equal(first.lockerDates['owned:sky'], undefined);
    assert.equal(first.lockerDates['cosmetics:br:Old Trail'], undefined);
    assert.ok(Date.parse(first.lockerDates['cosmetics:br:New Trail']));
    assert.equal(writeSave(save), true);
    assert.deepEqual(readSave().lockerDates, first.lockerDates);
  } finally { storage.restore(); }
});

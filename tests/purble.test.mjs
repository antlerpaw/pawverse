import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { makeOrder, recipeCost, canAfford, spendStock, bakeQuality, deliveryQuality, scoreCake, daySummary } from '../purble/core.js';
import { PORTALS } from '../live3d.js';

const lobby = readFileSync(new URL('../modes/lobby.html', import.meta.url), 'utf8');
const world = readFileSync(new URL('../world.js', import.meta.url), 'utf8');
const game = readFileSync(new URL('../purble/index.html', import.meta.url), 'utf8');

test('purble order is complete and deterministic with seeded rng', () => {
  let s = 42; const rng = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  const o = makeOrder(rng, 1, 0);
  for (const k of ['shape', 'flavor', 'frosting', 'topping', 'candles', 'sprinkles', 'price', 'patience']) assert.ok(k in o, k);
  assert.equal(o.customer, 'cwel');
});

test('purble scoring rewards exact cake and punishes wrong cake', () => {
  const o = { shape: 'heart', flavor: 'choco', frosting: 'pink', topping: 'cherry', candles: 2, sprinkles: 6, price: 30, delivery: false };
  const exact = scoreCake(o, { ...o, bakeMult: 1.25 }, 1);
  assert.equal(exact.hits, 6); assert.equal(exact.stars, 3); assert.ok(exact.pay > 30); assert.ok(exact.xp > 20);
  const wrong = scoreCake(o, { shape: 'round', flavor: 'vanilla', frosting: 'blue', topping: 'none', candles: 0, sprinkles: 0, bakeMult: 0.4 }, 0);
  assert.equal(wrong.hits, 0); assert.equal(wrong.stars, 0); assert.ok(wrong.pay < exact.pay);
});

test('purble oven and delivery timing zones', () => {
  assert.equal(bakeQuality(0.62).grade, 'perfect');
  assert.equal(bakeQuality(0.05).grade, 'raw');
  assert.equal(bakeQuality(0.99).grade, 'burnt');
  assert.ok(bakeQuality(0.7, 3).mult >= bakeQuality(0.7, 0).mult);
  assert.equal(deliveryQuality(0.78).grade, 'perfect');
  assert.equal(deliveryQuality(0.1).grade, 'lost');
});

test('purble ingredients spend and shop stock guard', () => {
  const stock = { flour: 2, sugar: 2, egg: 2, cocoa: 1, fruit: 0, candle: 3 };
  const cost = recipeCost({ flavor: 'choco', frosting: 'pink', topping: 'bone', candles: 2 });
  assert.equal(cost.cocoa, 1); assert.ok(canAfford(stock, cost));
  assert.ok(spendStock(stock, cost)); assert.equal(stock.flour, 1);
  assert.equal(spendStock(stock, { fruit: 1 }), false);
});

test('purble day summary stars and bonuses', () => {
  const s = daySummary(8, 0, 240);
  assert.equal(s.stars, 3); assert.ok(s.bonusXp >= 40); assert.equal(s.bonusCoins, 24);
  assert.equal(daySummary(0, 8, 0).stars, 0);
});

test('purble wired into lobby READY, hub portal and world', () => {
  assert.match(lobby, /purble:\{name:'PURBLE PAW PLACE'/);
  assert.match(lobby, /\.\.\/purble\//);
  assert.ok(PORTALS.some(p => p.id === 'purble' && p.url === 'purble/'), '3D hub portal');
  assert.ok(PORTALS.some(p => p.id === 'bakery'), 'bakery hub portal');
  assert.ok(PORTALS.some(p => p.id === 'tanks'), 'tanks hub portal');
  assert.match(world, /id:'purble'/);
});

test('purble page has full loop, PL EN SZ, PawOS and TempleOS skins', () => {
  for (const s of ['makeOrder', 'bakeQuality', 'deliveryQuality', 'scoreCake', 'data-skin="pawos"', 'data-skin="temple"', "data-lang=\"sz\"", 'addModeXp', 'modes/lobby.html?mode=purble'])
    assert.ok(game.includes(s), s);
  assert.ok(!game.includes('—'), 'no em dash');
});

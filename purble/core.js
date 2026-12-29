// Purble Paw Place core logic. Original Antler & Paw Labs game,
// inspired by classic cake-shop play, zero copied assets or code.
export const SHAPES = ['round', 'square', 'heart', 'star'];
export const FLAVORS = ['vanilla', 'choco', 'strawberry', 'matcha'];
export const FROSTINGS = ['pink', 'white', 'choco', 'mint', 'purple', 'blue'];
export const TOPPINGS = ['cherry', 'bone', 'berry', 'star', 'none'];
export const CUSTOMERS = [
  { id: 'cwel', kind: 'puppy', color: '#f9a8d4' },
  { id: 'debil', kind: 'deer', color: '#d6a05a' },
  { id: 'pedal', kind: 'cat', color: '#c084fc' },
  { id: 'osaka', kind: 'bunny', color: '#7dd3fc' },
  { id: 'eryksiu', kind: 'fox', color: '#fb923c' },
  { id: 'pengwius', kind: 'penguin', color: '#94a3b8' },
];
export const INGREDIENTS = [
  { id: 'flour', price: 4, pack: 5 },
  { id: 'sugar', price: 3, pack: 5 },
  { id: 'egg', price: 5, pack: 5 },
  { id: 'cocoa', price: 6, pack: 4 },
  { id: 'fruit', price: 6, pack: 4 },
  { id: 'candle', price: 3, pack: 6 },
];
export const UPGRADES = [
  { id: 'oven', price: 60, max: 3 },
  { id: 'patience', price: 50, max: 3 },
  { id: 'tips', price: 70, max: 3 },
  { id: 'counter', price: 80, max: 2 },
];
const pick = (rng, a) => a[Math.floor(rng() * a.length) % a.length];

export function makeOrder(rng = Math.random, day = 1, seq = 0) {
  const customer = CUSTOMERS[seq % CUSTOMERS.length];
  return {
    id: seq + 1,
    customer: customer.id,
    kind: customer.kind,
    color: customer.color,
    shape: pick(rng, SHAPES),
    flavor: pick(rng, FLAVORS),
    frosting: pick(rng, FROSTINGS),
    topping: pick(rng, TOPPINGS),
    candles: Math.floor(rng() * 4),
    sprinkles: 4 + Math.floor(rng() * 7),
    delivery: rng() < 0.3,
    patience: Math.max(45, 95 - day * 5),
    price: 18 + day * 2 + Math.floor(rng() * 9),
  };
}

export function recipeCost(cake) {
  const cost = { flour: 1, sugar: 1, egg: 1, candle: cake.candles || 0 };
  if (cake.flavor === 'choco' || cake.frosting === 'choco') cost.cocoa = 1;
  if (cake.flavor === 'strawberry' || cake.topping === 'cherry' || cake.topping === 'berry') cost.fruit = 1;
  return cost;
}

export function canAfford(stock, cost) {
  return Object.entries(cost).every(([k, v]) => (stock[k] || 0) >= v);
}
export function spendStock(stock, cost) {
  if (!canAfford(stock, cost)) return false;
  for (const [k, v] of Object.entries(cost)) stock[k] -= v;
  return true;
}

// Oven needle position 0..1, perfect zone centered 0.62, width grows with upgrade.
export function bakeQuality(pos, ovenLevel = 0) {
  const half = 0.07 + ovenLevel * 0.025;
  const d = Math.abs(pos - 0.62);
  if (d <= half * 0.45) return { grade: 'perfect', mult: 1.25 };
  if (d <= half) return { grade: 'good', mult: 1 };
  if (d <= half * 2.2) return { grade: pos < 0.62 ? 'raw' : 'dark', mult: 0.7 };
  return { grade: pos < 0.62 ? 'raw' : 'burnt', mult: 0.4 };
}

// Delivery scooter stop position 0..1, house zone centered 0.78.
export function deliveryQuality(pos) {
  const d = Math.abs(pos - 0.78);
  if (d <= 0.04) return { grade: 'perfect', mult: 1.2 };
  if (d <= 0.1) return { grade: 'good', mult: 1 };
  if (d <= 0.2) return { grade: 'late', mult: 0.8 };
  return { grade: 'lost', mult: 0.5 };
}

export function scoreCake(order, cake, patienceFrac = 1, tipLevel = 0) {
  const parts = {
    shape: cake.shape === order.shape,
    flavor: cake.flavor === order.flavor,
    frosting: cake.frosting === order.frosting,
    topping: cake.topping === order.topping,
    candles: cake.candles === order.candles,
    sprinkles: Math.abs((cake.sprinkles || 0) - order.sprinkles) <= 2,
  };
  const hits = Object.values(parts).filter(Boolean).length;
  const match = hits / 6;
  const bake = cake.bakeMult ?? 1;
  const deliver = order.delivery ? (cake.deliveryMult ?? 1) : 1;
  const tip = Math.round(order.price * 0.5 * Math.max(0, patienceFrac) * match * (1 + tipLevel * 0.2));
  const pay = Math.max(2, Math.round(order.price * match * bake * deliver) + (match >= 0.8 ? tip : 0));
  const stars = match === 1 && bake >= 1 ? 3 : match >= 0.8 ? 2 : match >= 0.5 ? 1 : 0;
  return { parts, hits, match, tip, pay, stars, xp: 8 + hits * 4 + stars * 6 };
}

export function daySummary(served, lost, earned) {
  const total = served + lost;
  const rate = total ? served / total : 0;
  return {
    served, lost, earned,
    stars: rate >= 0.9 && served >= 6 ? 3 : rate >= 0.65 ? 2 : served > 0 ? 1 : 0,
    bonusXp: served * 5 + (rate >= 0.9 ? 40 : 0),
    bonusCoins: Math.floor(earned * 0.1),
  };
}

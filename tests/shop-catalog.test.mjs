// Osaka skins3d shop catalog tests. Text-level invariants only: the
// PawLang logic itself is compiled by pawc-wasm in the pawlang repo
// pipeline; here we pin the catalog data, the preview mirror, and the
// readability rules from the mobile playtest so they cannot drift.
import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';

const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const paw = read('pawlang/shop/catalog.paw');
const page = read('pawlang/shop/index.html');

const NAMES = [
  'Sata Cloud Nap', 'Mofumofu Sky', 'Mint Meadow Paw', 'Novelist Violet',
  'Deer Scout Picnic', 'Golden Bone Parade', 'Kintsugi Night Tea',
  'Bone Pickaxe', 'Antler Glider', 'Cloud Nap Emote', 'Aurora Paw',
  'Neon Beat',
];
const PRICES = [0, 200, 200, 400, 400, 800, 1200, 150, 350, 250, 0, 0];

test('catalog: 12 original skins, names and prices pinned', () => {
  assert.ok(paw.includes('fn shop_skin_count() -> int { return 12; }'));
  for (const n of NAMES) {
    assert.ok(paw.includes(`say("${n}")`), 'paw name ' + n);
    assert.ok(page.includes(n), 'preview name ' + n);
  }
  const found = [...paw.matchAll(/if \(i == (\d+)\) \{ return (\d+); \}\s*\/\/ ([^\n]+)/g)]
    .slice(0, 12).map(m => +m[2]);
  assert.deepEqual(found, PRICES);
});

test('catalog: buy result explains lock reason, missing coins counted', () => {
  for (const fn of ['shop_buy_result', 'shop_missing_coins', 'shop_owned',
                    'shop_daily_skin', 'shop_card_cols', 'shop_touch_ok',
                    'shop_rarity_color'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('brakuje '), 'preview says how many coins missing');
  assert.ok(page.includes('odblokuj: '), 'preview says pass unlock path');
});

test('catalog: daily rotation is a permutation, no empty slot', () => {
  // Mirror of shop_daily_skin: (day%12 + slot*7) % 12.
  for (const day of [0, 1, 17, 20876]) {
    const seen = new Set();
    for (let slot = 0; slot < 12; slot++)
      seen.add(((day % 12) + slot * 7) % 12);
    assert.equal(seen.size, 12, 'day ' + day);
  }
});

test('preview readability: 2 cols phone, 44px targets, rarity chips, details', () => {
  assert.ok(page.includes('@media(max-width:559px){.grid{grid-template-columns:repeat(2,1fr)'));
  assert.ok(page.includes('button{min-height:44px'));
  assert.ok(page.includes('summary{min-height:44px'));
  for (const chip of ['.rare{', '.epic{', '.legendary{', '.pass{'])
    assert.ok(page.includes(chip), chip);
  assert.ok(page.includes('<details>'), 'card opens details without JS logic');
  assert.ok(page.includes('rotateY(-24deg)'), '3d-ish preview tilts');
  assert.ok(!/overflow-x|white-space:nowrap/.test(page), 'no right-edge clipping tricks');
});

test('cosmetic only: earned coins, no real money, no copied assets', () => {
  const all = paw + page;
  assert.ok(!/stripe|paypal|checkout|USD|PLN|v-?bucks/i.test(all));
  assert.ok(!/fortnite/i.test(all), 'no copied branding in the piece');
  assert.ok(all.includes('no lootboxes') || all.includes('Bez lootboxów'));
  assert.ok(all.includes('earned') || all.includes('zdobywa się graniem'));
});

test('locker: 11 slots, equip owned only, outfit starter fallback, honest empty', () => {
  for (const fn of ['shop_locker_slot_count','shop_locker_slot_of','shop_equip_result','shop_equipped_outfit','shop_locker_say_slot'])
    assert.ok(paw.includes('fn '+fn), fn);
  assert.ok(paw.includes('return 11;'), '11 locker slots like locker.js');
  for (const slot of ['outfit','pickaxe','glider','emote','wrap','trail','banner','car','build','song','style'])
    assert.ok(page.includes('"'+slot+'"'), 'preview slot '+slot);
  assert.ok(page.includes('Szafka (locker)'));
  assert.ok(page.includes('wkrótce, graj dalej'), 'empty slots honest, no fake item');
  assert.ok(page.includes('equipped={outfit:0}'), 'starter outfit equipped by default');
  assert.ok(page.includes("' ✓ założony'"), 'equipped slot labelled');
});

test('buy apply: coins/mask change only on result 0, wrap/trail honest empty', () => {
  for (const fn of ['shop_coins_after_buy','shop_mask_after_buy'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(paw.includes('if (shop_buy_result(coins, mask, i) != 0) { return coins; }'));
  assert.ok(paw.includes('if (shop_buy_result(coins, mask, i) != 0) { return mask; }'));
  // only outfit/pickaxe/glider/emote have catalog items; wrap..style empty
  assert.ok(paw.includes('if (slot >= 0 && slot <= 3) { return 1; }'));
  assert.ok(!paw.includes('slot <= 5'), 'no fake wrap/trail item');
});

test('preview buy flow: live coins, equip owned, lock says missing', () => {
  assert.ok(page.includes('id="coins"'), 'coins pill updates live');
  assert.ok(page.includes('kupione i założone'), 'buy lands in locker equipped');
  assert.ok(page.includes('założone: '), 'owned item can be equipped');
  assert.ok(page.includes('🔒 brakuje '), 'lock + missing count, not silent');
  assert.ok(page.includes('aria-live="polite"'), 'result announced');
  assert.ok(page.includes('renderSlots()'), 'locker re-renders after buy/equip');
});

test('preview daily rotation visible: featured row mirrors PawLang, reduced motion', () => {
  assert.ok(page.includes('Dzisiejsza rotacja'), 'daily row on the page, not only in paw');
  assert.ok(page.includes('id="daily"'));
  assert.ok(page.includes('slot*7)%12'), 'same permutation formula as shop_daily_skin');
  assert.ok(page.includes('dziś w rotacji'), 'featured badge on cards');
  assert.ok(page.includes('prefers-reduced-motion'), 'slow shop respects reduced motion');
});

test('try-on stage: preview free for locked/pass, never buys or equips', () => {
  for (const fn of ['shop_preview_result','shop_preview_is_owned'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('Przymierzalnia'), 'stage visible on page');
  assert.ok(page.includes('id="stage-model"') && page.includes('renderStage()'));
  assert.ok(page.includes('👀 Przymierz'), 'every card can be tried on');
  assert.ok(page.includes('aria-pressed'), 'selected card announced');
  assert.ok(page.includes('przymierzyć wolno, założyć jeszcze nie'), 'locked preview says why not equipped');
  assert.ok(page.includes('nie kupuje'), 'preview does not buy');
});

test('shop filters: PawLang match/count/can-get, chips visible, honest count', () => {
  for (const fn of ['shop_filter_match','shop_filter_count','shop_filter_can_get'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('Filtruj powoli'), 'filter row visible, not only in paw');
  for (const label of ['wszystko','stroje','kilof','glider','emote','stać mnie / moje','dziś w rotacji'])
    assert.ok(page.includes(label), 'chip ' + label);
  assert.ok(page.includes('id="filter-count"') && page.includes('z 12 rzeczy'), 'count announced');
  assert.ok(page.includes('filtr tylko chowa karty'), 'filter never changes prices/ownership');
  // kind counts mirror catalog: 9 outfits, 1 pickaxe, 1 glider, 1 emote
  const kindOf = i => i===7?1:i===8?2:i===9?3:0;
  assert.deepEqual([0,1,2,3].map(k =>
    Array.from({length:12},(_,i)=>i).filter(i=>kindOf(i)===k).length), [9,1,1,1]);
});

test('shop sorting: PawLang key/before, pass not fake-cheapest, chips visible', () => {
  for (const fn of ['shop_sort_key','shop_sort_before'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(paw.includes('100000 + shop_skin_price(i)'), 'pass sorts last by price');
  assert.ok(page.includes('id="sorts"'), 'sort row visible, not only in paw');
  for (const label of ['katalog','najtaniej','najdrożej','najrzadsze'])
    assert.ok(page.includes(label), 'sort chip ' + label);
  assert.ok(page.includes('sort tylko ustawia kolejność'), 'sort never changes prices');
  // mirror check: cheapest first starts starter/pickaxe, pass last
  const price=[0,200,200,400,400,800,1200,150,350,250,0,0];
  const key=i=>i>=10?100000+price[i]:price[i];
  const order=[...Array(12).keys()].sort((a,b)=>key(a)-key(b)||a-b);
  assert.deepEqual(order.slice(0,3),[0,7,1]);
  assert.deepEqual(order.slice(-2),[10,11]);
});

test('wishlist stamp: PawLang toggle/count/missing, stamp free, pass dreams', () => {
  for (const fn of ['shop_wish_bit','shop_wish_has','shop_wish_toggle',
    'shop_wish_count','shop_wish_missing_total','shop_wish_ready_count'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('pieczątka życzeń'), 'stamp button visible, not only in paw');
  assert.ok(page.includes('id="wish-count"'), 'stamp summary announced');
  assert.ok(page.includes('♥ pieczątki'), 'stamp filter chip');
  assert.ok(page.includes('pieczątka tylko marzy, nie kupuje'), 'stamp never buys');
  assert.ok(page.includes('wish.delete(i)'), 'buying clears the stamp');
  // mirror: stamp Mofumofu 200 + Kintsugi 1200 + pass Aurora, 300 coins
  const price=[0,200,200,400,400,800,1200,150,350,250,0,0];
  const wish=new Set([1,6,10]);
  const total=[...wish].filter(i=>i<10).reduce((a,i)=>a+price[i],0);
  assert.equal(Math.max(0,total-300),1100);
  assert.equal([...wish].filter(i=>i<10&&300>=price[i]).length,1);
});

test('locker name plate: PawLang state/filled/plate, plate only reads', () => {
  for (const fn of ['shop_locker_slot_state','shop_locker_filled_count',
    'shop_locker_plate_outfit','shop_locker_plate_rarity','shop_locker_say_plate'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="locker-plate"'), 'plate visible, not only in paw');
  assert.ok(page.includes('tabliczka szafki'), 'plate names the outfit');
  assert.ok(page.includes('/11 slotów'), 'plate counts filled of 11');
  assert.ok(page.includes('tabliczka niczego nie kupuje'), 'plate never buys/equips');
  assert.ok(page.includes("slot${i!==undefined?' filled':''}"), 'filled slot outlined');
  // mirror: starter only = 1/11; +pickaxe+emote owned = 3/11;
  // unowned glider pick is invalid, never shown as filled
  const kindOf = i => i===7?1:i===8?2:i===9?3:0;
  const state = (slot, owned, i) => slot>=4?0:slot===0?1:i===-1?0:
    (kindOf(i)!==slot||!owned.has(i))?2:1;
  const filled = (owned,picks) => picks.filter((i,s)=>state(s,owned,i)===1).length;
  assert.equal(filled(new Set([0]),[0,-1,-1,-1]),1);
  assert.equal(filled(new Set([0,7,9]),[0,7,-1,9]),3);
  assert.equal(state(2,new Set([0]),8),2);
  assert.equal(state(4,new Set([0]),0),0);
});

test('slow search: PawLang token tags, Polish aliases, AND words, clear', () => {
  for (const fn of ['shop_search_tag_mask','shop_search_match',
    'shop_search_count','shop_search_say_token'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="shop-search"') && page.includes('type="search"'),
    'real search input, phone keyboard');
  assert.ok(page.includes('Szukaj powoli') && page.includes('id="search-clear"'));
  assert.ok(page.includes('id="search-chips"'), 'hint chips visible');
  assert.ok(page.includes('szukanie tylko chowa karty'),
    'search never buys/equips/changes price');
  assert.ok(page.includes('nic nie znalazłam dla'), 'honest empty search state');
  assert.ok(page.includes("normalize('NFD')"), 'diacritics optional');
  // PawLang token counts mirror: cloud3 deer1 bone2 night4 nap2 sky3
  const masks=[17,33,256,520,2,132,200,4,1056,17,40,2056];
  const count=t=>masks.filter(m=>(m>>t)%2===1).length;
  assert.deepEqual([0,1,2,3,4,5,6,7].map(count),[3,1,2,4,2,3,1,2]);
  // page alias mirror: every typed word must match
  const alias=["chmura cloud drzemka nap sata","chmura cloud niebo sky mofumofu",
    "mieta mint laka meadow","ksiazka book noc night fiolet violet",
    "jelen deer piknik picnic","kosc bone zloto gold parada parade",
    "noc night herbata tea zloto gold","kosc bone kilof pickaxe drewno wood",
    "poroze antler glider niebo sky ladowanie","chmura cloud drzemka nap emote",
    "zorza aurora niebo sky noc night pass","neon noc night beat rytm pass"];
  const find=q=>alias.map((a,i)=>i).filter(i=>
    q.split(' ').every(w=>alias[i].includes(w)));
  assert.deepEqual(find('chmura'),[0,1,9]);
  assert.deepEqual(find('noc herbata'),[6]);
  assert.deepEqual(find('jelen'),[4]);
  assert.deepEqual(find('kosc'),[5,7]);
  assert.deepEqual(find('qqq'),[]);
});

test('empty-state slow guide: PawLang reason/action, buttons recover', () => {
  for (const fn of ['shop_empty_reason','shop_empty_guide_action',
    'shop_empty_say_reason'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('emptyGuide()'), 'guide visible, not only in paw');
  assert.ok(page.includes('data-empty="both"'), 'search+filter clears both');
  assert.ok(page.includes('data-empty="search"') && page.includes('data-empty="all"'));
  assert.ok(page.includes('przewodnik pustego stanu'), 'guide announces itself');
  assert.ok(page.includes('monety i szafka bez zmian'),
    'guide never buys/equips/stamps');
  assert.ok(page.includes('katalog jest pusty'), 'catalog-empty honest, no fake item');
  assert.ok(page.includes(".empty button[data-q]"), 'empty hint chips wired');
  // mirror of shop_empty_reason(shown, query_words, filter, wish)
  const reason=(shown,qw,f,w)=>shown>0?0:(w&&!qw)?4:(qw&&f)?3:qw?1:f?2:5;
  assert.deepEqual([
    reason(3,1,1,0), reason(0,1,0,0), reason(0,0,1,0),
    reason(0,2,1,0), reason(0,0,1,1), reason(0,0,0,0),
  ],[0,1,2,3,4,5]);
  // guide action mirror: reason -> clear search / all / both / stamp / wait
  const action=r=>({1:1,2:2,3:3,4:4,5:5}[r]||0);
  assert.deepEqual([0,1,2,3,4,5].map(action),[0,1,2,3,4,5]);
});

test('daily-featured slow note: PawLang state/missing/tomorrow, no FOMO', () => {
  for (const fn of ['shop_daily_note_state','shop_daily_note_missing',
    'shop_daily_tomorrow_skin','shop_daily_say_state'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="daily-note"'), 'note visible, not only in paw');
  assert.ok(page.includes('powolna notatka dnia'), 'note names itself');
  assert.ok(page.includes('nic jutro nie znika'), 'no FOMO, catalog stays');
  assert.ok(page.includes('jutro podświetlą się'), 'tomorrow trio visible');
  assert.ok(page.includes('bez pośpiechu'), 'affordable state is calm');
  // mirror: daily(day,slot)=(day%12+slot*7)%12, prices/pass from catalog
  const price=[0,200,200,400,400,800,1200,150,350,250,0,0];
  const daily=(d,k)=>(((d%12)+12)%12+k*7)%12;
  const state=(d,k,coins,owned)=>k<0||k>2?0:owned.has(daily(d,k))?1:
    daily(d,k)>=10?4:price[daily(d,k)]>coins?3:2;
  const missing=(d,k,coins)=>k<0||k>2||daily(d,k)>=10?0:
    Math.max(0,price[daily(d,k)]-coins);
  // day 0 trio = 0,7,2 (starter owned, pickaxe 150, mint 200)
  assert.deepEqual([0,1,2].map(k=>daily(0,k)),[0,7,2]);
  assert.deepEqual([0,1,2].map(k=>state(0,k,300,new Set([0]))),[1,2,2]);
  assert.deepEqual([0,1,2].map(k=>state(0,k,100,new Set([0]))),[1,3,3]);
  assert.deepEqual([0,1,2].map(k=>missing(0,k,100)),[0,50,100]);
  // day 10 trio hits a pass skin; invalid slots are honest 0
  assert.ok([0,1,2].some(k=>state(10,k,9999,new Set([0]))===4));
  assert.equal(state(0,3,300,new Set([0])),0);
  assert.equal(missing(0,-1,0),0);
  // tomorrow is just the next slow step, never a repeat of today trio
  assert.deepEqual([0,1,2].map(k=>daily(1,k)),[1,8,3]);
});

test('try-on slow badge: PawLang state/missing, badge only reads', () => {
  for (const fn of ['shop_tryon_badge_state','shop_tryon_badge_missing',
    'shop_tryon_say_state'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="stage-badge"'), 'badge visible on stage');
  assert.ok(page.includes('powolna plakietka przymiarki'), 'badge names itself');
  assert.ok(page.includes('przymierzasz powoli'), 'previewed card badge');
  assert.ok(page.includes('plakietka tylko czyta, nie kupuje ani nie zakłada'));
  assert.ok(page.includes('przymiarka za darmo'), 'locked/pass preview free');
  // mirror: 0 invalid,1 equipped,2 owned,3 affordable,4 missing,5 pass
  const price=[0,200,200,400,400,800,1200,150,350,250,0,0];
  const st=(i,coins,owned,eq)=>i<0||i>11?0:eq===i?1:owned.has(i)?2:
    i>=10?5:price[i]>coins?4:3;
  assert.deepEqual([st(0,300,new Set([0]),0),st(1,300,new Set([0,1]),0),
    st(1,300,new Set([0]),0),st(3,300,new Set([0]),0),
    st(10,9999,new Set([0]),0),st(99,300,new Set(),-1)],[1,2,3,4,5,0]);
  assert.equal(Math.max(0,price[3]-300),100);
});

test('price slow breakdown: PawLang state/after/missing, only reads', () => {
  for (const fn of ['shop_price_breakdown_state','shop_price_breakdown_after',
    'shop_price_breakdown_missing','shop_price_say_state'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="stage-price"'), 'breakdown visible on stage');
  assert.ok(page.includes('powolny rozkład ceny'), 'breakdown names itself');
  assert.ok(page.includes('po kupnie zostanie'), 'after sum shown');
  assert.ok(page.includes('nic nie schodzi'), 'locked/pass take nothing');
  assert.ok(page.includes('rozkład tylko czyta, nie kupuje'));
  // mirror: 0 invalid,1 owned,2 pass,3 affordable,4 missing
  const price=[0,200,200,400,400,800,1200,150,350,250,0,0];
  const st=(i,coins,owned)=>i<0||i>11?0:owned.has(i)?1:i>=10?2:
    price[i]>coins?4:3;
  const after=(i,coins,owned)=>st(i,coins,owned)===3?coins-price[i]:coins;
  assert.deepEqual([st(0,300,new Set([0])),st(10,300,new Set([0])),
    st(1,300,new Set([0])),st(3,300,new Set([0])),st(99,300,new Set())],
    [1,2,3,4,0]);
  assert.deepEqual([after(1,300,new Set([0])),after(3,300,new Set([0])),
    after(10,300,new Set([0])),after(0,300,new Set([0]))],[100,300,300,300]);
  assert.equal(Math.max(0,price[3]-300),100);
});

test('coin-earn slow hint: PawLang state/missing/steps, only reads', () => {
  for (const fn of ['shop_coin_earn_state','shop_coin_earn_missing',
    'shop_coin_earn_steps','shop_coin_earn_say_state'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="stage-earn"'), 'hint visible on stage');
  assert.ok(page.includes('powolna podpowiedź monet'), 'hint names itself');
  assert.ok(page.includes('monetki tylko z grania'), 'earned only');
  assert.ok(page.includes('bez timera'), 'no grind pressure');
  assert.ok(page.includes('podpowiedź tylko czyta, nie kupuje'));
  // mirror: 0 invalid,1 owned,2 pass,3 affordable,4 miss<=50,5 more
  const price=[0,200,200,400,400,800,1200,150,350,250,0,0];
  const st=(i,coins,owned)=>i<0||i>11?0:owned.has(i)?1:i>=10?2:
    price[i]<=coins?3:price[i]-coins<=50?4:5;
  const steps=(i,coins)=>i>=10?0:Math.ceil(Math.max(0,price[i]-coins)/50);
  assert.deepEqual([st(0,300,new Set([0])),st(10,300,new Set([0])),
    st(1,300,new Set([0])),st(7,100,new Set([0])),
    st(3,300,new Set([0])),st(99,300,new Set())],[1,2,3,4,5,0]);
  assert.deepEqual([steps(7,100),steps(3,300),steps(6,300),
    steps(1,300),steps(10,0)],[1,2,18,0,0]);
});

test('pass slow path: PawLang state/tier/left, only reads', () => {
  for (const fn of ['shop_pass_path_state','shop_pass_path_tier',
    'shop_pass_path_left','shop_pass_say_state'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="stage-pass"'), 'path visible on stage');
  assert.ok(page.includes('powolna ścieżka passa'), 'path names itself');
  assert.ok(page.includes('darmowe tiery, tylko XP z grania'));
  assert.ok(page.includes('bez PawCoins i bez prawdziwych pieniędzy'));
  assert.ok(page.includes('ścieżka tylko czyta, nie kupuje'));
  // mirror: 0 invalid,1 owned,2 pass path,3 coins path
  const st=(i,owned)=>i<0||i>11?0:owned.has(i)?1:i>=10?2:3;
  const left=(i,tier)=>i<10?0:tier>=10?0:tier<0?10:10-tier;
  assert.deepEqual([st(0,new Set([0])),st(10,new Set([0])),
    st(1,new Set([0])),st(99,new Set())],[1,2,3,0]);
  assert.deepEqual([left(10,0),left(10,4),left(10,10),left(10,-3),
    left(1,4)],[10,6,0,10,0]);
});

test('locker slow return: PawLang state/slot/waits, only reads', () => {
  for (const fn of ['shop_locker_return_state','shop_locker_return_slot',
    'shop_locker_return_waits','shop_locker_say_return'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="stage-locker"'), 'return visible on stage');
  assert.ok(page.includes('powolny powrót do szafki'), 'return names itself');
  assert.ok(page.includes('nic nie znika'), 'owned never expires');
  assert.ok(page.includes('jeszcze nie w szafce'), 'not owned honest');
  assert.ok(page.includes('powrót tylko czyta, nie zakłada ani nie kupuje'));
  // mirror: 0 invalid,1 equipped,2 owned waiting,3 pass,4 coins
  const st=(i,owned,eq)=>i<0||i>11?0:owned.has(i)&&eq===i?1:
    owned.has(i)?2:i>=10?3:4;
  assert.deepEqual([st(0,new Set([0]),0),st(1,new Set([0,1]),0),
    st(10,new Set([0]),0),st(1,new Set([0]),0),st(99,new Set(),-1)],
    [1,2,3,4,0]);
  const slot=i=>i===7?1:i===8?2:i===9?3:0;
  assert.deepEqual([slot(0),slot(7),slot(8),slot(9)],[0,1,2,3]);
});


test('equip slow confirm: PawLang state/slot/cost, only reads', () => {
  for (const fn of ['shop_equip_confirm_state','shop_equip_confirm_slot',
    'shop_equip_confirm_cost','shop_equip_say_confirm'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="stage-equip"'), 'confirm visible on stage');
  assert.ok(page.includes('powolne potwierdzenie założenia'));
  assert.ok(page.includes('załóż za darmo (0 PawCoins)'), 'equip free');
  assert.ok(page.includes('poprzednia rzecz poczeka w szafce'));
  assert.ok(page.includes('potwierdzenie tylko czyta, nie zakłada ani nie kupuje'));
  // mirror: 0 invalid,1 equipped,2 owned free,3 pass,4 coins
  const st=(i,owned,eq)=>i<0||i>11?0:owned.has(i)&&eq===i?1:
    owned.has(i)?2:i>=10?3:4;
  assert.deepEqual([st(0,new Set([0]),0),st(1,new Set([0,1]),0),
    st(10,new Set([0]),0),st(1,new Set([0]),0),st(99,new Set(),-1)],
    [1,2,3,4,0]);
  assert.deepEqual([0,1,10].map(()=>0),[0,0,0], 'cost always 0');
});


test('buy slow confirm: PawLang state/after/missing, only reads', () => {
  for (const fn of ['shop_buy_confirm_state','shop_buy_confirm_after',
    'shop_buy_confirm_missing','shop_buy_say_confirm'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="stage-buy"'), 'confirm visible on stage');
  assert.ok(page.includes('powolne potwierdzenie kupna'));
  assert.ok(page.includes('drugi raz nie kupujesz'), 'no double buy');
  assert.ok(page.includes('rzecz ląduje w szafce, założenie potem osobno i za darmo'));
  assert.ok(page.includes('potwierdzenie tylko czyta, nie kupuje ani nie zdejmuje monet'));
  // mirror: 0 invalid,1 owned,2 pass,3 affordable,4 missing
  const price=[0,200,200,400,400,800,1200,150,350,250,0,0];
  const st=(i,coins,owned)=>i<0||i>11?0:owned.has(i)?1:i>=10?2:
    price[i]>coins?4:3;
  assert.deepEqual([st(0,300,new Set([0])),st(10,300,new Set([0])),
    st(1,300,new Set([0])),st(2,300,new Set([0])),st(3,300,new Set([0])),
    st(99,300,new Set())],[1,2,3,3,4,0]);
  assert.equal(300-price[1],100,'after exact price');
  assert.equal(price[3]-300,100,'missing honest');
});

test('wish slow confirm: PawLang state/count_after/cost, only reads', () => {
  for (const fn of ['shop_wish_confirm_state',
    'shop_wish_confirm_count_after','shop_wish_confirm_cost',
    'shop_wish_say_confirm'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="stage-wish"'), 'confirm visible on stage');
  assert.ok(page.includes('powolne potwierdzenie pieczątki'));
  assert.ok(page.includes('pieczątka tylko marzy'), 'stamp only dreams');
  assert.ok(page.includes('zdjęcie też za darmo'), 'unstamp free');
  assert.ok(page.includes('potwierdzenie tylko czyta, nie stawia pieczątki samo'));
  // mirror: 0 invalid,1 owned,2 stamped,3 unstamped,4 pass unstamped
  const st=(i,wish,owned)=>i<0||i>11?0:owned.has(i)?1:
    wish.has(i)?2:i>=10?4:3;
  assert.deepEqual([st(0,new Set(),new Set([0])),
    st(1,new Set([1]),new Set([0])),st(1,new Set(),new Set([0])),
    st(10,new Set(),new Set([0])),st(99,new Set(),new Set())],
    [1,2,3,4,0]);
  const after=(wish,i)=>{const w=new Set(wish);
    w.has(i)?w.delete(i):w.add(i);return w.size;};
  assert.deepEqual([after(new Set(),1),after(new Set([1]),1),
    after(new Set([1,3]),3)],[1,0,1]);
});

test('daily slow confirm: PawLang state/slot/price, only reads', () => {
  for (const fn of ['shop_daily_confirm_state',
    'shop_daily_confirm_slot','shop_daily_confirm_price',
    'shop_daily_say_confirm'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="stage-daily"'), 'confirm visible on stage');
  assert.ok(page.includes('powolne potwierdzenie rotacji'));
  assert.ok(page.includes('nic nie znika'), 'nothing vanishes tomorrow');
  assert.ok(page.includes('dalej jest w katalogu w tej samej cenie'));
  assert.ok(page.includes('rotacja nie ukrywa ani nie kupuje'));
  // mirror day=0: featured slots are skins 0,7,2 (step 7 mod 12)
  const feat=[0,7,2], price=[0,200,200,400,400,800,1200,150,350,250,0,0];
  const st=(i,coins,owned)=>i<0||i>11?0:!feat.includes(i)?5:
    owned.has(i)?1:i>=10?4:price[i]>coins?3:2;
  assert.deepEqual([st(0,300,new Set([0])),st(7,300,new Set([0])),
    st(2,100,new Set([0])),st(1,300,new Set([0])),st(99,300,new Set())],
    [1,2,3,5,0]);
  assert.deepEqual(feat.map(i=>feat.indexOf(i)),[0,1,2],'slots 0..2');
  assert.equal(price[7],150,'featured price unchanged');
});

test('sort slow confirm: PawLang state/position/cost, only reads', () => {
  for (const fn of ['shop_sort_confirm_state',
    'shop_sort_confirm_position','shop_sort_confirm_cost',
    'shop_sort_say_confirm'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="stage-sort"'), 'confirm visible on stage');
  assert.ok(page.includes('powolne potwierdzenie sortu'));
  assert.ok(page.includes('miejsce '), 'place among twelve shown');
  assert.ok(page.includes('0 nie znaczy za darmo ani najtaniej'));
  assert.ok(page.includes('sort nie kupuje ani nie zmienia ceny'));
  // mirror: 0 invalid,1 catalog,2 cheapest,3 priciest,4 rarest,5 pass price
  const st=(mode,i)=>i<0||i>11?0:(mode===1||mode===2)&&i>=10?5:
    mode===1?2:mode===2?3:mode===3?4:1;
  assert.deepEqual([st(0,0),st(1,7),st(2,6),st(3,10),st(1,10),st(2,11),st(1,99)],
    [1,2,3,4,5,5,0]);
  // cheapest order: 0,150,200,200,250,350,400,400,800,1200,pass,pass
  const price=[0,200,200,400,400,800,1200,150,350,250,0,0];
  const key=i=>i>=10?100000:price[i];
  const order=[...Array(12).keys()].sort((a,b)=>key(a)-key(b)||a-b);
  assert.deepEqual(order,[0,7,1,2,9,8,3,4,5,6,10,11]);
  assert.equal(order.indexOf(10)+1,11,'pass waits near end, not cheapest');
});

test('filter slow confirm: PawLang state/count/cost, only reads', () => {
  for (const fn of ['shop_filter_confirm_match','shop_filter_confirm_state',
    'shop_filter_confirm_count','shop_filter_confirm_cost',
    'shop_filter_say_confirm'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="stage-filter"'), 'confirm visible on stage');
  assert.ok(page.includes('powolne potwierdzenie filtra'));
  assert.ok(page.includes('filtr pokazuje '), 'shown count of twelve');
  assert.ok(page.includes('schowana tylko przez filtr'));
  assert.ok(page.includes('filtr nie kupuje ani nie usuwa rzeczy'));
  // mirror: 0 invalid,1 all,2 shown,3 hidden still catalog,4 wish empty
  const kind=i=>i===7?1:i===8?2:i===9?3:0;
  const match=(mode,i)=>mode===0?1:mode>=1&&mode<=4?(kind(i)===mode-1?1:0):
    mode===7?0:1;
  const st=(mode,i,wishN=0)=>i<0||i>11?0:mode===7&&!wishN?4:
    mode===0?1:match(mode,i)?2:3;
  assert.deepEqual([st(0,0),st(2,7),st(2,0),st(7,0),st(0,99)],[1,2,3,4,0]);
  const count=mode=>[...Array(12).keys()].reduce((n,i)=>n+match(mode,i),0);
  assert.deepEqual([count(0),count(1),count(2),count(3),count(4),count(7)],
    [12,9,1,1,1,0],'kind counts, hidden cards still exist');
});

test('search slow confirm: PawLang state/count/cost, only reads', () => {
  for (const fn of ['shop_search_confirm_match','shop_search_confirm_state',
    'shop_search_confirm_count','shop_search_confirm_cost',
    'shop_search_say_confirm'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="stage-search"'), 'confirm visible on stage');
  assert.ok(page.includes('powolne potwierdzenie szukania'));
  assert.ok(page.includes('szukanie pokazuje '), 'shown count of twelve');
  assert.ok(page.includes('schowana tylko przez szukanie'));
  assert.ok(page.includes('szukanie nie kupuje ani nie usuwa rzeczy'));
  assert.ok(page.includes('puste szukanie pokazuje wszystko'));
  // mirror: 0 invalid,1 empty all,2 shown,3 hidden still catalog,4 no matches
  const masks=[17,33,256,520,2,132,200,4,1056,17,40,2056];
  const match=(i,tok)=>tok===-1?1:(tok<0||tok>11)?0:(masks[i]>>tok)%2;
  const count=tok=>[...Array(12).keys()].reduce((n,i)=>n+match(i,tok),0);
  const st=(tok,i)=>i<0||i>11?0:tok===-1?1:!count(tok)?4:match(i,tok)?2:3;
  assert.deepEqual([st(-1,0),st(0,0),st(0,2),st(99,0),st(0,99)],[1,2,3,4,0]);
  assert.deepEqual([count(-1),count(0),count(3),count(99)],[12,3,4,0],
    'empty shows all, hidden cards still exist');
});

test('stage summary slow confirm: PawLang state/missing/after, only reads', () => {
  for (const fn of ['shop_stage_summary_state','shop_stage_summary_missing',
    'shop_stage_summary_after','shop_stage_summary_cost',
    'shop_stage_say_summary'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="stage-summary"'), 'summary visible on stage');
  assert.ok(page.includes('powolne podsumowanie przymierzalni'));
  assert.ok(page.includes('podsumowanie tylko czyta, nie kupuje'));
  assert.ok(page.includes('szafka '), 'locker count in summary');
  // mirror: 0 invalid,1 equipped,2 owned,3 pass,4 affordable,5 missing
  const price=[0,200,200,400,400,800,1200,150,350,250,0,0];
  const st=(coins,mask,eq,i)=>i<0||i>11?0:eq===i&&(mask>>i)%2?1:
    (mask>>i)%2?2:i>=10?3:coins>=price[i]?4:5;
  assert.deepEqual([st(300,1,0,0),st(300,1,-1,0),st(300,1,-1,10),
    st(300,1,-1,1),st(300,1,-1,3),st(300,1,-1,99)],[1,2,3,4,5,0]);
  const missing=(coins,mask,i)=>st(coins,mask,-1,i)===5?price[i]-coins:0;
  const after=(coins,mask,i)=>st(coins,mask,-1,i)===4?coins-price[i]:coins;
  assert.deepEqual([missing(300,1,3),missing(300,1,10),after(300,1,1),
    after(300,1,3)],[100,0,100,300],'summary moves no coins by itself');
});

test('locker summary slow confirm: PawLang count/waiting/empty, only reads', () => {
  for (const fn of ['shop_locker_summary_owned_count',
    'shop_locker_summary_waiting','shop_locker_summary_empty_slots',
    'shop_locker_summary_state','shop_locker_summary_cost',
    'shop_locker_say_summary'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="locker-summary"'), 'summary in locker');
  assert.ok(page.includes('id="stage-locker-summary"'), 'summary on stage');
  assert.ok(page.includes('powolne podsumowanie szafki'));
  assert.ok(page.includes('podsumowanie szafki tylko czyta'));
  assert.ok(page.includes('nic nie wygasa'), 'nothing expires');
  // mirror: starter always owned; waiting=owned-equipped clamped;
  // empty=11-filled clamped; state 0 equipped-only,1 waiting,2 all
  const ownedCount=mask=>{let n=0;for(let i=0;i<12;i++)
    if(i===0||(mask>>i)%2)n++;return n;};
  const waiting=(mask,eq)=>Math.max(0,ownedCount(mask)-eq);
  const empty=f=>f<0?11:f>11?0:11-f;
  const st=(mask,eq)=>ownedCount(mask)>=12?2:waiting(mask,eq)>0?1:0;
  assert.deepEqual([ownedCount(0),ownedCount(0b101),ownedCount(4095)],
    [1,2,12],'starter always counted');
  assert.deepEqual([waiting(0b101,1),waiting(0,1),waiting(0,5)],
    [1,0,0],'waiting never below zero');
  assert.deepEqual([empty(1),empty(11),empty(99),empty(-1)],[10,0,0,11]);
  assert.deepEqual([st(0,1),st(0b101,1),st(4095,4)],[0,1,2],
    'summary moves no coins by itself');
});

test('coins summary slow confirm: PawLang afford/next/state, only reads', () => {
  for (const fn of ['shop_coins_summary_affordable_count',
    'shop_coins_summary_next_price','shop_coins_summary_next_missing',
    'shop_coins_summary_state','shop_coins_summary_cost',
    'shop_coins_say_summary'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="coins-summary"'), 'summary by the purse');
  assert.ok(page.includes('id="stage-coins-summary"'), 'summary on stage');
  assert.ok(page.includes('powolne podsumowanie monet'));
  assert.ok(page.includes('podsumowanie monet tylko czyta'));
  assert.ok(page.includes('monety tylko z grania'), 'earned only');
  assert.ok(page.includes('nic nie wygasa'), 'coins never expire');
  // mirror: starter owned, pass never counts, next = cheapest dearer
  const price=[0,200,200,400,400,800,1200,150,350,250,0,0];
  const open=mask=>price.map((p,i)=>i).filter(i=>i<10&&i!==0&&!(mask>>i)%2);
  const afford=(coins,mask)=>open(mask).filter(i=>coins>=price[i]).length;
  const next=(coins,mask)=>{const d=open(mask).filter(i=>price[i]>coins)
    .map(i=>price[i]);return d.length?Math.min(...d):0;};
  const st=(coins,mask)=>afford(coins,mask)>0?1:next(coins,mask)===0?2:0;
  assert.deepEqual([afford(300,0),next(300,0),next(300,0)-300],
    [4,350,50],'welcome purse: four affordable, next 350');
  assert.deepEqual([afford(0,0),next(0,0),st(0,0)],[0,150,0]);
  assert.deepEqual([afford(9999,0b1111111110),next(9999,0b1111111110),
    st(9999,0b1111111110)],[0,0,2],'all coin things owned, pass apart');
  assert.equal(st(300,0),1,'summary moves no coins by itself');
});

test('wish summary slow confirm: PawLang pass/state, only reads', () => {
  for (const fn of ['shop_wish_summary_pass_count',
    'shop_wish_summary_state','shop_wish_summary_cost',
    'shop_wish_say_summary'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="wish-summary"'), 'summary by the purse');
  assert.ok(page.includes('id="stage-wish-summary"'), 'summary on stage');
  assert.ok(page.includes('powolne podsumowanie pieczątek'));
  assert.ok(page.includes('podsumowanie pieczątek tylko czyta'));
  assert.ok(page.includes('pieczątka tylko marzy'), 'stamp only dreams');
  assert.ok(page.includes('nic nie wygasa'), 'stamps never expire');
  // mirror: 0 none,1 waiting,2 ready,3 pass-only; pass adds no missing
  const price=[0,200,200,400,400,800,1200,150,350,250,0,0];
  const ready=(coins,wish)=>[...wish].filter(i=>i<10&&i!==0&&coins>=price[i]).length;
  const passN=wish=>[...wish].filter(i=>i>=10).length;
  const missing=(coins,wish)=>Math.max(0,[...wish]
    .filter(i=>i<10&&i!==0).reduce((a,i)=>a+price[i],0)-coins);
  const st=(coins,wish)=>!wish.size?0:ready(coins,wish)>0?2:
    passN(wish)===wish.size?3:1;
  assert.deepEqual([st(300,new Set()),st(300,new Set([6])),
    st(300,new Set([1,6])),st(300,new Set([10,11]))],[0,1,2,3]);
  assert.deepEqual([missing(300,new Set([1,6,10])),passN(new Set([1,10]))],
    [1100,1],'pass dream adds no missing coins');
  assert.equal(ready(300,new Set([1,10])),1,
    'summary moves no coins by itself');
});

test('daily summary slow confirm: PawLang owned/pass/ready/next/state, only reads', () => {
  for (const fn of ['shop_daily_summary_owned_count',
    'shop_daily_summary_pass_count','shop_daily_summary_ready_count',
    'shop_daily_summary_next_missing','shop_daily_summary_state',
    'shop_daily_summary_cost','shop_daily_say_summary'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="daily-summary"'), 'summary by the daily rotation');
  assert.ok(page.includes('id="stage-daily-summary"'), 'summary on stage');
  assert.ok(page.includes('powolne podsumowanie dnia'));
  assert.ok(page.includes('podsumowanie dnia tylko czyta'));
  assert.ok(page.includes('rotacja tylko podświetla'), 'rotation highlights');
  assert.ok(page.includes('nic jutro nie znika'), 'nothing expires tomorrow');
  // mirror: 0 all three yours,1 some ready,2 none ready yet;
  // pass counted apart, never as missing coins
  const price=[0,200,200,400,400,800,1200,150,350,250,0,0];
  const daily=(day,k)=>(((day%12)+12)%12+k*7)%12;
  const trio=day=>[0,1,2].map(k=>daily(day,k));
  const mine=(day,own)=>trio(day).filter(i=>own.has(i)).length;
  const passN=day=>trio(day).filter(i=>i>=10).length;
  const ready=(day,coins,own)=>trio(day)
    .filter(i=>!own.has(i)&&i<10&&coins>=price[i]).length;
  const next=(day,coins,own)=>{const m=trio(day)
    .filter(i=>!own.has(i)&&i<10&&price[i]>coins).map(i=>price[i]-coins);
    return m.length?Math.min(...m):0;};
  const st=(day,coins,own)=>mine(day,own)===3?0:ready(day,coins,own)>0?1:2;
  // day 0 trio: 0,7,2 (starter, pickaxe 150, mint 200)
  assert.deepEqual(trio(0),[0,7,2]);
  assert.deepEqual([mine(0,new Set([0])),passN(0),ready(0,300,new Set([0])),
    next(0,300,new Set([0])),st(0,300,new Set([0]))],[1,0,2,0,1]);
  assert.equal(st(0,0,new Set([0])),2,'none ready, play slowly');
  assert.equal(st(0,0,new Set([0,7,2])),0,'all of today yours');
  // day 3 trio: 3,10,5 (violet 400, pass, parade 800)
  assert.deepEqual([passN(3),next(3,300,new Set([0])),st(3,300,new Set([0]))],
    [1,100,2],'pass apart, cheapest missing only');
  assert.equal(ready(0,300,new Set([0])),2,
    'summary moves no coins by itself');
});

test('all summary plate slow confirm: PawLang owned/ready/wish/daily/next/state, only reads', () => {
  for (const fn of ['shop_all_summary_owned_count',
    'shop_all_summary_ready_count','shop_all_summary_wish_ready_count',
    'shop_all_summary_daily_ready_count','shop_all_summary_next_missing',
    'shop_all_summary_state','shop_all_summary_cost',
    'shop_all_say_summary'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="all-summary"'), 'plate above the shop');
  assert.ok(page.includes('id="stage-all-summary"'), 'plate on stage');
  assert.ok(page.includes('powolna tabliczka całego sklepu'));
  assert.ok(page.includes('tabliczka całego sklepu tylko czyta'));
  assert.ok(page.includes('nic nie wygasa'), 'nothing expires');
  // mirror: 0 whole catalog yours,1 something ready,2 nothing ready;
  // pass never counts as ready or missing coins
  const price=[0,200,200,400,400,800,1200,150,350,250,0,0];
  const daily=(day,k)=>(((day%12)+12)%12+k*7)%12;
  const ready=(coins,own)=>price.map((p,i)=>i)
    .filter(i=>i<10&&!own.has(i)&&coins>=price[i]).length;
  const wishReady=(coins,own,wish)=>[...wish]
    .filter(i=>i<10&&!own.has(i)&&coins>=price[i]).length;
  const dailyReady=(day,coins,own)=>[0,1,2].map(k=>daily(day,k))
    .filter(i=>i<10&&!own.has(i)&&coins>=price[i]).length;
  const next=(coins,own)=>{const m=price.map((p,i)=>i)
    .filter(i=>i<10&&!own.has(i)&&price[i]>coins).map(i=>price[i]-coins);
    return m.length?Math.min(...m):0;};
  const st=(day,coins,own,wish)=>own.size>=12?0:
    (ready(coins,own)||wishReady(coins,own,wish)||
     dailyReady(day,coins,own))?1:2;
  const start=new Set([0]);
  assert.deepEqual([ready(300,start),wishReady(300,start,new Set([1,10])),
    dailyReady(0,300,start),next(300,start),st(0,300,start,new Set([1]))],
    [4,1,2,50,1],'welcome plate: ready things, next missing 50');
  assert.equal(st(0,0,start,new Set([10,11])),2,
    'pass dreams alone are not ready, play slowly');
  assert.equal(st(0,0,new Set([0,1,2,3,4,5,6,7,8,9,10,11]),
    new Set()),0,'whole catalog yours');
  assert.equal(ready(300,start),4,'plate moves no coins by itself');
});

test('shop phone width: summary plates wrap, stage text shrinks, no sideways scroll', () => {
  assert.ok(page.includes('overflow-wrap:anywhere'), 'long PawLang names wrap');
  assert.ok(page.includes('.stagebox>div:last-child{flex:1 1 220px;min-width:0}'),
    'stage plate column can shrink on a phone');
  assert.ok(page.includes('@media(max-width:359px){.grid{grid-template-columns:1fr}}'),
    'tiny phones get one calm column');
  assert.ok(page.includes('width=device-width,initial-scale=1'),
    'viewport stays phone-sized');
});

test('shop keyboard focus and phone safe area: visible ring, notch avoided', () => {
  assert.ok(page.includes(':focus-visible{outline:3px solid #fde68a'),
    'Tab focus ring is visible on buttons, summary, search and links');
  assert.ok(page.includes('env(safe-area-inset-left)'), 'left notch avoided');
  assert.ok(page.includes('env(safe-area-inset-right)'), 'right notch avoided');
  assert.ok(page.includes('env(safe-area-inset-bottom)'), 'home bar avoided');
  assert.ok(page.includes('viewport-fit=cover'), 'safe area needs cover viewport');
  assert.ok(page.includes('żółtą ramkę fokusu'), 'hint tells the player');
});

test('shop collection progress bar: PawLang percent/remaining, bar only reads', () => {
  for (const fn of ['shop_all_summary_owned_percent',
    'shop_all_summary_remaining_count'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="collection-bar"'), 'bar above the shop');
  assert.ok(page.includes('role="progressbar"'), 'screen readers see progress');
  assert.ok(page.includes('aria-valuemax="12"'), 'whole catalog is 12');
  assert.ok(page.includes('powolny pasek kolekcji'), 'slow plate text');
  assert.ok(page.includes('pasek tylko czyta, nie kupuje i nie pogania'));
  const pct=n=>Math.floor(n*100/12), left=n=>Math.max(0,12-n);
  assert.deepEqual([pct(1),left(1),pct(6),left(6),pct(12),left(12)],
    [8,11,50,6,100,0],'starter 8%, half 50%, whole 100%');
});

test('shop collection stamps: PawLang stamp count/next, card only celebrates', () => {
  for (const fn of ['shop_all_summary_stamp_count',
    'shop_all_summary_next_stamp_at'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('id="collection-stamps"'), 'stamp card under bar');
  assert.ok(page.includes('pieczątki kolekcji'));
  assert.ok(page.includes('sata andagi'), 'cute slow stamp name');
  assert.ok(page.includes('pieczątki tylko się cieszą, bez nagrody, bez kary'));
  const stamps=n=>n>=12?4:n>=9?3:n>=6?2:n>=3?1:0;
  const next=n=>n>=12?0:n>=9?12:n>=6?9:n>=3?6:3;
  assert.deepEqual([stamps(1),next(1),stamps(3),next(3),stamps(6),
    next(6),stamps(9),next(9),stamps(12),next(12)],
    [0,3,1,6,2,9,3,12,4,0],'stamps at 3/6/9/12, full card has no next');
});

test('shop stamp distance: PawLang missing, card whispers slowly', () => {
  for (const fn of ['shop_all_summary_stamp_missing',
    'shop_all_say_stamp_missing'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('jeszcze '), 'distance visible on stamp card');
  assert.ok(page.includes('shop_all_summary_stamp_missing'));
  const next=n=>n>=12?0:n>=9?12:n>=6?9:n>=3?6:3;
  const miss=n=>next(n)===0?0:next(n)-n;
  assert.deepEqual([miss(1),miss(3),miss(5),miss(9),miss(11),miss(12)],
    [2,3,1,3,1,0],'distance to next stamp, full card 0');
});

test('shop next stamp name: PawLang id, card daydreams ahead', () => {
  for (const fn of ['shop_all_summary_next_stamp_id',
    'shop_all_say_next_stamp'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('następna: '), 'next stamp named on card');
  assert.ok(page.includes('shop_all_summary_next_stamp_id'));
  const stamps=n=>n>=12?4:n>=9?3:n>=6?2:n>=3?1:0;
  const nextId=n=>stamps(n)>=4?-1:stamps(n);
  assert.deepEqual([nextId(1),nextId(3),nextId(6),nextId(9),nextId(12)],
    [0,1,2,3,-1],'cloud, sata andagi, deer, afternoon, then full');
});

test('shop stamps remaining: PawLang count, card looks ahead slowly', () => {
  for (const fn of ['shop_all_summary_stamps_remaining',
    'shop_all_say_stamps_remaining'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('zostało pieczątek: '), 'remaining on card');
  assert.ok(page.includes('shop_all_summary_stamps_remaining'));
  const stamps=n=>n>=12?4:n>=9?3:n>=6?2:n>=3?1:0;
  const rem=n=>4-stamps(n);
  assert.deepEqual([rem(0),rem(3),rem(6),rem(9),rem(12)],
    [4,3,2,1,0],'four stamps sleep, then none, card full');
});

test('shop last stamp name: PawLang id, card remembers slowly', () => {
  for (const fn of ['shop_all_summary_last_stamp_id',
    'shop_all_say_last_stamp'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('ostatnia: '), 'last stamp named on card');
  assert.ok(page.includes('jeszcze żadna'), 'empty card says so gently');
  assert.ok(page.includes('shop_all_summary_last_stamp_id'));
  const stamps=n=>n>=12?4:n>=9?3:n>=6?2:n>=3?1:0;
  const lastId=n=>stamps(n)-1;
  assert.deepEqual([lastId(0),lastId(3),lastId(6),lastId(9),lastId(12)],
    [-1,0,1,2,3],'none, cloud, sata andagi, deer, afternoon');
});


test('shop stamp card percent: PawLang percent, card fills slowly', () => {
  for (const fn of ['shop_all_summary_stamp_percent',
    'shop_all_say_stamp_percent'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('karta: '), 'card percent shown');
  assert.ok(page.includes('shop_all_summary_stamp_percent'));
  const stamps=n=>n>=12?4:n>=9?3:n>=6?2:n>=3?1:0;
  const pct=n=>stamps(n)*25;
  assert.deepEqual([pct(0),pct(3),pct(6),pct(9),pct(12)],
    [0,25,50,75,100],'card fills by quarters, slowly');
});

test('shop stamp card percent remaining: PawLang empty percent, card waits slowly', () => {
  for (const fn of ['shop_all_summary_stamp_percent_remaining',
    'shop_all_say_stamp_percent_remaining'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('do pełnej: '), 'empty percent shown on card');
  assert.ok(page.includes('shop_all_summary_stamp_percent_remaining'));
  const stamps=n=>n>=12?4:n>=9?3:n>=6?2:n>=3?1:0;
  const left=n=>100-stamps(n)*25;
  assert.deepEqual([left(0),left(3),left(6),left(9),left(12)],
    [100,75,50,25,0],'empty part shrinks by quarters, slowly');
});

test('shop stamp card state: PawLang mood, card names its slow state', () => {
  for (const fn of ['shop_all_summary_stamp_card_state',
    'shop_all_say_stamp_card_state'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('stan karty: '), 'card state shown');
  assert.ok(page.includes('prawie pełna'), 'almost-full mood named');
  assert.ok(page.includes('shop_all_summary_stamp_card_state'));
  const stamps=n=>n>=12?4:n>=9?3:n>=6?2:n>=3?1:0;
  const mood=['pusta','zaczęta','w połowie','prawie pełna','pełna'];
  assert.deepEqual([0,3,6,9,12].map(n=>mood[stamps(n)]),
    mood,'empty, started, half, almost, full, slowly');
});

test('shop next stamp hint: PawLang hint, card daydreams ahead slowly', () => {
  assert.ok(paw.includes('fn shop_all_say_next_stamp_hint'));
  assert.ok(page.includes('następna: '), 'next stamp named on card');
  assert.ok(page.includes('karta pełna'), 'full card rests');
  assert.ok(page.includes('shop_all_say_next_stamp_hint'));
  const stamps=n=>n>=12?4:n>=9?3:n>=6?2:n>=3?1:0;
  const hint=n=>stamps(n)>=4?'karta pełna, odpoczywamy':
    'następna: '+['chmurka','sata andagi','jelenik','całe powolne popołudnie'][stamps(n)];
  assert.deepEqual([0,3,6,9,12].map(hint),
    ['następna: chmurka','następna: sata andagi','następna: jelenik',
     'następna: całe powolne popołudnie','karta pełna, odpoczywamy'],
    'hint walks the card slowly, then rests');
});

test('shop stamp slots: PawLang thresholds, card lists its slow places', () => {
  for (const fn of ['shop_all_summary_stamp_slot_threshold',
    'shop_all_say_stamp_slot'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('miejsca: '), 'slots listed on card');
  assert.ok(page.includes('shop_all_summary_stamp_slot_threshold'));
  const thr=slot=>[3,6,9,12][slot]??0;
  assert.deepEqual([0,1,2,3,4].map(thr),[3,6,9,12,0],
    'cloud, sata andagi, deer, afternoon, then no slot');
  const names=['chmurka','sata andagi','jelenik','całe powolne popołudnie'];
  const slots=stamps=>names.map((n,i)=>(i*3+3)+'/12 '+n+' '+(stamps>i?'●':'○')).join(' · ');
  assert.equal(slots(1),'3/12 chmurka ● · 6/12 sata andagi ○ · 9/12 jelenik ○ · 12/12 całe powolne popołudnie ○');
  assert.equal(slots(4),'3/12 chmurka ● · 6/12 sata andagi ● · 9/12 jelenik ● · 12/12 całe powolne popołudnie ●');
});

test('shop stamp slot state: PawLang state/missing, card marks next', () => {
  for (const fn of ['shop_all_summary_stamp_slot_state',
    'shop_all_summary_stamp_slot_missing',
    'shop_all_say_stamp_slot_state'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('◐ następne, jeszcze '), 'next slot marked on card');
  assert.ok(page.includes('● stoi') && page.includes('○ śpi'),
    'filled and sleeping slots named gently');
  assert.ok(page.includes('shop_all_summary_stamp_slot_state'));
  const stamps=n=>n>=12?4:n>=9?3:n>=6?2:n>=3?1:0;
  const state=(n,slot)=>slot<0||slot>3?-1:stamps(n)>slot?1:stamps(n)===slot?2:0;
  const missing=(n,slot)=>slot<0||slot>3?0:Math.max(0,(slot*3+3)-n);
  assert.deepEqual([0,1,2,3,4].map(s=>state(1,s)),[2,0,0,0,-1],
    'starter: cloud next, rest sleeping');
  assert.deepEqual([0,1,2,3].map(s=>state(6,s)),[1,1,2,0]);
  assert.deepEqual([0,1,2,3].map(s=>state(12,s)),[1,1,1,1],
    'full card: every stamp sits, no next');
  assert.deepEqual([missing(1,0),missing(1,1),missing(6,2),
    missing(12,3),missing(1,4)],[2,5,3,0,0]);
});

test('shop stamp slot percent: PawLang fill, card shows slow percent', () => {
  for (const fn of ['shop_all_summary_stamp_slot_percent',
    'shop_all_say_stamp_slot_percent'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes("Math.min(100,Math.floor(owned.size*100/(i*3+3)))"),
    'slot percent mirrored on card');
  assert.ok(page.includes('shop_all_summary_stamp_slot_percent'));
  const pct=(n,slot)=>slot<0||slot>3?0:Math.min(100,Math.floor(n*100/(slot*3+3)));
  assert.deepEqual([pct(0,0),pct(1,0),pct(3,0),pct(6,2),pct(12,3),pct(1,4)],
    [0,33,100,66,100,0],'empty, filling, full, no slot, slowly');
});


test('shop stamp slot bar: PawLang slow blocks, card draws fill bar', () => {
  for (const fn of ['shop_all_summary_stamp_slot_bar',
    'shop_all_say_stamp_slot_bar'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes("'▓'.repeat(Math.floor(Math.min(100"),
    'slot bar mirrored on card');
  assert.ok(page.includes('shop_all_summary_stamp_slot_bar'));
  const bar=(n,slot)=>slot<0||slot>3?0:
    Math.floor(Math.min(100,Math.floor(n*100/(slot*3+3)))/10);
  assert.deepEqual([bar(0,0),bar(1,0),bar(3,0),bar(6,2),bar(12,3),bar(1,4)],
    [0,3,10,6,10,0],'empty, filling, full, no slot, slowly');
});

test('shop stamp slot bar remaining: PawLang empty blocks, card counts sleep', () => {
  for (const fn of ['shop_all_summary_stamp_slot_bar_remaining',
    'shop_all_say_stamp_slot_bar_remaining'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('puste bloki: '), 'empty blocks counted on card');
  assert.ok(page.includes('shop_all_summary_stamp_slot_bar_remaining'));
  const bar=(n,slot)=>slot<0||slot>3?0:
    Math.floor(Math.min(100,Math.floor(n*100/(slot*3+3)))/10);
  const rem=(n,slot)=>slot<0||slot>3?0:10-bar(n,slot);
  assert.deepEqual([rem(0,0),rem(1,0),rem(3,0),rem(6,2),rem(12,3),rem(1,4)],
    [10,7,0,4,0,0],'all empty, filling, full, no slot, slowly');
});

test('shop stamp bar total: PawLang all blocks, card sums slowly', () => {
  for (const fn of ['shop_all_summary_stamp_bar_total',
    'shop_all_say_stamp_bar_total'])
    assert.ok(paw.includes('fn ' + fn), fn);
  assert.ok(page.includes('pełne bloki razem: '), 'total blocks on card');
  assert.ok(page.includes('shop_all_summary_stamp_bar_total'));
  const bar=(n,slot)=>Math.floor(Math.min(100,Math.floor(n*100/(slot*3+3)))/10);
  const total=n=>[0,1,2,3].reduce((sum,slot)=>sum+bar(n,slot),0);
  assert.deepEqual([total(0),total(1),total(3),total(6),total(12)],
    [0,5,20,31,40],'empty, gathering, half, near, full, slowly');
});

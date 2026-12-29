// Optional integration test. Serve this repo on 127.0.0.1:8176, then run
// node tools/playtest.mjs with Playwright and Chromium installed.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const origin = 'http://127.0.0.1:8176';
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
  args: ['--enable-unsafe-swiftshader', '--no-sandbox']
});
const errors = [];
const context = await browser.newContext({ viewport: {width:320,height:568}, hasTouch:true, isMobile:true });
const page = await context.newPage();
page.setDefaultTimeout(45000);
page.on('pageerror', e => { errors.push(e.message); console.error(e.message); });

// Place the first pickup or ball deterministically. All collision checks, rewards,
// saves and renderers are the game's own. No test hooks ship on the live pages.
const fixtures = {
  '/snake/': ["function startGame(){reset();", "function startGame(){reset();appleCell={x:snake[0].x+1,z:snake[0].z};"],
  '/puppy/': ["bones.forEach(placeBone);", "bones.forEach(placeBone);bones[0].golden=false;bones[0].group.position.set(0,1,14);"],
  '/modes/hybrid-3d.js': ["bone=freeCell(4);", "bone={x:-6,z:4};"],
  '/modes/rocket-3d.js': ["resetMatch();\nrequestAnimationFrame(frame);",
    "resetMatch();state.phase='play';state.you=4;ball.pos.set(0,1.2,-46);requestAnimationFrame(frame);"],
  '/modes/battle-royale-3d.js': ["window.__br3d={", "window.__br3d={eliminate,"]
};
await context.route('**/*',async route=>{
  const url=new URL(route.request().url());
  if(url.origin!==origin)return route.abort();
  const fixture=fixtures[url.pathname];
  if(!fixture)return route.continue();
  const response=await route.fetch();
  const source=await response.text();
  assert.ok(source.includes(fixture[0]),url.pathname);
  await route.fulfill({response,body:source.replace(...fixture)});
});
const go=path=>page.goto(origin+path,{waitUntil:'domcontentloaded'});
const save=()=>page.evaluate(()=>JSON.parse(localStorage.pawverse));
const tap=selector=>page.locator(selector).first().tap();
const noOverflow=async selector=>{
  const sizes=await page.locator(selector).evaluateAll(els=>els.filter(el=>el.scrollWidth>el.clientWidth+1)
    .map(el=>[el.id||el.className,el.scrollWidth,el.clientWidth]));
  assert.deepEqual(sizes,[]);
};
try {
  await go('/?shop=pass&lang=pl');
  await page.waitForFunction(()=>window.pawverseState && document.querySelector('[data-claim]'));
  await noOverflow('html,#shop-panel,.tier-row');
  assert.match(await page.innerText('#shop-panel'),/Karnety/);
  await tap('[data-pass=puppy]');
  await tap('[data-claim="free:1"]');
  await tap('header button:text-is("EN")');
  assert.match(await page.innerText('#shop-panel'),/Passes/);
  await page.evaluate(()=>pawverseSkin('#7dd3fc'));
  assert.deepEqual((await save()).passes.puppy.claimedFree,[1]);
  console.log('OK world + PL/EN + shop + skin');

  await go('/modes/lobby.html?pass=rocket&lang=pl&demo=pass&cosmetics=demo');
  await page.waitForSelector('.pass-hero');
  assert.equal((await save()).coins,300);
  assert.match(await page.innerText('.pass-hero'),/200 XP do poziomu 2/);
  await noOverflow('html,#panel,.pass-grid,.rw-tile,.pass-preview,.pass-hero');
  await tap('[onclick="toggleAutoClaim()"]');
  const other=await context.newPage();
  await other.goto(origin+'/save.js');
  await other.evaluate(async()=>{(await import('/shop.js')).awardProgress('rocket',195)});
  await page.waitForFunction(()=>document.querySelector('.pass-hero')?.textContent.includes('5 XP do poziomu'));
  await other.close();
  await tap('#lang');
  await page.waitForFunction(()=>document.documentElement.lang==='en'&&document.querySelector('.pass-hero'));
  assert.match(await page.innerText('.pass-hero'),/5 XP to level 2/);
  console.log('OK lobby + two tabs + demo links + language switch');

  await go('/modes/rocket-paw.html');
  await page.waitForFunction(()=>window.rocketState?.().phase==='over');
  const rocket=await save();
  assert.equal(rocket.modeXp.rocket,320);
  assert.equal(rocket.coins,382);
  assert.deepEqual(rocket.passes.rocket.claimedFree,[1,2]);
  console.log('OK Rocket fifth goal + win + auto-claim');

  await go('/modes/hybrid.html?lang=pl&speed=fast');
  await page.waitForFunction(()=>window.hybridState?.().fast);
  await tap('[data-dir="1,0"]');
  // Turn on the correct frame, even when touch dispatch takes longer than a tick.
  await page.waitForFunction(()=>{
    if(hybridState().head.x!==4)return false;
    document.querySelector('[data-dir="0,-1"]').dispatchEvent(new PointerEvent('pointerdown'));
    return true;
  });
  await page.waitForFunction(()=>hybridState().over);
  assert.equal((await save()).modeXp.puppy,10);
  assert.equal((await save()).bones,1);
  console.log('OK Hybrid touch + pickup + game over');

  await go('/puppy/?diff=hard&lang=pl');
  await page.waitForFunction(()=>window.__gameBooted);
  await tap('#startbtn');
  await page.waitForFunction(()=>JSON.parse(localStorage.pawverse).bones===2);
  assert.equal((await save()).modeXp.puppy,15);
  console.log('OK Puppygirl start + pickup');

  await go('/snake/?mode=classic&speed=fast&lang=en');
  await page.waitForFunction(()=>window.__gameBooted&&JSON.parse(localStorage.pawverse).modeXp.snake>=5);
  console.log('OK Snake start + apple');

  await go('/modes/lobby.html?mode=br&queue=fast&lang=en');
  await tap('[data-sel=build] .selbtn');
  await tap('[data-sel=build] [role=radio]:has-text("Zero Build")');
  await tap('[data-sel=party] .selbtn');
  await tap('[data-sel=party] [role=radio]:has-text("Duos")');
  await tap('#ready');
  await page.waitForURL('**/battle-royale.html?**',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>!!window.__br3d);
  assert.match(page.url(),/members=1(&|$)/);
  const br=await page.evaluate(()=>{
    const g=window.__br3d;
    g.player.phase='ground';
    g.player.pos.set(0,0,0);
    g.buildWall();
    const enemies=g.bots.filter(b=>!b.teammate);
    for(const bot of enemies.slice(1))bot.alive=false;
    g.eliminate(enemies[0]);
    return [g.ZERO_BUILD,g.PARTY,g.builds.length,g.over];
  });
  assert.deepEqual(br,[true,2,0,true]);
  assert.equal((await save()).modeXp.br,115);
  assert.equal((await save()).stats.top5,1);
  console.log('OK lobby queue + BR Zero Build + duo victory');

  await go('/modes/lobby.html?tab=quests&lang=pl');
  await tap('[onclick*="claimQuest(\'top5\'"]');
  await page.reload();
  await page.waitForSelector('.quest');
  assert.equal((await save()).modeXp.br,215);
  assert.deepEqual((await save()).questClaimed,['top5']);
  assert.equal(await page.locator('[onclick*="claimQuest(\'top5\'"]').isDisabled(),true);
  for(const width of [320,390,768,1280]){
    await page.setViewportSize({width,height:width===320?568:800});
    for(const tab of ['pass','locker','shop','quests']){
      await page.evaluate(id=>show(id),tab);
      await noOverflow('html,#panel,.pass-grid,.rw-tile,.pass-preview,.pass-hero');
    }
  }
  assert.deepEqual(errors,[]);
  console.log('OK persistent quest + pass, locker, shop and quest layouts at 320/390/768/1280px');
} finally {
  await browser.close();
}

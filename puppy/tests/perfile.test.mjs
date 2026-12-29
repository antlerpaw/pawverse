import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERFILE_MODES,NEW_ERA_IDS,NEW_ERA_LABEL,isNewEraMode} from '../modes-perfile.js';
import {PVJ_MODES} from '../pvj-modes.js';

test('rewritten Puppygirl modes are long separate rules files',()=>{
  assert.equal(PERFILE_MODES.length,409);
  assert.equal(new Set(PERFILE_MODES.map(m=>m.system.kind)).size,409);
  for(const m of PERFILE_MODES){
    assert.ok(PVJ_MODES.some(x=>x.id===m.id),m.id);
    assert.ok(m.rules.objective.length>40&&m.rules.win.length>40&&m.rules.lose.length>40&&m.rules.special.length>120,m.id);
    const src=fs.readFileSync(new URL('../modes/'+m.id+'.js',import.meta.url),'utf8');
    assert.ok(src.length>1400,m.id+' long file');
    assert.ok(!src.includes('\u2014'),'no em dash');
  }
});

test('new era category is exactly the rewritten modes, old stay in browse all',()=>{
  assert.equal(NEW_ERA_LABEL,'New era handcrafted');
  assert.deepEqual(NEW_ERA_IDS,PERFILE_MODES.map(m=>m.id));
  assert.ok(NEW_ERA_IDS.every(id=>isNewEraMode(id)));
  assert.ok(isNewEraMode('classic'));
  assert.ok(isNewEraMode('tiny-herd'));
  assert.ok(isNewEraMode('mountain-hut-soup'));
  assert.ok(isNewEraMode('fire-station-bell-drill'));
  assert.ok(isNewEraMode('bicycle-shop-truing-stand'));
  assert.ok(isNewEraMode('weather-station-anemometer'));
  assert.ok(isNewEraMode('fire-lookout-smoke-watch'));
  assert.ok(isNewEraMode('cinema-projection-booth'));
  assert.ok(isNewEraMode('narrowboat-winter-canal'));
  assert.ok(isNewEraMode('perfumery-first-blend'));
  assert.ok(isNewEraMode('seed-vault-deep-door') && isNewEraMode('cableway-station-snow') && isNewEraMode('ropewalk-long-shift'));
  assert.ok(isNewEraMode('cableway-station-snow'));
  assert.ok(isNewEraMode('ropewalk-long-shift'));
  assert.ok(isNewEraMode('cooperage-barrel-roll') && isNewEraMode('cranberry-bog-flood'));
  assert.ok(isNewEraMode('hazel-coppice-winter') && isNewEraMode('sled-workshop-runners'));
  assert.ok(isNewEraMode('candle-dipping-rack') && isNewEraMode('winter-apiary-check'));
  assert.ok(isNewEraMode('orchard-pruning-ladder') && isNewEraMode('puppet-backstage-strings'));
  assert.ok(isNewEraMode('summit-weather-log') && isNewEraMode('icebreaking-tug-channel'));
  assert.ok(isNewEraMode('bird-ringing-dawn') && isNewEraMode('botanical-glasshouse-round'));
  assert.ok(isNewEraMode('submarine-dry-dock') && isNewEraMode('salt-mine-gallery'));
  assert.ok(isNewEraMode('opera-stage-rigging') && isNewEraMode('forge-quench-bucket'));
  assert.ok(isNewEraMode('grain-elevator-silo') && isNewEraMode('vineyard-cellar-barrels'));
  assert.ok(isNewEraMode('level-crossing-keeper') && isNewEraMode('alpine-cheese-dairy'));
  assert.ok(isNewEraMode('vinyl-pressing-plant') && isNewEraMode('theatre-costume-store'));
  assert.ok(isNewEraMode('river-otter-survey') && isNewEraMode('night-fish-auction'));
  assert.ok(isNewEraMode('photo-conservation-lab') && isNewEraMode('seed-bank-vault'));
  assert.ok(isNewEraMode('pilot-boat-night-run') && isNewEraMode('sourdough-bakery-dawn'));
  assert.ok(isNewEraMode('ice-ferry-dawn-crossing') && isNewEraMode('bookshop-cat-loft'));
  assert.ok(isNewEraMode('signal-box-night') && isNewEraMode('violin-maker-workshop'));
  assert.ok(isNewEraMode('cable-car-depot') && isNewEraMode('shell-museum-archive'));
  assert.ok(isNewEraMode('rocket-assembly-hangar') && isNewEraMode('puppet-theatre-backstage'));
  assert.ok(isNewEraMode('wool-dyeing-shed') && isNewEraMode('butterfly-house-dawn'));
  assert.ok(isNewEraMode('sail-loft-attic') && isNewEraMode('tapestry-restoration-studio'));
  assert.ok(isNewEraMode('narrow-gauge-engine-shed') && isNewEraMode('ice-sculpture-freezer-hall'));
  assert.ok(isNewEraMode('orchid-greenhouse') && isNewEraMode('harvest-threshing-barn'));
  assert.ok(isNewEraMode('apiary-honey-house') && isNewEraMode('alpine-rescue-dog-kennel'));
  assert.ok(isNewEraMode('harbor-crane-cab') && isNewEraMode('desert-caravan-well-house') && isNewEraMode('bamboo-grove-tea-pavilion') && isNewEraMode('seaplane-hangar-dock') && isNewEraMode('lavender-distillery-barn') && isNewEraMode('mollusc-shell-archive') && isNewEraMode('old-robot-museum') && isNewEraMode('night-ferry-terminal') && isNewEraMode('juniper-smokehouse') && isNewEraMode('falconry-mews-courtyard') && isNewEraMode('ice-core-library-vault') && isNewEraMode('antique-map-conservation-vault') && isNewEraMode('comet-photography-darkroom') && isNewEraMode('magnet-fishing-river-dock') && isNewEraMode('willow-basket-weaving-barn') && isNewEraMode('dry-stone-walling-field-school') && isNewEraMode('rowing-shell-boathouse-loft') && isNewEraMode('marquetry-veneer-press-room') && isNewEraMode('gyrocompass-calibration-bench') && isNewEraMode('salt-evaporation-pan-boardwalk') && isNewEraMode('quill-pen-cutting-desk') && isNewEraMode('viola-da-gamba-string-bench') && isNewEraMode('campanology-rope-splicing-tower') && isNewEraMode('wind-chime-tuning-porch') && isNewEraMode('willow-basket-soaking-pit') && isNewEraMode('reed-organ-tuning-room') && isNewEraMode('charcoal-kiln-watch-camp') && isNewEraMode('seed-vault-germination-lab') && isNewEraMode('hemp-ropewalk-loft') && isNewEraMode('ice-carousel-carving-bay') && isNewEraMode('bellfoundry-mould-pit') && isNewEraMode('narrowboat-signwriting-dock') && isNewEraMode('flax-retting-pond-bank') && isNewEraMode('peat-bog-boardwalk-station') && isNewEraMode('glass-bead-lampwork-bench') && isNewEraMode('compass-needle-magnetising-shed') && isNewEraMode('glass-armonica-bowl-loft') && isNewEraMode('ondes-martenot-wave-loft') && isNewEraMode('trautonium-wire-loft'));
  assert.equal(PVJ_MODES.length,409);
  const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert.ok(html.includes('value="all"'));
  assert.ok(html.includes('buildNewEraProps'));
  for(const m of PERFILE_MODES) assert.ok(html.includes("kind==='"+m.system.kind+"'"),m.system.kind);
  const propsSection=html.slice(html.indexOf('function buildNewEraProps'),html.indexOf('buildNewEraProps();'));
  for(const m of PERFILE_MODES) assert.ok(propsSection.includes("kind==='"+m.system.kind+"'"),'props for '+m.system.kind);
});

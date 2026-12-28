import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PVJ_MODES, NEW_ERA_IDS, NEW_ERA_LABEL, isNewEraMode } from '../pvj-modes.js';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('browse all modes is paginated at 24 per page', () => {
  assert.match(html, /const PAGE_SIZE = 24/);
  for (const id of ['modepager','pageprev','pagenext','pageinfo','pagejump','pagego','dailybtn','randombtn']) {
    assert.ok(html.includes(`id="${id}"`), `missing #${id}`);
  }
  assert.ok(Math.ceil(PVJ_MODES.length / 24) > 1, 'catalog spans multiple pages');
  assert.match(html, /browseList\.slice\(browsePage \* PAGE_SIZE/);
});

test('new era handcrafted is a separate category', () => {
  assert.equal(NEW_ERA_LABEL, 'New era handcrafted');
  assert.equal(NEW_ERA_IDS.length, 396);
  assert.ok(NEW_ERA_IDS.every(id => isNewEraMode(id) && PVJ_MODES.some(m => m.id === id)));
  assert.ok(isNewEraMode('classic') && isNewEraMode('tiny-herd') && isNewEraMode('mountain-hut-soup') && isNewEraMode('fire-station-bell-drill') && isNewEraMode('weather-station-anemometer') && isNewEraMode('fire-lookout-smoke-watch') && isNewEraMode('cinema-projection-booth') && isNewEraMode('narrowboat-winter-canal') && isNewEraMode('perfumery-first-blend') && isNewEraMode('seed-vault-deep-door') && isNewEraMode('cableway-station-snow') && isNewEraMode('ropewalk-long-shift') && isNewEraMode('cooperage-barrel-roll') && isNewEraMode('cranberry-bog-flood') && isNewEraMode('hazel-coppice-winter') && isNewEraMode('sled-workshop-runners') && isNewEraMode('candle-dipping-rack') && isNewEraMode('winter-apiary-check') && isNewEraMode('orchard-pruning-ladder') && isNewEraMode('puppet-backstage-strings') && isNewEraMode('summit-weather-log') && isNewEraMode('icebreaking-tug-channel') && isNewEraMode('bird-ringing-dawn') && isNewEraMode('botanical-glasshouse-round') && isNewEraMode('submarine-dry-dock') && isNewEraMode('salt-mine-gallery') && isNewEraMode('opera-stage-rigging') && isNewEraMode('forge-quench-bucket') && isNewEraMode('grain-elevator-silo') && isNewEraMode('vineyard-cellar-barrels') && isNewEraMode('level-crossing-keeper') && isNewEraMode('alpine-cheese-dairy') && isNewEraMode('vinyl-pressing-plant') && isNewEraMode('theatre-costume-store') && isNewEraMode('river-otter-survey') && isNewEraMode('night-fish-auction') && isNewEraMode('photo-conservation-lab') && isNewEraMode('seed-bank-vault') && isNewEraMode('pilot-boat-night-run') && isNewEraMode('sourdough-bakery-dawn') && isNewEraMode('ice-ferry-dawn-crossing') && isNewEraMode('bookshop-cat-loft') && isNewEraMode('signal-box-night') && isNewEraMode('violin-maker-workshop') && isNewEraMode('cable-car-depot') && isNewEraMode('shell-museum-archive') && isNewEraMode('rocket-assembly-hangar') && isNewEraMode('puppet-theatre-backstage') && isNewEraMode('wool-dyeing-shed') && isNewEraMode('butterfly-house-dawn') && isNewEraMode('sail-loft-attic') && isNewEraMode('tapestry-restoration-studio') && isNewEraMode('narrow-gauge-engine-shed') && isNewEraMode('ice-sculpture-freezer-hall') && isNewEraMode('orchid-greenhouse') && isNewEraMode('harvest-threshing-barn') && isNewEraMode('apiary-honey-house') && isNewEraMode('alpine-rescue-dog-kennel') && isNewEraMode('harbor-crane-cab') && isNewEraMode('desert-caravan-well-house') && isNewEraMode('bamboo-grove-tea-pavilion') && isNewEraMode('seaplane-hangar-dock') && isNewEraMode('lavender-distillery-barn') && isNewEraMode('mollusc-shell-archive') && isNewEraMode('old-robot-museum') && isNewEraMode('night-ferry-terminal') && isNewEraMode('juniper-smokehouse') && isNewEraMode('falconry-mews-courtyard') && isNewEraMode('ice-core-library-vault') && isNewEraMode('antique-map-conservation-vault') && isNewEraMode('comet-photography-darkroom') && isNewEraMode('magnet-fishing-river-dock') && isNewEraMode('willow-basket-weaving-barn') && isNewEraMode('dry-stone-walling-field-school') && isNewEraMode('rowing-shell-boathouse-loft') && isNewEraMode('marquetry-veneer-press-room') && isNewEraMode('gyrocompass-calibration-bench') && isNewEraMode('salt-evaporation-pan-boardwalk') && isNewEraMode('quill-pen-cutting-desk') && isNewEraMode('viola-da-gamba-string-bench') && isNewEraMode('campanology-rope-splicing-tower') && isNewEraMode('wind-chime-tuning-porch') && isNewEraMode('willow-basket-soaking-pit') && isNewEraMode('reed-organ-tuning-room') && !isNewEraMode('charcoal-kiln-watch-camp'));
  assert.match(html, /value="new-era"/);
  assert.match(html, /NEW ERA/);
  assert.match(html, /value="all"/);
});

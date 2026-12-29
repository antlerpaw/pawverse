import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {initialChess,legalMoves,applyChessMove,bestChessMove,
  squareFromHead,squareName,kindOf,HYBRID_KINDS,makeMathQuestion,MATH_QUESTIONS} from '../hybrid-3d.js';

const sq=s=>'abcdefgh'.indexOf(s[0])+(+s[1]-1)*8;
function play(st,a,b){
  const m=legalMoves(st).find(x=>x.from===sq(a)&&x.to===sq(b));
  assert.ok(m,a+' to '+b+' is legal');
  return applyChessMove(st,m);
}

test('chess starts with 20 legal white moves',()=>{
  const st=initialChess();
  assert.equal(legalMoves(st,'w').length,20);
  assert.equal(st.board.filter(Boolean).length,32);
});

test('snake head cell maps to the chess square under it',()=>{
  // near camera bottom left is a1, far top right is h8
  assert.equal(squareName(squareFromHead({x:0,z:20},21)),'a1');
  assert.equal(squareName(squareFromHead({x:20,z:0},21)),'h8');
  assert.equal(squareName(squareFromHead({x:10,z:10},21)),'e4');
});

test('pawn double step, capture and knight moves are legal',()=>{
  const st=initialChess();
  play(st,'e2','e4');play(st,'d7','d5');
  const res=play(st,'e4','d5');
  assert.equal(res.captured,'p');
  assert.deepEqual(st.captured.w,['p']);
  play(st,'g8','f6');
  assert.equal(st.turn,'w');
});

test('illegal moves are not generated and king safety is enforced',()=>{
  const st=initialChess();
  assert.ok(!legalMoves(st,'w').some(m=>m.from===sq('e2')&&m.to===sq('e5')));
  assert.ok(!legalMoves(st,'w').some(m=>m.from===sq('e1')));
  play(st,'f2','f3');play(st,'e7','e5');play(st,'g2','g4');
  const res=play(st,'d8','h4');
  assert.equal(res.status.mate,true);
  assert.equal(res.status.winner,'b');
  assert.equal(legalMoves(st,'w').length,0);
});

test('castling moves king and rook, promotion makes a queen',()=>{
  const st=initialChess();
  play(st,'e2','e4');play(st,'e7','e5');play(st,'g1','f3');
  play(st,'b8','c6');play(st,'f1','c4');play(st,'f8','c5');
  play(st,'e1','g1');
  assert.equal(st.board[sq('g1')].t,'k');
  assert.equal(st.board[sq('f1')].t,'r');
  const st2=initialChess();
  st2.board[sq('a7')]={t:'p',c:'w'};st2.board[sq('a2')]=null;
  st2.board[sq('b8')]=null;st2.board[sq('a8')]=null;
  const res=play(st2,'a7','a8');
  assert.equal(st2.board[sq('a8')].t,'q');
  assert.equal(res.captured,null);
});

test('black engine replies with a legal move',()=>{
  const st=initialChess();
  play(st,'e2','e4');
  const m=bestChessMove(st,'b');
  assert.ok(m&&legalMoves(st,'b').some(x=>x.from===m.from&&x.to===m.to));
});

test('every non-rhythm new era mode has a 3D hybrid map',()=>{
  assert.deepEqual([...new Set(Object.values(HYBRID_KINDS))].sort(),
    [
     'abacus','accordion','aeolianharp','affinage','anemometer','annealing','anttrail','aquaponics','aquatint','archerywind','armillary',
     'astrolabe','auction','audio','avalanche','backsplice','balancepans','ballast','barkliquor',
     'barograph','basketry','batik','beam','bellfounding','bellmethod','besombind','birchtar','blackwork','bobbinlace','bokashi',
     'bolometer','boltrope','bomb','bonsai','bookbinder','boomerang','braille','breakout','breastwheel',
     'brewery','brickmould','bullet','butterchurn','cablestay','calligraphy','calorimeter','calving','cameo','cameraobscura','canallock',
     'canalpaddles','candledippairs','caneweb','canopyflare','capstan','centrifuge','chainmeasure','champleve','changering','charcoalclamp',
     'chess','chocolatetemper','choir','ciderpress','clepsydra','cloisonne','coldframe','collagraph','comet',
     'compostheat','constellation','cooperadze','coppice','coraclepitch','corkstrip','cottongin','coxswain','crevasse','curlingsweep',
     'current','cyanotype','damascene','darkroom','deadreckon','deck','densimeter','dice','digbrush','dilatometer','diorama',
     'divingbell','diviningfork','docking','domeslit','dominotopple','dovecote','dreamcatcher','dropspindle','drydockpump','dryplate','drypoint',
     'drystone','dyemix','ebulliometer','echomoth','eglomise','electroplate','elevator','encaustic','escapement','espalier',
     'espresso','etchbite','falconry','falling','fallow','feltroll','ferryhaul','filigree','firebreak',
     'fireflyjar','firstlayer','fishweir','flaxretting','fletcher','flintknap','floe','fogsignal','foredge',
     'foucault','frescogiornata','fresnel','fretsawpierce','frisketpress','fullingstocks','funicular','furoshiki','galvanometer','geargap',
     'gearmesh','gelbands','glassblow','goko','goldpan','graft','granulation','greenwave','grindstone',
     'guilloche','gyotaku','gyroscope','hairpinlace','harmonics','harmonograph','headway','hedgelaying','heliograph','heliostat','hiveframe','hopcure',
     'hornbook','horncomb','hugelmound','hurdleweave','hygrometer','icecore','iceharvest','icehouse','ikat','ikebana',
     'impossible','indigovat','intaglio','intarsia','irrigation','joker','kaleidoscope','katazome','kelpash','keumboo','kilncones','kintsugi','kipperhang',
     'kite','knitting','kogin','kumihimo','kumiko','ladderheights','lampwork','lastpeg','leadcame','levee',
     'lifostack','limekiln','linotype','lithostone','lockstitch','loom','lostwax','lunardistance','madderdips','magiclantern','magnet',
     'magnetometer','maltfloor','manometer','mapletap','marbling','marionette','marketscale','marquetry','mathkey','maze','metronome','mezzotint','micromosaic','millefiori',
     'millfurrow','mines','mistvents','mokuhanga','mokume','monotype','morsekey','mycebrick','mycelium',
     'nalbinding','nephelometer','nerikomi','netmend','niello','oakumdrive','odometer','oilpress','olla','onggi','organstops',
     'origami','orrery','oscilloscope','osmometer','oven','oysterrelay','packetttl','pantograph','parchmentherse','patedeverre','pcrcycle',
     'peatbank','periscope','perspective','pewtermould','phenakistoscope','pianoroll','pianotune','pietradura','pigmentstop','pinball','pintumbler',
     'planetarium','planimeter','pliqueajour','pluviometer','plysplit','pocket','polarimeter','polelathe','pollinate','pong','portalboss','possess',
     'potatoridge','pottery','pouncecartoon','praxinoscope','pressedflower','pressure','pushback','pyrometer','quench','quernstone',
     'quilling','quillvoice','quipu','rainbarrel','raingarden','reedthatching','reefing','refractometer','reheatwindow','repousse','resurfacer','rheometer',
     'ropebridge','ropewalklay','roundabout','rushlight','rushseat','saddlestitch','saffron','saggarstack','saltpan',
     'sashiko','sawpit','scagliola','scrimshaw','scythepeen','seeddrill','seedstrat','seedtape','seedvaultgerm',
     'seismograph','semaphore','sextant','sgraffito','shadow','shaduf','shearing','sheepdog','shibori','silkreeling',
     'siphonhead','skateedges','slatesplit','sliderule','slingshot','sluice','smoker','snowbridge','snowmaking',
     'soapcure','softground','sokoban','solarstill','solderreflow','sonar','sorting','sourdoughfold','spawnrun','spectrometer','spotlight',
     'sprangframe','staddlestones','steambend','stereoscope','stretch','suminagashi','sundialalign','switchyard','tabletweave','tachometer','tacking','taiko','tapacloth','tarkashi','tatting',
     'teaselnap','temari','tensiometer','thatchspar','thaumatrope','theodolite','theremin','tidalbore','tidegauge','tidemill','tightrope',
     'timeloop','tinsolder','tomatostring','tower','trapunto','treadwheel','trebuchet','triangulate','tuganchor','tuningfork','turbineyaw',
     'turnstile','typewriter','urushi','vent','vermibin','vine','viscometer','waggle','warrenmound',
     'washi','watergild','waxtablet','wheeltyre','wickbed','willowsoak','windmill','windpump','windveer','winnowing',
     'woodengrave','woolcard','zdrag','zoetrope'
    ]);
  assert.equal(Object.keys(HYBRID_KINDS).length,448);
  assert.equal(kindOf('hc-010539-snake-breakout-paddle-queen'),'breakout');
  assert.equal(kindOf('hc-010544-snake-chess-blitz'),'chess');
  assert.equal(kindOf('hc-009684-snake-chess-knight-tour'),'chess');
  assert.equal(kindOf('hc-009686-snake-rhythm-circles'),null);
  assert.equal(kindOf('hc-011058-snake-breakout-ice-palace'),'breakout');
  assert.equal(kindOf('hc-011063-snake-chess-pawn-storm'),'chess');
  // modern mechanics batch: new families, no old family variants
  assert.equal(kindOf('hc-011088-snake-time-loop-ghost'),'timeloop');
  assert.equal(kindOf('hc-011097-snake-portal-boss-phases'),'portalboss');
  assert.equal(kindOf('hc-011099-snake-impossible-geometry'),'impossible');
  assert.equal(kindOf('hc-011100-nowa-era-matematyka-z-kluczem'),'mathkey');
  // hourly batch 2026-12-27: twelve more new families, no variants
  assert.equal(kindOf('hc-011101-snake-orbital-slingshot'),'slingshot');
  assert.equal(kindOf('hc-011105-snake-magnet-polarity-switch'),'magnet');
  assert.equal(kindOf('hc-011110-snake-subway-switchyard'),'switchyard');
  assert.equal(kindOf('hc-011112-snake-shadow-puppet-theatre'),'shadow');
  // hourly batch 2026-12-27 later: twelve more new families, no variants
  assert.equal(kindOf('hc-011113-snake-tidepool-sluice'),'sluice');
  assert.equal(kindOf('hc-011118-snake-pressure-valves'),'pressure');
  assert.equal(kindOf('hc-011121-snake-canal-lock-level'),'canallock');
  assert.equal(kindOf('hc-011124-snake-comet-stardust'),'comet');
  // hourly batch 2026-12-27 night: twelve more new families, no variants
  assert.equal(kindOf('hc-011125-snake-windmill-sail-shadow'),'windmill');
  assert.equal(kindOf('hc-011129-snake-market-scale-exact'),'marketscale');
  assert.equal(kindOf('hc-011132-snake-glacier-calving-crystal'),'calving');
  assert.equal(kindOf('hc-011136-snake-balloon-ballast-band'),'ballast');
  // night swarm 2026-12-27: six more new families, no variants
  assert.equal(kindOf('hc-011137-snake-abacus-bead-columns'),'abacus');
  assert.equal(kindOf('hc-011138-snake-semaphore-flag-code'),'semaphore');
  assert.equal(kindOf('hc-011139-snake-fallow-field-rotation'),'fallow');
  assert.equal(kindOf('hc-011140-snake-trebuchet-release-arc'),'trebuchet');
  assert.equal(kindOf('hc-011141-snake-dye-vat-recipe'),'dyemix');
  assert.equal(kindOf('hc-011142-snake-loom-warp-pattern'),'loom');
  // night swarm 2026-12-27 later: six more new families, no variants
  assert.equal(kindOf('hc-011143-snake-ferry-cable-haul'),'ferryhaul');
  assert.equal(kindOf('hc-011144-snake-curling-sweep-line'),'curlingsweep');
  assert.equal(kindOf('hc-011145-snake-orrery-conjunction'),'orrery');
  assert.equal(kindOf('hc-011146-snake-sourdough-proof-fold'),'sourdoughfold');
  assert.equal(kindOf('hc-011147-snake-accordion-bellows-chord'),'accordion');
  assert.equal(kindOf('hc-011148-snake-tug-anchor-brace'),'tuganchor');
  // night swarm 2026-12-27 08:54: six more new families, no variants
  assert.equal(kindOf('hc-011149-snake-cartographer-triangulation'),'triangulate');
  assert.equal(kindOf('hc-011150-snake-locksmith-pin-tumbler'),'pintumbler');
  assert.equal(kindOf('hc-011151-snake-typewriter-carriage'),'typewriter');
  assert.equal(kindOf('hc-011152-snake-elevator-dispatch'),'elevator');
  assert.equal(kindOf('hc-011153-snake-archaeology-brush-grid'),'digbrush');
  assert.equal(kindOf('hc-011154-snake-origami-fold-sequence'),'origami');
  // night swarm 2026-12-27 09:09: six more new families, no variants
  assert.equal(kindOf('hc-011155-snake-pottery-wheel-centering'),'pottery');
  assert.equal(kindOf('hc-011156-snake-orchard-graft-union'),'graft');
  assert.equal(kindOf('hc-011157-snake-blacksmith-quench-temper'),'quench');
  assert.equal(kindOf('hc-011158-snake-ice-core-drilling'),'icecore');
  assert.equal(kindOf('hc-011159-snake-seismograph-trace-match'),'seismograph');
  assert.equal(kindOf('hc-011160-snake-turnstile-fare-gate'),'turnstile');
  // night swarm 2026-12-27 09:39: six more new families, no variants
  assert.equal(kindOf('hc-011161-snake-glassblower-breath-bubble'),'glassblow');
  assert.equal(kindOf('hc-011162-snake-honey-centrifuge-spin'),'centrifuge');
  assert.equal(kindOf('hc-011163-snake-bookbinder-stitch-signature'),'bookbinder');
  assert.equal(kindOf('hc-011164-snake-choir-chord-stack'),'choir');
  assert.equal(kindOf('hc-011165-snake-auction-bidding-war'),'auction');
  assert.equal(kindOf('hc-011166-snake-wildfire-firebreak-backburn'),'firebreak');
  // night swarm 2026-12-27 09:54: six more new families, no variants
  assert.equal(kindOf('hc-011167-snake-sheepdog-pen-herd'),'sheepdog');
  assert.equal(kindOf('hc-011168-snake-avalanche-probe-search'),'avalanche');
  assert.equal(kindOf('hc-011169-snake-piano-tuner-beat-null'),'pianotune');
  assert.equal(kindOf('hc-011170-snake-roundabout-gap-yield'),'roundabout');
  assert.equal(kindOf('hc-011171-snake-tidal-bore-crest-ride'),'tidalbore');
  assert.equal(kindOf('hc-011172-snake-bonsai-prune-window'),'bonsai');
  // night swarm 2026-12-27 10:24: six more new families, no variants
  assert.equal(kindOf('hc-011173-snake-boomerang-return-arc'),'boomerang');
  assert.equal(kindOf('hc-011174-snake-waggle-dance-decode'),'waggle');
  assert.equal(kindOf('hc-011175-snake-tightrope-lean-balance'),'tightrope');
  assert.equal(kindOf('hc-011176-snake-echo-moth-ping'),'echomoth');
  assert.equal(kindOf('hc-011177-snake-levee-sandbag-plug'),'levee');
  assert.equal(kindOf('hc-011178-snake-ant-trail-scent-graph'),'anttrail');
  // night swarm 2026-12-27 11:24: six more new families, no variants
  assert.equal(kindOf('hc-011179-snake-domino-chain-topple'),'dominotopple');
  assert.equal(kindOf('hc-011180-snake-ikebana-stem-triangle'),'ikebana');
  assert.equal(kindOf('hc-011181-snake-clepsydra-drip-rate'),'clepsydra');
  assert.equal(kindOf('hc-011182-snake-pressed-flower-press'),'pressedflower');
  assert.equal(kindOf('hc-011183-snake-diving-bell-air'),'divingbell');
  assert.equal(kindOf('hc-011184-snake-dreamcatcher-weave'),'dreamcatcher');
  // night swarm 2026-12-27 12:24: six more new families, no variants
  assert.equal(kindOf('hc-011185-snake-satellite-docking-rcs'),'docking');
  assert.equal(kindOf('hc-011186-snake-gel-electrophoresis-bands'),'gelbands');
  assert.equal(kindOf('hc-011187-snake-pcr-thermocycle-stages'),'pcrcycle');
  assert.equal(kindOf('hc-011188-snake-packet-routing-ttl'),'packetttl');
  assert.equal(kindOf('hc-011189-snake-planetarium-dome-align'),'planetarium');
  assert.equal(kindOf('hc-011190-snake-rope-bridge-tension'),'ropebridge');
  // night swarm 2026-12-27 13:16: six more new families, no variants
  assert.equal(kindOf('hc-011191-snake-calligraphy-stroke-order'),'calligraphy');
  assert.equal(kindOf('hc-011192-snake-subway-headway-dispatch'),'headway');
  assert.equal(kindOf('hc-011193-snake-bell-change-ringing'),'changering');
  assert.equal(kindOf('hc-011194-snake-lifo-crate-bay'),'lifostack');
  assert.equal(kindOf('hc-011195-snake-morse-telegraph-key'),'morsekey');
  assert.equal(kindOf('hc-011196-snake-sail-tacking-upwind'),'tacking');
  // hourly swarm 2026-12-27 14:13: six more new families, no variants
  assert.equal(kindOf('hc-011197-snake-foucault-pendulum-pegs'),'foucault');
  assert.equal(kindOf('hc-011198-snake-braille-cell-read'),'braille');
  assert.equal(kindOf('hc-011199-snake-knitting-stitch-pattern'),'knitting');
  assert.equal(kindOf('hc-011200-snake-organ-stop-registration'),'organstops');
  assert.equal(kindOf('hc-011201-snake-green-wave-traffic'),'greenwave');
  assert.equal(kindOf('hc-011202-snake-harmonic-overtone-stack'),'harmonics');
  // night swarm 2026-12-27 14:55: six more new families, no variants
  assert.equal(kindOf('hc-011203-snake-astrolabe-star-altitude'),'astrolabe');
  assert.equal(kindOf('hc-011204-snake-mycelium-nutrient-trade'),'mycelium');
  assert.equal(kindOf('hc-011205-snake-brewery-gravity-ferment'),'brewery');
  assert.equal(kindOf('hc-011206-snake-falconry-lure-recall'),'falconry');
  assert.equal(kindOf('hc-011207-snake-ice-resurfacer-overlap'),'resurfacer');
  assert.equal(kindOf('hc-011208-snake-go-ko-capture'),'goko');
  // swarm 2026-12-27 15:15: six more new families, no variants
  assert.equal(kindOf('hc-011209-snake-fresnel-lens-rotation'),'fresnel');
  assert.equal(kindOf('hc-011210-snake-lockstitch-bobbin-tension'),'lockstitch');
  assert.equal(kindOf('hc-011211-snake-hive-frame-queen-search'),'hiveframe');
  assert.equal(kindOf('hc-011212-snake-funicular-counterbalance'),'funicular');
  assert.equal(kindOf('hc-011213-snake-darkroom-enlarger-exposure'),'darkroom');
  assert.equal(kindOf('hc-011214-snake-cable-stay-tension-tuning'),'cablestay');
  // swarm 2026-12-27 15:29: six more new families, no variants
  assert.equal(kindOf('hc-011215-snake-espresso-extraction-dial-in'),'espresso');
  assert.equal(kindOf('hc-011216-snake-parachute-canopy-flare'),'canopyflare');
  assert.equal(kindOf('hc-011217-snake-wind-turbine-yaw-pitch'),'turbineyaw');
  assert.equal(kindOf('hc-011218-snake-airport-pushback-towbar'),'pushback');
  assert.equal(kindOf('hc-011219-snake-rowing-coxswain-stroke'),'coxswain');
  assert.equal(kindOf('hc-011220-snake-printer-first-layer-bedmesh'),'firstlayer');
  // swarm 2026-12-27 15:54: six more new families, no variants
  assert.equal(kindOf('hc-011221-snake-archery-windage-holdover'),'archerywind');
  assert.equal(kindOf('hc-011222-snake-dead-reckoning-bearing-paces'),'deadreckon');
  assert.equal(kindOf('hc-011223-snake-pulley-zdrag-rescue-haul'),'zdrag');
  assert.equal(kindOf('hc-011224-snake-siphon-crest-prime-flow'),'siphonhead');
  assert.equal(kindOf('hc-011225-snake-seed-stratification-chill-warm'),'seedstrat');
  assert.equal(kindOf('hc-011226-snake-cheese-cave-affinage-rind'),'affinage');
  // swarm 2026-12-27 17:17: six more new families, no variants
  assert.equal(kindOf('hc-011227-snake-tide-gauge-stilling-well'),'tidegauge');
  assert.equal(kindOf('hc-011228-snake-glass-annealing-lehr'),'annealing');
  assert.equal(kindOf('hc-011229-snake-lunar-distance-sight'),'lunardistance');
  assert.equal(kindOf('hc-011230-snake-sail-reefing-gust-front'),'reefing');
  assert.equal(kindOf('hc-011231-snake-paper-marbling-bath'),'marbling');
  assert.equal(kindOf('hc-011232-snake-copper-electroplating-bath'),'electroplate');
  // swarm 2026-12-27 18:13: six more new families, no variants
  assert.equal(kindOf('hc-011233-snake-compost-thermophilic-turn'),'compostheat');
  assert.equal(kindOf('hc-011234-snake-chocolate-temper-crystal-curve'),'chocolatetemper');
  assert.equal(kindOf('hc-011235-snake-aquaponics-nitrogen-cycle'),'aquaponics');
  assert.equal(kindOf('hc-011236-snake-solder-reflow-profile'),'solderreflow');
  assert.equal(kindOf('hc-011237-snake-snowmaking-wet-bulb-window'),'snowmaking');
  assert.equal(kindOf('hc-011238-snake-silk-reeling-cocoon-bath'),'silkreeling');
  // swarm 2026-12-27 19:13: six more new families, no variants
  assert.equal(kindOf('hc-011239-snake-bell-founding-mould-pour'),'bellfounding');
  assert.equal(kindOf('hc-011240-snake-tidal-fish-weir-ebb'),'fishweir');
  assert.equal(kindOf('hc-011241-snake-seed-vault-germination-test'),'seedvaultgerm');
  assert.equal(kindOf('hc-011242-snake-fresco-giornata-wet-plaster'),'frescogiornata');
  assert.equal(kindOf('hc-011243-snake-ropewalk-strand-lay'),'ropewalklay');
  assert.equal(kindOf('hc-011244-snake-reed-thatching-ligger-spar'),'reedthatching');
  // swarm 2026-12-27 20:36: six more new families, no variants
  assert.equal(kindOf('hc-011245-snake-dry-stone-walling-batter-through'),'drystone');
  assert.equal(kindOf('hc-011246-snake-breastshot-waterwheel-head-gate'),'breastwheel');
  assert.equal(kindOf('hc-011247-snake-wool-fulling-stocks-shrink-felt'),'fullingstocks');
  assert.equal(kindOf('hc-011248-snake-icehouse-straw-layers-melt-drain'),'icehouse');
  assert.equal(kindOf('hc-011249-snake-cider-press-pomace-cheese-layers'),'ciderpress');
  assert.equal(kindOf('hc-011250-snake-granary-staddle-stones-rat-guards'),'staddlestones');
  // swarm 2026-12-27 20:44: six more new families, no variants
  assert.equal(kindOf('hc-011251-snake-osier-hurdle-weave-in-out'),'hurdleweave');
  assert.equal(kindOf('hc-011252-snake-salt-pan-brine-gradient'),'saltpan');
  assert.equal(kindOf('hc-011253-snake-dovecote-potence-ladder'),'dovecote');
  assert.equal(kindOf('hc-011254-snake-sawpit-top-dog-under-dog'),'sawpit');
  assert.equal(kindOf('hc-011255-snake-smokehouse-kipper-hang'),'kipperhang');
  assert.equal(kindOf('hc-011256-snake-rabbit-warren-pillow-mound'),'warrenmound');
  // swarm 2026-12-27 21:13: six more new families, no variants
  assert.equal(kindOf('hc-011257-snake-parchment-herse-tension'),'parchmentherse');
  assert.equal(kindOf('hc-011258-snake-besom-broom-binding'),'besombind');
  assert.equal(kindOf('hc-011259-snake-wheelwright-tyre-shrinking'),'wheeltyre');
  assert.equal(kindOf('hc-011260-snake-net-mending-mesh-gauge'),'netmend');
  assert.equal(kindOf('hc-011261-snake-rushlight-peeling-strip'),'rushlight');
  assert.equal(kindOf('hc-011262-snake-saddlery-two-needle-stitch'),'saddlestitch');
  // swarm 2026-12-27 21:24: six more new families, no variants
  assert.equal(kindOf('hc-011263-snake-cooper-adze-hollowing'),'cooperadze');
  assert.equal(kindOf('hc-011264-snake-flax-retting-pond'),'flaxretting');
  assert.equal(kindOf('hc-011265-snake-charcoal-clamp-burn'),'charcoalclamp');
  assert.equal(kindOf('hc-011266-snake-thatch-spar-twisting'),'thatchspar');
  assert.equal(kindOf('hc-011267-snake-lime-kiln-draw'),'limekiln');
  assert.equal(kindOf('hc-011268-snake-millstone-furrow-dressing'),'millfurrow');
  // swarm 2026-12-27 21:39: six more new families, no variants
  assert.equal(kindOf('hc-011269-snake-tinsmith-seam-soldering'),'tinsolder');
  assert.equal(kindOf('hc-011270-snake-cordwainer-last-pegging'),'lastpeg');
  assert.equal(kindOf('hc-011271-snake-water-gilding-leaf-laying'),'watergild');
  assert.equal(kindOf('hc-011272-snake-sailmaker-boltrope-sewing'),'boltrope');
  assert.equal(kindOf('hc-011273-snake-horn-comb-tooth-cutting'),'horncomb');
  assert.equal(kindOf('hc-011274-snake-willow-withy-soaking-bend'),'willowsoak');
  // swarm 2026-12-27 21:54: six more new families, no variants
  assert.equal(kindOf('hc-011275-snake-pewter-mould-two-pour'),'pewtermould');
  assert.equal(kindOf('hc-011276-snake-fletcher-cock-feather-first'),'fletcher');
  assert.equal(kindOf('hc-011277-snake-caulker-oakum-alternating-drive'),'oakumdrive');
  assert.equal(kindOf('hc-011278-snake-quern-stone-three-turn-sift'),'quernstone');
  assert.equal(kindOf('hc-011279-snake-maltster-floor-turning-rows'),'maltfloor');
  assert.equal(kindOf('hc-011280-snake-teasel-nap-raise-shear'),'teaselnap');
  // swarm batch 26 2026-12-27: six more new families, no variants
  assert.equal(kindOf('hc-011281-snake-limner-pigment-exact-stop'),'pigmentstop');
  assert.equal(kindOf('hc-011282-snake-dyer-madder-dip-lift-air'),'madderdips');
  assert.equal(kindOf('hc-011283-snake-millwright-gear-mesh-stride'),'gearmesh');
  assert.equal(kindOf('hc-011284-snake-glass-glory-hole-reheat-window'),'reheatwindow');
  assert.equal(kindOf('hc-011285-snake-rope-back-splice-reverse-tucks'),'backsplice');
  assert.equal(kindOf('hc-011286-snake-kiln-saggar-stack-and-draw'),'saggarstack');
  // swarm batch 27 2026-12-27: six more new families, no variants
  assert.equal(kindOf('hc-011287-snake-blackwork-counted-stitch'),'blackwork');
  assert.equal(kindOf('hc-011288-snake-apothecary-balance-pans'),'balancepans');
  assert.equal(kindOf('hc-011289-snake-signal-station-wind-veer'),'windveer');
  assert.equal(kindOf('hc-011290-snake-canal-paddle-pairs'),'canalpaddles');
  assert.equal(kindOf('hc-011291-snake-tanner-bark-liquor-ladder'),'barkliquor');
  assert.equal(kindOf('hc-011292-snake-dry-dock-pump-strain'),'drydockpump');
  // swarm batch 28 2026-12-27: six more new families, no variants
  assert.equal(kindOf('hc-011293-snake-fret-saw-pierced-pattern'),'fretsawpierce');
  assert.equal(kindOf('hc-011294-snake-survey-chain-sag-correction'),'chainmeasure');
  assert.equal(kindOf('hc-011295-snake-divining-rod-fork-dowsing'),'diviningfork');
  assert.equal(kindOf('hc-011296-snake-ice-skate-edge-figures'),'skateedges');
  assert.equal(kindOf('hc-011297-snake-hop-kiln-sulphur-cure'),'hopcure');
  assert.equal(kindOf('hc-011298-snake-beeswax-candle-dip-pairs'),'candledippairs');
  // swarm batch 29 2026-12-27: six more new families, no variants
  assert.equal(kindOf('hc-011299-snake-peat-bank-cutting'),'peatbank');
  assert.equal(kindOf('hc-011300-snake-ice-harvest-saw-channel'),'iceharvest');
  assert.equal(kindOf('hc-011301-snake-railway-fog-signal'),'fogsignal');
  assert.equal(kindOf('hc-011302-snake-wool-carding-rolag'),'woolcard');
  assert.equal(kindOf('hc-011303-snake-printing-press-frisket'),'frisketpress');
  assert.equal(kindOf('hc-011304-snake-butter-churn-dash'),'butterchurn');
  // swarm batch 30 2026-12-27: six more new families, no variants
  assert.equal(kindOf('hc-011305-snake-copperplate-etching-bite'),'etchbite');
  assert.equal(kindOf('hc-011306-snake-mushroom-spawn-run'),'spawnrun');
  assert.equal(kindOf('hc-011307-snake-sheep-shearing-tally'),'shearing');
  assert.equal(kindOf('hc-011308-snake-harpsichord-quill-voicing'),'quillvoice');
  assert.equal(kindOf('hc-011309-snake-tapestry-cartoon-pounce'),'pouncecartoon');
  assert.equal(kindOf('hc-011310-snake-windpump-sucker-rod'),'windpump');
  // swarm batch 31 2026-12-27: six more new families, no variants
  assert.equal(kindOf('hc-011311-snake-linseed-oil-press'),'oilpress');
  assert.equal(kindOf('hc-011312-snake-tomato-string-twist'),'tomatostring');
  assert.equal(kindOf('hc-011313-snake-slate-quarry-split'),'slatesplit');
  assert.equal(kindOf('hc-011314-snake-potato-ridge-lift'),'potatoridge');
  assert.equal(kindOf('hc-011315-snake-bell-ringing-method'),'bellmethod');
  assert.equal(kindOf('hc-011316-snake-grindstone-treadle-edge'),'grindstone');
  // swarm batch 32 2026-12-27: six more new families, no variants
  assert.equal(kindOf('hc-011317-snake-coracle-pitch-seal'),'coraclepitch');
  assert.equal(kindOf('hc-011318-snake-oyster-relay-bed'),'oysterrelay');
  assert.equal(kindOf('hc-011319-snake-flint-knapping-core'),'flintknap');
  assert.equal(kindOf('hc-011320-snake-kelp-ash-leach'),'kelpash');
  assert.equal(kindOf('hc-011321-snake-lead-came-glazing'),'leadcame');
  assert.equal(kindOf('hc-011322-snake-sundial-gnomon-align'),'sundialalign');
  // swarm batch 33 2026-12-27: six more new families, no variants
  assert.equal(kindOf('hc-011323-snake-aeolian-harp-wind-song'),'aeolianharp');
  assert.equal(kindOf('hc-011324-snake-snow-bridge-probe-cross'),'snowbridge');
  assert.equal(kindOf('hc-011325-snake-rain-garden-swale-storm'),'raingarden');
  assert.equal(kindOf('hc-011326-snake-theodolite-traverse-close'),'theodolite');
  assert.equal(kindOf('hc-011327-snake-onggi-crock-burial-seal'),'onggi');
  assert.equal(kindOf('hc-011328-snake-tide-mill-pond-gate'),'tidemill');
  // swarm batch 34 2026-12-28: six more new families, no variants
  assert.equal(kindOf('hc-011329-snake-solar-still-condensate'),'solarstill');
  assert.equal(kindOf('hc-011330-snake-vermicompost-worm-bin'),'vermibin');
  assert.equal(kindOf('hc-011331-snake-rain-barrel-first-flush'),'rainbarrel');
  assert.equal(kindOf('hc-011332-snake-mycelium-brick-mould'),'mycebrick');
  assert.equal(kindOf('hc-011333-snake-saffron-crocus-harvest'),'saffron');
  assert.equal(kindOf('hc-011334-snake-espalier-fruit-wall'),'espalier');
  // swarm batch 35 2026-12-28: six more new families, no variants
  assert.equal(kindOf('hc-011335-snake-hugelkultur-log-mound'),'hugelmound');
  assert.equal(kindOf('hc-011336-snake-wicking-bed-reservoir'),'wickbed');
  assert.equal(kindOf('hc-011337-snake-seed-tape-sowing'),'seedtape');
  assert.equal(kindOf('hc-011338-snake-cold-frame-hardening'),'coldframe');
  assert.equal(kindOf('hc-011339-snake-olla-clay-irrigation'),'olla');
  assert.equal(kindOf('hc-011340-snake-bokashi-bran-ferment'),'bokashi');
  // swarm batch 36 2026-12-28: six more new families, no variants
  assert.equal(kindOf('hc-011341-snake-shibori-resist-dye'),'shibori');
  assert.equal(kindOf('hc-011342-snake-kintsugi-gold-seam'),'kintsugi');
  assert.equal(kindOf('hc-011343-snake-heliograph-mirror-flash'),'heliograph');
  assert.equal(kindOf('hc-011344-snake-cyanotype-sun-print'),'cyanotype');
  assert.equal(kindOf('hc-011345-snake-sashiko-running-stitch'),'sashiko');
  assert.equal(kindOf('hc-011346-snake-tatting-lace-ring'),'tatting');
  // swarm batch 37 2026-12-28: six more new families, no variants
  assert.equal(kindOf('hc-011347-snake-kumihimo-braid-stand'),'kumihimo');
  assert.equal(kindOf('hc-011348-snake-washi-sheet-forming'),'washi');
  assert.equal(kindOf('hc-011349-snake-gyotaku-fish-print'),'gyotaku');
  assert.equal(kindOf('hc-011350-snake-mokuhanga-woodblock'),'mokuhanga');
  assert.equal(kindOf('hc-011351-snake-nerikomi-clay-pattern'),'nerikomi');
  assert.equal(kindOf('hc-011352-snake-temari-thread-ball'),'temari');
  // swarm batch 38 2026-12-28: six more new families, no variants
  assert.equal(kindOf('hc-011353-snake-urushi-lacquer-coats'),'urushi');
  assert.equal(kindOf('hc-011354-snake-cloisonne-wire-cells'),'cloisonne');
  assert.equal(kindOf('hc-011355-snake-marquetry-veneer-picture'),'marquetry');
  assert.equal(kindOf('hc-011356-snake-scrimshaw-dot-shading'),'scrimshaw');
  assert.equal(kindOf('hc-011357-snake-mokume-gane-billet'),'mokume');
  assert.equal(kindOf('hc-011358-snake-granulation-gold-beads'),'granulation');
  // swarm batch 39 2026-12-28: six more new families, no variants
  assert.equal(kindOf('hc-011359-snake-filigree-wire-scrolls'),'filigree');
  assert.equal(kindOf('hc-011360-snake-niello-black-inlay'),'niello');
  assert.equal(kindOf('hc-011361-snake-repousse-pitch-bowl'),'repousse');
  assert.equal(kindOf('hc-011362-snake-tarkashi-wire-inlay'),'tarkashi');
  assert.equal(kindOf('hc-011363-snake-pietra-dura-stone-picture'),'pietradura');
  assert.equal(kindOf('hc-011364-snake-scagliola-marble-column'),'scagliola');
  // swarm batch 40 2026-12-28: six more new families, no variants
  assert.equal(kindOf('hc-011365-snake-guilloche-engine-turning'),'guilloche');
  assert.equal(kindOf('hc-011366-snake-champleve-enamel-wells'),'champleve');
  assert.equal(kindOf('hc-011367-snake-plique-a-jour-windows'),'pliqueajour');
  assert.equal(kindOf('hc-011368-snake-intaglio-seal-carving'),'intaglio');
  assert.equal(kindOf('hc-011369-snake-cameo-layered-shell'),'cameo');
  assert.equal(kindOf('hc-011370-snake-damascene-gold-on-steel'),'damascene');
  // swarm batch 41 2026-12-28: six more new families, no variants
  assert.equal(kindOf('hc-011371-snake-ikat-warp-resist-dye'),'ikat');
  assert.equal(kindOf('hc-011372-snake-batik-wax-resist-crackle'),'batik');
  assert.equal(kindOf('hc-011373-snake-lost-wax-bronze-casting'),'lostwax');
  assert.equal(kindOf('hc-011374-snake-pole-lathe-treadle-turning'),'polelathe');
  assert.equal(kindOf('hc-011375-snake-sgraffito-plaster-scratch'),'sgraffito');
  assert.equal(kindOf('hc-011376-snake-encaustic-wax-fuse-painting'),'encaustic');
  // swarm batch 42 2026-12-28: six more new families, no variants
  assert.equal(kindOf('hc-011377-snake-millefiori-cane-bundle'),'millefiori');
  assert.equal(kindOf('hc-011378-snake-lampwork-bead-flame'),'lampwork');
  assert.equal(kindOf('hc-011379-snake-hedgelaying-pleach'),'hedgelaying');
  assert.equal(kindOf('hc-011380-snake-coppice-stool-rotation'),'coppice');
  assert.equal(kindOf('hc-011381-snake-wicker-basketry-weave'),'basketry');
  assert.equal(kindOf('hc-011382-snake-pate-de-verre-kiln'),'patedeverre');
  // swarm batch 43 2026-12-28: six more new families, no variants
  assert.equal(kindOf('hc-011383-snake-brick-mould-clamp'),'brickmould');
  assert.equal(kindOf('hc-011384-snake-cork-oak-strip'),'corkstrip');
  assert.equal(kindOf('hc-011385-snake-wet-felt-roll'),'feltroll');
  assert.equal(kindOf('hc-011386-snake-gold-pan-swirl'),'goldpan');
  assert.equal(kindOf('hc-011387-snake-maple-sap-tap'),'mapletap');
  assert.equal(kindOf('hc-011388-snake-cold-process-soap'),'soapcure');
  // swarm batch 44 2026-12-28: six more new families, no variants
  assert.equal(kindOf('hc-011389-snake-indigo-vat-dip'),'indigovat');
  assert.equal(kindOf('hc-011390-snake-bobbin-lace-pillow'),'bobbinlace');
  assert.equal(kindOf('hc-011391-snake-birch-tar-still'),'birchtar');
  assert.equal(kindOf('hc-011392-snake-rush-seat-weave'),'rushseat');
  assert.equal(kindOf('hc-011393-snake-scythe-peening-anvil'),'scythepeen');
  assert.equal(kindOf('hc-011394-snake-hornbook-primer-press'),'hornbook');
  // swarm batch 45 2026-12-28: six more new families, no variants
  assert.equal(kindOf('hc-011395-snake-wax-tablet-stylus'),'waxtablet');
  assert.equal(kindOf('hc-011396-snake-sprang-frame-twist'),'sprangframe');
  assert.equal(kindOf('hc-011397-snake-nalbinding-needle-loop'),'nalbinding');
  assert.equal(kindOf('hc-011398-snake-tablet-weave-cards'),'tabletweave');
  assert.equal(kindOf('hc-011399-snake-drop-spindle-spin'),'dropspindle');
  assert.equal(kindOf('hc-011400-snake-ply-split-braid'),'plysplit');
  // swarm batch 46 2026-12-28: six more new families, no variants
  assert.equal(kindOf('hc-011401-snake-intarsia-wood-inlay'),'intarsia');
  assert.equal(kindOf('hc-011402-snake-micromosaic-tesserae-tray'),'micromosaic');
  assert.equal(kindOf('hc-011403-snake-tapa-cloth-beating'),'tapacloth');
  assert.equal(kindOf('hc-011404-snake-katazome-stencil-paste'),'katazome');
  assert.equal(kindOf('hc-011405-snake-furoshiki-wrap-knot'),'furoshiki');
  assert.equal(kindOf('hc-011406-snake-kogin-counted-stitch'),'kogin');
  // swarm batch 47 2026-12-28: six more new families, no variants
  assert.equal(kindOf('hc-011407-snake-kumiko-lattice-joinery'),'kumiko');
  assert.equal(kindOf('hc-011408-snake-keum-boo-gold-foil'),'keumboo');
  assert.equal(kindOf('hc-011409-snake-suminagashi-ink-float'),'suminagashi');
  assert.equal(kindOf('hc-011410-snake-trapunto-quilt-relief'),'trapunto');
  assert.equal(kindOf('hc-011411-snake-steam-bent-ash-hoop'),'steambend');
  assert.equal(kindOf('hc-011412-snake-hairpin-lace-loom'),'hairpinlace');
  // swarm batch 48 2026-12-28: six more new families, no variants
  assert.equal(kindOf('hc-011413-snake-cane-webbing-chair-seat'),'caneweb');
  assert.equal(kindOf('hc-011414-snake-fore-edge-book-painting'),'foredge');
  assert.equal(kindOf('hc-011415-snake-verre-eglomise-glass-gilding'),'eglomise');
  assert.equal(kindOf('hc-011416-snake-paper-quilling-coils'),'quilling');
  assert.equal(kindOf('hc-011417-snake-lithography-stone-print'),'lithostone');
  assert.equal(kindOf('hc-011418-snake-wood-engraving-endgrain-block'),'woodengrave');
  // swarm batch 49 2026-12-28: six more new families, no variants
  assert.equal(kindOf('hc-011419-snake-drypoint-copper-plate'),'drypoint');
  assert.equal(kindOf('hc-011420-snake-mezzotint-rocker-ground'),'mezzotint');
  assert.equal(kindOf('hc-011421-snake-aquatint-rosin-box'),'aquatint');
  assert.equal(kindOf('hc-011422-snake-soft-ground-etching'),'softground');
  assert.equal(kindOf('hc-011423-snake-collagraph-plate-build'),'collagraph');
  assert.equal(kindOf('hc-011424-snake-monotype-ghost-print'),'monotype');
  // swarm batch 50 2026-12-28: six more new families, no variants
  assert.equal(kindOf('hc-011425-snake-sextant-sight-reduction'),'sextant');
  assert.equal(kindOf('hc-011426-snake-linotype-slug-casting'),'linotype');
  assert.equal(kindOf('hc-011427-snake-dryplate-emulsion-coating'),'dryplate');
  assert.equal(kindOf('hc-011428-snake-pianoroll-perforation-tracking'),'pianoroll');
  assert.equal(kindOf('hc-011429-snake-armillary-ring-alignment'),'armillary');
  assert.equal(kindOf('hc-011430-snake-planimeter-area-tracing'),'planimeter');
  // swarm batch 51 2026-12-28: six more new families, no variants
  assert.equal(kindOf('hc-011431-snake-pantograph-scaling-copy'),'pantograph');
  assert.equal(kindOf('hc-011432-snake-harmonograph-pendulum-drawing'),'harmonograph');
  assert.equal(kindOf('hc-011433-snake-kaleidoscope-mirror-chamber'),'kaleidoscope');
  assert.equal(kindOf('hc-011434-snake-sliderule-logarithm-scales'),'sliderule');
  assert.equal(kindOf('hc-011435-snake-stereoscope-twin-cards'),'stereoscope');
  assert.equal(kindOf('hc-011436-snake-zoetrope-drum-animation'),'zoetrope');
  // swarm batch 52 2026-12-28: six more new families, no variants
  assert.equal(kindOf('hc-011437-snake-thaumatrope-two-sided-disc'),'thaumatrope');
  assert.equal(kindOf('hc-011438-snake-phenakistoscope-mirror-disc'),'phenakistoscope');
  assert.equal(kindOf('hc-011439-snake-praxinoscope-mirror-drum'),'praxinoscope');
  assert.equal(kindOf('hc-011440-snake-camera-obscura-dark-room'),'cameraobscura');
  assert.equal(kindOf('hc-011441-snake-magic-lantern-slide-show'),'magiclantern');
  assert.equal(kindOf('hc-011442-snake-diorama-layered-scene'),'diorama');
  // swarm batch 53 2026-12-29: six more new families, no variants
  assert.equal(kindOf('hc-011443-snake-quipu-knot-tally'),'quipu');
  assert.equal(kindOf('hc-011444-snake-barograph-pressure-trace'),'barograph');
  assert.equal(kindOf('hc-011445-snake-galvanometer-mirror-spot'),'galvanometer');
  assert.equal(kindOf('hc-011446-snake-odometer-wheel-counter'),'odometer');
  assert.equal(kindOf('hc-011447-snake-shaduf-counterweight-lift'),'shaduf');
  assert.equal(kindOf('hc-011448-snake-capstan-rope-heave'),'capstan');
  // swarm batch 54 2026-12-29: six more new families, no variants
  assert.equal(kindOf('hc-011449-snake-hygrometer-hair-stretch'),'hygrometer');
  assert.equal(kindOf('hc-011450-snake-manometer-liquid-column'),'manometer');
  assert.equal(kindOf('hc-011451-snake-gyroscope-gimbal-precession'),'gyroscope');
  assert.equal(kindOf('hc-011452-snake-cotton-gin-seed-comb'),'cottongin');
  assert.equal(kindOf('hc-011453-snake-winnowing-fan-chaff-toss'),'winnowing');
  assert.equal(kindOf('hc-011454-snake-treadwheel-crane-lift'),'treadwheel');
  // swarm batch 55 2026-12-29: six more new families, no variants
  assert.equal(kindOf('hc-011455-snake-anemometer-cup-rotor'),'anemometer');
  assert.equal(kindOf('hc-011456-snake-pluviometer-rain-gauge'),'pluviometer');
  assert.equal(kindOf('hc-011457-snake-heliostat-sun-mirror'),'heliostat');
  assert.equal(kindOf('hc-011458-snake-periscope-mirror-tube'),'periscope');
  assert.equal(kindOf('hc-011459-snake-metronome-pendulum-beat'),'metronome');
  assert.equal(kindOf('hc-011460-snake-tuningfork-resonance-box'),'tuningfork');
  // swarm batch 56 2026-12-29: six more new families, no variants
  assert.equal(kindOf('hc-011461-snake-theremin-antenna-field'),'theremin');
  assert.equal(kindOf('hc-011462-snake-oscilloscope-trace-graticule'),'oscilloscope');
  assert.equal(kindOf('hc-011463-snake-spectrometer-prism-bench'),'spectrometer');
  assert.equal(kindOf('hc-011464-snake-refractometer-prism-drop'),'refractometer');
  assert.equal(kindOf('hc-011465-snake-pyrometer-filament-match'),'pyrometer');
  assert.equal(kindOf('hc-011466-snake-tachometer-strobe-disc'),'tachometer');
  // swarm batch 57 2026-12-29: six more new families, no variants
  assert.equal(kindOf('hc-011467-snake-polarimeter-sugar-tube'),'polarimeter');
  assert.equal(kindOf('hc-011468-snake-viscometer-falling-ball'),'viscometer');
  assert.equal(kindOf('hc-011469-snake-calorimeter-bomb-vessel'),'calorimeter');
  assert.equal(kindOf('hc-011470-snake-magnetometer-torsion-fibre'),'magnetometer');
  assert.equal(kindOf('hc-011471-snake-nephelometer-cloud-scatter'),'nephelometer');
  assert.equal(kindOf('hc-011472-snake-bolometer-heat-strip'),'bolometer');
  // swarm batch 58 2026-12-29: six more new families, no variants
  assert.equal(kindOf('hc-011473-snake-densimeter-float-stem'),'densimeter');
  assert.equal(kindOf('hc-011474-snake-ebulliometer-boiling-point'),'ebulliometer');
  assert.equal(kindOf('hc-011475-snake-osmometer-membrane-cell'),'osmometer');
  assert.equal(kindOf('hc-011476-snake-tensiometer-ring-pull'),'tensiometer');
  assert.equal(kindOf('hc-011477-snake-dilatometer-expansion-bulb'),'dilatometer');
  assert.equal(kindOf('hc-011478-snake-rheometer-shear-plate'),'rheometer');
});

test('hybrid maps are 3D geometry, canvas is HUD only',()=>{
  const src=fs.readFileSync(new URL('../hybrid-3d.js',import.meta.url),'utf8');
  for(const geo of ['BoxGeometry','CylinderGeometry','SphereGeometry',
      'ConeGeometry','TorusGeometry','castShadow','receiveShadow'])
    assert.ok(src.includes(geo),geo);
  for(const named of ['Snake Chess - 3D board','Snake Pong - 3D court',
      'Snake Maze - 3D walls','Falling Blocks - 3D well',
      'Dice Race - 3D track','Snake Taiko - 3D drum lane',
      'Breakout - 3D brick wall','Sokoban - 3D crates',
      'Minesweeper - 3D field','Snake Pinball - 3D table',
      'Tower Defense - 3D lane','carrying','legal squares glow green',
      'captured','CHECK!'])
    assert.ok(src.includes(named),named);
  const overlay=fs.readFileSync(new URL('../hybrid-overlay.js',import.meta.url),'utf8');
  assert.ok(overlay.includes('HUD only'));
  assert.ok(overlay.includes('never'));
  assert.ok(!overlay.includes('CHESS board and pieces'));
  assert.ok(!overlay.includes('hybridPanel(W,H),{x,y,w,h}'));
  const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert.ok(index.includes('createHybrid3D(THREE,scene,N)'));
  assert.ok(index.includes('hybrid3d.start(mode)'));
  assert.ok(index.includes('hybrid3d.update({head:snake[0]'));
  assert.ok(index.includes('hybridStatus:hybridState?hybridState.status'));
});

test('matematyka z kluczem: one correct pad, near misses, rotating position',()=>{
  for(let i=0;i<MATH_QUESTIONS.length;i++){
    const q=makeMathQuestion(i);
    assert.equal(q.options.length,3);
    assert.equal(q.options[q.correct],q.answer);
    assert.equal(new Set(q.options).size,3);
    assert.equal(q.correct,i%3);
  }
  assert.deepEqual(makeMathQuestion(0),{text:'7 + 5 = ?',answer:12,options:[12,13,10],correct:0});
});

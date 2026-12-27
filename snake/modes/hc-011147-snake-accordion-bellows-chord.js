// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011147-snake-accordion-bellows-chord",
  "label": "🪗 Snake Accordion Bellows Chord",
  "family": "accordion",
  "desc": "Pump the bellows for air, then play the chord keys in order.",
  "tempo": 1.1,
  "rules": {
    "objective": "The accordion bellows leak air constantly and a key only sounds while there is air in the bellows. Pump pads on alternating sides refill the air, each sounded note spends it, and the chord card shows three keys to play in exact order. Run dry mid-chord and the notes wheeze silent, play a wrong key and the chord restarts. Reach 12 points before the 95 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the accordion layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D accordion map geometry in the three.js scene, 4 obstacles, tick 93 ms, flags 33 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.1, clock 95 s.",
    "special": "Two resources at once: a draining air supply gates an ordered three-key chord, pumping and playing compete for your route.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011147-snake-accordion-bellows-chord",
    "🪗 Snake Accordion Bellows Chord",
    "Pump the bellows for air, then play the chord keys in order.",
    93,
    4,
    33,
    1,
    1,
    0,
    95,
    12,
    0
  ]
};

// New era handcrafted per-mode rules file, swarm 2026-12-27 19:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011241-snake-seed-vault-germination-test",
  "label": "🌱 Snake Seed Vault Germination Test",
  "family": "seedvaultgerm",
  "desc": "Sample, sprout, count: below the line, the accession is regenerated.",
  "tempo": 0.94,
  "rules": {
    "objective": "A seed vault does not trust storage: every accession is sampled on a schedule, a counted hundred seeds are germinated on wet paper at the right temperature, and the sprouted percentage decides its fate. Above the viability line it sleeps on in the cold; below it, the accession must be grown out and regenerated before the last living seeds die. Dry the sample wrong or count too early and the number lies. The second accession is older and closer to the line.",
    "win": "Reach 13 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D seedvaultgerm map geometry in the three.js scene, 3 obstacles, tick 112 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 120 s.",
    "special": "Sample viability percentage against a threshold: count timing and moisture decide regenerate or sleep.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 19:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Draw the counted sample",
      "hint": "Draw the counted sample - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Wet the germination paper",
      "hint": "Wet the germination paper - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Hold the sprouting temperature",
      "hint": "Hold the sprouting temperature - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Count sprouted against dormant",
      "hint": "Count sprouted against dormant - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Regenerate below the line",
      "hint": "Regenerate below the line - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "seedvaultgerm",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011241-snake-seed-vault-germination-test",
    "🌱 Snake Seed Vault Germination Test",
    "Sample, sprout, count: below the line, the accession is regenerated.",
    112,
    3,
    0,
    1,
    1,
    0,
    120,
    13,
    0
  ]
};

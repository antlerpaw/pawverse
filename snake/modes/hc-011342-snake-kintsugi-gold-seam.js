// New era handcrafted per-mode rules file, swarm batch 36 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011342-snake-kintsugi-gold-seam",
  "label": "🏺 Snake Kintsugi Gold Seam",
  "family": "kintsugi",
  "desc": "Join the shards twice, lacquer the seam, dust the gold, cure the bowl.",
  "tempo": 0.98,
  "rules": {
    "objective": "The snake is the kintsugi repairer mending a broken bowl so the cracks shine. Two shard joins are fitted first, then urushi lacquer is brushed along the seam, then gold dust is pressed into the wet lacquer before the bowl cures. A third join forced in misaligns every shard, and gold dusted on bare ceramic falls straight off.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D kintsugi map geometry in the three.js scene, 6 obstacles, tick 110 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "KINTSUGI: JOIN twice, a third join misaligns the shards. LACQUER needs both joins. GOLD needs wet lacquer. CURE only sets a gilded seam.",
    "study": "New mechanic, no variant and no reskin, swarm batch 36 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Shards joined twice",
      "hint": "Shards joined twice - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Seam lacquered",
      "hint": "Seam lacquered - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Gold dust pressed in",
      "hint": "Gold dust pressed in - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Bowl cured whole",
      "hint": "Bowl cured whole - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "kintsugi",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011342-snake-kintsugi-gold-seam",
    "🏺 Snake Kintsugi Gold Seam",
    "Join the shards twice, lacquer the seam, dust the gold, cure the bowl.",
    110,
    6,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};

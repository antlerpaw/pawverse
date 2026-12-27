// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011148-snake-tug-anchor-brace",
  "label": "🪢 Snake Tug Anchor Brace",
  "family": "tuganchor",
  "desc": "Brace on the anchor ring only while the deer surges on the rope.",
  "tempo": 1.04,
  "rules": {
    "objective": "A deer hauls on the other end of the rope in surges: it paws the ground as a telegraph, then lunges and drags the rope marker toward its side. Stand on the anchor brace ring during the lunge and the marker gains ground your way instead, but bracing while the deer rests gains nothing. Pull the marker all the way home before it drags you across. Reach 12 points before the 100 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the tuganchor layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D tuganchor map geometry in the three.js scene, 3 obstacles, tick 97 ms, flags 65 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 100 s.",
    "special": "Telegraphed surge defence: position only matters inside the lunge window, calm-phase bracing is wasted.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011148-snake-tug-anchor-brace",
    "🪢 Snake Tug Anchor Brace",
    "Brace on the anchor ring only while the deer surges on the rope.",
    97,
    3,
    65,
    1,
    1,
    0,
    100,
    12,
    0
  ]
};

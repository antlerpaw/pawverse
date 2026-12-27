// New era handcrafted per-mode rules file, swarm batch 36 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011343-snake-heliograph-mirror-flash",
  "label": "🪞 Snake Heliograph Mirror Flash",
  "family": "heliograph",
  "desc": "Align the mirror, flash twice, shade the gap, flash once, await reply.",
  "tempo": 1.06,
  "rules": {
    "objective": "The snake is the heliograph signaller flashing sunlight across a valley. The mirror is aligned on the far station, two short flashes go out, then the shutter shades a long gap before one final flash, so the far station reads the group and replies. A third flash before the gap garbles the group, and flashing an unaligned mirror signals nobody at all.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D heliograph map geometry in the three.js scene, 8 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "HELIOGRAPH: ALIGN first. FLASH twice, SHADE the long gap, FLASH once more. A third early flash garbles the group. REPLY only answers a clean group.",
    "study": "New mechanic, no variant and no reskin, swarm batch 36 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Mirror aligned",
      "hint": "Mirror aligned - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Two flashes sent",
      "hint": "Two flashes sent - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Long gap shaded",
      "hint": "Long gap shaded - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Reply received",
      "hint": "Reply received - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "heliograph",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011343-snake-heliograph-mirror-flash",
    "🪞 Snake Heliograph Mirror Flash",
    "Align the mirror, flash twice, shade the gap, flash once, await reply.",
    98,
    8,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};

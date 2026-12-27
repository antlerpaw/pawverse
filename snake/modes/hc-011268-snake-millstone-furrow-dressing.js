// New era handcrafted per-mode rules file, swarm 2026-12-27 21:24.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011268-snake-millstone-furrow-dressing",
  "label": "⚙️ Snake Millstone Furrow Dressing",
  "family": "millfurrow",
  "desc": "The mill bill pecks lands and furrows, pattern repeated round the stone.",
  "tempo": 0.96,
  "rules": {
    "objective": "Dressing a millstone means pecking the grinding face with a mill bill: flat lands that shear the grain and deep furrows that carry meal outward, laid in a repeating pattern round the stone. The pattern runs land, furrow, furrow, land, and a furrow pecked in the wrong place throws the whole sweep out, deer flouring their antlers in the dust.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D millfurrow map geometry in the three.js scene, 5 obstacles, tick 114 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "Peck the pattern LAND, FURROW, FURROW and repeat: a wrong pad throws the sweep and resets the pattern count. Each full pattern dresses one sweep of the stone. Round two dresses more sweeps before the stone runs true.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 21:24. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Lift the runner stone",
      "hint": "Lift the runner stone - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Peck the first land",
      "hint": "Peck the first land - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Two furrows follow",
      "hint": "Two furrows follow - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Repeat the pattern",
      "hint": "Repeat the pattern - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Stone runs true",
      "hint": "Stone runs true - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "millfurrow",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011268-snake-millstone-furrow-dressing",
    "⚙️ Snake Millstone Furrow Dressing",
    "The mill bill pecks lands and furrows, pattern repeated round the stone.",
    114,
    5,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};

// Rocket Paw 3D: original 3D car soccer vs a deer AI driver.
// Enclosed arena, two goals, ball physics, boost pads, jump and flip.
// All models are procedural boxes, cylinders and spheres. Zero copied assets.
import * as THREE from '../snake/vendor/three.module.js';

const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rand = (a, b) => a + Math.random() * (b - a);
const wrapAngle = a => Math.atan2(Math.sin(a), Math.cos(a));

// Arena dimensions: x across, z along. Player defends +z, attacks -z.
const ARENA = { halfW: 30, halfL: 45, wallH: 8, goalHalf: 6.5, goalH: 4.6, goalDepth: 4 };
const BALL_R = 1.15;
const WIN_SCORE = 5; // first to 5 goals wins, or best score when the 2:00 clock ends
const MATCH_TIME = 120;
const GRAVITY = -24;

function xp(n) {
  try {
    const s = JSON.parse(localStorage.getItem('pawverse') || '{"xp":0}');
    s.xp = (s.xp || 0) + n;
    localStorage.setItem('pawverse', JSON.stringify(s));
    return s.xp;
  } catch { return 0; }
}

// ---------- renderer, scene, camera ----------
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
$('game').append(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x241a52);
scene.fog = new THREE.Fog(0x241a52, 110, 240);
const camera = new THREE.PerspectiveCamera(innerWidth < innerHeight ? 68 : 56, innerWidth / innerHeight, 0.1, 400);
camera.position.set(0, 7, 40);

scene.add(new THREE.HemisphereLight(0xd8f4ff, 0x2c2050, 2.1));
const sun = new THREE.DirectionalLight(0xfff2cc, 2.8);
sun.position.set(40, 70, 20);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -60; sun.shadow.camera.right = 60;
sun.shadow.camera.top = 70; sun.shadow.camera.bottom = -70;
scene.add(sun);
for (const [x, z, c] of [[-38, -52, 0x38bdf8], [38, -52, 0x38bdf8], [-38, 52, 0xec4899], [38, 52, 0xec4899]]) {
  const p = new THREE.PointLight(c, 900, 130, 1.9);
  p.position.set(x, 18, z);
  scene.add(p);
}

const mat = (c, r = 0.8, extra = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, ...extra });
function box(parent, x, y, z, sx, sy, sz, c, extra = {}) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), mat(c, 0.85, extra));
  m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m;
}
function sphere(parent, x, y, z, r, c, extra = {}) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mat(c, 0.7, extra));
  m.position.set(x, y, z); m.castShadow = true; parent.add(m); return m;
}
function cyl(parent, x, y, z, r1, r2, h, c, seg = 14) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), mat(c, 0.8));
  m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m;
}

// ---------- arena: floor, markings, glass walls, goals, stands ----------
const arena = new THREE.Group(); scene.add(arena);
{
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(ARENA.halfW * 2 + 16, ARENA.halfL * 2 + 16), mat(0x1d4e6b, 0.95));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; arena.add(floor);
  // two tinted halves: pink is yours (+z), blue is the deer half (-z)
  const halfGeo = new THREE.PlaneGeometry(ARENA.halfW * 2, ARENA.halfL);
  const yourHalf = new THREE.Mesh(halfGeo, mat(0x7c2d5e, 0.95));
  yourHalf.rotation.x = -Math.PI / 2; yourHalf.position.set(0, 0.01, ARENA.halfL / 2); yourHalf.receiveShadow = true; arena.add(yourHalf);
  const deerHalf = new THREE.Mesh(halfGeo, mat(0x1e4d7a, 0.95));
  deerHalf.rotation.x = -Math.PI / 2; deerHalf.position.set(0, 0.01, -ARENA.halfL / 2); deerHalf.receiveShadow = true; arena.add(deerHalf);
  // floor markings: halfway line, centre circle, goal boxes, kickoff spot
  box(arena, 0, 0.03, 0, ARENA.halfW * 2, 0.04, 0.45, 0xffffff, { emissive: 0x555555 });
  const circle = new THREE.Mesh(new THREE.RingGeometry(8.4, 8.9, 48), mat(0xffffff, 0.9, { emissive: 0x444444 }));
  circle.rotation.x = -Math.PI / 2; circle.position.y = 0.03; arena.add(circle);
  sphere(arena, 0, 0.05, 0, 0.55, 0xffffff).scale.y = 0.12;
  for (const s of [1, -1]) {
    box(arena, -11, 0.03, s * (ARENA.halfL - 7), 0.45, 0.04, 14, 0xffffff, { emissive: 0x444444 });
    box(arena, 11, 0.03, s * (ARENA.halfL - 7), 0.45, 0.04, 14, 0xffffff, { emissive: 0x444444 });
    box(arena, 0, 0.03, s * (ARENA.halfL - 14), 22.4, 0.04, 0.45, 0xffffff, { emissive: 0x444444 });
  }
  // glass walls so the arena reads enclosed but the ball stays visible
  const glass = new THREE.MeshStandardMaterial({ color: 0x9fd8ef, transparent: true, opacity: 0.16, roughness: 0.15, side: THREE.DoubleSide, depthWrite: false });
  const wall = (x, z, w, ry) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, ARENA.wallH), glass);
    m.position.set(x, ARENA.wallH / 2, z); m.rotation.y = ry; arena.add(m);
  };
  wall(-ARENA.halfW, 0, ARENA.halfL * 2, Math.PI / 2);
  wall(ARENA.halfW, 0, ARENA.halfL * 2, Math.PI / 2);
  const segW = ARENA.halfW - ARENA.goalHalf;
  for (const s of [1, -1]) {
    wall(-(ARENA.goalHalf + segW / 2), s * ARENA.halfL, segW, 0);
    wall(ARENA.goalHalf + segW / 2, s * ARENA.halfL, segW, 0);
    const lintel = new THREE.Mesh(new THREE.PlaneGeometry(ARENA.goalHalf * 2, ARENA.wallH - ARENA.goalH), glass);
    lintel.position.set(0, ARENA.goalH + (ARENA.wallH - ARENA.goalH) / 2, s * ARENA.halfL); arena.add(lintel);
    // glowing top rails and corner posts
    box(arena, 0, ARENA.wallH + 0.15, s * ARENA.halfL, ARENA.halfW * 2, 0.3, 0.3, s > 0 ? 0xec4899 : 0x38bdf8, { emissive: s > 0 ? 0x9d174d : 0x075985 });
  }
  for (const s of [1, -1]) box(arena, s * ARENA.halfW, ARENA.wallH + 0.15, 0, 0.3, 0.3, ARENA.halfL * 2, 0xa78bfa, { emissive: 0x4c1d95 });
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]])
    cyl(arena, x * ARENA.halfW, ARENA.wallH / 2, z * ARENA.halfL, 0.45, 0.45, ARENA.wallH + 1, 0x312e81);
  // stepped stands plus floodlight pylons outside the glass
  for (const s of [1, -1]) for (let i = 0; i < 4; i++) {
    box(arena, s * (ARENA.halfW + 5 + i * 3.2), 1.2 + i * 1.7, 0, 3, 2.4 + i * 0.4, ARENA.halfL * 2 + 10, [0x4c1d95, 0x6d28d9, 0x831843, 0x155e75][i]);
    box(arena, 0, 1.2 + i * 1.7, s * (ARENA.halfL + 7 + i * 3.2), ARENA.halfW * 2 + 14, 2.4 + i * 0.4, 3, [0x831843, 0x155e75, 0x4c1d95, 0x6d28d9][i]);
  }
  for (const [x, z] of [[-38, -52], [38, -52], [-38, 52], [38, 52]]) {
    cyl(arena, x, 9, z, 0.35, 0.55, 18, 0x1f2937);
    sphere(arena, x, 18.6, z, 1.5, 0xfff7cc, { emissive: 0xffedb0, emissiveIntensity: 2.2 });
  }
  // tall banner strips and a big screen behind each goal fill the portrait sky
  const bannerColors = [0xec4899, 0x38bdf8, 0xa78bfa, 0xf59e0b];
  for (const s of [1, -1]) for (let i = 0; i < 8; i++)
    box(arena, s * (ARENA.halfW + 2.2), 11.5, -42 + i * 12, 0.4, 6.5, 9, bannerColors[i % 4], { emissive: bannerColors[i % 4], emissiveIntensity: 0.35 });
  // stars and a moon over the stadium
  const starPos = new Float32Array(360 * 3);
  for (let i = 0; i < 360; i++) {
    const a = rand(0, Math.PI * 2), r = rand(120, 190);
    starPos.set([Math.cos(a) * r, rand(35, 110), Math.sin(a) * r], i * 3);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 1.1, sizeAttenuation: false }));
  arena.add(stars);
  sphere(arena, -70, 62, -120, 7, 0xfef9c3, { emissive: 0xfde68a, emissiveIntensity: 1.2 });
}

function goalLabel(text, color) {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 96;
  const g = cv.getContext('2d');
  g.fillStyle = '#101828'; g.fillRect(0, 0, 512, 96);
  g.font = '900 54px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = color; g.fillText(text, 256, 52);
  const tex = new THREE.CanvasTexture(cv);
  return new THREE.Mesh(new THREE.PlaneGeometry(15, 2.8), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide }));
}

// goals: posts, crossbar, net box, label. sign +1 is your goal, -1 the deer goal.
function buildGoal(sign, color, label, labelColor) {
  const g = new THREE.Group(); arena.add(g);
  const z = sign * ARENA.halfL;
  for (const s of [1, -1]) cyl(g, s * ARENA.goalHalf, ARENA.goalH / 2, z, 0.28, 0.28, ARENA.goalH, color);
  const bar = cyl(g, 0, ARENA.goalH, z, 0.28, 0.28, ARENA.goalHalf * 2 + 0.6, color);
  bar.rotation.z = Math.PI / 2;
  const netMat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.28 });
  const net = new THREE.Mesh(new THREE.BoxGeometry(ARENA.goalHalf * 2, ARENA.goalH, ARENA.goalDepth), netMat);
  net.position.set(0, ARENA.goalH / 2, z + sign * ARENA.goalDepth / 2); g.add(net);
  const glow = box(g, 0, 0.06, z + sign * ARENA.goalDepth / 2, ARENA.goalHalf * 2, 0.1, ARENA.goalDepth, color, { emissive: color, emissiveIntensity: 0.55 });
  glow.castShadow = false;
  const sign3d = goalLabel(label, labelColor);
  sign3d.position.set(0, ARENA.goalH + 2.1, z + sign * 0.4);
  if (sign > 0) sign3d.rotation.y = Math.PI;
  g.add(sign3d);
  return g;
}
buildGoal(1, 0xec4899, 'YOUR GOAL', '#f9a8d4');
buildGoal(-1, 0x38bdf8, 'DEER GOAL', '#7dd3fc');
// big stadium screens behind both goals
for (const s of [1, -1]) {
  const screen = goalLabel('ROCKET PAW', s > 0 ? '#f9a8d4' : '#7dd3fc');
  screen.scale.set(2.6, 3.4, 1);
  screen.position.set(0, 17, s * (ARENA.halfL + 13));
  if (s > 0) screen.rotation.y = Math.PI;
  arena.add(screen);
  box(arena, 0, 17, s * (ARENA.halfL + 13.6), 41, 11, 0.8, 0x111827);
}

// ---------- boost pads ----------
const pads = [];
{
  const spots = [];
  for (const x of [-20, 0, 20]) for (const z of [-30, -14, 14, 30]) spots.push([x, z, x === 0 ? 45 : 30]);
  spots.push([-24, 0, 100], [24, 0, 100]);
  for (const [x, z, amount] of spots) {
    const big = amount >= 100;
    const disc = cyl(arena, x, 0.09, z, big ? 1.7 : 1.25, big ? 1.9 : 1.45, 0.18, 0xf59e0b);
    disc.material = mat(0xf59e0b, 0.4, { emissive: 0xb45309, emissiveIntensity: 1.4 });
    const orb = sphere(arena, x, 0.85, z, big ? 0.62 : 0.45, 0xfde68a, { emissive: 0xf59e0b, emissiveIntensity: 2.4 });
    pads.push({ x, z, amount, disc, orb, timer: 0 });
  }
}

// ---------- cars ----------
function buildCar(kind, bodyColor, trimColor) {
  const g = new THREE.Group(); g.rotation.order = 'YXZ'; scene.add(g);
  const body = new THREE.Group(); g.add(body);
  box(body, 0, 0.62, 0, 2.1, 0.62, 3.9, bodyColor);                    // main body, nose faces +z
  const nose = box(body, 0, 0.48, 2.05, 1.9, 0.42, 0.9, bodyColor); nose.rotation.x = 0.32;
  box(body, 0, 0.98, 0.55, 1.9, 0.16, 1.7, trimColor);                 // hood stripe deck
  box(body, 0, 1.12, -0.35, 1.55, 0.72, 1.7, 0x17263f, { roughness: 0.25 }); // cabin glass
  box(body, 0, 1.52, -0.35, 1.35, 0.14, 1.45, bodyColor);              // roof
  box(body, 0, 0.34, 2.28, 1.95, 0.3, 0.22, 0x111827);                 // front bumper
  box(body, 0, 0.4, -2.0, 1.95, 0.36, 0.22, 0x111827);                 // rear bumper
  for (const s of [1, -1]) {
    sphere(body, s * 0.68, 0.66, 2.3, 0.2, 0xfff7cc, { emissive: 0xffedb0, emissiveIntensity: 2.6 }); // headlights
    box(body, s * 0.66, 0.72, -2.12, 0.5, 0.18, 0.08, 0xef4444, { emissive: 0x991b1b, emissiveIntensity: 1.6 }); // taillights
    const strut = box(body, s * 0.72, 1.18, -1.85, 0.14, 0.72, 0.14, 0x111827); strut.rotation.x = -0.25;
  }
  const spoiler = box(body, 0, 1.58, -2.05, 2.35, 0.14, 0.72, trimColor); spoiler.rotation.x = 0.18; // spoiler
  if (kind === 'puppy') {
    for (const s of [1, -1]) {
      const ear = box(body, s * 0.5, 1.95, -0.35, 0.3, 0.72, 0.14, 0xf9a8d4); ear.rotation.z = -s * 0.28; // puppy ears
      sphere(body, s * 0.62, 1.68, -0.35, 0.17, 0xec4899);              // ear bows
    }
    const tail = cyl(body, 0, 1.0, -2.45, 0.09, 0.16, 1.0, 0xf9a8d4, 8); tail.rotation.x = 1.15;
  } else {
    for (const s of [1, -1]) {                                          // deer antlers on the cabin
      const main = cyl(body, s * 0.55, 2.05, -0.45, 0.06, 0.1, 1.25, 0xe8d8b0, 7);
      main.rotation.z = -s * 0.5;
      const branch = cyl(body, s * 0.85, 2.25, -0.45, 0.04, 0.07, 0.7, 0xe8d8b0, 7);
      branch.rotation.z = -s * 1.15;
      const ear = box(body, s * 0.85, 1.62, -0.3, 0.42, 0.16, 0.24, 0xa9744f); ear.rotation.z = s * 0.4;
    }
  }
  const wheels = [];
  for (const [x, z, front] of [[-1.05, 1.35, 1], [1.05, 1.35, 1], [-1.05, -1.35, 0], [1.05, -1.35, 0]]) {
    const pivot = new THREE.Group(); pivot.position.set(x, 0.46, z); body.add(pivot);
    const tyre = cyl(pivot, 0, 0, 0, 0.46, 0.46, 0.38, 0x111827, 18); tyre.rotation.z = Math.PI / 2;
    const hub = cyl(pivot, x > 0 ? 0.2 : -0.2, 0, 0, 0.2, 0.2, 0.06, trimColor, 12); hub.rotation.z = Math.PI / 2;
    wheels.push({ pivot, tyre, hub, front: !!front });
  }
  // boost flames: two cones at the exhaust, scaled up while boosting
  const flames = [];
  for (const s of [1, -1]) {
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.3, 1.9, 12),
      new THREE.MeshStandardMaterial({ color: 0xfb923c, emissive: 0xea580c, emissiveIntensity: 3, transparent: true, opacity: 0.92 })
    );
    flame.position.set(s * 0.5, 0.45, -2.85); flame.rotation.x = -Math.PI / 2; flame.visible = false;
    body.add(flame); flames.push(flame);
  }
  return { group: g, body, wheels, flames, kind };
}

function makeDriver(kind, bodyColor, trimColor, maxSpeed) {
  return {
    ...buildCar(kind, bodyColor, trimColor),
    pos: new THREE.Vector3(), vel: new THREE.Vector3(), vy: 0, yaw: 0,
    boost: 50, grounded: true, airTime: 0, flipT: 0, boosting: false, maxSpeed,
    input: { throttle: 0, steer: 0, boost: false, jump: false },
  };
}
const _lc=window.PawLocker?PawLocker.colors():{};const _hexc=(c,d)=>{const n=parseInt(String(c||'').replace('#',''),16);return Number.isFinite(n)?n:d};
const player = makeDriver('puppy', _hexc(_lc.car,0xec4899), _hexc(_lc.accent,0xfbcfe8), 30);
const deer = makeDriver('deer', 0xb45309, 0xfde68a, 27.5);

// ---------- ball ----------
const ballMesh = new THREE.Group(); scene.add(ballMesh);
{
  const core = sphere(ballMesh, 0, 0, 0, BALL_R, 0xf8fafc, { roughness: 0.45 });
  core.receiveShadow = true;
  const spotColors = [0xec4899, 0x38bdf8, 0x312e81, 0xf59e0b];
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * Math.PI * 2, b = Math.acos(1 - 2 * (i + 0.5) / 14);
    const s = sphere(ballMesh,
      BALL_R * 0.96 * Math.sin(b) * Math.cos(a), BALL_R * 0.96 * Math.cos(b), BALL_R * 0.96 * Math.sin(b) * Math.sin(a),
      0.34, spotColors[i % 4]);
    s.scale.set(1, 1, 1); s.lookAt(s.position.clone().multiplyScalar(2)); s.scale.z = 0.35;
  }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(BALL_R * 1.01, 0.07, 8, 40), mat(0xa78bfa, 0.4, { emissive: 0x5b21b6 }));
  ballMesh.add(ring);
}
const ball = { pos: new THREE.Vector3(0, BALL_R, 0), vel: new THREE.Vector3() };

// ---------- particles (boost trail and goal confetti) ----------
const P_MAX = 420;
const pGeo = new THREE.BufferGeometry();
const pPos = new Float32Array(P_MAX * 3), pVel = new Float32Array(P_MAX * 3), pLife = new Float32Array(P_MAX);
pPos.fill(-999);
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
const points = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: _hexc(_lc.trail,0xfbbf24), size: 0.42, transparent: true, opacity: 0.95 }));
points.frustumCulled = false; scene.add(points);
let pNext = 0;
function emit(x, y, z, vx, vy, vz, life) {
  const i = pNext; pNext = (pNext + 1) % P_MAX;
  pPos.set([x, y, z], i * 3); pVel.set([vx, vy, vz], i * 3); pLife[i] = life;
}
function stepParticles(dt) {
  for (let i = 0; i < P_MAX; i++) {
    if (pLife[i] <= 0) continue;
    pLife[i] -= dt;
    if (pLife[i] <= 0) { pPos[i * 3 + 1] = -999; continue; }
    pVel[i * 3 + 1] -= 5 * dt;
    pPos[i * 3] += pVel[i * 3] * dt; pPos[i * 3 + 1] += pVel[i * 3 + 1] * dt; pPos[i * 3 + 2] += pVel[i * 3 + 2] * dt;
  }
  pGeo.attributes.position.needsUpdate = true;
}

// ---------- match state ----------
const state = { phase: 'countdown', phaseT: 1.8, you: 0, deer: 0, clock: MATCH_TIME, golden: false, kickoffs: 0, lastScorer: '' };
const banner = $('banner'), sub = $('sub');
function setBanner(main, small = '') { banner.textContent = main; sub.textContent = small; }
function updateHud() {
  $('score').innerHTML = `<span class="you">YOU ${state.you}</span> - <span class="deer">${state.deer} DEER</span><span id="clock">${state.golden ? 'GOLDEN GOAL' : Math.floor(Math.max(0, state.clock) / 60) + ':' + String(Math.floor(Math.max(0, state.clock) % 60)).padStart(2, '0')}</span>`;
  $('boostfill').style.width = clamp(player.boost, 0, 100) + '%';
}

function placeCar(car, x, z, yaw) {
  car.pos.set(x, 0, z); car.vel.set(0, 0, 0); car.vy = 0; car.yaw = yaw;
  car.grounded = true; car.airTime = 0; car.flipT = 0; car.boosting = false;
  car.group.position.copy(car.pos); car.group.rotation.set(0, yaw, 0);
}
function kickoff() {
  state.kickoffs++;
  const off = (state.kickoffs % 2) * 10 - 5;
  ball.pos.set(0, BALL_R, 0); ball.vel.set(0, 0, 0);
  placeCar(player, off, 26, Math.PI);   // nose +z rotated by pi faces -z, toward the deer goal
  placeCar(deer, -off, -26, 0);         // deer faces +z, toward your goal
  player.boost = Math.max(player.boost, 40); deer.boost = Math.max(deer.boost, 40);
  for (const p of pads) { p.timer = 0; p.disc.visible = p.orb.visible = true; }
  state.phase = 'countdown'; state.phaseT = 1.8;
  setBanner('READY...', 'Score in the blue DEER GOAL - defend the pink one');
  snapCamera();
  updateHud();
}
function resetMatch() {
  state.you = 0; state.deer = 0; state.clock = MATCH_TIME; state.golden = false; state.lastScorer = '';
  player.boost = 50; deer.boost = 50;
  kickoff();
}
function endMatch() {
  state.phase = 'over'; state.phaseT = 0;
  if (state.you > state.deer) { setBanner('CHAMPION PAW!', `You win ${state.you}:${state.deer} - xp +${xp(100)} total - tap Restart or press R`); }
  else setBanner('DEER WINS', `Final score ${state.you}:${state.deer} - tap Restart or press R`);
  updateHud();
}
function onGoal(scorer) { // scorer 'you' put it in the deer goal at -z, 'deer' in yours at +z
  state.lastScorer = scorer;
  if (scorer === 'you') { state.you++; xp(25); } else state.deer++;
  const gz = scorer === 'you' ? -ARENA.halfL : ARENA.halfL;
  for (let i = 0; i < 130; i++)
    emit(rand(-5, 5), rand(1, 5), gz, rand(-7, 7), rand(4, 13), (scorer === 'you' ? 1 : -1) * rand(2, 10), rand(0.8, 1.8));
  updateHud();
  if (state.you >= WIN_SCORE || state.deer >= WIN_SCORE || state.golden) { endMatch(); return; }
  state.phase = 'goal'; state.phaseT = 2.2;
  setBanner(scorer === 'you' ? 'GOAL! PAW POWER!' : 'DEER GOAL', `You ${state.you} - ${state.deer} Deer - first to ${WIN_SCORE}`);
}

// ---------- input: keyboard, joystick, buttons ----------
const keys = {};
let jumpQueued = false;
addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
  if (k === 'shift' && !e.repeat) jumpQueued = true;
  if (k === 'r' && state.phase === 'over') resetMatch();
  keys[k] = true;
});
addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });

// joystick: up on screen must drive forward, so throttle uses -joy.y
const joy = { x: 0, y: 0, id: null };
{
  const el = $('joy'), knob = $('knob');
  const setJoy = e => {
    const r = el.getBoundingClientRect();
    let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const d = Math.hypot(dx, dy), max = 36;
    if (d > max) { dx *= max / d; dy *= max / d; }
    joy.x = dx / max; joy.y = dy / max;
    knob.style.transform = `translate(${dx}px,${dy}px)`;
  };
  el.addEventListener('pointerdown', e => { e.preventDefault(); joy.id = e.pointerId; el.setPointerCapture(joy.id); setJoy(e); });
  el.addEventListener('pointermove', e => { if (e.pointerId === joy.id) setJoy(e); });
  const end = e => { if (e.pointerId === joy.id) { joy.id = null; joy.x = joy.y = 0; knob.style.transform = ''; } };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
}
const touch = { boost: false };
function holdButton(id, on, off) {
  const el = $(id);
  el.addEventListener('pointerdown', e => { e.preventDefault(); el.setPointerCapture(e.pointerId); on(); });
  for (const ev of ['pointerup', 'pointercancel']) el.addEventListener(ev, () => off && off());
}
holdButton('btn-boost', () => { touch.boost = true; }, () => { touch.boost = false; });
holdButton('btn-jump', () => { jumpQueued = true; });
$('restart').addEventListener('click', resetMatch);

function readPlayerInput() {
  const fwdKey = (keys.w || keys.arrowup) ? 1 : 0;
  const backKey = (keys.s || keys.arrowdown) ? 1 : 0;
  const leftKey = (keys.a || keys.arrowleft) ? 1 : 0;
  const rightKey = (keys.d || keys.arrowright) ? 1 : 0;
  let throttle = fwdKey - backKey;
  let steer = rightKey - leftKey;
  if (joy.id !== null) { throttle = -joy.y; steer = joy.x; } // joystick up (negative y) = forward
  player.input.throttle = clamp(throttle, -1, 1);
  player.input.steer = clamp(steer, -1, 1);
  player.input.boost = !!(keys[' '] || touch.boost);
  player.input.jump = jumpQueued; jumpQueued = false;
}

// ---------- deer AI: get behind the ball, then drive it at your goal ----------
const ai = { noise: 0, noiseT: 0, jumpCd: 0 };
function readDeerInput(dt) {
  ai.noiseT -= dt; ai.jumpCd -= dt;
  if (ai.noiseT <= 0) { ai.noiseT = rand(1.2, 2.6); ai.noise = rand(-3.5, 3.5); }
  // aim point: behind the ball relative to your goal (+z), so contact pushes it your way.
  // If the ball is already behind the deer, fall back and defend its own goal line.
  const toYourGoal = new THREE.Vector3(0 - ball.pos.x, 0, ARENA.halfL - ball.pos.z).normalize();
  let target = ball.pos.clone().addScaledVector(toYourGoal, -3.2);
  target.x += ai.noise * 0.4;
  if (ball.pos.z < deer.pos.z - 6 && ball.vel.z < -4)
    target = new THREE.Vector3(clamp(ball.pos.x * 0.6, -8, 8), 0, -ARENA.halfL + 9);
  if (deer.boost < 22 && Math.abs(ball.pos.z - deer.pos.z) > 18) {
    const pad = pads.filter(p => p.timer <= 0).sort((a, b) =>
      Math.hypot(a.x - deer.pos.x, a.z - deer.pos.z) - Math.hypot(b.x - deer.pos.x, b.z - deer.pos.z))[0];
    if (pad) target = new THREE.Vector3(pad.x, 0, pad.z);
  }
  const dx = target.x - deer.pos.x, dz = target.z - deer.pos.z;
  const desired = Math.atan2(dx, dz); // forward is (sin yaw, cos yaw)
  const diff = wrapAngle(desired - deer.yaw);
  const dist = Math.hypot(dx, dz);
  deer.input.steer = clamp(-diff * 1.6, -1, 1); // increasing yaw turns left, so steer right is negative diff
  deer.input.throttle = Math.abs(diff) > 2.2 ? -0.7 : clamp(1 - Math.abs(diff) * 0.45, 0.25, 1);
  if (dist < 4 && Math.abs(diff) > 1.4) deer.input.throttle = -0.8;
  deer.input.boost = Math.abs(diff) < 0.35 && dist > 16 && deer.boost > 15;
  deer.input.jump = false;
  if (ai.jumpCd <= 0 && ball.pos.y > 2.2 && Math.hypot(ball.pos.x - deer.pos.x, ball.pos.z - deer.pos.z) < 4.5) {
    deer.input.jump = true; ai.jumpCd = 2.5;
  }
}

// ---------- physics ----------
const _fwd = new THREE.Vector3(), _right = new THREE.Vector3(), _tmp = new THREE.Vector3();
function forwardOf(car, out) { return out.set(Math.sin(car.yaw), 0, Math.cos(car.yaw)); }

function stepCar(car, dt) {
  const inp = car.input;
  forwardOf(car, _fwd);
  _right.set(_fwd.z, 0, -_fwd.x);
  let fSpeed = car.vel.dot(_fwd);
  const latSpeed = car.vel.dot(_right);
  car.boosting = inp.boost && car.boost > 0 && inp.throttle > -0.2;
  if (car.boosting) car.boost = Math.max(0, car.boost - 34 * dt);
  const topSpeed = car.boosting ? car.maxSpeed + 11 : car.maxSpeed;
  if (inp.throttle > 0) fSpeed += (car.boosting ? 34 : 24) * inp.throttle * dt;
  else if (inp.throttle < 0) fSpeed += (fSpeed > 1 ? -38 : -15) * -inp.throttle * dt; // brake, then reverse
  fSpeed -= fSpeed * (inp.throttle === 0 ? 0.55 : 0.16) * dt; // rolling drag
  fSpeed = clamp(fSpeed, -13, topSpeed);
  // steering: increasing yaw turns left, so steer right (+1) decreases yaw.
  // Less bite at top speed, none while parked, reversed while reversing.
  const steerAuthority = clamp(Math.abs(fSpeed) / 7, 0, 1) * (1 - clamp(Math.abs(fSpeed) / 55, 0, 0.45));
  car.yaw -= inp.steer * 2.05 * steerAuthority * Math.sign(fSpeed || 1) * dt * (car.grounded ? 1 : 0.45);
  forwardOf(car, _fwd); _right.set(_fwd.z, 0, -_fwd.x);
  const grip = car.grounded ? Math.exp(-7.5 * dt) : Math.exp(-0.4 * dt); // lateral slide dies fast on the ground
  car.vel.copy(_fwd).multiplyScalar(fSpeed).addScaledVector(_right, latSpeed * grip);
  // jump, then a second press in the air flips the car forward for a harder hit
  if (inp.jump) {
    if (car.grounded) { car.vy = 9.2; car.grounded = false; car.airTime = 0; }
    else if (car.airTime < 1.0 && car.flipT <= 0) {
      car.flipT = 0.55;
      car.vel.addScaledVector(_fwd, 9);
      if (car.vy < 2) car.vy = 2;
    }
  }
  if (!car.grounded) {
    car.airTime += dt;
    car.vy += GRAVITY * dt;
    car.pos.y += car.vy * dt;
    if (car.pos.y <= 0) { car.pos.y = 0; car.vy = 0; car.grounded = true; car.flipT = 0; }
  }
  if (car.flipT > 0) car.flipT -= dt;
  car.pos.addScaledVector(car.vel, dt);
  // arena walls: the goal mouth lets cars drive into the net box
  const inMouth = Math.abs(car.pos.x) < ARENA.goalHalf - 0.6;
  const zLimit = inMouth ? ARENA.halfL + ARENA.goalDepth - 1.4 : ARENA.halfL - 1.6;
  if (Math.abs(car.pos.x) > ARENA.halfW - 1.4) { car.pos.x = Math.sign(car.pos.x) * (ARENA.halfW - 1.4); car.vel.x *= -0.35; }
  if (Math.abs(car.pos.z) > zLimit) { car.pos.z = Math.sign(car.pos.z) * zLimit; car.vel.z *= -0.35; }
  // boost pads
  if (car.pos.y < 1.2) for (const p of pads) {
    if (p.timer > 0) continue;
    if (Math.hypot(p.x - car.pos.x, p.z - car.pos.z) < 1.9) {
      car.boost = clamp(car.boost + p.amount, 0, 100);
      p.timer = 7; p.disc.visible = p.orb.visible = false;
      for (let i = 0; i < 14; i++) emit(p.x, 0.6, p.z, rand(-3, 3), rand(3, 7), rand(-3, 3), rand(0.4, 0.9));
    }
  }
  // visuals: body pitch and roll, spinning wheels, front wheel steer, boost flames
  car.group.position.copy(car.pos);
  car.group.rotation.y = car.yaw;
  const flipPitch = car.flipT > 0 ? (1 - car.flipT / 0.55) * Math.PI * 2 : 0;
  car.body.rotation.x = flipPitch + clamp(-(inp.throttle) * 0.03, -0.05, 0.05);
  car.body.rotation.z = clamp(inp.steer * clamp(fSpeed / 30, -1, 1) * 0.09, -0.1, 0.1);
  car.body.position.y = car.grounded ? Math.abs(Math.sin(performance.now() * 0.02)) * clamp(Math.abs(fSpeed) / 300, 0, 0.05) : 0;
  for (const w of car.wheels) {
    w.tyre.rotation.x += fSpeed / 0.46 * dt;
    w.hub.rotation.x = w.tyre.rotation.x;
    if (w.front) w.pivot.rotation.y = -inp.steer * 0.42;
  }
  for (const f of car.flames) {
    f.visible = car.boosting;
    if (car.boosting) f.scale.set(1, rand(0.8, 1.5), 1);
  }
  if (car.boosting) {
    const back = _tmp.copy(car.pos).addScaledVector(_fwd, -2.6);
    emit(back.x + rand(-0.5, 0.5), 0.5 + car.pos.y, back.z + rand(-0.5, 0.5),
      -_fwd.x * 9 + rand(-1.5, 1.5), rand(0.5, 2.5), -_fwd.z * 9 + rand(-1.5, 1.5), rand(0.3, 0.7));
  }
  car.speed = fSpeed;
}

function stepBall(dt) {
  ball.vel.y += GRAVITY * dt;
  ball.pos.addScaledVector(ball.vel, dt);
  // floor bounce and rolling friction
  if (ball.pos.y < BALL_R) {
    ball.pos.y = BALL_R;
    if (ball.vel.y < -2.2) ball.vel.y *= -0.72; else ball.vel.y = 0;
    const damp = Math.exp(-0.55 * dt);
    ball.vel.x *= damp; ball.vel.z *= damp;
  }
  // side walls
  if (Math.abs(ball.pos.x) > ARENA.halfW - BALL_R) {
    ball.pos.x = Math.sign(ball.pos.x) * (ARENA.halfW - BALL_R);
    ball.vel.x *= -0.82;
  }
  // end walls, with a goal mouth in the middle of each
  const inMouth = Math.abs(ball.pos.x) < ARENA.goalHalf && ball.pos.y < ARENA.goalH;
  if (Math.abs(ball.pos.z) > ARENA.halfL - BALL_R && !inMouth) {
    ball.pos.z = Math.sign(ball.pos.z) * (ARENA.halfL - BALL_R);
    ball.vel.z *= -0.82;
  }
  if (inMouth && Math.abs(ball.pos.z) > ARENA.halfL + ARENA.goalDepth - BALL_R) {
    ball.pos.z = Math.sign(ball.pos.z) * (ARENA.halfL + ARENA.goalDepth - BALL_R);
    ball.vel.z *= -0.4;
  }
  // goal detection: whole ball across the line inside the mouth
  if (state.phase === 'play') {
    if (ball.pos.z < -ARENA.halfL - 0.4 && Math.abs(ball.pos.x) < ARENA.goalHalf && ball.pos.y < ARENA.goalH) onGoal('you');
    else if (ball.pos.z > ARENA.halfL + 0.4 && Math.abs(ball.pos.x) < ARENA.goalHalf && ball.pos.y < ARENA.goalH) onGoal('deer');
  }
  const sp = ball.vel.length();
  if (sp > 58) ball.vel.multiplyScalar(58 / sp);
  ballMesh.position.copy(ball.pos);
  // rolling rotation from horizontal velocity
  const hSpeed = Math.hypot(ball.vel.x, ball.vel.z);
  if (hSpeed > 0.05) {
    _tmp.set(ball.vel.z / hSpeed, 0, -ball.vel.x / hSpeed);
    ballMesh.rotateOnWorldAxis(_tmp, hSpeed / BALL_R * dt);
  }
}

function collideCarBall(car) {
  _tmp.copy(ball.pos).sub(car.pos); _tmp.y -= 0.75;
  const d = _tmp.length(), minD = BALL_R + 1.55;
  if (d >= minD || d === 0) return;
  _tmp.normalize();
  ball.pos.copy(car.pos).addScaledVector(_tmp, minD); ball.pos.y += 0.75;
  if (ball.pos.y < BALL_R) ball.pos.y = BALL_R;
  forwardOf(car, _fwd);
  const carSpeed = car.vel.length();
  const power = 7 + carSpeed * 0.95 + (car.flipT > 0 ? 10 : 0) + (car.boosting ? 4 : 0);
  ball.vel.copy(_tmp).multiplyScalar(power).addScaledVector(car.vel, 0.55);
  ball.vel.y = Math.max(ball.vel.y, car.grounded ? 2.2 : 5.5) + clamp(carSpeed * 0.08, 0, 2.5);
  for (let i = 0; i < 8; i++) emit(ball.pos.x, ball.pos.y, ball.pos.z, rand(-3, 3), rand(1, 5), rand(-3, 3), rand(0.25, 0.6));
}
function collideCars() {
  _tmp.copy(deer.pos).sub(player.pos); _tmp.y = 0;
  const d = _tmp.length();
  if (d === 0 || d > 3.4) return;
  _tmp.normalize();
  const push = (3.4 - d) / 2;
  player.pos.addScaledVector(_tmp, -push);
  deer.pos.addScaledVector(_tmp, push);
  const rel = (deer.vel.x - player.vel.x) * _tmp.x + (deer.vel.z - player.vel.z) * _tmp.z;
  player.vel.addScaledVector(_tmp, rel * 0.4);
  deer.vel.addScaledVector(_tmp, -rel * 0.4);
}

// ---------- chase camera behind the player car ----------
const camPos = new THREE.Vector3(0, 7, 40), camLook = new THREE.Vector3();
function snapCamera() {
  forwardOf(player, _fwd);
  const back = innerWidth < innerHeight ? 13.5 : 11.5;
  camPos.copy(player.pos).addScaledVector(_fwd, -back); camPos.y = 6.4;
  camera.position.copy(camPos);
  camLook.copy(player.pos).addScaledVector(_fwd, 9); camLook.y = 1.4;
  camera.lookAt(camLook);
}
function stepCamera(dt) {
  forwardOf(player, _fwd);
  const portrait = innerWidth < innerHeight;
  const back = (portrait ? 13.5 : 11.5) + clamp(Math.abs(player.speed || 0) * 0.06, 0, 2.4);
  _tmp.copy(player.pos).addScaledVector(_fwd, -back);
  _tmp.y = portrait ? 6.4 : 6.2;
  _tmp.x = clamp(_tmp.x, -ARENA.halfW - 6, ARENA.halfW + 6);
  _tmp.z = clamp(_tmp.z, -ARENA.halfL - 8, ARENA.halfL + 8);
  camPos.lerp(_tmp, 1 - Math.exp(-4.2 * dt));
  camera.position.copy(camPos);
  // look ahead of the car, biased toward the ball so shots stay in frame
  camLook.copy(player.pos).addScaledVector(_fwd, 8).lerp(ball.pos, 0.22);
  camLook.y = 1.5;
  camera.lookAt(camLook);
  const targetFov = (portrait ? 68 : 56) + (player.boosting ? 7 : 0);
  if (Math.abs(camera.fov - targetFov) > 0.1) { camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 5); camera.updateProjectionMatrix(); }
}

// ---------- main loop ----------
let last = performance.now(), hudT = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = clamp((now - last) / 1000, 0, 1 / 30); last = now;
  readPlayerInput();
  readDeerInput(dt);
  if (state.phase === 'countdown') {
    state.phaseT -= dt;
    player.input.throttle = player.input.steer = 0; player.input.boost = false; player.input.jump = false;
    deer.input.throttle = deer.input.steer = 0; deer.input.boost = false; deer.input.jump = false;
    if (state.phaseT <= 0) { state.phase = 'play'; setBanner('GO!', ''); setTimeout(() => { if (state.phase === 'play') setBanner(''); }, 700); }
  } else if (state.phase === 'goal') {
    state.phaseT -= dt;
    if (state.phaseT <= 0) kickoff();
  } else if (state.phase === 'play' && !state.golden) {
    state.clock -= dt;
    if (state.clock <= 0) {
      state.clock = 0;
      if (state.you === state.deer) { state.golden = true; setBanner('GOLDEN GOAL', 'Next goal wins'); setTimeout(() => { if (state.phase === 'play') setBanner(''); }, 1600); }
      else endMatch();
    }
  }
  const sub = 2, sdt = dt / sub;
  for (let i = 0; i < sub; i++) {
    stepCar(player, sdt);
    stepCar(deer, sdt);
    collideCars();
    stepBall(sdt);
    collideCarBall(player);
    collideCarBall(deer);
  }
  for (const p of pads) {
    if (p.timer > 0) { p.timer -= dt; if (p.timer <= 0) { p.disc.visible = p.orb.visible = true; } }
    else { p.orb.position.y = 0.85 + Math.sin(now * 0.004 + p.x) * 0.16; p.orb.rotation.y += dt * 2.4; }
  }
  stepParticles(dt);
  stepCamera(dt);
  hudT -= dt;
  if (hudT <= 0) { hudT = 0.12; updateHud(); }
  renderer.render(scene, camera);
}

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.fov = innerWidth < innerHeight ? 68 : 56;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

// proof hook for tests and screenshots
window.rocketState = () => ({
  game: 'rocket-paw-3d', phase: state.phase, you: state.you, deer: state.deer,
  clock: Math.round(state.clock), golden: state.golden, winScore: WIN_SCORE,
  boost: Math.round(player.boost), speed: Math.round((player.speed || 0) * 10) / 10,
  yaw: Math.round(player.yaw*1000)/1000, joy:{x:joy.x,y:joy.y}, car: { x: Math.round(player.pos.x * 10) / 10, y: Math.round(player.pos.y * 10) / 10, z: Math.round(player.pos.z * 10) / 10 },
  deerCar: { x: Math.round(deer.pos.x * 10) / 10, z: Math.round(deer.pos.z * 10) / 10 },
  ball: { x: Math.round(ball.pos.x * 10) / 10, y: Math.round(ball.pos.y * 10) / 10, z: Math.round(ball.pos.z * 10) / 10 },
  padsUp: pads.filter(p => p.timer <= 0).length, padsTotal: pads.length,
  goals: { yours: ARENA.halfL, deer: -ARENA.halfL, goalHalf: ARENA.goalHalf },
});

resetMatch();
requestAnimationFrame(frame);

/* Heat Duel: drawing, controls and sound. The fight rules live in sim.js. */
{
const T = THREE, $ = id => document.getElementById(id), body = document.body, R = Sim.RULES;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const LAB = window.LAB || {}; const FX = Forms.view; let store = {}; try { store = JSON.parse(localStorage[LAB.key || 'heatDuel'] || '{}'); } catch (e) {}
if (store.bestBellows) { store.best = { 'temper>bellows': store.bestBellows }; delete store.bestBellows; }
const HERE = LAB.only ? Object.keys(Forms.KIT) : Object.keys(Mechs.SPECS).filter(id => !Mechs.SPECS[id].crew); // crew ride in another mech
for (const id of HERE) Sim.add(id, Mechs.SPECS[id].name, Mechs.SPECS[id].height); // anything new in mechs.js joins the roster by itself
const IDS = HERE.sort((a, b) => Mechs.SPECS[a].height - Mechs.SPECS[b].height), M = Sim.ROSTER;
const set = Object.assign({ volume: .7, shake: true, quality: matchMedia('(pointer: coarse)').matches && (navigator.hardwareConcurrency || 8) < 6 ? 'low' : 'high' }, store.settings); if (store.mute) set.volume = 0; delete store.mute; store.settings = set;
const save = () => { try { localStorage[LAB.key || 'heatDuel'] = JSON.stringify(store); } catch (e) {} };

/* ---- Scene: a floating arena off a harbour at dusk ---- */
const ren = new T.WebGLRenderer({ canvas: $('c'), antialias: true, alpha: true });
ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap;
let lin = false; // an arena marked linear is lit in linear colour with a film response, the others as before
const grade = on => { ren.outputEncoding = on ? T.sRGBEncoding : T.LinearEncoding; ren.toneMapping = on ? T.ACESFilmicToneMapping : T.NoToneMapping; ren.toneMappingExposure = .82; };
const scene = new T.Scene(), cam = new T.PerspectiveCamera(42, 1, .3, 700);
scene.fog = new T.Fog(0xf2a58d, 60, 190);
const hemi = new T.HemisphereLight(0xffe0d0, 0x3b7f80, .8), pit = new T.Group(); scene.add(hemi, pit); // pit: the plain arena and its view
const sun = new T.DirectionalLight(0xfff0d8, 1.05); sun.position.set(-22, 34, 12); sun.castShadow = true;
Object.assign(sun.shadow.camera, { left: -27, right: 27, top: 27, bottom: -27, far: 90 }); sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0008; scene.add(sun);
const mat = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .75, metalness: .05, flatShading: true }, o));
const mesh = (geo, m, x, y, z, up) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; (up || scene).add(o); return o; };
const box = (w, h, d) => new T.BoxGeometry(w, h, d), flat = g => g.rotateX(-Math.PI / 2);
{
  const sea = mesh(flat(new T.CircleGeometry(390, 48)), mat(0x1d5f63, { roughness: .5 }), 0, -3, 0, pit); sea.castShadow = false;
  mesh(new T.CylinderGeometry(R.arena + 1.4, R.arena + .4, 3, 48), mat(0x2f8580), 0, -1.5, 0, pit);
  const paint = new T.MeshBasicMaterial({ color: 0x8fd0c2, transparent: true, opacity: .55 });
  for (const [a, b] of [[6.9, 7.05], [R.arena - .5, R.arena - .2]]) { const o = new T.Mesh(flat(new T.RingGeometry(a, b, 72)), paint); o.position.y = .02; pit.add(o); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, o = new T.Mesh(flat(new T.PlaneGeometry(.18, 2.4)), paint); o.position.set(Math.sin(a) * 18.6, .02, Math.cos(a) * 18.6); o.rotation.y = a; pit.add(o); }
  const rail = mat(0xf0ebe0), post = mat(0xe4553f);
  for (let i = 0; i < 24; i++) {
    const a = (i + .5) / 24 * Math.PI * 2, x = Math.sin(a) * (R.arena + .7), z = Math.cos(a) * (R.arena + .7);
    mesh(box(.5, 1.1, .5), post, x, .5, z, pit).rotation.y = a; const b = mesh(box(5.3, .22, .16), rail, x, .85, z, pit); b.rotation.y = a;
  }
  const far = [mat(0xb9584f), mat(0xc87362), mat(0x9b4a49)];
  for (let i = 0; i < 7; i++) { // harbour cranes
    const a = 2.1 + i * .34, r = 62 + i % 3 * 16, g = new T.Group(), m = far[i % 3], h = 22 + i * 7 % 13;
    g.position.set(Math.sin(a) * r, -3, Math.cos(a) * r); g.rotation.y = i * 1.3;
    for (const s of [-3, 3]) mesh(box(1.2, h, 1.2), m, s, h / 2, 0, g); mesh(box(9, 1.6, 3), m, 0, h * .72, 0, g);
    mesh(box(34, 1.4, 1.8), m, 8, h, 0, g); mesh(box(3, 4, 3), m, -2, h + 2, 0, g); mesh(box(.3, h * .5, .3), m, 20, h * .75, 0, g); pit.add(g);
  }
  for (let i = 0; i < 22; i++) { const a = 1.9 + i * .13; mesh(box(9, 3 + i % 4 * 2.4, 4), far[i % 3], Math.sin(a) * (52 + i % 5 * 5), -2 + i % 4 * 1.2, Math.cos(a) * (52 + i % 5 * 5), pit).rotation.y = i % 3 * .5; }
}

/* ---- Arenas from arenas.global.js. Each draws itself into a group that is thrown away after the fight. See ARENA-API.md ---- */
const PLACES = window.Arenas || {}, LIGHT = { fog: scene.fog.clone(), sun: sun.clone(), hemi: hemi.clone(), pos: sun.position.clone(), cam: { left: -27, right: 27, top: 27, bottom: -27, far: 90 } }; let place = null, stage = null;
for (const id in PLACES) Sim.addArena(id, PLACES[id]);
const junk = o => { if (o.geometry) o.geometry.dispose(); for (const m of [].concat(o.material || [])) { if (m.map) m.map.dispose(); m.dispose(); } };
function furnish(g) {
  if (place) { try { place.dispose && place.dispose(); } catch (e) { console.error(e); } }
  if (stage) { scene.remove(stage); stage.traverse(junk); } place = stage = null;
  scene.fog = LIGHT.fog.clone(); sun.color.copy(LIGHT.sun.color); sun.intensity = LIGHT.sun.intensity; sun.position.copy(LIGHT.pos); hemi.color.copy(LIGHT.hemi.color); hemi.groundColor.copy(LIGHT.hemi.groundColor); hemi.intensity = LIGHT.hemi.intensity; body.style.background = '';
  const grow = g.radius / R.arena; for (const k in LIGHT.cam) sun.shadow.camera[k] = k === 'far' ? 90 * Math.max(1, grow) : LIGHT.cam[k] * grow; sun.shadow.camera.updateProjectionMatrix();
  pit.visible = !(g.arena && g.arena.view); if (pit.visible) return;
  stage = new T.Group(); scene.add(stage);
  place = g.arena.view({ THREE: T, group: stage, scene, fog: scene.fog, sun, hemi, ren, cam, calm, puff, smoke: (...a) => FX.smoke(...a), tone: (...a) => mode === 'play' && tone(...a), shake: n => { shake = Math.max(shake, n); }, say: (a, b) => mode === 'play' && say(a, b, 1.7), tag: (f, s) => mode === 'play' && tag(f, s), wreck,
    sky: (a, b, c, d) => { body.style.background = `linear-gradient(${a},${b} 45%,${c} 62%,${d} 62%)`; } }) || null;
}

/* ---- Mechs. The models come from mechs.js; this adds the stride, the recoil and the floor markings ---- */
const ALT = .8; // how far into the vehicle form a dodge goes: the full change is too long for one
const TALL = 3.8; // height in arena metres of a scale 1 mech
function build(f) {
  const g = new T.Group(), rig = Mechs.buildMech(f.key), body = rig.root; rig.linear = lin; // torn-off plates keep the same colours
  g.scale.setScalar(f.c.scale); scene.add(g);
  body.scale.setScalar(TALL / rig.spec.height); g.add(body);
  const jet = mesh(new T.ConeGeometry(.3, 1.7, 8).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0xffb35c }), 0, 0, 0, g); jet.castShadow = false; jet.rotation.order = 'YXZ';
  // the heat ring at its feet, and the warning shapes on the floor
  const rr = f.r / f.c.scale, floor = (geo, c, o, y) => { const m = new T.Mesh(geo, new T.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false })); m.position.y = y; g.add(m); return m; };
  const ring0 = floor(flat(new T.RingGeometry(rr + .2, rr + .5, 64)), 0x15100c, .45, .04);
  const ring = floor(flat(new T.RingGeometry(rr + .2, rr + .5, 64, 1, -Math.PI / 2)), 0xff7a2f, 1, .05);
  const strip = floor(flat(new T.PlaneGeometry(1, 1)).translate(0, 0, .5), 0xfff3c4, .5, .06);
  const cone = floor(new T.CircleGeometry(1, 24, Math.PI / 2 - .6, 1.2).rotateX(Math.PI / 2), 0xfff3c4, .4, .06); cone.material.side = T.DoubleSide;
  return { g, rig, body, jet, ring0, ring, strip, cone, skin: skin(rig), tf: 0, walk: 0, slump: 0, lean: 0, kick: { armL: 0, armR: 0 }, flash: 0 };
}
// armour materials, for the flash and the heat glow. The sim decides when an arm goes, so the model's own count is switched off
function skin(rig) { const seen = new Set(); if (lin) rig.root.traverse(o => { const m = o.material; if (m && m.color && !seen.has(m)) { seen.add(m); m.color.convertSRGBToLinear(); } }); // the light is worked out in linear colour
  const s = new Set([rig.mats.frame]); rig.root.traverse(o => { if (o.isMesh && o.part && o.part.armour) s.add(o.material); }); for (const j of rig.joints) { j.hp = Infinity; for (const p of j.plates) p.hp = p.max *= .32; } return [...s]; }
const glow = new T.Color(0xff4a12), white = new T.Color(0xffffff);
function pose(v, f, foe, dt, al) {
  const x = f.ox + (f.x - f.ox) * al, z = f.oz + (f.z - f.oz) * al, st = f.st, jetting = st === 'dash' && !Forms.can(f) || st === 'slam', near = k => Math.min(1, dt * k);
  v.g.position.set(x, 0, z); v.x = x; v.z = z;
  v.g.position.y = f.alt + (f.y || 0); const formed = st === 'form' || st === 'fall';
  v.tf = formed || st === 'down' && f.alt > .3 ? Math.min(1, v.tf + dt / .9) : st === 'leap' ? Math.max(0, v.tf - dt / (f.len * .85)) : st === 'rise' ? Math.max(0, Math.min(v.tf, v.tf - dt / Math.max(.25, f.len * .9))) : intro > 0 ? Math.min(1, intro / INTRO * 1.1) : st === 'dash' ? Math.max(v.tf, ALT * Math.min(1, (1 - f.t / f.c.dash.go) * 1.15)) : Math.max(0, v.tf - dt * ALT / f.c.dash.back);
  const tf = v.tf, alt = tf / ALT, face = st === 'dash' ? f.act : f.face; FX.level(v); let d = face - v.body.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); v.body.rotation.y += d * near(26);
  const down = st === 'down' || f.dead, h = f.heat / R.max;
  v.slump += ((down ? 1 : st === 'rest' ? .35 : 0) - v.slump) * near(12);
  v.lean += ((st === 'slamwind' ? -.3 : st === 'slam' ? .5 : 0) - v.lean) * near(14);
  v.rig.update({ t: tf, heat: down ? 1 : h, slump: v.slump, time: clock });
  // stride: the legs swing along the direction of travel, whichever way the mech is facing
  const n = v.rig.named, on = Math.max(0, 1 - alt * 3), c0 = Math.cos(face), s0 = Math.sin(face), fw = (f.vx * s0 + f.vz * c0) / f.c.speed, sd = (f.vx * c0 - f.vz * s0) / f.c.speed, go = jetting || down ? 0 : Math.min(1, Math.hypot(fw, sd));
  v.walk += dt * Math.hypot(f.vx, f.vz) * 1.45 / f.c.scale;
  for (const [S, p] of [['L', 0], ['R', Math.PI]]) {
    if (FX.walks(f.key)) break; const w = Math.sin(v.walk + p), lift = Math.max(0, Math.cos(v.walk + p)) * go * on;
    n['thigh' + S].g.rotateX((-w * .5 * fw * go - lift * .45) * on); n['thigh' + S].g.rotateZ(w * .28 * sd * go * on); if (n['shin' + S]) n['shin' + S].g.rotateX(lift * .9); n['foot' + S].g.rotateX(-lift * .4);
  }
  v.body.position.y = FX.walks(f.key) ? 0 : -Math.abs(Math.sin(v.walk)) * go * on * Math.abs(fw) * .16 + (f.c.flies && st === 'dash' ? Math.sin(Math.min(1, 1 - f.t / f.c.dash.go) * Math.PI) * .7 : 0); n.torso.g.rotateX(v.lean * on);
  for (const k of ['armL', 'armR']) { v.kick[k] *= Math.exp(-dt * 14); const a = n[k].g; a.position.z -= v.kick[k] * v.rig.spec.height * .06; if (st === (k === 'armL' ? 'lance' : 'fan')) a.rotateX(-.25); }
  v.jet.visible = jetting; if (jetting) { v.jet.rotation.y = face; v.jet.position.set(-Math.sin(face) * 1.7, st === 'dash' ? .8 : 1.9, -Math.cos(face) * 1.7); v.jet.scale.z = .8 + Math.random() * .5; }
  FX.pose(v, f, foe, dt, clock);
  v.flash = Math.max(0, v.flash - dt * 7);
  if (place && place.pose) place.pose(v, f, foe, dt);
  const e = lin ? (down ? .15 + Math.sin(performance.now() / 70) * .08 : h > .6 ? (h - .6) * .22 : 0) : down ? .3 + Math.sin(performance.now() / 70) * .08 : h > .6 ? (h - .6) * .45 : 0;
  for (const m of v.skin) { m.emissive.copy(glow).multiplyScalar(e); if (v.flash) m.emissive.lerp(white, v.flash * (lin ? .16 : .6)); }
  v.ring.geometry.setDrawRange(0, Math.round(h * 64) * 6); v.ring.material.color.set(h > .75 || down ? 0xffd23f : 0xff7a2f);
  const c = f.c, w = st === 'lance' && !c.lance.jets || st === 'slamwind', S = c.scale;
  if (v.after) v.after(f, dt);
  v.strip.visible = w; v.cone.visible = st === 'fan'; for (const m of [v.ring, v.ring0]) if (m) m.visible = f.alt < .4 && v.tf < .5;
  if (w) { const q = st === 'lance' ? c.lance : c.slam, p = 1 - f.t / q.wind; v.strip.rotation.y = f.face; v.strip.scale.set(st === 'lance' ? q.r * 2 : f.r * 2 / S, 1, (st === 'lance' ? 30 : c.slam.go * c.slam.speed + f.r + c.slam.reach) / S); v.strip.material.opacity = .2 + p * .55; }
  if (st === 'fan') { v.cone.rotation.y = f.face; v.cone.scale.setScalar(14 / S); v.cone.material.opacity = .15 + .35 * (1 - f.t / c.fan.wind); }
}

/* ---- Keel's little jets. They sit on its deck, take off from there, and fly back to it ---- */
const JET = .56, OUT = 1.5, BACK = 1.3, qa = new T.Quaternion(), pa = new T.Vector3(), pb = new T.Vector3(), pc = new T.Vector3(), sa = new T.Vector3(), ease = x => x * x * (3 - 2 * x);
function unit(v, k) {
  const us = v.units || (v.units = []); if (us[k]) return us[k];
  const rig = Mechs.buildMech('ensign'), o = new T.Group(); o.add(rig.root); scene.add(o); rig.update({ t: 1, heat: .4, slump: 0, time: 0 });
  return us[k] = { o, slot: (v.parked || v.rig.parked)[k], state: 'home', t: 0, a: 0, roll: 0, p: new T.Vector3(), q: new T.Quaternion(), s: 1 };
}
const deck = u => { u.slot.updateWorldMatrix(true, false); u.slot.matrixWorld.decompose(pa, qa, sa); return sa.x; }; // where its place on the deck is now
function send(v, k, state) { const u = unit(v, k); if (state === 'out') { u.s = deck(u); u.p.copy(pa); u.q.copy(qa); u.slot.visible = false; } else { u.p.copy(u.o.position); u.q.copy(u.o.quaternion); u.s = u.o.scale.x; } u.state = state; u.t = 0; }
function drawJets(g, late, dt) {
  for (const f of [g.a, g.b]) {
    const v = view(f); if (!v.units) continue; const foe = f === g.a ? g.b : g.a, size = TALL * JET / Mechs.SPECS.ensign.height;
    v.units.forEach((u, k) => {
      u.t += dt; const o = u.o; o.visible = u.state === 'out' || u.state === 'back';
      if (u.state === 'lost' && f.busy <= 0) { u.state = 'home'; u.t = 0; u.slot.visible = true; } // a spare comes up on the deck lift
      if (u.state === 'home') { u.slot.scale.setScalar(Math.max(.01, u.fresh ? Math.min(1, u.t / .7) : 1)); if (u.t > .7) u.fresh = false; return; }
      if (u.state === 'back') { // swing round and land
        const e = ease(Math.min(1, u.t / BACK)), s = deck(u); pb.copy(pa).add(pc.set(0, 0, -5 * s * 8).applyQuaternion(qa)); pb.y = TALL * f.c.scale * 1.6;
        o.position.copy(u.p).multiplyScalar((1 - e) * (1 - e)).addScaledVector(pb, 2 * e * (1 - e)).addScaledVector(pa, e * e); o.quaternion.copy(u.q).slerp(qa, e); o.scale.setScalar(u.s + (s - u.s) * e);
        if (u.t >= BACK) { u.state = 'home'; u.t = 1; u.slot.visible = true; o.visible = false; } return;
      }
      const j = g.jets.find(j => j.by === f && j.k === k); if (!j) return;
      const turn = Math.atan2(Math.sin(j.a - u.a), Math.cos(j.a - u.a)); u.a = j.a; u.roll += (Math.max(-1, Math.min(1, -turn / Math.max(dt, .004) * .3)) - u.roll) * Math.min(1, dt * 6);
      pa.set(j.x + Math.sin(j.a) * 9 * late, 1.9 + 1.7 * foe.c.scale + Math.sin(clock * 2 + k * 2) * .15, j.z + Math.cos(j.a) * 9 * late); qa.setFromEuler(new T.Euler(0, j.a, u.roll, 'YXZ'));
      const e = ease(Math.max(0, Math.min(1, (u.t - k * .14) / OUT))); // up off the deck nose first, then down towards the target
      pb.set(0, 0, 1).applyQuaternion(u.q).multiplyScalar(4.5).add(u.p); pb.y = TALL * f.c.scale * 1.65; // over its shoulders, not through them
      o.position.copy(u.p).multiplyScalar((1 - e) * (1 - e)).addScaledVector(pb, 2 * e * (1 - e)).addScaledVector(pa, e * e); o.quaternion.copy(u.q).slerp(qa, Math.min(1, e * 1.2)); o.scale.setScalar(u.s + (size - u.s) * e);
      if (e > 0 && Math.random() < .5) { pc.set(0, 0, -.8).applyQuaternion(o.quaternion).add(o.position); puff(pc.x, pc.y + .15, pc.z, 1, 0xffb35c, .4, .16, .25); }
    });
  }
}

/* ---- Shots, sparks and wreckage ---- */
const shotMat = { a: new T.MeshBasicMaterial({ color: 0xffffff }), b: new T.MeshBasicMaterial({ color: 0xffd23f }) }, edge = new T.MeshBasicMaterial({ color: 0x5a1410, side: T.BackSide });
const ball = new T.IcosahedronGeometry(1, 1), pool = [];
function drawShots(g, late) {
  while (pool.length < g.shots.length) { const m = new T.Mesh(ball, shotMat.a), o = new T.Mesh(ball, edge); o.scale.setScalar(1.35); m.add(o); scene.add(m); pool.push(m); }
  pool.forEach((m, i) => {
    const s = g.shots[i]; if (!(m.visible = !!s)) return; if (s.y0) return FX.shot(m, s, s.by === g.a ? g.b : g.a, late, shotMat);
    m.children[0].visible = false; m.material = s.by === g.a ? shotMat.a : shotMat.b; const foe = s.by === g.a ? g.b : g.a, age = s.max - s.life, y = Math.min(1, age * Math.hypot(s.vx, s.vz) / Math.max(1, s.way - s.by.r));
    m.position.set(s.x + s.vx * late, (s.jet ? 1.9 + 1.7 * foe.c.scale : 1.4 * s.by.c.scale) * (1 - y) + 1.4 * foe.c.scale * y, s.z + s.vz * late); // level out to the target's height, so big mechs don't shoot over small ones
    m.rotation.y = Math.atan2(s.vx, s.vz); const w = s.look === 'flame' ? s.r * (.5 + age / s.max * 1.1) : s.r; m.scale.set(w, w, w * (s.look === 'bolt' ? 5 : s.look === 'seeker' ? 2.6 : s.look === 'flame' ? 1.3 : s.kind === 'gun' ? 2.2 : 1));
    if (lin && s.look !== 'flame') { m.material = FX.glow(s.by === g.a); m.scale.x *= .45; m.scale.y *= .45; m.scale.z *= 1.25; }
    if (s.look === 'seeker' && Math.random() < .35) puff(s.x, m.position.y, s.z, 1, 0xffe2c4, 1, .3, .3);
  });
}
const N = 260, bits = new T.InstancedMesh(box(1, 1, 1), new T.MeshBasicMaterial({ color: 0xffffff }), N), P = [], dummy = new T.Object3D(), col = new T.Color(); bits.frustumCulled = false; scene.add(bits);
for (let i = 0; i < N; i++) { P.push({ l: 0 }); bits.setColorAt(i, white); } let pn = 0;
function puff(x, y, z, n, c, v, size, life, up) {
  if (c === 0xffe2c4) { for (let k = 0; k < n; k++) FX.smoke(x, y, z, { v, s: size * 1.4, l: life * 2, a: .35 }); return; }
  for (let k = 0; k < n; k++) { const i = pn++ % N, a = Math.random() * 7, s = Math.random() * v; P[i] = { x, y, z, vx: Math.sin(a) * s, vz: Math.cos(a) * s, vy: up || Math.random() * v * .8, g: up ? 0 : 16, s: size * (.6 + Math.random() * .8), l: life, m: life }; bits.setColorAt(i, col.set(c)); }
  bits.instanceColor.needsUpdate = true;
}
function drawBits(dt) {
  P.forEach((p, i) => {
    if (p.l > 0) { p.l -= dt; p.vy -= p.g * dt; p.x += p.vx * dt; p.y = Math.max(.05, p.y + p.vy * dt); p.z += p.vz * dt; dummy.position.set(p.x, p.y, p.z); dummy.rotation.set(p.l * 5, p.l * 7, 0); dummy.scale.setScalar(p.s * Math.max(0, p.l / p.m)); } else dummy.scale.setScalar(0);
    dummy.updateMatrix(); bits.setMatrixAt(i, dummy.matrix);
  }); bits.instanceMatrix.needsUpdate = true;
}

/* ---- Armour damage. Every hit in the sim is traced onto the model, so plates chip and tear where it lands ---- */
const wreck = new Mechs.Debris(scene, 44), ray2 = new T.Raycaster(), from = new T.Vector3(), aim = new T.Vector3();
let light = false; { const shard = wreck.shard.bind(wreck); wreck.shard = (...a) => { if (!light || Math.random() < .3) shard(...a); }; } // gunfire throws fewer splinters than a heavy hit
function scar(e) {
  light = e.d < 20;
  const f = e.f, v = view(f), by = f === g.a ? g.b : g.a, S = f.c.scale, power = Math.min(1.7, .14 + e.d / 34), slam = e.x === (f.x + by.x) / 2 && e.z === (f.z + by.z) / 2;
  from.set(slam ? by.x : e.x, 1.6 * (slam ? by.c.scale : S), slam ? by.z : e.z);
  const dx = f.x - from.x, dz = f.z - from.z, d = Math.hypot(dx, dz) || 1; from.x -= dx / d * f.r; from.z -= dz / d * f.r;
  v.rig.root.updateWorldMatrix(true, true);
  for (let n = 0; n < 4; n++) { // spread hits over the body, and try again if one slips past
    if (e.arm && n < 2) { v.rig.named[(n ? 'arm' : 'fore') + e.arm.slice(3)].g.getWorldPosition(aim); aim.y -= .1 * S; }
    else { const w = (Math.random() - .5) * f.r * (n ? .3 : .8); aim.set(f.x + dz / d * w, TALL * S * (n ? .62 : .25 + Math.random() * .6), f.z - dx / d * w); }
    ray2.set(from, aim.sub(from).normalize()); if (v.rig.shoot(ray2, wreck, power)) return true;
  }
  return false;
}
// the armour on one part has run out: tear off what is left there, so a weak spot always looks like one
function strip(f, v, zone) {
  const face = v.body.rotation.y, out = new T.Vector3(Math.sin(face), .3, Math.cos(face)), p = new T.Vector3(), under = (j, n) => { for (; j; j = j.parent) if (j.name === n) return true; return false; };
  if (zone === 'back') { out.x *= -1; out.z *= -1; }
  v.rig.root.updateWorldMatrix(true, true);
  for (const j of [...v.rig.joints, ...(v.extra || [])]) {
    if (j.off || (zone.startsWith('arm') ? !under(j, zone) : j.name !== 'torso' && j.name !== 'pelvis')) continue;
    for (const q of j.plates) if (!q.gone) {
      if (!zone.startsWith('arm')) { j.g.localToWorld(p.copy(q.c)); const d = (p.x - v.x) * Math.sin(face) + (p.z - v.z) * Math.cos(face); if (zone === 'front' ? d < .12 * f.c.scale : d > -.12 * f.c.scale) continue; }
      v.rig.drop(j, q, wreck, out);
    }
  }
}
const PART = { front: 'Front', back: 'Back', armL: 'Left arm', armR: 'Right arm' };
function shed(v, n) { const p = []; for (const j of v.rig.joints) if (!j.off) for (const q of j.plates) if (!q.gone) p.push([j, q]); for (; n-- && p.length;) { const [j, q] = p.splice(Math.random() * p.length | 0, 1)[0]; v.rig.drop(j, q, wreck, new T.Vector3(Math.random() - .5, .4, Math.random() - .5)); } }

/* ---- Sound, made on the fly ---- */
const clips = new Promise(done => { // 2 MB of recordings, fetched once the page is up, so they never hold the menu back
  const s = document.createElement('script'); s.src = 'mech-sounds.js'; s.onload = () => done(window.MechSfx); s.onerror = () => { voice = null; mute = true; done(null); }; const go = () => document.head.append(s); document.readyState === 'complete' ? go() : addEventListener('load', go);
});
let ac, out, noise, voice, mute = false; // voice: each mech's own transform, hit and overheat sounds, from mechs.js
function audio() {
  if (ac) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  try { ac = new A(); out = ac.createGain(); out.gain.value = set.volume * .7; out.connect(ac.destination); noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } catch (e) { ac = null; return; }
  if (!mute) try { voice = new Mechs.MechSound(ac, out, clips); } catch (e) {} // if the recordings can't load, the plain sounds stay
}
const sing = (what, ...a) => { if (voice && set.volume) try { return voice[what](...a); } catch (e) {} };
function tone(type, f0, f1, len, vol) {
  if (!ac || !set.volume) return; const t = ac.currentTime, g = ac.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len); g.connect(out); let s;
  if (type === 'noise') { s = ac.createBufferSource(); s.buffer = noise; const q = ac.createBiquadFilter(); q.type = 'lowpass'; q.frequency.setValueAtTime(f0, t); q.frequency.exponentialRampToValueAtTime(f1, t + len); s.connect(q); q.connect(g); }
  else { s = ac.createOscillator(); s.type = type; s.frequency.setValueAtTime(f0, t); s.frequency.exponentialRampToValueAtTime(f1, t + len); s.connect(g); }
  s.start(t); s.stop(t + len);
}

/* ---- Words on screen ---- */
let sayT = 0; const tags = [];
function say(t, small, n) { const e = $('say'); e.textContent = t; if (small) { const s = document.createElement('small'); s.textContent = small; e.append(s); } e.classList.add('on'); sayT = n || 1.3; }
function tag(f, t) { for (const o of tags) if (o.f === f) o.l = 0; const e = document.createElement('div'); e.className = 'tag'; e.textContent = t; body.append(e); tags.push({ e, f, l: 1 }); }
const v3 = new T.Vector3();
function drawTags(dt) {
  if (sayT > 0 && !veil && (sayT -= dt) <= 0) $('say').classList.remove('on');
  for (const t of tags) { t.l -= dt; const v = view(t.f); v3.set(v.x, 4.1 * t.f.c.scale + (1 - t.l) * 1.3, v.z).project(cam); t.e.style.transform = `translate(${(v3.x + 1) / 2 * innerWidth}px,${Math.max(118, (1 - v3.y) / 2 * innerHeight)}px) translate(-50%,-50%)`; if (t.l <= 0) t.e.remove(); }
  for (let i = tags.length; i--;) if (tags[i].l <= 0) tags.splice(i, 1);
}

/* ---- The match ---- */
const INTRO = 1.5; // the pair arrive in their other form and stand up
let intro = 0, songs = [], clock = 0, g, va, vb, mode = 'title', slow = 0, shake = 0, wait = 0, acc = 0, demo = {}, endT = 0, ended = 0, told = {};
const view = f => f === g.a ? va : f !== g.b && bout && bout.view && bout.view(f) || vb;
const where = () => PLACES[store.arena] ? store.arena : store.arena === undefined && PLACES[LAB.arena || 'foundry'] ? LAB.arena || 'foundry' : null;
let bout = null; // a fight set up by a mode: { you, foe, arena, level, a, b, onEnd }
const pick = { you: M[store.you] && Mechs.SPECS[store.you] ? store.you : LAB.you || 'temper', foe: M[store.foe] && Mechs.SPECS[store.foe] ? store.foe : LAB.foe || 'bellows' };
const finale = window.Finale && !calm ? window.Finale({ THREE: T, scene, calm }) : null; let struck = 0, shown = false; // the last hit again, slowly
let rolled = 0; const skipFinale = e => { if (finale && finale.on && !e.repeat && performance.now() - rolled > 500) finale.skip(); }; // a held key or a last button mash must not skip it
function setup(level) {
  if (finale) finale.clear(); shown = false; body.classList.remove('replay');
  for (const v of [va, vb]) if (v) { scene.remove(v.g); for (const u of v.units || []) { scene.remove(u.o); u.o.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); } v.g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); }
  wreck.clear(); tags.forEach(t => t.e.remove()); tags.length = 0;
  if (window.ArenaWorld) ArenaWorld.twist = bout || mode === 'play' ? undefined : null; // no weather behind the menus
  FX.reset(); g = bout ? Sim.create(bout.level || level, bout.rnd || null, bout.you, bout.foe, bout.arena, bout) : Sim.create(level, null, pick.you, pick.foe, where()); if (bout && bout.prep) bout.prep(g); furnish(g); lin = !!(g.arena && g.arena.linear); snap = true; seen = ''; ghost = 1; intro = wait = 0; va = build(g.a); vb = build(g.b); if (bout && bout.dress) bout.dress(va, vb, g); demo = {}; acc = 0; slow = 0; endT = 0;
  $('pa').querySelector('.name').textContent = g.a.c.name; $('pb').querySelector('.name').textContent = g.b.c.name;
  for (const f of [g.a, g.b]) { f.ox = f.x; f.oz = f.z; } pose(va, g.a, g.b, 1, 1); pose(vb, g.b, g.a, 1, 1);
}
function arrive(who) {
  intro = calm ? 0 : INTRO; wait = Math.max(calm ? 1 : INTRO); songs.forEach(s => s && s.stop());
  songs = [[va, 'you', .8], [vb, 'foe', who ? .8 : .4]].filter(s => !who || s[1] === who).map(([v, , gain]) => sing('transform', v.rig, { back: true, dur: INTRO, gain }));
}
const level = () => document.querySelector('input[name=lv]:checked').value;
const wake = () => { audio(); if (ac && ac.state === 'suspended') ac.resume(); };
function start() {
  wake();
  if (mode === 'paused' && held0) { const h = held0; held0 = null; mode = 'guest'; body.classList.add('guest'); go(''); last = performance.now(); if (h.onResume) h.onResume(); return; }
  if (mode === 'paused') { mode = 'play'; body.classList.add('play'); go(''); clear(); return; }
  if (!bout) { store.level = level(); save(); } setup(store.level); told = {}; mode = 'play'; arrive(); clear();
  body.classList.add('play'); go(''); say('Fight', g.arena && g.arena.note || 'Shoot off an arm and its weapon goes with it', g.arena ? 2.2 : 1.7); body.classList.toggle('canform', Forms.can(g.a));
}
function pause() {
  if (mode !== 'play' || endT || veil) return; mode = 'paused'; body.classList.remove('play'); $('restart').hidden = !!bout; keys(); $('quit').textContent = bout ? bout.quitLabel || 'Leave this fight' : 'Change mechs'; go('paused');
}
function finish() {
  if (bout && bout.onEnd) { const b = bout; mode = 'end'; ended = performance.now(); body.classList.remove('play'); b.onEnd({ won: g.over === g.a, time: g.time, g }); return; }
  const s = g.a.stat, r = g.b.stat, won = g.over === g.a, sec = Math.round(g.time), share = Math.round(s.hurtDown / Math.max(1, s.hurt) * 100), rshare = Math.round(r.hurtDown / Math.max(1, r.hurt) * 100);
  let why;
  const foe = g.b.c.name, had = g.a.c;
  if (won) why = r.overheats && rshare > 25 ? `${foe} overheated ${times(r.overheats)}, and ${rshare}% of your damage landed while it was shut down.` : r.overheats ? `${foe} overheated ${times(r.overheats)}. Hit harder while it is down and you will finish sooner.` : `You won without making ${foe} overheat. Run hot near it and it will overcommit.`;
  else why = share > 30 ? `You overheated ${times(s.overheats)}, and ${share}% of the damage you took landed while you were shut down.` : s.slams + s.perfects < 3 ? `You barely cooled down. Landing your ${had.slam.name.toLowerCase()} and dodging at the last moment both dump heat.` : !s.arms ? `${foe} kept both arms all fight. Aim off-centre to shoot one off.` : `${foe} had ${Math.ceil(g.b.hull / g.b.c.hull * 100)}% hull left. Save your ${had.lance.name.toLowerCase()} for when it stops moving.`;
  const all = store.best || (store.best = {}), duo = g.a.key + '>' + g.b.key, best = all[duo] || (all[duo] = {}), k = store.level; if (won) (store.won || (store.won = {}))[g.a.key] = 1; let rec = '';
  if (won && (!best[k] || sec < best[k])) { best[k] = sec; rec = ' That is your best time.'; } save();
  mode = 'end'; ended = performance.now(); body.classList.remove('play');
  $('title').textContent = won ? 'You won' : 'You lost'; $('lead').textContent = why + rec; label();
  $('stats').innerHTML = [[`${sec}s`, best[k] ? `fight time, best ${best[k]}s` : 'fight time'], [`${s.overheats} / ${r.overheats}`, `overheats, you / ${foe}`], [Math.round(s.vented), 'heat dumped by slams and dodges']].map(([a, b]) => `<div><span class="big">${a}</span>${b}</div>`).join('');
  go('end');
}
const times = n => n === 1 ? 'once' : n === 2 ? 'twice' : n + ' times';

function events() {
  const live = mode === 'play';
  for (const e of g.ev) {
    if (bout && bout.event) bout.event(e, e.f && view(e.f));
    if (place && place.event) place.event(e); FX.event(e, live); if (e.t === 'arena') continue;
    const f = e.f, me = f === g.a, v = view(f), sc = f.c.scale, snd = (...a) => live && tone(...a);
    if (e.t === 'shot') { if (e.kind !== 'fan' || Math.random() < .4) puff(e.x, 1.5 * sc, e.z, 2, me ? 0xffffff : 0xffd23f, 4, .22, .14); v.kick[e.side > 0 ? 'armL' : 'armR'] = 1; e.w.life ? snd('noise', 1100, 300, .12, .09) : e.kind === 'gun' ? snd('square', (me ? 210 : 140) / Math.sqrt(e.w.dmg / 9), 60, .07, .1) : e.kind === 'lance' ? (snd('sawtooth', 900, 70, .3, .22), snd('noise', 5000, 300, .25, .3)) : snd('triangle', 330, 90, .12, .12); }
    if (e.t === 'windup' && !me) snd('sine', e.kind === 'slam' ? 130 : 300, e.kind === 'slam' ? 300 : 900, f.c[e.kind].wind, .16);
    if (e.t === 'dash') { puff(f.x, .4, f.z, 8, 0xffe2c4, 6, .4, .35); snd('noise', 2400, 300, .28, voice ? .2 : .3); if (live) sing('transform', v.rig, { dur: f.c.dash.go * 1.2, call: false, gain: me ? .45 : .35 }); }
    if (e.t === 'slam') snd('noise', 900, 120, .3, .45);
    if (e.t === 'hit') { v.flash = Math.max(v.flash, Math.min(1, .3 + e.d / 40)); scar(e); if (e.bare) puff(e.x, 1.7 * sc, e.z, 3, 0xff8a3c, 7, .24, .3); if (me) shake = Math.max(shake, Math.min(.5, e.d / 90)); snd('noise', e.d > 20 ? 1500 : 3000, 200, e.d > 20 ? .25 : .06, e.d > 20 ? (voice ? .3 : .5) : .13); if (live && e.d > 20) sing('hit', v.rig, .5); }
    if (e.t === 'bare') { strip(f, v, e.zone); slow = Math.max(slow, .06); snd('noise', 3200, 140, .35, .45); if (live) { tag(f, `${PART[e.zone]} armour gone`); if (!me && !told.bare) { told.bare = 1; say('Weak spot open', `Hits there hurt ${Math.round(R.bareHurt * 100 - 100)}% more`, 1.7); } } }
    if (e.t === 'slamhit') { slow = .1; shake = .45; snd('sine', 120, 35, .35, .7); }
    if (e.t === 'vent' && live && e.v > 1) { tag(f, `−${Math.round(e.v)} heat`); steam(f, 10); }
    if (e.t === 'perfect' && live) { slow = .14; if (e.v > 1) tag(f, `Clean dodge, −${Math.round(e.v)} heat`); else tag(f, 'Clean dodge'); steam(f, 6); snd('sine', 700, 1500, .18, .25); }
    if (e.t === 'armoff') { v.rig.arm(e.arm.slice(3), false, wreck); slow = .16; shake = .3; snd('noise', 2500, 90, .5, voice ? .3 : .7); if (live) sing('crash', v.rig, .7); if (live) { const L = e.arm === 'armL', w = (L ? f.c.lance : f.c.gun).name.toLowerCase(); say(`${me ? 'You' : f.c.name} lost ${me ? 'your' : 'its'} ${L ? 'left' : 'right'} arm`, me ? `No more ${w}, but you cool down faster` : `No more ${w}`, 1.5); } }
    if (e.t === 'down') { voice ? live && sing('overheat', v.rig, .8) : snd('sawtooth', 420, 40, .8, .3); steam(f, 26); if (live) me ? say('Overheated', touch ? 'Tap Restart to get up now, for some hull' : 'Press R to restart now, for some hull', 1.9) : say(`${f.c.name} overheated`, 'Hit it now: nearly double damage', 1.6); }
    if (e.t === 'launch') { for (const k of e.out) send(v, k, 'out'); if (live) { sing('pass', .5); if (!voice) snd('noise', 700, 3200, .9, .3); if (!me && !told.jets) { told.jets = 1; say('Jets incoming', 'Shoot them down, or make Keel overheat', 1.7); } } }
    if (e.t === 'rise' && live) sing('transform', v.rig, { back: true, dur: f.len, call: false, gain: me ? .5 : .4 });
    if (e.t === 'form' && live && e.on) { puff(f.x, .5, f.z, 8, 0xffe2c4, 5, .4, .4); snd('noise', e.on ? 700 : 2000, e.on ? 2400 : 400, .3, .3); }
    if (e.t === 'jetshot') snd('square', 420, 160, .06, .05);
    if (e.t === 'jetdown') { const y = 1.9 + 1.7 * (me ? g.b : g.a).c.scale; send(v, e.k, e.shot ? 'lost' : 'back'); if (e.shot) { v.units[e.k].fresh = true; puff(e.x, y, e.z, 14, 0xff8a3c, 7, .3, .5); snd('noise', 2600, 120, .35, .35); } }
    if (e.t === 'slow' && live) tag(f, 'Slowed');
    if (e.t === 'override') { steam(f, 12); snd('square', 90, 360, .25, .2); }
    if (e.t === 'late' && live) say('Overtime', 'Every hit hurts more and more', 2.4);
    if (e.t === 'greedy' && live && !told.greedy) { told.greedy = 1; tag(f, 'Getting greedy'); }
    if (e.t === 'end') { struck = clock; slow = calm ? 0 : finale && live ? .3 : 1.1; shake = .7; puff(f.x, 2 * sc, f.z, 30, 0xff8a3c, 16, .45, .8); snd('noise', 1800, 40, 1.4, .9); f.dead = true; shed(v, 9); }
  }
  g.ev.length = 0;
}
function steam(f, n) { for (let i = 0; i < Math.min(14, n); i++) FX.smoke(f.x, f.alt + 2.6 * f.c.scale, f.z, { c: 0xf4f1ec, v: 2, s: .5 * f.c.scale, l: 1.1, a: .5, up: 3 }); }

/* ---- Controls ---- */
let touch = matchMedia('(pointer: coarse)').matches; const key = {}, held = {}, tap = {}, mouse = { x: 0, y: -.3 }, joy = { x: 0, y: 0 };
const clear = () => { for (const o of [key, held, tap]) for (const k in o) delete o[k]; joy.x = joy.y = 0; };
const GRAB = 'Pick up what glows, again to throw';
const ACT = { KeyG: 'grab', Space: 'dash', KeyE: 'slam', KeyQ: 'lance', KeyR: 'override' }; let stay = false; // stay: the other form is switched on
const change = () => { if (g.a.st === 'form') stay = !stay; else { stay = true; tap.change = .6; } }; // pressed early, it waits for the mech to be free
const setTouch = on => { touch = on; body.classList.toggle('touch', on); keys(); };
function keys() {
  const c = Sim.derive(pick.you), hold = c.gun.name + (c.gun.range < 7 ? '. Hold, close range' : '. Hold to fire'), slam = c.slam.name + '. A hit dumps heat', dodge = 'Dodge. Go late to dump heat', k = Forms.KIT[pick.you], turn = k ? [[touch ? 'Yellow button' : 'F', `Become the ${k.title}, and stand up again`]] : [];
  const l = (touch ? [['Stick', 'Move'], ['Fire', hold], ['Special', c.lance.name], ['Slam', slam], ['Dodge', dodge], ['Grab', GRAB], ...turn] : [['W A S D', 'Move'], ['Left mouse', hold], ['Right mouse, Q', c.lance.name], ['E', slam], ['Space', dodge], ['G', GRAB], ...turn]);
  list(l);
}
const list = l => { const h = l.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join(''); document.querySelectorAll('.keys').forEach(e => { e.innerHTML = h; }); };

/* ---- Menus: title, your mech, rival, arena, then the fight ---- */
let cameFrom = 'title', screen = 'title', veil = 0, rect = null, tab = 0;
const $$ = q => [...document.querySelectorAll(q)], PLATES = () => [['', { name: 'Platform', note: 'A bare floor, nothing to hide behind' }], ...Object.entries(PLACES)];
const face = id => `<img src="img/${id}.jpg" width="192" height="160" alt="" draggable="false" onerror="this.style.visibility='hidden'">`;
const cap = s => s[0].toUpperCase() + s.slice(1), tall = id => M[id].height + ' m', what = id => M[id].alt ? `${cap(M[id].alt)}, ${tall(id)}` : tall(id);
const EACH = Math.ceil(IDS.length / 5), SIZES = ['Tiny', 'Small', 'Medium', 'Large', 'Giant'].map((n, i) => [n, IDS.slice(i * EACH, i * EACH + EACH)]).filter(s => s[1].length);
function go(to) {
  const was = screen; if (to === 'opts') cameFrom = was; screen = to; body.dataset.screen = to; rect = null;
  if (to === 'you' || to === 'foe') { tab = SIZES.findIndex(s => s[1].includes(pick[to])); grid(); choose(pick[to], true); }
  else if (was === 'you' || was === 'foe') shut();
  if (to === 'arena') { mode = 'title'; setup('normal'); arenas(); }
  steps(); if (to === 'title') tally(); if (to === 'paused' || to === 'end' || to === 'how') keys();
  const b = { title: 'play', you: 'next', foe: 'next', arena: 'fight', how: 'gotit', opts: 'setdone', paused: 'resume', end: 'again' }[to]; if (b && !touch && was !== to) (b === 'fight' ? $('go') : $(b)).focus({ preventScroll: true }); else if (document.activeElement) document.activeElement.blur();
}
function tally() { // what you have done so far, on the title screen
  const n = IDS.filter(i => (store.won || {})[i]).length, s = store.scrapper || {}; $('duelN').textContent = n ? `Won with ${n} of ${IDS.length} mechs` : `${IDS.length} mechs, ${PLATES().length} arenas`;
  for (const m of LIST) { const e = document.querySelector(`[data-mode="${m.id}"] span`); if (e) e.textContent = m.id === 'scrapper' && s.run ? `Fight ${s.run.n + 1} of 7 is waiting` : m.note; }
}
function back() {
  if (screen === 'you') { mode = 'title'; go('title'); setup('normal'); } else if (screen === 'foe') go('you'); else if (screen === 'arena') go('foe'); else if (screen === 'how') go('title'); else if (screen === 'opts') go(cameFrom);
}
function steps() {
  const at = where(), val = { you: M[pick.you].name, foe: M[pick.foe].name, arena: at ? PLACES[at].name : 'Platform' }, lab = { you: 'You', foe: 'Rival', arena: 'Arena' };
  for (const b of $('steps').children) { const k = b.dataset.go; b.innerHTML = `<small>${lab[k]}</small>${val[k]}`; k === screen ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); }
}
/* Numbers on the bars are the ones the fight uses, against the best in the roster */
const power = c => { const w = c.gun; return w.dmg * (w.n || 1) / w.every; }, READ = [['Armour', c => c.hull], ['Speed', c => c.speed], ['Firepower', power]];
const TOP = [false, true].map(boss => READ.map(r => Math.max(...IDS.map(id => r[1](Sim.derive(id, boss))))));
function choose(id, first) {
  const r = screen, c = Sim.derive(id, r === 'foe'), won = store.won || {}; pick[r] = id; store.you = pick.you; store.foe = pick.foe; save();
  $('info').innerHTML = `<h2>${M[id].name}</h2><p>${what(id)}</p><p>${c.gun.name}, ${c.lance.name.toLowerCase()}, ${c.slam.name.toLowerCase()}</p><div class="reads">${READ.map(([n, f], i) => `<span>${n}</span><i style="--v:${Math.sqrt(f(c) / TOP[+(r === 'foe')][i]).toFixed(3)}"></i>`).join('')}</div>`;
  for (const b of $('grid').children) { b.setAttribute('aria-pressed', b.dataset.id === id); b.classList.toggle('won', r === 'you' && !!won[b.dataset.id]); }
  const on = $('grid').querySelector('[aria-pressed=true]'); if (on && $('grid').scrollWidth > $('grid').clientWidth + 2) on.scrollIntoView({ block: 'nearest', inline: 'center' });
  $('next').textContent = r === 'you' ? 'Choose rival' : 'Choose arena'; steps(); show(id, !first || !model);
}
function grid() {
  const ids = SIZES[tab][1]; $('grid').style.setProperty('--n', EACH);
  $('tabs').innerHTML = SIZES.map(([n, l], i) => `<button data-tab="${i}" aria-pressed="${i === tab}">${n} <small>${M[l[0]].height}–${tall(l[l.length - 1])}</small></button>`).join('');
  $('grid').innerHTML = ids.map((id, i) => `<button data-id="${id}" aria-pressed="${id === pick[screen]}" style="animation-delay:${i * 18}ms">${face(id)}<span>${M[id].name}</span></button>`).join('');
  const won = store.won || {}; for (const b of $('grid').children) b.classList.toggle('won', screen === 'you' && !!won[b.dataset.id]);
}
function arenas() {
  const at = where() || '', a = PLATES().find(p => p[0] === at)[1];
  $('where').innerHTML = PLATES().map(([id, p]) => `<button data-at="${id}" aria-pressed="${id === at}"><img src="img/arena-${id || 'platform'}.jpg" width="320" height="180" alt="" onerror="this.style.visibility='hidden'"><span>${p.name}</span></button>`).join('');
  $('info').innerHTML = `<h2>${a.name}</h2><p>${a.note || ''}</p>`;
}
const chance = (l, not) => { let x; do x = l[Math.random() * l.length | 0]; while (x === not && l.length > 1); return x; };
const blip = up => tone('triangle', up ? 420 : 300, up ? 640 : 240, .07, .12);
$('play').onclick = () => { wake(); blip(1); go('you'); };
$('how').onclick = () => { wake(); blip(1); go('how'); }; $('opts').onclick = () => { wake(); blip(1); go('opts'); }; $('setdone').onclick = () => { blip(0); go(cameFrom); }; $('pset').onclick = () => { blip(1); go('opts'); }; $('gotit').onclick = () => { blip(0); go('title'); };
$('back').onclick = () => { blip(0); back(); }; $('steps').onclick = e => { const b = e.target.closest('button'); if (b && b.dataset.go !== screen) { blip(1); go(b.dataset.go); } };
$('next').onclick = () => { blip(1); go(screen === 'you' ? 'foe' : 'arena'); };
$('tabs').onclick = e => { const b = e.target.closest('button'); if (b) { tab = +b.dataset.tab; blip(1); grid(); } };
$('grid').onclick = e => { const b = e.target.closest('button'); if (b && b.dataset.id !== pick[screen]) { wake(); blip(1); choose(b.dataset.id); } };
$('where').onclick = e => { const b = e.target.closest('button'); if (!b) return; store.arena = b.dataset.at; save(); blip(1); setup('normal'); arenas(); steps(); };
$('quick').onclick = () => { pick.you = chance(IDS); pick.foe = chance(IDS, pick.you); store.arena = chance(PLATES().map(p => p[0])); versus(); };
$('go').onclick = () => versus(); $('resume').onclick = () => start();
$('restart').onclick = () => { if (held0) { const h = held0; held0 = null; mode = 'guest'; body.classList.add('guest'); go(''); last = performance.now(); return h.onRestart(); } mode = 'title'; seen = ''; start(); };
$('again').onclick = () => { if (performance.now() - ended > 600 && !after0('again')) start(); }; // still mashing dodge
$('fresh').onclick = () => { if (after0('more')) return; pick.foe = store.foe = chance(IDS, pick.foe); versus(); };
$('quit').onclick = $('leave').onclick = () => { if (after0('leave')) return; if (held0) { const h = held0; held0 = null; mode = 'guest'; body.classList.add('guest'); go(''); return h.onLeave(); } if (bout && bout.onQuit) return bout.onQuit(); if (bout) return home(); mode = 'title'; go('you'); };
/* Two halves in the mechs' colours shut over the menu, the fight is built behind them, then they open */
function versus() {
  if (veil) return; wake(); const e = $('vs'), at = [pick.you, pick.foe]; veil = 1; tone('noise', 500, 2600, .28, .3);
  [...e.children].forEach((d, i) => { d.style.background = '#' + room(at[i], i ? .36 : .25).getHexString(); d.innerHTML = `<span>${M[at[i]].name}</span><small>${what(at[i])}</small>`; });
  e.classList.add('on'); void e.offsetWidth; e.classList.add('shut'); const open = calm ? 0 : 320;
  setTimeout(() => { tone('sine', 120, 35, .35, .6); mode = 'title'; start(); setTimeout(() => { veil = 0; e.classList.remove('shut'); setTimeout(() => e.classList.remove('on'), open); }, 800); }, open);
}
/* Arrow keys walk the whole roster, across the size tabs */
function arrows(e) {
  if (screen !== 'you' && screen !== 'foe') return false; const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: getComputedStyle($('grid')).gridTemplateColumns.split(' ').length, ArrowUp: -getComputedStyle($('grid')).gridTemplateColumns.split(' ').length }[e.code]; if (!step) return false;
  e.preventDefault(); const id = IDS[(IDS.indexOf(pick[screen]) + step + IDS.length) % IDS.length], t = SIZES.findIndex(s => s[1].includes(id)); if (t !== tab) { tab = t; grid(); } blip(1); choose(id); $('next').focus({ preventScroll: true }); return true;
}
/* The wordmark is two live heat bars: HEAT is the left mech in the fight behind, DUEL the right one */
function mark() { [g.a, g.b].forEach((f, i) => { const s = $('mark').children[i].style; s.setProperty('--h', f.heat.toFixed(1) + '%'); s.setProperty('--c', f.heat > 75 || f.st === 'down' ? '#ffd23f' : '#ff7a2f'); }); }
/* Aim a camera at the part of the window the menu leaves free */
function free() {
  if (rect) return rect; const W = innerWidth, H = innerHeight, p = $$('.slab').find(e => e.offsetParent || e.getClientRects().length);
  if (screen === 'you' || screen === 'foe' || screen === 'arena') { const s = $('stage').getBoundingClientRect(); return rect = { x: s.left + s.width / 2, y: s.top + s.height / 2, w: s.width, h: s.height }; }
  if (!p) return rect = { x: W / 2, y: H / 2, w: W, h: H };
  const w = p.offsetWidth, h = p.offsetHeight; return rect = w < W * .9 ? { x: (W + w) / 2, y: H / 2, w: W - w, h: H } : { x: W / 2, y: Math.max(60, (H - h) / 2 + 12), w: W, h: Math.max(120, H - h) };
}
function dock(c) { const r = free(), W = innerWidth, H = innerHeight; c.setViewOffset(W, H, W / 2 - r.x, H / 2 - r.y, W, H); return r; }

/* ---- The showroom: one mech on a turntable, in a room tinted from its own paint ---- */
const bay = new T.Scene(), bayCam = new T.PerspectiveCamera(26, 1, .5, 120), table = new T.Group(), tint = new T.Color(0x24413e), aimTint = new T.Color(); let k0, model = null, turn = .5, spin = 0, fold = 0, want = 0, reach = null, grab = null, bayT = 0;
bay.background = tint; bay.fog = new T.Fog(0, 22, 60); bay.fog.color = tint;
{
  bay.add(new T.HemisphereLight(0xfff4e6, 0x40505a, .75), table); const k = new T.DirectionalLight(0xfff1dc, 1.15), b = new T.DirectionalLight(0xffb48a, .55); k.position.set(-6, 10, 8); b.position.set(7, 5, -8); bay.add(k, b);
  k0 = k; k.castShadow = true; Object.assign(k.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, far: 30 }); k.shadow.mapSize.set(1024, 1024); k.shadow.bias = -.001;
}
const floorMat = new T.MeshStandardMaterial({ roughness: 1 }), man = new T.Group();
{
  const f = mesh(new T.CircleGeometry(60, 48).rotateX(-Math.PI / 2), floorMat, 0, -.16, 0, bay); f.castShadow = false;
  mesh(new T.CylinderGeometry(1, 1.03, .16, 64), mat(0x2a3134), 0, -.08, 0, table); const rim = new T.Mesh(new T.RingGeometry(.93, .96, 64).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0xff7a2f })); rim.position.y = .006; table.add(rim);
  const y = mat(0xffd23f); mesh(new T.BoxGeometry(.44, .62, .24), y, 0, 1.13, 0, man); for (const x of [-.12, .12]) mesh(new T.BoxGeometry(.18, .84, .2), mat(0x2a3134), x, .42, 0, man); for (const x of [-.29, .29]) mesh(new T.BoxGeometry(.13, .62, .16), y, x, 1.12, 0, man); mesh(new T.SphereGeometry(.15, 12, 8), mat(0xe9b48c), 0, 1.62, 0, man); bay.add(man);
}
function room(id, l) { // a dark room colour with the mech's own hue
  const c = new T.Color(Mechs.SPECS[id].second), h = c.getHSL({}), p = new T.Color(Mechs.SPECS[id].paint).getHSL({}), u = h.s > .3 ? h : p; return new T.Color().setHSL(u.h, Math.min(.55, u.s), l);
}
function shut() { if (!model) return; if (heard) { heard.stop(); heard = null; } bay.remove(model.root); model.root.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); model = null; $('person').hidden = true; }
function show(id, unfold) {
  if (model && model.id === id) return; shut(); model = Mechs.buildMech(id); const H = Mechs.SPECS[id].height, k = TALL / H, box = new T.Box3(), v = new T.Vector3(); model.root.scale.setScalar(k); bay.add(model.root);
  reach = [0, 1].map(t => { model.update({ t, heat: 0, slump: 0, time: bayT }); model.root.updateMatrixWorld(true); box.setFromObject(model.root); return { r: Math.hypot(Math.max(-box.min.x, box.max.x), Math.max(-box.min.z, box.max.z)), h: box.max.y }; });
  aimTint.copy(room(id, .23)); if (calm) tint.copy(aimTint); want = 0; fold = unfold && !calm ? 1 : 0; $('flip').textContent = 'Transform'; man.scale.setScalar(k); $('person').hidden = false;
}
let heard = null; // the showroom's transform sound
$('flip').onclick = () => { want = want ? 0 : 1; $('flip').textContent = want ? 'Stand up' : 'Transform'; wake(); if (heard) heard.stop(); heard = null; if (voice && model && !calm) heard = sing('transform', model, { back: !want, from: fold, dur: Math.min(2.2, Math.max(1.1, Mechs.seconds(model.id) * .8)), gain: .8 }); else tone('noise', want ? 700 : 2000, want ? 2400 : 400, .35, .25); };
{ const s = $('stage'); s.addEventListener('pointerdown', e => { if (e.target !== s) return; grab = e.clientX; s.setPointerCapture(e.pointerId); }); s.addEventListener('pointermove', e => { if (grab === null) return; const d = (e.clientX - grab) * .012; grab = e.clientX; turn += d; spin = d * 60; }); for (const n of ['pointerup', 'pointercancel']) s.addEventListener(n, () => { grab = null; }); }
const fit = { r: 2, h: 4 };
function showroom(dt, t) {
  if (!model) return; bayT += dt; const s = Math.min(1, dt * 6), dur = Math.min(2.2, Math.max(1.1, Mechs.seconds(model.id) * .8));
  fold += Math.sign(want - fold) * Math.min(Math.abs(want - fold), calm ? 1 : dt / dur); const e = fold;
  if (grab === null) { spin += ((calm ? 0 : .3) - spin) * Math.min(1, dt * 2.5); turn += spin * dt; }
  model.update({ t: e, heat: 0, slump: 0, time: bayT }); model.root.rotation.y = turn; table.rotation.y = turn;
  const r = reach[0].r + (reach[1].r - reach[0].r) * e, h = reach[0].h + (reach[1].h - reach[0].h) * e; fit.r += (r - fit.r) * s; fit.h += (Math.max(h, 2) - fit.h) * s; tint.lerp(aimTint, s); floorMat.color.copy(tint).multiplyScalar(.85);
  table.scale.set(fit.r * 1.05, 1, fit.r * 1.05);
  const f = dock(bayCam), H = innerHeight, tan = Math.tan(bayCam.fov * Math.PI / 360), d = Math.max(fit.h * 1.3 * H / f.h, (fit.r * 2.1 + 3.2 * Math.max(.45, man.scale.y)) * H / f.w) / (2 * tan); bayCam.aspect = innerWidth / H; bayCam.far = d + 90; bay.fog.near = d + 8; bay.fog.far = d + 50;
  bayCam.position.set(0, fit.h * .5 + d * .16, d); bayCam.lookAt(0, fit.h * .45, 0); bayCam.updateProjectionMatrix();
  man.position.set(fit.r * 1.05 + .15 + .5 * man.scale.y, -.16, fit.r * .15); grade(false); ren.render(bay, bayCam);
  v3.copy(man.position); v3.y += 1.8 * man.scale.y + .1; v3.project(bayCam); const w = $('person').offsetWidth / 2 + 6; $('person').style.transform = `translate(${Math.min(innerWidth - w, (v3.x + 1) / 2 * innerWidth)}px,${(1 - v3.y) / 2 * H}px) translate(-50%,-100%)`;
}
/* ---- Other ways to play plug in here. See PLUGIN-API.md ---- */
const MODES = window.Modes = window.Modes || {}, LIST = window.MODE_LIST || []; let guest = null, held0 = null, ended0 = null;
const fetchAll = async m => { for (const f of m.files || []) await new Promise((ok, no) => { const css = f.endsWith('.css'), e = document.createElement(css ? 'link' : 'script'); if (css) { e.rel = 'stylesheet'; e.href = f; } else { e.src = f; e.async = false; } e.onload = ok; e.onerror = () => { e.remove(); no(new Error(f)); }; document.head.append(e); }); m.files = null; };
async function openMode(id, b) {
  const m = LIST.find(m => m.id === id), note = b && b.querySelector('span'); wake(); blip(1); if (m.busy) return; m.busy = true;
  try { if (m.files) { if (note) note.textContent = 'Loading'; await fetchAll(m); } } catch (e) { m.busy = false; if (note) note.textContent = 'That did not load. Tap to try again'; return; }
  m.busy = false; if (screen !== 'title') return; go('title'); body.classList.add('guest'); MODES[id].open(host);
}
const host = {
  settings: set, ratio: () => ratio(), touch: () => touch, audio: () => { audio(); return { ctx: ac, out, noise }; },
  root(id) { let e = $('mode-' + id); if (!e) { e = document.createElement('div'); e.id = 'mode-' + id; e.className = 'mode'; body.append(e); } return e; },
  pause(o) { held0 = o; mode = 'paused'; body.classList.remove('guest', 'play'); $('restart').hidden = !o.onRestart; $('quit').textContent = o.leaveLabel || 'Leave'; go('paused'); if (o.keys) list(o.keys); },
  result(o) { ended0 = o; mode = 'end'; ended = performance.now(); body.classList.remove('guest', 'play'); $('title').textContent = o.title; $('lead').textContent = o.lead || ''; $('stats').innerHTML = (o.stats || []).map(([a, b]) => `<div><span class="big">${a}</span>${b}</div>`).join(''); label(o); go('end'); },
  build, pose, foeView: v => { vb = v; seen = ''; }, T, Sim, Mechs, scene, cam, ren, canvas: $('c'), calm, store, save, puff, tone, say, tag, wreck, level: () => store.level || 'normal',
  fight(o) { bout = o; guest = null; body.classList.remove('guest', 'play'); mode = 'title'; start(); }, // runs a duel in the normal way, then calls o.onEnd
  takeOver(o) { guest = o; bout = null; mode = 'guest'; body.classList.remove('play'); body.classList.add('guest'); }, // o.step(dt, now) draws every frame instead of the duel
  exit() { if (guest && guest.close) guest.close(); guest = held0 = ended0 = null; bout = null; body.classList.remove('guest'); document.querySelectorAll('.mode').forEach(e => e.remove()); size(); graphics(); home(); }
};
$('modes').innerHTML = LIST.map(m => `<button data-mode="${m.id}"><b>${m.name}</b><span>${m.note}</span></button>`).join(''); $('modes').hidden = !LIST.length;
$('modes').onclick = e => { const b = e.target.closest('button'); if (b) openMode(b.dataset.mode, b); };
const label = o => { $('again').textContent = o ? o.again.label : 'Rematch'; $('fresh').textContent = o ? (o.more || {}).label : 'New rival'; $('fresh').hidden = !!o && !o.more; $('leave').textContent = o ? o.leave.label : 'Change mechs'; };
const after0 = k => { const o = ended0; if (!o) return false; ended0 = null; mode = 'guest'; body.classList.add('guest'); go(''); last = performance.now(); o[k].run(); return true; };
function home() { body.classList.remove('play'); bout = null; mode = 'title'; go('title'); setup('normal'); }
setTouch(touch);
addEventListener('keydown', e => {
  if (e.code === 'Escape' || e.code === 'KeyP') { if (screen === 'opts') back(); else if (mode === 'paused') start(); else if (mode === 'play') pause(); else if (!guest && screen !== 'end') back(); return; }
  if (guest) return; if (mode !== 'play' && arrows(e)) return;
  if (mode !== 'play') return; if (!e.metaKey && !e.ctrlKey) e.preventDefault(); key[e.code] = true; if (ACT[e.code] && !e.repeat) tap[ACT[e.code]] = .16;
  if (e.code === 'KeyF' && !e.repeat) change();
  if (e.code === 'KeyM' && !e.repeat) $('mute').click();
});
addEventListener('keyup', e => { delete key[e.code]; });
addEventListener('blur', () => { clear(); pause(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
addEventListener('contextmenu', e => { if (mode === 'play') e.preventDefault(); });
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = 1 - e.clientY / innerHeight * 2; } });
addEventListener('pointerdown', e => { if ((e.pointerType === 'touch') !== touch) setTouch(e.pointerType === 'touch'); });
$('c').addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || mode !== 'play') return; if (e.button === 0) held.gun = true; if (e.button === 2) tap.lance = .16; });
// a second button pressed while the first is held arrives as mousedown only
$('c').addEventListener('mousedown', e => { if (touch || mode !== 'play') return; if (e.button === 0) held.gun = true; if (e.button === 2) tap.lance = .16; });
addEventListener('mouseup', e => { if (e.button === 0) delete held.gun; });
document.querySelectorAll('#touch button').forEach(b => {
  const k = b.dataset.k; b.addEventListener('pointerdown', e => { e.preventDefault(); if (k === 'gun') { held.gun = true; b.setPointerCapture(e.pointerId); } else if (k === 'change') change(); else tap[k] = .16; });
  for (const n of ['pointerup', 'pointercancel']) b.addEventListener(n, () => { if (k === 'gun') delete held.gun; });
});
{
  const s = $('stick'), nub = s.firstElementChild, mv = e => { const r = s.getBoundingClientRect(); let x = (e.clientX - r.left) / 66 - 1, y = (e.clientY - r.top) / 66 - 1; const m = Math.max(1, Math.hypot(x, y)); joy.x = x / m; joy.y = y / m; nub.style.transform = `translate(${joy.x * 38}px,${joy.y * 38}px)`; };
  s.addEventListener('pointerdown', e => { s.setPointerCapture(e.pointerId); mv(e); }); s.addEventListener('pointermove', e => { if (s.hasPointerCapture(e.pointerId)) mv(e); });
  for (const n of ['pointerup', 'pointercancel']) s.addEventListener(n, () => { joy.x = joy.y = 0; nub.style.transform = ''; });
}
const ray = new T.Raycaster(), plane = new T.Plane(new T.Vector3(0, 1, 0), -1.4), hit = new T.Vector3();
function input() {
  const i = Sim.none(), a = g.a, b = g.b, on = (...k) => k.some(c => key[c]) ? 1 : 0;
  i.mx = joy.x + on('KeyD', 'ArrowRight') - on('KeyA', 'ArrowLeft'); i.mz = joy.y + on('KeyS', 'ArrowDown') - on('KeyW', 'ArrowUp');
  if (touch) { const l = Sim.dist(a, b) / a.c.gun.speed * .8; i.aim = Sim.to(a, { x: b.x + b.vx * l, z: b.z + b.vz * l }); }
  else { ray.setFromCamera(mouse, cam); i.aim = ray.ray.intersectPlane(plane, hit) ? Sim.to(a, hit) : a.face; }
  if (bout && bout.aim) bout.aim(g, i, touch);
  i.gun = !!held.gun; i.ease = true; i.form = stay; for (const k of ['dash', 'slam', 'lance', 'override', 'grab']) i[k] = tap[k] > 0;
  if (tap.change > 0 && a.st === 'free') { i.dash = true; if (Math.hypot(i.mx, i.mz) < .1) { const t = Sim.to(a, b); i.mx = Math.sin(t); i.mz = Math.cos(t); } } // standing still, it changes toward the rival
  return i;
}
function used(st) { if (st === 'dash' || st === 'held') delete tap.dash; if (st === 'leap' || st === 'rise') delete tap.slam; if (st === 'dash' || st === 'form') delete tap.change; else if (!(tap.change > 0)) stay = false; if (g.a.act2 || g.a.cd2 > 4.8) delete tap.lance; if (st === 'slamwind') delete tap.slam; if (st === 'lance') delete tap.lance; }

/* A big mech goes see-through while it stands between you and a smaller rival */
let ghost = 1;
function fade(dt) {
  const a = g.a, b = g.b, dz = va.z - vb.z, hides = mode === 'play' && a.c.scale > b.c.scale * 1.2 && dz > 0 && dz < 3.4 * a.c.scale + 1 && Math.abs(va.x - vb.x) < a.r + b.r * .5;
  const to = hides ? .32 : 1; if (ghost === to) return; ghost += Math.sign(to - ghost) * Math.min(Math.abs(to - ghost), dt * 4);
  va.body.traverse(o => { if (o.isMesh && !o.material.isShaderMaterial) { const m = o.material; if (m.solid === undefined) m.solid = m.opacity, m.clear = m.transparent; m.transparent = m.clear || ghost < 1; m.opacity = m.solid * ghost; } });
}

/* ---- Frame ---- */
const focus = new T.Vector3(), eye = new T.Vector3(); let snap = true, seen = '';
function camera(dt, t) {
  const W = innerWidth, H = innerHeight, d = Sim.dist(g.a, g.b), tall = Math.max(1, 1.0 * H / W), big = Math.max(g.a.c.scale, g.b.c.scale * .85);
  let k;
  if (mode === 'title') { dock(cam); const a = t * .06 + 2.6; focus.set((va.x + vb.x) / 2 * .5, 1.5, (va.z + vb.z) / 2 * .5); const far = 23 * tall * (.55 + .25 * big); focus.y = 1 + .5 * big; eye.set(focus.x + Math.sin(a) * far, 4 + 2.5 * big, focus.z + Math.cos(a) * far); k = 1; }
  else if (g.arena && g.arena.chase) {
    k = snap ? 1 : Math.min(1, dt * 4.5); const near = Math.min(d, 26), up = Math.max(0, g.b.c.scale - 1.3), w = d > 26 ? .38 * 26 / d : .38; const z = (7.6 + near * .54 + Math.min(4, Math.hypot(g.a.vx, g.a.vz) * .16) + g.a.alt * .5) * Math.min(1.7, tall) * (.62 + .38 * big) + up * 2;
    v3.set(va.x * (1 - w) + vb.x * w + g.a.vx * .16, 1.4 + up * 1.4 + g.a.alt * .55, va.z * (1 - w) + vb.z * w + g.a.vz * .16 - 1); focus.lerp(v3, k); v3.set(focus.x, focus.y + z * .6, focus.z + z * 1.02); eye.lerp(v3, k); snap = false;
  }
  else { k = snap ? 1 : Math.min(1, dt * 5); const up = Math.max(0, g.b.c.scale - 1.3); const z = (12.5 + d * .62) * tall * (.6 + .4 * big) + up * 2.5, steep = .95 + .3 * Math.max(0, g.a.c.scale - 1.2); v3.set(va.x * .55 + vb.x * .45, 1 + up * 1.5 + g.a.alt * .5, va.z * .55 + vb.z * .45 - 1.2); focus.lerp(v3, k); v3.set(focus.x, z * steep, focus.z + z * .92); eye.lerp(v3, k); snap = false; }
  if (window.look) { const [x, y, z] = window.look; focus.set(va.x, .9 * g.a.c.scale + g.a.alt, va.z); eye.set(va.x + x, y + g.a.alt, va.z + z); }
  cam.position.copy(eye); if (shake > 0 && !calm && set.shake) { cam.position.x += (Math.random() - .5) * shake; cam.position.y += (Math.random() - .5) * shake; } shake = Math.max(0, shake - dt * 1.6);
  cam.lookAt(focus); if (mode !== 'title') cam.clearViewOffset(); if (place && place.cam) place.cam(cam);
}
const grabber = document.querySelector('#touch [data-k=grab]');
function hud() {
  grabber.hidden = !(place && place.hand); if (place && place.hand) place.hand(grabber);
  for (const [id, f] of [['pa', g.a], ['pb', g.b]]) {
    const p = $(id); p.querySelector('.hull i').style.width = f.hull / f.c.hull * 100 + '%'; p.querySelector('.heat i').style.width = f.heat + '%'; p.classList.toggle('hot', f.heat > 75 || f.st === 'down');
  }
  body.classList.toggle('down', g.a.st === 'down'); FX.hud(g, cam);
  const s = [g.a.armL, g.a.armR, g.b.armL, g.b.armR].map(v => v > 0 ? 1 : 0).join(''); if (s === seen) return; seen = s;
  for (const [id, f] of [['pa', g.a], ['pb', g.b]]) $(id).querySelector('.arms').innerHTML = [[f.c.gun.name, f.armR], [f.c.lance.name, f.armL]]
    .map(([n, v]) => `<b class="${v > 0 ? '' : 'gone'}">${n}</b>`).join(' &nbsp;');
}
const ratio = () => Math.min(devicePixelRatio || 1, set.quality === 'low' ? 1.25 : 2);
function size() { ren.setPixelRatio(ratio()); ren.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); rect = null; FX.size(innerHeight * ren.getPixelRatio() / (2 * Math.tan(cam.fov * Math.PI / 360))); }
addEventListener('resize', () => { size(); if (guest && guest.resize) guest.resize(); }); size();
function graphics() { const on = set.quality !== 'low'; sun.castShadow = k0.castShadow = on; size(); if (guest && guest.resize) guest.resize(); } graphics();
let last = performance.now(); const DT = 1 / 60;
function frame(now) {
  requestAnimationFrame(frame);
  const real = Math.min(.05, (now - last) / 1000); last = now;
  if (mode === 'paused') return;
  if (guest) { if (mode === 'guest') guest.step(real, now / 1000); return; }
  if (screen === 'you' || screen === 'foe') { showroom(real, now / 1000); return; }
  let dt = real; if (slow > 0) { slow -= real; dt *= .18; }
  if (mode === 'play' || mode === 'title') {
    if (veil) { /* the two halves are still shut */ } else if (wait > 0) { wait -= real; intro = Math.max(0, intro - real); }
    else for (acc += dt; acc >= DT; acc -= DT) {
      g.a.ox = g.a.x; g.a.oz = g.a.z; g.b.ox = g.b.x; g.b.oz = g.b.z;
      if (mode === 'title') Sim.step(g, Sim.bot(g, 'fighter', demo), DT); else { Sim.step(g, input(), DT); used(g.a.st); for (const k in tap) if ((tap[k] -= DT) <= 0) delete tap[k]; }
      events();
    }
  }
  if (finale && shown && body.classList.contains('replay')) { if (finale.step(real, ren, innerWidth / innerHeight)) return; body.classList.remove('replay'); snap = true; endT = Math.max(endT, 1.6); }
  if (finale && g.over && mode === 'play' && !shown && endT > 1.05) { shown = true; const f = g.over === g.a ? g.b : g.a; if (finale.start({ t: struck, y: TALL * f.c.scale, size: f.c.scale, lost: f === g.a ? 'a' : 'b' })) { rolled = performance.now(); body.classList.add('replay'); $('say').classList.remove('on'); } }
  if (g.over) { endT += real; const f = g.over === g.a ? g.b : g.a, v = view(f); f.dead = true; v.g.rotation.x = Math.min(.22, endT * .5); if (mode === 'play' && endT > 1.9) finish(); if (mode === 'title' && endT > 3) setup('normal'); if (Math.random() < .3) steam(f, 1); }
  for (const f of [g.a, g.b]) if (f.st === 'down' && Math.random() < .35) steam(f, 1);
  clock += dt; wreck.posts = [g.a, g.b].map(f => ({ x: f.x, z: f.z, r: f.r * .55, h: 1.3 * f.c.scale })); wreck.step(dt * 1.55); // small models, so run gravity faster to keep their weight
  const al = g.over || wait > 0 ? 1 : acc / DT;
  pose(va, g.a, g.b, dt, al); pose(vb, g.b, g.a, dt, al); FX.step(dt, g, mode === 'play'); drawShots(g, g.over ? 0 : acc - DT); drawJets(g, g.over ? 0 : acc - DT, dt); if (place && place.step) place.step(dt, g); if (bout && bout.frame) bout.frame(g, dt); drawBits(dt); fade(real); camera(real, now / 1000); drawTags(real); if (mode === 'play') hud(); else if (screen === 'title') mark();
  grade(lin); ren.render(scene, cam); if (finale && mode === 'play' && !shown) finale.rec(clock, g);
}
addEventListener('pointerdown', skipFinale); addEventListener('keydown', skipFinale);
$('pause').onclick = () => pause();
const loud = v => { set.volume = v; if (out) out.gain.value = v * .7; $('wave').style.display = v ? '' : 'none'; $('mute').setAttribute('aria-pressed', !v); $('vol').value = Math.round(v * 100); $('volN').textContent = v ? Math.round(v * 100) + '%' : 'Off'; save(); };
let before = set.volume || .7; $('mute').onclick = () => { if (set.volume) before = set.volume; loud(set.volume ? 0 : before); $('mute').blur(); }; loud(set.volume);
$('vol').oninput = e => { loud(e.target.value / 100); }; $('vol').onchange = () => { wake(); tone('square', 210, 60, .09, .3); };
$('shake').checked = set.shake; $('shake').onchange = e => { set.shake = e.target.checked; save(); };
$('q-' + set.quality).checked = true; $('gfx').onchange = e => { set.quality = e.target.value; save(); graphics(); };
let sure = 0; $('wipe').onclick = () => { if (!sure) { sure = 1; $('wipe').textContent = 'Tap again to erase everything'; setTimeout(() => { sure = 0; $('wipe').textContent = 'Erase progress'; }, 3500); return; } sure = 0; for (const k in store) if (k !== 'settings') delete store[k]; save(); $('wipe').textContent = 'Progress erased'; tally(); };

if (['easy', 'normal', 'hard'].includes(store.level)) $('lv-' + store.level).checked = true;
FX.init({ scene, wreck, tone, tag, say: (...a) => say(...a), get ac() { return ac; }, get out() { return out; }, get noise() { return noise; }, shake: n => { shake = Math.max(shake, n); }, slow: n => { slow = Math.max(slow, n); }, near: f => Math.hypot(f.x - focus.x, f.z - focus.z) < 16 }); size();
go('title'); setup('normal'); requestAnimationFrame(frame);
window.heatDuel = { get voice() { return voice; }, key, held, tap, change, get stay() { return stay; }, get g() { return g; }, get mode() { return mode; }, get screen() { return screen; }, choose(a, b) { pick.you = a; pick.foe = b; }, start, home, scene, cam, ren, get v() { return [va, vb]; }, wreck, shed }; // for testing from the console
}

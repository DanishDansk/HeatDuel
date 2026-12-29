/* The freight yard: 68 m of concrete built for the vehicle forms. Ramps, two lines of rail, a tunnel and parked cars.
   The loose things follow the shared arena physics (ArenaWorld in arenas.js). Format: ARENA-API.md */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports, F = node ? require('./forms.js') : root.Forms, W = node ? require('./arenas.js').physics : root.ArenaWorld; if (!W) return;
  const R = 34, hyp = Math.hypot, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
  const RAILS = [{ z: -21, x0: -22, x1: 22 }, { z: 21, x0: -22, x1: 22 }], TUNNEL = { z: -21, len: 17, w: 7, h: 5.2, t: .8 };
  // each ramp: its middle, the way it climbs, length, width, height. The two on the south line face each other across a gap
  const RAMPS = [{ x: -6.1, z: 21, a: Math.PI / 2, l: 6.4, w: 4.6, h: 1.7 }, { x: 6.1, z: 21, a: -Math.PI / 2, l: 6.4, w: 4.6, h: 1.7 }, { x: 22, z: -3, a: Math.PI, l: 7, w: 5.4, h: 2 }, { x: -22, z: 3, a: 0, l: 7, w: 5.4, h: 2 }];
  const CARS = [[-27, -8, .2, 0x3c6fa8], [27.5, 9, .15, 0xb9402c], [14, 13, 1.2, 0xe8e4da], [-13, 12.5, -.9, 0x4f7f5a], [-11, -13.5, 1.9, 0xb9402c], [13, -13, .4, 0x2c3238], [4.5, 27.5, 1.5, 0xe8e4da], [-5, 27.6, 1.62, 0x3c6fa8], [27, -13, 2.7, 0xd8a53a], [-26.5, 14, .6, 0x2c3238]];
  const inTunnel = (x, z, m = 0) => Math.abs(x) < TUNNEL.len / 2 + m && Math.abs(z - TUNNEL.z) < TUNNEL.w / 2;
  const isRail = f => f.st === 'form' && F.KIT[f.key].kind === 'rail';
  /* Where a point is on a ramp: how high the deck is there, or 0 */
  const deck = (r, x, z) => { const s = Math.sin(r.a), c = Math.cos(r.a), dx = x - r.x, dz = z - r.z; return { u: dx * s + dz * c, v: dx * c - dz * s, s, c }; };
  const high = (r, q) => Math.abs(q.v) < r.w / 2 && Math.abs(q.u) < r.l / 2 ? (q.u / r.l + .5) * r.h : 0;

  W.INFO.freight = { name: 'Freight yard', x: 60, z: 60 };
  W.World.prototype.freight = function () {
    this.still(0, -1, 0, 160, 2, 160); const n = 28; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, b = this.still(Math.sin(a) * (R + 1.2), 1.5, Math.cos(a) * (R + 1.2), 8.4, 5, 1); b.quaternion.setFromEuler(0, a, 0); }
    for (const s of [-1, 1]) this.still(0, TUNNEL.h / 2, TUNNEL.z + s * (TUNNEL.w + TUNNEL.t) / 2, TUNNEL.len, TUNNEL.h, TUNNEL.t);
    for (const r of RAMPS) { const L = hyp(r.l, r.h), q = Math.atan2(r.h, r.l), b = this.still(r.x, r.h / 2 - .32, r.z, r.w, .6, L); b.quaternion.setFromEuler(-q, r.a, 0, 'YXZ'); }
    for (const [x, z, ry, paint] of CARS) this.thing('car', { x, z, ry, w: 1.1, h: .95, d: 2.2, mass: .07, soft: 1, slam: 1, paint, asleep: 1 });
    this.container(-15.5, 1.15, -5, .35, 0, 1); this.container(16, 1.15, 5, -.5, 1, 1); this.container(-10, 1.15, -27, .1, 2, 1); this.container(11, 1.15, -27, -.12, 3, 1); for (const p of this.things) p.body.sleep();
  };

  /* Ramps, tunnel walls and the round wall, for one mech. ox, oz: where it was before */
  function shape(g, f, H) {
    const flying = f.alt > 1.4 || (f.deep || 0) > .5, fh = f.y || 0; let up = 0;
    const Q = hyp(f.x, f.z), lim = R - f.r; if (Q > lim && f.alt < 1.6) { const nx = -f.x / Q, nz = -f.z / Q; f.x *= lim / Q; f.z *= lim / Q; F.bump(g, f, nx, nz, H); }
    if ((f.deep || 0) <= .5) for (const r of RAMPS) {
      const q = deck(r, f.x, f.z), m = f.r * .5, h = high(r, q);
      if (h && fh + f.alt > h - .75) { up = Math.max(up, h); f.ramp = r; continue; }
      if (Math.abs(q.v) > r.w / 2 + m || Math.abs(q.u) > r.l / 2 + m || (clamp(q.u / r.l + .5, 0, 1)) * r.h < fh + f.alt + .75) continue; // else it meets the side or the tall end
      const pu = r.l / 2 + m - q.u, pv = r.w / 2 + m - Math.abs(q.v), sv = Math.sign(q.v) || 1; if (pu < pv) { f.x += r.s0 * pu; f.z += r.c0 * pu; F.bump(g, f, r.s0, r.c0, H); } else { f.x += r.c0 * sv * pv; f.z -= r.s0 * sv * pv; F.bump(g, f, r.c0 * sv, -r.s0 * sv, H); }
    }
    if (!up && f.ramp) { const r = f.ramp, q = deck(r, f.x, f.z), slope = Math.atan2(r.h, r.l), v = f.vx * q.s + f.vz * q.c; f.ramp = null; if (q.u > r.l * .3 && f.st === 'form' && f.alt < .4 && v > 7 && F.launch(g, f, v * Math.sin(slope) + 2.4)) { f.alt = r.h; f.y = 0; } }
    f.grade = up && f.alt < .4 && f.ramp ? Math.atan2(f.ramp.h, f.ramp.l) * Math.cos(f.face - f.ramp.a) : 0;
    if (up && f.alt < .4 || up > f.y) { if (f.hop && f.alt < up) { f.hop = null; f.alt = 0; g.ev.push({ t: 'landed', f, hard: true }); } f.y = f.alt > .4 ? 0 : up; }
    if (!flying || f.alt < TUNNEL.h && inTunnel(f.x, f.z, 1)) { // tunnel walls, with a square end
      const m = f.r * .6, dz = f.z - TUNNEL.z, s = Math.sign(dz) || 1, ax = Math.abs(f.x), half = TUNNEL.len / 2, a = TUNNEL.w / 2, b = a + TUNNEL.t;
      if (ax < half + m * .7 && Math.abs(dz) > a - m && Math.abs(dz) < b + m) {
        const inn = Math.abs(dz) - (a - m), outw = b + m - Math.abs(dz), end = half + m * .7 - ax; let nx = 0, nz = 0;
        if (end < Math.min(inn, outw)) { nx = Math.sign(f.x) || 1; f.x += nx * end; } else if (inn < outw) { nz = -s; f.z -= s * inn; } else { nz = s; f.z += s * outw; } F.bump(g, f, nx, nz, H);
      }
      const tall = 3.6 * f.c.scale > TUNNEL.h && !['form', 'dash'].includes(f.st); if (tall && inTunnel(f.x, f.z, f.r * .5)) { const d = Math.sign(f.x) || 1; f.x += d * Math.min(.22, half + f.r * .5 - ax + .01); } // no headroom: a tall robot is walked back out of the mouth
    }
  }
  for (const r of RAMPS) { r.s0 = Math.sin(r.a); r.c0 = Math.cos(r.a); }

  function step(g, dt, H) {
    const Y = g.field; Y.step(dt);
    for (const f of [g.a, g.b]) {
      const foe = f === g.a ? g.b : g.a; shape(g, f, H); f.was = [f.x, f.z]; if (f.lx !== undefined) { /* forms.js sees the move and works out the crash */ }
      // rails: a train that lines up with a track drops onto it and runs faster
      const was = f.rails > 0; f.rails = Math.max(0, (f.rails || 0) - dt); if (isRail(f)) for (const t of RAILS) { const dz = f.z - t.z; if (Math.abs(dz) > 1.7 || f.x < t.x0 || f.x > t.x1 || f.v < 2) continue; const way = Math.sin(f.face) > 0 ? Math.PI / 2 : -Math.PI / 2, off = wrap(way - f.face); if (Math.abs(off) > .5) continue; f.z -= dz * Math.min(1, dt * 5); f.lz = f.z; f.lx = f.x; f.was[1] = f.z; f.face = wrap(f.face + off * Math.min(1, dt * 6)); f.rails = .15; if (!was) g.ev.push({ t: 'arena', kind: 'rails', f, x: f.x, z: f.z }); }
      // a jet lined up with the tunnel drops low and goes through it
      f.duck = 0; if (f.st === 'form' && F.KIT[f.key].kind === 'jet' && f.age > 1 && Math.abs(f.z - TUNNEL.z) < TUNNEL.w / 2 + (Math.abs(f.x) > TUNNEL.len / 2 + 3 ? 2 : 0) && Math.abs(Math.sin(f.face)) > .75) { const u = f.x * Math.sign(Math.sin(f.face)); if (u > -TUNNEL.len / 2 - 13 && u < TUNNEL.len / 2 + 3 || inTunnel(f.x, f.z) && f.alt < TUNNEL.h) { f.duck = 1.5; f.z += clamp(TUNNEL.z - f.z, -9 * dt, 9 * dt); f.lz = f.z; f.face = wrap(f.face + wrap((Math.sin(f.face) > 0 ? 1 : -1) * Math.PI / 2 - f.face) * Math.min(1, dt * 9)); } }
      // inside, nothing can hold a lock on it
      const hid = inTunnel(f.x, f.z) && f.alt < TUNNEL.h && !inTunnel(foe.x, foe.z); if (hid) { foe.lock = 0; foe.locked = false; for (const s of g.shots) if (s.by === foe && s.home) { s.home = 0; if (!s.lost) { s.lost = 1; g.ev.push({ t: 'arena', kind: 'lost lock', f, x: f.x, z: f.z }); } } } f.hid = hid;
    }
  }
  /* Tunnel, ramps and loose things stop shots. A shot from the air comes down on the roof */
  function shot(g, s) {
    const foe = s.by === g.a ? g.b : g.a, dz = Math.abs(s.z - TUNNEL.z), wall = Math.abs(s.x) < TUNNEL.len / 2 && dz > TUNNEL.w / 2 && dz < TUNNEL.w / 2 + TUNNEL.t, roof = s.y0 > TUNNEL.h && foe.hid && inTunnel(s.x, s.z);
    if (roof || wall && !(s.y0 > TUNNEL.h && !foe.hid) && !(foe.alt > TUNNEL.h)) { g.ev.push({ t: 'arena', kind: 'chip', x: s.x, z: s.z, y: roof ? TUNNEL.h : 1.4 }); return true; }
    if (s.y0 > 2 || foe.alt > 2) return false; return g.field.shot(s);
  }
  const yard = {
    name: 'Freight yard', note: 'Ramps, rails, a tunnel and cars to throw', radius: R, linear: true, chase: true, TUNNEL, RAMPS, RAILS,
    create: (g, H) => { const w = new W.World(g, 'freight', H); if (!w.near) hands(w); return w; }, step, shot, shove: (g, by, foe) => g.field.shove(by, foe), bound() {},
    steer(g, f, foe, i, H) {
      if (f.st !== 'form') { g.field.mind(f, foe, i, .6); if (3.6 * f.c.scale > TUNNEL.h && inTunnel(f.x, f.z, 5)) { i.mx = Math.sign(f.x) || 1; i.mz = .5; } return; }
      const k = F.KIT[f.key].kind; if (k === 'jet' && g.shots.some(s => s.by === foe && s.home && hyp(s.x - f.x, s.z - f.z) < 16) && Math.abs(f.x) > 10 && hyp(Math.sign(f.x) * 14 - f.x, TUNNEL.z - f.z) < 20) { const tx = Math.abs(f.z - TUNNEL.z) < 2 ? 0 : Math.sign(f.x) * 14, a = Math.atan2(tx - f.x, TUNNEL.z - f.z); i.mx = Math.sin(a); i.mz = Math.cos(a); }
      if (k === 'rail' && H.dist(f, foe) > 15) { const t = RAILS[f.z > 0 ? 1 : 0]; if (Math.abs(f.z - t.z) < 5 && Math.abs(f.x) < 18) { i.mx = Math.sign(foe.x - f.x) || 1; i.mz = clamp((t.z - f.z) * .3, -.6, .6); } }
    }
  };
  /* Picking up a car, until the shared physics brings its own: same names, so that one takes over by itself */
  function hands(w) {
    const step0 = w.step.bind(w); w.near = f => { let best = null, d = f.r + 2.2; for (const p of w.things) { if (p.body.mass > .1 * Math.max(1, f.weight) || p.by && w.t - p.fast < .5) continue; const x = p.body.position.x - f.x, z = p.body.position.z - f.z, q = hyp(x, z); if (q < d && Math.abs(wrap(Math.atan2(x, z) - f.face)) < 1.2) { d = q; best = p; } } return best; };
    w.grab = f => { const p = w.near(f); if (!p) return false; f.carry = p; p.held = f; p.body.wakeUp(); p.body.collisionFilterMask = 0; return true; };
    w.letgo = f => { const p = f.carry; if (!p) return; f.carry = null; p.held = null; p.body.collisionFilterMask = 7; };
    w.hurl = (f, a) => { const p = f.carry; if (!p) return; w.letgo(f); p.by = f; p.fast = w.t; const b = p.body, v = 24; b.velocity.set(Math.sin(a) * v + f.vx * .4, 3.2, Math.cos(a) * v + f.vz * .4); b.angularVelocity.set(Math.cos(a) * 5, 2, -Math.sin(a) * 5); };
    w.step = dt => { for (const f of [w.g.a, w.g.b]) if (f.carry && (f.carry.gone || f.st !== 'form')) w.letgo(f); step0(dt); for (const f of [w.g.a, w.g.b]) if (f.carry) { const b = f.carry.body, s = Math.sin(f.face), c = Math.cos(f.face), n = f.r + .7; b.position.set(f.x + s * n, 1.75 * f.c.scale, f.z + c * n); b.quaternion.setFromEuler(0, f.face + Math.PI / 2, .12); b.velocity.set(0, 0, 0); b.angularVelocity.set(0, 0, 0); } };
  }
  yard.view = root.document ? view : undefined;
  function noiseTex(T, size, draw, rep) { const c = document.createElement('canvas'); c.width = c.height = size; draw(c.getContext('2d'), size); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; if (rep) t.repeat.set(rep, rep); t.anisotropy = 8; t.encoding = T.sRGBEncoding; return t; }
  function view(ctx) {
    const T = ctx.THREE, G = ctx.group, sun = ctx.sun, rnd = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(77);
    ctx.fog.color.set(0xc9b9a6); ctx.fog.near = 70; ctx.fog.far = 420; sun.position.set(-38, 34, 20); sun.color.set(0xffe2b8); sun.intensity = 2.1; ctx.hemi.color.set(0xb9d2ea); ctx.hemi.groundColor.set(0x8a7355); ctx.hemi.intensity = .85;
    const std = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .92, metalness: 0 }, o)), add = (g, m, x, y, z, ry, sh = true) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); if (ry) o.rotation.y = ry; o.castShadow = sh; o.receiveShadow = true; G.add(o); return o; };
    const grain = (x, s, base, n, spread) => { x.fillStyle = base; x.fillRect(0, 0, s, s); for (let i = 0; i < n; i++) { const v = rnd(), a = rnd() * .09; x.fillStyle = v > .5 ? `rgba(255,248,235,${a})` : `rgba(30,22,14,${a})`; const r = rnd() * rnd() * spread; x.beginPath(); x.arc(rnd() * s, rnd() * s, r, 0, 7); x.fill(); } };
    // the slab: poured panels with joints, cracks, oil and old tyre arcs, painted once onto one large sheet
    const slab = noiseTex(T, 2048, (x, s) => {
      grain(x, s, '#9d968a', 9000, 26); const M = s / (R * 2), P = 8.5 * M; for (let i = 0; i * P < s; i++) for (let j = 0; j * P < s; j++) { x.fillStyle = `rgba(${rnd() > .5 ? '255,250,240' : '20,16,10'},${rnd() * .07})`; x.fillRect(i * P, j * P, P, P); }
      x.strokeStyle = 'rgba(35,28,20,.6)'; x.lineWidth = 3; for (let i = 0; i * P < s; i++) { x.beginPath(); x.moveTo(i * P, 0); x.lineTo(i * P, s); x.moveTo(0, i * P); x.lineTo(s, i * P); x.stroke(); }
      x.lineWidth = 1.4; x.strokeStyle = 'rgba(30,24,18,.55)'; for (let k = 0; k < 26; k++) { let a = rnd() * 7, px = rnd() * s, py = rnd() * s; x.beginPath(); x.moveTo(px, py); for (let i = 0; i < 14; i++) { a += (rnd() - .5) * 1.1; px += Math.cos(a) * 16; py += Math.sin(a) * 16; x.lineTo(px, py); } x.stroke(); }
      for (let k = 0; k < 16; k++) { const px = rnd() * s, py = rnd() * s, r = 14 + rnd() * 60, g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(24,18,12,${.18 + rnd() * .25})`); g.addColorStop(1, 'rgba(24,18,12,0)'); x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2); }
      x.lineWidth = 7; for (let k = 0; k < 9; k++) { x.strokeStyle = `rgba(22,18,15,${.08 + rnd() * .12})`; const px = rnd() * s, py = rnd() * s, r = 90 + rnd() * 330, a = rnd() * 7; for (const o of [0, 26]) { x.beginPath(); x.arc(px, py, r + o, a, a + .6 + rnd()); x.stroke(); } }
      const c = s / 2; x.strokeStyle = 'rgba(236,190,70,.75)'; x.lineWidth = 9; x.setLineDash([46, 34]); x.beginPath(); x.arc(c, c, 21 * M, 0, 7); x.stroke(); x.setLineDash([]); x.strokeStyle = 'rgba(238,234,224,.7)'; x.lineWidth = 7; x.beginPath(); x.arc(c, c, 6 * M, 0, 7); x.stroke();
      x.globalCompositeOperation = 'destination-out'; x.globalCompositeOperation = 'source-over'; for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(150,143,130,${rnd() * .5})`; x.fillRect(rnd() * s, rnd() * s, rnd() * 9, rnd() * 4); } // paint worn thin
    });
    const top = new T.Mesh(new T.CircleGeometry(R + 1.2, 96).rotateX(-Math.PI / 2), std(0xffffff, { map: slab, bumpMap: slab, bumpScale: .03 })); top.receiveShadow = true; G.add(top);
    const dirt = noiseTex(T, 512, (x, s) => grain(x, s, '#a78d69', 3600, 20), 60); const land = new T.Mesh(new T.CircleGeometry(520, 64).rotateX(-Math.PI / 2), std(0xffffff, { map: dirt })); land.position.y = -.35; land.receiveShadow = true; G.add(land);
    // the wall: precast barriers, with a gap in the shadows between each
    const con = noiseTex(T, 256, (x, s) => { grain(x, s, '#aaa396', 1500, 10); for (let i = 0; i < 30; i++) { x.fillStyle = `rgba(40,30,20,${rnd() * .12})`; const w = 3 + rnd() * 9; x.fillRect(rnd() * s, 0, w, s * (.3 + rnd() * .7)); } });
    const n = 54, sh = new T.Shape([[-.75, 0], [.75, 0], [.68, .3], [.3, .8], [.22, 2.1], [-.22, 2.1], [-.3, .8], [-.68, .3]].map(p => new T.Vector2(...p))), seg = 2 * Math.PI * (R + .8) / n - .12, bg = new T.ExtrudeGeometry(sh, { depth: seg, bevelEnabled: false }).translate(0, 0, -seg / 2); { const uv = bg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * .3, uv.getY(i) * .4); }
    const wall = new T.InstancedMesh(bg, std(0xffffff, { map: con }), n), d = new T.Object3D(), col = new T.Color(); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; d.position.set(Math.sin(a) * (R + .8), 0, Math.cos(a) * (R + .8)); d.rotation.y = a + Math.PI / 2 + (rnd() - .5) * .012; d.rotation.y = a + Math.PI / 2 - Math.PI / 2; d.rotation.set(0, a + Math.PI / 2, 0); d.updateMatrix(); wall.setMatrixAt(i, d.matrix); wall.setColorAt(i, i % 6 === 0 ? col.set(0xe0a93a) : col.setScalar(.86 + rnd() * .2)); } wall.castShadow = wall.receiveShadow = true; G.add(wall);
    /* ---- The yard itself ---- */
    const steel0 = std(0x6f6a63, { metalness: .75, roughness: .42 }), rust = std(0x6d4a35, { metalness: .4, roughness: .8 }), wood = std(0x55483a), many = (geo, m, list) => { const o = new T.InstancedMesh(geo, m, list.length), d = new T.Object3D(); list.forEach((p, i) => { d.position.set(p[0], p[1], p[2]); d.rotation.set(0, p[3] || 0, 0); d.updateMatrix(); o.setMatrixAt(i, d.matrix); }); o.castShadow = o.receiveShadow = true; G.add(o); return o; };
    const ties = []; for (const t of RAILS) { for (let x = t.x0; x <= t.x1; x += .95) ties.push([x, .02, t.z]); for (const s of [-.78, .78]) { add(new T.BoxGeometry(t.x1 - t.x0 + 1, .1, .2), rust, 0, .06, t.z + s); add(new T.BoxGeometry(t.x1 - t.x0 + 1, .07, .09), steel0, 0, .14, t.z + s); } } many(new T.BoxGeometry(.32, .09, 2.5), wood, ties);
    // ramps: steel deck on a welded frame, striped edge at the top
    const plate = noiseTex(T, 256, (x, s) => { x.fillStyle = '#7d7f7e'; x.fillRect(0, 0, s, s); x.strokeStyle = 'rgba(255,255,255,.28)'; x.lineWidth = 3; for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { const a = (i + j) % 2 ? 1 : -1; x.beginPath(); x.moveTo(i * 16 + 4, j * 16 + 8 - a * 4); x.lineTo(i * 16 + 12, j * 16 + 8 + a * 4); x.stroke(); } for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(80,50,30,${rnd() * .22})`; x.fillRect(rnd() * s, rnd() * s, rnd() * 26, rnd() * 9); } }), stripe = noiseTex(T, 128, (x, s) => { x.fillStyle = '#1d1c1a'; x.fillRect(0, 0, s, s); x.fillStyle = '#e2a92e'; for (let i = -1; i < 4; i++) { x.beginPath(); x.moveTo(i * 42, s); x.lineTo(i * 42 + 21, s); x.lineTo(i * 42 + 21 + 60, 0); x.lineTo(i * 42 + 60, 0); x.fill(); } });
    for (const r of RAMPS) { const g = new T.Group(), L = hyp(r.l, r.h), q = Math.atan2(r.h, r.l); g.position.set(r.x, 0, r.z); g.rotation.y = r.a; G.add(g); const put = (geo, m, x, y, z, rx) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); if (rx) o.rotation.x = rx; o.castShadow = o.receiveShadow = true; g.add(o); return o; };
      const pm = std(0xffffff, { map: plate, metalness: .45, roughness: .6 }); put(new T.BoxGeometry(r.w, .14, L), pm, 0, r.h / 2 - .06, 0, -q); put(new T.BoxGeometry(r.w, .3, .1), std(0xffffff, { map: stripe }), 0, r.h - .16, r.l / 2);
      const side = new T.Shape([[-r.l / 2, 0], [r.l / 2, 0], [r.l / 2, r.h - .1], [-r.l / 2, .02]].map(p => new T.Vector2(...p))), sg = new T.ShapeGeometry(side).rotateY(-Math.PI / 2); const sm = std(0x4a4d50, { metalness: .5, roughness: .6, side: T.DoubleSide }); for (const s of [-1, 1]) put(sg, sm, s * (r.w / 2 - .12), 0, 0); for (let i = 1; i < 4; i++) { const z = -r.l / 2 + r.l * i / 3.2, h = r.h * (z / r.l + .5); put(new T.BoxGeometry(r.w - .3, .12, .12), rust, 0, h * .5, z); } put(new T.BoxGeometry(r.w - .3, r.h * .85, .08), std(0x2b2d2e), 0, r.h * .42, r.l / 2 - .3); }
    // the tunnel: concrete box with an arched lining, lamps inside and a roof that fades while you are in it
    const tun = new T.Group(); tun.position.set(0, 0, TUNNEL.z); G.add(tun); const roofM = std(0xffffff, { map: con, transparent: true }), lamps = new T.MeshBasicMaterial({ color: 0xffd9a0 }); { const { w, t, h, len } = TUNNEL, sh = new T.Shape(); sh.moveTo(-w / 2 - t, 0); sh.lineTo(-w / 2 - t, h + 1.1); sh.lineTo(w / 2 + t, h + 1.1); sh.lineTo(w / 2 + t, 0); sh.lineTo(w / 2, 0); sh.lineTo(w / 2, h - 1.6); sh.absarc(0, h - 1.6 - .9, Math.hypot(w / 2, .9), Math.atan2(.9, w / 2), Math.PI - Math.atan2(.9, w / 2), false); sh.lineTo(-w / 2, 0); sh.lineTo(-w / 2 - t, 0);
      const geo = new T.ExtrudeGeometry(sh, { depth: len, bevelEnabled: false, curveSegments: 14 }).translate(0, 0, -len / 2).rotateY(Math.PI / 2), uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * .16, uv.getY(i) * .16); const o = new T.Mesh(geo, roofM); o.castShadow = o.receiveShadow = true; tun.add(o); for (const s of [-1, 1]) { const m = new T.Mesh(new T.BoxGeometry(.12, .5, w + t * 2), std(0xffffff, { map: stripe })); m.material.map.repeat.set(5, 1); m.position.set(s * (len / 2 + .05), h + .8, 0); tun.add(m); } for (let i = -2; i <= 2; i++) for (const s of [-1, 1]) { const l = new T.Mesh(new T.BoxGeometry(1.3, .12, .16), lamps); l.position.set(i * 3.2, h - 2, s * (w / 2 - .08)); tun.add(l); } }
    // cars and containers: drawn from the physics, dents and all
    const glass = std(0x161c22, { metalness: .6, roughness: .18 }), tyre = std(0x17181a), rim = std(0x9a9c9e, { metalness: .8, roughness: .35 }), tail = new T.MeshBasicMaterial({ color: 0x9c1c14 }), head = new T.MeshBasicMaterial({ color: 0xfff1cf });
    const body = (() => { const s = new T.Shape(), P = [[-1.1, -.22], [-1.1, .06], [-1.02, .16], [-.62, .2], [-.36, .46], [.3, .46], [.62, .18], [1.04, .1], [1.1, 0], [1.1, -.22]]; P.forEach((p, i) => i ? s.lineTo(...p) : s.moveTo(...p)); for (const c of [.68, -.68]) { const h = new T.Path(); void h; void c; } const g = new T.ExtrudeGeometry(s, { depth: .94, bevelEnabled: true, bevelThickness: .06, bevelSize: .04, bevelSegments: 2, steps: 5 }).translate(0, 0, -.47).rotateY(-Math.PI / 2); return g; })();
    const cab = (() => { const s = new T.Shape([[-.58, .2], [-.34, .43], [.28, .43], [.56, .19]].map(p => new T.Vector2(...p))); return new T.ExtrudeGeometry(s, { depth: 1.09, bevelEnabled: false }).translate(0, 0, -.545).rotateY(-Math.PI / 2); })(), front = new T.BoxGeometry(.8, .24, .34).rotateX(.0);
    const ribs = (() => { const g = new T.BoxGeometry(5.4, 2.3, 2.3, 54, 5, 5), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i); if (Math.abs(x) < 2.6 && Math.abs(y) < 1.08 && Math.abs(z) > 1.1) a.setZ(i, z * (Math.round((x + 2.7) / .1) % 4 < 2 ? 1 : .95)); } return g; })(), HUE = [0x35618f, 0xa8432e, 0x4c7a55, 0xc9c2b2];
    const paint = c => new T.Color(c).convertSRGBToLinear();
    function build(p) { const g = new T.Group(), part = (geo, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; }; g.skins = [];
      const skin = (geo, m) => { const o = part(geo.clone(), m); o.base = o.geometry.attributes.position.array.slice(); g.skins.push(o); return o; };
      if (p.kind === 'car') { skin(body, std(paint(p.paint), { metalness: .35, roughness: .38 })); skin(cab, glass); part(new T.BoxGeometry(.78, .2, .02), glass, 0, .3, .47).rotation.x = -.86; for (const x of [-.47, .47]) for (const z of [-.68, .68]) { const w = part(new T.CylinderGeometry(.235, .235, .2, 18).rotateZ(Math.PI / 2), tyre, x, -.24, z); w.add(new T.Mesh(new T.CylinderGeometry(.13, .13, .215, 10).rotateZ(Math.PI / 2), rim)); } for (const x of [-.36, .36]) { part(new T.BoxGeometry(.22, .09, .04), head, x, .03, 1.13); part(new T.BoxGeometry(.24, .08, .04), tail, x, .05, -1.13); } }
      else { skin(ribs, std(paint(HUE[p.paint % 4]), { metalness: .3, roughness: .62 })); const fr = std(0x3c3a37, { metalness: .4, roughness: .6 }); for (const y of [-1, 1]) for (const z of [-1, 1]) for (const x of [-1, 1]) skin(new T.BoxGeometry(.2, .2, .2).translate(x * 2.62, y * 1.07, z * 1.07), fr); }
      G.add(g); return g; }
    function crumple(g, p) { for (const o of g.skins) { const a = o.geometry.attributes.position.array, b = o.base; for (let i = 0; i < a.length; i += 3) { let x = b[i], y = b[i + 1], z = b[i + 2];
      if (p.bend) { const dx = x - p.at, t = p.bend / 2 * clamp(dx / .5, -1, 1) * p.fold, cs = Math.cos(t), sn = Math.sin(t); if (p.axis === 'z') { x = p.at + cs * dx + sn * z; z = -sn * dx + cs * z; } else { x = p.at + cs * dx + sn * y; y = -sn * dx + cs * y; } }
      for (const q of p.dents) { const u = x - q.x, v = y - q.y, w = z - q.z, r = 1 - Math.sqrt(u * u + v * v + w * w) / q.r; if (r <= 0) continue; const e = q.depth * r * (2 - r) * (.75 + .25 * Math.sin(b[i] * 19 + b[i + 1] * 27 + b[i + 2] * 15)); x += q.dx * e; y += q.dy * e; z += q.dz * e; } a[i] = x; a[i + 1] = y; a[i + 2] = z; } o.geometry.attributes.position.needsUpdate = true; o.geometry.computeVertexNormals(); } }
    // beyond the wall: gantry lights, hangars, a range of hills
    const steel = std(0x4a4d50, { metalness: .5, roughness: .6 }), lamp = new T.MeshBasicMaterial({ color: 0xfff4d8 }); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + .5, x = Math.sin(a) * 47, z = Math.cos(a) * 47; if (z > 30) continue; add(new T.BoxGeometry(.7, 22, .7), steel, x, 11, z, a); add(new T.BoxGeometry(6, 2.6, .5), steel, x, 22, z, a); for (let k = 0; k < 8; k++) add(new T.BoxGeometry(1, .8, .2), lamp, x - Math.sin(a) * .4 + Math.cos(a) * ((k % 4) * 1.4 - 2.1), 21.4 + (k > 3 ? 1.2 : 0), z - Math.cos(a) * .4 - Math.sin(a) * ((k % 4) * 1.4 - 2.1), a, false); }
    const skin = std(0x8d8f8c, { metalness: .35, roughness: .6 }), dark = std(0x2b2d2e); for (const [x, z, a, k] of [[-62, -92, .3, 1], [-18, -108, .05, 1.2], [34, -102, -.2, 1], [78, -78, -.6, 1.1]]) { const h = add(new T.CylinderGeometry(15 * k, 15 * k, 34, 24, 1, false, -Math.PI / 2, Math.PI).rotateX(Math.PI / 2), skin, x, -1, z, a); h.material.side = T.DoubleSide; const door = add(new T.BoxGeometry(20 * k, 9 * k, .5), dark, x + Math.sin(a) * 17.2, 4, z + Math.cos(a) * 17.2, a); void door; }
    const hill = (r, h, c, sd) => { const N = 120, P = [], ix = []; for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2, y = h * (.45 + .3 * Math.sin(a * 5 + sd) + .16 * Math.sin(a * 13 + sd * 2) + .09 * Math.sin(a * 31 + sd)); P.push(Math.sin(a) * r, -2, Math.cos(a) * r, Math.sin(a) * r * 1.08, Math.max(4, y), Math.cos(a) * r * 1.08); if (i < N) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(ix); g.computeVertexNormals(); const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: c, fog: false, side: T.DoubleSide })); G.add(m); }; hill(430, 62, 0xa79a90, 2); hill(340, 34, 0x8f7f6c, 5);
    const sky = new T.Mesh(new T.SphereGeometry(600, 32, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: { s: { value: sun.position.clone().normalize() } }, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 d;uniform vec3 s;void main(){vec3 n=normalize(d);float h=clamp(n.y,0.,1.);vec3 c=mix(vec3(.80,.74,.68),vec3(.22,.42,.70),pow(h,.55));float k=max(dot(n,s),0.);c+=vec3(1.,.8,.5)*(pow(k,350.)*2.+pow(k,8.)*.22);gl_FragColor=vec4(c,1.);}' })); G.add(sky);
    ctx.sky('#5c87b8', '#c9b9a6', '#c9b9a6', '#a78d69');
    const on = new Map(); let clang = 0, told = {}; const tell = (k, a, b) => { if (!told[k]) { told[k] = 1; ctx.say(a, b); } };
    return {
      step(dt, g) {
        if (ctx.cam) sky.position.copy(ctx.cam.position); if (ctx.cam) { const c = ctx.cam.position; tun.visible = !(c.z < TUNNEL.z + 7 && Math.abs(c.x) < 24 && c.y < 14); } // the menu camera circles the yard: never look at the back of a wall
        clang = Math.max(0, clang - dt); const Y = g.field, live = new Set();
        for (const p of Y.things) { live.add(p.id); let o = on.get(p.id); if (!o) { o = build(p); o.n = 0; on.set(p.id, o); } const P = p.body.position, q = p.body.quaternion; o.position.set(P.x, P.y, P.z); o.quaternion.set(q.x, q.y, q.z, q.w); const n = p.dents.length * 9 + p.bend; if (n !== o.n) { o.n = n; crumple(o, p); } }
        for (const [i, o] of on) if (!live.has(i)) { G.remove(o); for (const s of o.skins) s.geometry.dispose(); on.delete(i); }
        const near = [g.a, g.b].some(f => Math.abs(f.x) < TUNNEL.len / 2 + 2 && f.z > TUNNEL.z - TUNNEL.w / 2 - 4 && f.z < TUNNEL.z + TUNNEL.w / 2 && f.alt < TUNNEL.h), want = near ? .26 : 1; roofM.opacity += (want - roofM.opacity) * Math.min(1, dt * 7); roofM.depthWrite = roofM.opacity > .9;
        for (const f of [g.a, g.b]) if (f.rails > 0 && f.v > 9 && Math.random() < .5) for (const s of [-1, 1]) ctx.wreck.sparks(new T.Vector3(f.x, .16, f.z + s * .78), new T.Vector3(-Math.sin(f.face), .4, 0), 2.2, 1);
      },
      event(e) {
        if (e.t !== 'arena') return; const K = e.kind;
        if (K === 'chip') { ctx.smoke(e.x, e.y, e.z, { c: 0xc9c0b0, s: .5, l: .6, a: .5 }); }
        if (K === 'rails') { ctx.tone('noise', 2600, 900, .3, .3); ctx.tag(e.f, 'On the rails'); }
        if (K === 'lost lock') { ctx.tag(e.f, 'Lost the missiles'); }
        if (K === 'thud' && e.v > 3 && clang <= 0) { clang = .05; ctx.tone('noise', e.p.soft ? 3000 : 700, e.p.soft ? 220 : 60, .24, Math.min(.6, e.v * .03)); if (e.y < 1.2) ctx.smoke(e.x, .2, e.z, { s: .5, l: .8, a: .35, v: 2 }); }
        if (K === 'dent') { ctx.wreck.sparks(new T.Vector3(e.x, e.y, e.z), new T.Vector3(0, 1, 0), 4, 6); if (e.v > 7) ctx.tone('noise', 1700, 140, .4, .4); }
        if (K === 'struck') { ctx.shake(.5); ctx.tone('noise', 1500, 60, .5, .7); if (e.p.kind === 'car') ctx.tag(e.f, 'Hit by a car'); }
        if (K === 'smash') { ctx.shake(.3); ctx.tone('noise', 1200, 70, .4, .6); }
      }, dispose() {}
    };
  }
  if (node) module.exports = { freight: yard }; else (root.Arenas = root.Arenas || {}).freight = yard;
})(typeof self !== 'undefined' ? self : this);

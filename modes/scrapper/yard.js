/* The breaker's yard: scrap bales that slide, dent and burst, and a crane magnet that swings on its cables.
   Written to ARENA-API.md: a rules half that also runs in Node, and a picture half. */
(function (root) {
  'use strict';
  const G = 9.81, L = 8, TOP = 15, TRACK = -4, REACH = 3.3, EVERY = 12, HOLD = 1.6, WARN = 1.4; // cable length, crane height, where the crane runs, magnet reach, timings
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const bulk = f => f.mass || Math.pow(f.c.scale, 3);

  const yard = {
    name: "Breaker's yard", note: 'Bales stop shots. Mind the magnet overhead', radius: 21,
    create(g) {
      const bales = []; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + .52, d = 11.5; bales.push({ id: i, x: Math.sin(a) * d, z: Math.cos(a) * d, y: 0, vx: 0, vz: 0, vy: 0, a: g.rnd() * 3, w: 0, r: 1.45, m: 1.3, hp: 170, max: 170, seed: g.rnd() }); }
      return { bales, mag: { x: -11, v: 0, go: 1, th: 0, om: 0, t: 7, on: 0 } };
    },
    step(g, dt, H) {
      const F = g.field, M = F.mag, both = [g.a, g.b];
      // the trolley runs along the track, brakes, and the magnet swings on its cables like any pendulum
      M.t -= dt; const stop = M.t < WARN || M.on > 0, want = stop ? 0 : M.go * 5.5, acc = clamp((want - M.v) * 3, -7, 7); M.v += acc * dt; M.x += M.v * dt; if (M.x * M.go > 13) M.go *= -1;
      M.om += (-(G / L) * Math.sin(M.th) - acc / L * Math.cos(M.th) - .35 * M.om) * dt; M.th += M.om * dt; const mx = M.x + Math.sin(M.th) * L;
      if (M.t <= 0) { M.t = EVERY; M.on = HOLD; g.ev.push({ t: 'arena', kind: 'magnet', x: mx, z: TRACK }); }
      M.on = Math.max(0, M.on - dt);
      for (const f of both) {
        const dx = mx - f.x, dz = TRACK - f.z, d = Math.hypot(dx, dz), m = bulk(f); f.y = f.y || 0; f.vy = f.vy || 0;
        if (M.on > 0 && d < REACH * 2 && f.safe <= 0) { const pull = Math.min(60, 420 / (d * d + 6)) / Math.max(.3, m); f.px += dx / (d || 1) * pull * dt; f.pz += dz / (d || 1) * pull * dt; } // magnetic pull falls off with distance
        const caught = M.on > 0 && d < REACH && m < 6 && (f.y > .05 || f.safe <= 0); // it can't lift the heaviest mechs
        if (caught) { if (!f.held) { f.held = true; g.ev.push({ t: 'arena', kind: 'caught', x: f.x, z: f.z, f }); } f.vy += (clamp((2.6 - f.y) * 5, -4, 5 / Math.sqrt(Math.max(.4, m))) - f.vy) * Math.min(1, dt * 8); if (f.st !== 'down') { f.st = 'rest'; f.t = .12; f.vx *= .8; f.vz *= .8; } }
        else if (f.y > 0) { f.vy -= G * dt; if (f.st !== 'down') { f.st = 'rest'; f.t = .12; } }
        f.y += f.vy * dt; if (f.y <= 0) { if (f.vy < -2.5) { g.ev.push({ t: 'arena', kind: 'thud', x: f.x, z: f.z, f, v: -f.vy }); H.hurt(g, f, null, 2.2 * -f.vy, f.x, f.z, 0); if (g.over) return; } f.y = f.vy = 0; if (!caught) f.held = false; }
      }
      for (const b of F.bales) {
        const d = Math.hypot(mx - b.x, TRACK - b.z);
        if (M.on > 0 && d < REACH) { b.vy += (clamp((3 - b.y) * 5, -4, 5) - b.vy) * Math.min(1, dt * 8); b.vx += ((mx - b.x) * 3 - b.vx) * dt * 3; b.vz += ((TRACK - b.z) * 3 - b.vz) * dt * 3; }
        else if (b.y > 0) b.vy -= G * dt;
        b.y += b.vy * dt; if (b.y <= 0) { if (b.vy < -3) { b.hp -= b.vy * -4; g.ev.push({ t: 'arena', kind: 'drop', x: b.x, z: b.z, id: b.id }); } b.y = b.vy = 0; }
        const v = Math.hypot(b.vx, b.vz); if (v > 0 && b.y === 0) { const k = Math.max(0, v - .6 * G * dt) / v; b.vx *= k; b.vz *= k; } // sliding friction
        b.x += b.vx * dt; b.z += b.vz * dt; b.a += b.w * dt; b.w *= 1 - 2.5 * dt;
        const R = Math.hypot(b.x, b.z), lim = g.radius - b.r; if (R > lim) { const nx = b.x / R, nz = b.z / R, u = b.vx * nx + b.vz * nz; b.x = nx * lim; b.z = nz * lim; if (u > 0) { b.vx -= 1.25 * u * nx; b.vz -= 1.25 * u * nz; } }
        for (const f of both) { // mech against bale: momentum decides who moves
          if (b.y > 1.5 || f.y > 1.5) continue; const dx = b.x - f.x, dz = b.z - f.z, d = Math.hypot(dx, dz) || .01, gap = f.r + b.r - d; if (gap <= 0) continue;
          const nx = dx / d, nz = dz / d, m = bulk(f), sum = m + b.m, fvx = f.vx + f.px, fvz = f.vz + f.pz, u = (fvx - b.vx) * nx + (fvz - b.vz) * nz;
          f.x -= nx * gap * b.m / sum; f.z -= nz * gap * b.m / sum; b.x += nx * gap * m / sum; b.z += nz * gap * m / sum;
          if (u > 0) { const J = 1.15 * u * m * b.m / sum; b.vx += nx * J / b.m; b.vz += nz * J / b.m; b.w += (nx * fvz - nz * fvx) * .12; const own = f.px * nx + f.pz * nz; if (own > 0) { const k = Math.min(own, J / m); f.px -= nx * k; f.pz -= nz * k; }
            if (u > 9 && !(b.hush > g.time)) { b.hush = g.time + .4; b.hp -= (u - 6) * 7 * Math.sqrt(m); g.ev.push({ t: 'arena', kind: 'dent', x: b.x - nx * b.r, z: b.z - nz * b.r, nx, nz, id: b.id, d: u * 2 }); if (own > 6) { H.hurt(g, f, null, (own - 5) * 3, f.x + nx, f.z + nz, 0); if (g.over) return; } } }
        }
      }
      for (let i = 0; i < F.bales.length; i++) for (let k = i + 1; k < F.bales.length; k++) { const p = F.bales[i], q = F.bales[k], dx = q.x - p.x, dz = q.z - p.z, d = Math.hypot(dx, dz) || .01, gap = p.r + q.r - d; if (gap <= 0 || Math.abs(p.y - q.y) > 1.6) continue; const nx = dx / d, nz = dz / d, u = (p.vx - q.vx) * nx + (p.vz - q.vz) * nz; p.x -= nx * gap / 2; p.z -= nz * gap / 2; q.x += nx * gap / 2; q.z += nz * gap / 2; if (u > 0) { const J = .6 * u; p.vx -= nx * J; p.vz -= nz * J; q.vx += nx * J; q.vz += nz * J; } }
      for (const b of F.bales) if (b.hp <= 0) g.ev.push({ t: 'arena', kind: 'burst', x: b.x, z: b.z, y: b.y, id: b.id, vx: b.vx, vz: b.vz }); F.bales = F.bales.filter(b => b.hp > 0);
    },
    shot(g, s) {
      if (s.jet || s.kind === 'grain') return false;
      for (const b of g.field.bales) { if (b.y > 1.8 || Math.hypot(s.x - b.x, s.z - b.z) > b.r + s.r * .5) continue; const v = Math.hypot(s.vx, s.vz) || 1, p = 4 * Math.pow(s.r, 3) * v / b.m; b.hp -= s.dmg * s.by.dmg; b.vx += s.vx / v * p; b.vz += s.vz / v * p; b.w += ((s.x - b.x) * s.vz - (s.z - b.z) * s.vx) / v * p * .4; g.ev.push({ t: 'arena', kind: 'dent', x: s.x, z: s.z, nx: s.vx / v, nz: s.vz / v, id: b.id, d: s.dmg }); return true; }
      return false;
    },
    steer(g, f, foe, i) { // walk out from under the magnet, and go round bales
      const M = g.field.mag, dx = f.x - M.x, dz = f.z - TRACK; if (M.t < 2 && Math.hypot(dx, dz) < REACH + 1 && f.c.scale < 1.8 && (g.time * 10 | 0) % 3) { const d = Math.hypot(dx, dz) || 1; i.mx = dx / d; i.mz = dz / d; }
      for (const b of g.field.bales) { const x = b.x - f.x, z = b.z - f.z, d = Math.hypot(x, z); if (d < f.r + b.r + 1 && i.mx * x + i.mz * z > 0) { const s = x * i.mz - z * i.mx > 0 ? 1 : -1; i.mx += z / d * s * .9; i.mz -= x / d * s * .9; } }
    },

    view(c) {
      const T = c.THREE, g3 = c.group, rnd = (s => () => (s = Math.sin(s * 127.1 + 3.7) * 43758.5, s -= Math.floor(s)))(1.3), PAL = [0xb9584f, 0x3f6f8c, 0xd9a514, 0x8d979b, 0x7f9a48, 0xc87362].map(h => new T.Color(h));
      const mat = (h, o) => new T.MeshStandardMaterial(Object.assign({ color: h, roughness: .75, metalness: .05, flatShading: true }, o)), add = (geo, m, x, y, z, up) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; (up || g3).add(o); return o; }, box = (w, h, d, n = 1) => new T.BoxGeometry(w, h, d, n, n, n), flat = q => q.rotateX(-Math.PI / 2);
      const sea = add(flat(new T.CircleGeometry(390, 48)), mat(0x1d5f63, { roughness: .5 }), 0, -3, 0); sea.castShadow = false;
      add(new T.CylinderGeometry(22.4, 21.4, 3, 64), mat(0x4d6f6c), 0, -1.5, 0);
      const line = (geo, h, o, x, z, y = .02) => { const m = new T.Mesh(flat(geo), new T.MeshBasicMaterial({ color: h, transparent: true, opacity: o, depthWrite: false })); m.position.set(x, y, z); g3.add(m); return m; };
      line(new T.RingGeometry(20.5, 20.8, 72), 0xb9cfc6, .6, 0, 0); for (const s of [-1, 1]) line(new T.PlaneGeometry(37, .22), 0xf0c23a, .9, 0, TRACK + s * 3.4);
      for (let i = 0; i < 26; i++) line(new T.CircleGeometry(.5 + rnd() * 1.6, 7), i % 3 ? 0x3c5654 : 0x7a5a45, .35, (rnd() - .5) * 34, (rnd() - .5) * 22, .012); // oil and rust
      const posts = new T.InstancedMesh(box(.5, 1.1, .5), mat(0xe4553f), 24), rails = new T.InstancedMesh(box(5.4, .22, .16), mat(0xf0ebe0), 24), d = new T.Object3D(); posts.castShadow = rails.castShadow = true;
      for (let i = 0; i < 24; i++) { const a = (i + .5) / 24 * Math.PI * 2; d.position.set(Math.sin(a) * 21.7, .5, Math.cos(a) * 21.7); d.rotation.set(0, a, 0); d.scale.setScalar(1); d.updateMatrix(); posts.setMatrixAt(i, d.matrix); d.position.y = .85; d.updateMatrix(); rails.setMatrixAt(i, d.matrix); } g3.add(posts, rails);
      const N = 520, scrap = new T.InstancedMesh(box(1, 1, 1), mat(0xffffff), N); let n = 0; // hills of cut-up mechs all round
      for (const [x, z, r, h] of [[-40, -30, 16, 15], [-12, -48, 20, 20], [26, -44, 17, 15], [47, -20, 14, 12], [-54, -4, 14, 12], [52, 10, 12, 9]]) { add(new T.ConeGeometry(r * .92, h * .94, 9), mat(0x6e443f), x, -3 + h * .47, z).castShadow = false; for (let i = 0; i < 86 && n < N; i++) { const a = rnd() * 6.283, u = Math.sqrt(rnd()); d.position.set(x + Math.sin(a) * u * r, -3 + (1 - u) * h + .3, z + Math.cos(a) * u * r); d.rotation.set(rnd() - .5, rnd() * 6, rnd() - .5); d.scale.set(1 + rnd() * 3, .5 + rnd() * 1.4, 1 + rnd() * 2.2); d.updateMatrix(); scrap.setMatrixAt(n, d.matrix); scrap.setColorAt(n++, PAL[rnd() * 6 | 0]); } } scrap.count = n; g3.add(scrap);
      // the crane
      const steel = mat(0xd9772b), dark = mat(0x30363a, { metalness: .4 }); for (const s of [-1, 1]) { for (const z of [-4, 4]) add(box(1.2, TOP + 3, 1.2), steel, s * 25, (TOP - 3) / 2, TRACK + z); add(box(1.2, 1.2, 9), steel, s * 25, TOP - .6, TRACK); } for (const z of [-1.6, 1.6]) add(box(53, 1.4, .8), steel, 0, TOP + .5, TRACK + z);
      const cart = add(box(3.4, 1.6, 4.4), dark, 0, TOP + 1.6, TRACK), arm = new T.Group(); arm.position.y = -1.2; cart.add(arm); for (const s of [-1, 1]) add(new T.CylinderGeometry(.08, .08, L, 6), dark, s * 1.1, -L / 2, 0, arm);
      add(new T.CylinderGeometry(2.6, 2.9, 1, 26), dark, 0, -L, 0, arm); const face = add(new T.CylinderGeometry(2.7, 2.7, .24, 26), new T.MeshStandardMaterial({ color: 0xe4553f, emissive: 0xff4a12, emissiveIntensity: 0, roughness: .5 }), 0, -L - .55, 0, arm);
      const spot = line(new T.RingGeometry(REACH - .35, REACH, 48), 0xffd23f, 1, 0, TRACK, .05), fill = line(new T.CircleGeometry(REACH, 40), 0xffd23f, .2, 0, TRACK, .045);
      // a bale is one mesh of squashed car bodies, dented where it is hit
      const bodies = {}; function make(b) {
        const P = [], N = [], C = [], push = (geo, col) => { const q = geo.toNonIndexed(); P.push(...q.attributes.position.array); N.push(...q.attributes.normal.array); for (let i = 0; i < q.attributes.position.count; i++) C.push(col.r, col.g, col.b); }, r2 = (s => () => (s = Math.sin(s * 91.7 + 1.1) * 43758.5, s -= Math.floor(s)))(b.seed + .1);
        for (let i = 0; i < 3; i++) for (let k = 0; k < 2; k++) push(box(.94, .92, 1.75 + r2() * .3, 3).translate((i - 1) * .97, .48 + k * .96, 0), PAL[r2() * 6 | 0]); const band = new T.Color(0x23282b); for (const s of [-.75, .75]) push(box(.09, 2, 2.1, 1).translate(s, .97, 0), band);
        const geo = new T.BufferGeometry(); for (const [k, a] of [['position', P], ['normal', N], ['color', C]]) geo.setAttribute(k, new T.Float32BufferAttribute(a, 3)); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const h = Math.sin(p.getX(i) * 37 + p.getY(i) * 91 + p.getZ(i) * 53 + b.seed * 9) * .05; p.setXYZ(i, p.getX(i) + h, Math.max(0, p.getY(i) + h * (p.getY(i) > .1)), p.getZ(i) - h); } geo.computeVertexNormals();
        return bodies[b.id] = { o: add(geo, mat(0xffffff, { vertexColors: true, metalness: .2 }), b.x, 0, b.z), geo };
      }
      const p = new T.Vector3(), q = new T.Vector3();
      function dent(e) { const w = bodies[e.id]; if (!w) return; w.o.updateMatrixWorld(); w.o.worldToLocal(p.set(e.x, 1 + (rnd() - .5) * .9, e.z)); q.set(e.nx, -.12, e.nz).applyQuaternion(w.o.quaternion.clone().invert()); const A = w.geo.attributes.position, deep = Math.min(.55, .07 + e.d * .009), R = .75 + deep; for (let i = 0; i < A.count; i++) { const dx = A.getX(i) - p.x, dy = A.getY(i) - p.y, dz = A.getZ(i) - p.z, k = 1 - Math.sqrt(dx * dx + dy * dy + dz * dz) / R; if (k > 0) A.setXYZ(i, clamp(A.getX(i) + q.x * deep * k, -1.6, 1.6), Math.max(0, A.getY(i) + q.y * deep * k), clamp(A.getZ(i) + q.z * deep * k, -1.3, 1.3)); } A.needsUpdate = true; w.geo.computeVertexNormals(); c.puff(e.x, 1.1, e.z, 3, 0xffc27a, 5, .16, .25); }
      return {
        step(dt, g) {
          const F = g.field, M = F.mag; cart.position.x = M.x; arm.rotation.z = M.th; const on = M.on > 0, soon = !on && M.t < WARN, mx = M.x + Math.sin(M.th) * L; face.material.emissiveIntensity = on ? 1.6 : soon ? .5 + .5 * Math.sin(g.time * 22) : 0;
          spot.position.x = fill.position.x = mx; spot.visible = fill.visible = on || M.t < 4; fill.material.opacity = on ? .5 : soon ? .32 : .12;
          for (const b of F.bales) { const w = bodies[b.id] || make(b); w.o.position.set(b.x, b.y, b.z); w.o.rotation.y = b.a; }
        },
        event(e) {
          if (e.t !== 'arena') return; if (e.kind === 'dent') { dent(e); if (e.d > 15) c.tone('noise', 1700, 180, .2, .22); }
          if (e.kind === 'burst') { const w = bodies[e.id]; if (w) { g3.remove(w.o); w.geo.dispose(); w.o.material.dispose(); delete bodies[e.id]; } for (let i = 0; i < 9; i++) c.wreck.shard(p.set(e.x + rnd() - .5, .6 + e.y + rnd() * 1.2, e.z + rnd() - .5), .35 + rnd() * .3, '#' + PAL[i % 6].getHexString(), q.set(rnd() - .5 + e.vx * .1, .6, rnd() - .5 + e.vz * .1).normalize().clone(), 9); c.puff(e.x, 1, e.z, 14, 0xd9b48a, 6, .4, .5); c.tone('noise', 1500, 70, .6, .5); c.shake(.25); }
          if (e.kind === 'magnet') c.tone('sine', 60, 95, 1.5, .35); if (e.kind === 'caught') { c.tag(e.f, 'Caught by the magnet'); c.tone('noise', 2600, 300, .16, .4); } if (e.kind === 'thud' || e.kind === 'drop') { c.puff(e.x, .2, e.z, 12, 0xd9c8a8, 5, .4, .5); c.tone('noise', 500, 50, .35, .5); c.shake(.25); }
        }, dispose() {}
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = { yard }; else (root.Arenas = root.Arenas || {}).yard = yard;
})(typeof self !== 'undefined' ? self : this);

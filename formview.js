/* Vehicle and beast forms: how they move on screen, with smoke, tracks, sound and the lock-on marks. The rules are in forms.js.
   Everything here is driven by the numbers the rules use, so a foot never slides and a wheel never spins at the wrong speed. */
Forms.view = (() => {
  const T = THREE, D = Math.PI / 180, G = 9.81, U = 3.8 / 9; // U: metres in the arena for one unit of a model, at scale 1
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }, wrap = Forms.wrap;
  const v1 = new T.Vector3(), v2 = new T.Vector3(), v3 = new T.Vector3(), q1 = new T.Quaternion(), X = new T.Vector3(1, 0, 0), Y = new T.Vector3(0, 1, 0);
  let scene, smokeP, marks, flames, ctx = null, views = [];

  /* ---- Smoke, dust and steam: soft round puffs that grow, slow down and fade ---- */
  const N = 700, S = [];
  function makeSmoke() {
    const g = new T.BufferGeometry(); for (const [n, k] of [['position', 3], ['tint', 4], ['size', 1]]) g.setAttribute(n, new T.BufferAttribute(new Float32Array(N * k), k).setUsage(T.DynamicDrawUsage));
    const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { h: { value: 800 } },
      vertexShader: 'attribute vec4 tint;attribute float size;varying vec4 c;varying float s;uniform float h;void main(){c=tint;s=position.x*3.1+position.z*1.7;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=size*h/max(1.,-p.z);}',
      fragmentShader: 'varying vec4 c;varying float s;float n(vec2 p){return sin(p.x*9.+s)*sin(p.y*8.-s)+.5*sin(p.x*19.-s*2.)*sin(p.y*17.+s);}void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;float a=smoothstep(1.,.15,r+.16*n(p));gl_FragColor=vec4(c.rgb*(1.05-.35*gl_PointCoord.y),a*c.a);}' });
    smokeP = new T.Points(g, m); smokeP.frustumCulled = false; smokeP.renderOrder = 5; scene.add(smokeP); for (let i = 0; i < N; i++) S.push({ l: 0 });
  }
  let sn = 0; const tint = new T.Color();
  // life in seconds, grow in metres a second, up: how fast it rises
  function smoke(x, y, z, o) { const p = S[sn++ % N]; tint.set(o.c ?? 0xd8cbb8); p.x = x; p.y = y; p.z = z; p.vx = (o.vx || 0) + (Math.random() - .5) * (o.v ?? 1.5); p.vz = (o.vz || 0) + (Math.random() - .5) * (o.v ?? 1.5); p.vy = (o.up ?? .6) * (.7 + Math.random() * .6); p.s = (o.s ?? .6) * (.7 + Math.random() * .6); p.g = o.grow ?? 1.6; p.l = p.m = (o.l ?? 1.1) * (.7 + Math.random() * .6); p.a = o.a ?? .5; p.r = tint.r; p.q = tint.g; p.b = tint.b; }
  function drawSmoke(dt) {
    const A = smokeP.geometry.attributes, P = A.position.array, C = A.tint.array, Z = A.size.array, k = Math.exp(-dt * 1.7);
    for (let i = 0; i < N; i++) { const p = S[i]; if (p.l <= 0) { Z[i] = 0; C[i * 4 + 3] = 0; continue; } p.l -= dt; p.vx *= k; p.vz *= k; p.vy *= k; p.x += p.vx * dt + .25 * dt; p.y = Math.max(p.s * .25, p.y + p.vy * dt); p.z += p.vz * dt; p.s += p.g * dt; const u = Math.max(0, p.l / p.m); P[i * 3] = p.x; P[i * 3 + 1] = p.y; P[i * 3 + 2] = p.z; C[i * 4] = p.r; C[i * 4 + 1] = p.q; C[i * 4 + 2] = p.b; C[i * 4 + 3] = p.a * Math.min(1, u * 1.6) * Math.min(1, (1 - u) * 9 + .3); Z[i] = p.s; }
    A.position.needsUpdate = A.tint.needsUpdate = A.size.needsUpdate = true;
  }

  /* ---- Marks left on the ground: footprints, wheel ruts, scorches ---- */
  const MK = 420; let mn = 0; const dm = new T.Object3D();
  function makeMarks() {
    marks = {}; const tex = draw => { const c = document.createElement('canvas'); c.width = c.height = 128; draw(c.getContext('2d')); return new T.CanvasTexture(c); };
    const foot = tex(x => { x.fillStyle = '#000'; x.filter = 'blur(2px)'; x.beginPath(); x.ellipse(64, 80, 21, 26, 0, 0, 7); x.fill(); for (const a of [-.62, 0, .62]) { x.save(); x.translate(64, 78); x.rotate(a); x.beginPath(); x.moveTo(-10, -10); x.lineTo(-7, -48); x.lineTo(0, -70); x.lineTo(7, -48); x.lineTo(10, -10); x.fill(); x.restore(); } });
    const rut = tex(x => { const g = x.createLinearGradient(0, 0, 128, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.25, 'rgba(0,0,0,.9)'); g.addColorStop(.75, 'rgba(0,0,0,.9)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
    const burn = tex(x => { const g = x.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(0,0,0,.95)'); g.addColorStop(.5, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
    for (const [n, t, c, o] of [['foot', foot, 0x2c241c, .55], ['rut', rut, 0x2a231d, .4], ['burn', burn, 0x16110d, .6]]) {
      const m = new T.InstancedMesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).rotateY(Math.PI), new T.MeshBasicMaterial({ map: t, color: c, transparent: true, opacity: o, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), MK); m.frustumCulled = false; m.renderOrder = 1; dm.scale.setScalar(0); dm.updateMatrix(); for (let i = 0; i < MK; i++) m.setMatrixAt(i, dm.matrix); m.n = 0; scene.add(m); marks[n] = m;
    }
  }
  function mark(kind, x, z, a, w, l) { const m = marks[kind]; dm.position.set(x, .025 + (m.n % 40) * .0004, z); dm.rotation.set(0, a, 0); dm.scale.set(w, 1, l); dm.updateMatrix(); m.setMatrixAt(m.n++ % MK, dm.matrix); m.instanceMatrix.needsUpdate = true; }
  const wipe = () => { dm.scale.setScalar(0); dm.updateMatrix(); for (const k in marks) { for (let i = 0; i < MK; i++) marks[k].setMatrixAt(i, dm.matrix); marks[k].instanceMatrix.needsUpdate = true; } for (const p of S) p.l = 0; };

  /* ---- Sound: filtered noise only, so nothing can turn into a tune ---- */
  function hum(v, id, f, q, vol) { // a running noise: engine, jet
    if (!ctx || !ctx.ac) return; const A = ctx.ac, k = v.hums || (v.hums = {}); let h = k[id];
    if (!h) { if (vol < .004) return; const s = A.createBufferSource(); s.buffer = ctx.noise; s.loop = true; const b = A.createBiquadFilter(); b.type = 'bandpass'; const g = A.createGain(); g.gain.value = 0; s.connect(b); b.connect(g); g.connect(ctx.out); s.start(0, Math.random()); h = k[id] = { s, b, g }; }
    h.b.frequency.setTargetAtTime(f, A.currentTime, .06); h.b.Q.value = q; h.g.gain.setTargetAtTime(vol, A.currentTime, .06);
  }
  const quiet = v => { for (const k in v.hums || {}) { try { v.hums[k].g.gain.value = 0; v.hums[k].s.stop(); } catch (e) {} } v.hums = {}; };
  const thud = (f0, len, vol) => ctx && ctx.live && ctx.tone('noise', f0, 30, len, vol);

  /* ---- Joints ---- */
  const turn = (v, n, x, y, z) => { const j = v.rig.named[n]; if (j) { if (x) j.g.rotateX(x * D); if (y) j.g.rotateY(y * D); if (z) j.g.rotateZ(z * D); } };
  const euler = new T.Euler(), put = (v, n, x, y, z, w) => { const g = v.rig.named[n].g; q1.setFromEuler(euler.set(x * D, y * D, z * D)); g.quaternion.slerp(q1, w); };
  const spot = (v, n, out = v1, x = 0, y = 0, z = 0) => { const g = v.rig.named[n].g; g.updateWorldMatrix(true, false); return out.set(x, y, z).applyMatrix4(g.matrixWorld); };
  const ik = (A, B, h, f, bend) => { const d = Math.min(Math.hypot(h, f), (A + B) * .998), k = d / Math.hypot(h, f); h *= k; f *= k; const p = Math.atan2(f, h) + bend * Math.acos(clamp((A * A + d * d - B * B) / (2 * A * d), -1, 1)), q = Math.atan2(f - A * Math.sin(p), h - A * Math.cos(p)); return [-p / D, -q / D]; };
  // turn the whole body about a point h above its feet
  function tilt(v, h, pitch, roll, up) { if (!v.rig.k) v.rig.k = 1; const b = v.rig.body; b.rotation.set(pitch, 0, roll, 'YXZ'); v2.set(0, h, 0).applyEuler(b.rotation); b.position.x = -v2.x; b.position.z = -v2.z; b.position.y += (up || 0) + h - v2.y; }

  /* ---- Turning a joint about a direction in the arena, whatever way its own axes point ---- */
  const qa = new T.Quaternion(), qb = new T.Quaternion(), qc = new T.Quaternion(), va = new T.Vector3(), vb = new T.Vector3(), vc = new T.Vector3(), vd = new T.Vector3(), ve = new T.Vector3(), vf = new T.Vector3();
  function rotW(g, q) { g.parent.getWorldQuaternion(qb); g.getWorldQuaternion(qc); g.quaternion.copy(qb.invert().multiply(q).multiply(qc)); g.updateWorldMatrix(false, true); }
  const spinW = (g, axis, a) => rotW(g, qa.setFromAxisAngle(axis, a));
  /* ---- Legs with real footholds: a foot on the ground keeps its spot in the arena until it is lifted, so it cannot slide ---- */
  function legsOf(v, list) { // list: [hip, knee, foot or null, phase]
    if (v.legs) return v.legs; return v.legs = list.map(([h, k, f, ph]) => { const n = v.rig.named, L = { hip: n[h].g, knee: n[k].g, foot: f && n[f].g, ph, tip: new T.Vector3(), rest: new T.Vector3(), at: new T.Vector3(), from: new T.Vector3(), on: true, new: true };
      if (!L.foot) { let far = 0; L.knee.traverse(o => { if (!o.isMesh || !o.geometry) return; const P = o.geometry.attributes.position; o.updateMatrix(); for (let i = 0; i < P.count; i++) { va.fromBufferAttribute(P, i); let q = o; while (q !== L.knee) { va.applyMatrix4(q.matrix); q = q.parent; } if (va.length() > far) { far = va.length(); L.tip.copy(va); } } }); } return L; });
  }
  const tipOf = (L, o) => L.foot ? o.setFromMatrixPosition(L.foot.matrixWorld) : o.copy(L.tip).applyMatrix4(L.knee.matrixWorld);
  function restLegs(v, list) { v.body.updateWorldMatrix(true, true); for (const L of legsOf(v, list)) { v.body.worldToLocal(tipOf(L, L.rest)); if (L.foot) { L.q = L.q || new T.Quaternion(); v.body.getWorldQuaternion(qb).invert(); L.foot.getWorldQuaternion(L.q).premultiply(qb); } } }
  function walkLegs(v, f, dt, w, o) {
    const s = v.s, mvx = s.px === undefined || w < .3 ? f.vx : (v.x - s.px) / Math.max(dt, .004), mvz = s.pz === undefined || w < .3 ? f.vz : (v.z - s.pz) / Math.max(dt, .004); s.px = v.x; s.pz = v.z; s.mx = (s.mx || 0) + (clamp(mvx, -25, 25) - (s.mx || 0)) * Math.min(1, dt * 14); s.mz = (s.mz || 0) + (clamp(mvz, -25, 25) - (s.mz || 0)) * Math.min(1, dt * 14);
    const sp = Math.hypot(s.mx, s.mz), yaw = v.body.rotation.y, wy = s.yaw === undefined ? 0 : wrap(yaw - s.yaw) / Math.max(dt, .004); s.yaw = yaw; v.body.updateWorldMatrix(true, true); let far = 0;
    for (const L of v.legs) { L.home = L.home || new T.Vector3(); L.home.copy(L.rest); v.body.localToWorld(L.home); if (L.new || w < .3) { L.at.copy(L.home); L.new = false; L.on = true; } far = Math.max(far, Math.hypot(L.at.x - L.home.x, L.at.z - L.home.z)); }
    const pace = Math.max(sp, Math.abs(wy) * o.span, far > .12 * o.stride ? .9 : 0), T1 = o.stride / Math.max(pace, .01), before = s.ph || 0; s.ph = (before + dt / T1) % 1;
    for (const L of v.legs) {
      const p = (s.ph + L.ph) % 1, on = p < o.duty; if (on && !L.on && pace > .5) { mark('foot', L.at.x, L.at.z, yaw, o.print, o.print * 1.3); if (o.dust) for (let i = 0; i < o.dust; i++) smoke(L.at.x, .1, L.at.z, { s: .4 * f.c.scale, v: 2, up: .4, l: .7, a: .28 }); if (o.boom) thud(150, .14, o.boom * Math.min(1, .4 + sp / 14)); }
      if (!on && L.on) L.from.copy(L.at); L.on = on; va.copy(L.at);
      if (!on) { const e = (p - o.duty) / (1 - o.duty), k = e * e * (3 - 2 * e), lead = (1 - e) * (1 - o.duty) * T1 + o.duty * T1 / 2; vb.copy(L.home); vb.x += clamp(s.mx * lead, -o.stride, o.stride); vb.z += clamp(s.mz * lead, -o.stride, o.stride); L.at.set(L.from.x + (vb.x - L.from.x) * k, L.home.y, L.from.z + (vb.z - L.from.z) * k); va.copy(L.at); va.y += Math.sin(Math.PI * e) * o.lift; }
      else { L.at.y = L.home.y; va.y = L.home.y; if (Math.hypot(L.at.x - L.home.x, L.at.z - L.home.z) > o.stride * .8) { L.at.lerp(L.home, .3); va.copy(L.at); } }
      va.y += (o.air || 0); tipOf(L, vb); va.lerp(vb, 1 - w); step2(L, va, w, v);
    }
  }
  function step2(L, to, w, v) { // bend the knee to the right length, then swing the hip
    const h = vc.setFromMatrixPosition(L.hip.matrixWorld), k = vd.setFromMatrixPosition(L.knee.matrixWorld), p = tipOf(L, ve), A = h.distanceTo(k), B = k.distanceTo(p), D1 = clamp(h.distanceTo(to), Math.abs(A - B) + .02, (A + B) * .995);
    const now = Math.acos(clamp((A * A + B * B - h.distanceToSquared(p)) / (2 * A * B), -1, 1)), then = Math.acos(clamp((A * A + B * B - D1 * D1) / (2 * A * B), -1, 1)); vf.copy(h).sub(k).cross(p.clone().sub(k)); if (vf.lengthSq() > 1e-8) spinW(L.knee, vf.normalize(), then - now);
    tipOf(L, ve).sub(h).normalize(); vb.copy(to).sub(h).normalize(); rotW(L.hip, qa.setFromUnitVectors(ve, vb));
    if (L.foot) { v.body.getWorldQuaternion(qb).multiply(L.q); L.foot.parent.getWorldQuaternion(qc).invert().multiply(qb); L.foot.quaternion.slerp(qc, w); L.foot.updateWorldMatrix(false, true); }
  }
  const side = v => vf.set(1, 0, 0).transformDirection(v.body.matrixWorld);
  const QUAD = a => [['thighL', 'shinL', 'footL', a[0]], ['thighR', 'shinR', 'footR', a[1]], ['armL', 'foreL', 'handL', a[2]], ['armR', 'foreR', 'handR', a[3]]];
  const ease2 = (s, n, to, r) => (s[n] = (s[n] || 0) + (to - (s[n] || 0)) * r);
  const POSE = {
    burnish(v, f, foe, dt, w, time) {
      const s = v.s, c = f.c.scale, sp = f.v || 0; s.acc = (s.acc || 0) + ((sp - (s.v0 ?? sp)) / Math.max(dt, .004) - (s.acc || 0)) * Math.min(1, dt * 7); s.v0 = sp; v.body.updateWorldMatrix(true, true);
      const r = .3 * c, X1 = side(v).clone(), up = va.set(0, 1, 0).clone(); s.roll = ((s.roll || 0) + sp * dt / r * (f.braking ? .6 : 1) + (f.stoke && sp < 9 ? dt * 18 : 0)) % (Math.PI * 2); ease2(s, 'st', clamp((f.turn || 0) * .16 + (f.drift || 0) * -.9, -.5, .5), Math.min(1, dt * 12));
      tilt(v, .3 * v.rig.k, -clamp(s.acc * .0022, -.045, .03) * w, (f.bank * .05 + Math.sin(time * 31) * .003 * Math.min(1, sp / 10)) * w); v.body.updateWorldMatrix(false, true);
      for (const n of ['F', 'R']) for (const S of [1, -1]) { const g = v.rig.named['wheel' + n + S].g; spinW(g, X1, s.roll * w); if (n === 'F') spinW(g, up, s.st * w); }
      const A = Math.sin(f.face), B = Math.cos(f.face); if (w > .9 && sp > 3) { s.rut = (s.rut || 0) + sp * dt; const slide = Math.abs(f.drift || 0) > .12 || f.stoke && sp < 12; if (slide && s.rut > .4) { s.rut = 0; for (const o of [-.55, .55]) { const x = f.x - A * .7 * c + B * o * c, z = f.z - B * .7 * c - A * o * c; mark('rut', x, z, f.face - (f.drift || 0), .2 * c, .65); smoke(x, .12, z, { c: 0xe6e2da, s: .55 * c, l: 1.3, a: .42, grow: 2 }); } } }
      if (f.stoke) { const p = v1.set(f.x - A * 1.25 * c, .42 * c, f.z - B * 1.25 * c); burn(p, v2.set(-A, .05, -B), .12 * c, .9 * c * (.8 + Math.random() * .4)); }
      hum(v, 'engine', 260 + sp * 55 + (f.stoke ? 200 : 0), 1.6, w > .4 ? .1 + .16 * clamp(sp / 18, 0, 1) : 0); hum(v, 'skid', 2300, 4, w > .4 && Math.abs(f.drift || 0) > .14 ? .1 : 0);
    },
    temper(v, f, foe, dt, w, time) {
      const s = v.s, c = f.c.scale, sp = f.v || 0, dug = f.act2 && f.act2.k === 'dig'; s.kick = Math.max(0, (s.kick || 0) - dt * 4.5); ease2(s, 'dug', dug ? 1 : 0, Math.min(1, dt * 7)); ease2(s, 'acc', (sp - (s.v0 ?? sp)) / Math.max(dt, .004), Math.min(1, dt * 6)); s.v0 = sp;
      const rumble = Math.min(1, Math.abs(sp) / 4 + Math.abs(f.turn || 0) * .3); tilt(v, .2 * (v.rig.k = v.rig.k || 1), (-s.kick * .05 - clamp(s.acc * .004, -.04, .04) + Math.sin(time * 27) * .003 * rumble) * w, Math.sin(time * 23) * .003 * rumble * w, 0); v.g.position.y -= s.dug * .1 * c * w; v.body.updateWorldMatrix(false, true);
      spinW(v.rig.named.torso.g, vc.set(0, 1, 0), (f.tur || 0) * w); if (s.kick > 0) for (const S of ['L', 'R']) v.rig.named['fore' + S] && turn(v, 'arm' + S, -s.kick * 5 * w, 0, 0);
      const A = Math.sin(f.face), B = Math.cos(f.face), move = Math.abs(sp) + Math.abs(f.turn || 0) * .9; if (w > .9 && move > .6) { s.rut = (s.rut || 0) + move * dt; if (s.rut > .4) { s.rut = 0; for (const o of [-.9, .9]) { const x = f.x + B * o * c - A * .5 * c, z = f.z - A * o * c - B * .5 * c; mark('rut', x, z, f.face, .42 * c, .55); if (Math.random() < .7) smoke(x, .1, z, { s: .5 * c, l: 1, a: .3 }); } } }
      hum(v, 'tracks', 170 + move * 40, 1.2, w > .4 ? .08 + .2 * rumble : 0); hum(v, 'clank', 1500, 6, w > .4 ? .03 * rumble * (Math.sin(time * 30 * Math.min(1.4, rumble)) > .6 ? 2 : .4) : 0);
    },
    cinder(v, f, foe, dt, w, time) {
      const s = v.s, c = f.c.scale, sp = f.v || 0, run = clamp((sp - 4) / 7, 0, 1), a = f.act2, J = QUAD([0, .12 * run + .5 * (1 - run), .5, .62 * run]); if (v.legs) v.legs.forEach((L, i) => { L.ph = [0, .5 - .38 * run, .5, .62 * run][i]; }); restLegs(v, J);
      const lunge = a && a.k === 'lunge', stride = (1.7 + 1.9 * run) * c, ph = 2 * Math.PI * (s.ph || 0), flex = Math.sin(ph) * run; ease2(s, 'open', a && (a.k === 'open' || lunge) ? 1 : a && a.k === 'jump' ? 1 : 0, Math.min(1, dt * 18)); ease2(s, 'crouch', a && a.k === 'open' ? 1 : 0, Math.min(1, dt * 20));
      v.rig.body.position.y += (Math.sin(ph + 1) * .1 * run - s.crouch * .25 - .08) * v.rig.k * w; v.rig.body.rotation.set((flex * -.05 - (lunge ? .1 : 0) - (a && a.k === 'jump' ? .3 * Math.cos(Math.PI * (1 - a.t / a.len)) : 0)) * w, 0, -f.bank * 13 * D * w);
      turn(v, 'torso', flex * 9 * w, 0, 0); turn(v, 'wolf', (-flex * 7 - s.open * 8) * w, 0, 0); turn(v, 'jaw', (s.open * 34 + (f.broke ? 22 : 0) + 3 * Math.sin(time * 9)) * w, 0, f.broke ? 12 * w : 0); turn(v, 'tail', (-14 * run + Math.sin(time * 5) * 4) * w, 0, -f.bank * 16 * w); for (const S of [1, -1]) turn(v, 'ear' + S, -run * 25 * w, 0, 0);
      walkLegs(v, f, dt, w, { stride, duty: .62 - .27 * run, lift: (.22 + .2 * run) * c, span: 1.1 * c, print: .42 * c, dust: run > .5 ? 2 : 0, boom: .12, air: 0 });
      if (f.trailT > 0) { const p = spot(v, 'tail'); for (let i = 0; i < 2; i++) smoke(p.x, p.y * .6, p.z, { c: Math.random() < .6 ? 0xff8a2a : 0x3a3330, s: .5 * c, l: .7, a: .7, up: 2.6, v: 1.6 }); } if (s.open > .5) glowAt(v, 'jaw', c);
    },
    ingot(v, f, foe, dt, w, time) {
      const s = v.s, c = f.c.scale, sp = f.v || 0, a = f.act2, run = clamp((sp - 4) / 8, 0, 1); if (v.legs) v.legs.forEach((L, i) => { L.ph = [0, .5, .25 + .25 * run, .75 - .25 * run + (run > .9 ? 0 : 0)][i]; }); restLegs(v, QUAD([0, .5, .25, .75]));
      const paw = a && a.k === 'paw', brace = a && a.k === 'brace', charge = a && a.k === 'charge', daze = a && a.k === 'daze'; ease2(s, 'low', charge ? 1 : paw ? .8 : brace ? .5 : 0, Math.min(1, dt * 9)); ease2(s, 'frill', brace ? 1 : 0, Math.min(1, dt * 12)); const ph = 4 * Math.PI * (s.ph || 0), bob = Math.sin(ph) * (.03 + .06 * run) * Math.min(1, sp);
      v.rig.body.position.y += (bob - .06 - s.low * .12) * v.rig.k * w; v.rig.body.rotation.set((s.low * .1 + Math.sin(ph) * .015 * run) * w, 0, (-f.bank * 7 * D + (daze ? Math.sin(time * 9) * .06 : 0)) * w);
      turn(v, 'beak', (s.low * 16 + (paw ? Math.sin(time * 22) * 3 : 0) - s.frill * 10) * w, 0, daze ? Math.sin(time * 7) * 12 * w : 0); turn(v, 'frill', (s.low * 8 - s.frill * 24) * w, 0, 0); for (let i = 0; i < 5; i++) turn(v, 'tail' + i, Math.sin(time * 1.6 + i) * 1.5 * w, 0, (-f.bank * 9 + Math.sin(time * 2.2 - i * .6) * 4) * w);
      walkLegs(v, f, dt, w, { stride: (1.8 + 1.5 * run) * c, duty: .68 - .24 * run, lift: (.2 + .15 * run) * c, span: 1.2 * c, print: .62 * c, dust: 2 + 3 * run, boom: .3 }); if (paw && Math.random() < .5) { const p = spot(v, 'handR'); smoke(p.x, .1, p.z, { s: .5 * c, v: 1, l: .8, a: .4, vx: -Math.sin(f.face) * 4, vz: -Math.cos(f.face) * 4 }); } if (run > .7 && w > .9 && ctx.near(f)) ctx.shake(.05);
    },
    spindle(v, f, foe, dt, w, time) {
      const s = v.s, c = f.c.scale, a = f.act2, J = []; for (const [S, o] of [['a', 0], ['b', .5]]) for (let i = 0; i < 4; i++) J.push(['leg' + S + i, 'leg' + S + i + 'x', null, (o + (i % 2) * .5 + i * .04) % 1]); restLegs(v, J);
      const bite = a && a.k === 'open', snap = a && a.k === 'snap', jumpy = a && a.k === 'jump'; ease2(s, 'rear', bite || jumpy ? 1 : snap ? -.6 : 0, Math.min(1, dt * 20)); const sp = Math.hypot(f.vx, f.vz);
      v.rig.body.position.y += (Math.sin(time * 2.4) * .02 + (sp > .5 ? Math.sin(4 * Math.PI * (s.ph || 0)) * .025 : 0) - (s.rear < 0 ? .12 : 0)) * v.rig.k * w; v.rig.body.rotation.x = -s.rear * .22 * w; v.rig.body.position.z += (snap ? .5 : bite ? -.15 : 0) * v.rig.k * w;
      for (const S of [1, -1]) { turn(v, 'fang' + S, (bite ? -40 : snap ? 25 : Math.sin(time * 6 + S) * 5) * w, 0, 0); } turn(v, 'shell1', Math.sin(time * 1.7) * 2 * w, 0, 0); turn(v, 'shell-1', Math.sin(time * 1.7) * 2 * w, 0, 0);
      walkLegs(v, f, dt, w, { stride: 1.35 * c, duty: .56, lift: .3 * c, span: 1.3 * c, print: .16 * c, dust: 0, boom: .05 }); if (sp > 1) hum(v, 'skitter', 3800, 3, w > .4 ? .05 : 0); else hum(v, 'skitter', 3800, 3, 0);
    },
    updraft(v, f, foe, dt, w, time) {
      const s = v.s, c = f.c.scale, gone = f.st === 'fall', cs = Math.cos(f.face), sn = Math.sin(f.face), fw = ((f.vx + (f.ax || 0) * 7) * sn + (f.vz + (f.az || 0) * 7) * cs) / 16, sd = ((f.vx + (f.ax || 0) * 7) * cs - (f.vz + (f.az || 0) * 7) * sn) / 16; ease2(s, 'p', clamp(fw, -.7, .8), Math.min(1, dt * 6)); ease2(s, 'r', clamp(sd, -.7, .7), Math.min(1, dt * 6));
      tilt(v, 1.9 * v.rig.k, (s.p * .42 + Math.sin(time * 1.7) * .015 + (gone ? .3 : 0)) * w, (-s.r * .45 + Math.sin(time * 2.3) * .012 + (f.broke ? Math.sin(time * 19) * .05 : 0)) * w); if (gone) v.body.rotation.y += (f.spinout || 0) * 2; v.body.updateWorldMatrix(true, true);
      s.rot = ((s.rot || 0) + dt * (gone ? 9 : 30) * (.3 + .7 * w)) % (Math.PI * 2); const hub = v.rig.named.hub.g; vc.set(0, 1, 0).transformDirection(v.rig.body.matrixWorld); spinW(hub, vc.clone(), s.rot); if (!v.disc) { v.disc = new T.Mesh(new T.CircleGeometry(1, 40).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0x2a2d28, transparent: true, opacity: .16, depthWrite: false, side: T.DoubleSide })); v.g.add(v.disc); }
      v.disc.visible = w > .7 && !gone; if (v.disc.visible) { hub.getWorldPosition(vd); v.g.worldToLocal(vd); v.disc.position.copy(vd); v.disc.position.y += .06; v.disc.quaternion.setFromUnitVectors(Y, vc); v.disc.scale.setScalar(1.55); }
      if (w > .5 && f.alt < 5.5 && !gone && Math.random() < .8) { const a = Math.random() * 6.283, r = 1.6 * c; smoke(f.x + Math.sin(a) * r, .15, f.z + Math.cos(a) * r, { vx: Math.sin(a) * 8, vz: Math.cos(a) * 8, s: .5, l: .9, a: .22 * (1.4 - f.alt / 6), up: .3 }); }
      if (gone || f.took > f.c.hull * .07) smoke(f.x, f.alt + 2, f.z, { c: 0x2c2826, s: .7 * c, l: 1.6, a: .55, up: .8 }); const chop = .5 + .5 * Math.sin(time * 68); hum(v, 'chop', 110, .8, w > .4 ? .12 + .34 * chop : 0); hum(v, 'turbine', 1900, 4, w > .4 && !gone ? .035 : 0);
    },
    quench(v, f, foe, dt, w, time) {
      const s = v.s, c = f.c.scale, a = f.act2, leap = a && a.k === 'breach', sp = f.v || 0; ease2(s, 'd', leap ? f.deep : f.deep || 0, Math.min(1, dt * (leap ? 16 : 7))); s.beat = (s.beat || 0) + dt * (4 + sp * .9); const wave = i => Math.sin(s.beat - i * .9) * (9 + (leap ? 10 : 0));
      v.g.position.y -= s.d * 1.62 * c * w; const p = leap ? clamp(1 - a.t / a.len, 0, 1) : 0, pitch = leap ? -Math.cos(Math.PI * p) * .85 : 0; ease2(s, 'pit', pitch, Math.min(1, dt * 16)); tilt(v, 1.4 * v.rig.k, s.pit * w, (-f.bank * .35) * w);
      const near = leap && p < .75 && p > .1; ease2(s, 'jaw', near ? 1 : .15, Math.min(1, dt * 14)); turn(v, 'jaw', s.jaw * 30 * w, 0, 0); v.body.updateWorldMatrix(true, true); const up = vc.set(0, 1, 0).transformDirection(v.rig.body.matrixWorld).clone(); spinW(v.rig.named.torso.g, up, -wave(-1) * .35 * D * w); for (const S of ['L', 'R']) { spinW(v.rig.named['thigh' + S].g, up, wave(0) * .8 * D * w); spinW(v.rig.named['shin' + S].g, up, wave(1) * 1.2 * D * w); spinW(v.rig.named['foot' + S].g, up, wave(2) * 1.6 * D * w); }
      if (f.broke) turn(v, 'dorsal', 0, 0, 38 * w);
      if (s.d > .5 && sp > 1 && w > .8) { s.rut = (s.rut || 0) + sp * dt; const A = Math.sin(f.face), B = Math.cos(f.face); if (s.rut > .35) { s.rut = 0; mark('rut', f.x, f.z, f.face, .5 * c, .5); for (const o of [-1, 1]) smoke(f.x + A * .3 * c, .1, f.z + B * .3 * c, { vx: B * o * 3, vz: -A * o * 3, s: .42 * c, l: .8, a: .42, up: 1.3 }); } }
      hum(v, 'rumble', 95 + sp * 5, 1, w > .4 && s.d > .4 ? .2 + .02 * sp : 0);
    },
    clinker(v, f, foe, dt, w, time) {
      const s = v.s, c = f.c.scale, u = U * c, L = 3.85 * u, sp = Math.hypot(f.vx, f.vz), fr = sp * sp / (G * L), a = f.act2, held = f.grip;
      // stride length from leg length and speed, the rule that holds for running animals from birds to elephants (Alexander, 1976)
      const run = clamp((Math.sqrt(fr) - .7) / .8, 0, 1), duty = .64 - .26 * run; let stride = Math.max(1.1 * L, 2.3 * L * Math.pow(Math.max(fr, .01), .3)); const reach = 4.3 * u; if (stride * duty > reach) stride = reach / duty;
      const go = clamp(sp / .6, 0, 1); s.ph = ((s.ph || 0) + sp * dt / stride) % 1; const half = stride * duty / u / 2;
      s.go = (s.go || 0) + (go - (s.go || 0)) * Math.min(1, dt * 8); const K = s.go;
      const beat = Math.cos(4 * Math.PI * (s.ph - duty / 2)), bob = K * beat * (.1 * (1 - run) - .2 * run), T0 = 80;
      s.acc = (s.acc || 0) + ((f.v - (s.v0 ?? f.v)) / Math.max(dt, .004) - (s.acc || 0)) * Math.min(1, dt * 6); s.v0 = f.v;
      let dip = clamp(s.acc * .35, -9, 7) + run * 3, lunge = 0, jaw = 0, up = 0, yaw = 0, shakeIt = 0;
      const target = wrap(Math.atan2(foe.x - f.x, foe.z - f.z) - f.face); s.look = (s.look || 0) + (clamp(target, -.8, .8) - (s.look || 0)) * Math.min(1, dt * 5); yaw = s.look / D * .55;
      if (a && a.k === 'open') { jaw = 34; lunge = -7; } if (a && a.k === 'snap') { jaw = -16; lunge = 17; } if (held) { jaw = -8; lunge = 10; shakeIt = Math.sin(time * 15) * 15; }
      if (a && a.k === 'roar') { const p = 1 - a.t / 1.25; up = p < .4 ? ease(p / .4) * 10 : -14 * ease((p - .4) / .12) * (p > .85 ? ease((1 - p) / .15) : 1) + 0; jaw = p < .38 ? 4 : 40; shakeIt = p > .4 ? Math.sin(time * 42) * 2 : 0; }
      for (const [k, val] of [['jaw', jaw], ['lunge', lunge], ['up', up], ['dip', dip]]) s[k] = (s[k] || 0) + (val - (s[k] || 0)) * Math.min(1, dt * (k === 'jaw' || k === 'lunge' ? 22 : 9));
      const pitch = s.dip * .6 - s.up * .25, sway = Math.sin(2 * Math.PI * s.ph) * K;
      turn(v, 'pelvis', pitch * w, 0, 0); turn(v, 'pelvis', 0, sway * 3.5 * w, -sway * 2 * w);
      for (const [S, o, sg] of [['L', 0, 1], ['R', .5, -1]]) {
        const p = (s.ph + o) % 1, st = p < duty, e = st ? p / duty : (p - duty) / (1 - duty), sw = e * e * (3 - 2 * e);
        const fx = .7 + K * (st ? half - 2 * half * e : -half + 2 * half * sw), lift = st ? 0 : K * Math.sin(Math.PI * Math.pow(e, .8)) * (.55 + .75 * run), roll = st ? K * clamp((e - .72) / .28, 0, 1) * 26 : K * (Math.cos(Math.PI * e) * 30 * (1 - e) - 14 * Math.sin(Math.PI * e));
        const heel = st ? K * clamp((e - .72) / .28, 0, 1) * .34 : 0, [t1, t2] = ik(1.95, 1.9, 2.95 + bob - lift - heel, fx, 1);
        put(v, 'thigh' + S, t1 - T0 - pitch, 0, -sg * 2, w); put(v, 'shin' + S, t2 - t1, 0, 0, w); put(v, 'foot' + S, -t2 + roll, 0, 0, w);
        const was = s['st' + S]; s['st' + S] = st; if (st && was === false && K > .5 && w > .9) { // the foot lands
          const P = spot(v, 'foot' + S); mark('foot', P.x + Math.sin(f.face) * .3 * c, P.z + Math.cos(f.face) * .3 * c, f.face + sg * .12, 1.05 * c, 1.5 * c); for (let i = 0; i < 3 + run * 5; i++) smoke(P.x, .1, P.z, { s: .45 * c, v: 2.4, up: .5, l: .8, a: .34, vx: -Math.sin(f.face) * run * 2, vz: -Math.cos(f.face) * run * 2 }); thud(170 - 40 * run, .16, .16 + .22 * run); if (ctx.near(f)) ctx.shake(.03 + .07 * run);
        }
      }
      v.rig.body.position.y += bob * v.rig.k * w; const lean = clamp(f.bank, -1, 1) * 15 * D; v.rig.body.rotation.set(0, 0, -lean * w); // into the turn, about the feet
      const tor = v.rig.named.torso.g; tor.rotateX(s.lunge * D * w); turn(v, 'torso', s.up * w, 0, -yaw * .55 * w);
      turn(v, 'rex', (-s.lunge * .4 - s.up * .5 - pitch * .7) * w - bob * 14 * w, (yaw * .6 + shakeIt) * w, sway * -2 * w); turn(v, 'jaw', s.jaw * w, 0, 0); turn(v, 'neck1', -s.lunge * .25 * w, 0, 0);
      // the tail trails behind the turn and balances the hips
      s.lag = s.lag || [0, 0, 0, 0, 0, 0, 0]; let pull = clamp(-f.bank * 17, -17, 17) - sway * 3.2 - shakeIt * .3; for (let i = 0; i < 7; i++) { s.lag[i] += (pull - s.lag[i]) * Math.min(1, dt * (13 - i * 1.3)); turn(v, 'tail' + i, (-pitch * (i ? .12 : .8) + bob * 7 + Math.sin(time * 1.4 + i * .7) * 1.2) * w, 0, s.lag[i] * (i ? .8 : .4) * w); pull = s.lag[i]; }
      for (const [S, sg] of [['L', 1], ['R', -1]]) { turn(v, 'arm' + S, (bob * 22 + Math.sin(time * 2 + sg) * 2) * w, 0, 0); turn(v, 'fore' + S, (Math.sin(time * 2.3 + sg) * 3 - s.lunge * .6) * w, 0, 0); }
    },
    piston(v, f, foe, dt, w, time) {
      const s = v.s, c = f.c.scale, u = U * c, sp = f.v || 0, skid = f.braking && sp > 2; s.acc = (s.acc || 0) + ((sp - (s.v0 ?? sp)) / Math.max(dt, .004) - (s.acc || 0)) * Math.min(1, dt * 5); s.v0 = sp;
      const big = .78 * u, roll = sp * dt / big * (skid ? .15 : 1), slip = f.stoke && sp < 7 ? dt * (7 - sp) * 1.6 : 0, was = s.big || 0; s.big = was + roll + slip; s.small = (s.small || 0) + (sp * dt * (skid ? .15 : 1)) / (.62 * u);
      // four beats of steam for each turn of the driving wheels, as on a real two-cylinder engine
      if (w > .5 && Math.floor(s.big / (Math.PI / 2)) !== Math.floor(was / (Math.PI / 2))) {
        const p = spot(v, 'stack', v1, 0, 1.15 * v.rig.k, 0), hard = f.stoke ? 1 : .55; for (let i = 0; i < 3 + 3 * hard; i++) smoke(p.x, p.y, p.z, { c: f.stoke ? 0x3a3633 : 0xb9b4ad, s: .55 * c, v: .8, up: 4 + 3 * hard, l: 1.7, grow: 1.5, a: .5, vx: f.vx * .25, vz: f.vz * .25 });
        if (ctx.live) ctx.tone('noise', 1500 + sp * 40, 240, clamp(1.1 / Math.max(sp, 3), .05, .22), .1 + .1 * hard);
      }
      tilt(v, .4 * v.rig.k, -clamp(s.acc * .0045, -.05, .035) * w, (-f.bank * .05 + Math.sin(s.big * 2) * .004 * Math.min(1, sp / 6)) * w);
      const A = Math.sin(f.face), B = Math.cos(f.face);
      if (w > .9 && sp > .5) { s.rut = (s.rut || 0) + sp * dt; if (s.rut > .55) { for (const o of [-1.15, 1.15]) mark('rut', f.x + B * o * u * 1.1 - A * u, f.z - A * o * u * 1.1 - B * u, f.face, .26 * c, .62 + s.rut * .3); s.rut = 0; if (sp > 6) for (const o of [-1, 1]) smoke(f.x + B * o * u * 1.3 - A * 1.5 * c, .15, f.z - A * o * u * 1.3 - B * 1.5 * c, { s: .4 * c, l: 1, a: .26 }); } }
      if (skid && Math.random() < .8) for (const o of [-1, 1]) { v2.set(f.x + B * o * u * 1.2, .08, f.z - A * o * u * 1.2); ctx.wreck.sparks(v2, v3.set(-A, .5, -B), 2.4, 2); }
      hum(v, 'roll', 90 + sp * 9, .8, w > .4 ? clamp(sp / 20, 0, 1) * .34 : 0); if (skid) hum(v, 'skid', 2600, 5, .1); else hum(v, 'skid', 2600, 5, 0);
    },
    contrail(v, f, foe, dt, w, time) {
      const s = v.s, c = f.c.scale, k = v.rig.k, gone = f.st === 'fall', want = gone ? 0 : f.bank; s.roll = (s.roll || 0) + (want - (s.roll || 0)) * Math.min(1, dt * 9);
      const climb = f.st === 'form' ? clamp((f.climb || 0) / 16, -.5, .6) : 0; s.pit = (s.pit || 0) + (climb - (s.pit || 0)) * Math.min(1, dt * 6);
      const rock = Math.sin(time * 2.1) * .012 + Math.sin(time * 5.3) * .006; tilt(v, 3.2 * k, (-s.pit + (gone ? f.alt * .06 : 0) + rock) * w, (gone ? (f.spinout || 0) * 1.4 : -s.roll * 68 * D) * w);
      const r = s.roll - (s.r0 ?? s.roll), ail = clamp(want - s.roll, -1, 1) * 24; s.r0 = s.roll; void r;
      for (const sg of [1, -1]) { turn(v, 'stab' + sg, (sg * ail * .8 - Math.abs(s.roll) * 14) * w, 0, 0); turn(v, 'tip' + sg, sg * ail * .35 * w, 0, 0); turn(v, 'fin' + sg, 0, ail * .3 * w, 0); }
      const boost = f.v > f.c.speed * 2.7 ? 1 : .55; for (const sg of [1, -1]) if (w > .4 && !gone) {
        const p = spot(v, 'burner' + sg, v1, 0, -.5 * k, 0), n = v2.set(0, -1, 0).transformDirection(v.rig.named['burner' + sg].g.matrixWorld); burn(p, n, (.24 + .06 * boost) * c, (.6 + 1.1 * boost) * c * (.9 + Math.random() * .2) * w); if (f.alt < 2.5 && f.age < 1) smoke(p.x, .2, p.z, { s: .8, v: 7, l: 1, a: .4, up: .4, grow: 3 });
      }
      if (gone || f.took > f.c.hull * .06) smoke(f.x, f.alt + 1, f.z, { c: 0x2c2826, s: .7 * c, l: 1.6, a: .55, up: .8, grow: 1.6 });
      trail(v, f, w > .9 && f.alt > 2 && Math.abs(s.roll) > .35, dt);
      hum(v, 'roar', 340 + f.v * 26, .5, w > .4 && !gone ? .3 + .14 * boost : 0); hum(v, 'whine', 2300 + f.v * 60, 7, w > .4 && !gone ? .035 : 0);
    }
  };

  const glowAt = (v, n, c) => { if (Math.random() < .5) { const p = spot(v, n); smoke(p.x, p.y, p.z, { c: 0xff8a2a, s: .25 * c, l: .35, a: .6, up: 1, v: 1 }); } };
  /* ---- A broken part stays broken, in both shapes ---- */
  function broken(v, f, w, time) {
    const b = f.broke, n = v.rig.named, off = k => { if (n[k]) n[k].g.visible = false; }, c = f.c.scale; if (!b) return; const leak = (k, dark) => { if (Math.random() < .28 && n[k]) { const p = spot(v, k); smoke(p.x, p.y, p.z, { c: dark ? 0x2c2826 : 0xb8b2a8, s: .32 * c, l: 1, a: .5, up: 1.2, v: .6 }); if (Math.random() < .12) ctx.wreck.sparks(p, Y, 2, 2); } };
    if (b.part === 'jaw' && f.key === 'clinker') { turn(v, 'jaw', 20 * w, 0, 14 * b.side * w); leak('jaw'); } if (b.part === 'jaw' && f.key === 'cinder') leak('jaw', 1);
    if (b.part === 'wheel') { const k = f.key === 'piston' ? 'wheelC' + b.side : 'wheelF' + b.side, g = n[k] && n[k].g; if (g) { g.rotateY(.22 * w); g.rotateZ(.12 * w); } if (g && f.st === 'form' && f.v > 3 && Math.random() < .5) ctx.wreck.sparks(spot(v, k, v1), Y, 2, 2); leak(k, 1); }
    if (b.part === 'wing') { off('tip' + b.side); off('missile' + b.side); leak('wing' + b.side, 1); } if (b.part === 'horn') off('horn' + b.side); if (b.part === 'legs') { const S = b.side > 0 ? 'a' : 'b'; off('leg' + S + '3'); off('leg' + S + '0'); }
    if (b.part === 'rotor') { off('blade0'); leak('hub', 1); } if (b.part === 'track') { leak(b.side > 0 ? 'shinL' : 'shinR', 1); } void time;
  }

  /* ---- A robot's walk and jog, in any direction, with feet that stay where they land ---- */
  const LEGS = { clinker: [1.95, 1.9, 7], piston: [1.9, 1.9, 5], contrail: [1.9, 1.9, 6] };
  function stroll(v, f, dt, w) {
    const s = v.s, [A, B, sp0] = LEGS[f.key], c = f.c.scale, u = U * c, L = (A + B) * u, sp = Math.hypot(f.vx, f.vz), fr = sp * sp / (G * L), yaw = v.body.rotation.y, cs = Math.cos(yaw), sn = Math.sin(yaw);
    s.wx = (s.wx || 0) + (f.vx - (s.wx || 0)) * Math.min(1, dt * 10); s.wz = (s.wz || 0) + (f.vz - (s.wz || 0)) * Math.min(1, dt * 10);
    const m = Math.hypot(s.wx, s.wz) || 1, fw = (s.wx * sn + s.wz * cs) / m, sd = (s.wx * cs - s.wz * sn) / m, run = clamp((Math.sqrt(fr) - .7) / .8, 0, 1), duty = .62 - .2 * run; let stride = Math.max(L, 2.3 * L * Math.pow(Math.max(fr, .01), .3)); const reach = (3.6 - 1.7 * Math.abs(sd)) * u; if (stride * duty > reach) stride = reach / duty;
    s.wp = ((s.wp || 0) + sp * dt / stride) % 1; s.wk = (s.wk || 0) + (clamp(sp / .8, 0, 1) - (s.wk || 0)) * Math.min(1, dt * 9); const K = s.wk * w, half = stride * duty / u / 2; if (K < .01) return;
    const h0 = A * Math.cos(9 * D) + B * Math.cos(8 * D), f0 = A * Math.sin(9 * D) - B * Math.sin(8 * D), beat = Math.cos(4 * Math.PI * (s.wp - duty / 2)), bob = beat * (.07 * (1 - run) - .13 * run) - .16 - .12 * run;
    v.rig.body.position.y += bob * v.rig.k * K; turn(v, 'pelvis', run * 6 * fw * K, Math.sin(2 * Math.PI * s.wp) * 6 * fw * K, 0); turn(v, 'torso', 0, Math.sin(2 * Math.PI * s.wp) * -10 * fw * K, 0); const lean = run * 6 * fw * K;
    for (const [S, o, sg] of [['L', 0, 1], ['R', .5, -1]]) {
      const p = (s.wp + o) % 1, st = p < duty, e = st ? p / duty : (p - duty) / (1 - duty), sw = e * e * (3 - 2 * e), x = st ? half - 2 * half * e : -half + 2 * half * sw, lift = st ? 0 : Math.sin(Math.PI * e) * (.35 + .5 * run), off = st ? clamp((e - .7) / .3, 0, 1) : 0, h = h0 + bob - lift - off * .26;
      const lat = Math.atan2(x * sd, h) / D, [t1, t2] = ik(A, B, h / Math.cos(lat * D), f0 + x * fw, 1), roll = st ? off * 24 * fw : (Math.cos(Math.PI * e) * 24 * (1 - e) - 10 * Math.sin(Math.PI * e)) * fw;
      put(v, 'thigh' + S, t1 - lean, 0, sg * sp0 + lat, K); put(v, 'shin' + S, t2 - t1, 0, 0, K); put(v, 'foot' + S, -t2 + roll, 0, -sg * sp0 - lat, K);
      turn(v, 'arm' + S, Math.cos(2 * Math.PI * (p - duty / 2)) * 0 + Math.sin(2 * Math.PI * (p + .1)) * -13 * fw * K, 0, 0);
      const was = s['wt' + S]; s['wt' + S] = st; if (st && was === false && K > .6) { const P = spot(v, 'foot' + S); for (let i = 0; i < 2 + run * 2; i++) smoke(P.x, .08, P.z, { s: .32 * c, v: 1.6, up: .3, l: .7, a: .24 }); thud(130, .12, .1 + .1 * run); }
    }
  }

  /* ---- Exhaust flame, drawn new each frame ---- */
  let fn = 0; function makeFlames() { flames = []; const mk = (c, o) => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: T.AdditiveBlending, depthWrite: false }); const g = new T.ConeGeometry(1, 1, 12, 1, true).translate(0, .5, 0); for (let i = 0; i < 8; i++) { const m = new T.Group(), a = new T.Mesh(g, mk(0xd8481a, .32)), b = new T.Mesh(g, mk(0x7fa8e0, .5)); b.scale.set(.55, .6, .55); m.add(a, b); m.visible = false; scene.add(m); flames.push(m); } }
  function burn(p, n, r, l) { const m = flames[fn++ % 8]; if (!m) return; m.position.copy(p); m.quaternion.setFromUnitVectors(Y, n); m.scale.set(r, l, r); m.visible = true; }

  /* ---- Vapour off the wing tips in a hard turn ---- */
  function trail(v, f, on, dt) {
    const n = 46; if (!v.trail) v.trail = [1, -1].map(sg => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 6), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(n * 8), 4)); const ix = []; for (let i = 0; i < n - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } g.setIndex(ix); const m = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide })); m.frustumCulled = false; scene.add(m); return { m, sg, p: [] }; });
    for (const t of v.trail) {
      const p = spot(v, 'tip' + t.sg, v1, t.sg * 1.55 * v.rig.k, -1.4 * v.rig.k, 0); t.p.unshift({ x: p.x, y: p.y, z: p.z, a: on ? .5 : 0 }); if (t.p.length > n) t.p.pop();
      const P = t.m.geometry.attributes.position, C = t.m.geometry.attributes.color; for (let i = 0; i < n; i++) { const o = t.p[Math.min(i, t.p.length - 1)], w = .035 + i * .0045, al = o.a * Math.max(0, 1 - i / Math.min(n, t.p.length)); P.setXYZ(i * 2, o.x, o.y + w, o.z); P.setXYZ(i * 2 + 1, o.x, o.y - w, o.z); C.setXYZW(i * 2, 1, 1, 1, al); C.setXYZW(i * 2 + 1, 1, 1, 1, al); } P.needsUpdate = C.needsUpdate = true;
    }
  }

  /* ---- Each mech, each frame, after its model has been posed ---- */
  const level = v => { const b = v.rig.body; b.rotation.set(0, 0, 0); b.position.x = b.position.z = 0; };
  function pose(v, f, foe, dt, time) {
    v.s = v.s || {}; v.f = f; v.key = f.key; if (!views.includes(v)) { views = views.filter(o => o.g.parent); views.push(v); }
    const w = ease((v.tf - .82) / .16) * (['form', 'fall', 'rise', 'down', 'leap'].includes(f.st) ? 1 : 0);
    v.slope = (v.slope || 0) + ((f.grade || 0) - (v.slope || 0)) * Math.min(1, dt * 12); if (v.body.rotation.order !== 'YXZ') v.body.rotation.order = 'YXZ'; v.body.rotation.x = -v.slope * w; // nose up on a ramp
    if (w > 0 && POSE[f.key]) { POSE[f.key](v, f, foe, dt, w, time); } else { if (v.hums) for (const k in v.hums) hum(v, k, 300, 1, 0); v.s.v0 = undefined; if (v.trail) trail(v, f, false, dt); }
    if (v.tf < .4 && LEGS[f.key] && ['free', 'lance', 'fan', 'rest'].includes(f.st)) stroll(v, f, dt, 1 - ease(v.tf / .4)); else v.s.wk = 0;
    if (f.st === 'held') { v.rig.body.rotation.set(.3, 0, Math.sin(time * 15) * .13); turn(v, 'armL', -50 + Math.sin(time * 17) * 20, 0, 0); turn(v, 'armR', -50 + Math.cos(time * 19) * 20, 0, 0); }
    if (f.st === 'leap' && f.fell0 < 1) { v.rig.body.rotation.x = .22 * Math.sin(Math.PI * clamp(1 - f.t / f.len, 0, 1)); turn(v, 'armR', -95 * (1 - v.tf), 0, 0); }
    if ((f.st === 'rise' || f.st === 'leap') && f.alt > .5) for (const S of ['L', 'R']) { const p = spot(v, 'foot' + S); burn(p, v2.set(0, -1, 0), .28 * f.c.scale, (1 + Math.random() * .4) * f.c.scale); }
    if (f.st === 'rise' && f.alt < 1 && Math.hypot(f.vx, f.vz) > 3) for (const S of ['L', 'R']) { const p = spot(v, 'foot' + S); smoke(p.x, .1, p.z, { s: .5 * f.c.scale, l: .9, a: .4 }); if (Math.random() < .5) mark('rut', p.x, p.z, f.face, .4 * f.c.scale, .7); }
    if (f.broke) broken(v, f, w, time); if (v.disc && w === 0) v.disc.visible = false; if (w === 0 && v.legs) for (const L of v.legs) L.new = true;
    if (f.st === 'toss') { v.rig.body.rotation.x = -.5 * Math.sin(Math.PI * clamp(1 - f.t / f.len, 0, 1)); turn(v, 'armL', -60, 0, 0); turn(v, 'armR', -70, 0, 0); }
    if (f.hop) v.rig.body.rotation.x += clamp(-f.hop.v * .03, -.35, .35) * w;
    if (f.key === 'piston') rods(v, f); // last, so the rods follow the wheels in every pose
  }
  // Piston: spin each wheel, and join the crank pins of the two driving wheels on each side. The sides are a quarter turn apart, as on a real engine
  function rods(v, f) {
    const s = v.s; if (!v.rig.named.wheelC1) return; if (!v.rods) v.rods = [1, -1].flatMap(S => ['CD', 'AB'].map(p => { const m = new T.Mesh(new T.BoxGeometry(.09, .15, 1).translate(0, 0, .5), v.rig.mats.steel); m.castShadow = true; m.part = { j: v.rig.named['wheel' + p[0] + S] }; v.rig.body.add(m); return { m, S, p }; }));
    for (const j of v.rig.joints) if (j.r) { const a = (j.r > .7 ? s.big : s.small) || 0; j.g.rotateX(a); }
    v.rig.body.updateMatrixWorld(true); const inv = v.inv || (v.inv = new T.Matrix4()); inv.copy(v.rig.body.matrixWorld).invert();
    for (const { m, S, p } of v.rods) {
      const J = [...p].map(k => v.rig.named['wheel' + k + S]); m.visible = J.every(j => { let q = j; for (; q; q = q.parent) if (q.off) return false; return true; }); if (!m.visible) continue;
      const K = v.rig.k, ang = (S > 0 ? 0 : Math.PI / 2); const at = (j, out) => out.set(S * .19 * K, j.r * .45 * K * Math.cos(ang), j.r * .45 * K * Math.sin(ang)).applyMatrix4(j.g.matrixWorld).applyMatrix4(inv);
      at(J[0], v1); at(J[1], v2); m.position.copy(v1); const L = v1.distanceTo(v2); m.quaternion.setFromUnitVectors(v3.set(0, 0, 1), v2.sub(v1).normalize()); m.scale.set(K, K, L);
    }
  }

  function shot(m, s, foe, late, mats) { // fired from the air: it travels down to its target, or into the ground
    const age = s.max - s.life, p = clamp(age * Math.hypot(s.vx, s.vz) / s.way, 0, 1), aim = foe.alt > 1 ? foe.alt + 1.2 : .9 * foe.c.scale, y = s.y0 + 1.2 + (aim - s.y0 - 1.2) * p, V = Math.hypot(s.vx, s.vz);
    m.position.set(s.x + s.vx * late, y, s.z + s.vz * late); m.children[0].visible = false; m.material = s.kind === 'missile' ? steel : hotM; m.rotation.set(Math.atan2(s.y0 + 1.2 - aim, s.way), Math.atan2(s.vx, s.vz), 0, 'YXZ'); const M = s.kind === 'missile'; m.scale.set(M ? .15 : .07, M ? .15 : .07, M ? .7 : 1.1);
    if (s.kind === 'wire') { m.material = wireM; m.scale.set(.035, .035, 1.9); return; } if (s.kind === 'shell') { m.scale.set(.13, .13, .75); smoke(s.x, y, s.z, { c: 0xd9d2c6, s: .22, v: .2, l: .5, a: .3, grow: .6, up: .1 }); return; }
    if (s.kind === 'torp') { m.material = finM; m.position.y = .12; m.rotation.set(-.9, Math.atan2(s.vx, s.vz), 0, 'YXZ'); m.scale.set(.05, .2, .42); smoke(s.x, .1, s.z, { s: .4, l: .8, a: .42, up: 1, v: 2 }); s.rut = (s.rut || 0) + 1; if (s.rut % 3 === 0) mark('rut', s.x, s.z, Math.atan2(s.vx, s.vz), .3, .7); return; }
    if (s.kind === 'rocket') { m.material = steel; m.scale.set(.11, .11, .5); smoke(s.x, y, s.z, { c: 0xe9e4dc, s: .28, v: .3, l: .8, a: .45, grow: 1, up: .2 }); burnSmall(s, y, V); if (p >= 1 && !s.hit) { s.hit = true; s.life = Math.min(s.life, .02); boomAt(s.x, .2, s.z, .8); } return; }
    if (M) { smoke(s.x - s.vx * .03, y, s.z - s.vz * .03, { c: 0xe9e4dc, s: .35, v: .3, l: 1.1, a: .55, grow: 1, up: .2 }); burnSmall(s, y, V); } else if (p >= 1 && !s.hit) { s.hit = true; s.life = Math.min(s.life, .02); smoke(s.x, .1, s.z, { s: .5, l: .7, a: .5, up: 3 }); ctx.wreck.sparks(v1.set(s.x, .1, s.z), Y, 1.4, 2); }
  }
  const boomAt = (x, y, z, k) => { for (let i = 0; i < 10; i++) smoke(x, y + .3, z, { c: i < 5 ? 0xff9a3a : 0x4a423c, s: .7 * k, v: 7 * k, l: i < 5 ? .35 : 1.3, a: .7, up: 2 }); mark('burn', x, z, 0, 2.2 * k, 2.2 * k); ctx.wreck.sparks(v1.set(x, y + .2, z), Y, 4, 8); thud(700, .3, .35 * k); };
  const wireM = new T.MeshBasicMaterial({ color: 0xf6ede0 }), finM = new T.MeshStandardMaterial({ color: 0x4d8fc4, roughness: .5 });
  /* ---- Webs and burning ground ---- */
  let webs = []; const webGeo = new T.PlaneGeometry(2, 2).rotateX(-Math.PI / 2); let webTex = null;
  function patches(g, dt) {
    if (!webTex) { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.strokeStyle = 'rgba(255,250,240,.95)'; x.lineWidth = 2.4; const P = (a, r) => [128 + Math.cos(a) * r, 128 + Math.sin(a) * r]; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; x.beginPath(); x.moveTo(128, 128); x.lineTo(...P(a, 122)); x.stroke(); } for (let r = 16; r < 122; r += 14) { x.beginPath(); for (let i = 0; i <= 14; i++) { const a = i / 14 * 6.283, q = P(a, r), m = P(a - .224, r * .86); i ? x.quadraticCurveTo(...m, ...q) : x.moveTo(...q); } x.stroke(); } webTex = new T.CanvasTexture(c); }
    let n = 0; for (const p of g.fire) { if (p.kind === 'web') { let m = webs[n]; if (!m) { m = webs[n] = new T.Mesh(webGeo, new T.MeshBasicMaterial({ map: webTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 })); m.renderOrder = 2; scene.add(m); } n++; m.visible = true; const fly = p.wait > 0 ? p.wait / .55 : 0; m.position.set(p.x + (p.fx - p.x) * fly, .05 + Math.sin(Math.PI * fly) * 3.2, p.z + (p.fz - p.z) * fly); m.scale.setScalar(p.r * (1 - fly * .8)); m.rotation.y = p.id; m.material.opacity = Math.min(1, p.life) * .85; }
      else if (Math.random() < dt * 16) smoke(p.x + (Math.random() - .5) * p.r, .15, p.z + (Math.random() - .5) * p.r, { c: Math.random() < .75 ? 0xff7a1f : 0x39322d, s: .55 * p.r, l: .7, a: .65 * Math.min(1, p.life), up: 2.2, v: .7, grow: .8 }); if (p.kind === 'fire' && !p.seen) { p.seen = 1; mark('burn', p.x, p.z, 0, p.r * 2, p.r * 2); } }
    for (; n < webs.length; n++) webs[n].visible = false;
  }
  const hotM = new T.MeshBasicMaterial({ color: new T.Color(6, 3.2, 1), toneMapped: true, fog: false }), steel = new T.MeshStandardMaterial({ color: 0x9a9fa2, metalness: .6, roughness: .4 });
  const burnSmall = (s, y, V) => burn(v1.set(s.x - s.vx / V * .5, y, s.z - s.vz / V * .5), v2.set(-s.vx / V, 0, -s.vz / V), .13, .8);

  const BROKE = { jaw: ['Jaw broken', 'You can still bite, but not hold on'], cinder: ['Jaw broken', 'Your bite no longer burns'], wheel: ['Wheel broken', 'Slower, and it pulls to one side'], wing: ['Wing broken', 'It pulls to one side and locks slower'], track: ['Track broken', 'You turn at half speed'], horn: ['Horn broken', 'Your charge does less damage'], legs: ['Two legs lost', 'You move slower'], rotor: ['Rotor broken', 'You fly low, where slams can reach'], fin: ['Fin broken', 'You swim slower'] };
  function event(e, live) {
    const f = e.f; ctx.live = live; if (!f || !f.c) return; const c = f.c.scale, ring = (n, r, o) => { for (let i = 0; i < n; i++) { const a = i / n * 6.283 + Math.random() * .2; smoke(f.x + Math.sin(a) * r, .2, f.z + Math.cos(a) * r, { vx: Math.sin(a) * 7, vz: Math.cos(a) * 7, s: .7 * c, l: 1, a: .5, ...o }); } };
    if (e.t === 'dash' && Forms.can(f)) ring(8, f.r * .6, { s: .5 * c, a: .35 });
    const mine = f === (ctx.g && ctx.g.a);
    if (e.t === 'slip' && live) { ctx.slow(.22); ring(14, f.r, { s: .5 * c }); }
    if (e.t === 'counter') { ctx.slow(.3); ctx.shake(.35); ring(26, f.r, { s: .7 * c }); thud(2200, .3, .6); if (live && mine) ctx.say('Counter change', 'You slipped the hit and hit back', 1.1); else if (live) ctx.tag(f, 'Counter change'); }
    if (e.t === 'combo') { if (e.n > 1) ctx.slow(.1); if (live) ctx.tag(e.foe, e.n > 1 ? `${e.name}, ${e.n} in a row` : e.name); thud(1900, .2, .4); }
    if (e.t === 'edge' && live) ctx.tag(f, mine ? `Strong against the ${Forms.KIT[e.foe.key].title}` : `The ${Forms.KIT[f.key].title} beats yours`);
    if (e.t === 'broke') { ctx.shake(.5); ctx.slow(.18); const p = v1.set(f.x + Math.cos(f.face) * e.side * f.r * .7, f.alt + 1.4 * c, f.z - Math.sin(f.face) * e.side * f.r * .7); ctx.wreck.sparks(p, Y, 6, 40); for (let i = 0; i < 16; i++) smoke(p.x, p.y, p.z, { c: i % 2 ? 0x2c2826 : 0xff9a3a, s: .6 * c, v: 5, l: 1, a: .6 }); thud(2600, .4, .8); if (live) { const t = BROKE[f.key] || BROKE[e.part]; if (mine) ctx.say(t[0], t[1], 1.6); else ctx.tag(f, t[0]); } }
    if (e.t === 'jump') { ring(12, f.r * .6, {}); thud(500, .25, .4); } if (e.t === 'pulled') { ctx.slow(.2); ctx.shake(.5); if (live) ctx.tag(e.foe, 'Pulled down'); }
    if (e.t === 'boom') { const v = views.find(o => o.key === f.key && o.f === f) || views.find(o => o.f === f); if (v) v.s.kick = 1; const a = f.face + (f.tur || 0), p = v1.set(f.x + Math.sin(a) * f.r * 1.25, 1.35 * c, f.z + Math.cos(a) * f.r * 1.25); for (let i = 0; i < 7; i++) smoke(p.x, p.y, p.z, { c: i < 3 ? 0xffc060 : 0xb8b0a4, vx: Math.sin(a) * (4 + i), vz: Math.cos(a) * (4 + i), s: .5 * c, v: 1.5, l: i < 3 ? .18 : .9, a: .6 }); thud(900, .35, .7); thud(110, .4, .7); if (ctx.near(f)) ctx.shake(.14); }
    if (e.t === 'spit') thud(f.key === 'spindle' ? 4200 : 1800, .14, .25); if (e.t === 'dug') { ring(18, f.r, { up: .3 }); thud(420, .5, .5); if (live) ctx.tag(f, 'Dug in'); } if (e.t === 'braced') { thud(1500, .2, .5); if (live) ctx.tag(f, 'Braced'); }
    if (e.t === 'bounce') { ctx.wreck.sparks(v1.set(e.x, 1.4 * c, e.z), Y, 4, 12); thud(3600, .12, .4); } if (e.t === 'charge') { ring(10, f.r, {}); thud(260, .4, .6); }
    if (e.t === 'netted') { thud(3000, .2, .3); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; smoke(e.x + Math.sin(a) * e.r, .1, e.z + Math.cos(a) * e.r, { s: .4, l: .6, a: .3 }); } } if (e.t === 'ablaze') thud(1300, .7, .5);
    if (e.t === 'downdraft') { ring(34, f.r * .8, { s: .8 * c, l: 1.2, vy: 0 }); thud(900, .9, .7); ctx.shake(.3); }
    if (e.t === 'breach' || e.t === 'splash') { for (let i = 0; i < 24; i++) { const a = Math.random() * 6.283, r = Math.random() * f.r; smoke(f.x + Math.sin(a) * r, .2, f.z + Math.cos(a) * r, { s: .7 * c, v: 4, up: e.t === 'breach' ? 5 : 2, l: 1.2, a: .55 }); } mark('burn', f.x, f.z, 0, 2.6 * c, 2.6 * c); thud(300, .5, .7); if (ctx.near(f)) ctx.shake(.25); ctx.chunks && ctx.chunks(f.x, f.z, e.t === 'breach' ? 7 : 3, c); }
    if (e.t === 'torps') thud(600, .4, .5); if (e.t === 'ramp') { thud(1000, .3, .4); if (live) ctx.tag(f, 'Airborne'); } if (e.t === 'crushed') { ctx.slow(.3); ctx.shake(1); if (live) ctx.tag(e.foe, 'Crushed'); boomAt(f.x, .2, f.z, 1.6); }
    if (e.t === 'pickup' && live) ctx.tag(f, 'Got a car'); if (e.t === 'hurl') thud(800, .35, .5);
    if (e.t === 'snap') { thud(2600, .07, .35); }
    if (e.t === 'grip') { thud(700, .25, .5); ctx.shake(.25); if (live) ctx.tag(f, 'Got it'); }
    if (e.t === 'throw') { ring(10, f.r, {}); thud(900, .4, .5); }
    if (e.t === 'roar') { const A = Math.sin(f.face), B = Math.cos(f.face); for (let i = 0; i < 26; i++) { const a = f.face + (Math.random() - .5) * 1.1, d = 2 + Math.random() * 3; smoke(f.x + A * f.r + Math.sin(a) * d, .2, f.z + B * f.r + Math.cos(a) * d, { vx: Math.sin(a) * 14, vz: Math.cos(a) * 14, s: .5 * c, l: 1, a: .32, up: .8 }); } if (live) { ctx.tone('noise', 620, 90, 1.1, .75); ctx.tone('noise', 240, 50, 1.2, .8); } ctx.shake(.4); }
    if (e.t === 'cowed' && live) ctx.tag(f, 'Knocked off balance');
    if (e.t === 'rammed') { ctx.shake(e.size === 'heavy' ? .8 : .35); if (e.size === 'heavy') ctx.slow(.13); ctx.wreck.sparks(v1.set((f.x + e.foe.x) / 2, 1.2 * c, (f.z + e.foe.z) / 2), Y, 5, e.size === 'light' ? 8 : 40); thud(e.size === 'heavy' ? 1400 : 900, .5, .8); thud(130, .5, .9); }
    if (e.t === 'steam') { for (const s of [-1, 1]) for (let i = 0; i < 34; i++) { const A = Math.cos(f.face) * s, B = -Math.sin(f.face) * s, k = Math.random(); smoke(f.x + A * f.r * .7 + Math.sin(f.face) * (k - .5) * 3, .6, f.z + B * f.r * .7 + Math.cos(f.face) * (k - .5) * 3, { c: 0xf4f2ee, vx: A * (4 + 9 * k), vz: B * (4 + 9 * k), s: 1.1 * c, l: 3, a: .55, grow: 1.7, up: 1.1 }); } if (live) ctx.tone('noise', 7000, 1800, 1.1, .5); }
    if (e.t === 'crash') { ctx.shake(.8); thud(1100, .7, .9); thud(110, .6, .9); for (let i = 0; i < 24; i++) smoke(f.x + Math.sin(f.face) * f.r, 1, f.z + Math.cos(f.face) * f.r, { s: 1, v: 9, l: 1.6, a: .6, up: 1.6 }); ctx.wreck.sparks(v1.set(f.x + Math.sin(f.face) * f.r, 1, f.z + Math.cos(f.face) * f.r), Y, 5, 40); if (live) ctx.tag(f, e.thrown ? 'Thrown into the wall' : 'Hit the wall'); }
    if (e.t === 'strafe' && live) ctx.tone('noise', 3400, 500, .06, .16);
    if (e.t === 'missiles') { if (live) { ctx.tone('noise', 900, 3600, .7, .35); if (!e.lock) ctx.tag(f, 'No lock'); } }
    if (e.t === 'shotdown') { if (live) ctx.tag(f, 'Shot down'); thud(1600, .5, .7); }
    if (e.t === 'leap') { thud(1300, .3, .5); if (f.fell0 < 1) ring(8, f.r * .5, {}); }
    if (e.t === 'shock') { ring(40, f.r, { s: 1 * c, l: 1.4 }); mark('burn', f.x, f.z, 0, 6 * c, 6 * c); ctx.shake(.6); thud(150, .6, .95); }
    if (e.t === 'landed') { ring(e.hard ? 26 : 12, f.r, {}); if (e.hard) { mark('burn', f.x, f.z, 0, 5 * c, 5 * c); ctx.shake(.6); } thud(e.hard ? 500 : 200, .4, e.hard ? .8 : .4); }
    if (e.t === 'end') for (const v of views) for (const k in v.hums || {}) hum(v, k, 200, 1, 0);
  }

  /* ---- On-screen marks ---- */
  const $ = id => document.getElementById(id); let shown = '', warned = false, lockAt = null;
  function hud(g, cam) {
    const a = g.a, b = g.b, k = Forms.KIT[a.key]; if (!k) { if (shown !== 'none') { shown = 'none'; $('moves').innerHTML = ''; document.body.classList.remove('changed'); const set = (n, s) => { const e = document.querySelector(`#touch [data-k=${n}]`); if (e) e.textContent = s; }; set('gun', 'Fire'); set('slam', 'Slam'); set('lance', 'Special'); } $('lock').hidden = true; $('away').hidden = true; return; } const on = a.st === 'form', key = [a.key, on, a.armL > 0, a.armR > 0, a.cd2 > 0, document.body.classList.contains('touch')].join();
    if (key !== shown) { shown = key; const t = document.body.classList.contains('touch'), set = (n, s) => { const e = document.querySelector(`#touch [data-k=${n}]`); if (e.textContent !== s) e.textContent = s; };
      set('change', on ? 'Stand up' : k.title.replace(/^(steam|fighter|race|gun|dire) /, '').replace(/^./, c => c.toUpperCase())); document.body.classList.toggle('changed', on); set('gun', on ? ({ run: 'Bite', rail: 'Stoke', car: 'Turbo', wolf: 'Bite', trike: 'Charge', swim: 'Leap' })[k.kind] || 'Fire' : 'Fire'); set('slam', on ? k.rise : 'Slam'); set('lance', on ? k.special : 'Special');
      $('moves').innerHTML = t ? '' : (on ? [['Left mouse', k.main], ['Right mouse', k.special, a.cd2 > 0 || a.armL <= 0], ['E', k.rise], ['F', 'Stand up']] : [['F', `Become the ${k.title}`], ['Space', 'Dodge']]).map(([x, y, off]) => `<span class="${off ? 'off' : ''}"><b>${x}</b> ${y}</span>`).join(''); }
    const now = Forms.warn(g, a); if (now !== warned) { warned = now; document.body.classList.toggle('now', now); }
    // where the rival is when it is off the screen, and the missile lock
    v1.set(b.x, b.alt + 1.5 * b.c.scale, b.z).project(cam); const e = $('away'), out = Math.abs(v1.x) > 1 || Math.abs(v1.y) > 1 || v1.z > 1; e.hidden = !out; if (out) { const s = v1.z > 1 ? -1 : 1, x = v1.x * s, y = v1.y * s, m = Math.max(Math.abs(x) / .88, Math.abs(y) / .72); e.style.transform = `translate(${(x / m + 1) / 2 * innerWidth}px,${(1 - y / m) / 2 * innerHeight}px) translate(-50%,-50%) rotate(${Math.atan2(-y, x)}rad)`; }
    const l = $('lock'), show = on && k.kind === 'jet' && a.lock > .02 && !out; l.hidden = !show; if (show) { l.classList.toggle('on', !!a.locked); l.style.transform = `translate(${(v1.x + 1) / 2 * innerWidth}px,${(1 - v1.y) / 2 * innerHeight}px) translate(-50%,-50%) rotate(${(1 - a.lock) * 90}deg) scale(${1.9 - a.lock * .9})`; } void lockAt;
  }
  function step(dt, g, live) { ctx.live = live; ctx.g = g; patches(g, dt); for (let i = 0; i < flames.length; i++) if (i >= fn) flames[i].visible = false; fn = 0; for (const c of g.fog) if (Math.random() < dt * 26) { const a = Math.random() * 7, r = Math.sqrt(Math.random()) * c.r; smoke(c.x + Math.sin(a) * r, 1, c.z + Math.cos(a) * r, { c: 0xf4f2ee, s: 2, l: 1.4, a: .5, grow: 1, up: .4 }); } drawSmoke(dt); }
  function init(o) { ctx = o; scene = o.scene; makeSmoke(); makeMarks(); makeFlames(); }
  const reset = () => { for (const v of views) { quiet(v); for (const t of v.trail || []) { scene.remove(t.m); t.m.geometry.dispose(); } } views = []; wipe(); shown = ''; };
  const glowA = new T.MeshBasicMaterial({ color: new T.Color(.5, 1.5, 3.6), fog: false }), glowB = new T.MeshBasicMaterial({ color: new T.Color(4, 1.1, .12), fog: false }), glow = mine => mine ? glowA : glowB; // tracers, for daylight
  return { glow, walks: k => !!LEGS[k], init, reset, level, pose, shot, event, step, hud, smoke, mark, size: h => { if (smokeP) smokeP.material.uniforms.h.value = h; } };
})();

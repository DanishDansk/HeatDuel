/* Puts stolen parts on a mech's model, takes lost ones off, and throws broken ones on the floor.
   A part keeps the place on the body it had on its first owner, and nearly its real size. */
(function () {
  'use strict';
  const T = THREE, D = Math.PI / 180, SLOTS = Run.SLOTS;
  // which joints make up each mech's own part. Struts that hold them go along by themselves
  const JOINTS = {
    vise: ['bug'], cinder: ['wolf'], tongs: ['fang1', 'fang-1'], quench: ['jaw'], ingot: ['frill', 'beak'], coil: ['neck'], maul: ['ape'], piston: ['smokebox', 'cowcatcher'], clinker: ['rex'], anvil: ['skull'], auger: ['cutter'], smelter: ['neck0'], caisson: ['mosa'], pendulum: ['dial'], crucible: ['door1', 'door-1'],
    awl: ['winga1', 'wingb1', 'winga-1', 'wingb-1'], grout: ['cradle'], temper: ['gun'], billet: ['shell1', 'shell-1'], updraft: ['hub'], brazier: ['wing1', 'wing-1'], thresher: ['tank', 'spout'], contrail: ['wing1', 'wing-1'], mattock: ['counterweight'], trammel: ['hub'], ballast: ['shell'], bellows: ['nacL', 'nacR', 'wingL', 'wingR'], girder: ['plate10', 'plate11', 'plate12', 'plate-10', 'plate-11', 'plate-12'], derrick: ['tail0'], gantry: ['tank1', 'tank-1'], grapnel: ['root0', 'root1', 'root2', 'root3']
  };
  // parts that are folded flat on their owner get a better place: [forward, up, tilt, size]
  const FIX = window.GRAFT_FIX || {};
  const _i = new T.Quaternion(), V = () => new T.Vector3();
  const calmHp = rig => { for (const j of rig.joints) { j.hp = Infinity; for (const p of j.plates) p.hp = p.max *= .32; } };
  function donor(id) { const m = Mechs.buildMech(id); calmHp(m); m.update({ t: 0, heat: .3, time: .01 }); m.root.updateMatrixWorld(true); return m; }
  const own = (rig, id) => { const n = (JOINTS[id] || []).map(k => rig.named[k]).filter(Boolean); return n.concat(rig.joints.filter(j => j.aim && n.includes(j.aim[0]))); };
  const mats = o => { const s = new Set(); o.traverse(x => { if (x.isMesh && x.part && x.part.armour) s.add(x.material); }); return s; };

  function jets(v, s) { // two of Keel's jets, parked on the back
    v.parked = []; const g = new T.Group(); for (const k of [-1, 1]) { const e = Mechs.buildMech('ensign'); e.update({ t: 1, heat: .3 }); const o = new T.Group(), q = new T.Group(); q.add(e.root); o.add(q); q.scale.setScalar(s * .34 / 20); o.position.set(k * s * .115, s * .1, -s * .16); o.rotation.set(-1.15, 0, k * -.18); g.add(o); v.parked.push(o); } return g;
  }
  /* Hang one part on the model. Returns its record */
  function attach(v, slot, id, cond) {
    const rig = v.rig, H = rig.spec.height, me = rig.id, tor = rig.named.torso, rec = { slot, id, roots: [], hosts: [], joints: [], rig: null };
    if (id === me) { // its own: already there
      if (slot === 'armR' || slot === 'armL') rec.roots = [rig.named['arm' + slot[3]].g]; else if (slot === 'legs') rec.roots = ['L', 'R'].map(s => rig.named['thigh' + s].g); else rec.roots = own(rig, id).map(j => j.g); rec.mine = true;
      if (id === 'keel' && slot === 'back') { rec.roots = rig.parked.slice(); v.parked = rig.parked; }
    } else if (id === 'keel' && slot === 'back') { const g = jets(v, H); tor.g.add(g); rec.roots = [g]; }
    else {
      const d = donor(id), h = d.spec.height, k = H / h, big = Run.grow(me, id); rec.rig = d;
      if (slot === 'armR' || slot === 'armL') { const s = slot[3], host = rig.named['arm' + s]; for (const c of [...host.g.children]) c.visible = false; const a = d.named['arm' + s].g; a.position.set((s === 'L' ? 1 : -1) * H * .015 * big, 0, 0); a.quaternion.setFromEuler(new T.Euler(0, 0, (s === 'L' ? 1 : -1) * 8 * D)); a.scale.setScalar(k * big); host.g.add(a); rec.roots = [a]; rec.hosts = [host]; }
      else if (slot === 'legs') {
        const hip = r => { const p = V(), q = V(); r.root.updateMatrixWorld(true); r.named.thighL.g.getWorldPosition(p); r.root.getWorldPosition(q); return p.y - q.y; }, sc = v.hip / hip(d);
        for (const s of ['L', 'R']) { const host = rig.named['thigh' + s], a = d.named['thigh' + s].g; for (const c of [...host.g.children]) c.visible = false; a.position.set(0, 0, 0); a.scale.setScalar(sc); host.g.parent.add(a); a.userData.host = host; rec.roots.push(a); }
        rec.stride = {}; for (const n of ['thighL', 'shinL', 'footL', 'thighR', 'shinR', 'footR']) if (d.named[n]) rec.stride[n] = { g: d.named[n].g, q: d.named[n].g.quaternion.clone() };
      } else {
        // stand the part up as it is when its owner has changed form, then set its middle on the body at the right size
        const F = FIX[id] || {}, [cx, cy, cz, size] = F.at || (slot === 'chest' ? [0, .13, .15, .34] : [0, .16, -.15, .5]); d.update({ t: F.robot ? 0 : 1, heat: .3, time: .02 }); d.root.updateMatrixWorld(true);
        const g = new T.Group(), turn = new T.Group(); if (F.turn) turn.quaternion.setFromEuler(new T.Euler(...F.turn.map(a => a * D))); g.add(turn);
        for (const j of own(d, id)) { if (j.aim) continue; const m = j.g.matrixWorld.clone(); m.decompose(j.g.position, j.g.quaternion, j.g.scale); turn.add(j.g); }
        if (F.drop) for (const n of F.drop) if (d.named[n]) d.named[n].g.visible = false;
        g.updateMatrixWorld(true); const b = new T.Box3(), tmp = new T.Box3(); g.traverse(o => { if (o.isMesh) { for (let q = o; q; q = q.parent) if (!q.visible) return; o.geometry.computeBoundingBox(); b.union(tmp.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld)); } }); const c = b.getCenter(V()), z = b.getSize(V()), sc = size * H * Math.pow(big, .6) / Math.max(z.x, z.y, z.z);
        turn.position.copy(c).negate(); g.scale.setScalar(sc); g.position.set(cx * H, cy * H, cz * H + (F.at ? 0 : 0)); if (big > 1) g.position.z += Math.sign(cz) * (Math.pow(big, .6) - 1) * z.z * sc * .35; tor.g.add(g); rec.roots = [g]; rec.hub = F.spin ? d.named[F.spin] : null;
      }
      const inside = new Set(); for (const r of rec.roots) r.traverse(o => inside.add(o)); rec.joints = d.joints.filter(j => inside.has(j.g)); rec.mats = d.mats; for (const r of rec.roots) for (const m of mats(r)) v.skin && v.skin.push(m);
    }
    // old damage: some of its plates are already missing
    const js = rec.mine ? rig.joints.filter(j => { for (let a = j; a; a = a.parent) if (rec.roots.includes(a.g)) return true; return false; }) : rec.joints; rec.all = js; const pl = []; for (const j of js) for (const p of j.plates) pl.push([j, p]);
    let n = Math.floor(pl.length * (1 - cond) * .7); while (n-- > 0 && pl.length) { const [j, p] = pl.splice(Math.random() * pl.length | 0, 1)[0]; rig.drop(j, p, null); }
    return rec;
  }
  function hide(v, slot) { const rig = v.rig, off = j => { j.off = true; j.g.visible = false; }; if (slot === 'armR' || slot === 'armL') off(rig.named['arm' + slot[3]]); else if (Run.sigOf(rig.id)[0] === slot && slot !== 'legs') { if (rig.id === 'keel') { for (const o of rig.parked) o.visible = false; } else own(rig, rig.id).forEach(off); } }
  /* Dress a whole model for a build */
  function dress(v, b) {
    const p = V(), q = V(); v.rig.root.updateMatrixWorld(true); v.rig.named.thighL.g.getWorldPosition(p); v.rig.root.getWorldPosition(q); v.hip = (p.y - q.y) / v.rig.root.getWorldScale(V()).x;
    v.rest = {}; for (const n of ['thighL', 'shinL', 'footL', 'thighR', 'shinR', 'footR']) if (v.rig.named[n]) v.rest[n] = v.rig.named[n].g.quaternion.clone();
    v.recs = {}; v.extra = []; const mine = Run.sigOf(v.rig.id)[0];
    for (const s of SLOTS) { const part = b.parts[s]; if (!part || part.from !== v.rig.id) { if (s !== 'legs' && (s.startsWith('arm') ? !part : s === mine)) hide(v, s); } if (part) { v.recs[s] = attach(v, s, part.from, part.cond); v.extra.push(...v.recs[s].joints); } }
    let n = Math.round((1 - b.hull) * 9); const pl = []; for (const j of v.rig.joints) if (!j.off && (j.name === 'torso' || j.name === 'pelvis')) for (const x of j.plates) pl.push([j, x]); while (n-- > 0 && pl.length) { const [j, x] = pl.splice(Math.random() * pl.length | 0, 1)[0]; v.rig.drop(j, x, null); }
    v.tilt = 0; for (const [s, k] of [['armL', 1], ['armR', -1]]) { const a = b.parts[s]; v.tilt += k * (a ? Math.pow(Run.grow(v.rig.id, a.from), 3) : 0); } v.tilt = Math.max(-.07, Math.min(.07, v.tilt * .025)); // it leans to its heavy side
  }
  /* Every frame, after the model has been posed */
  function follow(v, f) {
    const L = v.recs && v.recs.legs, H = v.rig.named; // borrowed legs copy every move the hidden legs make, folding included
    if (L && L.stride) for (const n in L.stride) { const r = L.stride[n], h = H[n], b = v.rest[n]; if (!h || !b) continue; r.g.quaternion.copy(h.g.quaternion).multiply(_i.copy(b).invert()).multiply(r.q); if (n.startsWith('thigh')) r.g.position.copy(h.g.position); }
    if (v.recs) for (const s in v.recs) { const r = v.recs[s]; if (r.mats) { r.mats.hot.emissive.copy(v.rig.mats.hot.emissive); r.mats.hot.emissiveIntensity = v.rig.mats.hot.emissiveIntensity; } if (r.hub) r.hub.g.rotateY(.35); }
    // it leans to the side that is heavier right now, hobbles on a broken leg, and rides a real arc on a flying bite
    if (f && f.parts) { const o = Math.max(-.16, Math.min(.16, Run.tilt(f) * -.9)), lame = f.parts.legs && !(f.parts.legs.hp > 0), go = Math.min(1, Math.hypot(f.vx, f.vz) / f.c.speed), w = Math.sin(v.walk || 0); v.sway = (v.sway === undefined ? o : v.sway) + (o - (v.sway || 0)) * .06; v.body.rotation.z = v.sway + (lame ? .05 + Math.max(0, w) * .16 * go : 0); if (lame) v.body.position.y -= Math.max(0, w) * .22 * go; let y = f.y || 0; if (f.st === 'slam' && f.combo && f.combo.has('bite')) { const u = 1 - f.t / f.c.slam.go; y += 4 * u * (1 - u) * 1.8 * Math.sqrt(f.c.scale); } v.g.position.y = y; }
    else { v.body.rotation.z = v.tilt || 0; v.g.position.y = f && f.y || 0; }
  }
  /* Take a part's group off the model and hand it to a scene, keeping where it is */
  const corners = o => { const b = new T.Box3().setFromObject(o), r = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) r.push(V().set(x, y, z)); return r; };
  function detach(v, slot) {
    const rec = v.recs[slot]; if (!rec) return null; const G = new T.Group(); v.rig.root.updateWorldMatrix(true, true); const box = new T.Box3(); for (const r of rec.roots) if (r.visible) box.expandByObject(r); if (box.isEmpty()) return null; box.getCenter(G.position); G.updateMatrixWorld(true);
    for (const r of rec.roots) { if (rec.mine) { const c = r.clone(true); const w = r.matrixWorld.clone(); G.matrixWorld.clone().invert().multiply(w).decompose(c.position, c.quaternion, c.scale); G.add(c); const a = [], b2 = []; r.traverse(o => a.push(o)); c.traverse(o => b2.push(o)); b2.forEach((o, i) => { if (o.isMesh) { o.geometry = a[i].geometry.clone(); o.material = a[i].material; o.part = a[i].part; } }); } else G.attach(r); }
    if (rec.mine) hide(v, slot); v.extra = v.extra.filter(j => !rec.joints.includes(j)); delete v.recs[slot]; return G;
  }
  function fling(v, slot, wreck, f) { const G = detach(v, slot); if (!G) return; G.position.y = Math.max(.3, G.position.y); const pts = corners(G).map(p => p.sub(G.position)), S = f.c.scale, a = Math.random() * 6.28; wreck.add(G, pts, V().set(Math.sin(a) * 2.4 + (f.px || 0) * .3, 3.2 * Math.sqrt(S), Math.cos(a) * 2.4 + (f.pz || 0) * .3), 2.4, true); }
  /* Hang a part on during a fight, in place of whatever is there */
  function put(v, slot, id, cond) {
    const old = detach(v, slot), rig = v.rig; if (old) old.traverse(o => { if (o.geometry) o.geometry.dispose(); }); if (slot === 'armR' || slot === 'armL') { const h = rig.named['arm' + slot[3]]; h.off = false; h.g.visible = true; for (const c of h.g.children) c.visible = false; }
    if (id === rig.id) { const h = rig.named['arm' + slot[3]]; if (h) { rig.arm(slot[3], true); for (const c of h.g.children) c.visible = true; } else own(rig, id).forEach(j => { j.off = false; j.g.visible = true; }); }
    v.recs[slot] = attach(v, slot, id, cond); v.extra.push(...v.recs[slot].joints);
  }
  window.Graft = { put, JOINTS, FIX, donor, attach, dress, follow, detach, fling, hide, own };
})();

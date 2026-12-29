/* Scrapper run: screens, the workshop, and what the run adds to a fight. The rules are in run.js, the models in graft.js. */
{
const T = THREE, $r = (s, up) => (up || document).querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
let H, S, box, el, run, shop, level = 'normal', aimAt = null, off = [];
const M = Sim.ROSTER, nm = id => M[id].name || Mechs.SPECS[id].name, pic = id => `<img src="img/${id}.jpg" width="192" height="160" alt="">`;
const keep = () => { S.run = run && run.build ? run : null; H.save(); };
const WHERE = { armR: 'right arm', armL: 'left arm', chest: 'chest', back: 'back', legs: 'legs' };
const state = c => c <= 0 ? ['gone', 'Wrecked'] : c > .85 ? ['good', 'Good as new'] : c > .5 ? ['worn', 'Dented'] : ['bad', 'Badly damaged'];
const places = () => ['harbour', 'city', 'foundry'].filter(k => (window.Arenas || {})[k]);
const listen = (t, n, f) => { t.addEventListener(n, f); off.push(() => t.removeEventListener(n, f)); }, copy = b => JSON.parse(JSON.stringify(b)), shaky = () => !H.calm && !(H.settings && H.settings.shake === false);

/* ---- The workshop: your mech on a lift, the loser on chains, and a crane hook that swings like a real load ---- */
function workshop() {
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, .1, 200), box = (w, h, d) => new T.BoxGeometry(w, h, d), mat = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .75, metalness: .05, flatShading: true }, o));
  sc.background = new T.Color(0x54303a); sc.fog = new T.Fog(0x54303a, 26, 60);
  const add = (g, m, x, y, z, up) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; (up || sc).add(o); return o; };
  sc.add(new T.HemisphereLight(0xffe3d2, 0x35565a, .75)); const sun = new T.DirectionalLight(0xfff0d8, 1.05); sun.position.set(-9, 16, 12); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, far: 50 }); sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0008; sc.add(sun); const lamp = new T.PointLight(0xffb070, .7, 22); lamp.position.set(2, 7, 5); sc.add(lamp);
  add(new T.PlaneGeometry(90, 60).rotateX(-Math.PI / 2), mat(0x496b6d), 0, 0, 0); add(box(60, 18, .6), mat(0x74424a), 0, 9, -9); const rib = mat(0x5d353d), steel = mat(0xd9772b), dark = mat(0x2b3236, { metalness: .5, roughness: .5 });
  for (let i = -9; i <= 9; i++) add(box(.4, 18, .5), rib, i * 3, 9, -8.6); for (const z of [-1.2, 1.2]) add(box(50, .5, .4), steel, 0, 9.4, z); add(new T.CylinderGeometry(2.7, 2.9, .34, 48), steel, 0, .17, 0); add(new T.CylinderGeometry(2.5, 2.5, .06, 48), dark, 0, .37, 0);
  const shelf = mat(0x8d979b), junk = [0xb9584f, 0x3f6f8c, 0xd9a514, 0x7f9a48]; for (const x of [-11, 11.5]) for (let k = 0; k < 3; k++) { add(box(5, .14, 1.4), shelf, x, 1.4 + k * 1.7, -7.4); for (let i = 0; i < 5; i++) add(box(.5 + (i * 7 + k * 3) % 4 * .14, .4 + (i * 5 + k) % 3 * .25, .7), mat(junk[(i + k) % 4]), x - 2 + i * .95, 1.8 + k * 1.7, -7.4); }
  const W = { sc, cam, me: null, him: null, wreck: new Mechs.Debris(sc, 30), turn: 0, spin: 0, t: 0, focus: 0, hang: null, shake: 0, sel: null };
  const hook = new T.Group(); hook.position.y = 9.1; sc.add(hook); add(box(1.1, .5, 2.8), dark, 0, 0, 0, hook); const line = add(new T.CylinderGeometry(.035, .035, 1, 6).translate(0, -.5, 0), dark, 0, 0, 0, hook), claw = add(new T.TorusGeometry(.17, .06, 6, 14, 4.6), steel, 0, 0, 0, hook);
  const chains = [-1, 1].map(s => add(new T.CylinderGeometry(.06, .06, 1, 6).translate(0, .5, 0), dark, 0, 0, 0)); chains.forEach(c => c.visible = false);
  const kill = o => o && o.traverse(x => { if (x.isMesh) { x.geometry.dispose(); [].concat(x.material).forEach(m => m.dispose()); } });
  function model(b, s) { const rig = Mechs.buildMech(b.frame), g = new T.Group(), v = { rig, g, body: rig.root, skin: [] }; g.add(rig.root); rig.root.scale.setScalar(3.8 / rig.spec.height); rig.update({ t: 0, heat: .15, time: .01 }); Graft.dress(v, b); g.scale.setScalar(s); sc.add(g); g.updateMatrixWorld(true); return v; }
  const show = id => Math.max(.85, Math.min(1.45, Math.pow(Sim.sizeOf(M[id].height), .5)));
  W.setMe = b => { if (W.me) { sc.remove(W.me.g); kill(W.me.g); } W.me = model(b, show(b.frame)); W.me.g.position.y = .4; W.drop = .5; };
  W.setHim = b => { if (W.him) { sc.remove(W.him.g); kill(W.him.g); W.him = null; } chains.forEach(c => c.visible = !!b); if (b) { W.him = model(b, show(b.frame)); W.him.x = 6.2; W.him.th = 0; W.him.om = 0; W.him.lift = .55; } };
  W.where = (v, slot) => { const r = v.recs && v.recs[slot], b = new T.Box3(); if (!r) return null; for (const o of r.roots) b.expandByObject(o); return b.isEmpty() ? null : b; };
  W.glow = slot => { W.sel = slot; };
  // tear: the part comes off, swings across on the hook, and is bolted on
  W.tear = (slot, done) => {
    const v = W.him; const G = Graft.detach(v, slot); if (!G) return done(); sc.add(G); const p = G.position.clone(), top = new T.Box3().setFromObject(G).max.y; v.om += .32; W.shake = .35; W.sparks(p, 26); H.tone('noise', 2600, 90, .55, .6); H.tone('sine', 110, 36, .4, .5);
    const spot = W.where(W.me, slot), to = spot ? spot.getCenter(new T.Vector3()) : W.me.g.localToWorld(new T.Vector3(slot === 'armL' ? 1 : slot === 'armR' ? -1 : 0, 2.6, slot === 'back' ? -.7 : .7)); W.hang = { G, x: p.x, v: 0, th: 0, om: 0, z: p.z, y: p.y, up: top - p.y, to, slot, done, t: 0, spin: G.rotation.y };
  };
  W.sparks = (p, n) => W.wreck.sparks(p, new T.Vector3(0, .6, .5), 3, n);
  W.step = (dt, now) => {
    const w = innerWidth, h = innerHeight, tall = h > w, G = 9.81; W.t += dt; if (cam.aspect !== w / h) { cam.aspect = w / h; cam.updateProjectionMatrix(); }
    if (!H.calm && !W.grab) W.turn += dt * .22 * (W.him ? 0 : 1); W.turn += W.spin * dt; W.spin *= 1 - Math.min(1, dt * 3);
    if (W.me) { if (W.drop > 0) W.drop = Math.max(0, W.drop - dt * 2); W.me.g.position.y = .4 - Math.sin((W.drop || 0) * 6.28) * .1; W.me.g.rotation.y = W.turn + .35; W.me.rig.update({ t: 0, heat: .15, time: W.t }); Graft.follow(W.me, { y: W.me.g.position.y }); }
    if (W.him) { // hangs from two chains, so it swings when something is torn off it
      const v = W.him, L = 6; v.om += (-(G / L) * Math.sin(v.th) - .5 * v.om) * dt; v.th += v.om * dt; v.rig.update({ t: 0, heat: 0, slump: 1, time: W.t }); Graft.follow(v, { y: 0 }); const s = v.g.scale.x, pull = W.strain || 0; v.g.position.set(v.x + Math.sin(v.th) * L + (Math.random() - .5) * .06 * pull, v.lift, -1.2); v.g.rotation.set(0, -.55, Math.sin(v.th)); chains.forEach((c, i) => { c.position.set(v.x + (i ? .75 : -.75) * s + Math.sin(v.th) * 3, v.lift + 3.1 * s, -1.2); c.scale.y = 9.2 - c.position.y; c.rotation.z = Math.sin(v.th) * .7; });
      if (W.sel) { const r = v.recs[W.sel]; if (r) for (const o of r.roots) o.traverse(m => { if (m.isMesh && m.material.emissive && m.part && m.part.armour) m.material.emissive.setHex(0xff7a1f).multiplyScalar(.28 + .22 * Math.sin(W.t * 6)); }); }
      for (const k in v.recs) if (k !== W.sel) for (const o of v.recs[k].roots) o.traverse(m => { if (m.isMesh && m.material.emissive && m.part && m.part.armour) m.material.emissive.setHex(0); });
    }
    const c = W.hang; if (c) { // the trolley drives over with a limited pull, the load lags behind and swings
      c.t += dt; const L = Math.max(1.2, 9.1 - c.y - c.up), dx = c.to.x - c.x, a = c.t < .35 ? 0 : Math.max(-9, Math.min(9, dx * 6 - c.v * 4.4)); c.v += a * dt; c.x += c.v * dt; c.om += (-(G / L) * Math.sin(c.th) - a / L * Math.cos(c.th) - .9 * c.om) * dt; c.th += c.om * dt; const near = Math.abs(dx) < .5; const ty = near ? c.to.y : Math.max(c.y, 4.4); c.y += Math.max(-2.6 * dt, Math.min(3 * dt, ty - c.y)); c.z += ((near ? c.to.z : 1.6) - c.z) * Math.min(1, dt * 3);
      c.G.position.set(c.x + Math.sin(c.th) * L, c.y + (1 - Math.cos(c.th)) * L, c.z); c.G.rotation.z = c.th; hook.position.x = c.x; hook.position.z = c.z; line.scale.y = L; line.rotation.z = c.th; claw.position.set(Math.sin(c.th) * L, -Math.cos(c.th) * L, 0);
      if (near && Math.abs(c.th) < .09 && Math.abs(c.y - c.to.y) < .08 || c.t > 5) { W.hang = null; sc.remove(c.G); W.sparks(c.to, 34); W.shake = .25; H.tone('noise', 3400, 160, .3, .6); H.tone('square', 180, 60, .12, .25); setTimeout(() => H.tone('noise', 2800, 300, .14, .35), 180); c.done(); }
    } else { line.scale.y += (1.6 - line.scale.y) * Math.min(1, dt * 2); line.rotation.z *= .95; claw.position.set(0, -line.scale.y, 0); hook.position.x += ((W.him ? 3.4 : 4.5) - hook.position.x) * dt; }
    W.wreck.step(dt); const pair = !!W.him, x = pair ? 3 : 0, far = pair ? (tall ? 25 : 16) : (tall ? 17 : 11.5); W.at = W.at || new T.Vector3(x, 2.4, 0); W.at.x += (x - W.at.x) * Math.min(1, dt * 4); W.far = (W.far || far) + (far - (W.far || far)) * Math.min(1, dt * 4); W.shake = Math.max(0, W.shake - dt); const k = shaky() ? W.shake * .4 : 0; if (H.settings) sun.castShadow = H.settings.quality !== 'low';
    cam.position.set(W.at.x + (Math.random() - .5) * k, 4 + (Math.random() - .5) * k, W.far); cam.lookAt(W.at.x, 2.5, 0); const pw = el.firstElementChild ? el.firstElementChild.offsetWidth : 0, ph = el.firstElementChild ? el.firstElementChild.offsetHeight : 0; if (pw && pw < w * .7) cam.setViewOffset(w, h, -pw / 2, 0, w, h); else if (ph) cam.setViewOffset(w, h, 0, Math.min(h * .5, ph) / 2, w, h); else cam.clearViewOffset(); H.ren.render(sc, cam);
  };
  W.free = () => { kill(sc); if (sun.shadow.map) sun.shadow.map.dispose(); W.wreck.clear(); };
  return W;
}
const inShop = (me, him) => { if (!shop) shop = workshop(); shop.sel = null; shop.strain = 0; shop.hang = null; shop.wreck.clear(); if (me) shop.setMe(me); shop.setHim(him || null); if (him) shop.turn = 0; H.takeOver({ step: shop.step, close }); };

/* ---- Screens ---- */
const screen = (html, wide) => { el.innerHTML = `<section class="${wide ? 'wide' : ''}">${html}</section>`; el.hidden = false; return el.firstElementChild; };
function partList(b) { return `<ul class="mine">${Run.SLOTS.map(k => { const p = b.parts[k]; if (!p) return k === 'chest' || k === 'back' ? '' : `<li class="gone"><b>No ${WHERE[k]}</b></li>`; if (k === 'legs' && p.from === b.frame && Run.sigOf(p.from)[0] !== 'legs') return ''; const a = Run.about({ slot: k, from: p.from }), s = state(p.cond); return `<li class="${s[0]}"><b>${esc(p.from === b.frame && k.startsWith('arm') ? 'Your own ' + WHERE[k] : a.name)}</b><i style="--c:${p.cond * 100}%"></i></li>`; }).join('')}</ul>`; }
const hullBar = b => `<p class="hullrow"><span>Hull</span><i style="--c:${Math.round(b.hull * 100)}%"></i><b>${Math.round(b.hull * 100)}%</b></p>`;

const comboList = b => { const c = Run.combosOf(b); return c.length ? `<ul class="combos">${c.map(k => `<li><b>${Run.COMBO[k][0]}</b> ${Run.COMBO[k][1]}.</li>`).join('')}</ul>` : ''; };
const day = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const seeded = str => { let a = 7; for (const c of str) a = a * 31 + c.charCodeAt(0) | 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
function today() { const r = seeded(day()), l = Run.starters(null).sort(); return { r, frame: l[Math.floor(r() * l.length)] }; }

function title() {
  run = S.run ? Run.mapped(S.run, Math.random, places()) : null; const list = Run.starters(S.beaten).filter(i => Mechs.SPECS[i]).sort((a, b) => M[a].height - M[b].height); let me = list.includes(S.frame) ? S.frame : 'temper', sure = null;
  inShop(run ? run.build : Run.fresh(me)); const d = today(), did = S.daily && S.daily.date === day() ? S.daily : null, n = (S.garage || []).length;
  const s = screen(`<h1>Scrapper Run</h1><p>Seven fights. Damage stays with you. After each win, tear one part off the loser and bolt it on. You get it just as you left it, so don't shoot what you want to keep.</p>
    ${run ? `<button class="go" data-a="on">Continue${run.daily ? " today's run" : ''}, fight ${run.n + 1} of 7</button>` : ''}
    <h2>${run ? 'Or start again with' : 'Pick your mech'}</h2><p class="sig"></p><div class="grid">${list.map(i => `<button data-id="${i}" aria-pressed="${i === me}">${pic(i)}<span>${esc(nm(i))}</span></button>`).join('')}</div>
    <fieldset><legend>Difficulty</legend>${['easy', 'normal', 'hard'].map(l => `<label><input type="radio" name="rl" value="${l}"${l === (S.level || 'normal') ? ' checked' : ''}><span>${l[0].toUpperCase() + l.slice(1)}</span></label>`).join('')}</fieldset>
    <button class="${run ? 'alt' : 'go'}" data-a="new">Start a new run</button>
    <button class="alt" data-a="day">Today's run<small>Everyone gets ${esc(nm(d.frame))} and the same route today, on normal.${did ? ` Your best: ${did.best} of 7 fights` : ''}</small></button>
    <div class="two"><button class="alt" data-a="garage" ${n ? '' : 'disabled'}>Garage${n ? `, ${n} ${n === 1 ? 'build' : 'builds'}` : ', empty'}</button><button class="alt" data-a="out">Main menu</button></div>
    <p class="small">${S.wins ? `Runs won: ${S.wins}. ` : ''}${S.best ? `Best: ${S.best} of 7 fights. ` : ''}${S.wreck ? `Your last ${esc(nm(S.wreck.frame))} is waiting for you in fight 7.` : 'Mechs taller than 16 m unlock when you beat them.'}</p>`);
  const say = () => { const g = Run.sigOf(me), c = Sim.derive(me); $r('.sig', s).innerHTML = `<b>${esc(nm(me))}, ${M[me].height} m.</b> ${c.gun.name}, ${c.lance.name.toLowerCase()}. ${g[1]}: ${g[2][0].toLowerCase() + g[2].slice(1)}.`; }; say();
  s.onclick = e => {
    const b = e.target.closest('button'), a = b && b.dataset.a; if (!b) return; if (b.dataset.id) { me = b.dataset.id; S.frame = me; H.save(); for (const o of s.querySelectorAll('.grid button')) o.setAttribute('aria-pressed', o === b); say(); shop.setMe(Run.fresh(me)); }
    if (a === 'on') route(); if (a === 'out') { H.exit(); } if (a === 'garage') garage();
    if ((a === 'new' || a === 'day') && run && sure !== a) { sure = a; b.textContent = `Tap again to drop your run at fight ${run.n + 1}`; return; }
    if (a === 'new') { run = Run.begin(me, S.wreck, Math.random, places()); keep(); route(); }
    if (a === 'day') { const t = today(); run = Run.begin(t.frame, null, t.r, places().sort()); run.daily = day(); if (!did) S.daily = { date: day(), best: 0 }; keep(); route(); }
  };
  s.onchange = e => { if (e.target.name === 'rl') { S.level = e.target.value; H.save(); } };
}

/* ---- The route: every stop from here to the last rival ---- */
const nameOf = g => g.last ? (run.wreck ? `Your old ${nm(g.id)}` : 'The Breaker') : g.pal ? `${nm(g.id)} and ${nm(g.pal)}` : nm(g.id);
const ICON = { repair: '<path d="M14.5 6a4.5 4.5 0 0 0-6 5.6L3 17l3 3 5.500-5.500A4.500 4.500 0 0 0 17 8.500l-3 2-2-2z"/>', mend: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.500 2.500M15.500 15.500 18 18M6 18l2.500-2.500M15.500 8.500 18 6"/><circle cx="12" cy="12" r="3.500"/>', dealer: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>' };
function route() {
  level = run.daily ? 'normal' : S.level || 'normal'; inShop(run.build); const next = Run.ahead(run).map(a => a.join()), mid = (i, n) => (i + .5) / n * 100, GAP = 96; let sel = next[0];
  const lines = run.map.map((row, y) => row.map((o, i) => (o.to || []).map(j => { const from = `${y},${i}`, on = run.at && run.at.join() === from || !run.at && false; return `<line class="${on ? 'on' : ''}" x1="${mid(i, row.length)}" y1="${y * GAP + GAP / 2}" x2="${mid(j, run.map[y + 1].length)}" y2="${(y + 1) * GAP + GAP / 2}"/>`; }).join('')).join('')).join('');
  const node = (o, y, i) => { const k = `${y},${i}`, can = next.includes(k), past = run.at && y <= run.at[0], here = run.at && run.at.join() === k, fight = o.kind === 'fight', label = fight ? nameOf(o).replace(' and ', ', ') : Run.STOPS[o.kind][0]; return `<button data-k="${k}" class="node ${can ? 'can' : ''} ${past ? 'past' : ''} ${here ? 'here' : ''}" style="left:${mid(i, run.map[y].length)}%;top:${y * GAP + GAP / 2}px">${fight ? pic(o.id) : `<svg viewBox="0 0 24 24">${ICON[o.kind]}</svg>`}<span>${esc(label)}</span>${o.giant ? '<em>Giant</em>' : o.twist ? `<em>${Run.TWIST[o.twist][0]}</em>` : ''}</button>`; };
  const s = screen(`<h1>Fight ${run.n + 1} of 7</h1><div class="mapbox"><div class="map" style="height:${run.map.length * GAP}px"><svg viewBox="0 0 100 ${run.map.length * GAP}" preserveAspectRatio="none">${lines}</svg>${run.map.map((row, y) => row.map((o, i) => node(o, y, i)).join('')).join('')}</div></div><div class="info"></div><h2>You now</h2>${hullBar(run.build)}${partList(run.build)}${comboList(run.build)}<button class="alt" data-a="back">Back to the start screen</button>`);
  const show = () => {
    const [y, i] = sel.split(',').map(Number), o = run.map[y][i], can = next.includes(sel); for (const b of s.querySelectorAll('.node')) b.setAttribute('aria-pressed', b.dataset.k === sel); let h;
    if (o.kind !== 'fight') h = `<h2>${Run.STOPS[o.kind][0]}</h2><p>${Run.STOPS[o.kind][1]}.</p>`;
    else {
      const b = Run.foeBuild(o), st = Styles.STYLE[Styles.of(o.id)], a = (window.Arenas || {})[o.arena], list = Run.SLOTS.filter(k => b.parts[k] && (k !== 'legs' || Run.sigOf(b.parts.legs.from)[0] === 'legs')).map(k => { const p = { slot: k, from: b.parts[k].from }, t = Run.about(p), g = Run.gains(run.build, p); return `<li><b>${esc(t.name)}</b> ${esc(t.text)}${g.length ? `. <i>Combo: ${g.map(c => Run.COMBO[c][0]).join(', ')}</i>` : ''}</li>`; });
      h = `<h2>${esc(nameOf(o))}</h2><p>${M[o.id].height} m${M[o.id].alt ? ', ' + esc(M[o.id].alt) : ''}. ${esc(a ? a.name : 'Platform')}.${o.giant ? ' <b>A giant, much harder.</b>' : ''}</p>${o.twist ? `<p><b>${Run.TWIST[o.twist][0]}.</b> ${Run.TWIST[o.twist][1]}. Winning also repairs 15% of your hull.</p>` : ''}<p><b>${st[0]}.</b> ${st[1]}.</p><ul>${list.join('')}</ul>`;
    }
    $r('.info', s).innerHTML = h + (can ? `<button class="go" data-a="go">${o.kind === 'fight' ? 'Fight' : 'Go there'}</button>` : `<p class="small">${run.at && y <= run.at[0] ? 'Already behind you.' : 'You can\'t reach this one from here yet.'}</p>`);
  };
  show(); const b = $r('.node.can', s), m = $r('.mapbox', s); m.scrollTop = Math.max(0, b.offsetTop - GAP * .8);
  s.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k) { sel = b.dataset.k; H.tone('triangle', 420, 640, .07, .12); show(); } if (b.dataset.a === 'back') title(); if (b.dataset.a === 'go') { const g = Run.gates(run).find(o => o.at.join() === sel); g.kind === 'fight' ? go(g) : stop(g); } };
}
/* ---- Stops on the way ---- */
function stop(g) {
  const b = run.build;
  if (g.kind !== 'dealer') {
    const was = b.hull; Run.visit(run, g); keep(); inShop(b); shop.setHim(null); H.tone('noise', 2600, 200, .5, .4); shop.shake = .15; let n = 0; const t = setInterval(() => { if (!shop || n++ > 7) return clearInterval(t); shop.sparks(new T.Vector3((Math.random() - .5) * 1.6, 1.5 + Math.random() * 2.6, .7), 9); H.tone('noise', 3400, 900, .08, .12); }, 170);
    screen(`<h1>${Run.STOPS[g.kind][0]}</h1><p>${g.kind === 'repair' ? `Your hull went from ${Math.round(was * 100)}% to ${Math.round(b.hull * 100)}%.` : 'Every part you wear is as good as new.'}</p>${hullBar(b)}${partList(b)}<button class="go">Continue</button>`).onclick = e => { if (e.target.closest('button')) route(); }; return;
  }
  inShop(b); let sel = -1; const row = (p, i) => { const a = Run.about(p), old = b.parts[p.slot], g2 = Run.gains(b, p), bad = Run.ruins(b, p); return `<button class="part" data-i="${i}"><b>${esc(a.name)}</b><em>${state(p.cond)[1]}</em><span>${esc(a.text)}.${g2.length ? ` <i>Combo: ${g2.map(c => Run.COMBO[c][0]).join(', ')}.</i>` : ''}${bad.length ? ` You lose ${bad.map(c => Run.COMBO[c][0]).join(', ')}.` : ''}</span>${old ? `<small>You give ${esc(Run.about({ slot: p.slot, from: old.from }).name)}</small>` : ''}</button>`; };
  const s = screen(`<h1>Scrap dealer</h1><p>Take one part and pay with 10% of your hull.</p><div class="parts">${g.offers.map(row).join('')}</div>${hullBar(b)}<button class="go" data-a="buy" disabled>Pick a part</button><button class="alt" data-a="no">Leave without buying</button>`), buy = $r('[data-a=buy]', s);
  s.onclick = e => { const o = e.target.closest('button'); if (!o) return; if (o.dataset.i) { sel = +o.dataset.i; for (const x of s.querySelectorAll('.part')) x.setAttribute('aria-pressed', x === o); buy.disabled = false; buy.textContent = 'Bolt it on'; const c = copy(b), p = g.offers[sel]; c.parts[p.slot] = { from: p.from, cond: p.cond }; shop.setMe(c); shop.turn = p.slot === 'back' ? 2.6 : 0; H.tone('noise', 2600, 300, .16, .3); return; } if (o.dataset.a === 'no') { Run.visit(run, g, -1); keep(); route(); } if (o.dataset.a === 'buy') { Run.visit(run, g, sel); keep(); shop.sparks(new T.Vector3(0, 2.8, .8), 40); H.tone('noise', 3400, 160, .3, .5); route(); } };
}
/* ---- Garage: your best builds ---- */
function park(b, n, won) { const G = S.garage || (S.garage = []); G.push({ build: copy(b), n, won, date: day() }); G.sort((a, b) => b.won - a.won || b.n - a.n || (a.date < b.date ? 1 : -1)); G.length = Math.min(G.length, 10); }
function garage() {
  const G = S.garage || []; let sel = 0; if (!G.length) return title(); inShop(G[0].build);
  const s = screen(`<h1>Garage</h1><p>Your ten best builds. Put one up as the last rival of your next run.</p><div class="grid">${G.map((o, i) => `<button data-i="${i}">${pic(o.build.frame)}<span>${o.won ? 'Won' : o.n + ' of 7'}</span></button>`).join('')}</div><div class="info"></div><button class="alt" data-a="back">Back</button>`);
  const show = () => { const o = G[sel], boss = S.wreck && JSON.stringify(S.wreck.parts) === JSON.stringify(o.build.parts); for (const b of s.querySelectorAll('.grid button')) b.setAttribute('aria-pressed', +b.dataset.i === sel); $r('.info', s).innerHTML = `<h2>${esc(nm(o.build.frame))}</h2><p>${o.won ? 'Won all seven fights' : `Won ${o.n} of 7 fights`}, ${o.date}.</p>${partList(o.build)}${comboList(o.build)}<button class="go" data-a="boss" ${boss ? 'disabled' : ''}>${boss ? 'Waiting in fight 7 of your next run' : 'Make it my next last rival'}</button>`; };
  show(); s.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.i) { sel = +b.dataset.i; shop.setMe(G[sel].build); show(); } if (b.dataset.a === 'back') title(); if (b.dataset.a === 'boss') { S.wreck = copy(G[sel].build); S.wreck.hull = 1; H.save(); show(); } };
}
const views = new Map(); let twin = null, sky = null, queue = null, clock = 0;
function go(gate) {
  el.innerHTML = ''; el.hidden = true; const foeName = gate.last ? nameOf(gate) : nm(gate.id); aimAt = queue = null; drawn.length = 0; views.clear(); twin = null; sky = null; lying.clear();
  H.fight({ you: run.build.frame, foe: gate.id, arena: gate.arena, level: 'normal', quitLabel: 'Leave this fight', prep: g => { Run.prep(g, run, gate, level); g.b.called = g.b.c.name = foeName; },
    dress(va, vb, g) {
      const all = [[va, g.a], [vb, g.b]]; if (g.run.pal) { const f = g.run.pal; twin = H.build(f); f.ox = f.x; f.oz = f.z; all.push([twin, f]); } for (const [v, f] of all) { views.set(f, v); Graft.dress(v, f.build); v.after = f => Graft.follow(v, f); } if (twin) H.pose(twin, g.run.pal, g.a, 1, 1); cur = g; shown = vb; bar(g); mineBar(g);
    },
    view: f => views.get(f), event, aim, frame, onQuit: () => { end(); route(); }, onEnd: r => { const g = r.g; end(); if (r.won) after(g, gate); else lost(g, gate); } });
  const c = Run.combosOf(run.build), st = Styles.STYLE[Styles.of(gate.id)]; H.say(gate.twist ? Run.TWIST[gate.twist][0] : `Fight ${run.n + 1} of 7`, gate.twist ? Run.TWIST[gate.twist][1] : `${st[0]}. ${st[1]}`, 2.8);
}
const toss = o => { o.parent && o.parent.remove(o); o.traverse(x => { if (x.geometry) x.geometry.dispose(); if (x.material) [].concat(x.material).forEach(m => m.dispose()); }); };
const end = () => { for (const [f, v] of views) if (cur && f !== cur.a && v !== shown) toss(v.g); views.clear(); bars.hidden = mine.hidden = true; for (const o of drawn) toss(o); drawn.length = 0; for (const m of pools.values()) toss(m); pools.clear(); };
const keepSeen = o => { H.scene.add(o); drawn.push(o); return o; };
function after(g, gate) {
  const beat = g.b.key, worn = Run.wear(g.b); worn.hull = .1; Run.won(run, g, gate); if (run.daily && S.daily) S.daily.best = Math.max(S.daily.best, run.n + 1); (S.beaten = S.beaten || {})[beat] = 1; S.best = Math.max(S.best || 0, run.n + 1);
  if (run.n === 6) return champion();
  // remember the choice, so closing the page now doesn't lose it
  run.worn = worn; keep(); loot();
}
function loot() {
  const him = run.worn; inShop(run.build, him); let sel = run.loot.findIndex(p => p.cond > 0);
  const foe = nm(him.frame), m0 = Run.massOf(run.build), kg = p => { const b = JSON.parse(JSON.stringify(run.build)); b.parts[p.slot] = p; const d = Math.round((Run.massOf(b) / m0 - 1) * 100); return d === 0 ? 'Same weight' : d > 0 ? `${d}% heavier, so slower` : `${-d}% lighter, so faster`; };
  const note = p => { const g = Run.gains(run.build, p), b = Run.ruins(run.build, p); return (g.length ? ` <i>Combo: ${g.map(c => Run.COMBO[c].join('. ')).join('. ')}.</i>` : '') + (b.length ? ` You lose ${b.map(c => Run.COMBO[c][0]).join(', ')}.` : ''); };
  const row = (p, i) => { const a = Run.about(p), s = state(p.cond), old = run.build.parts[p.slot]; return `<button class="part ${s[0]}" data-i="${i}" ${p.cond ? '' : 'disabled'}><b>${esc(a.name)}</b><em>${s[1]}</em><span>${esc(a.text)}. ${p.cond ? kg(p) + '.' : ''}${p.cond ? note(p) : ''}</span>${p.cond && old ? `<small>Replaces ${esc(old.from === run.build.frame ? 'your own ' + WHERE[p.slot] + (p.slot === 'chest' || p.slot === 'back' ? ' part' : '') : Run.about({ slot: p.slot, from: old.from }).name)}</small>` : ''}</button>`; };
  const s = screen(`<h1>You beat ${esc(foe)}</h1><p>Take one part. ${esc(foe)} gives it to you in the state you left it.</p><div class="parts">${run.loot.map(row).join('')}<button class="part" data-i="-1"><b>Just the armour plates</b><span>Weld them on and get ${Math.round(Run.PLATES * 100)}% of your hull back.</span></button></div>${hullBar(run.build)}<button class="go hold" data-a="tear"><i></i><span></span></button>`);
  const b = $r('.hold', s), mark = () => { for (const o of s.querySelectorAll('.part')) o.setAttribute('aria-pressed', +o.dataset.i === sel); shop.glow(sel >= 0 ? run.loot[sel].slot : null); $r('span', b).textContent = sel >= 0 ? 'Hold to tear it off' : 'Hold to strip the plates'; }; mark();
  s.onclick = e => { const o = e.target.closest('.part'); if (o && !busy) { sel = +o.dataset.i; mark(); } }; let busy = false, held = 0, last = 0, on = false;
  const tick = now => { if (!b.isConnected || busy) return; const dt = Math.min(.05, (now - last) / 1000); last = now; held = Math.max(0, held + (on ? dt / .9 : -dt * 2)); b.firstElementChild.style.width = Math.min(1, held) * 100 + '%'; shop.strain = held; if (on && Math.random() < .3 && shop.him) { const w = sel >= 0 && shop.where(shop.him, run.loot[sel].slot); if (w) shop.sparks(w.getCenter(new T.Vector3()), 2); if (Math.random() < .25) H.tone('sawtooth', 70 + held * 60, 50, .12, .12); } if (held >= 1) return snap(); if (on || held > 0) requestAnimationFrame(tick); };
  const press = () => { if (on || busy) return; on = true; last = performance.now(); requestAnimationFrame(tick); }, free = () => { on = false; };
  b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); press(); }); for (const k of ['pointerup', 'pointercancel']) b.addEventListener(k, free); b.addEventListener('keydown', e => { if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); if (!e.repeat) press(); } }); b.addEventListener('keyup', free); b.addEventListener('blur', free); b.addEventListener('contextmenu', e => e.preventDefault());
  function snap() {
    busy = true; shop.strain = 0; const p = run.loot[sel]; shop.glow(null); for (const o of s.querySelectorAll('button')) o.disabled = true; $r('span', b).textContent = 'Bolting it on';
    const finish = () => { Run.take(run, sel); run.worn = null; keep(); shop.setMe(run.build); shop.turn = p && p.slot === 'back' ? 2.6 : 0; setTimeout(() => { if (b.isConnected) route(); }, 1500); };
    if (!p) { shop.shake = .3; H.tone('noise', 2400, 200, .5, .5); shop.sparks(new T.Vector3(0, 2.6, 1), 40); return finish(); }
    if (run.build.parts[p.slot] && p.slot !== 'legs') { const o = Graft.detach(shop.me, p.slot); if (o) { const c = new T.Box3().setFromObject(o), pts = []; for (const x of [c.min.x, c.max.x]) for (const y of [c.min.y, c.max.y]) for (const z of [c.min.z, c.max.z]) pts.push(new T.Vector3(x, y, z).sub(o.position)); shop.wreck.add(o, pts, new T.Vector3(p.slot === 'armL' ? 1.6 : -1.6, 1, p.slot === 'back' ? -1.4 : 2), 1.6, true); H.tone('noise', 1600, 80, .5, .4); } }
    shop.tear(p.slot, finish);
  }
}
const mins = t => t < 60 ? `${Math.round(t)} seconds` : `${Math.floor(t / 60)} min ${Math.round(t % 60)} s`;
function champion() { const b = run.build, n = run.log.length, t = run.time; S.wins = (S.wins || 0) + 1; S.wreck = copy(b); S.wreck.hull = 1; park(b, 7, true); run = null; keep(); inShop(b);
  screen(`<h1>You won the run</h1><p>Seven rivals beaten in ${mins(t)} of fighting, wearing ${n} stolen ${n === 1 ? 'part' : 'parts'}.</p>${hullBar(b)}${partList(b)}<p>This mech is now the last rival of your next run.</p><button class="go">Start screen</button>`).onclick = e => { if (e.target.closest('button')) title(); }; }
function lost(g, gate) { const b = run.build, n = run.n, stolen = Run.SLOTS.some(k => b.parts[k] && b.parts[k].from !== b.frame); if (stolen && !run.daily) { S.wreck = copy(b); S.wreck.hull = 1; } if (n >= 3) park(b, n, false); const daily = run.daily; const left = Math.max(1, Math.ceil(g.b.hull / g.b.c.hull * 100)), wr = Run.wear(g.a), hot = g.a.stat.overheats, foe = g.b.c.name; wr.hull = 0; run = null; keep(); inShop(wr);
  screen(`<h1>The run is over</h1><p>${esc(foe)} had ${left}% of its hull left. ${hot > 1 ? `You overheated ${hot} times in that fight. Dodge late or land a close hit to cool down.` : n < 2 ? 'Early fights are the time to save your hull, so take it slowly.' : 'If you go in damaged, taking the plates can be worth more than a new part.'}</p><p>You won ${n} of 7 fights.${stolen && !daily ? ` Your ${esc(nm(b.frame))} will be back as the last rival, with these parts on.` : ''}</p>${partList(b)}<button class="go">Start screen</button>`).onclick = e => { if (e.target.closest('button')) title(); }; }

/* ---- During a fight ---- */
const div = c => { const d = document.createElement('div'); d.className = c; d.hidden = true; return d; }, bars = div('bars'), mine = div('bars mine9');
/* Your stolen parts. Hold one, or its number key, to overload it */
let mineChips = [], pal = null; const HOLD = .45;
function mineBar(g) {
  mine.hidden = false; mine.innerHTML = ''; mineChips = []; let n = 0;
  for (const k of Run.SLOTS) { if (!Run.spare(g.a, k)) continue; n++; const a = Run.about({ slot: k, from: g.a.parts[k].from }), c = { k, n, held: 0, on: false }, b = c.b = document.createElement('button'); b.innerHTML = `<u></u><span><kbd>${n}</kbd> ${esc(a.name)}</span><i></i>`; b.setAttribute('aria-label', `Hold to overload ${a.name}`);
    b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); c.on = true; }); for (const x of ['pointerup', 'pointercancel']) b.addEventListener(x, () => { c.on = false; }); b.addEventListener('contextmenu', e => e.preventDefault()); mine.append(b); mineChips.push(c); }
  if (n && !S.told) { S.told = 1; H.save(); setTimeout(() => !mine.hidden && H.say('Overload', 'Hold a stolen part to burn it out in one huge hit', 3), 5200); }
}
const keyed = on => e => { if (mine.hidden) return; const c = mineChips.find(c => e.code === 'Digit' + c.n); if (c) c.on = on; }; const drawn = [], pools = new Map(); let chips = [], cur = null, shown = null;
const hpOf = (f, k) => { const p = f.parts[k]; return p ? Math.max(0, k === 'armR' || k === 'armL' ? f[k] : p.hp) / p.max : 0; };
const wants = f => Run.SLOTS.filter(k => f.build.parts[k] && (k !== 'legs' || Run.sigOf(f.build.parts.legs.from)[0] === 'legs'));
function bar(g) { bars.hidden = false; bars.innerHTML = ''; chips = []; pal = null; if (g.run.pal) { pal = document.createElement('div'); pal.className = 'pal'; pal.innerHTML = `<span>${esc(g.run.pal.c.name)}</span><i></i>`; bars.append(pal); } const f = g.b; for (const k of wants(f)) { const b = document.createElement('button'), p = f.build.parts[k], a = Run.about({ slot: k, from: p.from }), short = k === 'armR' ? f.c.gun.name : k === 'armL' ? f.c.lance.name : a.name; b.innerHTML = `<span>${esc(k === 'armR' || k === 'armL' ? WHERE[k][0].toUpperCase() + WHERE[k].slice(1) : short)}</span><i></i>`; b.title = a.text; b.setAttribute('aria-label', a.name); b.onclick = () => { aimAt = aimAt === k ? null : k; b.blur(); }; bars.append(b); const d = document.createElement('div'); d.className = 'dot'; bars.append(d); chips.push({ k, b, d, was: '' }); } }
const _p = new T.Vector3(), _b = new T.Box3();
// parts shot off you: the real piece, thrown, sliding and lying there
const lying = new Map();
function litter(D, dt) {
  for (const [p, G] of lying) if (!D.includes(p)) { toss(G); lying.delete(p); }
  for (const p of D) { const G = p.mesh; if (!G) continue; if (!lying.has(p)) { lying.set(p, G); keepSeen(G); const b = new T.Box3().setFromObject(G); G.half = Math.max(.15, (b.max.x - b.min.x) / 2); G.ring = new T.Mesh(new T.RingGeometry(.8, .95, 32).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0xffd23f, transparent: true, depthWrite: false })); G.ring.material.opacity = 0; keepSeen(G.ring); }
    const k = Math.min(1, p.age * 2.2); G.position.set(p.x, p.y + G.half, p.z); G.rotation.z = k * 1.5; G.rotation.y += Math.hypot(p.vx, p.vz) * dt * .5; G.ring.position.set(p.x, .08, p.z); G.ring.scale.setScalar(G.half + .6); G.ring.material.opacity = p.age < .8 ? 0 : p.t < 3 ? (Math.sin(clock * 14) > 0 ? .9 : .2) : .8; }
  for (const o of drawn) if (o.material && o.geometry && o.geometry.type === 'RingGeometry' && !D.some(p => p.mesh && p.mesh.ring === o)) o.visible = !!o.lava;
}
// lava creeping over the floor, and wind with rain in it
function weather(g, dt) {
  const R = g.run, W = R.sky; if (!W) return;
  if (R.twist === 'lava') {
    if (!sky) { sky = keepSeen(new T.Mesh(new T.RingGeometry(1, 2, 72, 1).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0xff7a1a, side: T.DoubleSide }))); sky.lava = true; sky.edge = keepSeen(new T.Mesh(new T.RingGeometry(1, 2, 72, 1).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0xffd23f, side: T.DoubleSide }))); sky.edge.lava = true; }
    const lay = (m, a, b, y) => { const P = m.geometry.attributes.position, n = 73; for (let i = 0; i < n; i++) { const t = i / 72 * 6.2832, w = 1 + .02 * Math.sin(t * 9 + clock) + .012 * Math.sin(t * 17 - clock * 1.6), x = Math.cos(t), z = Math.sin(t); P.setXYZ(i, x * a * w, y, z * a * w); P.setXYZ(i + n, x * b, y, z * b); } P.needsUpdate = true; m.geometry.computeBoundingSphere(); };
    sky.visible = sky.edge.visible = W.r < 16.4; if (sky.visible) { lay(sky, W.r, 17, .07); lay(sky.edge, W.r - .12, W.r + .25, .09); if (Math.random() < .5) { const a = Math.random() * 6.28, d = W.r + Math.random() * (16.5 - W.r); H.puff(Math.sin(a) * d, .2, Math.cos(a) * d, 1, 0xffc04a, 2, .3, .6, 2.5); } }
  }
  if (R.twist === 'storm') {
    const N = 420; if (!sky) { const q = new T.BufferGeometry(); q.setAttribute('position', new T.BufferAttribute(new Float32Array(N * 6), 3)); sky = keepSeen(new T.LineSegments(q, new T.LineBasicMaterial({ color: 0xcfe6ee, transparent: true, opacity: .85 }))); sky.frustumCulled = false; sky.d = Array.from({ length: N }, () => [Math.random() * 56 - 28, Math.random() * 18, Math.random() * 44 - 22]); sky.wx = sky.wz = 0; }
    const k = W.on > 0 ? 16 : 3; sky.wx += (Math.sin(W.a) * k - sky.wx) * dt * 3; sky.wz += (Math.cos(W.a) * k - sky.wz) * dt * 3; const P = sky.geometry.attributes.position; sky.d.forEach((p, i) => { p[0] += sky.wx * dt; p[1] -= 24 * dt; p[2] += sky.wz * dt; if (p[1] < 0) { p[0] = Math.random() * 56 - 28; p[1] = 18; p[2] = Math.random() * 44 - 22; } P.setXYZ(i * 2, p[0], p[1], p[2]); P.setXYZ(i * 2 + 1, p[0] - sky.wx * .035, p[1] + .85, p[2] - sky.wz * .035); }); P.needsUpdate = true;
  }
}
function frame(g, dt) {
  const f = g.b, vb = views.get(f), R = g.run; clock += dt;
  if (R.pal && twin) { const p = R.pal; H.pose(twin, p, g.a, dt, 1); if (pal) pal.lastElementChild.style.setProperty('--c', p.hull / p.c.hull * 100 + '%'); }
  for (const [o, v] of views) if (o.gone) { v.fall = Math.min(1.45, (v.fall || 0) + dt * (.3 + (v.fall || 0) * 3)); v.g.rotation.x = -v.fall; if (Math.random() < .12) H.puff(o.x, 1, o.z, 1, 0xffffff, 2, .4, .8, 3); }
  for (const c of mineChips) { const ok = Run.spare(g.a, c.k); if (!ok) { c.b.className = 'gone'; c.b.disabled = true; c.b.lastElementChild.style.width = 0; c.b.firstElementChild.style.width = 0; continue; } c.b.disabled = false; const h = hpOf(g.a, c.k); c.b.className = state(h)[0]; c.b.lastElementChild.style.width = h * 100 + '%'; c.held = c.on ? c.held + dt : 0; c.b.firstElementChild.style.width = Math.min(1, c.held / HOLD) * 100 + '%'; if (c.held >= HOLD) { queue = c.k; c.on = false; c.held = 0; } }
  for (const o of [g.a, g.b]) if (o.load && Math.random() < .7) { const a = Math.random() * 6.28, q = 2.4 * o.c.scale; H.puff(o.x + Math.sin(a) * q, 1 + Math.random() * 2 * o.c.scale, o.z + Math.cos(a) * q, 1, 0xffd23f, 2, .28, .25, 2); }
  litter(R.drops, dt); if (R.twist) weather(g, dt);
  for (const c of chips) { const h = hpOf(f, c.k), s = state(h)[0], on = aimAt === c.k; if (s + on !== c.was) { c.was = s + on; c.b.className = s + (on ? ' on' : ''); c.d.className = 'dot ' + s; } c.b.lastElementChild.style.width = h * 100 + '%'; const r = vb && vb.recs && vb.recs[c.k]; if (r && h > 0 && r.roots[0]) { r.roots[0].getWorldPosition(_p); if (c.k !== 'legs' && c.k.startsWith('arm')) _p.y -= .5 * f.c.scale; _p.project(H.cam); c.d.style.transform = `translate(${(_p.x + 1) / 2 * innerWidth}px,${(1 - _p.y) / 2 * innerHeight}px)`; c.d.hidden = false; } else c.d.hidden = true; }
  // concrete, fire and wires on the floor
  const live = new Set(g.run.pools); for (const [p, m] of pools) if (!live.has(p)) { toss(m); pools.delete(p); }
  for (const p of g.run.pools) { if (p.kind === 'steam') { if (Math.random() < .8) { const a = Math.random() * 6.28, d = Math.random() * p.r; H.puff(p.x + Math.sin(a) * d, .4 + Math.random() * 2, p.z + Math.cos(a) * d, 1, 0xf2f6f6, .8, 1.5, .9, 1.4); } continue; } let m = pools.get(p); if (!m) { m = p.kind === 'wire' ? new T.Mesh(new T.BoxGeometry(.09, .09, 1), new T.MeshBasicMaterial({ color: 0xff5a2a })) : new T.Mesh(new T.CircleGeometry(1, 18).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: p.kind === 'glue' ? 0x8f9a94 : 0xff5a1f, transparent: true, opacity: .8, depthWrite: false })); H.scene.add(m); pools.set(p, m); } if (p.kind === 'wire') { const L = Math.hypot(p.x2 - p.x, p.z2 - p.z); m.position.set((p.x + p.x2) / 2, .5, (p.z + p.z2) / 2); m.rotation.y = Math.atan2(p.x2 - p.x, p.z2 - p.z); m.scale.z = Math.max(.01, L); } else { m.position.set(p.x, .07, p.z); m.scale.setScalar(p.r * Math.min(1, p.t * 2)); m.material.opacity = Math.min(.8, p.t); if (p.kind === 'fire' && Math.random() < .4) H.puff(p.x + (Math.random() - .5) * p.r, .2, p.z + (Math.random() - .5) * p.r, 1, 0xffa040, 1.2, .3, .5, 3); } }
}
function aim(g, i, touch) {
  if (queue) { Run.overload(g, g.a, queue); queue = null; } if (!touch) return; const R = g.run, near = R.pal && Sim.dist(g.a, R.pal) < Sim.dist(g.a, g.b) ? R.pal : g.b; // on a phone you aim at the closest one
  const f = near, k = f === g.b && f[aimAt] > 0 ? aimAt === 'armL' ? 1 : aimAt === 'armR' ? -1 : 0 : 0; if (f === g.b && !k) return; const l = Sim.dist(g.a, f) / g.a.c.gun.speed * .8; i.aim = Sim.to(g.a, { x: f.x + f.vx * l + Math.cos(f.face) * f.r * .75 * k, z: f.z + f.vz * l - Math.sin(f.face) * f.r * .75 * k });
}
const pickUp = (g, v, slot) => { const p = g.run.drops.find(p => p.slot === slot && !p.mesh); if (p) p.mesh = Graft.detach(v, slot); return p && p.mesh; };
function event(e, v) {
  const f = e.f, g = views.size && cur, me = f === g.a, y = f ? 2 * f.c.scale : 1;
  if (e.t === 'partoff') { if (!(e.drop && pickUp(g, v, e.slot))) Graft.fling(v, e.slot, H.wreck, f); const s = Run.sigOf(e.id); if (!v.spent) H.say(me ? `You lost ${s[1].toLowerCase()}` : `${s[1]} wrecked`, me ? e.drop ? 'Walk over it to hang it back on' : e.slot === 'legs' ? 'You limp now' : 'Its power is gone' : e.slot === 'legs' ? 'It limps now' : 'You can\'t take it now, but its power is gone', 1.6); H.puff(f.x, y, f.z, 18, 0xff8a3c, 9, .35, .6); H.tone('noise', 2400, 90, .5, .6); }
  if (e.t === 'armoff' && me && !e.spent) pickUp(g, v, e.arm);
  if (e.t === 'charge') { H.tone('sawtooth', 60, 620, .7, .3); H.tone('sine', 200, 1400, .7, .2); H.tag(f, me ? 'Overloading' : 'It is overloading a part'); }
  if (e.t === 'overload') { v.spent = true; setTimeout(() => { v.spent = false; }, 900); H.say(me ? 'Overload' : `${f.c.name} overloads`, `${Run.about({ slot: e.slot, from: e.id }).name} is burnt out`, 1.5); H.tone('noise', 1800, 40, 1, .8); H.tone('sine', 90, 28, .7, .8); H.puff(f.x, y, f.z, 40, 0xffd23f, 16, .5, .7); if (e.slot === 'legs' || e.slot === 'back') for (let k = 0; k < 40; k++) { const a = k / 40 * 6.283, d = e.slot === 'legs' ? 5 : 3.5; H.puff(f.x + Math.sin(a) * d, .3, f.z + Math.cos(a) * d, 1, 0xffe2c4, 5, .5, .5); } }
  if (e.t === 'mounted') { Graft.put(v, e.slot, e.id, .4); const n = Run.about({ slot: e.slot, from: e.id }).name; H.say(me ? `${n} is back on` : `${f.c.name} picked up ${n}`, me ? 'It is badly damaged' : 'Beat it to get it back', 1.8); H.tone('noise', 3400, 160, .3, .5); H.puff(f.x, y, f.z, 14, 0xffd23f, 7, .25, .4); if (!me) bar(g); }
  if (e.t === 'crouch') { H.tone('sawtooth', 90, 210, .35, .16); H.puff(f.x, .3, f.z, 6, 0xffe2c4, 4, .35, .35); } if (e.t === 'missed') H.tag(f, 'Missed, wide open'); if (e.t === 'steam') { H.puff(f.x, 1.4, f.z, 26, 0xf2f6f6, 6, 1.1, 1, 2); H.tone('noise', 5200, 1800, .6, .3); }
  if (e.t === 'fell') { H.puff(f.x, y, f.z, 30, 0xff8a3c, 14, .45, .8); H.tone('noise', 1800, 40, 1.2, .8); const left = g.b === f ? g.run.pal || g.b : g.b; H.say(`${f.c.name} is down`, 'One left. Its parts are the ones you can take', 1.8); if (views.get(g.b) !== shown) { shown = views.get(g.b); H.foeView(shown); document.querySelector('#pb .name').textContent = g.b.c.name; bar(g); } if (pal) pal.hidden = true; }
  if (e.t === 'rise') { H.say('The lava is rising', 'Get to the middle', 1.8); H.tone('sine', 60, 38, 2, .6); } if (e.t === 'squall') { H.tag(g.a, 'Gust coming'); H.tone('noise', 300, 1500, 2.4, .4); }
  if (e.t === 'ping') { H.puff(e.x, y, e.z, 4, 0xfff0c0, 7, .16, .2); H.tone('triangle', 1900, 900, .08, .12); }
  if (e.t === 'block') { H.tag(f, e.left ? `Blocked, ${e.left} left` : 'Blocked, none left'); H.tone('noise', 1200, 200, .2, .35); }
  if (e.t === 'sharp') H.tag(f, 'Double damage'); if (e.t === 'bell') { H.tag(f, 'The bell rings'); H.tone('sine', 220, 214, 1.6, .5); H.tone('sine', 553, 540, 1.1, .2); }
  if (e.t === 'held') H.tag(f, 'Held'); if (e.t === 'blast') { H.puff(e.x, 2, e.z, 40, 0xff7a2f, 18, .6, .8); H.tone('noise', 1400, 40, 1.1, .8); }
  if (e.t === 'gust') { for (let k = 0; k < 14; k++) H.puff(f.x + Math.sin(e.a + (k - 7) * .06) * (f.r + k * .25), y * .6, f.z + Math.cos(e.a + (k - 7) * .06) * (f.r + k * .25), 1, 0xffffff, 3, .3, .4); H.tone('noise', 600, 2200, .4, .35); }
  if (e.t === 'tail') { H.puff(f.x - Math.sin(f.face) * f.r * 1.6, 1, f.z - Math.cos(f.face) * f.r * 1.6, 12, 0xe8c9a0, 7, .3, .35); H.tone('noise', 800, 120, .25, .4); }
  if (e.t === 'spray') { H.puff(f.x, .8, f.z, 16, 0xbfeaf0, 7, .24, .45); } if (e.t === 'snap') { H.tag(f, 'Caught in the wire'); H.puff(e.x, .6, e.z, 8, 0xff5a2a, 6, .2, .3); }
}

function close() { for (const f of off) f(); off = []; end(); if (shop) shop.free(); shop = null; if (box) box.remove(); box = el = null; }
(window.Modes = window.Modes || {}).scrapper = { name: 'Scrapper run', note: 'Seven fights. Steal a part after each win.', open(host) {
  H = window.runHost = host; S = H.store.scrapper || (H.store.scrapper = {}); off = [];
  if (H.root) box = H.root('scrapper'); else { box = document.createElement('div'); box.id = 'mode-scrapper'; document.body.append(box); } el = document.createElement('div'); el.className = 'ui'; box.append(el, bars, mine);
  let x0 = null; listen(H.canvas, 'pointerdown', e => { if (shop && !el.hidden) { x0 = e.clientX; shop.grab = true; } }); listen(window, 'pointermove', e => { if (x0 !== null && shop) { shop.turn += (e.clientX - x0) * .011; shop.spin = (e.clientX - x0) * .25; x0 = e.clientX; } }); listen(window, 'pointerup', () => { x0 = null; if (shop) shop.grab = false; });
  listen(window, 'keydown', keyed(true)); listen(window, 'keyup', keyed(false)); listen(window, 'blur', () => { for (const c of mineChips) c.on = false; });
  run = S.run || null; if (run) Run.mapped(run, Math.random, places()); if (run && run.loot) { level = run.daily ? 'normal' : S.level || 'normal'; return loot(); } title(); } };
}

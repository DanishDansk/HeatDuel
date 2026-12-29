/* Scrapper run: the rules of the run. No drawing. Works in the browser and in Node, on top of sim.js.
   A build is { frame, hull, parts: { armR, armL, chest, back, legs } }. A part is { from, cond } or null: whose it was and how much of it is left, 0 to 1. */
(function (root) {
  'use strict';
  const Sim = root.Sim || require('./sim.js'), { ROSTER, derive, sizeOf, dir, to, dist } = Sim, X = Sim.inner;
  const SLOTS = ['armR', 'armL', 'chest', 'back', 'legs'], clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---- The part only this mech has: [slot, name, what it does] ---- */
  const SIG = {
    vise: ['chest', 'Beetle jaws', 'Your close hit grabs and holds for 1 second'], cinder: ['chest', 'Wolf snout', 'You leap from much further away'],
    tongs: ['chest', 'Scorpion fangs', 'Whoever you hit keeps heating up for 3 seconds'], quench: ['chest', 'Shark jaw', 'A clean bite cools you twice as much'],
    ingot: ['chest', 'Horns and frill', 'Shots from the front bounce off while you charge'], coil: ['chest', 'Cobra head', 'Strikes twice, very fast'],
    maul: ['chest', 'Gorilla chest', 'A pound that reaches further, all around you'], piston: ['chest', 'Cowcatcher', 'A charge that barely slows you when it misses'],
    clinker: ['chest', 'T-rex jaw', 'The hardest bite there is, with a long wind-up'], anvil: ['chest', 'Mammoth tusks', 'Throws the rival twice as far'],
    auger: ['chest', 'Drill head', 'Rips the armour off wherever it lands'], smelter: ['chest', 'Dragon head', 'A long burst of fire that adds a lot of heat'],
    caisson: ['chest', 'Mosasaur jaw', 'Drags the rival towards you first'], pendulum: ['chest', 'Clock face', 'Every third hit rings the bell and stuns'],
    crucible: ['chest', 'Furnace door', 'The hotter you are, the harder it hits'],
    awl: ['back', 'Hornet wings', 'You move 15% faster'], grout: ['back', 'Mixer drum', 'Leaves wet concrete where you dodge'],
    temper: ['back', 'Back cannon', 'Fires a heavy shell by itself every 6 seconds'], billet: ['back', 'Spiked shell', 'Whoever slams you gets hurt'],
    updraft: ['back', 'Rotor', 'Knocks down homing shots and jets near you'], brazier: ['back', 'Eagle wings', 'Leaves fire on the floor where you dodge'],
    thresher: ['back', 'Shoulder spout', 'Sprays grain at anyone close and slows them'], contrail: ['back', 'Wing missiles', 'Fires a homing missile every 5 seconds'],
    mattock: ['back', 'Counterweight', 'You are four times harder to push'], trammel: ['back', 'Sail', 'You cool down much faster'],
    ballast: ['back', 'Tortoise shell', 'Double armour on your back'], bellows: ['back', 'Wing fans', 'Blows close rivals away every 4 seconds'],
    girder: ['back', 'Back plates', 'Take the first three heavy hits of a fight'], derrick: ['back', 'Long tail', 'Swings at anyone behind you'],
    gantry: ['back', 'Fuel tank', 'Getting hit heats you a third less, but it blows up if it breaks'], grapnel: ['back', 'Tentacles', 'Grab a close rival and slow it'],
    keel: ['back', 'Jet fighters', 'Two jets take off by themselves, circle and shoot'],
    burnish: ['legs', 'Racing legs', 'Your dodge curves the way you steer'], chisel: ['legs', 'Raptor legs', 'Your first hit after a dodge does double damage'],
    rivet: ['legs', 'Motorbike legs', 'Dodge through a rival to hit it'], flint: ['legs', 'Sprinter legs', 'The longest dodge'],
    shear: ['legs', 'Mantis legs', 'Short dodges, one right after the other'], rasp: ['legs', 'Gliding legs', 'Shots miss you for longer when you dodge'],
    spindle: ['legs', 'Spider legs', 'Your dodge leaves a hot wire behind'], hydrant: ['legs', 'Fire engine legs', 'A dodge sprays water and cools you']
  };
  const sigOf = id => SIG[id] || ['chest', 'Chest plate', 'Its own close hit'];

  /* ---- Mass. A mech weighs as its size cubed, with a 9 m mech as 1. A part keeps its real size, within what your joints can hold ---- */
  const SHARE = { armR: .09, armL: .09, chest: .08, back: .1, legs: .22 }; // how much of a whole mech each part is
  const LEAST = .6, MOST = 1.6;
  const grow = (frame, from) => clamp(sizeOf(ROSTER[from].height) / sizeOf(ROSTER[frame].height), LEAST, MOST);
  const partMass = (frame, slot, from) => { const s = sizeOf(ROSTER[frame].height), k = slot === 'legs' ? 1 : grow(frame, from); return SHARE[slot] * Math.pow(s * k, 3); };
  function massOf(b) {
    const s3 = Math.pow(sizeOf(ROSTER[b.frame].height), 3); let m = s3; const own = sigOf(b.frame)[0];
    for (const k of SLOTS) { const p = b.parts[k], base = k === 'armR' || k === 'armL' || k === 'legs' || k === own; if (base) m -= SHARE[k] * s3; if (p) m += partMass(b.frame, k, p.from); }
    return Math.max(.3 * s3, m);
  }

  /* ---- Builds ---- */
  function fresh(frame) { const p = { armR: { from: frame, cond: 1 }, armL: { from: frame, cond: 1 }, chest: null, back: null, legs: { from: frame, cond: 1 } }; p[sigOf(frame)[0]] = { from: frame, cond: 1 }; return { frame, hull: 1, parts: p }; }
  const alive = (f, slot, id) => { const p = f.parts[slot]; return p && p.hp > 0 && (!id || p.from === id); };
  const has = (f, id) => alive(f, sigOf(id)[0], id);

  /* ---- Combos: two parts from different places that do something together ---- */
  const TAG = { water: ['hydrant:armR', 'hydrant:legs', 'quench:chest'], fire: ['smelter:chest', 'crucible:chest', 'tongs:chest', 'brazier:back'], fly: ['awl:back', 'brazier:back', 'contrail:back', 'bellows:back', 'keel:back', 'updraft:back'],
    jaw: ['clinker:chest', 'cinder:chest', 'quench:chest', 'caisson:chest', 'coil:chest', 'smelter:chest', 'vise:chest'], ram: ['anvil:chest', 'ingot:chest', 'maul:chest', 'piston:chest', 'auger:chest'], load: ['mattock:back', 'ballast:back', 'girder:back', 'billet:back', 'gantry:back'],
    sprint: ['burnish:legs', 'rivet:legs', 'flint:legs', 'chisel:legs', 'shear:legs'], trap: ['spindle:legs', 'grout:back', 'thresher:back', 'grout:armR'], grab: ['vise:chest', 'caisson:chest', 'grapnel:back', 'pendulum:chest'], cool: ['trammel:back', 'hydrant:legs'] };
  const COMBO = {
    steam: ['Steam', 'Water on something hot: your dodge leaves a cloud that hides you'], bite: ['Flying bite', 'Wings carry your bite much further, and it hits 25% harder'],
    freight: ['Freight train', 'All that weight behind a ram: your slam throws rivals 60% further and hits 20% harder'], start: ['Running start', 'Slam right after a dodge and the speed adds 50% damage'],
    wildfire: ['Wildfire', 'Moving air feeds the flames: your fire heats rivals 60% more, and burns wider and longer'], prey: ['Caught prey', 'You do 30% more damage to a rival that is slowed'],
    pair: ['Matched pair', 'Both arms from one mech: they reload a fifth faster'], sink: ['Heat sink', 'Cooling for a hot weapon: your weapons heat you a third less']
  };
  // parts: { slot: id } of what still works
  function combos(frame, parts) {
    const on = [], keys = SLOTS.filter(k => parts[k]).map(k => [k, parts[k]]), burn = {}; for (const k of ['armR', 'armL']) if (parts[k]) { const w = derive(parts[k], false)[k === 'armR' ? 'gun' : 'lance']; burn[k] = w.burn > 0; }
    const tag = t => keys.filter(([k, id]) => TAG[t].includes(id + ':' + k) || t === 'fire' && burn[k]).map(x => x[0]);
    const two = (a, b) => { for (const x of tag(a)) for (const y of tag(b)) if (x !== y && (parts[x] !== frame || parts[y] !== frame)) return true; return false; };
    if (two('water', 'fire')) on.push('steam'); if (two('fly', 'jaw')) on.push('bite'); if (two('ram', 'load')) on.push('freight'); if (two('sprint', 'ram') || two('sprint', 'jaw')) on.push('start');
    if (two('fly', 'fire')) on.push('wildfire'); if (two('trap', 'grab')) on.push('prey'); if (parts.armR && parts.armR === parts.armL && parts.armR !== frame) on.push('pair'); if (two('cool', 'fire')) on.push('sink');
    return on;
  }
  const idsOf = b => { const o = {}; for (const k of SLOTS) if (b.parts[k]) o[k] = b.parts[k].from; return o; };
  const combosOf = b => combos(b.frame, idsOf(b));
  const gains = (b, p) => { const had = combosOf(b), o = idsOf(b); o[p.slot] = p.from; return combos(b.frame, o).filter(c => !had.includes(c)); }; // what a new part would unlock
  const ruins = (b, p) => { const o = idsOf(b); o[p.slot] = p.from; const now = combos(b.frame, o); return combosOf(b).filter(c => !now.includes(c)); };

  /* Work out a fighter's numbers from the parts that still work */
  function refit(f) {
    const boss = f.boss, P = f.parts, base = derive(f.key, boss), c = Object.assign({}, base), s = base.scale, m0 = Math.pow(s, 3), k = m0 / f.mass;
    const d = slot => { const p = P[slot]; return p && p.from !== f.key ? derive(p.from, boss) : base; };
    c.gun = Object.assign({}, d('armR').gun); c.lance = Object.assign({}, d('armL').lance);
    if (c.lance.jets && !(f.key === 'keel' && has(f, 'keel'))) c.lance = Object.assign({}, derive('caisson', boss).lance, { name: 'Torpedoes' }); // the jets go with the deck, not the arm
    const chest = P.chest; let slam = Object.assign({}, base.slam);
    if (chest && chest.hp > 0) { slam = Object.assign({}, d('chest').slam); if (chest.from !== f.key) slam.name = sigOf(chest.from)[1]; }
    else if (sigOf(f.key)[0] === 'chest') { slam.dmg *= .55; slam.name = 'Shoulder barge'; }
    const dash = c.dash = Object.assign({}, base.dash);
    const w = Math.pow(k, .5); c.speed *= w; dash.speed *= Math.pow(k, .6); slam.speed *= w; c.grip = Math.min(1.3, k); // same engine, different weight
    c.slam = slam; c.shield = false;
    if (has(f, 'cinder')) slam.go *= 1.6;
    if (has(f, 'quench')) slam.vent *= 2;
    if (has(f, 'ingot')) c.shield = true;
    if (has(f, 'coil')) { slam.wind *= .65; slam.dmg *= .65; }
    if (has(f, 'maul')) slam.reach += 1.5 * s;
    if (has(f, 'piston')) slam.rest *= .35;
    if (has(f, 'clinker')) { slam.dmg *= 1.5; slam.wind *= 1.4; }
    if (has(f, 'smelter')) { slam.reach += 1.6 * s; slam.burn = (slam.burn || 0) + 16; }
    if (has(f, 'awl')) c.speed *= 1.15;
    if (has(f, 'trammel')) c.cool += 2.6;
    if (has(f, 'flint')) dash.go *= 1.35;
    if (has(f, 'shear')) { dash.go *= .75; dash.rest *= .15; dash.heat *= .6; }
    if (has(f, 'rasp')) dash.safe *= 1.6;
    if (has(f, 'keel')) c.jets = Object.assign({}, derive('keel', boss).lance, { jets: f.key === 'keel' ? 4 : 2 });
    const live = {}; for (const k of SLOTS) if (alive(f, k)) live[k] = P[k].from; f.combo = new Set(combos(f.key, live)); const on = x => f.combo.has(x);
    if (on('bite')) { slam.go *= 1.6; slam.dmg *= 1.25; } if (on('freight')) slam.dmg *= 1.2;
    if (on('wildfire')) for (const w of [c.gun, c.lance]) if (w.burn) w.burn *= 1.6;
    if (on('pair')) { c.gun.every *= .8; c.lance.rest *= .75; } if (on('sink')) { c.gun.heat *= .65; c.lance.heat *= .65; }
    if (P.legs && !(P.legs.hp > 0)) dash.go *= .7;
    if (f.style === 'charge') { slam.go *= 1.5; slam.wind *= 1.25; }
    c.hull *= f.toughness || 1; if (f.called) c.name = f.called; f.c = c;
  }

  // the living arenas keep a solid body for each mech: give it the same weight
  const weigh = f => { f.weight = f.mass; if (f.body) { f.body.mass = f.mass; f.body.updateMassProperties(); } };

  /* Turn a fresh sim fighter into this build. cond: how much of each part is left */
  function outfit(f, b, boss) {
    f.boss = !!boss; f.build = b; f.mass = massOf(b); f.parts = {}; f.pt = {};
    const c0 = f.c;
    for (const k of SLOTS) { const p = b.parts[k]; if (!p) { f.parts[k] = null; continue; } const max = k === 'armR' || k === 'armL' ? c0.arm * (boss ? 2 : 1.25) : c0.hull * (k === 'chest' ? .42 : k === 'back' ? .26 : .3); f.parts[k] = { from: p.from, max, hp: max * p.cond }; }
    refit(f); f.hull = f.c.hull * b.hull;
    for (const k of ['armR', 'armL']) f[k] = f.parts[k] ? f.parts[k].hp : 0;
    if (has(f, 'ballast')) f.plate.back *= 2;
    for (const k of ['front', 'back']) f.plate[k] *= clamp(.35 + b.hull, 0, 1); // old damage shows
    f.block = has(f, 'girder') ? 3 : 0; f.bell = 0; f.fire = 0; f.sharp = 0; f.lift = 0; weigh(f);
  }
  // after a fight: what is left of it
  function wear(f) { const b = { frame: f.key, hull: Math.max(0, f.hull / f.c.hull), parts: {} }; for (const k of SLOTS) { const p = f.parts[k], hp = k === 'armR' || k === 'armL' ? f[k] : p && p.hp; b.parts[k] = p && hp > 0 ? { from: p.from, cond: clamp(hp / p.max, 0, 1) } : null; } return b; }
  function lose(g, f, slot, spent) { // a part breaks
    f.parts[slot].hp = 0; const id = f.parts[slot].from; f.mass -= partMass(f.key, slot, id) * .8; refit(f); weigh(f);
    g.ev.push({ t: 'partoff', f, slot, id, drop: spent ? null : litter(g, f, slot, id) });
    if (id === 'gantry' && slot === 'back') { g.ev.push({ t: 'blast', f, x: f.x, z: f.z }); const foe = f === g.a ? g.b : g.a; X.hurt(g, f, null, 45 * f.c.scale, 0, f.x, f.z, 25); if (!g.over && dist(f, foe) < f.r + foe.r + 4) { X.hurt(g, foe, null, 45, 0, f.x, f.z, 25); push(g, foe, foe.x - f.x, foe.z - f.z, 14); } }
  }

  /* ---- Physics between mechs. Momentum is shared by mass, so a train sends a motorbike flying and hardly notices ---- */
  const heft = f => f.mass * (has(f, 'mattock') ? 4 : 1);
  function push(g, f, dx, dz, v) { const d = Math.hypot(dx, dz) || 1, k = v / Math.max(.25, Math.sqrt(heft(f))); f.px += dx / d * k; f.pz += dz / d * k; }
  const KICK = 1; // momentum of a shot, against a 9 m mech

  const mode = { // hooks that sim.js calls
    grip: f => f.c.grip,
    // how far a slam sends the other one: speed after the hit from both masses
    shove(g, f, foe) { const a = heft(f), b = heft(foe); return 2 * a / (a + b) * (g.field && g.field.w ? Math.pow(foe.c.scale / f.c.scale, .7) : 1) * (has(f, 'anvil') ? 2 : 1) * (has(f, 'caisson') || has(f, 'vise') ? .15 : 1) * (f.combo.has('freight') ? 1.6 : 1) * (f.mega ? 2 : 1); },
    split(a, b) { const m = heft(a) + heft(b); return [heft(b) / m, heft(a) / m]; },
    recoil(g, f, w, a) { const p = KICK * (w.n || 1) * Math.pow(w.r, 3) * w.speed / heft(f), [x, z] = dir(a); f.px -= x * p; f.pz -= z * p; },
    struck(g, f, s) { const v = Math.hypot(s.vx, s.vz) || 1, p = KICK * Math.pow(s.r, 3) * v / heft(f); f.px += s.vx / v * p; f.pz += s.vz / v * p; },
    // a shot has reached f. True: it does nothing
    parry(g, f, s) { if (f.c.shield && (f.st === 'slam' || f.st === 'slamwind') && Math.cos(Math.atan2(-s.vx, -s.vz) - f.face) > .3) { g.ev.push({ t: 'ping', f, x: s.x, z: s.z }); return true; } return false; },
    // before damage lands. Returns the damage to use
    soften(g, f, by, d, slam) {
      if (f.block > 0 && d >= 20) { f.block--; g.ev.push({ t: 'block', f, left: f.block }); return d * .15; }
      if (by && by.combo && by.combo.has('prey') && f.slow > 0) d *= 1.3;
      if (by && by.sharp > 0) { by.sharp = 0; d *= 2; g.ev.push({ t: 'sharp', f }); }
      return d;
    },
    heatIn: f => has(f, 'gantry') ? .65 : 1,
    // damage d landed on a zone. Bare parts wear down
    worn(g, f, by, d, zone, slam) {
      const k = slam ? 'legs' : zone === 'front' ? 'chest' : zone === 'back' ? 'back' : null, p = k && f.parts[k]; if (!p || p.hp <= 0) return;
      if (k !== 'legs' && f.plate[zone] > 0) return; p.hp -= d; if (p.hp <= 0) lose(g, f, k);
    },
    armoff(g, f, arm) { const p = f.parts[arm]; if (p) { p.hp = 0; f.mass -= partMass(f.key, arm, p.from) * .8; refit(f); weigh(f); if (!f.spent) litter(g, f, arm, p.from); } },
    slammed(g, f, foe) { // f landed its close hit
      if (has(foe, 'billet')) X.hurt(g, f, null, 26 * Math.sqrt(foe.c.scale), 0, f.x, f.z);
      if (g.over) return;
      if (has(f, 'vise')) { f.hold = 1; } if (has(f, 'tongs')) foe.fire = 3; if (has(f, 'coil')) f.again = .16;
      if (has(f, 'auger')) for (const z of ['front', 'back']) if (foe.plate[z] > 0) { foe.plate[z] = 0; g.ev.push({ t: 'bare', f: foe, zone: z }); break; }
      if (has(f, 'pendulum') && ++f.bell % 3 === 0) { f.hold = 1.3; g.ev.push({ t: 'bell', f }); }
    },
    slamDmg: f => (has(f, 'crucible') ? .65 + f.heat / 100 * 1.1 : 1) * (f.combo.has('start') && f.rush > 0 ? 1.5 : 1) * (f.mega ? f.mega / f.c.slam.dmg : 1),
    // turning a lopsided body: slower the more one side outweighs the other, slowest towards the light side
    turn(f, t) { const o = tilt(f); return 1 / (1 + 3 * Math.abs(o)) * (Math.abs(o) > .03 && Math.sign(t) !== Math.sign(o) ? .8 : 1); },
    // with a broken leg it hobbles: a push from the good one, then a drag
    pace(g, f) { const p = f.parts.legs; return p && p.hp > 0 ? 1 : .5 + .3 * Math.pow(Math.sin(g.time * 5), 2); },
    think(g, i, dt) { if (root.Styles) root.Styles.think(g, i, dt); if (g.a.hid) { i.aim += Math.sin(g.time * 2.3) * 1.1; if (i.lance) i.lance = false; } },
    // f has no hull left. True: the fight goes on without it
    fell(g, f) {
      const R = g.run, pal = R.pal; if (!pal || f === g.a) return false; g.ev.push({ t: 'fell', f }); f.gone = true;
      if (f === g.b) { R.main.b = pal; R.main.ai = R.two.ai; R.main.wide = R.main.a.r + pal.r - 3.2; } R.pal = R.two = null; return true;
    },
    step(g, dt) {
      const R = g.run, ev = g.ev; if (R.seen > ev.length) R.seen = 0;
      for (const n = ev.length; R.seen < n; R.seen++) { const e = ev[R.seen]; if (e.t === 'dash') dashed(g, e.f); }
      for (const f of [g.a, g.b]) load(g, f, dt); if (g.over) return;
      each(g, g.a, g.b, dt); if (!g.over) each(g, g.b, g.a, dt); if (!g.over && R.pal) second(g, dt); if (g.over) return; drops(g, dt); if (R.twist) weather(g, dt); g.a.hid = g.b.hid = false;
      for (const p of R.pools) {
        p.t -= dt; if (p.t <= 0 || g.over) continue; if (p.kind === 'steam') { if (Math.hypot(p.x - p.by.x, p.z - p.by.z) < p.r) { p.by.hid = true; for (const s of g.shots) if (s.by !== p.by) s.home = 0; } continue; } const f = p.by === g.a ? g.b : g.a;
        if (p.kind === 'wire') { const lx = p.x2 - p.x, lz = p.z2 - p.z, L = lx * lx + lz * lz || 1, u = clamp(((f.x - p.x) * lx + (f.z - p.z) * lz) / L, 0, 1); if (!p.open && Math.hypot(p.x + lx * u - f.x, p.z + lz * u - f.z) < f.r * .8) { p.t = 0; f.slow = 1.2; g.ev.push({ t: 'snap', x: f.x, z: f.z, f }); X.hurt(g, f, p.by, 22, 0, f.x, f.z, 10); } }
        else if (Math.hypot(p.x - f.x, p.z - f.z) < p.r + f.r * .5) { if (p.kind === 'glue') f.slow = Math.max(f.slow, .3); else { X.warm(g, f, 16 * dt); if ((p.bite = (p.bite || 0) - dt) <= 0) { p.bite = .5; X.hurt(g, f, p.by, 5, 0, f.x, f.z); } } }
      }
      R.pools = R.pools.filter(p => p.t > 0);
    }
  };
  function dashed(g, f) {
    const P = g.run.pools, s = f.c.scale, wild = f.combo.has('wildfire') ? 1.4 : 1;
    if (f.combo.has('steam') && !(f.puffed > g.time)) { f.puffed = g.time + 3; P.push({ kind: 'steam', x: f.x, z: f.z, r: 2.6 + f.r, t: 3.2, by: f }); g.ev.push({ t: 'steam', f }); }
    if (has(f, 'grout')) P.push({ kind: 'glue', x: f.x, z: f.z, r: 1.9 * Math.sqrt(s), t: 6, by: f });
    if (has(f, 'brazier')) P.push({ kind: 'fire', x: f.x, z: f.z, r: 1.6 * Math.sqrt(s) * wild, t: 5 * wild, by: f });
    if (has(f, 'spindle')) { const w = { kind: 'wire', x: f.x, z: f.z, x2: f.x, z2: f.z, t: 7, by: f, open: true }; P.push(w); f.wire = w; }
    if (has(f, 'hydrant')) { X.vent(g, f, 12, 'vent'); g.ev.push({ t: 'spray', f }); }
    f.ran = false; f.dashed = true;
  }
  const every = (f, k, dt, n) => { f.pt[k] = (f.pt[k] === undefined ? n * .6 : f.pt[k]) - dt; if (f.pt[k] <= 0) { f.pt[k] = n; return true; } return false; };
  function each(g, f, foe, dt) {
    if (g.over) return; const d = dist(f, foe) - f.r - foe.r, s = f.c.scale, up = f.st !== 'down', a = to(f, foe), [dx, dz] = dir(a);
    if (f.hold > 0) { if (foe.st !== 'down') X.begin(foe, 'rest', f.hold); foe.vx = foe.vz = 0; f.hold = 0; g.ev.push({ t: 'held', f: foe }); }
    if (f.again > 0 && (f.again -= dt) <= 0 && d < 2.5) { X.hurt(g, foe, f, f.c.slam.dmg, 0, (f.x + foe.x) / 2, (f.z + foe.z) / 2); if (g.over) return; }
    if (f.fire > 0) { f.fire -= dt; X.warm(g, f, 9 * dt); }
    if (f.sharp > 0) f.sharp -= dt; if (f.rush > 0) f.rush -= dt;
    if (f.style === 'charge' && f.was9 === 'slam' && f.st === 'rest' && !f.hitDone) { f.t = 1.1; g.ev.push({ t: 'missed', f }); } f.was9 = f.st;
    if (f.st === 'dash') {
      if (has(f, 'burnish') && f.in && Math.hypot(f.in.mx, f.in.mz) > .1) { const w = Math.atan2(f.in.mx, f.in.mz) - f.act; f.act += clamp(Math.atan2(Math.sin(w), Math.cos(w)), -6 * dt, 6 * dt); }
      if (has(f, 'rivet') && !f.ran && d < 0) { f.ran = true; X.hurt(g, foe, f, 44 * Math.sqrt(s), 0, (f.x + foe.x) / 2, (f.z + foe.z) / 2); push(g, foe, dx, dz, 8 * Math.sqrt(f.mass)); if (g.over) return; }
      if (f.wire) { f.wire.x2 = f.x; f.wire.z2 = f.z; }
    } else if (f.dashed) { f.dashed = false; f.rush = 1; if (f.wire) { f.wire.open = false; f.wire = null; } if (has(f, 'chisel')) f.sharp = 1.6; }
    if (has(f, 'caisson') && f.st === 'slamwind' && d < 8 && d > .3 && foe.safe <= 0) push(g, foe, -dx, -dz, 40 * dt * Math.sqrt(f.mass));
    if (!up) return;
    if (has(f, 'temper') && every(f, 'shell', dt, 6)) X.shoot(g, f, { speed: 30, r: .34 * Math.pow(s, .7), dmg: 30 * Math.pow(s, .3) * (f.boss ? 1.2 : 1) }, a, 'lance', 0);
    if (has(f, 'contrail') && every(f, 'missile', dt, 5)) X.shoot(g, f, { speed: 15, r: .3, dmg: 24 * Math.pow(s, .3), home: 2 }, f.face, 'lance', .6);
    if (has(f, 'thresher') && d < 5 && every(f, 'grain', dt, 2.6)) X.shoot(g, f, { speed: 16, r: .2, dmg: 5, n: 6, arc: 1, slow: 1.1, life: .5 }, a, 'grain', 0);
    if (has(f, 'updraft')) { for (const q of g.shots) if (q.by === foe && q.home && Math.hypot(q.x - f.x, q.z - f.z) < f.r + 2.4) { q.life = 0; g.ev.push({ t: 'ping', f, x: q.x, z: q.z }); } for (const j of g.jets) if (j.by === foe && Math.hypot(j.x - f.x, j.z - f.z) < f.r + 4.4) j.hp -= 9 * dt; for (const j of g.jets) if (j.hp <= 0) j.life = 0; }
    if (has(f, 'bellows') && d < 5 && every(f, 'gust', dt, 4)) { push(g, foe, dx, dz, 15 * Math.sqrt(s)); g.ev.push({ t: 'gust', f, a }); }
    if (has(f, 'derrick') && d < 2.8 * Math.sqrt(s) && Math.cos(a - f.face) < -.25 && every(f, 'tail', dt, 1.3)) { g.ev.push({ t: 'tail', f }); push(g, foe, dx, dz, 13 * Math.sqrt(f.mass)); X.hurt(g, foe, f, 26, 0, foe.x, foe.z); if (g.over) return; }
    if (has(f, 'grapnel') && d < 2.6) { foe.slow = Math.max(foe.slow, .25); if (every(f, 'grab', dt, .6)) { g.ev.push({ t: 'grab', f }); X.hurt(g, foe, f, 6, 0, foe.x, foe.z); if (g.over) return; } }
    if (has(f, 'keel') && f.key !== 'keel' && every(f, 'jets', dt, 13)) X.launch(g, f, f.c.jets);
  }

  /* ---- Weight on one side: above 0 its left is heavier ---- */
  const tilt = f => { const w = k => f.parts[k] && f[k] > 0 ? partMass(f.key, k, f.parts[k].from) : 0; return (w('armL') - w('armR')) / f.mass; };

  /* ---- Overload: a stolen part gives everything it has once, and is gone ---- */
  const spare = (f, k) => f.parts[k] && f.parts[k].hp > 0 && (k !== 'armR' && k !== 'armL' || f[k] > 0) && f.parts[k].from !== f.key;
  function overload(g, f, slot) { if (g.over || f.load || f.st !== 'free' || !spare(f, slot)) return false; f.load = { slot, t: .7 }; X.begin(f, 'rest', .7); g.ev.push({ t: 'charge', f, slot }); return true; }
  function load(g, f, dt) {
    const L = f.load, foe = f === g.a ? g.b : g.a; if (!L) return;
    if (L.end) { if (f.st !== 'slam') { f.load = null; f.mega = 0; if (alive(f, 'chest')) lose(g, f, 'chest', true); } return; }
    if (f.st === 'down') { f.load = null; return; } if ((L.t -= dt) > 0) return;
    const k = L.slot, s = f.c.scale, D = (110 + .07 * foe.c.hull) * (.6 + .4 * f.parts[k].hp / f.parts[k].max) / (f.dmg || 1) * (f.boss ? .45 : 1), a = to(f, foe), [dx, dz] = dir(a), d = dist(f, foe) - f.r - foe.r; f.load = null; g.ev.push({ t: 'overload', f, slot: k, id: f.parts[k].from });
    if (k === 'chest') { f.mega = D; f.load = { slot: k, end: true }; f.act = f.face = a; f.hitDone = false; X.begin(f, 'slam', f.c.slam.go * 1.3); return; }
    if (k === 'armR') X.shoot(g, f, { speed: 34, r: Math.min(1.5, .85 * Math.pow(s, .6)), dmg: D, burn: f.c.gun.burn ? 20 : 0, push: 14 / Math.max(.6, Math.sqrt(foe.mass)) }, f.face, 'lance', -1);
    if (k === 'armL') X.shoot(g, f, { speed: 22, r: .42 * Math.pow(s, .5), dmg: D / 3, n: 6, arc: .8, home: f.c.lance.home ? 1.6 : .5 }, f.face, 'lance', 1);
    if (k === 'back' && d < 6 + s || k === 'legs' && d < 7.5) { push(g, foe, dx, dz, k === 'back' ? 20 : 12); if (foe.st !== 'down') X.begin(foe, 'rest', k === 'legs' ? 1 : .4); X.hurt(g, foe, f, D * (k === 'legs' ? .75 : 1), 0, foe.x - dx * foe.r, foe.z - dz * foe.r, k === 'back' ? 15 : 0); if (g.over) return; }
    if (k === 'armR' || k === 'armL') { f.spent = true; f[k] = 0; mode.armoff(g, f, k); f.spent = false; g.ev.push({ t: 'armoff', f, arm: k, spent: true }); } else lose(g, f, k, true);
  }

  /* ---- A part shot off you lies on the floor for a while. Walk over it to hang it back on. So can some rivals ---- */
  function litter(g, f, slot, from) { if (f !== g.a || slot === 'legs') return null; const foe = g.b, [dx, dz] = dir(to(foe, f) + (g.rnd() - .5) * 1.6), v = 8; const p = { slot, from, x: f.x + dx * f.r, z: f.z + dz * f.r, y: 1.6 * f.c.scale, vx: dx * v, vz: dz * v, vy: 4, t: 10, age: 0 }; g.run.drops.push(p); return p; }
  function drops(g, dt) {
    const D = g.run.drops; for (const p of D) {
      p.t -= dt; p.age += dt; if (p.y > 0 || p.vy > 0) { p.vy -= 9.81 * 1.5 * dt; p.y += p.vy * dt; if (p.y <= 0) { p.y = 0; p.vy = p.vy < -3 ? -p.vy * .25 : 0; } } else { const v = Math.hypot(p.vx, p.vz), k = v ? Math.max(0, v - 8 * dt) / v : 0; p.vx *= k; p.vz *= k; }
      p.x += p.vx * dt; p.z += p.vz * dt; const R = Math.hypot(p.x, p.z), lim = Math.min(g.radius, g.field && g.field.info && g.field.info.lava || 99) - 1.2; if (R > lim) { p.x *= lim / R; p.z *= lim / R; }
      if (p.age < .8 || p.t <= 0) continue;
      for (const f of [g.a, g.b]) { if (f !== g.a && !f.thief || f.st === 'down' || Math.hypot(p.x - f.x, p.z - f.z) > f.r + .7) continue; if (f === g.a && alive(f, p.slot)) continue; p.t = 0; mount(g, f, p); break; }
    }
    g.run.drops = D.filter(p => p.t > 0);
  }
  function mount(g, f, p) {
    const k = p.slot, old = f.parts[k], arm = k === 'armR' || k === 'armL', max = old ? old.max : arm ? f.c.arm : f.c.hull * .3, share = f === g.a ? .3 : .5, was = f.c.hull;
    if (old && (arm ? f[k] > 0 : old.hp > 0)) f.mass -= partMass(f.key, k, old.from) * .8; f.parts[k] = { from: p.from, max, hp: max * share }; if (arm) f[k] = max * share; f.mass += partMass(f.key, k, p.from) * .8; refit(f); weigh(f); f.c.hull = was;
    f.build = JSON.parse(JSON.stringify(f.build)); f.build.parts[k] = { from: p.from, cond: share }; g.ev.push({ t: 'mounted', f, slot: k, id: p.from });
  }

  /* ---- Two rivals at once. The second is a full mech with its own pilot; when the first falls it takes over ---- */
  function second(g, dt) {
    const R = g.run, f = R.pal, a = g.a, h = R.two; if (!f) return;
    X.drive(h, f, a, (() => { const j = X.rival(h, dt); mode.think(h, j, dt); return j; })(), dt); if (h.over && !g.over) { g.over = f; return; } if (R.pal !== f) return;
    for (const o of [a, g.b]) { const d = dist(f, o), min = f.r + o.r; if (d < min && f.st !== 'dash' && o.st !== 'dash') { const nx = (f.x - o.x) / (d || 1), nz = (f.z - o.z) / (d || 1), [p, q] = mode.split(f, o); f.x += nx * (min - d) * p; f.z += nz * (min - d) * p; o.x -= nx * (min - d) * q; o.z -= nz * (min - d) * q; } }
    for (const s of g.shots) if (s.by === a && s.life > 0 && Math.hypot(s.x - f.x, s.z - f.z) < f.r + s.r) {
      if (f.safe > 0) continue; const v = Math.hypot(s.vx, s.vz) || 1, px = f.x - s.x, pz = f.z - s.z, al = (px * s.vx + pz * s.vz) / v, cx = s.x + s.vx / v * al - f.x, cz = s.z + s.vz / v * al - f.z, lat = cx * Math.cos(f.face) - cz * Math.sin(f.face);
      s.life = 0; mode.struck(g, f, s); X.hurt(h, f, a, s.dmg, Math.abs(lat) > f.r * .45 ? Math.sign(lat) : 0, s.x, s.z, s.burn); if (s.slow) f.slow = s.slow; if (R.pal !== f) return;
    }
    if (a.st === 'slam' && !a.hitDone && f.safe <= 0 && dist(a, f) < a.r + f.r + .35 + a.c.slam.reach) {
      a.hitDone = true; const [dx, dz] = dir(to(a, f)), far = 15 * mode.shove(g, a, f); f.px += dx * far; f.pz += dz * far; a.stat.slams++; g.ev.push({ t: 'slamhit', f: a, foe: f }); X.hurt(h, f, a, a.c.slam.dmg * mode.slamDmg(a), 0, (a.x + f.x) / 2, (a.z + f.z) / 2, a.c.slam.burn); X.vent(g, a, a.c.slam.vent, 'vent'); if (R.pal !== f) return; if (f.st !== 'down') X.begin(f, 'rest', .3);
    }
    each(h, f, a, dt); if (h.over && !g.over) g.over = f;
  }

  /* ---- Fights with a twist ---- */
  const TWIST = { duo: ['Two at once', 'Two smaller rivals together. You take a part from whichever falls last'], lava: ['Rising lava', 'The lava creeps in over the floor, then drains away'], storm: ['Storm', 'Gusts push light mechs around and slide the containers'] };
  function weather(g, dt) {
    const R = g.run, F = g.field, W = R.sky || (R.sky = { t: 4, on: 0, a: 0, r: 16.5 });
    if (R.twist === 'lava' && F && F.info) { // out, in to 10.5 m, a while there, and back
      const T = (g.time - 8) % 44, r = g.time < 8 ? 16.5 : T < 16 ? 16.5 - T * .375 : T < 26 ? 10.5 : T < 34 ? 10.5 + (T - 26) * .75 : 16.5; if (T >= 0 && T < dt * 1.5) g.ev.push({ t: 'rise', f: g.a }); W.r = r; if (!F.own9) { F.info = Object.assign({}, F.info); F.own9 = true; } F.info.lava = r;
    }
    if (R.twist === 'storm') {
      W.t -= dt; if (W.t < 1 && !W.warned) { W.warned = true; W.a = g.rnd() * 6.283; g.ev.push({ t: 'squall', f: g.a, a: W.a }); } if (W.t <= 0) { W.t = 5.5; W.on = 1.9; W.warned = false; }
      if (W.on > 0) { W.on -= dt; const [dx, dz] = dir(W.a), k = Math.min(1, W.on * 2);
        for (const f of [g.a, g.b]) { const p = Math.min(40, 24 * f.c.scale * f.c.scale / f.mass) * (f.st === 'down' ? .5 : 1) * k * dt; f.px += dx * p; f.pz += dz * p; } // wind pushes on area, weight resists
        for (const p of F && F.things || []) if (p.kind === 'container' && p.body) { p.body.wakeUp(); p.body.velocity.x += dx * 9.5 * k * dt; p.body.velocity.z += dz * 9.5 * k * dt; } }
    }
  }

  /* ---- The run ---- */
  const FIGHTS = [ // height of the rivals, and how strong they are against a normal duel
    { size: [3, 7], hull: .7, dmg: .35 }, { size: [3.5, 9], hull: .75, dmg: .4 }, { size: [6, 12], hull: .85, dmg: .5 }, { size: [9, 15], hull: .95, dmg: .6 },
    { size: [12, 20], hull: 1.05, dmg: .72 }, { size: [14, 24], hull: 1.15, dmg: .82 }, { size: [0, 0], hull: 1.15, dmg: .84 }];
  const LEVEL = { easy: .75, normal: 1, hard: 1.25 }, REST = .15, BOLT = .1, PLATES = .2, PATCH = .35;
  const BREAKER = { frame: 'maul', hull: 1, parts: { armR: { from: 'piston', cond: 1 }, armL: { from: 'thresher', cond: 1 }, chest: { from: 'maul', cond: 1 }, back: { from: 'temper', cond: 1 }, legs: { from: 'maul', cond: 1 } } };
  const START = 16; // tallest mech you can start with
  const starters = beaten => Object.keys(ROSTER).filter(id => ROSTER[id].height <= START || beaten && beaten[id]);

  /* The route: rows of places, each joined to the nearest ones in the next row. A node is { kind, to: [...] } plus what is there */
  const ROWS = ['fight', 'fight', 'stop', 'fight', 'fight', 'stop', 'fight', 'fight', 'stop', 'last'], STOPS = { repair: ['Repair bay', 'Get 25% of your hull back'], mend: ['Parts bench', 'Every part you wear is made as good as new'], dealer: ['Scrap dealer', 'Swap a part for one of three, and pay with 10% of your hull'] };
  function chart(run, rnd, places) {
    const ids = Object.keys(ROSTER).filter(id => SIG[id]), used = new Set([run.build.frame]), any = a => a[Math.floor(rnd() * a.length)], mix = a => { a = [...a]; for (let i = a.length; i-- > 1;) { const k = Math.floor(rnd() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; } return a; };
    const pickId = (lo, hi) => { const all = ids.filter(id => ROSTER[id].height >= lo && ROSTER[id].height <= hi), free = all.filter(id => !used.has(id)), id = any(free.length ? free : all.filter(id => id !== run.build.frame)); used.add(id); return id; };
    const far = places && places.length ? places : [], twists = mix(['duo', far.includes('foundry') && 'lava', far.includes('harbour') && 'storm', 'duo'].filter(Boolean)); let n = 0; const rows = [];
    for (const kind of ROWS) {
      if (kind === 'stop') { rows.push(mix(['repair', 'mend', 'dealer']).map(k => k === 'dealer' ? { kind: k, offers: [0, 1, 2].map(() => { const id = pickId(3, 40), s = sigOf(id)[0], slot = rnd() < .65 ? s : any(['armR', 'armL']); return { slot, from: id, cond: .8 + rnd() * .2 }; }) } : { kind: k })); continue; }
      if (kind === 'last') { rows.push([{ kind: 'fight', n: 6, id: run.wreck ? run.wreck.frame : BREAKER.frame, last: true, build: run.wreck || BREAKER, arena: 'yard' }]); continue; }
      const F = FIGHTS[n], at = mix(far.length ? far : ['yard']), row = [0, 1, 2].map(k => ({ kind: 'fight', n, id: pickId(...F.size), arena: n < 2 ? 'yard' : k < 2 ? at[k % at.length] : 'yard' }));
      if (n === 3) row[2] = { kind: 'fight', n, id: pickId(35, 130), arena: 'yard', giant: true };
      if (n > 1) { const t = twists[n - 2], o = row[n === 3 ? 0 : Math.floor(rnd() * 3)]; if (t) { o.twist = t; o.arena = { duo: 'yard', lava: 'foundry', storm: 'harbour' }[t]; if (t === 'duo') { const small = [FIGHTS[n].size[0] * .55, FIGHTS[n].size[1] * .7]; o.id = pickId(...small); o.pal = pickId(...small); } } }
      rows.push(mix(row)); n++;
    }
    rows.forEach((row, y) => { const next = rows[y + 1]; if (!next) return; const at = (i, k) => (i + .5) / k; row.forEach((o, i) => { o.to = next.map((_, j) => j).filter(j => Math.abs(at(i, row.length) - at(j, next.length)) < .36); if (next.length === 1) o.to = [0]; }); });
    return rows;
  }
  function begin(frame, wreck, rnd, places) { const run = { n: 0, build: fresh(frame), wreck: wreck || null, at: null, time: 0, log: [] }; run.map = chart(run, rnd, places); return run; }
  // where you can go next, as [row, place] pairs
  const ahead = run => { const y = run.at ? run.at[0] + 1 : 0, row = run.map[y]; return (run.at ? run.map[run.at[0]][run.at[1]].to : row.map((_, i) => i)).map(i => [y, i]); };
  const gates = run => ahead(run).map(([y, i]) => Object.assign(run.map[y][i], { at: [y, i] }));
  function visit(run, gate, i) { // a stop on the way. i: which offer you take from the dealer
    const b = run.build; run.at = gate.at; if (gate.kind === 'repair') b.hull = Math.min(1, b.hull + .25); if (gate.kind === 'mend') for (const k of SLOTS) if (b.parts[k]) b.parts[k].cond = 1; if (gate.kind === 'mend' && !b.parts.legs) b.parts.legs = { from: b.frame, cond: 1 };
    const o = gate.kind === 'dealer' && gate.offers[i]; if (o) { b.parts[o.slot] = { from: o.from, cond: o.cond }; b.hull = Math.max(.1, b.hull - .1); run.log.push(o.from + ':' + o.slot); }
  }
  // a run saved before there was a map
  function mapped(run, rnd, places) { if (run.map) return run; const n = run.n; run.map = chart(run, rnd, places); if (n > 0) { const y = ROWS.map((k, i) => k === 'stop' ? -1 : i).filter(i => i >= 0)[n - 1]; run.at = [y, 1]; } delete run.gates; return run; }
  const foeBuild = gate => { const b = gate.build ? JSON.parse(JSON.stringify(gate.build)) : fresh(gate.id); b.hull = 1; if (gate.build) for (const k of SLOTS) if (b.parts[k]) b.parts[k].cond = Math.max(.7, b.parts[k].cond); return b; };
  function prep(g, run, gate, level) { // turn a plain duel into this fight
    const F = FIGHTS[run.n], soft = gate.giant ? .8 : 1; g.mode = mode; g.run = { pools: [], seen: 0, drops: [], main: g, twist: gate.twist && gate.twist !== 'duo' ? gate.twist : null };
    const S = root.Styles || {}, style = f => { f.style = S.of ? S.of(f.key) : null; f.thief = !!gate.last || !!(S.thief && S.thief(f.key)); }; style(g.b);
    outfit(g.a, run.build, false); outfit(g.b, foeBuild(gate), true);
    g.b.toughness = F.hull * soft * (gate.pal ? .55 : 1); g.b.c.hull *= g.b.toughness; g.b.hull = g.b.c.hull; g.b.dmg = .95 * F.dmg * (LEVEL[level] || 1); g.level = Object.assign({}, g.level, { dodge: { easy: .15, normal: .3, hard: .45 }[level] || .3 });
    if (gate.pal) { // the second rival, a copy of the fight seen from its side: same shots, same events, its own pilot
      const f = Sim.create('normal', g.rnd, run.build.frame, gate.pal, null).b, h = Object.create(g); g.b.dmg *= .72; style(f); outfit(f, fresh(gate.pal), true); f.toughness = g.b.toughness; f.c.hull *= f.toughness; f.hull = f.c.hull; f.dmg = g.b.dmg; f.x = 5.5; g.b.x = -5.5;
      h.b = f; h.over = null; h.wide = g.a.r + f.r - 3.2; h.ai = { t: 1.6, plan: null, side: -1, shots: 0, greedy: false, react: 0, seen: 0 }; g.run.pal = f; g.run.two = h;
    }
    return g;
  }
  const fight = (run, gate, level, rnd) => prep(Sim.create('normal', rnd, run.build.frame, gate.id, gate.arena), run, gate, level);
  // what the loser still has to give
  function loot(g) { const w = wear(g.b), out = []; const own = g.b.build; for (const k of SLOTS) { if (k === 'legs' && sigOf(own.parts.legs ? own.parts.legs.from : g.b.key)[0] !== 'legs') continue; const had = own.parts[k]; if (!had) continue; const p = w.parts[k]; out.push({ slot: k, from: had.from, cond: p ? Math.max(PATCH, p.cond) : 0 }); } return out; }
  function won(run, g, gate) { run.at = gate.at; run.build = wear(g.a); run.time += g.time; run.build.hull = Math.min(1, run.build.hull + REST + (run.map[run.at[0]][run.at[1]].twist ? .15 : 0)); run.loot = loot(g); run.beat = g.b.key; }
  function take(run, i) { const p = run.loot[i], b = run.build; if (p) { b.parts[p.slot] = { from: p.from, cond: p.cond }; b.hull = Math.min(1, b.hull + BOLT); run.log.push(p.from + ':' + p.slot); } else b.hull = Math.min(1, b.hull + PLATES); run.loot = null; run.n++; }

  /* What a part is called, and what it does, for the screens */
  function about(p) { const c = derive(p.from, false), n = c.name; if (p.slot === 'armR') return { name: `${n}'s right arm`, text: `Your gun becomes: ${c.gun.name.toLowerCase()}` }; if (p.slot === 'armL') return { name: `${n}'s left arm`, text: `Your special becomes: ${p.from === 'keel' ? 'torpedoes' : c.lance.name.toLowerCase()}` }; const s = sigOf(p.from); return s[0] === p.slot ? { name: s[1], text: s[2] } : { name: `${n}'s ${p.slot}`, text: 'Plain, no special power' }; }

  const api = { combosOf, gains, ruins, COMBO, TWIST, STOPS, tilt, overload, spare, chart, ahead, visit, mapped, SLOTS, SIG, sigOf, FIGHTS, BREAKER, START, starters, fresh, massOf, partMass, grow, outfit, refit, wear, mode, gates, begin, fight, prep, foeBuild, won, take, loot, about, has, PLATES, BOLT, REST };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; root.Run = api; } else root.Run = api;
})(typeof self !== 'undefined' ? self : globalThis);

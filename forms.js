/* Vehicle and beast forms: the rules. No drawing, no Math.random (use g.rnd()), so it runs in Node too.
   sim.js calls these hooks. A mech without an entry in KIT keeps the plain dodge.
   Fighter fields used here: v speed along its nose, alt height above the floor, bank lean into a turn (-1..1), age time in the form,
   act2 what it is doing ({ k, t }), cd2 special cooldown, lock 0..1, grip who it is biting, took damage taken lately. */
(function (root) {
  'use strict';
  const HEAT = 5, FLYHEAT = 8, SET = .22, SP_HEAT = 15, SP_AGAIN = 5;
  const HIT = { light: { dmg: 18, heat: 2, vent: 5 }, medium: { dmg: 50, heat: 5, vent: 17 }, heavy: { dmg: 90, heat: 12, vent: 30 } };
  /* top: fastest, push / brake: m/s2, grip: sideways pull in a turn (sets the turning circle at speed), spin: fastest turn when slow */
  const KIT = {
    clinker: { hit: 0.68, kind: 'run', cls: 'beast', part: 'jaw', title: 'T-rex', top: 1.75, push: 15, brake: 24, side: 20, spin: 4.2, main: 'Bite and hold on', special: 'Roar', rise: 'Throw' },
    piston: { hit: 3.2, kind: 'rail', cls: 'rush', part: 'wheel', title: 'steam train', top: 3.05, push: 5.2, brake: 9, radius: 15, start: 5, main: 'Stoke. Speed is your damage', special: 'Steam blast', rise: 'Stand-up ram' },
    contrail: { hit: 4.4, kind: 'jet', cls: 'air', part: 'wing', title: 'fighter jet', top: 3, low: 2, push: 8, brake: 9, side: 27, high: 6.4, main: 'Strafe', special: 'Missiles', rise: 'Dive' },
    burnish: { hit: 0.6, kind: 'car', cls: 'rush', part: 'wheel', title: 'race car', top: 3.1, push: 13, brake: 24, radius: 6.5, main: 'Turbo. Speed is your damage', special: 'Side rockets', rise: 'Flip kick' },
    temper: { hit: 1.5, kind: 'tank', cls: 'gun', part: 'track', title: 'gun carrier', top: 1.3, push: 9, brake: 16, spin: 2.1, main: 'Cannons', special: 'Dig in', rise: 'Rising slam' },
    cinder: { hit: 3.3, kind: 'wolf', cls: 'beast', part: 'jaw', title: 'dire wolf', top: 2, push: 24, brake: 30, side: 28, spin: 5.6, main: 'Lunging bite', special: 'Fire trail', rise: 'Rising slam' },
    ingot: { hit: 0.75, kind: 'trike', cls: 'rush', part: 'horn', title: 'triceratops', top: 1.2, push: 9, brake: 18, spin: 2.8, main: 'Horn charge', special: 'Brace', rise: 'Toss' },
    spindle: { hit: 0.8, kind: 'crawl', cls: 'beast', part: 'legs', title: 'spider', top: 1.45, push: 26, spin: 5, main: 'Wire. Up close, bite', special: 'Web', rise: 'Pounce' },
    updraft: { hit: 0.6, kind: 'copter', cls: 'air', part: 'rotor', title: 'helicopter', top: 1.6, push: 11, spin: 2.6, high: 4.4, main: 'Rockets', special: 'Downdraft', rise: 'Dive' },
    quench: { hit: 1.35, kind: 'swim', cls: 'dig', part: 'fin', title: 'shark', top: 1.7, push: 12, brake: 12, radius: 3.4, main: 'Leap and bite', special: 'Torpedoes', rise: 'Rising slam' }
  };
  /* who beats whom while both are changed: this much more damage */
  const BEATS = { rush: ['beast'], beast: ['air', 'dig'], air: ['rush', 'gun'], gun: ['rush'], dig: ['gun'] }, EDGEBY = 1.3;
  const AIR = f => f.alt > 1.6, under = f => (f.deep || 0) > .5, out = f => AIR(f) || under(f), flies = k => k.kind === 'jet' || k.kind === 'copter';
  const edge = (a, b) => a.st === 'form' && b.st === 'form' && KIT[a.key] && KIT[b.key] && BEATS[KIT[a.key].cls].includes(KIT[b.key].cls);
  const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), dir = a => [Math.sin(a), Math.cos(a)];
  const can = f => !!KIT[f.key] && !f.parts; // a mech built from other mechs' parts keeps the plain dodge
  /* Set apart from KIT so each side can be tuned alone. hit: how hard the form hits. tough: how much of a hit it feels while changed. RIVAL is the computer's mech, MINE is yours */
  const RIVAL = {
    clinker: { hit: .52 }, piston: { hit: 2, tough: .75 }, contrail: { hit: 2.3, tough: .85 }, burnish: { hit: 1.6 }, temper: { hit: 2.4, tough: .7 }, cinder: {},
    ingot: { hit: 2, tough: .75 }, spindle: { hit: 2, tough: .6 }, updraft: { hit: 2.1, tough: .75 }, quench: { hit: .8, tough: 1.6 }
  };
  const MINE = {
    clinker: { hit: .5 }, piston: { hit: 2.6, tough: .4 }, contrail: { hit: 1.6, tough: .75 }, burnish: { hit: 1.6, tough: .9 }, temper: { hit: 3, tough: .5 }, cinder: { hit: 1.2, tough: .9 },
    ingot: { hit: 2.4, tough: .6 }, spindle: { hit: 1.25, tough: .8 }, updraft: { hit: 1.5, tough: .8 }, quench: { hit: 1.6 }
  };
  const CAP = .4; // no single blow from a form takes more of the target's hull than this, before the usual extra for a downed or bare one
  const power = f => f.c.slam.dmg / f.c.slam.base * (f.might || 1); // the mech's own strength, without its slam's size
  const mass = f => Math.pow(f.c.scale, 2.2) * (f.key === 'piston' ? 1.5 : 1);
  const foeOf = (g, f) => f === g.a ? g.b : g.a;

  function enter(g, f) {
    const k = KIT[f.key]; if (!k || f.st !== 'dash') return false;
    const own = (f === g.b ? RIVAL : MINE)[f.key] || {}; f.might = own.hit || 1; f.tough = own.tough || 1; f.st = 'form'; f.t = 0; f.age = 0; f.face = f.act; f.bank = 0; f.act2 = null; f.lock = 0; f.ask = 0; f.locked = false; f.took = 0; f.safe = 0; f.crash = 0; f.ram = 0;
    f.v = k.kind === 'rail' ? k.start : Math.min(Math.hypot(f.vx, f.vz), f.c.speed * k.top) * .8; // the dodge's speed carries over
    f.deep = 0; f.drift = 0; f.tur = 0; f.cd = Math.max(f.cd, .1); f.wx = f.vx * .5; f.wz = f.vz * .5; f.power = 0;
    g.ev.push({ t: 'form', f }); if (f.slipped) { f.slipped = false; burst(g, f, k); } return true;
  }
  /* i.ease is set for a person, not for the computer: steering that helps. The stick only has to point roughly at the rival */
  const EASE = { run: { top: 1.6, push: 20, brake: 34, side: 34, spin: 7 }, rail: { top: 2.5, push: 7, brake: 16, radius: 8.5 }, jet: { top: 2.35, low: 1.5, side: 32, brake: 14 }, car: { top: 2.6, radius: 4.4, push: 15 }, tank: { spin: 3.2 }, wolf: { top: 1.85, side: 38, spin: 8 }, trike: { spin: 4 }, crawl: {}, copter: { push: 15 }, swim: { radius: 2.4 } };
  for (const id in KIT) KIT[id].easy = Object.assign({}, KIT[id], EASE[KIT[id].kind]);
  const pull = (f, foe, want, H) => { const d = wrap(H.to(f, foe) - want); return Math.abs(d) < .5 ? wrap(want + d * .75) : want; };
  /* ---- Openings and follow-ups. A big hit leaves the rival open for a moment. A different move that lands in time does more ---- */
  const open = (g, foe, by, how, t, form) => { if (!by || foe.st === 'down') return; const o = foe.open; foe.open = { t, by, how, form: form !== false, n: o && o.by === by && o.t > 0 && o.next ? o.n : 0 }; };
  const NAME = { shot: 'Air shot', slam: 'Follow-up slam', dive: 'Dive bomb', bite: 'Follow-up bite', ram: 'Follow-up ram', horn: 'Gored', leap: 'Leap strike' };
  function follow(g, by, foe, how) { // how much more this hit does
    const o = foe.open; if (!o || o.by !== by || o.t <= 0 || o.how === how) return 1; if (!o.form && by.st !== 'form' && by.st !== 'leap') return 1; // two plain robot moves are not a combo
    if (how === 'shot') { if (!o.shot) { o.shot = true; g.ev.push({ t: 'combo', f: by, foe, n: o.n + 1, name: o.how === 'throw' ? 'Air shot' : 'Open shot' }); } return 1.35; }
    o.n++; o.t = 1.5; o.how = how; o.next = true; g.ev.push({ t: 'combo', f: by, foe, n: o.n, name: NAME[how] || 'Follow-up' }); return 1.25 + .2 * Math.min(3, o.n);
  }
  /* Changing at the last moment: a heavy hit goes past, and the form comes out swinging */
  function turning(g, f, i) { f.turning = !!(i.form && KIT[f.key]); f.slipped = false; if (f.turning) f.safe = Math.max(f.safe, i.ease ? .45 : .3); }
  function slip(g, f) { if (f.st !== 'dash' || !f.turning || f.slipped) return; f.slipped = true; f.t = Math.min(f.t, .07); g.ev.push({ t: 'slip', f }); }
  /* Damage taken while changed breaks something you can see, for the rest of the fight */
  function took(g, f, d, x, z) {
    f.took = (f.took || 0) + d; const k = KIT[f.key]; if (f.st !== 'form' && f.st !== 'leap' || !k) return; f.wear = (f.wear || 0) + d;
    if (!f.broke && f.wear > f.c.hull * .17) { const a = wrap(Math.atan2(x - f.x, z - f.z) - f.face); f.broke = { part: k.part, side: a >= 0 ? 1 : -1 }; g.ev.push({ t: 'broke', f, part: k.part, side: f.broke.side }); }
  }
  const WORN = { jaw: {}, wheel: { top: .72, pull: .3 }, wing: { top: .9, pull: .5, lock: .5 }, track: { spin: .5, pull: .22 }, horn: {}, legs: { top: .65 }, rotor: { top: .75, high: .33 }, fin: { top: .72 } };
  function worn(f, k) { if (!f.broke) return k; const c = f.kk || (f.kk = new Map()); let w = c.get(k); if (!w) { const e = WORN[f.broke.part]; w = Object.assign({}, k); for (const n of ['top', 'spin', 'high', 'low']) if (e[n] && k[n]) w[n] = k[n] * e[n]; w.pull = (e.pull || 0) * f.broke.side; w.lock = e.lock || 1; c.set(k, w); } return w; }
  const guard = (f, x, z) => plate(f, x, z) * (f.st === 'form' && f.tough || 1);
  const plate = (f, x, z) => { // armour that only works one way
    if (f.st !== 'form') return 1; const k = KIT[f.key]; if (!k) return 1; if (f.act2 && f.act2.k === 'dig') return .65;
    if (k.kind === 'trike') { const a = Math.abs(wrap(Math.atan2(x - f.x, z - f.z) - f.face)); return a < .85 ? .3 : a > 2 ? 1.25 : 1; } if (k.kind === 'swim' && !under(f)) return 1.25; return 1;
  };
  function bounce(g, s, f) { // the braced frill sends shots back where they came from
    if (f.st !== 'form' || !f.act2 || f.act2.k !== 'brace' || Math.abs(wrap(Math.atan2(s.x - f.x, s.z - f.z) - f.face)) > 1) return false;
    const foe = s.by, a = Math.atan2(foe.x - s.x, foe.z - s.z), v = Math.hypot(s.vx, s.vz); s.by = f; s.vx = Math.sin(a) * v; s.vz = Math.cos(a) * v; s.life = s.max = Math.max(1, s.max); s.way = Math.hypot(foe.x - s.x, foe.z - s.z); s.home = 0; g.ev.push({ t: 'bounce', f, x: s.x, z: s.z }); return true;
  }
  function shotAt(g, s, f) { // what a shot is worth when it lands. Also starts openings
    if (s.kind === 'missile' || s.kind === 'torp') { const m = follow(g, s.by, f, s.kind); open(g, f, s.by, s.kind, 1.3); if (f.st === 'free') { f.st = 'rest'; f.t = .3; } return m * (edgeShot(s.by, f) ? EDGEBY : 1); }
    const form = s.kind === 'strafe' || s.kind === 'shell' || s.kind === 'rocket' || s.kind === 'wire'; return form ? edgeShot(s.by, f) ? EDGEBY : 1 : follow(g, s.by, f, 'shot');
  }
  const edgeShot = (a, b) => b.st === 'form' && KIT[a.key] && KIT[b.key] && BEATS[KIT[a.key].cls].includes(KIT[b.key].cls);
  function letGo(g, f) { const o = f.grip; f.grip = null; if (o && o.st === 'held') { o.st = 'rest'; o.t = .25; } if (o) o.heldBy = null; }
  function burst(g, f, k) { // it slipped a big hit: each form answers at once
    const foe = foeOf(g, f), a = Math.atan2(foe.x - f.x, foe.z - f.z), gap = Math.hypot(foe.x - f.x, foe.z - f.z) - f.r - foe.r; f.face = a; f.power = 1.1; g.ev.push({ t: 'counter', f, foe });
    if (k.kind === 'run' || k.kind === 'wolf' || k.kind === 'crawl') { f.v = clamp(gap * 5, 4, 18); [f.wx, f.wz] = dir(a).map(n => n * f.v); f.act2 = { k: 'open', t: .15, sure: true }; }
    else if (k.kind === 'rail' || k.kind === 'car') f.v = f.c.speed * k.top * .8;
    else if (k.kind === 'trike') { f.act2 = { k: 'charge', t: 1 }; f.v = f.c.speed * 2; }
    else if (k.kind === 'swim') f.act2 = { k: 'breach', t: .8, len: .8, go: clamp(gap * 2, 5, 18) };
    else if (k.kind === 'tank') f.cd = 0;
    else if (gap < 4.5 * f.c.scale) f.blast = true; // take-off blast, landed on the first step in the form
  }
  function rise(g, f) { // stand back up. It keeps sliding while it does
    letGo(g, f); f.act2 = null; f.st = 'rise'; f.t = f.len = Math.max(.32, f.c.dash.back) * (f.alt > 1 ? 1.35 : 1); f.fell0 = f.alt; f.deep = 0; g.ev.push({ t: 'rise', f });
  }
  function drop(g, f) { // knocked out of the air
    f.act2 = null; f.st = 'fall'; f.fallv = 0; g.ev.push({ t: 'shotdown', f });
  }
  // a blow from the form. Landing it pays heat back
  function strike(g, f, foe, size, H, burn, mul, how, reach) {
    const w = HIT[size];
    if (foe.safe > 0) { H.perfect(g, foe); return false; }
    if (out(foe) && !reach) return false;
    let m = (mul || 1) * follow(g, f, foe, how || 'bite') * (KIT[f.key].hit || 1); if (f.power > 0) { m *= 1.5; f.power = 0; } if (edge(f, foe)) { m *= EDGEBY; if (!(f.said > 0)) { f.said = 4; g.ev.push({ t: 'edge', f, foe }); } }
    H.hurt(g, foe, f, Math.min(w.dmg * power(f) * m, foe.c.hull * CAP), (f.x + foe.x) / 2, (f.z + foe.z) / 2, burn); H.vent(g, f, w.vent); return true;
  }
  function knock(g, f, foe, far, H) { // far in metres for equal mechs. Heavier ones move less
    const [dx, dz] = dir(H.to(f, foe)), p = far * 7.2 * clamp(mass(f) / mass(foe), .25, 1.8); H.shove(foe, dx * p, dz * p);
  }
  const stagger = (foe, t) => { if (foe.st !== 'down' && foe.st !== 'held' && foe.st !== 'fall' && foe.st !== 'toss' && !(foe.st === 'form' && foe.alt > 1)) { if (foe.st === 'form') { foe.v *= .4; foe.act2 = null; } else { foe.st = 'rest'; foe.t = t; } } };

  /* Beasts can jump at something flying low and pull it down */
  function jump(g, f, foe, i, dt, H, a) {
    a.t -= dt; const p = 1 - a.t / a.len; f.alt = Math.max(0, a.high * Math.sin(Math.PI * clamp(p, 0, 1))); f.v = a.go;
    if (!a.done && p > .25 && p < .75 && H.dist(f, foe) < f.r + foe.r + 1.3 && AIR(foe)) { a.done = true; a.go *= .2; if (strike(g, f, foe, 'medium', H, 0, 1, 'bite', true) && !g.over) { if (foe.st === 'form') drop(g, foe); foe.vx *= .2; foe.vz *= .2; g.ev.push({ t: 'pulled', f, foe }); open(g, foe, f, 'bite', 2.2); } }
    if (a.t <= 0) { f.alt = 0; f.act2 = null; f.v *= .4; g.ev.push({ t: 'landed', f }); }
  }
  function mayJump(g, f, foe, i, H) {
    if (!i.gun || !AIR(foe) || foe.alt > 7.6 || foe.st !== 'form') return false; const lead = .32, x = foe.x + foe.vx * lead, z = foe.z + foe.vz * lead, gap = Math.hypot(x - f.x, z - f.z); if (gap > 7) return false;
    f.face = Math.atan2(x - f.x, z - f.z); f.act2 = { k: 'jump', t: .72, len: .72, high: Math.min(6, foe.alt), go: gap / .36 }; H.warm(g, f, 8); g.ev.push({ t: 'jump', f }); return true;
  }
  function carry(g, f, i) { // pick up a loose car and throw it, where the arena has such things
    const F = g.field; if (!F || !F.near || !F.grab) return false; f.held2 = Math.max(0, (f.held2 || 0) - 1 / 60);
    if (f.carry) { if (i.gun && !f.held2) { F.hurl(f, i.aim); f.held2 = .5; f.act2 = { k: 'snap', t: .35 }; g.ev.push({ t: 'hurl', f }); } return true; }
    if (!i.gun || f.held2 || Math.hypot(foeOf(g, f).x - f.x, foeOf(g, f).z - f.z) < 5) return false; const o = F.near(f); if (!o || o === foeOf(g, f) || !F.grab(f)) return false; f.held2 = .45; g.ev.push({ t: 'pickup', f }); return true;
  }
  function blastOff(g, f, foe, H) { f.blast = false; if (H.dist(f, foe) < f.r + foe.r + 5 * f.c.scale && strike(g, f, foe, 'medium', H, 14, .8, 'blast')) { knock(g, f, foe, 3.4, H); stagger(foe, .7); open(g, foe, f, 'blast', 1.6); } g.ev.push({ t: 'shock', f }); }
  const patch = (g, f, o) => { g.fire.push(Object.assign({ by: f, r: 1, life: 3, id: ++g.id }, o)); };
  const DO = {
    run(g, f, foe, i, dt, k, H) { // T-rex
      const c = f.c, a = f.act2, m = Math.hypot(i.mx, i.mz), top = c.speed * k.top * (f.slow > 0 ? .6 : 1) * f.wade * (f.grip ? .55 : 1);
      let want = m > .1 ? Math.atan2(i.mx, i.mz) : f.face; if (i.ease) { const gap = H.dist(f, foe) - f.r - foe.r; if (m > .1) want = pull(f, foe, want, H); if (a && a.k === 'open' && gap < 3.5 * c.scale && Math.abs(wrap(H.to(f, foe) - f.face)) < 1.4) want = H.to(f, foe); }
      const d = wrap(want - f.face), off = Math.abs(d);
      const spin = Math.min(k.spin / Math.sqrt(c.scale), k.side / Math.max(3, f.v)), turn = clamp(d, -spin * dt, spin * dt); // faster means wider
      if (!a || a.k !== 'roar') f.face = wrap(f.face + turn);
      f.bank += (clamp(turn / dt * f.v / 26, -1, 1) - f.bank) * Math.min(1, dt * 7);
      if (a && a.k === 'jump') { jump(g, f, foe, i, dt, H, a); return; }
      const goal = a && a.k === 'roar' ? 0 : m > .1 ? top * (off > 1.9 ? .15 : off > 1 ? .6 : 1) : 0, rate = goal > f.v ? k.push : k.brake; f.v += clamp(goal - f.v, -rate * dt, rate * dt);
      if (a) {
        a.t -= dt;
        if (a.k === 'open' && a.t <= 0) { // snap
          a.k = 'snap'; a.t = .34; H.warm(g, f, HIT.medium.heat); if (f.st !== 'form') return;
          const far = H.dist(f, foe), to = Math.abs(wrap(H.to(f, foe) - f.face)); g.ev.push({ t: 'snap', f });
          if (far < f.r + foe.r + (a.sure ? 2.6 : 1.5) * c.scale && to < .75 && strike(g, f, foe, 'medium', H, 0, f.broke ? .6 : .8, 'bite') && !g.over && !f.broke && foe.st !== 'down' && foe.alt < .5) {
            foe.act2 = null; if (foe.grip) letGo(g, foe); foe.st = 'held'; foe.t = 1.5; foe.mash = 0; foe.mashDown = true; foe.heldBy = f; f.grip = foe; g.ev.push({ t: 'grip', f, foe });
          }
        } else if (a.k === 'roar' && !a.done && a.t <= .75) {
          a.done = true; g.ev.push({ t: 'roar', f }); const far = H.dist(f, foe) - foe.r;
          if (far < 6 * c.scale && Math.abs(wrap(H.to(f, foe) - f.face)) < .7 && !(foe.safe > 0) && foe.alt < 1.6) { knock(g, f, foe, 3.2, H); stagger(foe, .7); open(g, foe, f, 'roar', 1.3); H.warm(g, foe, 8); g.ev.push({ t: 'cowed', f: foe }); }
        }
        if (a.t <= 0) f.act2 = null;
      }
      if (f.grip) {
        const o = f.grip;
        if (o.st !== 'held' || !i.gun && !i.ease) { letGo(g, f); f.act2 = { k: 'snap', t: .3 }; }
        else { // shake it about at the end of the jaws
          const R = f.r + o.r + .75 * f.c.scale, drag = clamp(mass(f) / mass(o), 0, 1), [dx, dz] = dir(f.face); o.x += (f.x + dx * R - o.x) * Math.min(1, dt * 14 * drag); o.z += (f.z + dz * R - o.z) * Math.min(1, dt * 14 * drag); o.vx = o.vz = 0;
          if (drag < .6) f.v *= 1 - dt * 5; H.warm(g, o, 10 * dt);
        }
      } else if (!f.act2 && f.age > SET) {
        if (i.lance && f.cd2 <= 0 && f.armL > 0) { f.cd2 = SP_AGAIN; f.act2 = { k: 'roar', t: 1.25 }; g.ev.push({ t: 'draw', f, kind: 'roar' }); H.warm(g, f, SP_HEAT); }
        else if (mayJump(g, f, foe, i, H)) return;
        else if (carry(g, f, i)) return;
        else if (i.gun) { f.act2 = { k: 'open', t: .25 * (f === g.b ? 1.7 : 1) }; g.ev.push({ t: 'draw', f, kind: 'bite' }); }
      }
    },
    rail(g, f, foe, i, dt, k, H) { // train
      const c = f.c, m = Math.hypot(i.mx, i.mz), base = c.speed * k.top * (f.slow > 0 ? .75 : 1) * f.wade, top = base * (f.rails > 0 ? 1.35 : 1), stoke = i.gun && f.age > SET;
      let d = m > .1 ? wrap((i.ease ? pull(f, foe, Math.atan2(i.mx, i.mz), H) : Math.atan2(i.mx, i.mz)) - f.face) : 0, wall = false;
      if (i.ease && f.v > 4) { const [dx, dz] = dir(f.face), n = f.v * .75 + 2.5; wall = Math.hypot(f.x + dx * n, f.z + dz * n) > g.radius - 1; if (wall && Math.abs(d) < 2.3) d = (Math.sign(wrap(Math.atan2(-f.x, -f.z) - f.face)) || 1) * 1.6; } // it takes the bend at the wall by itself
      const braking = Math.abs(d) > 2.3 || i.ease && (m <= .1 && !stoke || wall && f.v > 11); f.braking = braking && f.v > 1;
      const w = Math.max(f.v, 2.2) / k.radius * (f.v < 8 ? 1.7 : 1), turn = (braking && !wall ? 0 : clamp(d * 3, -1, 1) * w) + (k.pull || 0) * Math.min(1, f.v / 8); f.turn = (f.turn || 0) + (turn - (f.turn || 0)) * Math.min(1, dt * (i.ease ? 8 : 4)); f.face = wrap(f.face + f.turn * dt);
      f.bank += (clamp(f.turn * f.v / 26, -1, 1) - f.bank) * Math.min(1, dt * 4);
      if (braking) f.v = Math.max(0, f.v - k.brake * dt); else { const pull = k.push * (f.rails > 0 ? 1.7 : 1) * (stoke ? 1.75 : m > .1 ? 1 : .15) * (1.15 - f.v / top); f.v = f.v > top ? Math.max(top, f.v - 5 * dt) : Math.min(top, f.v + pull * dt); if (f.v < 0) f.v = 0; }
      if (braking && f.v < .5) { f.face = wrap(f.face + clamp(d, -(i.ease ? 3 : 1.3) * dt, (i.ease ? 3 : 1.3) * dt)); } // shunts round on the spot, slowly
      f.stoke = stoke; if (stoke) H.warm(g, f, 6 * dt); if (f.st !== 'form') return;
      f.ram = Math.max(0, f.ram - dt);
      if (!f.ram && H.dist(f, foe) < f.r + foe.r + (i.ease ? .9 : .45) && Math.abs(wrap(H.to(f, foe) - f.face)) < (i.ease ? 1.35 : 1.05) && f.v > 2.5 && f.alt < 2 && !out(foe)) {
        const v = f.v, size = v > base * .72 ? 'heavy' : v > base * .4 ? 'medium' : 'light'; f.ram = .9;
        if (foe.safe > 0) H.perfect(g, foe);
        else if (strike(g, f, foe, size, H, 0, 1, 'ram')) { const M = mass(f) / (mass(f) + mass(foe)); knock(g, f, foe, v * .42, H); f.v *= .25 + .6 * M; stagger(foe, .25 + v * .03); if (size !== 'light') { foe.thrown = .55; foe.thrower = f; open(g, foe, f, 'ram', 1.5); } H.warm(g, f, HIT[size].heat); g.ev.push({ t: 'rammed', f, foe, v, size }); }
      }
      if (i.lance && f.cd2 <= 0 && f.armL > 0 && f.age > SET) {
        f.cd2 = SP_AGAIN; H.warm(g, f, SP_HEAT); g.fog.push({ x: f.x, z: f.z, r: 3.4 * c.scale, life: 3 }); g.ev.push({ t: 'steam', f });
        if (H.dist(f, foe) < f.r + foe.r + 2.6 * c.scale && !(foe.safe > 0) && foe.alt < 2) { H.hurt(g, foe, f, 26 * power(f), f.x, f.z, 12); knock(g, f, foe, 2, H); }
      }
    },
    jet(g, f, foe, i, dt, k, H) {
      const c = f.c, m = Math.hypot(i.mx, i.mz), top = c.speed * k.top, low = c.speed * k.low; let want = m > .1 ? Math.atan2(i.mx, i.mz) : f.face;
      if (i.ease) {
        if (m > .1) { want = pull(f, foe, want, H); f.away = false; }
        else { // hands off: it flies at the rival, goes past, and comes round again
          const far = H.dist(f, foe), on = Math.abs(wrap(H.to(f, foe) - f.face)); if (far < 8 && on > .9) f.away = true; if (far > 11) f.away = false; if (!f.away) want = H.to(f, foe);
        }
      }
      const R = Math.hypot(f.x, f.z), out = R - (g.radius - 3), home = Math.atan2(-f.x, -f.z); // past the wall it is allowed to turn wide, then comes back
      if (out > 0) { const d = wrap(home - want); want = wrap(want + d * clamp(out / 5, 0, 1)); }
      const d = wrap(want - f.face), full = k.side / Math.max(f.v, 8); // bank first, then the nose comes round
      f.bank += (clamp(d * 2.2, -1, 1) - f.bank) * Math.min(1, dt * 5.5); f.face = wrap(f.face + (f.bank * full + (k.pull || 0)) * dt);
      if (f.blast) blastOff(g, f, foe, H);
      const goal = Math.abs(f.bank) > .6 ? low + (top - low) * .35 : top; f.v += clamp(goal - f.v, -k.brake * dt, k.push * dt); if (f.age > .5) f.v = Math.max(f.v, low * .9);
      const e = clamp(f.age / 1.1, 0, 1), was = f.alt; f.alt += ((f.duck || k.high * (e * e * (3 - 2 * e))) - f.alt) * Math.min(1, dt * 6); f.climb = (f.alt - was) / dt;
      const far = H.dist(f, foe), on = Math.abs(wrap(H.to(f, foe) - f.face)), lean = clamp(wrap(H.to(f, foe) - f.face), -.16, .16);
      f.lock = clamp(f.lock + (on < (i.ease ? .8 : .6) && far < 36 && far > (i.ease ? 2 : 4) ? dt * (k.lock || 1) / (i.ease ? .6 : .8) : -dt * (i.ease ? .45 : 1.5)), 0, 1); if (f.lock === 1 && !f.locked) { f.locked = true; g.ev.push({ t: 'locked', f }); } if (f.lock < .4) f.locked = false;
      if (f.age > .55) {
        f.cd = Math.max(0, f.cd - dt);
        if (i.gun && !f.cd) {
          f.cd = .1; const a = f.face + lean + (g.rnd() - .5) * .05, [dx, dz] = dir(a), v = 40, ox = (f.side2 = -(f.side2 || 1)) * .55 * c.scale;
          g.shots.push({ id: ++g.id, by: f, x: f.x + dx * f.r + dz * ox, z: f.z + dz * f.r - dx * ox, vx: dx * v, vz: dz * v, r: .2 * Math.pow(c.scale, .7), dmg: 5 * power(f) * KIT[f.key].hit, far: 1, burn: 0, push: 0, slow: 0, home: 0, kind: 'strafe', look: 'tracer', y0: f.alt, pay: 1.3, life: 26 / v, max: 26 / v, way: Math.max(5, Math.min(far, 24)) });
          H.warm(g, f, .5); g.ev.push({ t: 'strafe', f }); if (f.st !== 'form') return;
        }
        f.ask = i.ease && i.lance ? 4 : Math.max(0, (f.ask || 0) - dt); // asked for early, they go the moment it locks
        if ((i.ease ? f.ask > 0 && f.locked : i.lance) && f.cd2 <= 0 && f.armL > 0) {
          f.ask = 0; f.cd2 = SP_AGAIN; const lock = f.locked, out = lock && i.ease ? clamp(wrap(H.to(f, foe) - f.face), -1.2, 1.2) : 0; for (const s of [-1, 1]) { const [dx, dz] = dir(f.face + out + s * .12); g.shots.push({ id: ++g.id, by: f, x: f.x + dz * s * 1.1 * c.scale, z: f.z - dx * s * 1.1 * c.scale, vx: dx * 24, vz: dz * 24, r: .34 * Math.pow(c.scale, .7), dmg: 30 * power(f) * Math.sqrt(KIT[f.key].hit), far: 1, burn: 0, push: 3, slow: 0, home: lock ? (i.ease ? 4.5 : 2.7) : 0, kind: 'missile', look: 'seeker', y0: f.alt, pay: 6, life: i.ease ? 2.4 : 1.9, max: 2.4, way: Math.max(8, far) }); }
          g.ev.push({ t: 'missiles', f, lock }); f.lock = 0; f.locked = false; H.warm(g, f, SP_HEAT);
        }
      }
    },
    car(g, f, foe, i, dt, k, H) { // race car: grips, then slides
      const c = f.c, m = Math.hypot(i.mx, i.mz), top = c.speed * k.top * (f.slow > 0 ? .7 : 1) * f.wade, turbo = i.gun && f.age > SET; let d = m > .1 ? wrap((i.ease ? pull(f, foe, Math.atan2(i.mx, i.mz), H) : Math.atan2(i.mx, i.mz)) - f.face) : 0;
      if (i.ease && f.v > 6) { const [dx, dz] = dir(f.face), n = f.v * .45 + 1.5; if (Math.hypot(f.x + dx * n, f.z + dz * n) > g.radius - 1 && Math.abs(d) < 2.4) d = (Math.sign(wrap(Math.atan2(-f.x, -f.z) - f.face)) || 1) * 1.7; }
      const hard = Math.abs(d) > 1.5 && f.v > 7, w = Math.min(f.v / k.radius * (hard ? 1.35 : 1), 4.6), turn = clamp(d * 3.2, -1, 1) * w + (k.pull || 0) * Math.min(1, f.v / 8); f.turn = (f.turn || 0) + (turn - (f.turn || 0)) * Math.min(1, dt * 10); f.face = wrap(f.face + f.turn * dt);
      const slide = clamp(f.turn * f.v * .0085, -.6, .6) * (hard ? 1.5 : 1); f.drift = (f.drift || 0) + (slide - (f.drift || 0)) * Math.min(1, dt * 5); f.braking = hard; f.bank += (clamp(f.turn * f.v / 40, -1, 1) - f.bank) * Math.min(1, dt * 8);
      const goal = m > .1 || turbo ? top * (turbo ? 1.18 : 1) * (hard ? .55 : 1) : 0; f.v += clamp(goal - f.v, -(hard ? 11 : m > .1 ? 8 : k.brake) * dt, k.push * (turbo ? 1.6 : 1) * (1.2 - f.v / (top * 1.3)) * dt); if (f.v < 2.5 && m > .1) f.face = wrap(f.face + clamp(d, -2.6 * dt, 2.6 * dt));
      f.stoke = turbo; if (turbo) H.warm(g, f, 6 * dt); if (f.st !== 'form') return; f.ram = Math.max(0, f.ram - dt);
      if (!f.ram && H.dist(f, foe) < f.r + foe.r + .4 && Math.abs(wrap(H.to(f, foe) - f.face)) < 1.15 && f.v > 4 && f.alt < 2 && !out(foe)) {
        const v = f.v, size = v > top * .85 ? 'heavy' : v > top * .5 ? 'medium' : 'light'; f.ram = .8; if (foe.safe > 0) H.perfect(g, foe);
        else if (strike(g, f, foe, size, H, 0, size === 'heavy' ? .8 : 1, 'ram')) { knock(g, f, foe, v * .3, H); f.v *= .45; stagger(foe, .2 + v * .02); if (size !== 'light') { foe.thrown = .5; foe.thrower = f; open(g, foe, f, 'ram', 1.4); } H.warm(g, f, HIT[size].heat * .8); g.ev.push({ t: 'rammed', f, foe, v, size }); }
      }
      if (i.lance && f.cd2 <= 0 && f.armL > 0 && f.age > SET) { f.cd2 = SP_AGAIN; H.warm(g, f, SP_HEAT); for (let n = 0; n < 4; n++) rocket(g, f, H, H.to(f, foe) + (n - 1.5) * .34, { kind: 'missile', dmg: 15, speed: 21, home: 3.4, pay: 4, y0: .9, off: (n - 1.5) * .5 }); g.ev.push({ t: 'missiles', f, lock: true }); }
    },
    tank(g, f, foe, i, dt, k, H) { // gun carrier: tracks turn it, the guns turn on their own
      const c = f.c, a = f.act2, dug = a && a.k === 'dig', m = Math.hypot(i.mx, i.mz), aim = i.ease || m < .1 ? H.to(f, foe) : i.aim, want = m > .1 ? Math.atan2(i.mx, i.mz) : Math.abs(wrap(aim - f.face)) > .9 ? aim : f.face, d = wrap(want - f.face), back = m > .1 && Math.abs(d) > 2.2, dd = back ? wrap(d + Math.PI) : d;
      if (!dug) f.face = wrap(f.face + clamp(dd, -k.spin * dt, k.spin * dt) + (k.pull || 0) * dt * (f.v ? 1 : 0)); const top = c.speed * k.top * (f.slow > 0 ? .7 : 1) * f.wade, goal = dug || m < .1 || Math.abs(dd) > 1 ? 0 : top * (back ? -.7 : 1); f.v += clamp(goal - f.v, -k.brake * dt, k.push * dt); f.turn = clamp(dd, -1, 1) * (dug ? 0 : k.spin);
      f.tur = (f.tur || 0) + clamp(wrap(aim + (foe.st === 'dash' ? 0 : 0) - f.face) - (f.tur || 0), -3 * dt, 3 * dt); f.tur = clamp(f.tur, -1.25, 1.25); f.cd = Math.max(0, f.cd - dt); if (a) { a.t -= dt; if (a.t <= 0) f.act2 = null; }
      if (i.gun && !f.cd && f.age > SET) { const lead = Math.min(.45, H.dist(f, foe) / 34), t = H.to(f, { x: foe.x + foe.vx * lead * .8, z: foe.z + foe.vz * lead * .8 }), line = wrap(f.face + f.tur), n = Math.abs(wrap(t - line)) < .3 ? t : line, big = f.power > 0; f.cd = dug ? .4 : .85; f.power = 0; f.side2 = -(f.side2 || 1); rocket(g, f, H, n + (g.rnd() - .5) * .05, { kind: 'shell', dmg: big ? 66 : 40, speed: 34, pay: 11, y0: 1.3, off: f.side2 * .85, push: 4 }); f.kick = .16; H.warm(g, f, dug ? 5 : 7); g.ev.push({ t: 'boom', f }); if (f.st !== 'form') return; }
      if (i.lance && f.cd2 <= 0 && f.armL > 0 && f.age > SET && !a) { f.cd2 = SP_AGAIN + 2; f.act2 = { k: 'dig', t: 3 }; H.warm(g, f, SP_HEAT); g.ev.push({ t: 'dug', f }); }
    },
    wolf(g, f, foe, i, dt, k, H) { // dire wolf
      const c = f.c, a = f.act2, m = Math.hypot(i.mx, i.mz), gap = H.dist(f, foe) - f.r - foe.r; if (a && a.k === 'jump') { jump(g, f, foe, i, dt, H, a); return; }
      let want = m > .1 ? Math.atan2(i.mx, i.mz) : f.face; if (i.ease && m > .1) want = pull(f, foe, want, H); if (a && (a.k === 'open' || a.k === 'lunge') && gap < 9 && Math.abs(wrap(H.to(f, foe) - f.face)) < (i.ease ? 1.5 : .8)) want = H.to(f, foe);
      const d = wrap(want - f.face), off = Math.abs(d), spin = Math.min(k.spin / Math.sqrt(c.scale), k.side / Math.max(3, f.v)) * (a && a.k === 'lunge' ? .5 : 1), turn = clamp(d, -spin * dt, spin * dt); f.face = wrap(f.face + turn); f.bank += (clamp(turn / dt * f.v / 26, -1, 1) - f.bank) * Math.min(1, dt * 8);
      const top = c.speed * k.top * (f.slow > 0 ? .6 : 1) * f.wade * (f.trailT > 0 ? 1.2 : 1), goal = a && a.k === 'lunge' ? 21 : a && a.k === 'open' && a.sure ? f.v : m > .1 ? top * (off > 1.9 ? .15 : off > 1 ? .6 : 1) : 0; f.v += clamp(goal - f.v, -k.brake * dt, (a && a.k === 'lunge' ? 90 : k.push) * dt);
      if (a) { a.t -= dt;
        if (a.k === 'open' && a.t <= 0) { a.k = 'lunge'; a.t = .3; H.warm(g, f, 3); if (f.st !== 'form') return; g.ev.push({ t: 'snap', f }); }
        else if (a.k === 'lunge') { if (!a.done && gap < .5 && Math.abs(wrap(H.to(f, foe) - f.face)) < .9) { a.done = true; if (strike(g, f, foe, 'light', H, f.broke ? 0 : 9, a.sure ? 1.8 : 1.45, 'bite') && !f.broke) { foe.alight = 2; } f.v *= .3; a.t = Math.min(a.t, .1); } if (a.t <= 0) f.act2 = { k: 'snap', t: .16 }; }
        else if (a.t <= 0) f.act2 = null;
      } else if (f.age > SET) { if (i.lance && f.cd2 <= 0 && f.armL > 0) { f.cd2 = SP_AGAIN; f.trailT = 2.4; H.warm(g, f, SP_HEAT); g.ev.push({ t: 'ablaze', f }); } else if (mayJump(g, f, foe, i, H)) return; else if (i.gun) { f.act2 = { k: 'open', t: .1 * (f === g.b ? 2 : 1) }; g.ev.push({ t: 'draw', f, kind: 'bite' }); } }
      if (f.trailT > 0) { f.trailT -= dt; f.drop = (f.drop || 0) - dt; if (f.drop <= 0 && f.v > 3) { f.drop = .11; patch(g, f, { x: f.x, z: f.z, r: .85 * c.scale, life: 3, kind: 'fire' }); } }
    },
    trike(g, f, foe, i, dt, k, H) { // triceratops
      const c = f.c, a = f.act2, m = Math.hypot(i.mx, i.mz), run = a && a.k === 'charge', still = a && (a.k === 'paw' || a.k === 'brace' || a.k === 'daze'); let want = m > .1 ? Math.atan2(i.mx, i.mz) : f.face; if (i.ease && m > .1) want = pull(f, foe, want, H); if (a && (a.k === 'paw' || a.k === 'brace') && (i.ease || f === g.b)) want = H.to(f, foe); if (run && i.ease) want = m > .1 ? want : H.to(f, foe);
      const d = wrap(want - f.face), spin = run ? (i.ease ? 1.05 : .6) : a && a.k === 'daze' ? 0 : k.spin / Math.sqrt(c.scale); const turn = clamp(d, -spin * dt, spin * dt); f.face = wrap(f.face + turn); f.bank += (clamp(turn / dt * f.v / 30, -1, 1) - f.bank) * Math.min(1, dt * 5);
      const top = c.speed * (run ? 2.75 : k.top) * (f.slow > 0 ? .7 : 1) * f.wade, goal = still ? 0 : run ? top : m > .1 ? top * (Math.abs(d) > 1.2 ? .3 : 1) : 0; f.v += clamp(goal - f.v, -k.brake * dt, (run ? 24 : k.push) * dt); if (a) a.t -= dt;
      if (a && a.k === 'paw' && a.t <= 0) { f.act2 = { k: 'charge', t: 1.5 }; H.warm(g, f, 6); g.ev.push({ t: 'charge', f }); if (f.st !== 'form') return; }
      else if (run) { if (H.dist(f, foe) < f.r + foe.r + .5 && Math.abs(wrap(H.to(f, foe) - f.face)) < .9 && !out(foe)) { f.act2 = null; if (strike(g, f, foe, f.v > 11 ? 'heavy' : 'medium', H, 0, f.broke ? .65 : 1, 'horn')) { knock(g, f, foe, 4.5, H); toss(g, foe, f, .55, 1.6); open(g, foe, f, 'horn', 1.6); g.ev.push({ t: 'rammed', f, foe, v: f.v, size: 'heavy' }); } f.v *= .3; } else if (a.t <= 0) { f.act2 = { k: 'daze', t: .3 }; } }
      else if (a && a.t <= 0) f.act2 = null;
      if (!f.act2 && f.age > SET) { if (i.lance && f.cd2 <= 0 && f.armL > 0) { f.cd2 = SP_AGAIN; f.act2 = { k: 'brace', t: 1.5 }; H.warm(g, f, SP_HEAT); g.ev.push({ t: 'braced', f }); } else if (i.gun) { f.act2 = { k: 'paw', t: .3 * (f === g.b ? 1.6 : 1) }; g.ev.push({ t: 'draw', f, kind: 'horn' }); } }
    },
    crawl(g, f, foe, i, dt, k, H) { // spider: any direction, always watching you
      const c = f.c, a = f.act2; if (a && a.k === 'jump') { jump(g, f, foe, i, dt, H, a); [f.wx, f.wz] = dir(f.face).map(n => n * f.v); return; }
      const m = Math.max(1, Math.hypot(i.mx, i.mz)), top = c.speed * k.top * (f.slow > 0 ? .7 : 1) * f.wade * (a ? .5 : 1), n = Math.min(1, dt * 9), gap = H.dist(f, foe) - f.r - foe.r; if (!(a && a.sure)) { f.wx += (i.mx / m * top - f.wx) * n; f.wz += (i.mz / m * top - f.wz) * n; } f.v = Math.hypot(f.wx, f.wz);
      f.face = wrap(f.face + clamp(wrap(H.to(f, foe) - f.face), -k.spin * dt, k.spin * dt)); f.cd = Math.max(0, f.cd - dt);
      if (a) { a.t -= dt; if (a.k === 'open' && a.t <= 0) { a.k = 'snap'; a.t = .3; H.warm(g, f, 4); if (f.st !== 'form') return; g.ev.push({ t: 'snap', f }); if (gap < 1.7 * c.scale && strike(g, f, foe, 'medium', H, 8, .75, 'bite')) { foe.slow = Math.max(foe.slow, 1.2); knock(g, f, foe, 1, H); } } else if (a.t <= 0) f.act2 = null; }
      else if (f.age > SET) {
        if (i.lance && f.cd2 <= 0 && f.armL > 0) { f.cd2 = SP_AGAIN; H.warm(g, f, SP_HEAT); const L = Math.min(.5, gap / 20); patch(g, f, { x: foe.x + foe.vx * L, z: foe.z + foe.vz * L, r: 3 * Math.pow(c.scale, .5), life: 5.5, wait: .55, kind: 'web', fx: f.x, fz: f.z }); g.ev.push({ t: 'web', f }); }
        else if (mayJump(g, f, foe, i, H)) return;
        else if (i.gun && gap < 1.4 * c.scale) { f.act2 = { k: 'open', t: .16 * (f === g.b ? 1.8 : 1) }; g.ev.push({ t: 'draw', f, kind: 'bite' }); }
        else if (i.gun && !f.cd) { f.cd = .5; rocket(g, f, H, H.to(f, { x: foe.x + foe.vx * .2, z: foe.z + foe.vz * .2 }), { kind: 'wire', dmg: 15, speed: 27, slow: 1.1, pay: 5, y0: .9 }); H.warm(g, f, 2.5); g.ev.push({ t: 'spit', f }); }
      }
    },
    copter(g, f, foe, i, dt, k, H) { // helicopter: tilts to move
      const c = f.c, m = Math.max(1, Math.hypot(i.mx, i.mz)), top = c.speed * k.top, px = f.wx, pz = f.wz, ax = clamp(i.mx / m * top - f.wx, -k.push * dt, k.push * dt), az = clamp(i.mz / m * top - f.wz, -k.push * dt, k.push * dt); f.wx += ax; f.wz += az; const R = Math.hypot(f.x, f.z); if (R > g.radius - 1) { f.wx -= f.x / R * 30 * dt; f.wz -= f.z / R * 30 * dt; }
      f.ax = (f.ax || 0) + ((f.wx - px) / dt / k.push - (f.ax || 0)) * Math.min(1, dt * 5); f.az = (f.az || 0) + ((f.wz - pz) / dt / k.push - (f.az || 0)) * Math.min(1, dt * 5); f.v = Math.hypot(f.wx, f.wz); f.face = wrap(f.face + clamp(wrap(H.to(f, foe) - f.face), -k.spin * dt, k.spin * dt)); if (f.blast) blastOff(g, f, foe, H);
      const e = clamp(f.age / 1.1, 0, 1), was = f.alt; f.alt += ((f.duck || k.high * (e * e * (3 - 2 * e))) - f.alt) * Math.min(1, dt * 5); f.climb = (f.alt - was) / dt; const gap = H.dist(f, foe), on = Math.abs(wrap(H.to(f, foe) - f.face)); f.cd = Math.max(0, f.cd - dt);
      if (f.age > .7) {
        if (i.gun && !f.cd) { f.cd = .42; f.side2 = -(f.side2 || 1); const L = Math.min(.5, gap / 26); rocket(g, f, H, on < .5 && gap > 4 ? H.to(f, { x: foe.x + foe.vx * L * .8, z: foe.z + foe.vz * L * .8 }) : f.face, { kind: 'rocket', dmg: 21, speed: 26, pay: 6, y0: f.alt, off: f.side2 * .8, way: Math.max(5, gap), over: gap < 4 }); H.warm(g, f, 2.5); g.ev.push({ t: 'spit', f }); if (f.st !== 'form') return; }
        if (i.lance && f.cd2 <= 0 && f.armL > 0) { f.cd2 = SP_AGAIN; H.warm(g, f, SP_HEAT); g.ev.push({ t: 'downdraft', f }); for (const s of g.shots) if (s.by === foe && Math.hypot(s.x - f.x, s.z - f.z) < 9) s.life = 0; if (gap < 7.5 * c.scale && !(foe.safe > 0) && !under(foe)) { knock(g, f, foe, 5, H); foe.thrown = .6; foe.thrower = f; stagger(foe, .6); H.warm(g, foe, 9); open(g, foe, f, 'wind', 1.6); } }
      }
    },
    swim(g, f, foe, i, dt, k, H) { // shark: under the floor, with only its fin showing
      const c = f.c, a = f.act2, m = Math.hypot(i.mx, i.mz), gap = H.dist(f, foe) - f.r - foe.r;
      if (a && a.k === 'breach') {
        a.t -= dt; const p = clamp(1 - a.t / a.len, 0, 1); f.alt = 2.7 * c.scale * Math.sin(Math.PI * p); f.deep = p < .12 || p > .9 ? .6 : 0; f.v = a.go; if (!a.out && p > .12) { a.out = true; g.ev.push({ t: 'breach', f }); }
        if (!a.done && p > .15 && p < .9 && gap < .5) { a.done = true; a.go *= .5; const w = foe.alt > 4.8; if (!w && strike(g, f, foe, 'medium', H, 0, f.broke ? .8 : 1, 'leap', AIR(foe))) { knock(g, f, foe, 2.6, H); stagger(foe, .45); open(g, foe, f, 'leap', 1.5); if (foe.st === 'form' && AIR(foe)) drop(g, foe); } }
        if (a.t <= 0) { f.alt = 0; f.deep = 1; f.act2 = null; f.cd = .7; g.ev.push({ t: 'splash', f }); } return;
      }
      let want = m > .1 ? Math.atan2(i.mx, i.mz) : f.face; if (i.ease && m > .1) want = pull(f, foe, want, H); const d = wrap(want - f.face), w = Math.min(Math.max(f.v, 3) / k.radius, 4), turn = clamp(d * 4, -1, 1) * w; f.turn = (f.turn || 0) + (turn - (f.turn || 0)) * Math.min(1, dt * 7); f.face = wrap(f.face + f.turn * dt); f.bank += (clamp(f.turn / 4, -1, 1) - f.bank) * Math.min(1, dt * 6);
      const top = c.speed * k.top; f.v += clamp((m > .1 ? top : top * .25) - f.v, -k.brake * dt, k.push * dt); f.deep = Math.min(1, f.deep + dt * 3.2); if (f.deep > .5 && !f.wet) { f.wet = true; g.ev.push({ t: 'splash', f }); } f.cd = Math.max(0, f.cd - dt);
      if (f.age > SET && !f.cd) {
        if (i.gun) { const near = gap < 9 && Math.abs(wrap(H.to(f, foe) - f.face)) < (i.ease ? 1.6 : 1); if (near) f.face = H.to(f, { x: foe.x + foe.vx * .35, z: foe.z + foe.vz * .35 }); f.act2 = { k: 'breach', t: .85, len: .85, go: near ? clamp((gap + 1) * 2.1, 5, 19) : 10 }; H.warm(g, f, HIT.medium.heat); f.wet = false; }
        else if (i.lance && f.cd2 <= 0 && f.armL > 0) { f.cd2 = SP_AGAIN; H.warm(g, f, SP_HEAT); for (const s of [-1, 1]) rocket(g, f, H, H.to(f, foe) + s * .5, { kind: 'torp', dmg: 28, speed: 15, home: 2.9, pay: 6, y0: .05, off: s * .8, life: 2.8 }); g.ev.push({ t: 'torps', f }); }
      }
    }
  };
  function rocket(g, f, H, a, o) { const c = f.c, [dx, dz] = dir(a), n = o.off || 0, s = Math.pow(c.scale, .7), life = o.life || 2; g.shots.push({ id: ++g.id, by: f, x: f.x + dx * f.r + Math.cos(f.face) * n * c.scale, z: f.z + dz * f.r - Math.sin(f.face) * n * c.scale, vx: dx * o.speed, vz: dz * o.speed, r: (o.kind === 'shell' ? .32 : .28) * s, dmg: o.dmg * power(f) * (KIT[f.key].hit || 1), far: 1, burn: 0, push: o.push || 0, slow: o.slow || 0, home: o.home || 0, kind: o.kind, look: 'seeker', y0: o.y0, pay: o.pay, life, max: life, way: o.way || Math.max(4, H.dist(f, foeOf(g, f))), over: o.over }); }
  function toss(g, o, by, len, high) { if (o.st === 'down' || g.over) return; if (o.st === 'form') { o.act2 = null; o.v = 0; letGo(g, o); } o.st = 'toss'; o.t = o.len = len; o.high = high; o.thrown = len + .3; o.thrower = by; }

  /* Moves f through the states that belong here. Returns true if it did, so sim.js leaves this mech alone this step. */
  function drive(g, f, foe, i, dt, H) {
    const c = f.c, k = KIT[f.key] || {}; f.cd2 = Math.max(0, (f.cd2 || 0) - dt); f.took = Math.max(0, (f.took || 0) - dt * c.hull * .035); f.said = Math.max(0, (f.said || 0) - dt); f.power = Math.max(0, (f.power || 0) - dt); if (f.open && (f.open.t -= dt) <= 0) f.open = null;
    if (f.st !== 'form' && f.st !== 'leap') { f.deep = 0; f.trailT = 0; f.wet = false; }
    if (f.lx !== undefined && ['form', 'toss', 'leap'].includes(f.st) && (f.alt < 4 || g.field && g.field.w)) { // an arena moved or stopped it since the last step
      const ex = f.x - f.lx, ez = f.z - f.lz, e = Math.hypot(ex, ez), v = Math.hypot(f.vx, f.vz); if (e > .004 && e < 3 && H.dist(f, foe) > f.r + foe.r + .3 && v > 3 && -(ex * f.vx + ez * f.vz) / e / v > .35 && e > v * dt * .3) bump(g, f, ex / e, ez / e, H); }
    f.lx = undefined;
    if (f.st === 'toss') { f.t -= dt; const p = clamp(1 - f.t / f.len, 0, 1); f.alt = f.high * Math.sin(Math.PI * p); f.vx *= .97; f.vz *= .97; if (f.t <= 0) { f.alt = 0; f.st = 'rest'; f.t = .4; g.ev.push({ t: 'landed', f }); } return move(g, f, dt, H); }
    if (f.st === 'held') {
      const e = f.heldBy; f.t -= dt; f.vx = f.vz = 0; if (i.dash && !f.mashDown) f.mash++; f.mashDown = i.dash;
      if (f === g.b && g.rnd() < dt * 1.3 * g.level.dodge * 2) f.mash = 9;
      if (f.mash >= 3 || f.t <= 0 || !e || e.grip !== f || e.st !== 'form') { if (e && e.grip === f) { e.grip = null; e.act2 = { k: 'snap', t: .45 }; } f.heldBy = null; f.st = 'rest'; f.t = .12; g.ev.push({ t: 'free', f }); }
      return true;
    }
    if (f.st === 'down' && f.alt > 0) { f.fallv = (f.fallv || 0) + 22 * dt; f.alt = Math.max(0, f.alt - f.fallv * dt); if (!f.alt) { f.fallv = 0; g.ev.push({ t: 'landed', f, hard: true }); } }
    if (f.st === 'form') {
      f.age += dt; f.tired = Math.max(0, f.tired - dt); f.slow = Math.max(0, f.slow - dt); f.busy = Math.max(0, f.busy - dt);
      H.warm(g, f, (flies(k) ? k.kind === 'jet' ? FLYHEAT : 8 : HEAT) * dt); if (f.st !== 'form') { letGo(g, f); return true; }
      if (i.slam && f.age > SET && !f.tired && f.age > (flies(k) ? .8 : 0) && !(f.act2 && ['jump', 'breach', 'daze'].includes(f.act2.k))) { leap(g, f, foe, i, H); return true; }
      if ((!i.form || i.ease && f.heat > 94) && f.age > SET && !(f.act2 && ['jump', 'breach'].includes(f.act2.k)) && !(k.kind === 'jet' && Math.hypot(f.x, f.z) > g.radius - f.r - 1)) { rise(g, f); return true; } // a jet comes back over the floor before it lands
      DO[k.kind](g, f, foe, i, dt, worn(f, i.ease ? k.easy : k), H);
      const low = f.act2 && ['jump', 'breach', 'charge'].includes(f.act2.k);
      if (f.st === 'form') { if (k.kind === 'crawl' || k.kind === 'copter') { f.vx = f.wx; f.vz = f.wz; } else { const [dx, dz] = dir(f.face - (k.kind === 'car' ? f.drift || 0 : 0)); f.vx = dx * f.v; f.vz = dz * f.v; } if (flies(k) && f.took > c.hull * (k.kind === 'jet' ? .12 : .14)) drop(g, f); if (!flies(k) && !low) air(g, f, foe, dt, H); }
      return move(g, f, dt, H);
    }
    if (f.st === 'rise') {
      f.t -= dt; const p = Math.max(0, f.t / f.len); f.alt = f.fell0 * p * p * (3 - 2 * p); f.vx *= Math.exp(-dt * 4.2); f.vz *= Math.exp(-dt * 4.2);
      if (f.t <= 0) { f.st = 'free'; f.alt = 0; if (f.fell0 > 1) g.ev.push({ t: 'landed', f }); }
      return move(g, f, dt, H);
    }
    if (f.st === 'fall') {
      f.fallv += 20 * dt; f.alt -= f.fallv * dt; f.spinout = (f.spinout || 0) + dt * 5; const [hx, hz] = dir(Math.atan2(-f.x, -f.z)), out = Math.hypot(f.x, f.z) > g.radius - f.r; if (out) { f.vx += hx * 60 * dt; f.vz += hz * 60 * dt; }
      if (f.alt <= 0) { f.alt = 0; f.spinout = 0; f.st = 'rise'; f.fell0 = 0; f.t = f.len = 1.3; H.hurt(g, f, foe, 26, f.x + 1, f.z, 0); g.ev.push({ t: 'landed', f, hard: true }); }
      return move(g, f, dt, H);
    }
    if (f.st === 'leap') { // the rising slam: stand up straight into it, carrying the speed
      f.t -= dt; const p = 1 - Math.max(0, f.t / f.len); f.alt = f.fell0 * (1 - p * p);
      if (f.fell0 < 1) {
        if (!f.hitDone && H.dist(f, foe) < f.r + foe.r + .6 && !out(foe)) { f.hitDone = true; land(g, f, foe, H, f.boost, 'fist'); f.vx *= .2; f.vz *= .2; f.t = Math.min(f.t, .12); }
      } else if (f.t <= 0) { g.ev.push({ t: 'shock', f }); if (H.dist(f, foe) < f.r + foe.r + 2.8 * c.scale && !under(foe)) { f.hitDone = true; land(g, f, foe, H, f.boost, 'shock'); } }
      if (f.t <= 0 && f.st === 'leap') { f.alt = 0; f.st = 'rise'; f.fell0 = 0; f.t = f.len = (f.hitDone ? .22 : c.slam.rest * 1.5); }
      return move(g, f, dt, H);
    }
    return false;
  }
  /* Off a ramp: it flies with the speed it had, and lands with its weight */
  function air(g, f, foe, dt, H) {
    if (f.hop) { const h = f.hop; h.v -= 20 * dt; f.alt += h.v * dt; h.time += dt; if (f.alt <= 0) { f.alt = 0; f.hop = null; g.ev.push({ t: 'landed', f, hard: h.v < -7 }); if (H.dist(f, foe) < f.r + foe.r + .9 && !out(foe) && strike(g, f, foe, 'heavy', H, 0, 1.15, 'dive')) { knock(g, f, foe, 5, H); stagger(foe, .8); open(g, foe, f, 'dive', 1.6); g.ev.push({ t: 'crushed', f, foe }); } } }
  }
  const launch = (g, f, up) => { if (f.hop || f.st !== 'form' || f.alt > .4 || flies(KIT[f.key])) return false; f.hop = { v: up, time: 0 }; f.alt = .01; g.ev.push({ t: 'ramp', f }); return true; };
  function leap(g, f, foe, i, H) {
    const c = f.c, k = KIT[f.key], v = f.v; H.warm(g, f, c.slam.heat); if (f.st !== 'form') return; f.tired = c.slam.again;
    if (f.grip) { // stand up with it in the jaws and throw it
      const o = f.grip, far = 8; letGo(g, f); knock(g, f, o, far, H); toss(g, o, f, .8, 3); open(g, o, f, 'throw', 1.7); H.hurt(g, o, f, c.slam.dmg * .7, f.x, f.z, 0); H.vent(g, f, c.slam.vent); f.st = 'rise'; f.fell0 = 0; f.t = f.len = .34; g.ev.push({ t: 'throw', f, foe: o }); return;
    }
    f.st = 'leap'; f.hop = null; f.deep = 0; f.hitDone = false; f.fell0 = f.alt; f.act2 = null; f.boost = 1 + clamp(v / 20, 0, 1.1) * .95;
    if (f.alt > 1) { // dive: come down on them if they are in reach
      const far = clamp(H.dist(f, foe) - .6 * foe.r, 5, 13), a = Math.abs(wrap(H.to(f, foe) - f.face)) < .9 ? H.to(f, foe) : f.face; f.face = a; f.t = f.len = .55; const [dx, dz] = dir(a); let x = f.x + dx * far, z = f.z + dz * far; const R = Math.hypot(x, z), L = g.radius - f.r; if (R > L) { x *= L / R; z *= L / R; } f.vx = (x - f.x) / f.t; f.vz = (z - f.z) / f.t; f.mark = { x, z };
    } else { const a = f.face + clamp(wrap(i.aim - f.face), -.5, .5), s = Math.max(c.slam.speed * .8, v * 1.15); f.face = a; const [dx, dz] = dir(a); f.vx = dx * s; f.vz = dz * s; f.t = f.len = .42; f.mark = null; }
    g.ev.push({ t: 'leap', f, v });
  }
  function land(g, f, foe, H, boost, how) {
    if (foe.safe > 0) { H.perfect(g, foe); return; }
    boost *= follow(g, f, foe, how === 'shock' ? 'dive' : 'slam'); knock(g, f, foe, 2.4 * Math.min(boost, 2.4), H); stagger(foe, .35); if (how === 'shock') open(g, foe, f, 'dive', 1.4); f.stat.slams++; g.ev.push({ t: 'slamhit', f, foe, how, boost }); H.hurt(g, foe, f, f.c.slam.dmg * boost, (f.x + foe.x) / 2, (f.z + foe.z) / 2, f.c.slam.burn); H.vent(g, f, f.c.slam.vent);
  }
  function move(g, f, dt, H) {
    const px = f.x, pz = f.z; f.x += (f.vx + f.px) * dt; f.z += (f.vz + f.pz) * dt; f.px *= .88; f.pz *= .88; void px; void pz;
    if (f.alt > 1.6 && f.st !== 'rise') { const R = Math.hypot(f.x, f.z), L = g.radius + 13; if (R > L) { f.x *= L / R; f.z *= L / R; } } else H.keep(g, f);
    f.lx = f.x; f.lz = f.z; return true;
  }
  /* The floor's wall or a pillar stopped it. nx, nz points back into the open */
  function bump(g, f, nx, nz, H) {
    if (f.st === 'form') {
      const into = -(f.vx * nx + f.vz * nz); if (into <= 0) return;
      if (f.act2 && f.act2.k === 'charge') { f.act2 = { k: 'daze', t: .9 }; f.v = 0; f.vx = nx * 2; f.vz = nz * 2; g.ev.push({ t: 'crash', f, v: into }); }
      else if (KIT[f.key].kind === 'crawl' || KIT[f.key].kind === 'copter') { f.wx += nx * into; f.wz += nz * into; }
      else if (f.key === 'piston' && into > 9) { f.v = 0; f.vx = nx * 3; f.vz = nz * 3; letGo(g, f); f.st = 'rise'; f.fell0 = 0; f.t = f.len = 1.15; H.hurt(g, f, null, into * 2.2 * power(f), f.x - nx, f.z - nz, 0); g.ev.push({ t: 'crash', f, v: into }); }
      else f.v = Math.max(0, f.v - into * (into > f.v * .7 ? .8 : .12)); // glancing it only scrapes speed off
    } else if (f.thrown > 0) { const by = f.thrower; f.thrown = 0; H.hurt(g, f, by, 24 * (by ? power(by) : 1), f.x - nx, f.z - nz, 0); if (by) open(g, f, by, 'wall', 1.5); if (['rest', 'free', 'toss'].includes(f.st)) { f.st = 'rest'; f.t = .7; f.alt = 0; } g.ev.push({ t: 'crash', f, v: 12, thrown: true }); }
  }
  function step(g, dt, H) {
    if (g.field && g.field.w) for (const f of [g.a, g.b]) if (f.body) { if (f.body.y0 === undefined) f.body.y0 = f.body.position.y; f.body.position.y = f.body.y0 + (f.alt || 0) - ((f.deep || 0) > .5 ? 9 : 0); } // up in the air it only meets what is up there
    for (const f of [g.a, g.b]) { f.thrown = Math.max(0, (f.thrown || 0) - dt); if (f.alight > 0) { f.alight -= dt; H.warm(g, f, 5 * dt); } }
    for (const p of g.fire) { if (p.wait > 0) { p.wait -= dt; if (p.wait <= 0) g.ev.push({ t: 'netted', f: p.by, x: p.x, z: p.z, r: p.r }); continue; } p.life -= dt; const f = foeOf(g, p.by); if (out(f) || f.alt > .8 || Math.hypot(f.x - p.x, f.z - p.z) > p.r + f.r * .5) continue; if (p.kind === 'web') { if (!f.slow) g.ev.push({ t: 'slow', f }); f.slow = Math.max(f.slow, .4); } else { H.warm(g, f, 13 * dt); if (!(p.by.burned > 0)) { p.by.burned = .4; H.hurt(g, f, p.by, 5 * power(p.by), f.x, f.z, 0); if (g.over) return; } } }
    for (const f of [g.a, g.b]) f.burned = Math.max(0, (f.burned || 0) - dt); g.fire = g.fire.filter(p => p.life > 0);
    for (const c of g.fog) { c.life -= dt; c.r += dt * .5; } g.fog = g.fog.filter(c => c.life > 0);
  }
  // steam between two mechs spoils the aim
  const blind = (g, a, b) => g.fog.some(c => { const dx = b.x - a.x, dz = b.z - a.z, L = dx * dx + dz * dz || 1, t = clamp(((c.x - a.x) * dx + (c.z - a.z) * dz) / L, 0, 1); return Math.hypot(a.x + dx * t - c.x, a.z + dz * t - c.z) < c.r; });

  /* ---- A computer pilot. i is what it was going to do as a robot; returns the input to use instead ---- */
  function think(g, me, foe, i, dt, H) {
    if (!can(me)) return i; const k = KIT[me.key], M = me.mind || (me.mind = { wait: 1.5 + g.rnd() * 2, side: 1 }), d = H.dist(me, foe), L = g.level; M.wait -= dt;
    const set = (a, n = 1) => { const [x, z] = dir(a); i.mx = x * n; i.mz = z * n; }, good = foe.st === 'form' && KIT[foe.key] && BEATS[k.cls].includes(KIT[foe.key].cls), bad = foe.st === 'form' && KIT[foe.key] && BEATS[KIT[foe.key].cls].includes(k.cls);
    if (me.st === 'free' || me.st === 'dash') {
      if (M.go) { i.form = true; if (me.st === 'free') M.go = (M.go -= dt) > 0 ? M.go : 0; return i; }
      if (me.st === 'free' && i.dash && ['slamwind', 'slam', 'lance'].includes(foe.st) && me.heat < 62 && g.rnd() < L.dodge * .45) { i.form = true; M.go = .5; M.stay = 4 + g.rnd() * 3; M.far = false; return i; } // slips it and answers
      if (me.st === 'free' && me.heat < 48 && (M.wait <= 0 || good && M.wait < 2 || foe.open && foe.open.by === me)) {
        const hurtArm = Math.min(me.armL / me.c.arm, me.armR / me.c.arm) < .35, keen = (foe.open && foe.open.by === me ? 6 : foe.st === 'down' ? 3 : d > 14 ? 2.2 : hurtArm ? 2 : me.armR <= 0 && me.armL <= 0 ? 5 : 1.6) * (good ? 4 : bad ? .3 : 1);
        if (g.rnd() < keen * dt / L.think) { const n = { mx: 0, mz: 0, aim: i.aim, gun: false, lance: false, fan: false, slam: false, dash: true, override: false, form: true }, a = H.to(me, foe) + (k.cls === 'beast' ? 0 : (g.rnd() - .5) * 1.6); [n.mx, n.mz] = dir(a); M.go = .4; M.stay = (k.kind === 'run' ? 4.5 : 5.5) + g.rnd() * 3.5; M.far = false; return n; }
      }
      return i;
    }
    if (me.st !== 'form') { if (me.st === 'rise') M.wait = (2 + g.rnd() * 2.5) * L.think; M.go = 0; return i; }
    M.go = 0; const n = { mx: 0, mz: 0, aim: H.to(me, foe), gun: false, lance: false, fan: false, slam: false, dash: false, override: false, form: true };
    i = n; const t = H.to(me, foe), off = Math.abs(wrap(t - me.face)), gap = d - me.r - foe.r, late = g.rnd() < dt * 5 / L.think; M.stay -= dt * (bad ? 2 : 1); const done = (M.stay < 0 || me.heat > (foe.st === 'down' ? 90 : 84)) && !me.grip; M.turn = (M.turn || 2) - dt; if (M.turn < 0) { M.turn = 1.2 + g.rnd() * 2; M.side = -M.side; }
    const [fx, fz] = dir(me.face), over = n => Math.hypot(me.x + fx * n, me.z + fz * n) > g.radius - 1, ring = want => { const r = clamp((d - want) / 3, -1, 1), [ax, az] = dir(t), [bx, bz] = dir(t + Math.PI / 2 * M.side); i.mx = ax * r + bx * .8; i.mz = az * r + bz * .8; };
    if (k.kind === 'run' || k.kind === 'wolf') {
      const lead = clamp(gap / 14, 0, .6); set(Math.atan2(foe.x + foe.vx * lead - me.x, foe.z + foe.vz * lead - me.z)); if (gap < .2 && off < .3) { i.mx *= .2; i.mz *= .2; }
      if (me.grip) { i.gun = true; const R = Math.hypot(me.x, me.z); if (R > 4) set(Math.atan2(me.x, me.z)); if (foe.t < .75) i.slam = true; }
      else { if (gap < (k.kind === 'run' ? 1.9 * me.c.scale : 4.5) && off < .5) i.gun = true; if (AIR(foe) && gap < 5) i.gun = g.rnd() < .04; if (k.kind === 'run' ? gap < 6 && off < .5 && ['slamwind', 'lance'].includes(foe.st) && g.rnd() < L.dodge * .12 : gap < 7 && late) i.lance = true; if (foe.alt > 1.6 && gap > 8 && M.stay < 2) i.form = false; }
      if (k.kind === 'wolf' && gap < 3 && !me.act2 && (M.turn > 1)) ring(6);
    } else if (k.kind === 'rail' || k.kind === 'car') {
      const car = k.kind === 'car', lead = clamp(gap / Math.max(6, me.v), 0, .9); let a = Math.atan2(foe.x + foe.vx * lead - me.x, foe.z + foe.vz * lead - me.z);
      const ahead = over(me.v * (car ? .6 : 1.25) + (car ? 2 : 4)), wall = !car && me.v > 8 && over(me.v * me.v / 18 + 3.5); // see the wall coming
      if (M.past && gap > (car ? 9 : 13)) M.past = false; if (off > 1.3 && gap < (car ? 6 : 9)) M.past = true; if (M.past) a = me.face; if (ahead) { const s = Math.sign(wrap(Math.atan2(-me.x, -me.z) - me.face)) || 1; a = me.face + s * 1.2; } if (wall) a = me.face + Math.PI;
      set(a); i.gun = !ahead && off < .5 && me.heat < 70; i.lance = car ? gap < 14 && gap > 3 && late : gap < 2.2 && off > .9 && g.rnd() < .08; if (gap < 5 && off < .25 && me.v > 12 && g.rnd() < .05) i.slam = true;
    } else if (k.kind === 'trike') { set(t); if (gap < 2.5 && !me.act2 && off < .4) set(t + Math.PI); i.gun = off < .22 && gap > 1.5 && gap < 14 && !AIR(foe); i.lance = gap > 5 && foe.st === 'lance' && late; if (AIR(foe) && gap < 9 && late) i.lance = true; }
    else if (k.kind === 'tank') { ring(12); i.gun = Math.abs(wrap(t - me.face - (me.tur || 0))) < .16 && me.heat < 78; i.lance = gap > 6 && me.heat < 40 && late; if (gap < 2.5 && off < .6 && late) i.slam = true; }
    else if (k.kind === 'crawl') { ring(M.stay % 3 < 1.2 ? 2 : 7.5); i.gun = off < .4 && gap < 15 && me.heat < 76; i.lance = gap > 2 && gap < 12 && late; }
    else if (k.kind === 'copter') { ring(9); i.gun = off < .2 && gap < 18 && me.heat < 78; i.lance = gap < 5 && late; if (me.age > 2.5 && gap < 8 && me.heat > 45 && g.rnd() < .02) i.slam = true; }
    else if (k.kind === 'swim') { if (gap < 2 || M.past) { M.past = gap < 6; set(me.face + .5 * M.side); if (over(3)) set(Math.atan2(-me.x, -me.z)); } else set(Math.atan2(foe.x + foe.vx * .4 - me.x, foe.z + foe.vz * .4 - me.z)); i.gun = gap < 6 && gap > .8 && off < .6 && foe.alt < 4 && g.rnd() < .12; i.lance = gap > 6 && late; }
    else {
      if (gap < 4 || gap < 9 && off > 1.2) M.far = true; if (gap > 17 || (M.far && Math.hypot(me.x, me.z) > g.radius + 2)) M.far = false; set(M.far ? me.face : t); if (M.stay < 0 && M.far === false && gap > 12 && me.cd2 <= 0 && me.heat < 80) M.stay = .1;
      i.gun = off < .22 && gap < 22; i.lance = !!me.locked && me.cd2 <= 0; if (me.age > 2.5 && gap < 9 && off < .5 && (me.heat > 40 || foe.open && foe.open.by === me) && g.rnd() < .03) i.slam = true;
    }
    if (done) { i.form = false; i.gun = i.lance = false; if (gap < 4 && off < .5 && !flies(k)) { i.form = true; i.slam = true; } }
    return i;
  }
  /* What a robot should do about a rival in its other form: step off a train's line, and so on */
  function wary(g, me, foe, i, dt, H) {
    if (me.st !== 'free' || foe.st !== 'form' || foe.alt > 1) return i; const gap = H.dist(me, foe) - me.r - foe.r, off = Math.abs(wrap(H.to(foe, me) - foe.face)), k = KIT[foe.key], a = foe.act2;
    const danger = k.kind === 'rail' || k.kind === 'car' || a && a.k === 'charge' ? off < .3 && gap < foe.v * .42 && foe.v > 7 : k.kind === 'swim' ? gap < 3.5 && off < .5 : a && (a.k === 'open' || a.k === 'lunge') && gap < 2.6 && off < .8;
    if (danger && !me.saw) { me.saw = .8; if (g.rnd() < g.level.dodge * 1.25 && me.heat < 85) { const s = g.rnd() < .5 ? 1 : -1; [i.mx, i.mz] = dir(H.to(foe, me) + s * 1.5); i.dash = true; i.form = can(me) && me.heat < 55 && g.rnd() < .3; if (i.form && me.mind) { me.mind.go = .5; me.mind.stay = 4; } i.gun = i.lance = i.slam = false; } } me.saw = Math.max(0, (me.saw || 0) - dt); return i;
  }
  /* Is something heavy about to land on f? The change button lights up while it is worth pressing */
  function warn(g, f) {
    const foe = foeOf(g, f), gap = Math.hypot(foe.x - f.x, foe.z - f.z) - f.r - foe.r; if (!can(f) || f.st !== 'free') return false; if ((foe.st === 'slamwind' && foe.t < .3 || foe.st === 'slam') && gap < 8) return true;
    if (g.shots.some(s => s.by === foe && (s.kind === 'lance' || s.kind === 'missile' || s.kind === 'shell') && Math.hypot(s.x - f.x, s.z - f.z) < f.r + Math.hypot(s.vx, s.vz) * .32)) return true;
    if (foe.st !== 'form' || out(foe)) return false; const off = Math.abs(wrap(Math.atan2(f.x - foe.x, f.z - foe.z) - foe.face)), a = foe.act2; return off < .4 && foe.v > 8 && gap < foe.v * .35 || !!a && (a.k === 'open' || a.k === 'lunge') && gap < 4;
  }

  const api = { RIVAL, MINE, KIT, HIT, BEATS, can, warn, open, follow, turning, slip, took, guard, bounce, shotAt, launch, out, under, edge, AIR, enter, drive, letGo, bump, step, blind, think, wary, mass, wrap, clamp };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Forms = api;
})(typeof self !== 'undefined' ? self : this);

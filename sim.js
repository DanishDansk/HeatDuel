/* Heat Duel: fight rules only, no drawing. Runs in the browser and in Node.
   Angles: 0 faces +z, direction = (sin a, cos a). */
(function (root) {
  'use strict';
  const F = typeof module !== 'undefined' && module.exports ? require('./forms.js') : root.Forms; // the vehicle and beast forms

  /* ---- Weapons. Every mech picks one of each. Distances are metres, times are seconds. ----
     n shots over an arc, burn = extra heat for whoever is hit, home = how hard a shot turns, push = shoves back, slow = seconds of slower walking, far = damage left at long range */
  const GUNS = { // right arm, hold to fire
    cannon: { name: 'Gun', every: .13, heat: 2.7, dmg: 9, speed: 32, r: .24, spread: .035, far: .35, range: 7.5 },
    needle: { name: 'Needle gun', every: .085, heat: 1.7, dmg: 5.6, speed: 40, r: .17, spread: .05, far: .35, range: 8 },
    scatter: { name: 'Scatter gun', every: .5, heat: 9.5, dmg: 8.5, n: 5, arc: .4, speed: 30, r: .21, spread: .02, far: .12, range: 5.5 },
    heavy: { name: 'Heavy gun', every: .55, heat: 11, dmg: 40, speed: 25, r: .42, spread: .02, far: .7, range: 8.5 },
    flame: { name: 'Flamethrower', every: .075, heat: 1.5, dmg: 3.6, burn: .55, speed: 17, r: .36, spread: .13, far: 1, life: .62, range: 5.5 },
    hose: { name: 'Water cannon', every: .09, heat: 1.1, dmg: 3.9, push: 1.1, speed: 24, r: .32, spread: .09, far: 1, life: .5, range: 6.5 },
    glue: { name: 'Concrete', every: .42, heat: 8.5, dmg: 10, slow: 1, n: 3, arc: .3, speed: 23, r: .32, spread: .03, far: .4, range: 6.5 }
  };
  const SPECIALS = { // left arm, one press
    lance: { name: 'Lance', wind: .38, heat: 20, dmg: 58, speed: 44, r: .5, rest: .7 },
    fan: { name: 'Spread shot', wind: .3, heat: 18, dmg: 15, n: 7, arc: .8, speed: 23, r: .32, rest: .7 },
    seeker: { name: 'Homing shots', wind: .3, heat: 19, dmg: 17, n: 4, arc: 1.5, speed: 15, r: .33, home: 2.1, rest: .8 },
    jets: { name: 'Jet fighters', wind: .55, heat: 22, jets: 4, dmg: 5.2, speed: 21, r: .17, rest: 5 }, // they circle the target and shoot, until they are shot down, run out of fuel or their carrier overheats
    hook: { name: 'Hook', wind: .36, heat: 17, dmg: 44, push: -7, speed: 40, r: .5, rest: .7 }, // pulls whoever it hits toward you
    blast: { name: 'Horn blast', wind: .42, heat: 18, dmg: 8, burn: 3.5, push: 1.1, n: 7, arc: .9, speed: 26, r: .42, rest: .7 }, // shoves back and heats up
    glare: { name: 'Glare', wind: .5, heat: 19, dmg: 46, slow: 1.8, speed: 50, r: .6, rest: .7 } // whoever is hit walks slowly for a while
  };
  const SLAMS = { // up close. A hit dumps your heat
    ram: { name: 'Slam', wind: .16, go: .24, speed: 25, dmg: 46, rest: .4, again: 2.1 },
    pounce: { name: 'Pounce', wind: .11, go: .22, speed: 29, dmg: 39, rest: .36, again: 1.8 },
    charge: { name: 'Charge', wind: .2, go: .4, speed: 25, dmg: 52, rest: .52, again: 2.5 },
    bite: { name: 'Bite', wind: .16, go: .22, speed: 26, dmg: 40, burn: 14, rest: .42, again: 2.1 },
    stomp: { name: 'Stomp', wind: .18, go: .18, speed: 17, dmg: 52, reach: 1.7, rest: .42, again: 2.3 }
  };

  /* ---- The roster. Height decides most of a mech's numbers (see derive), this adds its weapons and character. ----
     mod multiplies a number. tune = [hull when you fly it, hull when it is the rival], set by simulated fights.
     A mech that is only in mechs.js still works: add() gives it weapons from its height. */
  const ROSTER = {
    flint: { height: 4.5, alt: 'dart', tune: [1.05, 0.64], kit: ['needle', 'fan', 'pounce'] },
    temper: { height: 9, alt: 'gun carrier', tune: [1.23, 0.73], kit: ['cannon', 'lance', 'ram'] },
    bellows: { height: 21, alt: 'heavy flier', tune: [1.98, 0.98], kit: ['cannon', 'lance', 'ram'], flies: true },
    crucible: { height: 110, alt: 'foundry', tune: [2.07, 1.49], kit: ['flame', 'lance', 'stomp'], names: { gun: 'Molten metal' } },
    cinder: { height: 6, alt: 'dire wolf', tune: [0.66, 0.83], kit: ['flame', 'fan', 'pounce'] },
    tongs: { height: 8, alt: 'scorpion', tune: [0.62, 0.76], kit: ['scatter', 'lance', 'pounce'], names: { lance: 'Sting' } },
    vise: { height: 5, alt: 'stag beetle', tune: [1.18, 0.68], kit: ['needle', 'lance', 'charge'], mod: { plate: 1.6, speed: .94 } },
    coil: { height: 14, alt: 'cobra', tune: [1.02, 0.97], kit: ['flame', 'lance', 'bite'], names: { gun: 'Heat spit' } },
    quench: { height: 9, alt: 'shark', tune: [0.63, 0.71], kit: ['scatter', 'seeker', 'bite'], names: { lance: 'Torpedoes' }, mod: { cool: 1.15 }, flies: true },
    anvil: { height: 18, alt: 'mammoth', tune: [1.15, 0.82], kit: ['heavy', 'fan', 'charge'] },
    clinker: { height: 16, alt: 'T-rex', tune: [0.8, 0.95], kit: ['scatter', 'lance', 'bite'] },
    rasp: { height: 7, alt: 'pteranodon', tune: [1.05, 0.7], kit: ['needle', 'lance', 'pounce'], mod: { speed: 1.06 }, flies: true },
    ingot: { height: 12, alt: 'triceratops', tune: [1.18, 0.71], kit: ['cannon', 'fan', 'charge'], mod: { front: 2 } },
    derrick: { height: 60, alt: 'Argentinosaurus', tune: [1.69, 1.04], kit: ['heavy', 'fan', 'stomp'] },
    rivet: { height: 4, alt: 'motorbike', tune: [1.24, 0.65], kit: ['cannon', 'fan', 'charge'], mod: { speed: 1.05 } },
    updraft: { height: 10, alt: 'helicopter', tune: [1.22, 0.74], kit: ['cannon', 'seeker', 'ram'], flies: true },
    piston: { height: 15, alt: 'steam train', tune: [1.13, 0.78], kit: ['heavy', 'lance', 'charge'] },
    mattock: { height: 13, alt: 'excavator', tune: [0.73, 0.87], kit: ['scatter', 'lance', 'ram'], names: { lance: 'Boulder' } },
    auger: { height: 24, alt: 'tunnel borer', tune: [1.48, 1.22], kit: ['flame', 'lance', 'charge'], names: { lance: 'Drill bolt' } },
    keel: { height: 130, alt: 'aircraft carrier', tune: [4.2, 1.46], kit: ['cannon', 'jets', 'stomp'] },
    maul: { height: 14, alt: 'gorilla', tune: [0.77, 0.84], kit: ['scatter', 'fan', 'stomp'], names: { lance: 'Rubble throw', slam: 'Ground pound' } },
    shear: { height: 6, alt: 'mantis', tune: [1.05, 0.69], kit: ['needle', 'lance', 'pounce'], names: { slam: 'Claw cut' } },
    spindle: { height: 7, alt: 'spider', tune: [1.15, 0.7], kit: ['needle', 'fan', 'pounce'], names: { lance: 'Hot wire' } },
    ballast: { height: 20, alt: 'tortoise', tune: [1.17, 0.82], kit: ['heavy', 'fan', 'ram'], names: { slam: 'Shell bash' }, mod: { plate: 1.6, speed: .92 } },
    awl: { height: 3, alt: 'hornet', tune: [1.64, 0.73], kit: ['needle', 'seeker', 'pounce'], names: { slam: 'Sting' }, flies: true },
    brazier: { height: 12, alt: 'eagle', tune: [0.86, 0.9], kit: ['flame', 'fan', 'pounce'], names: { lance: 'Fire feathers', slam: 'Dive' }, flies: true },
    girder: { height: 22, alt: 'stegosaurus', tune: [2.16, 0.94], kit: ['cannon', 'fan', 'stomp'], names: { lance: 'Back plates', slam: 'Tail swing' } },
    billet: { height: 10, alt: 'ankylosaurus', tune: [1.04, 0.67], kit: ['heavy', 'lance', 'stomp'], names: { slam: 'Tail club' }, mod: { plate: 1.7, speed: .92 } },
    chisel: { height: 4, alt: 'raptor', tune: [0.5, 0.77], kit: ['scatter', 'lance', 'pounce'], mod: { speed: 1.05 } },
    trammel: { height: 18, alt: 'spinosaurus', tune: [0.8, 0.65], kit: ['flame', 'lance', 'bite'], mod: { cool: 1.4 } },
    caisson: { height: 45, alt: 'mosasaurus', tune: [3.1, 1.21], kit: ['cannon', 'seeker', 'bite'], names: { lance: 'Torpedoes' } },
    burnish: { height: 4, alt: 'race car', tune: [1.66, 0.68], kit: ['needle', 'seeker', 'charge'], names: { lance: 'Side rockets' }, mod: { speed: 1.1 } },
    hydrant: { height: 11, alt: 'fire engine', tune: [0.98, 0.48], kit: ['hose', 'lance', 'ram'], names: { lance: 'Water bolt', slam: 'Ladder swing' }, mod: { cool: 1.25 } },
    contrail: { height: 13, alt: 'fighter jet', tune: [1.2, 0.82], kit: ['cannon', 'seeker', 'charge'], names: { lance: 'Missiles' }, flies: true },
    grout: { height: 9, alt: 'cement mixer', tune: [1.27, 0.75], kit: ['glue', 'lance', 'ram'] },
    thresher: { height: 12, alt: 'combine harvester', tune: [0.74, 0.82], kit: ['scatter', 'lance', 'charge'], names: { lance: 'Blade bolt', slam: 'Mow down' }, mod: { front: 1.9, speed: .94 } },
    gantry: { height: 90, alt: 'space rocket', tune: [1.98, 1.13], kit: ['heavy', 'seeker', 'charge'], names: { lance: 'Boosters', slam: 'Launch' } },
    smelter: { height: 35, alt: 'dragon', tune: [1.37, 1.1], kit: ['flame', 'fan', 'bite'], names: { gun: 'Dragon breath', lance: 'Slag spray' }, flies: true },
    grapnel: { height: 100, alt: 'kraken', tune: [2.37, 1.09], kit: ['glue', 'seeker', 'stomp'], names: { gun: 'Ink', lance: 'Harpoons', slam: 'Tentacle slam' } },
    pendulum: { height: 80, alt: 'clock tower', tune: [2.13, 1.17], kit: ['heavy', 'lance', 'stomp'], names: { lance: 'Clock hand', slam: 'Hour bell' } },
    rampart: { height: 13, alt: 'rhino', tune: [0.97, 0.72], kit: ['heavy', 'lance', 'charge'], names: { slam: 'Horn charge' }, mod: { front: 1.9 } },
    kiln: { height: 15, alt: 'bear', tune: [0.82, 0.93], kit: ['flame', 'fan', 'bite'], names: { gun: 'Furnace', lance: 'Hot coals' } },
    clamp: { height: 9, alt: 'crab', tune: [0.57, 0.71], kit: ['scatter', 'lance', 'bite'], names: { lance: 'Claw shot', slam: 'Big claw' }, mod: { front: 2 } },
    gimlet: { height: 10, alt: 'kangaroo', tune: [1.02, 0.66], kit: ['cannon', 'fan', 'pounce'], names: { slam: 'Double kick' }, mod: { speed: 1.05 } },
    bodkin: { height: 6, alt: 'porcupine', tune: [1.31, 0.74], kit: ['needle', 'seeker', 'ram'], names: { lance: 'Quills' } },
    soffit: { height: 7, alt: 'bat', tune: [1.13, 0.72], kit: ['needle', 'blast', 'pounce'], names: { lance: 'Screech' }, flies: true },
    flux: { height: 4, alt: 'chameleon', tune: [1.31, 0.81], kit: ['needle', 'hook', 'pounce'], names: { lance: 'Tongue' } },
    shackle: { height: 12, alt: 'Komodo dragon', tune: [1.28, 0.78], kit: ['glue', 'lance', 'bite'], names: { gun: 'Tar', lance: 'Chain', slam: 'Venom bite' }, mod: { speed: .94 } },
    mangle: { height: 8, alt: 'sabre-tooth', tune: [0.49, 0.78], kit: ['scatter', 'lance', 'pounce'], names: { lance: 'Fang' }, mod: { speed: 1.05 } },
    scythe: { height: 16, alt: 'Therizinosaurus', tune: [1.51, 0.8], kit: ['cannon', 'fan', 'stomp'], names: { lance: 'Claw fan', slam: 'Long blades' } },
    bugle: { height: 14, alt: 'Parasaurolophus', tune: [1.13, 0.76], kit: ['heavy', 'blast', 'ram'] },
    suture: { height: 7, alt: 'ambulance', tune: [1.14, 0.69], kit: ['needle', 'glare', 'charge'], names: { lance: 'Shock paddles' }, mod: { mend: .006 } },
    hopper: { height: 10, alt: 'garbage truck', tune: [0.58, 0.72], kit: ['scatter', 'fan', 'ram'], names: { lance: 'Scrap throw', slam: 'Crusher' }, mod: { plate: 1.7, speed: .94 } },
    tackle: { height: 8, alt: 'tow truck', tune: [1.13, 0.72], kit: ['cannon', 'hook', 'ram'] },
    grader: { height: 9, alt: 'snow plough', tune: [1.08, 0.58], kit: ['heavy', 'fan', 'charge'], names: { lance: 'Grit', slam: 'Plough' }, mod: { front: 2.2, speed: .95 } },
    ricket: { height: 3, alt: 'bajaj', tune: [2.17, 0.79], kit: ['needle', 'seeker', 'charge'], names: { lance: 'Fireworks' }, mod: { speed: 1.08 } },
    fathom: { height: 70, alt: 'submarine', tune: [3.1, 1.23], kit: ['cannon', 'seeker', 'ram'], names: { gun: 'Deck gun', lance: 'Torpedoes' } },
    manifold: { height: 40, alt: 'three-headed hydra', tune: [1.23, 1.03], kit: ['flame', 'fan', 'bite'], names: { gun: 'Hydra breath', lance: 'Three heads' }, mod: { cool: 1.2 } },
    ferrule: { height: 18, alt: 'giant sword', tune: [1.62, 1], kit: ['needle', 'lance', 'charge'], names: { lance: 'Thrown blade', slam: 'Sword drop' } },
    beacon: { height: 60, alt: 'lighthouse', tune: [3.27, 1.31], kit: ['cannon', 'glare', 'stomp'], names: { lance: 'Light beam' } },
    rushhour: { height: 15, alt: 'five street vehicles', tune: [1.36, 0.8], kit: ['cannon', 'hook', 'ram'], names: { gun: 'Siren gun', slam: 'Pile-up' } }
  };
  function add(id, name, height, alt) {
    if (ROSTER[id]) { ROSTER[id].name = name; return; }
    const pick = o => { const k = Object.keys(o).filter(n => n !== 'jets'); let h = 0; for (const c of id) h = h * 31 + c.charCodeAt(0) >>> 0; return k[h % k.length]; };
    ROSTER[id] = { name, height, alt, kit: [pick(GUNS), pick(SPECIALS), pick(SLAMS)] };
  }
  /* Size in the arena. True up to about 24 m; giants are squeezed so they fit in it. */
  const sizeOf = h => h <= 24 ? Math.pow(h / 9, .69) : Math.pow(24 / 9, .69) + Math.log2(h / 24) * .35;
  /* A mech nobody has tuned yet borrows from the two closest in size. */
  const near = s => { const l = Object.values(ROSTER).filter(m => m.tune).sort((a, b) => Math.abs(sizeOf(a.height) - s) - Math.abs(sizeOf(b.height) - s)); return l.length < 2 ? [1, 1] : [0, 1].map(i => (l[0].tune[i] + l[1].tune[i]) / 2); };
  /* All of a mech's numbers. As the rival it has more hull and slower, clearer attacks than when you fly it. */
  function derive(id, boss) {
    const m = ROSTER[id], s = sizeOf(m.height), p = Math.pow, [gk, lk, sk] = m.kit, mod = Object.assign({ speed: 1, cool: 1, plate: 1, front: 1, mend: 0 }, m.mod), tune = (m.tune || near(s))[boss ? 1 : 0], nm = m.names || {};
    const hit = boss ? p(s, .5) * p(tune, .35) : p(s, .3), fat = p(s, .7), slow = p(s, .35), hull = (boss ? 1250 : 600) * p(s, boss ? 1.3 : 1.2) * tune, G = GUNS[gk], L = SPECIALS[lk], S = SLAMS[sk];
    const plate = hull * (boss ? .155 : .215) * mod.plate, c = {
      name: m.name || id[0].toUpperCase() + id.slice(1), scale: s, hull, down: 2.3 * p(s, .76), arm: (boss ? 180 : 170) * p(s, .8), plate, front: plate * mod.front, speed: 8.2 * p(s, -.6) * mod.speed, cool: (boss ? 9 : 7) * mod.cool, mend: mod.mend, flies: !!m.flies,
      gun: Object.assign({}, G, { name: nm.gun || G.name, dmg: G.dmg * hit, r: G.r * fat }, boss && { speed: G.speed * .68, spread: Math.max(.05, G.spread * 1.6), every: G.every * 1.15, far: 1, life: G.life && G.life * 1.35 }),
      lance: Object.assign({}, L, { name: nm.lance || L.name, dmg: L.dmg * hit, r: L.r * fat, wind: L.wind * slow * (boss ? 1.6 : 1) }, boss && { speed: L.speed * .82, home: L.home && L.home * .6 }),
      slam: Object.assign({ heat: 6, vent: boss ? 24 : 40, reach: 0, base: S.dmg }, S, { name: nm.slam || S.name, dmg: S.dmg * hit, wind: S.wind * p(s, .5) * (boss ? 2.5 : 1), rest: S.rest * p(s, .4) * (boss ? 1.5 : 1) }),
      dash: { go: .36 * p(s, .4), safe: .25, speed: 20 * p(s, -.38), rest: .22 * p(s, .5) * (boss ? 1.35 : 1), back: .5 * p(s, .7), heat: 11, vent: boss ? 10 : 22 }
    };
    if (boss) c.fan = { wind: .5, heat: 18, dmg: 14 * hit, speed: 14, r: .28 * fat, n: 7, arc: 1.15, rest: .7 };
    return c;
  }
  const RULES = {
    arena: 21, late: 60, /* seconds until every hit in a duel starts to hurt more */ max: 100, downHurt: 1.9, wakeHeat: 30,
    heatFromHit: .34, armToHull: .45, armCool: 3, farFrom: 8, farTo: 15, bareHurt: 1.3, /* extra damage where the armour is gone; 1 switches it off */ overrideCost: 45, overrideHeat: 55
  };
  const LEVELS = {
    easy: { name: 'Easy', dmg: .67, dodge: .12, think: 1.35 },
    normal: { name: 'Normal', dmg: .95, dodge: .3, think: 1 },
    hard: { name: 'Hard', dmg: 1.23, dodge: .5, think: .75 }
  };

  const dir = a => [Math.sin(a), Math.cos(a)];
  const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
  const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  const to = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);

  function fighter(key, x, z, face, dmg, boss) {
    const c = derive(key, boss);
    return {
      key, c, x, z, face, move: 0, vx: 0, vz: 0, r: 1.15 * c.scale, dmg,
      hull: c.hull, armL: c.arm, armR: c.arm, heat: 0,
      plate: { front: c.front, back: c.plate, armL: c.plate * .35, armR: c.plate * .35 },
      st: 'free', t: 0, cd: 0, busy: 0, tired: 0, slow: 0, wade: 1, chill: 0, act: 0, px: 0, pz: 0, safe: 0, alt: 0, v: 0, bank: 0, hitDone: false, perfect: false,
      stat: { hurt: 0, hurtDown: 0, overheats: 0, perfects: 0, slams: 0, vented: 0, arms: 0, overrides: 0 }
    };
  }

  /* ---- Arenas plug in here. See ARENA-API.md. With none, the floor is a plain circle. ---- */
  const ARENAS = {}, addArena = (id, def) => { ARENAS[id] = def; };
  const leave = (g, f, rest) => { if (f.st !== 'form') return; f.form = null; f.st = 'rest'; f.t = rest === undefined ? f.c.dash.rest : rest; g.ev.push({ t: 'form', f, on: false }); }; // back to robot
  const shove = (f, dx, dz) => { f.px += dx; f.pz += dz; };
  const H = { hurt: (g, f, by, dmg, x, z, burn) => hurt(g, f, by, dmg, 0, x, z, burn), warm: (g, f, n) => warm(g, f, n), vent: (g, f, n) => vent(g, f, n, 'vent'), shove, leave, shoot: (g, f, w, a, side) => shoot(g, f, w, a, 'form', side || 0), dist, to, dir, RULES, perfect: (g, f) => perfect(g, f, 1), keep: (g, f) => keep(g, f) };

  /* ---- Vehicle and beast forms plug in here. See PLUGIN-API.md. With none, transforming is only a dodge. ---- */
  // o = { a, b }: changes to one fighter for this fight. tweak(c) edits its numbers first, hull and heat set where it starts, the rest is copied on
  const outfit = (f, o) => { if (!o) return; const { tweak, ...set } = o; if (tweak) { tweak(f.c); f.hull = f.c.hull; f.armL = f.armR = f.c.arm; f.r = 1.15 * f.c.scale; f.plate = { front: f.c.front, back: f.c.plate, armL: f.c.plate * .35, armR: f.c.plate * .35 }; } Object.assign(f, set); };

  function create(level, rnd, you, foe, arena, o) {
    const L = LEVELS[level] || LEVELS.normal, a = fighter(you || 'temper', 0, 10, Math.PI, 1), b = fighter(foe || 'bellows', 0, -9, 0, L.dmg, true);
    if (o) { outfit(a, o.a); outfit(b, o.b); }
    const A = ARENAS[arena] || null, g = {
      mode: o && o.mode || null, arena: A, radius: // mode: hooks from run.js
        A && A.radius || RULES.arena, field: null, level: L, rnd: rnd || Math.random, time: 0, over: null, shots: [], jets: [], fog: [], fire: [], ev: [], id: 0,
      a, b, wide: a.r + b.r - 3.2, // how much more room this pair takes than the pair the distances were tuned on
      ai: { t: 1, plan: null, side: 1, shots: 0, greedy: false, react: 0, seen: 0 }
    };
    if (A && A.create) g.field = A.create(g, H);
    return g;
  }

  const none = () => ({ mx: 0, mz: 0, aim: 0, gun: false, lance: false, fan: false, slam: false, dash: false, override: false, form: false, ease: false, grab: false });

  function vent(g, f, n, why) {
    const v = Math.min(f.heat, n); f.heat -= v; f.stat.vented += v;
    g.ev.push({ t: why, f, v });
  }
  function warm(g, f, n) {
    if (f.st === 'down') return;
    f.heat += n;
    if (f.heat >= RULES.max) {
      f.heat = RULES.max; f.st = 'down'; f.t = f.c.down; f.act = 0; f.safe = 0; f.act2 = null; F.letGo(g, f); if (f.heldBy) { f.heldBy.grip = null; f.heldBy = null; } f.stat.overheats++;
      g.ev.push({ t: 'down', f });
    }
  }
  function hurt(g, f, by, dmg, side, x, z, burn) {
    if (g.over) return;
    if (f.st === 'form') { side = 0; } // the arms are folded away
    const down = f.st === 'down', mul = by ? by.dmg : 1; // by is null when the arena itself did it
    dmg *= F.guard(f, x, z) * (g.mode ? 1 : 1 + Math.max(0, g.time - RULES.late) / 20); let d = dmg * mul * (down ? RULES.downHurt : 1), arm = side > 0 ? 'armL' : side < 0 ? 'armR' : null;
    const slam = !!by && by.st === 'slam'; if (g.mode) d = g.mode.soften(g, f, by, d, slam);
    const zone = arm && f[arm] > 0 ? arm : Math.cos(to(f, { x, z }) - f.face) >= 0 ? 'front' : 'back', bare = RULES.bareHurt > 1 && f.plate[zone] <= 0;
    if (bare) d *= RULES.bareHurt;
    else if (RULES.bareHurt > 1 && (f.plate[zone] -= d) <= 0) g.ev.push({ t: 'bare', f, zone });
    if (arm && f[arm] > 0) {
      f[arm] -= d; d *= RULES.armToHull;
      if (f[arm] <= 0) { f[arm] = 0; if (by) by.stat.arms++; if (g.mode) g.mode.armoff(g, f, arm); if (f.st === (arm === 'armL' ? 'lance' : 'fan')) { f.st = 'free'; f.act = 0; } g.ev.push({ t: 'armoff', f, arm }); }
    } else arm = null;
    d = Math.min(d, f.hull);
    f.hull -= d; f.sore = g.time; F.took(g, f, d, x, z); f.stat.hurt += d; if (down) f.stat.hurtDown += d;
    g.ev.push({ t: 'hit', f, d, x, z, arm, down, bare });
    if (f.hull <= 0 && g.mode && g.mode.fell && g.mode.fell(g, f)) return;
    if (f.hull <= 0) { g.over = by && by !== f ? by : f === g.a ? g.b : g.a; g.ev.push({ t: 'end', f }); return; }
    warm(g, f, dmg * mul * RULES.heatFromHit * (g.mode ? g.mode.heatIn(f) : 1) + (burn || 0));
    if (g.mode) g.mode.worn(g, f, by, d, zone, slam);
  }
  function shoot(g, f, w, a0, kind, side) {
    const n = w.n || 1, foe = f === g.a ? g.b : g.a, ox = side * f.r * .85;
    for (let k = 0; k < n; k++) {
      const a = a0 + (n > 1 ? (k / (n - 1) - .5) * w.arc : 0), [dx, dz] = dir(a), x = f.x + Math.cos(f.face) * ox + dx * f.r, z = f.z - Math.sin(f.face) * ox + dz * f.r, life = w.life || 2.4;
      g.shots.push({ id: ++g.id, by: f, x, z, vx: dx * w.speed, vz: dz * w.speed, r: w.r, dmg: w.dmg, far: w.far || 1, burn: w.burn || 0, push: w.push || 0, slow: w.slow || 0, home: w.home || 0, kind, look: w.home ? 'seeker' : w.life ? 'flame' : n > 1 || kind === 'gun' ? 'ball' : 'bolt', life, max: life, way: dist(f, foe) });
    }
    if (g.mode) g.mode.recoil(g, f, w, a0);
    g.ev.push({ t: 'shot', f, kind, w, x: f.x + Math.cos(f.face) * ox + Math.sin(a0) * f.r, z: f.z - Math.sin(f.face) * ox + Math.cos(a0) * f.r, side });
  }
  function launch(g, f, w) {
    const out = [];
    for (let k = 0; k < w.jets; k++) { const up = g.jets.find(j => j.by === f && j.k === k); if (up) { up.life = 9; continue; } out.push(k); const a = f.face + (k - (w.jets - 1) / 2) * .7, [dx, dz] = dir(a); g.jets.push({ by: f, k, x: f.x + dx * f.r, z: f.z + dz * f.r, a, hp: 15, life: 9, t: 1.7 + k * .3, last: 0 }); }
    g.ev.push({ t: 'launch', f, out });
  }
  function fly(g, dt) {
    for (const j of g.jets) {
      const f = j.by, foe = f === g.a ? g.b : g.a, w = f.c.jets || f.c.lance, a = g.time * .9 + j.k * Math.PI * 2 / w.jets, R = foe.r + 4.2, go = to(j, { x: foe.x + Math.sin(a) * R, z: foe.z + Math.cos(a) * R });
      j.a = wrap(j.a + Math.max(-3.4 * dt, Math.min(3.4 * dt, wrap(go - j.a)))); const [dx, dz] = dir(j.a); j.x += dx * 9 * dt; j.z += dz * 9 * dt; j.life -= dt; j.t -= dt;
      if (f.st === 'down') j.life = 0;
      if (j.t <= 0 && j.life > .3) { j.t = 1.15; const n = to(j, foe) + (g.rnd() - .5) * .16, [sx, sz] = dir(n), v = w.speed * .7; g.shots.push({ id: ++g.id, by: f, jet: true, x: j.x, z: j.z, vx: sx * v, vz: sz * v, r: w.r, dmg: w.dmg, far: 1, burn: 0, push: 0, slow: 0, home: 0, kind: 'fan', look: 'ball', life: 1.6, max: 1.6, way: dist(j, foe) }); g.ev.push({ t: 'jetshot', f, x: j.x, z: j.z }); }
      for (const s of g.shots) if (s.by === foe && s.id !== j.last && Math.hypot(s.x - j.x, s.z - j.z) < .75 + s.r) { j.last = s.id; j.hp -= s.dmg; if (j.hp <= 0) j.life = 0; }
      if (j.life <= 0) g.ev.push({ t: 'jetdown', f, k: j.k, x: j.x, z: j.z, shot: j.hp <= 0 });
    }
    g.jets = g.jets.filter(j => j.life > 0);
  }
  function begin(f, st, t) { f.st = st; f.t = t; }

  function drive(g, f, foe, i, dt) {
    if (g.arena && g.arena.act) g.arena.act(g, f, foe, i, dt, H);
    f.in = i; if (F.drive(g, f, foe, i, dt, H)) return;
    const c = f.c;
    f.cd = Math.max(0, f.cd - dt); f.busy = Math.max(0, f.busy - dt); f.tired = Math.max(0, f.tired - dt); f.slow = Math.max(0, f.slow - dt);
    let mx = i.mx, mz = i.mz; const m = Math.hypot(mx, mz); if (m > 1) { mx /= m; mz /= m; }
    let sp = c.speed * (f.slow > 0 ? .6 : 1) * f.wade * (g.mode && g.mode.pace ? g.mode.pace(g, f) : 1), steer = true;

    if (f.st !== 'form') f.form = null;
    if (f.st === 'down') {
      f.t -= dt; steer = false;
      f.heat = RULES.wakeHeat + (RULES.max - RULES.wakeHeat) * Math.max(0, f.t / c.down);
      if (i.override && f.t < c.down - .25 && f.hull > RULES.overrideCost) {
        f.hull -= RULES.overrideCost; f.stat.hurt += RULES.overrideCost; f.stat.overrides++;
        f.heat = RULES.overrideHeat; f.st = 'free'; g.ev.push({ t: 'override', f });
      } else if (f.t <= 0) { f.st = 'free'; g.ev.push({ t: 'wake', f }); }
    } else {
      if (c.mend && g.time - (f.sore || 0) > 2.5) f.hull = Math.min(c.hull, f.hull + c.hull * c.mend * dt); // mends itself when nobody has hit it for a while
      f.heat = Math.max(0, f.heat - dt * (c.cool + f.chill + (f.armL > 0 ? 0 : RULES.armCool) + (f.armR > 0 ? 0 : RULES.armCool)));
      if (f.st === 'free' || f.st === 'lance' || f.st === 'fan') {
        const turn = wrap(i.aim - f.face), lim = (f.st === 'free' ? 11 : 2.2) / c.scale * dt * (g.mode && g.mode.turn ? g.mode.turn(f, turn) : 1);
        f.face = wrap(f.face + Math.max(-lim, Math.min(lim, turn)));
      }
      if (f.st === 'free') {
        if (i.dash) {
          const a = m > .1 ? Math.atan2(mx, mz) : f.face + Math.PI;
          begin(f, 'dash', c.dash.go); f.act = a; f.safe = c.dash.safe; f.perfect = false; F.turning(g, f, i);
          g.ev.push({ t: 'dash', f }); warm(g, f, c.dash.heat);
        } else if (i.slam && !f.tired) {
          f.tired = c.slam.again;
          f.act = i.aim; f.hitDone = false; begin(f, 'slamwind', c.slam.wind); g.ev.push({ t: 'windup', f, kind: 'slam' });
        } else if (i.lance && f.armL > 0 && !f.busy) { begin(f, 'lance', c.lance.wind); g.ev.push({ t: 'windup', f, kind: 'lance' }); }
        else if (i.fan && c.fan && f.armR > 0 && !f.busy) { begin(f, 'fan', c.fan.wind); g.ev.push({ t: 'windup', f, kind: 'fan' }); }
        else if (i.gun && f.armR > 0 && !f.cd) {
          f.cd = c.gun.every; shoot(g, f, c.gun, f.face + (g.rnd() - .5) * 2 * c.gun.spread, 'gun', -1); warm(g, f, c.gun.heat);
        }
        if (i.gun && f.armR > 0) sp *= .72;
      } else if (f.st !== 'form') {
        f.t -= dt;
        if (f.st === 'lance' || f.st === 'fan') {
          sp *= .35;
          if (f.t <= 0) {
            const w = c[f.st], kind = f.st; begin(f, 'free', 0); f.busy = w.rest;
            if (w.jets) launch(g, f, w); else if (kind === 'lance') shoot(g, f, w, f.face, 'lance', 1);
            else shoot(g, f, w, f.face, 'fan', -1);
            warm(g, f, w.heat);
          }
        } else {
          steer = false;
          if (f.st === 'dash') {
            f.safe = Math.max(0, f.safe - dt); [f.vx, f.vz] = dir(f.act).map(v => v * c.dash.speed);
            if (f.t <= 0) { if (i.form && F.enter(g, f)) return; begin(f, 'rest', c.dash.rest); f.safe = 0; f.vx = f.vz = 0; }
          } else if (f.st === 'slamwind') {
            f.vx *= .8; f.vz *= .8;
            f.act = wrap(f.act + Math.max(-2 * dt, Math.min(2 * dt, wrap(i.aim - f.act)))); f.face = f.act;
            if (f.t <= 0) { begin(f, 'slam', c.slam.go); g.ev.push({ t: 'slam', f }); warm(g, f, c.slam.heat); }
          } else if (f.st === 'slam') {
            [f.vx, f.vz] = dir(f.act).map(v => v * c.slam.speed);
            if (!f.hitDone && !F.out(foe) && dist(f, foe) < f.r + foe.r + .35 + c.slam.reach) {
              f.hitDone = true;
              if (foe.safe > 0) perfect(g, foe, 1);
              else {
                const [dx, dz] = dir(to(f, foe)); const far = 15 * (g.arena && g.arena.shove ? g.arena.shove(g, f, foe) : 1) * (g.mode ? g.mode.shove(g, f, foe) : 1); shove(foe, dx * far, dz * far); f.stat.slams++;
                g.ev.push({ t: 'slamhit', f, foe }); hurt(g, foe, f, c.slam.dmg * F.follow(g, f, foe, 'slam') * (g.mode ? g.mode.slamDmg(f) : 1), 0, (f.x + foe.x) / 2, (f.z + foe.z) / 2, c.slam.burn);
                vent(g, f, c.slam.vent, 'vent'); F.open(g, foe, f, 'slam', 1.7, false);
                if (foe.st === 'form') { foe.v *= .35; F.letGo(g, foe); } else if (foe.st !== 'down' && foe.st !== 'fall' && foe.st !== 'toss') begin(foe, 'rest', .3);
                begin(f, 'rest', .12); f.vx = f.vz = 0; if (g.mode && !g.over) g.mode.slammed(g, f, foe);
              }
            }
            if (f.st === 'slam' && f.t <= 0) { begin(f, 'rest', c.slam.rest); f.vx = f.vz = 0; }
          } else if (f.st === 'rest' && f.t <= 0) f.st = 'free';
        }
      }
    }
    if (steer) { const k = Math.min(1, dt * 12 * (g.mode ? g.mode.grip(f) : 1)); f.vx += (mx * sp - f.vx) * k; f.vz += (mz * sp - f.vz) * k; }
    else if (f.st === 'down' || f.st === 'rest') { f.vx *= .82; f.vz *= .82; }
    f.x += (f.vx + f.px) * dt; f.z += (f.vz + f.pz) * dt; f.px *= .88; f.pz *= .88;
    keep(g, f);
  }
  function keep(g, f) { // stay on the floor
    if (g.arena && g.arena.bound) g.arena.bound(g, f, H);
    else { const R = Math.hypot(f.x, f.z), lim = g.radius - f.r; if (R > lim) { const nx = -f.x / R, nz = -f.z / R; f.x *= lim / R; f.z *= lim / R; F.bump(g, f, nx, nz, H); } }
  }
  function perfect(g, f, big) {
    if (big) F.slip(g, f);
    if (f.perfect) return; f.perfect = true; f.stat.perfects++; vent(g, f, f.c.dash.vent, 'perfect');
  }

  /* i: the player's input. j: optional input for the rival; without it the rival thinks for itself. */
  function step(g, i, dt, j) {
    if (g.over) return;
    g.time += dt; if (!g.mode && g.time >= RULES.late && g.time - dt < RULES.late) g.ev.push({ t: 'late', f: g.a });
    const { a, b } = g;
    drive(g, a, b, i, dt);
    if (!j) { j = rival(g, dt); if (g.mode && g.mode.think) g.mode.think(g, j, dt); j = F.wary(g, b, a, F.think(g, b, a, j, dt, H), dt, H); if (j.gun && b.st === 'free' && F.blind(g, b, a)) j.aim += Math.sin(g.time * 5) * .5; if (g.arena && g.arena.steer) g.arena.steer(g, b, a, j, H); }
    drive(g, b, a, j, dt);
    const d = dist(a, b), min = a.r + b.r;
    F.step(g, dt, H); if (g.over) return; if (d < min && a.st !== 'dash' && b.st !== 'dash' && !F.out(a) && !F.out(b) && !a.heldBy && !b.heldBy) { // push apart
      const [dx, dz] = d > .01 ? [(a.x - b.x) / d, (a.z - b.z) / d] : [0, 1], o = min - d, [p, q] = g.mode ? g.mode.split(a, b) : [.5, .5];
      a.x += dx * o * p; a.z += dz * o * p; b.x -= dx * o * q; b.z -= dz * o * q;
    }
    if (g.arena) { a.wade = b.wade = 1; a.chill = b.chill = 0; if (g.arena.step) g.arena.step(g, dt, H); if (g.over) return; }
    if (g.mode) { g.mode.step(g, dt); if (g.over) return; }
    if (g.jets.length) fly(g, dt);
    for (const s of g.shots) {
      if (s.home && s.life > .5) { const f = s.by === a ? b : a, h = Math.atan2(s.vx, s.vz), v = Math.hypot(s.vx, s.vz), n = h + Math.max(-s.home * dt, Math.min(s.home * dt, wrap(to(s, f) - h))); s.vx = Math.sin(n) * v; s.vz = Math.cos(n) * v; }
      s.x += s.vx * dt; s.z += s.vz * dt; s.life -= dt;
      if (g.arena && g.arena.shot && g.arena.shot(g, s, H)) { s.life = 0; continue; }
      const f = s.by === a ? b : a, dd = Math.hypot(s.x - f.x, s.z - f.z);
      if (dd < f.r + s.r && !F.under(f) && !(s.kind === 'torp' && F.AIR(f)) && !s.over) {
        if (f.safe > 0) { perfect(g, f, s.kind === 'lance' || s.kind === 'missile' || s.kind === 'shell'); continue; }
        if (F.bounce(g, s, f)) continue;
        if (g.mode) { if (g.mode.parry(g, f, s)) { s.life = 0; continue; } g.mode.struck(g, f, s); }
        // side of the mech the shot crosses: > 0 is its left arm, < 0 its right
        const v = Math.hypot(s.vx, s.vz), px = f.x - s.x, pz = f.z - s.z, al = (px * s.vx + pz * s.vz) / v;
        const cx = s.x + s.vx / v * al - f.x, cz = s.z + s.vz / v * al - f.z;
        const lat = cx * Math.cos(f.face) - cz * Math.sin(f.face);
        const far = s.kind === 'gun' ? Math.max(0, Math.min(1, ((s.max - s.life) * v - RULES.farFrom) / (RULES.farTo - RULES.farFrom))) : 0; // guns fade with distance
        if (s.pay && s.by.st !== 'down') vent(g, s.by, s.pay, 'pay'); s.life = 0; hurt(g, f, s.by, s.dmg * F.shotAt(g, s, f) * (1 - far * (1 - s.far)), Math.abs(lat) > f.r * .45 ? Math.sign(lat) : 0, s.x, s.z, s.burn);
        if (s.push) { f.px += s.vx / v * s.push; f.pz += s.vz / v * s.push; }
        if (s.slow) { if (!f.slow) g.ev.push({ t: 'slow', f }); f.slow = s.slow; }
      } else if (Math.hypot(s.x, s.z) > g.radius + (s.y0 ? 16 : 1)) s.life = 0;
    }
    g.shots = g.shots.filter(s => s.life > 0);
  }

  /* The rival attacks too much. Run hot, or get caught, and it stops minding its own heat. */
  function rival(g, dt) {
    const { a: foe, b: me, ai, rnd } = g, L = g.level, i = none(), d = dist(me, foe) - g.wide;
    ai.t -= dt; ai.flip = (ai.flip || 2) - dt; if (ai.flip < 0) { ai.side *= -1; ai.flip = 1.5 + rnd() * 2.5; }
    const tempted = foe.st === 'down' || foe.heat > 62 || foe.hull < foe.c.hull * .25;
    if (tempted !== ai.greedy) { ai.greedy = tempted; if (tempted) g.ev.push({ t: 'greedy', f: me }); }
    const limit = tempted ? 999 : 74, gunUp = me.armR > 0, lanceUp = me.armL > 0;
    if (me.st === 'down') { ai.plan = null; ai.t = .3; return i; }
    // aim, leading the target a little
    const w = me.st === 'lance' ? me.c.lance : me.c.gun, lead = Math.min(.5, Math.max(0, d) / w.speed) * .55;
    i.aim = to(me, { x: foe.x + foe.vx * lead, z: foe.z + foe.vz * lead });
    // footwork
    const armless = !gunUp && !lanceUp, want = ai.plan === 'cool' ? 15 : armless ? 3 : foe.st === 'down' ? 5 : me.c.gun.range + 2;
    const t = to(me, foe), r = Math.max(-1, Math.min(1, (d - want) / 3)), [fx, fz] = dir(t), [sx, sz] = dir(t + Math.PI / 2);
    i.mx = fx * r + sx * ai.side * .75; i.mz = fz * r + sz * ai.side * .75;
    // dodge
    if (me.st === 'free' && me.heat < 80 && ai.plan !== 'gun') {
      let danger = foe.st === 'slamwind' && d < 7;
      for (const s of g.shots) if (s.by === foe && Math.hypot(s.x - me.x, s.z - me.z) < 5 + me.r * .5) danger = danger || s.kind === 'lance' || s.id % 9 === 0;
      if (danger && !ai.seen) { ai.seen = .6; if (rnd() < L.dodge) { i.mx = sx * ai.side; i.mz = sz * ai.side; i.dash = true; ai.plan = null; ai.t = .35; return i; } }
      ai.seen = Math.max(0, ai.seen - dt);
    }
    if (me.st !== 'free') return i;
    if (ai.plan === 'gun') {
      if (gunUp && ai.t > 0 && me.heat < limit) { i.gun = true; return i; }
      ai.plan = null; ai.t = (.35 + rnd() * .4) * L.think;
    }
    if (ai.t > 0) return i;
    if (ai.plan === 'cool' && me.heat > 38 && !tempted) return i;
    ai.plan = null;
    if (me.heat > limit) { ai.plan = 'cool'; return i; }
    if (d > 13 && me.heat < 60 && rnd() < .6) { i.mx = fx; i.mz = fz; i.dash = true; ai.t = .5 * L.think; return i; } // no hiding at long range
    const opts = [];
    if (d < 7.5 && !me.tired) opts.push(['slam', armless ? 5 : 2.4]);
    if (gunUp) { opts.push(['gun', 3]); opts.push(['fan', d < 12 ? 1.8 : 1]); }
    if (lanceUp) opts.push(['lance', foe.st === 'down' || d > 13 ? 6 : 2]);
    if (!opts.length) return i;
    let n = rnd() * opts.reduce((s, o) => s + o[1], 0), p = opts[0][0]; for (const o of opts) { if ((n -= o[1]) <= 0) { p = o[0]; break; } }
    if (p === 'gun') { ai.plan = 'gun'; ai.t = tempted ? 2.8 : 1 + rnd() * .9; i.gun = true; }
    else { i[p] = true; ai.t = (me.c[p].wind + .45 + rnd() * .5) * L.think * (tempted ? .6 : 1); }
    return i;
  }

  /* Stand-in players, for the title screen and for checking the balance. */
  function bot(g, style, mem) { const i = F.wary(g, g.a, g.b, F.think(g, g.a, g.b, think(g, style, mem), 1 / 60, H), 1 / 60, H); if (g.arena && g.arena.steer) g.arena.steer(g, g.a, g.b, i, H); return i; }
  function think(g, style, mem) {
    const { a: me, b: foe, rnd } = g, i = none();
    const d = dist(me, foe) - g.wide, t = to(me, foe), [fx, fz] = dir(t), [sx, sz] = dir(t + Math.PI / 2);
    mem.side = mem.side || 1; if (rnd() < .008) mem.side *= -1;
    i.aim = to(me, { x: foe.x + foe.vx * d / me.c.gun.speed, z: foe.z + foe.vz * d / me.c.gun.speed });
    let want = style === 'camper' ? Math.min(17, me.c.gun.life ? 9 : 17) : style === 'masher' ? 8 : foe.st === 'down' ? 4 : me.c.gun.range;
    const r = Math.max(-1, Math.min(1, (d - want) / 2)); i.mx = fx * r + sx * mem.side * .8; i.mz = fz * r + sz * mem.side * .8;
    if (style === 'masher') { i.gun = true; i.lance = rnd() < .03; i.dash = rnd() < .008; i.slam = d < 5 && rnd() < .03; return i; }
    // notice danger about as late as a person does
    let danger = foe.st === 'slam' && d < 6;
    for (const s of g.shots) if (s.by === foe) { const e = Math.hypot(s.x - me.x, s.z - me.z); if (e < 3.35 + me.r && e > .35 + me.r) danger = true; }
    if (danger && !mem.seen) { mem.seen = .5; if (rnd() < .5 && me.heat < 85) { i.mx = sx * mem.side; i.mz = sz * mem.side; i.dash = true; return i; } }
    mem.seen = Math.max(0, (mem.seen || 0) - 1 / 60);
    if (style === 'camper') { mem.rest = me.heat > 55 ? true : me.heat < 12 ? false : mem.rest; i.gun = !mem.rest; i.lance = !mem.rest && rnd() < .02; return i; }
    const open = foe.st === 'down' || foe.st === 'rest' || foe.st === 'lance' || foe.st === 'fan';
    if (d < 6.5 && (open || me.heat > 55) && rnd() < .12) i.slam = true;
    else if (me.heat < 60 && open && rnd() < .06) i.lance = true;
    mem.rest = me.heat > 78 ? true : me.heat < 45 ? false : mem.rest; i.gun = !mem.rest;
    return i;
  }

  const api = { inner: { hurt, warm, vent, shoot, launch, begin, drive, rival }, ARENAS, addArena, ROSTER, GUNS, SPECIALS, SLAMS, add, sizeOf, derive, RULES, LEVELS, create, step, bot, none, dist, to, dir };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Sim = api;
})(typeof self !== 'undefined' ? self : this);

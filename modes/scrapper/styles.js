/* How each rival fights. The normal pilot in sim.js decides first; this then bends its choices to the mech's own habits. No drawing, no Math.random. */
(function (root) {
  'use strict';
  const Sim = root.Sim || require('./sim.js'), { dir, to, dist } = Sim, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
  const STYLE = {
    pounce: ['Pouncer', 'Circles out of reach, crouches, then leaps'], charge: ['Charger', 'Backs off for a run-up and charges in a straight line. If it misses, it is wide open'],
    trap: ['Trapper', 'Keeps its distance and waits behind the traps it lays'], snipe: ['Sniper', 'Stays far away and runs if you get close'],
    brawl: ['Brawler', 'Walks straight at you and never backs off'], circle: ['Circler', 'Never stands still, shoots while it circles you'],
    grab: ['Grabber', 'Rushes in to hold you, and picks up parts you lose'], burn: ['Burner', 'Fills your heat bar, then moves in when you run hot'], shove: ['Pusher', 'Gets on the inside and shoves you to the edge']
  };
  const OF = {};
  for (const [s, l] of Object.entries({ pounce: 'cinder clinker quench chisel rasp', charge: 'piston anvil ingot rivet burnish', trap: 'spindle grout brazier thresher', snipe: 'temper flint trammel derrick', brawl: 'mattock ballast girder billet maul', circle: 'awl contrail updraft keel', grab: 'vise caisson grapnel pendulum shear', burn: 'smelter crucible tongs coil', shove: 'hydrant bellows auger gantry' })) for (const id of l.split(' ')) OF[id] = s;
  const of = id => OF[id] || 'brawl', thief = id => of(id) === 'grab';

  const go = (i, a, k) => { [i.mx, i.mz] = dir(a).map(v => v * (k === undefined ? 1 : k)); };
  const hop = (i, a) => { go(i, a); i.dash = true; };
  const DO = {
    pounce(g, me, foe, i, m, dt, d, a) {
      if (m.do === 'crouch') { i.mx = i.mz = 0; i.gun = i.lance = i.dash = false; if (m.t <= 0) { m.do = 'leap'; m.t = 1; if (d > 5) hop(i, a); } return; }
      if (m.do === 'leap') { go(i, a); i.gun = i.lance = false; if (d < 6.5 && !me.tired) { i.slam = true; m.do = null; m.t = 2.2 + g.rnd() * 1.8; } else if (m.t <= 0) { m.do = null; m.t = 1.5; } return; }
      go(i, a + m.side * (d > 10 ? .9 : d < 7 ? 2.2 : 1.5)); if (i.slam && d > 3) i.slam = false; if (m.t <= 0 && me.heat < 72 && !me.tired) { m.do = 'crouch'; m.t = .4; g.ev.push({ t: 'crouch', f: me }); }
    },
    charge(g, me, foe, i, m, dt, d, a) {
      if (m.do === 'rev') { i.mx = i.mz = 0; i.gun = i.lance = i.dash = false; if (m.t <= 0) { i.slam = true; m.do = 'run'; m.a = i.aim; m.t = 1.2; } return; }
      if (m.do === 'run') { if (me.st === 'slamwind' || me.st === 'slam') i.aim = m.a; else if (m.t <= 0) { m.do = null; m.t = 1.6 + g.rnd(); } return; }
      const reach = me.c.slam.go * me.c.slam.speed; go(i, a + (d < reach * .55 ? Math.PI - m.side * .6 : d > reach * .9 ? 0 : m.side * 1.57)); i.slam = false; if (m.t <= 0 && !me.tired && me.heat < 80 && d < reach * .95 && d > 3) { m.do = 'rev'; m.t = .35; g.ev.push({ t: 'crouch', f: me }); }
    },
    trap(g, me, foe, i, m, dt, d, a) {
      const mine = g.run.pools.filter(p => p.by === me && p.kind !== 'steam'); let p = null; for (const q of mine) if (!p || q.t > p.t) p = q;
      if (p) { const b = to(foe, p), [x, z] = dir(b), spot = { x: p.x + x * 5, z: p.z + z * 5 }; go(i, to(me, spot), Math.min(1, dist(me, spot) / 2)); } else go(i, a + (d < 10 ? Math.PI - m.side * .7 : m.side * 1.57));
      if (i.slam && d > 3) i.slam = false; if (m.t <= 0 && me.heat < 66 && d < 14) { m.t = 2.4 + g.rnd(); hop(i, a + m.side * 1.9); }
    },
    snipe(g, me, foe, i, m, dt, d, a) {
      go(i, a + (d < 13 ? Math.PI - m.side * .6 : d > 18 ? 0 : m.side * 1.57), d < 13 ? 1 : .7); if (d > 3) i.slam = false; if (d < 6.5 && m.t <= 0 && me.heat < 75) { m.t = 2.6; hop(i, a + Math.PI - m.side * .7); }
      if (d > 9 && !me.busy && me.heat < 55 && m.shot <= 0) { m.shot = 2.4; i.lance = true; i.gun = false; }
    },
    brawl(g, me, foe, i, m, dt, d, a) { go(i, a + m.side * .25, d < .5 ? .2 : 1); if (i.dash && g.rnd() < .6) i.dash = false; if (d < 3.4 && !me.tired && me.heat < 88 && m.t <= 0) { i.slam = true; i.gun = false; m.t = 1.6; } },
    circle(g, me, foe, i, m, dt, d, a) { go(i, a + m.side * (d > 9 ? 1 : d < 6 ? 2 : 1.5)); if (i.slam && d > 2.5) i.slam = false; if (m.t <= 0 && me.heat < 60) { m.t = 2.2 + g.rnd(); hop(i, a + m.side * 1.4); } },
    grab(g, me, foe, i, m, dt, d, a) { go(i, a + m.side * .35); if (d > 5.5 && m.t <= 0 && me.heat < 62) { m.t = 2.8 + g.rnd(); hop(i, a); } else if (d < 3.6 && !me.tired && me.heat < 86) { i.slam = true; i.gun = i.lance = false; } },
    burn(g, me, foe, i, m, dt, d, a) { const hot = foe.heat > 62 || foe.st === 'down', want = hot ? 3 : 7; go(i, a + (d < want - 1 ? Math.PI - m.side * .8 : d > want + 1 ? m.side * .4 : m.side * 1.57)); if (hot && d < 5 && !me.tired) i.slam = true; else if (!hot && d > 3) i.slam = false; },
    shove(g, me, foe, i, m, dt, d, a) {
      const R = Math.hypot(foe.x, foe.z) || 1, k = Math.max(0, R - 5 - foe.r) / R, spot = { x: foe.x * k, z: foe.z * k }, edge = R > g.radius * .55; go(i, to(me, spot), Math.min(1, dist(me, spot) / 1.5)); const inside = Math.hypot(me.x, me.z) < R;
      if (edge && inside && d < 5 && !me.tired) { i.slam = true; i.gun = false; } else if (!edge && d > 3) i.slam = false;
    }
  };
  function think(g, i, dt) {
    const me = g.b, foe = g.a, S = DO[me.style]; if (!S || me.st === 'down') return; const m = me.mind || (me.mind = { do: null, t: 1.5 + g.rnd(), side: 1, turn: 3, shot: 2 });
    m.t -= dt; m.shot -= dt; if ((m.turn -= dt) < 0) { m.turn = 2.5 + g.rnd() * 3; m.side *= -1; }
    const d = dist(me, foe) - me.r - foe.r, a = to(me, foe);
    if (me.thief && g.run.drops.length) { const p = g.run.drops[0]; if (p.age > .5 && dist(me, p) < 14) { go(i, to(me, p)); i.slam = false; if (me.st === 'free' && dist(me, p) > 6 && me.heat < 60 && m.t <= 0) { i.dash = true; m.t = 1.5; } return; } }
    if (!i.dash || S === DO.charge && m.do) S(g, me, foe, i, m, dt, d, a); // a dodge the pilot has already chosen stands
    // stay on the floor
    const R = Math.hypot(me.x, me.z), lim = (g.field && g.field.info && g.field.info.lava || g.radius) - me.r - 1.6, out = (i.mx * me.x + i.mz * me.z) / (R || 1); if (R > lim && out > 0) { const q = i.mx * -me.z + i.mz * me.x > 0 ? 1 : -1; i.mx = (-me.z * q * .8 - me.x * .5) / R; i.mz = (me.x * q * .8 - me.z * .5) / R; }
    // hide an arm that is nearly gone while it isn't shooting
    if (!i.gun && !i.lance && !i.slam && me.st === 'free' && m.do === null) for (const [k, s] of [['armL', -1], ['armR', 1]]) if (me[k] > 0 && me.parts && me.parts[k] && me[k] < me.parts[k].max * .35) { i.aim = wrap(a + s * -.75); break; }
    // a scrapper like you: near the end it burns out a stolen part
    if (me.boss && g.run && me.hull < me.c.hull * .4 && me.st === 'free' && d < 6 && !me.load && m.shot <= 0 && root.Run !== undefined) { const L = (root.Run || {}); if (L.overload) for (const k of ['back', 'armL', 'chest']) if (L.spare(me, k)) { L.overload(g, me, k); m.shot = 6; break; } }
  }
  const api = { STYLE, of, thief, think };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; globalThis.Styles = api; } else root.Styles = api;
})(typeof self !== 'undefined' ? self : globalThis);

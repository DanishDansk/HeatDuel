// Original mech lineup, built from code. Plain script build for the global THREE (r128): Mechs.buildMech, Mechs.Debris.
//   const m = buildMech('temper'); scene.add(m.root);
//   m.update({ t, heat, slump, time })      every frame. t: 0 robot .. 1 alt form, heat: 0..1, slump: 0..1 (shut down)
// Damage and falling parts:
//   const world = new Debris(scene);        world.step(dt) every frame
//   m.shoot(raycaster, world, power)        hits whatever the ray meets; power 1 is a normal shot. Returns null on a miss.
//   m.arm('L', false, world)                breaks an arm off; m.repair() puts everything back
// Units are metres, facing +Z, gravity 9.81. The lowest point of the body always stands on the ground.
// Every duration follows sqrt(height), the way real pendulums and falls scale: see seconds(id).
(function (root) {
const THREE = root.THREE;

const SPECS = {
  flint:    { name: 'Flint',    height: 4.5, paint: '#2f4fe0', second: '#d9dde0', panel: .42 },
  temper:   { name: 'Temper',   height: 9,   paint: '#ece6d6', second: '#1f6f62', panel: .8 },
  bellows:  { name: 'Bellows',  height: 21,  paint: '#d79a17', second: '#ece6d6', panel: 1.7 },
  crucible: { name: 'Crucible', height: 110, paint: '#8a3f35', second: '#a9a89f', panel: 5.5 },
  cinder: { name: 'Cinder', height: 6, paint: '#41484f', second: '#e08a2c', panel: .55 },
  anvil: { name: 'Anvil', height: 18, paint: '#76533e', second: '#e6dcc2', panel: 1.6 },
  ingot: { name: 'Ingot', height: 12, paint: '#c2a878', second: '#25405e', panel: 1.1 },
  derrick: { name: 'Derrick', height: 60, paint: '#d9622b', second: '#e4e2d8', panel: 4 },
  clinker: { name: 'Clinker', height: 16, paint: '#6d8f2c', second: '#e3dfc9', panel: 1.4 },
  rasp: { name: 'Rasp', height: 7, paint: '#a4243c', second: '#d8d6cf', panel: .6 },
  tongs: { name: 'Tongs', height: 8, paint: '#5a3f93', second: '#cdd04e', panel: .7 },
  vise: { name: 'Vise', height: 5, paint: '#0f6e49', second: '#d0a544', panel: .45 },
  coil: { name: 'Coil', height: 14, paint: '#1d7f78', second: '#e8d9a8', panel: 1.2 },
  quench: { name: 'Quench', height: 9, paint: '#4b7fa6', second: '#eef1f0', panel: .8 },
  rivet: { name: 'Rivet', height: 4, paint: '#d12e78', second: '#2a2f38', panel: .38 },
  updraft: { name: 'Updraft', height: 10, paint: '#5d6b3c', second: '#d9772b', panel: .9 },
  piston: { name: 'Piston', height: 15, paint: '#1f4a35', second: '#b98a3a', panel: 1.3 },
  mattock: { name: 'Mattock', height: 13, paint: '#d9a514', second: '#3a3f42', panel: 1.1 },
  auger: { name: 'Auger', height: 24, paint: '#a85a34', second: '#2f9a97', panel: 2 },
  keel: { name: 'Keel', height: 130, paint: '#4c5c6e', second: '#dfe3e4', panel: 6 },
  maul: { name: 'Maul', height: 14, u: 7.9, paint: '#353b52', second: '#c3cad3', panel: 1.3 },
  shear: { name: 'Shear', height: 6, paint: '#efd0da', second: '#b83f78', panel: .55 },
  spindle: { name: 'Spindle', height: 7, paint: '#25262d', second: '#c4202c', panel: .6 },
  ballast: { name: 'Ballast', height: 20, u: 8, paint: '#6d7f84', second: '#8ea24b', panel: 1.8 },
  awl: { name: 'Awl', height: 3, paint: '#ea7d1c', second: '#2b1e17', panel: .28 },
  brazier: { name: 'Brazier', height: 12, paint: '#cf4419', second: '#f2bd38', panel: 1.1 },
  girder: { name: 'Girder', height: 22, u: 8.7, paint: '#4d6a78', second: '#e2793a', panel: 1.9 },
  billet: { name: 'Billet', height: 10, u: 8, paint: '#b08a4e', second: '#43302a', panel: 1 },
  chisel: { name: 'Chisel', height: 4, paint: '#f0be3c', second: '#46306b', panel: .38 },
  trammel: { name: 'Trammel', height: 18, u: 8.4, paint: '#2f4a72', second: '#e4553a', panel: 1.6 },
  caisson: { name: 'Caisson', height: 45, paint: '#1f4350', second: '#a8cbb8', panel: 3.4 },
  burnish: { name: 'Burnish', height: 4, paint: '#ff7a12', second: '#152a5c', panel: .4 },
  hydrant: { name: 'Hydrant', height: 11, paint: '#c5211c', second: '#ebe7da', panel: 1 },
  contrail: { name: 'Contrail', height: 13, paint: '#9aa8b6', second: '#c9243f', panel: 1.1 },
  grout: { name: 'Grout', height: 9, paint: '#86cdb0', second: '#f4efe0', panel: .85 },
  thresher: { name: 'Thresher', height: 12, paint: '#7c2a2a', second: '#e7c569', panel: 1.1 },
  gantry: { name: 'Gantry', height: 90, paint: '#eceff1', second: '#d5531e', panel: 5 },
  smelter: { name: 'Smelter', height: 35, paint: '#2b3152', second: '#dba53c', panel: 2.6 },
  grapnel: { name: 'Grapnel', height: 100, paint: '#c9504a', second: '#f0d3b0', panel: 6 },
  pendulum: { name: 'Pendulum', height: 80, paint: '#bda78a', second: '#2f6b60', panel: 4.5 },
  ensign: { name: 'Ensign', height: 20, crew: 'keel', paint: '#f0a81c', second: '#22344a', panel: 1.2 },
  rampart: { name: 'Rampart', height: 13, u: 8, paint: '#7f8a92', second: '#d2552b', panel: 1.2 },
  kiln: { name: 'Kiln', height: 15, u: 8, paint: '#7b4a2d', second: '#d9b483', panel: 1.35 },
  clamp: { name: 'Clamp', height: 9, paint: '#d5522a', second: '#ecdcc0', panel: .8 },
  joey: { name: 'Joey', height: 3, paint: '#d99a55', second: '#2f4560', panel: .28, crew: 'gimlet' },
  gimlet: { name: 'Gimlet', height: 10, paint: '#c4854a', second: '#33526b', panel: .9 },
  bodkin: { name: 'Bodkin', height: 6, paint: '#574a42', second: '#f0e2c0', panel: .55 },
  soffit: { name: 'Soffit', height: 7, paint: '#3d3757', second: '#c8405c', panel: .6 },
  flux: { name: 'Flux', height: 4, paint: '#4fa858', second: '#e6c53a', panel: .36 },
  shackle: { name: 'Shackle', height: 12, u: 8.5, paint: '#68694f', second: '#9c5a2a', panel: 1.05 },
  mangle: { name: 'Mangle', height: 8, paint: '#c88b3a', second: '#f0e4cb', panel: .72 },
  scythe: { name: 'Scythe', height: 16, paint: '#44694f', second: '#dcc68c', panel: 1.4 },
  bugle: { name: 'Bugle', height: 14, paint: '#2f62a8', second: '#efb83c', panel: 1.2 },
  fathom: { name: 'Fathom', height: 70, paint: '#33464f', second: '#b2452f', panel: 5.5 },
  manifold: { name: 'Manifold', height: 40, paint: '#27715f', second: '#dfa43c', panel: 3.4 },
  ferrule: { name: 'Ferrule', height: 18, paint: '#a9b2b8', second: '#7c2f35', panel: 1.5 },
  beacon: { name: 'Beacon', height: 60, paint: '#ece8dc', second: '#c43a2d', panel: 4.6 },
  suture: { name: 'Suture', height: 7, paint: '#eceee8', second: '#d33a30', panel: .62 },
  hopper: { name: 'Hopper', height: 10, u: 8.6, paint: '#3e8a4c', second: '#e9e2cc', panel: .9 },
  tackle: { name: 'Tackle', height: 8, paint: '#f0b22b', second: '#30363b', panel: .72 },
  grader: { name: 'Grader', height: 9, paint: '#e4682a', second: '#dfe3e0', panel: .82 },
  ricket: { name: 'Ricket', height: 3, paint: '#2673c4', second: '#f3c43a', panel: .27 },
  rushhour: { name: 'Rush Hour', height: 15, u: 15, paint: '#39434b', second: '#f3c43a', panel: 1.2, sec: 5.2, combine: ['hopper', 'grader', 'suture', 'tackle', 'ricket'], skins: { hopper_paint: '#3e8a4c', hopper_second: '#e9e2cc', grader_paint: '#e4682a', grader_second: '#dfe3e0', suture_paint: '#eceee8', suture_second: '#d33a30', tackle_paint: '#f0b22b', tackle_second: '#30363b', ricket_paint: '#2673c4', ricket_second: '#f3c43a' } },
};
const D = Math.PI / 180, G = 9.81;
const seconds = id => SPECS[id].sec ?? 1.5 * Math.sqrt(SPECS[id].height / 9); // natural length of one transform

// ---------- geometry ----------
function extrude(pts, d, b) {
  const s = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1])));
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: 1, curveSegments: 1 });
  g.translate(0, 0, -(d - 2 * b) / 2);
  return g;
}
// side: profile in (z, y), width along x. front: profile in (x, y), depth along z. top: profile in (x, z), height along y
const side = (pts, w, b) => extrude(pts, w, b ?? w * .06).rotateY(-Math.PI / 2);
const front = (pts, d, b) => extrude(pts, d, b ?? d * .06);
const top = (pts, h, b) => extrude(pts, h, b ?? h * .1).rotateX(Math.PI / 2);
function box(w, h, d, o = {}) {
  const c = o.c ?? Math.min(w, h, d) * .12, x = w / 2, y = h / 2;
  const g = front([[-x + c, -y], [x - c, -y], [x, -y + c], [x, y - c], [x - c, y], [-x + c, y], [-x, y - c], [-x, -y + c]], d, c);
  if (o.tw || o.td) { // scale the top face
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const k = p.getY(i) / h + .5; p.setX(i, p.getX(i) * (1 + k * ((o.tw ?? 1) - 1))); p.setZ(i, p.getZ(i) * (1 + k * ((o.td ?? 1) - 1))); }
  }
  return g;
}
const cyl = (r1, r2, h, n = 14) => new THREE.CylinderGeometry(r2, r1, h, n); // r1 bottom, r2 top
const cylX = (r, w, n = 20) => cyl(r, r, w, n).rotateZ(Math.PI / 2);
const cylZ = (r1, r2, h, n = 18) => cyl(r1, r2, h, n).rotateX(Math.PI / 2); // r2 is the +Z end
const ring = (r, t, n = 24) => new THREE.TorusGeometry(r, t, 6, n);
const at = (g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
  g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx * D, ry * D, rz * D)), new THREE.Vector3(1, 1, 1)));
  return g;
};
function merge(list) {
  const gs = list.map(g => { const n = g.index ? g.toNonIndexed() : g; n.computeVertexNormals(); return n; });
  const n = gs.reduce((a, g) => a + g.attributes.position.count, 0), P = new Float32Array(n * 3), N = new Float32Array(n * 3);
  let o = 0;
  for (const g of gs) { P.set(g.attributes.position.array, o); N.set(g.attributes.normal.array, o); o += g.attributes.position.count * 3; }
  const r = new THREE.BufferGeometry();
  r.setAttribute('position', new THREE.BufferAttribute(P, 3)); r.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  return r;
}

// ---------- materials ----------
const HITS = 14;
const NOISE = `float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
  float n3(vec3 p){return (ns(p.xy)+ns(p.yz+7.3)+ns(p.zx+3.1))/3.;}`;
// armour: panel seams plus bites torn out by hits. Each hit is a sphere in the joint's own space, with a ragged edge, a bare metal lip and a scorch around it
function armour(m, size, bond, dmg) {
  m.side = THREE.DoubleSide;
  m.onBeforeCompile = s => {
    s.uniforms.uHit = dmg.hit; s.uniforms.uGlow = dmg.glow; s.uniforms.uOff = dmg.off;
    s.vertexShader = 'uniform vec3 uOff;varying vec3 vLp,vLn;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvLp=position+uOff;vLn=normal;');
    s.fragmentShader = `varying vec3 vLp,vLn;uniform vec4 uHit[${HITS}];uniform float uGlow[${HITS}];
      ${NOISE}
      ` + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      float bare=0.,burn=0.,ember=0.;
      { vec3 a=abs(vLn); vec2 q=(a.x>a.y&&a.x>a.z)?vLp.zy:(a.y>a.z?vLp.xz:vLp.xy); q/=${size.toFixed(3)};
        q.x+=${bond ? 'step(.5,fract(floor(q.y)*.5))*.37+' : ''}.21; q.y+=.13; vec2 c=floor(q),f=fract(q); float w=fwidth(q.x)+fwidth(q.y);
        float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y)); float ln=1.-smoothstep(.007,.007+w,e);
        diffuseColor.rgb*=1.-.26*ln*clamp(1.-w*4.,0.,1.); diffuseColor.rgb*=.96+.07*h2(c);
        for(int i=0;i<${HITS};i++){ float r=uHit[i].w; if(r<=0.) continue; vec3 v=(vLp-uHit[i].xyz)/r; float d=length(v);
          if(d>2.6) continue; float g=n3(vLp/r*2.3+float(i))*.75+n3(vLp/r*6.)*.35-.55; d+=g;
          if(d<.85) discard; bare=max(bare,1.-smoothstep(.93,1.,d)); burn=max(burn,1.-smoothstep(.95,2.1,d)); ember=max(ember,uGlow[i]*(1.-smoothstep(.85,1.12,d))); }
        diffuseColor.rgb*=1.-.6*burn; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.51,.5),bare); if(!gl_FrontFacing) diffuseColor.rgb=vec3(.10,.11,.115); }`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(3.2,.75,.12)*ember;');
  };
  m.customProgramCacheKey = () => 'arm' + size + bond;
  return m;
}
// what sits under the armour: dark ribbed structure with hot lines in the grooves
function core(m, size, hot) {
  m.onBeforeCompile = s => {
    s.uniforms.uHot = hot;
    s.vertexShader = 'varying vec3 vLp,vLn;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvLp=position;vLn=normal;');
    s.fragmentShader = `varying vec3 vLp,vLn;uniform vec3 uHot;${NOISE}\n` + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      float gr; { vec3 a=abs(vLn); vec2 q=(a.x>a.y&&a.x>a.z)?vLp.zy:(a.y>a.z?vLp.xz:vLp.xy); q/=${(size * .42).toFixed(3)}; float rib=abs(fract(q.y)-.5)*2.; float col=h2(floor(vec2(q.x*.5,q.y)));
        gr=smoothstep(.78,.9,rib)*step(.62,col); diffuseColor.rgb*=.55+.75*smoothstep(.15,.5,1.-rib)*(.7+.5*col); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.2,.09),step(.86,h2(floor(q*vec2(.5,1.))+9.))*.7); }`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=uHot*gr;');
  };
  m.customProgramCacheKey = () => 'core' + size;
  return m;
}
const RAMP = [[0, '#1a0f0c'], [.25, '#5a0f06'], [.5, '#e02a06'], [.75, '#ff6a14'], [1, '#ffd9a0']].map(([k, c]) => [k, new THREE.Color(c)]);
function heatColor(h, out = new THREE.Color()) {
  for (let i = 1; i < RAMP.length; i++) if (h <= RAMP[i][0]) return out.copy(RAMP[i - 1][1]).lerp(RAMP[i][1], (h - RAMP[i - 1][0]) / (RAMP[i][0] - RAMP[i - 1][0]));
  return out.copy(RAMP[RAMP.length - 1][1]);
}

// ---------- rig ----------
const ease = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
// last leg of a move: picks up speed under its own weight, meets the stop, gives a little and settles
const latch = x => x <= 0 ? 0 : x >= 1 ? 1 : x < .8 ? Math.pow(x / .8, 2.1) * (1 - .1 * (1 - x / .8)) : 1 - .035 * Math.sin((x - .8) / .2 * Math.PI);
const track = (a, b, when, mid = []) => [[when[0], a], ...mid, [when[1], b]].map(([t, v]) => [t, v]);
const sample = (k, t, out) => {
  const n = k.length; if (t <= k[0][0]) return out.fromArray(k[0][1]); if (t >= k[n - 1][0]) return out.fromArray(k[n - 1][1]);
  let i = 1; while (t > k[i][0]) i++;
  const x = (t - k[i - 1][0]) / (k[i][0] - k[i - 1][0]), e = i === n - 1 ? latch(x) : ease(x), A = k[i - 1][1], B = k[i][1];
  return out.set(A[0] + (B[0] - A[0]) * e, A[1] + (B[1] - A[1]) * e, A[2] + (B[2] - A[2]) * e);
};
const DIRS = []; for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) if (x || y || z) DIRS.push(new THREE.Vector3(x, y, z).normalize());
function hull(geos) { // the outermost points in 26 directions: enough to stand and tumble on
  const best = DIRS.map(() => -1e9), pts = DIRS.map(() => new THREE.Vector3()), v = new THREE.Vector3();
  for (const g of geos) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); for (let d = 0; d < 26; d++) { const k = v.dot(DIRS[d]); if (k > best[d]) { best[d] = k; pts[d].copy(v); } } } }
  return pts;
}
// armour comes off as sheets: split a solid into the faces that point the same way. Thin parts stay whole
function sheets(g, H) {
  g.computeBoundingBox(); const z = g.boundingBox.getSize(new THREE.Vector3()); if (Math.min(z.x, z.y, z.z) < H * .05) return [[g, true]];
  const P = g.attributes.position.array, N = g.attributes.normal.array, B = [[], [], [], [], [], []];
  for (let i = 0; i < P.length; i += 9) { const n = [N[i], N[i + 1], N[i + 2]], a = n.map(Math.abs), k = a.indexOf(Math.max(...a)); for (let q = 0; q < 9; q++) B[k * 2 + (n[k] > 0 ? 1 : 0)].push(P[i + q]); }
  return B.filter(b => b.length).map(b => { const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.BufferAttribute(new Float32Array(b), 3)); o.computeVertexNormals(); return [o, false]; });
}
function thicken(g, th) { // give a loose sheet a back and edges
  const p = g.attributes.position.array, n = g.attributes.normal.array, m = new THREE.Vector3(), out = Array.from(p), E = {}, key = i => [0, 1, 2].map(k => Math.round(p[i + k] / th * 40)).join();
  for (let i = 0; i < n.length; i += 3) m.add(new THREE.Vector3(n[i], n[i + 1], n[i + 2])); m.normalize().multiplyScalar(-th); const b = i => [p[i] + m.x, p[i + 1] + m.y, p[i + 2] + m.z], f = i => [p[i], p[i + 1], p[i + 2]];
  for (let i = 0; i < p.length; i += 9) { out.push(...b(i), ...b(i + 6), ...b(i + 3)); for (const [a, c] of [[i, i + 3], [i + 3, i + 6], [i + 6, i]]) { const back = key(c) + '|' + key(a); if (E[back]) delete E[back]; else E[key(a) + '|' + key(c)] = [a, c]; } }
  for (const [a, c] of Object.values(E)) out.push(...f(a), ...b(a), ...f(c), ...f(c), ...b(a), ...b(c));
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.BufferAttribute(new Float32Array(out), 3)); return o;
}
const _dn = new THREE.Vector3(0, -1, 0), _e = new THREE.Euler(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _r = new THREE.Vector3(), _one = new THREE.Vector3(1, 1, 1), ARM = { paint: 1, second: 1 };
class Rig {
  constructor(id) {
    const s = SPECS[id]; this.id = id; this.spec = s; this.root = new THREE.Group(); this.body = new THREE.Group(); this.root.add(this.body); this.joints = []; this.named = {}; this.time = 0;
    this.lift = null; this.rock = { x: 0, z: 0, vx: 0, vz: 0 };
    const std = o => new THREE.MeshStandardMaterial({ flatShading: true, ...o }); this.std = std; this.hot = { value: new THREE.Color() };
    this.mats = {
      frame: std({ color: '#30363a', roughness: .5, metalness: .55 }),
      dark: std({ color: '#15191b', roughness: .75, metalness: .2 }),
      steel: std({ color: '#8d979b', roughness: .34, metalness: .8 }),
      hot: std({ color: '#1b1210', roughness: .8, emissive: '#000', emissiveIntensity: 1 }),
      eye: std({ color: '#0c1a1a', emissive: '#9fffe9', emissiveIntensity: 2.4, roughness: .3 }),
      lamp: std({ color: '#4a4238', emissive: '#ffdca0', emissiveIntensity: 1.1, roughness: .6 }),
      core: core(std({ color: '#3b4246', roughness: .5, metalness: .5 }), s.panel, this.hot),
    };
  }
  tint(mat) { return this.spec[mat] ?? this.spec.skins[mat]; } // skins: extra armour colours, for a mech made of several others
  armourMat(mat, dmg) { return armour(this.std({ color: this.linear ? new THREE.Color(this.tint(mat)).convertSRGBToLinear() : this.tint(mat), roughness: mat === 'paint' ? .52 : .55, metalness: .08 }), this.spec.panel, this.id === 'crucible', dmg); }
  // a: robot [pos, rot deg], b: alt form [pos, rot deg], when: [start, end] of the move, kp / kr: poses passed on the way [[t, [x, y, z]], ...]
  // s: extra rot when shut down, i: idle sway [rx, ry, rz, phase], h: offset at full heat, spin: turns made during the move about x or y
  joint(name, parent, a, b, { when = [0, 1], kp, kr, s, i, h, spin, o } = {}) {
    const g = new THREE.Group(); g.name = name; b ??= a; const K = this.k ?? 1, U = p => p.map(v => v * K); a = [U(a[0]), a[1]]; b = [U(b[0]), b[1]]; kp = kp?.map(([t, p]) => [t, U(p)]); h = h && U(h);
    const j = { name, g, P: track(a[0], b[0], when, kp), R: track(a[1] ?? [0, 0, 0], b[1] ?? [0, 0, 0], when, kr), s, i, h, spin, o, geo: {}, off: false, m: new THREE.Matrix4() };
    (parent ? parent.g : this.body).add(g); j.parent = parent; this.joints.push(j); this.named[name] = j;
    j.add = (mat, ...gs) => { if (K !== 1) for (const q of gs) q.scale(K, K, K); (j.geo[mat] ??= []).push(...gs); return j; };
    return j;
  }
  strut(name, parent, a, c, q = [0, 0, 0], r = .12) { const j = this.joint(name, parent, [a]); j.aim = [c, q]; j.air = true; return j.add('steel', at(box(r * 1.6, 1, r * 1.6, { c: .02 }), 0, -.5, 0)); } // c shares the parent and is made first
  done() {
    const H = this.spec.height, up = (mesh, j) => { mesh.castShadow = mesh.receiveShadow = true; mesh.part = { j }; j.g.add(mesh); return mesh; };
    for (const j of this.joints) {
      const all = Object.values(j.geo).flat(); j.pts = all.length ? hull(all) : []; j.plates = []; j.hp = 3;
      j.dmg = { hit: { value: Array.from({ length: HITS }, () => new THREE.Vector4(0, 0, 0, 0)) }, glow: { value: new Array(HITS).fill(0) }, off: { value: new THREE.Vector3() }, born: new Array(HITS).fill(-99), n: 0 };
      const cores = [];
      for (const k in j.geo) {
        if (!ARM[k] && !this.spec.skins?.[k]) { up(new THREE.Mesh(merge(j.geo[k]), this.mats[k]), j); continue; }
        const solid = j.geo[k].map(g => merge([g])), parts = solid.flatMap(g => sheets(g, H)), mesh = up(new THREE.Mesh(merge(parts.map(p => p[0])), this.armourMat(k, j.dmg)), j); let o = 0;
        mesh.part.armour = k;
        for (const [p, whole] of parts) { // every sheet is its own plate with its own strength
          p.computeBoundingBox(); const c = p.boundingBox.getCenter(new THREE.Vector3()), z = p.boundingBox.getSize(new THREE.Vector3()), n = p.attributes.position.count, big = Math.max(z.x, z.y, z.z) / H;
          j.plates.push({ mesh, k, o, n, c, whole, keep: p.attributes.position.array.slice(), max: big > .22 ? 3 : 2, hp: 0, gone: false }); o += n;
        }
        for (const [qi, q] of solid.entries()) { if (j.geo[k][qi].userData.thin) continue; // a smaller ribbed core under each solid
          q.computeBoundingBox(); const c = q.boundingBox.getCenter(new THREE.Vector3()), z = q.boundingBox.getSize(new THREE.Vector3()), f = v => Math.max(.3, (v - H * .022) / v), M = new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z).premultiply(new THREE.Matrix4().makeScale(f(z.x), f(z.y), f(z.z))).premultiply(new THREE.Matrix4().makeTranslation(c.x, c.y, c.z)); cores.push(q.clone().applyMatrix4(M));
        }
      }
      if (cores.length) up(new THREE.Mesh(merge(cores), this.mats.core), j);
      j.plates.forEach(p => p.hp = p.max); delete j.geo;
    }
    this.update({}); return this;
  }
  update({ t = 0, heat = 0, slump = 0, time = 0 } = {}) {
    const dt = Math.min(.05, Math.max(0, time - this.time)), H = this.spec.height, k = this.rock, w = 7.5 * Math.sqrt(9 / H); this.time = time;
    for (let n = 0; n < 4; n++) for (const a of ['x', 'z']) { k['v' + a] += (-w * w * k[a] - 2 * .22 * w * k['v' + a]) * dt / 4; k[a] += k['v' + a] * dt / 4; } // body rocks on its legs after a hit
    let low = 1e9;
    for (const j of this.joints) {
      if (j.off || j.parent?.off) { j.off && (j.g.visible = false); continue; }
      sample(j.P, t, j.g.position); sample(j.R, t, _r); const r = 1 - ease(t / .3);
      if (j.h) j.g.position.addScaledVector(_v.fromArray(j.h), heat);
      j.g.quaternion.setFromEuler(_e.set(_r.x * D, _r.y * D, _r.z * D));
      const add = (x, y, z, f) => f && j.g.quaternion.multiply(_q.setFromEuler(_e.set(x * D * f, y * D * f, z * D * f)));
      if (j.pose) j.pose(t, j.g.position, j.g.quaternion); // moves worked out by a function instead of keys
      if (j.s) add(...j.s, slump * r);
      if (j.i) add(j.i[0], j.i[1], j.i[2], Math.sin(time * 1.3 * Math.sqrt(9 / H) + (j.i[3] ?? 0)) * r * (1 - slump));
      if (j.o) add(j.o[0], j.o[1], j.o[2], Math.sin(time * 1.6 * Math.pow(9 / H, .35) + (j.o[3] ?? 0)) * ease((t - .85) / .15) * (1 - slump)); // slow movement of the finished alt form
      if (j.name === 'torso') add(k.x, 0, k.z, 1); else if (j.name === 'head') add(-k.x * .6, 0, -k.z * .6, 1); else if (j.name.startsWith('arm')) add(k.x * .5, 0, 0, 1);
      if (j.rotor) { const k = ease((t - .92) / .08); j.ang = k ? ((j.ang ?? 0) + dt * j.rotor * (.5 + heat * .5) * k) % 360 : 0; j.g.quaternion.multiply(_q.setFromEuler(_e.set(0, j.ang * k * D, 0))); } // free-running once the alt form is locked
      if (j.aim) { const [c, q] = j.aim; _v.fromArray(q).multiplyScalar(this.k ?? 1).applyQuaternion(c.g.quaternion).add(c.g.position).sub(j.g.position); j.g.scale.y = Math.max(.01, _v.length() / (this.k ?? 1)); j.g.quaternion.setFromUnitVectors(_dn, _v.normalize()); } // strut: always reaches the part it carries
      if (j.spin) add(j.spin[0], j.spin[1], 0, ease((t - .15) / .8) * 360 + (j.spin[2] ? time * j.spin[2] * (.4 + heat + t) : 0));
      j.m.compose(j.g.position, j.g.quaternion, _one); if (j.parent) j.m.premultiply(j.parent.m);
      if (!j.air) { const e = j.m.elements; for (const p of j.pts) low = Math.min(low, e[1] * p.x + e[5] * p.y + e[9] * p.z + e[13]); }
    }
    this.body.position.y = (this.lift ? this.lift(t) : 0) - low; // stand on whatever part is lowest
    this.fx?.(t, time, low);
    for (const j of this.joints) for (let i = 0; i < HITS; i++) j.dmg.glow.value[i] = Math.exp(-Math.max(0, time - j.dmg.born[i]) * 1.1);
    const fl = heat > .97 ? .82 + .18 * Math.sin(time * 23) * Math.sin(time * 7.1) : 1;
    heatColor(heat, this.mats.hot.emissive); this.mats.hot.emissiveIntensity = (.5 + heat * 2.6) * fl; this.hot.value.copy(this.mats.hot.emissive).multiplyScalar(.5 + heat * 2.2);
    this.mats.eye.emissiveIntensity = 2.4 * (1 - slump * .97);
  }
  posts() { this.root.updateWorldMatrix(true, true); const S = this.root.getWorldScale(new THREE.Vector3()).x, H = this.spec.height * S; return ['footL', 'footR'].map(n => { const p = this.named[n].g.getWorldPosition(new THREE.Vector3()); return { x: p.x, z: p.z, r: H * .08, h: H * .3 }; }); }
  // ---- damage ----
  shoot(ray, world, power = 1) {
    const M = []; this.root.updateWorldMatrix(true, true); this.root.traverseVisible(o => o.isMesh && M.push(o));
    for (const h of ray.intersectObjects(M, false)) {
      const { j, armour: k } = h.object.part, p = j.g.worldToLocal(h.point.clone());
      if (k && j.dmg.hit.value.some(v => v.w > 0 && p.distanceTo(_v.set(v.x, v.y, v.z)) < v.w * .8)) continue; // through an existing hole
      return this.hit(j, k ? j.plates.find(q => q.mesh === h.object && h.faceIndex * 3 >= q.o && h.faceIndex * 3 < q.o + q.n) : null, p, h.point, h.face.normal.clone().transformDirection(h.object.matrixWorld), ray.ray.direction, world, power);
    }
    return null;
  }
  hit(j, plate, local, point, normal, dir, world, power) {
    const H = this.spec.height, S = this.root.getWorldScale(_v).x, out = normal.dot(dir) > 0 ? normal.negate() : normal, size = H * S * .035 * Math.sqrt(power), v0 = Math.sqrt(G * H * S), res = { joint: j.name, plate: false, limb: false };
    const lean = this.root.worldToLocal(point.clone().add(dir)).sub(this.root.worldToLocal(point.clone())).normalize(); this.rock.vx += lean.z * 26 * power * Math.sqrt(9 / H); this.rock.vz -= lean.x * 26 * power * Math.sqrt(9 / H);
    world?.sparks(point, out, H * S, 14);
    if (plate) {
      const n = j.dmg.n++ % HITS; j.dmg.hit.value[n].set(local.x, local.y, local.z, H * .036 * Math.sqrt(power) * (.8 + Math.random() * .5)); j.dmg.born[n] = this.time;
      const c = this.tint(plate.k); if (world) for (let i = 0; i < 3; i++) world.shard(point, size * (.25 + Math.random() * .5), c, out, v0);
      plate.hp -= power; if (plate.hp <= 0) { this.drop(j, plate, world, out); res.plate = true; }
    } else {
      j.hp -= power; if (world) for (let i = 0; i < 1; i++) world.shard(point, size * .4, '#3b4246', out, v0);
      if (j.hp <= 0) { let a = j; while (a && !a.name.startsWith('arm')) a = a.parent; if (a && !a.off) { this.arm(a.name.slice(3), false, world); res.limb = true; } }
    }
    return res;
  }
  drop(j, p, world, out = new THREE.Vector3(0, 0, 1)) { // a plate tears off whole, keeping its paint and its bites
    if (p.gone) return; p.gone = true; const A = p.mesh.geometry.attributes.position; A.array.fill(0, p.o * 3, (p.o + p.n) * 3); A.needsUpdate = true;
    if (!world) return;
    let g = new THREE.BufferGeometry(); const a = p.keep.slice(); for (let i = 0; i < a.length; i += 3) { a[i] -= p.c.x; a[i + 1] -= p.c.y; a[i + 2] -= p.c.z; }
    g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.computeVertexNormals(); if (!p.whole) { g = thicken(g, this.spec.height * .014); g.computeVertexNormals(); }
    const dmg = { hit: { value: j.dmg.hit.value.map(v => v.clone()) }, glow: { value: new Array(HITS).fill(0) }, off: { value: p.c.clone() } }, m = new THREE.Mesh(g, this.armourMat(p.k, dmg)), v0 = Math.sqrt(G * this.spec.height * this.root.scale.x);
    j.g.updateWorldMatrix(true, false); m.applyMatrix4(new THREE.Matrix4().makeTranslation(p.c.x, p.c.y, p.c.z).premultiply(j.g.matrixWorld));
    world.add(m, hull([g]), out.clone().multiplyScalar(v0 * .22).add(new THREE.Vector3(0, v0 * .12, 0)), 1.6 * Math.sqrt(9 / this.spec.height));
  }
  arm(s, on, world) {
    const j = this.named['arm' + s]; if (!j || on === !j.off) return;
    if (on) { j.off = false; j.g.visible = true; return; }
    if (world) {
      this.root.updateWorldMatrix(true, true); const inv = new THREE.Matrix4(), G2 = new THREE.Group(), pts = [];
      for (const k of this.joints) { let a = k; while (a && a !== j) a = a.parent; if (a) for (const p of k.pts) pts.push(p.clone().applyMatrix4(k.g.matrixWorld)); }
      const c = new THREE.Box3().setFromPoints(pts).getCenter(new THREE.Vector3()), sc = this.root.getWorldScale(new THREE.Vector3()).x, q = this.root.getWorldQuaternion(new THREE.Quaternion());
      G2.position.copy(c); G2.quaternion.copy(q); G2.updateMatrixWorld(); inv.copy(G2.matrixWorld).invert();
      const from = []; j.g.traverse(o => from.push(o)); const copy = j.g.clone(true); let nth = 0; copy.traverse(o => { const src = from[nth++].part; if (!o.isMesh) return; o.geometry = o.geometry.clone(); if (src.armour) { const d = src.j.dmg; o.material = this.armourMat(src.armour, { hit: { value: d.hit.value.map(v => v.clone()) }, glow: { value: new Array(HITS).fill(0) }, off: { value: new THREE.Vector3() } }); } });
      copy.matrixAutoUpdate = true; new THREE.Matrix4().multiplyMatrices(inv, j.g.matrixWorld).decompose(copy.position, copy.quaternion, copy.scale); G2.add(copy);
      const v0 = Math.sqrt(G * this.spec.height * sc), side = new THREE.Vector3(s === 'L' ? 1 : -1, 0, .3).applyQuaternion(q);
      world.add(G2, hullPts(pts.map(p => p.applyMatrix4(inv))), side.multiplyScalar(v0 * .1), .5 * Math.sqrt(9 / this.spec.height), true); world.sparks(c, side, this.spec.height * sc, 24);
    }
    j.off = true; j.g.visible = false;
  }
  repair() {
    for (const s of ['L', 'R']) this.arm(s, true);
    for (const j of this.joints) { j.hp = 3; j.dmg.n = 0; j.dmg.hit.value.forEach(v => v.set(0, 0, 0, 0)); for (const p of j.plates) { p.hp = p.max; if (p.gone) { p.gone = false; const A = p.mesh.geometry.attributes.position; A.array.set(p.keep, p.o * 3); A.needsUpdate = true; } } }
  }
}
const hullPts = pts => { const g = new THREE.BufferGeometry().setFromPoints(pts); return hull([g]); };

// ---------- falling parts: rigid bodies on flat ground, solved with contact impulses and friction ----------
class Debris {
  constructor(scene, max = 60) {
    this.scene = scene; this.max = max; this.list = []; this.mat = {}; this.sp = []; this.acc = 0; this.posts = []; // posts: [{ x, z, r, h }] legs that loose parts bounce off
    this.sm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: '#ffb45a' }), 160); this.sm.frustumCulled = false; this.sm.count = 0; scene.add(this.sm);
  }
  add(o, pts, v, spin = 3, big = false) {
    const b = new THREE.Box3().setFromPoints(pts), z = b.getSize(new THREE.Vector3()), i = (a, c) => 12 / (a * a + c * c + 1e-9), R = () => (Math.random() - .5) * 2;
    this.scene.add(o); this.list.push({ o, pts, big, v, w: new THREE.Vector3(R(), R(), R()).multiplyScalar(spin), I: new THREE.Vector3(i(z.y, z.z), i(z.x, z.z), i(z.x, z.y)), r: z.length() / 2, still: 0, sleep: false });
    const s = this.list.filter(d => !d.big); if (s.length > this.max) this.remove(s[0]);
  }
  remove(d) { this.scene.remove(d.o); this.list.splice(this.list.indexOf(d), 1); }
  shard(p, size, color, n, v0) { // splinter of plate: a thin uneven wedge
    const g = new THREE.TetrahedronGeometry(size, 0), a = g.attributes.position, k = [0, 1, 2, 3].map(() => .6 + Math.random() * .8), id = {}; let c = 0;
    for (let i = 0; i < a.count; i++) { const key = [a.getX(i), a.getY(i), a.getZ(i)].map(Math.sign).join(); id[key] ??= c++; const f = k[id[key] % 4]; a.setXYZ(i, a.getX(i) * f, a.getY(i) * f, a.getZ(i) * f * .4); } g.computeVertexNormals();
    const m = new THREE.Mesh(g, this.mat[color] ??= new THREE.MeshStandardMaterial({ color, roughness: .55, flatShading: true })); m.castShadow = true; m.position.copy(p).addScaledVector(n, size); m.quaternion.setFromEuler(new THREE.Euler(Math.random() * 6, Math.random() * 6, 0));
    m.small = true; this.add(m, hull([g]), n.clone().multiplyScalar(v0 * (.15 + Math.random() * .3)).add(new THREE.Vector3(Math.random() - .5, Math.random() * .7, Math.random() - .5).multiplyScalar(v0 * .35)), 9 * Math.sqrt(.3 / size));
  }
  sparks(p, n, H, c) { for (let i = 0; i < c; i++) this.sp.push({ p: p.clone(), v: n.clone().multiplyScalar(.4 + Math.random()).add(new THREE.Vector3(Math.random() - .5, Math.random() * .8, Math.random() - .5)).multiplyScalar(Math.sqrt(G * H) * .55), a: 0, l: (.25 + Math.random() * .35) * Math.sqrt(H / 9), s: H * .0022 }); if (this.sp.length > 160) this.sp.splice(0, this.sp.length - 160); }
  clear() { while (this.list.length) this.remove(this.list[0]); this.sp.length = 0; this.draw(); }
  get busy() { return this.sp.length > 0 || this.list.some(d => !d.sleep || d.o.small); }
  step(dt) {
    this.acc = Math.min(.05, this.acc + dt); const h = 1 / 120;
    while (this.acc >= h) { this.acc -= h; for (const d of this.list) if (!d.sleep) this.solve(d, h); }
    this.tidy(dt); for (const s of this.sp) { s.a += dt; s.v.y -= G * dt; s.p.addScaledVector(s.v, dt); if (s.p.y < 0) { s.p.y = 0; s.v.y *= -.35; } } this.sp = this.sp.filter(s => s.a < s.l); this.draw();
  }
  draw() { const m = new THREE.Matrix4(), q = new THREE.Quaternion(), z = new THREE.Vector3(0, 0, 1); this.sp.forEach((s, i) => { const k = 1 - s.a / s.l, L = s.v.length(); q.setFromUnitVectors(z, _v.copy(s.v).normalize()); m.compose(s.p, q, new THREE.Vector3(s.s * k, s.s * k, s.s * 2 + L * .02 * k)); this.sm.setMatrixAt(i, m); }); this.sm.count = this.sp.length; this.sm.instanceMatrix.needsUpdate = true; }
  // splinters shrink away once they have been lying for a while, so the ground stays readable. Plates and arms stay
  tidy(dt) { for (const d of [...this.list]) if (d.sleep && d.o.small) { d.age = (d.age || 0) + dt; if (d.age > 5) d.o.scale.setScalar(Math.max(.01, 1 - (d.age - 5))); if (d.age > 6) this.remove(d); } }
  solve(d, h) {
    const { o, v, w, I } = d, q = o.quaternion, inv = x => x.applyQuaternion(_q.copy(q).invert()).multiply(I).applyQuaternion(q); // world inverse inertia times x
    v.y -= G * h; o.position.addScaledVector(v, h); const L = w.length(); if (L > 1e-6) q.premultiply(new THREE.Quaternion().setFromAxisAngle(w.clone().divideScalar(L), L * h)).normalize();
    for (const s of this.posts) { const x = o.position.x - s.x, z = o.position.z - s.z, k = Math.hypot(x, z) || 1e-6, R = s.r + d.r * .55; if (k < R && o.position.y < s.h) { const u = (v.x * x + v.z * z) / k, add = Math.max(0, .6 * Math.sqrt(s.r) - u); v.x += x / k * add; v.z += z / k * add; } }
    const C = []; let deep = 0; for (const p of d.pts) { const r = p.clone().applyQuaternion(q), y = r.y + o.position.y; if (y < 0) { C.push(r); deep = Math.max(deep, -y); } }
    if (!C.length) return void (d.still = 0);
    const up = new THREE.Vector3(0, 1, 0), soft = .35 * Math.sqrt(d.r), vel = r => w.clone().cross(r).add(v), push = (r, n, j) => { v.addScaledVector(n, j); w.add(inv(r.clone().cross(n).multiplyScalar(j))); };
    const want = C.map(r => { const n = vel(r).y; return n < -soft ? -.24 * n : 0; });
    for (let k = 0; k < 5; k++) C.forEach((r, i) => {
      const u = vel(r), rn = r.clone().cross(up), jn = Math.max(0, (want[i] - u.y) / (1 + rn.dot(inv(rn.clone())))); if (jn) push(r, up, jn);
      const f = vel(r); f.y = 0; const s = f.length(); if (s > 1e-4) { f.divideScalar(-s); const rf = r.clone().cross(f); push(r, f, Math.min(.65 * Math.max(jn, G * h / C.length), s / (1 + rf.dot(inv(rf.clone()))))); }
    });
    o.position.y += deep * .5; w.multiplyScalar(.995);
    d.still = v.length() < .12 * Math.sqrt(d.r) && w.length() < .35 / Math.sqrt(d.r) ? d.still + h : 0; if (d.still > .35) d.sleep = true;
  }
}

// ---------- shared details ----------
const louvres = (j, x, y, z, w, h, n, rx = 0, ry = 0) => { // heat vent: glowing slots between dark fins
  const M = g => at(g, x, y, z, rx, ry);
  j.add('hot', M(new THREE.BoxGeometry(w, h, h * .12)));
  for (let i = 0; i < n; i++) j.add('dark', M(at(new THREE.BoxGeometry(w * 1.06, h / n * .5, h * .3), 0, -h / 2 + h * (i + .5) / n, h * .04, 28)));
};
const nozzle = (j, x, y, z, r, l, rx = 0) => { // opening faces -Y before rx
  const M = g => at(g, x, y, z, rx);
  j.add('steel', M(cyl(r, r * .72, l, 18))); j.add('hot', M(at(cyl(r * .8, r * .8, l * .06, 18), 0, -l * .5, 0)));
};
const wheel = (j, x, y, z, r, w) => {
  j.add('dark', at(cylX(r, w, 22), x, y, z)); j.add('steel', at(cylX(r * .56, w * 1.08, 12), x, y, z)); j.add('frame', at(cylX(r * .26, w * 1.2, 8), x, y, z));
  for (let i = 0; i < 16; i++) { const a = i / 16 * 360; j.add('dark', at(at(new THREE.BoxGeometry(w * 1.04, r * .1, r * .16), 0, r, 0), x, y, z, a)); }
};

// ================= FLINT, 4.5 m: digitigrade runner / four-wheeled dart =================
function flint(m) {
  m.lift = t => { const T = .32 * seconds('flint'), x = (t - .42) / .32; return x > 0 && x < 1 ? G * T * T / 2 * x * (1 - x) : 0; }; // a real jump: airtime sets the height
  const pel = m.joint('pelvis', null, [[0, 0, -.1]], [[0, 0, .05], [90, 0, 0]], { when: [0, .74], kr: [[.2, [30, 0, 0]], [.42, [52, 0, 0]]], s: [6, 0, 0], i: [.8, 0, 0] });
  pel.add('frame', box(.6, .34, .5)).add('paint', at(front([[-.2, .2], [.2, .2], [.12, -.3], [-.12, -.3]], .16), 0, -.05, .28));
  const tor = m.joint('torso', pel, [[0, .2, 0], [14, 0, 0]], [[0, .2, 0]], { when: [0, .6], kr: [[.2, [22, 0, 0]]], s: [34, 0, 6], i: [1.4, 1.2, 0, .6] });
  tor.add('frame', at(box(.44, .4, .4), 0, .1, 0));
  for (const s of [1, -1]) tor.add('paint', at(side([[-.36, .22], [.3, .1], [.62, .55], [.44, 1.12], [-.2, 1.3], [-.46, .9]], .15, .04), s * .285, .05, 0));
  tor.add('paint', at(side([[-.36, .22], [.3, .1], [.62, .55], [.6, .6], [-.4, .6]], .42, .02), 0, .05, 0), at(side([[-.41, .6], [-.3, .6], [-.3, 1.2], [-.46, .9]], .42, .01), 0, .05, 0)); // the well the head drops into
  tor.add('second', at(front([[-.2, 0], [.2, 0], [.3, .5], [0, .66], [-.3, .5]], .16), 0, .35, .56));
  tor.add('paint', at(side([[-.5, .1], [-.16, .3], [-.05, 1.5], [-.36, 1.9], [-.44, 1.1]], .16, .04), 0, .1, -.32)); // dorsal fin
  tor.add('second', at(side([[-.4, 1.25], [-.1, 1.05], [-.05, 1.5], [-.36, 1.9]], .18, .04), 0, .1, -.32));
  louvres(tor, .27, .75, -.4, .24, .55, 5, 0, 180); louvres(tor, -.27, .75, -.4, .24, .55, 5, 0, 180);
  nozzle(tor, .22, .14, -.42, .15, .34, 8); nozzle(tor, -.22, .14, -.42, .15, .34, 8);
  const head = m.joint('head', tor, [[0, 1.32, .22], [-10, 0, 0]], [[0, .72, .04], [0, 0, 0]], { when: [.08, .32], s: [30, 0, 0], i: [0, 5, 0, 1.7] });
  mask(m, head, 'ninja', .42);
  for (const s of [1, -1]) m.joint('hatch' + s, tor, [[s * .22, 1.23, .15], [26, 0, s * -16]], [[s * .22, 1.23, .15], [26, 0, s * 90]], { when: [.3, .48] }).add('second', at(box(.05, .215, .78, { c: .012 }), 0, .11, 0)).add('paint', at(box(.03, .1, .6, { c: .008 }), s * .03, .11, 0));
  for (const s of [1, -1]) {
    const S = s > 0 ? 'L' : 'R';
    tor.add('frame', at(cylX(.13, .5), s * .5, 1.0, .02)).add('hot', at(cylX(.1, .1), s * .7, 1.0, .02));
    const arm = m.joint('arm' + S, tor, [[s * .78, 1.0, .02], [-8, 0, s * 14]], [[s * .8, .98, .33]], { when: [0, .72], kr: [[.2, [34, 0, s * 20]], [.42, [-30, 0, s * 12]]], s: [-30, 0, 0], i: [2.5, 0, 0, s] });
    wheel(arm, 0, 0, 0, .42, .26);
    arm.add('paint', at(side([[-.5, -.1], [-.46, .34], [-.1, .56], [.12, .56], [.16, .47], [-.06, .47], [-.38, .26], [-.42, -.1]].reverse(), .36, .02), s * .04, 0, 0)).add('frame', at(box(.18, .7, .2), 0, -.5, 0));
    const fore = m.joint('fore' + S, arm, [[0, -.82, 0], [-52, 0, 0]], [[s * .3, -.82, -.04], [183, 0, 0]], { when: [.05, .9], kr: [[.42, [-50, 0, 0]], [.6, [40, 0, 0]]], i: [2, 0, 0, s * 2] });
    fore.add('frame', cylX(.13, .28), at(cylX(.1, .5), s * -.2, 0, 0)).add('paint', at(side([[-.18, .1], [.2, .1], [.24, -.7], [-.12, -.8]], .28, .05), 0, 0, 0));
    fore.add('steel', at(side([[.02, -.35], [.2, -.3], [.34, -1.0], [.05, -2.05], [-.06, -1.0]], .07, .025), s * .14, 0, .08));
    fore.add('hot', at(side([[.05, -.6], [.1, -.6], [.12, -1.1], [.05, -1.75]], .085, .005), s * .14, 0, .07));
    fore.add('second', at(box(.12, .5, .34), s * .2, -.42, .02));
    const th = m.joint('thigh' + S, pel, [[s * .42, -.08, 0], [-42, 0, s * 5]], [[s * .42, -.08, .3]], { when: [0, .72], kr: [[.2, [-88, 0, s * 7]], [.42, [-34, 0, s * 4]]], s: [-22, 0, 0], i: [-1, 0, 0] });
    th.add('frame', cylX(.2, .34)).add('paint', at(side([[-.26, .16], [.24, .2], [.3, -.5], [.12, -1.02], [-.14, -1.02], [-.32, -.4]], .34, .06), s * .03, 0, 0)).add('second', at(box(.08, .5, .3), s * .22, -.42, 0));
    const sh = m.joint('shin' + S, th, [[0, -1.05, 0], [88, 0, 0]], [[s * .16, -1.05, 0]], { when: [0, .76], kr: [[.2, [122, 0, 0]], [.42, [26, 0, 0]]], s: [40, 0, 0], i: [1.7, 0, 0] });
    sh.add('frame', cylX(.16, .36)).add('second', at(side([[-.2, .22], [.22, .26], [.26, -.2], [.1, -1.0], [-.1, -1.0], [-.24, -.3]], .28, .05)));
    wheel(sh, s * .24, -.36, 0, .46, .22);
    const mt = m.joint('foot' + S, sh, [[0, -1.02, 0], [-64, 0, 0]], [[0, -1.0, -.3], [180, 0, 0]], { when: [0, .95], kr: [[.2, [-82, 0, 0]], [.42, [-20, 0, 0]], [.55, [0, 0, 0]]], s: [-18, 0, 0], i: [-.7, 0, 0] });
    mt.add('frame', cylX(.12, .3)).add('paint', at(side([[-.12, .08], [.14, .1], [.16, -.66], [-.06, -.72]], .24, .04)));
    const toe = m.joint('toe' + S, mt, [[0, -.7, .02], [18, 0, 0]], [[0, -.6, .0], [92, 0, 0]], { when: [.3, .6] });
    toe.add('frame', at(side([[-.3, .08], [.1, .16], [.6, -.03], [.6, -.08], [-.3, -.08]], .16, .02), s * .1, 0, 0), at(side([[-.1, .1], [.1, .14], [.5, -.03], [.5, -.08], [-.1, -.08]], .14, .02), s * -.1, 0, 0));
  }
}

// ================= TEMPER, 9 m: line duellist / tracked gun carrier =================
function temper(m) {
  const pel = m.joint('pelvis', null, [[0, 0, 0]], [[0, 0, -2.4]], { when: [.15, .85], kr: [[.4, [8, 0, 0]]], i: [0, 0, .5] });
  pel.add('steel', at(cyl(.42, .42, 1.1, 14), 0, .6, 0)).add('frame', box(1.5, .7, 1.1)).add('second', at(front([[-.62, .38], [.62, .38], [.42, -.26], [-.42, -.26]], .3), 0, -.05, .6));
  for (const s of [1, -1]) pel.add('paint', at(side([[-.5, .3], [.6, .35], [.7, -.5], [-.4, -.7]], .28), s * .95, 0, 0, 0, 0, s * 8));
  const tor = m.joint('torso', pel, [[0, .4, 0]], [[0, .3, .8], [90, 0, 0]], { when: [0, .88], kp: [[.46, [0, .4, 0]], [.68, [0, .75, .35]]], kr: [[.16, [12, 0, 0]], [.46, [14, 0, 0]]], s: [32, 0, -5], i: [1, 1.5, 0, .5] });
  tor.add('frame', at(box(1.3, 1, 1), 0, .3, 0));
  const chest = (d, z, notch) => at(front([[-.9, 0], [.9, 0], [1.5, 1.0], [1.4, 1.9], [.66, 2.15], ...(notch ? [[.56, 2.15], [.56, 1.0], [-.56, 1.0], [-.56, 2.15]] : []), [-.66, 2.15], [-1.4, 1.9], [-1.5, 1.0]], d, .04), 0, .75, z);
  tor.add('paint', chest(.19, .755), chest(1.34, -.01, true), chest(.17, -.765)); // hollow behind the breastplate, so the head has somewhere to go
  tor.add('second', at(front([[-.55, 0], [.55, 0], [.95, .62], [.8, 1.1], [-.8, 1.1], [-.95, .62]], .5, .14), 0, 1.15, .85));
  louvres(tor, .5, .98, .92, .55, .42, 4, 14); louvres(tor, -.5, .98, .92, .55, .42, 4, 14);
  tor.add('frame', at(box(1.7, 1.8, .7), 0, 1.75, -1.0)).add('paint', at(box(.7, 1.5, .5, { tw: .8 }), -.75, 1.8, -1.4));
  louvres(tor, -.75, 1.75, -1.68, .5, 1.0, 6, 0, 180); // pack radiators
  const gun = m.joint('gun', tor, [[.62, 1.7, -1.5]], [[0, 1.0, -1.55]], { when: [.82, 1] });
  gun.add('second', at(box(1.0, 1.5, .8, { tw: .7, td: .8 }), 0, .2, 0)).add('steel', at(cyl(.2, .17, 3.6, 12), 0, 2.2, 0)).add('frame', at(cyl(.27, .27, .6, 10), 0, 3.9, 0), at(cyl(.27, .27, .5, 10), 0, 1.4, 0)).add('hot', at(cyl(.29, .29, .16, 10), 0, 3.55, 0), at(cyl(.28, .28, .12, 10), 0, 1.95, 0));
  const head = m.joint('head', tor, [[0, 2.95, .1]], [[0, 1.7, .08]], { when: [.05, .28], s: [28, 0, 0], i: [0, 7, 0, 1.4] });
  mask(m, head, 'knight', .98);
  for (const s of [1, -1]) m.joint('hatch' + s, tor, [[s * .6, 2.96, 0], [0, 0, s * -14]], [[s * .6, 2.96, 0], [0, 0, s * 90]], { when: [.27, .44] }).add('paint', at(box(.12, .57, 1.34, { c: .03 }), 0, .3, 0)).add('second', at(box(.07, .3, 1.0, { c: .02 }), s * .08, .3, 0)).add('frame', at(box(.2, .4, .7, { c: .02 }), 0, -.12, 0));
  for (const s of [1, -1]) {
    const S = s > 0 ? 'L' : 'R';
    tor.add('frame', at(cylX(.4, .5), s * 1.6, 2.2, 0)).add('hot', at(cylX(.33, .1), s * 1.86, 2.2, 0));
    m.joint('rail' + s, tor, [[s * .4, 1.2, -.95]], [[s * 1.25, .85, -1.0]], { when: [.3, .76] }).add('steel', cylX(.2, 1.2));
    m.joint('hipbar' + s, pel, [[s * .45, -.3, 0]], [[s * 1.3, -.3, 0]], { when: [.42, .76] }).add('steel', cylX(.26, 1.3));
    const arm = m.joint('arm' + S, tor, [[s * 2.0, 2.2, 0], [6, 0, s * 9]], [[s * 2.1, .75, -1.02], [-180, 0, 0]], { when: [.04, .8], kr: [[.16, [22, 0, s * 12]]], s: [-28, 0, 0], i: [1.6, 0, 0, s] });
    arm.add('frame', cylX(.42, .7)).add('paint', at(front([[s * -.45, -.45], [s * .5, -.6], [s * .72, .3], [s * .3, .75], [s * -.45, .6]], 1.35, .14), s * .1, .1, 0)).add('second', at(box(.62, .2, 1.4), s * .1, -.45, 0)).add('frame', at(box(.5, 1.3, .55), 0, -1.05, 0));
    const fore = m.joint('fore' + S, arm, [[0, -1.6, 0], [-26, 0, 0]], [[s > 0 ? .12 : 0, s > 0 ? -.7 : -.95, 0]], { when: [.2, .8], i: [1.5, 0, 0, s * 1.3] });
    fore.add('frame', cylX(.3, .62), at(cylX(.2, .9), s * .1, .12, 0)).add('paint', at(box(.84, 1.5, 1, { tw: .8, td: .8 }), 0, -.85, 0));
    if (s > 0) { // left: pile driver behind a shield
      fore.add('steel', at(cyl(.24, .24, 1.3, 12), 0, -1.9, .1), at(cyl(.02, .24, .6, 12), 0, -2.85, .1)).add('frame', at(cyl(.44, .44, .6, 10), 0, -1.7, .1)).add('hot', at(cyl(.46, .46, .13, 10), 0, -1.55, .1)); louvres(fore, 0, -.75, .5, .5, .7, 4, 3);
      fore.add('second', at(side([[-.8, .7], [.75, .9], [1.0, -.6], [.5, -2.1], [-.4, -1.9], [-.95, -.4]], .26, .1), .66, -.2, .1)).add('paint', at(side([[-.35, .3], [.4, .4], [.5, -.5], [.2, -1.4], [-.2, -1.3], [-.45, -.4]], .14, .05), .82, -.2, .1));
    } else { // right: twin autocannon
      fore.add('frame', at(box(.74, .7, .9), 0, -1.75, .05)).add('second', at(box(.5, 1.1, .3), 0, -.95, -.55)); for (const o of [-.17, .17]) fore.add('steel', at(cyl(.13, .11, 1.5, 10), o, -2.6, .1)).add('frame', at(cyl(.17, .17, .3, 10), o, -3.3, .1)).add('hot', at(cyl(.18, .18, .1, 10), o, -3.05, .1)); louvres(fore, 0, -.75, .5, .5, .7, 4, 3);
    }
    const th = m.joint('thigh' + S, pel, [[s * .85, -.3, 0], [-10, 0, s * 5]], [[s * 2.12, -.3, 0], [-90, 0, 0]], { when: [0, .76], kp: [[.42, [s * 1.0, -.3, 0]]], kr: [[.16, [-34, 0, s * 5]], [.42, [-62, 0, s * 8]]], s: [-26, 0, 0], i: [-.6, 0, 0] });
    th.add('frame', cylX(.38, .7), at(box(.6, 1.8, .7), 0, -.9, 0)).add('paint', at(side([[-.5, -.1], [.55, 0], [.62, -1.0], [.4, -1.6], [-.4, -1.5]], .92, .12)));
    th.add('dark', at(side([[-.75, .1], [-.2, .35], [.1, .1], [.1, -1.75], [-.2, -1.85], [-.78, -1.8]], .8, .06), s * .05, 0, 0)); for (let i = 0; i < 9; i++) th.add('frame', at(box(.92, .1, .14, { c: .02 }), s * .05, .02 - i * .215, -.78)); for (let i = 0; i < 4; i++) th.add('steel', at(cylX(.2, .9, 12), s * .05, -.1 - i * .46, -.42)); // the thighs carry track too
    const sh = m.joint('shin' + S, th, [[0, -1.95, 0], [18, 0, 0]], [[0, -1.95, 0], [0, 0, 0]], { when: [0, .8], kr: [[.16, [62, 0, 0]], [.42, [84, 0, 0]]], s: [44, 0, 0], i: [1.1, 0, 0] });
    sh.add('frame', cylX(.36, .9)).add('second', at(side([[.2, .4], [.8, .25], [.7, -.35], [.3, -.4]], .7, .1))).add('paint', at(side([[-.1, 0], [.6, -.1], [.8, -.7], [.62, -1.85], [-.1, -1.95]], 1.06, .14)));
    // track pod down the calf
    sh.add('dark', at(side([[-.75, -.0], [-.2, .35], [.1, .1], [.1, -1.9], [-.3, -2.05], [-.78, -1.6]], .8, .06), s * .05, 0, 0));
    for (let i = 0; i < 9; i++) sh.add('frame', at(box(.92, .1, .14, { c: .02 }), s * .05, -.1 - i * .19, -.78));
    for (let i = 0; i < 4; i++) sh.add('steel', at(cylX(.2, .9, 12), s * .05, -.15 - i * .47, -.42));
    const ft = m.joint('foot' + S, sh, [[0, -2.0, .05], [-8, 0, 0]], [[0, -1.85, -.05], [84, 0, 0]], { when: [0, .9], kr: [[.16, [-28, 0, 0]], [.42, [-22, 0, 0]], [.7, [10, 0, 0]]], s: [-18, 0, 0], i: [-.5, 0, 0] });
    ft.add('frame', cylX(.28, .8)).add('paint', at(side([[-.7, .0], [.1, .36], [.75, .1], [1.15, -.22], [1.15, -.42], [-.7, -.42]], 1.02, .1))).add('second', at(box(1.06, .22, .4), 0, -.28, 1.0));
  }
}

// ================= BELLOWS, 22 m: heavy flier / VTOL lifter =================
function bellows(m) {
  const pel = m.joint('pelvis', null, [[0, 0, 0]], [[0, 0, -3.5], [90, 0, 0]], { when: [0, .84], kr: [[.18, [12, 0, 0]], [.36, [14, 0, 0]], [.62, [58, 0, 0]]], i: [0, 0, .4] });
  pel.add('frame', box(3.6, 1.7, 2.8)).add('second', at(front([[-1.1, .9], [1.1, .9], [.7, -1.7], [-.7, -1.7]], .8), 0, -.2, 1.5));
  const tor = m.joint('torso', pel, [[0, .8, 0], [5, 0, 0]], [[0, .6, 0]], { when: [.1, .8], s: [28, 0, 4], i: [.9, 0, 0, .4] });
  tor.add('frame', at(box(3, 2, 2.6), 0, .9, 0));
  const hold = (d, z, notch) => at(front([[-2, 0], [2, 0], [3.6, 2.6], [3.3, 5.2], [1.4, 6.0], ...(notch ? [[1, 6], [1, 3.4], [-1, 3.4], [-1, 6]] : []), [-1.4, 6.0], [-3.3, 5.2], [-3.6, 2.6]], d, .1), 0, 1.5, z);
  tor.add('paint', hold(.5, 1.85), hold(2.65, .275, true), hold(1.05, -1.575));
  tor.add('second', at(front([[-1.1, 0], [1.1, 0], [1.9, 1.8], [1.2, 3.2], [-1.2, 3.2], [-1.9, 1.8]], 1, .3), 0, 2.9, 2.1));
  tor.add('frame', at(cylZ(1.25, 1.25, .8, 24), 0, 4.55, 2.5)).add('hot', at(cylZ(.95, .95, .2, 24), 0, 4.55, 2.9));
  for (let i = 0; i < 6; i++) tor.add('dark', at(new THREE.BoxGeometry(1.9, .14, .3), 0, 4.55, 2.95, 0, 0, i * 30));
  for (const s of [1, -1]) louvres(tor, s * 2.15, 3.0, 2.12, 1.1, 1.5, 5, 0, 0);
  // nose hangs down the back as a tail, swings up to lead the aircraft
  const nose = m.joint('nose', tor, [[0, 6.2, -3.6], [-176, 0, 0]], [[0, 8.1, -1.75]], { when: [.56, .9], kp: [[.7, [0, 8.1, -3.4]]] });
  nose.add('paint', at(side([[-1.4, -.6], [1.2, -.6], [1.0, 2.4], [.2, 5.2], [-.3, 5.2], [-1.2, 2.6]], 2.6, .5))).add('second', at(side([[-.7, 3.2], [.5, 3.4], [.15, 6.3], [-.15, 6.3]], 1.5, .3))).add('dark', at(side([[-1.55, 1.0], [-1.1, .8], [-.95, 2.6], [-.7, 3.6], [-1.15, 2.9]], 1.5, .2))).add('eye', at(box(.9, .16, .16, { c: .03 }), 0, 2.4, -1.45));
  const head = m.joint('head', tor, [[0, 7.5, .7]], [[0, 4.95, .35]], { when: [.06, .3], s: [24, 0, 0], i: [0, 5, 0, 2] });
  mask(m, head, 'winged', 1.9);
  for (const s of [1, -1]) m.joint('hatch' + s, tor, [[s * 1.12, 7.66, .52], [0, 0, s * -14]], [[s * 1.12, 7.66, .52], [0, 0, s * 90]], { when: [.29, .46] }).add('paint', at(box(.26, 1.06, 2.06, { c: .06 }), 0, .56, 0)).add('second', at(box(.12, .6, 1.5, { c: .04 }), s * .16, .56, 0));
  for (const s of [1, -1]) {
    const S = s > 0 ? 'L' : 'R';
    // leaves the ground on its engines once the legs have pushed
    m.lift ??= t => 8.5 * Math.pow(Math.max(0, (t - .34) / .66), 1.25);
    // shoulder nacelle: intake faces up in robot form, forward in the air
    const nac = m.joint('nac' + S, tor, [[s * 4.8, 8.0, -.9], [16, 0, s * -10]], [[s * 5.6, 3.8, -1.1]], { when: [.3, .72] });
    nac.add('paint', at(cyl(1.55, 2.05, 5.2, 16), 0, 0, 0)).add('second', at(cyl(2.12, 2.2, .9, 16), 0, 2.6, 0)).add('dark', at(cyl(1.85, 1.85, .2, 16), 0, 3.0, 0)).add('steel', at(cyl(.05, .6, 1.1, 12).rotateX(Math.PI), 0, 3.2, 0));
    const fan = m.joint('fan' + S, nac, [[0, 3.12, 0]], null, { spin: [0, 1, s * 70] });
    for (let i = 0; i < 8; i++) fan.add('steel', at(at(new THREE.BoxGeometry(1.7, .08, .42), .95, 0, 0, 34), 0, 0, 0, 0, i * 45));
    nac.add('hot', at(new THREE.TorusGeometry(1.92, .1, 6, 28).rotateX(Math.PI / 2), 0, 3.1, 0)); nozzle(nac, 0, -3.1, 0, 1.35, 1.3);
    // wing: a folded cape that opens
    const wing = m.joint('wing' + S, tor, [[s * 4.7, 4.0, -3.3], [0, s * 8, s * -80]], [[s * 2.4, 3.6, -3.75], [0, 0, 0]], { when: [.42, .92], s: [0, 0, s * -10], i: [0, 0, s * 1.2, .3] });
    wing.add('paint', front([[0, 2.2], [s * 5, 1.2], [s * 11, -2.4], [s * 11, -3.8], [s * 5, -3.0], [0, -3.2]], .55, .2)).add('second', at(front([[s * 7.6, -.45], [s * 11.05, -2.5], [s * 11.05, -3.9], [s * 7.6, -3.55]], .62, .2))).add('frame', at(front([[0, 1.6], [s * 3, 1.1], [s * 3, -2.4], [0, -2.6]], .9, .2)));
    louvres(wing, s * 4.4, -1.0, -.34, 1.6, 2.2, 6, 0, 180); louvres(wing, s * 4.4, -1.0, .34, 1.6, 2.2, 6);
    wing.add('paint', at(side([[-1.8, -3.8], [.1, -3.4], [.1, -.8], [-.4, -.8]], .35, .1), s * 10.9, 0, 0));
    tor.add('hot', at(cylX(.9, .2), s * 3.6, 4.9, .3));
    const arm = m.joint('arm' + S, tor, [[s * 4.5, 4.7, .6], [-4, 0, s * 13]], [[s * 4.9, 4.4, 2.2]], { when: [0, .72], kr: [[.18, [26, 0, s * 18]], [.4, [10, 0, s * 12]]], s: [-24, 0, 0], i: [1.3, 0, 0, s] });
    arm.add('frame', cylX(1, 1.7), at(box(1.4, 3.4, 1.5), 0, -1.9, 0)).add('second', at(box(1.9, 1.9, 2.1, { tw: 1.1 }), 0, -1.4, 0));
    const fore = m.joint('fore' + S, arm, [[0, -3.7, 0], [-30, 0, 0]], [[0, -3.7, 0]], { when: [.3, .76], i: [1.2, 0, 0, s * 1.5] });
    fore.add('frame', cylX(.8, 1.7)).add('paint', at(box(2.5, 3.8, 2.7, { tw: .74, td: .76 }), 0, -2.2, 0));
    if (s > 0) { fore.add('frame', at(box(1.6, 1.1, 1.5), 0, -4.4, 0)); for (let i = 0; i < 3; i++) fore.add('dark', at(box(.42, 1.6, .55), -.55 + i * .55, -5.3, .35, -12)); fore.add('dark', at(box(.45, 1.2, .5), -.95, -4.9, .6, -20, 0, 14)); fore.add('frame', at(box(.9, 2.6, 1.1), 1.75, -2.4, 0)).add('steel', at(cyl(.34, .28, 3.4, 10), 1.75, -4.9, 0), at(cyl(.02, .28, 1, 10), 1.75, -7.1, 0)).add('hot', at(cyl(.42, .42, .3, 10), 1.75, -3.9, 0)); }
    else { for (let i = 0; i < 4; i++) { const a = i * 90 + 45; fore.add('steel', at(cyl(.34, .34, 3, 10), Math.cos(a * D) * .62, -5.1, Math.sin(a * D) * .62)); fore.add('hot', at(cyl(.37, .37, .2, 10), Math.cos(a * D) * .62, -6.2, Math.sin(a * D) * .62)); } fore.add('frame', at(cyl(1.15, 1.25, 1.1, 12), 0, -4.3, 0)); }
    if (s < 0) louvres(fore, s * 1.22, -2.2, 0, 1.4, 2, 5, 0, s * 90);
    const th = m.joint('thigh' + S, pel, [[s * 1.9, -.5, 0], [-9, 0, s * 7]], [[s * 1.7, -.6, 0]], { when: [0, .66], kr: [[.18, [-50, 0, s * 8]], [.36, [-4, 0, s * 6]]], s: [-20, 0, 0], i: [-.5, 0, 0] });
    th.add('frame', cylX(.95, 1.7), at(box(1.4, 3.8, 1.6), 0, -1.9, 0)).add('paint', at(side([[-1.1, -.2], [1.2, 0], [1.4, -2.0], [.9, -3.2], [-.9, -3.1]], 2.1, .25)));
    const sh = m.joint('shin' + S, th, [[0, -4.0, 0], [16, 0, 0]], [[0, -4.0, 0]], { when: [0, .7], kr: [[.18, [74, 0, 0]], [.36, [6, 0, 0]]], s: [36, 0, 0], i: [.9, 0, 0] });
    sh.add('frame', cylX(.85, 2)).add('second', at(side([[.4, .9], [1.6, .5], [1.5, -.8], [.5, -.9]], 1.5, .2))).add('paint', at(side([[-1.3, 0], [1.2, -.2], [1.75, -1.6], [1.4, -4.0], [-1.6, -4.0], [-1.9, -1.8]], 2.5, .35)));
    louvres(sh, s * 1.27, -2.0, 0, 1.6, 2, 5, 0, s * 90); nozzle(sh, 0, -3.6, -1.9, .85, 1.7, 10);
    const ft = m.joint('foot' + S, sh, [[0, -4.1, .1], [-7, 0, 0]], [[0, -4.1, .1], [52, 0, 0]], { when: [0, .75], kr: [[.18, [-36, 0, 0]], [.36, [-14, 0, 0]]], s: [-16, 0, 0], i: [-.4, 0, 0] });
    ft.add('frame', cylX(.7, 1.8)).add('second', at(side([[-1.8, .1], [.2, .7], [1.8, .1], [2.6, -.6], [2.6, -1.0], [-1.8, -1.0]], 2.4, .25))).add('frame', at(box(.9, .5, 1.4), s * .7, -.72, 2.6), at(box(.9, .5, 1.4), s * -.7, -.72, 2.6));
  }
}

// ================= CRUCIBLE, 110 m: walking foundry / steelworks =================
function crucible(m) {
  // rows of lit windows on a face. ry turns the face, 0 looks along +Z
  const windows = (j, x, y, z, nx, ny, dx, dy, ry = 0, w = .9, h = 1.1) => { for (let a = 0; a < nx; a++) for (let b = 0; b < ny; b++) { if ((a * 7 + b * 13 + Math.round(x)) % 5 === 0) continue; j.add('lamp', at(at(new THREE.BoxGeometry(w, h, .4), (a - (nx - 1) / 2) * dx, (b - (ny - 1) / 2) * dy, 0), x, y, z, 0, ry)); } };
  const truss = (j, len, w, mat = 'steel') => { // lattice boom running down -Y
    for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) j.add(mat, at(new THREE.BoxGeometry(.7, len, .7), a * w, -len / 2, b * w));
    const n = Math.round(len / (w * 2)); for (let i = 0; i < n; i++) for (const f of [1, -1]) { const y = -(i + .5) * len / n, q = Math.hypot(w * 2, len / n), an = Math.atan2(w * 2, len / n) / D * (i % 2 ? 1 : -1); j.add(mat, at(new THREE.BoxGeometry(.45, q, .45), 0, y, f * w, 0, 0, an), at(new THREE.BoxGeometry(.45, q, .45), f * w, y, 0, an)); } };
  const pel = m.joint('pelvis', null, [[0, 0, 0]], null, { i: [0, 0, .25] });
  pel.add('frame', box(25, 9, 13.6)).add('second', at(box(27, 3, 19), 0, 6, 0));
  // short, wide hip apron
  m.joint('apron', pel, [[0, 3.5, 13.4]], [[0, 3.5, 13.4], [-180, 0, 0]], { when: [.58, .72] }).add('paint', at(front([[-9, 0], [9, 0], [6, -9], [-6, -9]], 2.2), 0, 0, -1.2));
  // hearth walls: slide down from the hips so the furnace stands on the ground
  const base = m.joint('base', pel, [[0, 0, 0]], [[0, -5.7, 0]], { when: [.66, .8] });
  base.add('second', at(box(26, 10.6, 1.2, { c: .2 }), 0, .1, 9.6));
  for (let i = 0; i < 4; i++) base.add('dark', at(new THREE.BoxGeometry(4.4, 7, .3), (i - 1.5) * 5.8, -1, 10.25)).add('hot', at(new THREE.BoxGeometry(3.8, 1.5, .3), (i - 1.5) * 5.8, -3.6, 10.35));
  for (const s of [1, -1]) for (const k of [0, 1]) { const b = m.joint('bay' + s + k, pel, [[s * 6, 0, 0]], [[s * 16.4, k ? 4.9 : -5.7, 0]], { when: [.72, .9], kp: [[.82, [s * 16.4, 0, 0]]] }); b.add('paint', at(box(12, 10.6, .7, { c: .15 }), 0, .1, k ? 7.5 : 8.4)); windows(b, s * 2, .1, k ? 7.8 : 8.7, 3, 2, 2.8, 3.6, 0, 1.6, 1.5); }
  const upper = m.joint('hearth', pel, [[0, 0, 0]], [[0, 4.9, 0]], { when: [.72, .82] });
  upper.add('second', at(box(26, 10.6, .9, { c: .2 }), 0, .1, 10.8)); windows(upper, 0, 0, 11.2, 7, 2, 3.2, 3.4, 0, 1.8, 1.4);
  const tor = m.joint('torso', pel, [[0, 5, 0]], null, { when: [.1, .9], s: [16, 0, 0], i: [.4, .5, 0, .4] });
  tor.add('frame', at(cyl(9, 11, 10, 16), 0, 4, 0));
  // chest with a real well in the roof: the head goes down into it and two hatches close over it
  const chest = [[-15, 0], [15, 0], [19.6, 6], [20, 25], [15, 31]], prof = (d, z, notch) => at(front([...chest, ...(notch ? [[7, 31], [7, 9], [-7, 9], [-7, 31]] : []), [-15, 31], [-20, 25], [-19.6, 6]], d, .5), 0, 6, z);
  tor.add('paint', prof(3, 10.5), prof(14, 2, true), prof(7, -8.5));
  tor.add('second', at(box(43, 3, 3.6), 0, 29, 11.8), at(box(43, 3, 8.5), 0, 29, -9.3), at(box(14.3, 3, 14.6), 14.3, 29, 2.4), at(box(14.3, 3, 14.6), -14.3, 29, 2.4), at(box(36, 2.4, 26), 0, 9, 0));
  // furnace mouth with two doors that part as heat climbs
  tor.add('frame', at(ring(9.4, 1.5, 28), 0, 20, 12.6), at(cylZ(9.4, 9.4, 2, 28), 0, 20, 11.2)).add('hot', at(cylZ(8.4, 8.4, .8, 28), 0, 20, 12.5));
  for (let i = 0; i < 8; i++) tor.add('steel', at(at(new THREE.BoxGeometry(1.5, 2.8, 2), 0, 10.4, 0), 0, 20, 13, 0, 0, i * 45));
  for (const s of [1, -1]) { const d = m.joint('door' + s, tor, [[s * 1.0, 20, 14.2]], [[s * 4.6, 20, 14.2]], { when: [.84, 1], h: [s * 5.6, 0, 0] }); const pts = []; for (let i = 0; i <= 10; i++) { const a = (-90 + i * 18) * D; pts.push([s * Math.cos(a) * 8, Math.sin(a) * 8]); } d.add('frame', front(pts, 1.6, .3)).add('second', at(new THREE.BoxGeometry(6, 1.3, .6), s * 3.4, 3.2, 1), at(new THREE.BoxGeometry(6, 1.3, .6), s * 3.4, -3.2, 1)); }
  for (const s of [1, -1]) { windows(tor, s * 15, 20, 12.2, 3, 6, 2, 2.4); tor.add('steel', at(box(1.4, 24, 5, { c: .2 }), s * 20.9, 16, 0)); }
  // chimneys stand in sleeves on the back and climb out of them
  const stacks = [];
  for (const [i, [x, z, h, r, up]] of [[-12, -15, 38, 3, 15], [-4, -16, 47, 3.4, 22], [5, -16, 42, 3.1, 19], [13, -15, 33, 2.8, 12]].entries()) {
    tor.add('frame', at(cyl(r * 1.35, r * 1.35, 22, 16), x, 19, z)).add('steel', at(cyl(r * 1.5, r * 1.5, 1.6, 16), x, 29.6, z));
    const k = m.joint('stack' + i, tor, [[x, 0, z]], [[x, up, z]], { when: [.5 + i * .05, .8 + i * .05] });
    k.add('second', at(cyl(r * 1.15, r * .8, h + 4, 16), 0, 12 + h / 2, 0)).add('paint', at(cyl(r * .87, r * .84, h * .1, 16), 0, 14 + h * .86, 0), at(cyl(r * 1.0, r * .97, h * .08, 16), 0, 14 + h * .55, 0)).add('hot', at(cyl(r * .72, r * .72, .5, 16), 0, 14 + h + .1, 0));
    stacks.push([k, 14 + h, r]);
  }
  // skip bridge: a crane over the shoulder that swings down to feed the furnace from the hall
  const boom = m.joint('boom', tor, [[18, 34, -17], [174, 0, 0]], [[18, 34, -17], [96, 0, 0]], { when: [.7, .92] });
  truss(boom, 38, 1.5); boom.add('second', at(box(5, 4, 5), 0, 0, 0)).add('hot', at(new THREE.BoxGeometry(1.4, .8, 1.4), 0, -38.4, 0));
  const head = m.joint('head', tor, [[0, 36.5, 3]], [[0, 23.6, 2]], { when: [.05, .27], s: [18, 0, 0], i: [0, 4, 0, 1] });
  head.add('frame', at(cyl(4.4, 3.8, 9, 12), 0, -1.6, 0)); mask(m, head, 'furnace', 12.5, false);
  for (const s of [1, -1]) m.joint('hatch' + s, tor, [[s * 7.6, 37.6, 2], [0, 0, s * -12]], [[s * 7.6, 37.6, 2], [0, 0, s * 90]], { when: [.25, .42] }).add('second', at(box(1.2, 7.2, 14.4), 0, 3.7, 0)).add('paint', at(box(.8, 4.6, 11), s * .8, 3.7, 0));
  let ladle;
  for (const s of [1, -1]) {
    const S = s > 0 ? 'L' : 'R';
    tor.add('hot', at(cylX(4.2, 1), s * 21, 26, 0));
    // arms brace against the ground on the way down, then swing up and drop down the chest rails: each one is a corner tower
    const arm = m.joint('arm' + S, tor, [[s * 25, 26, 0], [0, 0, s * 9]], [[s * 27, -5, -6], [-180, 0, 0]], { when: [0, .94], kp: [[.16, [s * 27, 26, 0]], [.64, [s * 27, 26, 0]], [.84, [s * 27, -5, -2]]], kr: [[.18, [-24, 0, 0]], [.42, [-52, 0, 0]], [.6, [-74, 0, 0]], [.84, [-180, 0, 0]]], s: [-14, 0, 0], i: [.7, 0, 0, s] });
    arm.add('frame', cylX(5, 9)).add('paint', at(front([[s * -5, -7.5], [s * 7.5, -8], [s * 9.4, -5], [s * 9.4, 5], [s * 7, 9], [s * -5, 9]], 20, 1.6), s * 1.5, 1, 0)).add('second', at(box(13, 1.6, 22), s * 2, 8.6, 0)); windows(arm, s * 2.5, 0, 10.2, 4, 3, 2.2, 2.4);
    m.joint('strut' + S, arm, [[0, 0, 0]], [[0, 9.5, 0]], { when: [.68, .8] }).add('frame', at(box(6.5, 15, 7), 0, -12, 0));
    const fore = m.joint('fore' + S, arm, [[0, -20, 0], [-20, 0, 0]], [[0, -11, 0]], { when: [0, .8], kp: [[.68, [0, -20, 0]]], kr: [[.18, [-14, 0, 0]], [.42, [-12, 0, 0]], [.62, [0, 0, 0]]], i: [.6, 0, 0, s * 1.4] });
    fore.add('frame', cylX(4.2, 8.5)).add('paint', at(box(11.5, 17, 12.5, { tw: .76, td: .78 }), 0, -10, 0)).add('second', at(box(13, 2, 14), 0, -17.5, 0)); windows(fore, s * 5.6, -10, 0, 3, 5, 2.4, 2.4, s * 90);
    if (s < 0) { // right: ladle cannon, tips over to pour
      louvres(fore, 0, -10, 6.0, 6.5, 9, 6, 2);
      ladle = m.joint('ladle', fore, [[0, -21, 0]], [[0, -26, -9], [104, 0, 0]], { when: [.86, 1], kp: [[.92, [0, -28, -9]]], kr: [[.92, [0, 0, 0]]] });
      ladle.add('frame', at(cyl(6.4, 5, 9, 18), 0, -1.6, 0)).add('steel', at(cyl(6.9, 6.9, 1.6, 18), 0, -5.6, 0)).add('hot', at(cyl(5.4, 5.4, .8, 18), 0, -6.3, 0)); fore.add('steel', at(cyl(2, 2, 7, 12), 0, -20, 0));
    } else { // left: crane claw
      const claw = m.joint('claw', fore, [[0, -18.4, 0]], [[0, -24, -4], [104, 0, 0]], { when: [.86, 1], kp: [[.92, [0, -24, -4]]], kr: [[.92, [0, 0, 0]]] });
      for (let i = 0; i < 4; i++) { const a = i * 90 + 45; claw.add('steel', at(at(side([[1, 0], [4.6, -3], [4.4, -8], [1.2, -11.4], [2.6, -7.4], [2.4, -3.6], [-.6, -1.6]], 2.2, .3), 0, 0, 2), 0, 0, 0, 0, a)); } claw.add('frame', at(cyl(4, 4.8, 2.6, 14), 0, -1, 0)); fore.add('steel', at(cyl(1.8, 1.8, 5, 12), 0, -18.5, 0));
    }
    // it kneels, the thighs swing back under it and the shins stand up behind: both legs end up packed against the back
    const th = m.joint('thigh' + S, pel, [[s * 10.5, -3, 0], [-5, 0, s * 9]], [[s * 12, -3, 0], [90, 0, 0]], { when: [.04, .64], kr: [[.18, [-24, 0, s * 5]], [.36, [0, 0, 0]]], s: [-10, 0, 0], i: [-.2, 0, 0] });
    m.joint('ram' + S, th, [[0, 0, 0]], [[0, -11, 0]], { when: [.36, .5] }).add('frame', at(box(7, 17, 8), 0, -13, 0));
    th.add('frame', cylX(5, 9), at(box(8, 24, 9), 0, -11, 0)).add('paint', at(side([[-6, -1], [7, 0], [8, -12], [6, -18], [-5, -17]], 12, 1.4))); windows(th, s * 6.1, -9, 0, 4, 5, 2.4, 2.4, s * 90);
    const sh = m.joint('shin' + S, th, [[0, -23, 0], [9, 0, 0]], [[0, -34, 0], [90, 0, 0]], { when: [.04, .64], kp: [[.36, [0, -23, 0]], [.5, [0, -34, 0]]], kr: [[.18, [56, 0, 0]], [.36, [92, 0, 0]]], s: [18, 0, 0], i: [.4, 0, 0] });
    sh.add('frame', cylX(5, 11)).add('second', at(side([[2, 6], [9, 3.4], [9, -4.6], [3, -5.6]], 9, 1.2))).add('paint', at(side([[-7, -6.6], [8, -6.6], [10, -9], [9.4, -23], [-9, -23], [-9.6, -9]], 14, 1.8))).add('second', at(box(17, 2, 21), 0, -20, 0));
    windows(sh, 0, -13.5, 9.9, 5, 3, 2.2, 2.6); louvres(sh, 0, -13, -9.7, 8, 8, 6, 0, 180);
    // outer shin armour: a deck and two wall leaves folded over it
    sh.add('paint', at(box(1.6, 18.4, 21, { c: .3 }), s * 11.4, -14.4, 0)).add('steel', at(box(5, 3, 12), s * 8.8, -11, 0), at(box(5, 3, 12), s * 8.8, -19, 0));
    for (const f of [1, -1]) { // f > 0 swings across the back and closes it, the other stays as the side wall
      const o = f > 0 ? 1.6 : 0, hz = f > 0 ? 14.1 : -12.5, at0 = [s * (13.3 + o), 0, hz], w = m.joint('wall' + S + (f > 0 ? 'F' : 'B'), sh, [at0], f > 0 ? [[s * 9, 7.4, hz], [0, s * -270, 0]] : [at0], { when: [.62, .9], kp: f > 0 ? [[.72, [at0[0], 7.4, hz]], [.84, [at0[0], 7.4, hz]]] : [], kr: f > 0 ? [[.72, [0, 0, 0]]] : [] });
      const X = s * (.9 + o), c = f * -10.4, face = (j, x) => { j.add('paint', at(box(1.2, 25, 20.4, { c: .3 }), x, -17.5, c)).add('second', at(box(1.4, 25.2, 2.4, { c: .3 }), x, -17.5, f * -1.4)); windows(j, x - s * .62, -17.5, f * -11, 5, 6, 3, 3.4, s * -90, 1.8, 1.4); };
      face(w, X); const sl = m.joint('slide' + S + (f > 0 ? 'F' : 'B'), w, [[0, 0, 0]], [[0, f > 0 ? 5.2 : 12.4, 0]], { when: [.86, .97] }); face(sl, X + s * 1.6); // second sheet runs out along the hall and closes the gap to the furnace
      windows(sl, X + s * 2.22, -17.5, f * -11, 5, 6, 3, 3.4, s * 90, 1.8, 1.4);
    }
    const ft = m.joint('foot' + S, sh, [[0, -23.5, 0], [-4, 0, s * -9]], [[0, -23.5, 0]], { when: [.04, .66], kr: [[.18, [-32, 0, s * -5]], [.36, [44, 0, 0]], [.5, [34, 0, 0]]], i: [-.2, 0, 0] });
    ft.add('frame', at(side([[-13, 0], [10, 1], [18, -3], [18, -7.4], [-13, -7.4]], 19, 1.4))).add('second', at(box(20, 2, 11), 0, -2, 12, 12), at(box(15, .5, 24, { c: .1 }), 0, -7.5, 2.5)).add('dark', at(box(5.4, .5, 9, { c: .1 }), 3.4, -7.8, -3.5), at(box(5.4, .5, 9, { c: .1 }), -3.4, -7.8, -3.5)).add('hot', at(box(11, .4, 1.2, { c: .1 }), 0, -7.8, 4)).add('lamp', at(new THREE.BoxGeometry(1.4, .8, .6), 7, -5, 18.1), at(new THREE.BoxGeometry(1.4, .8, .6), -7, -5, 18.1));
  }
  // the plant at work: metal pours from the ladle, smoke leaves the stacks
  const melt = m.std({ color: '#3a1206', emissive: '#ff6a14', emissiveIntensity: 1.5, roughness: .6 }), soot = m.std({ color: '#b9bdb8', roughness: 1 });
  const fx = (g, mat) => { const o = new THREE.Mesh(g, mat); o.raycast = () => {}; o.visible = false; m.body.add(o); return o; };
  const pour = fx(cyl(1.5, 2.1, 1, 10), melt), pool = fx(cyl(7, 6.4, .8, 9), melt), P = new THREE.Vector3(), puffs = stacks.flatMap(k => Array.from({ length: 6 }, (_, i) => [k, i, fx(new THREE.IcosahedronGeometry(1, 1), soot)]));
  m.fx = (t, time, low) => {
    const on = ease((t - .95) / .05), wet = on > 0 && !ladle.off && !ladle.parent.off && !ladle.parent.parent.off; pour.visible = pool.visible = wet;
    if (wet) { P.set(0, -6.6, 0).applyMatrix4(ladle.m); const h = (P.y - low) * on; pour.position.set(P.x, P.y - h / 2, P.z); pour.scale.set(1 + .08 * Math.sin(time * 9), h, 1 + .08 * Math.cos(time * 7)); pool.position.set(P.x, low + .4, P.z); pool.scale.set(on, 1, on); }
    for (const [[k, y, r], i, o] of puffs) { const a = (time * .11 + i / 6 + r) % 1; o.visible = on > 0; if (!o.visible) continue; P.set(0, y, 0).applyMatrix4(k.m); o.position.set(P.x + a * a * 16, P.y + r + a * 26, P.z - a * 5); o.scale.setScalar(Math.max(.01, r * (.7 + a * 1.5) * on * Math.min(1, (1 - a) * 3))); o.rotation.y = i + time * .2; }
  };
}

// ================= shared kit for the wider roster =================
// Everything below is drawn in design units for a robot 9 units tall; m.k scales it to the real height.
// two-link limb: rx angles for a foot h below and f ahead. bend 1 puts the knee ahead, -1 behind
const ik = (A, B, h, f, bend) => {
  const d = Math.min(Math.hypot(h, f), (A + B) * .998), k = d / Math.hypot(h, f); h *= k; f *= k;
  const p = Math.atan2(f, h) + bend * Math.acos(Math.max(-1, Math.min(1, (A * A + d * d - B * B) / (2 * A * d)))), q = Math.atan2(f - A * Math.sin(p), h - A * Math.cos(p));
  return [-p / D, -q / D];
};
function kit(m, o) {
  const J = { L: {}, R: {} }, W = { pel: [.14, .74], tor: [.14, .74], head: [.04, .24], arm: [.08, .8], fore: [.1, .82], hand: [.2, .88], thigh: [.06, .76], shin: [.06, .78], foot: [.06, .84], ...o.when }, P = o.alt, K = o.mid ?? {}, f = (x, s) => typeof x === 'function' ? x(s) : x, T = o.stance ?? {};
  const mk = (name, par, a, key, s, extra) => { const b = f(P[key], s); return m.joint(name, par, a, b && [b[0] ?? a[0], b[1] ?? a[1] ?? [0, 0, 0]], { when: W[key], ...f(K[key], s), ...extra }); };
  const [hx, hy] = o.hip, [A, B] = o.leg, [sx, sy, sz] = o.sh, [C, E] = o.arm;
  J.pel = mk('pelvis', null, [[0, 0, 0]], 'pel', 0, { i: [0, 0, .4] });
  J.tor = mk('torso', J.pel, [[0, .4, 0]], 'tor', 0, { s: [30, 0, -4], i: [1, 1.2, 0, .5] });
  J.head = mk('head', J.tor, [o.head], 'head', 0, { s: [26, 0, 0], i: [0, 6, 0, 1.4] });
  K.thigh ??= s => ({ kr: [[.2, [-34, 0, s * 5]]] }); K.shin ??= { kr: [[.2, [62, 0, 0]]] }; K.foot ??= { kr: [[.2, [-28, 0, 0]]] };
  for (const s of [1, -1]) {
    const S = s > 0 ? 'L' : 'R', q = J[S], ts = T.splay ?? 5;
    q.arm = mk('arm' + S, J.tor, [[s * sx, sy, sz ?? 0], [6, 0, s * (T.arm ?? 9)]], 'arm', s, { s: [-26, 0, 0], i: [1.6, 0, 0, s] });
    q.fore = mk('fore' + S, q.arm, [[0, -C, 0], [T.elbow ?? -26, 0, 0]], 'fore', s, { i: [1.5, 0, 0, s * 1.3] });
    q.hand = mk('hand' + S, q.fore, [[0, -E, 0], [T.hand ?? 0, 0, 0]], 'hand', s);
    q.thigh = mk('thigh' + S, J.pel, [[s * hx, hy, 0], [T.thigh ?? -9, 0, s * ts]], 'thigh', s, { s: [-24, 0, 0], i: [-.6, 0, 0] });
    q.shin = mk('shin' + S, q.thigh, [[0, -A, 0], [T.shin ?? 17, 0, 0]], 'shin', s, { s: [42, 0, 0], i: [1.1, 0, 0] });
    q.foot = mk('foot' + S, q.shin, [[0, -B, 0], [-(T.thigh ?? -9) - (T.shin ?? 17), 0, -s * ts]], 'foot', s, { s: [-18, 0, 0], i: [-.5, 0, 0] });
  }
  return J;
}
// down on all fours: the chest faces the ground and the robot's back becomes the animal's back. hl: hip height, fl / fa: feet ahead of hip / shoulder
const quad = (o, { T = 90, hl, fl = 0, fa = 0, ext = 0, fh = .42, hh = .42, bf = -1, bl = 1, spread = 0, plumb }) => {
  const c = Math.cos(T * D), ha = hl + hh - fh + (o.sh[1] + .4 + ext - o.hip[1]) * c, [t1, t2] = ik(...o.leg, hl, fl, bl), pl = plumb && Math.acos(Math.min(1, (ha - o.arm[1]) / o.arm[0])) / D, [a1, a2] = plumb ? [pl * -bf, 0] : ik(...o.arm, ha, fa, bf);
  return { pel: [null, [T, 0, 0]], tor: [[0, .4 + ext, 0], null], thigh: s => [null, [t1 - T, 0, s * spread]], shin: [null, [t2 - t1, 0, 0]], foot: s => [null, [-t2, 0, 0]], arm: s => [null, [a1 - T, 0, s * spread]], fore: [null, [a2 - a1, 0, 0]], hand: [null, [-a2, 0, 0]] };
};
// hollow torso: back slab, notched middle, front slab. pts: right half outline from bottom to top. The well is 2w wide and reaches down to y0
const hollow = (j, mat, pts, zs, w, y0, y = 0) => { const t = pts.at(-1)[1], L = pts.map(([x, v]) => [-x, v]).reverse(), sl = (a, b, n) => b - a > .02 && j.add(mat, at(front([...pts, ...(n ? [[w, t], [w, y0], [-w, y0], [-w, t]] : []), ...L], b - a, .035), 0, y, (a + b) / 2)); sl(zs[0], zs[1]); sl(zs[1], zs[2], true); sl(zs[2], zs[3]); };
const lids = (m, tor, w, y, z, len, when = [.22, .38], a = 'paint', b = 'second') => { for (const s of [1, -1]) m.joint('hatch' + s, tor, [[s * (w + .06), y, z], [0, 0, s * -14]], [[s * (w + .06), y, z], [0, 0, s * 90]], { when }).add(a, at(box(.12, w, len, { c: .03 }), 0, w / 2 + .03, 0)).add(b, at(box(.07, w * .5, len * .7, { c: .02 }), s * .08, w / 2, 0)).add('frame', at(box(.2, .34, len * .5, { c: .02 }), 0, -.1, 0)); };
const sym = pts => [...pts, ...pts.map(([x, y]) => [-x, y]).reverse()];
const bone = (j, L, r, w) => j.add('frame', cylX(r, w), at(box(r * 1.35, L, r * 1.5), 0, -L / 2, 0));
const plate = (j, mat, w, a, b, y0, y1, x = 0, z = 0) => j.add(mat, at(side([[-a / 2, y0], [a / 2, y0], [a * .56, y0 + (y1 - y0) * .35], [b / 2, y1], [-b / 2, y1]], w, Math.min(w, a, b) * .1), x, 0, z)); // tapered armour block
const paw = (j, w, len, n = 3, h = .42, mat = 'paint', cl = .34) => { // sole at -h, toes along +Z
  j.add('frame', cylX(h * .62, w * .8)).add(mat, at(side([[-len * .36, -h], [len * .5, -h], [len * .5, -h * .55], [len * .06, h * .5], [-len * .3, h * .35]], w, .06)));
  for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * w / n; j.add('dark', at(box(w / n * .8, h * .62, len * .3, { c: .03 }), x, -h * .69, len * .58)).add('steel', at(side([[0, .1], [cl, -.14], [0, -.1]], w / n * .4, .015), x, -h * .72, len * .7)); }
};
const fist = (j, w = .5, mat = 'frame') => j.add(mat, at(box(w, .5, w * 1.05), 0, -.3, 0)).add('dark', at(box(w * 1.06, .1, w * .8), 0, -.38, .06));
// heads look along +Z, neck at the origin, about 1 unit tall
const skull = (j, kind, k = 1) => {
  const S = g => g.scale(k, k, k), a = (mat, ...g) => j.add(mat, ...g.map(S)); a('frame', at(cyl(.2, .2, 1.75, 10), 0, -.68, 0));
  if (kind === 'visor') a('paint', side([[-.45, .1], [.28, .1], [.46, .4], [.38, .8], [-.2, .92], [-.52, .65]], .7, .08));
  if (kind === 'visor') { a('dark', at(box(.62, .22, .2, { c: .03 }), 0, .52, .36)); a('eye', at(box(.5, .08, .08, { c: .01 }), 0, .53, .45)); a('second', at(box(.14, .5, .5), .39, .5, -.05), at(box(.14, .5, .5), -.39, .5, -.05)); }
  if (kind === 'mono') { a('second', side([[-.4, .08], [.3, .08], [.42, .3], [.3, .86], [-.3, .9], [-.46, .5]], .62, .09)); a('dark', at(cylZ(.24, .2, .16, 16), 0, .52, .38)); a('eye', at(cylZ(.12, .1, .1, 14), 0, .52, .46)); a('paint', at(box(.76, .16, .7), 0, .84, -.04)); }
  if (kind === 'horn') { a('second', side([[-.42, .08], [.26, .08], [.44, .36], [.34, .74], [-.3, .84], [-.48, .5]], .58, .08)); a('dark', at(box(.5, .16, .2, { c: .03 }), 0, .52, .34)); a('eye', at(box(.16, .08, .08, { c: .01 }), .14, .52, .44), at(box(.16, .08, .08, { c: .01 }), -.14, .52, .44)); for (const s of [1, -1]) a('paint', at(front([[0, 0], [s * .2, -.04], [s * .46, .6], [s * .26, .34]], .1, .02), s * .18, .7, .16)); }
  if (kind === 'crest') { a('paint', side([[-.42, .08], [.24, .08], [.4, .34], [.3, .78], [-.36, .84], [-.48, .5]], .6, .08), at(side([[-.7, .5], [.34, .72], [.1, 1.16], [-.6, 1.05]], .14, .03))); a('dark', at(box(.52, .3, .16, { c: .03 }), 0, .44, .33)); a('eye', at(box(.44, .07, .08, { c: .01 }), 0, .54, .41)); }
  if (kind === 'round') { a('paint', at(cyl(.4, .34, .5, 14), 0, .36, 0), at(cyl(.34, .16, .24, 14), 0, .72, 0)); a('dark', at(box(.5, .2, .3, { c: .03 }), 0, .46, .22)); a('eye', at(box(.12, .12, .1, { c: .02 }), .13, .46, .38), at(box(.12, .12, .1, { c: .02 }), -.13, .46, .38)); }
};

// belly sleeve: nested in the chest, slides out to close the waist. y: centre in robot / alt form
const sleeve = (m, tor, w, z0, z1, L, ya, yb, mat = 'paint', rib = 'second', when = [.42, .74]) => { const j = m.joint('sleeve', tor, [[0, ya, 0]], [[0, yb, 0]], { when }); j.add(mat, at(front(sym([[w * .8, -(z1 - z0) / 2], [w, -(z1 - z0) * .3], [w, (z1 - z0) * .3], [w * .8, (z1 - z0) / 2]]), L, .05), 0, 0, -(z0 + z1) / -2, 90)); if (rib) for (const y of [-.28, .28]) j.add(rib, at(front(sym([[w * .82, -(z1 - z0) / 2 - .04], [w + .04, -(z1 - z0) * .3], [w + .04, (z1 - z0) * .3], [w * .82, (z1 - z0) / 2 + .04]]), L * .16, .03), 0, y * L, (z0 + z1) / 2, 90)); return j; };
// telescoping chain: every segment is stored inside the one before it. dir -1 grows along -Y (tails), 1 along +Y (necks)
const tele = (m, par, name, a, b, { n, L, w, h, k, dir = -1, rot = [], when = [.4, .9], mats = ['paint'], sway = 1.2, dress, c = .05 }) => { let p = par, out = []; for (let i = 0; i < n; i++) { const q = k ** i, st = (when[1] - when[0]) / (n + 1);
  p = m.joint(name + i, p, i ? [[0, dir * .03, 0], [0, 0, 0]] : a, i ? [[0, dir * L * .87, 0], Array.isArray(rot[i]) ? rot[i] : [rot[i] ?? 0, 0, 0]] : b, { when: i ? [when[0] + st * i, Math.min(1, when[0] + st * (i + 2))] : [when[0], when[0] + st * 3], i: [0, 0, sway, i * .7] });
  const tp = { tw: dir < 0 ? 1 / k : k, td: dir < 0 ? 1 / k : k, c }, z = dir < 0 ? k : 1; p.add(mats[i % mats.length], at(box(w * q * z * .97, L, h * q * z * .97, tp), 0, dir * L / 2, 0)); dress?.(p, i, q); out.push(p); } return out; };
// forearm that ends in a pillar foot; the robot's fist slides up inside it
const nails = (j, w, y, z, n = 3, mat = 'second') => { for (let i = 0; i < n; i++) j.add(mat, at(box(w / n * .74, .24, .16, { c: .04 }), (i - (n - 1) / 2) * w / n, y, z)); };

// turned parts: pts [[r, y], ...] from bottom to top. s 0: whole, 1 / -1: the +X / -X half, th: wall of a hollow half shell
const turn = (pts, { s = 0, n = 8, th = 0, sx = 1, sz = 1 } = {}) => {
  const P = pts.map(([r, y]) => new THREE.Vector2(Math.max(.001, r), y)); if (th) { for (const [r, y] of [...pts].reverse()) P.push(new THREE.Vector2(Math.max(.001, r - th), y)); P.push(P[0].clone()); }
  let g = new THREE.LatheGeometry(P, s ? Math.ceil(n / 2) : n, s < 0 ? Math.PI : 0, s ? Math.PI : Math.PI * 2); g = g.toNonIndexed(); if (!s) g.rotateY(Math.PI / n);
  const a = g.attributes.position, A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(); let v = 0; for (let i = 0; i < a.count; i += 3) v += A.fromBufferAttribute(a, i).dot(B.fromBufferAttribute(a, i + 1).cross(C.fromBufferAttribute(a, i + 2)));
  if (v < 0) for (let i = 0; i < a.count; i += 3) { B.fromBufferAttribute(a, i + 1); C.fromBufferAttribute(a, i + 2); a.setXYZ(i + 1, C.x, C.y, C.z); a.setXYZ(i + 2, B.x, B.y, B.z); }
  const keep = []; for (let i = 0; i < a.count; i += 3) { A.fromBufferAttribute(a, i); B.fromBufferAttribute(a, i + 1).sub(A); C.fromBufferAttribute(a, i + 2).sub(A); if (B.cross(C).length() > 1e-7) for (let k = 0; k < 9; k++) keep.push(a.array[i * 3 + k]); }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.BufferAttribute(new Float32Array(keep), 3)); o.computeVertexNormals(); o.userData.thin = !!th; return o.scale(sx, 1, sz);
};
// a flat feather or blade hanging from the origin
const feather = (j, L, w, mat = 'paint', tip = 'second', d = .07) => { j.add(mat, front([[-w * .3, .05], [w * .3, .05], [w * .5, -L * .35], [w * .46, -L * .8], [0, -L], [-w * .5, -L * .75], [-w * .5, -L * .35]], d, .012)); if (tip) j.add(tip, at(front([[-w * .4, -L * .74], [w * .4, -L * .76], [w * .36, -L * .84], [0, -L * .97], [-w * .4, -L * .8]], d * 1.5, .012))); return j; };
// jointed walking leg for the bugs: thigh plate, then a tapering spike to the ground. ra, rb: robot pose of both links
const strider = (m, name, par, s, a, ra, b, A, B, up, fan, dep, rb, w, mats = ['second', 'paint'], r = .13) => { const [p, q] = bug(s, A, B, up, fan, dep), l = m.joint(name, par, [a, ra], [b, p], { when: w }); l.add('frame', cylX(r, r * 2)).add(mats[0], at(box(r * 2, A * .95, r * 2.5, { tw: 1.25, td: 1.25 }), 0, -A / 2, 0)); const k = m.joint(name + 'x', l, [[0, -A, 0], rb], [[0, -A, 0], q], { when: [w[0] + .04, Math.min(1, w[1] + .04)] }); k.add('frame', cylX(r * .95, r * 1.9)).add(mats[1], at(side([[-r, .05], [r * 1.25, .05], [r * .95, -B * .45], [r * .15, -B], [-r * .8, -B * .45]], r * 1.6, r * .2))); return [l, k]; };
const pecs = (tor, mat, w, y0, y1, z, d = .22) => { for (const s of [1, -1]) tor.add(mat, at(front([[s * .06, y0 + (y1 - y0) * .1], [s * w * .7, y0], [s * w, y0 + (y1 - y0) * .55], [s * w * .75, y1], [s * .06, y1 * .98]], d, d * .22), 0, 0, z)); };

// shared armour for the third wave. w: how heavy the limb is, c: which paint goes where
const limb = (q, o, s, w, M = {}) => {
  const [A, B] = o.leg, [C, E] = o.arm, c = { arm: 'paint', fore: 'second', thigh: 'paint', shin: 'second', ...M }, K = a => a.map(([x, y]) => [x * w, y]);
  bone(q.arm, C, .27 * w, .5 * w); if (c.arm) q.arm.add(c.arm, at(front([[s * -.36, -.45], [s * .42, -.58], [s * .68, .2], [s * .34, .56], [s * -.36, .5]].map(p => p.map(v => v * w)), 1.15 * w, .13 * w), s * .05, 0, 0)).add(c.fore ?? 'second', at(box(.6 * w, C * .42, .66 * w), 0, -C * .66, 0));
  bone(q.fore, E, .25 * w, .48 * w); if (c.fore) q.fore.add(c.fore, at(box(.84 * w, E * .68, .88 * w, { tw: .86, td: .86 }), 0, -E * .52, 0)).add(c.arm ?? 'paint', at(box(.9 * w, .15 * w, .94 * w), 0, -E * .66, 0));
  bone(q.thigh, A, .3 * w, .56 * w); if (c.thigh) q.thigh.add(c.thigh, at(side([...K([[-.56, .25], [.5, .3], [.64, -A * .3], [.42, -A * .78], [-.42, -A * .78], [-.68, -A * .3]])], .84 * w, .11 * w), s * .04, 0, 0));
  bone(q.shin, B, .27 * w, .54 * w); if (c.shin) q.shin.add(c.shin, at(box(.78 * w, B * .68, .84 * w, { tw: 1.08, td: 1.06 }), 0, -B * .52, 0)).add(c.thigh ?? 'paint', at(box(.5 * w, .36 * w, .22 * w), 0, 0, .38 * w));
};
// hip block, hollow chest, waist sleeve and shoulder axles. w: half width of the chest, z0 / z1: back and front
const trunk = (m, J, o, { w, z0, z1, y = [.5, 1, 1.9, 2.4], well = .46, sl = .74, slz = 0, len = 1.2, down = .04, mat = 'paint', rib = 'second', hip = w * .95 }) => {
  const { pel, tor } = J, d = z1 - z0;
  pel.add('frame', box(hip * 1.5, .72, d * .7)).add(mat, at(front(sym([[hip * .62, .38], [hip * .4, -.44]]), .26), 0, 0, d * .42), at(box(hip * 1.5, .74, .34), 0, 0, -d * .4), at(box(hip * 1.36, .2, d * .72), 0, -.4, 0)); if (rib) pel.add(rib, at(front(sym([[hip * .3, .2], [hip * .16, -.2]]), .12, .02), 0, .04, d * .42 + .16));
  tor.add('frame', at(cyl(w * .48, w * .54, 1.2, 12), 0, .1, 0)); hollow(tor, mat, [[w * .68, y[0]], [w * .95, y[1]], [w, y[2]], [w * .68, y[3]]], [z0, z0 + d * .2, z1 - d * .18, z1], well, 1.13);
  sleeve(m, tor, w * sl, z0 * .9 + slz, z1 * .86 + slz, len, .8, down, mat, rib); lids(m, tor, well, y[3] + .03, (z0 + d * .2 + z1 - d * .18) / 2, d * .62);
  for (const s of [1, -1]) tor.add('frame', at(cylX(Math.min(.42, w * .24), o.sh[0] - w * .75), s * (o.sh[0] + w * .75) / 2, o.sh[1] - .2, o.sh[2] ?? 0));
};
// forearm that ends as a pillar foot
const pillar = (q, E, w, mat = 'second', trim = 'paint', nail = 'steel') => { bone(q.fore, E * .9, .26 * w, .5 * w); q.fore.add(mat, at(box(.92 * w, E * .84, .96 * w, { tw: .86, td: .88 }), 0, -E * .56, 0)); if (trim) q.fore.add(trim, at(box(.96 * w, .18, 1.0 * w), 0, -E * .6, 0)); nails(q.fore, .86 * w, -E * .86, .5 * w, 4, nail); q.hand.add('frame', at(box(.36, .5, .36), 0, .1, 0)); fist(q.hand, .56 * w); };
const eyesOn = (j, x, y, z, a = .06, b = .13, c = .22) => { for (const s of [1, -1]) j.add('eye', at(box(a, b, c, { c: .01 }), s * x, y, z)); };
const teeth = (j, x, y, z0, n, dz, L = .15, r = .04, up = false) => { for (const s of [1, -1]) for (let i = 0; i < n; i++) j.add('steel', at(cyl(r, .005, L, 5), s * x, y, z0 + i * dz, up ? 0 : 180)); };
// ================= heads: one per mech. Drawn about 1 unit tall, neck at the origin, looking along +Z =================
// tall or wide pieces are their own joint and fold in before the head drops into the chest
const mask = (m, j, kind, k = 1, neck = true) => {
  const S = g => g.scale(k, k, k), a = (mat, ...g) => j.add(mat, ...g.map(S)), U = p => p.map(v => v * k);
  const part = (n, p, r, q, r2, when = [0, .13]) => { const c = m.joint(n, j, [U(p), r], [U(q), r2], { when }), o = { add: (mat, ...g) => { c.add(mat, ...g.map(S)); return o; } }; return o; };
  const both = f => { for (const s of [1, -1]) f(s); }, disc = (r, d, x, y, z, n = 14) => at(cylZ(r, r, d, n), x, y, z), dome = (r, y, h, n = 12) => at(cyl(r, r * .55, h, n), 0, y, 0), spike = (r, h, x, y, z, rx = 0, rz = 0, n = 6) => at(cyl(r, .01, h, n), x, y, z, rx, 0, rz);
  const face = (mat, w = .6) => a(mat, side([[-.42, .08], [.24, .08], [.36, .3], [.34, .72], [-.3, .84], [-.46, .5]], w, .08));
  const eyes = (y, z, w = .15, h = .07, x = .14, tilt = 0) => both(s => a('eye', at(box(w, h, .08, { c: .01 }), s * x, y, z, 0, 0, s * tilt)));
  if (neck) a('frame', at(cyl(.2, .2, 1.75, 10), 0, -.68, 0));
  ({
    ninja() { // cloth hood, steel headband, two loose tails
      a('paint', side([[-.44, .1], [.2, .06], [.36, .24], [.36, .44], [.3, .84], [-.16, .96], [-.5, .7]], .66, .1)); a('dark', at(box(.56, .17, .16, { c: .03 }), 0, .53, .32)); eyes(.53, .41, .17, .06, .14, 14);
      a('second', at(box(.7, .15, .86, { c: .03 }), 0, .72, -.04)); a('steel', at(box(.36, .17, .06, { c: .02 }), 0, .72, .42)); both(s => part('band' + s, [s * .1, .7, -.46], [58, s * 16, 0], [s * .1, .7, -.44], [6, 0, 0]).add('second', at(front([[-.08, 0], [.08, 0], [.1, -.62], [0, -.74], [-.1, -.62]], .05, .01))));
    },
    knight() { // great helm: cross slit, breath holes, plume
      a('paint', at(cyl(.36, .43, .72, 10), 0, .4, 0), at(cyl(.43, .3, .18, 10), 0, .85, 0)); a('second', at(box(.1, .76, .08, { c: .02 }), 0, .44, .41), at(box(.74, .1, .1, { c: .02 }), 0, .68, .36)); a('dark', at(box(.68, .1, .12, { c: .02 }), 0, .56, .36)); eyes(.56, .425, .22, .05, .17);
      both(s => { for (let i = 0; i < 3; i++) a('dark', at(disc(.035, .06, 0, 0, 0, 8), s * .18, .2 + i * .1, .38)); }); part('plume', [0, .88, -.05], [0, 0, 0], [0, .42, -.1], [0, 0, 0]).add('second', side([[.3, .0], [.34, .16], [.1, .4], [-.3, .42], [-.62, .12], [-.66, -.3], [-.44, -.1], [-.2, .0]], .13, .03));
    },
    winged() { // valkyrie helm: swept wings, nose guard
      face('second', .62); a('paint', dome(.42, .82, .3), at(box(.8, .13, .78, { c: .04 }), 0, .68, -.04), at(box(.12, .42, .1, { c: .02 }), 0, .5, .4)); a('dark', at(box(.52, .2, .12, { c: .03 }), 0, .52, .32)); eyes(.52, .39, .13, .08, .16);
      both(s => part('wing' + s, [s * .41, .62, -.08], [-34, 0, s * -16], [s * .36, .56, .0], [-112, 0, 0]).add('paint', side([[.16, -.14], [.18, .2], [-.02, .5], [-.02, .3], [-.24, .74], [-.24, .4], [-.46, .8], [-.4, .3], [-.22, -.06]], .08, .015)).add('frame', cylX(.1, .12)));
    },
    furnace() { // smith king: grille mouth, crown of four chimneys
      a('paint', side([[-.44, .06], [.3, .06], [.44, .2], [.42, .7], [-.38, .8], [-.5, .4]], .78, .08)); a('hot', at(box(.5, .3, .08), 0, .25, .4)); for (let i = -2; i <= 2; i++) a('dark', at(box(.05, .36, .08, { c: .01 }), i * .12, .25, .45)); a('second', at(box(.86, .13, .86, { c: .03 }), 0, .78, 0), at(box(.6, .07, .1), 0, .46, .43)); a('dark', at(box(.62, .13, .1, { c: .02 }), 0, .6, .4)); eyes(.6, .45, .2, .06, .16, -8);
      const c = part('crown', [0, .84, 0], [0, 0, 0], [0, .3, 0], [0, 0, 0]); for (const x of [-.27, .27]) for (const z of [-.25, .25]) c.add('dark', at(cyl(.1, .08, .42, 10), x, .2, z)).add('second', at(cyl(.1, .1, .06, 10), x, .36, z)).add('hot', at(cyl(.06, .06, .03, 8), x, .42, z));
    },
    wolf() { // fanged half mask, ears up
      a('paint', side([[-.46, .1], [.2, .1], [.36, .34], [.3, .78], [-.2, .92], [-.5, .62]], .62, .09)); a('second', side([[.16, .1], [.44, .08], [.54, .24], [.5, .4], [.24, .46]], .44, .05), at(front([[-.06, .5], [.06, .5], [.13, .86], [0, .98], [-.13, .86]], .08, .015), 0, 0, .3, -10)); a('dark', at(box(.54, .16, .12, { c: .03 }), 0, .56, .31)); eyes(.56, .385, .17, .07, .15, 20);
      for (const x of [-.15, -.05, .05, .15]) a('steel', at(cyl(.035, .005, .15, 5), x, .1, .5, 180)); both(s => part('ear' + s, [s * .22, .78, -.08], [-8, 0, s * -12], [s * .2, .74, -.14], [-104, 0, 0]).add('paint', front([[-.13, 0], [.13, 0], [s * .06, .5]], .12, .02)).add('second', at(front([[-.07, .04], [.07, .04], [s * .04, .34]], .04, .01), 0, 0, .06)));
    },
    viking() { // spangenhelm and a braided beard
      a('dark', side([[-.36, .1], [.24, .1], [.32, .3], [.3, .7], [-.36, .7]], .56, .06)); a('second', dome(.42, .82, .32), at(box(.12, .4, .1, { c: .02 }), 0, .5, .38)); a('paint', at(cyl(.45, .45, .12, 12), 0, .68, 0), at(box(.12, .1, .82, { c: .03 }), 0, .92, 0), at(box(.82, .1, .12, { c: .03 }), 0, .92, 0)); eyes(.52, .33, .14, .08, .16); both(s => a('second', at(side([[-.16, .62], [.2, .62], [.16, .2], [-.04, .12]], .08, .02), s * .33, 0, 0)));
      a('paint', at(front(sym([[.32, .36], [.24, .02], [.1, -.22]]), .2, .04), 0, 0, .34)); part('braid', [0, -.12, .36], [-10, 0, 0], [0, -.05, .3], [0, 0, 0]).add('paint', at(box(.18, .26, .16, { tw: 1.3, c: .03 }), 0, -.12, 0), at(box(.13, .16, .12, { tw: 1.3, c: .02 }), 0, -.36, 0)).add('second', at(box(.17, .06, .15, { c: .01 }), 0, -.26, 0));
    },
    spartan() { // corinthian helm: T slit, tall crest
      a('paint', side([[-.44, .1], [.1, .02], [.38, .02], [.4, .6], [.3, .82], [-.1, .94], [-.46, .7]], .66, .1)); a('dark', at(box(.5, .14, .14, { c: .02 }), 0, .55, .35), at(box(.13, .5, .14, { c: .02 }), 0, .26, .36)); eyes(.55, .43, .15, .07, .155, -10); a('steel', at(box(.07, .22, .08, { c: .01 }), 0, .47, .43)); a('second', at(box(.7, .06, .1, { c: .01 }), 0, .67, .36));
      part('crest', [0, .5, 0], [0, 0, 0], [0, .1, -.06], [0, 0, 0]).add('second', side([[.4, .28], [.42, .52], [.2, .74], [-.2, .8], [-.55, .6], [-.72, .14], [-.68, -.3], [-.5, -.24], [-.46, .2], [-.1, .42]], .14, .02));
    },
    pharaoh() { // striped headcloth, cobra on the brow, braided chin beard
      a('second', side([[-.2, .1], [.26, .08], [.36, .28], [.32, .74], [-.2, .74]], .5, .07)); a('dark', at(box(.44, .1, .1, { c: .02 }), 0, .52, .31)); eyes(.52, .37, .14, .055, .12); a('paint', side([[-.5, .3], [-.1, .3], [.06, .66], [.36, .68], [.3, .86], [-.16, .98], [-.52, .74]], .74, .08)); for (let i = 0; i < 3; i++) a('second', at(box(.77, .06, .5 + i * .06, { c: .01 }), 0, .9 - i * .15, -.14 - i * .03)); a('hot', spike(.05, .24, 0, .86, .38, 14));
      both(s => part('lappet' + s, [s * .36, .62, .14], [-4, 0, s * 9], [s * .32, .6, .06], [0, 0, 0]).add('paint', front([[-.1, .1], [.1, .1], [.13, -.66], [-.11, -.66]], .14, .02)).add('second', ...[0, 1, 2].map(i => at(box(.27, .06, .17, { c: .01 }), .01, -.12 - i * .2, 0)))); a('steel', at(box(.12, .26, .11, { tw: .75, c: .02 }), 0, -.02, .27, 8));
    },
    king() { // spiked crown over a grim jaw
      a('second', side([[-.4, .1], [.2, .06], [.42, .16], [.4, .36], [.3, .74], [-.3, .84], [-.46, .5]], .62, .08)); a('dark', at(box(.5, .17, .12, { c: .03 }), 0, .53, .32), at(box(.36, .05, .1, { c: .01 }), 0, .24, .41)); eyes(.53, .39, .16, .07, .14, -16); both(s => a('paint', at(side([[-.3, .16], [.22, .1], [.12, .42], [-.32, .5]], .08, .02), s * .33, 0, 0)));
      const c = part('crown', [0, .76, -.02], [-5, 0, 0], [0, .22, -.02], [0, 0, 0]); c.add('steel', at(cyl(.37, .41, .17, 12), 0, 0, 0)); for (let i = 0; i < 8; i++) { const t = i * 45 * D; c.add('steel', spike(.085, i % 2 ? .24 : .38, Math.sin(t) * .37, i % 2 ? .18 : .25, Math.cos(t) * .37, 0, 0, 5)); } c.add('hot', at(box(.1, .1, .06), 0, 0, .41));
    },
    plague() { // plague doctor: long beak, round goggles, deep hood
      a('paint', side([[-.46, .02], [.12, .0], [.26, .3], [.34, .86], [-.1, 1.02], [-.5, .76]], .64, .1)); a('second', side([[.0, .14], [.32, .14], [.4, .5], [.3, .72], [.0, .72]], .46, .05)); both(s => a('steel', at(ring(.12, .035, 16), s * .14, .56, .39))); both(s => a('eye', disc(.09, .06, s * .14, .56, .37)));
      part('bill', [0, .36, .34], [14, 0, 0], [0, .4, .3], [86, 0, 0]).add('second', side([[0, -.16], [.45, -.12], [.95, -.2], [.5, .08], [.0, .16]], .22, .03)).add('steel', at(box(.24, .05, .3, { c: .01 }), 0, -.0, .22));
    },
    gasmask() { // six eyes, two filter cans
      a('paint', side([[-.44, .1], [.18, .06], [.34, .24], [.34, .7], [-.1, .94], [-.48, .66]], .64, .1)); a('second', at(cylZ(.2, .15, .26, 12), 0, .24, .4)); a('dark', at(cylZ(.11, .11, .05, 12), 0, .24, .54)); both(s => { a('second', at(cylZ(.13, .13, .26, 12), s * .26, .16, .3, 12, s * 30)); a('dark', disc(.14, .08, s * .15, .56, .35)); a('eye', disc(.1, .05, s * .15, .56, .4), disc(.055, .06, s * .09, .76, .29), disc(.045, .06, s * .25, .74, .27)); });
    },
    samurai() { // kabuto with neck guard, snarling mask
      a('second', side([[-.1, .1], [.26, .02], [.42, .16], [.36, .52], [-.1, .52]], .5, .05)); a('dark', at(box(.52, .16, .14, { c: .02 }), 0, .56, .3)); eyes(.56, .38, .17, .06, .14, 16); a('dark', at(box(.3, .1, .1, { c: .02 }), 0, .22, .4)); for (const x of [-.09, -.03, .03, .09]) a('steel', at(box(.045, .08, .1, { c: .005 }), x, .22, .42)); both(s => a('dark', at(front([[0, 0], [s * .24, -.08], [s * .22, .0], [0, .07]], .06, .01), s * .03, .33, .41)));
      a('paint', dome(.44, .84, .32, 14), at(box(.84, .07, .3, { c: .02 }), 0, .68, .3, 16)); for (let i = 0; i < 3; i++) a('paint', at(side([[-.52 - i * .02, .7 - i * .16], [.02, .7 - i * .16], [.02, .57 - i * .16], [-.56 - i * .03, .55 - i * .16]], .74 + i * .04, .02))); a('second', at(ring(.12, .03, 14), 0, .86, .4)); a('hot', disc(.06, .05, 0, .86, .4));
    },
    naga() { // tiered spire crown over a scaled mask
      a('second', side([[-.36, .1], [.22, .06], [.36, .26], [.32, .7], [-.36, .7]], .54, .07)); a('dark', at(box(.46, .13, .1, { c: .02 }), 0, .52, .31)); eyes(.52, .38, .17, .055, .13, 22); a('paint', at(front(sym([[.12, .5], [.05, .3]]), .06, .01), 0, 0, .37)); both(s => a('paint', at(side([[-.3, .06], [.16, .12], [.1, .6], [-.3, .78], [-.5, .4]], .08, .02), s * .32, 0, 0)));
      const c = part('crown', [0, .74, -.02], [-6, 0, 0], [0, .16, -.04], [0, 0, 0]); [.41, .33, .25, .17].forEach((r, i) => c.add('second', at(cyl(r, r, .05, 12), 0, i * .13, 0)).add('paint', at(cyl(r * .92, r * .74, .11, 12), 0, .07 + i * .13, 0))); c.add('second', spike(.09, .34, 0, .68, 0, 0, 0, 8)).add('hot', at(front(sym([[.02, -.09], [.08, 0], [.02, .1]]), .05, .01), 0, .07, .4));
    },
    diver() { // copper diving helmet with barred ports
      a('second', at(cyl(.32, .43, .26, 14), 0, .28, 0), at(cyl(.43, .43, .22, 14), 0, .52, 0), at(cyl(.43, .24, .24, 14), 0, .75, 0)); a('paint', at(cyl(.44, .4, .12, 14), 0, .12, 0), at(cyl(.1, .08, .12, 10), 0, .91, 0)); a('steel', at(ring(.24, .045, 20), 0, .52, .43)); a('dark', disc(.23, .06, 0, .52, .41, 18)); eyes(.54, .44, .12, .09, .1); a('steel', at(box(.045, .46, .05, { c: .01 }), 0, .52, .48), at(box(.46, .045, .05, { c: .01 }), 0, .45, .48)); both(s => a('dark', at(cylX(.13, .06, 12), s * .42, .54, 0))); both(s => a('steel', at(ring(.14, .03, 14), s * .43, .54, 0, 0, 90)));
      for (let i = 0; i < 6; i++) { const t = (i * 60 + 30) * D; a('steel', at(cyl(.04, .04, .06, 6), Math.sin(t) * .38, .2, Math.cos(t) * .38)); }
    },
    biker() { // full face helmet, wrap visor, rubber mohawk
      a('paint', side([[-.4, .1], [.24, .02], [.5, .1], [.5, .3], [.36, .38], [.34, .7], [.14, .92], [-.24, .94], [-.5, .66]], .68, .11)); a('dark', side([[.02, .4], [.44, .36], [.42, .64], [.28, .78], [.02, .72]], .7, .05)); a('eye', at(box(.46, .05, .06, { c: .01 }), 0, .54, .43)); a('second', at(box(.34, .1, .08, { c: .02 }), 0, .2, .49), at(box(.12, .05, .5, { c: .01 }), .2, .92, -.06), at(box(.12, .05, .5, { c: .01 }), -.2, .92, -.06));
      const c = part('mohawk', [0, .88, -.05], [0, 0, 0], [0, .56, -.1], [0, 0, 0]); for (let i = 0; i < 5; i++) c.add('second', at(side([[-.09, -.02], [.09, -.02], [-.08, .28 - Math.abs(i - 1.5) * .04]], .09, .01), 0, [-.02, .05, .05, 0, -.12][i], .24 - i * .13, [14, 4, -10, -28, -52][i]));
    },
    pilot() { // flight helmet, twin goggles, oxygen mask and hose
      a('paint', side([[-.44, .16], [.1, .1], [.32, .62], [.24, .86], [-.14, .96], [-.5, .7]], .66, .1)); a('second', side([[.1, .06], [.42, .06], [.5, .24], [.4, .44], [.14, .44]], .36, .05)); both(s => { a('dark', at(cylZ(.16, .15, .14, 14), s * .17, .57, .33)); a('eye', disc(.11, .05, s * .17, .57, .4)); a('second', at(cylX(.17, .1, 14), s * .35, .46, -.06)); }); a('steel', at(box(.7, .06, .1, { c: .02 }), 0, .75, .3)); a('dark', at(cylZ(.09, .09, .1, 10), 0, .22, .5), at(cyl(.06, .06, .36, 8), .1, -.06, .36, -24));
    },
    tophat() { // stoker: moustache, round glasses, collapsing top hat
      a('paint', side([[-.36, .08], [.22, .08], [.34, .26], [.32, .7], [-.32, .74], [-.42, .4]], .58, .08)); both(s => a('second', at(ring(.11, .025, 16), s * .14, .53, .38))); both(s => a('eye', disc(.08, .05, s * .14, .53, .36))); a('steel', at(box(.08, .03, .04, { c: .005 }), 0, .53, .38)); both(s => a('second', at(front([[0, .06], [s * .2, .04], [s * .4, .16], [s * .34, -.02], [s * .18, -.1], [0, -.05]], .12, .02), 0, .3, .4)));
      part('hat', [0, .72, 0], [-6, 0, 0], [0, .62, 0], [0, 0, 0]).add('dark', at(cyl(.47, .47, .06, 16), 0, 0, 0)); part('hattop', [0, .74, 0], [-6, 0, 0], [0, .28, 0], [0, 0, 0]).add('dark', at(cyl(.33, .37, .56, 16), 0, .28, 0)).add('second', at(cyl(.35, .35, .1, 16), 0, .08, 0)).add('hot', at(box(.1, .1, .05), 0, .08, .35));
    },
    miner() { // hard hat, head lamp, dust mask
      a('second', side([[-.36, .08], [.22, .06], [.34, .26], [.3, .66], [-.36, .66]], .56, .07)); a('dark', at(box(.48, .15, .1, { c: .02 }), 0, .5, .29)); eyes(.5, .36, .13, .09, .13); a('steel', at(cylZ(.2, .14, .18, 10), 0, .24, .38)); both(s => a('dark', at(cylZ(.08, .08, .08, 10), s * .12, .22, .46, 0, s * 20))); a('paint', dome(.44, .8, .3, 14), at(box(.86, .06, .9, { c: .03 }), 0, .66, 0), at(side([[.36, .62], [.56, .6], [.5, .68], [.36, .72]], .6, .01)), at(box(.12, .1, .74, { c: .03 }), 0, .93, -.02)); a('dark', at(cylZ(.13, .15, .12, 14), 0, .8, .4)); a('lamp', disc(.12, .04, 0, .8, .47)); both(s => a('dark', at(cylX(.15, .09, 12), s * .34, .42, -.04)));
    },
    welder() { // welding shield with a narrow lit window
      a('dark', side([[-.44, .12], [.16, .1], [.2, .7], [-.2, .86], [-.48, .6]], .56, .08)); a('paint', at(cyl(.37, .26, .16, 12), 0, .84, -.08)); a('second', at(front(sym([[.2, .0], [.38, .22], [.4, .78], [.26, .94]]), .12, .03), 0, 0, .34, -6), at(side([[-.06, .2], [.32, .1], [.32, .86], [-.06, .74]], .06, .015), .36, 0, 0), at(side([[-.06, .2], [.32, .1], [.32, .86], [-.06, .74]], .06, .015), -.36, 0, 0)); a('dark', at(box(.54, .22, .08, { c: .02 }), 0, .58, .4)); a('eye', at(box(.44, .1, .06, { c: .01 }), 0, .58, .44)); for (let i = 0; i < 3; i++) a('dark', at(box(.3 - i * .05, .035, .06, { c: .005 }), 0, .3 - i * .08, .42)); both(s => a('steel', at(cylX(.1, .1, 10), s * .39, .56, .02)));
    },
    admiral() { // peaked cap, badge, high collar
      a('paint', side([[-.36, .06], [.24, .06], [.38, .22], [.33, .66], [-.36, .66]], .56, .07)); a('dark', at(box(.46, .13, .1, { c: .02 }), 0, .5, .31)); eyes(.5, .38, .15, .06, .13, -10); a('steel', at(box(.3, .05, .08, { c: .01 }), 0, .24, .36)); both(s => a('second', at(side([[-.3, -.1], [.3, -.14], [.36, .16], [-.36, .26]], .07, .02), s * .33, 0, 0)));
      part('cap', [0, .7, .0], [-8, 0, 0], [0, .5, 0], [0, 0, 0]).add('dark', at(cyl(.4, .4, .13, 14), 0, 0, 0), at(side([[.26, .0], [.6, -.12], [.58, -.06], [.28, .07]], .56, .01))).add('second', at(cyl(.4, .5, .14, 14), 0, .13, -.01), at(cyl(.5, .42, .08, 14), 0, .24, -.01)).add('hot', at(front(sym([[.02, -.1], [.09, 0], [.02, .12]]), .06, .01), 0, .06, .42));
    },
    boxer() { // padded headguard, mouthguard
      a('second', side([[-.36, .08], [.24, .08], [.36, .3], [.32, .74], [-.36, .74]], .5, .07)); a('dark', at(box(.44, .15, .1, { c: .03 }), 0, .56, .33)); eyes(.56, .39, .14, .07, .13, -8); a('paint', at(box(.76, .22, .82, { c: .08 }), 0, .78, -.03), at(box(.5, .16, .66, { c: .06 }), 0, .95, -.03), at(box(.42, .18, .22, { c: .06 }), 0, .1, .32)); both(s => a('paint', at(box(.16, .56, .62, { c: .07 }), s * .33, .42, .02))); both(s => a('second', at(cylX(.13, .06, 12), s * .42, .46, -.06))); a('steel', at(box(.26, .08, .1, { c: .02 }), 0, .28, .38)); a('dark', at(box(.28, .02, .12, { c: .004 }), 0, .28, .4)); a('second', at(box(.3, .1, .06, { c: .02 }), 0, .8, .4));
    },
    fencer() { // wire mask and a padded bib
      a('paint', side([[-.42, .1], [.1, .1], [.16, .84], [-.2, .94], [-.48, .6]], .6, .09)); a('dark', at(cylZ(.36, .22, .26, 12), 0, .52, .28)); eyes(.56, .41, .13, .05, .11, 10); for (let i = -2; i <= 2; i++) { const q = .34 - Math.abs(i) * .05; a('steel', at(box(.025, q * 2, .03, { c: .004 }), i * .12, .52, .43 - Math.abs(i) * .035), at(box(q * 2, .025, .03, { c: .004 }), 0, .52 + i * .12, .435 - Math.abs(i) * .035)); } a('second', at(front(sym([[.34, .2], [.26, -.06], [.06, -.24]]), .12, .03), 0, 0, .3, 8), at(cyl(.4, .4, .08, 12), 0, .82, -.06, 60));
    },
    opera() { // half mask and a tall fanned collar
      a('dark', side([[-.4, .08], [.24, .08], [.36, .3], [.32, .74], [-.2, .9], [-.46, .6]], .56, .08)); a('steel', at(front([[-.02, .3], [.3, .4], [.32, .74], [.14, .86], [-.02, .8]], .1, .02), 0, 0, .34)); a('second', at(front([[-.02, .44], [-.28, .5], [-.3, .74], [-.02, .8]], .08, .02), 0, 0, .34)); eyes(.58, .4, .15, .07, .15, 14); a('hot', at(front([[-.03, .1], [.03, .1], [0, -.06]], .04, .005), .16, .4, .4)); a('second', at(box(.2, .035, .08, { c: .01 }), 0, .22, .36));
      const c = part('cowl', [0, .02, -.3], [-12, 0, 0], [0, -.34, -.34], [0, 0, 0]); c.add('paint', front(sym([[.3, 0], [.46, .42], [.5, 1.02], [.3, .9], [.16, 1.2]]), .07, .015)).add('second', at(front(sym([[.22, .1], [.36, .45], [.4, .86], [.28, .76], [.12, 1.0]]), .04, .01), 0, 0, .05));
    },
    wizard() { // tall pointed hat in three nested cones, long beard
      a('second', side([[-.3, .12], [.2, .1], [.3, .3], [.28, .66], [-.32, .66]], .48, .06)); a('dark', at(box(.42, .13, .1, { c: .02 }), 0, .54, .28)); eyes(.54, .345, .13, .07, .12, -12); a('steel', at(front(sym([[.26, .4], [.24, .1], [.1, -.36], [.02, -.56]]), .16, .03), 0, 0, .34, 6), at(front(sym([[.02, .36], [.24, .3], [.3, .4], [.04, .46]]), .1, .02), 0, 0, .4));
      part('hat', [0, .7, -.02], [-6, 0, 0], [0, .6, 0], [0, 0, 0]).add('paint', at(cyl(.5, .48, .06, 14), 0, 0, 0), at(cyl(.4, .29, .42, 12), 0, .22, 0)).add('second', at(cyl(.41, .39, .1, 12), 0, .08, 0)).add('hot', at(box(.12, .12, .05), 0, .08, .4, 0, 0, 45)); part('hattop', [0, 1.06, -.06], [-10, 0, 0], [0, .66, 0], [0, 0, 0]).add('paint', at(cyl(.28, .16, .4, 12), 0, .18, 0)); part('crown', [0, 1.38, -.13], [-26, 0, 0], [0, .72, 0], [0, 0, 0]).add('paint', at(cyl(.15, .01, .42, 10), 0, .18, 0));
    },
    beekeeper() { // wide hat whose brim folds down, round veil
      a('dark', at(cyl(.3, .38, .62, 12), 0, .36, 0)); for (let i = 0; i < 3; i++) a('steel', at(ring(.335 + i * .025, .014, 16), 0, .14 + i * .2, 0, 90)); for (let i = 0; i < 12; i++) { const t = i * 30 * D; a('steel', at(box(.018, .6, .018, { c: .003 }), Math.sin(t) * .35, .36, Math.cos(t) * .35)); } eyes(.42, .35, .13, .1, .13, 6); a('paint', at(cyl(.36, .28, .3, 12), 0, .84, 0)); a('second', at(cyl(.375, .36, .08, 12), 0, .73, 0)); both(s => part('brim' + s, [s * .2, .7, 0], [0, 0, 0], [s * .36, .66, 0], [0, 0, s * -84]).add('paint', at(top([[0, -.62], [s * .3, -.52], [s * .46, 0], [s * .3, .52], [0, .62]], .05, .01))));
    },
    feathers() { // beaked visor under a fan of flame feathers
      a('paint', side([[-.4, .1], [.16, .06], [.34, .26], [.34, .68], [-.1, .9], [-.46, .62]], .6, .09)); a('second', side([[.26, .3], [.3, .64], [.5, .56], [.62, .3], [.5, .4]], .3, .04)); a('dark', at(box(.52, .13, .12, { c: .03 }), 0, .56, .31)); eyes(.56, .385, .15, .07, .17, 16); a('second', at(box(.64, .1, .7, { c: .02 }), 0, .72, -.06)); a('hot', disc(.07, .05, 0, .76, .3));
      for (let i = -3; i <= 3; i++) part('ear' + i, [i * .05, .72, -.12 - Math.abs(i) * .02], [-14, 0, i * -19], [i * .012, .3, -.3 - Math.abs(i) * .035], [0, 0, 0]).add(i % 2 ? 'second' : 'paint', front(sym([[.05, 0], [.11, .4], [.01, .9 - Math.abs(i) * .08]]), .05, .01));
    },
    gladiator() { // brimmed arena helmet with a barred face
      a('second', dome(.4, .82, .3, 12), at(cyl(.38, .4, .3, 12), 0, .56, 0)); a('paint', at(cyl(.5, .5, .05, 14), 0, .68, .02)); a('dark', at(box(.56, .56, .2, { c: .04 }), 0, .36, .22)); eyes(.5, .33, .15, .07, .13, -8); for (let i = -3; i <= 3; i++) a('steel', at(box(.035, .56, .05, { c: .006 }), i * .085, .36, .38 - Math.abs(i) * .012)); a('second', at(box(.64, .06, .1, { c: .01 }), 0, .36, .37)); both(s => a('second', at(box(.08, .56, .42, { c: .02 }), s * .32, .34, .06)));
      part('crest', [0, .82, 0], [0, 0, 0], [0, .52, 0], [0, 0, 0]).add('paint', side([[.42, 0], [.36, .26], [.1, .34], [-.3, .28], [-.46, .06], [-.4, -.06]], .1, .02)).add('hot', at(side([[.36, .1], [.3, .18], [-.28, .2], [-.34, .1]], .12, .01)));
    },
    wrestler() { // full mask with flames round the eyes, laced at the back
      a('paint', at(cyl(.3, .37, .5, 12), 0, .32, 0), at(cyl(.37, .2, .32, 12), 0, .73, 0)); both(s => a('second', at(front([[s * .02, .44], [s * .2, .38], [s * .34, .5], [s * .4, .84], [s * .24, .72], [s * .16, .9], [s * .1, .68], [s * .02, .72]], .1, .02), 0, 0, .34))); both(s => a('dark', at(front([[s * .05, .5], [s * .26, .52], [s * .24, .64], [s * .07, .6]], .06, .01), 0, 0, .39))); eyes(.57, .42, .13, .06, .155, 10); a('second', at(front(sym([[.06, .1], [.2, .16], [.2, .32], [.06, .34]]), .08, .02), 0, 0, .33)); a('dark', at(box(.22, .08, .08, { c: .02 }), 0, .22, .36)); a('steel', at(box(.18, .03, .08, { c: .004 }), 0, .225, .375)); for (let i = 0; i < 4; i++) a('second', at(box(.22, .03, .04, { c: .005 }), 0, .25 + i * .13, -.37, 0, 0, i % 2 ? 24 : -24));
    },
    cowboy() { // hat with a rolled brim, bandana over the nose
      a('dark', side([[-.36, .1], [.2, .1], [.3, .3], [.28, .66], [-.36, .66]], .52, .07)); eyes(.54, .315, .15, .06, .14, -8); a('second', at(front(sym([[.34, .42], [.26, .1], [.03, -.24]]), .14, .03), 0, 0, .3, -4), at(box(.62, .2, .66, { c: .04 }), 0, .36, -.04)); part('hat', [0, .72, -.02], [-7, 0, 0], [0, .52, 0], [0, 0, 0]).add('paint', at(cyl(.33, .26, .42, 10), 0, .2, 0), at(cyl(.36, .36, .05, 12), 0, 0, 0)).add('second', at(cyl(.345, .335, .09, 12), 0, .05, 0)).add('dark', at(box(.08, .06, .44, { c: .02 }), 0, .41, 0));
      both(s => part('brim' + s, [s * .24, .71, -.02], [-7, 0, s * 14], [s * .33, .56, 0], [0, 0, s * -82]).add('paint', at(top([[0, -.66], [s * .26, -.48], [s * .36, 0], [s * .26, .48], [0, .66]], .05, .01)), at(side([[-.44, 0], [.44, 0], [.34, .18], [-.34, .18]], .05, .01), s * .33, 0, 0)));
    },
    jester() { // grinning mask, three-horned cap with bells
      a('steel', side([[-.2, .06], [.22, .06], [.36, .22], [.32, .7], [-.2, .7]], .5, .08)); a('dark', at(front([[-.24, .32], [0, .2], [.24, .32], [.16, .16], [0, .1], [-.16, .16]], .06, .01), 0, 0, .36)); both(s => a('dark', at(front(sym([[.02, -.12], [.09, 0], [.02, .16]]), .06, .01), s * .13, .52, .34))); eyes(.52, .385, .07, .07, .13); both(s => a('second', at(front(sym([[.01, -.1], [.04, 0], [.01, .06]]), .04, .005), s * .13, .34, .38))); a('paint', dome(.4, .8, .24, 10), at(box(.66, .5, .4, { c: .08 }), 0, .5, -.2)); a('second', at(box(.7, .1, .74, { c: .02 }), 0, .7, .0));
      [[1, 42], [-1, 42], [0, 0]].forEach(([s, z], i) => part('horn' + i, [s * .2, .84, s ? .02 : -.12], [s ? 0 : -46, 0, -s * z], [s * .14, .5, s ? 0 : -.2], [s ? 0 : -8, 0, 0]).add(i === 1 ? 'second' : 'paint', at(cyl(.17, .09, .4, 8), 0, .16, 0), at(cyl(.09, .04, .3, 8), s * .06, .44, s ? 0 : -.05, s ? 0 : -24, 0, -s * 24)).add('hot', at(turn([[0, -.08], [.07, -.04], [.07, .04], [0, .08]], { n: 8 }), s * .13, .62, s ? 0 : -.13)));
    },
    seaking() { // coral crown, shell ears, kelp beard
      a('second', side([[-.38, .08], [.22, .06], [.36, .26], [.32, .72], [-.38, .74]], .56, .08)); a('dark', at(box(.48, .15, .1, { c: .03 }), 0, .54, .32)); eyes(.54, .38, .16, .07, .13, -14); both(s => { for (let i = 0; i < 4; i++) a('paint', at(side([[0, -.05], [0, .05], [-.42, .09], [-.42, -.0]], .06, .01), s * .32, .44, .1, -38 + i * 26)); }); for (let i = -2; i <= 2; i++) a('paint', at(front([[-.06, .1], [.06, .1], [.05, -.2], [i * .02, -.52 + Math.abs(i) * .13], [-.05, -.2]], .1, .02), i * .1, .18, .32, 4));
      const c = part('crown', [0, .76, -.02], [-5, 0, 0], [0, .24, -.02], [0, 0, 0]); c.add('steel', at(cyl(.38, .4, .13, 12), 0, 0, 0)); for (let i = 0; i < 7; i++) { const t = (i - 3) * 34 * D, l = .52 - Math.abs(i - 3) * .07, x = Math.sin(t) * .35, z = Math.cos(t) * .35; c.add('hot', at(cyl(.05, .025, l, 6), x, l / 2, z, 6), at(cyl(.03, .015, l * .45, 5), x + .07, l * .62, z, 0, 0, -48), at(cyl(.03, .015, l * .35, 5), x - .06, l * .75, z, 0, 0, 44)); }
    },
    headphones() { // smooth racer helmet, visor display, big headphones
      a('paint', side([[-.36, .1], [.16, .06], [.38, .22], [.4, .56], [.16, .88], [-.2, .9], [-.44, .6]], .6, .12)); a('dark', side([[.1, .34], [.42, .3], [.44, .56], [.28, .76], [.1, .74]], .62, .06)); for (let i = -4; i <= 4; i++) a('eye', at(box(.04, .06 + ((i * i * 7) % 5) * .045, .05, { c: .006 }), i * .058, .52, .43)); for (let i = 0; i <= 8; i++) { const t = (i - 4) * 22 * D; a('second', at(box(.09, .17, .2, { c: .02 }), Math.sin(t) * .42, .5 + Math.cos(t) * .44, -.04, 0, 0, -t / D + 90)); } both(s => { a('second', at(cylX(.25, .15, 14), s * .37, .46, -.04)); a('dark', at(cylX(.18, .05, 14), s * .46, .46, -.04)); a('hot', at(ring(.12, .02, 16), s * .485, .46, -.04, 0, 90)); });
    },
    firefighter() { // crested helmet with a long back brim, air mask
      a('dark', side([[-.34, .1], [.2, .08], [.3, .3], [.28, .66], [-.34, .66]], .52, .07)); a('second', at(box(.5, .22, .1, { c: .04 }), 0, .5, .3)); eyes(.5, .37, .15, .11, .12); a('steel', at(cylZ(.15, .11, .2, 12), 0, .2, .38)); both(s => a('dark', at(cylZ(.08, .08, .12, 10), s * .19, .16, .34, 0, s * 30))); a('paint', dome(.42, .82, .28, 14), at(side([[-.56, .56], [.44, .66], [.44, .72], [-.42, .72]], .8, .02)), at(box(.1, .12, .8, { c: .03 }), 0, .92, -.02), at(box(.6, .1, .1, { c: .03 }), 0, .9, 0)); a('second', at(front(sym([[.02, -.2], [.15, -.06], [.17, .16], [.08, .12], [.03, .22]]), .06, .01), 0, .86, .36, -14)); a('hot', at(box(.08, .1, .04), 0, .86, .4, -14));
    },
    fox() { // long-muzzled festival mask with tall ears
      a('dark', side([[-.4, .1], [.1, .1], [.1, .8], [-.4, .8]], .5, .08)); a('steel', side([[.06, .06], [.3, .1], [.62, .26], [.62, .36], [.36, .5], [.3, .84], [.06, .9]], .3, .05), at(front(sym([[.1, .1], [.32, .42], [.34, .72], [.12, .92]]), .18, .04), 0, 0, .18)); a('dark', at(box(.12, .08, .08, { c: .02 }), 0, .36, .62)); both(s => a('second', at(front([[s * .1, .52], [s * .3, .64], [s * .32, .72], [s * .1, .6]], .04, .008), 0, 0, .3), at(side([[.3, .2], [.52, .26], [.5, .3], [.3, .26]], .03, .005), s * .165, 0, 0))); eyes(.56, .32, .14, .05, .2, 24); a('second', at(front(sym([[.02, .62], [.07, .76], [.02, .9]]), .04, .005), 0, 0, .34)); both(s => part('ear' + s, [s * .2, .84, .1], [-6, 0, s * -10], [s * .18, .74, -.02], [-100, 0, 0]).add('steel', front([[-.12, 0], [.12, 0], [s * .05, .56]], .1, .02)).add('second', at(front([[-.06, .06], [.07, .06], [s * .04, .4]], .04, .008), 0, 0, .05)));
    },
    chef() { // tall pleated hat, waxed moustache, neckerchief
      a('second', side([[-.34, .1], [.22, .08], [.34, .28], [.3, .7], [-.34, .7]], .54, .08)); a('dark', at(box(.46, .13, .1, { c: .02 }), 0, .54, .3)); eyes(.54, .365, .14, .06, .13, 6); both(s => a('dark', at(front([[0, .06], [s * .16, .08], [s * .36, .2], [s * .4, .3], [s * .26, .06], [s * .12, -.02], [0, -.01]], .08, .015), 0, .28, .36))); a('hot', at(front(sym([[.24, .08], [.02, -.18]]), .1, .02), 0, 0, .28)); part('hat', [0, .74, 0], [-5, 0, 0], [0, .5, 0], [0, 0, 0]).add('second', at(cyl(.36, .37, .26, 14), 0, .08, 0));
      const c = part('hattop', [0, .94, -.02], [-8, 0, 0], [0, .52, 0], [0, 0, 0]); c.add('second', at(turn([[.3, 0], [.36, .2], [.45, .42], [.44, .6], [.3, .72], [0, .74]], { n: 10 }))); for (let i = 0; i < 10; i++) { const t = i * 36 * D; c.add('steel', at(box(.02, .3, .02, { c: .003 }), Math.sin(t) * .36, .2, Math.cos(t) * .36, 0, i * 36)); }
    },
    scarecrow() { // stitched sack, button eyes, ragged straw hat
      a('second', at(turn([[.2, .02], [.34, .2], [.37, .5], [.3, .76], [.12, .84]], { n: 9 }))); both(s => { a('dark', disc(.1, .05, s * .15, .54, .33, 10)); a('eye', disc(.055, .06, s * .15, .54, .35, 8)); }); a('dark', at(box(.36, .03, .05, { c: .005 }), 0, .26, .33)); for (let i = -2; i <= 2; i++) a('dark', at(box(.025, .12, .05, { c: .005 }), i * .075, .26, .345, 0, 0, i * 6)); a('hot', at(front([[-.05, .36], [.05, .36], [0, .46]], .06, .01), 0, 0, .35)); both(s => { for (let i = 0; i < 3; i++) a('steel', at(cyl(.02, .008, .34, 4), s * (.26 + i * .04), .08 - i * .02, .04 - i * .08, 0, 0, s * (118 - i * 14))); });
      part('hat', [0, .74, 0], [-9, 0, 4], [0, .5, 0], [0, 0, 0]).add('paint', at(cyl(.36, .2, .42, 9), 0, .2, 0), at(cyl(.38, .38, .05, 11), 0, 0, 0)).add('second', at(cyl(.37, .345, .08, 9), 0, .07, 0)); part('hattop', [.02, 1.1, -.05], [-26, 0, 14], [0, .62, 0], [0, 0, 0]).add('paint', at(cyl(.2, .04, .34, 8), 0, .12, 0)); both(s => part('brim' + s, [s * .24, .73, 0], [-9, 0, s * -10], [s * .35, .56, 0], [0, 0, s * -84]).add('paint', at(top([[0, -.6], [s * .2, -.54], [s * .28, -.3], [s * .38, -.12], [s * .32, .1], [s * .4, .22], [s * .18, .56], [0, .6]], .05, .01))));
    },
    astronaut() { // bubble helmet, wide mirrored visor, side lamps
      a('paint', at(turn([[.36, .02], [.46, .2], [.48, .5], [.38, .82], [.16, .98], [0, 1.0]], { n: 12 }))); a('second', at(turn([[.4, 0], [.44, .06], [.4, .14]], { n: 12 })), at(front(sym([[.24, .18], [.36, .32], [.36, .62], [.24, .76]]), .2, .05), 0, 0, .36)); a('dark', at(front(sym([[.2, .24], [.3, .35], [.3, .6], [.2, .7]]), .2, .06), 0, 0, .41)); eyes(.5, .51, .15, .05, .12, 0); a('steel', at(box(.12, .03, .04, { c: .005 }), .14, .62, .51, 0, 0, -20)); both(s => { a('dark', at(box(.12, .18, .24, { c: .03 }), s * .47, .72, .06)); a('lamp', at(box(.08, .12, .04, { c: .01 }), s * .47, .72, .19)); }); part('mast', [.3, .84, -.2], [0, 0, -12], [.2, .3, -.2], [0, 0, 0]).add('steel', at(cyl(.02, .015, .6, 6), 0, .28, 0)).add('hot', at(turn([[0, -.05], [.045, 0], [0, .05]], { n: 6 }), 0, .6, 0));
    },
    emperor() { // flat crown board with strings of beads, horned brows, thin beard
      a('paint', side([[-.4, .1], [.2, .06], [.38, .26], [.34, .7], [-.38, .76], [-.46, .4]], .58, .08)); a('dark', at(box(.48, .14, .1, { c: .03 }), 0, .54, .33)); eyes(.54, .39, .17, .06, .135, 18); both(s => a('second', at(front([[s * .03, .6], [s * .34, .74], [s * .4, .92], [s * .22, .76], [s * .03, .68]], .08, .015), 0, 0, .35), at(front([[s * .04, .24], [s * .2, .28], [s * .3, -.14], [s * .16, .16]], .05, .01), 0, 0, .39))); a('second', at(front(sym([[.07, .1], [.05, -.24], [.01, -.44]]), .08, .015), 0, 0, .34), at(cyl(.36, .36, .2, 12), 0, .82, -.04));
      part('board', [0, 1.02, 0], [6, 0, 0], [0, .7, 0], [0, 0, 0]).add('dark', box(.62, .06, 1.12, { c: .01 })).add('second', at(box(.66, .035, .06, { c: .005 }), 0, 0, .56), at(box(.66, .035, .06, { c: .005 }), 0, 0, -.56)).add('hot', at(cylX(.045, .84, 8), 0, -.12, 0)); for (const z of [1, -1]) { const c = part('beads' + z, [0, 1.02 - z * .055, z * .55], [0, 0, 0], [0, .7, z * .5], [z * 88, 0, 0]); for (let i = -2; i <= 2; i++) for (let k = 0; k < 4; k++) c.add(k % 2 ? 'hot' : 'second', at(box(.055, .055, .055, { c: .015 }), i * .13, -.07 - k * .09, 0)); }
    },
    pirate() { // cocked hat with crossed bones, eyepatch, braided beard
      a('dark', side([[-.36, .1], [.22, .08], [.34, .28], [.3, .7], [-.36, .7]], .54, .08)); a('eye', at(box(.17, .08, .08, { c: .01 }), -.14, .55, .35, 0, 0, 10)); a('steel', at(front([[.04, .46], [.24, .48], [.24, .62], [.06, .64]], .06, .015), 0, 0, .35), at(box(.66, .035, .04, { c: .005 }), 0, .62, .33, 0, 0, -10)); a('second', at(front(sym([[.28, .36], [.22, .06], [.1, -.16]]), .16, .04), 0, 0, .3)); both(s => a('second', at(box(.09, .34, .09, { tw: 1.4 }), s * .12, -.24, .3, 0, 0, s * 6))); both(s => a('hot', at(box(.1, .04, .1, { c: .01 }), s * .13, -.3, .3)));
      part('hat', [0, .72, -.02], [-6, 0, 0], [0, .5, 0], [0, 0, 0]).add('paint', at(cyl(.4, .32, .3, 10), 0, .14, 0)); part('cap', [0, .7, .3], [-10, 0, 0], [0, .42, .3], [0, 0, 0]).add('paint', front(sym([[.46, .0], [.62, .22], [.3, .5], [.1, .62]].map(([x, y]) => [x * .92, y])), .1, .02)).add('second', at(front(sym([[.05, .16], [.12, .26], [.1, .4], [.03, .42]]), .05, .01), 0, 0, .06), at(box(.42, .05, .04, { c: .008 }), 0, .2, .055, 0, 0, 26), at(box(.42, .05, .04, { c: .008 }), 0, .2, .055, 0, 0, -26)); part('plume', [-.3, .86, -.1], [-30, 0, 30], [-.2, .3, -.2], [0, 0, 0]).add('hot', side([[0, 0], [.12, .2], [.02, .6], [-.3, .84], [-.24, .4]], .04, .008));
    },
    football() { // helmet with a cage and a stripe
      a('paint', at(cyl(.46, .5, .36, 12), 0, .5, -.06), at(cyl(.5, .26, .34, 12), 0, .85, -.06), at(box(.94, .34, .5, { c: .05 }), 0, .3, -.12)); a('second', at(box(.16, .06, .96, { c: .02 }), 0, 1.02, -.06), at(box(.16, .4, .06, { c: .02 }), 0, .8, .4, -20)); a('dark', at(box(.62, .42, .3), 0, .4, .22)); eyes(.52, .39, .15, .07, .16, 10);
      for (const y of [.12, .3]) a('steel', at(box(.86, .055, .07, { c: .015 }), 0, y, .56)); for (const x of [-.4, -.14, .14, .4]) a('steel', at(box(.055, .3, .07, { c: .015 }), x, .2, .56)); both(s => a('steel', at(box(.055, .055, .4, { c: .01 }), s * .42, .3, .38)));
    },
    ushanka() { // fur hat, flaps down, broad muzzle guard
      face('second', .62); a('dark', at(box(.52, .16, .12, { c: .03 }), 0, .52, .32)); eyes(.52, .39, .14, .07); a('paint', at(box(.86, .3, .86, { c: .1 }), 0, .8, -.04), at(box(.66, .24, .66, { c: .08 }), 0, 1.02, -.04), at(box(.6, .26, .2, { c: .07 }), 0, .82, .42)); a('hot', at(cylZ(.08, .08, .08, 6), 0, .84, .54)); both(s => a('paint', at(box(.18, .56, .5, { c: .07 }), s * .42, .42, -.08))); a('steel', at(box(.4, .22, .12, { c: .03 }), 0, .2, .34));
    },
    hockey() { // flat goalkeeper mask with holes
      a('second', at(cyl(.4, .38, .78, 10), 0, .46, -.08), at(cyl(.38, .22, .16, 10), 0, .92, -.08)); a('paint', at(front(sym([[.24, .06], [.4, .34], [.38, .74], [.24, .96]]), .14, .05), 0, 0, .34)); both(s => a('dark', at(cylZ(.1, .1, .1, 10), s * .17, .6, .4))); eyes(.6, .46, .1, .06, .17);
      for (const [x, y] of [[0, .82], [.12, .3], [-.12, .3], [.06, .18], [-.06, .18], [0, .4], [.24, .36], [-.24, .36]]) a('dark', at(cylZ(.028, .028, .05, 6), x, y, .41)); both(s => a('hot', at(front([[s * .22, .74], [s * .34, .8], [s * .26, .88]], .05, .01), 0, 0, .41))); a('steel', at(box(.86, .06, .5, { c: .01 }), 0, .62, .06));
    },
    bush() { // wide hat pinned up on one side, corks on strings
      face('second', .58); a('dark', at(box(.5, .14, .12, { c: .03 }), 0, .52, .32)); eyes(.52, .39, .14, .07); a('paint', at(cyl(.4, .34, .34, 10), 0, .92, -.02)); a('second', at(cyl(.41, .4, .08, 10), 0, .8, -.02)); a('dark', at(front(sym([[.2, .1], [.3, .28], [.1, .24]]), .06, .01), 0, 0, .36));
      part('brimL', [.36, .76, 0], [0, 0, -8], [.3, .7, 0], [0, 0, -86]).add('paint', at(box(.5, .06, 1.1, { c: .02 }), .2, 0, 0)); part('brimR', [-.36, .76, 0], [0, 0, -62], [-.3, .7, 0], [0, 0, -86]).add('paint', at(box(.46, .06, .9, { c: .02 }), -.18, 0, 0)); a('paint', at(box(.7, .06, .34, { c: .02 }), 0, .77, .42, 8), at(box(.7, .06, .3, { c: .02 }), 0, .77, -.42, -8)); for (const x of [-.26, 0, .26]) a('steel', at(box(.015, .2, .015, { c: 0 }), x, .64, .57)); for (const x of [-.26, 0, .26]) a('second', at(cyl(.04, .04, .08, 6), x, .52, .57));
    },
    mohawk() { // punk helmet: a crest of spikes that lies down flat
      face('dark', .6); a('paint', dome(.42, .8, .26), at(box(.82, .3, .4, { c: .05 }), 0, .5, -.22)); a('steel', at(box(.64, .1, .1, { c: .02 }), 0, .7, .36)); eyes(.54, .38, .17, .06, .15, 16); a('steel', at(box(.44, .16, .1, { c: .02 }), 0, .2, .33)); both(s => { for (let i = 0; i < 3; i++) a('steel', at(disc(.03, .05, s * .42, .5 + i * .1, -.05, 6))); });
      for (let i = 0; i < 6; i++) part('quill' + i, [0, .8 - Math.max(0, i - 3) * .12, .3 - i * .16], [14 - i * 22, 0, 0], [0, .72 - Math.max(0, i - 3) * .12, .3 - i * .16], [-78 - i * 8, 0, 0]).add('second', at(cyl(.075, .01, .62, 6), 0, .3, 0)).add('hot', at(cyl(.022, .005, .16, 6), 0, .56, 0));
    },
    bandit() { // knotted eye mask, slick hair, high collar
      face('second', .56); a('dark', at(box(.62, .2, .5, { c: .04 }), 0, .55, .12)); eyes(.55, .38, .16, .07, .15, 18); a('paint', at(side([[.36, .72], [.2, .98], [-.3, .98], [-.62, .66], [-.44, .56], [.1, .74]], .58, .06)), at(front(sym([[.02, .5], [.12, .72], [.02, .78]]), .1, .02), 0, 0, .34)); both(s => part('knot' + s, [s * .06, .56, -.42], [48, s * 20, 0], [s * .06, .54, -.4], [4, 0, 0]).add('dark', at(front([[-.06, 0], [.06, 0], [.09, -.46], [-.05, -.5]], .04, .01)))); both(s => a('paint', at(side([[-.4, -.1], [.3, -.12], [.18, .24], [-.5, .42]], .08, .02), s * .38, 0, 0, 0, 0, s * -14)));
    },
    beret() { // tilted beret, curled moustache
      face('second', .58); a('dark', at(box(.5, .16, .12, { c: .03 }), 0, .53, .32)); eyes(.53, .39, .13, .08); a('paint', at(cyl(.42, .56, .12, 12), .06, .86, -.02, 0, 0, -12), at(cyl(.56, .3, .16, 12), .1, .98, -.02, 0, 0, -12), at(cyl(.03, .02, .14, 6), .14, 1.1, -.02, 0, 0, -12)); a('hot', at(cylZ(.06, .06, .06, 8), -.2, .84, .42)); both(s => a('dark', at(front([[0, .02], [s * .2, -.03], [s * .32, .12], [s * .22, .05], [0, .1]], .06, .01), 0, .26, .38))); a('dark', at(front(sym([[.05, .0], [.02, -.16]]), .06, .01), 0, .16, .3));
    },
    blangkon() { // folded batik cap with a knot at the back
      face('paint', .58); a('dark', at(box(.5, .14, .12, { c: .03 }), 0, .5, .32)); eyes(.5, .39, .14, .06, .14, -6); a('second', at(cyl(.43, .45, .2, 12), 0, .76, -.05), at(cyl(.45, .24, .2, 12), 0, .94, -.05), at(cyl(.12, .16, .16, 8), 0, .74, -.52, 90)); for (let i = 0; i < 5; i++) a('paint', at(front(sym([[.05, 0], [.0, .1]]), .05, .01), (i - 2) * .15, .74, .41 - Math.abs(i - 2) * .05, 0, (i - 2) * 16)); both(s => a('paint', at(front([[s * .02, .66], [s * .4, .68], [s * .36, .8], [s * .1, .92]], .08, .02), 0, 0, .34, -6))); a('hot', at(cylZ(.05, .05, .06, 6), 0, .74, .46)); both(s => a('dark', at(front([[0, .03], [s * .2, -.02], [s * .26, .05], [0, .1]], .06, .01), 0, .25, .36)));
    },
    bone() { // tribal bone mask: long cheeks, tusks and a few feathers
      a('dark', at(cyl(.36, .36, .72, 10), 0, .46, -.06)); a('paint', at(front(sym([[.12, -.04], [.3, .3], [.42, .7], [.26, 1.0]]), .16, .05), 0, 0, .3)); both(s => a('dark', at(front([[s * .07, .5], [s * .3, .56], [s * .28, .7], [s * .1, .64]], .08, .01), 0, 0, .37))); eyes(.6, .43, .12, .06, .18, 14); a('dark', at(front(sym([[.05, .3], [.0, .42]]), .08, .01), 0, 0, .37)); for (const x of [-.12, -.04, .04, .12]) a('second', at(box(.05, .12, .06, { c: .01 }), x, .14, .4)); both(s => a('steel', at(front([[s * .2, .2], [s * .3, .24], [s * .48, .02], [s * .38, .46]], .1, .02), 0, 0, .28)));
      for (let i = 0; i < 5; i++) part('plumeh' + i, [(i - 2) * .13, .92, -.02], [-8, 0, (2 - i) * 17], [(i - 2) * .07, .5, -.3], [0, 0, 0]).add(i & 1 ? 'paint' : 'second', at(front(sym([[.05, 0], [.08, .3], [.0, .52]]), .04, .01)));
    },
    kasa() { // straw traveller's hat in two halves, face in shadow, cloth over the mouth
      face('dark', .58); eyes(.52, .36, .16, .06, .14, 8); a('second', at(side([[-.3, .06], [.3, .06], [.42, .26], [.34, .4], [-.4, .4]], .62, .05))); both(s => part('hat' + s, [s * .01, 1.12, -.02], [0, 0, 0], [s * .1, .84, -.02], [0, 0, s * -52]).add('second', turn([[.98, -.42], [.5, -.12], [.02, .1]], { s, n: 12, th: .07 })).add('paint', turn([[.72, -.24], [.62, -.18]], { s, n: 12, th: .03 })));
    },
    shako() { // tall parade hat, chain strap, plume
      face('second', .58); a('dark', at(box(.52, .15, .12, { c: .03 }), 0, .52, .32)); eyes(.52, .39, .14, .07); a('dark', at(side([[.3, .66], [.66, .58], [.64, .64], [.3, .76]], .66, .02))); a('second', at(cyl(.4, .4, .12, 12), 0, .74, -.02)); part('hat', [0, .78, -.02], [0, 0, 0], [0, .42, -.02], [0, 0, 0]).add('paint', at(cyl(.36, .42, .56, 12), 0, .28, 0)).add('second', at(cyl(.44, .44, .07, 12), 0, .58, 0), at(front(sym([[.02, .08], [.17, .26], [.02, .46]]), .06, .015), 0, 0, .39)); part('plume', [0, 1.36, .28], [6, 0, 0], [0, .56, .06], [0, 0, 0]).add('second', at(cyl(.07, .13, .3, 8), 0, .14, 0), at(cyl(.13, .02, .16, 8), 0, .37, 0)); a('second', at(box(.64, .05, .05, { c: .01 }), 0, .14, .3)); both(s => a('second', at(box(.05, .6, .06, { c: .01 }), s * .33, .42, .16, -16)));
    },
    surgeon() { // cap, mask and a head lamp
      face('paint', .58); a('second', at(cyl(.4, .43, .2, 12), 0, .82, -.05), at(cyl(.43, .22, .16, 12), 0, .99, -.05), at(side([[.1, .1], [.34, .08], [.46, .24], [.4, .42], [.1, .42]], .6, .05))); a('dark', at(box(.54, .14, .12, { c: .03 }), 0, .56, .32)); eyes(.56, .39, .14, .07); for (const y of [.2, .28, .36]) a('paint', at(box(.44, .018, .03, { c: 0 }), 0, y, .45)); a('steel', at(cylZ(.13, .16, .12, 10), .0, .84, .42), at(box(.86, .05, .05, { c: .01 }), 0, .8, .18)); a('lamp', at(cylZ(.11, .11, .06, 10), 0, .84, .49)); both(s => a('second', at(box(.03, .05, .5, { c: .01 }), s * .31, .4, .04, 10)));
    },
    tv() { // an old television with rabbit ears
      a('second', at(box(.96, .74, .66, { c: .06 }), 0, .56, -.02), at(box(.6, .5, .3, { c: .06 }), 0, .56, -.42)); a('dark', at(box(.64, .54, .1, { c: .06 }), -.1, .58, .32)); a('eye', at(box(.12, .16, .05, { c: .01 }), -.24, .62, .37), at(box(.12, .16, .05, { c: .01 }), .04, .62, .37), at(box(.32, .03, .05, { c: .005 }), -.1, .42, .37)); a('steel', at(cylZ(.055, .055, .08, 8), .36, .72, .33), at(cylZ(.055, .055, .08, 8), .36, .56, .33)); for (let i = 0; i < 3; i++) a('dark', at(box(.14, .025, .04, { c: 0 }), .36, .42 - i * .05, .31)); both(s => part('ant' + s, [s * .05, .92, -.08], [0, 0, s * -32], [s * .05, .92, -.08], [0, 0, s * -88]).add('steel', at(cyl(.02, .012, .66, 5), 0, .33, 0)).add('hot', at(cyl(.035, .035, .05, 6), 0, .67, 0)));
    },
    cap() { // mechanic: cap on backwards, goggles pushed up, big moustache
      face('second', .6); a('dark', at(box(.52, .16, .12, { c: .03 }), 0, .52, .32)); eyes(.52, .39, .13, .08); a('paint', at(cyl(.41, .42, .2, 12), 0, .78, -.05), at(cyl(.42, .24, .18, 12), 0, .96, -.05), at(box(.5, .05, .42, { c: .02 }), 0, .7, -.52, 10)); both(s => { a('steel', at(cylZ(.13, .13, .1, 10), s * .15, .76, .38)); a('lamp', at(cylZ(.09, .09, .06, 10), s * .15, .76, .42)); a('dark', at(front([[0, .06], [s * .1, .1], [s * .34, -.1], [s * .16, -.08], [0, -.04]], .1, .02), 0, .26, .36)); }); a('dark', at(box(.88, .06, .5, { c: .01 }), 0, .76, .02));
    },
    goggles() { // ski goggles, wool hat and a pompom
      face('second', .6); a('dark', at(box(.72, .3, .16, { c: .05 }), 0, .54, .32)); a('eye', at(box(.58, .15, .06, { c: .02 }), 0, .55, .4)); a('hot', at(box(.86, .08, .5, { c: .02 }), 0, .56, .06)); a('paint', at(cyl(.43, .43, .16, 12), 0, .78, -.04), at(cyl(.4, .22, .28, 12), 0, .98, -.04)); a('second', at(cyl(.445, .445, .05, 12), 0, .82, -.04)); part('pom', [0, 1.14, -.04], [0, 0, 0], [0, .8, -.04], [0, 0, 0]).add('second', at(cyl(.08, .15, .1, 8), 0, .03, 0), at(cyl(.15, .08, .12, 8), 0, .14, 0)); a('second', at(side([[-.1, .04], [.36, .04], [.44, .28], [-.1, .32]], .64, .05)));
    },
    ojek() { // open-face scooter helmet, visor up, neck scarf
      face('second', .56); a('paint', at(cyl(.47, .5, .3, 12), 0, .66, -.07), at(cyl(.5, .26, .3, 12), 0, .95, -.07), at(box(.9, .5, .46, { c: .08 }), 0, .4, -.2)); a('second', at(box(.96, .08, .7, { c: .02 }), 0, .66, -.1)); a('dark', at(box(.5, .16, .12, { c: .03 }), 0, .5, .3)); eyes(.5, .37, .13, .08); part('visor', [0, .78, .2], [-52, 0, 0], [0, .78, .1], [0, 0, 0]).add('dark', at(box(.8, .36, .06, { c: .02 }), 0, -.16, .28)); a('hot', at(box(.6, .16, .5, { c: .05 }), 0, .06, .04)); a('steel', at(box(.06, .3, .06, { c: .01 }), .33, .26, .24, -20), at(box(.06, .3, .06, { c: .01 }), -.33, .26, .24, -20));
    },
    periscope() { // pressure dome, one lens, and a tube that goes up and down
      a('paint', at(cyl(.4, .44, .5, 12), 0, .34, 0), at(cyl(.44, .22, .24, 12), 0, .71, 0)); a('steel', at(ring(.27, .05, 14), 0, .42, .42)); a('dark', at(cylZ(.25, .25, .12, 14), 0, .42, .38)); a('eye', at(cylZ(.13, .1, .1, 12), 0, .42, .45)); for (let i = 0; i < 6; i++) a('steel', at(cylZ(.03, .03, .05, 6), Math.sin(i * 60 * D) * .34, .42 + Math.cos(i * 60 * D) * .34, .42)); part('scope', [0, .72, -.05], [0, 0, 0], [0, .1, -.05], [0, 0, 0]).add('steel', at(cyl(.08, .08, .74, 10), 0, .34, 0)).add('second', at(box(.24, .2, .32, { c: .04 }), 0, .74, .04)).add('eye', at(box(.15, .1, .05, { c: .01 }), 0, .75, .21));
    },
    triple() { // three faces round one head, one crown
      for (const r of [0, 118, -118]) { const g = (x, y, z) => { const c = Math.cos(r * D), n = Math.sin(r * D); return [x * c + z * n, y, -x * n + z * c]; }, F = (mat, q, x, y, z) => { const [X, Y, Z] = g(x, y, z); a(mat, at(q, X, Y, Z, 0, r)); }; F(r ? 'second' : 'paint', front(sym([[.14, .06], [.28, .3], [.28, .72], [.18, .86]]), .24, .05), 0, 0, .26); for (const s of [1, -1]) F('eye', box(.13, .07, .06, { c: .01 }), s * .12, .54 + (r ? .02 : 0), .39); F('dark', box(.2, r ? .1 : .05, .06, { c: .01 }), 0, .24, .38); }
      a('dark', at(cyl(.34, .34, .7, 9), 0, .45, 0)); a('second', at(cyl(.42, .46, .14, 9), 0, .86, 0)); for (let i = 0; i < 9; i++) a('second', at(cyl(.06, .008, .24, 4), Math.sin((i + .5) * 40 * D) * .4, 1.02, Math.cos((i + .5) * 40 * D) * .4));
    },
    hood() { // deep cloth hood over a dark face, gold band
      a('dark', at(box(.5, .66, .5, { c: .08 }), 0, .46, .04)); eyes(.54, .32, .14, .07, .12, 10); a('second', at(side([[-.42, .02], [.1, .02], [.44, .66], [.36, .92], [-.12, 1.08], [-.56, .74]], .12, .04), .32, 0, 0), at(side([[-.42, .02], [.1, .02], [.44, .66], [.36, .92], [-.12, 1.08], [-.56, .74]], .12, .04), -.32, 0, 0), at(side([[.4, .84], [.36, .96], [-.12, 1.1], [-.58, .74], [-.44, .04], [-.32, .04], [-.4, .7], [-.08, .94]], .6, .03))); a('paint', at(front(sym([[.05, .28], [.09, .5], [.05, .76]]), .08, .02), 0, 0, .33)); a('steel', at(cylZ(.07, .07, .06, 6), 0, .92, .38));
    },
    souwester() { // fisherman's rain hat, long back brim, square beard
      face('second', .58); a('dark', at(box(.5, .14, .12, { c: .03 }), 0, .54, .32)); eyes(.54, .39, .14, .07); a('paint', at(cyl(.42, .3, .34, 8), 0, .92, -.05)); a('paint', at(side([[.3, .74], [.62, .66], [.62, .71], [.3, .84]], .72, .02))); part('back', [0, .76, -.36], [32, 0, 0], [0, .74, -.34], [4, 0, 0]).add('paint', at(front(sym([[.4, .06], [.5, -.42], [.3, -.56]]), .06, .02))); a('dark', at(side([[.1, .3], [.44, .3], [.46, .06], [.3, -.16], [.12, -.1]], .5, .04))); a('steel', at(box(.2, .04, .06, { c: .01 }), .06, .3, .46), at(cyl(.05, .05, .1, 6), .18, .34, .52));
    },
    judge() { // long curled wig, monocle, stern jaw
      a('paint', side([[-.3, .1], [.22, .06], [.36, .26], [.32, .7], [-.3, .72]], .5, .08)); a('dark', at(box(.42, .12, .1, { c: .02 }), 0, .53, .31)); eyes(.53, .37, .12, .06, .12, -10); a('second', at(ring(.105, .02, 16), .13, .53, .4)); a('dark', at(box(.24, .04, .08, { c: .01 }), 0, .24, .37)); a('steel', at(turn([[.4, .62], [.41, .82], [.3, .98], [.1, 1.04]], { n: 10 }))); for (let i = -3; i <= 3; i++) a('steel', at(cylZ(.075, .075, .18, 8), i * .1, .78 + (3 - Math.abs(i)) * .035, .3)); both(s => part('lappet' + s, [s * .34, .66, .04], [0, 0, s * 5], [s * .32, .66, .0], [0, 0, 0]).add('steel', ...[0, 1, 2, 3, 4].map(i => at(cylX(.105, .2, 9), s * .02, -.06 - i * .19, .03)), at(box(.14, .9, .34, { c: .03 }), 0, -.4, -.1)));
    },
  })[kind]();
};

// ================= CINDER, 6 m: wolf. The breastplate is the wolf's head, muzzle down =================
function cinder(m) {
  const o = { hip: [.72, -.25], leg: [2.0, 1.95], sh: [1.78, 2.05, 0], arm: [1.5, 1.6], head: [0, 2.6, 0], stance: { hand: 70, elbow: -34 } };
  const J = kit(m, { ...o, alt: { ...quad(o, { hl: 2.45, fl: -.55, fa: .1, ext: .62 }), head: [[0, 1.25, 0]] } }), { pel, tor, head } = J;
  pel.add('frame', box(1.2, .6, .9)).add('second', at(front(sym([[.42, .3], [.3, -.35]]), .22), 0, 0, .55)); for (const s of [1, -1]) pel.add('paint', at(side([[-.5, .3], [.5, .3], [.3, -.6], [-.5, -.35]], .2), s * .72, .05, 0, 0, 0, s * 14));
  tor.add('frame', at(cyl(.4, .5, 1.5, 10), 0, -.1, 0)); hollow(tor, 'paint', [[.8, .55], [1.28, 1.05], [1.42, 1.9], [.85, 2.4]], [-.86, -.55, .55, .86], .42, 1.2);
  for (const s of [1, -1]) { louvres(tor, s * .8, 1.2, -.88, .4, .8, 5, 0, 180); for (let i = 0; i < 3; i++) tor.add('second', at(side([[0, 0], [-.75 + i * .12, .42], [-.2, -.34]], .12, .02), s * (.35 + i * .02), 1.95 - i * .5, -.84)); } // hackles
  mask(m, head, 'wolf', .85); lids(m, tor, .42, 2.42, 0, 1.06); sleeve(m, tor, .92, -.7, .66, 1.3, .8, -.1, 'paint', 'second');
  const w = m.joint('wolf', tor, [[0, 1.7, 1.02], [84, 0, 0]], [[0, 3.0, -.3], [-74, 0, 0]], { when: [.3, .68], kp: [[.47, [0, 2.65, 1.25]]], kr: [[.47, [10, 0, 0]]] }), wk = w.add; w.add = (mat, ...g) => wk(mat, ...g.map(q => q.scale(1.22, 1.16, 1.16))); m.strut('wolfarm', tor, [0, 2.0, .3], w, [0, 0, -.2], .22); w.add('paint', at(box(1.12, 1.0, .7, { c: .16 }), 0, -.06, -.45)).add('second', ...[1, -1].map(s => at(side([[-.7, .3], [-.1, .5], [-.35, .05], [-.05, -.1], [-.4, -.3], [-.2, -.65], [-.75, -.5]], .1, .02), s * .58, 0, 0)));
  w.add('frame', at(box(.6, .5, .5), 0, 0, -.1)).add('paint', side([[-.35, -.36], [.5, -.4], [.72, .06], [.4, .44], [-.3, .5]], .92, .1)).add('second', at(box(.96, .1, .5), 0, .36, .1, 12));
  { const n = m.joint('snout', w, [[0, 0, -.72]], [[0, 0, 0]], { when: [.55, .78] }), K = q => q.scale(1.22, 1.16, 1.16); n.add('second', K(at(side([[.0, -.3], [1.5, -.24], [1.62, .02], [1.4, .14], [.6, .24], [.0, .2]], .5, .06)))).add('dark', K(at(box(.3, .12, .16, { c: .03 }), 0, .04, 1.6))); } // the snout slides out of the skull
  for (const s of [1, -1]) { w.add('paint', at(front([[-.2, 0], [.2, 0], [.04 * s, .62]], .14, .02), s * .3, .42, -.02, -14)).add('eye', at(box(.05, .1, .26, { c: .01 }), s * .42, .12, .56, 20, s * -30)).add('second', at(side([[-.1, .3], [-.75, .1], [-.3, -.1], [-.6, -.5], [.1, -.4]], .1, .02), s * .5, 0, 0)); for (let i = 0; i < 3; i++) w.add('steel', at(cyl(.045, .005, .18, 5), s * .18, -.36, .8 + i * .26, 180)); }
  m.joint('jaw', w, [[0, -.44, -.3]], [[0, -.44, .4], [11, 0, 0]], { when: [.55, 1], h: [0, -.05, 0] }).add('paint', side([[-.1, -.02], [1.4, .0], [1.5, -.16], [-.05, -.3]], .5, .05));
  const tail = m.joint('tail', pel, [[0, -.05, -.5], [46, 0, 0]], [[0, -.05, -.5], [-32, 0, 0]], { when: [.5, .95], i: [0, 0, 3, .6] }); tail.add('frame', at(box(.24, .7, .24), 0, -.3, 0)).add('paint', at(side([[-.18, -.3], [.18, -.3], [.38, -1.2], [.05, -2.5], [-.38, -1.3]], .5, .1))).add('second', at(side([[-.1, -1.7], [.14, -1.7], [.04, -2.62]], .4, .03)));
  for (const s of [1, -1]) {
    const q = J[s > 0 ? 'L' : 'R']; tor.add('frame', at(cylX(.3, .5), s * 1.42, 1.65, 0));
    bone(q.arm, 1.5, .26, .5); plate(q.arm, 'paint', .74, 1.3, .68, .5, -1.3, s * .06); for (let i = 0; i < 3; i++) q.arm.add('second', at(side([[.1, 0], [-.7, .3], [-.25, -.3]], .1, .02), s * (.1 + i * .12), .3 - i * .22, -.35));
    bone(q.fore, 1.6, .22, .42); plate(q.fore, 'paint', .58, .72, .52, .16, -1.4); q.fore.add('second', at(side([[-.2, -.2], [-.62, .1], [-.42, -1.0], [-.2, -1.1]], .14, .02), 0, 0, 0)); paw(q.hand, .62, .86, 3, .4, 'second', .4);
    bone(q.thigh, 2, .28, .52); plate(q.thigh, 'paint', .74, 1.36, .66, .3, -1.75, s * .06); q.thigh.add('second', at(side([[-.2, -.3], [.3, -.3], [.1, -1.1]], .1), s * .44, 0, 0));
    bone(q.shin, 1.95, .24, .46); plate(q.shin, 'paint', .56, .74, .46, .05, -1.8, 0, .02); q.shin.add('second', at(side([[.2, .3], [.52, .1], [.42, -.45], [.2, -.3]], .42, .04))); paw(q.foot, .66, 1.0, 3, .42, 'second', .34);
  }
}

// ================= ANVIL, 18 m: mammoth. Its fur cape swings round as the coat, the fists pull into the forearms and leave round feet =================
function anvil(m) {
  const o = { hip: [1.1, -.3], leg: [1.75, 1.75], sh: [2.35, 1.95, 0], arm: [1.6, 1.6], head: [0, 2.75, .25], stance: { splay: 6, arm: 11, elbow: -22 } };
  const q0 = quad(o, { T: 88, hl: 2.5, fl: -.1, fa: .05, ext: .5, fh: .12, hh: .86 }), J = kit(m, { ...o, alt: { ...q0, head: [[0, 1.3, .15]], hand: [[0, -.85, 0], [0, 0, 0]] }, when: { hand: [.1, .3] } }), { pel, tor, head } = J;
  pel.add('frame', box(2.2, .9, 1.4)).add('paint', at(box(2.5, 1.0, .6), 0, -.05, -.85), at(front(sym([[.95, .4], [.7, -.5]]), .3), 0, 0, .85), at(box(1.15, .4, 1.5), 0, -.52, 0), at(box(2.7, .55, 1.0, { tw: 1.1 }), 0, -.55, -.75)).add('second', at(box(1.0, .4, .16), 0, .05, 1.03));
  tor.add('frame', at(cyl(.8, .9, 1.1, 14), 0, .2, 0)); hollow(tor, 'paint', [[1.15, .5], [1.8, 1.0], [1.9, 1.95], [1.25, 2.55]], [-1.1, -.55, .9, 1.2], .5, 1.25); sleeve(m, tor, 1.35, -.95, .9, 1.25, .82, .02, 'paint', null);
  tor.add('second', at(front(sym([[.75, 0], [.9, .7], [.55, 1.05]]), .3, .05), 0, .85, 1.25)); for (const s of [1, -1]) louvres(tor, s * 1.25, 1.35, 1.22, .5, .7, 4);
  mask(m, head, 'viking', .95); lids(m, tor, .5, 2.57, .17, 1.4);
  // the coat: two shaggy panels, a cape on the robot's back
  for (const s of [1, -1]) { const c = m.joint('coat' + s, tor, [[s * .98, 1.25, -1.3], [0, s * 90, 0]], [[s * 1.92, 1.05, .0], [0, 0, 0]], { when: [.56, .84], kp: [[.7, [s * 1.9, 1.1, -1.5]]], s: [0, 0, 0] }), Z = [-.95, -.95, .95, .62, 1.34, .74, 1.5, .8, 1.36, .6], Y = [-2.75, .55, .5, .1, -.35, -.75, -1.2, -1.65, -2.1, -2.75];
    c.add('paint', at(side(Z.map((z, i) => [z, Y[i]]), .22, .05), 0, 0, 0)).add('second', at(side([[-.9, .45], [.55, .4], [.3, .05], [.62, -.4], [.25, -.8], [.65, -1.3], [.25, -1.7], [.5, -2.3], [-.9, -2.6]], .12, .03), s * .15, 0, 0)); m.strut('coatarm' + s, tor, [s * 1.1, 1.3, -.8], c, [0, .1, 0], .2); }
  tor.add('second', at(box(2.2, .5, .3, { tw: .7 }), 0, 2.2, -1.2, -12));
  const h = m.joint('skull', tor, [[0, 1.7, -2.0], [180, 0, 0]], [[0, 2.72, -.35], [272, 0, 0]], { when: [.3, .72], kp: [[.5, [0, 2.9, -2.0]]] }); m.strut('neckarm', tor, [0, 2.2, -.8], h, [0, .2, 0], .34);
  h.add('frame', at(box(1.3, 1.1, .7), 0, 0, -.15)).add('paint', side([[-.15, -.85], [.8, -.9], [1.2, 0], [.85, 1.05], [.15, 1.2], [-.15, .7]], 1.8, .18), at(box(1.25, .62, .85, { tw: .6, td: .6 }), 0, 1.35, .35)).add('second', at(box(.85, .8, .2), 0, .42, 1.14, -18));
  for (const s of [1, -1]) { h.add('eye', at(box(.08, .17, .28), s * .89, .1, .7)); const e = m.joint('ear' + s, h, [[s * .86, .6, .1], [0, s * -4, 0]], [[s * .88, .6, .1], [0, s * 34, s * -8]], { when: [.66, .88], i: [0, s * 4, 0, .3] }); e.add('paint', at(side([[0, .2], [0, -1.1], [-.6, -1.6], [-1.25, -1.1], [-1.35, 0], [-.7, .5]], .16, .04), s * .08, 0, 0)).add('second', at(side([[-.2, .05], [-.2, -.9], [-.62, -1.25], [-1.05, -.9], [-1.1, 0], [-.65, .3]], .08, .02), s * .17, 0, 0));
    let p = m.joint('tusk' + s, h, [[s * .62, -.62, .85], [18, s * 8, 0]], [[s * .62, -.62, .85], [0, s * 12, 0]], { when: [.66, .88] }); for (let i = 0; i < 5; i++) { const a = [40, 14, -16, -46, -74][i] * D, y = [0, -.36, -.48, -.3, .12][i], z = [0, .5, 1.08, 1.62, 1.98][i], r = [.25, .23, .19, .14, .09][i]; p.add('second', at(cylZ(r * .84, r, .72, 9), s * -i * i * .035 + s * i * .1, y - Math.sin(a) * .3, z + Math.cos(a) * .3, a / D)); } }
  let p = h; for (let i = 0; i < 6; i++) { const r = .42 - i * .05; p = m.joint('trunk' + i, p, [i ? [0, -.52, 0] : [0, -.5, 1.0], [i ? 0 : -170, 0, 0]], [i ? [0, -.52, 0] : [0, -.5, 1.0], [[-20, 12, 12, -14, -28, -34][i], 0, 0]], { when: [.5, .84], i: [2, 0, 1.5, i * .7] }); p.add('frame', at(cyl(r * .8, r * .8, .6, 10), 0, -.27, 0)).add('paint', at(box(r * 2, .5, r * 2, { tw: 1.1, td: 1.1 }), 0, -.28, 0)); }
  m.joint('tail', pel, [[0, .1, -1.1], [30, 0, 0]], [[0, -.4, -.95], [-52, 0, 0]], { when: [.5, .9], i: [0, 0, 4] }).add('paint', at(box(.26, 1.0, .26, { tw: 1.2, td: 1.2 }), 0, -.45, 0)).add('second', at(box(.34, .5, .34, { tw: .6 }), 0, -1.1, 0));
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.42, .5), s * 1.95, 1.55, 0));
    bone(q.arm, 1.6, .42, .8); q.arm.add('paint', at(front([[s * -.5, -.75], [s * .55, -.95], [s * .85, .2], [s * .45, .8], [s * -.5, .7]], 1.75, .18), s * .08, .05, 0)).add('second', at(box(1.0, .22, 1.85), s * .12, -.66, 0));
    bone(q.fore, 1.45, .4, .8); q.fore.add('paint', at(box(1.12, 1.45, 1.22, { tw: .86, td: .86 }), 0, -.76, 0)).add('second', at(box(1.2, .2, 1.3), 0, -1.12, 0)); louvres(q.fore, 0, -.7, -.62, .5, .5, 3, 0, 180); nails(q.fore, 1.0, -1.38, .62); q.hand.add('frame', at(box(.4, .5, .4), 0, .1, 0)); fist(q.hand, .66, 'frame');
    bone(q.thigh, 1.75, .42, .85); q.thigh.add('paint', at(side([[-.8, .35], [.6, .4], [.75, -.4], [.6, -1.45], [-.65, -1.45], [-.95, -.4]], 1.15, .14), s * .06, 0, 0));
    bone(q.shin, 1.75, .4, .85); q.shin.add('paint', at(box(1.15, 1.4, 1.22, { tw: .84, td: .86 }), 0, -.95, 0)).add('second', at(box(.7, .5, .3), 0, .0, .5), at(box(1.22, .2, 1.3), 0, -1.45, 0)); q.foot.add('frame', cylX(.3, .8)).add('paint', at(box(1.2, .5, 1.35, { tw: .92, td: .88 }), 0, -.25, .06)); nails(q.foot, 1.05, -.36, .74);
  }
}

// ================= INGOT, 12 m: triceratops. The collar shuts over the head as the frill, the tail telescopes out of the backpack =================
function ingot(m) {
  const o = { hip: [1.05, -.3], leg: [1.85, 1.75], sh: [2.2, 2.0, 0], arm: [1.45, 1.45], head: [0, 2.65, .1], stance: { splay: 6 } };
  const J = kit(m, { ...o, alt: { ...quad(o, { T: 96, hl: 2.85, fl: 0, fa: .1, ext: .45, bf: -1, fh: .06, hh: .42 }), head: [[0, 1.3, .1]], hand: [[0, -.75, 0], [0, 0, 0]] }, when: { hand: [.1, .3] } }), { pel, tor, head } = J;
  pel.add('frame', box(2.0, .8, 1.3)).add('second', at(front(sym([[.6, .4], [.4, -.5]]), .3), 0, 0, .78)).add('paint', at(box(2.3, .95, .6), 0, -.02, -.75), at(box(1.05, .4, 1.4), 0, -.5, 0)); for (const s of [1, -1]) pel.add('paint', at(side([[-.7, .4], [.7, .4], [.55, -.35], [-.7, -.35]], .26), s * 1.1, .05, 0));
  tor.add('frame', at(cyl(.7, .8, 1.1, 14), 0, .2, 0)); hollow(tor, 'paint', [[1.1, .5], [1.65, 1.05], [1.7, 1.95], [1.1, 2.45]], [-1.0, -.55, .8, 1.02], .5, 1.2); sleeve(m, tor, 1.28, -.88, .8, 1.2, .8, .02, 'paint', 'second');
  for (let i = 0; i < 4; i++) tor.add('second', at(box(2.1 - i * .15, .4, .22, { tw: .8 }), 0, .72 + i * .46, -1.07, -12)); for (const s of [1, -1]) louvres(tor, s * 1.3, 1.35, 1.04, .42, .7, 4);
  mask(m, head, 'spartan', .95);
  const f = m.joint('frill', tor, [[0, 2.2, -1.0], [-10, 0, 0]], [[0, 2.6, -1.0], [58, 0, 0]], { when: [.26, .52], kp: [[.4, [0, 2.45, -1.1]]] }); f.add('frame', at(cylX(.2, 1.4), 0, .05, 0));
  f.add('paint', front(sym([[.8, 0], [1.6, .6], [1.85, 1.35], [1.3, 2.1], [.5, 2.4]]), .22, .05)).add('second', at(front(sym([[.6, .2], [1.15, .75], [1.3, 1.35], [.9, 1.85], [.35, 2.0]]), .12, .02), 0, 0, .14), at(front(sym([[.6, .2], [1.15, .75], [1.3, 1.35], [.9, 1.85], [.35, 2.0]]), .12, .02), 0, 0, -.14)); for (let i = 0; i < 9; i++) { const a = (i - 4) * 25 * D; f.add('steel', at(cyl(.13, .02, .46, 6), Math.sin(a) * 1.82, 1.1 + Math.cos(a) * 1.35, 0, 0, 0, -a / D)); }
  const h = m.joint('beak', tor, [[0, 1.95, 1.18], [84, 0, 0]], [[0, 2.62, .05], [-92, 0, 0]], { when: [.34, .72], kp: [[.52, [0, 2.75, 1.5]]], kr: [[.52, [-20, 0, 0]]] }); m.strut('beakarm', tor, [0, 1.7, .8], h, [0, 0, .1], .18);
  h.add('frame', at(box(.9, .8, .5), 0, 0, -.05)).add('paint', side([[-.2, -.65], [.8, -.62], [1.4, -.25], [1.1, .35], [.4, .72], [-.2, .72]], 1.3, .14)).add('second', at(side([[.95, -.6], [1.6, -.75], [1.9, -.4], [1.55, .08], [1.0, .15]], .74, .1))).add('steel', at(cylZ(.17, .02, .62, 8), 0, .34, 1.55, -52));
  for (const s of [1, -1]) { h.add('eye', at(box(.06, .15, .24), s * .66, .12, .62)); m.joint('horn' + s, h, [[s * .42, .74, .45], [-186, 0, 0]], [[s * .42, .74, .45], [-22, s * 4, 0]], { when: [.6, .86] }).add('second', at(cylX(.23, .3), 0, 0, 0), at(cylZ(.22, .19, .5, 9), 0, 0, .2)).add('steel', at(cylZ(.18, .02, 1.9, 9), 0, 0, 1.3)); }
  tele(m, pel, 'tail', [[0, .15, -1.6], [178, 0, 0]], [[0, -.1, -.25], [-6, 0, 0]], { n: 5, L: 1.1, w: 1.5, h: 1.15, k: .74, rot: [0, 6, 6, 4, 2], when: [.36, .9], mats: ['paint', 'second'] });
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.36, .5), s * 1.75, 1.6, 0));
    bone(q.arm, 1.45, .36, .7); q.arm.add('paint', at(front([[s * -.42, -.6], [s * .5, -.75], [s * .76, .2], [s * .35, .62], [s * -.42, .55]], 1.5, .16), s * .08, .05, 0)); q.arm.add('steel', at(cyl(.14, .02, .5, 7), s * .8, .4, 0, 0, 0, s * -50));
    bone(q.fore, 1.35, .32, .64); q.fore.add('second', at(box(.95, 1.25, 1.02, { tw: .84, td: .86 }), 0, -.72, 0)).add('paint', at(box(1.06, .3, 1.14), 0, -1.2, 0)); nails(q.fore, .9, -1.24, .56, 3, 'steel'); q.hand.add('frame', at(box(.36, .5, .36), 0, .1, 0)); fist(q.hand, .58);
    bone(q.thigh, 1.85, .38, .7); q.thigh.add('paint', at(side([[-.75, .35], [.6, .4], [.75, -.4], [.5, -1.45], [-.5, -1.45], [-.9, -.4]], 1.05, .14), s * .06, 0, 0));
    bone(q.shin, 1.75, .34, .7); q.shin.add('second', at(box(.95, 1.25, 1.02, { tw: .84, td: .86 }), 0, -.92, 0)).add('paint', at(side([[.2, .4], [.7, .2], [.6, -.45], [.2, -.4]], .66, .08))); paw(q.foot, 1.05, 1.15, 3, .42, 'paint', .1);
  }
}

// ================= DERRICK, 60 m: Argentinosaurus. Five neck sections and six tail sections are stored inside the backpack =================
function derrick(m) {
  const o = { hip: [1.25, -.3], leg: [1.65, 1.6], sh: [2.45, 1.95, 0], arm: [1.75, 1.75], head: [0, 2.7, .15], stance: { splay: 6, arm: 10, elbow: -18 } };
  const J = kit(m, { ...o, alt: { ...quad(o, { T: 88, hl: 2.95, fl: 0, fa: 0, ext: .6, fh: .08, hh: .45 }), head: [[0, 1.3, .1]], hand: [[0, -.95, 0], [0, 0, 0]] }, when: { hand: [.1, .3] } }), { pel, tor, head } = J;
  const lamps = (j, x, y, z, n, k, dx, dy, ry = 0) => { for (let a = 0; a < n; a++) for (let b = 0; b < k; b++) if ((a * 5 + b * 3) % 4) j.add('lamp', at(at(new THREE.BoxGeometry(.09, .1, .04), (a - (n - 1) / 2) * dx, (b - (k - 1) / 2) * dy, 0), x, y, z, 0, ry)); };
  pel.add('frame', box(2.3, .9, 1.5)).add('paint', at(box(2.7, 1.05, .7), 0, -.05, -.85), at(box(1.5, .6, .3), 0, 0, .85), at(box(1.35, .4, 1.6), 0, -.52, 0)).add('second', at(box(2.5, .3, 1.7), 0, .42, 0)); lamps(pel, 0, 0, 1.02, 6, 2, .2, .2);
  tor.add('frame', at(cyl(.85, .95, 1.1, 14), 0, .2, 0)); hollow(tor, 'paint', [[1.2, .5], [1.85, 1.0], [1.95, 1.9], [1.3, 2.5]], [-1.15, -.55, .95, 1.3], .5, 1.2); sleeve(m, tor, 1.5, -1.05, 1.1, 1.35, .85, -.05, 'paint', 'second');
  tor.add('second', at(box(.8, .9, .16), 0, 1.65, 1.34)); for (const s of [1, -1]) lamps(tor, s * 1.1, 1.5, 1.32, 3, 4, .2, .2); tor.add('hot', at(cylZ(.26, .26, .08, 18), 0, 1.65, 1.44));
  mask(m, head, 'pharaoh', .95); lids(m, tor, .48, 2.5, .2, 1.4);
  const spine = (p, i, q) => p.add('second', at(box(.2 * q, .5, .14, { c: .03 }), 0, .85, -.52 * q * 1.05));
  const N = tele(m, tor, 'neck', [[0, 1.2, -1.75], [0, 0, 0]], [[0, 1.75, -.35], [-46, 0, 0]], { n: 6, L: 1.5, w: 1.45, h: 1.3, k: .85, dir: 1, rot: [0, -10, 4, 8, 8, 6], when: [.3, .86], sway: .8 });
  const dh = m.joint('dino', N[5], [[0, 1.46, 0], [96, 0, 0]], [[0, 1.46, 0], [-50, 0, 0]], { when: [.62, .92], i: [1.5, 2, 0, 1.4] }); dh.add('frame', cylX(.24, .5)).add('second', at(side([[-.35, -.2], [.3, -.22], [1.2, -.1], [1.25, .14], [.75, .3], [.45, .6], [-.1, .62], [-.4, .3]], .66, .09)), at(side([[-.2, -.24], [1.05, -.16], [1.05, -.3], [-.1, -.42]], .54, .04))).add('eye', at(box(.7, .1, .16), 0, .26, .3)).add('hot', at(box(.32, .06, .06), 0, .06, 1.22));
  tele(m, pel, 'tail', [[0, .1, -1.75], [178, 0, 0]], [[0, 0, -.3], [4, 0, 0]], { n: 8, L: 1.4, w: 1.45, h: 1.25, k: .76, rot: [0, -8, -4, 2, 4, 5, 5, 4], when: [.36, .94] });
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.4, .6), s * 1.95, 1.55, 0));
    bone(q.arm, 1.75, .42, .8); q.arm.add('paint', at(box(1.12, 1.7, 1.6, { tw: .9, td: .84, c: .12 }), s * .05, -.15, 0)).add('second', at(box(1.18, .2, 1.68), s * .05, -.86, 0)); lamps(q.arm, s * .62, .1, 0, 5, 3, .2, .2, s * 90);
    bone(q.fore, 1.6, .4, .8); q.fore.add('paint', at(box(1.12, 1.55, 1.2, { tw: .86, td: .86 }), 0, -.88, 0)).add('second', at(box(1.2, .18, 1.28), 0, -1.32, 0)); nails(q.fore, .95, -1.54, .6, 1); q.hand.add('frame', at(box(.4, .5, .4), 0, .1, 0)); fist(q.hand, .64);
    bone(q.thigh, 1.65, .42, .85); q.thigh.add('paint', at(side([[-.8, .4], [.75, .4], [.85, -.4], [.65, -1.35], [-.65, -1.35], [-.95, -.4]], 1.2, .14), s * .06, 0, 0));
    bone(q.shin, 1.6, .4, .85); q.shin.add('paint', at(box(1.2, 1.3, 1.26, { tw: .86, td: .86 }), 0, -.85, 0)).add('second', at(box(.7, .4, .3), 0, 0, .5), at(box(1.27, .18, 1.34), 0, -1.3, 0)); q.foot.add('frame', cylX(.3, .8)).add('paint', at(box(1.25, .45, 1.45, { tw: .92, td: .86 }), 0, -.225, .1)); nails(q.foot, 1.05, -.32, .82);
  }
}


// ================= CLINKER, 16 m: T-rex. The skull is the chest, the forearms fold back up and leave only the claws, the tail telescopes from the back =================
function clinker(m) {
  const T = 80, o = { hip: [1.2, -.3], leg: [1.95, 1.9], sh: [2.3, 2.0, 0], arm: [1.35, 1.3], head: [0, 2.72, -.05], stance: { splay: 7, arm: 13, elbow: -24 } }, [t1, t2] = ik(1.95, 1.9, 2.95, .7, 1);
  const J = kit(m, { ...o, alt: { pel: [null, [T, 0, 0]], tor: [[0, .75, 0], [-6, 0, 0]], head: [[0, 1.3, -.05]], thigh: s => [[s * 1.12, -.2, .1], [t1 - T, 0, 0]], shin: [null, [t2 - t1, 0, 0]], foot: [null, [-t2, 0, 0]], arm: s => [[s * 1.95, 1.75, .5], [2, 0, 0]], fore: [[0, -.95, .3], [-174, 0, 0]], hand: s => [[0, -1.12, 0], [62, 0, s * -10]] },
    mid: { fore: { kp: [[.4, [0, -1.35, .2]]], kr: [[.4, [-110, 0, 0]]] } }, when: { arm: [.1, .6], fore: [.16, .66], hand: [.5, .9] } }), { pel, tor, head } = J;
  pel.add('frame', box(2.0, .9, 1.3)).add('second', at(front(sym([[.6, .4], [.36, -.45]]), .3), 0, 0, .78)).add('paint', at(box(2.2, 1.0, .6), 0, -.02, -.78), at(box(1.2, .4, 1.4), 0, -.5, 0)); for (const s of [1, -1]) pel.add('paint', at(side([[-.7, .45], [.65, .45], [.5, -.3], [-.7, -.3]], .3), s * 1.08, 0, 0));
  tor.add('frame', at(cyl(.8, .9, 1.3, 14), 0, .1, 0)); hollow(tor, 'paint', [[1.1, .45], [1.65, 1.0], [1.75, 1.95], [1.1, 2.5]], [-1.1, -.55, .65, .92], .5, 1.2); sleeve(m, tor, 1.3, -.95, .75, 1.35, .82, -.08, 'paint', null);
  for (let i = 0; i < 5; i++) tor.add('second', at(front([[-.42 + i * .03, 0], [.42 - i * .03, 0], [0, .2]], .34, .03), 0, .55 + i * .4, -1.18)); for (const s of [1, -1]) louvres(tor, s * 1.35, 1.35, .94, .36, .6, 4);
  mask(m, head, 'king', 1); lids(m, tor, .5, 2.54, .0, 1.15);
  // neck sections wait inside the back; the skull is carried round on two arms
  const N = tele(m, tor, 'neck', [[0, 1.2, -.72], [0, 0, 0]], [[0, 1.75, -.42], [-34, 0, 0]], { n: 2, L: 1.25, w: 1.45, h: .85, k: .86, dir: 1, rot: [0, 6], when: [.44, .78], sway: 0 });
  const S = m.joint('rex', tor, [[0, 2.55, 1.6], [86, 0, 0]], [[0, 3.05, -1.32], [-66, 0, 0]], { when: [.28, .76], kp: [[.45, [0, 3.0, 2.0]], [.59, [0, 3.7, .6]]], kr: [[.45, [40, 0, 0]], [.59, [-30, 0, 0]]], i: [0, 2, 0, .3] }); for (const s of [1, -1]) m.strut('rexarm' + s, tor, [s * .72, 2.05, .3], S, [s * .5, -.1, .1], .17);
  S.add('frame', at(box(1.1, 1.0, .6), 0, 0, .05)).add('paint', side([[-.3, -.42], [.9, -.4], [1.0, .1], [.85, .72], [.2, .85], [-.35, .55]], 1.5, .16), side([[.7, -.38], [2.0, -.3], [2.15, .0], [1.95, .34], [.95, .58]], 1.0, .12)).add('second', at(box(.36, .14, 1.1), 0, .52, 1.35, 11)); for (const s of [1, -1]) { S.add('second', at(side([[.35, .5], [1.05, .42], [1.0, .62], [.3, .82]], .3, .05), s * .66, .06, 0)).add('eye', at(box(.06, .16, .34), s * .77, .3, .68)).add('dark', at(box(.2, .08, .16), s * .26, .3, 1.92)); for (let i = 0; i < 6; i++) S.add('steel', at(cyl(.09, .01, .34, 5), s * .42, -.48, .95 + i * .2, 180)); }
  const jaw = m.joint('jaw', S, [[0, -.42, .1], [0, 0, 0]], [[0, -.42, .1], [20, 0, 0]], { when: [.8, 1], i: [2.5, 0, 0, .8] }); jaw.add('frame', at(cylX(.2, 1.1))).add('second', at(side([[-.1, .02], [.8, -.06], [1.9, -.02], [1.9, -.24], [.7, -.42], [-.15, -.3]], .84, .07))); for (const s of [1, -1]) for (let i = 0; i < 5; i++) jaw.add('steel', at(cyl(.07, .01, .24, 5), s * .3, .08, .95 + i * .21)); jaw.add('hot', at(box(.5, .06, 1.0), 0, .02, .9));
  tele(m, pel, 'tail', [[0, .2, -1.72], [178, 0, 0]], [[0, .05, -.25], [10, 0, 0]], { n: 7, L: 1.2, w: 1.55, h: 1.25, k: .77, rot: [0, 4, 0, -3, -3, -3, -3], when: [.34, .9], mats: ['paint', 'second'] });
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.36, .5), s * 1.85, 1.6, 0));
    bone(q.arm, 1.35, .34, .66); q.arm.add('paint', at(front([[s * -.4, -.95], [s * .36, -1.05], [s * .62, -.1], [s * .36, .62], [s * -.4, .55]], 1.35, .16), s * .06, 0, 0)).add('second', at(front([[s * .3, -.6], [s * .5, -.1], [s * .36, .3], [s * .2, .3], [s * .2, -.6]], .8, .05), s * .2, 0, 0));
    bone(q.fore, 1.3, .27, .5); q.fore.add('paint', at(box(.72, .95, .72, { tw: .84, td: .84 }), 0, -.68, 0)); q.hand.add('frame', at(box(.4, .4, .4), 0, -.12, 0)); for (const x of [-.17, 0, .17]) q.hand.add('second', at(box(.13, .34, .2), x, -.42, .04)).add('steel', at(side([[-.09, 0], [.1, 0], [.2, -.42]], .09, .015), x, -.56, .02));
    bone(q.thigh, 1.95, .42, .8); q.thigh.add('paint', at(side([[-.95, .3], [-.3, .72], [.6, .5], [.95, -.35], [.55, -1.6], [-.4, -1.6], [-1.0, -.5]], 1.15, .16), s * .08, 0, 0)).add('second', at(side([[-.35, .1], [.4, .1], [.25, -1.0], [-.2, -1.0]], .12), s * .7, 0, 0));
    bone(q.shin, 1.9, .34, .7); plate(q.shin, 'paint', .86, 1.15, .66, .15, -1.6); q.shin.add('second', at(side([[.25, .4], [.75, .2], [.62, -.5], [.25, -.4]], .66, .08))); paw(q.foot, 1.2, 1.5, 3, .48, 'second', .4);
  }
}

// ================= RASP, 7 m: pteranodon. The arms are the wings: one long finger folded along each forearm carries the skin =================
function rasp(m) {
  m.lift = t => 3.4 * m.k * Math.pow(Math.max(0, (t - .4) / .6), 1.2);
  const o = { hip: [.46, -.2], leg: [2.1, 2.05], sh: [1.02, 2.0, 0], arm: [1.55, 1.7], head: [0, 2.45, .08], stance: { splay: 4, arm: 12, elbow: -22 } };
  const J = kit(m, { ...o, alt: { pel: [null, [86, 0, 0]], tor: [[0, .3, 0], null], head: [[0, 1.25, .05]], thigh: s => [[s * .3, -.2, 0], [6, 0, s * 8]], shin: [[0, -1.25, 0], [4, 0, 0]], foot: [null, [76, 0, 0]], arm: s => [[s * .8, 1.95, -.15], [0, s * 0, s * 96]], fore: s => [null, [0, 0, s * -16]], hand: s => [[s * .16, -1.5, .1], [0, 0, 0]] }, when: { pel: [.3, .8], tor: [.3, .8], thigh: [.06, .78], shin: [.06, .74], arm: [.36, .84], fore: [.3, .84] } }), { pel, tor, head } = J;
  pel.add('frame', box(.8, .55, .62)).add('second', at(front(sym([[.3, .28], [.12, -.45]]), .18), 0, 0, .38)).add('paint', at(box(.9, .5, .22), 0, 0, -.32));
  tor.add('frame', at(cyl(.27, .33, 1.3, 10), 0, 0, 0)); hollow(tor, 'paint', [[.36, .55], [.7, 1.2], [.76, 1.95], [.5, 2.3]], [-.55, -.42, .42, .58], .36, 1.15); tor.add('second', at(front(sym([[.16, 0], [.42, .5], [.28, .95]]), .18, .04), 0, 1.0, .62)).add('hot', at(front(sym([[.03, 0], [.15, .28], [.08, .56]]), .06, .01), 0, 1.2, .73)); sleeve(m, tor, .5, -.42, .4, 1.0, .78, .1, 'paint', null);
  mask(m, head, 'plague', .78); lids(m, tor, .36, 2.32, 0, .88, [.22, .38]);
  const X = g => g.scale(1.5, 1.5, 1.5), b = m.joint('beak', tor, [[0, 1.95, -.92], [-94, 0, 0]], [[0, 2.62, -.3], [-80, 0, 0]], { when: [.4, .72], kp: [[.55, [0, 2.9, -.95]]] }); m.strut('beakarm', tor, [0, 1.8, -.4], b, [0, 0, 0], .13);
  b.add('frame', X(at(box(.3, .3, .5), 0, 0, 0))).add('paint', X(side([[-.25, -.2], [.55, -.22], [.7, .1], [.3, .3], [-.3, .3]], .5, .06)), X(at(side([[.35, .26], [-.2, .28], [-1.7, .8], [-1.45, .5], [-.4, .0]], .12, .02)))).add('second', X(at(side([[.5, -.02], [2.2, -.06], [.6, .16]], .22, .03))), X(at(side([[.45, -.2], [2.0, -.12], [.5, -.06]], .18, .02)))); for (const s of [1, -1]) b.add('eye', X(at(box(.04, .09, .14), s * .25, .1, .35)));
  for (const s of [1, -1]) {
    const q = J[S2(s)], skin = (name, par, y, pts, seam) => { const j = m.joint(name + s, par, [[s * -.02, y, -.06], [0, s * -88, 0]], [[s * -.02, y, -.06], [0, 0, 0]], { when: [.5, .86] }); j.add('paint', front(pts.map(([x, v]) => [s * x, v]), .07, .015)); if (seam) j.add('second', at(front(seam.map(([x, v]) => [s * x, v]), .1, .015))); return j; };
    tor.add('frame', at(cylX(.15, .5), s * .72, 1.72, 0));
    bone(q.arm, 1.55, .17, .3); plate(q.arm, 'second', .32, .5, .32, .28, -1.3); bone(q.fore, 1.7, .14, .26); plate(q.fore, 'second', .28, .42, .28, -.05, -1.45);
    skin('skinA', q.arm, 0, [[.0, .1], [.0, -1.55], [-1.5, -1.6], [-2.0, -.9], [-2.6, .1]], [[-.4, 0], [-.48, 0], [-1.2, -1.55], [-1.1, -1.55]]); skin('skinB', q.fore, 0, [[0, .05], [0, -1.7], [-1.25, -1.7], [-1.5, 0]], [[-.4, 0], [-.48, 0], [-.52, -1.65], [-.44, -1.65]]);
    q.hand.add('frame', at(box(.24, .3, .26), 0, -.1, 0)); for (const x of [-.09, .02, .13]) q.hand.add('steel', at(side([[-.05, 0], [.06, 0], [.14, -.4]], .05, .01), x, -.22, .04));
    const fi = m.joint('finger' + s, q.fore, [[0, -1.6, -.2], [180, 0, 0]], [[0, -1.6, -.05], [0, 0, s * -10]], { when: [.5, .92], kr: [[.7, [90, 0, 0]]] }); fi.add('frame', cylX(.13, .24)).add('second', at(side([[-.12, .1], [.12, .1], [.06, -3.3], [-.06, -3.3]], .16, .02)));
    skin('skinC', fi, 0, [[0, 0], [0, -3.25], [-.6, -1.9], [-1.25, 0]], [[-.32, 0], [-.4, 0], [-.06, -3.0], [-.03, -3.0]]);
    bone(q.thigh, 2.1, .17, .3); plate(q.thigh, 'paint', .34, .58, .3, .05, -1.7); bone(q.shin, 2.05, .14, .28); plate(q.shin, 'second', .3, .4, .24, .1, -1.75); q.shin.add('paint', at(side([[.12, .4], [.36, .15], [.26, -.45], [.12, -.3]], .24, .03))); paw(q.foot, .42, .85, 3, .32, 'paint', .34);
  }
}

// ================= TONGS, 8 m: scorpion. Both legs lock together and arch over the back as the sting =================
const bug = (s, A, B, up, fan, depth) => { const dn = Math.asin(Math.min(.99, (depth + A * Math.sin(up * D)) / B)) / D; return [[0, s * up, s * (90 + fan)], [-(up + dn), 0, 0]]; }; // insect leg: out and up, then down to the ground
function tongs(m) {
  const o = { hip: [.82, -.25], leg: [1.9, 1.85], sh: [1.75, 1.95, 0], arm: [1.35, 1.2], head: [0, 2.45, .1], stance: { splay: 6, arm: 14, elbow: -34 } };
  const J = kit(m, { ...o, alt: { pel: [null, [90, 0, 0]], tor: [[0, .5, 0], null], head: [[0, 1.25, .05]], thigh: s => [[s * .385, -.35, -.1], [38, 0, 0]], shin: [null, [74, 0, 0]], foot: [null, [96, 0, 0]], arm: s => [[s * 1.55, 1.95, .1], [-176, 0, s * 52]], fore: s => [null, [0, 0, s * -58]], hand: s => [null, [0, 0, s * -4]] }, when: { thigh: [.06, .84], shin: [.06, .9], foot: [.4, .96], arm: [.1, .72], fore: [.2, .8] }, mid: { thigh: s => ({ kp: [[.42, [s * .82, -.25, 0]]], kr: [[.2, [-34, 0, s * 5]], [.46, [-40, 0, 0]]] }), shin: { kr: [[.2, [62, 0, 0]], [.46, [80, 0, 0]]] }, foot: { kr: [[.46, [-10, 0, 0]]] } } }), { pel, tor, head } = J;
  pel.add('frame', box(1.4, .75, 1.0)).add('second', at(front(sym([[.45, .3], [.3, -.4]]), .24), 0, .05, .6)).add('paint', at(box(1.6, .5, .26), 0, .1, -.62), at(box(1.2, .3, .24), 0, -.25, -.6));
  tor.add('frame', at(cyl(.6, .68, 1.2, 12), 0, .1, 0)); hollow(tor, 'paint', [[.8, .5], [1.2, .95], [1.3, 1.85], [.85, 2.25]], [-.72, -.5, .55, .74], .44, 1.12); for (let i = 0; i < 4; i++) tor.add(i % 2 ? 'second' : 'paint', at(box(2.0 - Math.abs(i - 1.5) * .3, .36, .24, { tw: .85 }), 0, .7 + i * .42, -.8, -14));
  tor.add('second', at(front(sym([[.35, 0], [.66, .5], [.5, .9]]), .2, .04), 0, .9, .78)); for (const s of [1, -1]) louvres(tor, s * .95, 1.35, .75, .34, .6, 4);
  sleeve(m, tor, .98, -.64, .55, 1.15, .75, .02, 'paint', 'second'); mask(m, head, 'gasmask', .85); lids(m, tor, .44, 2.28, .03, 1.02); for (const s of [1, -1]) { m.named['hatch' + s].add('eye', at(box(.05, .09, .16), s * .13, .26, -.3), at(box(.05, .09, .1), s * .13, .12, -.36)); m.joint('fang' + s, tor, [[s * .3, 1.95, .8], [0, 0, 0]], [[s * .3, 2.3, .55], [-160, 0, s * 8]], { when: [.6, .85] }).add('steel', at(side([[-.12, .1], [.12, .1], [.06, -.55]], .14, .02))); }
  for (const s of [1, -1]) for (let i = 0; i < 4; i++) {
    const A = 1.05, B = 1.9, [a, b] = bug(s, A, B, 32, [-56, -20, 16, 52][i], 1.25), l = m.joint('leg' + (s > 0 ? 'a' : 'b') + i, tor, [[s * (1.02 - (3 - i) * .1), 1.85 - (3 - i) * .4, -.62], [58, 0, s * (16 + i * 10)]], [[s * 1.2, 1.35 - (3 - i) * .42, .05], a], { when: [.46 + i * .04, .8 + i * .04] });
    l.add('frame', cylX(.14, .26)).add('second', at(box(.26, A * .95, .3, { tw: 1.2, td: 1.2 }), 0, -A / 2, 0)); const k = m.joint('leg2' + (s > 0 ? 'a' : 'b') + i, l, [[0, -A, 0], [-152, 0, 0]], [[0, -A, 0], b], { when: [.5 + i * .04, .84 + i * .04] }); k.add('frame', cylX(.13, .24)).add('paint', at(side([[-.14, .05], [.16, .05], [.12, -.9], [.02, -B], [-.1, -.9]], .2, .03)));
  }
  for (const s of [1, -1]) {
    const q = J[s > 0 ? 'L' : 'R']; tor.add('frame', at(cylX(.3, .5), s * 1.4, 1.95 - .35, 0));
    bone(q.arm, 1.35, .28, .54); q.arm.add('paint', at(front([[s * -.3, -.45], [s * .4, -.55], [s * .56, .2], [s * .25, .5], [s * -.3, .45]], .96, .1), s * .05, 0, 0)); q.arm.add('steel', at(cyl(.1, .01, .4, 6), s * .55, .3, 0, 0, 0, s * -48)).add('second', at(box(.62, .55, .72, { tw: 1.1, td: 1.1 }), 0, -.8, 0));
    bone(q.fore, 1.2, .24, .46); q.fore.add('second', at(box(.62, .8, .64, { tw: .8, td: .8 }), 0, -.62, 0));
    q.hand.add('frame', cylZ(.24, .24, .5, 12)).add('paint', at(front([[s * -.36, .1], [s * .4, .1], [s * .66, -.5], [s * .62, -1.1], [s * .28, -1.9], [s * .24, -1.1], [s * .02, -.75], [s * -.36, -.6]], .5, .08))).add('steel', at(front([[s * .24, -.9], [s * .08, -.95], [s * .22, -1.7]], .2, .02))); m.joint('pinch' + S2(s), q.hand, [[s * -.26, -.5, 0], [0, 0, s * -4]], [[s * -.26, -.5, 0], [0, 0, s * -22]], { when: [.8, 1], i: [0, 0, s * 5, s] }).add('frame', cylZ(.16, .16, .52, 10)).add('second', at(front([[s * -.16, .1], [s * .14, .05], [s * .14, -.6], [s * .3, -1.25], [s * -.06, -.9], [s * -.22, -.4]], .38, .05)));
    bone(q.thigh, 1.9, .3, .56); q.thigh.add('paint', at(box(.74, .72, 1.0, { tw: .9 }), 0, -.42, 0), at(box(.7, .62, .9, { tw: 1.1, td: 1.1 }), 0, -1.18, 0));
    bone(q.shin, 1.85, .27, .54); q.shin.add('second', at(box(.7, .66, .86, { tw: 1.0 }), 0, -.5, 0)).add('paint', at(box(.68, .66, .8, { tw: 1.1, td: 1.1 }), 0, -1.24, 0)); paw(q.foot, .72, .95, 2, .4, 'paint', .24);
    const st = m.joint('sting' + s, q.foot, [[0, .5, .05], [180, 0, 0]], [[s * -.05, -.12, .72], [-34, 0, 0]], { when: [.74, 1], kp: [[.86, [0, -.75, .5]]] }); st.add('paint', at(box(.68, .7, .8, { c: .14 }), 0, .02, 0)).add('hot', at(side([[-.24, -.2], [.26, -.2], [.34, -.7], [.1, -1.15], [-.34, -1.5], [-.06, -1.0], [-.1, -.6]], .3, .03)));
  }
}
function S2(s) { return s > 0 ? 'L' : 'R'; }

// ================= VISE, 5 m: stag beetle. The cape is its wing case, the antlers are its jaws =================
function vise(m) {
  const o = { hip: [.72, -.25], leg: [1.75, 1.75], sh: [1.62, 1.9, 0], arm: [1.35, 1.4], head: [0, 2.4, .12], stance: { splay: 7, arm: 12, elbow: -30 } }, dep = .86;
  const up = [28, 24], tl = s => bug(s, 1.75, 1.75 + .3, up[0], -38, dep), al = s => bug(s, 1.35, 1.4 + .35, up[1], 34, dep + .42);
  const J = kit(m, { ...o, alt: { pel: [null, [90, 0, 0]], tor: [[0, .55, 0], null], head: [[0, 1.2, .1]], thigh: s => [[s * .72, -.1, .1], tl(s)[0]], shin: s => [null, tl(s)[1]], foot: [null, [18, 0, 0]], arm: s => [[s * 1.35, 1.8, .1], al(s)[0]], fore: s => [null, al(s)[1]], hand: null }, when: { arm: [.1, .76], fore: [.16, .8] } }), { pel, tor, head } = J;
  pel.add('frame', box(1.3, .7, .95)).add('second', at(front(sym([[.42, .3], [.24, -.45]]), .24), 0, 0, .58)).add('paint', at(box(1.0, .3, .9, { c: .1 }), 0, -.36, -.05), at(box(1.35, .6, .22), 0, 0, -.5));
  tor.add('frame', at(cyl(.56, .62, 1.2, 12), 0, .1, 0)); hollow(tor, 'paint', [[.72, .5], [1.12, 1.0], [1.18, 1.8], [.8, 2.2]], [-.6, -.44, .56, .74], .42, 1.08); for (let i = 0; i < 3; i++) tor.add('second', at(front(sym([[.72 - i * .1, 0], [.8 - i * .1, .3]]), .18, .04), 0, .7 + i * .4, .76)); tor.add('hot', at(cylZ(.16, .16, .06, 16), 0, 1.92, .78));
  sleeve(m, tor, .88, -.52, .56, 1.2, .7, -.05, 'paint', 'second'); mask(m, head, 'samurai', .85); lids(m, tor, .42, 2.23, .06, .98);
  const h = m.joint('bug', tor, [[0, 2.15, -.78], [0, 0, 0]], [[0, 2.3, .05], [0, 0, 0]], { when: [.34, .66], kp: [[.5, [0, 2.75, -.7]]] }); h.add('frame', at(box(.7, .5, .4), 0, -.02, 0)).add('paint', at(front(sym([[.62, -.12], [.86, .2], [.62, .62]]), .72, .1))).add('second', at(front(sym([[.3, 0], [.44, .22], [.26, .52]]), .1, .02), 0, 0, -.4)); for (const s of [1, -1]) h.add('eye', at(box(.16, .2, .3), s * .8, .34, -.05));
  m.strut('bugarm', tor, [0, 1.7, -.6], h, [0, -.1, .1], .2); for (const s of [1, -1]) { const j = m.joint('jaw' + s, h, [[s * .5, .5, 0], [0, 0, s * -14]], [[s * .5, .5, 0], [0, 0, s * 4]], { when: [.7, 1], i: [0, 0, s * 4] }); j.add('frame', cylZ(.2, .2, .5, 12)).add('second', front([[s * -.16, 0], [s * .2, 0], [s * .56, .7], [s * .56, 1.4], [s * .16, 2.05], [s * -.12, 2.1], [s * .16, 1.4], [s * .2, .95], [s * -.1, .85], [s * .1, .6]], .3, .05)); }
  for (const s of [1, -1]) {
    const w = m.joint('case' + s, tor, [[s * .1, 1.95, -.82], [-4, 0, s * 13]], [[s * .02, 1.95, -.66], [0, 0, 0]], { when: [.2, .92], kr: [[.5, [16, 0, s * 42]], [.7, [16, 0, s * 42]]] }), P = [[s * .02, .2], [s * .75, .16], [s * 1.18, -.3], [s * 1.26, -1.4], [s * .9, -2.7], [s * .3, -3.35], [s * .02, -3.4]];
    w.add('paint', at(front(P, .3, .08), 0, 0, -.1), at(front(P.map(([x, y]) => [s * .1 + x * .74, -.4 + y * .74]), .26, .1), 0, 0, -.34)).add('second', at(front([[s * .3, -.5], [s * .48, -.5], [s * .42, -2.3], [s * .3, -2.3]], .1, .02), 0, 0, -.5));
    const g = m.joint('fly' + s, tor, [[s * .2, 1.85, -.7], [0, 0, 0]], null, { when: [.3, .86], kr: [[.55, [8, 0, s * 78]], [.68, [8, 0, s * 78]]] }); g.add('second', at(front([[0, 0], [s * .3, -.1], [s * .62, -1.6], [s * .3, -2.6], [0, -2.4]], .04, .005)));
    const [a, b] = bug(s, .9, 1.7, -8, -4, dep + .6), l = m.joint('leg' + s, tor, [[s * .95, .85, -.35], [20, 0, s * 6]], [[s * .95, .75, .42], a], { when: [.5, .86] }); l.add('frame', cylX(.12, .24)).add('second', at(box(.22, .85, .26), 0, -.45, 0)); m.joint('leg2' + s, l, [[0, -.9, 0], [-166, 0, 0]], [[0, -.9, 0], b], { when: [.54, .9] }).add('frame', cylX(.12, .22)).add('paint', at(side([[-.12, .05], [.14, .05], [.1, -.8], [.02, -1.7], [-.1, -.8]], .18, .03)));
    const q = J[S2(s)]; tor.add('frame', at(cylX(.26, .5), s * 1.25, 1.6, 0));
    bone(q.arm, 1.35, .25, .48); q.arm.add('paint', at(front([[s * -.3, -.45], [s * .36, -.5], [s * .54, .15], [s * .26, .5], [s * -.3, .42]], .92, .12), s * .05, 0, 0));
    bone(q.fore, 1.4, .22, .42); plate(q.fore, 'paint', .54, .68, .44, -.1, -1.15); for (let i = 0; i < 3; i++) q.fore.add('second', at(cyl(.08, .01, .3, 6), s * .3, -.3 - i * .32, 0, 0, 0, s * -100)); q.hand.add('frame', at(box(.3, .26, .3), 0, -.1, 0)); for (const x of [-.13, .13]) q.hand.add('steel', at(side([[-.1, 0], [.1, 0], [.1, -.5]], .1, .015), x, -.2, 0));
    bone(q.thigh, 1.75, .27, .52); plate(q.thigh, 'paint', .64, .9, .54, .05, -1.3, s * .03);
    bone(q.shin, 1.75, .24, .48); plate(q.shin, 'paint', .56, .7, .46, -.1, -1.5); q.shin.add('second', at(side([[.2, .3], [.5, .1], [.4, -.4], [.2, -.3]], .44, .04))); for (let i = 0; i < 2; i++) q.shin.add('second', at(cyl(.08, .01, .3, 6), s * .3, -.6 - i * .4, 0, 0, 0, s * -100)); paw(q.foot, .62, .9, 2, .38, 'paint', .26);
  }
}


// ================= COIL, 14 m: cobra. Legs trail out as the tail, raised forearms spread as the hood =================
function coil(m) {
  const o = { hip: [.8, -.25], leg: [1.95, 1.95], sh: [1.65, 1.95, 0], arm: [1.35, 1.35], head: [0, 2.5, .12], stance: { splay: 5, arm: 11, elbow: -24 } };
  const J = kit(m, { ...o, alt: { pel: null, tor: [[0, .45, -.05], [-10, 0, 0]], head: [[0, 1.25, .05]], thigh: s => [[s * .48, -.25, -.95], [-90, 0, 0]], shin: [[0, -1.95, -.36], [180, 0, 0]], foot: [[0, -1.0, 0], [84, 0, 0]], arm: s => [[s * .72, 1.95, -.1], [-186, 0, s * -4]], fore: s => [null, [4, 0, s * 4]], hand: [[0, -.72, 0], [180, 0, 0]] },
    when: { thigh: [.05, .72], shin: [.05, .84], foot: [.05, .8], arm: [.3, .84], fore: [.3, .8] } }), { pel, tor, head } = J;
  pel.add('frame', box(1.4, .7, 1.0)).add('paint', at(front(sym([[.72, .32], [.5, -.42]]), .24), 0, .02, .6)).add('second', at(box(.7, .16, .1), 0, .16, .76), at(box(.56, .16, .1), 0, -.08, .76)); for (const s of [1, -1]) pel.add('paint', at(side([[-.55, .35], [.5, .35], [.3, -.45], [-.5, -.3]], .2), s * .82, 0, 0));
  tor.add('frame', at(cyl(.62, .66, 1.3, 14), 0, .1, 0)); hollow(tor, 'paint', [[.72, .5], [1.15, 1.05], [1.25, 1.85], [.85, 2.25]], [-.72, -.5, .56, .76], .46, 1.12); for (let i = 0; i < 5; i++) tor.add('second', at(box(.9 + Math.min(i, 3) * .13, .24, .16, { c: .04 }), 0, .68 + i * .31, .82)); tor.add('hot', at(front(sym([[.02, -.3], [.2, 0], [.02, .3]]), .08, .01), 0, 1.65, .92));
  sleeve(m, tor, .84, -.62, .56, 1.1, .8, .02, 'paint', 'second'); mask(m, head, 'naga', .88);
  // the tail: eighteen sections nested in one pack on the hips, paid out in a ring around the kneeling legs
  const N = 27, step = 1.32 * .87, R = [], rot = []; { // walk an oval that sinks from the waist to the ground and widens on the second lap
    let a = Math.PI * .98, prev = null, start = null; const at2 = a => { const u = (a - Math.PI * .98) / (Math.PI * 2), e = ease((u - .45) / .65), o = 1 + .3 * e, q = Math.pow(.96, u * 11); return new THREE.Vector3(Math.sin(a) * 1.55 * o, .36 + (-1.4 + .52 * q) * e, Math.cos(a) * 2.0 * o - .1); };
    let p = at2(a); start = p.clone(); for (let i = 0; i < N; i++) { let b = a; while (at2(b).distanceTo(p) < step) b += .01; const n = at2(b), y = p.clone().sub(n).normalize(), z = new THREE.Vector3(0, 1, 0).addScaledVector(y, -y.y).normalize(), x = new THREE.Vector3().crossVectors(y, z), M = new THREE.Matrix4().makeBasis(x, y, z), l = prev ? prev.clone().invert().multiply(M) : M, e = new THREE.Euler().setFromRotationMatrix(l); rot.push([e.x / D, e.y / D, e.z / D]); prev = M; a = b; p = n; } R.push(start.x, start.y, start.z); }
  tele(m, pel, 'tail', [[0, .72, -1.02], [0, 0, 0]], [R, rot[0]], { n: N, L: 1.32, w: 1.16, h: 1.04, k: .96, c: .16, rot, when: [.3, .97], sway: 0, dress: (j, i, q) => { if (i % 2) j.add('second', at(box(1.14 * q, .3, 1.0 * q, { c: .14 }), 0, -.95, 0)); } });
  const n = m.joint('neck', tor, [[0, .75, -1.0], [0, 0, 0]], [[0, 2.1, .1], [0, 0, 0]], { when: [.4, .74], kp: [[.55, [0, 2.15, -1.0]]] }); n.add('frame', at(cyl(.34, .3, 1.5, 12), 0, .75, 0)); for (let i = 0; i < 4; i++) n.add(i % 2 ? 'second' : 'paint', at(box(1.0, .32, .8), 0, .2 + i * .37, 0));
  const n2 = m.joint('neck2', n, [[0, .05, 0]], [[0, 1.45, 0], [6, 0, 0]], { when: [.56, .84], i: [1.5, 0, 0, .4] }); n2.add('frame', at(cyl(.24, .24, 1.5, 12), 0, .75, 0)); for (let i = 0; i < 4; i++) n2.add(i % 2 ? 'paint' : 'second', at(box(.86, .32, .68), 0, .2 + i * .36, 0));
  const c = m.joint('cobra', n2, [[0, 1.5, -.62], [150, 0, 0]], [[0, 1.6, .02], [6, 0, 0]], { when: [.5, .92], i: [2, 3, 0, 1] });
  c.add('frame', cylX(.24, .6)).add('paint', side([[-.45, -.08], [.4, -.1], [1.35, -.05], [1.4, .2], [.9, .5], [.2, .66], [-.4, .5]], .86, .12)).add('second', at(side([[-.2, -.16], [1.25, -.12], [1.25, -.3], [.1, -.44], [-.25, -.35]], .72, .05)), at(box(.3, .1, .9), 0, .6, .15, 14)).add('hot', at(box(.05, .03, .6, { c: .005 }), .05, -.1, 1.55, 0, 7), at(box(.05, .03, .6, { c: .005 }), -.05, -.1, 1.55, 0, -7)); for (const s of [1, -1]) c.add('eye', at(box(.06, .13, .3), s * .43, .3, .75, 14)).add('steel', at(cyl(.05, .005, .36, 6), s * .24, -.26, 1.18, 180));
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.22, .5), s * 1.18, 1.62, 0));
    bone(q.arm, 1.35, .28, .54); q.arm.add('paint', at(front([[s * -.34, -.45], [s * .4, -.55], [s * .58, .2], [s * .24, .55], [s * -.34, .48]], 1.05, .12), s * .05, 0, 0)).add('second', at(box(.5, .5, .56), 0, -.85, 0));
    bone(q.fore, 1.35, .24, .46); plate(q.fore, 'paint', .56, .66, .5, -.05, -1.15);
    // hood: flat along the forearm as a shield, fans outward when raised
    const h = m.joint('hood' + s, q.fore, [[s * .3, -.55, -.1], [0, s * 96, 0]], [[s * .26, -.55, -.06], [0, s * 10, 0]], { when: [.7, .96], i: [0, s * 3, 0, .4] }); h.add('paint', at(front([[s * -.55, 1.2], [0, 1.55], [s * .6, 1.3], [s * 1.2, .4], [s * 1.25, -.45], [s * .8, -1.15], [0, -1.35], [s * -.55, -1.0]], .16, .03))).add('second', at(front([[s * -.3, .85], [s * .1, 1.1], [s * .5, .92], [s * .88, .28], [s * .88, -.4], [s * .5, -.82], [s * .1, -.95], [s * -.3, -.7]], .24, .03))).add('hot', at(cylZ(.22, .22, .3, 14), s * .34, .1, 0));
    q.hand.add('frame', at(box(.36, .3, .4), 0, -.14, 0)); for (const x of [-.14, 0, .14]) q.hand.add('steel', at(side([[-.06, 0], [.08, 0], [.16, -.42]], .08, .01), x, -.26, .06));
    bone(q.thigh, 1.95, .3, .56); for (let i = 0; i < 3; i++) q.thigh.add(i % 2 ? 'second' : 'paint', at(box(.8 - i * .02, .46, .96 - i * .05, { tw: 1.06, td: 1.08 }), 0, -.4 - i * .5, 0));
    bone(q.shin, 1.95, .26, .52); for (let i = 0; i < 4; i++) q.shin.add(i % 2 ? 'paint' : 'second', at(box(.74 - i * .06, .4, .82 - i * .08, { tw: 1.06, td: 1.08 }), 0, -.3 - i * .43, 0));
    q.foot.add('frame', cylX(.22, .46)).add('paint', at(side([[-.4, -.38], [1.0, -.38], [1.1, -.24], [.2, .24], [-.35, .12]], .56, .06))).add('second', at(side([[.4, -.1], [1.5, -.34], [.5, .06]], .3, .03)));
  }
}

// ================= QUENCH, 9 m: shark. The two shoulder shells close into its head, the feet become the tail fin =================
function quench(m) {
  m.lift = t => 1.1 * m.k * ease((t - .55) / .45);
  const o = { hip: [.78, -.25], leg: [2.0, 1.9], sh: [1.6, 1.95, 0], arm: [1.35, 1.3], head: [0, 2.5, .1], stance: { splay: 5, arm: 11, elbow: -26 } };
  const J = kit(m, { ...o, alt: { pel: [null, [88, 0, 0]], tor: [[0, .45, 0], [2, 0, 0]], head: [[0, 1.25, .05]], thigh: s => [[s * .4, -.25, 0], [0, 0, 0]], shin: s => [[s * -.03, -1.5, 0], [-2, 0, 0]], foot: s => [[s * -.34, -1.75, 0], s > 0 ? [0, 180, 0] : [0, 0, 0]], arm: s => [[s * 1.3, 1.55, .05], [0, 0, s * -6]], fore: s => [null, [0, 0, s * -6]], hand: [[0, -.9, 0]] }, when: { foot: [.06, .92], arm: [.12, .76] }, mid: { foot: s => ({ kr: [[.2, [-28, 0, 0]], [.6, [10, 0, 0]]], kp: [[.6, [0, -1.9, 0]]] }) } }), { pel, tor, head } = J;
  pel.add('frame', box(1.3, .7, 1.0)).add('second', at(front(sym([[.45, .3], [.26, -.45]]), .24), 0, 0, .6)).add('paint', at(box(1.45, .62, .3), 0, .02, -.6)); for (const s of [1, -1]) pel.add('paint', at(side([[-.6, .35], [.5, .35], [.3, -.55], [-.5, -.4]], .2), s * .8, 0, 0));
  tor.add('frame', at(cyl(.6, .66, 1.3, 14), 0, .1, 0)); hollow(tor, 'paint', [[.8, .5], [1.1, 1.0], [1.15, 1.85], [.85, 2.25]], [-.78, -.5, .5, .56], .46, 1.12); tor.add('second', at(front(sym([[.7, .55], [.95, 1.05], [.95, 1.75], [.7, 2.1]]), .3, .06), 0, 0, .68)); for (const s of [1, -1]) for (let i = 0; i < 3; i++) tor.add('hot', at(box(.05, .5, .05), s * (.35 + i * .17), 1.35, .84, 0, 0, s * 14)); tor.add('dark', at(cylZ(.2, .2, .08, 18), 0, 1.4, .85));
  sleeve(m, tor, .9, -.7, .5, 1.15, .8, .06, 'paint', null); mask(m, head, 'diver', .85); lids(m, tor, .46, 2.28, 0, 1.0);
  // lower jaw: hangs down the chest as a plate with the teeth facing out, swings up under the snout
  const jw = m.joint('jaw', tor, [[0, 2.12, 1.02], [180, 0, 0]], [[0, 2.1, .66], [17, 0, 0]], { when: [.42, .84], i: [2.5, 0, 0, .7] }); jw.add('frame', at(cylX(.17, 1.3), 0, 0, 0)).add('second', at(front(sym([[.86, -.05], [.84, .7], [.68, 1.4], [.3, 2.0]]), .28, .08), 0, 0, .08)).add('dark', at(front(sym([[.52, .05], [.5, .8], [.3, 1.5]]), .08, .02), 0, 0, -.07)).add('hot', at(front(sym([[.26, .15], [.28, .8], [.12, 1.15]]), .1, .02), 0, 0, -.1)); for (const s of [1, -1]) for (let i = 0; i < 6; i++) jw.add('steel', at(cyl(.075, .005, .3, 5), s * (.74 - Math.max(0, i - 1) * .11), .62 + i * .24, -.16, -90));
  const d = m.joint('dorsal', tor, [[0, 1.5, -.8], [-172, 0, 0]], [[0, 1.35, -.76], [-84, 0, 0]], { when: [.5, .78] }); d.add('frame', cylX(.16, .3)).add('paint', side([[-.9, -.02], [.7, -.02], [-.35, 1.6], [-.75, 1.72]].map(([z, y]) => [z * -1, y]).reverse(), .2, .03));
  for (const s of [1, -1]) {
    const H = [[0, -.1], [.98, -.1], [1.02, .7], [.86, 1.5], [.5, 2.25], [0, 2.6]].map(([x, y]) => [s * x, y]), h = m.joint('shell' + s, tor, [[s * 2.14, 2.35, -.05], [180, 0, s * 8]], [[s * .015, 2.32, 0], [0, 0, 0]], { when: [.36, .82], kp: [[.62, [s * 1.5, 2.6, .9]]] });
    h.add('paint', at(front(H, .62, .16), 0, 0, -.32)).add('second', at(front(H.map(([x, y]) => [x * .9, y * .93]), .3, .06), 0, 0, .12)).add('eye', at(box(.08, .2, .13), s * .86, 1.35, -.2, 0, 0, s * 14)); for (let i = 0; i < 6; i++) h.add('steel', at(cyl(.07, .005, .26, 5), s * (.78 - i * .12), 1.3 + i * .17, .36, 90)); for (let i = 0; i < 3; i++) h.add('dark', at(box(.06, .07, .5), s * 1.0, .1 + i * .2, -.3)); m.strut('link' + s, tor, [s * .7, 1.9, -.1], h, [s * .5, .12, -.3], .1);
    const q = J[S2(s)]; tor.add('frame', at(cylX(.3, .5), s * 1.25, 1.6, 0));
    bone(q.arm, 1.35, .26, .5); q.arm.add('paint', at(box(.62, .95, .84), 0, -.05, 0), at(box(.5, .7, .6, { tw: 1.1, td: 1.2 }), 0, -.85, 0));
    bone(q.fore, 1.3, .23, .44); plate(q.fore, 'paint', .54, .66, .46, -.05, -1.05); const p = m.joint('pec' + s, q.fore, [[s * .28, -.15, -.1], [0, 0, s * 4]], [[s * .24, -.2, .1], [0, s * -24, s * 62]], { when: [.62, .9], i: [0, 0, s * 4, .5] }); p.add('frame', cylZ(.14, .14, .3, 10)).add('paint', at(side([[-.35, .1], [.45, .15], [.3, -.9], [-.5, -1.95], [-.6, -1.2]], .14, .03), 0, 0, 0));
    q.hand.add('frame', at(box(.36, .4, .4), 0, -.16, 0)).add('dark', at(box(.4, .1, .3), 0, -.28, .06));
    bone(q.thigh, 2, .29, .54); q.thigh.add('paint', at(side([[-.52, .1], [.4, .1], [.44, -.6], [.32, -1.55], [-.42, -1.55]], .74, .1))).add('second', at(side([[.3, 0], [.54, -.1], [.42, -1.4], [.28, -1.4]], .56, .04)));
    bone(q.shin, 1.9, .24, .46); q.shin.add('paint', at(side([[-.4, .0], [.34, .0], [.3, -1.0], [.2, -1.55], [-.24, -1.55]], .6, .08))).add('second', at(side([[.24, .34], [.5, .2], [.4, -.4], [.24, -.3]], .5, .05)));
    q.foot.add('frame', cylX(.2, .4)).add('paint', at(side([[-.42, -.36], [.75, -.36], [1.75, -.42], [.9, .02], [.1, .3], [-.38, .1]], .44, .06))); // toe blade: half of the tail fin
  }
}

// ================= RIVET, 4 m: motorbike. Two wheels ride on its back; the arms reach out as the front fork =================
function rivet(m) {
  const o = { hip: [.62, -.2], leg: [1.75, 1.8], sh: [1.35, 1.95, 0], arm: [1.35, 1.35], head: [0, 2.5, .1], stance: { splay: 5, arm: 11, elbow: -30 } }, F = [4.15, 1.0], R = [-1.9, .85];
  const [a1, a2] = ik(1.35, 1.35, F[0] - 1.95, F[1] - .05, -1);
  const J = kit(m, { ...o, alt: { pel: [null, [86, 0, 0]], tor: [[0, .4, 0], [4, 0, 0]], head: [[0, 1.3, .02]], thigh: s => [[s * .62, -.2, .05], [-138, 0, 0]], shin: [null, [148, 0, 0]], foot: [null, [70, 0, 0]], arm: s => [[s * .72, 1.95, .05], [-180 - a1, 0, s * 3]], fore: [null, [a1 - a2, 0, 0]], hand: s => [null, [0, 0, 0]] }, mid: { arm: s => ({ kr: [[.4, [-60, 0, s * 9]]] }) }, when: { arm: [.12, .84] } }), { pel, tor, head } = J;
  const tyre = (j, r, w) => { wheel(j, 0, 0, 0, r, w); j.add('paint', at(ring(r * .7, r * .07, 24), w * .53, 0, 0, 0, 90), at(ring(r * .7, r * .07, 24), -w * .53, 0, 0, 0, 90)); };
  pel.add('frame', box(1.0, .55, .8)).add('paint', at(front(sym([[.4, .28], [.2, -.4]]), .2), 0, 0, .5)).add('second', at(box(.9, .5, .24), 0, 0, -.5));
  tor.add('frame', at(cyl(.42, .5, 1.2, 12), 0, .1, 0)); hollow(tor, 'paint', [[.55, .55], [.98, 1.1], [1.0, 1.85], [.68, 2.2]], [-.56, -.4, .5, .66], .42, 1.1); tor.add('second', at(front(sym([[.3, 0], [.5, .4], [.3, .8]]), .18, .04), 0, 1.1, .7)).add('hot', at(cylZ(.13, .13, .08, 14), 0, 1.5, .82)); for (const s of [1, -1]) tor.add('steel', at(cyl(.09, .09, 1.1, 10), s * .66, 1.35, -.62));
  sleeve(m, tor, .56, -.42, .46, .95, .85, .1, 'second', 'steel'); mask(m, head, 'biker', .82); lids(m, tor, .42, 2.23, .05, .86);
  const tank = m.joint('tank', tor, [[0, 1.2, -.62], [0, 0, 0]], [[0, 1.75, -.55], [-4, 0, 0]], { when: [.6, .85] }); tank.add('paint', at(side([[0, -.55], [0, .55], [-.28, .5], [-.5, .1], [-.3, -.5]], .66, .08))); const seat = m.joint('seat', pel, [[0, .1, -.62]], [[0, -.3, -.6], [8, 0, 0]], { when: [.66, .88] }); seat.add('second', at(side([[0, .4], [0, -.8], [-.16, -.95], [-.24, -.4], [-.16, .4]], .56, .06))).add('hot', at(box(.36, .1, .1), 0, -.95, -.06));
  // front wheel on a swinging mount
  const wf = m.joint('wheelF', tor, [[0, 1.75, -1.72], [0, 0, 0]], [[0, F[0], F[1]], [0, 0, 0]], { when: [.3, .72], kp: [[.44, [0, 2.9, -2.2]], [.58, [0, 4.3, -1.0]]] }); tyre(wf, 1.12, .42); m.strut('stem', tor, [0, 2.0, -.45], wf, [0, 0, 0], .1);
  const wr = m.joint('wheelR', pel, [[0, -.15, -1.72]], [[0, R[0], R[1]]], { when: [.36, .78], kp: [[.54, [0, -1.5, -1.9]], [.68, [0, -2.35, -.2]]] }); tyre(wr, 1.12, .5); for (const s of [1, -1]) m.strut('swing' + s, pel, [s * .36, -.05, -.4], wr, [s * .36, 0, 0], .09);
  const nose = m.joint('nose', tor, [[0, 1.22, .72], [-6, 0, 0]], [[0, 2.55, -.28], [-90, 0, 0]], { when: [.72, .97], kp: [[.84, [0, 2.6, 1.0]]], kr: [[.84, [-50, 0, 0]]] }); m.strut('nosearm', tor, [0, 1.95, .2], nose, [0, 0, -.1], .1); nose.add('paint', at(side([[-.2, -.4], [.5, -.42], [.85, -.1], [.5, .4], [-.1, .5]], .8, .1))).add('dark', at(side([[.2, .42], [.5, .4], [-.1, 1.0], [-.2, .95]], .6, .03))).add('eye', at(box(.44, .16, .1), 0, -.14, .82, -20)); for (const s of [1, -1]) m.joint('bar' + s, nose, [[s * .36, .35, -.02], [0, 0, s * -96]], [[s * .36, .35, -.02], [0, s * 24, s * -10]], { when: [.88, 1] }).add('steel', at(cylX(.06, .7, 8), s * .32, 0, 0)).add('second', at(cylX(.1, .34, 8), s * .78, 0, 0));
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.22, .4), s * 1.02, 1.62, 0));
    bone(q.arm, 1.35, .2, .38); q.arm.add('paint', at(box(.46, .62, .76, { tw: .8, td: .8 }), s * .04, .02, 0)); bone(q.fore, 1.35, .17, .32); plate(q.fore, 'second', .36, .5, .32, -.1, -1.1); q.fore.add('steel', at(cyl(.07, .07, 1.1, 8), 0, -.7, -.24)); q.hand.add('frame', at(box(.26, .36, .32), 0, -.12, 0)).add('dark', at(box(.3, .1, .24), 0, -.24, .05));
    bone(q.thigh, 1.75, .22, .42); plate(q.thigh, 'paint', .46, .8, .44, .05, -1.35, s * .03); bone(q.shin, 1.8, .2, .4); plate(q.shin, 'second', .42, .56, .36, -.05, -1.5); q.shin.add('steel', at(cyl(.12, .12, 1.4, 10), s * .28, -.9, -.12), at(cyl(.17, .14, .4, 10), s * .28, -1.65, -.12)).add('hot', at(cyl(.11, .11, .04, 10), s * .28, -1.86, -.12)); q.shin.add('paint', at(side([[.18, .3], [.46, .1], [.38, -.4], [.18, -.3]], .36, .04)));
    q.foot.add('frame', cylX(.17, .34)).add('paint', at(side([[-.3, -.34], [.7, -.34], [.7, -.18], [.1, .18], [-.26, .1]], .46, .05)));
  }
}

// ================= UPDRAFT, 10 m: helicopter. Rotor blades hang down its back as a cloak, both legs make the tail boom =================
function updraft(m) {
  m.lift = t => 2.6 * m.k * Math.pow(Math.max(0, (t - .62) / .38), 1.2);
  const o = { hip: [.85, -.25], leg: [1.9, 1.95], sh: [1.8, 1.95, 0], arm: [1.35, 1.35], head: [0, 2.55, .1], stance: { splay: 6, arm: 11, elbow: -24 } };
  const J = kit(m, { ...o, alt: { pel: [null, [90, 0, 0]], tor: [[0, .45, 0], null], head: [[0, 1.3, .02]], thigh: s => [[s * .37, -.25, -.15], [2, 0, 0]], shin: s => [[s * -.06, -1.45, 0], [3, 0, 0]], foot: s => [[s * -.05, -1.8, 0], s > 0 ? [0, 180, 0] : [58, 0, 0]], arm: s => [[s * 1.5, 1.45, .45], [0, 0, s * 4]], fore: [[0, -1.35, .72], [-178, 0, 0]], hand: [[0, -1.2, 0]] }, when: { foot: [.06, .92], arm: [.1, .6], fore: [.2, .66] }, mid: { fore: { kp: [[.56, [0, -1.35, .52]]] }, foot: s => ({ kr: [[.2, [-28, 0, 0]], [.6, [20, 0, 0]]] }) } }), { pel, tor, head } = J;
  pel.add('frame', box(1.5, .75, 1.1)).add('second', at(front(sym([[.5, .3], [.3, -.45]]), .26), 0, 0, .66)).add('paint', at(box(1.55, .6, .3), 0, .05, -.62)); for (const s of [1, -1]) pel.add('paint', at(side([[-.6, .35], [.55, .35], [.4, -.5], [-.6, -.4]], .24), s * .92, 0, 0));
  tor.add('frame', at(cyl(.66, .74, 1.3, 14), 0, .1, 0)); hollow(tor, 'paint', [[.95, .5], [1.35, 1.0], [1.4, 1.85], [.95, 2.3]], [-.85, -.5, .56, .62], .48, 1.15); for (const s of [1, -1]) { louvres(tor, s * .98, 1.4, -.87, .5, .9, 6, 0, 180); tor.add('second', at(box(.3, 1.0, .2), s * 1.12, 1.45, .66)); }
  sleeve(m, tor, 1.02, -.78, .52, 1.15, .8, .05, 'paint', null); mask(m, head, 'pilot', .9); lids(m, tor, .48, 2.33, .02, 1.06);
  // canopy: chest armour that lifts off and closes the nose
  const c = m.joint('canopy', tor, [[0, 1.8, .74], [90, 0, 0]], [[0, 2.35, .05], [-90, 0, 0]], { when: [.44, .82], kp: [[.62, [0, 2.6, 1.5]]] }); m.strut('nosearm', tor, [0, 1.7, .62], c, [0, -.3, .1], .12); c.add('frame', at(box(1.3, .9, .2), 0, 0, .02)).add('paint', side([[0, -.62], [1.0, -.6], [1.5, -.35], [1.5, -.1], [0, -.05]], 1.35, .12), at(side([[0, -.1], [.2, -.1], [.2, .66], [0, .7]], 1.3, .06))).add('dark', at(side([[.15, -.12], [1.45, -.12], [1.1, .3], [.55, .62], [.15, .66]], 1.2, .16))).add('second', at(side([[.6, .6], [1.15, .28], [1.5, -.12], [1.54, -.06], [1.2, .36], [.62, .7]], .14, .02))).add('steel', at(cylZ(.07, .07, .7, 8), .16, -.62, 1.5), at(cylZ(.07, .07, .7, 8), -.16, -.62, 1.5)).add('eye', at(box(.3, .12, .08), 0, -.35, 1.52));
  const hub = m.joint('hub', tor, [[0, 1.85, -1.0], [-90, 0, 0]], [[0, 1.05, -1.5], [-90, 0, 0]], { when: [.56, .8] }); hub.air = true; hub.rotor = 900; hub.add('frame', at(cyl(.34, .2, 1.1, 12), 0, -.4, 0)).add('steel', at(cyl(.34, .3, .16, 12), 0, .2, 0));
  for (let i = 0; i < 4; i++) { const b = m.joint('blade' + i, hub, [[0, .1 + i * .07, 0], [0, 180 + (i - 1.5) * 9, 0]], [[0, .2, 0], [0, 45 + i * 90, 0]], { when: [.62, .94] }); b.add('frame', at(box(.2, .06, .8, { c: .02 }), 0, 0, .4)).add('paint', at(box(.42, .06, 3.3, { c: .02 }), .06, 0, 2.3)).add('second', at(box(.43, .065, .4, { c: .02 }), .06, 0, 3.75)); }
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.32, .5), s * 1.46, 1.6, 0));
    bone(q.arm, 1.35, .3, .56); q.arm.add('paint', at(front([[s * -.35, -.5], [s * .42, -.6], [s * .6, .2], [s * .3, .55], [s * -.35, .5]], 1.1, .12), s * .06, 0, 0)).add('second', at(box(.7, .16, 1.0), s * .12, -.36, 0));
    bone(q.fore, 1.35, .25, .48); q.fore.add('paint', at(box(.64, .95, .72, { tw: .8, td: .85 }), 0, -.7, 0)); q.fore.add('second', at(box(.2, 1.0, .5), s * .4, -.75, 0)); if (s < 0) { for (let i = 0; i < 3; i++) { const a = i * 120 * D; q.hand.add('steel', at(cyl(.09, .09, 1.0, 8), Math.cos(a) * .15, -.55, Math.sin(a) * .15)); } q.hand.add('frame', at(cyl(.3, .3, .24, 12), 0, -.1, 0)).add('hot', at(cyl(.1, .1, .04, 8), 0, -1.02, 0)); } else { q.hand.add('frame', at(box(.62, .6, .62), 0, -.3, 0)); for (const x of [-.15, .15]) for (const z of [-.15, .15]) q.hand.add('hot', at(cyl(.1, .1, .06, 8), x, -.62, z)); }
    const sk = m.joint('skid' + s, tor, [[s * 1.0, .75, .55], [0, 0, 0]], [[s * .7, 1.0, .5], [0, s * 18, 0]], { when: [.7, .95] }); sk.add('steel', at(cylZ(.05, .05, .7, 8), 0, .5, .3), at(cylZ(.05, .05, .7, 8), 0, -.5, .3), at(cyl(.07, .07, 2.0, 8), 0, 0, .64));
    bone(q.thigh, 1.9, .3, .56); q.thigh.add('paint', at(side([[-.5, .1], [.5, .1], [.5, -.6], [.34, -1.5], [-.36, -1.5]], .7, .1))); bone(q.shin, 1.95, .26, .5); q.shin.add('paint', at(side([[-.36, -.05], [.36, -.05], [.3, -1.0], [.2, -1.65], [-.24, -1.65]], .56, .08))).add('second', at(side([[.26, .36], [.52, .2], [.42, -.4], [.26, -.3]], .46, .05), 0, 0, 0), at(box(.58, .2, .5), 0, -1.2, 0));
    q.foot.add('frame', cylX(.2, .42)).add('paint', at(side([[-.4, -.38], [.95, -.38], [1.25, -.2], [1.0, .0], [.1, .28], [-.36, .1]], .5, .06))); if (s > 0) { const r = m.joint('tail', q.foot, [[.3, -.1, .75], [0, 0, -90]], null); r.rotor = 1300; r.add('steel', cyl(.08, .08, .14, 8)); for (const a of [0]) r.add('second', at(box(.14, .03, 1.3, { c: .01 }), 0, .06, 0, 0, a)); }
  }
}


// ================= PISTON, 15 m: steam locomotive. The chest is the boiler, the legs are the tender =================
const iron = (m, nm, p, x, y, z, r) => { const S = Math.sign(x) || 1, j = m.joint('wheel' + nm, p, [[x, y, z]]); j.r = r; j.S = S; x = y = z = 0; j.add('steel', at(ring(r, r * .1, 26), x, y, z, 0, 90)).add('frame', at(cylX(r * .24, .2, 12), x, y, z)); for (let i = 0; i < 4; i++) j.add('second', at(box(.07, r * 1.9, r * .16, { c: .01 }), x, y, z, i * 45)); j.add('steel', at(cylX(.07, .16, 8), x + S * .12, y - r * .45, z)); };
function piston(m) {
  const o = { hip: [.92, -.25], leg: [1.9, 1.9], sh: [1.95, 1.95, 0], arm: [1.35, 1.35], head: [0, 2.6, .1], stance: { splay: 5, arm: 11, elbow: -20 } }, W = 1.5;
  const J = kit(m, { ...o, alt: { pel: [null, [90, 0, 0]], tor: [[0, .75, 0], null], head: [[0, 1.3, .02]], thigh: s => [[s * .52, -.25, .1], [0, 0, 0]], shin: [[0, -1.27, 0], [0, 0, 0]], foot: [[0, -1.6, 0], [0, 0, 0]], arm: s => [[s * 1.42, 2.0, .1], [0, 0, 0]], fore: [null, [0, 0, 0]], hand: [[0, -.7, 0]] } }), { pel, tor, head } = J;
  pel.add('frame', box(1.5, .8, 1.1)).add('second', at(front(sym([[.5, .32], [.3, -.45]]), .26), 0, 0, .66)).add('paint', at(box(1.6, .7, .3), 0, .02, -.62)); for (const s of [1, -1]) pel.add('paint', at(side([[-.6, .35], [.55, .35], [.4, -.45], [-.6, -.4]], .2), s * .92, 0, 0));
  tor.add('frame', at(cyl(.7, .75, 1.3, 14), 0, .05, 0)); hollow(tor, 'paint', [[.9, .5], [1.0, .95], [1.0, 2.0], [.9, 2.4]], [-.85, -.5, .6, .85], .5, 1.15); { const arc = (r, d) => { const P = []; for (let i = 0; i <= 8; i++) { const a = (i * 22.5 - 90) * D; P.push([Math.cos(a) * r, Math.sin(a) * r]); } for (let i = 8; i >= 0; i--) { const a = (i * 22.5 - 90) * D; P.push([Math.cos(a) * (r - d), Math.sin(a) * (r - d)]); } return P; }; for (const s of [1, -1]) { const A = (r, d, l, y, mat) => { const g = front(arc(r, d), l, .02); if (s < 0) g.rotateZ(Math.PI); tor.add(mat, at(g, 0, y, 0, 90)); }; A(1.36, .12, 1.7, 1.45, 'paint'); for (const y of [.75, 1.45, 2.15]) A(1.41, .1, .13, y, 'second'); } }
  sleeve(m, tor, 1.12, -.9, .92, 1.35, .8, -.1, 'paint', 'second'); mask(m, head, 'tophat', .95); lids(m, tor, .5, 2.44, .02, 1.12);
  // smokebox door: worn on the chest, swings over the top to become the front of the boiler
  const sb = m.joint('smokebox', tor, [[0, 1.5, 1.24], [0, 0, 0]], [[0, 2.45, 0], [-90, 0, 0]], { when: [.36, .74], kp: [[.55, [0, 2.75, 1.25]]], kr: [[.55, [-45, 0, 0]]] }); sb.add('dark', at(cylZ(1.22, 1.22, .3, 24), 0, 0, .2)).add('second', at(ring(1.18, .09, 28), 0, 0, .36)).add('paint', at(cylZ(.98, .8, .18, 24), 0, 0, .42)).add('steel', at(box(1.1, .1, .06), 0, .2, .52), at(box(1.1, .1, .06), 0, -.2, .52), at(cylZ(.12, .12, .16, 10), 0, 0, .54)).add('hot', at(ring(.36, .04, 20), 0, 0, .51)); m.strut('sbarm', tor, [0, 2.0, .5], sb, [0, -.1, .1], .3);
  const lamp = m.joint('lamp', sb, [[0, .98, .42]], [[0, 1.18, .34]], { when: [.7, .9] }); lamp.add('second', at(cylZ(.2, .16, .3, 12), 0, 0, .06)).add('lamp', at(cylZ(.16, .16, .06, 12), 0, 0, .23));
  const cow = m.joint('cowcatcher', tor, [[0, .42, 1.3], [0, 0, 0]], [[0, 2.45, .98], [180, 0, 0]].map((v, i) => i ? [-90, 0, 0] : v), { when: [.5, .84], kp: [[.68, [0, 1.9, 1.55]]] }); cow.add('second', at(box(1.7, .16, .2), 0, .1, .06)); for (let i = -3; i <= 3; i++) cow.add('second', at(box(.12, .62 - Math.abs(i) * .02, .1, { c: .02 }), i * .24, -.2, .12 + (3 - Math.abs(i)) * .07, -24)); m.strut('cowarm', tor, [0, 1.2, 1.1], cow, [0, .1, .02], .2);
  // stacks lie flat on the back as exhausts, then stand up
  for (const [n, y, r, l, w] of [['stack', 2.0, .26, 1.05, [.62, .86]], ['dome', 1.15, .3, .5, [.66, .9]]]) { const c = m.joint(n, tor, [[n === 'stack' ? -.5 : .5, 1.55, -1.4], [0, 0, 0]], [[0, y, -1.2], [-90, 0, 0]], { when: w, kp: [[(w[0] + w[1]) / 2, [n === 'stack' ? -.25 : .25, y, -1.35]]] }); c.add(n === 'stack' ? 'dark' : 'second', at(cyl(r * (n === 'stack' ? 1.25 : .8), r, l, 16), 0, l / 2, 0)).add('second', at(cyl(r * 1.4, r * 1.4, .1, 16), 0, l * .96, 0)); if (n === 'stack') { c.add('hot', at(cyl(r * .9, r * .9, .04, 14), 0, l + .06, 0)); } }
  const cab = m.joint('cab', tor, [[0, .85, -1.45], [0, 0, 0]], [[0, -.35, -1.15], [0, 0, 0]], { when: [.4, .72] }); cab.add('paint', at(box(1.9, .9, .95), 0, 0, 0)).add('second', at(box(2.1, 1.1, .14), 0, 0, -.55)); for (const s of [1, -1]) cab.add('lamp', at(box(.06, .3, .4), s * .96, .18, -.08), at(box(.06, .3, .4), s * .96, -.2, -.08));
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.32, .5), s * 1.5, 1.6, 0));
    bone(q.arm, 1.35, .3, .54); q.arm.add('paint', at(box(.7, .95, 1.1, { tw: .85, td: .85 }), s * .02, .05, 0)); iron(m, 'A' + s, q.arm, s * .5, -.35, .62, .78);
    bone(q.fore, 1.35, .26, .5); q.fore.add('paint', at(box(.66, 1.4, .76), 0, -.56, 0)); iron(m, 'B' + s, q.fore, s * .5, -.65, .62, .78); { const r = m.joint('rod' + s, q.fore, [[0, 0, 0]]); r.add('steel', at(box(.1, 2.0, .14), s * .68, .1, .62)); r.g.visible = false; } fist(q.hand, .5);
    bone(q.thigh, 1.9, .32, .6); q.thigh.add('paint', at(box(.98, 1.35, 1.15), 0, -.85, 0)).add('dark', at(box(.8, 1.1, .16), 0, -.85, -.6)).add('second', at(box(1.02, .12, 1.2), 0, -.3, 0)); iron(m, 'C' + s, q.thigh, s * .56, -.75, .78, .62);
    bone(q.shin, 1.9, .3, .58); q.shin.add('paint', at(box(1.0, 1.3, 1.2), 0, -.95, 0)).add('dark', at(box(.8, 1.05, .16), 0, -.95, -.62)).add('second', at(box(1.04, .12, 1.24), 0, -1.5, 0)); iron(m, 'D' + s, q.shin, s * .56, -.95, .78, .62);
    q.foot.add('frame', cylX(.25, .6)).add('paint', at(side([[-.5, -.42], [.85, -.42], [.85, -.1], [.2, .3], [-.45, .2]], .92, .07))).add('second', at(box(.94, .18, .2), 0, -.3, .82));
  }
  m.fx = null;
}

// ================= MATTOCK, 13 m: excavator. It kneels on its own shins, which are the tracks; the right arm is the digging boom =================
function mattock(m) {
  const o = { hip: [.95, -.25], leg: [1.85, 1.9], sh: [1.95, 1.95, 0], arm: [1.5, 1.5], head: [0, 2.55, .1], stance: { splay: 7, arm: 11, elbow: -20 } };
  const J = kit(m, { ...o, alt: { pel: [null, [0, 0, 0]], tor: [[0, .3, -.2], [0, 0, 0]], head: [[0, 1.25, .02]], thigh: s => [[s * 1.12, -.1, -.95], [-90, 0, 0]], shin: s => [[s * .02, -1.85, 0], [180, 0, 0]], foot: [[0, -1.7, 0], [-90, 0, 0]], arm: s => s > 0 ? [[1.85, 1.95, -.6], [6, 0, 0]] : [[-.72, 1.45, .75], [-142, 0, 0]], fore: s => s > 0 ? [[0, -1.4, .75], [-178, 0, 0]] : [[0, -1.6, 0], [92, 0, 0]], hand: s => s > 0 ? [[0, -1.1, 0]] : [null, [38, 0, 0]] },
    mid: { thigh: s => ({ kr: [[.3, [-46, 0, s * 4]]], kp: [[.3, [s * 1.0, -.25, -.1]]] }), shin: { kr: [[.3, [96, 0, 0]]] }, foot: { kr: [[.3, [-30, 0, 0]]] }, arm: s => s > 0 ? {} : { kr: [[.4, [-60, 0, -14]]], kp: [[.4, [-1.8, 1.95, .3]]] } }, when: { arm: [.16, .86], fore: [.2, .9], thigh: [.06, .7], shin: [.06, .7] } }), { pel, tor, head } = J;
  pel.add('frame', box(1.5, .8, 1.1), at(cyl(.8, .8, .3, 18), 0, -.3, 0)).add('second', at(front(sym([[.55, .3], [.36, -.42]]), .26), 0, 0, .66)).add('paint', at(box(1.5, .6, .3), 0, .05, -.62));
  tor.add('frame', at(cyl(.7, .85, 1.0, 16), 0, .15, 0)); hollow(tor, 'paint', [[1.15, .5], [1.4, .8], [1.4, 2.0], [1.05, 2.35]], [-.95, -.5, .55, .75], .48, 1.12); louvres(tor, .0, 1.25, -.98, 1.5, .8, 6, 0, 180); tor.add('second', at(box(2.6, .22, .3), 0, .66, .72));
  const cw = m.joint('counterweight', tor, [[0, 1.75, -1.1]], [[0, 1.05, -1.35]], { when: [.5, .78] }); cw.add('second', at(side([[-.35, -.4], [.3, -.4], [.3, .4], [-.1, .4], [-.35, .1]], 2.3, .08))); for (const s of [1, -1]) cw.add('steel', at(cyl(.12, .12, .9, 10), s * .8, .6, .0));
  mask(m, head, 'miner', .92); lids(m, tor, .48, 2.38, .02, 1.02);
  const cab = m.joint('cab', tor, [[.02, 1.55, .78], [0, 0, 0]], [[.72, 1.75, .84], [0, 0, 0]], { when: [.4, .76] }); cab.add('paint', at(side([[-.1, -.62], [.55, -.62], [.55, -.4], [-.1, -.4]], 1.15, .04)), at(box(1.15, .14, .75), 0, .66, .2)).add('dark', at(side([[-.05, -.42], [.52, -.42], [.42, .6], [-.05, .6]], 1.02, .06))).add('lamp', at(box(.16, .1, .08), .36, .74, .56), at(box(.16, .1, .08), -.36, .74, .56)); for (const s of [1, -1]) cab.add('paint', at(side([[.42, -.42], [.58, -.42], [.48, .62], [.34, .62]], .1, .02), s * .52, 0, 0));
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.34, .5), s * 1.6, 1.6, 0));
    if (s < 0) { // boom, stick, bucket
      bone(q.arm, 1.5, .32, .6); q.arm.add('paint', at(side([[-.42, .42], [.4, .42], [.46, -.7], [.24, -1.5], [-.24, -1.5], [-.5, -.6]], .74, .08))).add('steel', at(cyl(.09, .09, 1.1, 10), 0, -.8, .52, 8));
      bone(q.fore, 1.5, .28, .54); q.fore.add('steel', at(box(.3, .62, .34), 0, .22, 0)).add('paint', at(side([[-.36, .1], [.34, .1], [.3, -.6], [.18, -1.4], [-.2, -1.4], [-.42, -.5]], .62, .07))).add('steel', at(cyl(.08, .08, 1.0, 10), 0, -.7, .4, 6));
      q.hand.add('frame', cylX(.2, .6)).add('second', at(side([[-.32, .1], [.3, .1], [.62, -.4], [.6, -.95], [.42, -1.05], [.4, -.5], [.1, -.22], [-.3, -.2]].map(([z, y]) => [z, y]), 1.15, .03)), at(side([[-.32, -.02], [.3, .1], [.6, -.45], [.55, -.95], [-.05, -.62]], .08, .01), .56, 0, 0), at(side([[-.32, -.02], [.3, .1], [.6, -.45], [.55, -.95], [-.05, -.62]], .08, .01), -.56, 0, 0)); for (let i = 0; i < 5; i++) q.hand.add('steel', at(box(.12, .32, .1, { c: .02 }), (i - 2) * .25, -1.12, .5));
    } else { bone(q.arm, 1.5, .32, .6); q.arm.add('paint', at(box(.8, .95, 1.1, { tw: .85, td: .85 }), .04, .02, 0)).add('second', at(box(.6, .5, .66), 0, -.92, 0)); bone(q.fore, 1.5, .28, .54); q.fore.add('paint', at(box(.76, 1.05, .82, { tw: .85, td: .85 }), 0, -.78, 0)); fist(q.hand, .56); }
    bone(q.thigh, 1.85, .32, .58); q.thigh.add('frame', at(cylX(.34, .66), 0, -1.85, 0)).add('paint', at(box(.82, 1.15, .72, { c: .06 }), 0, -.85, 0));
    // the track runs round the shin
    bone(q.shin, 1.9, .3, .5); { const T = [], n = 9; for (let i = 0; i < n; i++) for (const z of [.52, -.52]) T.push(at(box(.96, .2, .14, { c: .02 }), 0, .32 - i * .3, z)); for (const [y, u] of [[.5, 1], [-2.24, -1]]) for (const a of [-50, 0, 50]) T.push(at(box(.96, .14, .24, { c: .02 }), 0, y - u * .26 + u * Math.cos(a * D) * .42, Math.sin(a * D) * .46, a * u)); q.shin.add('dark', ...T).add('frame', at(box(.72, 2.6, .94), 0, -.88, 0)); for (let i = 0; i < 4; i++) q.shin.add('steel', at(cylX(.27, .86, 14), 0, .12 - i * .66, 0)); q.shin.add('paint', at(box(.12, 1.9, .5), s * .47, -.88, 0)); }
    q.foot.add('frame', cylX(.25, .5)).add('paint', at(side([[-.55, -.42], [.85, -.42], [.8, -.12], [.2, .16], [-.5, .1]], .8, .06))).add('second', at(box(.86, .2, .3), 0, -.3, .72));
  }
}

// ================= AUGER, 24 m: tunnel borer. Two half discs carried as shoulder shields close into the cutter head =================
function auger(m) {
  const R = 2.15, oct = (r, s) => [[0, -r], [r * .42, -r], [r, -r * .42], [r, r * .42], [r * .42, r], [0, r]].map(([x, y]) => [x * s, y]), tube = (r, l, s) => at(front(oct(r, s), l, .05), 0, 0, 0, 90);
  const o = { hip: [.98, -.25], leg: [1.8, 1.85], sh: [2.1, 1.9, .3], arm: [1.3, 1.3], head: [0, 2.6, .1], stance: { splay: 6, arm: 9, elbow: -22 } };
  const J = kit(m, { ...o, alt: { pel: [null, [90, 0, 0]], tor: [[0, .65, 0], null], head: [[0, 1.3, .02]], thigh: s => [[s * .47, -.25, 0], [0, 0, 0]], shin: [[0, -1.27, 0], [0, 0, 0]], foot: [[0, -1.4, 0], [0, 0, 0]], arm: s => [[s * 1.62, 1.75, .3], [0, 0, 0]], fore: [null, [0, 0, 0]], hand: [[0, -.9, 0]] } }), { pel, tor, head } = J;
  pel.add('frame', box(1.5, .8, 1.1)).add('second', at(front(sym([[.6, .3], [.36, -.45]]), .28), 0, 0, .7)).add('paint', at(box(1.6, .7, .3), 0, .02, -.66));
  tor.add('frame', at(cyl(.85, .9, 1.3, 16), 0, .05, 0)); hollow(tor, 'paint', [[.95, .5], [1.25, .95], [1.25, 1.95], [1.0, 2.4]], [-1.15, -.5, .6, 1.1], .5, 1.15); for (let i = 0; i < 3; i++) tor.add('second', at(front(sym([[1.02, 0], [1.1, .26]]), .2, .04), 0, .7 + i * .55, -1.16)); tor.add('second', at(front(sym([[.3, 0], [.75, .4], [.75, .95], [.3, 1.3]]), .22, .05), 0, .85, 1.14)).add('hot', at(cylZ(.3, .3, .1, 20), 0, 1.5, 1.27)).add('dark', at(ring(.34, .06, 20), 0, 1.5, 1.27));
  sleeve(m, tor, 1.12, -1.05, 1.0, 1.3, .8, -.05, 'paint', 'second'); mask(m, head, 'welder', .95); lids(m, tor, .5, 2.43, .02, 1.12);
  // the shield: two half barrels nested on the back, turning round to close over the arms
  for (const s of [1, -1]) { const r = s > 0 ? 2.06 : 1.9, C = [...oct(r, s), ...oct(r - .13, s).reverse()], c = m.joint('shield' + s, tor, [[0, .8, -.42], [0, s * 90, 0]], [[0, .72, 0], [0, 0, 0]], { when: [.4, .8], kp: [[.6, [0, .8, -.15]]] }); c.add('paint', at(front(C, 3.3, .03), 0, 0, 0, 90)).add('second', at(front([...oct(r + .06, s), ...oct(r - .1, s).reverse()], .22, .03), 0, 1.45, 0, 90), at(front([...oct(r + .06, s), ...oct(r - .1, s).reverse()], .22, .03), 0, -1.45, 0, 90)).add('hot', at(box(.06, 1.2, .5), s * (r + .01), 0, 0)); }
  for (const s of [1, -1]) { const b = m.joint('bulk' + s, tor, [[s * .02, .9, s > 0 ? -1.36 : -1.52], [0, 0, 0]], [[s * .01, -.78, 0], [-90, 0, 0]], { when: [.56, .9], kp: [[.74, [s * .3, -.5, -1.7]]] }); b.add('second', front([...oct(1.86, s), ...oct(1.36, s).reverse()], .12, .02)).add('hot', at(box(.1, .5, .16), s * 1.62, 0, 0)); for (const y of [1.0, -1.0]) b.add('dark', at(cylZ(.14, .14, .18, 10), s * 1.3, y, 0)); }
  const cut = m.joint('cutter', tor, [[0, 2.62, 0]]); cut.rotor = 50; cut.air = true;
  for (const s of [1, -1]) {
    const c = m.joint('disc' + s, cut, [[s * 2.9, -.95, 0], [0, s * 90, 0]], [[0, .12, 0], [-90, 0, 0]], { when: [.34, .84], kp: [[.6, [s * 1.9, 1.5, .3]]], kr: [[.6, [-40, s * 60, 0]]] }), H = []; for (let i = 0; i <= 8; i++) { const a = (-90 + i * 22.5) * D; H.push([s * (Math.cos(a) * R + .015), Math.sin(a) * R]); }
    c.add('steel', at(front(H, .26, .05), 0, 0, 0)).add('second', at(front(H.map(([x, y]) => [x * .8 + s * .02, y * .8]), .16, .04), 0, 0, .16)).add('dark', at(cylZ(.3, .3, .1, 14), s * .32, 0, .24)); for (const [r, n] of [[.65, 2], [1.12, 4], [1.62, 6]]) for (let i = 0; i < n; i++) { const a = (-90 + (i + .5) * 180 / n) * D; c.add('steel', at(cyl(.13, .13, .1, 12), s * Math.cos(a) * r, Math.sin(a) * r, .26, 0, 0, a / D * s + 90)); } for (const a of [-55, 0, 55]) c.add('hot', at(box(.75, .1, .06, { c: .01 }), s * Math.cos(a * D) * 1.3, Math.sin(a * D) * 1.3, .235, 0, 0, s * a));
    m.strut('disclink' + s, cut, [s * .95, -.6, -.75], c, [s * .3, .95, -.05], .12);
    const q = J[S2(s)]; tor.add('frame', at(cylX(.34, 1.0), s * 1.4, 1.55, .1));
    bone(q.arm, 1.3, .32, .56); q.arm.add('paint', at(box(.76, .85, 1.0, { tw: .85, td: .85 }), 0, .02, 0)).add('second', at(box(.56, .4, .6), 0, -.8, 0)); bone(q.fore, 1.3, .28, .52); q.fore.add('paint', at(box(.74, 1.0, .95, { tw: .85, td: .85 }), 0, -.62, 0)).add('dark', at(box(.5, .95, .5), 0, -.62, .55)); for (let i = 0; i < 4; i++) q.fore.add('steel', at(box(.54, .08, .54, { c: .01 }), 0, -.25 - i * .25, .6)); fist(q.hand, .56);
    bone(q.thigh, 1.8, .32, .5); q.thigh.add('paint', at(tube(1.32, 1.5, s), s * -.45, -.82, 0)).add('second', at(tube(1.38, .18, s), s * -.45, -.5, 0)); bone(q.shin, 1.85, .3, .5); q.shin.add('paint', at(tube(1.25, 1.25, s), s * -.45, -.95, 0)).add('second', at(tube(1.31, .18, s), s * -.45, -.55, 0), at(tube(1.31, .18, s), s * -.45, -1.4, 0)); q.shin.add('hot', at(box(.05, .5, .6), s * .81, -.98, 0)); const tr = m.joint('crawler' + s, q.shin, [[s * .12, -.95, 1.0]], [[s * .19, -.95, 1.8]], { when: [.7, .92] }); tr.add('dark', at(box(.55, 1.5, .5), 0, 0, 0)); for (const y of [-.4, .4]) m.strut('trleg' + s + y, q.shin, [s * .1, -.95 + y * .6, .6], tr, [0, y, 0], .2); for (let i = 0; i < 5; i++) tr.add('steel', at(box(.6, .09, .56, { c: .01 }), 0, -.6 + i * .3, .04));
    q.foot.add('frame', at(cylX(.25, .5), 0, 0, 0)).add('paint', at(side([[-.6, -.45], [.95, -.45], [.9, -.1], [.2, .15], [-.5, .1]], 1.0, .07), s * .06, 0, 0)).add('second', at(box(1.04, .2, .3), s * .06, -.32, .82));
  }
}

// ================= KEEL, 130 m: aircraft carrier. The long coat on its back is the flight deck =================
// a parked Ensign: the real model in its jet form, baked into one mesh per material. Group origin and axes are the Ensign's own, so a live one can take its place without a jump
let _park = null;
function parkedJet() {
  if (!_park) { const e = buildMech('ensign'); e.update({ t: 1, heat: .35 }); e.root.updateMatrixWorld(true); const by = new Map(); e.root.traverse(o => { if (!o.isMesh) return; const k = o.part.armour ?? o.material.uuid; if (!by.has(k)) by.set(k, { mat: o.material, L: [] }); const g = o.geometry.clone().applyMatrix4(o.matrixWorld); by.get(k).L.push(g); }); let low = 1e9; const v = new THREE.Vector3(); for (const { L } of by.values()) for (const g of L) { g.computeBoundingBox(); low = Math.min(low, g.boundingBox.min.y); } _park = { low, parts: [...by.values()].map(({ mat, L }) => [merge(L), mat]) }; }
  const g = new THREE.Group(); for (const [geo, mat] of _park.parts) { const q = new THREE.Mesh(geo, mat); q.castShadow = q.receiveShadow = true; q.raycast = () => {}; q.part = {}; g.add(q); }
  g.rotation.x = -Math.PI / 2; g.position.z = _park.low - .12 * 130 / 9; return g; // its up is the deck's up
}
function keel(m) {
  const o = { hip: [.85, -.25], leg: [1.9, 1.95], sh: [1.85, 1.95, 0], arm: [1.35, 1.35], head: [0, 2.5, .1], stance: { splay: 5, arm: 11, elbow: -18 } }, Z = -1.05;
  const J = kit(m, { ...o, alt: { pel: [null, [90, 0, 0]], tor: null, head: [[0, 1.25, .05]], thigh: s => [[s * .5, -.25, 0], [0, 0, 0]], shin: [[0, -1.5, 0], [0, 0, 0]], foot: [[0, -1.6, 0], [0, 0, 0]], arm: s => [[s * 1.4, 1.75, -.3], [0, 0, 0]], fore: [null, [0, 0, 0]], hand: [[0, -1.1, 0]] } }), { pel, tor, head } = J;
  pel.add('frame', box(1.5, .8, 1.1)).add('second', at(front(sym([[.45, .3], [.28, -.45]]), .26), 0, 0, .66)).add('paint', at(box(1.6, .66, .3), 0, .03, -.6)); for (const s of [1, -1]) pel.add('paint', at(side([[-.6, .35], [.55, .35], [.4, -.5], [-.6, -.4]], .2), s * .9, 0, 0));
  tor.add('frame', at(cyl(.68, .74, 1.2, 14), 0, .1, 0)); hollow(tor, 'paint', [[.8, .5], [1.05, 1.0], [1.1, 1.85], [.85, 2.3]], [-.85, -.5, .56, .82], .48, 1.12);  for (const s of [1, -1]) louvres(tor, s * .93, 1.15, .84, .26, .5, 4);
  // launch bay behind two chest doors. m.open 0..1 swings them
  tor.add('dark', at(box(1.36, 1.02, .1, { c: .02 }), 0, 1.42, .8)); for (const x of [-.45, -.15, .15, .45]) tor.add('lamp', at(box(.05, .9, .04, { c: .005 }), x, 1.42, .86)); m.open = 0;
  for (const s of [1, -1]) m.joint('bay' + s, tor, [[s * .74, 1.42, .9]]).add('paint', at(front([[0, -.56], [s * -.72, -.56], [s * -.72, .56], [0, .56]], .09, .02))).add('second', at(front([[s * -.1, .1], [s * -.72, -.36], [s * -.72, -.12], [s * -.1, .34]], .05, .01), 0, 0, .05)).add('steel', at(cyl(.05, .05, 1.1, 8)));
  m.fx = () => { for (const s of [1, -1]) m.named['bay' + s].g.rotateY(s * 1.9 * ease(m.open)); };
  sleeve(m, tor, .88, -.72, .7, 1.1, .8, .1, 'paint', null); mask(m, head, 'admiral', .92); lids(m, tor, .48, 2.33, .02, 1.06);
  // hull bow: folded behind the shoulders, swings over the top
  const bow = m.joint('bow', tor, [[0, 2.12, -1.3], [-4, 0, 0]], [[0, 2.35, 0], [0, 0, 0]], { when: [.34, .74], kp: [[.5, [0, 2.75, -1.1]]] }); m.strut('bowarm', tor, [.7, 1.9, -.6], bow, [.7, .1, -.5], .12); bow.add('paint', at(front(sym([[1.75, 0], [1.5, .6], [.7, 1.65], [.4, 1.95]]), .3, .06), 0, 0, -.9), at(front(sym([[1.5, 0], [1.3, .45], [.55, 1.45], [.12, 1.75]]), .5, .06), 0, 0, -.58), at(front(sym([[1.38, 0], [1.15, .4], [.45, 1.25], [.08, 1.55]]), .6, .06), 0, 0, -.06)).add('second', at(front(sym([[1.2, 0], [1.0, .3], [.4, .95], [.08, 1.25]]), .5, .06), 0, 0, .5)); 
  const prow = m.joint('prow', bow, [[0, 0, 0]], [[0, 1.75, 0]], { when: [.72, .96] }); for (const [q, d, z] of [[1.62, .22, -.92], [1.4, .42, -.58], [1.28, .5, -.06], [1.08, .42, .5]]) prow.add(z > .3 ? 'second' : 'paint', at(front(sym([[q, -.9], [q * .94, .1], [q * .5, 1.2], [q * .1, 1.75]]), d, .05), 0, 0, z));
  // coat: two long tails and two outer wings of deck
  const mark = (j, x, y, w, l, rz = 0) => j.add('second', at(box(w, l, .05, { c: .01 }), x, y, -.13, 0, 0, rz));
  for (const s of [1, -1]) {
    const d = m.joint('deck' + s, tor, [[s * .1, 2.0, -1.38], [5, 0, s * 4]], [[s * .04, 2.05, Z], [0, 0, 0]], { when: [.42, .78], s: [4, 0, 0], i: [1, 0, 0, s] }); d.add('paint', at(front([[0, .3], [s * 1.35, .3], [s * 1.35, -5.5], [s * 1.2, -6.2], [0, -6.2]], .2, .04))); mark(d, s * .62, -2.9, .07, 4.6); mark(d, s * .62, .1, .5, .07); d.add('paint', at(box(1.0, 3.0, .34, { c: .05 }), s * .62, -3.9, .24));
    const w = m.joint('deckw' + s, d, [[s * 1.3, 0, .2], [0, s * -178, 0]].map((v, i) => i ? [0, 0, 0] : [s * .1, -.2, .2]), [[s * 1.36, 0, 0], [0, 0, 0]], { when: [.62, .9] }); w.add('paint', at(front(s > 0 ? [[0, -.4], [.9, -1.3], [1.05, -3.8], [.4, -5.2], [0, -5.2]] : [[0, .2], [-.7, -.1], [-.7, -4.6], [-.4, -5.2], [0, -5.2]], .17, .04))); if (s > 0) mark(w, .35, -2.7, .07, 3.4, 9);
    const hl = m.joint('hull' + s, w, [[s * .42, 0, .12 + (s > 0 ? .1 : 0)], [0, 0, 0]], [[s * .42, 0, .06], [0, s * 80, 0]], { when: [.72, .96] }); hl.add('paint', at(front([[s * .04, .2], [s * -1.95, -.3], [s * -1.95, -4.6], [s * -1.5, -5.9], [s * .04, -5.9]], .1, .02))).add('second', at(front([[s * -1.6, -.4], [s * -1.95, -.5], [s * -1.95, -4.6], [s * -1.6, -5.4]], .14, .02))).add('lamp', ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => at(box(.1, .22, .13, { c: .01 }), s * -.7, -.9 - i * .55, 0)));
// two real jets are parked on each side, on their own cradles. The coat carries them nose up, the deck carries them turned towards the runway
    for (let i = 0; i < 2; i++) { const c = m.joint('pad' + (i * 2 + (s > 0 ? 1 : 0)), d, [[s * .69, -1.85 - i * 1.65, -.1], [0, 0, 0]], [[s * 1.5, -3.15 - i * 1.5, -.1], [0, 0, s * 30]], { when: [.84, 1] }); c.add('dark', at(box(.34, .5, .05, { c: .01 }), 0, .02, -.02)).add('steel', at(box(.07, .12, .12, { c: .01 }), .12, -.12, -.06), at(box(.07, .12, .12, { c: .01 }), -.12, -.12, -.06), at(box(.07, .12, .12, { c: .01 }), 0, .22, -.06)); }
    const q = J[S2(s)]; tor.add('frame', at(cylX(.32, .5), s * 1.45, 1.55, 0));
    bone(q.arm, 1.35, .3, .54); q.arm.add('paint', at(front([[s * -.35, -.5], [s * .4, -.6], [s * .55, .2], [s * .3, .5], [s * -.35, .45]], 1.05, .1), s * .04, 0, 0)); bone(q.fore, 1.35, .26, .48); q.fore.add('paint', at(box(.62, 1.0, .74, { tw: .85, td: .85 }), 0, -.65, 0)).add('second', at(box(.18, .9, .5), s * .36, -.65, 0)); for (const x of [-.12, .12]) q.fore.add('steel', at(cyl(.07, .07, 1.0, 8), x, -1.0, .46)); fist(q.hand, .5);
    bone(q.thigh, 1.9, .31, .58); q.thigh.add('paint', at(side([[-.62, .1], [.55, .1], [.62, -.6], [.55, -1.6], [-.6, -1.6]], .94, .1))).add('second', at(box(.96, .16, 1.0), 0, -1.2, .06)); bone(q.shin, 1.95, .29, .56); q.shin.add('paint', at(side([[-.6, -.1], [.55, -.1], [.6, -.8], [.5, -1.65], [-.6, -1.65]], .96, .1))).add('second', at(side([[.4, .3], [.72, .15], [.7, -.5], [.4, -.4]], .7, .06))).add('hot', at(box(.05, .1, .7), s * .49, -.6, 0), at(box(.05, .1, .7), s * .49, -.85, 0));
    q.foot.add('frame', cylX(.24, .56)).add('paint', at(side([[-.55, -.42], [.9, -.42], [.85, -.12], [.2, .26], [-.5, .18]], .9, .07))).add('second', at(box(.92, .18, .24), 0, -.3, .82));
  }
  m.parked = [0, 1, 2, 3].map(i => { const g = parkedJet(); m.named['pad' + i].g.add(g); return g; });
  const isl = m.joint('island', tor, [[-1.6, 2.42, -.3], [0, 0, 6]], [[-1.72, .1, Z - .1], [-90, 0, 0]], { when: [.5, .92], kp: [[.7, [-1.9, 1.5, -1.6]]], kr: [[.7, [-50, 0, 0]]] }); isl.add('paint', at(box(.5, .7, .95), 0, .35, 0), at(box(.42, .45, .7), 0, .9, .05)).add('lamp', at(box(.46, .1, .72, { c: .01 }), 0, .95, .06)).add('second', at(box(.5, .1, .8), 0, 1.16, .05)).add('steel', at(cyl(.05, .07, .8, 8), 0, 1.55, 0), at(box(.5, .05, .06, { c: .01 }), 0, 1.7, 0), at(box(.36, .2, .05, { c: .01 }), 0, 1.4, .1)); m.strut('islandarm', tor, [-1.0, 1.7, -.6], isl, [0, .1, 0], .24);
}


// ================= MAUL, 14 m: gorilla. Short legs, very long arms: it only has to tip forward onto its fists =================
function maul(m) {
  const T = 52, o = { hip: [1.0, -.3], leg: [1.5, 1.45], sh: [2.55, 2.0, 0], arm: [1.9, 1.95], head: [0, 2.65, .2], stance: { splay: 9, arm: 13, elbow: -18 } };
  const J = kit(m, { ...o, alt: { ...quad(o, { T, hl: 2.15, fl: .5, fa: .25, ext: .1, fh: .62, hh: .42, bf: -1, spread: 9 }), head: [[0, 1.25, .1]] } }), { pel, tor, head } = J;
  pel.add('frame', box(2.0, .8, 1.3)).add('paint', at(box(2.2, .9, .6), 0, 0, -.72), at(front(sym([[.8, .4], [.55, -.42]]), .3), 0, 0, .78)).add('second', at(box(.9, .3, .14), 0, .16, .98)); 
  tor.add('frame', at(cyl(.8, .9, 1.2, 14), 0, .1, 0)); hollow(tor, 'paint', [[1.15, .45], [1.8, 1.05], [2.0, 2.0], [1.3, 2.55]], [-1.05, -.55, .8, 1.02], .5, 1.15); pecs(tor, 'second', 1.35, 1.15, 2.2, 1.12, .3); sleeve(m, tor, 1.3, -.9, .85, 1.15, .8, .1, 'paint', null);
  for (let i = 0; i < 3; i++) tor.add('second', at(box(2.5 - i * .25, .5, .3, { tw: .88, c: .08 }), 0, .72 + i * .56, -1.12, -10)); for (const s of [1, -1]) louvres(tor, s * .4, .75, 1.04, .5, .32, 3);
  mask(m, head, 'boxer', .95); lids(m, tor, .5, 2.6, .12, 1.3);
  const h = m.joint('ape', tor, [[0, 1.55, -2.0], [180, 0, 0]], [[0, 2.78, .1], [360 - T + 4, 0, 0]], { when: [.3, .74], kp: [[.5, [0, 2.95, -1.8]]] }); m.strut('apearm', tor, [0, 2.2, -.8], h, [0, -.1, -.3], .34);
  h.add('frame', at(box(.8, .8, .8), 0, 0, -.1)).add('paint', side([[-.62, -.5], [.3, -.55], [.6, .2], [.42, .66], [.02, 1.3], [-.42, 1.05], [-.72, .3]], 1.2, .16), at(box(1.24, .24, .4, { c: .07 }), 0, .36, .52)).add('dark', at(box(.98, .3, .2, { c: .04 }), 0, .14, .52)).add('second', at(side([[.4, -.55], [.98, -.5], [1.08, -.14], [.62, .1], [.4, .05]], .84, .1))).add('dark', at(box(.13, .1, .1), .15, -.12, 1.0), at(box(.13, .1, .1), -.15, -.12, 1.0));
  for (const s of [1, -1]) h.add('eye', at(box(.2, .1, .1), s * .26, .16, .62)).add('second', at(cylX(.2, .1, 10), s * .64, .15, -.15)).add('steel', at(cyl(.07, .01, .26, 6), s * .27, -.62, .92, 180));
  m.joint('jaw', h, [[0, -.56, .1]], [[0, -.56, .1], [9, 0, 0]], { when: [.82, 1], i: [2, 0, 0, .6] }).add('second', side([[-.1, 0], [.92, .02], [.86, -.26], [.1, -.3]], .8, .07)).add('steel', at(cyl(.07, .01, .24, 6), .32, .08, .74), at(cyl(.07, .01, .24, 6), -.32, .08, .74));
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.44, .6), s * 2.05, 1.65, 0));
    bone(q.arm, 1.9, .42, .8); q.arm.add('paint', at(front([[s * -.5, -.75], [s * .5, -.95], [s * .86, .15], [s * .5, .8], [s * -.5, .7]], 1.7, .2), s * .06, 0, 0)).add('second', at(box(.78, .7, .9, { tw: 1.1, td: 1.1 }), 0, -1.35, 0));
    bone(q.fore, 1.95, .42, .84); q.fore.add('paint', at(side([[-.62, .05], [.5, .1], [.82, -.6], [.72, -1.6], [-.6, -1.6], [-.86, -.6]], 1.24, .18))).add('second', at(box(1.32, .22, 1.5), 0, -1.35, .02)); louvres(q.fore, 0, -.7, -.84, .6, .5, 3, 0, 180);
    q.hand.add('frame', cylX(.34, .8)).add('paint', at(box(1.1, .62, 1.1, { c: .12 }), 0, -.3, 0)); for (let i = 0; i < 4; i++) q.hand.add('dark', at(box(.24, .3, .5, { c: .05 }), (i - 1.5) * .27, -.46, .36)); q.hand.add('dark', at(box(.26, .4, .3), s * -.5, -.32, .42));
    bone(q.thigh, 1.5, .42, .8); q.thigh.add('paint', at(side([[-.75, .3], [.65, .4], [.85, -.4], [.6, -1.2], [-.55, -1.2], [-.85, -.4]], 1.05, .15), s * .05, 0, 0)); bone(q.shin, 1.45, .36, .72); q.shin.add('paint', at(box(.96, 1.05, 1.02, { tw: 1.1, td: 1.1 }), 0, -.72, 0)).add('second', at(box(.62, .42, .26), 0, -.05, .5)); paw(q.foot, 1.0, 1.5, 4, .42, 'paint', .08);
  }
}

// ================= SHEAR, 6 m: orchid mantis. The two swords fold down off its forearms, the coat tails cover the abdomen =================
function shear(m) {
  const T = 40, dep = 1.75, o = { hip: [.62, -.2], leg: [2.0, 2.0], sh: [1.1, 1.95, 0], arm: [1.45, 1.6], head: [0, 2.42, .06], stance: { splay: 5, arm: 13, elbow: -34 } }, hl = s => bug(s, 2.0, 2.35, 42, -38, dep);
  const J = kit(m, { ...o, alt: { pel: [null, [90, 0, 0]], tor: [[0, .5, -.05], [T - 90, 0, 0]], head: [[0, 1.2, .03]], thigh: s => [[s * .5, -.15, 0], hl(s)[0]], shin: s => [null, hl(s)[1]], foot: [null, [30, 0, 0]], arm: s => [[s * .8, 1.95, .1], [-72 - T, 0, s * 8]], fore: [null, [-84, 0, 0]], hand: [[0, -1.35, 0]] }, when: { fore: [.3, .86] } }), { pel, tor, head } = J;
  pel.add('frame', box(1.0, .6, .8)).add('paint', at(front(sym([[.5, .3], [.2, -.5]]), .2), 0, 0, .48)).add('second', at(box(1.0, .5, .22), 0, 0, -.44));
  tor.add('frame', at(cyl(.32, .4, 1.4, 10), 0, 0, 0)); hollow(tor, 'paint', [[.42, .5], [.78, 1.1], [.86, 1.85], [.58, 2.25]], [-.56, -.4, .44, .6], .38, 1.12); tor.add('second', at(front(sym([[.1, 0], [.42, .55], [.24, 1.05]]), .18, .04), 0, .95, .64)).add('hot', at(front(sym([[.03, 0], [.12, .25], [.05, .55]]), .06, .01), 0, 1.2, .75)); sleeve(m, tor, .56, -.44, .44, 1.1, .75, .05, 'paint', 'second');
  mask(m, head, 'fencer', .8); lids(m, tor, .38, 2.28, .02, .9);
  const h = m.joint('bug', tor, [[0, 1.6, -.86], [180, 0, 0]], [[0, 2.62, .02], [360 - T + 12, 0, 0]], { when: [.32, .7], kp: [[.5, [0, 2.5, -.85]]], i: [0, 5, 0, .8] }); m.strut('bugarm', tor, [0, 2.0, -.35], h, [0, -.1, -.1], .17);
  h.add('frame', at(box(.36, .5, .3), 0, .1, -.08)).add('paint', at(front(sym([[.1, -.62], [.3, -.2], [.66, .34], [.4, .58]]), .4, .07), 0, 0, .12)).add('second', at(front(sym([[.05, -.5], [.16, -.1], [.12, .34]]), .1, .02), 0, 0, .34)).add('steel', at(cyl(.02, .035, 1.3, 5), .16, 1.15, .2, 14, 0, -16), at(cyl(.02, .035, 1.3, 5), -.16, 1.15, .2, 14, 0, 16)); for (const s of [1, -1]) h.add('eye', at(turn([[0, -.3], [.17, -.2], [.23, 0], [.17, .2], [0, .3]], { n: 8 }), s * .6, .36, .12, 0, 0, s * -32));
  // abdomen, kept in a pack behind the hips
  tele(m, pel, 'abdomen', [[0, .5, -.98], [178, 0, 0]], [[0, -.15, -.05], [10, 0, 0]], { n: 6, L: .82, w: 1.15, h: .84, k: .9, c: .16, rot: [0, 3, 4, 4, 4, 4], when: [.34, .86], mats: ['paint', 'second'] });
  for (const s of [1, -1]) {
    const mw = m.joint('wing' + s, tor, [[s * .2, 1.95, -.72], [5, 0, s * 9]], [[s * .1, .5, -.6], [90 - T + 13, 0, s * 5]], { when: [.42, .84], kp: [[.62, [s * .35, 1.5, -1.0]]], i: [2, 0, 0, s] }).add('paint', at(front([[s * -.06, .1], [s * .42, .05], [s * .68, -1.2], [s * .6, -2.6], [s * .16, -3.5], [s * -.06, -3.1]], .1, .03))).add('second', at(front([[s * .3, -.9], [s * .5, -1.3], [s * .44, -2.4], [s * .26, -2.6]], .14, .02))); m.strut('wingarm' + s, tor, [s * .3, 1.2, -.35], mw, [s * .1, -.1, 0], .1);
    strider(m, 'leg' + s, pel, s, [s * .78, .2, -.3], [12, 0, s * 7], [s * .5, .3, 0], 1.75, 2.85, 46, 24, dep + .32, [-168, 0, 0], [.44, .82], ['paint', 'second'], .11);
    const q = J[S2(s)]; tor.add('frame', at(cylX(.17, .5), s * .85, 1.72, 0));
    bone(q.arm, 1.45, .18, .32); plate(q.arm, 'paint', .4, .62, .36, .32, -1.2, s * .04); bone(q.fore, 1.6, .17, .32); q.fore.add('paint', at(side([[-.2, .1], [.22, .1], [.42, -.5], [.2, -1.5], [-.2, -1.5]], .36, .05))); for (let i = 0; i < 4; i++) q.fore.add('second', at(cyl(.055, .005, .26, 5), 0, -.3 - i * .3, .36 - i * .05, 100));
    const b = m.joint('blade' + s, q.fore, [[0, -1.62, -.3], [176, 0, 0]], [[0, -1.62, -.02], [138, 0, 0]], { when: [.62, .94], kp: [[.8, [0, -1.62, -.2]]] }); b.add('frame', cylX(.16, .3)).add('second', at(side([[-.16, .1], [.2, .1], [.26, -.5], [.1, -1.6], [-.14, -2.5], [-.1, -1.2]], .16, .02))).add('steel', at(side([[.16, -.05], [.34, -.5], [.18, -1.6], [-.14, -2.6], [.06, -1.6], [.2, -.5]], .05, .005)));
    q.hand.add('frame', at(box(.26, .34, .28), 0, -.12, 0)).add('dark', at(box(.3, .1, .22), 0, -.24, .05));
    bone(q.thigh, 2, .19, .36); plate(q.thigh, 'paint', .4, .72, .34, .1, -1.6, s * .02); bone(q.shin, 2, .16, .32); plate(q.shin, 'paint', .34, .46, .28, -.02, -1.7); q.shin.add('second', at(side([[.14, .35], [.4, .12], [.3, -.45], [.14, -.3]], .28, .03))); paw(q.foot, .42, .8, 2, .34, 'second', .28);
  }
}

// ================= SPINDLE, 7 m: black widow. Eight strips of a long coat stand up as the legs, the abdomen shell shuts over the folded robot legs =================
function spindle(m) {
  const o = { hip: [.7, -.22], leg: [1.95, 1.9], sh: [1.42, 1.95, 0], arm: [1.35, 1.35], head: [0, 2.48, .08], stance: { splay: 5, arm: 13, elbow: -28 } };
  const J = kit(m, { ...o, alt: { pel: [null, [90, 0, 0]], tor: [[0, .35, 0], [-6, 0, 0]], head: [[0, 1.22, .03]], thigh: s => [[s * .42, -.3, .12], [4, 0, 0]], shin: s => [null, [168, 0, 0]], foot: [null, [70, 0, 0]], arm: s => [[s * .62, 1.85, .3], [-168, 0, s * -4]], fore: [null, [158, 0, 0]], hand: [[0, -1.0, 0]] }, when: { thigh: [.1, .6], shin: [.1, .6], foot: [.1, .56] } }), { pel, tor, head } = J;
  pel.add('frame', box(1.2, .6, .9)).add('paint', at(front(sym([[.6, .32], [.34, -.45]]), .22), 0, 0, .54)).add('second', at(front(sym([[.28, .2], [.04, 0], [.28, -.2]]), .08, .01), 0, .02, .68));
  tor.add('frame', at(cyl(.46, .54, 1.3, 12), 0, .1, 0)); hollow(tor, 'paint', [[.62, .5], [1.0, 1.05], [1.08, 1.85], [.74, 2.25]], [-.64, -.46, .5, .68], .43, 1.12); tor.add('hot', at(front(sym([[.02, -.42], [.26, -.4], [.03, 0], [.26, .4], [.02, .42]]), .08, .01), 0, 1.45, .72)); sleeve(m, tor, .72, -.54, .52, 1.1, .78, .1, 'paint', 'second');
  mask(m, head, 'opera', .85); lids(m, tor, .42, 2.28, .02, .98);
  const f = m.joint('face', tor, [[0, 2.02, .78], [0, 0, 0]], [[0, 2.38, .08], [-84, 0, 0]], { when: [.4, .74], kp: [[.58, [0, 2.75, .95]]], kr: [[.58, [-40, 0, 0]]] }); f.add('paint', at(front(sym([[.5, -.35], [.66, .05], [.44, .4]]), .26, .06))); for (const [x, y, r] of [[.11, .06, .1], [.33, .1, .07], [.14, .27, .055], [.32, .28, .05]]) for (const s of [1, -1]) f.add('eye', at(cylZ(r, r * .7, .08, 8), s * x, y, .16)); m.strut('facearm', tor, [0, 1.7, .4], f, [0, -.1, -.1], .1);
  for (const s of [1, -1]) m.joint('fang' + s, f, [[s * .2, -.3, .02], [10, 0, 0]], [[s * .2, -.3, .1], [46, 0, s * 4]], { when: [.74, .95], i: [5, 0, 0, s] }).add('paint', at(box(.24, .42, .26, { c: .05 }), 0, -.15, 0)).add('second', at(side([[-.1, -.3], [.1, -.3], [.02, -.72]], .1, .015)));
  for (const s of [1, -1]) { // abdomen halves, cupped round the back while it is a robot
    const r = s > 0 ? 1 : .92, P = [[.42, -1.75], [.95, -1.35], [1.3, -.55], [1.32, .15], [1.05, .85], [.6, 1.2]].map(([x, y]) => [x * r, y]), c = m.joint('shell' + s, pel, [[0, .75, s > 0 ? -.52 : -.42], [0, s * 90, 0]], [[0, -1.55, -.3], [0, 0, 0]], { when: [.42, .82], kp: [[.6, [s * .2, -.2, -1.1]]], kr: [[.6, [0, s * 70, 0]]] });
    c.add('paint', turn(P, { s, n: 12, th: .12, sx: .95 })); c.add('second', at(front([[0, -.05], [s * .1, -.05], [s * .42, .45], [s * .3, .55], [0, .5]], .1, .02), 0, -.3, -1.28 * r, 0, 0, 0), at(front([[0, .05], [s * .1, .05], [s * .42, -.45], [s * .3, -.55], [0, -.5]], .1, .02), 0, -.4, -1.28 * r)); if (s > 0) m.joint('spinner', c, [[0, -1.5, 0]], [[0, -1.64, 0]], { when: [.8, .95] }).add('second', at(cyl(.05, .24, .4, 8), 0, -.05, 0));
    for (let i = 0; i < 4; i++) strider(m, 'leg' + (s > 0 ? 'a' : 'b') + i, tor, s, [s * (.17 + i * .32), 1.95 - i * .06, -.86 + i * .06], [5, 0, s * (1 + i * 4)], [s * .92, 1.95 - (3 - i) * .42, 0], 2.15, 3.35, [46, 45, 43, 43][i], [-46, -16, 14, 46][i], [1.4, 1.77, 1.86, 1.73][i], [-3, 0, 0], [.3 + i * .06, .72 + i * .06], i % 2 ? ['second', 'paint'] : ['paint', 'second'], .125);
    const q = J[S2(s)]; tor.add('frame', at(cylX(.22, .5), s * 1.08, 1.65, 0));
    bone(q.arm, 1.35, .22, .42); q.arm.add('paint', at(front([[s * -.26, -.4], [s * .32, -.5], [s * .56, .3], [s * .2, .45], [s * -.26, .4]], .78, .1), s * .04, 0, 0)).add('second', at(box(.4, .4, .46), 0, -.8, 0)); bone(q.fore, 1.35, .19, .36); plate(q.fore, 'paint', .46, .56, .4, -.05, -1.1); q.hand.add('frame', at(box(.3, .28, .34), 0, -.12, 0)); for (const x of [-.12, 0, .12]) q.hand.add('steel', at(side([[-.05, 0], [.06, 0], [.12, -.36]], .06, .01), x, -.24, .04));
    bone(q.thigh, 1.95, .23, .44); plate(q.thigh, 'paint', .52, .76, .44, .08, -1.6, s * .02); bone(q.shin, 1.9, .2, .4); plate(q.shin, 'paint', .46, .56, .36, -.02, -1.6); q.shin.add('second', at(side([[.17, .32], [.44, .12], [.34, -.4], [.17, -.3]], .36, .04))); paw(q.foot, .52, .84, 2, .36, 'paint', .26);
  }
}

// ================= BALLAST, 20 m: giant tortoise. The round shield on its back rises in three steps into the shell =================
function ballast(m) {
  const o = { hip: [1.3, -.3], leg: [1.35, 1.35], sh: [2.3, 1.9, 0], arm: [1.45, 1.4], head: [0, 2.6, .2], stance: { splay: 8, arm: 12, elbow: -20 } };
  const J = kit(m, { ...o, alt: { ...quad(o, { T: 90, hl: 1.7, fl: -.25, fa: .35, ext: .45, fh: .12, hh: .42, bf: -1, spread: 0 }), thigh: s => { const [a] = ik(1.35, 1.35, 1.7, -.25, 1); return [[s * 1.55, -.45, 0], [a - 90, 0, s * 0]]; }, arm: s => { const [a] = ik(1.45, 1.4, 1.7, .35, -1); return [[s * 1.75, 1.95, 0], [a - 90, 0, 0]]; }, fore: s => { const [a, b] = ik(1.45, 1.4, 1.7, .35, -1); return [null, [b - a, 0, 0]]; }, head: [[0, 1.25, .1]], hand: [[0, -.7, 0], [0, 0, 0]] }, when: { hand: [.1, .3] } }), { pel, tor, head } = J;
  pel.add('frame', box(2.2, .8, 1.2)).add('paint', at(front(sym([[.95, .42], [.65, -.45]]), .3), 0, 0, .74), at(box(2.3, .85, .4), 0, 0, -.6), at(box(2.1, .45, 1.3), 0, -.5, -.1), at(box(2.7, .8, .5, { c: .12 }), 0, -.35, -.55)).add('second', at(box(1.0, .3, .14), 0, .1, .94));
  tor.add('frame', at(cyl(.85, .95, 1.2, 14), 0, .1, 0)); hollow(tor, 'paint', [[1.2, .45], [1.75, 1.0], [1.85, 1.95], [1.25, 2.5]], [-.8, -.5, .85, 1.12], .5, 1.15); pecs(tor, 'second', 1.2, 1.2, 2.15, 1.18, .24); sleeve(m, tor, 1.4, -.7, .95, 1.2, .8, .02, 'paint', null); for (const s of [1, -1]) louvres(tor, s * .45, .78, 1.13, .5, .34, 3);
  mask(m, head, 'wizard', .95); lids(m, tor, .5, 2.55, .14, 1.3);
  // the shield: flat rings on the back, stepping up into a dome
  const ell = g => at(g, 0, 0, 0, -90).scale(1, 1.2, 1), rim = m.joint('shell', tor, [[0, 1.1, -1.75], [0, 0, 0]], [[0, .4, -.38], [-3, 0, 0]], { when: [.36, .72] }); m.strut('shellarm', tor, [0, 1.3, -.7], rim, [0, .1, -.05], .3);
  rim.add('paint', ell(turn([[2.0, -.2], [2.62, -.1], [2.55, .12], [2.3, .5], [1.7, .5]], { n: 12 }))); for (let i = 0; i < 12; i++) { const a = (i + .5) * 30 * D; rim.add('second', at(box(.86, .3, .2, { c: .06 }), Math.sin(a) * 2.5, Math.cos(a) * 3.0, -.2, 0, 0, -a / D).translate(0, 0, 0)); }
  const mid = m.joint('shell1', rim, [[0, 0, .1]], [[0, 0, -.42]], { when: [.4, .74] }); mid.add('paint', ell(turn([[1.8, -.1], [2.22, .0], [1.6, .62], [1.0, .62]], { n: 12 }))); for (let i = 0; i < 6; i++) { const a = (i + .5) * 60 * D; mid.add('second', at(cylZ(.5, .38, .2, 6), Math.sin(a) * 1.75, Math.cos(a) * 2.1, -.42, 0, 0, 0).applyMatrix4(new THREE.Matrix4())); }
  const cap = m.joint('shell2', mid, [[0, 0, .1]], [[0, 0, -.5]], { when: [.5, .8] }); cap.add('paint', ell(turn([[1.1, -.1], [1.5, .0], [.9, .42], [.001, .5]], { n: 12 }))).add('second', at(cylZ(.36, .5, .2, 6), 0, .62, -.38), at(cylZ(.36, .5, .2, 6), 0, -.62, -.38));
  const N = tele(m, tor, 'neck', [[0, 1.3, -1.2], [0, 0, 0]], [[0, 1.9, -.15], [-14, 0, 0]], { n: 3, L: .95, w: 1.0, h: .78, k: .88, dir: 1, rot: [0, -14, -8], when: [.36, .8], sway: .8, mats: ['paint', 'second'] });
  const h = m.joint('tort', N[2], [[0, .5, 0], [92, 0, 0]], [[0, .92, 0], [-58, 0, 0]], { when: [.56, .92], i: [1.5, 3, 0, 1] }); h.add('frame', cylX(.26, .5)).add('paint', side([[-.5, -.3], [.55, -.34], [.72, -.1], [.62, .3], [.3, .58], [-.4, .5]], .98, .14)).add('second', at(side([[.4, -.36], [1.02, -.42], [.96, .04], [.6, .26]], .6, .07)), at(box(.8, .12, .5), 0, .5, -.05, 10)); for (const s of [1, -1]) h.add('eye', at(box(.06, .15, .22), s * .5, .14, .34)); m.joint('jaw', h, [[0, -.32, .1]], [[0, -.32, .1], [12, 0, 0]], { when: [.84, 1], i: [2, 0, 0] }).add('second', side([[-.2, .02], [.82, .0], [.72, -.2], [-.1, -.2]], .56, .05));
  m.joint('tail', pel, [[0, .0, -.75], [168, 0, 0]], [[0, -.35, -.1], [-24, 0, 0]], { when: [.5, .84] }).add('paint', at(side([[-.24, .1], [.24, .1], [.06, -1.5], [-.06, -1.5]], .44, .06)));
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.42, .6), s * 1.9, 1.55, 0));
    bone(q.arm, 1.45, .4, .76); q.arm.add('paint', at(front([[s * -.46, -.7], [s * .5, -.85], [s * .82, .15], [s * .45, .7], [s * -.46, .62]], 1.5, .18), s * .06, 0, 0)).add('second', at(box(.9, .2, 1.56), s * .1, -.6, 0));
    bone(q.fore, 1.3, .38, .74); q.fore.add('paint', at(box(1.12, 1.25, 1.2, { tw: .88, td: .88 }), 0, -.75, 0)).add('second', at(box(1.18, .2, 1.26), 0, -.85, 0)); nails(q.fore, 1.0, -1.26, .62, 4, 'steel'); q.hand.add('frame', at(box(.4, .5, .4), 0, .1, 0)); fist(q.hand, .66);
    bone(q.thigh, 1.35, .4, .8); q.thigh.add('paint', at(side([[-.75, .35], [.65, .4], [.8, -.4], [.6, -1.1], [-.6, -1.1], [-.85, -.4]], 1.1, .15), s * .05, 0, 0)); bone(q.shin, 1.35, .38, .78); q.shin.add('paint', at(box(1.1, 1.0, 1.16, { tw: .9, td: .9 }), 0, -.76, 0)).add('second', at(box(.7, .42, .28), 0, -.02, .5)); q.foot.add('frame', cylX(.3, .8)).add('paint', at(box(1.16, .46, 1.4, { tw: .92, td: .88 }), 0, -.2, .08)); nails(q.foot, 1.05, -.3, .8, 4, 'steel');
  }
}

// ================= AWL, 3 m: giant hornet. The spear on its back slides down the abdomen until only the point shows =================
function awl(m) {
  m.lift = t => 1.5 * m.k * Math.pow(Math.max(0, (t - .55) / .45), 1.3);
  const o = { hip: [.5, -.2], leg: [1.95, 1.95], sh: [1.15, 1.9, 0], arm: [1.4, 1.45], head: [0, 2.4, .08], stance: { splay: 5, arm: 14, elbow: -36 } }, hl = s => bug(s, 1.95, 2.2, 24, -46, 1.95), al = s => bug(s, 1.4, 1.8, 26, 36, 1.6);
  const J = kit(m, { ...o, alt: { pel: [null, [74, 0, 0]], tor: [[0, .3, 0], [10, 0, 0]], head: [[0, 1.2, .04]], thigh: s => [[s * .42, .1, .15], hl(s)[0]], shin: s => [null, hl(s)[1]], foot: [null, [34, 0, 0]], arm: s => [[s * .72, 1.8, .2], al(s)[0]], fore: s => [null, al(s)[1]], hand: [null, [24, 0, 0]] } }), { pel, tor, head } = J;
  pel.add('frame', box(.8, .5, .7)).add('second', at(front(sym([[.42, .28], [.16, -.42]]), .18), 0, 0, .42)).add('paint', at(box(.8, .4, .18), 0, .02, -.38));
  tor.add('frame', at(cyl(.3, .38, 1.3, 10), 0, .05, 0)); hollow(tor, 'second', [[.46, .55], [.82, 1.1], [.88, 1.8], [.6, 2.2]], [-.62, -.42, .46, .64], .38, 1.12); pecs(tor, 'paint', .6, 1.15, 1.95, .7, .18); tor.add('hot', at(front(sym([[.03, 0], [.13, .2], [.03, .4]]), .06, .01), 0, .72, .68)); sleeve(m, tor, .54, -.46, .46, 1.0, .8, .15, 'paint', 'second');
  mask(m, head, 'beekeeper', .8); lids(m, tor, .38, 2.23, .02, .92, [.22, .38], 'second', 'paint');
  const h = m.joint('bug', tor, [[0, 1.5, -1.0], [180, 0, 0]], [[0, 2.36, .12], [292, 0, 0]], { when: [.3, .66], kp: [[.48, [0, 2.5, -.95]]] }); m.strut('bugarm', tor, [0, 1.95, -.35], h, [0, -.05, -.1], .17);
  h.add('frame', at(box(.5, .5, .36), 0, 0, -.1)).add('paint', at(front(sym([[.3, -.55], [.56, -.1], [.5, .42], [.24, .6]]), .5, .1), 0, 0, .1)).add('second', at(front(sym([[.16, -.4], [.26, 0], [.14, .4]]), .1, .02), 0, 0, .36)); for (const s of [1, -1]) { h.add('eye', at(turn([[0, -.34], [.14, -.22], [.18, 0], [.14, .22], [0, .34]], { n: 8 }), s * .52, .1, .16, 0, 0, s * -12)).add('second', at(cyl(.035, .025, .7, 6), s * .2, .8, .3, 40, 0, s * -20), at(cyl(.035, .03, .6, 6), s * .36, 1.1, .78, 95, 0, s * -20)); m.joint('jaw' + s, h, [[s * .2, -.5, .18], [0, 0, s * -6]], [[s * .2, -.5, .18], [0, 0, s * 12]], { when: [.8, 1], i: [0, 0, s * 6] }).add('second', front([[s * -.12, .06], [s * .16, .06], [s * .12, -.3], [s * -.12, -.46], [s * -.02, -.2]], .16, .02)); }
  tele(m, pel, 'abdomen', [[0, .55, -1.02], [178, 0, 0]], [[0, -.1, .0], [-14, 0, 0]], { n: 6, L: .74, w: 1.3, h: 1.16, k: .87, c: .2, rot: [0, 2, 0, -2, -4, -5], when: [.32, .84], mats: ['paint', 'second'] });
  m.joint('spear', tor, [[.44, .1, -.98], [0, 0, 0]], [[0, -.6, .0], [0, 0, 0]], { when: [.3, .6] }).add('steel', at(cyl(.06, .06, 2.5, 8), 0, 1.25, 0)).add('second', at(cyl(.1, .1, .3, 8), 0, .1, 0)); const st = m.named.abdomen5; const sg = m.joint('sting', st, [[.44, -2.3, .02], [0, 0, 0]], [[0, -.52, 0], [-6, 0, 0]], { when: [.3, .8] }).add('second', at(cyl(.12, .1, .2, 8), 0, -.05, 0)).add('steel', at(side([[-.12, -.05], [.12, -.05], [.2, -.4], [0, -1.35], [-.2, -.4]], .1, .02))); m.strut('stingarm', st, [0, -.25, 0], sg, [0, -.1, 0], .09);
  for (const s of [1, -1]) {
    [[2.9, .74, 76, 0], [2.2, .6, 52, -.16]].forEach(([L, w, a, y], i) => { const g = m.joint('wing' + (i ? 'b' : 'a') + s, tor, [[s * (.24 + i * .1), 1.85 + y, -.7 - i * .06], [6, 0, s * (10 - i * 6)]], [[s * .42, 1.75 + y * 2, -.62], [4, 0, s * a]], { when: [.46 + i * .04, .8 + i * .04], i: [2, 0, 0, s + i] }); g.add('frame', cylZ(.1, .1, .16, 8)).add('steel', at(front([[s * -.05, .05], [s * .04, .05], [s * .04, -L], [s * -.05, -L * .9]], .06, .01))).add('lamp', at(front([[s * -.04, -.1], [s * -w * .7, -L * .35], [s * -w, -L * .75], [s * -w * .5, -L * 1.02], [s * -.02, -L * .96]], .025, .005))); for (let k = 0; k < 3; k++) g.add('second', at(front([[s * -.03, -L * (.2 + k * .22)], [s * -w * .85, -L * (.5 + k * .18)], [s * -w * .85, -L * (.52 + k * .18)], [s * -.03, -L * (.23 + k * .22)]], .045, .005))); });
    strider(m, 'leg' + s, tor, s, [s * .72, .75, -.3], [14, 0, s * 8], [s * .7, 1.1, .25], 1.4, 1.9, 20, -4, 1.75, [-168, 0, 0], [.42, .78], ['second', 'paint'], .09);
    const q = J[S2(s)]; tor.add('frame', at(cylX(.18, .4), s * .9, 1.62, 0));
    bone(q.arm, 1.4, .17, .32); q.arm.add('paint', at(front([[s * -.2, -.35], [s * .28, -.42], [s * .46, .25], [s * .16, .38], [s * -.2, .32]], .62, .08), s * .04, 0, 0)).add('second', at(box(.3, .5, .34), 0, -.78, 0)); bone(q.fore, 1.45, .15, .28); plate(q.fore, 'paint', .36, .46, .3, -.05, -1.2); q.hand.add('frame', at(box(.24, .26, .26), 0, -.1, 0)); for (const x of [-.09, .09]) q.hand.add('steel', at(side([[-.05, 0], [.06, 0], [.1, -.3]], .06, .01), x, -.2, .03));
    bone(q.thigh, 1.95, .18, .34); plate(q.thigh, 'paint', .4, .66, .32, .1, -1.6, s * .02); bone(q.shin, 1.95, .16, .3); plate(q.shin, 'second', .34, .44, .26, -.02, -1.65); q.shin.add('paint', at(side([[.14, .32], [.36, .12], [.28, -.4], [.14, -.3]], .26, .03))); paw(q.foot, .4, .72, 2, .32, 'second', .26);
  }
  m.fx = (t, time) => { const k = Math.max(0, (t - .9) / .1); if (k) for (const s of [1, -1]) for (const w of ['a', 'b']) m.named['wing' + w + s].g.rotateY(s * Math.sin(time * 55 + (w === 'b' ? .6 : 0)) * .5 * k); };
}

// ================= BRAZIER, 12 m: eagle. A cape of long feathers opens blade by blade into the wings =================
function brazier(m) {
  m.lift = t => 2.6 * m.k * Math.pow(Math.max(0, (t - .5) / .5), 1.3);
  const o = { hip: [.75, -.22], leg: [1.9, 1.95], sh: [1.6, 1.95, 0], arm: [1.35, 1.35], head: [0, 2.5, .1], stance: { splay: 5, arm: 12, elbow: -26 } };
  const J = kit(m, { ...o, alt: { pel: [null, [82, 0, 0]], tor: [[0, .35, 0], null], head: [[0, 1.25, .04]], thigh: s => [[s * .55, .05, .25], [-34, 0, 0]], shin: [null, [58, 0, 0]], foot: [null, [-88, 0, 0]], arm: s => [[s * .95, 1.7, .25], [2, 0, 0]], fore: [[0, -1.2, .42], [-176, 0, 0]], hand: [[0, -.8, 0]] }, when: { arm: [.1, .56], fore: [.16, .6] } }), { pel, tor, head } = J;
  pel.add('frame', box(1.2, .65, .95)).add('second', at(front(sym([[.55, .3], [.3, -.1], [.04, -.6]]), .22), 0, 0, .56)).add('paint', at(box(1.4, .6, .3), 0, .02, -.52));
  tor.add('frame', at(cyl(.52, .6, 1.3, 12), 0, .1, 0)); hollow(tor, 'paint', [[.72, .5], [1.12, 1.05], [1.2, 1.85], [.82, 2.28]], [-.72, -.48, .54, .74], .45, 1.12); for (let i = 0; i < 4; i++) for (const s of [1, -1]) tor.add('second', at(front([[s * .04, 0], [s * (.75 - i * .13), .16], [s * (.7 - i * .13), .36], [s * .04, .12]], .14, .03), 0, 1.8 - i * .3, .8 - i * .02)); tor.add('hot', at(front(sym([[.03, 0], [.13, .22], [.04, .5]]), .08, .01), 0, 1.75, .88)); sleeve(m, tor, .82, -.6, .56, 1.1, .8, .1, 'paint', 'second');
  mask(m, head, 'feathers', .88); lids(m, tor, .45, 2.32, .04, 1.05);
  const X = g => g.scale(1.15, 1.15, 1.15), h = m.joint('eagle', tor, [[0, 1.45, -1.3], [180, 0, 0]], [[0, 2.42, .0], [284, 0, 0]], { when: [.3, .68], kp: [[.48, [0, 3.0, -1.4]]], i: [0, 4, 0, .6] }); m.strut('eaglearm', tor, [0, 2.0, -.45], h, [0, -.1, -.15], .14);
  h.add('frame', X(at(box(.6, .6, .6), 0, 0, -.1))).add('second', X(side([[-.75, -.42], [.3, -.42], [.62, -.1], [.6, .3], [.2, .52], [-.6, .4]], .8, .13)), X(at(side([[-.5, .3], [.1, .5], [-.9, .62]], .5, .04)))).add('steel', X(at(side([[.5, -.24], [.62, .3], [1.0, .26], [1.22, -.02], [1.2, -.42], [1.02, -.16]], .32, .05)))).add('paint', X(at(box(.94, .1, .5), 0, .3, .3, 14))); for (const s of [1, -1]) h.add('eye', X(at(box(.05, .13, .2), s * .41, .15, .36)));
  m.joint('jaw', h, [[0, -.28, .45]], [[0, -.28, .45], [16, 0, 0]], { when: [.84, 1], i: [4, 0, 0, .3] }).add('steel', at(side([[0, .02], [.72, .0], [.6, -.16], [0, -.18]], .28, .03)));
  for (let i = 0; i < 5; i++) feather(m.joint('tailf' + i, pel, [[(i - 2) * .22, .1, -.74 - Math.abs(i - 2) * .05], [3, 0, (i - 2) * 5]], [[(i - 2) * .2, -.3, -.3 + Math.abs(i - 2) * .04], [6, 0, (i - 2) * 15]], { when: [.5, .84], i: [1.5, 0, 0, i] }), 2.5 - Math.abs(i - 2) * .18, .56, 'paint', 'second', .09);
  for (const s of [1, -1]) {
    const wa = m.joint('wing' + s, tor, [[s * .4, 2.05, -.86], [4, 0, s * 6]], [[s * .85, 1.75, -.62], [0, s * -6, s * 98]], { when: [.4, .8], i: [1, 0, 0, s] }); wa.add('frame', cylZ(.2, .2, .3, 10), at(box(.26, 2.0, .24), 0, -1.0, 0)).add('paint', at(front([[s * -.22, .2], [s * .34, .15], [s * .3, -1.2], [s * .16, -2.05], [s * -.24, -2.05], [s * -.3, -.8]], .3, .06), 0, 0, -.05));
    const wb = m.joint('wingb' + s, wa, [[0, -2.0, 0], [-3, 0, s * -2]], [[0, -2.0, 0], [0, s * 4, s * -20]], { when: [.5, .88] }); wb.add('frame', cylZ(.16, .16, .28, 10), at(box(.2, 1.8, .2), 0, -.9, 0)).add('paint', at(front([[s * -.2, .1], [s * .2, .12], [s * .16, -1.2], [s * .02, -1.9], [s * -.18, -1.9]], .24, .05), 0, 0, -.04));
    for (let i = 0; i < 5; i++) feather(m.joint('fa' + s + i, wa, [[s * (-.12 + i * .1), -.2 - i * .05, .12 + i * .035], [0, 0, s * (i - 2) * 3]], [[0, -.25 - i * .42, .08 + i * .02], [0, 0, s * (-94 + i * 2)]], { when: [.48 + i * .03, .84 + i * .02] }), 2.0 + i * .06, .6, i % 2 ? 'paint' : 'paint', 'second', .06);
    for (let i = 0; i < 7; i++) feather(m.joint('fb' + s + i, wb, [[s * (-.18 + i * .06), -.05 - i * .03, .1 + i * .035], [0, 0, s * (i - 3) * 2.5]], [[0, -.15 - i * .28, .08 + i * .02], [0, 0, s * (-84 + i * 13)]], { when: [.56 + i * .025, .9 + i * .015] }), 2.25 + i * .13, .5, 'paint', 'second', .055);
    const q = J[S2(s)]; tor.add('frame', at(cylX(.28, .5), s * 1.28, 1.62, 0));
    bone(q.arm, 1.35, .26, .48); q.arm.add('paint', at(front([[s * -.28, -.45], [s * .36, -.55], [s * .6, .3], [s * .22, .5], [s * -.28, .44]], .9, .11), s * .04, 0, 0)); for (let i = 0; i < 3; i++) q.arm.add('second', at(front([[0, .1], [s * .34, .06 - i * .02], [s * .3, -.2], [0, -.12]], .7 - i * .1, .03), s * .2, .22 - i * .28, 0)); bone(q.fore, 1.35, .22, .42); plate(q.fore, 'paint', .52, .62, .44, -.05, -1.1); q.fore.add('second', at(box(.56, .16, .6), 0, -.95, 0)); fist(q.hand, .4);
    bone(q.thigh, 1.9, .27, .5); q.thigh.add('paint', at(side([[-.5, .2], [.45, .2], [.56, -.5], [.3, -1.5], [-.3, -1.5], [-.6, -.5]], .72, .1), s * .03, 0, 0)); bone(q.shin, 1.95, .22, .42); plate(q.shin, 'second', .48, .56, .36, -.05, -1.65); q.shin.add('paint', at(side([[.2, .34], [.5, .14], [.38, -.42], [.2, -.3]], .42, .04))); paw(q.foot, .66, 1.0, 3, .4, 'second', .44);
  }
  m.fx = (t, time) => { const k = Math.max(0, (t - .9) / .1), a = Math.sin(time * 2.6) * .2 * k; if (k) for (const s of [1, -1]) { m.named['wing' + s].g.rotateX(0); m.named['wing' + s].g.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), s * a)); } };
}


// ================= GIRDER, 22 m: stegosaurus. The back plates lie flat as scale armour, then stand up one after another =================
function girder(m) {
  const T = 107, o = { hip: [1.15, -.3], leg: [1.95, 1.85], sh: [2.15, 1.95, 0], arm: [1.3, 1.25], head: [0, 2.65, .15], stance: { splay: 6, arm: 11, elbow: -20 } };
  const J = kit(m, { ...o, alt: { ...quad(o, { T, hl: 2.95, fl: .1, fa: .1, ext: .4, fh: .1, hh: .42, bf: -1 }), head: [[0, 1.28, .1]], hand: [[0, -.7, 0], [0, 0, 0]] }, when: { hand: [.1, .3] } }), { pel, tor, head } = J;
  pel.add('frame', box(2.0, .85, 1.3)).add('paint', at(front(sym([[.9, .42], [.6, -.48]]), .3), 0, 0, .76), at(box(2.3, 1.0, .55), 0, 0, -.74), at(box(1.1, .4, 1.4), 0, -.5, 0)).add('second', at(front(sym([[.42, .24], [.2, -.22]]), .14), 0, 0, .96));
  tor.add('frame', at(cyl(.75, .85, 1.2, 14), 0, .1, 0)); hollow(tor, 'paint', [[1.1, .45], [1.62, 1.0], [1.68, 1.95], [1.1, 2.5]], [-1.0, -.55, .8, 1.05], .5, 1.15); sleeve(m, tor, 1.3, -.88, .85, 1.25, .8, .02, 'paint', 'second'); for (const s of [1, -1]) { louvres(tor, s * 1.18, 1.5, 1.07, .42, .7, 4); tor.add('paint', at(side([[-.5, .5], [.8, .5], [.7, 1.5], [-.4, 1.7]], .2, .04), s * 1.62, 0, 0)); }
  mask(m, head, 'gladiator', .95); lids(m, tor, .5, 2.55, .12, 1.3);
  // plates: a joint each. Robot: flat on the back like shingles
  const pl = (name, par, s, y, z, L, w, i, rz = 0) => { const p = m.joint(name, par, [[s * .1, y, z], [0, s * -86, 0]], [[s * .26, y + .12 * s, z], [0, s * -9, 0]], { when: [.5 + i * .045, .66 + i * .045], kp: null ?? undefined }); p.add('frame', at(box(.14, w * .5, .2), 0, 0, 0)).add('second', at(side([[.05, -w * .3], [.05, w * .3], [-L * .45, w * .55], [-L, w * .08], [-L * .5, -w * .55]], .13, .03))).add('paint', at(side([[-L * .12, -w * .18], [-L * .12, w * .18], [-L * .45, w * .3], [-L * .72, w * .05], [-L * .45, -w * .3]], .18, .02))); };
  for (const s of [1, -1]) [[2.35, .95, .85], [1.7, 1.3, 1.05], [1.02, 1.55, 1.15]].forEach(([y, L, w], i) => pl('plate' + s + i, tor, s, y, -1.05 - i * .03, L, w, i + (s < 0 ? .5 : 0)));
  const N = tele(m, tor, 'neck', [[0, 1.6, .45], [0, 0, 0]], [[0, 2.15, .2], [2, 0, 0]], { n: 2, L: .95, w: 1.0, h: .85, k: .84, dir: 1, rot: [0, 6], when: [.4, .72], sway: 0 });
  const h = m.joint('beak', tor, [[0, 2.02, 1.32], [86, 0, 0]], [[0, 3.8, .5], [-T + 16, 0, 0]], { when: [.3, .68], kp: [[.48, [0, 2.75, 1.55]]], kr: [[.48, [-20, 0, 0]]], i: [0, 3, 0, .5] }); m.strut('beakarm', tor, [0, 2.0, .6], h, [0, 0, .05], .26);
  h.add('frame', cylX(.22, .4)).add('paint', side([[-.4, -.28], [.5, -.32], [1.05, -.22], [1.05, .02], [.5, .4], [-.35, .42]], .7, .1)).add('second', at(side([[.8, -.34], [1.35, -.4], [1.38, -.12], [1.0, .1]], .44, .05)), at(box(.5, .1, .5), 0, .4, .02, 8)); for (const s of [1, -1]) h.add('eye', at(box(.05, .12, .2), s * .36, .14, .42));
  const K = tele(m, pel, 'tail', [[0, .15, -1.62], [178, 0, 0]], [[0, -.05, -.2], [-T + 86, 0, 0]], { n: 7, L: 1.15, w: 1.35, h: 1.15, k: .8, rot: [0, 5, 6, 4, 2, 0, -2], when: [.34, .86] });
  for (const s of [1, -1]) { [[1, 1.3, 1.0], [2, 1.05, .85], [3, .8, .7], [4, .55, .5]].forEach(([n, L, w], i) => { const q = .8 ** n; const p = m.joint('tplate' + s + n, K[n], [[s * .08, -.5 - s * .08, -.45 * q], [0, s * -88, 0]], [[s * .16, -.45 - s * .14, -.5 * q], [0, s * -9, 0]], { when: [.72 + i * .05, .86 + i * .04] }), S = q * .8; p.add('second', at(side([[.05, -w * .3], [.05, w * .3], [-L * .45, w * .55], [-L, w * .08], [-L * .5, -w * .55]].map(([a, b]) => [a * .8, b * .8]), .1, .02))); });
    for (let i = 0; i < 2; i++) m.joint('spike' + s + i, K[6], [[s * .08, -.5 - i * .35, -.02], [170, 0, 0]], [[s * .1, -.5 - i * .35, -.04], [34, 0, s * 62]], { when: [.84, 1] }).add('steel', at(cyl(.13, .01, 1.5, 7), 0, -.72, 0, 180)); }
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.36, .5), s * 1.75, 1.6, 0));
    bone(q.arm, 1.3, .34, .66); q.arm.add('paint', at(front([[s * -.4, -.55], [s * .46, -.7], [s * .74, .18], [s * .36, .62], [s * -.4, .54]], 1.35, .16), s * .06, 0, 0)).add('second', at(front([[s * .1, .3], [s * .5, .22], [s * .95, .9], [s * .3, .62]], .18, .03), s * .1, 0, -.2), at(front([[s * .1, .3], [s * .5, .22], [s * .85, .8], [s * .3, .6]], .18, .03), s * .1, 0, .25)); q.arm.add('paint', at(box(.62, .5, .7), 0, -.86, 0));
    bone(q.fore, 1.15, .32, .62); q.fore.add('paint', at(box(.92, 1.1, 1.0, { tw: .86, td: .86 }), 0, -.62, 0)).add('second', at(box(.98, .18, 1.06), 0, -.8, 0)); nails(q.fore, .8, -1.06, .52, 3, 'steel'); q.hand.add('frame', at(box(.36, .5, .36), 0, .1, 0)); fist(q.hand, .56);
    bone(q.thigh, 1.95, .4, .76); q.thigh.add('paint', at(side([[-.85, .35], [.65, .45], [.9, -.4], [.55, -1.55], [-.5, -1.55], [-1.0, -.4]], 1.05, .15), s * .06, 0, 0)).add('second', at(front([[s * -.05, -.1], [s * .1, -.1], [s * .1, -1.0], [s * -.05, -1.0]], .5, .03), s * .56, 0, 0)); bone(q.shin, 1.85, .34, .7); q.shin.add('paint', at(box(.95, 1.35, 1.02, { tw: .84, td: .86 }), 0, -.95, 0)).add('second', at(side([[.2, .4], [.68, .2], [.58, -.45], [.2, -.4]], .62, .07))); paw(q.foot, 1.05, 1.2, 3, .42, 'paint', .1);
  }
}

// ================= BILLET, 10 m: ankylosaurus. Its hammer never leaves the tail: the handle is the folded tail =================
function billet(m) {
  const T = 93, o = { hip: [1.35, -.3], leg: [1.4, 1.35], sh: [2.35, 1.9, 0], arm: [1.35, 1.3], head: [0, 2.6, .2], stance: { splay: 9, arm: 12, elbow: -22 } };
  const J = kit(m, { ...o, alt: { ...quad(o, { T, hl: 1.72, fl: 0, fa: .15, ext: .4, fh: .1, hh: .23, bf: -1, spread: 6 }), head: [[0, 1.25, .1]], hand: [[0, -.65, 0], [0, 0, 0]] }, when: { hand: [.1, .3] } }), { pel, tor, head } = J;
  pel.add('frame', box(2.2, .8, 1.3)).add('paint', at(front(sym([[1.0, .42], [.7, -.45]]), .3), 0, 0, .76)).add('second', at(box(2.5, .9, .5), 0, 0, -.72), at(front(sym([[.5, .2], [.3, -.2]]), .14), 0, 0, .95));
  tor.add('frame', at(cyl(.85, .95, 1.2, 14), 0, .1, 0)); hollow(tor, 'paint', [[1.2, .45], [1.78, 1.0], [1.85, 1.95], [1.25, 2.5]], [-.95, -.5, .85, 1.12], .5, 1.15); sleeve(m, tor, 1.42, -.85, .95, 1.2, .8, .04, 'paint', null); pecs(tor, 'second', 1.15, 1.25, 2.1, 1.18, .22); for (const s of [1, -1]) louvres(tor, s * .5, .8, 1.12, .5, .34, 3);
  mask(m, head, 'wrestler', .98); lids(m, tor, .5, 2.55, .14, 1.3);
  // carapace: two halves stacked on the back, sliding apart to make the wide flat body, spikes folding out along the edge
  for (const s of [1, -1]) {
    const z = s > 0 ? -1.12 : -1.36, c = m.joint('shell' + s, tor, [[s * .55, 1.05, z], [0, s * 6, 0]], [[s * .98, .62, -1.0], [0, s * 13, 0]], { when: [.4, .72] }); c.add('paint', at(front([[s * -.95, 1.35], [s * .45, 1.3], [s * .85, .5], [s * .85, -1.2], [s * .5, -2.1], [s * -.95, -2.2]], .24, .08))); m.strut('shellarm' + s, tor, [s * .5, 1.2, -.4], c, [s * -.2, .1, .05], .18);
    for (let r = 0; r < 5; r++) for (const x of [-.55, .1]) c.add('second', at(turn([[.27, 0], [.2, .13], [.02, .26]], { n: 6 }), s * x, 1.0 - r * .7, -.1, -90));
    for (let i = 0; i < 5; i++) m.joint('spike' + s + i, c, [[s * .72, .95 - i * .68, .02], [0, 0, s * 6]], [[s * .78, .95 - i * .68, .04], [0, 0, s * (112 - i * 14)]], { when: [.64 + i * .04, .8 + i * .04] }).add('second', at(side([[-.18, .1], [.18, .1], [.02, -.85]], .3, .04)));
  }
  const h = m.joint('beak', tor, [[0, 1.98, 1.36], [86, 0, 0]], [[0, 2.72, .1], [-T + 2, 0, 0]], { when: [.32, .7], kp: [[.5, [0, 2.75, 1.6]]], kr: [[.5, [-20, 0, 0]]], i: [0, 3, 0, .5] }); m.strut('beakarm', tor, [0, 1.8, .7], h, [0, 0, .05], .28);
  h.add('frame', at(box(.8, .6, .4), 0, 0, -.05)).add('paint', side([[-.3, -.4], [.7, -.42], [1.05, -.2], [.9, .28], [.3, .5], [-.3, .5]], 1.15, .14)).add('second', at(side([[.72, -.46], [1.25, -.48], [1.25, -.1], [.95, .1]], .7, .07)), at(box(.9, .12, .6), 0, .5, .1, 10)); for (const s of [1, -1]) h.add('eye', at(box(.06, .13, .22), s * .59, .08, .55)).add('second', at(cyl(.17, .01, .6, 6), s * .72, .36, -.1, 0, 0, s * -62), at(cyl(.15, .01, .5, 6), s * .7, -.22, .1, 0, 0, s * -100));
  const K = tele(m, pel, 'tail', [[.55, .3, -1.72], [178, 0, 0]], [[0, .05, -.3], [2, 0, 0]], { n: 6, L: 1.05, w: 1.3, h: .8, k: .76, rot: [0, -4, -3, 1, 3, 4], when: [.34, .86], mats: ['paint', 'second'] });
  m.joint('club', K[5], [[0, -2.25, 0], [0, 0, 0]], [[0, -1.2, 0], [6, 0, 0]], { when: [.3, .86] }).add('frame', at(cyl(.15, .15, 1.6, 10), 0, .7, 0)).add('steel', at(box(1.35, .72, .82, { c: .14 }), 0, -.15, 0)).add('second', at(cylX(.5, .22, 8), .72, -.15, 0), at(cylX(.5, .22, 8), -.72, -.15, 0), at(box(.5, .84, .94, { c: .08 }), 0, -.15, 0)).add('hot', at(cylX(.2, 1.72, 8), 0, -.15, 0));
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.42, .6), s * 1.92, 1.55, 0));
    bone(q.arm, 1.35, .38, .74); q.arm.add('paint', at(front([[s * -.44, -.6], [s * .5, -.75], [s * .8, .15], [s * .42, .66], [s * -.44, .58]], 1.45, .18), s * .06, 0, 0)); for (const z of [-.4, .4]) q.arm.add('second', at(cyl(.2, .01, .55, 6), s * .72, .42, z, 0, 0, s * -48)); q.arm.add('paint', at(box(.7, .5, .78), 0, -.92, 0));
    bone(q.fore, 1.2, .36, .72); q.fore.add('second', at(box(1.05, 1.15, 1.12, { tw: .88, td: .88 }), 0, -.66, 0)).add('paint', at(box(1.12, .26, 1.18), 0, -.75, 0)); nails(q.fore, .92, -1.1, .58, 4, 'steel'); q.hand.add('frame', at(box(.4, .5, .4), 0, .1, 0)); fist(q.hand, .66);
    bone(q.thigh, 1.4, .4, .78); q.thigh.add('paint', at(side([[-.75, .35], [.65, .4], [.82, -.4], [.55, -1.1], [-.55, -1.1], [-.88, -.4]], 1.08, .15), s * .05, 0, 0)); bone(q.shin, 1.35, .36, .74); q.shin.add('second', at(box(1.02, .98, 1.08, { tw: .88, td: .88 }), 0, -.76, 0)).add('paint', at(box(.64, .4, .26), 0, 0, .48)); paw(q.foot, 1.08, 1.2, 4, .42, 'paint', .08);
  }
}

// ================= CHISEL, 4 m: raptor. Folds during one jump, so everything moves at once =================
function chisel(m) {
  const T = 78, o = { hip: [.58, -.2], leg: [1.85, 1.95], sh: [1.18, 1.95, 0], arm: [1.25, 1.3], head: [0, 2.42, .06], stance: { splay: 6, arm: 13, elbow: -34 } }, [t1, t2] = ik(1.85, 1.95, 2.75, .15, 1);
  m.lift = t => 1.5 * m.k * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - .3) / .46)));
  const J = kit(m, { ...o, alt: { pel: [null, [T, 0, 0]], tor: [[0, .5, 0], [-8, 0, 0]], head: [[0, 1.2, .03]], thigh: s => [[s * .56, -.05, .1], [t1 - T, 0, s * 4]], shin: [null, [t2 - t1, 0, 0]], foot: [null, [-t2 + 4, 0, 0]], arm: s => [[s * .8, 1.75, .3], [-T + 40, 0, s * 8]], fore: [null, [-82, 0, 0]], hand: s => [null, [48, 0, 0]] }, when: { pel: [.3, .7], tor: [.3, .7], thigh: [.06, .72], shin: [.06, .72], arm: [.28, .74], fore: [.28, .78], hand: [.3, .8] }, mid: { thigh: s => ({ kr: [[.18, [-48, 0, s * 5]], [.42, [-74, 0, s * 5]]] }), shin: { kr: [[.18, [84, 0, 0]], [.42, [104, 0, 0]]] }, foot: { kr: [[.18, [-36, 0, 0]], [.42, [10, 0, 0]]] } } }), { pel, tor, head } = J;
  pel.add('frame', box(.95, .55, .8)).add('paint', at(front(sym([[.46, .3], [.18, -.46]]), .2), 0, 0, .48), at(box(1.0, .5, .3), 0, 0, -.42)).add('second', at(front(sym([[.2, .2], [.06, -.2]]), .08, .02), 0, .04, .6));
  tor.add('frame', at(cyl(.34, .42, 1.3, 10), 0, .05, 0)); hollow(tor, 'paint', [[.46, .5], [.82, 1.08], [.9, 1.85], [.6, 2.24]], [-.6, -.42, .46, .62], .38, 1.12); sleeve(m, tor, .56, -.48, .48, 1.0, .8, .14, 'paint', 'second'); for (let i = 0; i < 3; i++) for (const s of [1, -1]) tor.add('second', at(front([[s * .3, 0], [s * .84, .16], [s * .84, .3], [s * .36, .13]], .1, .02), 0, 1.0 + i * .34, -.58), at(front([[s * .3, 0], [s * .78, .16], [s * .78, .3], [s * .36, .13]], .1, .02), 0, 1.05 + i * .34, .6)); tor.add('hot', at(cylZ(.14, .14, .1, 6), 0, 1.5, .66));
  mask(m, head, 'cowboy', .84); lids(m, tor, .38, 2.27, .02, .9);
  const N = tele(m, tor, 'neck', [[0, 1.05, -.8], [0, 0, 0]], [[0, 1.95, -.1], [-34, 0, 0]], { n: 3, L: .72, w: .62, h: .62, k: .9, dir: 1, rot: [0, -8, 14], when: [.32, .74], sway: 0, mats: ['paint', 'second'] });
  const X = g => g.scale(1.08, 1.08, 1.08), h = m.joint('raptor', N[2], [[0, .3, 0], [150, 0, 0]], [[0, .72, 0], [-T + 8 + 34 - 6, 0, 0]].map((v, i) => i ? [-34, 0, 0] : v), { when: [.42, .8], i: [2, 4, 0, .6] }); h.add('frame', cylX(.17, .36)).add('paint', X(side([[-.4, -.2], [.35, -.22], [1.15, -.12], [1.2, .08], [.72, .3], [.2, .46], [-.35, .38]], .52, .08))).add('second', X(at(side([[.3, .34], [-.2, .4], [-.85, .72], [-.62, .4], [-.9, .3], [-.4, .1]], .1, .02)))); for (const s of [1, -1]) { h.add('eye', X(at(box(.05, .12, .2), s * .26, .2, .3))).add('second', X(at(side([[.1, .3], [.55, .3], [.5, .4], [.05, .46]], .08, .02), s * .24, 0, 0))); for (let i = 0; i < 5; i++) h.add('steel', X(at(cyl(.035, .005, .14, 5), s * .18, -.23, .5 + i * .14, 180))); }
  m.joint('jaw', h, [[0, -.24, .08]], [[0, -.24, .08], [16, 0, 0]], { when: [.84, 1], i: [4, 0, 0, .7] }).add('paint', X(side([[-.1, .02], [1.08, .04], [1.05, -.08], [0, -.18]], .38, .04)));
  const K = tele(m, pel, 'tail', [[0, .3, -.92], [178, 0, 0]], [[0, 0, -.12], [12, 0, 0]], { n: 7, L: .98, w: .78, h: .7, k: .8, rot: [0, 2, 0, -2, -2, -2, -2], when: [.3, .84], mats: ['paint', 'second'] });
  for (const s of [1, -1]) for (let i = 0; i < 3; i++) feather(m.joint('fan' + s + i, K[5 + (i > 1 ? 0 : 1)], [[s * .03, -.3, -.05 - i * .02], [0, 0, 0]], [[s * .06, -.5 - i * .1, -.03], [0, 0, s * (12 + i * 16)]], { when: [.78, 1] }), 1.0 - i * .1, .26, 'second', null, .04);
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.19, .4), s * .92, 1.66, 0));
    bone(q.arm, 1.25, .19, .36); q.arm.add('paint', at(front([[s * -.22, -.4], [s * .28, -.48], [s * .46, .24], [s * .18, .42], [s * -.22, .36]], .7, .09), s * .04, 0, 0)); bone(q.fore, 1.3, .16, .3); plate(q.fore, 'paint', .38, .48, .32, -.05, -1.1); for (let i = 0; i < 4; i++) feather(m.joint('plume' + s + i, q.fore, [[s * .14, -.1 - i * .1, -.2 - i * .02], [4, 0, s * 4]], [[s * .1, -.25 - i * .24, -.18], [52 - i * 6, 0, s * 6]], { when: [.62 + i * .04, .84 + i * .04] }), 1.0 - i * .1, .26, 'second', null, .04);
    q.hand.add('frame', at(box(.26, .3, .28), 0, -.12, 0)); for (const x of [-.1, .02, .13]) q.hand.add('second', at(box(.07, .26, .1, { c: .02 }), x, -.36, .02)).add('steel', at(side([[-.05, 0], [.06, 0], [.17, -.36]], .06, .01), x, -.46, .02));
    bone(q.thigh, 1.85, .21, .4); q.thigh.add('paint', at(side([[-.5, .25], [.4, .3], [.58, -.4], [.28, -1.45], [-.26, -1.45], [-.6, -.4]], .56, .09), s * .04, 0, 0)).add('second', at(side([[-.3, -.1], [.3, .0], [.2, -.25], [-.34, -.35]], .1, .02), s * .32, 0, 0), at(side([[-.3, -.5], [.3, -.4], [.18, -.65], [-.28, -.75]], .1, .02), s * .32, 0, 0)); bone(q.shin, 1.95, .17, .32); plate(q.shin, 'paint', .36, .5, .26, .0, -1.65); q.shin.add('second', at(side([[.15, .34], [.4, .14], [.3, -.42], [.15, -.3]], .3, .03))); paw(q.foot, .46, .96, 3, .36, 'second', .3);
    m.joint('sickle' + s, q.foot, [[s * -.24, -.1, .3], [0, 0, 0]], [[s * -.24, .02, .34], [-46, 0, 0]], { when: [.74, .96], i: [6, 0, 0, s] }).add('frame', cylX(.1, .12)).add('steel', at(side([[-.1, .06], [.16, .1], [.5, -.02], [.58, -.36], [.32, -.12], [-.04, -.1]], .08, .012)));
  }
}

// ================= TRAMMEL, 18 m: spinosaurus. Nine blades of a folding fan hang down its back and open into the sail =================
function trammel(m) {
  const T = 86, o = { hip: [1.02, -.28], leg: [1.7, 1.6], sh: [2.0, 1.95, 0], arm: [1.55, 1.45], head: [0, 2.6, .12], stance: { splay: 6, arm: 12, elbow: -24 } };
  const J = kit(m, { ...o, alt: { ...quad(o, { T, hl: 2.3, fl: .15, fa: .35, ext: .55, fh: .5, hh: .62, bf: -1 }), head: [[0, 1.28, .08]], hand: null } }), { pel, tor, head } = J; m.named.handL && 0;
  pel.add('frame', box(1.7, .8, 1.15)).add('paint', at(front(sym([[.8, .4], [.5, -.48]]), .28), 0, 0, .68), at(box(1.9, .9, .5), 0, 0, -.62)).add('second', at(front(sym([[.34, .24], [.1, -.3]]), .14), 0, 0, .86));
  tor.add('frame', at(cyl(.64, .74, 1.3, 14), 0, .1, 0)); hollow(tor, 'paint', [[.95, .45], [1.42, 1.0], [1.52, 1.9], [1.0, 2.42]], [-.85, -.5, .65, .88], .49, 1.13); sleeve(m, tor, 1.1, -.74, .7, 1.25, .8, -.02, 'paint', 'second'); for (const s of [1, -1]) louvres(tor, s * 1.05, 1.3, .9, .36, .6, 4);
  mask(m, head, 'jester', .92); lids(m, tor, .48, 2.46, .06, 1.16);
  const hub = m.joint('hub', tor, [[0, 2.05, -1.12], [0, 0, 0]], [[0, .75, -.92], [0, 0, 0]], { when: [.34, .62] }); hub.add('frame', cylX(.3, 1.15)).add('steel', at(cylX(.18, 1.3), 0, 0, 0)); m.strut('hubarm', tor, [0, 1.4, -.5], hub, [0, 0, .1], .2);
  for (let i = 0; i < 9; i++) { const L = 3.25 - Math.abs(i - 3.6) * .13, b = m.joint('sail' + i, hub, [[(i - 4) * .115, 0, 0], [3, 0, 0]], [[(i - 4) * .025, 0, 0], [16 + i * 18.5, 0, 0]], { when: [.56 + i * .02, .8 + i * .022] }); b.add('second', at(side([[-.1, -.1], [.1, -.1], [.52, -L * .96], [.1, -L], [-.5, -L * .92]], .1, .02))).add('paint', at(side([[-.05, 0], [.05, 0], [.07, -L * 1.04], [-.07, -L * 1.04]], .15, .02))); }
  const S = m.joint('spino', tor, [[0, 2.45, 1.32], [90, 0, 0]], [[0, 3.5, -.12], [-T + 6, 0, 0]], { when: [.24, .7], kp: [[.38, [0, 3.0, 1.9]], [.57, [0, 3.5, .9]]], kr: [[.38, [14, 0, 0]], [.57, [-26, 0, 0]]], i: [0, 3, 0, .4] }); m.strut('spinoarm', tor, [0, 2.0, .4], S, [0, -.05, -.05], .18);
  S.add('frame', at(box(.6, .5, .5), 0, 0, 0)).add('paint', side([[-.4, -.3], [.6, -.32], [.8, .1], [.55, .5], [.1, .62], [-.45, .42]], .92, .13), side([[.55, -.3], [1.5, -.2], [2.2, -.26], [2.4, -.02], [2.2, .16], [1.3, .16], [.6, .34]], .52, .08)).add('second', at(side([[.35, .5], [.75, .36], [.6, .85], [.3, .8]], .1, .02))); for (const s of [1, -1]) { S.add('eye', at(box(.05, .13, .24), s * .48, .24, .42)); for (let i = 0; i < 8; i++) S.add('steel', at(cyl(.05, .005, .24, 5), s * .2, -.34, .8 + i * .2, 180)); }
  m.joint('jaw', S, [[0, -.32, .0]], [[0, -.32, .0], [13, 0, 0]], { when: [.82, 1], i: [3, 0, 0, .6] }).add('second', side([[-.15, 0], [1.4, .04], [2.25, .02], [2.25, -.16], [.6, -.26], [-.15, -.2]], .46, .05));
  tele(m, tor, 'neck', [[0, 1.5, -.2], [0, 0, 0]], [[0, 1.95, -.1], [-6, 0, 0]], { n: 2, L: 1.0, w: .92, h: .8, k: .9, dir: 1, rot: [0, 4], when: [.46, .78], sway: 0 });
  tele(m, pel, 'tail', [[0, .15, -1.42], [178, 0, 0]], [[0, 0, -.12], [4, 0, 0]], { n: 8, L: 1.15, w: 1.1, h: 1.2, k: .84, rot: [0, -3, -2, 1, 2, 2, 2, 2], when: [.34, .9], dress: (j, i, q) => j.add('second', at(side([[.02, -.15], [.02, -1.0], [-.3 * q - (i > 1 ? .3 : .05), -1.05], [-.24 * q - (i > 1 ? .25 : .03), -.25]], .1, .02), 0, 0, -.52 * q)) });
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.34, .5), s * 1.6, 1.6, 0));
    bone(q.arm, 1.55, .33, .62); q.arm.add('paint', at(front([[s * -.36, -.55], [s * .42, -.68], [s * .7, .18], [s * .32, .6], [s * -.36, .52]], 1.2, .14), s * .05, 0, 0)).add('second', at(front([[s * .3, -.4], [s * .6, .1], [s * .3, .45], [s * .16, .3]], 1.24, .04), s * .08, 0, 0)); q.arm.add('paint', at(box(.56, .6, .64), 0, -1.0, 0)); bone(q.fore, 1.45, .3, .56); plate(q.fore, 'paint', .76, .92, .62, -.02, -1.25);
    q.hand.add('frame', at(box(.46, .34, .46), 0, -.12, 0)); for (const x of [-.18, .02, .22]) q.hand.add('paint', at(box(.14, .22, .32), x, -.34, .12)).add('steel', at(side([[-.08, .06], [.1, .08], [.42, -.12], [.34, -.2]], .1, .015), x, -.34, .24));
    bone(q.thigh, 1.7, .36, .7); q.thigh.add('paint', at(side([[-.75, .3], [.6, .4], [.8, -.4], [.45, -1.35], [-.42, -1.35], [-.88, -.4]], .92, .14), s * .05, 0, 0)); bone(q.shin, 1.6, .3, .6); plate(q.shin, 'paint', .76, .98, .56, .05, -1.35); q.shin.add('second', at(side([[.22, .38], [.62, .18], [.5, -.45], [.22, -.4]], .56, .06))); paw(q.foot, .98, 1.3, 3, .42, 'paint', .36);
  }
}

// ================= CAISSON, 45 m: mosasaurus. The folded legs are swallowed by the body, paddles swing out of arms and shins =================
function caisson(m) {
  m.lift = t => 1.5 * m.k * ease((t - .5) / .5);
  const T = 88, o = { hip: [.95, -.25], leg: [1.9, 1.9], sh: [1.85, 1.95, 0], arm: [1.35, 1.35], head: [0, 2.55, .1], stance: { splay: 5, arm: 11, elbow: -22 } };
  const J = kit(m, { ...o, alt: { pel: [null, [T, 0, 0]], tor: [[0, .6, 0], null], head: [[0, 1.27, .05]], thigh: s => [[s * .5, -.2, .2], [6, 0, 0]], shin: s => [null, [168, 0, 0]], foot: [[0, -1.6, 0], [60, 0, 0]], arm: s => [[s * 1.18, 1.75, .15], [0, 0, 0]], fore: [[0, -1.2, .4], [-172, 0, 0]], hand: [[0, -.85, 0]] }, when: { thigh: [.08, .6], shin: [.08, .62], foot: [.08, .6], arm: [.1, .56], fore: [.16, .6] }, mid: { fore: { kp: [[.4, [0, -1.35, .3]]] } } }), { pel, tor, head } = J;
  pel.add('frame', box(1.5, .75, 1.1)).add('paint', at(front(sym([[.72, .38], [.45, -.46]]), .26), 0, 0, .66), at(box(1.6, .8, .4), 0, 0, -.58)).add('second', at(box(.8, .26, .12), 0, .1, .82));
  tor.add('frame', at(cyl(.64, .72, 1.3, 14), 0, .1, 0)); hollow(tor, 'paint', [[.9, .5], [1.28, 1.0], [1.34, 1.9], [.92, 2.36]], [-.82, -.5, .6, .72], .48, 1.13); tor.add('second', at(front(sym([[.7, .5], [1.05, 1.02], [1.08, 1.85], [.7, 2.2]]), .22, .06), 0, 0, .8)); for (let i = 0; i < 4; i++) tor.add('paint', at(box(1.5 - Math.abs(i - 1.5) * .12, .06, .08, { c: .01 }), 0, .85 + i * .36, .92)); tor.add('hot', at(cylZ(.22, .22, .08, 18), 0, 1.4, .95), at(ring(.36, .03, 22), 0, 1.4, .94)); sleeve(m, tor, 1.04, -.72, .7, 1.3, .8, -.06, 'paint', 'second');
  mask(m, head, 'seaking', .92); lids(m, tor, .48, 2.4, .04, 1.1);
  const S = m.joint('mosa', tor, [[0, 2.2, -1.42], [92, 0, 0]], [[0, 2.95, .0], [360 - T - 2, 0, 0]], { when: [.32, .76], kp: [[.52, [0, 2.9, -1.35]]], i: [1, 2, 0, .4] }); m.strut('mosaarm', tor, [0, 2.0, -.5], S, [0, 0, -.1], .34);
  S.add('frame', at(box(.8, .7, .8), 0, 0, -.2)).add('paint', side([[-.7, -.38], [.6, -.36], [1.6, -.2], [2.5, -.16], [2.65, .02], [2.4, .14], [1.3, .34], [.5, .62], [-.2, .72], [-.75, .5]], 1.0, .16)).add('second', at(side([[-.5, -.42], [2.4, -.24], [2.5, -.16], [.5, -.28], [-.5, -.3]], .84, .03))); for (const s of [1, -1]) { S.add('eye', at(box(.06, .14, .24), s * .5, .26, .62)).add('dark', at(box(.1, .05, .2), s * .22, .36, 1.5, 10)); for (let i = 0; i < 9; i++) S.add('steel', at(cyl(.06, .005, .28, 5), s * (.36 - i * .012), -.32 + i * .012, .5 + i * .22, 180)); }
  const jw = m.joint('jaw', S, [[0, -.36, -.2]], [[0, -.36, -.2], [15, 0, 0]], { when: [.8, 1], i: [3, 0, 0, .8] }); jw.add('second', side([[-.2, .02], [1.6, .0], [2.6, .04], [2.6, -.14], [1.0, -.34], [-.2, -.26]], .78, .08)); for (const s of [1, -1]) for (let i = 0; i < 7; i++) jw.add('steel', at(cyl(.05, .005, .24, 5), s * .28, .1, .9 + i * .24));
  tele(m, tor, 'neck', [[0, 1.45, -.2], [0, 0, 0]], [[0, 1.95, -.05], [0, 0, 0]], { n: 1, L: 1.1, w: 1.35, h: 1.15, k: .9, dir: 1, when: [.4, .74], sway: 0, c: .14 });
  tele(m, pel, 'tail', [[0, .3, -1.42], [178, 0, 0]], [[0, -.1, -.05], [0, 0, 0]], { n: 9, L: 1.2, w: 1.75, h: 1.35, k: .84, c: .2, rot: [0, 3, 3, 0, -4, -5, -4, 3, 6].map((x, i) => [x, 0, 0]), when: [.34, .88], sway: 0, dress: (j, i, q) => { j.add('second', at(box(1.6 * q, .9, .12, { c: .03 }), 0, -.6, .66 * q)); j.add('paint', at(side([[0, -.2], [0, -.95], [-.26 * q, -.75]], .12, .02), 0, 0, -.66 * q)); } });
  const K = m.named.tail8; for (const [n, L, rx, r0] of [['up', 1.6, 52, 4], ['down', 2.3, -38, -4]]) m.joint('fluke' + n, K, [[0, -.6, 0], [r0, 0, 0]], [[0, -.75, 0], [rx, 0, 0]], { when: [.78, 1] }).add('paint', at(side([[-.24, .2], [.24, .2], [.36, -L * .4], [.0, -L], [-.24, -L * .45]], .14, .03))).add('second', at(side([[-.08, 0], [.1, 0], [.12, -L * .4], [0, -L * .8]], .18, .02)));
  const fin = (name, par, a, b, L, w) => m.joint(name, par, a, b, { when: [.62, .9], i: [0, 0, 3, name.length] }).add('frame', cylZ(.17, .17, .3, 10)).add('paint', at(front(sym([[w * .25, .1], [w * .5, -L * .35], [w * .42, -L * .78], [.06, -L]]), .16, .04))).add('second', at(front(sym([[w * .14, -.1], [w * .3, -L * .35], [w * .24, -L * .72], [.04, -L * .88]]), .2, .03)));
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.32, .5), s * 1.42, 1.6, 0));
    bone(q.arm, 1.35, .3, .54); q.arm.add('paint', at(front([[s * -.34, -.5], [s * .4, -.6], [s * .6, .18], [s * .28, .54], [s * -.34, .48]], 1.05, .13), s * .05, 0, 0)).add('second', at(box(.52, .5, .6), 0, -.86, 0)); bone(q.fore, 1.35, .26, .48); plate(q.fore, 'paint', .6, .74, .52, -.02, -1.15); fist(q.hand, .48);
    fin('pad' + s, q.arm, [[s * .42, .1, -.3], [0, s * 78, s * 3]], [[s * .42, -.35, -.05], [0, s * 0, s * 58]], 2.4, 1.0); fin('hind' + s, pel, [[s * .95, .1, -.35], [0, s * 78, s * 5]], [[s * .85, -.35, .1], [0, 0, s * 56]], 1.9, .85);
    bone(q.thigh, 1.9, .3, .56); q.thigh.add('paint', at(side([[-.55, .15], [.5, .2], [.58, -.5], [.38, -1.5], [-.4, -1.5], [-.6, -.5]], .8, .11))); bone(q.shin, 1.9, .27, .52); q.shin.add('paint', at(side([[-.44, -.02], [.4, -.02], [.38, -.9], [.26, -1.6], [-.3, -1.6]], .7, .1))).add('second', at(side([[.28, .34], [.56, .18], [.46, -.42], [.28, -.3]], .5, .05))); q.foot.add('frame', cylX(.22, .46)).add('paint', at(side([[-.42, -.38], [.95, -.38], [1.3, -.3], [.8, -.05], [.1, .28], [-.38, .12]], .66, .07))).add('second', at(box(.7, .12, .5), 0, -.32, .75));
  }
}


// ================= BURNISH, 4 m: open-wheel race car. It lies down flat between its own wheels, arms become the side pods =================
function burnish(m) {
  const o = { hip: [.55, -.2], leg: [1.85, 1.85], sh: [1.22, 1.95, 0], arm: [1.3, 1.3], head: [0, 2.45, .06], stance: { splay: 5, arm: 13, elbow: -28 } };
  const J = kit(m, { ...o, alt: { pel: [null, [90, 0, 0]], tor: [[0, .35, 0], null], head: [[0, 1.22, .02]], thigh: s => [[s * .3, -.1, .1], [0, 0, 0]], shin: [[0, -.75, 0], [0, 0, 0]], foot: [[0, -1.35, .1], [86, 0, 0]], arm: s => [[s * .98, 1.45, .12], [0, 0, 0]], fore: [null, [0, 0, 0]], hand: [[0, -.75, 0]] }, when: { pel: [.2, .62], tor: [.2, .62], arm: [.12, .6], fore: [.12, .6] } }), { pel, tor, head } = J;
  const tyre = (j, r, w, s) => { wheel(j, 0, 0, 0, r, w); j.add('second', at(ring(r * .72, r * .05, 24), s * w * .53, 0, 0, 0, 90)); };
  pel.add('frame', box(.85, .5, .7)).add('paint', at(front(sym([[.42, .28], [.16, -.42]]), .18), 0, 0, .42)).add('second', at(box(.8, .5, .2), 0, 0, -.38));
  tor.add('frame', at(cyl(.34, .4, 1.3, 10), 0, .05, 0)); hollow(tor, 'paint', [[.42, .5], [.8, 1.1], [.86, 1.85], [.58, 2.24]], [-.5, -.4, .42, .56], .4, 1.12); tor.add('second', at(front(sym([[.05, 0], [.5, .7], [.34, .86], [.0, .4]]), .1, .02), 0, 1.0, .58)).add('hot', at(cylZ(.12, .12, .08, 14), 0, 1.75, .6)); sleeve(m, tor, .5, -.42, .42, 1.0, .8, .12, 'paint', 'second');
  mask(m, head, 'headphones', .8); lids(m, tor, .4, 2.26, .02, .9);
  // nose cone: scabbard on the back, swings over the top
  const n = m.joint('nose', tor, [[0, 2.0, -.86], [-180, 0, 0]], [[0, 2.2, .08], [0, 0, 0]], { when: [.4, .74], kp: [[.56, [0, 2.45, -.85]]] }); m.strut('nosearm', tor, [0, 1.8, -.4], n, [0, .05, 0], .2);
  n.add('frame', at(box(.5, .2, .5), 0, .05, 0)).add('paint', at(front(sym([[.42, 0], [.34, .7], [.17, 1.7], [.14, 2.35], [.08, 2.45]]), .5, .1), 0, 0, 0)).add('second', at(box(.1, 2.2, .04, { c: .01 }), 0, 1.1, -.25), at(cylZ(.16, .16, .03, 14), 0, .55, -.26));
  for (const s of [1, -1]) { const f = m.joint('fwing' + s, n, [[s * .1, 2.1, .16], [0, 0, s * 176]], [[s * .12, 2.3, .22], [0, 0, s * 90]], { when: [.72, .92] }); f.add('second', at(front([[-.24, 0], [.2, 0], [.3, -1.3], [-.18, -1.36]].map(([x, y]) => [x * s, y]), .07, .015))).add('paint', at(front([[-.1, -.2], [.1, -.2], [.16, -1.25], [-.06, -1.25]].map(([x, y]) => [x * s, y]), .06, .01), 0, 0, -.12), at(box(.6, .06, .36, { c: .015 }), 0, -1.34, -.08)); }
  for (const s of [1, -1]) { // wheels: shoulder blades and hips
    const f = m.joint('wheelF' + s, tor, [[s * .86, 1.7, -.86], [0, 0, 0]], [[s * 1.42, 3.05, .3], [0, 0, 0]], { when: [.3, .68], kp: [[.46, [s * 1.5, 2.3, -.7]]] }); tyre(f, .66, .5, s); for (const y of [-.12, .18]) m.strut('wish' + s + y, tor, [s * .3, 2.35 + y, .1], f, [s * -.2, y, 0], .05);
    const b = m.joint('wheelR' + s, pel, [[s * .62, .25, -.88], [0, 0, 0]], [[s * 1.3, -1.45, .28], [0, 0, 0]], { when: [.34, .72], kp: [[.52, [s * 1.45, -.6, -.75]]] }); tyre(b, .7, .62, s); for (const y of [-.12, .18]) m.strut('wisr' + s + y, pel, [s * .3, -1.3 + y, .1].map((v, i) => i === 1 ? -.1 + y : v), b, [s * -.25, y, 0], .05);
  }
  const c = m.joint('cover', tor, [[0, 1.0, -.6], [0, 0, 0]], [[0, .1, -.52], [0, 0, 0]], { when: [.5, .78] }); c.add('paint', at(side([[0, .9], [-.34, .72], [-.3, -.4], [-.1, -1.7], [0, -1.7]], .56, .08)), at(side([[-.2, .5], [-.72, .2], [-.74, -.4], [-.1, -1.6]], .07, .01))).add('dark', at(cyl(.17, .17, .12, 12), 0, .88, -.2));
  const k = m.joint('cockpit', tor, [[0, 1.75, -.42], [0, 0, 0]], [[0, 1.6, -.5], [0, 0, 0]], { when: [.66, .84] }); k.add('dark', at(box(.52, .8, .14, { c: .05 }), 0, 0, 0)).add('steel', at(ring(.3, .045, 18), 0, .1, -.24), at(box(.07, .34, .07, { c: .01 }), 0, .46, -.16, -40)).add('eye', at(box(.24, .06, .06), 0, .12, -.1));
  const w = m.joint('rwing', pel, [[0, .55, -.6], [0, 0, 0]], [[0, -2.35, -.86], [0, 0, 0]], { when: [.52, .86], kp: [[.7, [0, -.9, -1.2]]] }); m.strut('rwingarm', pel, [0, -.2, -.2], w, [0, .1, .1], .08); w.add('second', at(box(1.1, .34, .07, { c: .015 }), 0, 0, -.16), at(box(1.1, .22, .06, { c: .015 }), 0, -.3, -.24, 16)).add('paint', at(side([[-.36, .3], [.4, .2], [.4, -.4], [-.36, -.5]], .07, .015), .58, 0, 0), at(side([[-.36, .3], [.4, .2], [.4, -.4], [-.36, -.5]], .07, .015), -.58, 0, 0)).add('hot', at(box(.2, .06, .1), 0, -.36, .2));
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.19, .5), s * .92, 1.66, 0));
    bone(q.arm, 1.3, .19, .36); q.arm.add('paint', at(side([[-.42, .42], [.4, .42], [.46, -.2], [.3, -1.0], [-.32, -1.0], [-.46, -.3]], .56, .09), s * .04, 0, 0)).add('dark', at(box(.4, .1, .5, { c: .03 }), s * .04, .42, 0)).add('second', at(box(.06, .7, .3), s * .33, -.3, 0)); bone(q.fore, 1.3, .16, .3); q.fore.add('paint', at(side([[-.32, .1], [.3, .1], [.24, -1.1], [-.22, -1.1]], .42, .06))).add('second', at(box(.05, .8, .22), s * .22, -.5, 0)); q.hand.add('frame', at(box(.26, .34, .3), 0, -.14, 0)).add('dark', at(box(.3, .1, .24), 0, -.26, .05));
    bone(q.thigh, 1.85, .2, .38); plate(q.thigh, 'paint', .42, .72, .42, .08, -1.5, s * .02); bone(q.shin, 1.85, .18, .34); plate(q.shin, 'second', .42, .56, .34, -.02, -1.6); q.shin.add('paint', at(side([[.16, .34], [.42, .14], [.34, -.42], [.16, -.3]], .34, .04)), at(box(.06, 1.0, .2), s * .22, -.8, 0)); q.foot.add('frame', cylX(.15, .32)).add('paint', at(side([[-.3, -.34], [.72, -.34], [.78, -.18], [.1, .2], [-.26, .1]], .44, .05))).add('hot', at(cylX(.07, .46, 8), 0, -.24, -.24));
  }
}

// ================= HYDRANT, 11 m: ladder truck. The cab is split into two shoulder pads, the right arm is the ladder =================
function hydrant(m) {
  const o = { hip: [1.0, -.25], leg: [1.85, 1.85], sh: [2.0, 1.85, 0], arm: [1.35, 1.35], head: [0, 2.55, .1], stance: { splay: 5, arm: 10, elbow: -20 } };
  const J = kit(m, { ...o, alt: { pel: [null, [90, 0, 0]], tor: [[0, .7, 0], null], head: [[0, 1.27, .03]], thigh: s => [[s * .64, -.25, 0], [0, 0, 0]], shin: [[0, -1.4, 0], [0, 0, 0]], foot: [[0, -1.35, 0], [0, 0, 0]], arm: s => s > 0 ? [[.62, 1.75, .3], [0, 0, 0]] : [[0, 1.95, -1.42], [7, 0, 0]], fore: s => s > 0 ? [[0, -1.1, .3], [-174, 0, 0]] : [null, [0, 0, 0]], hand: s => [[0, -.8, 0]] }, mid: { arm: s => s > 0 ? {} : { kp: [[.36, [-1.9, 1.9, -.9]], [.54, [-1.3, 2.0, -1.5]]] } }, when: { arm: [.12, .72], fore: [.16, .66] } }), { pel, tor, head } = J;
  pel.add('frame', box(1.6, .8, 1.2)).add('paint', at(box(1.9, .8, .4), 0, 0, -.72), at(front(sym([[.75, .38], [.5, -.45]]), .28), 0, 0, .72)).add('second', at(box(1.95, .14, .44), 0, .1, -.73), at(box(.7, .2, .1), 0, .1, .88)); for (const s of [1, -1]) pel.add('paint', at(side([[-.7, .38], [.6, .38], [.45, -.42], [-.7, -.42]], .22), s * .98, 0, 0));
  tor.add('frame', at(cyl(.75, .8, 1.3, 14), 0, .1, 0)); hollow(tor, 'paint', [[1.15, .5], [1.3, .75], [1.3, 1.9], [1.05, 2.38]], [-1.05, -.5, .6, .9], .5, 1.14); for (const s of [1, -1]) for (let i = 0; i < 2; i++) tor.add('second', at(box(.86, .5, .08, { c: .03 }), s * .56, 1.05 + i * .62, .92)).add('steel', at(box(.3, .06, .06, { c: .01 }), s * .56, 1.05 + i * .62, .98)); tor.add('hot', at(front(sym([[.02, -.2], [.12, 0], [.02, .22]]), .08, .01), 0, 1.4, .94)); sleeve(m, tor, 1.2, -.98, .84, 1.3, .8, -.06, 'paint', 'second');
  mask(m, head, 'firefighter', .94); lids(m, tor, .5, 2.42, .04, 1.1);
  for (const s of [1, -1]) {
    const c = m.joint('cab' + s, tor, [[s * 2.28, 2.05, .0], [90, 0, s * 4]], [[s * .69, 2.95, .0], [0, 0, 0]], { when: [.34, .78], kp: [[.52, [s * 2.3, 2.9, .3]], [.66, [s * 1.5, 3.3, .1]]] }); m.strut('cabarm' + s, tor, [s * .9, 1.9, 0], c, [s * -.2, -.5, 0], .16);
    c.add('frame', at(box(.8, .5, 1.2), 0, -.5, 0)).add('paint', at(side([[-1.12, -.62], [1.0, -.62], [1.02, .52], [.1, .62], [-.3, .62], [-1.0, .34]], 1.34, .07))).add('dark', at(side([[-.92, .36], [-.3, .64], [-.02, .64], [-.02, .5], [-.88, .26]], 1.16, .02)), at(side([[-.84, -.1], [-.12, -.1], [-.12, .44], [-.32, .5], [-.8, .28]], 1.4, .01))).add('second', at(box(1.36, .14, .3), 0, .6, .42), at(box(.06, 1.0, .14), s * .67, -.05, .2)).add('lamp', at(box(.3, .08, .2), s * .4, .66, .66)).add('steel', at(box(1.3, .2, .24), 0, .6, .94)).add('hot', at(box(.9, .3, .16), 0, -.1, -1.18)).add('dark', at(box(1.0, .36, .08), 0, -.1, -1.13));
    const L = m.joint('locker' + s, pel, [[s * .52, 1.75, -1.0], [0, 0, 0]], [[s * 1.36, -1.7, 0], [0, s * 90, 0]], { when: [.42, .82], kp: [[.62, [s * 1.7, .2, -1.2]]] }); m.strut('lockerarm' + s, pel, [s * .5, .1, -.2], L, [0, .5, 0], .12); L.add('second', at(box(1.0, 2.9, .1, { c: .03 }), 0, 0, 0)); for (let i = 0; i < 3; i++) L.add('paint', at(box(.8, .78, .06, { c: .03 }), 0, .95 - i * .95, s * 0 + .06), at(box(.8, .78, .06, { c: .03 }), 0, .95 - i * .95, -.06)).add('steel', at(box(.4, .05, .18, { c: .01 }), 0, .7 - i * .95, 0));
    const W = (nm, par, a, b, w) => { const j = m.joint(nm + s, par, [a], [b], { when: w }); wheel(j, 0, 0, 0, .62, .44); }; W('w1', tor, [s * .98, 1.3, -.72], [s * 1.16, 2.35, 1.06], [.4, .7]); W('w2', m.named['thigh' + S2(s)], [s * .42, -.85, -.42], [s * .5, -.9, 1.0], [.5, .8]); W('w3', m.named['shin' + S2(s)], [s * .42, -.95, -.42], [s * .5, -.9, 1.0], [.55, .85]);
    const q = J[S2(s)]; tor.add('frame', at(cylX(.33, .5), s * 1.5, 1.55, 0));
    bone(q.arm, 1.35, .3, .52);
    if (s > 0) { q.arm.add('paint', at(box(.7, .8, .96, { tw: .9, td: .9 }), 0, -.05, 0)).add('second', at(box(.52, .46, .6), 0, -.86, 0)); bone(q.fore, 1.35, .26, .5); q.fore.add('paint', at(box(.66, .95, .76, { tw: .86, td: .86 }), 0, -.66, 0)).add('second', at(box(.7, .16, .8), 0, -.95, 0)); fist(q.hand, .52); }
    else { q.arm.add('paint', at(box(.62, .8, .74, { tw: .9, td: .9 }), 0, -.05, 0)); bone(q.fore, 1.35, .24, .46); q.fore.add('paint', at(box(.6, .7, .6), 0, -.45, 0)); fist(q.hand, .44);
      q.fore.add('frame', at(box(.5, .5, .5), 0, -.6, -.22)); let p = q.fore; for (let i = 0; i < 3; i++) { const l = m.joint('ladder' + i, p, i ? [[0, 0, -.06]] : [[0, 1.0, -.42], [0, 0, 0]], i ? [[0, -1.9, -.06]] : [[0, .75, -.42], [0, 0, 0]], { when: [.6 + i * .1, .8 + i * .1] }), w = .4 - i * .06; for (const x of [w, -w]) l.add('steel', at(box(.08, 2.4, .12, { c: .015 }), x, -1.2, 0)); for (let k = 0; k < 7; k++) l.add('steel', at(cylX(.03, w * 2, 6), 0, -.2 - k * .34, 0)); p = l; if (i === 2) l.add('second', at(box(.8, .5, .1), 0, -2.4, .05), at(box(.8, .1, .5), 0, -2.6, -.15)).add('paint', at(cyl(.09, .13, .6, 10), 0, -2.8, -.3)); } }
    bone(q.thigh, 1.85, .32, .58); q.thigh.add('paint', at(box(1.12, 1.35, 1.3, { c: .08 }), 0, -.88, 0)).add('second', at(box(1.16, .14, 1.34), 0, -.5, 0)); bone(q.shin, 1.85, .3, .56); q.shin.add('paint', at(box(1.14, 1.35, 1.34, { c: .08 }), 0, -.96, 0)).add('second', at(box(1.18, .14, 1.38), 0, -1.45, 0), at(box(.7, .4, .24), 0, -.02, .5)); q.foot.add('frame', cylX(.25, .58)).add('paint', at(side([[-.56, -.42], [.85, -.42], [.85, -.12], [.2, .28], [-.5, .2]], 1.05, .07))).add('hot', at(box(.24, .1, .2), s * .34, -.36, -.52)).add('steel', at(box(1.08, .16, .22), 0, -.32, .82));
  }
}

// ================= CONTRAIL, 13 m: fighter. Jumps, folds in the air and leaves =================
function contrail(m) {
  m.lift = t => m.k * (1.0 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - .2) / .6))) + 2.4 * ease((t - .3) / .6));
  const o = { hip: [.82, -.25], leg: [1.9, 1.9], sh: [1.7, 1.95, 0], arm: [1.35, 1.35], head: [0, 2.5, .08], stance: { splay: 6, arm: 12, elbow: -26 } };
  const J = kit(m, { ...o, alt: { pel: [null, [90, 0, 0]], tor: [[0, .45, 0], null], head: [[0, 1.24, .03]], thigh: s => [[s * .52, -.2, .05], [0, 0, 0]], shin: [[0, -1.35, 0], [0, 0, 0]], foot: [[0, -1.25, .42], [-92, 0, 0]], arm: s => [[s * .98, 1.6, .38], [0, 0, 0]], fore: [[0, -1.15, .5], [-174, 0, 0]], hand: [[0, -.85, 0]] }, when: { arm: [.12, .6], fore: [.18, .64] } }), { pel, tor, head } = J;
  pel.add('frame', box(1.3, .7, 1.0)).add('paint', at(front(sym([[.6, .34], [.32, -.46]]), .24), 0, 0, .6), at(box(1.4, .7, .3), 0, 0, -.56)).add('second', at(front(sym([[.26, .2], [.04, -.24]]), .12), 0, 0, .74));
  tor.add('frame', at(cyl(.58, .66, 1.3, 12), 0, .1, 0)); hollow(tor, 'paint', [[.8, .5], [1.2, 1.05], [1.28, 1.85], [.86, 2.3]], [-.66, -.46, .54, .74], .46, 1.12); tor.add('second', at(front(sym([[.02, 0], [.7, .72], [.62, .96], [.02, .4]]), .12, .02), 0, 1.02, .76)).add('hot', at(cylZ(.15, .15, .08, 6), 0, 1.75, .8)); for (const s of [1, -1]) tor.add('dark', at(box(.36, .3, .1), s * .7, 1.05, .74)); sleeve(m, tor, .92, -.6, .58, 1.15, .8, .06, 'paint', 'second');
  mask(m, head, 'fox', .88); lids(m, tor, .46, 2.34, .03, 1.04);
  const n = m.joint('nose', tor, [[0, 1.95, -1.22], [-180, 0, 0]], [[0, 2.25, -.02], [0, 0, 0]], { when: [.34, .7], kp: [[.5, [0, 2.5, -1.15]]] }); m.strut('nosearm', tor, [0, 1.9, -.4], n, [0, .1, 0], .26);
  n.add('frame', at(box(.8, .3, .7), 0, .05, 0)).add('paint', at(turn([[.62, 0], [.6, .9], [.42, 2.1], [.2, 3.1], [.03, 3.6]], { n: 8, sx: 1, sz: .86 })), at(front(sym([[.95, 0], [.7, .5], [.55, 1.6]]), .16, .03), 0, 0, .1)).add('dark', at(turn([[.03, 0], [.3, .4], [.34, .9], [.22, 1.5], [.02, 1.9]], { n: 8, sz: 1.1 }), 0, .35, -.38)).add('second', at(cyl(.21, .16, .2, 8), 0, 3.0, 0)).add('steel', at(cyl(.03, .01, .6, 6), 0, 3.85, 0));
  for (const s of [1, -1]) {
    const w = m.joint('wing' + s, tor, [[s * .62, 1.15, -.78], [0, s * 74, s * -4]], [[s * 1.15, .55, -.18], [0, s * -3, 0]], { when: [.42, .78], kp: [[.6, [s * 1.0, .9, -.9]]] }); w.add('frame', at(cyl(.12, .12, 1.8, 8), 0, 0, 0)).add('paint', at(front([[0, 1.25], [s * 1.5, .0], [s * 1.5, -1.2], [0, -1.5]], .14, .03))).add('second', at(front([[s * .2, 1.06], [s * 1.5, -.02], [s * 1.5, -.22], [s * .2, .8]], .17, .02)));
    const u = m.joint('tip' + s, w, [[s * 1.5, 0, 0], [0, s * -174, 0]], [[s * 1.5, 0, 0], [0, s * -4, 0]], { when: [.62, .88] }); u.add('frame', at(cyl(.09, .09, 1.0, 8), 0, -.6, 0)).add('paint', at(front([[0, .0], [s * 1.55, -1.2], [s * 1.55, -1.65], [0, -1.2]], .11, .02))).add('steel', at(cyl(.09, .09, 1.5, 8), s * 1.58, -1.25, 0), at(cyl(.09, .01, .3, 8), s * 1.58, -.36, 0));
    w.add('frame', at(box(.08, .7, .3), s * .8, -.15, .14)); m.strut('wingarm' + s, tor, [s * .5, .9, -.3], w, [0, 0, 0], .14);
    m.joint('missile' + s, w, [[s * .8, -.1, .12]], [[s * .8, -.1, .3]], { when: [.8, .95] }).add('steel', at(cyl(.1, .1, 1.5, 8), 0, 0, 0)).add('second', at(cyl(.1, .01, .3, 8), 0, .9, 0), at(box(.4, .2, .03, { c: .005 }), 0, -.6, 0));
    const q = J[S2(s)]; tor.add('frame', at(cylX(.3, .5), s * 1.32, 1.62, 0));
    bone(q.arm, 1.35, .28, .5); q.arm.add('paint', at(side([[-.52, .5], [.5, .62], [.52, -.3], [.36, -.6], [-.42, -.6], [-.54, -.2]], .84, .09), s * .05, 0, 0)).add('dark', at(box(.62, .1, .74, { c: .03 }), s * .05, .54, 0, -6)).add('second', at(box(.05, .6, .3), s * .48, 0, 0), at(box(.46, .5, .54), 0, -.86, 0)); bone(q.fore, 1.35, .24, .44); plate(q.fore, 'paint', .56, .66, .46, -.02, -1.12); q.fore.add('steel', at(cyl(.08, .08, 1.3, 8), s * .32, -.7, .1)); fist(q.hand, .44);
    bone(q.thigh, 1.9, .29, .52); q.thigh.add('paint', at(side([[-.5, .15], [.46, .15], [.54, -.5], [.44, -1.5], [-.44, -1.5], [-.54, -.5]], .8, .11))).add('second', at(box(.05, .8, .3), s * .42, -.7, 0)); bone(q.shin, 1.9, .26, .5); q.shin.add('paint', at(turn([[.4, -1.7], [.5, -1.2], [.48, -.5], [.38, -.1]], { n: 8 }))).add('second', at(turn([[.43, -1.55], [.47, -1.4]], { n: 8 })), at(side([[.3, .34], [.58, .16], [.5, -.42], [.3, -.3]], .46, .05)));
    const b = m.joint('burner' + s, q.shin, [[0, -1.0, 0]], [[0, -1.7, 0]], { when: [.62, .84] }); b.add('steel', at(cyl(.3, .4, .6, 12), 0, -.15, 0)).add('hot', at(cyl(.25, .25, .04, 12), 0, -.44, 0));
    m.joint('fin' + s, q.shin, [[s * .36, -.7, -.32], [0, s * 82, 0]], [[s * .3, -.95, -.38], [0, s * -14, 0]], { when: [.68, .92] }).add('paint', at(side([[0, .7], [0, -.8], [-1.3, -1.35], [-1.5, -.85]], .1, .02))).add('second', at(side([[-1.0, -.1], [-1.0, -1.18], [-1.3, -1.35], [-1.5, -.85]], .13, .015)));
    m.joint('stab' + s, q.shin, [[s * .42, -.9, .1], [0, s * 86, 0]], [[s * .42, -1.2, .0], [0, 0, 0]], { when: [.7, .94] }).add('paint', at(front([[0, .5], [s * 1.2, -.5], [s * 1.2, -.9], [0, -.6]], .09, .02)));
    q.foot.add('frame', cylX(.22, .44)).add('paint', at(side([[-.4, -.36], [.9, -.36], [1.0, -.2], [.1, .24], [-.34, .12]], .56, .06))).add('second', at(box(.58, .1, .3), 0, -.28, .72));
  }
}

// ================= GROUT, 9 m: cement mixer. It turns round, sits and lies on its back, so the round belly ends up on top as the drum =================
function grout(m) {
  const o = { hip: [.9, -.25], leg: [1.75, 1.75], sh: [1.95, 1.9, -.1], arm: [1.3, 1.35], head: [0, 2.6, -.02], stance: { splay: 7, arm: 13, elbow: -22 } };
  const J = kit(m, { ...o, alt: { pel: [null, [90, 180, 0]], tor: [[0, .55, 0], null], head: [[0, 1.27, 0]], thigh: s => [[s * .6, -.2, -.3], [0, 0, 0]], shin: [[0, -1.45, 0], [0, 0, 0]], foot: [[0, -1.35, .0], [84, 0, 0]], arm: s => [[s * 1.08, 1.6, -.28], [0, 0, 0]], fore: [[0, -1.15, 0], [0, 0, 0]], hand: [[0, -.8, 0]] }, mid: { pel: { kr: [[.38, [-14, 168, 0]]] }, thigh: s => ({ kr: [[.24, [-48, 0, s * 6]], [.44, [-66, 0, s * 5]]] }), shin: { kr: [[.24, [84, 0, 0]], [.44, [70, 0, 0]]] }, foot: { kr: [[.24, [-36, 0, 0]], [.44, [10, 0, 0]]] } }, when: { pel: [.1, .74] } }), { pel, tor, head } = J;
  pel.add('frame', box(1.5, .75, 1.0)).add('second', at(front(sym([[.7, .36], [.45, -.46]]), .26), 0, 0, .6)).add('paint', at(box(1.6, .75, .4), 0, 0, -.55)); for (const s of [1, -1]) pel.add('paint', at(side([[-.6, .35], [.55, .35], [.4, -.45], [-.6, -.4]], .2), s * .9, 0, 0));
  tor.add('frame', at(cyl(.7, .75, 1.2, 14), 0, .1, -.1)); hollow(tor, 'paint', [[.95, .5], [1.3, 1.0], [1.36, 1.9], [.95, 2.42]], [-.95, -.6, .44, .54], .48, 1.13); sleeve(m, tor, 1.05, -.86, .45, 1.2, .8, .0, 'paint', null); mask(m, head, 'chef', .92); lids(m, tor, .5, 2.45, -.05, 1.05, [.22, .38], 'paint', 'second');
  // the drum: belly on the robot, tilts up at the back
  const cr = m.joint('cradle', tor, [[0, 1.0, .7], [0, 0, 0]], [[0, .55, 1.45], [-13, 0, 0]], { when: [.44, .84] }); cr.air = true; for (const s of [1, -1]) m.strut('cradlearm' + s, tor, [s * .5, .9, .2], cr, [s * .3, 0, -.3], .16);
  const dr = m.joint('drum', cr, [[0, 0, .35]], [[0, -.4, .0]], { when: [.44, .84] }); dr.rotor = 46; dr.add('second', at(turn([[.55, -1.95], [.72, -1.9], [.74, -1.65], [1.28, -.55], [1.34, .35], [1.0, 1.15], [.7, 1.3], [0, 1.3]], { n: 14 }))).add('dark', at(cyl(.5, .5, .08, 14), 0, -1.93, 0)).add('steel', at(turn([[1.3, -.5], [1.38, -.4], [1.38, -.25], [1.3, -.2]], { n: 14 }))); for (let i = 0; i < 14; i++) { const y = -1.35 + i * .17, f = y < -.55 ? .74 + (y + 1.65) / 1.1 * .54 : y < .35 ? 1.28 + (y + .55) / .9 * .06 : 1.34 - (y - .35) / .8 * .34; for (const o2 of [0, 180]) { const a = (i * 26 + o2) * D; dr.add('paint', at(at(box(.52, .24, .1, { c: .03 }), 0, 0, 0, 0, 0, 18), Math.sin(a) * (f + .01), y, Math.cos(a) * (f + .01), 0, a / D)); } }
  // cab: backpack that swings over the head
  const cb = m.joint('cab', tor, [[0, 1.3, -1.55], [-90, 0, 0]], [[0, 2.95, .1], [0, 0, 0]], { when: [.36, .76], kp: [[.56, [0, 3.0, -1.7]]] }); m.strut('cabarm', tor, [0, 2.0, -.7], cb, [0, -.4, -.3], .18);
  cb.add('frame', at(box(1.8, .4, 1.0), 0, -.5, -.2)).add('paint', at(side([[-.75, -.6], [1.0, -.6], [1.0, .1], [.2, .56], [-.75, .56]], 2.35, .08))).add('dark', at(side([[.9, -.02], [.24, .5], [.24, .62], [.98, .16]], 2.0, .02)), at(side([[.12, -.4], [.88, -.4], [.88, .06], [.2, .44], [.12, .44]], 2.4, .01))).add('second', at(box(2.4, .12, .3), 0, .58, -.05), at(box(2.4, 1.2, .1), 0, -.02, .0)).add('steel', at(box(2.4, .2, .26), 0, .58, -.6)); for (const s of [1, -1]) cb.add('lamp', at(box(.36, .08, .24), s * .8, .6, -.3)).add('steel', at(cylZ(.08, .08, 1.1, 8), s * 1.05, -.7, .5)); cb.add('hot', at(box(.3, .12, .1), .7, -.2, 1.02), at(box(.3, .12, .1), -.7, -.2, 1.02));
  const ch = m.joint('chute', pel, [[1.12, -.1, -.35], [0, 0, 6]], [[.0, -2.75, .75], [38, 0, 0]], { when: [.52, .88], kp: [[.7, [1.5, -2.2, .4]]] }); ch.add('steel', at(front([[-.26, .3], [.26, .3], [.2, -1.35], [-.2, -1.35]], .08, .02), 0, 0, .1), at(side([[-.14, .3], [.14, .3], [.14, -1.35], [-.08, -1.35]], .06, .01), .22, 0, 0), at(side([[-.14, .3], [.14, .3], [.14, -1.35], [-.08, -1.35]], .06, .01), -.22, 0, 0)).add('frame', at(box(.4, .3, .3), 0, .3, 0)); m.strut('chutearm', pel, [.3, -.3, 0], ch, [0, .3, 0], .1);
  for (const s of [1, -1]) {
    const W = (nm, par, a, b, w) => { const j = m.joint(nm + s, par, [a], [b], { when: w }); wheel(j, 0, 0, 0, .62, .5); }; W('w1', tor, [s * 1.05, 1.55, -.95], [s * 1.12, 2.5, -1.15], [.44, .72]); W('w2', m.named['thigh' + S2(s)], [s * .1, -.85, -.6], [s * .42, -1.0, -.85], [.5, .8]); W('w3', m.named['shin' + S2(s)], [s * .1, -.9, -.6], [s * .42, -.85, -.85], [.55, .85]);
    const q = J[S2(s)]; tor.add('frame', at(cylX(.32, .6), s * 1.45, 1.5, -.1));
    bone(q.arm, 1.3, .3, .52); q.arm.add('paint', at(turn([[.42, -.5], [.6, -.3], [.62, .25], [.4, .55], [0, .58]], { n: 10 }))).add('second', at(turn([[.62, -.12], [.65, -.05], [.65, .1], [.62, .16]], { n: 10 })), at(box(.5, .5, .56), 0, -.82, 0)); bone(q.fore, 1.35, .26, .5); q.fore.add('paint', at(turn([[.36, -1.15], [.44, -1.05], [.42, -.3], [.3, -.1]], { n: 10 }))).add('second', at(turn([[.45, -.95], [.46, -.8]], { n: 10 }))); fist(q.hand, .52);
    bone(q.thigh, 1.75, .32, .56); q.thigh.add('paint', at(box(.92, 1.15, .92, { tw: 1.08, td: 1.08 }), 0, -.82, .05)).add('second', at(box(.96, .14, .98), 0, -1.2, .05)); bone(q.shin, 1.75, .3, .54); q.shin.add('paint', at(box(.98, 1.25, 1.0, { tw: .9, td: .9 }), 0, -.92, .04)).add('second', at(box(.66, .4, .24), 0, .0, .48), at(box(1.0, .14, 1.02), 0, -1.35, .04)); q.foot.add('frame', cylX(.26, .56)).add('second', at(side([[-.5, -.42], [.8, -.42], [.86, -.16], [.2, .24], [-.46, .16]], .92, .1))).add('dark', at(box(.96, .1, 1.3), 0, -.4, .16));
  }
}

// ================= THRESHER, 12 m: combine harvester. It lies down on its chest: the arms reach ahead as the feeder and carry the header, the shins fold back over the thighs as the engine bay =================
function thresher(m) {
  const o = { hip: [1.0, -.25], leg: [1.8, 1.85], sh: [2.0, 1.95, 0], arm: [1.4, 1.35], head: [0, 2.6, .1], stance: { splay: 7, arm: 13, elbow: -22 } };
  const J = kit(m, { ...o, alt: { pel: [null, [90, 0, 0]], tor: [[0, .35, 0], [0, 0, 0]], head: [[0, 1.27, .03]], thigh: s => [[s * .55, -.2, .12], [0, 0, 0]], shin: [[0, -1.7, -.9], [178, 0, 0]], foot: [[0, -1.0, 0], [84, 0, 0]], arm: s => [[s * .56, 2.1, .1], [-155, 0, 0]], fore: [[0, -1.0, 0], [0, 0, 0]], hand: [[0, -.75, 0]] }, mid: { thigh: s => ({ kr: [[.26, [-52, 0, s * 6]]] }), shin: { kr: [[.26, [88, 0, 0]]] }, foot: { kr: [[.26, [-34, 0, 0]]] }, arm: s => ({ kp: [[.5, [s * 1.7, 2.3, .1]]], kr: [[.5, [-120, 0, s * 8]]] }) }, when: { arm: [.12, .78], fore: [.2, .8], pel: [.16, .66], tor: [.16, .66], thigh: [.06, .7], shin: [.06, .74], foot: [.06, .8] } }), { pel, tor, head } = J;
  pel.add('frame', box(1.7, .8, 1.2)).add('paint', at(box(1.9, .8, .4), 0, 0, -.6), at(front(sym([[.8, .4], [.5, -.45]]), .26), 0, 0, .72)).add('second', at(box(.9, .22, .12), 0, .12, .9));
  tor.add('frame', at(cyl(.75, .85, 1.1, 14), 0, .1, 0)); hollow(tor, 'paint', [[1.15, .5], [1.45, .85], [1.5, 1.95], [1.1, 2.45]], [-1.0, -.52, .62, .92], .5, 1.14); for (const s of [1, -1]) { tor.add('second', at(front([[s * .7, .6], [s * 1.3, .9], [s * 1.34, 1.7], [s * 1.1, 1.9], [s * .84, 1.6]], .12, .03), 0, 0, .94)); louvres(tor, s * 1.05, 1.2, 1.0, .3, .5, 3); } sleeve(m, tor, 1.25, -.9, .84, 1.2, .8, .1, 'paint', 'second');
  mask(m, head, 'scarecrow', .96); lids(m, tor, .5, 2.48, .04, 1.14);
  // in torso space the alt form drives towards +Y and its roof faces -Z
  const cab = m.joint('cab', tor, [[0, 1.55, -1.72], [-90, 0, 0]], [[0, 2.0, -1.62], [0, 0, 0]], { when: [.4, .74], kp: [[.58, [0, 1.95, -2.1]]] }); m.strut('cabarm', tor, [0, 1.4, -.7], cab, [0, -.2, .3], .2);
  cab.add('paint', at(box(1.9, 1.35, .2), 0, 0, .52), at(box(2.05, 1.6, .16), 0, .06, -.62), at(box(1.8, .2, 1.1), 0, -.56, -.05)).add('dark', at(side([[.44, -.46], [.44, .58], [-.54, .74], [-.54, -.46]], 1.66, .04))).add('steel', ...[1, -1].flatMap(s => [at(box(.07, .07, 1.06, { c: .01 }), s * .86, .64, -.04, -9), at(box(.07, .07, 1.06, { c: .01 }), s * .86, .05, -.04)])).add('lamp', ...[-.7, -.25, .25, .7].map(x => at(box(.24, .1, .1, { c: .01 }), x, .88, -.6))).add('hot', at(cyl(.09, .09, .2, 8), .6, -.4, -.78, 90));
  for (const s of [1, -1]) cab.add('steel', at(box(.05, .05, .5, { c: .01 }), s * 1.15, .7, -.3), at(box(.3, .05, .05, { c: .01 }), s * 1.02, .7, -.52)).add('dark', at(box(.2, .06, .34, { c: .02 }), s * 1.18, .72, -.1));
  // grain tank with flaps that open like a funnel
  const tk = m.joint('tank', tor, [[0, .3, -1.42], [0, 0, 0]], [[0, .5, -1.5], [0, 0, 0]], { when: [.34, .6] }); tk.add('paint', at(box(2.3, 1.35, .74, { tw: 1, td: 1 }), 0, 0, 0)).add('second', at(box(2.34, .14, .78), 0, .3, 0)); m.strut('tankarm', tor, [0, .7, -.7], tk, [0, 0, .2], .3);
  for (const s of [1, -1]) m.joint('flap' + s, tk, [[s * 1.06, 0, -.4], [0, s * 88, 0]], [[s * 1.06, 0, -.36], [0, s * -26, 0]], { when: [.74, .92] }).add('second', at(box(.09, 1.3, .62, { c: .02 }), 0, 0, -.3)); for (const s of [1, -1]) m.joint('flapy' + s, tk, [[0, s * .6, -.38], [s * -84, 0, 0]], [[0, s * .6, -.34], [s * -24, 0, 0]], { when: [.72, .9] }).add('second', at(box(2.0, .09, .5, { c: .02 }), 0, 0, -.24));
  // unloading auger: the shoulder cannon, folds back along the roof
  const sp = m.joint('spout', tor, [[1.25, 2.75, -.95], [-94, 0, 0]], [[1.42, 1.15, -1.72], [0, 0, 0]], { when: [.3, .72], kp: [[.5, [1.6, 2.5, -1.9]]] }); m.strut('spoutarm', tor, [1.05, 1.7, -.7], sp, [0, 0, 0], .24); sp.add('second', at(cyl(.27, .27, 2.7, 12), 0, -1.35, 0)).add('steel', at(cyl(.31, .31, .12, 12), 0, -.6, 0), at(cyl(.31, .31, .12, 12), 0, -1.7, 0)).add('frame', at(cyl(.34, .34, .5, 12), 0, 0, 0)); const s2 = m.joint('spout2', sp, [[0, -1.5, 0]], [[0, -2.6, 0]], { when: [.7, .9] }); s2.add('second', at(cyl(.22, .22, 1.2, 12), 0, -.6, 0)).add('dark', at(cyl(.2, .27, .5, 12), 0, -1.3, .1, -30));
  // engine hood: the coat tail, closes over the folded legs
  const hood = m.joint('hood', pel, [[0, -.75, -1.2], [6, 0, 0]], [[0, -1.12, -1.32], [0, 0, 0]], { when: [.44, .82], kp: [[.62, [0, -1.0, -1.9]]] }); m.strut('hoodarm', pel, [0, 0, -.6], hood, [0, .7, 0], .3);
  hood.add('paint', at(box(2.36, 2.5, .12, { c: .03 }), 0, 0, 0), ...[1, -1].map(s => at(side([[-.02, 1.22], [-.02, -1.24], [.86, -1.36], [1.1, -.6], [1.1, 1.22]], .1, .02), s * 1.2, 0, 0))).add('second', at(box(2.4, .16, .2), 0, .75, -.02), ...[1, -1].map(s => at(box(.06, 2.2, .14, { c: .01 }), s * 1.27, -.05, .62))).add('dark', at(box(1.7, 1.0, .08), 0, -.35, -.08), ...[1, -1].map(s => at(box(.05, .8, .34, { c: .01 }), s * 1.27, -.6, .3))).add('hot', ...[1, -1].map(s => at(box(.26, .1, .14), s * .98, -1.28, .1))); for (let i = 0; i < 5; i++) hood.add('steel', at(box(1.6, .06, .06, { c: .01 }), 0, -.75 + i * .2, -.13));
  const tail = m.joint('chop', hood, [[0, -1.0, .2], [0, 0, 0]], [[0, -1.3, .2], [24, 0, 0]], { when: [.74, .94] }); tail.add('paint', at(box(2.2, .1, 1.1, { c: .02 }), 0, -.02, .42)).add('dark', at(box(1.7, .34, .3), 0, -.1, .95));
  for (const s of [1, -1]) {
    const w = m.joint('wheel' + s, tor, [[s * 1.75, 1.0, -1.6], [0, 0, 0]], [[s * 1.92, 1.25, .62], [0, 0, 0]], { when: [.42, .76], kp: [[.6, [s * 2.35, 1.1, -.7]]] }); wheel(w, 0, 0, 0, 1.05, .66); w.add('second', at(cylX(.55, .7, 12))); m.strut('axle' + s, tor, [s * 1.0, 1.0, -.4], w, [s * -.3, 0, 0], .22);
    const q = J[S2(s)]; tor.add('frame', at(cylX(.36, .5), s * 1.65, 1.6, 0));
    const r = m.joint('rear' + s, q.thigh, [[s * .72, -.85, -.1], [0, 0, 0]], [[s * .86, -1.2, 1.0], [0, 0, 0]], { when: [.5, .8] }); wheel(r, 0, 0, 0, .56, .4); m.strut('rearax' + s, q.thigh, [s * .1, -1.0, .1], r, [s * -.1, 0, 0], .2);
    bone(q.arm, 1.4, .32, .56); q.arm.add('paint', at(front([[-.4, -.55], [.46, -.6], [.5, .3], [.3, .56], [-.4, .5]].map(([x, y]) => [s * x, y]), 1.1, .12), s * .02, 0, 0)).add('second', at(box(.6, .5, .7), 0, -.9, 0)); bone(q.fore, 1.35, .28, .54); q.fore.add('paint', at(box(.8, 1.0, .84, { tw: .94, td: .94 }), 0, -.66, 0)).add('second', at(box(.84, .16, .88), 0, -.95, 0)); fist(q.hand, .5);
    bone(q.thigh, 1.8, .33, .6); q.thigh.add('paint', at(side([[-.45, .2], [.5, .25], [.5, -.5], [.46, -1.4], [-.42, -1.4], [-.48, -.5]], .92, .1))); bone(q.shin, 1.85, .3, .58); q.shin.add('paint', at(box(.84, 1.35, .84, { tw: .92, td: .92 }), 0, -.94, 0)).add('second', at(box(.6, .42, .2), 0, -.05, .4)); q.foot.add('frame', cylX(.26, .56)).add('paint', at(side([[-.5, -.42], [.85, -.42], [.85, -.14], [.2, .24], [-.45, .16]], .86, .07))).add('second', at(box(.9, .16, .24), 0, -.32, .8));
    // half of the header rides on each forearm. s * x is up once it lies down, -y is the outer end, +z is ahead
    const he = m.joint('header' + s, q.fore, [[s * 1.06, -.62, 0], [0, 0, 0]], [[s * .72, -1.12, .02], [65, 0, s * 90]], { when: [.48, .84], kp: [[.64, [s * 1.7, -.9, 0]]], kr: [[.64, [20, 0, s * 40]]] }), X = (g, u, y, z, rx = 0, ry = 0, rz = 0) => at(g, s * u, y, z, rx, ry, rz); he.air = true; m.strut('headarm' + s, q.fore, [s * .2, -.75, 0], he, [s * -.4, .5, -.2], .22);
    he.add('paint', X(box(.09, 2.5, 1.3, { c: .02 }), -.54, 0, .12), X(box(1.15, 2.5, .1, { c: .02 }), 0, 0, -.5), at(front([[-.58, -.56], [-.58, 1.15], [-.34, 1.15], [.35, .3], [.62, -.5]].map(([u, z]) => [s * u, z]), .08, .01), 0, -1.27, 0, 90)).add('second', X(box(.12, 2.5, .16, { c: .02 }), .6, 0, -.5)); 
    for (let i = 0; i < 10; i++) he.add('steel', X(front([[-.07, 0], [.07, 0], [0, .3]], .04, .005), -.55, -1.1 + i * .25, .76, 90));
    const au = m.joint('auger' + s, he, [[s * -.18, 0, -.12]]); au.rotor = 200; au.add('steel', at(cyl(.13, .13, 2.4, 8))); for (let i = 0; i < 9; i++) au.add('dark', at(cyl(.27, .27, .05, 10), 0, -1.08 + i * .27, 0, 14));
    const re = m.joint('reel' + s, he, [[s * -.02, 0, .22]], [[s * .3, 0, .62]], { when: [.72, .92] }); re.rotor = 130; re.add('steel', at(cyl(.06, .06, 2.4, 8))); for (let i = 0; i < 6; i++) { const a = i * 60 * D, x = Math.sin(a) * .5, z = Math.cos(a) * .5; re.add('second', at(box(.07, 2.36, .07, { c: .01 }), x, 0, z)); for (const y of [-1.1, 0, 1.1]) re.add('steel', at(box(.04, .05, .5, { c: .005 }), x / 2, y, z / 2, 0, a / D)); for (let k = 0; k < 8; k++) re.add('dark', at(box(.025, .03, .18, { c: .004 }), x * 1.16, -1.05 + k * .3, z * 1.16, 0, a / D)); }
    m.strut('reelarm' + s, he, [s * .45, -1.2, -.4], re, [0, -1.2, 0], .07);
  }
}

// ================= GANTRY, 90 m: space rocket. Never lies down: it stands to attention, the legs shut into the first stage and the shoulder guards close as the nose =================
function gantry(m) {
  const R = 1.36, o = { hip: [.85, -.25], leg: [1.9, 1.95], sh: [2.0, 1.85, 0], arm: [1.4, 1.4], head: [0, 2.5, .05], stance: { splay: 5, arm: 9, elbow: -18 } };
  const J = kit(m, { ...o, alt: { pel: null, tor: [[0, .55, 0]], head: [[0, 1.24, 0]], thigh: s => [[s * .02, -.25, 0], [0, 0, 0]], shin: [null, [0, 0, 0]], foot: s => [[s * .62, -1.62, 0], [0, s * 90, 0]], arm: s => [[s * 1.86, -1.15, 0], [0, 0, 0]], fore: [null, [0, 0, 0]], hand: [[0, -.85, 0]] }, mid: { arm: s => ({ kp: [[.5, [s * 2.0, 1.2, 0]]] }), thigh: s => ({ kr: [[.2, [-20, 0, s * 8]]] }), shin: { kr: [[.2, [36, 0, 0]]] }, foot: s => ({ kr: [[.2, [-16, 0, -s * 8]]] }) }, when: { thigh: [.06, .54], shin: [.06, .5], foot: [.3, .7], arm: [.24, .86], fore: [.24, .7] } }), { pel, tor, head } = J;
  const half = (j, mat, pts, s, x = 0, y = 0, th = .12, n = 16) => j.add(mat, at(turn(pts, { s, n, th }), x, y, 0));
  pel.add('frame', box(1.4, .75, 1.0)).add('paint', at(front(sym([[.66, .36], [.4, -.46]]), .24), 0, 0, .62), at(box(1.4, .7, .3), 0, 0, -.58)).add('second', at(box(.7, .22, .1), 0, .1, .76));
  tor.add('frame', at(cyl(.64, .7, 1.3, 14), 0, .05, 0)); hollow(tor, 'paint', [[.72, .5], [.98, 1.0], [1.0, 1.85], [.72, 2.24]], [-.72, -.5, .54, .74], .46, 1.12); tor.add('second', at(box(1.2, .16, .12), 0, .98, .76)).add('dark', at(cylZ(.34, .34, .1, 20), 0, 1.5, .76)).add('eye', at(ring(.34, .035, 24), 0, 1.5, .82)).add('hot', at(cylZ(.14, .14, .08, 16), 0, 1.5, .82)); sleeve(m, tor, .84, -.62, .58, 1.15, .8, -.02, 'paint', 'second');
  mask(m, head, 'astronaut', .86); lids(m, tor, .46, 2.28, .02, 1.04);
  for (const s of [1, -1]) {
    const r = s > 0 ? R : R - .13, b = m.joint('hull' + s, tor, [[0, .75, -.22], [0, s * 90, 0]], [[0, .55, 0], [0, 0, 0]], { when: [.36, .72], kp: [[.54, [s * .5, .7, -.7]]], kr: [[.54, [0, s * 80, 0]]] }); half(b, 'paint', [[r, -1.6], [r, 1.75]], s, 0, 0, .1); half(b, 'second', [[r + .03, -1.55], [r + .03, -1.3]], s, 0, 0, .1); half(b, 'dark', [[r + .02, 1.0], [r + .02, 1.12]], s, 0, 0, .1); b.add('hot', at(box(.06, 1.1, .16), s * (r + .01), .1, 0)); for (let i = 0; i < 4; i++) b.add('second', at(box(.2, .2, .04, { c: .005 }), s * r * .72, .75 - i * .36, r * .7, 0, s * 45));
    const c = m.joint('fairing' + s, tor, [[s * 2.42, 1.5, 0], [0, 0, s * -7]], [[0, 2.28, 0], [0, 0, 0]], { when: [.42, .86], kp: [[.62, [s * 2.5, 2.7, 0]], [.74, [s * 1.6, 2.9, 0]]] }); half(c, 'paint', [[1.36, -.1], [1.36, .05], [1.06, .4], [1.06, 1.55], [.86, 2.2], [.42, 2.8], [.12, 3.0]], s, 0, 0, .1); half(c, 'second', [[1.09, .55], [1.09, .8]], s, 0, 0, .1); half(c, 'dark', [[1.08, 1.3], [1.08, 1.42]], s, 0, 0, .1); if (s > 0) { const e = m.joint('escape', c, [[0, 1.9, 0]], [[0, 2.95, 0]], { when: [.84, 1] }); e.add('steel', at(cyl(.05, .04, 1.1, 8), 0, .5, 0)).add('second', at(cyl(.1, .02, .4, 8), 0, 1.2, 0)); } m.strut('fairarm' + s, tor, [s * .8, 1.8, 0], c, [s * .9, .3, 0], .14);
    const q = J[S2(s)]; tor.add('frame', at(cylX(.33, .5), s * 1.1, 1.6, 0));
    bone(q.arm, 1.4, .3, .54); q.arm.add('paint', at(turn([[.52, -.7], [.54, -.6], [.54, .3], [.3, .78], [.03, 1.0]], { n: 12 }))).add('second', at(turn([[.56, -.1], [.57, .1]], { n: 12 })), at(cyl(.36, .36, .5, 12), 0, -.95, 0)); bone(q.fore, 1.4, .27, .5); q.fore.add('paint', at(turn([[.5, -1.4], [.52, -1.3], [.5, -.3], [.38, -.05]], { n: 12 }))).add('second', at(turn([[.54, -1.1], [.54, -.9]], { n: 12 }))); fist(q.hand, .5); const nz = m.joint('srb' + s, q.fore, [[0, -.8, 0]], [[0, -1.45, 0]], { when: [.72, .9] }); nz.add('dark', at(cyl(.46, .28, .6, 14), 0, -.1, 0)).add('hot', at(cyl(.36, .36, .04, 14), 0, -.4, 0)); m.strut('clamp' + s, tor, [s * .9, .3, 0], q.arm, [s * -.4, .3, 0], .16);
    const tk = m.joint('tank' + s, tor, [[s * .74, .9, -1.5], [0, 0, 0]], [[s * .95, -2.3, -1.42], [0, 0, 0]], { when: [.5, .82] }); tk.add('second', at(turn([[.42, -1.7], [.46, -1.6], [.46, 1.3], [.26, 1.75], [.02, 1.95]], { n: 12 }))).add('dark', at(cyl(.4, .24, .4, 12), 0, -1.85, 0), at(turn([[.47, .9], [.48, 1.0]], { n: 12 }))).add('hot', at(cyl(.3, .3, .04, 12), 0, -2.05, 0)); m.strut('tankarm' + s, tor, [s * .5, .8, -.5], tk, [0, 1.5, .2], .14);
    bone(q.thigh, 1.9, .31, .5); const X = s * -.12; half(q.thigh, 'paint', [[1.2, -1.72], [1.2, -.15]], s, X, 0, .34, 12); q.thigh.add('paint', at(box(.5, 1.35, 1.1), s * .15, -.88, 0)); half(q.thigh, 'second', [[1.23, -.6], [1.23, -.4]], s, X, 0, .3, 12);
    bone(q.shin, 1.95, .29, .5); half(q.shin, 'paint', [[1.34, -1.78], [1.2, -1.3], [1.2, -.12]], s, X, 0, .4, 12); q.shin.add('paint', at(box(.52, 1.5, 1.2), s * .15, -.98, 0)).add('second', at(box(.6, .42, .26), s * .1, .02, .5)); half(q.shin, 'second', [[1.23, -.75], [1.23, -.5]], s, X, 0, .4, 12);
    const bl = m.joint('bell' + s, q.shin, [[s * .3, -1.1, 0]], [[s * .5, -1.95, 0]], { when: [.6, .84] }); for (const z of [.42, -.42]) bl.add('dark', at(cyl(.4, .22, .62, 14), 0, 0, z)).add('hot', at(cyl(.32, .32, .04, 14), 0, -.32, z));
    q.foot.add('frame', cylX(.24, .54)).add('second', at(side([[-.5, -.42], [1.15, -.42], [1.2, -.26], [.3, .5], [.0, .6], [-.4, .3]], .62, .08))).add('paint', at(box(.66, .14, .5), 0, -.34, .7));
  }
}


// ================= SMELTER, 35 m: dragon. Neck and tail unroll out of the back, the cape is a pair of folded wings =================
function smelter(m) {
  const T = 74, o = { hip: [1.05, -.3], leg: [1.85, 1.8], sh: [2.05, 1.95, 0], arm: [1.6, 1.6], head: [0, 2.6, .12], stance: { splay: 6, arm: 12, elbow: -24 } };
  const J = kit(m, { ...o, alt: { ...quad(o, { T, hl: 2.3, fl: .1, fa: .5, ext: .3, fh: .46, hh: .62, bf: -1 }), head: [[0, 1.27, .08]], hand: null } }), { pel, tor, head } = J;
  pel.add('frame', box(1.8, .8, 1.2)).add('paint', at(front(sym([[.82, .4], [.5, -.48]]), .28), 0, 0, .7), at(box(2.0, .9, .5), 0, 0, -.62)).add('second', at(front(sym([[.4, .24], [.04, -.4]]), .14), 0, 0, .88)); for (const s of [1, -1]) pel.add('paint', at(side([[-.65, .4], [.6, .4], [.4, -.7], [-.6, -.45]], .22), s * 1.02, 0, 0));
  tor.add('frame', at(cyl(.7, .8, 1.3, 14), 0, .1, 0)); hollow(tor, 'paint', [[1.0, .45], [1.5, 1.0], [1.58, 1.9], [1.05, 2.42]], [-.88, -.5, .68, .92], .5, 1.13); for (let i = 0; i < 5; i++) tor.add('second', at(front(sym([[.25 + i * .08, 0], [.42 + i * .1, .14], [.25 + i * .08, .28]]), .14, .03), 0, .62 + i * .33, .96)); for (const s of [1, -1]) louvres(tor, s * 1.05, 1.35, .94, .36, .7, 5); sleeve(m, tor, 1.15, -.78, .72, 1.2, .8, .06, 'paint', 'second');
  mask(m, head, 'emperor', .94); lids(m, tor, .48, 2.46, .05, 1.2);
  const horn = (p, i, q) => p.add('second', at(side([[-.05, .1], [-.05, -.35], [-.62 * q, -.02]].map(([z, y]) => [z, y]), .12, .02), 0, .85, -.42 * q));
  const N = tele(m, tor, 'neck', [[0, 1.25, -1.5], [0, 0, 0]], [[0, 1.85, -.25], [-32, 0, 0]], { n: 6, L: 1.05, w: 1.05, h: .98, k: .92, dir: 1, rot: [0, -20, -8, 10, 18, 20], when: [.3, .84], sway: .8, dress: horn });
  const h = m.joint('drake', N[5], [[0, .4, 0], [100, 0, 0]], [[0, 1.02, 0], [-46, 0, 0]], { when: [.58, .92], i: [2, 3, 0, 1] }); h.add('frame', cylX(.24, .5)).add('paint', side([[-.5, -.26], [.5, -.3], [1.5, -.2], [1.66, .02], [1.5, .2], [.95, .22], [.55, .52], [.1, .66], [-.5, .5]], .84, .12)).add('second', at(box(.3, .1, .8), 0, .3, 1.05, 10)).add('hot', at(box(.5, .06, 1.2), 0, -.26, .75)); for (const s of [1, -1]) { h.add('eye', at(box(.05, .12, .3), s * .44, .26, .5, 12)).add('dark', at(box(.1, .06, .14), s * .16, .2, 1.56)).add('second', at(side([[.7, .3], [.2, .5], [.1, .72], [.75, .42]], .12, .02), s * .36, 0, 0)); for (let i = 0; i < 5; i++) h.add('steel', at(cyl(.05, .005, .26, 5), s * .3, -.3, .7 + i * .2, 180));
    let p = m.joint('horn' + s, h, [[s * .3, .5, -.25], [6, 0, 0]], [[s * .3, .5, -.3], [30, s * -16, 0]], { when: [.8, .97] }); p.add('second', at(cylZ(.09, .16, .8, 8), 0, .0, -.35), at(cylZ(.01, .09, .8, 8), 0, .14, -1.08, 22)); m.joint('frill' + s, h, [[s * .4, .1, -.3], [0, s * 4, 0]], [[s * .4, .1, -.3], [0, s * -38, 0]], { when: [.8, .97] }).add('paint', at(side([[.1, .3], [.1, -.3], [-.7, -.6], [-.5, -.1], [-.95, .1], [-.5, .3], [-.7, .7]], .07, .015))); }
  const jw = m.joint('jaw', h, [[0, -.28, -.1]], [[0, -.28, -.1], [20, 0, 0]], { when: [.84, 1], i: [4, 0, 0, .8] }); jw.add('paint', side([[-.2, .02], [1.5, .02], [1.6, -.12], [.6, -.28], [-.2, -.24]], .62, .07)); for (const s of [1, -1]) for (let i = 0; i < 4; i++) jw.add('steel', at(cyl(.045, .005, .22, 5), s * .22, .1, .85 + i * .2)); jw.add('second', at(side([[1.1, -.18], [1.4, -.14], [1.0, -.62]], .1, .02)));
  const K = tele(m, pel, 'tail', [[0, .1, -1.5], [178, 0, 0]], [[0, 0, -.15], [-T + 80, 0, 0]], { n: 9, L: 1.12, w: 1.15, h: 1.05, k: .84, rot: [0, -5, -3, 0, 3, 5, 6, 6, 5].map((x, i) => [x, 0, i > 3 ? 5 : 0]), when: [.32, .9], dress: (p, i, q) => p.add('second', at(side([[-.05, -.1], [-.05, .38], [-.62 * q, .05]], .12, .02), 0, -.85, -.42 * q)) }); m.joint('spade', K[8], [[0, -.4, 0], [0, 0, 0]], [[0, -1.0, 0], [0, 0, 0]], { when: [.86, 1] }).add('second', at(front(sym([[.05, .1], [.42, -.25], [.3, -.3], [.01, -1.1]]), .12, .02)));
  for (const s of [1, -1]) {
    // wing: arm bone, then four fingers that open like an umbrella
    const wa = m.joint('wing' + s, tor, [[s * .5, 2.1, -1.0], [4, 0, s * 8]], [[s * .95, 1.75, -.75], [-24, s * 8, s * 118]], { when: [.42, .8], i: [1, 0, 0, s], o: [0, s * 7, s * 5, 0] }); wa.add('frame', cylZ(.22, .22, .3, 10)).add('paint', at(side([[-.2, .15], [.2, .15], [.14, -2.2], [-.14, -2.2]], .32, .04))).add('second', at(cylZ(.18, .18, .4, 10), 0, -2.15, 0), at(side([[.1, -2.1], [.2, -2.3], [.75, -2.1]], .12, .02)));
    m.joint('skin' + s, wa, [[0, -.1, -.03], [0, s * 88, 0]], [[0, -.1, -.03], [0, 0, 0]], { when: [.58, .88] }).add('paint', at(front([[0, 0], [0, -2.05], [s * -1.9, -2.5], [s * -1.5, -1.5], [s * -1.75, -.6]].map(([x, y]) => [x, y]), .06, .012)));
    [-6, -38, -70, -98].forEach((a, i) => { const L = [3.7, 3.5, 3.0, 2.5][i], W = L * .58, f = m.joint('finger' + s + i, wa, [[0, -2.15, -.02 - i * .07], [0, 0, s * (4 - i * 2)]], [[0, -2.15, -.02 - i * .035], [0, 0, s * a]], { when: [.52 + i * .04, .84 + i * .04], o: [0, s * 3, 0, .5] }); f.add('second', at(side([[-.09, .1], [.09, .1], [.03, -L], [-.03, -L]], .14, .02))); f.add('paint', at(front(i < 3 ? [[0, -.1], [0, -L * .97], [s * -W * .55, -L * .72], [s * -W * .92, -L * .8], [s * -.1, -.1]] : [[0, -.1], [0, -L * .97], [s * -W * .5, -L * .6], [s * -.12, -.1]], .05, .01), 0, 0, -.02)); });
    const q = J[S2(s)]; tor.add('frame', at(cylX(.36, .5), s * 1.65, 1.6, 0));
    bone(q.arm, 1.6, .34, .64); q.arm.add('paint', at(front([[s * -.38, -.55], [s * .44, -.7], [s * .74, .18], [s * .34, .62], [s * -.38, .54]], 1.25, .15), s * .05, 0, 0)).add('second', at(front([[s * .3, .3], [s * .7, .22], [s * 1.1, .95], [s * .5, .62]], .2, .03), 0, 0, 0), at(box(.6, .16, .7), 0, -1.3, 0)); q.arm.add('paint', at(box(.58, .6, .66), 0, -1.0, 0)); bone(q.fore, 1.6, .3, .56); plate(q.fore, 'paint', .76, .94, .64, -.02, -1.35); q.fore.add('second', at(side([[-.36, -.2], [-.85, .15], [-.5, -.75]], .16, .02)));
    q.hand.add('frame', cylX(.26, .5)).add('paint', at(box(.66, .4, .6, { c: .08 }), 0, -.16, .05)); for (const x of [-.22, 0, .22]) q.hand.add('dark', at(box(.17, .24, .36), x, -.32, .34)).add('second', at(side([[0, .1], [.42, -.12], [0, -.1]], .11, .015), x, -.33, .46));
    bone(q.thigh, 1.85, .38, .72); q.thigh.add('paint', at(side([[-.8, .3], [.62, .42], [.88, -.4], [.48, -1.45], [-.45, -1.45], [-.95, -.4]], .96, .14), s * .05, 0, 0)).add('second', at(side([[-.3, .1], [.4, .1], [.2, -.9]], .1, .02), s * .56, 0, 0)); bone(q.shin, 1.8, .32, .64); plate(q.shin, 'paint', .8, 1.02, .6, .05, -1.5); q.shin.add('second', at(side([[.24, .4], [.7, .3], [.55, -.45], [.24, -.4]], .58, .06))); paw(q.foot, 1.0, 1.35, 3, .42, 'paint', .4);
  }
}

// ================= GRAPNEL, 100 m: kraken. The long coat is eight tentacles; the robot tucks its knees up and the mantle shuts over all of it =================
function grapnel(m) {
  const o = { hip: [.85, -.25], leg: [1.9, 1.85], sh: [1.85, 1.95, 0], arm: [1.35, 1.35], head: [0, 2.55, .08], stance: { splay: 5, arm: 11, elbow: -20 } };
  const J = kit(m, { ...o, alt: { pel: null, tor: [[0, .3, 0], null], head: [[0, 1.27, .02]], thigh: s => [[s * .5, 1.35, .05], [0, 0, 0]], shin: [[0, -.3, 0], [0, 0, 0]], foot: [[0, -1.45, 0], [0, 0, 0]], arm: s => [[s * 1.0, 1.75, -.1], [0, 0, 0]], fore: [[0, -1.1, .35], [-174, 0, 0]], hand: [[0, -.85, 0]] }, when: { thigh: [.08, .74], shin: [.08, .72], foot: [.08, .7], arm: [.08, .4], fore: [.1, .42] }, mid: { thigh: s => ({ kp: [[.46, [s * .85, -.25, 0]]], kr: [[.22, [-20, 0, s * 5]], [.46, [0, 0, s * 2]]] }), shin: { kp: [[.46, [0, -1.9, 0]]], kr: [[.22, [38, 0, 0]], [.46, [0, 0, 0]]] }, foot: s => ({ kp: [[.46, [0, -1.85, 0]]], kr: [[.22, [-18, 0, -s * 5]], [.46, [0, 0, -s * 2]]] }) } }), { pel, tor, head } = J;
  pel.add('frame', box(1.5, .75, 1.1), at(cyl(1.1, 1.25, .5, 12), 0, .3, 0)).add('paint', at(front(sym([[.72, .38], [.45, -.46]]), .26), 0, 0, .66), at(turn([[1.2, .0], [1.42, .3], [1.3, .6]], { n: 12 }))).add('second', at(box(.7, .5, .12), 0, .1, .84), at(turn([[1.43, .24], [1.45, .36]], { n: 12 })));
  tor.add('frame', at(cyl(.68, .74, 1.3, 14), 0, .1, 0)); hollow(tor, 'paint', [[.9, .5], [1.28, 1.0], [1.34, 1.9], [.92, 2.36]], [-.78, -.5, .6, .8], .48, 1.13); for (const s of [1, -1]) { tor.add('second', at(front([[s * .08, .6], [s * .9, .72], [s * 1.12, 1.2], [s * .5, 1.0], [s * .08, 1.3]], .14, .03), 0, 0, .82)); for (let i = 0; i < 3; i++) tor.add('hot', at(cylZ(.08, .08, .08, 10), s * .3, .85 + i * .3, .86)); } tor.add('steel', at(ring(.17, .05, 16), 0, 2.02, .9), at(box(.1, .9, .1), 0, 1.45, .9), at(box(.62, .1, .1), 0, 1.72, .9), at(front([[-.62, 1.3], [-.42, 1.02], [0, .84], [.42, 1.02], [.62, 1.3], [.4, 1.18], [0, 1.02], [-.4, 1.18]], .1, .02), 0, 0, .9)); sleeve(m, tor, 1.02, -.7, .64, 1.1, .8, .2, 'paint', 'second');
  mask(m, head, 'pirate', .93); lids(m, tor, .48, 2.4, .04, 1.1);
  for (const s of [1, -1]) { // mantle halves: a high-collared cape on the back that swings round and buttons up over the body
    const r = s > 0 ? 1 : .955, X = .84, P = [[1.62, -.7], [1.95, .1], [2.05, 1.0], [1.8, 2.3], [1.2, 3.6], [.5, 4.5], [.02, 4.8]].map(([x, y]) => [x * r, y * (s > 0 ? 1 : .99)]), c = m.joint('mantle' + s, tor, [[0, -1.0, -.3], [0, s * 90, 0]], [[0, -.1, -.05], [-8, 0, 0]], { when: [.34, .66], kp: [[.5, [s * .5, -.5, -.2]]], kr: [[.5, [0, s * 50, 0]]] }); c.add('paint', turn(P, { s, n: 16, th: .12, sx: X }));
    c.add('second', turn([[1.64 * r, -.74], [1.74 * r, -.72], [1.86 * r, -.36], [1.78 * r, -.34]], { s, n: 16, sx: X, th: .04 })); for (const [y, a] of [[1.9, 28], [2.7, 40], [1.4, 118], [2.3, 128], [3.1, 112], [.6, 132]]) { const R = (y < 1 ? 1.95 + (y - .1) * .11 : y < 2.3 ? 2.05 - (y - 1) * .19 : 1.8 - (y - 2.3) * .46) * r; c.add('second', at(cylZ(.17, .2, .1, 8), s * Math.sin(a * D) * R * X * .98, y, Math.cos(a * D) * R * .98, -12, s * a)); }
    m.joint('fin' + s, c, [[s * 1.0 * r, 3.0, 0], [0, s * 84, s * -4]], [[s * 1.0 * r, 3.1, 0], [0, 0, s * -4]], { when: [.72, .94], o: [0, s * 9, 0, 0] }).add('second', at(front([[0, -1.1], [s * 1.2, -.3], [s * 1.5, .5], [s * .7, 1.1], [s * -.1, 1.3]], .14, .03)));
    const A = 58, ex = s * Math.sin(A * D) * 1.98 * r * X, ez = Math.cos(A * D) * 1.98 * r; c.add('second', at(ring(.56, .1, 16), ex, .55, ez, 0, s * A)).add('dark', at(cylZ(.5, .5, .1, 16), ex, .55, ez, 0, s * A));
    const e = m.joint('eye' + s, c, [[ex * .74, .55, ez * .74], [0, s * A, 0]], [[ex * 1.06, .55, ez * 1.06], [0, s * A, 0]], { when: [.72, .9] }); e.add('frame', at(cylZ(.3, .3, .3, 12), 0, 0, -.2)).add('second', at(cylZ(.47, .42, .2, 14), 0, 0, 0)).add('eye', at(cylZ(.33, .3, .1, 14), 0, 0, .12)).add('dark', at(box(.46, .13, .1, { c: .03 }), 0, 0, .17));
  }
  // eight tentacles: two flat layers of coat tail behind the legs. The inner layer is drawn round the hips to the front like a curtain
  for (let i = 0; i < 8; i++) { const s = i < 4 ? 1 : -1, n = i % 4, fr = n < 2, col = n % 2, fb = s * [67.5, 22.5, 157.5, 112.5][n], fa = fr ? 0 : 180, r1 = [Math.sin(fb * D) * 1.15, Math.cos(fb * D) * 1.2], w = fr ? [.1 + (1 - col) * .05, .46 + (1 - col) * .05] : [.24, .54], x0 = s * (.39 + col * .78), z0 = fr ? -.86 : -1.5;
    let p = m.joint('root' + i, tor, [[x0, -1.35, z0], [0, fa, 0]], [[r1[0], -.35, r1[1]], [0, !fr && s < 0 ? 360 + fb : fb, 0]], { when: w, ...(fr ? { kp: [[.3, [s * (2.3 + col * .1), -.75, col ? .5 : -.3]]], kr: [[.3, [0, s * (col ? 80 : 95), 0]]] } : {}) }); p.add('frame', cylX(.3, .5)); const tw = i % 2 ? 1 : -1, cur = i % 3;
    const bend = [[-58, 0], [-16, 6 * tw], [-6, 10 * tw], [2, 12 * tw], [4, 14 * tw], [-14, 16 * tw], [-42 - cur * 14, 12 * tw], [-62 - cur * 10, 0]];
    for (let k = 0; k < 8; k++) { const q = .84 ** k, L = .98 * (.93 ** k), P = .98 * (.93 ** (k - 1)); p = m.joint('ten' + i + k, p, [[0, k ? -P * .56 : 0, 0], [0, 0, 0]], [[0, k ? -P * .93 : 0, 0], [bend[k][0], 0, bend[k][1]]], { when: [.44 + k * .035 + n * .012, .74 + k * .03 + n * .008], o: [k ? 3.5 : 0, 0, k ? 4 : 0, i * 1.7 - k * .8] }); p.add('paint', at(box(.74 * q, L, .66 * q, { tw: 1 / .86, td: 1 / .86, c: .1 * q }), 0, -L / 2, 0)); for (const y of [.28, .72]) p.add('second', at(cylZ(.17 * q, .2 * q, .12, 8), 0, -L * y, -.36 * q)); }
  }
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.3, .5), s * 1.2, 1.6, 0));
    bone(q.arm, 1.35, .3, .54); q.arm.add('paint', at(front([[s * -.34, -.48], [s * .4, -.58], [s * .6, .2], [s * .28, .54], [s * -.34, .48]], 1.05, .13), s * .05, 0, 0)).add('second', at(box(.9, .1, 1.1), s * .1, .36, 0, 0, 0, s * -20), at(box(.52, .46, .58), 0, -.86, 0)); bone(q.fore, 1.35, .26, .5); q.fore.add('paint', at(box(.66, .95, .74, { tw: .84, td: .84 }), 0, -.66, 0)).add('second', at(box(.76, .24, .84), 0, -.98, 0)); if (s > 0) fist(q.hand, .5); else q.hand.add('frame', at(cyl(.16, .22, .3, 10), 0, -.12, 0)).add('steel', at(new THREE.TorusGeometry(.3, .07, 6, 14, Math.PI * 1.25), 0, -.62, 0, 0, 90, -120));
    bone(q.thigh, 1.9, .3, .56); q.thigh.add('paint', at(side([[-.5, .15], [.46, .2], [.56, -.5], [.36, -1.5], [-.38, -1.5], [-.56, -.5]], .8, .11))); bone(q.shin, 1.85, .28, .54); q.shin.add('dark', at(box(.72, 1.0, .74, { tw: 1.12, td: 1.12 }), 0, -1.2, 0)).add('second', at(box(.86, .26, .9), 0, -.62, 0)); q.shin.add('paint', at(box(.6, .5, .3), 0, -.05, .42)); q.foot.add('frame', cylX(.24, .5)).add('dark', at(side([[-.46, -.42], [.9, -.42], [.95, -.14], [.2, .24], [-.42, .16]], .74, .08))).add('second', at(box(.4, .26, .1), 0, -.02, .5, -36));
  }
}

// ================= PENDULUM, 80 m: clock tower. Legs close into the shaft, arms rise as the corner spires, the roof shuts over the head =================
function pendulum(m) {
  const o = { hip: [.85, -.25], leg: [1.95, 1.95], sh: [1.95, 1.9, 0], arm: [1.4, 1.4], head: [0, 2.55, .06], stance: { splay: 4, arm: 9, elbow: -14 } };
  const J = kit(m, { ...o, alt: { pel: null, tor: [[0, .5, 0]], head: [[0, 1.25, 0]], thigh: s => [[s * .56, -.02, 0], [0, 0, 0]], shin: [[0, -1.42, 0], [0, 0, 0]], foot: [null, [0, 0, 0]], arm: s => [[s * 1.62, .35, 0], [-180, 0, 0]], fore: [null, [0, 0, 0]], hand: [[0, -.95, 0]] }, mid: { thigh: s => ({ kr: [[.2, [-18, 0, s * 6]]] }), shin: { kr: [[.2, [32, 0, 0]]] }, foot: s => ({ kr: [[.2, [-14, 0, -s * 6]]] }) }, when: { thigh: [.06, .54], shin: [.06, .5], foot: [.3, .64], arm: [.22, .72], fore: [.22, .7] } }), { pel, tor, head } = J;
  const win = (j, x, y, z, w, h, ry = 0) => j.add('lamp', at(at(front([[-w / 2, 0], [w / 2, 0], [w / 2, h * .7], [0, h], [-w / 2, h * .7]], .06, .005), 0, 0, 0), x, y, z, 0, ry)); // pointed window
  pel.add('frame', box(1.5, .75, 1.2)).add('paint', at(box(2.05, .7, 1.7, { c: .06 }), 0, .1, 0)).add('second', at(box(2.2, .14, 1.86, { c: .03 }), 0, .4, 0));
  tor.add('frame', at(cyl(.7, .76, 1.2, 14), 0, .1, 0)); hollow(tor, 'paint', [[1.18, .4], [1.24, .5], [1.24, 2.2], [1.14, 2.36]], [-1.0, -.5, .7, 1.0], .5, 1.13); sleeve(m, tor, 1.1, -.9, .9, 1.1, .75, .05, 'paint', null); tor.add('second', at(box(.3, .16, 2.12, { c: .03 }), 1.18, 2.3, 0), at(box(.3, .16, 2.12, { c: .03 }), -1.18, 2.3, 0), at(box(2.6, .16, .3, { c: .03 }), 0, 2.3, .98), at(box(2.6, .16, .3, { c: .03 }), 0, 2.3, -.98)); for (const s of [1, -1]) { win(tor, s * 1.25, .8, .35, .34, 1.1, 90); win(tor, s * 1.25, .8, -.35, .34, 1.1, 90); win(tor, s * .4, .8, -1.02, .4, 1.1, 180); }
  mask(m, head, 'judge', .92); lids(m, tor, .5, 2.4, .04, 1.1);
  // the dial with real hands
  const d = m.joint('dial', tor, [[0, 1.42, 1.08]], [[0, 1.38, 1.16]], { when: [.5, .7] }); d.add('second', at(ring(.88, .1, 28), 0, 0, .05), at(cylZ(.9, .9, .1, 28), 0, 0, -.02)).add('lamp', at(cylZ(.8, .8, .04, 28), 0, 0, .06)); for (let i = 0; i < 12; i++) { const a = i * 30 * D; d.add('dark', at(box(i % 3 ? .05 : .09, i % 3 ? .14 : .22, .04, { c: .005 }), Math.sin(a) * .66, Math.cos(a) * .66, .09, 0, 0, -i * 30)); }
  const hr = m.joint('hour', d, [[0, 0, .11]]), mn = m.joint('minute', d, [[0, 0, .15]]); hr.add('dark', at(front([[-.05, -.12], [.05, -.12], [.07, .3], [0, .46], [-.07, .3]], .04, .005))); mn.add('dark', at(front([[-.035, -.16], [.035, -.16], [.045, .5], [0, .7], [-.045, .5]], .04, .005)), at(cylZ(.08, .08, .06, 12))); d.add('hot', at(cylZ(.05, .05, .2, 10), 0, 0, .12));
  for (const s of [1, -1]) { // roof halves: a tall tiled spire, worn on the back
    const f = s > 0 ? 1 : .92, c = m.joint('roof' + s, tor, [[0, 3.75, -1.0], [-180, -s * 90, 0]], [[0, 2.36, 0], [0, 0, 0]], { when: [.4, .84], kp: [[.62, [s * .3, 3.9, -1.7]]], kr: [[.62, [-90, -s * 40, 0]]] }), A = (mat, pts, th = .12) => c.add(mat, turn(pts.map(([x, y]) => [x * f, y]), { s, n: 8, th })); A('second', [[1.75, 0], [1.4, .5], [.95, 1.4], [.8, 1.7]]); A('paint', [[.78, 1.6], [.78, 2.3]]); A('second', [[.98, 2.25], [.62, 2.8], [.3, 3.9], [.04, 4.7]]); for (const a of [30, 90, 150]) c.add('lamp', at(box(.2, .5, .05, { c: .01 }), s * Math.sin(a * D) * .74 * f, 1.95, Math.cos(a * D) * .74 * f, 0, s * a)); if (s > 0) c.add('hot', at(turn([[0, 0], [.1, .12], [0, .3]], { n: 8 }), 0, 4.65, 0)); m.strut('roofarm' + s, tor, [s * .6, 1.9, -.7], c, [s * .8, .2, 0], .24);
  }
  // glass case with the pendulum: a flat pack on the back that travels round the hip to the front of the shaft
  const g = m.joint('case', pel, [[0, .5, -2.1], [0, 180, 0]], [[0, -.55, 1.0], [0, 0, 0]], { when: [.42, .8], kp: [[.56, [2.3, -.2, -1.3]], [.68, [2.2, -.6, 1.4]]], kr: [[.56, [0, 120, 0]], [.68, [0, 40, 0]]] }); m.strut('casearm', pel, [.3, -.1, .1], g, [0, .3, 0], .24); g.add('second', at(box(1.3, .18, .34, { c: .03 }), 0, .96, 0), at(box(1.3, .18, .34, { c: .03 }), 0, -1.36, 0), at(box(.14, 2.4, .3, { c: .02 }), .58, -.2, 0), at(box(.14, 2.4, .3, { c: .02 }), -.58, -.2, 0), at(front(sym([[.66, 0], [.05, .5]]), .3, .03), 0, 1.02, 0)).add('dark', at(box(1.1, 2.3, .06), 0, -.2, -.1));
  const b = m.joint('bob', g, [[0, .82, .05]]); b.add('steel', at(box(.05, 1.3, .04, { c: .005 }), 0, -.65, 0)).add('hot', at(cylZ(.27, .27, .08, 18), 0, -1.4, 0)).add('steel', at(ring(.27, .03, 20), 0, -1.4, .03));
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.32, .7), s * 1.4, 1.55, 0));
    bone(q.arm, 1.4, .3, .54); q.arm.add('paint', at(box(.82, 1.0, .95, { c: .05 }), 0, -.05, 0)).add('second', at(box(.94, .16, 1.08, { c: .03 }), 0, .42, 0), at(box(.94, .12, 1.08, { c: .03 }), 0, -.55, 0)); win(q.arm, s * .42, -.4, 0, .3, .7, 90); q.arm.add('paint', at(box(.6, .5, .66), 0, -.86, 0));
    bone(q.fore, 1.4, .27, .52); q.fore.add('paint', at(box(.76, 1.05, .84, { c: .05 }), 0, -.68, 0)).add('second', at(box(.88, .16, .96, { c: .03 }), 0, -1.12, 0)); win(q.fore, s * .39, -1.0, 0, .26, .7, 90); fist(q.hand, .5); m.joint('spire' + s, q.fore, [[0, -.25, 0]], [[0, -1.2, 0]], { when: [.72, .94] }).add('second', at(turn([[.44, 0], [.3, .35], [.03, 1.15]], { n: 4 }), 0, 0, 0, 180)).add('hot', at(turn([[0, 0], [.06, .08], [0, .2]], { n: 6 }), 0, -1.14, 0, 180));
    bone(q.thigh, 1.95, .31, .56); q.thigh.add('paint', at(box(1.08, 1.4, 1.5, { c: .06 }), 0, -.92, 0)).add('second', at(box(1.14, .13, 1.58, { c: .03 }), 0, -1.55, 0)); win(q.thigh, s * .55, -1.35, .38, .28, .8, 90); win(q.thigh, s * .55, -1.35, -.38, .28, .8, 90); win(q.thigh, 0, -1.35, -.77, .34, .8, 180);
    bone(q.shin, 1.95, .3, .56); q.shin.add('paint', at(box(1.1, 1.65, 1.56, { c: .06 }), 0, -1.05, 0)).add('second', at(box(1.2, .22, 1.7, { c: .04 }), 0, -1.75, 0)); win(q.shin, s * .56, -1.45, .38, .28, .9, 90); win(q.shin, s * .56, -1.45, -.38, .28, .9, 90); q.shin.add('second', at(front([[-.3, 0], [.3, 0], [.3, .5], [0, .78], [-.3, .5]], .08, .01), 0, -1.6, -.78)); q.foot.add('frame', cylX(.24, .6)).add('paint', at(box(1.2, .24, 1.7, { c: .04 }), 0, -.3, .12), at(box(1.0, .2, 1.3, { c: .04 }), 0, -.1, .05));
  }
  m.fx = (t, time) => { const w = ease(t) * 4; hr.g.rotation.set(0, 0, -(time * .02 + 5.2 + w * Math.PI / 6)); mn.g.rotation.set(0, 0, -(time * .24 + .7 + w * Math.PI * 2)); b.g.rotation.set(0, 0, Math.sin(time * 1.9) * .24); };
}


// ================= ENSIGN, 20 m: Keel's deck jets. Small fighters that ride in its chest and land as robots =================
function ensign(m) {
  m.lift = t => m.k * 2.2 * ease((t - .3) / .6);
  const o = { hip: [.6, -.2], leg: [1.95, 1.95], sh: [1.3, 1.95, 0], arm: [1.3, 1.3], head: [0, 2.42, .06], stance: { splay: 5, arm: 13, elbow: -30 } };
  const J = kit(m, { ...o, alt: { pel: [null, [90, 0, 0]], tor: [[0, .4, 0], null], head: [[0, 1.2, .02]], thigh: s => [[s * .36, -.2, .05], [0, 0, 0]], shin: [[0, -1.2, 0], [0, 0, 0]], foot: [[0, -1.1, .3], [-90, 0, 0]], arm: s => [[s * .74, 1.6, .24], [0, 0, 0]], fore: [[0, -1.05, .34], [-174, 0, 0]], hand: [[0, -.8, 0]] }, when: { arm: [.1, .54], fore: [.14, .58] } }), { pel, tor, head } = J;
  pel.add('frame', box(.95, .55, .75)).add('paint', at(front(sym([[.44, .3], [.16, -.44]]), .2), 0, 0, .46), at(box(1.0, .5, .24), 0, 0, -.42));
  tor.add('frame', at(cyl(.38, .46, 1.3, 10), 0, .05, 0)); hollow(tor, 'paint', [[.5, .5], [.9, 1.08], [.96, 1.85], [.62, 2.24]], [-.54, -.42, .46, .62], .38, 1.12); tor.add('second', at(front(sym([[.02, 0], [.56, .6], [.5, .8], [.02, .34]]), .1, .02), 0, 1.05, .64)).add('hot', at(cylZ(.1, .1, .08, 10), 0, 1.72, .66)); sleeve(m, tor, .6, -.46, .48, 1.0, .8, .1, 'paint', 'second');
  skull(head, 'visor', .8); lids(m, tor, .38, 2.27, .02, .9);
  const n = m.joint('nose', tor, [[0, .75, -.98], [0, 0, 0]], [[0, 2.24, .0], [0, 0, 0]], { when: [.34, .7], kp: [[.52, [0, 2.42, -.85]]] }); m.strut('nosearm', tor, [0, 1.6, -.4], n, [0, .1, .1], .18);
  n.add('paint', at(turn([[.46, 0], [.44, .7], [.28, 1.6], [.1, 2.3], [.02, 2.55]], { n: 8, sz: .82 }))).add('dark', at(turn([[.02, 0], [.22, .3], [.24, .7], [.02, 1.35]], { n: 8, sz: 1.1 }), 0, .3, -.24)).add('second', at(turn([[.14, 2.1], [.11, 2.26]], { n: 8, sz: .84 }))).add('frame', at(box(.6, .2, .5), 0, 0, 0));
  for (const s of [1, -1]) {
    m.joint('canard' + s, n, [[s * .4, .5, 0], [0, 0, s * -78]], [[s * .4, .5, 0], [0, 0, 0]], { when: [.72, .9] }).add('second', at(front([[0, .2], [s * .75, -.3], [s * .75, -.46], [0, -.2]], .06, .01)));
    const w = m.joint('wing' + s, tor, [[s * .5, 1.5, -.6], [0, s * 40, s * -34]], [[s * .82, .75, -.1], [0, 0, 0]], { when: [.4, .8] }); w.add('frame', at(cyl(.09, .09, 1.6, 8))).add('paint', at(front([[0, 1.0], [s * 1.0, -.05], [s * 1.0, -1.1], [0, -1.25]], .11, .02))).add('second', at(front([[s * .2, .1], [s * .5, .1], [s * .5, -.3], [s * .2, -.3]], .13, .01)));
    m.joint('tip' + s, w, [[s * 1.0, 0, 0], [0, s * -170, 0]], [[s * 1.0, 0, 0], [0, s * -5, 0]], { when: [.62, .86] }).add('paint', at(front([[0, -.05], [s * 1.2, -.95], [s * 1.2, -1.2], [0, -1.1]], .09, .015))).add('second', at(front([[s * .95, -.72], [s * 1.2, -.95], [s * 1.2, -1.2], [s * .95, -1.18]], .11, .01)));
    const q = J[S2(s)]; tor.add('frame', at(cylX(.21, .4), s * 1.02, 1.64, 0));
    bone(q.arm, 1.3, .21, .38); q.arm.add('paint', at(side([[-.4, .4], [.38, .48], [.42, -.3], [.28, -.6], [-.32, -.6]], .6, .08), s * .04, 0, 0)).add('dark', at(box(.42, .08, .5, { c: .02 }), s * .04, .42, 0, -5)); bone(q.fore, 1.3, .18, .32); plate(q.fore, 'paint', .42, .52, .36, -.02, -1.08); q.fore.add('steel', at(cyl(.06, .06, 1.1, 8), 0, -.75, .3)); fist(q.hand, .34);
    bone(q.thigh, 1.95, .2, .38); plate(q.thigh, 'paint', .5, .74, .46, .08, -1.6, s * .02); bone(q.shin, 1.95, .19, .36); q.shin.add('paint', at(turn([[.3, -1.7], [.37, -1.2], [.34, -.4], [.26, -.1]], { n: 8 }))).add('second', at(turn([[.33, -1.55], [.36, -1.4]], { n: 8 })), at(side([[.2, .34], [.46, .14], [.38, -.4], [.2, -.3]], .34, .04))); const b = m.joint('burner' + s, q.shin, [[0, -1.0, 0]], [[0, -1.7, 0]], { when: [.62, .84] }); b.add('steel', at(cyl(.22, .29, .5, 10), 0, -.12, 0)).add('hot', at(cyl(.18, .18, .04, 10), 0, -.38, 0));
    m.joint('fin' + s, q.shin, [[s * .26, -.7, -.24], [0, s * 80, 0]], [[s * .24, -.8, -.28], [0, s * -22, 0]], { when: [.68, .92] }).add('paint', at(side([[0, .5], [0, -.6], [-.95, -1.0], [-1.05, -.65]], .08, .015))).add('second', at(side([[-.75, -.15], [-.75, -.9], [-.95, -1.0], [-1.05, -.65]], .1, .01)));
    q.foot.add('frame', cylX(.17, .34)).add('paint', at(side([[-.32, -.32], [.74, -.32], [.8, -.16], [.1, .2], [-.28, .1]], .44, .05)));
  }
}

function rampart(m) {
  const T = 90, o = { hip: [1.25, -.3], leg: [1.6, 1.45], sh: [2.35, 1.9, 0], arm: [1.45, 1.35], head: [0, 2.6, .15], stance: { splay: 8, arm: 11, elbow: -20 } };
  const J = kit(m, { ...o, alt: { ...quad(o, { T, hl: 2.35, fl: -.15, fa: .1, ext: .5, fh: .1, hh: .42, bf: -1, spread: 3, plumb: true }), head: [[0, 1.25, .1]], hand: [[0, -.65, 0], [0, 0, 0]] }, when: { hand: [.1, .3] } }), { pel, tor, head } = J;
  trunk(m, J, o, { w: 1.65, z0: -1.05, z1: 1.05, well: .5, sl: .86, len: 1.4, down: .02, rib: null }); pecs(tor, 'second', 1.2, 1.3, 2.1, 1.1, .2); mask(m, head, 'football', .95);
  tor.add('paint', at(side([[-1.5, 1.5], [-1.0, 2.65], [-.6, 2.5], [-.9, .6], [-1.2, .5]], 2.5, .12))); pel.add('paint', at(side([[-1.25, -.35], [-.6, -.5], [-.6, .5], [-1.2, .45]], 2.3, .12)));
  const h = m.joint('ram', tor, [[2.3, 2.85, -.05], [0, 74, 0]], [[0, 3.0, -.35], [-T + 12, 0, 0]], { when: [.34, .72], kp: [[.52, [1.2, 3.7, .1]]], kr: [[.52, [-40, 40, 0]]], i: [0, 0, 0] }); m.strut('ramarm', tor, [.7, 2.0, -.3], h, [0, -.1, -.3], .26);
  h.add('frame', at(box(.8, .7, .6), 0, 0, -.5)).add('paint', side([[-.7, -.55], [.5, -.62], [.75, -.1], [.45, .5], [-.65, .62]], 1.3, .14), at(side([[.4, -.6], [1.55, -.62], [1.75, -.2], [1.5, .06], [.9, .18], [.4, .42]], .95, .12))).add('second', at(side([[1.0, .0], [1.62, -.12], [1.78, .55], [1.95, 1.3], [1.35, .75]], .34, .08)), at(side([[.35, .3], [.85, .12], [.85, .78]], .26, .05)), at(box(1.36, .16, .5), 0, .1, -.1)).add('dark', at(box(.7, .06, .5), 0, -.36, 1.42));
  for (const s of [1, -1]) h.add('eye', at(box(.06, .13, .24), s * .64, .14, .3, 8)).add('paint', at(front([[0, 0], [s * .28, .1], [s * .2, .55], [s * -.02, .3]], .12, .03), s * .38, .5, -.45, -12)).add('dark', at(cylX(.07, .1, 8), s * .47, -.12, 1.5));
  for (const s of [1, -1]) { const f = m.joint('flank' + s, tor, [[s * .75, 1.25, s > 0 ? -1.62 : -1.8], [0, 0, 0]], [[s * 1.62, .7, -.15], [0, s * 90, 0]], { when: [.42, .8], kp: [[.62, [s * 2.3, 1.0, -1.7]]] }); f.add('paint', at(front(sym([[.7, -1.0], [.95, -.2], [.9, .8], [.5, 1.15]]), .16, .05))).add('second', at(front(sym([[.5, -.7], [.7, -.1], [.3, -.3]]), .24, .04))); m.strut('flankarm' + s, tor, [s * .7, 1.1, -.4], f, [0, 0, 0], .16); }
  m.joint('tail', pel, [[0, .0, -.8], [177, 0, 0]], [[0, .0, -1.0], [-28, 0, 0]], { when: [.5, .9], o: [0, 0, 9], i: [0, 0, 2] }).add('paint', at(cyl(.09, .15, 1.3, 7), 0, -.65, 0)).add('second', at(cyl(.03, .16, .4, 6), 0, -1.45, 0));
  for (const s of [1, -1]) { const q = J[S2(s)]; limb(q, o, s, 1.32); q.fore.add('paint', at(box(1.12, .2, 1.18), 0, -1.0, 0)); nails(q.fore, .95, -1.18, .52, 3, 'dark'); fist(q.hand, .7); paw(q.foot, 1.1, 1.15, 3, .42, 'paint', .05); }
}
function kiln(m) {
  const T = 88, o = { hip: [1.2, -.3], leg: [1.6, 1.5], sh: [2.2, 1.95, 0], arm: [1.6, 1.5], head: [0, 2.6, .25], stance: { splay: 7, arm: 13, elbow: -28 } };
  const J = kit(m, { ...o, alt: { ...quad(o, { T, hl: 2.5, fl: -.25, fa: .15, ext: .45, spread: 3 }), head: [[0, 1.25, .1]] } }), { pel, tor, head } = J;
  trunk(m, J, o, { w: 1.7, z0: -1.05, z1: 1.1, well: .52, sl: .84, len: 1.4, down: .02, rib: null }); mask(m, head, 'ushanka', .95);
  tor.add('steel', at(ring(.74, .13, 16), 0, 1.38, 1.14)).add('hot', at(cylZ(.68, .68, .12, 16), 0, 1.38, 1.1)); for (let i = -2; i <= 2; i++) tor.add('dark', at(box(.09, 1.3 - Math.abs(i) * .22, .12), i * .24, 1.38, 1.18)); for (const s of [1, -1]) tor.add('second', at(front([[s * .85, 1.0], [s * 1.35, 1.1], [s * 1.4, 1.95], [s * .8, 2.2]], .2, .05), 0, 0, 1.08));
  tor.add('paint', at(side([[-1.7, 1.75], [-1.2, 2.6], [-.7, 2.4], [-.9, .6], [-1.3, .55]], 2.3, .16)), at(side([[-1.95, 1.9], [-1.4, 2.55], [-1.2, 1.4]], 1.3, .1))); pel.add('paint', at(side([[-1.2, -.4], [-.6, -.55], [-.6, .5], [-1.2, .5]], 2.2, .16)));
  const h = m.joint('bear', tor, [[0, 2.35, -1.75], [-84, 0, 0]], [[0, 3.05, -.42], [-T + 10, 0, 0]], { when: [.36, .74], kp: [[.54, [0, 3.2, -1.7]]], i: [0, 0, 0] }); m.strut('beararm', tor, [0, 2.0, -.6], h, [0, 0, -.4], .3);
  h.add('frame', at(box(.8, .7, .7), 0, 0, -.55)).add('paint', at(cylZ(.72, .66, .9, 9), 0, .02, -.1), at(box(1.6, 1.0, .5, { c: .2 }), 0, -.1, -.35), at(cylZ(.62, .5, .3, 9), 0, .02, .45)).add('second', at(side([[.4, -.44], [1.08, -.42], [1.14, .02], [1.0, .14], [.4, .24]], .66, .1))).add('dark', at(box(.36, .2, .18, { c: .05 }), 0, .04, 1.12));
  for (const s of [1, -1]) h.add('paint', at(cylZ(.25, .25, .16, 10), s * .52, .66, -.08)).add('second', at(cylZ(.14, .14, .1, 9), s * .52, .66, .02)).add('eye', at(box(.14, .1, .06), s * .3, .24, .62)); teeth(h, .24, -.46, .66, 3, .16, .2, .05);
  m.joint('jaw', h, [[0, -.42, .3]], [[0, -.42, .3], [12, 0, 0]], { when: [.8, 1], h: [0, -.05, 0], o: [4, 0, 0] }).add('second', side([[-.1, .0], [.72, .0], [.7, -.16], [0, -.2]], .5, .05));
  m.joint('stub', pel, [[0, .3, -.95], [0, 0, 0]], [[0, .05, -.85], [-20, 0, 0]], { when: [.4, .7] }).add('paint', at(box(.5, .6, .42, { c: .14 }), 0, -.4, 0));
  for (const s of [1, -1]) { const q = J[S2(s)]; limb(q, o, s, 1.32, { fore: 'paint', shin: 'paint' }); q.fore.add('second', at(box(.7, .5, .22), 0, -.75, .5)); for (let i = 0; i < 2; i++) q.arm.add('second', at(side([[-.75, .1], [-.3, .4], [-.3, -.2]], .3, .03), s * (.25 + i * .35), -.1 - i * .2, 0)); paw(q.hand, 1.05, 1.0, 4, .42, 'paint', .34); paw(q.foot, 1.05, 1.3, 4, .42, 'paint', .24); }
}
function clamp(m) {
  const T = 90, o = { hip: [.8, -.25], leg: [1.7, 1.65], sh: [1.95, 1.95, 0], arm: [1.3, 1.25], head: [0, 2.5, .15], stance: { splay: 6, arm: 16, elbow: -40 } };
  const J = kit(m, { ...o, alt: { pel: [null, [T, 0, 0]], tor: [[0, .3, 0], null], head: [[0, 1.25, .08]], thigh: s => [[s * .55, .1, .05], [6, 0, 0]], shin: [null, [170, 0, 0]], foot: [null, [60, 0, 0]], arm: s => [[s * 1.7, 2.0, .15], s > 0 ? [-172, 0, 44] : [-176, 0, -50]], fore: s => [null, [0, 0, s * (s > 0 ? -72 : -66)]], hand: s => [null, [0, 0, s * (s > 0 ? -14 : -4)]] }, when: { thigh: [.1, .78], shin: [.06, .72], foot: [.3, .8], arm: [.1, .72], fore: [.2, .8] }, mid: { thigh: s => ({ kr: [[.2, [-38, 0, s * 6]], [.42, [-52, 0, s * 8]]] }), shin: { kr: [[.2, [70, 0, 0]], [.42, [110, 0, 0]]] } } }), { pel, tor, head } = J;
  trunk(m, J, o, { w: 1.4, z0: -.8, z1: .85, well: .46, sl: .8, len: 1.1, down: .06 }); mask(m, head, 'hockey', .9); pecs(tor, 'second', 1.05, 1.35, 2.1, .92, .16); for (const s of [1, -1]) tor.add('dark', at(box(.14, .7, .1), s * .2, .95, .9));
  for (const s of [1, -1]) {
    const c = m.joint('shell' + s, tor, [[0, 1.0, s > 0 ? -1.15 : -1.5], [0, 0, 0]], [[s * 1.55, .75, -1.05], [0, s * -7, 0]], { when: [.36, .7] }), P = pts => front(pts.map(([x, y]) => [s * (x - 1.55), y]), .3, .1); m.strut('shellarm' + s, tor, [s * .4, 1.2, -.5], c, [s * -.4, .1, .05], .2);
    c.add('paint', P([[.0, 1.75], [1.3, 1.75], [2.6, 1.3], [3.25, .55], [2.95, -.6], [2.1, -2.0], [1.1, -2.8], [.0, -2.95]])).add('paint', at(front([[.02, 1.35], [1.2, 1.35], [2.2, .9], [2.4, .2], [1.7, -1.3], [.02, -2.2]].map(([x, y]) => [s * (x - 1.55), y]), .22, .1), 0, 0, -.22)).add('second', at(front([[.5, .5], [1.5, .8], [1.9, .3], [1.0, -.1]].map(([x, y]) => [s * (x - 1.55), y]), .14, .04), 0, 0, -.34)); for (let i = 0; i < 4; i++) c.add('second', at(turn([[.16, 0], [.1, .14], [.01, .24]], { n: 6 }), s * (.6 + (i % 2) * .7 - 1.55), -.4 - Math.floor(i / 2) * .6, -.3, -90));
    for (let i = 0; i < 4; i++) c.add('second', at(cyl(.13, .01, .42, 5), s * (1.35 + i * .5 - 1.55), 1.8 - i * .3 - (i === 3 ? .25 : 0), 0, 0, 0, s * (-14 - i * 18)));
    m.joint('eyestalk' + s, tor, [[s * .75, 2.2, -.62], [6, 0, s * -14]], [[s * .5, 2.45, -.55], [-74, 0, s * -10]], { when: [.5, .8], i: [0, 0, 3, s], o: [5, 8, 0, s] }).add('second', at(cyl(.09, .07, .8, 8), 0, .35, 0)).add('dark', at(turn([[.05, 0], [.17, .1], [.17, .26], [.05, .36]], { n: 9 }), 0, .66, 0)).add('eye', at(box(.1, .14, .1), 0, .84, .11), at(box(.1, .14, .1), 0, .84, -.11));
    for (let i = 0; i < 4; i++) strider(m, 'leg' + S2(s) + i, tor, s, [s * (1.0 - i * .12), 1.7 - i * .45, -.95 - (i % 2) * .08], [40, 0, s * (22 + i * 9)], [s * 1.45, 1.5 - i * .62, -.2], 1.4, 2.5, 34, [42, 14, -14, -42][i], 1.6, [-150, 0, 0], [.44 + i * .04, .8 + i * .04], ['paint', 'second'], .125);
    const q = J[S2(s)], K = s > 0 ? 1.75 : .95; limb(q, o, s, s > 0 ? 1.2 : .88, { fore: 'paint', arm: 'paint' });
    q.hand.add('frame', cylZ(.24 * K, .24 * K, .5 * K, 12)).add('paint', at(front([[-.42, .12], [.42, .12], [.66, -.45], [.62, -1.0], [.3, -1.62], [.2, -1.5], [.22, -.95], [.02, -.72], [-.42, -.55]].map(([x, y]) => [s * x * K, y * K]), .56 * K, .1 * K))).add('second', at(front([[.24, -.85], [.08, -.9], [.24, -1.5]].map(([x, y]) => [s * x * K, y * K]), .26 * K, .03)), at(box(.5 * K, .16 * K, .62 * K), 0, -.12 * K, 0));
    m.joint('pinch' + S2(s), q.hand, [[s * -.26 * K, -.5 * K, 0], [0, 0, s * -4]], [[s * -.26 * K, -.5 * K, 0], [0, 0, s * -26]], { when: [.8, 1], i: [0, 0, s * 4, s], o: [0, 0, s * 7, s] }).add('frame', cylZ(.15 * K, .15 * K, .52 * K, 10)).add('paint', at(front([[-.2, .1], [.12, .05], [.14, -.5], [.32, -1.05], [-.04, -.85], [-.24, -.4]].map(([x, y]) => [s * x * K, y * K]), .42 * K, .06 * K)));
    paw(q.foot, .72, .95, 2, .4, 'paint', .18);
  }
}
function gimlet(m) {
  const T = 40, o = { hip: [.85, -.2], leg: [1.95, 2.0], sh: [1.55, 1.95, 0], arm: [1.3, 1.25], head: [0, 2.5, .08], stance: { splay: 6, arm: 11, elbow: -34 } }, [t1, t2] = ik(1.95, 2.0, 1.95, -.55, 1);
  m.lift = t => 1.1 * m.k * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - .62) / .3)));
  const J = kit(m, { ...o, alt: { pel: [null, [T, 0, 0]], tor: [[0, .45, 0], [-10, 0, 0]], head: [[0, 1.22, .05]], thigh: s => [[s * .95, -.1, .1], [t1 - T, 0, 0]], shin: [null, [t2 - t1, 0, 0]], foot: [null, [-t2, 0, 0]], arm: s => [[s * 1.12, 1.85, .25], [-6, 0, s * 4]], fore: [[0, -1.05, 0], [-108, 0, 0]], hand: [[0, -1.0, 0], [58, 0, 0]] }, when: { pel: [.2, .7], thigh: [.06, .72], shin: [.06, .72], arm: [.24, .7], fore: [.24, .7] } }), { pel, tor, head } = J;
  trunk(m, J, o, { w: 1.16, z0: -.8, z1: .8, well: .42, sl: .84, len: 1.15, down: .1, rib: null }); mask(m, head, 'bush', .88); pecs(tor, 'second', .9, 1.55, 2.15, .84, .16);
  pel.add('paint', at(side([[-1.0, -.6], [-.4, -.75], [-.3, .5], [-.95, .4]], 1.5, .14)));
  tor.add('second', at(front(sym([[.42, .28], [.64, .55], [.66, 1.12]]), .18, .04), 0, 0, 1.3), at(box(.16, .8, .55), .62, .75, 1.02), at(box(.16, .8, .55), -.62, .75, 1.02), at(box(1.1, .14, .6), 0, .36, 1.02)).add('dark', at(box(1.1, .66, .3), 0, .74, .9));
  const jy = m.joint('pouch', tor, [[0, 1.05, 1.08]], [[0, 1.0, 1.08], [-18, 0, 0]], { when: [.5, .8], i: [0, 8, 0, .4], o: [0, 14, 0] }); joeyHead(jy, 1); m.pouch = jy;
  const N = tele(m, tor, 'neck', [[0, 1.2, -.98], [0, 0, 0]], [[0, 2.0, -.3], [10, 0, 0]], { n: 3, L: .72, w: .92, h: .92, k: .82, dir: 1, rot: [0, -6, -4], when: [.34, .72], sway: 0, mats: ['paint'] });
  const h = m.joint('roo', N[2], [[0, .35, 0], [-96, 0, 0]], [[0, .7, 0], [-T + 8, 0, 0]], { when: [.42, .78], o: [3, 6, 0] }); h.add('frame', cylX(.2, .44)).add('paint', at(side([[-.45, -.2], [.3, -.28], [.55, .0], [.4, .38], [-.4, .5]], .66, .1)), at(side([[.3, -.28], [1.15, -.26], [1.22, .0], [.95, .1], [.3, .3]], .44, .08))).add('second', at(box(.3, .16, .16, { c: .04 }), 0, -.02, 1.18)); eyesOn(h, .33, .16, .3, .06, .13, .2);
  for (const s of [1, -1]) m.joint('roear' + s, h, [[s * .22, .4, -.22], [-60, 0, 0]], [[s * .22, .4, -.22], [-10, s * 14, s * -16]], { when: [.7, .95], o: [0, 0, 6, s] }).add('paint', at(front(sym([[.1, 0], [.19, .4], [.02, 1.05]]), .1, .02))).add('second', at(front(sym([[.05, .1], [.1, .4], [.01, .8]]), .06, .01), 0, 0, .05));
  tele(m, pel, 'tail', [[0, .5, -1.15], [178, 0, 0]], [[0, -.25, -.55], [-2, 0, 0]], { n: 6, L: 1.05, w: 1.0, h: .95, k: .82, rot: [0, 10, 14, 10, 4, 2], when: [.3, .84], mats: ['paint', 'paint'], sway: .5 });
  for (const s of [1, -1]) { const q = J[S2(s)]; limb(q, o, s, .95, { fore: 'paint' }); q.fore.add('second', at(box(.72, .3, .74), 0, -.95, 0)); q.hand.add('frame', at(box(.36, .3, .36), 0, -.1, 0)); for (const x of [-.14, 0, .14]) q.hand.add('second', at(box(.1, .3, .16, { c: .02 }), x, -.36, .02)).add('dark', at(side([[-.05, 0], [.06, 0], [.14, -.26]], .07, .01), x, -.5, .02));
    q.thigh.add('paint', at(side([[-.75, .3], [.5, .4], [.72, -.3], [.4, -1.35], [-.3, -1.35], [-.85, -.4]], .78, .12), s * .1, 0, 0)); paw(q.foot, .62, 1.0, 2, .4, 'paint', .1); m.joint('toe' + s, q.foot, [[0, -.2, .1]], [[0, -.2, .95]], { when: [.3, .6] }).add('paint', at(side([[-.4, -.2], [1.0, -.2], [.98, -.04], [-.4, .14]], .5, .05))).add('dark', at(side([[.9, .0], [1.35, -.2], [.9, -.2]], .2, .02))); }
}

// ================= JOEY, 3 m: Gimlet's passenger. t = 1 is curled up in the pouch, t = 0 on its feet =================
function joeyHead(j, k) {
  const S = g => g.scale(k, k, k), a = (mat, ...g) => j.add(mat, ...g.map(S)); a('second', at(box(.44, .36, .4, { c: .08 }), 0, .16, 0)); a('paint', at(box(.24, .2, .24, { c: .05 }), 0, .08, .26)); a('dark', at(box(.36, .1, .06), 0, .22, .2)); a('eye', at(box(.08, .07, .05), .1, .22, .225), at(box(.08, .07, .05), -.1, .22, .225));
  for (const s of [1, -1]) a('paint', at(front(sym([[.05, 0], [.09, .25], [.0, .5]]), .06, .01), s * .14, .3, -.04, 0, 0, s * -14));
}
function joey(m) {
  const o = { hip: [.62, -.2], leg: [1.35, 1.35], sh: [1.2, 1.45, 0], arm: [.95, .9], head: [0, 2.0, .1], stance: { splay: 6, arm: 16, elbow: -78 } }, J = kit(m, { ...o, alt: { pel: [null, null], tor: [[0, .3, 0], [8, 0, 0]], head: [[0, 1.95, .1], [-8, 0, 0]], thigh: s => [[s * .5, -.1, .1], [-112, 0, s * 4]], shin: [null, [148, 0, 0]], foot: [null, [-30, 0, 0]], arm: s => [[s * 1.0, 1.35, .1], [-18, 0, s * -14]], fore: [null, [-118, 0, 0]], hand: [[0, -.8, 0], [0, 0, 0]] } }), { pel, tor, head } = J;
  pel.add('frame', box(1.1, .6, .8)).add('paint', at(front(sym([[.5, .3], [.3, -.36]]), .22), 0, 0, .44)); tor.add('frame', at(cyl(.5, .55, .9, 10), 0, .1, 0)).add('paint', at(front(sym([[.55, .35], [.9, .8], [.92, 1.5], [.6, 1.9]]), 1.2, .14), 0, 0, 0)).add('second', at(front(sym([[.35, .6], [.6, .95], [.5, 1.35]]), .14, .04), 0, 0, .64)).add('dark', at(box(.9, .9, .2), 0, 1.1, -.66)); joeyHead(head, 3.33);
  tele(m, pel, 'tail', [[0, .1, -.4], [150, 0, 0]], [[0, .1, -.4], [170, 0, 0]], { n: 1, L: .8, w: .5, h: .5, k: .8, rot: [0], mats: ['paint'], sway: 0 });
  for (const s of [1, -1]) { const q = J[S2(s)]; limb(q, o, s, .72, { fore: 'paint', arm: 'paint', thigh: 'paint', shin: 'second' }); q.hand.add('second', at(box(.78, .7, .84, { c: .2 }), 0, -.3, .04)).add('dark', at(box(.6, .12, .6), 0, .06, 0)); q.foot.add('frame', cylX(.18, .4)).add('paint', at(side([[-.3, -.3], [1.35, -.3], [1.4, -.12], [.3, .16], [-.3, .1]], .6, .05))); }
}

function bodkin(m) {
  const T = 90, o = { hip: [.95, -.25], leg: [1.75, 1.7], sh: [1.7, 1.9, 0], arm: [1.35, 1.3], head: [0, 2.5, .12], stance: { splay: 6, arm: 12, elbow: -30 } };
  const J = kit(m, { ...o, alt: { ...quad(o, { T, hl: 1.75, fl: -.1, fa: .1, ext: .35, spread: 8 }), head: [[0, 1.22, .08]] } }), { pel, tor, head } = J;
  trunk(m, J, o, { w: 1.28, z0: -.85, z1: .85, well: .44, sl: .84, len: 1.2, down: .02, rib: null }); mask(m, head, 'mohawk', .9); pecs(tor, 'second', .95, 1.3, 2.1, .9, .16); tor.add('hot', at(cylZ(.2, .2, .1, 6), 0, 1.15, .92));
  // seven rails of quills: flat like a cloak on the robot, fired up one after another on the animal
  for (let r = 0; r < 7; r++) {
    const low = r < 2, par = low ? pel : tor, y = low ? -.15 + r * .4 : -.1 + (r - 1) * .44, z = -.82 - (6 - r) * .02, j = m.joint('quills' + r, par, [[0, y, z], [9 + r * 1.4, 0, 0]], [[0, y, z], [38 + r * 5, 0, 0]], { when: [.5 + (6 - r) * .05, .68 + (6 - r) * .05], h: [0, 0, -.12], o: [2.5, 0, 0, r] }), n = r % 2 ? 6 : 7, L = 1.75 - Math.abs(r - 3) * .12;
    j.add('frame', cylX(.12, 2.1, 8)); for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) / ((n - 1) / 2), g = (q, dy) => at(at(q, 0, dy, 0), x * 1.05, 0, 0, 0, 0, x * 27); j.add('paint', g(cyl(.05, .1, L * .55, 5), -L * .28)).add('second', g(cyl(.045, .055, L * .28, 5), -L * .69)).add('steel', g(cyl(.004, .045, L * .2, 5), -L * .93)); }
  }
  const h = m.joint('snout', tor, [[0, 1.62, .78], [4, 0, 0]], [[0, 2.55, .15], [-T + 14, 0, 0]], { when: [.32, .7], kp: [[.5, [0, 2.5, 1.0]]], kr: [[.5, [-30, 0, 0]]] }); m.strut('snoutarm', tor, [0, 1.7, .5], h, [0, 0, 0], .2);
  h.add('frame', at(box(.5, .4, .4), 0, 0, -.1)).add('paint', at(side([[-.35, -.36], [.35, -.38], [.55, .0], [.3, .34], [-.35, .42]], .86, .12)), at(side([[.3, -.36], [.95, -.3], [1.0, -.02], [.3, .24]], .5, .1))).add('dark', at(box(.26, .18, .14, { c: .04 }), 0, -.1, 1.0)).add('second', at(box(.18, .16, .1, { c: .01 }), 0, -.38, .92)); eyesOn(h, .44, .1, .22, .05, .14, .16); for (const s of [1, -1]) h.add('second', at(cylX(.14, .1, 9), s * .42, .22, -.14)); for (const s of [1, -1]) for (let i = 0; i < 3; i++) h.add('steel', at(cyl(.012, .003, .6, 4), s * .5, -.16 + i * .07, .8, 0, 0, s * (-80 - i * 9)));
  m.joint('tail', pel, [[0, .1, -.7], [14, 0, 0]], [[0, -.2, -.55], [10, 0, 0]], { when: [.4, .7], i: [0, 0, 3], o: [0, 0, 8] }).add('paint', at(cyl(.12, .3, 1.1, 7), 0, -.5, 0)).add('second', at(cyl(.02, .12, .4, 6), 0, -1.2, 0));
  for (const s of [1, -1]) { const q = J[S2(s)]; limb(q, o, s, 1.05, { fore: 'paint' }); q.fore.add('second', at(box(.8, .2, .82), 0, -.95, 0)); for (let i = 0; i < 3; i++) q.arm.add('second', at(cyl(.07, .005, .7, 5), s * (.55 + i * .06), .35 - i * .25, -.1 * i, -20, 0, s * -58)); paw(q.hand, .74, .8, 4, .42, 'paint', .34); paw(q.foot, .78, .95, 4, .42, 'paint', .28); }
}
function soffit(m) {
  const T = 78, P = Math.PI, o = { hip: [.55, -.2], leg: [2.0, 1.95], sh: [1.28, 2.0, 0], arm: [1.4, 1.4], head: [0, 2.45, .1], stance: { splay: 5, arm: 10, elbow: -24 } };
  m.lift = t => m.k * (t < .5 ? 4.6 * Math.sin(P * Math.max(0, (t - .16) / .68)) : 3.4 + 1.2 * Math.pow(Math.max(0, 1 - (t - .5) / .25), 2));
  const J = kit(m, { ...o, alt: { pel: [null, [T - 360, 0, 0]], tor: [[0, .3, 0], null], head: [[0, 1.24, .06]], thigh: s => [[s * .42, .0, .05], [-30, 0, s * 10]], shin: [[0, -1.3, 0], [84, 0, 0]], foot: [[0, -1.3, 0], [46, 0, 0]], arm: s => [[s * .85, 1.95, .1], [-10, 0, s * -4]], fore: [[0, -1.1, 0], [-70, 0, 0]], hand: [[0, -1.1, 0], [-20, 0, 0]] }, when: { pel: [.2, .72], thigh: [.12, .7], shin: [.1, .66], foot: [.3, .8] }, mid: { pel: { kr: [[.46, [-180, 0, 0]]] } } }), { pel, tor, head } = J;
  trunk(m, J, o, { w: .92, z0: -.6, z1: .66, well: .38, sl: .8, len: 1.0, down: .1, rib: null }); mask(m, head, 'bandit', .82); tor.add('second', at(front(sym([[.1, .75], [.5, 1.75], [.36, 2.2], [.1, 2.0]]), .14, .04), 0, 0, .7)).add('hot', at(front(sym([[.03, 1.1], [.16, 1.55], [.05, 1.8]]), .06, .01), 0, 0, .79)); for (const s of [1, -1]) tor.add('paint', at(front([[s * .3, 2.2], [s * .75, 2.1], [s * .95, 2.75], [s * .55, 2.5]], .12, .03), 0, 0, -.42, 10));
  for (const s of [1, -1]) {
    // cloak: arm bone, forearm bone and four fingers, with the skin hanging between them
    const A = m.joint('wingA' + s, tor, [[s * .68, 2.2, -.78], [4, s * 14, s * 7]], [[s * .78, 2.0, -.45], [0, s * -4, s * 98]], { when: [.46, .84], i: [1.5, 0, 0, s], o: [0, s * 13, 0, 0] }), B = m.joint('wingB' + s, A, [[0, -1.7, -.08], [0, 0, s * -4]], [[0, -1.7, -.04], [0, 0, s * 20]], { when: [.5, .88], o: [0, s * 9, 0, -.7] });
    const skin = (j, pts, z = 0) => j.add('paint', at(front(pts.map(([x, y]) => [s * x, y]), .06, .012), 0, 0, z)), rod = (j, L, w = .2) => j.add('frame', cylZ(w * .75, w * .75, .24, 10)).add('second', at(side([[-w / 2, .08], [w / 2, .08], [w * .3, -L], [-w * .3, -L]], w, .03)));
    rod(A, 1.75, .3); skin(A, [[0, .1], [0, -1.7], [-1.0, -1.75], [-1.9, -1.0], [-1.55, .05]], .04); rod(B, 1.95, .24); skin(B, [[0, .0], [0, -1.9], [-1.0, -1.95], [-1.35, -.9], [-1.0, .05]], .06); B.add('steel', at(side([[-.1, .0], [.1, .0], [.45, .5]], .1, .02), 0, -1.95, 0));
    for (let i = 0; i < 4; i++) { const f = m.joint('finger' + s + i, B, [[0, -1.92, -.08 - i * .07], [0, 0, s * (174 + i * 3)]], [[0, -1.92, -.03 - i * .02], [0, 0, s * (2 - i * 29)]], { when: [.56, .94], o: [0, s * 5, 0, -1.2] }), L = [2.7, 2.6, 2.2, 1.7][i]; rod(f, L, .13); if (i < 3) { const a = 29 * D, n = [2.6, 2.2, 1.7][i], ex = -Math.sin(a) * n, ey = -Math.cos(a) * n; skin(f, [[0, -.05], [0, -L * .97], [ex * .45, (ey - L) * .43], [ex * .97, ey * .97]], .02); } }
    const q = J[S2(s)]; limb(q, o, s, .78, { fore: 'paint' }); q.hand.add('frame', at(box(.3, .3, .3), 0, -.1, 0)); for (const x of [-.12, 0, .12]) q.hand.add('steel', at(side([[-.05, .1], [.07, .1], [.16, -.42]], .06, .01), x, -.3, .04)); paw(q.foot, .44, .8, 3, .34, 'paint', .36);
  }
  const h = m.joint('bat', tor, [[0, 2.0, -.72], [-100, 0, 0]], [[0, 2.62, -.18], [-T + 4, 0, 0]], { when: [.44, .74], kp: [[.58, [0, 2.95, -.7]]], o: [4, 0, 0, 1] }); m.strut('batarm', tor, [0, 1.9, -.2], h, [0, 0, -.1], .14);
  h.add('frame', at(box(.4, .36, .3), 0, 0, -.2)).add('paint', at(turn([[.1, -.42], [.44, -.22], [.48, .12], [.3, .42]], { n: 8 }), 0, .04, .05, 90), at(box(.42, .3, .3, { c: .07 }), 0, -.08, .5)).add('second', at(front(sym([[.1, 0], [.14, .16], [.03, .4]]), .08, .02), 0, 0, .66, -14)).add('dark', at(box(.3, .05, .1), 0, -.18, .63)); eyesOn(h, .3, .14, .38, .12, .1, .08); teeth(h, .09, -.22, .62, 1, .1, .16, .035);
  for (const s of [1, -1]) m.joint('batear' + s, h, [[s * .26, .26, -.05], [-70, 0, s * -10]], [[s * .26, .26, -.05], [-8, s * 10, s * -20]], { when: [.62, .86], o: [0, 0, 8, s] }).add('paint', at(front([[s * -.2, 0], [s * .26, 0], [s * .36, .5], [s * .2, 1.15], [s * -.08, .6]], .1, .02))).add('second', at(front([[s * -.1, .06], [s * .18, .06], [s * .25, .48], [s * .17, .88], [s * -.02, .52]], .06, .01), 0, 0, .05));
}
function flux(m) {
  const T = 90, o = { hip: [.62, -.2], leg: [1.95, 1.9], sh: [1.22, 1.95, 0], arm: [1.45, 1.4], head: [0, 2.45, .1], stance: { splay: 6, arm: 12, elbow: -30 } };
  const J = kit(m, { ...o, alt: { ...quad(o, { T, hl: 1.95, fl: -.7, fa: .55, ext: .25, bf: -1, bl: 1, spread: 16 }), head: [[0, 1.24, .06]] } }), { pel, tor, head } = J;
  trunk(m, J, o, { w: .85, z0: -.72, z1: .72, well: .38, sl: .84, len: 1.05, down: .1, rib: null }); mask(m, head, 'beret', .84); for (let i = 0; i < 3; i++) for (const s of [1, -1]) tor.add('second', at(front([[s * .12, 0], [s * .62, .14], [s * .7, .3], [s * .2, .16]], .1, .02), 0, 1.02 + i * .36, .74));
  for (let i = 0; i < 8; i++) (i < 2 ? pel : tor).add('second', at(side([[-.05, -.18], [-.42 + Math.abs(i - 5) * .03, .1], [-.05, .2]], .1, .02), 0, i < 2 ? -.2 + i * .36 : -.3 + (i - 1) * .36, i < 2 ? -.56 : -.7));
  const h = m.joint('lizard', tor, [[0, 1.45, -1.1], [88, 0, 0]], [[0, 2.62, -.12], [-T + 4, 0, 0]], { when: [.34, .72], kp: [[.46, [0, 2.3, -1.5]], [.58, [0, 3.2, -.6]]], kr: [[.46, [0, 0, 0]]], o: [2, 5, 0, .5] }); m.strut('lizardarm', tor, [0, 1.75, -.35], h, [0, 0, -.15], .15);
  h.add('frame', at(box(.5, .5, .4), 0, 0, -.25)).add('paint', at(side([[-.45, -.4], [.7, -.4], [1.15, -.16], [1.05, .06], [.35, .34], [-.35, 1.15], [-.6, .75]], .56, .1)), at(box(.8, .5, .7, { c: .14 }), 0, -.06, .1)).add('second', at(side([[.3, .34], [-.4, 1.2], [-.62, .8], [-.4, .7]], .12, .02)), at(box(.6, .07, .8), 0, -.24, .55)).add('dark', at(box(.5, .05, .7), 0, -.3, .72));
  for (const s of [1, -1]) m.joint('turret' + s, h, [[s * .4, .12, .32], [0, s * 80, 0]], [[s * .4, .12, .32], [0, s * 80, 0]], { o: s > 0 ? [18, 26, 0, 0] : [-14, 30, 0, 2], i: [8, 12, 0, s] }).add('paint', at(cylZ(.27, .13, .3, 10), 0, 0, .1)).add('second', at(cylZ(.14, .13, .06, 10), 0, 0, .26)).add('dark', at(cylZ(.08, .08, .08, 8), 0, 0, .29)).add('eye', at(cylZ(.045, .045, .06, 7), 0, 0, .33));
  m.joint('tongue', h, [[0, -.3, -.3]], [[0, -.3, .45], [4, 0, 0]], { when: [.86, 1], o: [0, 0, 0] }).add('hot', at(cylZ(.05, .05, 1.0, 7), 0, 0, .35), at(cylZ(.1, .08, .16, 8), 0, 0, .86));
  tele(m, pel, 'tail', [[0, .35, -.72], [178, 0, 0]], [[0, .0, -.1], [4, 0, 0]], { n: 9, L: .78, w: .56, h: .6, k: .86, rot: [0, 12, 30, 42, 48, 50, 52, 54, 56], when: [.3, .92], mats: ['paint', 'second'], sway: .4 });
  for (const s of [1, -1]) { const q = J[S2(s)]; limb(q, o, s, .74, { fore: 'paint', shin: 'paint' }); for (const [j, L] of [[q.fore, 1.4], [q.shin, 1.9]]) for (let i = 0; i < 2; i++) j.add('second', at(box(.64, .12, .66), 0, -L * (.4 + i * .28), 0)); for (const [j, k] of [[q.hand, .9], [q.foot, 1]]) { j.add('frame', cylX(.2 * k, .4 * k)).add('paint', at(box(.44 * k, .3, .5 * k, { c: .06 }), 0, -.12, .02)); for (const x of [1, -1]) j.add('second', at(side([[-.2, .02], [.5, .02], [.56, -.24], [-.2, -.24]], .2 * k, .04), x * .16 * k, -.18, .1, 0, x * 16)); } }
  // skin that drifts through colours once the lizard is out
  const C = new THREE.Color(), base = {}, arm = []; let seen = 0; m.fx = (t, time) => { if (!seen) { m.root.traverse(q => { if (q.part?.armour) arm.push(q); }); for (const k of ['paint', 'second']) base[k] = new THREE.Color(m.spec[k]); seen = 1; } const w = Math.min(1, Math.max(0, (t - .72) / .28)); for (const q of arm) { const k = q.part.armour, u = (time * .055 + (k === 'second' ? .32 : 0) + .02 * (q.part.j.name.length % 5)) % 1; C.setHSL((.33 + u) % 1, .52, k === 'second' ? .5 : .36); q.material.color.copy(base[k]).lerp(C, w); } };
}
function shackle(m) {
  const T = 90, o = { hip: [1.05, -.25], leg: [1.7, 1.65], sh: [1.95, 1.95, 0], arm: [1.4, 1.35], head: [0, 2.55, .15], stance: { splay: 6, arm: 12, elbow: -24 } };
  const J = kit(m, { ...o, alt: { ...quad(o, { T, hl: 1.55, fl: -.2, fa: .2, ext: .6, spread: 24 }), head: [[0, 1.25, .1]], foot: s => [null, [0, 0, 0]], hand: s => [null, [0, 0, 0]] } }), { pel, tor, head } = J;
  { const [t1, t2] = ik(...o.leg, 1.55, -.2, 1), ha = 1.55, [a1, a2] = ik(...o.arm, ha, .2, -1); for (const s of [1, -1]) { const q = J[S2(s)]; q.foot.R.at(-1)[1] = [-t2, 0, s * -24]; q.hand.R.at(-1)[1] = [-a2, 0, s * -24]; } }
  trunk(m, J, o, { w: 1.42, z0: -.9, z1: .92, well: .48, sl: .84, len: 1.4, down: -.04, rib: null }); mask(m, head, 'blangkon', .92);
  tor.add('second', at(front(sym([[.1, .75], [.55, 1.0], [.7, 2.2], [.1, 2.2]]), .14, .04), 0, 0, .92)); for (let i = 0; i < 5; i++) tor.add('paint', at(cylZ(.07, .07, .1, 6), 0, .95 + i * .27, 1.0)); for (let i = 0; i < 5; i++) for (const x of [-.75, 0, .75]) tor.add('second', at(turn([[.18, 0], [.12, .1], [.01, .18]], { n: 6 }), x + (i % 2) * .2 - .1, .7 + i * .4, -.88, -90));
  const N = tele(m, tor, 'neck', [[0, 1.0, -1.15], [0, 0, 0]], [[0, 2.0, -.15], [4, 0, 0]], { n: 3, L: .8, w: 1.2, h: .95, k: .9, dir: 1, rot: [0, -4, -2], when: [.34, .72], sway: 0, mats: ['paint'], dress: p => { for (const s of [1, -1]) p.add('second', at(box(.1, .5, .5), s * .5, .4, .1)); } });
  const h = m.joint('dragon', N[2], [[0, .4, 0], [100, 0, 0]], [[0, .72, 0], [-T + 6, 0, 0]], { when: [.44, .8], o: [2, 6, 0] }); h.add('frame', cylX(.28, .6)).add('paint', at(top(sym([[.52, -.4], [.56, .3], [.4, 1.1], [.28, 1.6]]), .46, .1), 0, .08, 0), at(side([[-.4, .1], [.5, .1], [.4, .42], [-.3, .48]], .9, .08))).add('second', at(top(sym([[.42, -.2], [.44, .3], [.3, 1.1]]), .1, .02), 0, .33, 0)).add('dark', at(box(.1, .05, .12), .16, .28, 1.5), at(box(.1, .05, .12), -.16, .28, 1.5)); eyesOn(h, .5, .22, .42, .08, .11, .2); teeth(h, .3, -.2, .7, 4, .2, .14, .03);
  m.joint('jaw', h, [[0, -.18, .0]], [[0, -.18, .0], [9, 0, 0]], { when: [.84, 1], o: [4, 0, 0] }).add('paint', at(top(sym([[.44, -.3], [.46, .3], [.34, 1.1], [.24, 1.5]]), .16, .04), 0, -.08, 0)); m.joint('fork', h, [[0, -.16, .2]], [[0, -.16, 1.5]], { when: [.86, 1], o: [6, 10, 0, 1] }).add('hot', at(box(.09, .04, .7), 0, 0, 0), at(box(.05, .04, .35), .08, 0, .45, 0, 20), at(box(.05, .04, .35), -.08, 0, .45, 0, -20));
  tele(m, pel, 'tail', [[0, .5, -.98], [178, 0, 0]], [[0, .05, -.1], [-7, 0, 0]], { n: 8, L: 1.15, w: 1.35, h: 1.05, k: .82, rot: [0, -3, 0, 3, 3, [2, 0, 5], [2, 0, 9], [0, 0, 9]], when: [.3, .9], mats: ['paint'], dress: (p, i, q) => { p.add('second', at(box(.5 * q, .5, .3 * q), 0, -.55, -.42 * q)); } });
  for (const s of [1, -1]) { // long coat: its tails close round the root of the tail
    const c = m.joint('coat' + s, pel, [[s * .62, .2, -.72], [6, s * 12, s * 5]], [[s * .72, .1, .0], [2, s * 84, 0]], { when: [.4, .78], kp: [[.56, [s * 1.2, .1, -.6]]], i: [1.5, 0, 0, s] }); c.add('paint', at(front([[s * -.55, .1], [s * .55, .1], [s * .75, -1.6], [s * .5, -2.7], [s * -.4, -2.9]], .14, .04))).add('second', at(front([[s * -.3, -2.2], [s * .55, -2.1], [s * .45, -2.55], [s * -.32, -2.7]], .2, .03)));
    const f = m.joint('lapel' + s, pel, [[s * 1.0, .15, .35], [-3, s * 50, s * 4]], [[s * .95, .1, .2], [0, s * 88, 0]], { when: [.4, .76] }); f.add('paint', at(front([[s * -.5, .1], [s * .5, .1], [s * .6, -1.4], [s * .3, -2.3], [s * -.4, -2.3]], .13, .04))).add('second', at(front([[s * -.36, -1.7], [s * .5, -1.6], [s * .34, -2.0], [s * -.36, -2.05]], .19, .03)));
    const q = J[S2(s)]; limb(q, o, s, 1.12, { fore: 'paint' }); q.fore.add('second', at(box(.96, .3, .98), 0, -1.0, 0)); paw(q.hand, .85, .95, 4, .42, 'paint', .36); paw(q.foot, .85, 1.05, 4, .42, 'paint', .3);
  }
}

function mangle(m) {
  const T = 88, o = { hip: [.82, -.25], leg: [1.95, 1.9], sh: [1.72, 2.0, 0], arm: [1.5, 1.5], head: [0, 2.55, .12], stance: { splay: 6, arm: 12, elbow: -34 } };
  const J = kit(m, { ...o, alt: { ...quad(o, { T, hl: 2.35, fl: -.45, fa: .2, ext: .5, spread: 2 }), head: [[0, 1.24, .06]] } }), { pel, tor, head } = J;
  trunk(m, J, o, { w: 1.26, z0: -.85, z1: .88, well: .44, sl: .8, len: 1.3, down: .0, rib: null }); mask(m, head, 'bone', .9); pecs(tor, 'second', .95, 1.25, 2.1, .92, .18); tor.add('paint', at(side([[-1.3, 1.6], [-.9, 2.55], [-.5, 2.35], [-.7, .8], [-.95, .7]], 1.7, .12)));
  for (let i = 0; i < 5; i++) tor.add('dark', at(box(1.9 - Math.abs(i - 2) * .18, .09, .1, { c: .02 }), 0, .75 + i * .34, -.9 - (i > 2 ? .22 : 0), i > 2 ? -14 : 0));
  const h = m.joint('cat', tor, [[0, 1.95, -1.32], [84, 0, 0]], [[0, 2.98, -.35], [-T + 8, 0, 0]], { when: [.34, .72], kp: [[.48, [0, 2.7, -1.75]], [.6, [0, 3.5, -.9]]], kr: [[.48, [10, 0, 0]]], o: [2, 5, 0, .4] }); m.strut('catarm', tor, [0, 1.85, -.4], h, [0, 0, -.2], .22);
  h.add('frame', at(box(.6, .6, .7), 0, 0, -.45)).add('paint', at(box(1.12, .84, .8, { c: .2 }), 0, .04, -.1), at(side([[.2, -.3], [.92, -.22], [1.0, .06], [.75, .2], [.2, .44]], .66, .1)), at(box(1.4, .9, .3, { c: .16 }), 0, -.08, -.42)).add('second', at(box(.78, .3, .4, { c: .1 }), 0, -.16, .78)).add('dark', at(front(sym([[.12, .08], [.05, -.08]]), .1, .02), 0, .08, 1.0)); for (let i = 0; i < 3; i++) h.add('dark', at(box(.7 - i * .14, .06, .1, { c: .01 }), 0, .46, .18 - i * .22)); for (const s of [1, -1]) { h.add('paint', at(front(sym([[.2, 0], [.14, .3], [.03, .36]]), .1, .03), s * .42, .4, -.12, -10, 0, s * -12)).add('eye', at(box(.18, .1, .08, { c: .01 }), s * .3, .2, .42, -20, s * 24)); for (let i = 0; i < 2; i++) h.add('steel', at(cyl(.01, .004, .7, 4), s * .7, -.1 + i * .09, .85, 0, 0, s * (-78 - i * 12))); }
  m.joint('jaw', h, [[0, -.3, .0]], [[0, -.3, .0], [26, 0, 0]], { when: [.78, 1], o: [5, 0, 0] }).add('paint', at(side([[-.2, .0], [.8, .0], [.78, -.18], [.1, -.26]], .56, .06))).add('steel', ...[1, -1].map(s => at(cyl(.04, .005, .2, 5), s * .18, .08, .7)));
  for (const s of [1, -1]) { const fg = m.joint('fang' + s, h, [[s * -.42, -.72, -.5], [-90, 0, s * 24]], [[s * .27, -.2, .86], [10, 0, 0]], { when: [.52, .84], kp: [[.68, [s * .95, -.6, .3]]] }).add('second', at(side([[-.13, .05], [.16, .05], [.18, -.7], [.02, -1.5], [-.1, -.8]], .12, .03))).add('dark', at(box(.2, .36, .22), 0, .2, 0)).add('steel', at(box(.26, .09, .4), 0, .04, .02)); m.strut('fangarm' + s, h, [s * .2, -.2, .3], fg, [0, .15, 0], .1); }
  const tl = m.joint('tail', pel, [[0, .0, -.62], [177, 0, 0]], [[0, -.1, -.6], [-6, 0, 0]], { when: [.45, .8], i: [0, 0, 4], o: [6, 0, 14] }); tl.add('paint', at(cyl(.12, .2, 1.4, 7), 0, -.7, 0)).add('dark', at(cyl(.06, .14, .4, 7), 0, -1.55, 0));
  for (const s of [1, -1]) { const q = J[S2(s)]; limb(q, o, s, 1.08, { fore: 'paint', shin: 'paint' }); for (const [j, y, w] of [[q.arm, -.05, 1.1], [q.arm, -.35, 1.05], [q.fore, -.7, .86], [q.fore, -1.0, .84], [q.shin, -.8, .78], [q.shin, -1.15, .78]]) j.add('dark', at(box(w * .74, .08, w * 1.02, { c: .02 }), s * .12, y, 0)); paw(q.hand, .78, .9, 4, .42, 'second', .36); paw(q.foot, .78, 1.1, 4, .42, 'second', .24); }
}
function scythe(m) {
  const T = 44, o = { hip: [1.0, -.25], leg: [1.85, 1.8], sh: [1.8, 1.95, 0], arm: [1.5, 1.45], head: [0, 2.55, .12], stance: { splay: 6, arm: 14, elbow: -26 } }, [t1, t2] = ik(1.85, 1.8, 2.7, -.55, 1);
  const J = kit(m, { ...o, alt: { pel: [null, [T, 0, 0]], tor: [[0, .6, 0], [-6, 0, 0]], head: [[0, 1.24, .06]], thigh: s => [[s * 1.0, -.2, .1], [t1 - T, 0, s * 4]], shin: [null, [t2 - t1, 0, 0]], foot: [null, [-t2, 0, 0]], arm: s => [[s * 1.55, 1.85, .2], [-34, 0, s * 16]], fore: [null, [-62, 0, 0]], hand: [[0, -1.1, 0], [30, 0, 0]] }, when: { pel: [.22, .72], thigh: [.06, .72], shin: [.06, .72] } }), { pel, tor, head } = J;
  trunk(m, J, o, { w: 1.36, z0: -.95, z1: 1.0, well: .46, sl: .92, slz: .1, len: 1.5, down: -.1, mat: 'paint', rib: null }); mask(m, head, 'kasa', .95); tor.add('second', at(front([[-.9, .6], [.2, .5], [1.0, 1.9], [.5, 2.2], [-.3, 1.3]], .16, .04), 0, 0, 1.04)).add('dark', at(box(2.6, .3, .12), 0, .62, 1.0)); // robe fold and sash
  const N = tele(m, tor, 'neck', [[0, .9, -1.35], [0, 0, 0]], [[0, 1.95, -.2], [20, 0, 0]], { n: 6, L: .86, w: .9, h: .9, k: .87, dir: 1, rot: [0, -14, -18, -14, -4, 8], when: [.32, .82], sway: .6, mats: ['paint'], dress: (p, i, q) => p.add('second', at(box(.3 * q, .4, .14 * q), 0, .45, -.45 * q)) });
  const h = m.joint('beak', N[5], [[0, .3, 0], [96, 0, 0]], [[0, .8, 0], [-T + 26, 0, 0]], { when: [.5, .88], o: [4, 8, 0, .3] }); h.add('frame', cylX(.16, .36)).add('paint', at(side([[-.35, -.16], [.4, -.2], [.55, .0], [.2, .3], [-.35, .3]], .46, .08))).add('second', at(side([[.35, -.2], [1.0, -.16], [1.04, -.02], [.5, .12], [.35, .08]], .28, .05))); eyesOn(h, .24, .1, .22, .05, .1, .15); for (let i = 0; i < 4; i++) h.add('second', at(side([[0, 0], [-.7 + i * .06, .3 + i * .08], [-.1, .16]], .06, .01), (i - 1.5) * .08, .2, -.1));
  tele(m, pel, 'tail', [[0, .5, -1.0], [178, 0, 0]], [[0, -.1, -.45], [22, 0, 0]], { n: 6, L: .95, w: 1.2, h: 1.1, k: .8, rot: [0, 8, 8, 4, 0, -4], when: [.3, .84], mats: ['paint'], sway: .5, dress: (p, i, q) => { for (const s of [1, -1]) feather(p, .9, .3, 'second', null, .05); } });
  for (const s of [1, -1]) {
    const q = J[S2(s)]; limb(q, o, s, 1.12, { fore: 'paint' }); q.fore.add('second', at(box(.96, .22, 1.0), 0, -1.12, 0)); q.hand.add('frame', at(box(.5, .4, .5), 0, -.12, 0)).add('second', at(box(.62, .3, .6), 0, -.1, 0)); for (const x of [-.17, 0, .17]) q.hand.add('frame', at(box(.13, .34, .2, { c: .02 }), x, -.44, .06));
    for (let i = 0; i < 3; i++) { const bl = m.joint('blade' + s + i, q.fore, [[s * .58, -1.05, (i - 1) * .3], [176 + (i - 1) * 3, 0, 0]], [[(i - 1) * .3, -1.3, .12], [8, 0, (i - 1) * 9]], { when: [.52 + i * .05, .8 + i * .05], kp: [[.68 + i * .05, [s * .95 * (i === 1 ? 1 : 1), -1.35, .3]]], kr: [[.68 + i * .05, [100, 0, s * 20]]], o: [5, 0, 0, i + s] }).add('frame', cylX(.12, .2)).add('steel', at(side([[-.16, .1], [.16, .1], [.28, -.9], [.18, -1.9], [-.3, -3.0], [-.16, -1.9], [-.08, -.9]], .1, .025))); m.strut('bladearm' + s + i, q.fore, [s * .2, -1.05, 0], bl, [0, 0, 0], .1); }
    for (let i = 0; i < 4; i++) feather(m.joint('sleeve' + s + i, q.fore, [[s * .3, -.05 - i * .1, -.52 - i * .03], [4, 0, 0]], [[s * .3, -.1 - i * .26, -.5], [34, 0, 0]], { when: [.6 + i * .03, .82 + i * .03] }), 1.3 - i * .12, .5, i % 2 ? 'second' : 'paint', null, .06);
    q.thigh.add('paint', at(side([[-.95, .3], [.6, .4], [.85, -.3], [.5, -1.3], [-.4, -1.3], [-1.05, -.4]], .98, .15), s * .08, 0, 0)); paw(q.foot, .95, 1.35, 4, .42, 'paint', .34);
  }
}
function bugle(m) {
  const T = 80, o = { hip: [.98, -.25], leg: [1.95, 1.85], sh: [1.75, 1.95, 0], arm: [1.5, 1.6], head: [0, 2.55, .12], stance: { splay: 6, arm: 11, elbow: -22 } };
  const J = kit(m, { ...o, alt: { ...quad(o, { T, hl: 2.9, fl: -.3, fa: .35, ext: .5, bf: -1 }), head: [[0, 1.24, .06]] } }), { pel, tor, head } = J;
  trunk(m, J, o, { w: 1.3, z0: -.9, z1: .92, well: .45, sl: .86, len: 1.35, down: .0, rib: null }); mask(m, head, 'shako', .9);
  for (let i = 0; i < 4; i++) tor.add('second', at(box(1.5 - i * .16, .1, .1), 0, 2.05 - i * .34, .96)).add('second', ...[1, -1].map(s => at(turn([[.09, -.05], [.09, .05]], { n: 8 }), s * (.75 - i * .08), 2.05 - i * .34, 1.0, 90))); tor.add('second', at(front([[-1.2, 2.2], [-.9, 2.3], [1.1, .8], [.95, .6]], .08, .02), 0, 0, .97));
  const N = tele(m, tor, 'neck', [[-.0, 1.0, -1.1], [0, 0, 0]], [[0, 1.95, -.2], [-6, 0, 0]], { n: 4, L: .82, w: 1.05, h: 1.1, k: .86, dir: 1, rot: [0, -16, -14, 4], when: [.32, .74], sway: .4, mats: ['paint', 'paint'] });
  const h = m.joint('hadro', N[3], [[0, .3, -.05], [108, 0, 0]], [[0, .72, 0], [-T + 48, 0, 0]].map((v, i) => i ? [-T + 32 + 6, 0, 0] : v), { when: [.42, .8], o: [3, 7, 0, .5] });
  h.add('frame', cylX(.24, .5)).add('paint', at(side([[-.45, -.3], [.45, -.34], [.9, -.2], [.8, .08], [.3, .4], [-.4, .46]], .72, .12))).add('second', at(side([[.7, -.3], [1.35, -.34], [1.4, -.16], [.85, .06]], .62, .06))).add('dark', at(box(.44, .06, .5), 0, -.3, .7)); eyesOn(h, .37, .14, .22, .06, .13, .2);
  { const P = [[.35, .3], [-.35, .54], [-1.1, .74], [-1.8, .76], [-2.3, .56]]; for (let i = 0; i < 4; i++) { const [z0, y0] = P[i], [z1, y1] = P[i + 1], L = Math.hypot(z1 - z0, y1 - y0), a = Math.atan2(y1 - y0, z0 - z1) / D; h.add(i % 2 ? 'second' : 'paint', at(cylZ(.25 - i * .012, .27 - i * .012, L + .06, 10), 0, (y0 + y1) / 2, (z0 + z1) / 2, a)); } h.add('second', at(ring(.27, .06, 12), 0, .55, -2.31, 18)).add('hot', at(cylZ(.17, .17, .05, 10), 0, .545, -2.32, 18)); }
  tele(m, pel, 'tail', [[0, .5, -1.0], [178, 0, 0]], [[0, -.1, -.35], [8, 0, 0]], { n: 6, L: 1.1, w: 1.1, h: 1.35, k: .8, rot: [0, 3, 3, 1, 0, 0], when: [.3, .86], mats: ['paint'], sway: .5, dress: (p, i, q) => p.add('second', at(box(1.12 * q, .16, 1.36 * q), 0, -.6, 0)) });
  for (const s of [1, -1]) { const q = J[S2(s)]; limb(q, o, s, 1.08, { fore: 'paint', shin: 'paint' }); q.arm.add('second', at(box(.9, .1, 1.1), s * .15, .56, 0)); for (let i = -2; i <= 2; i++) q.arm.add('second', at(cyl(.05, .07, .36, 5), s * .72, .36, i * .2)); q.fore.add('second', at(box(.96, .16, .98), 0, -1.15, 0)); q.shin.add('second', at(box(.9, .16, .94), 0, -1.35, 0)); q.thigh.add('paint', at(side([[-.8, .3], [.55, .4], [.75, -.3], [.42, -1.3], [-.35, -1.3], [-.9, -.4]], .9, .14), s * .08, 0, 0)); paw(q.hand, .62, .74, 3, .4, 'paint', .06); paw(q.foot, .95, 1.2, 3, .42, 'paint', .08); }
}

function fathom(m) {
  m.lift = t => .5 * m.k * Math.max(0, (t - .6) / .4);
  const o = { hip: [.62, -.25], leg: [1.9, 1.85], sh: [1.95, 1.75, 0], arm: [1.45, 1.4], head: [0, 2.45, 0], stance: { splay: 4, arm: 8, elbow: -18 } };
  const J = kit(m, { ...o, alt: { pel: [null, [90, 0, 0]], tor: [[0, .42, 0], null], head: [[0, 1.15, 0]], thigh: s => [[s * .5, -.28, 0], [0, 0, 0]], shin: [[0, -1.8, 0], [0, 0, 0]], foot: [[0, -1.75, 0], [90, 0, 0]], arm: s => [[s * 1.42, 1.55, .32], [0, 0, 0]], fore: [[0, -1.3, 0], [0, 0, 0]], hand: [[0, -.95, 0], [0, 0, 0]] }, when: { pel: [.2, .74], thigh: [.08, .72], shin: [.08, .72], foot: [.3, .78], arm: [.2, .7] } }), { pel, tor, head } = J;
  const R = 1.12, half = (j, mat, s, pts, x) => j.add(mat, at(turn(pts, { s, n: 14 }), x, 0, 0));
  pel.add('frame', at(cyl(.85, .85, .8, 12), 0, 0, 0)).add('paint', at(turn([[R, -.12], [R, .42]], { n: 14, th: .2 })), at(front(sym([[.62, .3], [.32, -.42]]), .24), 0, 0, .82)).add('second', at(front(sym([[.3, .14], [.16, -.26]]), .12, .02), 0, 0, .98));
  tor.add('frame', at(cyl(.55, .6, 1.2, 12), 0, .0, 0)).add('paint', turn([[.96, .5], [1.14, .68], [1.24, 1.2], [1.24, 2.0], [1.08, 2.38]], { n: 14, th: .26 })).add('second', turn([[1.27, 1.16], [1.27, 1.3]], { n: 14, th: .1 }), at(front(sym([[.4, .85], [.62, 1.1], [.62, 1.7], [.34, 1.92]]), .2, .05), 0, 0, 1.16)).add('steel', at(ring(.34, .07, 16), 0, 1.42, 1.28), at(cylZ(.1, .1, .16, 8), 0, 1.42, 1.28), at(cylX(.05, .64, 6), 0, 1.42, 1.28), at(cyl(.05, .05, .64, 6), 0, 1.42, 1.28)).add('dark', at(cyl(.98, .98, .1, 14), 0, .72, 0));
  m.joint('collar', tor, [[0, .85, 0]], [[0, .1, 0]], { when: [.42, .74] }).add('paint', turn([[1.13, -.42], [1.16, .5]], { n: 14, th: .16 })).add('second', turn([[1.19, -.1], [1.19, .04]], { n: 14, th: .06 }));
  mask(m, head, 'periscope', .95); lids(m, tor, .5, 2.34, 0, 1.0);
  for (const s of [1, -1]) { // shoulder domes are the two halves of the bow
    const b = m.joint('bow' + s, tor, [[s * 1.42, 1.78, 0], [0, 180, s * 90]], [[0, 2.28, 0], [0, s > 0 ? 0 : 0, 0]], { when: [.4, .8], kp: [[.6, [s * 1.7, 3.1, 0]]], kr: [[.6, [0, 90, s * 45]]] }); b.add('paint', turn([[1.2, -.06], [1.18, .5], [.98, 1.05], [.6, 1.42], [.02, 1.58]], { s: 1 * s * 1 || 1, n: 14, th: .16 })).add('second', turn([[1.23, .0], [1.23, .12]], { s, n: 14, th: .05 })); for (const z of [-.4, .0, .4]) b.add('dark', at(cylX(.11, .08, 10), s * (1.12 - Math.abs(z) * .14), .5, z)); m.strut('bowarm' + s, tor, [s * .75, 1.95, 0], b, [s * .3, .1, 0], .16);
    const q = J[S2(s)]; tor.add('frame', at(cylX(.36, .5), s * 1.36, 1.55, 0)); bone(q.arm, 1.45, .32, .56); q.arm.add('paint', at(cyl(.4, .46, .8, 10), 0, -.5, 0)); bone(q.fore, 1.4, .3, .54); q.fore.add('paint', at(cyl(.36, .5, 1.05, 10), 0, -.62, 0)).add('second', at(cyl(.5, .5, .14, 10), 0, -.2, 0)); fist(q.hand, .5); for (const [x, z] of [[-.2, .2], [.2, .2], [-.2, -.2], [.2, -.2]]) q.fore.add('dark', at(cyl(.1, .1, .1, 8), x * .9, -1.14, z * .9));
    m.joint('plane' + s, q.fore, [[s * .34, -.5, 0], [0, 90, 0]], [[s * .4, -.4, -.1], [0, 0, 0]], { when: [.74, .95], o: [6, 0, 0, s] }).add('second', at(top([[0, .0], [s * 1.0, .0], [s * 1.15, .0]].length ? [[0, -.4], [s * 1.0, -.25], [s * 1.0, .25], [0, .4]] : [], .14, .04), 0, 0, 0, 90));
    bone(q.thigh, 1.9, .34, .7); half(q.thigh, 'paint', s, [[R - .06, -1.62], [R, -1.4], [R, .1], [R - .1, .3]], s * -.5); half(q.thigh, 'second', s, [[R + .04, -.55], [R + .04, -.4]], s * -.5);
    bone(q.shin, 1.85, .32, .66); half(q.shin, 'paint', s, [[.8, -1.62], [.92, -1.1], [R - .02, -.3], [R - .02, .1]], s * -.5); half(q.shin, 'second', s, [[.9, -1.32], [.93, -1.16]], s * -.5); q.shin.add('steel', at(box(.5, .5, .16), 0, -.05, 1.0));
    q.foot.add('frame', cylX(.3, .7)).add('paint', at(turn([[.8, -.45], [.62, .4], [.34, 1.05]], { s, n: 14 }), s * -.5, 0, .1, 90)).add('second', at(box(.62, .16, 1.5, { c: .05 }), s * -.1, -.52, .15));
    const pr = m.joint('screw' + s, q.foot, [[s * -.16, 0, 1.22], [90, 0, 0]], [[s * -.16, 0, 1.26], [90, 0, 0]], { when: [.7, 1] }); pr.rotor = 260 * s; pr.add('steel', cyl(.12, .06, .3, 8)); for (let i = 0; i < 4; i++) pr.add('steel', at(box(.5, .06, .24, { c: .015 }).translate(.3, 0, 0), 0, .05, 0, 24, i * 90, 0));
    m.joint('fin' + s, q.shin, [[s * .5, -.9, -.2], [0, s * 78, 0]], [[s * .36, -1.35, 0], [0, 0, 0]], { when: [.72, .94] }).add('second', at(front([[0, .3], [s * 1.0, .0], [s * 1.0, -.45], [0, -.5]], .12, .03)));
  }
  const sail = m.joint('sail', tor, [[0, 1.35, -1.12]], [[0, .9, -1.2]], { when: [.5, .8] }); sail.add('paint', at(side([[.1, -.95], [-.45, -.85], [-.62, -.5], [-.62, .45], [-.45, .7], [.1, .8]], .62, .12))).add('second', at(box(.66, .14, .3), 0, .3, -.4)); m.joint('mast', sail, [[0, .1, -.2]], [[0, .1, -.95]], { when: [.72, .9] }).add('steel', at(cylZ(.06, .06, .8, 8), 0, .2, .1), at(cylZ(.05, .05, .6, 8), .12, -.2, .15), at(box(.16, .22, .14), 0, .24, -.32)).add('eye', at(box(.1, .05, .08), 0, .36, -.32)); m.joint('sailup', sail, [[0, .02, .3]], [[0, .02, -.22]], { when: [.6, .85] }).add('paint', at(side([[.1, -.75], [-.45, -.68], [-.6, -.4], [-.6, .35], [-.45, .55], [.1, .6]], .46, .1))).add('lamp', at(box(.3, .08, .1), 0, .5, -.45));
  const rud = m.joint('rudder', pel, [[0, .2, -.78], [0, 0, 0]], [[0, -3.35, -.7], [0, 0, 0]], { when: [.5, .86], kp: [[.66, [0, -1.4, -1.35]]] }); rud.add('second', at(side([[.1, -.5], [-.95, -.55], [-.95, -.1], [.1, .55]], .14, .04)));
}
function manifold(m) {
  const T = 46, o = { hip: [1.15, -.28], leg: [1.8, 1.7], sh: [2.0, 1.9, 0], arm: [1.6, 1.55], head: [0, 2.55, .15], stance: { splay: 7, arm: 14, elbow: -26 } }, [t1, t2] = ik(1.8, 1.7, 2.45, -.75, 1);
  const J = kit(m, { ...o, alt: { pel: [null, [T, 0, 0]], tor: [[0, .6, 0], [-4, 0, 0]], head: [[0, 1.24, .08]], thigh: s => [[s * 1.15, -.2, .1], [t1 - T, 0, s * 6]], shin: [null, [t2 - t1, 0, 0]], foot: s => [null, [-t2, 0, s * -6]], arm: s => [[s * 1.7, 1.95, .1], [-146, 0, s * 30]], fore: s => [null, [-26, 0, s * -6]], hand: [[0, -.85, 0], [0, 0, 0]] }, when: { pel: [.2, .72], thigh: [.06, .72], shin: [.06, .72], arm: [.3, .78], fore: [.3, .84], hand: [.4, .6] } }), { pel, tor, head } = J;
  trunk(m, J, o, { w: 1.46, z0: -.98, z1: 1.0, well: .48, sl: .92, len: 1.5, down: -.1, rib: null }); mask(m, head, 'triple', .98); for (let i = 0; i < 4; i++) tor.add('second', at(front(sym([[.9 - i * .06, 0], [.8 - i * .06, .24]]), .16, .03), 0, .72 + i * .36, 1.02)); for (let i = 0; i < 4; i++) tor.add('second', at(side([[0, -.2], [-.5, .12], [0, .2]], .12, .02), (i % 2 ? .75 : -.75), 1.0 + (i >> 1) * .7, -.95));
  const wyrm = (j, k, mats = ['paint', 'second']) => { const X = g => g.scale(k, k, k), [a, b] = mats; j.add('frame', X(cylX(.22, .5))).add(a, X(side([[-.5, -.18], [.5, -.22], [1.25, -.16], [1.3, .1], [.8, .22], [.3, .44], [-.45, .46]], .74, .1)), X(at(box(1.0, .42, .5, { c: .1 }), 0, .06, .05))).add(b, X(at(side([[.0, .4], [.5, .3], [.55, .42], [-.1, .56]], .8, .03)))); for (const s of [1, -1]) { j.add(b, X(at(side([[.1, .4], [-.3, .42], [-1.05, .85], [-.5, .3]], .13, .03), s * .32, 0, 0, 0, s * 12)), X(at(side([[-.1, .1], [-.7, .2], [-.35, -.1]], .1, .02), s * .5, 0, 0, 0, s * 20))).add('eye', X(at(box(.05, .1, .24, { c: .01 }), s * .5, .16, .28, 8))).add('dark', X(at(box(.1, .06, .1, { c: .01 }), s * .18, .16, 1.2))); for (let i = 0; i < 4; i++) j.add('steel', X(at(cyl(.045, .005, .2, 5), s * .3, -.24, .55 + i * .2, 180))); } };
  const jaw = (n, par, k, when, ph) => { const j = m.joint(n, par, [[0, -.2 * k, .05 * k]], [[0, -.2 * k, .05 * k], [18, 0, 0]], { when, i: [2, 0, 0, ph], o: [7, 0, 0, ph] }); j.add('paint', at(side([[-.2, .02], [1.12, .02], [1.14, -.12], [0, -.24]], .58, .05).scale(k, k, k))); return j; };
  const N = tele(m, tor, 'neck', [[0, .85, -1.4], [0, 0, 0]], [[0, 1.95, -.25], [6, 0, 0]], { n: 5, L: .92, w: 1.15, h: 1.15, k: .9, dir: 1, rot: [0, -20, -16, 2, 14], when: [.32, .8], sway: 1, mats: ['paint'], dress: (p, i, q) => p.add('second', at(box(.6 * q, .5, .14), 0, .46, .52 * q), at(side([[0, -.14], [-.32, .1], [0, .16]], .1, .02), 0, .45, -.54 * q)) });
  const h = m.joint('wyrm', N[4], [[0, .3, 0], [92, 0, 0]], [[0, .85, 0], [-16, 0, 0]], { when: [.46, .86], o: [3, 7, 0, 0] }); wyrm(h, 1.12); jaw('jaw', h, 1.12, [.86, 1], 0);
  tele(m, pel, 'tail', [[0, .5, -1.05], [178, 0, 0]], [[0, -.1, -.5], [2, 0, 0]], { n: 7, L: 1.12, w: 1.5, h: 1.3, k: .82, rot: [0, 12, 14, 10, [2, 0, 6], [0, 0, 8], [0, 0, 8]], when: [.3, .86], mats: ['paint'], sway: .5, dress: (p, i, q) => p.add('second', at(side([[0, -.3], [-.4, .2], [0, .2]], .12 * q, .02), 0, -.5, -.6 * q)) });
  for (const s of [1, -1]) {
    const q = J[S2(s)]; bone(q.arm, 1.6, .34, .6); q.arm.add('paint', at(front([[s * -.44, -.55], [s * .5, -.7], [s * .82, .2], [s * .42, .66], [s * -.44, .6]], 1.3, .16), s * .05, 0, 0), at(box(.78, .85, .86, { tw: 1.1, td: 1.1 }), 0, -1.05, 0)).add('second', at(box(.5, .7, .14), 0, -1.05, .44)); for (const z of [-.35, .35]) q.arm.add('second', at(cyl(.15, .01, .55, 6), s * .72, .42, z, 0, 0, s * -48));
    bone(q.fore, 1.55, .3, .58); q.fore.add('paint', at(box(.84, 1.1, .88, { tw: 1.12, td: 1.1 }), 0, -.72, 0)).add('second', at(box(.5, .9, .14), 0, -.72, .46)); fist(q.hand, .56);
    const w = m.joint('maw' + s, q.fore, [[s * .14, -.35, -.62], [90, 0, 0]], [[0, -1.6, 0], [66, 0, 0]], { when: [.5, .84], kp: [[.64, [s * .2, -1.0, -1.0]]], i: [0, 0, 0], o: [6, 9, 0, s * 2] }); wyrm(w, .86); jaw('maws' + s, w, .86, [.84, 1], s * 2); m.strut('mawarm' + s, q.fore, [0, -.7, -.2], w, [0, -.05, -.1], .15);
    limb({ arm: { add() { return this; } }, fore: { add() { return this; } }, thigh: q.thigh, shin: q.shin }, o, s, 1.2, { shin: 'paint' }); q.thigh.add('paint', at(side([[-.95, .3], [.65, .4], [.9, -.3], [.5, -1.25], [-.4, -1.25], [-1.05, -.4]], 1.05, .15), s * .08, 0, 0)).add('second', at(side([[-.6, .2], [.4, .25], [.3, -.3], [-.6, -.25]], .12, .03), s * .66, 0, 0)); paw(q.foot, 1.0, 1.35, 3, .42, 'paint', .4);
  }
}
function ferrule(m) {
  m.lift = t => -.32 * m.k * Math.max(0, (t - .8) / .2) + m.k * .9 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - .5) / .4)));
  const o = { hip: [.62, -.22], leg: [2.0, 1.95], sh: [1.55, 1.95, 0], arm: [1.45, 1.4], head: [0, 2.5, .06], stance: { splay: 4, arm: 10, elbow: -22 } };
  const J = kit(m, { ...o, alt: { pel: [null, null], tor: [[0, .1, 0], null], head: [[0, 1.05, .0]], thigh: s => [[s * .3, .0, 0], [0, 0, 0]], shin: [[0, -1.95, 0], [0, 0, 0]], foot: s => [[s * -.02, -1.7, 0], [88, 0, 0]], arm: s => [[s * .98, 1.72, 0], [0, 0, s * 90]], fore: s => [null, [0, 0, s * 164]], hand: [[0, -.8, 0], [0, 0, 0]] }, when: { thigh: [.1, .5], shin: [.1, .5], foot: [.42, .66], arm: [.12, .5], fore: [.2, .56], tor: [.2, .6] }, mid: { thigh: s => ({ kr: [[.24, [-24, 0, s * 4]]] }), shin: { kr: [[.24, [44, 0, 0]]] }, foot: { kr: [[.44, [0, 0, 0]]] }, fore: s => ({ kr: [[.36, [-10, 0, s * 80]]] }) } }), { pel, tor, head } = J;
  pel.add('frame', box(1.0, .6, .7)).add('paint', at(front(sym([[.56, .34], [.24, -.5]]), .2), 0, 0, .4)).add('second', at(front(sym([[.24, .2], [.08, -.26]]), .1, .02), 0, .02, .52));
  tor.add('frame', at(cyl(.36, .42, 1.2, 10), 0, .1, 0)); hollow(tor, 'paint', [[.56, .5], [.98, 1.0], [1.08, 1.85], [.72, 2.3]], [-.62, -.44, .46, .64], .4, 1.12); sleeve(m, tor, .66, -.5, .5, 1.1, .8, .1, 'paint', null); lids(m, tor, .4, 2.33, .01, .92);
  mask(m, head, 'hood', .88); tor.add('second', at(front(sym([[.1, .72], [.14, 1.45], [.1, 2.2]]), .1, .02), 0, 0, .67), at(front([[-.55, 1.55], [.55, 1.55], [.55, 1.8], [-.55, 1.8]], .1, .02), 0, 0, .67)).add('hot', at(front(sym([[.03, 1.5], [.18, 1.68], [.03, 1.86]]), .1, .02), 0, 0, .74));
  // blade: two roof-shaped plates carried on the back, nested. One slides down behind the closed legs, the other swings round to the front, and their edges meet
  for (const s of [1, -1]) {
    const W = .98, H = .7, A = Math.atan2(H, W) / D, L = Math.hypot(W, H), b = m.joint('blade' + s, tor, [[0, 1.15, s > 0 ? -.98 : -.8], [0, 180, 0]], [[0, -2.25, 0], [0, s > 0 ? 0 : 180, 0]], { when: [.42, .76], kp: s > 0 ? [[.52, [2.3, .6, -.7]], [.64, [2.0, -1.9, 1.3]]] : [[.58, [0, -.8, -1.0]]], kr: s > 0 ? [[.52, [0, 150, 0]], [.64, [0, 20, 0]]] : undefined });
    for (const x of [1, -1]) b.add('steel', at(front([[0, -3.0], [x * L, -3.0], [x * L, 1.75], [x * L * .55, 2.05], [0, 2.05]], .1, .025), 0, 0, H, 0, x * A)).add('paint', at(front([[x * .12, -2.7], [x * .5, -2.7], [x * .5, 1.5], [x * .12, 1.75]], .06, .015), 0, 0, H + .07, 0, x * A)); b.add('hot', at(box(.1, 3.9, .1, { c: .02 }), 0, -.6, H + .02)); m.strut('bladearm' + s, tor, [s * .3, 1.0, -.3], b, [0, 1.1, 0], .12);
    if (s > 0) b.add('steel', at(cyl(.01, W, 1.5, 4).rotateY(0).scale(1, 1, H / W), 0, -3.72, 0));
    const q = J[S2(s)];
    bone(q.thigh, 2.0, .24, .46); q.thigh.add('paint', at(box(.54, 1.55, .5, { tw: 1.0, td: 1.08 }), 0, -.85, 0)); bone(q.shin, 1.95, .22, .44); q.shin.add('paint', at(box(.52, 1.5, .48, { tw: 1.0, td: 1.08 }), 0, -.95, 0)).add('second', at(box(.4, .4, .12), 0, 0, .24));
    q.foot.add('frame', cylX(.2, .46)).add('steel', at(top([[s * -.27, -.4], [s * .3, -.4], [s * .3, .5], [s * -.27, 1.45]], .3, .08), 0, -.22, 0)).add('paint', at(side([[-.38, -.1], [.6, -.1], [.1, .28], [-.35, .24]], .5, .06)));
    tor.add('frame', at(cylX(.22, .5), s * 1.2, 1.72, 0)); bone(q.arm, 1.45, .24, .44); q.arm.add('second', at(front([[s * -.24, -.4], [s * .3, -.5], [s * .5, .2], [s * .22, .42], [s * -.24, .36]], .84, .1), s * .04, 0, 0), at(box(.5, .5, .56), 0, -.95, 0)); bone(q.fore, 1.4, .22, .42); q.fore.add('second', at(box(.54, .95, .6, { tw: .84, td: .84 }), 0, -.62, 0)).add('paint', at(box(.6, .16, .66), 0, -.98, 0)); fist(q.hand, .42); m.joint('quillon' + s, q.arm, [[0, -.35, -.34], [180, 0, 0]], [[0, -1.45, 0], [0, 0, 0]], { when: [.5, .76] }).add('paint', at(turn([[.0, -.72], [.2, -.6], [.24, -.35], [.14, -.05], [.2, .1]], { n: 8 })));
  }
  const g = m.joint('grip', tor, [[0, 1.5, -.72], [0, 0, 0]], [[0, 2.35, 0], [0, 0, 0]], { when: [.42, .72], kp: [[.52, [0, 2.6, -.85]], [.6, [0, 2.75, -.5]]] }); m.strut('griparm', tor, [0, 1.4, -.2], g, [0, .1, 0], .2); g.add('second', at(cyl(.24, .24, 1.0, 10), 0, .45, 0)); for (let i = 0; i < 4; i++) g.add('dark', at(cyl(.265, .265, .06, 10), 0, .1 + i * .24, 0)); const g2 = m.joint('grip2', g, [[0, .02, 0]], [[0, .92, 0]], { when: [.66, .86] }); g2.add('second', at(cyl(.21, .21, .95, 10), 0, .45, 0)); for (let i = 0; i < 4; i++) g2.add('dark', at(cyl(.235, .235, .06, 10), 0, .1 + i * .24, 0)); m.joint('pommel', g2, [[0, .95, 0]]).add('paint', at(turn([[.12, -.05], [.36, .1], [.42, .3], [.36, .5], [.12, .64]], { n: 8 }))).add('hot', at(cylZ(.14, .14, .86, 8), 0, .3, 0));
}
function beacon(m) {
  const o = { hip: [.85, -.25], leg: [1.85, 1.85], sh: [2.0, 1.85, 0], arm: [1.4, 1.35], head: [0, 2.5, .05], stance: { splay: 5, arm: 9, elbow: -20 } };
  const J = kit(m, { ...o, alt: { pel: [null, null], tor: [[0, .3, 0], null], head: [[0, 1.15, .0]], thigh: s => [[s * .6, -.28, 0], [0, 0, 0]], shin: [[0, -1.8, 0], [0, 0, 0]], foot: s => [[0, -1.72, 0], [0, s * 90, 0]], arm: s => [[s * .78, 1.5, -.0], [0, 0, 0]], fore: s => [[0, -.9, .1], [-176, 0, 0]], hand: [[0, -.75, 0], [0, 0, 0]] }, when: { thigh: [.1, .56], shin: [.1, .56], foot: [.3, .6], arm: [.14, .56], fore: [.14, .5], tor: [.2, .6] } }), { pel, tor, head } = J;
  const half = (j, mat, s, pts, x, th = 0) => j.add(mat, at(turn(pts, { s, n: 14, th }), x, 0, 0));
  pel.add('frame', at(cyl(.8, .8, .8, 12), 0, 0, 0)).add('paint', at(front(sym([[.8, .36], [.42, -.44]]), .26), 0, 0, .8), at(box(1.5, .7, .3), 0, 0, -.75)).add('second', at(front(sym([[.38, .16], [.2, -.26]]), .12, .02), 0, 0, .96));
  tor.add('frame', at(cyl(.55, .6, 1.2, 12), 0, .1, 0)).add('paint', turn([[.95, .55], [1.1, .8], [1.12, 1.9], [.92, 2.32]], { n: 14, th: .26 })).add('second', turn([[1.15, 1.0], [1.15, 1.45]], { n: 14, th: .12 })).add('dark', at(cyl(.88, .88, .1, 14), 0, .8, 0), at(front(sym([[.2, 0], [.24, .4], [.12, .58]]), .12, .02), 0, 1.55, 1.1)).add('lamp', at(front(sym([[.13, .04], [.16, .36], [.08, .48]]), .12, .01), 0, 1.55, 1.13)); mask(m, head, 'souwester', .95); lids(m, tor, .48, 2.28, 0, .96);
  // long rain coat: three-storey half shells that close round body and arms as the tower wall
  for (const s of [1, -1]) {
    const c = m.joint('coat' + s, tor, [[s * .1, .55, -.95], [0, s * 58, 0]], [[0, .2, 0], [0, 0, 0]], { when: [.5, .84], kp: [[.66, [s * 1.6, .3, -.9]]], kr: [[.66, [0, s * 40, 0]]], i: [0, 0, 0] }); half(c, 'paint', s, [[1.7, -.95], [1.64, 1.0], [1.6, 1.95]], 0, .12); half(c, 'second', s, [[1.74, -.75], [1.71, .1]], 0, .1); c.add('dark', at(box(.1, .5, .3), s * 1.6, .95, 0)).add('lamp', at(box(.1, .36, .18), s * 1.63, .95, 0)); m.strut('coatarm' + s, tor, [s * .6, 1.0, -.6], c, [s * 1.2, .4, -.4], .14);
    const q = J[S2(s)]; bone(q.thigh, 1.85, .34, .66); half(q.thigh, 'paint', s, [[1.72, -1.72], [1.62, .22]].map(([r, y]) => [r - .22, y]), s * -.6); half(q.thigh, 'second', s, [[1.54, -.95], [1.5, -.25]], s * -.6);
    bone(q.shin, 1.85, .34, .66); half(q.shin, 'paint', s, [[1.72, -1.72], [1.52, .06]], s * -.6); half(q.shin, 'second', s, [[1.74, -1.35], [1.66, -.65]], s * -.6); q.foot.add('frame', cylX(.3, .7)).add('paint', at(side([[-.7, -.44], [1.0, -.44], [1.0, -.18], [.3, .24], [-.6, .24]], 1.15, .08))).add('second', at(box(1.2, .12, 1.74), 0, -.42, .14));
    tor.add('frame', at(cylX(.3, .5), s * 1.22, 1.62, 0)); limb(q, o, s, 1.0, { fore: 'paint', arm: 'second' }); fist(q.hand, .5);
    const st = m.joint('step' + s, q.shin, [[s * -.6, -1.05, 0], [0, 0, 0]], [[s * -.6, -1.88, 0], [0, 0, 0]], { when: [.5, .8] }); st.add('steel', at(turn([[2.05, -.3], [2.0, -.02], [1.8, .1]], { s, n: 14, th: .3 }).scale(.98, 1, .98), 0, 0, 0)); 
  }
  // lamp room: folded lantern on the back that climbs over the shoulders
  const L = m.joint('lantern', tor, [[0, 2.2, -1.5], [0, 0, 0]], [[0, 2.42, 0], [0, 0, 0]], { when: [.42, .72], kp: [[.52, [0, 3.0, -1.6]], [.64, [0, 3.1, -.3]]] }); m.strut('lanternarm', tor, [0, 1.7, -.5], L, [0, .0, 0], .2);
  L.add('second', turn([[1.0, -.1], [1.12, .06], [1.0, .14]], { n: 14 })).add('steel', at(ring(1.06, .03, 24), 0, .52, 0, 90), at(ring(1.06, .025, 24), 0, .34, 0, 90)); for (let i = 0; i < 12; i++) L.add('steel', at(cyl(.02, .02, .4, 5), Math.sin(i * 30 * D) * 1.06, .33, Math.cos(i * 30 * D) * 1.06)); for (let i = 0; i < 6; i++) L.add('dark', at(box(.06, 1.0, .06, { c: .01 }), Math.sin(i * 60 * D) * .7, .62, Math.cos(i * 60 * D) * .7));
  const lens = m.joint('lens', L, [[0, .62, 0], [0, 0, 0]], [[0, .62, 0], [0, 0, 0]]); lens.rotor = 70; lens.add('steel', at(cyl(.2, .2, .9, 8), 0, 0, 0)).add('lamp', at(cylZ(.36, .36, .2, 12), 0, 0, .24), at(cylZ(.36, .36, .2, 12), 0, 0, -.24)).add('eye', at(cylZ(.26, .3, .12, 12), 0, 0, .36), at(cylZ(.3, .26, .12, 12), 0, 0, -.36));
  m.joint('dome', L, [[0, .82, 0]], [[0, 1.12, 0]], { when: [.7, .9] }).add('second', turn([[.94, 0], [.9, .12], [.55, .52], [.1, .74]], { n: 14 })).add('steel', at(cyl(.04, .02, .5, 6), 0, .95, 0), at(turn([[0, .72], [.1, .8], [0, .9]], { n: 8 })));
}

function suture(m) {
  const o = { hip: [.9, -.25], leg: [1.85, 1.85], sh: [1.85, 1.85, 0], arm: [1.35, 1.35], head: [0, 2.5, .08], stance: { splay: 5, arm: 12, elbow: -24 } };
  const J = kit(m, { ...o, alt: { pel: [null, [90, 0, 0]], tor: [[0, .5, 0], null], head: [[0, 1.22, .05]], thigh: s => [[s * .56, -.2, .2], [0, 0, 0]], shin: [[0, -.95, 0], [0, 0, 0]], foot: [[0, -1.0, 0], [0, 0, 0]], arm: s => [[s * .53, 1.75, .12], [-180, 0, 0]], fore: s => [[0, -.6, 0], [0, 180, 0]], hand: [[0, -.6, 0], [0, 0, 0]] }, when: { arm: [.22, .72], fore: [.3, .7], hand: [.1, .3] }, mid: { arm: s => ({ kp: [[.46, [s * 1.75, 1.95, .3]]], kr: [[.46, [-96, 0, s * 6]]] }) } }), { pel, tor, head } = J;
  trunk(m, J, o, { w: 1.12, z0: -.75, z1: .85, well: .45, sl: .85, len: 1.2, down: -.04, rib: 'second' }); mask(m, head, 'surgeon', .9); for (const x of [1, -1]) tor.add('dark', at(box(.7, .5, .08, { c: .04 }), x * .42, 1.75, .88)).add('steel', at(box(.5, .06, .1, { c: .01 }), x * .42, 1.3, .9)); { const P = [[-.8, 1.0], [-.35, 1.0], [-.2, 1.28], [.0, .74], [.14, 1.0], [.8, 1.0]]; for (let i = 0; i < 5; i++) { const [a, b] = P[i], [c, d] = P[i + 1]; tor.add('second', at(box(Math.hypot(c - a, d - b) + .05, .07, .08, { c: .01 }), (a + c) / 2, (b + d) / 2, .9, 0, 0, Math.atan2(d - b, c - a) / D)); } }
  // treatment room: two folded wall sets on the back. Each opens like a carton, and the rear one brings the doors
  for (const [n, par, a, b, w, L, k] of [['roomA', tor, [0, 1.15, -1.02], [0, 1.15, -1.62], [.34, .64], 2.6, 0], ['roomB', pel, [0, 1.55, -1.42], [0, -.98, -1.62], [.4, .7], 2.6, 1]]) {
    const r = m.joint(n, par, [a], [b], { when: w, kp: k ? [[.52, [0, .4, -1.9]]] : undefined }); r.add('paint', at(box(2.42, L, .14, { c: .04 }), 0, 0, 0)).add('second', at(box(.3, L * .9, .18, { c: .03 }), 0, 0, 0)); m.strut(n + 'arm', par, [0, k ? .1 : 1.1, -.3], r, [0, k ? .6 : 0, 0], .2); if (k) r.add('hot', at(box(1.6, .24, .2), 0, -L / 2 + .18, -.12)).add('lamp', at(box(.4, .2, .2), 1.0, -L / 2 + .18, -.1), at(box(.4, .2, .2), -1.0, -L / 2 + .18, -.1));
    for (const s of [1, -1]) { const p = m.joint(n + 'side' + s, r, [[s * 1.16, 0, .12 + (s > 0 ? 0 : .1)], [0, 0, 0]], [[s * 1.16, 0, .04], [0, s * 90, 0]], { when: [w[1] - .04, w[1] + .14] }), P = (x0, x1, y0, y1, d, z = 0) => at(box(x1 - x0, y1 - y0, d, { c: .03 }), -s * (x0 + x1) / 2, (y0 + y1) / 2, z); p.add('paint', P(0, 1.95, -L / 2, L / 2, .09)).add('second', P(1.05, 1.35, -L / 2, L / 2, .13)); if (!k) p.add('dark', P(.3, .85, -.7, .5, .12)); if (k) p.add('dark', P(1.45, 2.0, -.55, .55, .11));
      if (k) { const d = m.joint('door' + s, p, [[-s * .06, -L / 2 + .02, .06 * s * 0], [0, 0, 0]], [[-s * .06, -L / 2 + .02, 0], [0, 0, 0]], { when: [.84, .98] }); const dd = m.joint('doorleaf' + s, r, [[s * 1.12, -L / 2 + .06, .34 + (s > 0 ? 0 : .08)], [0, 0, 0]], [[s * 1.12, -L / 2 + .04, .1], [90, 0, 0]], { when: [.8, .96] }); dd.add('paint', at(box(1.1, 1.85, .08, { c: .03 }), -s * .56, .95, 0)).add('dark', at(box(.66, .6, .12), -s * .56, .5, 0)).add('second', at(box(1.1, .22, .12, { c: .02 }), -s * .56, 1.2, 0)); } }
  }
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.3, .4), s * 1.2, 1.6, 0)); limb({ arm: q.arm, fore: { add() { return this; } }, thigh: q.thigh, shin: q.shin }, o, s, 1.0, { shin: 'paint', arm: 'paint' }); q.arm.add('second', at(box(.2, .5, .7), s * .55, .0, 0));
    // half a cab on each forearm: windscreen, bonnet, lamp and wheel
    bone(q.fore, 1.35, .26, .5); const c = at; q.fore.add('paint', c(side([[-.95, .3], [.62, .3], [.62, -.2], [.62, -1.9], [-.05, -1.95], [-.12, -1.25], [-.92, -.85]], 1.04, .07), s * .04, 0, 0)).add('dark', c(side([[-.16, -1.2], [-.84, -.86], [-.84, -.72], [-.1, -1.06]], .9, .02), s * .02, 0, -.03), c(side([[-.8, -.72], [-.16, -1.02], [-.16, -.2], [-.8, -.2]], 1.1, .01), s * .04, 0, 0)).add('second', c(box(1.1, 1.6, .16), s * .04, -.95, .22)).add('steel', c(box(.6, .16, .5), s * -.1, -1.92, .28), c(box(1.02, .16, .24), s * .02, -1.98, .56)).add('lamp', c(box(.26, .1, .26), s * .36, -1.94, .2)).add(s > 0 ? 'hot' : 'eye', c(box(.86, .34, .2), s * .02, -.4, -1.0));
    fist(q.hand, .5); q.hand.add('steel', at(cylZ(.2, .2, .1, 12), 0, -.56, .22)); wheel(m.joint('w1' + s, q.fore, [[s * .5, -1.2, .56]], [[s * -.4, -1.3, .8]], { when: [.42, .72], kp: [[.55, [0, -1.25, 1.3]]] }), 0, 0, 0, .55, .38);
    wheel(m.joint('w2' + s, q.shin, [[s * .3, -.5, -.42]], [[s * .52, -.45, .7]], { when: [.5, .78] }), 0, 0, 0, .55, .38); q.shin.add('second', at(box(.86, .18, .92), 0, -1.35, 0)); q.foot.add('frame', cylX(.24, .5)).add('second', at(side([[-.5, -.42], [.8, -.42], [.8, -.14], [.2, .26], [-.45, .2]], .82, .07))).add('steel', at(box(.84, .14, .2), 0, -.34, .78));
  }
}
function hopper(m) {
  const o = { hip: [1.05, -.28], leg: [1.7, 1.75], sh: [2.05, 1.8, .1], arm: [1.35, 1.3], head: [0, 2.5, .0], stance: { splay: 6, arm: 12, elbow: -30 } };
  const J = kit(m, { ...o, alt: { pel: [null, [-90, 0, 0]], tor: [[0, .45, 0], null], head: [[0, 1.2, 0]], thigh: s => [[s * .66, -.2, .1], [0, 0, 0]], shin: [[0, -1.1, .0], [0, 0, 0]], foot: [[0, -1.72, -.3], [82, 0, 0]], arm: s => [[s * .56, 1.65, 1.02], [0, 0, 0]], fore: s => [[0, -1.2, 0], [0, 0, 0]], hand: [[0, -.8, 0], [0, 0, 0]] }, when: { pel: [.3, .78], thigh: [.1, .72], shin: [.1, .7], arm: [.3, .6], fore: [.26, .56] }, mid: { arm: s => ({ kp: [[.44, [s * 1.6, 1.8, 1.0]]] }), thigh: s => ({ kr: [[.36, [-52, 0, s * 4]], [.55, [-40, 0, 0]]] }), shin: { kr: [[.36, [86, 0, 0]], [.55, [60, 0, 0]]] }, foot: { kr: [[.36, [-34, 0, 0]], [.55, [-10, 0, 0]]] } } }), { pel, tor, head } = J;
  trunk(m, J, o, { w: 1.24, z0: -.72, z1: .9, well: .5, sl: .9, len: 1.3, down: -.02 }); mask(m, head, 'tv', .95);
  // the bin: two half shells on the back that come round the sides and shut over the chest
  for (const s of [1, -1]) { const b = m.joint('bin' + s, tor, [[0, .75, -.35], [0, s * 180, 0]], [[0, .15, .05], [0, 0, 0]], { when: [.42, .78], kp: [[.6, [s * 1.0, .7, -.2]]], kr: [[.6, [0, s * 92, 0]]] }), Y = (pts, h, y) => at(front(pts.map(([x, z]) => [s * x, z]), h, .04), 0, y, 0, 90), W = [[1.62, -.55], [1.66, .9], [1.3, 1.62], [.0, 1.82], [.0, 1.66], [1.2, 1.46], [1.48, .85], [1.46, -.55]]; b.add('paint', Y(W, 3.7, 0), Y([[.02, .45], [1.44, .45], [1.44, .85], [1.18, 1.44], [.02, 1.64]], .12, 1.76)); for (let i = 0; i < 4; i++) b.add('second', Y(W.map(([x, z]) => [x * 1.035, z * 1.035]), .16, -1.55 + i * 1.03)); b.add('second', at(box(.06, 1.3, .8, { c: .02 }), s * 1.66, 0, .15)); m.strut('binarm' + s, tor, [s * .5, 1.1, -.2], b, [s * 1.3, .3, .5], .18); }
  // the mouth on the chest is the loading gate at the back of the truck
  const g = m.joint('gate', tor, [[0, 1.3, 1.02], [0, 0, 0]], [[0, 2.55, .52], [-90, 0, 0]], { when: [.26, .52], kp: [[.38, [0, 2.7, 1.35]]], kr: [[.38, [-40, 0, 0]]] }); m.strut('gatearm', tor, [0, 1.9, .5], g, [0, .2, -.1], .24);
  g.add('paint', at(front(sym([[1.2, -.8], [1.28, .2], [1.0, 1.0]]).concat(), .22, .05), 0, 0, -.08), ...[1, -1].map(s => at(box(.3, 1.6, .42), s * 1.08, .05, .1)), at(box(2.3, .32, .46), 0, .86, .1)).add('second', at(box(2.5, .22, .6), 0, -.74, .16)).add('dark', at(box(1.9, 1.3, .1), 0, .08, .08)); for (let i = -3; i <= 3; i++) g.add('steel', at(cyl(.09, .01, .3, 4), i * .26, -.52, .3)); m.joint('crusher', g, [[0, .5, .2]], [[0, .5, .2]], { i: [0, 0, 0], h: [0, -.45, 0] }).add('second', at(box(1.85, .3, .26), 0, 0, 0)).add('steel', ...[-3, -2, -1, 0, 1, 2, 3].map(i => at(cyl(.01, .09, .28, 4), i * .26, -.26, .0)));
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.34, .6), s * 1.5, 1.6, .05)); limb({ arm: q.arm, fore: q.fore, thigh: q.thigh, shin: { add() { return this; } } }, o, s, 1.0, { fore: 'paint' }); fist(q.hand, .58); q.fore.add('second', at(box(.9, .3, .94), 0, -.95, 0));
    bone(q.shin, 1.75, .3, .56);
    const c = m.joint('cab' + s, q.shin, [[s * .06, -.75, .25], [0, 0, 0]], [[s * .0, -1.35, .75], [90, 0, 0]], { when: [.5, .84], kp: [[.66, [s * .0, -1.7, .7]]] }); c.add('paint', at(side([[-.62, -.95], [.6, -.95], [.62, .15], [.46, 1.1], [-.62, 1.1]], 1.18, .08))).add('dark', at(side([[.6, .22], [.48, .96], [.52, .98], [.66, .22]], 1.0, .01)), at(side([[-.4, .25], [.42, .25], [.3, .9], [-.4, .9]], 1.24, .01))).add('second', at(box(1.22, .16, 1.28), 0, -.0, 0), at(box(1.2, .3, .16), 0, -.8, .6)).add('steel', at(box(.6, .3, .1), s * -.24, -.4, .62)).add('lamp', at(box(.24, .22, .12), s * .4, -.42, .62)).add('hot', at(box(.3, .12, .26), s * .3, 1.14, .1)); m.strut('cabarm' + s, q.shin, [0, -.6, 0], c, [0, 0, -.2], .16);
    wheel(m.joint('w1' + s, q.shin, [[s * .56, -.9, -.32]], [[s * .62, -1.25, -.83]], { when: [.5, .8] }), 0, 0, 0, .58, .42); wheel(m.joint('w2' + s, pel, [[s * .75, .1, -.82]], [[s * 1.3, -.35, -.72]], { when: [.5, .8] }), 0, 0, 0, .58, .42); wheel(m.joint('w3' + s, tor, [[s * .75, .55, -.95]], [[s * 1.3, 1.35, -.72]], { when: [.5, .8] }), 0, 0, 0, .58, .42);
    q.foot.add('frame', cylX(.26, .56)).add('paint', at(side([[-.5, -.42], [.85, -.42], [.85, -.14], [.2, .26], [-.45, .2]], .98, .07))).add('second', at(box(1.0, .14, .3), 0, -.34, .74));
  }
}
function tackle(m) {
  const o = { hip: [.95, -.25], leg: [1.85, 1.85], sh: [1.95, 1.85, 0], arm: [1.35, 1.35], head: [0, 2.52, .12], stance: { splay: 5, arm: 11, elbow: -22 } }, up = 38;
  const J = kit(m, { ...o, alt: { pel: [null, [90, 0, 0]], tor: [[0, .55, 0], null], head: [[0, 1.24, .08]], thigh: s => [[s * .6, -.22, .1], [0, 0, 0]], shin: [[0, -1.35, 0], [0, 0, 0]], foot: [[0, -1.35, 0], [0, 0, 0]], arm: s => s > 0 ? [[.62, 1.75, .3], [0, 0, 0]] : [[0, .45, -1.2], [up, 0, 0]], fore: s => s > 0 ? [[0, -1.1, .3], [-174, 0, 0]] : [null, [0, 0, 0]], hand: s => s > 0 ? [[0, -.8, 0]] : [null, [-90 - up, 0, 0]] }, mid: { arm: s => s > 0 ? {} : { kp: [[.36, [-1.95, 1.7, -.95]], [.54, [-1.2, 1.1, -1.6]]] } }, when: { arm: [.14, .7], fore: [.16, .6], hand: [.7, .95] } }), { pel, tor, head } = J;
  trunk(m, J, o, { w: 1.2, z0: -.8, z1: .85, well: .46, sl: .86, len: 1.25, down: -.04, rib: null }); mask(m, head, 'cap', .92); tor.add('second', at(front(sym([[.55, .7], [.75, 1.1], [.62, 1.7]]), .18, .04), 0, 0, .9)); for (let i = -2; i <= 2; i++) tor.add('paint', at(box(.12, .8, .1), i * .24, 1.18, 1.0)); for (const s of [1, -1]) tor.add('second', at(front([[s * .3, 1.95], [s * .95, 1.85], [s * .8, 2.2], [s * .3, 2.3]], .14, .03), 0, 0, .88));
  // cab and bonnet: worn as a pack, sliding over the hidden head to the front
  const c = m.joint('cab', tor, [[0, 1.0, -1.42], [0, 0, 0]], [[0, 2.55, -.42], [0, 0, 0]], { when: [.34, .7], kp: [[.52, [0, 2.5, -1.55]]] }); m.strut('cabarm', tor, [0, 1.6, -.4], c, [0, -.3, .3], .24);
  c.add('paint', at(side([[.6, -.75], [.6, .8], [-.05, .85], [-.2, .72], [-.95, .3], [-1.0, -.55], [-.8, -.75]], 2.3, .09))).add('dark', at(side([[-.24, .72], [-.9, .32], [-.94, .4], [-.24, .84]], 1.9, .02)), at(side([[-.24, .6], [-.86, .26], [-.88, -.4], [-.24, -.4]], 2.36, .01))).add('second', at(box(2.36, 1.5, .16), 0, 0, .1)).add('hot', at(box(1.3, .28, .2), 0, -.1, -1.06)).add('steel', at(cyl(.09, .09, .6, 8), .95, -.75, -.9, 90), at(cyl(.09, .09, .6, 8), -.95, -.75, -.9, 90));
  const b = m.joint('bonnet', c, [[0, .0, .06]], [[0, 1.35, .06]], { when: [.62, .84] }); b.add('paint', at(side([[.5, -.7], [.5, .42], [-.1, .5], [-.22, .3], [-.22, -.7]], 1.7, .08)), ...[1, -1].map(s => at(side([[.62, -.6], [.62, .3], [.3, .5], [-.02, .2], [.0, -.45]], .4, .06), s * .95, 0, 0))).add('steel', at(box(1.1, .12, .56), 0, .5, .16), at(box(2.4, .22, .24), 0, .56, .54)).add('second', at(box(.12, .1, .6), 0, .54, .16), at(box(.5, .9, .1), 0, -.2, -.22)).add('lamp', at(cyl(.17, .17, .14, 12), .95, .46, .22), at(cyl(.17, .17, .14, 12), -.95, .46, .22));
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.31, .5), s * 1.45, 1.6, 0)); limb(s > 0 ? q : { ...q, fore: { add() { return this; } } }, o, s, 1.0, { fore: 'paint', thigh: 'paint', shin: 'paint' }); if (s > 0) fist(q.hand, .52);
    q.thigh.add('second', at(box(1.0, 1.5, .16), 0, -.9, -.52)); q.shin.add('second', at(box(1.04, 1.6, .16), 0, -.95, -.5)).add('steel', at(box(.9, .1, .2), 0, -.6, -.54), at(box(.9, .1, .2), 0, -1.2, -.54));
    wheel(m.joint('w1' + s, tor, [[s * 1.05, .95, -.62]], [[s * 1.16, 2.35, .82]].map(p => p), { when: [.44, .74] }), 0, 0, 0, .6, .42); wheel(m.joint('w2' + s, q.thigh, [[s * .42, -.9, -.4]], [[s * .5, -1.15, .72]], { when: [.5, .8] }), 0, 0, 0, .6, .42); wheel(m.joint('w3' + s, q.shin, [[s * .42, -.95, -.4]], [[s * .5, -1.1, .72]], { when: [.55, .85] }), 0, 0, 0, .6, .42);
    q.foot.add('frame', cylX(.24, .52)).add('paint', at(side([[-.52, -.42], [.85, -.42], [.85, -.14], [.2, .26], [-.45, .2]], .94, .07))).add('second', at(box(.96, .12, .4), 0, -.36, .62)).add('hot', at(box(.22, .1, .18), s * .32, -.38, -.46));
  }
  { const q = J.R; q.arm.add('second', at(box(.5, .5, .6), 0, -.95, 0)); bone(q.fore, 1.35, .26, .5); q.fore.add('paint', at(box(.62, 1.0, .66), 0, -.62, 0)); for (const x of [.32, -.32]) q.fore.add('second', at(box(.12, 1.7, .5), x, -.7, 0)); // boom on the right arm, with a winch and a hook on a chain
    q.fore.add('steel', at(cylX(.24, .5, 12), 0, -.25, -.42)); const t = m.joint('boom', q.fore, [[0, -.2, 0]], [[0, -1.25, 0]], { when: [.68, .9] }); for (const x of [.17, -.17]) t.add('paint', at(box(.12, 1.7, .4, { tw: 1.1 }), x, -.75, 0)); t.add('steel', at(cylX(.2, .46, 12), 0, -1.6, 0)); q.hand.P.at(-1)[1] = [0, -2.9 * m.k, 0];
    q.hand.add('steel', at(cylX(.2, .3, 12), 0, -.05, 0)); for (let i = 0; i < 4; i++) q.hand.add('steel', at(ring(.09, .032, 8), 0, -.24 - i * .13, 0, 0, i % 2 * 90)); q.hand.add('second', at(box(.3, .3, .24), 0, -.82, 0)).add('steel', at(front([[-.1, .1], [.1, .1], [.12, -.25], [.36, -.4], [.42, -.7], [.18, -.98], [-.2, -.9], [-.36, -.56], [-.24, -.54], [-.12, -.74], [.1, -.78], [.22, -.62], [.14, -.44], [-.1, -.28]], .2, .04), 0, -.95, 0)); }
}
function grader(m) {
  const o = { hip: [.95, -.25], leg: [1.85, 1.85], sh: [2.05, 1.75, 0], arm: [1.35, 1.35], head: [0, 2.5, .05], stance: { splay: 6, arm: 13, elbow: -26 } };
  const J = kit(m, { ...o, alt: { pel: [null, null], tor: [[0, .1, .15], null], head: [[0, 1.2, .0]], thigh: s => [[s * .6, -.15, -.25], [90, 0, 0]], shin: [[0, -1.6, 0], [0, 0, 0]], foot: [[0, -1.6, 0], [0, 0, 0]], arm: s => s > 0 ? [[.0, -.72, -.1], [-90, 0, 0]] : [[-.2, 1.7, -1.2], [0, 0, 0]], fore: s => s > 0 ? [[0, -1.0, 0], [0, 0, 0]] : [[0, -1.1, -.0], [0, 0, 176]], hand: s => [[0, -.8, 0], [0, 0, 0]] }, when: { thigh: [.12, .56], shin: [.2, .62], foot: [.2, .66], arm: [.2, .7], fore: [.24, .66] }, mid: { thigh: s => ({ kr: [[.26, [-30, 0, s * 5]], [.4, [20, 0, s * 3]]] }), shin: { kr: [[.26, [72, 0, 0]], [.4, [76, 0, 0]]] }, foot: { kr: [[.26, [-42, 0, 0]], [.4, [-20, 0, 0]]] }, arm: s => s > 0 ? { kp: [[.42, [2.0, .2, .3]], [.56, [1.5, -1.1, .9]]], kr: [[.42, [-40, 0, 0]], [.56, [-86, 0, 0]]] } : { kp: [[.36, [-2.0, 1.8, -.7]], [.5, [-1.6, 1.8, -1.25]]] } } }), { pel, tor, head } = J;
  // the chest is the front of the lorry: windscreen, grille and lamps
  trunk(m, J, o, { w: 1.34, z0: -.8, z1: .95, well: .47, sl: .82, len: 1.0, down: .1, rib: null }); mask(m, head, 'goggles', .92);
  for (const s of [1, -1]) tor.add('dark', at(front([[s * .05, 1.42], [s * 1.08, 1.36], [s * .96, 2.12], [s * .05, 2.2]], .12, .03), 0, 0, .96)).add('lamp', at(box(.36, .3, .14, { c: .04 }), s * .95, .92, .98)).add('hot', at(box(.3, .16, .3, { c: .03 }), s * .85, 2.44, .2)).add('dark', at(box(.1, .7, .8), s * 1.3, 1.72, .1)).add('steel', at(box(.08, .7, .16), s * 1.42, 1.9, .82)); tor.add('dark', at(box(1.4, .66, .12), 0, .94, .97)); for (let i = 0; i < 4; i++) tor.add('second', at(box(1.3, .07, .1, { c: .01 }), 0, .7 + i * .16, 1.04)); tor.add('second', at(box(2.5, .12, .1), 0, 1.26, .97));
  pel.add('second', at(box(2.5, .34, .3), 0, -.05, .82)); for (const s of [1, -1]) for (let i = 0; i < 2; i++) pel.add('dark', at(box(.26, .36, .32), s * (.35 + i * .6), -.05, .83, 0, 0, 24));
  // tipper bed: stands on the back, falls over the legs and puts its sides up
  const b = m.joint('bed', pel, [[0, -.05, -1.36], [0, 0, 0]], [[0, .42, -1.62], [-90, 0, 0]], { when: [.52, .8] }); b.add('frame', at(cylX(.14, 1.8), 0, 0, 0)).add('paint', at(box(2.5, 3.3, .14), 0, 1.65, 0)).add('second', ...[.4, 1.2, 2.0, 2.8].map(y => at(box(2.3, .14, .1), 0, y, -.1)));
  for (const s of [1, -1]) m.joint('side' + s, b, [[s * 1.2, 0, .12 + (s > 0 ? 0 : .13)], [0, 0, 0]], [[s * 1.2, 0, .04], [0, s * 78, 0]], { when: [.76, .94] }).add('paint', at(front([[0, .05], [s * -1.15, .05], [s * -1.15, 3.2], [0, 3.2]], .1, .03))).add('second', at(box(.14, 3.2, .16), s * -1.1, 1.62, 0), ...[.5, 1.6, 2.7].map(y => at(box(1.0, .12, .14), s * -.55, y, 0)));
  m.joint('head board', b, [[0, .1, .4], [-90, 0, 0]].map((v, i) => i ? [0, 0, 0] : [0, .1, .3]), [[0, .1, .08], [96, 0, 0]], { when: [.78, .95] }).add('paint', at(box(2.2, 1.1, .1), 0, .55, 0)); m.joint('salt', b, [[0, 1.6, .1]], [[0, 1.65, .16]], { when: [.8, 1] }).add('second', at(box(1.9, 2.9, .3, { c: .14 }), 0, 0, 0));
  const sp = m.joint('spinner', J.R.shin, [[.45, -1.3, -.5], [0, 0, 0]], [[.55, -1.7, .6], [90, 0, 0]], { when: [.66, .9] }); sp.rotor = 420; sp.add('steel', cyl(.42, .42, .08, 12)).add('hot', at(cyl(.12, .12, .2, 8), 0, .05, 0)); for (let i = 0; i < 4; i++) sp.add('steel', at(box(.4, .14, .05).translate(.2, 0, 0), 0, .1, 0, 0, i * 90, 0));
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.31, .4), s * 1.4, 1.5, 0)); limb(q, o, s, 1.0, { fore: 'paint' }); fist(q.hand, .52); q.thigh.add('second', at(box(.2, 1.0, .5), s * .44, -.9, 0));
    wheel(m.joint('w1' + s, pel, [[s * 1.26, .0, -.5]], [[s * 1.18, -.62, .38]], { when: [.4, .7] }), 0, 0, 0, .62, .44); wheel(m.joint('w2' + s, q.thigh, [[s * .42, -.95, -.4]], [[s * .52, -1.05, .47]], { when: [.44, .7] }), 0, 0, 0, .62, .44); wheel(m.joint('w3' + s, q.shin, [[s * .42, -.95, -.4]], [[s * .52, -.85, .47]], { when: [.48, .74] }), 0, 0, 0, .62, .44);
    q.foot.add('frame', cylX(.24, .52)).add('paint', at(side([[-.52, -.42], [.85, -.42], [.85, -.14], [.2, .26], [-.45, .2]], .96, .07))).add('second', at(box(1.0, .14, .3), 0, -.34, .7)).add('hot', at(box(.22, .1, .16), s * .3, -.4, -.4));
  }
  for (const s of [1, -1]) m.strut('shoulder' + s, tor, [s * 1.1, 1.4, -.1], J[S2(s)].arm, [0, 0, 0], .3);
  const p = m.joint('plough', J.L.fore, [[.62, -.75, .05], [0, 90, 90]], [[0, -1.5, .3], [90, 0, 0]], { when: [.42, .74], kp: [[.58, [.5, -1.5, .5]]], o: [0, 0, 0] }); m.strut('plougharm', J.L.fore, [0, -.6, 0], p, [0, 0, -.1], .22);
  const C = [[.12, -.85], [.34, -.78], [.12, -.35], [.06, .1], [.18, .55], [.46, .9], [.3, .95], [-.04, .6], [-.14, .1], [-.06, -.4]]; p.add('paint', at(side(C, 3.7, .03), 0, 0, 0)).add('steel', at(box(3.8, .22, .16), 0, -.82, .26, -18)).add('frame', at(box(2.6, .3, .2), 0, .05, -.2)); for (const x of [-1.5, -.5, .5, 1.5]) p.add('second', at(side([[.1, -.6], [.0, .1], [.12, .6], [.02, .6], [-.26, .1], [-.1, -.6]], .12, .02), x, 0, -.04)); for (const s of [1, -1]) p.add('second', at(side(C.map(([z, y]) => [z * 1.05, y * 1.02]), .5, .03), s * 1.62, 0, .02)).add('hot', at(cyl(.05, .05, .6, 6), s * 1.78, 1.15, .2));
}
function ricket(m) {
  const o = { hip: [.72, -.22], leg: [1.75, 1.75], sh: [1.6, 1.75, 0], arm: [1.25, 1.25], head: [0, 2.35, .08], stance: { splay: 7, arm: 14, elbow: -34 } };
  const J = kit(m, { ...o, alt: { pel: [null, null], tor: [[0, .3, -.35], null], head: [[0, 1.0, .05]], thigh: s => [[s * .4, -.18, .1], [-86, 0, 0]], shin: s => [null, [170, 0, 0]], foot: [[0, -1.6, 0], [-84, 0, 0]], arm: s => [[s * .96, 1.55, .1], [-6, 0, 0]], fore: s => [null, [-80, 0, 0]], hand: [[0, -1.05, 0], [40, 0, 0]] }, when: { thigh: [.16, .6], shin: [.12, .62], foot: [.2, .66] }, mid: { thigh: s => ({ kr: [[.34, [-62, 0, s * 4]]] }), shin: { kr: [[.34, [112, 0, 0]]] }, foot: { kr: [[.34, [-50, 0, 0]]] } } }), { pel, tor, head } = J;
  m.lift = t => .5 * m.k * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - .34) / .3)));
  trunk(m, J, o, { w: 1.02, z0: -.66, z1: .7, well: .42, sl: .8, len: .9, down: .1, rib: null }); mask(m, head, 'ojek', 1.0); tor.add('second', at(box(1.7, .16, .1), 0, 1.05, .72), at(box(1.5, .1, .1), 0, 2.0, .72));
  // canopy: rear wall, roof and windscreen folded on the back like a rucksack
  const B = m.joint('rearwall', tor, [[0, .35, -.78], [0, 0, 0]], [[0, -.35, -.78], [0, 0, 0]], { when: [.3, .56] }); B.add('paint', at(front(sym([[1.08, .0], [1.12, 1.6], [.96, 2.5]]), .12, .04), 0, 0, 0)).add('dark', at(front(sym([[.62, 1.5], [.55, 2.15]]), .16, .03), 0, 0, 0)).add('second', at(box(2.2, .14, .16), 0, 1.15, 0)).add('hot', at(box(.24, .16, .1), .85, .5, -.08), at(box(.24, .16, .1), -.85, .5, -.08)).add('steel', at(box(.6, .2, .08), 0, .45, -.08));
  const R = m.joint('roof', B, [[0, 2.45, -.12], [178, 0, 0]], [[0, 2.62, -.02], [90, 0, 0]], { when: [.4, .7] }); R.add('paint', at(front(sym([[1.0, -.08], [1.04, 1.2]]), .14, .05))).add('second', at(box(.5, 1.2, .18), 0, .55, 0)); const R2 = m.joint('roof2', R, [[0, .1, -.16]], [[0, 1.16, -.05]], { when: [.56, .8] }); R2.add('paint', at(front(sym([[.98, -.1], [.96, 1.0], [.8, 1.2]]), .14, .05))).add('second', at(box(.5, 1.1, .18), 0, .5, 0));
  const W = m.joint('screen', R2, [[0, 1.12, -.1], [-178, 0, 0]], [[0, 1.12, .02], [74, 0, 0]], { when: [.68, .92] }); W.add('dark', at(front(sym([[.74, .1], [.84, 1.05]]), .06, .015))).add('paint', at(box(1.8, .14, .1), 0, .04, 0), at(box(.12, 1.2, .1), .86, .55, 0, 0, 0, -3), at(box(.12, 1.2, .1), -.86, .55, 0, 0, 0, 3), at(box(1.84, .12, .1), 0, 1.12, 0)).add('steel', at(box(.5, .04, .08), .2, .8, .04, 0, 0, 24));
  // nose: the chest plate slides out to the front with the headlamp
  const n = m.joint('nose', tor, [[0, 1.5, .84], [0, 0, 0]], [[0, .28, 2.2], [0, 0, 0]], { when: [.36, .72], kp: [[.54, [0, 1.0, 1.75]]] }); m.strut('nosearm', tor, [0, .75, .4], n, [0, -.1, -.1], .16); n.add('paint', at(side([[-.2, -.8], [.12, -.8], [.36, -.2], [.18, .72], [-.1, .72]], 1.1, .08)), ...[1, -1].map(s => at(front([[s * .5, -.75], [s * .86, -.5], [s * .92, .5], [s * .5, .7]], .2, .05), 0, 0, 0, 0, s * 18))).add('second', at(box(.9, .12, .3), 0, .3, .2)).add('steel', at(cylZ(.27, .3, .16, 14), 0, -.05, .34)).add('lamp', at(cylZ(.22, .22, .1, 14), 0, -.05, .43)).add('hot', at(box(.16, .14, .1), .66, .1, .2), at(box(.16, .14, .1), -.66, .1, .2));
  for (const s of [1, -1]) {
    const q = J[S2(s)]; tor.add('frame', at(cylX(.27, .4), s * 1.12, 1.5, 0)); limb(q, o, s, .92, { fore: 'paint' }); fist(q.hand, .48); q.fore.add('second', at(box(.84, .12, .86), 0, -.35, 0)); paw(q.foot, .74, .9, 1, .4, 'paint', .02);
    // rear wheels under the seat, front wheel in two halves on the knees
    const w = m.joint('w1' + s, pel, [[s * .98, .05, -.52]], [[s * .98, -.9, -.42]], { when: [.3, .56] }); wheel(w, 0, 0, 0, .52, .34); m.joint('guard' + s, pel, [[s * .98, .05, -.52], [0, 0, 0]], [[s * .98, -.8, -.42], [0, 0, 0]], { when: [.3, .56] }).add('paint', at(side([[-.7, -.05], [-.5, .5], [.4, .55], [.72, .0], [.6, .0], [.3, .44], [-.42, .4], [-.58, -.05]], .5, .02)));
    wheel(m.joint('w2' + s, q.shin, [[0, -.12, .56]], [[s * -.29, -.05, .62]], { when: [.4, .66] }), 0, 0, 0, .5, .2);
    m.joint('floor' + s, q.thigh, [[s * .3, -.8, .0], [0, 0, 0]], [[s * .3, -.6, .3], [0, 0, s * 0]], { when: [.4, .7] }).add('paint', at(box(.5, 1.7, .16), 0, 0, 0));
    m.joint('handle' + s, q.hand, [[0, -.3, 0]], [[0, -.3, 0]]).add('steel', at(cylX(.08, .3, 8), 0, -.05, 0));
  }
}


// ================= RUSH HOUR, 15 m: five street vehicles that climb onto each other =================
// The parts are the vehicles' own: each one is built in its vehicle form and cut along its joints. t = 1 is five parked vehicles, t = 0 the giant
// parts of a finished vehicle in its own frame: ground at y = 0, nose along +Z. pick(name) says which giant part a joint belongs to
function cutUp(id, pick, skip) {
  const r = new Rig(id); r.k = SPECS[id].height / (SPECS[id].u ?? 9); BUILD[id](r); const out = {}, v = new THREE.Vector3(), e = new THREE.Vector3(); let low = 1e9;
  for (const j of r.joints) {
    sample(j.P, 1, j.g.position); sample(j.R, 1, e); j.g.quaternion.setFromEuler(new THREE.Euler(e.x * D, e.y * D, e.z * D)); const z = new THREE.Vector3(1, 1, 1);
    if (j.aim) { const [c, q] = j.aim; v.fromArray(q).multiplyScalar(r.k).applyQuaternion(c.g.quaternion).add(c.g.position).sub(j.g.position); z.y = Math.max(.01, v.length() / r.k); j.g.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), v.normalize()); }
    j.m.compose(j.g.position, j.g.quaternion, new THREE.Vector3(1, 1, 1)); if (j.parent) j.m.premultiply(j.parent.m); const M = j.aim ? new THREE.Matrix4().compose(j.g.position, j.g.quaternion, z).premultiply(j.parent.m) : j.m;
    let a = j, hid = false; while (a) { if (a.name === 'head' || a.name.startsWith('hatch')) hid = true; a = a.parent; }
    for (const k in j.geo) for (const g of j.geo[k]) { g.applyMatrix4(M); g.computeBoundingBox(); if (!j.air) { low = Math.min(low, g.boundingBox.min.y); } if (hid || skip?.(j.name, k, g)) continue; const to = pick(j.name); if (to) (out[to] ??= []).push([k === 'paint' || k === 'second' ? `${id}_${k}` : k, g]); }
  }
  for (const k in out) for (const [, g] of out[k]) g.translate(0, -low, 0); return out;
}
function rushhour(m) {
  m.sfx = [[.02, .13, .3], [.1, .46, 1.1], [.16, .32, .35], [.24, .5, .5], [.3, .44, .5], [.36, .47, 1], [.46, .7, 1], [.5, .66, .7], [.5, .72, 1.1], [.6, .78, .7], [.78, 1, .5]].map(([a, b, w]) => ({ a, b, w })); // what moves when, for the sounds
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z), Q = (x, y = 0, z = 0) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x * D, y * D, z * D)), T = (p, q) => new THREE.Matrix4().compose(p, q, V3(1, 1, 1)), E = (t, a, b) => ease((t - a) / (b - a)), mix = (a, b, x) => a + (b - a) * x, lerp = (a, b, x) => a.clone().lerp(b, x), path = (L, x) => { const n = L.length - 1, i = Math.min(n - 1, Math.floor(x * n)); return lerp(L[i], L[i + 1], x * n - i); };
  // a cut part becomes a joint that turns about pivot c (vehicle frame)
  const part = (name, parent, list, c) => { const j = m.joint(name, parent, [[0, 0, 0]]); for (const [k, g] of list ?? []) j.add(k, g.translate(-c[0], -c[1], -c[2])); j.c = V3(...c); return j; };
  const put = (j, f) => { j.pose = (t, p, q) => { const [a, b] = f(t); p.copy(a); q.copy(b); }; return j; }, I = Q(0);
  const S1 = n => n.endsWith('-1') || n.endsWith('R') ? 'R' : 'L';

  // ---- where the five are parked, and how each one rolls there
  const roll = t => E(t, .78, 1), HOP = t => T(V3(mix(0, 2.1, roll(t)), 0, mix(-3.1, -5.0, roll(t))), Q(0, -14 * Math.sin(Math.PI * roll(t)), 0));
  // ---- Hopper: each half of the truck is a leg. The cabs are the feet, the bin halves the legs, the press in the middle the hips
  const h = cutUp('hopper', n => /^(cab|foot|w1)/.test(n) ? 'foot' + S1(n) : /^(bin|arm|fore|hand|thigh|shin|w2|w3)/.test(n) ? 'leg' + S1(n) : 'hip', (n, k, g) => n === 'torso' && k === 'frame' && g.boundingBox.max.x > 2.1 || n === 'torso' && k === 'frame' && g.boundingBox.min.x < -2.1), sit = t => 90 * (1 - E(t, .1, .46)), wide = t => 1 - E(t, .14, .46);
  const hopper = put(m.joint('truck', null, [[0, 0, 0]]), t => { const M = HOP(t), p = V3(), q = new THREE.Quaternion(); M.decompose(p, q, V3()); return [p, q]; });
  const hipAt = t => { const a = sit(t), u = 1 - E(t, .12, .44); return [V3(0, mix(2, 3.9, u), mix(1.5, 2.35, u)), Q(a), u]; };
  const hip = put(part('pelvis', hopper, h.hip, [0, 2, 1.5]), t => { const [p, q, u] = hipAt(t); return [p.add(V3(0, 0, -1.7 * u).applyQuaternion(q)), q]; });
  hip.add('frame', at(cylX(.62, 4.2), 0, 0, -2.75));
  for (const s of [1, -1]) {
    const S = S2(s); put(part('foot' + S, hopper, h['foot' + S], [s * .75, 0, 3.1]), t => [V3(s * (.75 + 1.15 * wide(t)), 0, 3.1), Q(0, s * 7 * wide(t))]);
    put(part('thigh' + S, hopper, h['leg' + S], [0, 2, 1.5]), t => { const [p, q] = hipAt(t); return [p.add(V3(s * .95 * wide(t), 0, 0)), q.multiply(Q(0, s * -4 * wide(t)))]; }).add('frame', at(cylZ(.55, .62, 1.7), s * .75, .5, .7)).add('steel', at(cylZ(.72, .72, .3), s * .75, .5, .5));
  }
  // ---- Grader: the cab is the chest, the two axle halves swing out as shoulders, the tipper bed stands up as the back, the plough guards the waist
  const g = cutUp('grader', n => /^(plough|foreL|armL|handL)/.test(n) ? 'plough' : /^(bed|side|head board|salt)/.test(n) ? 'bed' : /^(thigh|shin|foot|w1|w2|w3|spinner)/.test(n) ? 'axle' + S1(n === 'spinner' ? 'R' : n) : 'cab');
  const GP = V3(-3.2, 0, -5.0), seat = t => { const [p, q] = hipAt(t), a = p.add(V3(0, 0, -5.6).applyQuaternion(q)).add(V3(0, 0, -3.1)), u = E(t, .1, .46); return V3(0, Math.max(mix(8.35, 3.0, u), a.y - 1.2), mix(.35, a.z + 2.2, u)); };
  const chestAt = t => { const x = Math.min(1, Math.max(0, (t - .5) / .22)), e = ease(x), a = seat(t), b = V3(-5.0, 0, -7.4), p = lerp(a, b, e); p.y = mix(a.y, 0, x * x) + 2.2 * Math.sin(Math.PI * x) * (1 - x * .4); if (x >= 1) p.copy(lerp(b, GP, roll(t))); return [p, Q(4 * E(t, .08, .2) * (1 - E(t, .3, .46)), 16 * Math.sin(Math.PI * roll(t)), 0)]; };
  // arms and head ride on the chest until they let go. After that they keep their own place, whatever the chest does
  const onChest = (t, wp, wq, p, q) => T(wp, wq).premultiply((t > .5 ? chest.m.clone() : T(...chestAt(t))).invert()).decompose(p, q, V3());
  const chest = put(part('torso', null, g.cab, [0, 0, 0]), chestAt), up = t => 1 - E(t, .5, .66);
  for (const s of [1, -1]) put(part('axle' + S2(s), chest, g['axle' + S2(s)], [s * .3, 0, -.3]), t => { const u = up(t); return [V3(s * mix(.3, .1, u), mix(0, 2.15, E(u, 0, .7)), mix(-.3, -2.3, E(u, 0, .7))), Q(0, s * -90 * E(u, .25, 1), 0)]; });
  put(part('bed', chest, g.bed, [0, 1.7, -1.6]), t => { const u = 1 - E(t, .6, .78); return [V3(0, mix(1.7, 1.0, u), mix(-1.6, -3.1, E(u, 0, .5))), Q(90 * E(u, .2, 1))]; });
  put(part('plough', chest, g.plough, [0, 1.2, 2.2]), t => { const u = 1 - E(t, .52, .7); return [V3(0, mix(1.2, -.35, u), mix(2.2, 1.35, u)), Q(-6 * u)]; });
  // collar and neck of the giant: sunk into the cab when it is a truck
  const collar = put(m.joint('collar', chest, [[0, 0, 0]]), t => [V3(0, mix(3.62, 2.3, E(t, .3, .44)), .1), I]); collar.add('paint', at(front(sym([[.72, 0], [.98, .34], [.9, .62], [.62, .3]]), 1.3, .06), 0, 0, 0), at(box(1.5, .5, .3), 0, .2, -.62)).add('second', at(front(sym([[.6, -.05], [.74, .22], [.5, .16]]), .2, .03), 0, 0, .66)).add('frame', at(cyl(.4, .5, .5, 12), 0, .1, 0));
  // ---- arms: Suture and Tackle hang nose down from the shoulders, touch the ground when the giant sits, and tip onto their wheels
  const hang = s => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(0, 0, -s), V3(s, 0, 0), V3(0, -1, 0)));
  const arms = [[-1, 'suture', n => /^(cab|fore|hand|w1)/.test(n) ? 'fore' : 'arm', [0, 1.3, -1.7], [0, 1.2, 2.0], [-6.9, .2], -2.33, 3.82, 2.5], [1, 'tackle', n => /^(cab|bonnet|w1)/.test(n) ? 'fore' : n === 'handR' ? 'hook' : /^(armR|foreR|boom)/.test(n) ? 'boom' : 'arm', [0, 1.2, -2.3], [0, 1.2, 2.0], [7.2, -.2], -3.04, 4.55, 2.7]];
  for (const [s, id, pick, c, el, park, z0, z1, hy] of arms) {
    const S = S2(s), a = cutUp(id, pick), q0 = hang(s), C = V3(...c);
    const world = t => { // the vehicle's own frame in the giant's space
      const x = E(t, .46, .7), q = q0.clone().slerp(I, x), ch = seat(Math.min(t, .46)), sh = V3(s * 2.8, ch.y + 4.15, ch.z - 1.2), p0 = sh.clone().sub(C.clone().multiply(V3(0, 1, 1)).applyQuaternion(q)).add(V3(s * C.y, 0, 0)); let lo = 1e9; for (const X of [-1.05, 1.05]) for (const Y of [0, hy]) for (const Z of [z0, z1]) lo = Math.min(lo, V3(X, Y, Z).applyQuaternion(q).y);
      const r = roll(t), e = V3(mix(s * 5.0, park[0], r), 0, mix(p0.z + 2.4, park[1], r)), p = lerp(p0, e, x); p.y = Math.max(mix(p0.y, -lo, E(t, .34, .47)), -lo); return [p, q]; };
    const arm = part('arm' + S, chest, a.arm, c); arm.pose = (t, p, q) => { const [wp, wq] = world(t); onChest(t, wp.clone().add(C.clone().applyQuaternion(wq)), wq, p, q); }; arm.i = [1.1, 0, 0, s]; arm.s = [-9, 0, 0];
    const bend = t => 1 - E(t, .3, .44), tip = t => 1 - E(t, .46, .7), F = V3(...el).sub(C), fore = put(part('fore' + S, arm, a.fore, el), t => [F, Q(0, 0, 0).multiply(new THREE.Quaternion().setFromAxisAngle(V3(1, 0, 0), 0)).multiply(Q(0, s * -20 * bend(t), 0))]);
    fore.add('frame', at(cyl(.5, .5, 1.6, 12), 0, 0, -.1));
    const hand = put(m.joint('hand' + S, fore, [[0, 0, 0]]), t => [V3(0, 0, mix(.75, z1 - el[2] + .35, bend(t))), Q(-90, 0, 0)]); hand.add('frame', at(cyl(.3, .34, 1.3, 10), 0, .5, 0), box(1.0, .95, .9)).add('paint', at(box(.24, .7, 1.0), s * .5, .08, 0)).add('dark', at(box(1.04, .1, .7), 0, -.2, .06), at(box(1.04, .06, .7), 0, .06, .06));
    if (a.boom) { const B = [0, 1.9, .7], b = put(part('boom', arm, a.boom, B), t => [V3(...B).sub(C), Q(12 * tip(t))]), H = [0, 4.7, -2.12]; put(part('hook', b, a.hook, H), t => [V3(...H).sub(V3(...B)), Q(-102 * tip(t))]); }
  }
  // ---- Ricket is the head. Its windscreen lifts like a visor and shows the giant's face
  const k = cutUp('ricket', n => n === 'screen' ? 'screen' : 'all'), RP = V3(0, 0, 6.2);
  const headAt = t => { const x = Math.min(1, Math.max(0, (t - .24) / .26)), a = (() => { const [p] = chestAt(Math.min(t, .5)); return p.add(V3(0, 3.92, .1)); })(), b = V3(0, 0, 4.6), p = lerp(a, b, ease(x) * .4 + x * .6); p.y = mix(a.y, 0, x * x) + 1.6 * Math.sin(Math.PI * x) * (1 - x * .5); if (x >= 1) p.copy(lerp(b, RP, roll(t))); return [p, Q(-10 * Math.sin(Math.PI * x), 0, 0)]; };
  const head = part('head', chest, k.all, [0, 0, 0]); head.pose = (t, p, q) => onChest(t, ...headAt(t), p, q); chest.i = [.7, 0, 0]; chest.s = [12, 0, -2];
  const vz = part('visor', head, k.screen, [0, 1.38, .42]); put(vz, t => [vz.c, Q(-96 * (1 - E(t, .06, .16)))]);
  const face = put(m.joint('face', head, [[0, 0, 0]]), t => [V3(0, 1.14, mix(.36, .1, E(t, .02, .12))), I]); face.add('dark', at(box(.74, .4, .16, { c: .03 }), 0, 0, 0)).add('steel', at(front(sym([[.07, .16], [.05, -.24]]), .1, .02), 0, 0, .1)); for (const s of [1, -1]) face.add('eye', at(front([[s * .08, -.04], [s * .33, .06], [s * .33, .15], [s * .08, .06]], .06, .01), 0, 0, .1));
  // helmet: cheek guards, jaw and a light bar come up out of the cab roof round the three-wheeler
  const helm = put(m.joint('helm', chest, [[0, 0, 0]]), t => [V3(0, mix(3.92, .85, E(t, .16, .32)), mix(.1, -.25, E(t, .2, .3))), I]);
  for (const s of [1, -1]) helm.add('paint', at(side([[-.5, -.1], [.62, -.1], [.98, .3], [.86, .82], [.5, .95], [.42, 1.7], [-.1, 1.95], [-.55, 1.5]], .2, .04), s * .72, 0, 0)).add('second', at(side([[-.3, .35], [.3, .35], [.24, 1.2], [-.2, 1.35]], .1, .02), s * .85, 0, 0), at(side([[-.35, 1.3], [.2, 1.5], [-.5, 2.5], [-.62, 2.3]], .1, .02), s * .8, 0, 0));
  helm.add('second', at(front(sym([[.62, .05], [.66, .5], [.34, .72], [.14, .6]]), .24, .05), 0, 0, .98)).add('dark', at(box(.5, .06, .06), 0, .36, 1.12), at(box(.42, .06, .06), 0, .22, 1.12)).add('paint', at(box(1.3, .4, .22), 0, 0, .82));
}

const BUILD = { flint, temper, bellows, crucible, cinder, anvil, ingot, derrick, clinker, rasp, tongs, vise, coil, quench, rivet, updraft, piston, mattock, auger, keel, maul, shear, spindle, ballast, awl, brazier, girder, billet, chisel, trammel, caisson, burnish, hydrant, contrail, grout, thresher, gantry, smelter, grapnel, pendulum, ensign, rampart, kiln, clamp, joey, gimlet, bodkin, soffit, flux, shackle, mangle, scythe, bugle, fathom, manifold, ferrule, beacon, suture, hopper, tackle, grader, ricket, rushhour };
function buildMech(id) { const m = new Rig(id); if (!['flint', 'temper', 'bellows', 'crucible'].includes(id)) m.k = SPECS[id].height / (SPECS[id].u ?? 9); BUILD[id](m); return m.done(); }

// ================= sound: real recordings, bent to each machine's size =================
//   The clips live in their own file (sfx.js, or mech-sounds.global.js which sets window.MechSfx), all CC0.
//   const snd = new MechSound(audioContext, out, clips);   make it inside a click, browsers block sound before that. snd.ready resolves once the clips are decoded
//   snd.transform(m, { back, from, dur, gain })  motors and impacts follow this mech's own joints, then its signature. Returns { end, stop }
//   snd.hit(m), snd.crash(m), snd.overheat(m)    a shot landing, an arm coming off, shutting down
// No oscillators and no notes: every sound below is a recording, played slower for a big machine and faster for a small one.
// a name without its number, like 'pm', plays any one of pm0, pm1 ...
// k: what its parts lock with, v: what drives them, wet: echo, bed: what runs underneath the whole move [clip, speed, loudness]
const LOCK = { plate: ['pm', 'clang', 'ham'], heavy: ['ph', 'clang', 'slam'], light: ['pl', 'ham', 'lever'], shell: ['tin', 'latch', 'ham'], stone: ['rock', 'slam', 'ph'], gun: ['load', 'lever', 'pm'], scrap: ['crash', 'pm', 'clang'], soft: ['punch', 'ph', 'slam'] };
const DRIVE = { servo: ['drill', 1.15, .5], hyd: ['motor', .72, .55], air: ['hiss', .7, .5], gear: ['gate', .8, .7], ratchet: ['ratchetB', .75, .5], chain: ['chain', .6, .5], electric: ['buzz', .8, .3], saw: ['saw', .8, .55], gun: ['turret', .7, .45] };
const VOICE = {
  flint: { k: 'light', v: 'servo', wet: .1, bed: ['engine', 1.7, .45] }, temper: { k: 'gun', v: 'hyd', wet: .14, bed: ['engine', 1, .35] }, bellows: { k: 'plate', v: 'air', wet: .22, bed: ['jet', .8, .4] }, crucible: { k: 'heavy', v: 'gear', wet: .42, bed: ['fire', .5, .5] },
  cinder: { k: 'light', v: 'hyd', wet: .18 }, tongs: { k: 'shell', v: 'ratchet', wet: .1 }, vise: { k: 'shell', v: 'servo', wet: .14 }, coil: { k: 'light', v: 'air', wet: .18 }, quench: { k: 'plate', v: 'hyd', wet: .26, bed: ['water', .7, .3] }, anvil: { k: 'heavy', v: 'hyd', wet: .24 },
  clinker: { k: 'heavy', v: 'hyd', wet: .24 }, rasp: { k: 'light', v: 'air', wet: .24, bed: ['wave', .9, .25] }, ingot: { k: 'heavy', v: 'ratchet', wet: .18 }, derrick: { k: 'heavy', v: 'chain', wet: .38, bed: ['engine', .5, .45] },
  rivet: { k: 'light', v: 'ratchet', wet: .07 }, updraft: { k: 'light', v: 'electric', wet: .14 }, piston: { k: 'scrap', v: 'air', wet: .2 }, mattock: { k: 'heavy', v: 'hyd', wet: .1, bed: ['engine', .85, .5] }, auger: { k: 'plate', v: 'saw', wet: .26 }, keel: { k: 'heavy', v: 'gear', wet: .45, bed: ['wave', .5, .4] },
  maul: { k: 'soft', v: 'hyd', wet: .16 }, shear: { k: 'light', v: 'saw', wet: .1 }, spindle: { k: 'shell', v: 'servo', wet: .14 }, ballast: { k: 'stone', v: 'gear', wet: .24 }, awl: { k: 'light', v: 'electric', wet: .07, bed: ['bee0', 1.2, .5] }, brazier: { k: 'light', v: 'air', wet: .22, bed: ['fire', .9, .35] },
  girder: { k: 'plate', v: 'chain', wet: .22 }, billet: { k: 'scrap', v: 'ratchet', wet: .16 }, chisel: { k: 'shell', v: 'ratchet', wet: .09 }, trammel: { k: 'plate', v: 'ratchet', wet: .2 }, caisson: { k: 'heavy', v: 'hyd', wet: .42, bed: ['water', .5, .5] },
  burnish: { k: 'light', v: 'servo', wet: .07 }, hydrant: { k: 'plate', v: 'ratchet', wet: .14, bed: ['engine', 1.1, .35] }, contrail: { k: 'light', v: 'electric', wet: .2, bed: ['jet', 1.25, .4] }, grout: { k: 'scrap', v: 'gear', wet: .12, bed: ['engine', .95, .4] }, thresher: { k: 'light', v: 'saw', wet: .14, bed: ['engine', 1.2, .35] }, gantry: { k: 'plate', v: 'air', wet: .4 },
  smelter: { k: 'heavy', v: 'hyd', wet: .34, bed: ['fire', .6, .4] }, grapnel: { k: 'soft', v: 'saw', wet: .4, bed: ['wave', .55, .5] }, pendulum: { k: 'heavy', v: 'ratchet', wet: .4 }, ensign: { k: 'light', v: 'servo', wet: .1, bed: ['jet', 1.6, .3] },
  rampart: { k: 'heavy', v: 'hyd', wet: .2 }, kiln: { k: 'heavy', v: 'gear', wet: .22, bed: ['fire', .7, .35] }, clamp: { k: 'shell', v: 'hyd', wet: .14, bed: ['wave', .9, .25] }, gimlet: { k: 'soft', v: 'servo', wet: .12 }, bodkin: { k: 'light', v: 'ratchet', wet: .12 }, soffit: { k: 'light', v: 'air', wet: .34 }, flux: { k: 'soft', v: 'electric', wet: .1 }, shackle: { k: 'shell', v: 'chain', wet: .18 },
  mangle: { k: 'light', v: 'servo', wet: .16 }, scythe: { k: 'light', v: 'gear', wet: .22 }, bugle: { k: 'plate', v: 'air', wet: .34 }, suture: { k: 'plate', v: 'electric', wet: .1, bed: ['engine', 1.3, .3] }, hopper: { k: 'scrap', v: 'hyd', wet: .12, bed: ['engine', .8, .4] }, tackle: { k: 'plate', v: 'chain', wet: .12, bed: ['engine', 1.05, .35] }, grader: { k: 'scrap', v: 'hyd', wet: .14, bed: ['engine', .9, .4] }, ricket: { k: 'light', v: 'ratchet', wet: .06, bed: ['ratchetB', 1.6, .3] }, fathom: { k: 'heavy', v: 'hyd', wet: .5, bed: ['water', .4, .5] },
  manifold: { k: 'soft', v: 'hyd', wet: .34, bed: ['water', .6, .25] }, ferrule: { k: 'stone', v: 'gear', wet: .36 }, beacon: { k: 'stone', v: 'gear', wet: .42, bed: ['wave', .6, .5] }, joey: { k: 'soft', v: 'servo', wet: .1 }, rushhour: { k: 'heavy', v: 'hyd', wet: .22, bed: ['engine', .9, .45] },
};
const VOL = { hydrant: 1.00, contrail: 1.02, grout: 1.01, thresher: 1.41, gantry: 0.85, smelter: 0.74, grapnel: 0.99, pendulum: 1.20, ensign: 1.18, rampart: 0.82, kiln: 0.91, clamp: 1.26, joey: 1.90, gimlet: 1.10, bodkin: 1.50, soffit: 1.42, piston: 1.07, mattock: 0.95, auger: 0.99, keel: 0.80, maul: 0.95, shear: 1.43, spindle: 1.37, ballast: 0.92, awl: 1.26, brazier: 1.05, girder: 1.08, billet: 0.87, chisel: 1.64, trammel: 0.84, caisson: 1.00, burnish: 1.01, flint: 1.30, temper: 1.39, bellows: 1.06, crucible: 0.94, cinder: 1.14, anvil: 0.91, ingot: 0.97, derrick: 1.09, clinker: 0.81, rasp: 1.26, tongs: 1.26, vise: 1.79, coil: 1.22, quench: 0.93, rivet: 1.03, updraft: 1.13, flux: 1.17, shackle: 1.12, mangle: 0.99, scythe: 0.90, bugle: 1.17, fathom: 0.98, manifold: 0.93, ferrule: 1.04, beacon: 0.79, suture: 0.92, hopper: 0.70, tackle: 1.14, grader: 0.73, ricket: 1.12, rushhour: 0.73 };
// the signature of each mech. p(clip, seconds after t, speed, loudness, extras), d: how long the move takes
const CALL = {
  flint: p => { p('knife', -.1, .8, .8); p('slice', .12, .75, .6); p('skid1', .3, 1.05, .6); },
  temper: p => { p('chain', -.1, .5, .6); p('turretB', 0, .55, .45, { d: 1 }); p('load1', .55, .6, .9); p('slam', .95, .7, 1); p('ph', .95, .7, .7); },
  bellows: p => { p('breath', -.2, .55, .9); p('spray1', .3, .6, .35); p('jetB', .5, [.6, 1.1], .8, { d: 2.4, a: .8, f: 1.2 }); },
  crucible: p => { p('fire0', -.3, .5, .9); p('whistle0', .3, .5, .4, { a: .3 }); p('sizzle', .9, .6, .8, { a: .3, f: 1 }); p('crunch', 1, .5, .7); },
  cinder: p => { p('growl0', -.1, .7, .7); p('howl', .5, .72, .5, { a: .15, f: .8, d: 2.8 }); p('roar1', .45, .8, .75); },
  tongs: p => { for (const [i, x] of [0, .13, .22, .42, .5].entries()) p(i & 1 ? 'sci1' : 'sci0', x, .55 + (i % 3) * .06, .8); p('whip', .8, .7, .9); p('spray0', .85, .6, .7); },
  vise: p => { p('bee1', -.1, [.4, .7], .8, { d: 1.2, a: .15, f: .3 }); p('slam', 1, .7, 1); p('tin', 1, .55, .6); p('ph', 1.32, .7, .8); },
  coil: p => { p('hiss', -.1, .45, .9); p('hiss', .7, .3, 1, { a: .3 }); p('chain', .1, .8, .35); p('chain', .5, .7, .35); p('whip', 1.7, .9, .5); },
  quench: p => { p('splash0', -.35, .7, 1); p('bub0', .5, .6, .6, { d: 1.6, f: .5 }); p('clang', 1.35, .85, .9); p('slam', 1.36, .8, .8); },
  anvil: p => { p('trumpet', 0, .55, .7, { f: .5 }); p('roar0', 0, .6, .6); for (const x of [.55, 1.15]) { p('slam', x, .55, .9); p('ph', x, .55, .7); } },
  clinker: p => { p('roar2', -.1, .72, 1, { a: .06 }); p('roar0', 0, .6, .9); p('growl0', .1, .5, .7); p('sub', 1.2, .6, .8); },
  rasp: p => { for (const [i, x] of [-.2, .12, .41, .68].entries()) p('flap', x, .55 + i * .04, 1); p('gull1', .8, .55, .55); p('crow', .85, .5, .6); },
  ingot: p => { p('cow', -.1, .5, .8); p('growl2', 0, .5, .7); for (const x of [.75, .9, 1.17, 1.31, 1.56, 1.68]) p('punch', x, .8, .9); p('ph', 1.7, .7, .9); },
  derrick: p => { p('ratchet', -.4, .5, .6); p('chain', .1, .4, .6); p('cow', .4, .24, .9, { a: .4, f: 1 }); p('growl0', .5, .3, .7); p('crunch', 1.6, .5, .9); },
  rivet: p => { p('starter', -.4, 1.15, .9, { d: 1.1, f: .3 }); p('engine', .5, [1.2, 2.6, 1.3], .8, { d: .7 }); p('engine', 1.1, [1.3, 3.1, 1.2], .9, { d: 1.1, f: .5 }); },
  updraft: p => { p('heli', -.4, [.45, 1.15], 1, { d: 3.2, a: .5, f: .9 }); p('jet', -.3, [.7, 1.7], .5, { d: 2.4, a: .6, f: 1 }); },
  piston: p => { for (const [i, x] of [-.35, .15, .55, .87, 1.13].entries()) { p('spray', x, .6 + i * .03, .8, { d: .28, a: .01, f: .14 }); p('ph', x, .8, .5); } p('whistle0', 1.3, .8, .5, { f: .4 }); p('hiss', 1.4, .5, .7); },
  mattock: p => { p('gateB', -.3, .7, .7, { d: 1.2, f: .3 }); p('dig', .4, .4, .9); p('scrape', .5, .6, .6); p('crash', 1.2, .6, .9); },
  auger: p => { p('drill', -.4, .5, .8); p('drill', .2, .42, .9); p('saw1', 0, .6, .7); for (const x of [.3, .52, .71, 1, 1.22]) p('rock', x, .9, .8); p('dig', 1.3, .4, .8); },
  keel: p => { p('horn', -.1, .16, .9, { a: .12, f: .7 }); p('horn', -.05, .12, .8, { a: .12, f: .7 }); p('wave1', .4, .6, .7); p('jetB', 1.2, [.8, 1.4, .8], .5, { d: 2.2, a: .8, f: 1 }); },
  maul: p => { for (const x of [0, .14, .27, .41, .54, .68]) { p('punch', x, .7, 1); p('tin', x, .4, .3); } p('monkey', .75, .5, .7, { d: 1.6, f: .5 }); p('roar3', .8, .6, .8); },
  shear: p => { p('sci2', -.1, .8, .7); p('slice0', .05, .9, .8); p('sci1', .32, .7, .8); p('slice1', .4, .8, .9); p('knife0', .75, .7, .7); p('lever', .95, .9, .8); },
  spindle: p => { p('type0', -.2, 1.3, .9); p('type1', .1, 1.5, .9); p('type0', .35, 1.6, .8); p('type1', .7, 1.2, .8); p('creak', .4, .6, .4); p('hiss', .95, .8, .5); },
  ballast: p => { p('scrape', -.5, .4, .9); p('rock', 0, .5, .7); p('creak', 0, .4, .7, { d: 1.2, f: .4 }); p('slam', 1.1, .45, 1); p('rock', 1.1, .6, 1); p('dig', 1.2, .4, .5); },
  awl: p => { p('bee0', -.5, [.8, 1.5], 1, { d: 1.3, a: .2, f: .15 }); p('bee1', -.5, [1.2, 2.2], .6, { d: 1.3, a: .2, f: .15 }); p('whip', .8, 1.3, .8); p('lever', .86, 1.3, .7); },
  brazier: p => { p('match', -.2, .5, .9); p('fire1', .05, .9, .9, { d: 2, f: .7 }); p('whoosh', .1, .5, .6); p('gull0', .7, .62, .7); },
  girder: p => { let x = -.4; for (let i = 0; i < 11; i++) { p(i & 1 ? 'pl' : 'pm', x, .85 - i * .025, .5 + i * .05); x += .17 - i * .009; } p('slam', x + .12, .6, 1); p('roar3', x + .1, .45, .7); },
  billet: p => { p('whoosh', -.05, .8, .6); p('clang', .5, .6, 1); p('slam', .5, .6, 1); p('crash', .52, .7, .8); p('dig', .75, .5, .5); p('growl1', 1, .6, .5); },
  chisel: p => { for (const x of [-.1, .02, .11, .3, .37]) p('twig', x, 1.1, .7, { d: .12 }); p('crow', .5, .85, .7); p('pig', .62, 1.2, .45, { d: .6, f: .2 }); },
  trammel: p => { p('cards', -.5, .6, 1); p('fan', .3, .5, 1); p('roar4', .7, .55, .9); p('growl0', .75, .6, .7); p('splash1', 1.1, .7, .6); },
  caisson: p => { p('splash0', -.4, .45, 1); p('cow', .5, [.22, .34, .2], .7, { a: .3, f: .8 }); p('bub0', .6, .4, .7, { d: 2.4, f: .8 }); p('roar1', .6, .45, .8, { a: .3 }); },
  burnish: p => { p('starter', -.6, 1.4, .7, { d: .7, f: .15 }); p('engine', 0, [1.6, 3.4], .8, { d: .55, f: .05 }); p('engine', .52, [2.2, 4], .8, { d: .5, f: .05 }); p('engine', 1, [2.6, 4.4, 2], .8, { d: 1, f: .5 }); p('skid0', 1.1, 1.1, .6); },
  hydrant: p => { p('siren', -.4, .95, .5, { d: 2.4, f: .7 }); p('spray1', .5, .7, .7); p('water', .6, .9, .8, { d: 1.8, a: .2, f: .7 }); },
  contrail: p => { p('jet', -.5, [.9, 2.2], .8, { d: 1.7, a: .4, f: .2 }); p('spray1', -.2, [.5, 1], .5); p('crunch', 1.1, .9, .9); p('thunder', 1.1, .9, 1, { d: 2.2, f: 1 }); },
  grout: p => { p('scrape', -.3, .6, .6); for (const x of [-.2, .1, .33, .61, .8]) p('dig', x, .45 + x * .1, .7); p('sq', .95, .5, 1); p('sq', 1.05, .4, .8); p('pig', 1.3, .4, .3, { d: .7, f: .3 }); },
  thresher: p => { let x = -.5, g = .24; for (let i = 0; i < 12; i++) { p('slice', x, .9 + i * .03, .55, { d: .22, f: .08 }); p('ham', x, .9, .3); x += g; g *= .87; } p('saw0', .5, 1.2, .8, { f: .5 }); },
  gantry: p => { p('spray', -.4, .4, .6); p('clang', 0, .5, .6); p('match', .4, .4, .7); p('crunch', .7, .45, 1); p('thunder', .7, .6, 1, { d: 3, f: 1.4 }); p('jetB', .7, [.5, .8], 1, { d: 3, a: .1, f: 1.5 }); p('sizzle', .7, .45, .8, { d: 2.6, f: 1.4 }); },
  smelter: p => { p('flap', -.4, .3, 1); p('flap', .15, .28, 1); p('roar1', .5, .5, 1, { f: .8 }); p('roar2', .55, .42, .8, { f: .8 }); p('fire1', .9, .7, .9, { d: 2.2, a: .3, f: .8 }); },
  grapnel: p => { p('creak', -.4, .28, .8); p('creak', .3, .22, .8); for (const x of [.1, .34, .47, .8, 1.05]) p('sq', x, .4, .8); p('wave0', .8, .45, .9); p('growl0', .9, .3, .9); },
  pendulum: p => { for (let i = 0; i < 4; i++) p(i & 1 ? 'tick1' : 'tick0', -.5 + i * .33, .5, 1); p('ratchet', -.3, .5, .4); p('clang', 1, .3, 1); p('bell', 1, .2, .8, { f: 1.2 }); p('sub', 1, .5, .7); },
  ensign: p => { p('jet', -.2, [1.4, 2.4, 1.2], .9, { d: 1.6, a: .3, f: .6 }); p('spray1', 0, 1.1, .4); },
  rampart: p => { p('horse', -.2, .5, .9); p('hiss', -.1, .6, .5, { d: .5 }); let x = .35, g = .2; for (let i = 0; i < 10; i++) { p(i % 3 ? 'punch' : 'slam', x, .55 + (i % 2) * .08, .6 + i * .04); x += g; g *= .93; } p('ph', x, .6, 1); },
  kiln: p => { p('growl0', -.2, .5, .9); p('roar0', .3, .62, .9); p('gateB', .5, .55, .7, { d: .8, f: .2 }); p('clang', 1.25, .5, .9); p('fire1', 1.2, .7, .8, { d: 1.8, a: .05, f: .9 }); },
  clamp: p => { for (const [i, x] of [-.1, .14, .27, .52, .6].entries()) p('twig', x, .5 + i * .05, .9, { d: .4 }); p('rock', .75, .8, .8); p('crash', .78, 1.1, .5, { d: .7, f: .4 }); p('sci1', 1, .45, .9); p('ph', 1.12, .8, .8); },
  gimlet: p => { for (const x of [-.1, .42, .94]) { p('spr', x, .5, .7); p('slam', x + .26, .8, .9); p('punch', x + .26, .6, .8); } },
  bodkin: p => { p('ratchet', -.3, .9, .9); p('ratchetB', .1, 1.2, .8, { d: .9 }); let x = .2; for (let i = 0; i < 9; i++) { p('knife', x, 1.25 + i * .05, .45, { d: .3 }); x += .075; } p('pig', .95, .8, .4, { d: .8, f: .3 }); },
  soffit: p => { for (const [i, x] of [-.25, 0, .2, .37, .52].entries()) p('flap', x, .85 + i * .06, 1); for (const x of [.62, .7, .77, .83, .88]) p('twig', x, 2.4, .4, { d: .06 }); p('crow', .95, 1.5, .4); },
  flux: p => { p('fan', -.2, .8, .5); p('sq', .15, .8, .7); p('whoosh1', .55, 1.4, .7, { d: .3 }); p('whip', .72, 1.05, 1); p('slap', .8, .9, .7); p('sq', .95, 1.3, .6); p('sizzle', 0, 1.4, .5, { d: 1.2, a: .3, f: .6 }); p('bub1', .3, 1.1, .6); },
  shackle: p => { p('chain', -.3, .45, .9); p('hiss', 0, .38, 1, { f: .4 }); p('chain', .5, .38, .9); p('scrape', .6, .4, .4, { d: 1, f: .4 }); p('growl3', .8, .5, .7); },
  mangle: p => { p('growl2', -.2, .7, .7); p('knife0', .05, .7, .8); p('knife1', .2, .72, .8); p('roar4', .4, .75, 1); p('roar1', .42, .9, .8, { d: 1.8, f: .7 }); },
  scythe: p => { for (const [i, x] of [-.2, .03, .2, .55, .68, .8].entries()) p(i % 2 ? 'slice1' : 'knife0', x, .5 + (i % 3) * .09, .9, { d: .45, f: .2 }); p('scrape0', .1, .7, .5, { d: 1.2, f: .4 }); p('slice0', .95, .5, 1); p('growl3', 1.0, .6, .6); },
  bugle: p => { p('breath', -.4, .7, .5, { d: .8, f: .2 }); p('horn', .25, .3, .9, { d: 1.8, a: .15, f: .8 }); p('cow', .3, .32, .8, { a: .25, f: .8 }); p('ph', .2, .7, .7); },
  suture: p => { p('skid0', -.3, 1, .9); p('skid1', .0, .95, .7); p('buzz', .45, [1, 1.7], .5, { d: .5, a: .1, f: .05 }); p('zap', 1, 1.1, 1); p('slam', 1, 1.1, .8); p('zap', 1.3, 1.4, .6, { d: .2 }); },
  hopper: p => { p('motor', -.3, [.7, .5], .8, { d: 1.6, f: .2 }); p('crash', .1, .7, .8); p('crunch', .45, .7, .5, { d: .8, f: .4 }); p('crash', .7, .55, 1); p('creak', .3, .35, .7); p('gateB', 1, .6, .6, { d: .8, f: .3 }); p('slam', 1.5, .7, 1); },
  tackle: p => { p('ratchetB', -.4, .7, .9, { d: 1.2 }); p('chain', -.1, .7, .8); p('chain', .4, .6, .8); p('motor', 0, [.6, 1], .6, { d: 1.1, f: .2 }); p('whip', 1.05, .5, .5); p('clang', 1.12, .9, 1); },
  grader: p => { p('ice', -.3, .7, 1); p('scrape', -.1, .55, .8, { d: 1.5, f: .4 }); p('ice', .35, .6, 1); p('dig', .6, .6, .7); p('ice', .9, .5, .9); p('clang', 1.2, .6, .7); },
  ricket: p => { p('starter', -.6, 1.7, .7, { d: .7, f: .1 }); for (let i = 0; i < 15; i++) { const x = .05 + i * .1 - i * i * .0016; p('engine', x, 1.5 + (i % 2) * .4, .9, { d: .07, a: .004, f: .03 }); if (i % 2) p('tin', x + .02, 1.5, .3, { d: .12 }); if (i % 3 === 0) p('casing', x + .04, 1.2, .25, { d: .15 }); } p('starter', 1.3, 1.2, .5, { d: .5, f: .3 }); p('horn', 1.45, 1.7, .35, { d: .12, f: .03 }); p('horn', 1.62, 1.7, .35, { d: .16, f: .04 }); },
  fathom: p => { p('creak', -.4, .2, 1); p('creak', .3, .17, 1); p('gate', 0, .3, .6, { d: 2, a: .3, f: .6 }); p('bub0', .5, .5, .8, { d: 2.4, f: .8 }); p('clang', 1.2, .28, .7); p('splash0', 1.3, .4, .8); },
  manifold: p => { p('roar1', -.2, .75, .8, { d: 1.1, f: .3 }); p('roar2', .4, .6, .9, { d: 1.3, f: .3 }); p('roar0', 1, .42, 1); p('growl0', 1.1, .35, .8); p('hiss', .2, .4, .5); },
  ferrule: p => { p('rock', -.4, .6, .8); p('scrape', -.3, .5, .9, { d: .9, a: .1, f: .1 }); p('knife0', .5, .4, 1); p('knife1', .52, .46, .9); p('slice1', .6, .4, .7); p('slam', 1.25, .5, 1); p('rock', 1.27, .5, .8); },
  beacon: p => { p('wave1', -.4, .6, .9); p('horn', .3, .13, 1, { d: 2.2, a: .25, f: 1 }); p('horn', .32, .1, .8, { d: 2.2, a: .25, f: 1 }); p('gull0', 1.2, .8, .3); p('lever', 1, .5, .9); p('wave0', 1.4, .6, .7); },
  joey: p => { p('spr', -.1, 1.2, .8); p('punch', .18, 1.3, .7); p('spr', .4, 1.35, .7); p('punch', .66, 1.4, .8); },
  rushhour: (p, d, back) => { for (const [i, x] of [-1.6, -1.2, -.8, -.4].entries()) p('engine', x, [.9 + i * .3, 1.6 + i * .35, .9], .5, { d: .8, f: .3 }); p('siren', -1.2, .95, .22, { d: 1.6, f: .6 }); p('horn', -.1, .5, .6, { d: .5, f: .1 }); p('horn', -.05, .4, .6, { d: .5, f: .1 }); p('skid1', .1, .8, .6); p('crash', .45, .55, .8); p('slam', .5, .45, 1); p('sub', .5, .5, 1); p('clang', .52, .4, 1); },
};

class MechSound {
  constructor(ctx, out = ctx.destination, clips = globalThis.MechSfx) {
    this.ctx = ctx; const c = this.comp = ctx.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 4; c.attack.value = .006; c.release.value = .2; this.master = ctx.createGain(); this.master.gain.value = .8; const top = ctx.createWaveShaper(); top.curve = new Float32Array(2049).map((_, i) => { const x = (i / 1024 - 1) * 2, y = Math.abs(x); return Math.sign(x) * (y < .6 ? y : .6 + .34 * Math.tanh((y - .6) / .34)); }); const pre = ctx.createGain(); pre.gain.value = .5; this.master.connect(c).connect(pre).connect(top).connect(out);
    // a big hall: noise that dies away, darker the longer it lasts
    const L = Math.floor(ctx.sampleRate * 2.4), ir = ctx.createBuffer(2, L, ctx.sampleRate); for (let k = 0; k < 2; k++) { const y = ir.getChannelData(k); let lp = 0; for (let i = 0; i < L; i++) { lp += ((Math.random() * 2 - 1) - lp) * (.6 - .5 * i / L); y[i] = lp * Math.exp(-4.6 * i / L) * (i < 400 ? i / 400 : 1); } }
    this.echo = ctx.createConvolver(); this.echo.buffer = ir; this.echo.connect(this.master);
    this.buf = {}; this.sets = {}; this.loaded = false; this.ready = this.load(clips);
  }
  async load(clips) {
    clips = await clips; clips = clips?.default ?? clips; if (!clips) return;
    await Promise.all(Object.entries(clips).map(async ([n, b]) => { try { const s = atob(b), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); const a = await new Promise((y, z) => { const q = this.ctx.decodeAudioData(u.buffer, y, z); q?.catch?.(z); }), x = a.getChannelData(0); let pk = 0; for (const v of x) pk = Math.max(pk, Math.abs(v)); let on = 0; while (on < x.length && Math.abs(x[on]) < pk * .03) on++; this.buf[n] = { a, on: Math.max(0, on / a.sampleRate - .002) }; (this.sets[n.replace(/[0-9A-Z]$/, '')] ??= []).push(n); } catch {} })); // one clip that will not decode is only one sound missing
    this.loaded = true;
  }
  bus(wet, gain) { const c = this.ctx, g = c.createGain(), w = c.createGain(); g.gain.value = gain; w.gain.value = wet; g.connect(this.master); g.connect(w).connect(this.echo); return { out: g, wet: w, last: {}, src: [] }; }
  // one recording. rate: a speed, or a path of speeds. d: seconds to play, a and f: fade in and out, loop: keep going until d
  play(s, name, t, rate = 1, gain = 1, { d, a = .002, f = .06, loop = false, lp } = {}) {
    const c = this.ctx, set = this.buf[name] ? null : this.sets[name]; if (set) { let i = Math.floor(Math.random() * set.length); if (set.length > 1 && set[i] === s.last[name]) i = (i + 1) % set.length; name = s.last[name] = set[i]; }
    const b = this.buf[name]; if (!b) return; const now = c.currentTime; if (t < now - .06) { if (!loop) return; d -= now - t; t = now; if (d < .1) return; } t = Math.max(t, now);
    const R = (Array.isArray(rate) ? rate : [rate]).map(r => r * (loop ? 1 : .95 + Math.random() * .1)), mean = R.reduce((x, y) => x + y) / R.length, has = b.a.duration - b.on; let len = has / mean; const long = d && d > len * .95; len = d ? (loop || long ? d : Math.min(d, len)) : len;
    const n = c.createBufferSource(), g = c.createGain(); n.buffer = b.a; if (long) { n.loop = true; n.loopStart = b.on + has * .12; n.loopEnd = b.on + has * .88; }
    n.playbackRate.setValueAtTime(R[0], t); R.slice(1).forEach((r, i) => n.playbackRate.linearRampToValueAtTime(r, t + len * (i + 1) / (R.length - 1)));
    a = Math.min(a, len * .4); f = Math.min(f, len * .5); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + a); g.gain.setValueAtTime(gain, t + len - f); g.gain.linearRampToValueAtTime(0, t + len);
    let o = n; if (lp) { const q = c.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = lp; o = n.connect(q); } o.connect(g).connect(s.out); n.start(t, loop ? b.on + Math.random() * has * .3 : b.on); n.stop(t + len + .02);
  }
  size(m) { return Math.pow(9 / m.spec.height, .2); }
  // two parts meeting: a catch clicks, the metal lands, and if it is heavy the ground feels it
  lock(s, t, z, w, kind) { const K = LOCK[kind], a = K[Math.random() < .6 ? 0 : 1 + Math.floor(Math.random() * 2)]; this.play(s, 'lever', t - .03, z * 1.1, .12 + w * .15); this.play(s, a, t, z * .92, .35 + w * .6); if (w > .4) this.play(s, K[0], t + .012, z * .7, w * .55); if (w > .5) { this.play(s, 'slam', t, z * .7, w * .6); this.play(s, 'sub', t, z * .8, w * .7); } }
  drive(s, t, d, z, w, kind) { const [n, r, g] = DRIVE[kind]; this.play(s, n, t, [z * r * .75, z * r, z * r * .8], g * (.35 + w * .7), { d, a: Math.min(.09, d * .3), f: Math.min(.16, d * .4), loop: true }); if (kind === 'hyd' && w > .3) this.play(s, 'hiss', t + d * .85, z * .9, .22 * w); }
  // what this mech really does, and when: every moving part gives a start, a lock and a weight
  moves(m) { if (m.sfx) return m.sfx; const H = m.spec.height, L = []; for (const j of m.joints) { if (j.aim) continue; const far = k => { const a = k[0][1]; return Math.max(...k.map(([, b]) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]))); }, go = far(j.P) / H + far(j.R) / 300; if (go < .02) continue; let R = 0; for (const p of j.pts) R = Math.max(R, p.length()); const T = [...j.P, ...j.R].map(k => k[0]), a = Math.min(j.P[0][0], j.R[0][0]), b = Math.max(j.P.at(-1)[0], j.R.at(-1)[0]); if (T.length) L.push({ a, b, w: Math.min(1, (R / H) * 1.6 + go * .25) }); } return m.sfx = L; }
  transform(m, o = {}) {
    const c = this.ctx, { back = false, from = back ? 1 : 0, dur = seconds(m.id), gain = 1, call = true, at = c.currentTime + .02 } = o, V = VOICE[m.id] ?? VOICE.temper, s = this.bus(V.wet, gain * (VOL[m.id] ?? 1)), when = t => at + (back ? from - t : t - from) * dur, stop = when(back ? 0 : 1); let off = false;
    const go = () => {
      if (off) return; const z = this.size(m), L = this.moves(m), ahead = t => back ? t < from - .01 : t > from + .01;
      // motors: the heaviest movements that do not simply repeat each other
      const seen = []; for (const e of [...L].sort((x, y) => y.w - x.w)) { if (seen.length >= 5) break; if (seen.some(q => Math.abs(q.a - e.a) + Math.abs(q.b - e.b) < .14)) continue; const [p, q] = back ? [Math.min(e.b, from), e.a] : [Math.max(e.a, from), e.b]; if (back ? q >= p : p >= q) continue; seen.push(e); this.drive(s, when(p), Math.max(.1, Math.abs(q - p) * dur), z * (.88 + Math.random() * .24), e.w, V.v); }
      // locks: parts that land together make one hit
      const hits = []; for (const e of L.map(e => ({ t: back ? e.a : e.b, w: e.w })).filter(e => ahead(e.t)).sort((x, y) => when(x.t) - when(y.t))) { const p = hits.at(-1), t = when(e.t); if (p && t - p.t < .07) p.w = Math.min(1.2, Math.hypot(p.w, e.w)); else hits.push({ t, w: e.w }); }
      [...hits].sort((x, y) => y.w - x.w).slice(0, 12).forEach(h => this.lock(s, h.t, z, h.w, V.k));
      if (V.bed && stop - at > .25) this.play(s, V.bed[0], at, V.bed[1], V.bed[2], { d: stop - at + .5, a: .2, f: .6, loop: true });
      if (call) { const t = Math.max(at + (back ? .1 : .3), stop - Math.min((back ? .35 : .5) * dur, .9)); CALL[m.id]?.((n, x, r, g = 1, k) => this.play(s, n, Math.max(at, t + x), r, g, k), dur); }
    };
    if (this.loaded) go(); else this.ready.then(go);
    return { end: stop + 3.6, stop: () => { off = true; const t = c.currentTime; s.out.gain.cancelScheduledValues(t); s.out.gain.setTargetAtTime(0, t, .03); setTimeout(() => { s.out.disconnect(); s.wet.disconnect(); }, 400); } };
  }
  shot(wet, gain, fn) { const s = this.bus(wet, gain), t = this.ctx.currentTime + .005, go = () => fn((n, x, r, g, k) => this.play(s, n, t + x, r, g, k)); if (this.loaded) go(); else this.ready.then(go); }
  hit(m, gain = 1) { const V = VOICE[m.id] ?? VOICE.temper, z = this.size(m); this.shot(V.wet, gain, p => { p(LOCK[V.k][0], 0, z * .9, .8); p('mh', 0, z * .6, .3); p('slam', 0, z, .6); p('casing', .12, 1, .15); }); }
  crash(m, gain = 1) { const V = VOICE[m.id] ?? VOICE.temper, z = this.size(m), fall = Math.sqrt(2 * m.spec.height * .55 / 9.81); this.shot(V.wet, gain, p => { p('crash', 0, z * .9, 1); p('scrape', .05, z, .4); p('crunch', fall, z * .8, .7, { d: 1, f: .4 }); p('clang', fall, z * .75, 1); p('ph', fall + .02, z * .8, .8); p('pm', fall * 1.3, z * .9, .45); p('pl', fall * 1.5, z, .3); }); }
  doors(m, gain = 1) { const V = VOICE[m.id] ?? VOICE.temper; this.shot(V.wet, gain, p => { p('lever', 0, .7, .8); p('gate', .02, .7, .8, { d: .9, a: .05, f: .2 }); p('motor', .02, .6, .5, { d: .85, a: .05, f: .15 }); p('clang', .85, .55, .8); p('hiss', .9, .5, .4); }); } // launch bay opens
  pass(gain = 1) { this.shot(.3, gain, p => { p('jet', 0, [1.5, 2.1, 1.1], .9, { d: 2, a: .5, f: 1.1 }); p('whoosh', .3, .7, .4); }); } // a small jet goes by
  overheat(m, gain = 1) { const z = this.size(m), d = Math.min(2.4, .8 + m.spec.height * .02); this.shot(.2, gain, p => { p('motor', 0, [z, z * .15], .9, { d, f: .3 }); p('hiss', 0, z * .7, .8); p('spray1', .1, z * .6, .7, { f: .6 }); p('sizzle', .2, z * .7, .6, { d: d + .6, a: .3, f: .8 }); p('clang', d * .9, z * .6, .7); p('sub', d * .9, z * .6, .8); }); }
}
root.Mechs = { SPECS, buildMech, heatColor, seconds, Debris, MechSound };
})(window);

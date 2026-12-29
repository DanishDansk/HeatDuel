/* Where the awkward parts go: at [across, up, forward, size], as shares of the mech's height, and a turn in degrees */
window.GRAFT_FIX = {
  vise: { at: [0, .15, .17, .44] }, tongs: { at: [0, .13, .17, .42] }, smelter: { at: [0, .16, .22, .5] }, coil: { at: [0, .14, .17, .42] }, anvil: { at: [0, .13, .17, .42] },
  awl: { at: [0, .18, -.12, .75], turn: [-78, 0, 0] }, updraft: { at: [0, .2, -.17, .85], turn: [-80, 0, 0], spin: 'hub' }, billet: { at: [0, .13, -.19, .46], turn: [-90, 0, 0] }, brazier: { at: [0, .2, -.13, 1.15], turn: [-80, 0, 0] },
  contrail: { at: [0, .18, -.13, .85], turn: [-85, 0, 0] }, ballast: { at: [0, .1, -.16, .56], turn: [-90, 0, 0] }, bellows: { at: [0, .18, -.15, .9], turn: [-85, 0, 0] }, derrick: { at: [0, -.02, -.4, .75], turn: [0, 0, 0] },
  gantry: { at: [0, .16, -.17, .48] }, temper: { robot: 1, at: [.05, .3, -.14, .5] }, grapnel: { robot: 1, at: [0, .06, -.15, .56] }, trammel: { at: [0, .24, -.24, .5] }, thresher: { at: [0, .2, -.17, .42], turn: [0, 180, 0] }, girder: { at: [0, .17, -.21, .46], turn: [-50, 0, 0] }, grout: { at: [0, .15, -.2, .42] }, mattock: { at: [0, .1, -.15, .36] }
};

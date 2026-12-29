# Heat Duel 1.0

A 3D mech fighting game that runs in the browser. Shooting, dodging and getting hit all fill your heat bar. When it is full, you shut down and take nearly double damage.

## Modes

- **Duel:** 61 transforming mechs and 7 arenas, one-on-one against the computer.
- **Scrapper run:** seven fights in a row. Steal a part from every mech you beat.
- **Giant hunt:** overheat, climb and break Crucible, Keel or Grapnel.

## Play it

There is nothing to install or build. Open `index.html` in a browser.

To play it online with GitHub Pages:

1. Upload everything in this folder to the top level of your repository, so `index.html` is not inside another folder.
2. Open Settings, then Pages.
3. Under "Build and deployment", choose "Deploy from a branch", pick `main` and `/ (root)`, and save.

## Controls

| Action | Keyboard and mouse | Touch |
| --- | --- | --- |
| Move | W A S D | Stick |
| Fire | Left mouse, hold | Fire |
| Special | Right mouse or Q | Special |
| Slam, cools you down | E | Slam |
| Dodge | Space | Dodge |
| Grab and throw | G | Grab |
| Change form (ten mechs) | F | Yellow button |
| Restart after overheating | R | Restart |

The giant hunt has a few controls of its own. Its pause screen lists them.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The page, menus and styles |
| `sim.js` | Fight rules, weapons and balance, with no drawing |
| `view.js` | Drawing, controls, menus and sound |
| `mechs.js` | The mech models and their transforms |
| `mech-sounds.js` | Sound recordings, stored as text |
| `arenas.js`, `freight.js` | Arenas and their physics |
| `forms.js`, `formview.js` | Vehicle and beast forms |
| `modes/` | Scrapper run and giant hunt |
| `img/` | Mech and arena pictures |
| `lib/` | Three.js |

Progress and settings are saved in the browser, so they do not move between devices.

## Credits

- [Three.js](https://threejs.org) r128, MIT licence
- [cannon-es](https://github.com/pmndrs/cannon-es) 0.20.0, MIT licence, included in `arenas.js`
- Saira and Saira Condensed fonts, loaded from Google Fonts
- Sound recordings are CC0. See `SOUND-CREDITS.md`.

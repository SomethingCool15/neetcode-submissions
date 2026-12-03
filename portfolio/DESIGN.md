# GREENBUILD — design bible

> *A small pixel kingdom where every build stays green — until someone lets the bugs in.*

Gustavo's career is an overworld you can walk around. Every employer is a building, every skill is an
item, and in the middle of the map is the **Proving Grounds**: a test runner that runs **real assertions
against this page**. Visitors can equip **cursed relics** that break the site on purpose, watch the right
tests fail with real diffs and stack traces, and then cleanse it back to green.

The name works on two levels: green grass, green CI.

---

## 1. Pillars

| Pillar | What it means in practice |
|---|---|
| **Playful, but readable in 10 seconds** | A recruiter must be able to get *who / what / where* without walking anywhere: there's a fast-travel quest log, a Reader Mode toggle, and the HUD always shows the current role. |
| **The craft is the content** | No libraries. Canvas renderer, sprite engine, pathfinding, transitions and the test runner are all hand-written. The site *is* the portfolio piece. |
| **QA is the mechanic** | Bugs on the map are tied to failing tests. Breaking something spawns bugs; a green run clears them. |
| **Original world** | Original sprites, palette, names and UI. It's inspired by the 2D top-down RPG genre and BYOND, and copies no specific game. |

---

## 2. Palette — "Greenbuild 20"

A fixed 20-colour palette. Every pixel on the canvas and every UI colour comes from this list.

| Key | Name | Hex | Use |
|---|---|---|---|
| `k` | Void | `#0b0e14` | outlines, deepest shadow |
| `n` | Night | `#1d2433` | UI window fill |
| `s` | Slate | `#2e3a52` | trousers, stone |
| `t` | Steel | `#4a5a7a` | UI inner border, walls |
| `m` | Mist | `#8a9bb8` | muted text, cobbles |
| `w` | Paper | `#e8ecf4` | primary text, highlights |
| `F` | Deep forest | `#1f4d3a` | tree shadow |
| `f` | Forest | `#2f7d4f` | grass dark, hoodie trim |
| `G` | **Build green** | `#52b55a` | grass, *pass*, primary accent |
| `l` | Lime | `#a8e06c` | highlights, pass glow |
| `D` | Deep water | `#1e5a8c` | sea |
| `W` | Water | `#3c9ad6` | rivers, links |
| `o` | Foam | `#9fe3ff` | water sparkle, focus ring |
| `y` | Gold | `#e2b04a` | quests, interactables, lit windows |
| `b` | Timber | `#a8693a` | paths, wood, trunks |
| `R` | **Bug red** | `#e0484f` | bugs, *fail* |
| `r` | Ember | `#ff9f8f` | bug highlight, diff `-` |
| `H` | Hair | `#6b3f24` | player hair |
| `S` | Skin | `#f0c29a` | player skin |
| `p` | Arcane | `#8a5ad6` | cursed relics, sabotage |

Semantic tokens: **green = passing / safe**, **red = failing / bug**, **gold = you can interact**,
**purple = sabotage**.

## 3. Type

| Role | Face | Notes |
|---|---|---|
| Display & UI | **Pixelify Sans** 400–700 | headings, dialog, buttons |
| Test output & code | **VT323** | runner log, diffs, stack traces |
| Fallback | system monospace | if the fonts fail, the font-loaded test fails too |

Body text is never smaller than 18px. Pixel fonts need size to stay readable.

## 4. Pixel grid

- Tiles are **16×16** and sprites are **16×16**. They render at an integer scale (×2, ×3 or ×4, picked from the viewport) with `image-rendering: pixelated`. No sub-pixel blurring, ever.
- UI windows use **nine-slice pixel frames** (`img/*.svg` + `border-image`) at the same ×3 pixel size, so the canvas and the DOM look like one system.
- UI is **DOM, not canvas**. All text stays real, selectable and readable by screen readers. Only the world is drawn on canvas.

## 5. The world map

```
            ❄ HIGHLAND KEEP ❄              (Serial Affinity · Glasgow)
                   │
 SIGNAL ───── ACADEMY ──── PROVING ──── bridge ──── CLAIMSWORTH
 WORKSHOP    (spawn,       GROUNDS      ~~~~~~      TOWER
 (TriplePlay  BU 2022)     (test runner)            (Xtract360 · London)
  · Poole)        │            │
           ITEM SHOP     TRAINING YARD          ⛩ hidden grove:
          (skills)       (22 dummies =           SHINOBI DOJO
                          NeetCode solves)       (side quest)
                   │
         ~~~~~ HARBOUR CITADEL ~~~~~  ← glowing beacon: current role
              (JPMorgan Chase · Bournemouth)
         ~~~~~~~~~~~ sea ~~~~~~~~~~~~
                       NOTICE BOARD → contact
```

Each building opens an **RPG window** (dialog with typewriter text and a portrait, then a scrollable
detail panel) with the role, dates, achievements as "quest rewards" and tech as loot tags.

## 6. Controls

| Input | Action |
|---|---|
| Arrows / WASD | walk |
| Click / tap a tile | walk there (A* pathfinding) |
| E / Space / Enter | interact |
| Q | quest log and fast travel |
| R | Reader Mode (plain résumé) |
| Esc | close window |
| Touch | on-screen D-pad and an A button |

## 7. Proving Grounds — the test runner

A Jest-style runner. Each test is a bug sprite in the arena. When a test **passes**, the bug bursts into
green pixels. When it **fails**, the screen shakes, the bug survives, and the log shows the assertion,
the diff, and a **real** stack trace (`new Error().stack`).

| # | Test (real, runs against the live page) | Broken by relic |
|---|---|---|
| 1 | every building door leads to an existing room | 🗝 Rusted Key |
| 2 | dialog text contrast ≥ 4.5:1 (WCAG AA, computed) | 🌫 Fog Potion |
| 3 | no horizontal overflow on the document | 🌱 Overgrowth Seed |
| 4 | renderer has drawn a frame in the last 500 ms | ⏳ Stopped Hourglass |
| 5 | every building is reachable from spawn (BFS) | 🪨 Cursed Boulder (appears on the map) |
| 6 | résumé timeline is chronological, jobs don't overlap | 📜 Scrambled Scroll |
| 7 | quest service responds in < 300 ms | 🐌 Hex of Lag |
| 8 | all interactive elements have accessible names | 🎭 Faceless Mask |
| 9 | pixel fonts have loaded | — |
| 10 | `prefers-reduced-motion` is honoured | — |

The **sabotage pouch** holds the relics. Equipping one breaks the page for real and spawns bugs on the
overworld. **Watch mode** re-runs the suite automatically, and **Cleanse** restores everything.

## 8. Motion and transitions

| Moment | Technique |
|---|---|
| Boot | title card with a pixel-dissolve reveal (canvas mosaic) |
| Enter a building | **iris wipe**: `clip-path: circle()` driven by an animated `@property --iris`, centred on the player |
| Enter the arena | battle swirl: the screen splits into tiles that spin away (canvas) |
| Open a window | `steps()` scale-in (no easing, pixel-honest) |
| Section ↔ Reader Mode | View Transitions API with matched element names |
| Ambient | water foam cycle, grass sway, chimney smoke, day/night tint, fireflies |

`prefers-reduced-motion` swaps every wipe for an instant cut and stops the ambient animation, and test 10
checks it.

## 9. Accessibility and fallbacks

- **Reader Mode** gives a full plain résumé from the same data object. It's also the `<noscript>` content, so search engines and screen readers get everything.
- All UI is focusable and keyboard-operable, with a visible 3px foam focus ring.
- The canvas has `role="img"` and an `aria-label` that updates with the player's current location.

## 10. File layout (zero dependencies)

```
portfolio/
  index.html        shell, HUD, windows, reader mode, noscript
  css/theme.css     tokens, pixel frames, components, transitions
  js/data.js        résumé as data (single source of truth)
  js/sprites.js     palette and string-encoded sprites
  js/world.js       map, renderer, camera, A*, entities
  js/ui.js          dialog, windows, quest log, reader mode
  js/runner.js      test runner, relics, arena FX
  img/*.svg         nine-slice frames
```

/* Greenbuild — palette + string-encoded sprites. No dependencies. */
(function (G) {
  "use strict";

  const PAL = {
    k: "#0b0e14", n: "#1d2433", s: "#2e3a52", t: "#4a5a7a", m: "#8a9bb8", w: "#e8ecf4",
    F: "#1f4d3a", f: "#2f7d4f", G: "#52b55a", l: "#a8e06c",
    D: "#1e5a8c", W: "#3c9ad6", o: "#9fe3ff",
    y: "#e2b04a", b: "#a8693a", R: "#e0484f", r: "#ff9f8f",
    H: "#6b3f24", S: "#f0c29a", p: "#8a5ad6",
  };

  const PAL_NAMES = {
    k: "Void", n: "Night", s: "Slate", t: "Steel", m: "Mist", w: "Paper",
    F: "Deep forest", f: "Forest", G: "Build green", l: "Lime",
    D: "Deep water", W: "Water", o: "Foam",
    y: "Gold", b: "Timber", R: "Bug red", r: "Ember",
    H: "Hair", S: "Skin", p: "Arcane",
  };

  // ---------- sprite sources (16x16, '.' = transparent) ----------
  const HEAD = [
    "................",
    ".....kkkkkk.....",
    "....kHHHHHHk....",
    "...kHHHHHHHHk...",
    "...kHHHHHHHHk...",
  ];
  const LEGS_A = ["...kssk..kssk...", "...kkkk..kkkk..."];
  const LEGS_B = ["...kssk...kssk..", "...kkkk...kkkk.."];

  const P_DOWN = [
    ...HEAD,
    "...kHSSSSSSHk...",
    "...kSkSSSSkSk...",
    "...kSSSSSSSSk...",
    "....kSSSSSSk....",
    "...kkGGGGGGkk...",
    "..kGGfGGGGfGGk..",
    "..kSGGGGGGGGSk..",
    "...kGGGGGGGGk...",
    "...kssssssssk...",
  ];
  const P_UP = [
    ...HEAD,
    "...kHHHHHHHHk...",
    "...kHHHHHHHHk...",
    "...kHHHHHHHHk...",
    "....kHHHHHHk....",
    "...kkGGGGGGkk...",
    "..kGGGGGGGGGGk..",
    "..kSGGGGGGGGSk..",
    "...kGGGGGGGGk...",
    "...kssssssssk...",
  ];
  const P_RIGHT = [
    ...HEAD,
    "...kHHHHSSSSk...",
    "...kHHHSSSkSk...",
    "...kHHSSSSSSk...",
    "....kHSSSSSk....",
    "....kkGGGGkk....",
    "...kGGGGGGfGk...",
    "...kGGGSSGGGk...",
    "...kGGGGGGGGk...",
    "....kssssssk....",
  ];
  const P_RIGHT_LEGS_A = ["....kssk.kssk...", "....kkkk.kkkk..."];
  const P_RIGHT_LEGS_B = ["...kssk...kssk..", "...kkkk...kkkk.."];

  const BUG_A = [
    "................",
    "....k......k....",
    ".....k....k.....",
    "......kkkk......",
    ".....kwkkwk.....",
    "..k..kkkkkk..k..",
    "...kkRRkkRRkk...",
    "..kRRRRkkRRRRk..",
    "kkkRrRRkkRRrRkkk",
    "..kRRRRkkRRRRk..",
    "..kRRRRkkRRRRk..",
    "kkkRRRRkkRRRRkkk",
    "...kRRRkkRRRk...",
    "..k.kkkkkkkk.k..",
    ".k............k.",
    "................",
  ];
  const BUG_B = BUG_A.map((row, y) => {
    if (y === 5) return ".k...kkkkkk...k.";
    if (y === 8) return ".kkRrRRkkRRrRkk.";
    if (y === 11) return "kkkRRRRkkRRRRkkk".replace(/^kkk/, ".kk").replace(/kkk$/, "kk.");
    if (y === 13) return "...kkkkkkkkkk...";
    if (y === 14) return "..k..........k..";
    return row;
  });

  const TREE = [
    ".....kkkkkk.....",
    "...kkllGGGGkk...",
    "..kllGGGGGGGfk..",
    ".klGGGGGGGGGGfk.",
    ".klGGGGGlGGGGfk.",
    "kGGGGGGGGGGGGffk",
    "kGGGlGGGGGGGfffk",
    "kGGGGGGGGGGffffk",
    ".kfGGGGGGGfffFk.",
    ".kffGGGGfffFFFk.",
    "..kFfffffffFFk..",
    "...kkFFFFFFkk...",
    "......kbbk......",
    "......kbbk......",
    ".....kkbbkk.....",
    "......kkkk......",
  ];

  const PORTRAIT = [ // 16x16 bust used in dialog boxes
    "....kkkkkkkk....",
    "...kHHHHHHHHk...",
    "..kHHHHHHHHHHk..",
    "..kHHHHHHHHHHk..",
    "..kHHSSSSSSHHk..",
    "..kHSSSSSSSSHk..",
    "..kSSkSSSSkSSk..",
    "..kSSwSSSSwSSk..",
    "..kSSSSSSSSSSk..",
    "...kSSSkkSSSk...",
    "....kSSSSSSk....",
    "..kkkGGGGGGkkk..",
    ".kGGGGfGGfGGGGk.",
    "kGGGGGfGGfGGGGGk",
    "kGGGGGGGGGGGGGGk",
    "kkkkkkkkkkkkkkkk",
  ];

  const mirror = (rows) => rows.map((r) => [...r].reverse().join(""));

  const SRC = {
    "player.down.0": [...P_DOWN, ...LEGS_A],
    "player.down.1": [...P_DOWN, ...LEGS_B],
    "player.up.0": [...P_UP, ...LEGS_A],
    "player.up.1": [...P_UP, ...LEGS_B],
    "player.right.0": [...P_RIGHT, ...P_RIGHT_LEGS_A],
    "player.right.1": [...P_RIGHT, ...P_RIGHT_LEGS_B],
    "bug.0": BUG_A,
    "bug.1": BUG_B,
    tree: TREE,
    portrait: PORTRAIT,
  };
  SRC["player.left.0"] = mirror(SRC["player.right.0"]);
  SRC["player.left.1"] = mirror(SRC["player.right.1"]);

  // ---------- rasterise once into offscreen canvases ----------
  const cache = {};
  function bake(rows, pal = PAL) {
    const h = rows.length, w = rows[0].length;
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const x = c.getContext("2d");
    rows.forEach((row, j) => {
      if (row.length !== w) console.warn("sprite row width mismatch", j, row);
      [...row].forEach((ch, i) => {
        if (ch === "." || !pal[ch]) return;
        x.fillStyle = pal[ch];
        x.fillRect(i, j, 1, 1);
      });
    });
    return c;
  }
  function sprite(name) {
    if (!cache[name]) cache[name] = bake(SRC[name]);
    return cache[name];
  }

  // ---------- deterministic noise for procedural tiles ----------
  function hash(x, y, s = 0) {
    let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0;
    h = (h ^ (h >>> 13)) * 1274126177;
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  }

  // ---------- procedural tile painters: (ctx, px, py, tx, ty, t) at 1x ----------
  const px = (c, col, x, y, w = 1, h = 1) => { c.fillStyle = PAL[col]; c.fillRect(x, y, w, h); };

  const TILES = {
    grass(c, x, y, tx, ty, t) {
      px(c, "G", x, y, 16, 16);
      for (let i = 0; i < 4; i++) {
        const a = hash(tx, ty, i), b = hash(ty, tx, i + 9);
        const gx = x + ((a * 14) | 0) + 1, gy = y + ((b * 13) | 0) + 2;
        const sway = Math.sin(t / 700 + tx * 0.7 + ty * 0.3 + i) > 0.6 ? 1 : 0;
        px(c, i % 3 ? "f" : "l", gx + sway, gy - 1); px(c, "f", gx, gy);
      }
      if (hash(tx, ty, 77) > 0.93) { // flower
        const fx = x + 5 + ((hash(tx, ty, 5) * 6) | 0), fy = y + 6;
        px(c, hash(tx, ty, 6) > 0.5 ? "w" : "y", fx, fy); px(c, "r", fx - 1, fy); px(c, "r", fx + 1, fy);
        px(c, "r", fx, fy - 1); px(c, "r", fx, fy + 1);
      }
    },
    path(c, x, y, tx, ty) {
      px(c, "b", x, y, 16, 16);
      for (let i = 0; i < 7; i++) {
        const a = hash(tx, ty, i + 30), b = hash(ty, tx, i + 40);
        px(c, i % 2 ? "y" : "H", x + ((a * 15) | 0), y + ((b * 15) | 0), 2, 1);
      }
    },
    stone(c, x, y, tx, ty) {
      px(c, "t", x, y, 16, 16);
      for (let r = 0; r < 4; r++) {
        const off = r % 2 ? 4 : 0;
        for (let k = -1; k < 2; k++) {
          px(c, "m", x + off + k * 8 + 1, y + r * 4 + 1, 6, 2);
          px(c, "s", x + off + k * 8 + 7, y + r * 4, 1, 4);
        }
        px(c, "s", x, y + r * 4 + 3, 16, 1);
      }
    },
    water(c, x, y, tx, ty, t) {
      px(c, hash(tx, ty, 3) > 0.5 ? "W" : "W", x, y, 16, 16);
      const ph = (t / 400 + hash(tx, ty, 1) * 6) % 6;
      for (let i = 0; i < 3; i++) {
        const wy = y + 3 + i * 5, wx = x + (((ph + i * 2) * 3) % 14);
        px(c, i === 1 ? "o" : "D", wx, wy, 3, 1);
        if (i === 1) px(c, "o", wx + 3, wy - 1, 2, 1);
      }
    },
    sea(c, x, y, tx, ty, t) {
      px(c, "D", x, y, 16, 16);
      const ph = (t / 600 + hash(tx, ty, 2) * 8) % 8;
      px(c, "W", x + ((ph * 2) | 0), y + 6, 4, 1);
      if (hash(tx, ty, 4) > 0.6) px(c, "o", x + (((ph * 2 + 7) | 0) % 15), y + 11, 1, 1);
    },
    snow(c, x, y, tx, ty) {
      px(c, "w", x, y, 16, 16);
      for (let i = 0; i < 4; i++) px(c, "m", x + ((hash(tx, ty, i) * 15) | 0), y + ((hash(ty, tx, i) * 15) | 0));
    },
    bridge(c, x, y) {
      px(c, "D", x, y, 16, 16);
      for (let i = 0; i < 4; i++) { px(c, "b", x, y + i * 4, 16, 3); px(c, "H", x, y + i * 4 + 3, 16, 1); }
      px(c, "k", x, y, 16, 1); px(c, "k", x, y + 15, 16, 1);
    },
  };

  /** Building painter: w,h in tiles; roof colour key; returns nothing, draws at 1x. */
  function building(c, x, y, w, h, roof = "R", opts = {}) {
    const W = w * 16, H = h * 16, roofH = Math.round(H * 0.5);
    // shadow
    c.fillStyle = "rgba(11,14,20,.35)"; c.fillRect(x + 3, y + H - 2, W, 4);
    // walls
    px(c, "k", x, y + roofH - 1, W, H - roofH + 1);
    px(c, "w", x + 1, y + roofH, W - 2, H - roofH - 1);
    px(c, "m", x + 1, y + H - 4, W - 2, 3);
    for (let i = x + 8; i < x + W - 8; i += 16) { // windows
      if (Math.abs(i + 4 - (x + W / 2)) < 10) continue;
      px(c, "k", i, y + roofH + 5, 8, 8); px(c, opts.lit ? "y" : "W", i + 1, y + roofH + 6, 6, 6);
      px(c, "k", i + 4, y + roofH + 6, 1, 6); px(c, "k", i + 1, y + roofH + 9, 6, 1);
    }
    // door
    const dx = x + W / 2 - 5;
    px(c, "k", dx, y + H - 14, 10, 13); px(c, "b", dx + 1, y + H - 13, 8, 12); px(c, "y", dx + 6, y + H - 7);
    // roof (stepped gable)
    const dark = { R: "k", W: "D", y: "b", p: "s", G: "f", t: "s" }[roof] || "k";
    for (let r = 0; r < roofH; r++) {
      const inset = Math.max(0, Math.round((roofH - r) * 0.35) - 2);
      px(c, "k", x - 2 + inset, y + r, W + 4 - inset * 2, 1);
      px(c, r % 4 === 3 ? dark : roof, x - 1 + inset, y + r, W + 2 - inset * 2, 1);
    }
    px(c, "k", x - 2, y + roofH - 1, W + 4, 1);
    if (opts.beacon) { // glowing beacon for current role
      const bx = x + W / 2 - 2;
      px(c, "k", bx - 1, y - 7, 6, 8); px(c, "y", bx, y - 6, 4, 6);
      const g = c.createRadialGradient(bx + 2, y - 3, 1, bx + 2, y - 3, 16 + 3 * Math.sin((opts.t || 0) / 300));
      g.addColorStop(0, "rgba(255,229,154,.65)"); g.addColorStop(1, "rgba(255,229,154,0)");
      c.fillStyle = g; c.fillRect(bx - 20, y - 24, 44, 44);
    }
  }

  G.GB = Object.assign(G.GB || {}, { PAL, PAL_NAMES, SRC, sprite, bake, hash, TILES, building, px });
})(window);

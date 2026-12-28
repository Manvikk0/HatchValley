__parts(); // Each creature colors the whole widget: sky top, sky bottom, far hills, near hills, grass top, grass bottom, button.
const THEMES = [
  ["#FBEBC0", "#FEF7E2", "#F7DE9F", "#F1D085", "#EDC872", "#E2B85C", "#3D475F"],
  ["#FADDD0", "#FDF0E4", "#F6C7B2", "#F0B39A", "#EDAA8F", "#E19679", "#6E2F22"],
  ["#D3E8F5", "#F2F6F6", "#BCDAEC", "#A3CAE2", "#93BEDA", "#7FAECD", "#1F4766"],
  ["#E1EDCD", "#F6F2DB", "#CADDB0", "#B4CD98", "#A3C187", "#90B075", "#35502F"],
  ["#DCEAF4", "#F5F8FB", "#C9DEEC", "#B5D0E3", "#A8C6DB", "#96B7CF", "#34556E"],
  ["#F1E4D0", "#FAF4E8", "#E4D1B5", "#D8C1A1", "#D2BA98", "#C3A882", "#574634"],
];
const { picture, front, places, hero, GROUND } = (() => {
  // Paints a color that is computed for each point, as rows of gradients.
  const shade = (c, x, y, w, h, colorAt, samples = 12000) => {
    const step = Math.max(Math.sqrt(w * h / samples), 0.5), cols = Math.ceil(w / step) + 4, rows = Math.ceil(h / step) + 4;
    const left = x - 2 * step, top = y - 2 * step, hex = Array.from({ length: 256 }, (_, n) => (n + 256).toString(16).slice(1));
    const part = v => hex[v > 0 ? v < 1 ? v * 255 + 0.5 | 0 : 255 : 0];
    // A blur ignores the transform, so it needs the scale.
    const m = c.getTransform(), zoom = Math.hypot(m.c, m.d);
    c.layer({ filter: "blur(" + step * 0.45 * zoom + "px)" }, () => {
      for (let j = 0; j < rows; j++) {
        const row = [];
        for (let i = 0; i <= cols; i++) {
          const p = colorAt(left + i * step, top + (j + 0.5) * step);
          row.push("#" + part(p[0]) + part(p[1]) + part(p[2]));
        }
        // A gradient holds 64 stops.
        for (let from = 0; from < cols; from += 63) {
          const n = Math.min(63, cols - from), start = left + from * step, g = c.createLinearGradient(start, 0, start + n * step, 0);
          for (let i = 0; i <= n; i++) g.addColorStop(i / n, row[from + i]);
          c.fillStyle = g;
          c.fillRect(start, top + j * step, n * step + 1, step + 1);
        }
      }
    });
  };
  // For art that has no front or places of its own.
  const front = () => {}, places = () => [];
  const art = (() => {
// Composition: one creature on a grassy knoll, in a quiet layered paper-cut valley. Everything else is low and pale.
// Light: soft morning from the upper left. Each paper layer has a faint lighter upper edge, creatures a soft shade at lower right.
// Lettering: rounded semibold ink, set in the empty sky; the button is a dark paper tag on the grass.
// Data: the creature's form is its stage; berries are workouts fed; each grown creature changes the valley.
// Details: 1 layered hills with paper edges, 2 grass tufts, 3 ground shadows, 4 egg speckle that foretells the creature,
// 5 landscape gifts: clouds, trees, lake, lanterns, moon, snowy peaks.
const GROUND = "#E8ECE2";
const INK = "#26332E", TAU = Math.PI * 2;

const oval = (c, x, y, rx, ry, col, rot = 0) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU); c.fill(); };
const shape = (c, d, col) => { c.fillStyle = col; c.fill(new Path2D(d)); };
const line = (c, d, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = "round"; c.lineJoin = "round"; c.stroke(new Path2D(d)); };
const eye = (c, x, y, r) => { oval(c, x, y, r, r * 1.12, "#25302D"); oval(c, x - r * 0.3, y - r * 0.4, r * 0.32, r * 0.32, "#FFFFFF"); };
const blush = (c, x, y, r) => oval(c, x, y, r, r * 0.62, "rgba(222,132,112,0.45)");
const smile = (c, x, y, r) => { c.strokeStyle = "#25302D"; c.lineWidth = r * 0.42; c.lineCap = "round"; c.beginPath(); c.arc(x, y, r, 0.25 * Math.PI, 0.75 * Math.PI); c.stroke(); };
const leaf = (c, x, y, len, wid, rot, col, vein) => {
  c.save(); c.translate(x, y); c.rotate(rot);
  c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(wid, -len * 0.5, 0, -len); c.quadraticCurveTo(-wid, -len * 0.5, 0, 0); c.fill();
  if (vein) { c.strokeStyle = vein; c.lineWidth = 0.8; c.beginPath(); c.moveTo(0, -len * 0.1); c.lineTo(0, -len * 0.8); c.stroke(); }
  c.restore();
};

// Creatures: chibi hatchlings (big head, small body) that end as long, sharp, heavy animals.
let BLINK = false;
const zig = (c, d, col, edge) => { shape(c, d, col); if (edge) line(c, d, edge, 1.6); };
const gaze = (c, x, y, r, iris, fur, s, m = 1) => { // m: 1 the brow falls to the left, -1 to the right
  if (BLINK) { line(c, `M${x - r} ${y}Q${x} ${y + r * 0.9} ${x + r} ${y}`, "#22282C", r * 0.45); return; }
  oval(c, x, y, r, r * 1.2, "#22282C"); oval(c, x, y + r * 0.45, r * 0.72, r * 0.62, iris); oval(c, x, y + r * 0.1, r * 0.42, r * 0.55, "#22282C");
  oval(c, x - r * 0.32, y - r * 0.45, r * 0.34, r * 0.34, "#FFFFFF");
  if (s > 1) { const t = s > 2 ? 0.75 : 0.35; shape(c, `M${x - r * 1.5} ${y - r * 1.6}H${x + r * 1.5}V${y - r * (1.1 - t * (m > 0 ? 0 : 1))}L${x - r * 1.5} ${y - r * (1.1 - t * (m > 0 ? 1 : 0))}Z`, fur); line(c, `M${x - r * 1.2} ${y - r * (1.05 - t * (m > 0 ? 1 : 0))}L${x + r * 1.2} ${y - r * (1.05 - t * (m > 0 ? 0 : 1))}`, "#22282C", r * 0.36); }
};
const at = (c, x, y, k, f) => { c.save(); c.translate(x, y); c.scale(k, k); f(); c.restore(); };
const legs = (c, xs, w, h, col, foot) => { for (const x of xs) { c.fillStyle = col; c.beginPath(); c.roundRect(x - w / 2, -h, w, h, w * 0.35); c.fill(); if (foot) { c.fillStyle = foot; c.beginPath(); c.roundRect(x - w / 2 - 1, -5, w + 1, 5, 2); c.fill(); } } };
const BODY = [0, 0.66, 0.86, 1], HEAD = [0, 1.22, 1.06, 1];

const CREATURES = [
  function heron(c, s) { // Voltara, a storm heron: slate plumage, gold pinions
    const navy = "#4A5670", deep = "#343E56", gold = "#EFC04A", pale = "#EEF0F3";
    const leg = [0, 10, 22, 30][s], neck = [0, 4, 15, 24][s];
    line(c, `M-3 ${-leg - 4}V-2l-7 2M-3 -2l6 2M9 ${-leg - 4}V-2l-7 2M9 -2l6 2`, "#C9963A", 2.8);
    c.save(); c.translate(0, -leg);
    if (s > 2) { // wings lifted, every pinion a bolt
      for (const [a, L, col] of [[-0.15, 50, gold], [0.25, 54, "#F6D77E"], [0.65, 50, gold], [1.05, 42, "#F6D77E"]]) { c.save(); c.translate(12, -22); c.rotate(a); zig(c, `M-6 0L-3 ${-L * 0.45}L-8 ${-L * 0.42}L2 ${-L}L2 ${-L * 0.6}L8 ${-L * 0.62}L6 0Z`, col); c.restore(); }
      shape(c, "M4 -20C6 -44 20 -54 32 -52C38 -40 34 -20 18 -10Z", deep);
    }
    shape(c, `M${12 + s * 3} -18L${26 + s * 8} ${-14 - s * 3}L${20 + s * 6} ${-8}L${28 + s * 7} -3L8 -4Z`, s > 1 ? gold : deep);
    oval(c, 4, -14, 21, 15, navy, -0.2); oval(c, -4, -11, 12, 11, pale, -0.2);
    if (s < 3) { shape(c, "M4 -24C18 -26 26 -16 28 -6C16 -4 6 -8 4 -24Z", deep); if (s > 1) shape(c, "M10 -12L20 -16L18 -11L28 -8L16 -5Z", gold); }
    line(c, `M-8 -20C-18 ${-26 - neck * 0.4} -2 ${-28 - neck * 0.7} -10 ${-34 - neck}`, navy, 12 - s); line(c, `M-12 -18C-21 ${-27 - neck * 0.4} -6 ${-28 - neck * 0.7} -13 ${-32 - neck}`, pale, 3);
    at(c, -11, -36 - neck, [0, 1.15, 0.92, 0.86][s], () => {
      if (s > 1) shape(c, s > 2 ? "M2 -12L16 -26L15 -18L34 -26L24 -14L36 -12L10 0Z" : "M2 -12L15 -22L14 -15L25 -14L10 -2Z", gold); else shape(c, "M0 -13L5 -23L7 -16L13 -18L8 -8Z", gold);
      oval(c, 0, 0, 16, 14.5, navy); oval(c, -6, 5, 9.5, 8, pale);
      shape(c, `M-12 -2L${-24 - s * 5} ${4 + s}L-11 7Z`, "#E3A13B"); line(c, `M-12 3L${-22 - s * 5} ${4 + s}`, "#A96F24", 1.2);
      gaze(c, -5, -2, s > 1 ? 3.6 : 4.4, "#F2CC5B", navy, s); if (s === 1) blush(c, 3, 6, 3.6);
    });
    c.restore();
  },
  function ox(c, s) { // Cindrel, an ember ox: charcoal hide, horns like hot coals
    const hide = "#54474A", deep = "#3C3236", glow = "#F08A4B", hot = "#FBD38A";
    at(c, 0, 0, BODY[s], () => {
      line(c, "M40 -40C52 -36 50 -22 47 -16", deep, 3.5); shape(c, "M47 -20C54 -14 50 -7 45 -4C41 -9 42 -15 47 -20Z", glow); shape(c, "M47 -14C50 -11 49 -8 46 -6C44 -9 45 -11 47 -14Z", hot);
      legs(c, [-8, 34], 13, 26, deep, glow); shape(c, "M-30 -22C-34 -58 -12 -72 8 -64C22 -58 44 -58 44 -34C44 -16 30 -14 8 -14C-12 -14 -28 -12 -30 -22Z", hide); legs(c, [-20, 22], 14, 24, hide, glow);
      if (s > 1) { line(c, "M4 -52l5 9l-5 7l6 9M22 -48l-4 8l6 8", glow, 2.6); line(c, "M4 -52l5 9l-5 7l6 9M22 -48l-4 8l6 8", hot, 1); }
      if (s > 2) shape(c, "M-30 -46C-32 -66 -20 -74 -18 -84C-12 -78 -10 -76 -6 -84C-2 -76 4 -76 10 -80C10 -70 16 -66 24 -64C14 -58 0 -56 -10 -44Z", glow);
    });
    at(c, -25 * BODY[s], -44 * BODY[s] - [0, 6, 2, 0][s], HEAD[s], () => {
      const horn = [0, "M0 0C5 -3 7 -8 5 -12C0 -11 -4 -7 -5 -2Z", "M0 2C14 0 17 -12 12 -22C8 -15 2 -10 -6 -8Z", "M0 4C24 2 30 -20 18 -38C17 -24 8 -14 -7 -11Z"][s];
      for (const m of [-1, 1]) { c.save(); c.translate(m * 13, -11); c.scale(m, 1); const g = c.createLinearGradient(0, 2, 12, s > 2 ? -36 : -18); g.addColorStop(0, "#C9562F"); g.addColorStop(0.5, glow); g.addColorStop(1, hot); shape(c, horn, g); c.restore(); oval(c, m * 19, -3, 7.5, 4, deep, m * 0.3); }
      shape(c, "M-17 -8C-16 -20 16 -20 17 -8C17 4 11 18 0 18C-11 18 -17 4 -17 -8Z", hide); oval(c, 0, 11, 11, 7.5, "#8A7472"); oval(c, -4, 10, 1.6, 2, deep); oval(c, 4, 10, 1.6, 2, deep);
      shape(c, "M0 -15C4 -10 3 -6 0 -4C-3 -6 -4 -10 0 -15Z", glow);
      gaze(c, -8, -3, s > 1 ? 3.3 : 4.2, glow, hide, s, -1); gaze(c, 8, -3, s > 1 ? 3.3 : 4.2, glow, hide, s, 1);
      if (s === 1) { blush(c, -12, 5, 3); blush(c, 12, 5, 3); }
    });
  },
  function otter(c, s) { // Rivuin, a river otter that wears the current as a cape
    const fur = "#7A6A63", deep = "#5F514C", cream = "#EFE3D0", water = "#5DA3CC", foam = "#DDF0F6";
    at(c, 0, 0, BODY[s], () => {
      shape(c, "M12 -10C30 -4 44 -10 54 -22C56 -6 38 6 12 0Z", deep);
      if (s > 2) { shape(c, "M-6 -66C22 -74 38 -52 36 -34C46 -40 56 -36 58 -28C48 -30 44 -20 48 -10C40 -16 32 -10 26 0C22 -10 10 -14 2 -8Z", water); line(c, "M8 -62C26 -58 30 -40 26 -22M20 -60C36 -50 36 -32 46 -26", foam, 2.2); for (const [x, y, r] of [[60, -38, 3], [54, -46, 2], [63, -29, 1.8]]) oval(c, x, y, r, r, water); }
      else if (s > 1) { shape(c, "M-4 -60C14 -64 28 -48 26 -32C32 -34 38 -30 38 -25C32 -26 30 -20 30 -14C20 -20 8 -20 2 -18Z", water); line(c, "M6 -56C18 -50 20 -38 20 -26", foam, 2); }
      shape(c, "M-19 -8C-22 -30 -18 -62 -2 -62C16 -62 20 -30 18 -8C16 1 -17 1 -19 -8Z", fur); shape(c, "M-14 -10C-17 -30 -13 -54 -5 -54C5 -54 8 -30 6 -10C4 -3 -12 -3 -14 -10Z", cream);
      oval(c, -12, -2, 9, 4, deep); oval(c, 9, -2, 9, 4, deep);
      line(c, s > 2 ? "M-13 -42C-26 -44 -30 -52 -33 -60" : "M-13 -40C-20 -36 -22 -32 -20 -27", fur, 8); line(c, "M11 -42C18 -36 16 -28 8 -26", fur, 8);
      if (s > 2) { oval(c, -36, -67, 8, 8, water); oval(c, -38, -69, 3, 3, foam); }
    });
    at(c, -4 * BODY[s], -64 * BODY[s] - [0, 8, 4, 2][s], HEAD[s], () => {
      oval(c, -14, -11, 5, 5, deep); oval(c, 14, -11, 5, 5, deep); oval(c, 0, 0, 19, 16, fur); oval(c, -3, 6, 13, 8.5, cream); oval(c, -4, 1.5, 4, 2.8, "#33302F");
      line(c, "M-9 7Q-6.5 10 -4 7Q-1.5 10 1 7", "#33302F", 1.4); line(c, "M-14 6l-10 -1M-14 9l-9 3M8 6l11 -1M8 9l10 3", deep, 1);
      if (s > 1) shape(c, s > 2 ? "M-6 -14C-6 -28 10 -32 22 -27C15 -25 15 -19 9 -12Z" : "M-4 -14C-4 -22 4 -25 11 -23C8 -20 8 -16 5 -13Z", water);
      gaze(c, -11, -3, s > 1 ? 3.3 : 4.2, water, fur, s, -1); gaze(c, 6, -3, s > 1 ? 3.3 : 4.2, water, fur, s, 1); if (s === 1) { blush(c, -15, 4, 3); blush(c, 11, 4, 3); }
    });
  },
  function bison(c, s) { // Fernox, a mossy bison with a wood on its back
    const wool = "#8A6A50", deep = "#664C3A", moss = "#6F9A5B", fresh = "#94BC75", horn = "#EADFC6";
    at(c, 0, 0, BODY[s], () => {
      if (s > 2) for (const [x, y, k] of [[2, -70, 1.1], [18, -66, 0.85], [32, -56, 0.7]]) { line(c, `M${x} ${y + 6}V${y - 12 * k}`, deep, 3); for (const [q, w] of [[-6, 13], [-15, 10], [-23, 6]]) shape(c, `M${x - w * k} ${y + q * k}L${x} ${y + (q - 15) * k}L${x + w * k} ${y + q * k}Z`, q < -10 ? fresh : moss); }
      if (s === 2) for (const [x, y, a] of [[0, -66, -0.5], [4, -67, 0], [9, -66, 0.5], [25, -56, 0.2], [29, -54, 0.8]]) leaf(c, x, y, 20, 6, a, fresh, moss);
      if (s === 1) { leaf(c, 6, -62, 18, 7, -0.5, fresh, moss); leaf(c, 6, -62, 18, 7, 0.6, moss, fresh); }
      line(c, "M43 -38C50 -32 49 -24 47 -18", deep, 3.4); legs(c, [-10, 34], 12, 24, deep);
      shape(c, "M-34 -22C-38 -56 -14 -76 8 -70C26 -64 46 -54 45 -34C44 -18 30 -16 10 -16C-10 -16 -30 -10 -34 -22Z", wool); legs(c, [-22, 23], 13, 22, wool, deep);
      shape(c, "M-24 -54C-16 -74 4 -76 16 -69C28 -63 40 -56 44 -44C38 -48 36 -42 32 -46C28 -50 24 -44 19 -49C14 -54 10 -46 4 -51C-2 -56 -6 -48 -12 -51C-17 -54 -20 -50 -24 -54Z", moss);
      for (const [x, y] of [[-4, -62], [12, -61], [28, -53]]) oval(c, x, y, 3.4, 2.2, fresh);
    });
    at(c, -28 * BODY[s], -38 * BODY[s] - [0, 6, 2, 0][s], HEAD[s], () => {
      for (const m of [-1, 1]) { c.save(); c.translate(m * 14, -9); c.scale(m, 1); shape(c, [0, "M0 0C6 0 9 -4 8 -9C4 -7 0 -7 -4 -7Z", "M0 3C13 2 16 -8 12 -17C9 -10 4 -7 -5 -6Z", "M0 5C22 4 25 -12 17 -26C15 -14 6 -8 -6 -7Z"][s], horn); c.restore(); }
      shape(c, `M-18 -8C-18 -22 18 -22 18 -8C18 4 13 14 8 17L4 ${20 + s * 4}L0 ${17 + s}L-4 ${20 + s * 4}L-8 17C-13 14 -18 4 -18 -8Z`, deep); oval(c, 0, 9, 10, 7, "#A98A70"); oval(c, -4, 8, 1.6, 2, "#33291F"); oval(c, 4, 8, 1.6, 2, "#33291F");
      for (const [x, r] of [[-9, 6], [0, 7.5], [9, 6]]) oval(c, x, -15, r, r * 0.8, moss);
      gaze(c, -8.5, -3, s > 1 ? 3.3 : 4.2, fresh, deep, s, -1); gaze(c, 8.5, -3, s > 1 ? 3.3 : 4.2, fresh, deep, s, 1); if (s === 1) { blush(c, -13, 4, 3); blush(c, 13, 4, 3); }
    });
  },
  function lynx(c, s) { // Sleetra, a snow lynx with a mane of ice
    const fur = "#E9F0F5", shade2 = "#B9CCDA", ice = "#8FC6E0", clear = "#CDEBF6", ink = "#4C6273";
    const shard = (x, y, a, L, w, col) => { c.save(); c.translate(x, y); c.rotate(a); shape(c, `M${-w} 0L${-w * 0.7} ${-L * 0.7}L0 ${-L}L${w * 0.7} ${-L * 0.7}L${w} 0Z`, col); shape(c, `M0 0V${-L}L${w * 0.7} ${-L * 0.7}L${w} 0Z`, "rgba(255,255,255,0.35)"); c.restore(); };
    at(c, 0, 0, BODY[s], () => {
      line(c, "M36 -36C46 -40 48 -48 45 -54", fur, 8); oval(c, 45, -55, 5, 5, ink);
      legs(c, [-10, 34], 10, 28, shade2); shape(c, "M-26 -28C-28 -50 -14 -56 2 -54C20 -52 40 -54 41 -36C42 -22 28 -20 8 -20C-10 -20 -24 -18 -26 -28Z", fur); legs(c, [-20, 24], 11, 28, fur, shade2);
      for (const [x, y] of [[8, -44], [20, -46], [30, -40], [16, -34], [27, -31]]) oval(c, x, y, 2.8, 2, shade2);
      if (s > 2) for (const [x, a] of [[6, 0.1], [18, 0.25], [30, 0.45]]) shard(x, -50, a, 17, 4, ice);
    });
    at(c, -21 * BODY[s], -52 * BODY[s] - [0, 8, 4, 2][s], HEAD[s], () => {
      if (s > 1) { const n = s > 2 ? 13 : 7, L = s > 2 ? 36 : 23; for (let i = 0; i < n; i++) { const a = -2.5 + i * 5 / (n - 1); shard(Math.sin(a) * 8, -Math.cos(a) * 6 + 2, a, L - (i % 2) * 7, 6, i % 2 ? clear : ice); } }
      for (const m of [-1, 1]) { shape(c, `M${m * 5} -12L${m * 17} -27L${m * 18} -4Z`, fur); shape(c, `M${m * 9} -13L${m * 15.5} -21L${m * 16} -8Z`, shade2); line(c, `M${m * 17} -26l${m * 3} -8`, ink, 2.6); }
      shape(c, "M-18 -4C-18 -18 18 -18 18 -4C18 3 22 8 20 13C14 12 10 16 0 16C-10 16 -14 12 -20 13C-22 8 -18 3 -18 -4Z", fur);
      shape(c, "M-3 4H3L0 7.5Z", ink); line(c, "M-5 9.5Q-2.5 12 0 9.5Q2.5 12 5 9.5", ink, 1.4); line(c, "M0 -14v5M-5 -13v4M5 -13v4", ice, 2);
      gaze(c, -8.5, -1, s > 1 ? 3.4 : 4.4, "#67B4D8", fur, s, -1); gaze(c, 8.5, -1, s > 1 ? 3.4 : 4.4, "#67B4D8", fur, s, 1); if (s === 1) { blush(c, -13, 6, 3); blush(c, 13, 6, 3); }
    });
  },
  function badger(c, s) { // Cragmaw, a stone badger in gem armor
    const fur = "#6E6660", deep = "#4B4541", cream = "#F2E9DA", rock = "#A89A8A", lit = "#C6B9A7", gems = ["#C65D6B", "#4FA08B", "#D9A441"];
    at(c, 0, 0, BODY[s], () => {
      shape(c, "M36 -26C50 -28 56 -18 58 -10C48 -12 40 -10 34 -12Z", deep); legs(c, [-10, 32], 14, 16, deep);
      shape(c, "M-34 -16C-36 -44 -12 -52 8 -50C30 -48 46 -36 44 -18C42 -8 28 -8 8 -8C-14 -8 -32 -6 -34 -16Z", fur); legs(c, [-24, 20], 15, 16, fur);
      for (const x of [-24, 20]) for (const q of [-5, 0, 5]) shape(c, `M${x + q - 2} -4L${x + q - 3 - s} 1L${x + q + 2} 0Z`, cream);
      const plates = [[-14, -44, 13], [4, -48, 15], [22, -43, 14], [36, -31, 11]];
      for (const [x, y, r] of plates) { const h = r * [0, 0.55, 0.95, 1.5][s]; shape(c, `M${x - r} ${y + 9}L${x - r * 0.75} ${y - h * 0.45}L${x - r * 0.1} ${y - h}L${x + r * 0.7} ${y - h * 0.4}L${x + r} ${y + 10}Z`, rock); shape(c, `M${x - r} ${y + 9}L${x - r * 0.75} ${y - h * 0.45}L${x - r * 0.1} ${y - h}L${x - r * 0.05} ${y + 9}Z`, lit); }
      if (s > 1) plates.slice(0, s > 2 ? 4 : 2).forEach(([x, y, r], i) => { const q = s > 2 ? 5.6 : 4, Y = y - (s > 2 ? 3 : 0); shape(c, `M${x - q} ${Y}L${x} ${Y - q * 1.3}L${x + q} ${Y}L${x} ${Y + q * 1.3}Z`, gems[i % 3]); shape(c, `M${x - q} ${Y}L${x} ${Y - q * 1.3}L${x} ${Y}Z`, "rgba(255,255,255,0.45)"); });
    });
    at(c, -32 * BODY[s], -28 * BODY[s] - [0, 8, 4, 2][s], HEAD[s], () => {
      oval(c, -13, -13, 5, 5, deep); oval(c, 14, -13, 5, 5, deep); shape(c, "M-18 -5C-17 -19 18 -19 19 -5C19 6 10 15 -2 15C-14 15 -19 6 -18 -5Z", cream);
      shape(c, "M-16 -11C-12 -17 -6 -17 -5 -15C-4 -5 -5 5 -9 10C-16 8 -19 -2 -16 -11Z", deep); shape(c, "M17 -11C13 -17 6 -17 5 -15C4 -5 4 5 8 11C16 8 20 -2 17 -11Z", deep);
      oval(c, -1.5, 7, 4.4, 3.2, "#2E2A28"); line(c, "M-6 11Q-1.5 14.5 3 11", "#2E2A28", 1.4); if (s > 2) shape(c, "M-6 11L-4.5 16L-3 12ZM1 12L2.5 16L4 11Z", "#FFFFFF");
      if (s > 2) shape(c, "M-8 -15L-4 -25L0 -18L5 -26L8 -15Z", rock);
      gaze(c, -10, -2, s > 1 ? 3.4 : 4.2, "#E2AE55", deep, s, -1); gaze(c, 11, -2, s > 1 ? 3.4 : 4.2, "#E2AE55", deep, s, 1);
    });
  },
];
const EGG = [["#F5E3AE", "#4A5670"], ["#F3C3A6", "#C9562F"], ["#C3DDEB", "#5DA3CC"], ["#CFDFBA", "#6F9A5B"], ["#E3EEF4", "#8FC6E0"], ["#DDCFBC", "#8E7F6F"]];
function egg(c, kind) {
  const [base, mark] = EGG[kind], p = "M0 0C-24 0 -34 -16 -34 -34C-34 -58 -17 -84 0 -84C17 -84 34 -58 34 -34C34 -16 24 0 0 0Z";
  shape(c, p, base); c.save(); c.clip(new Path2D(p));
  const spots = [[-16, -18, 1], [15, -30, 1.1], [-10, -52, 0.9], [12, -66, 0.7], [20, -6, 0.7]];
  if (kind === 0) for (const [x, y, k] of spots) shape(c, `M${x + 3 * k} ${y - 10 * k}L${x - 6 * k} ${y + 2 * k}H${x}L${x - 3 * k} ${y + 11 * k}L${x + 7 * k} ${y - 2 * k}H${x + k}Z`, mark);
  if (kind === 1) for (const [x, y, k] of spots) { shape(c, `M${x} ${y - 11 * k}C${x + 9 * k} ${y - 2 * k} ${x + 8 * k} ${y + 8 * k} ${x} ${y + 9 * k}C${x - 8 * k} ${y + 8 * k} ${x - 7 * k} ${y - 1 * k} ${x} ${y - 11 * k}Z`, mark); oval(c, x, y + 4 * k, 3 * k, 4 * k, "#FBD38A"); }
  if (kind === 2) for (const y of [-14, -34, -54]) line(c, `M-40 ${y}q6.5 -9 13 0t13 0t13 0t13 0t13 0t13 0`, mark, 4);
  if (kind === 3) for (const [x, y, a] of [[-18, -12, -0.5], [10, -8, 0.5], [-4, -36, 0.1], [22, -36, 0.6], [-22, -46, -0.6], [6, -62, 0.3]]) leaf(c, x, y, 17, 7, a, mark, base);
  if (kind === 4) for (const [x, y, k] of spots) for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3 + 0.3, r = 10 * k; line(c, `M${x - Math.cos(a) * r} ${y - Math.sin(a) * r}L${x + Math.cos(a) * r} ${y + Math.sin(a) * r}`, mark, 2.6); }
  if (kind === 5) for (const [x, y, k] of spots) { shape(c, `M${x - 9 * k} ${y + 5 * k}L${x - 6 * k} ${y - 7 * k}L${x + 4 * k} ${y - 9 * k}L${x + 10 * k} ${y + 2 * k}L${x + 2 * k} ${y + 9 * k}Z`, mark); shape(c, `M${x - 6 * k} ${y - 7 * k}L${x + 4 * k} ${y - 9 * k}L${x} ${y}Z`, "#C6B9A7"); }
  const g = c.createLinearGradient(-30, -70, 34, -10); g.addColorStop(0, "rgba(255,255,255,0.35)"); g.addColorStop(0.5, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(60,60,70,0.16)"); c.fillStyle = g; c.fillRect(-40, -90, 80, 92);
  c.restore();
}
const ground = (c, d, x, y, size) => oval(c, x, y, size * (d.stage ? 0.42 : 0.28), size * 0.05, "rgba(40,48,60,0.20)");
function being(c, kind, stage, x, y, size, flat) {
  c.save(); c.translate(x, y); const k = size / 100 * [0.86, 0.9, 0.94, 0.98][stage]; c.scale(k, k);
  if (!flat) oval(c, 2, 0, stage ? 42 : 32, 5, "rgba(40,48,60,0.20)");
  if (stage) CREATURES[kind](c, stage); else egg(c, kind); c.restore();
}
// The creature stands on a layer of its own, so that iOS can move it: [middle, feet, size, tap x, y, w, h].
const STAND = { small: [81, 107, 54, 44, 54, 74, 48], medium: [88, 134, 98, 24, 34, 128, 100], large: [171, 229, 134, 81, 92, 180, 138], tall: [171, 346, 184, 56, 130, 230, 214] };
function hero(c, w, h, d) { BLINK = d.blink; const size = w / 1.8; being(c, d.kind, d.stage, w / 2, h - size * 0.1, size, true); BLINK = false; }
let TAG = THEMES[0][6];
// The valley. H is the line of the far hills, F the crest of the front grass. Grown creatures change it.
function valley(c, w, h, H, F, d, u, calm) { // calm: nothing lies behind the words at the right
  const T = THEMES[d.kind]; TAG = T[6];
  const G = d.stages.map(s => s > 2), has = [G[0], G[3], G[2], G[1], G[4], G[5]], a = -12, b = w + 12, W = b - a;
  c.fillStyle = T[0]; c.fillRect(a, 0, W, h);
  const sky = c.createLinearGradient(0, 0, 0, F); sky.addColorStop(0, T[0]); sky.addColorStop(1, T[1]); c.fillStyle = sky; c.fillRect(a, 0, W, F + 20);
  const ridge = (y, amp, f, p, col) => { c.beginPath(); c.moveTo(a, h); for (let x = a; x <= b + 4; x += 4) c.lineTo(x, y - amp * Math.sin(x / u * f + p) - amp * 0.4 * Math.sin(x / u * f * 2.3 + p * 2)); c.lineTo(b + 4, h); c.closePath(); c.fillStyle = "rgba(255,255,255,0.45)"; c.fill(); c.save(); c.translate(0, 1.4); c.fillStyle = col; c.fill(); c.restore(); };
  if (has[4]) { oval(c, w * (calm ? 0.45 : 0.72), H - 34 * u, 15 * u, 15 * u, "#FBF5E6"); oval(c, w * (calm ? 0.45 : 0.72) + 6 * u, H - 38 * u, 13 * u, 13 * u, T[1]); }
  if (has[5]) for (const [x, y, q] of [[0.1, 44, 46], [0.27, 32, 38], [0.93, 40, 48]].slice(0, calm ? 2 : 3)) {
    const X = w * x, Y = H - y * u, Q = q * u; shape(c, `M${X - Q} ${H + 24 * u}L${X} ${Y}L${X + Q} ${H + 24 * u}Z`, "#C3CDCB");
    const t = 0.3, D = (H + 24 * u - Y) * t; shape(c, `M${X} ${Y}L${X + Q * t} ${Y + D}L${X + Q * t * 0.4} ${Y + D * 0.72}L${X} ${Y + D * 1.1}L${X - Q * t * 0.45} ${Y + D * 0.75}L${X - Q * t} ${Y + D}Z`, "#FBFBF7");
  }
  if (has[0]) for (const [x, y, q] of [[0.14, 34, 1], [calm ? 0.33 : 0.86, calm ? 44 : 14, 0.8]]) for (const [m, n, r] of [[-13, 0, 6], [-4, -4, 9], [7, -2, 7.5], [15, 1, 5]]) oval(c, w * x + m * q * u, H - y * u + n * q * u, r * q * u, r * q * u * 0.85, "#FFFFFF");
  ridge(H, 9 * u, 0.021, 0.6, T[2]); ridge(H + (F - H) * 0.42, 8 * u, 0.026, 3.4, T[3]);
  if (has[2]) { const y = H + (F - H) * 0.8; oval(c, w * (calm ? 0.41 : 0.83), y, 50 * u, 9 * u, "#DDE8E2"); oval(c, w * (calm ? 0.41 : 0.83), y + 1, 47 * u, 7.6 * u, "#A9CACD"); line(c, `M${w * (calm ? 0.36 : 0.77)} ${y}h${16 * u}M${w * (calm ? 0.45 : 0.86)} ${y + 3 * u}h${11 * u}`, "#CFE2E1", 1.4 * u); }
  if (has[1]) for (const [x, y, q] of [[0.05, 0.6, 1.1], [0.13, 0.72, 0.85], [0.21, 0.62, 0.7], [0.95, 0.5, 0.9]]) { const X = w * x, Y = H + (F - H) * y; line(c, `M${X} ${Y + 6 * u}V${Y - 16 * q * u}`, "#8B7A66", 2 * u); oval(c, X, Y - 22 * q * u, 9 * q * u, 14 * q * u, "#7E9D80"); oval(c, X - 2 * u, Y - 25 * q * u, 5.5 * q * u, 9 * q * u, "#92AE90"); }
  c.beginPath(); c.moveTo(a, h); c.lineTo(a, F + 12 * u); c.bezierCurveTo(w * 0.25, F - 7 * u, w * 0.7, F - 7 * u, b, F + 10 * u); c.lineTo(b, h); c.closePath(); c.fillStyle = "rgba(255,255,255,0.5)"; c.fill();
  c.save(); c.translate(0, 1.6); const g = c.createLinearGradient(0, F, 0, h); g.addColorStop(0, T[4]); g.addColorStop(1, T[5]); c.fillStyle = g; c.fill(); c.restore();
  if (has[3]) for (const x of (calm ? [0.06, 0.45] : [0.08, 0.24, 0.9])) { const X = w * x, Y = F + 9 * u; line(c, `M${X} ${Y}V${Y - 17 * u}`, "#7A5B4B", 1.6 * u); oval(c, X, Y - 20 * u, 9 * u, 9 * u, "rgba(255,226,150,0.4)"); c.fillStyle = "#FBE3A2"; c.beginPath(); c.roundRect(X - 3.5 * u, Y - 25 * u, 7 * u, 9 * u, 2 * u); c.fill(); line(c, `M${X - 4 * u} ${Y - 25 * u}h${8 * u}`, "#7A5B4B", 1.8 * u); }
  c.seed(7); let t = ""; for (let i = 0; i < w * h / 4200; i++) { const x = a + c.random() * W, y = F + 14 * u + c.random() * (h - F - 14 * u) * 0.45; t += `M${x} ${y}l-1.6 -4M${x + 1.4} ${y}l0.3 -5M${x + 2.8} ${y}l2 -3.6`; } line(c, t, TAG + "38", 1);
}

const say = (c, s, x, y, size, max, o = {}) => { c.fillStyle = o.color ?? INK; c.textAlign = o.align ?? "left"; c.textBaseline = "alphabetic"; c.font = `${o.weight ?? 600} ${size}px ui-rounded`; if (s) c.fillText(s, x, y, max); };
function tag(c, s, x, y, w, h, size) {
  c.fillStyle = "rgba(38,51,46,0.16)"; c.beginPath(); c.roundRect(x, y + 1.5, w, h, h / 2); c.fill();
  c.fillStyle = TAG; c.beginPath(); c.roundRect(x, y, w, h, h / 2); c.fill(); say(c, s, x + w / 2, y + h / 2 + size * 0.35, size, w - 18, { align: "center", color: "#FBF8F0" });
}
const arrows = (c, l, r, y) => { for (const [x, k] of [[l, 1], [r, -1]]) { oval(c, x, y, 14, 14, "rgba(255,255,255,0.82)"); line(c, `M${x + 2.5 * k} ${y - 5.5}L${x - 3 * k} ${y}L${x + 2.5 * k} ${y + 5.5}`, INK, 2.4); } };
function berries(c, d, x, y, step, r) {
  for (let i = 0; i < d.need; i++) { const X = x + (i - (d.need - 1) / 2) * step, on = i < d.have; oval(c, X, y, r, r, on ? "#B4574B" : "rgba(255,255,255,0.55)"); if (on) { oval(c, X - r * 0.3, y - r * 0.3, r * 0.28, r * 0.28, "#EBB9A8"); leaf(c, X, y - r * 0.8, r * 1.1, r * 0.6, 0.7, "#5F8065"); } }
}
function week(c, d, x, y, step, r, letters) {
  d.week.forEach((n, i) => { const X = x + r + i * step; oval(c, X, y, r, r, n ? TAG : "rgba(255,255,255,0.6)"); if (i === d.today) { c.strokeStyle = TAG; c.lineWidth = 1.6; c.beginPath(); c.arc(X, y, r + 2.2, 0, TAU); c.stroke(); } if (letters) say(c, d.letters[i], X, y + 4, 11, 14, { align: "center", color: n ? "#FBF8F0" : INK }); });
}
function family(c, d, x0, x1, y, size) {
  d.stages.forEach((s, i) => { const x = x0 + (x1 - x0) * i / 5; being(c, i, s, x, y, size, false); if (i === d.kind) { c.fillStyle = TAG; c.beginPath(); c.roundRect(x - 7, y + 6, 14, 3, 1.5); c.fill(); } });
}

function large(c, w, h, d) {
  valley(c, w, h, 146, 208, d, 1);
  say(c, d.name, 20, 46, 28, 220, { weight: 700 }); say(c, d.line, 20, 67, 15, 230); say(c, d.undo, w - 20, 40, 14, 60, { align: "right" });
  ground(c, d, w / 2, 229, 134); if (d.phase === "choose") arrows(c, 46, w - 46, 180);
  berries(c, d, w / 2, 245, 14, 4.4); family(c, d, 38, w - 38, 288, 36);
  say(c, d.weekLine, 20, 318, 13, 150); week(c, d, 20, 333, 21, 8, true); tag(c, d.button, w - 156, 306, 140, 38, 16);
}
function medium(c, w, h, d) {
  valley(c, w, h, 62, 106, d, 0.8, true);
  ground(c, d, 88, 134, 98); if (d.phase === "choose") arrows(c, 34, 142, 92); else berries(c, d, 88, 148, 11, 3.5);
  const x = 184; say(c, d.name, x, 36, 22, 94, { weight: 700 }); say(c, d.line, x, 55, 14, w - x - 16); say(c, d.undo, w - 16, 34, 13, 44, { align: "right" });
  say(c, d.weekLine, x, 78, 13, w - x - 16); week(c, d, x, 91, 19, 5.4, false); tag(c, d.button, x, 108, w - x - 16, 38, 15);
}
function small(c, w, h, d) {
  valley(c, w, h, 74, 94, d, 0.62);
  say(c, d.name, 16, 33, 20, 128, { weight: 700 }); say(c, d.line, 16, 50, 13, 126);
  ground(c, d, w / 2, 107, 54); if (d.phase === "choose") arrows(c, 34, w - 34, 82);
  tag(c, d.button, 16, 113, w - 32, 34, 15);
}
function tall(c, w, h, d) {
  valley(c, w, h, 214, 312, d, 1.35);
  say(c, d.name, 20, 52, 34, 220, { weight: 700 }); say(c, d.line, 20, 76, 17, 240); say(c, d.undo, w - 20, 44, 15, 60, { align: "right" });
  ground(c, d, w / 2, 346, 184); if (d.phase === "choose") arrows(c, 42, w - 42, 262);
  berries(c, d, w / 2, 372, 18, 5.6); family(c, d, 40, w - 40, 440, 48);
  say(c, d.weekLine, 20, 499, 14, 150); week(c, d, 20, 519, 21, 8.4, true); tag(c, d.button, w - 160, 492, 144, 42, 17);
}
function places(frame, d) {
  const L = { small: [[12, 60], [106, 60], [12, 106, 138, 44]], medium: [[12, 70], [120, 70], [184, 104, 146, 46], [286, 8]], large: [[24, 158], [274, 158], [182, 302, 148, 46], [282, 12]], tall: [[20, 240], [278, 240], [178, 490, 152, 46], [282, 16]] }[frame];
  const box = (name, [x, y, w = 44, h = 44]) => ({ name, x, y, w, h });
  const [x, y, q, ...tap] = STAND[frame], out = [box("main", L[2]), box("art", [x - q * 0.9, y - q * 1.4, q * 1.8, q * 1.5])];
  if (d.phase !== "choose") out.push(box("pet", tap)); if (d.phase === "choose") out.push(box("back", L[0]), box("ahead", L[1])); if (L[3] && d.undo) out.push(box("undo", L[3]));
  return out;
}

;return { GROUND, hero, small, medium, large, tall, front, places };
  })();
  // The nearest frame, centered in this size. On a wider device a few points of ground show at its sides.
  const fit = (w, h) => {
    const [name, W, H] = w > 1.5 * h ? ["medium", 342, 162] : h > 1.3 * w ? ["tall", 342, 554] : w < 250 ? ["small", 162, 162] : ["large", 342, 358];
    const k = Math.min(w / W, h / H);
    return { name, W, H, k, left: (w - W * k) / 2, top: (h - H * k) / 2 };
  };
  return {
    GROUND: art.GROUND,
    hero: art.hero,
    picture(c, w, h, d) {
      const { name, W, H, k, left, top } = fit(w, h);
      c.fillStyle = art.GROUND;
      c.fillRect(0, 0, w, h);
      c.transform(k, 0, 0, k, left, top);
      art[name](c, W, H, d);
    },
    front(c, w, h, d) {
      const { name, k, left, top } = fit(w, h);
      c.transform(k, 0, 0, k, left, top);
      art.front(c, name, d);
    },
    places(ctx, d) {
      const { name, k, left, top } = fit(ctx.width, ctx.height);
      return art.places(name, d).map(({ x, y, w, h, ...rest }) => ({ ...rest, offset: { x: left + x * k, y: top + y * k }, width: w * k, height: h * k }));
    },
  };
})();

const NAMES = ["Voltara", "Cindrel", "Rivuin", "Fernox", "Sleetra", "Cragmaw"];
const GIFTS = ["Brought the clouds", "Brought the lamps", "Brought the lake", "Brought the trees", "Brought the moon", "Brought the peaks"];
const STEPS = [0, 1, 6, 15]; // workouts to hatch, evolve, and grow up
const TEN = 600000; // the creature takes another pose every 10 minutes, and at each tap
const POSES = [{ x: 0, y: 0, turn: 0, scale: 1 }, { x: -3, y: -4, turn: -4, scale: 1.03 }, { x: 0, y: 1, turn: 0, scale: 0.98, blink: true }, { x: 3, y: -3, turn: 4, scale: 1.02 }];
const settingsOf = ctx => ctx.settings ?? Object.fromEntries(Object.entries(widget.settings).map(([key, s]) => [key, s.default]));
const stageOf = n => (n >= STEPS[3] ? 3 : n >= STEPS[2] ? 2 : n >= STEPS[1] ? 1 : 0);
const plural = n => n + (n === 1 ? " workout" : " workouts");
const nextEgg = fed => Math.max(0, fed.findIndex(n => n < STEPS[3]));
const snapshot = s => ({ hero: s.hero, egg: s.egg, raised: [...s.raised], log: { ...s.log } });

function view(ctx) {
  const s = ctx.state, fed = s.raised, kind = s.hero ?? s.egg, n = fed[kind], stage = stageOf(n);
  const phase = fed.every(x => x >= STEPS[3]) ? "all" : s.hero === null ? "choose" : stage === 3 ? "grown" : "grow";
  const left = stage < 3 ? STEPS[stage + 1] - n : 0;
  const day = dayOf(ctx.now, ctx.timeZone), today = (((day + 3) % 7) + 7) % 7, monday = day - today;
  const week = Array.from({ length: 7 }, (_, i) => (s.log[monday + i] ? 1 : 0));
  const total = Array.from({ length: 7 }, (_, i) => s.log[monday + i] ?? 0).reduce((a, b) => a + b, 0);
  return {
    phase, kind, stage, name: NAMES[kind],
    line: { all: "All six are home", choose: "Choose your egg", grown: GIFTS[kind], grow: plural(left) + (stage ? " to evolve" : " to hatch") }[phase],
    have: stage < 3 ? n - STEPS[stage] : 0, need: stage < 3 ? STEPS[stage + 1] - STEPS[stage] : 0,
    stages: fed.map(stageOf), week, today, letters: ["M", "T", "W", "T", "F", "S", "S"],
    weekLine: total + (total > settingsOf(ctx).weeklyGoal ? "" : " of " + settingsOf(ctx).weeklyGoal) + " this week",
    button: { all: "New season", choose: "Choose", grown: "Next egg", grow: "Log workout" }[phase],
    undo: s.before ? "Undo" : "", largeText: ctx.largeText,
  };
}

widget = {
  layout: 2,
  largeText: true,
  settings: { weeklyGoal: { title: "Weekly goal", type: "number", min: 1, max: 14, step: 1, default: 3 } },
  initialState: { hero: null, egg: 0, raised: [0, 0, 0, 0, 0, 0], log: {}, before: null, hop: 0 },
  refreshMinutes: 180,
  render(ctx) {
    const d = view(ctx), n = (Math.floor(ctx.now / TEN) + ctx.state.hop) % 4, pose = POSES[n];
    const look = { kind: d.kind, stage: d.stage, blink: !!pose.blink };
    const DO = { all: ["season", "New season"], choose: ["choose", "Choose this egg"], grown: ["next", "Next egg"], grow: ["feed", "Log workout"] }[d.phase];
    const ACT = { main: DO, back: ["browse", "Previous egg", { by: -1 }], ahead: ["browse", "Next egg", { by: 1 }], undo: ["undo", "Undo"], pet: ["pet", "Play with " + d.name] };
    const all = places(ctx, d), spot = all.find(p => p.name === "art");
    return ZStack({ align: "topLeading", fullBleed: true, containerBackground: THEMES[d.kind][ctx.family === "extraWide" ? 5 : 0] },
      Canvas({ key: JSON.stringify(d), label: d.name + ", " + ["egg", "hatchling", "evolved", "fully grown"][d.stage] + ". " + d.line + ". " + d.weekLine }, (c, w, h) => picture(c, w, h, d)),
      Canvas({ key: "hero" + JSON.stringify(look), width: spot.width, height: spot.height, rotation: pose.turn, scale: pose.scale, offset: { x: spot.offset.x + pose.x, y: spot.offset.y + pose.y }, animation: { curve: "bouncy", duration: 0.9, value: n } }, (c, w, h) => hero(c, w, h, look)),
      all.filter(p => p.name !== "art").map(({ name, offset, width, height }) =>
        Button({ action: ACT[name][0], args: ACT[name][2] ?? {}, label: ACT[name][1], offset }, Rectangle({ fill: "clear", width, height }))));
  },
  extraWide: ctx => widget.render(ctx),
  timeline: ctx => [...Array.from({ length: 40 }, (_, i) => ({ at: (Math.floor(ctx.now / TEN) + 1 + i) * TEN })), ...midnights(ctx.now)].sort((a, b) => a.at - b.at),
  lockScreen: {
    circular: ctx => { const d = view(ctx), goal = settingsOf(ctx).weeklyGoal, n = parseInt(d.weekLine, 10); return Gauge({ value: Math.min(n, goal), max: goal, valueLabel: String(n), label: "Workouts", style: "circularCapacity" }); },
    rectangular: ctx => { const d = view(ctx); return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
      Text(d.name, { font: 15, weight: "semibold", lineLimit: 1 }), Text(d.line, { font: 15, lineLimit: 1, minScale: 0.7 }), Text(d.weekLine, { font: 15, lineLimit: 1, color: "secondary" })); },
    inline: ctx => Text("Workouts: " + view(ctx).weekLine.replace(" this week", "")),
  },
  control: ctx => ({ title: "Log workout", value: view(ctx).weekLine.replace(" this week", ""), icon: "barbell", action: "feed" }),
  leftOut: { small: ["undo"] },
  actions: {
    pet(ctx) { ctx.state.hop += 1; },
    browse(ctx, args) {
      const s = ctx.state; if (s.hero !== null) return;
      let p = s.egg; for (let i = 0; i < 6; i++) { p = (p + (args?.by ?? 1) + 6) % 6; if (s.raised[p] < STEPS[3]) break; }
      s.egg = p;
    },
    choose(ctx) { const s = ctx.state; s.before = snapshot(s); s.hero = s.egg; },
    feed(ctx) { // also from Control Center, so it works in every phase
      const s = ctx.state; s.before = snapshot(s);
      const day = dayOf(ctx.now, ctx.timeZone); s.log[day] = (s.log[day] ?? 0) + 1; s.hop += 1;
      for (const k of Object.keys(s.log)) if (Number(k) < day - 60) delete s.log[k];
      if (s.raised.every(n => n >= STEPS[3])) return;
      if (s.hero === null) s.hero = s.egg;
      else if (s.raised[s.hero] >= STEPS[3]) s.hero = s.egg = nextEgg(s.raised);
      s.raised[s.hero] += 1;
    },
    next(ctx) { const s = ctx.state; s.before = snapshot(s); s.hero = null; s.egg = nextEgg(s.raised); },
    season(ctx) { const s = ctx.state; s.before = snapshot(s); s.raised = [0, 0, 0, 0, 0, 0]; s.hero = null; s.egg = 0; },
    undo(ctx) { const s = ctx.state; if (s.before) Object.assign(s, s.before, { before: null }); },
  },
};

// PARTS: check.mjs adds all from here to the end. Leave it out when you copy this file.
function __parts() {
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
if (typeof when === "number" && Math.abs(when) < 1e7) return when;
const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
if (isNaN(date)) return NaN;
for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
return dayAt(p.year, p.month, p.day);
};
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });
for (const [name, part] of Object.entries({ dayOf, midnights })) globalThis[name] ??= part;
}
// END OF PARTS

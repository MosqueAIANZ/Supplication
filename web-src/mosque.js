// The Mosque of Ibn Azhar and Naseem: a covered prayer hall with a dome, chandeliers, mihrab, minbar,
// a wall clock and a live prayer time display. Everything is drawn here; no pictures are loaded.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { makeOutside } from "./outside.js";

export const PITCH = .72;                                 // from one man to the next: the rows stand shoulder to shoulder
export const DOOR_Z = 3.3;
export const FRONT = 20;                                  // the wall with the main entrance
const W = 7.6, BACK = -5.2, H = 6.2, DOME = 3.5, DOME_Z = .2;
export const MINBAR = [2.55, -4.35, 1.12];
const GOLD = "#c79a45";

function canvas(w, h, draw, repeat) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
}
const star = (g, x, y, r, inner, n = 8, turn = 0) => { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n + turn, q = i % 2 ? inner : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); };

// Eight pointed star and cross tiles
function tiles(g, w, h, base, light, line, cell = 128) {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let y = 0; y <= h; y += cell) for (let x = 0; x <= w; x += cell) {
    star(g, x + cell / 2, y + cell / 2, cell * .46, cell * .33, 8, Math.PI / 8); g.fillStyle = light; g.fill(); g.lineWidth = cell * .03; g.strokeStyle = line; g.stroke();
    star(g, x + cell / 2, y + cell / 2, cell * .27, cell * .16, 8); g.fillStyle = base; g.fill(); g.stroke();
    g.beginPath(); g.arc(x + cell / 2, y + cell / 2, cell * .07, 0, 7); g.fillStyle = line; g.fill();
    star(g, x, y, cell * .2, cell * .1, 4, 0); g.fillStyle = light; g.fill(); g.stroke();
  }
}
function marble(g, w, h, base, vein, seed = 1) {
  g.fillStyle = base; g.fillRect(0, 0, w, h); let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 26; i++) { let x = rnd() * w, y = rnd() * h, a = .6 + rnd() * .5; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 40; k++) { a += (rnd() - .5) * .5; x += Math.cos(a) * w / 50; y += Math.sin(a) * h / 50; g.lineTo(x, y); } g.strokeStyle = vein; g.globalAlpha = .05 + rnd() * .14; g.lineWidth = .5 + rnd() * 3; g.stroke(); }
  g.globalAlpha = 1;
}
// A line drawn three times, lit from above and dark below, so that it looks carved or embroidered
function raised(g, path, width, face, light, dark) {
  for (const [colour, dx, dy, w] of [[dark, width * .22, width * .3, 1.1], [light, -width * .16, -width * .22, 1], [face, 0, 0, .82]]) { g.save(); g.translate(dx, dy); g.lineWidth = width * w; g.strokeStyle = colour; path(); g.stroke(); g.restore(); }
}
// Interlaced eight fold strapwork with a rosette in every star
function girih(g, w, h, cell, ground, face, light, dark, accent) {
  g.fillStyle = ground; g.fillRect(0, 0, w, h); g.lineJoin = "round"; const R = cell * .5;
  for (let y = 0; y <= h; y += cell) for (let x = 0; x <= w; x += cell) {
    const X = x + cell / 2, Y = y + cell / 2;
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + Math.PI / 8; g.save(); g.translate(X, Y); g.rotate(a); const petal = () => { g.beginPath(); g.moveTo(R * .1, 0); g.quadraticCurveTo(R * .27, -R * .13, R * .46, 0); g.quadraticCurveTo(R * .27, R * .13, R * .1, 0); }; petal(); g.fillStyle = k % 2 ? accent : face; g.fill(); raised(g, petal, cell * .012, light, light, dark); g.restore(); }
    raised(g, () => star(g, X, Y, R * .72, R * .53, 8), cell * .045, face, light, dark);
    raised(g, () => { g.beginPath(); for (const t of [0, Math.PI / 4]) for (let k = 0; k <= 4; k++) { const a = k * Math.PI / 2 + t; g[k ? "lineTo" : "moveTo"](X + Math.cos(a) * R, Y + Math.sin(a) * R); } }, cell * .04, face, light, dark);
    raised(g, () => star(g, x, y, R * .33, R * .16, 4, Math.PI / 4), cell * .03, face, light, dark);
    g.beginPath(); g.arc(X, Y, cell * .035, 0, 7); g.fillStyle = accent; g.fill();
  }
}
// A flowering vine along a straight border
function vine(g, x0, y0, x1, y1, size, stem, leaf, flower) {
  const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(L / (size * 1.9))), step = L / n; g.save(); g.translate(x0, y0); g.rotate(Math.atan2(y1 - y0, x1 - x0));
  g.strokeStyle = stem; g.lineWidth = size * .1; g.beginPath(); g.moveTo(0, 0); for (let i = 0; i < n; i++) g.quadraticCurveTo((i + .5) * step, i % 2 ? size * .75 : -size * .75, (i + 1) * step, 0); g.stroke();
  for (let i = 0; i < n; i++) { const d = i % 2 ? 1 : -1, x = (i + .5) * step; for (const t of [-1, 1]) { g.fillStyle = leaf; g.beginPath(); g.ellipse(x + t * step * .3, d * size * .02, size * .22, size * .09, t * d * .7, 0, 7); g.fill(); } g.fillStyle = flower; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; g.beginPath(); g.arc(x + Math.cos(a) * size * .13, -d * size * .1 + Math.sin(a) * size * .13, size * .09, 0, 7); g.fill(); } g.fillStyle = stem; g.beginPath(); g.arc(x, -d * size * .1, size * .07, 0, 7); g.fill(); }
  g.restore();
}
// Honeycomb vaulting: rows of small pointed hollows, each shaded as if lit from below
function muqarnas(g, w, h, rows, across, top = "#dfe9ff", low = "#224590") {
  const mix = (a, b, t) => "#" + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
  const H = h / rows, cw = w / across; g.fillStyle = low; g.fillRect(0, 0, w, h);
  for (let r = 0; r < rows; r++) for (let i = -1; i <= across; i++) {
    const x = (i + (r % 2 ? .5 : 0)) * cw, y = r * H, t = r / Math.max(1, rows - 1), base = mix(top, low, t);
    const cell = () => { g.beginPath(); g.moveTo(x, y + H * 1.25); g.lineTo(x, y + H * .62); g.quadraticCurveTo(x + cw * .06, y + H * .24, x + cw / 2, y); g.quadraticCurveTo(x + cw * .94, y + H * .24, x + cw, y + H * .62); g.lineTo(x + cw, y + H * 1.25); g.closePath(); };
    const l = g.createLinearGradient(x, 0, x + cw, 0); l.addColorStop(0, mix(base, "#1b120a", .62)); l.addColorStop(.42, mix(base, "#ffffff", .2)); l.addColorStop(.58, mix(base, "#ffffff", .28)); l.addColorStop(1, mix(base, "#1b120a", .5)); cell(); g.fillStyle = l; g.fill();
    const d = g.createLinearGradient(0, y, 0, y + H * 1.2); d.addColorStop(0, "rgba(15,8,3,.62)"); d.addColorStop(.55, "rgba(15,8,3,.08)"); d.addColorStop(1, "rgba(255,235,190,.18)"); cell(); g.fillStyle = d; g.fill();
    g.lineWidth = Math.max(2, cw * .05); g.strokeStyle = "#d9ad58"; cell(); g.stroke(); star(g, x + cw / 2, y + H * .66, cw * .13, cw * .06); g.fillStyle = "#f7dd9c"; g.fill();
  }
}
// Velvet: soft brushed patches where the pile leans, and the fine grain of the pile itself
function pile(g, w, h, strength, grain) {
  const q = 8, small = document.createElement("canvas"); small.width = w / q; small.height = h / q; const s = small.getContext("2d");
  for (let i = 0; i < 46; i++) { const x = Math.random() * w / q, y = Math.random() * h / q, r = (.06 + Math.random() * .2) * w / q; for (const ox of [-w / q, 0, w / q]) for (const oy of [-h / q, 0, h / q]) { const c = s.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r); const l = i % 2 ? "150,185,255" : "0,4,24"; c.addColorStop(0, `rgba(${l},${strength})`); c.addColorStop(1, `rgba(${l},0)`); s.fillStyle = c; s.fillRect(x + ox - r, y + oy - r, r * 2, r * 2); } }
  g.imageSmoothingQuality = "high"; g.drawImage(small, 0, 0, w, h);
  const d = g.getImageData(0, 0, w, h); for (let i = 0; i < d.data.length; i += 4) { const n = (Math.random() - .5) * grain; d.data[i] += n; d.data[i + 1] += n; d.data[i + 2] += n * 1.3; } g.putImageData(d, 0, 0);
}
const nicheLine = (g, w, h, m, top, foot) => { g.beginPath(); g.moveTo(m, h - foot); g.lineTo(m, h * .37); g.bezierCurveTo(m, h * .24, w * .36, h * .2, w / 2, top); g.bezierCurveTo(w * .64, h * .2, w - m, h * .24, w - m, h * .37); g.lineTo(w - m, h - foot); g.closePath(); };
// The wall to wall carpet: navy velvet with a quiet woven arch for every place
function carpet(g, w, h) {
  g.fillStyle = "#0b1f4e"; g.fillRect(0, 0, w, h);
  nicheLine(g, w, h, w * .1, h * .08, h * .05); g.fillStyle = "#102a66"; g.fill(); g.lineWidth = w * .012; g.strokeStyle = "#b8944f"; g.stroke(); nicheLine(g, w, h, w * .15, h * .115, h * .07); g.lineWidth = w * .006; g.strokeStyle = "#5f7fc0"; g.stroke();
  for (const x of [0, w]) { star(g, x, h * .1, w * .13, w * .06); g.fillStyle = "#b8944f"; g.fill(); star(g, x, h * .1, w * .08, w * .04); g.fillStyle = "#0b1f4e"; g.fill(); }
  g.globalAlpha = .5; for (let y = h * .34; y < h * .9; y += h * .085) for (let k = 0; k < 4; k++) { const x = w * (.26 + k * .16); star(g, x, y + (k % 2) * h * .042, w * .03, w * .013); g.fillStyle = "#3d62b0"; g.fill(); } g.globalAlpha = 1;
  g.fillStyle = "#c9a35a"; g.fillRect(0, h * .966, w, h * .008); g.fillRect(0, h * .99, w, h * .004); vine(g, 0, h * .982, w, h * .982, w * .04, "#8fa9dd", "#5f7fc0", "#e6cf97");
  pile(g, w, h, .1, 13);
}
// A man's own prayer mat: royal blue velvet embroidered in gold and cream
function prayerMat(g, w, h, imam) {
  const gold = "#d9b266", pale = "#f3e3b8", deep = "#0f2a75", body = imam ? "#1b3fae" : "#1c46b4";
  g.fillStyle = body; g.fillRect(0, 0, w, h);
  g.fillStyle = deep; g.fillRect(w * .035, w * .035, w * .93, h - w * .07); g.fillStyle = body; g.fillRect(w * .145, w * .145, w * .71, h - w * .29);
  for (const [m, l] of [[.035, .009], [.05, .004], [.132, .004], [.147, .009]]) raised(g, () => { g.beginPath(); g.rect(w * m, w * m, w * (1 - 2 * m), h - w * 2 * m); }, w * l, gold, pale, "#07153f");
  const c = w * .09, e = h - c; for (const [a, b, x, y] of [[c, c, w - c, c], [c, e, w - c, e], [c, c, c, e], [w - c, c, w - c, e]]) vine(g, a, b, x, y, w * .07, gold, "#7fa0ee", pale);
  for (const x of [c, w - c]) for (const y of [c, e]) { star(g, x, y, w * .05, w * .028); g.fillStyle = gold; g.fill(); star(g, x, y, w * .025, w * .012); g.fillStyle = deep; g.fill(); }
  // the niche, its columns and hanging lamp
  g.save(); g.beginPath(); g.rect(w * .155, w * .155, w * .69, h - w * .31); g.clip();
  g.globalAlpha = .75; for (const s of [0, 1]) for (let k = 0; k < 3; k++) { const x = s ? w * (.82 - k * .1) : w * (.18 + k * .1), y = h * (.11 + k * .016); star(g, x, y, w * .035, w * .017, 6); g.fillStyle = k % 2 ? pale : gold; g.fill(); } g.globalAlpha = 1;
  nicheLine(g, w, h, w * .2, h * .1, h * .115); const l = g.createLinearGradient(0, h * .1, 0, h * .9); l.addColorStop(0, "#0d2468"); l.addColorStop(1, "#173b9c"); g.fillStyle = l; g.fill();
  raised(g, () => nicheLine(g, w, h, w * .2, h * .1, h * .115), w * .016, gold, pale, "#07153f"); raised(g, () => nicheLine(g, w, h, w * .235, h * .125, h * .13), w * .006, pale, pale, "#07153f"); g.restore();
  const X = w / 2; raised(g, () => { g.beginPath(); g.moveTo(X, h * .13); g.lineTo(X, h * .215); }, w * .007, gold, pale, "#07153f");
  const lamp = () => { g.beginPath(); g.moveTo(X - w * .055, h * .215); g.lineTo(X + w * .055, h * .215); g.lineTo(X + w * .03, h * .24); g.quadraticCurveTo(X + w * .1, h * .262, X + w * .045, h * .292); g.lineTo(X + w * .06, h * .305); g.lineTo(X - w * .06, h * .305); g.lineTo(X - w * .045, h * .292); g.quadraticCurveTo(X - w * .1, h * .262, X - w * .03, h * .24); g.closePath(); }; lamp(); g.fillStyle = gold; g.fill(); raised(g, lamp, w * .007, pale, pale, "#07153f"); star(g, X, h * .265, w * .028, w * .013); g.fillStyle = deep; g.fill();
  const Y = h * .545; for (const [r, n, col] of [[.2, 16, gold], [.175, 16, deep], [.15, 8, gold], [.115, 8, "#1c46b4"], [.07, 8, pale], [.035, 8, deep]]) { star(g, X, Y, w * r, w * r * .72, n); g.fillStyle = col; g.fill(); }
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; g.save(); g.translate(X + Math.cos(a) * w * .24, Y + Math.sin(a) * w * .24); g.rotate(a); g.beginPath(); g.moveTo(-w * .03, 0); g.quadraticCurveTo(0, -w * .035, w * .045, 0); g.quadraticCurveTo(0, w * .035, -w * .03, 0); g.fillStyle = k % 2 ? gold : pale; g.fill(); g.restore(); }
  for (const y of [.4, .7, .8]) for (const s of [-1, 1]) { const x = X + s * w * .17; star(g, x, h * y, w * .032, w * .014, 6); g.fillStyle = gold; g.fill(); } vine(g, w * .26, h * .855, w * .74, h * .855, w * .06, gold, "#7fa0ee", pale);
  if (imam) for (const y of [.36, .74]) vine(g, w * .27, h * y, w * .73, h * y, w * .05, gold, "#7fa0ee", pale);
  pile(g, w, h, .13, 15);
}
const archShape = (w, h, point = .62) => { const s = new THREE.Shape(), r = w / 2; s.moveTo(-r, 0); s.lineTo(-r, h); s.bezierCurveTo(-r, h + r * .75, -r * .45, h + r * (.72 + point * .5), 0, h + r * (.9 + point)); s.bezierCurveTo(r * .45, h + r * (.72 + point * .5), r, h + r * .75, r, h); s.lineTo(r, 0); return s; };
const outline = (w, h, x = 0, y = 0) => new THREE.Path(archShape(w, h).getPoints(20).map(p => new THREE.Vector2(p.x + x, p.y + y)));

export function makeMosque(scene, verses, spots) {
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: .8, ...o });
  const gold = std({ color: "#d6a448", metalness: 1, roughness: .26 }), wood = std({ color: "#5a3420", roughness: .55 }), darkWood = std({ color: "#3a2013", roughness: .6 });
  const same = (map, o) => { const t = map.clone(); t.colorSpace = THREE.NoColorSpace; return { map, bumpMap: t, ...o }; };   // the drawing also gives the relief
  const plaster = std({ color: "#86a8e2", roughness: .9 }), stone = std({ map: canvas(512, 512, (g, w, h) => marble(g, w, h, "#4a78c8", "#cfdffa", 7), [1, 1]), roughness: .35 });
  const add = (geo, mat, x = 0, y = 0, z = 0, cast = false) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.receiveShadow = true; o.castShadow = cast; scene.add(o); return o; };
  const merged = (parts, mat, cast) => add(mergeGeometries(parts.map(g => g.index ? g.toNonIndexed() : g)), mat, 0, 0, 0, cast);
  const at = (geo, x, y, z, ry = 0) => { geo.rotateY(ry); geo.translate(x, y, z); return geo; };

  // Polished marble floor with an inlaid border, and velvet carpet between the columns
  const floorMap = canvas(1024, 1024, (g, w, h) => { marble(g, w, h, "#d5dff0", "#5d7db8", 3); g.strokeStyle = "rgba(48,78,140,.4)"; g.lineWidth = 3; for (let k = 0; k <= 2; k++) { g.beginPath(); g.moveTo(k * w / 2, 0); g.lineTo(k * w / 2, h); g.moveTo(0, k * h / 2); g.lineTo(w, k * h / 2); g.stroke(); } for (const x of [0, w / 2, w]) for (const y of [0, h / 2, h]) { star(g, x, y, 58, 34); g.fillStyle = "#1b3774"; g.fill(); star(g, x, y, 34, 18); g.fillStyle = "#c9a052"; g.fill(); } }, [6, 7]);
  add(new THREE.PlaneGeometry(W * 2, FRONT - BACK).rotateX(-Math.PI / 2), std({ map: floorMap, roughness: .13, metalness: .05, envMapIntensity: 1.6 }), 0, 0, (FRONT + BACK) / 2);
  const velvet = (map, bump, o) => new THREE.MeshPhysicalMaterial({ ...same(map, { bumpScale: bump }), roughness: 1, sheen: 1, sheenRoughness: .42, sheenColor: new THREE.Color("#2c4fb8"), envMapIntensity: .5, ...o });
  // rows end 0.62 behind each line of men; the pattern repeats every 1.75
  const near = 3.15 + .62, far = near - 1.75 * 5 + .3, CW = PITCH * 14.5;
  const rug = canvas(512, 974, carpet, [14.5, (near - far) / 1.75]); rug.offset.x = .25; const rug2 = rug.clone(); rug2.repeat.set(14.5, 8);
  add(new THREE.PlaneGeometry(CW, near - far).rotateX(-Math.PI / 2), velvet(rug, 1.2), 0, .005, (near + far) / 2);
  add(new THREE.PlaneGeometry(CW, 14).rotateX(-Math.PI / 2), velvet(rug2, 1.2), 0, .005, near + 7);
  const edging = canvas(1024, 128, (g, w, h) => { g.fillStyle = "#0a1a45"; g.fillRect(0, 0, w, h); for (const y of [8, h - 16]) { g.fillStyle = "#c9a35a"; g.fillRect(0, y, w, 8); } vine(g, 0, h / 2, w, h / 2, 62, "#c9a35a", "#6d8fd8", "#f0dfb4"); pile(g, w, h, .08, 14); }, [6, 1]), edges = [];
  const run = near + 14 - far; for (const side of [-1, 1]) edges.push(at(new THREE.PlaneGeometry(run, .3).rotateX(-Math.PI / 2), side * (CW / 2 - .15), .009, far + run / 2, Math.PI / 2)); edges.push(at(new THREE.PlaneGeometry(CW, .3).rotateX(-Math.PI / 2), 0, .01, far + .15), at(new THREE.PlaneGeometry(CW, .3).rotateX(-Math.PI / 2), 0, .01, near + 13.85));
  merged(edges, velvet(edging, 1));
  // One thick velvet mat for every man, with a fringe at both ends
  const matMap = [false, true].map(imam => canvas(640, imam ? 1120 : 1216, (g, w, h) => prayerMat(g, w, h, imam)));
  const fringeMap = canvas(512, 64, (g, w, h) => { g.clearRect(0, 0, w, h); for (let x = 0; x < w; x += 8) { const l = h * (.72 + Math.random() * .26), lean = (Math.random() - .5) * 7; g.strokeStyle = ["#f1e2ba", "#dcc083", "#c9a35a"][x / 8 % 3]; g.lineWidth = 5; g.beginPath(); g.moveTo(x + 4, 0); g.quadraticCurveTo(x + 4, l / 2, x + 4 + lean, l); g.stroke(); } g.fillStyle = "#c9a35a"; g.fillRect(0, 0, w, 7); });
  const tops = [[], []], hems = [], fringe = [];
  spots.forEach(([x, z], i) => {
    const w = i ? .69 : 1.12, l = i ? 1.56 : 1.96, cz = z - (i ? .2 : .26), turn = i ? Math.sin(i * 12.9) * .012 : 0;
    tops[i ? 0 : 1].push(at(new THREE.PlaneGeometry(w, l).rotateX(-Math.PI / 2), x, .0245, cz, turn)); hems.push(at(new THREE.BoxGeometry(w + .012, .018, l + .012), x, .015, cz, turn));
    for (const e of [-1, 1]) { const f = new THREE.PlaneGeometry(w, .075).rotateX(-Math.PI / 2); if (e < 0) f.rotateY(Math.PI); f.translate(0, .013, e * (l / 2 + .038)); fringe.push(at(f, x, 0, cz, turn)); }
  });
  tops.forEach((t, k) => merged(t, velvet(matMap[k], 2.2, { sheenRoughness: .34, sheenColor: new THREE.Color("#4a72e0") }))); merged(hems, std({ color: "#b48c43", roughness: .7 })); merged(fringe, std({ map: fringeMap, alphaTest: .4, roughness: .9, side: THREE.DoubleSide }));

  // Qibla wall with the mihrab opening
  const wall = new THREE.Shape(); wall.moveTo(-W, 0); wall.lineTo(-W, H); wall.lineTo(W, H); wall.lineTo(W, 0); wall.holes.push(outline(1.9, 1.75, 0, .001));
  for (const x of [-6.1, 6.1]) wall.holes.push(outline(1.1, 1.9, x, 1));
  const uv = (geo, s) => { const p = geo.attributes.position, u = geo.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / s, p.getY(i) / s); return geo; };
  add(uv(new THREE.ShapeGeometry(wall, 20), 3), stone, 0, 0, BACK);
  const blueTile = canvas(512, 512, (g, w, h) => tiles(g, w, h, "#112a61", "#204696", "#dcb765"), [1, 1]), dado = canvas(512, 512, (g, w, h) => tiles(g, w, h, "#112a61", "#204696", "#a8c6ff"), [1, 1]); dado.repeat.set(1.6, 1.6);
  const dadoMat = std({ map: dado, roughness: .3 });
  for (const [x, w] of [[-(W + 1.35) / 2, W - 1.35], [(W + 1.35) / 2, W - 1.35]]) { const g = new THREE.PlaneGeometry(w, .95); uv(g, 1.2); add(g, dadoMat, x, .475, BACK + .012); }
  // Mihrab: a curved tiled niche with a ribbed half dome
  const niche = new THREE.CylinderGeometry(.95, .95, 1.78, 32, 1, true, Math.PI / 2, Math.PI), nicheMap = canvas(1024, 512, (g, w, h) => tiles(g, w, h, "#0f3f63", "#2854b3", "#e3bd68"), [1.5, 1.78]);
  add(niche, std({ map: nicheMap, roughness: .25, side: THREE.BackSide }), 0, .89, BACK).scale.z = .8;
  add(new THREE.CircleGeometry(1, 40, 0, Math.PI).rotateX(-Math.PI / 2), velvet(canvas(256, 256, (g, w, h) => { g.fillStyle = "#12307e"; g.fillRect(0, 0, w, h); star(g, w / 2, h * .3, 50, 28); g.fillStyle = "#d9b266"; g.fill(); pile(g, w, h, .1, 14); }), 1), 0, .006, BACK).scale.z = .8;
  const ribs = canvas(2048, 1024, (g, w, h) => muqarnas(g, w, h, 7, 28));
  const shell = add(new THREE.SphereGeometry(.95, 32, 16, Math.PI, Math.PI, 0, Math.PI / 2), std(same(ribs, { bumpScale: 2, roughness: .38, side: THREE.BackSide })), 0, 1.75, BACK); shell.scale.set(1, 1.55, .8);
  const frame = (w, h, extra, x, y, mat, depth = .1) => { const s = archShape(w + extra * 2, h + extra * .2); s.holes.push(outline(w, h, 0, .001)); return add(new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 2, curveSegments: 20 }), mat, x, y, BACK + .005, true); };
  frame(1.9, 1.75, .1, 0, 0, gold); frame(2.12, 1.77, .26, 0, 0, std({ map: blueTile, roughness: .3 }), .06); frame(2.66, 1.83, .07, 0, 0, gold, .11);
  merged([-1.5, 1.5].flatMap(x => [at(new THREE.CylinderGeometry(.075, .085, 2, 20), x, 1.1, BACK + .16), at(new THREE.CylinderGeometry(.13, .08, .2, 20), x, 2.2, BACK + .16), at(new THREE.CylinderGeometry(.1, .14, .16, 20), x, .08, BACK + .16)]), gold, true);
  // Carved plaster panels in gold frames, a carved frieze, and honeycomb vaulting under the ceiling
  const stucco = canvas(1024, 1024, (g, w, h) => { girih(g, w, h, 512, "#16398c", "#c9dafa", "#ffffff", "#0a1c50", "#e0b65c"); }), stuccoMat = (rx, ry) => { const m = stucco.clone(); m.wrapS = m.wrapT = THREE.RepeatWrapping; m.repeat.set(rx, ry); return std(same(m, { bumpScale: 5, roughness: .8 })); };
  const panels = [], frames = [], panel = (x, y, w, h) => { const g = new THREE.PlaneGeometry(w, h), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i), p.getY(i)); panels.push(at(g, x, y, BACK + .02)); for (const [a, b, c, d] of [[0, h / 2, w + .1, .05], [0, -h / 2, w + .1, .05], [w / 2, 0, .05, h], [-w / 2, 0, .05, h]]) frames.push(at(new THREE.BoxGeometry(c, d, .06), x + a, y + b, BACK + .03)); };
  for (const x of [-1, 1]) { panel(x * 3.62, 2.62, 3.1, 3.02); panel(x * 6.62, 5.42, 1.7, .6); } panel(0, 5.42, 11.2, .6);
  merged(panels, stuccoMat(.8, .8)); merged(frames, gold, true);
  const rows = 3, honey = [], hollow = [];                 // tiers of pointed cells, each further forward than the one below
  const tier = (long, k) => { const cw = .3, n = Math.floor(long / cw) - (k % 2), y = H - .42 + k * .14, s = new THREE.Shape([[-long / 2, 0], [long / 2, 0], [long / 2, .15], [-long / 2, .15]].map(q => new THREE.Vector2(...q))); for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * cw, r = cw * .4; s.holes.push(new THREE.Path([[-r, .012], [-r, .06], [-r * .6, .105], [0, .135], [r * .6, .105], [r, .06], [r, .012]].map(([a, b]) => new THREE.Vector2(x + a, b)))); } const g = new THREE.ExtrudeGeometry(s, { depth: .1, bevelEnabled: false }); g.translate(0, y, .04 + k * .1); return g; };
  const place = (geo, side) => { if (side) { geo.rotateY(-side * Math.PI / 2); geo.translate(side * W, 0, (FRONT + BACK) / 2); } else geo.translate(0, 0, BACK); return geo; };
  for (const side of [0, -1, 1]) { const long = side ? FRONT - BACK : W * 2; for (let k = 0; k < rows; k++) { honey.push(place(tier(long, k), side)); const b = new THREE.PlaneGeometry(long, .15); b.translate(0, H - .42 + k * .14 + .075, .045 + k * .1); hollow.push(place(b, side)); } }
  merged(honey, std({ color: "#dbe6fb", roughness: .7 })); merged(hollow, std({ color: "#1e3d7f", roughness: .5 }));
  // Quran band under the ceiling, and Allah and Muhammad medallions
  const script = (text, w, h, size, ground, ink) => canvas(w, h, (g) => { g.fillStyle = ground; g.fillRect(0, 0, w, h); g.strokeStyle = GOLD; g.lineWidth = h * .05; g.strokeRect(h * .05, h * .05, w - h * .1, h - h * .1); g.fillStyle = ink; g.textAlign = "center"; g.textBaseline = "middle"; g.direction = "rtl"; let s = size; do { g.font = `${s}px Amiri`; s -= 2; } while (g.measureText(text).width > w * .93); g.fillText(text, w / 2, h * .53); });
  add(new THREE.PlaneGeometry(11.6, .62), std({ map: script(verses.band, 2048, 110, 78, "#102553", "#f3d58c"), roughness: .5 }), 0, 4.62, BACK + .03);
  merged([4.27, 4.97].map(y => at(new THREE.BoxGeometry(W * 2, .06, .1), 0, y, BACK + .05)), gold);
  const round = (text) => canvas(256, 256, (g, w) => { g.fillStyle = "#0c1d42"; g.beginPath(); g.arc(w / 2, w / 2, 126, 0, 7); g.fill(); g.strokeStyle = GOLD; g.lineWidth = 12; g.beginPath(); g.arc(w / 2, w / 2, 116, 0, 7); g.stroke(); g.fillStyle = "#f6d88e"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "104px Amiri"; g.fillText(text, w / 2, w * .5); });
  for (const [x, text] of [[1.62, "الله"], [-1.62, "محمد"]]) add(new THREE.CircleGeometry(.36, 40), std({ map: round(text), roughness: .4 }), x, 3.72, BACK + .04);

  // Side walls with stained windows, and the wall behind the camera; all seen from inside only
  const windowMap = canvas(512, 1024, (g, w, h) => {
    const C = ["#0b46b8", "#1f86e0", "#123a9a", "#e0a52c", "#38b2ea", "#2a2fa0"], cell = 128; g.fillStyle = "#e9b54a"; g.fillRect(0, 0, w, h); let k = 0;
    for (let y = 0; y <= h; y += cell) for (let x = 0; x <= w; x += cell) {
      const X = x + 64, Y = y + 64; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(X, Y); g.arc(X, Y, 62, a - .39, a + .39); g.fillStyle = C[(k + i % 2 * 2) % 6]; g.fill(); } star(g, X, Y, 46, 27, 8, Math.PI / 8); g.fillStyle = C[(k + 4) % 6]; g.fill(); star(g, X, Y, 25, 14); g.fillStyle = "#ffe7a1"; g.fill(); k += 1 + (x === 0);
      star(g, x, y, 34, 15, 4, 0); g.fillStyle = "#fff0bf"; g.fill();
    }
    const l = g.createRadialGradient(w / 2, h * .42, 20, w / 2, h * .42, h * .62); l.addColorStop(0, "rgba(255,255,240,.42)"); l.addColorStop(1, "rgba(10,10,40,.3)"); g.fillStyle = l; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#1c120a"; g.lineJoin = "round"; for (let y = 0; y <= h; y += cell) for (let x = 0; x <= w; x += cell) { const X = x + 64, Y = y + 64; g.lineWidth = 7; star(g, X, Y, 46, 27, 8, Math.PI / 8); g.stroke(); g.lineWidth = 4; star(g, X, Y, 25, 14); g.stroke(); star(g, x, y, 34, 15, 4, 0); g.stroke(); g.lineWidth = 6; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .39; g.beginPath(); g.moveTo(X + Math.cos(a) * 27, Y + Math.sin(a) * 27); g.lineTo(X + Math.cos(a) * 90, Y + Math.sin(a) * 90); g.stroke(); } }
    g.lineWidth = 16; g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); for (const y of [.3, .6]) { g.moveTo(0, h * y); g.lineTo(w, h * y); } g.stroke();
  });
  // The panes are clear, so the garden and the sky are seen through them, inside a border of coloured glass and slim gold bars
  const clearMap = canvas(768, 1024, (g, w, h) => {
    const X = x => (x / 1.5 + .5) * w, Y = y => h - y / (2 + 1.5 * .76) * h, arch = () => { g.beginPath(); archShape(1.5, 2).getPoints(24).forEach((p, i) => g[i ? "lineTo" : "moveTo"](X(p.x), Y(p.y))); g.closePath(); };
    g.clearRect(0, 0, w, h); g.fillStyle = "rgba(200,225,255,.05)"; g.fillRect(0, 0, w, h);
    g.save(); arch(); g.clip(); const tileFill = g.createPattern(windowMap.image, "repeat"); tileFill.setTransform(new DOMMatrix().scale(.62)); g.lineWidth = 150; g.strokeStyle = tileFill; g.globalAlpha = .95; arch(); g.stroke(); g.globalAlpha = 1;
    g.lineWidth = 170; g.globalCompositeOperation = "destination-over"; g.strokeStyle = GOLD; arch(); g.stroke(); g.globalCompositeOperation = "source-over";
    g.strokeStyle = "#a97c2e"; g.lineWidth = 9; g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); for (const y of [.36, .68]) { g.moveTo(0, h * y); g.lineTo(w, h * y); } g.stroke(); g.fillStyle = "#c79a45"; for (const y of [.36, .68]) { star(g, w / 2, h * y, 26, 15); g.fill(); }
    g.strokeStyle = "#5a3d14"; g.lineWidth = 14; arch(); g.stroke(); g.restore();
  });
  const glass = new THREE.MeshBasicMaterial({ map: clearMap, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  const pane = (w, h) => { const g = new THREE.ShapeGeometry(archShape(w, h), 20), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + .5, p.getY(i) / (h + w * .76)); return g; };
  merged([-6.1, 6.1].map(x => at(pane(1.1, 1.9), x, 1, BACK - .12)), glass);
  const sideShape = new THREE.Shape(), long = FRONT - BACK; sideShape.moveTo(0, 0); sideShape.lineTo(0, H); sideShape.lineTo(long, H); sideShape.lineTo(long, 0); const bays = [1.9, 5.2, 8.5, 11.8, 15.1, 18.4, 21.7];
  const DOOR = bays.splice(2, 1)[0];                      // one bay on each side is a doorway instead of a window
  for (const s of bays) sideShape.holes.push(outline(1.5, 2, s, 1.05)); sideShape.holes.push(outline(1.8, 2.05, DOOR, .001));
  const beside = [[BACK, BACK + DOOR - 1], [BACK + DOOR + 1, FRONT]];
  const sideGeo = uv(new THREE.ShapeGeometry(sideShape, 20), 3), panes = [];
  for (const side of [-1, 1]) {
    const o = add(sideGeo, side < 0 ? stone : new THREE.MeshStandardMaterial({ map: stone.map, roughness: .35, side: THREE.BackSide }), side * W, 0, BACK); o.rotation.y = -Math.PI / 2;
    if (side < 0) o.material = new THREE.MeshStandardMaterial({ map: stone.map, roughness: .35, side: THREE.FrontSide });
    o.material.side = side < 0 ? THREE.BackSide : THREE.FrontSide;
    for (const s of bays) panes.push(at(pane(1.5, 2), side * (W + .1), 1.05, BACK + s, -side * Math.PI / 2));
    for (const [a, b] of beside) { const d = new THREE.PlaneGeometry(b - a, .95); uv(d, 1.2); const w = add(d, dadoMat, side * (W - .012), .475, (a + b) / 2); w.rotation.y = -side * Math.PI / 2; }
  }
  merged(panes, glass);
  const surround = [], sills = []; for (const side of [-1, 1]) for (const z of bays) { const q = archShape(1.86, 2.03); q.holes.push(outline(1.5, 2, 0, .001)); const g = new THREE.ExtrudeGeometry(q, { depth: .07, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 1, curveSegments: 14 }); g.rotateY(-side * Math.PI / 2); g.translate(side * (W - .01), 1.05, BACK + z); surround.push(g); sills.push(at(new THREE.BoxGeometry(.2, .08, 2.05), side * (W - .08), 1.02, BACK + z)); }
  merged(surround, stuccoMat(2.2, 2.2), true); merged(sills, gold, true);
  const ledge = []; for (const side of [-1, 1]) { for (const [a, b] of beside) ledge.push(at(new THREE.BoxGeometry(.07, .05, b - a), side * (W - .03), .97, (a + b) / 2), at(new THREE.BoxGeometry(.1, .1, b - a), side * (W - .05), .05, (a + b) / 2)); ledge.push(at(new THREE.BoxGeometry(.06, .05, long), side * (W - .03), 4.27, (FRONT + BACK) / 2), at(new THREE.BoxGeometry(.06, .05, long), side * (W - .03), 4.97, (FRONT + BACK) / 2)); }
  for (const x of [-1, 1]) ledge.push(at(new THREE.BoxGeometry(W - 1.42, .05, .07), x * (W + 1.42) / 2, .97, BACK + .03)); merged(ledge, gold);
  const frieze = canvas(1024, 128, (g, w, h) => { g.fillStyle = "#102553"; g.fillRect(0, 0, w, h); for (let x = 64; x < w; x += 128) { star(g, x, h / 2, 50, 30); g.fillStyle = "#1f4085"; g.fill(); g.strokeStyle = "#d9b266"; g.lineWidth = 4; g.stroke(); star(g, x, h / 2, 24, 12); g.fillStyle = "#f3d58c"; g.fill(); star(g, x + 64, h / 2, 20, 9, 4); g.fill(); } }, [14, 1]);
  merged([-1, 1].map(side => at(new THREE.PlaneGeometry(long, .64), side * (W - .015), 4.62, (FRONT + BACK) / 2, -side * Math.PI / 2)), std({ map: frieze, roughness: .4 }));

  // The two doorways: a carved surround, open wooden doors, and the garden behind them
  const leaves = [], arches = [];
  for (const side of [-1, 1]) {
    const q = archShape(2.24, 2.08); q.holes.push(outline(1.8, 2.05, 0, .001)); const g = new THREE.ExtrudeGeometry(q, { depth: .1, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 1, curveSegments: 16 }); g.rotateY(-side * Math.PI / 2); g.translate(side * (W - .01), 0, BACK + DOOR); arches.push(g);
    for (const e of [-1, 1]) { const d = new THREE.BoxGeometry(.86, 2.1, .06); d.translate(.43, 1.05, 0); d.rotateY(side > 0 ? e * .22 : Math.PI - e * .22); leaves.push(at(d, side * (W + .05), 0, BACK + DOOR + e * .93)); }
  }
  merged(arches, gold, true);

  const lattice = canvas(256, 256, (g, w, h) => { g.fillStyle = "#4b2a18"; g.fillRect(0, 0, w, h); for (let y = 0; y <= h; y += 64) for (let x = 0; x <= w; x += 64) { star(g, x + 32, y + 32, 29, 17); g.strokeStyle = "#b98a48"; g.lineWidth = 3; g.stroke(); star(g, x + 32, y + 32, 13, 7); g.fillStyle = "#8a5a2c"; g.fill(); } }, [2.2, 2.2]);
  // The main entrance facing the qibla: three open arches, a welcome from the Quran (15:46), and shelves for shoes
  const back = (g, z = FRONT) => { g.rotateY(Math.PI); g.translate(0, 0, z); return g; }, gates = [[0, 2.3, 2.2], [-3.7, 1.7, 2], [3.7, 1.7, 2]];
  const gateWall = new THREE.Shape(); gateWall.moveTo(-W, 0); gateWall.lineTo(-W, H); gateWall.lineTo(W, H); gateWall.lineTo(W, 0); for (const [x, w, h] of gates) gateWall.holes.push(outline(w, h, x, .001));
  add(back(uv(new THREE.ShapeGeometry(gateWall, 20), 3)), new THREE.MeshStandardMaterial({ map: stone.map, roughness: .35 }), 0, 0, 0);
  const jambs = [], doors = [], tilesLow = [], carved3 = [], trims = [], blocks = [new THREE.BoxGeometry(11.6, .06, .07), new THREE.BoxGeometry(11.6, .06, .07)];
  for (const [x, w, h] of gates) {
    for (const [extra, depth, list] of [[.34, .08, carved3], [.12, .16, jambs]]) { const q = archShape(w + extra * 2, h + extra * .15); q.holes.push(outline(w, h, 0, .001)); const g = new THREE.ExtrudeGeometry(q, { depth, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 1, curveSegments: 18 }); g.translate(x, 0, -.01); list.push(back(g)); }
    for (const e of [-1, 1]) { const d = new THREE.BoxGeometry(w / 2, h + .1, .06); d.translate(-e * w / 4, (h + .1) / 2, 0); d.rotateY(e * 1.35); doors.push(at(d, x + e * (w / 2 + .02), 0, FRONT + .1)); }
  }
  for (const [a, b] of [[-W, -4.9], [-2.5, -1.5], [1.5, 2.5], [4.9, W]]) { const d = uv(new THREE.PlaneGeometry(b - a, .95), 1.2); d.translate((a + b) / 2, .475, .012); tilesLow.push(back(d)); const t = new THREE.BoxGeometry(b - a, .05, .07); t.translate((a + b) / 2, .97, .03); trims.push(back(t)); }
  blocks.forEach((g, i) => { g.translate(0, [4.3, 4.94][i], .03); trims.push(back(g)); });
  const flat = (w, h, x, y) => { const g = new THREE.PlaneGeometry(w, h), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i), p.getY(i)); g.translate(x, y, .02); return back(g); };
  merged([flat(14.8, .6, 0, 5.42), flat(1.6, 2.9, 6.5, 2.65), flat(1.6, 2.9, -6.5, 2.65)], stuccoMat(.8, .8)); merged(carved3, stuccoMat(1.6, 1.6), true); merged(jambs, gold, true); merged(trims, gold); merged(tilesLow, dadoMat); merged(doors, std({ map: lattice, roughness: .5 }), true);
  add(back(new THREE.PlaneGeometry(11.6, .6)), std({ map: script(verses.door, 2048, 106, 84, "#0a1f57", "#f3d58c"), roughness: .5 }), 0, 4.62, -.03);
  const crest = []; for (let k = 0; k < 3; k++) { crest.push(back(tier(W * 2, k))); }; merged(crest, std({ color: "#dbe6fb", roughness: .7 }));
  const racks = [], shoes = [[], [], []]; for (const s of [-1, 1]) { const x = s * 6.55, z = FRONT - .28; for (const y of [.06, .42, .78]) racks.push(at(new THREE.BoxGeometry(1.7, .04, .36), x, y + 1e-3, z)); for (const q of [-.85, .85]) racks.push(at(new THREE.BoxGeometry(.04, .86, .36), x + q, .43, z)); for (const [r, y] of [.08, .44, .8].entries()) for (let i = 0; i < 6; i++) if ((i * 7 + r * 3 + (s > 0)) % 5) for (const f of [-.055, .055]) { const g = new THREE.SphereGeometry(.5, 8, 6).scale(.09, .09, .25); shoes[(i + r) % 3].push(at(g, x - .68 + i * .27 + f, y + .035, z)); } }
  merged(racks, wood, true); ["#2a1c14", "#5b3a22", "#15171c"].forEach((c, k) => merged(shoes[k], std({ color: c, roughness: .6 })));

  // Columns and arcades along both sides
  const columns = [-3.6, -.2, 3.2, 6.6, 10, 13.4, 16.8], shafts = [], trim = [], arcades = [];
  for (const side of [-1, 1]) {
    for (const z of columns) {
      shafts.push(at(new THREE.CylinderGeometry(.2, .23, 2.7, 24), side * 5.55, 1.65, z));
      trim.push(at(new THREE.CylinderGeometry(.36, .21, .34, 8), side * 5.55, 3.15, z), at(new THREE.BoxGeometry(.74, .1, .74), side * 5.55, 3.37, z), at(new THREE.CylinderGeometry(.27, .36, .26, 8), side * 5.55, .16, z), at(new THREE.TorusGeometry(.225, .025, 8, 24).rotateX(Math.PI / 2), side * 5.55, 2.94, z));
    }
    const s = new THREE.Shape(); s.moveTo(-5.3, 0); s.lineTo(-5.3, H - 3.42); s.lineTo(FRONT, H - 3.42); s.lineTo(FRONT, 0);
    for (const z of columns) s.holes.push(new THREE.Path([...archShape(2.75, .12, .5).getPoints(18)].map(p => new THREE.Vector2(p.x + z + 1.7, p.y + .001))));
    s.holes.push(new THREE.Path([...archShape(2.4, .1, .4).getPoints(18)].map(p => new THREE.Vector2(p.x + 6.95, p.y + .001)))); s.holes.pop();
    arcades.push(at(new THREE.ExtrudeGeometry(s, { depth: .4, bevelEnabled: false, curveSegments: 18 }), 0, 0, 0));
    const g = arcades.at(-1); g.translate(0, 3.42, -.2); g.rotateY(-Math.PI / 2); g.translate(side * 5.55, 0, 0);
  }
  const pale = [], dark = [], arc = archShape(2.75, .12, .5).getPoints(18).slice(2), wedges = 17;
  const along = t => { const q = 1 + t * (arc.length - 3), i = Math.floor(q); return arc[i].clone().lerp(arc[Math.min(i + 1, arc.length - 1)], q - i); };
  const normal = t => { const a = along(Math.max(0, t - .02)), b = along(Math.min(1, t + .02)), v = b.sub(a).normalize(); const n = new THREE.Vector2(v.y, -v.x), mid = along(t); return n.dot(mid.clone().sub(new THREE.Vector2(0, .3))) < 0 ? n.negate() : n; };
  for (let i = 0; i < wedges; i++) {
    const q = [0, .5, 1].map(k => (i + k) / wedges), inner = q.map(along), outer = q.map(t => along(t).add(normal(t).multiplyScalar(.34))), sh = new THREE.Shape([...inner, ...outer.reverse()]);
    for (const side of [-1, 1]) for (const z of columns) { const g = new THREE.ExtrudeGeometry(sh, { depth: .44, bevelEnabled: false }); g.translate(z + 1.7, 3.42, -.22); g.rotateY(-Math.PI / 2); g.translate(side * 5.55, 0, 0); (i % 2 ? dark : pale).push(g); }
  }
  merged(pale, std({ color: "#eef3fd", roughness: .6 })); merged(dark, std({ color: "#1d3b7b", roughness: .5 }));
  merged(shafts, std({ map: canvas(256, 512, (g, w, h) => marble(g, w, h, "#e4ebf7", "#4a6db0", 11)), roughness: .18 }), true); merged(trim, gold, true); merged(arcades, plaster);

  // Ceiling with a round opening for the dome; it faces down, so it never blocks a view from above
  const ceilingMap = canvas(512, 512, (g, w, h) => { g.fillStyle = "#c3d4f3"; g.fillRect(0, 0, w, h); g.strokeStyle = "#b98d3f"; g.lineWidth = 10; g.strokeRect(14, 14, w - 28, h - 28); g.lineWidth = 3; g.strokeRect(34, 34, w - 68, h - 68); star(g, w / 2, h / 2, 190, 120); g.fillStyle = "#1a3672"; g.fill(); g.lineWidth = 8; g.stroke(); star(g, w / 2, h / 2, 125, 75, 8, Math.PI / 8); g.fillStyle = "#c3d4f3"; g.fill(); g.stroke(); star(g, w / 2, h / 2, 66, 34); g.fillStyle = "#b98d3f"; g.fill(); for (const x of [70, w - 70]) for (const y of [70, h - 70]) { star(g, x, y, 34, 16); g.fillStyle = "#1a3672"; g.fill(); } }, [1, 1]);
  const lid = new THREE.Shape(); lid.moveTo(-W, BACK); lid.lineTo(W, BACK); lid.lineTo(W, FRONT); lid.lineTo(-W, FRONT); const hole = new THREE.Path(); hole.absarc(0, DOME_Z, DOME, 0, Math.PI * 2, true); lid.holes.push(hole);
  const lidGeo = uv(new THREE.ShapeGeometry(lid, 48), 1.9); lidGeo.rotateX(Math.PI / 2); add(lidGeo, std({ map: ceilingMap, roughness: .9, side: THREE.FrontSide }), 0, H, 0);
  // Dome: a drum of windows, then a ribbed painted shell with a Quran ring
  const drumMap = canvas(2048, 128, (g, w, h) => { g.fillStyle = "#102553"; g.fillRect(0, 0, w, h); g.fillStyle = GOLD; g.fillRect(0, 0, w, 7); g.fillRect(0, h - 7, w, 7); g.fillStyle = "#f3d58c"; g.textAlign = "center"; g.textBaseline = "middle"; g.direction = "rtl"; let s = 74; do { g.font = `${s}px Amiri`; s -= 2; } while (g.measureText(verses.ring).width > w * .47); for (const x of [w / 4, w * 3 / 4]) g.fillText(verses.ring, x, h * .53); });
  drumMap.wrapS = THREE.RepeatWrapping; drumMap.repeat.x = -1;
  add(new THREE.CylinderGeometry(DOME, DOME, .62, 64, 1, true), std({ map: drumMap, side: THREE.BackSide, roughness: .6 }), 0, H + .31, DOME_Z);
  const domeMap = canvas(2048, 1024, (g, w, h) => {
    const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, "#fff0c4"); l.addColorStop(.12, "#d6ad5a"); l.addColorStop(.3, "#1e3f85"); l.addColorStop(1, "#11285a"); g.fillStyle = l; g.fillRect(0, 0, w, h);
    const n = 24; for (let i = 0; i < n; i++) { const x = (i + .5) * w / n; g.strokeStyle = GOLD; g.lineWidth = 7; g.beginPath(); g.moveTo(i * w / n, 0); g.lineTo(i * w / n, h); g.stroke(); g.fillStyle = "#cfe9ff"; const a = w / n * .28; g.beginPath(); g.moveTo(x - a, h * .96); g.lineTo(x - a, h * .84); g.quadraticCurveTo(x - a, h * .77, x, h * .735); g.quadraticCurveTo(x + a, h * .77, x + a, h * .84); g.lineTo(x + a, h * .96); g.fill(); g.lineWidth = 5; g.stroke(); for (let k = 0; k < 5; k++) { const y = h * (.36 + k * .078), r = 16 + k * 4; star(g, x, y, r, r * .5); g.fillStyle = k % 2 ? "#e9c877" : "#f6ecd2"; g.fill(); } }
    for (const y of [.31, .71, .985]) { g.fillStyle = GOLD; g.fillRect(0, h * y, w, 9); }
  });
  add(new THREE.SphereGeometry(DOME, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2), std({ map: domeMap, side: THREE.BackSide, roughness: .55, emissive: "#ffffff", emissiveMap: domeMap, emissiveIntensity: .16 }), 0, H + .62, DOME_Z).scale.y = .92;
  merged([H + .02, H + .62].map(y => { const g = new THREE.TorusGeometry(DOME - .03, .06, 10, 72); g.rotateX(Math.PI / 2); g.translate(0, y, DOME_Z); return g; }), gold);

  // Chandeliers: gold rings of candle lamps with crystal drops
  const lampGlass = new THREE.MeshBasicMaterial({ color: new THREE.Color("#ffe2ae").multiplyScalar(1.08), toneMapped: false }), crystal = std({ color: "#ffffff", roughness: .05, metalness: .1, transparent: true, opacity: .6, emissive: "#ffdca0", emissiveIntensity: .35 });
  const flare = canvas(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,226,170,.9)"); r.addColorStop(.25, "rgba(255,200,120,.3)"); r.addColorStop(1, "rgba(255,180,90,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
  const halo = new THREE.SpriteMaterial({ map: flare, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false });
  const chandelier = (x, y, z, size, tiers, top) => {
    const metal = [at(new THREE.CylinderGeometry(.015, .015, top - y, 6), x, (top + y) / 2, z), at(new THREE.SphereGeometry(.13 * size, 20, 14), x, y - .5 * size, z), at(new THREE.CylinderGeometry(.03 * size, .06 * size, 1.05 * size, 12), x, y - .05 * size, z)], lamps = [], drops = [];
    for (const [r, dy, n] of tiers) {
      const R = r * size, Y = y + dy * size, ring = new THREE.TorusGeometry(R, .028 * size, 8, 56); ring.rotateX(Math.PI / 2); ring.translate(x, Y, z); metal.push(ring);
      for (let i = 0; i < n; i++) {
        const q = i / n * Math.PI * 2, cx = x + Math.cos(q) * R, cz = z + Math.sin(q) * R;
        metal.push(at(new THREE.CylinderGeometry(.045 * size, .02 * size, .06 * size, 8), cx, Y + .045 * size, cz)); lamps.push(at(new THREE.SphereGeometry(.036 * size, 10, 8).scale(1, 1.8, 1), cx, Y + .13 * size, cz));
        for (const o of [0, .5]) { const w = q + o / n * Math.PI * 2; drops.push(at(new THREE.OctahedronGeometry(.032 * size).scale(1, 2.1, 1), x + Math.cos(w) * R, Y - .11 * size - o * .05, z + Math.sin(w) * R)); }
        if (i % 2 === 0) { const arm = new THREE.CylinderGeometry(.01 * size, .01 * size, R, 5); arm.rotateZ(Math.PI / 2); arm.translate(R / 2, 0, 0); arm.rotateY(-q); arm.translate(x, Y, z); metal.push(arm); }
      }
    }
    merged(metal, gold); merged(lamps, lampGlass); merged(drops, crystal);
    const s = new THREE.Sprite(halo); s.position.set(x, y + .05, z); s.scale.setScalar(3.1 * size); scene.add(s);
  };
  chandelier(0, 5.45, 10.2, .7, [[1, -.12, 16], [.62, .2, 10]], H); chandelier(0, 5.5, 15.6, .6, [[.9, -.12, 14], [.5, .2, 8]], H);
  chandelier(0, 4.55, DOME_Z, 1.1, [[1.15, -.12, 20], [.78, .2, 14], [.42, .48, 8]], H + .62 + DOME * .9);
  for (const x of [-3.6, 3.6]) chandelier(x, 4.75, -2.6, .62, [[.75, -.1, 12], [.42, .22, 8]], H);
  for (const x of [-3.6, 3.6]) chandelier(x, 4.75, 4.6, .62, [[.75, -.1, 12], [.42, .22, 8]], H);

  // Enamelled glass lamps on chains between the columns, one in the mihrab, and tall candles beside it
  const lampMap = canvas(512, 256, (g, w, h) => { const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, "#ffd98a"); l.addColorStop(.5, "#fff3cf"); l.addColorStop(1, "#f0a640"); g.fillStyle = l; g.fillRect(0, 0, w, h); for (let x = 32; x < w; x += 64) { star(g, x, h * .5, 27, 15); g.fillStyle = "#155f9a"; g.fill(); g.strokeStyle = "#b07a22"; g.lineWidth = 4; g.stroke(); star(g, x, h * .5, 12, 6); g.fillStyle = "#c23a2a"; g.fill(); } for (const y of [.16, .82]) { g.fillStyle = "#12507e"; g.fillRect(0, h * y, w, h * .07); g.fillStyle = "#d9a441"; g.fillRect(0, h * y - 5, w, 5); g.fillRect(0, h * (y + .07), w, 5); } });
  const lampBody = new THREE.MeshBasicMaterial({ map: lampMap }), glasses = [], chains = [], glowAt = [];
  const lantern = (x, y, z, k, top) => { const L = new THREE.LatheGeometry([[.05, -.2], [.1, -.17], [.06, -.12], [.15, -.02], [.16, .05], [.08, .13], [.13, .24]].map(([a, b]) => new THREE.Vector2(a * k, b * k)), 20); glasses.push(at(L, x, y, z)); for (let i = 0; i < 3; i++) { const a = i * 2.094, c = new THREE.CylinderGeometry(.005, .005, .42 * k, 4); c.translate(0, .21 * k, 0); c.rotateX(-.3); c.rotateY(a); chains.push(at(c, x + Math.sin(a) * .125 * k, y + .22 * k, z + Math.cos(a) * .125 * k)); } chains.push(at(new THREE.CylinderGeometry(.007, .007, top - y - .6 * k, 5), x, (top + y + .6 * k) / 2, z), at(new THREE.SphereGeometry(.035 * k, 10, 8), x, y + .62 * k, z), at(new THREE.TorusGeometry(.13 * k, .012 * k, 6, 20).rotateX(Math.PI / 2), x, y + .24 * k, z), at(new THREE.CylinderGeometry(.07 * k, .045 * k, .03 * k, 12), x, y - .21 * k, z)); glowAt.push([x, y + .03, z, 1.1 * k]); };
  for (const side of [-1, 1]) for (const z of columns) lantern(side * 5.55, 3.35, z + 1.7, 1.15, 5.3); lantern(0, 2.28, BACK + .02, .72, 3.1);
  const wax = [], flames = []; for (const x of [-1.8, 1.8]) { const z = BACK + .42, L = new THREE.LatheGeometry([[.17, 0], [.17, .04], [.07, .1], [.035, .2], [.06, .32], [.03, .42], [.03, .85], [.065, .95], [.03, 1.03], [.12, 1.12], [.12, 1.15], [.04, 1.15]].map(q => new THREE.Vector2(...q)), 20); chains.push(at(L, x, 0, z)); wax.push(at(new THREE.CylinderGeometry(.036, .04, .5, 14), x, 1.4, z)); flames.push(at(new THREE.SphereGeometry(.022, 10, 8).scale(1, 2.4, 1), x, 1.7, z)); glowAt.push([x, 1.7, z, .8]); }
  merged(glasses, lampBody); merged(chains, gold, true); merged(wax, std({ color: "#f6ead0", roughness: .5, emissive: "#ffb765", emissiveIntensity: .12 }), true); merged(flames, lampGlass);
  for (const [x, y, z, k] of glowAt) { const o = new THREE.Sprite(halo); o.position.set(x, y, z); o.scale.setScalar(k); scene.add(o); }

  // Soft shade where walls, floor and columns meet, and daylight falling through the coloured glass
  const soft = (draw, w = 128, h = 128) => new THREE.MeshBasicMaterial({ map: canvas(w, h, draw), transparent: true, depthWrite: false, toneMapped: false });
  const fade = soft((g, w, h) => { g.clearRect(0, 0, w, h); const l = g.createLinearGradient(0, h, 0, 0); l.addColorStop(0, "rgba(18,10,4,.62)"); l.addColorStop(.35, "rgba(18,10,4,.24)"); l.addColorStop(1, "rgba(18,10,4,0)"); g.fillStyle = l; g.fillRect(0, 0, w, h); }, 4, 128);
  const blob = soft((g) => { g.clearRect(0, 0, 128, 128); const r = g.createRadialGradient(64, 64, 14, 64, 64, 64); r.addColorStop(0, "rgba(12,7,3,.7)"); r.addColorStop(.45, "rgba(12,7,3,.32)"); r.addColorStop(1, "rgba(12,7,3,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
  const shade = [], pools = [], up = (w, h) => { const g = new THREE.PlaneGeometry(w, h); g.translate(0, h / 2, 0); return g; }, midZ = (FRONT + BACK) / 2, deep = FRONT - BACK;
  shade.push(at(up(W * 2, 1.1).rotateX(Math.PI / 2), 0, .012, BACK), at(up(W * 2, .9), 0, 0, BACK + .035), at(up(W * 2, 1.3).rotateX(Math.PI), 0, H - .42, BACK + .037));
  for (const side of [-1, 1]) { const f = up(deep, 1.1).rotateX(-Math.PI / 2); shade.push(at(f, side * W, .0125, midZ, side * Math.PI / 2 )); const v = up(deep, .9); shade.push(at(v, side * (W - .02), 0, midZ, -side * Math.PI / 2)); const c = up(deep, 1.3).rotateX(Math.PI); shade.push(at(c, side * (W - .022), H - .42, midZ, side * Math.PI / 2)); for (const z of columns) pools.push(at(new THREE.PlaneGeometry(1.7, 1.7).rotateX(-Math.PI / 2), side * 5.55, .0135, z)); }
  pools.push(at(new THREE.PlaneGeometry(1.7, 3.6).rotateX(-Math.PI / 2), MINBAR[0], .0138, MINBAR[1] + .75)); for (const x of [-4.75, 4.75]) pools.push(at(new THREE.PlaneGeometry(1.9, 1.2).rotateX(-Math.PI / 2), x, .0138, BACK + .3));
  spots.forEach(([x, z]) => pools.push(at(new THREE.PlaneGeometry(.8, .95).rotateX(-Math.PI / 2), x, .0255, z + .12)));
  fade.side = THREE.DoubleSide; const s1 = merged(shade, fade), s2 = merged(pools, blob); s1.receiveShadow = s2.receiveShadow = false; s1.renderOrder = 1; s2.renderOrder = 2;
  const beam = new THREE.MeshBasicMaterial({ map: canvas(64, 256, (g, w, h) => { g.clearRect(0, 0, w, h); const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, "rgba(255,240,205,.5)"); l.addColorStop(1, "rgba(255,240,205,0)"); g.fillStyle = l; g.fillRect(0, 0, w, h); g.globalCompositeOperation = "destination-in"; const e = g.createLinearGradient(0, 0, w, 0); e.addColorStop(0, "rgba(0,0,0,0)"); e.addColorStop(.3, "#000"); e.addColorStop(.7, "#000"); e.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = e; g.fillRect(0, 0, w, h); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, opacity: 0 });
  const tint = new THREE.MeshBasicMaterial({ map: canvas(256, 512, (g, w, h) => { g.fillStyle = "#fff3da"; g.fillRect(0, 0, w, h); g.filter = "blur(9px) saturate(1.3)"; g.globalAlpha = .4; g.drawImage(windowMap.image, 0, 0, w, h); g.filter = "none"; g.globalAlpha = 1; g.globalCompositeOperation = "destination-in"; g.setTransform(w / 2, 0, 0, h / 2, w / 2, h / 2); const r = g.createRadialGradient(0, 0, .15, 0, 0, .98); r.addColorStop(0, "rgba(0,0,0,.95)"); r.addColorStop(.6, "rgba(0,0,0,.45)"); r.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = r; g.fillRect(-1, -1, 2, 2); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
  const beams = [], tints = []; for (const z0 of bays.slice(0, 3)) { const z = BACK + z0; for (const o of [-.4, 0, .4]) { const g = new THREE.BufferGeometry(), a = [-W + .1, 3.3, z + o - .35], b = [-W + .1, 3.3, z + o + .35]; g.setAttribute("position", new THREE.Float32BufferAttribute([...a, ...b, -3.1, 0, z + o - 1.35, -3.1, 0, z + o - .45], 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 1, 1, 1, 0, 0, 1, 0], 2)); g.setAttribute("normal", new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); g.setIndex([0, 2, 1, 1, 2, 3]); beams.push(g); } const f = new THREE.PlaneGeometry(1.5, 2.7).rotateX(-Math.PI / 2); f.rotateY(-Math.PI / 2); tints.push(at(f, -3.55, .0275, z - .65)); }
  const b1 = merged(tints, tint), b2 = merged(beams, beam); b1.receiveShadow = b2.receiveShadow = false; b1.renderOrder = 3; b2.renderOrder = 4;

  // Minbar: carved steps, rails and a canopy with a small dome
  const [mx, mz, my] = MINBAR, steps = [], carved = [], rail = [];
  for (let i = 0; i < 5; i++) steps.push(at(new THREE.BoxGeometry(.95, my / 5 * (i + 1), .3), mx, my / 10 * (i + 1), mz + 1.45 - i * .28));
  steps.push(at(new THREE.BoxGeometry(.95, my, .75), mx, my / 2, mz - .1));
  for (const x of [-.5, .5]) { const s = new THREE.Shape(); s.moveTo(-.45, 0); s.lineTo(-.45, my + .85); s.lineTo(.3, my + .85); s.lineTo(1.7, .95); s.lineTo(1.7, 0); const g = new THREE.ExtrudeGeometry(s, { depth: .05, bevelEnabled: false }); g.rotateY(-Math.PI / 2); g.translate(mx + x + .025, 0, mz); carved.push(g); }
  merged(leaves, std({ map: lattice, roughness: .5 }), true); merged(steps, wood, true); merged(carved, std({ map: lattice, roughness: .5 }), true);
  for (const x of [-.5, .5]) for (const z of [-.42, .27]) rail.push(at(new THREE.CylinderGeometry(.03, .035, 2.05, 10), mx + x, my + 1.02, mz + z)); for (const x of [-.5, .5]) rail.push(at(new THREE.SphereGeometry(.07, 12, 10), mx + x, 1.03, mz + 1.7));
  rail.push(at(new THREE.BoxGeometry(1.2, .1, .92), mx, my + 2.08, mz - .07), at(new THREE.ConeGeometry(.03, .3, 8), mx, my + 3.02, mz - .07)); merged(rail, gold, true);
  const small = add(new THREE.SphereGeometry(.47, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), std({ color: "#1e3f85", roughness: .35 }), mx, my + 2.13, mz - .07, true); small.scale.y = 1.55;

  // Book stands with Qurans on both sides
  for (const x of [-4.75, 4.75]) { const y = [.35, .85, 1.35]; merged([at(new THREE.BoxGeometry(1.1, 1.65, .05), x, .83, BACK + .08), ...y.map(q => at(new THREE.BoxGeometry(1.1, .04, .32), x, q - .12, BACK + .22)), ...[-.55, .55].map(q => at(new THREE.BoxGeometry(.04, 1.65, .32), x + q, .83, BACK + .22))], darkWood, true); const C = ["#162d5e", "#7a1f2b", "#1d3f6e", "#8a6a24"]; C.forEach((c, k) => merged(y.flatMap((q, r) => [0, 1, 2, 3].map(n => at(new THREE.BoxGeometry(.055, .26, .2), x - .46 + ((n * 4 + k + r) % 16) * .061, q + .035, BACK + .22))), std({ color: c, roughness: .5 }))); }

  // The live display beside the mihrab, with the clock above it
  const screen = document.createElement("canvas"); screen.width = 640; screen.height = 800; const screenMap = new THREE.CanvasTexture(screen); screenMap.colorSpace = THREE.SRGBColorSpace; screenMap.anisotropy = 8;
  add(new THREE.BoxGeometry(1.86, 2.3, .1), std({ color: "#15110d", roughness: .35, metalness: .4 }), -2.95, 2.27, BACK + .06, true); merged([[1.96, .05, 0, 1.17], [1.96, .05, 0, -1.17], [.05, 2.38, .97, 0], [.05, 2.38, -.97, 0]].map(([w, h, x, y]) => at(new THREE.BoxGeometry(w, h, .14), -2.95 + x, 2.27 + y, BACK + .07)), gold);
  add(new THREE.PlaneGeometry(1.76, 2.2), new THREE.MeshBasicMaterial({ map: screenMap, toneMapped: false }), -2.95, 2.27, BACK + .115);
  const dial = canvas(512, 512, (g, w) => { const c = w / 2; g.fillStyle = "#fbf6e8"; g.beginPath(); g.arc(c, c, 250, 0, 7); g.fill(); star(g, c, c, 150, 96, 8, Math.PI / 8); g.fillStyle = "#d6e0f5"; g.fill(); g.strokeStyle = "#1e3f85"; g.lineWidth = 4; g.stroke(); g.fillStyle = "#102145"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "600 58px 'Reem Kufi'"; for (let i = 1; i <= 12; i++) { const q = i * Math.PI / 6; g.fillText(i, c + Math.sin(q) * 192, c - Math.cos(q) * 192); } for (let i = 0; i < 60; i++) { const q = i * Math.PI / 30, r = i % 5 ? 234 : 226; g.lineWidth = i % 5 ? 3 : 8; g.strokeStyle = "#102145"; g.beginPath(); g.moveTo(c + Math.sin(q) * r, c - Math.cos(q) * r); g.lineTo(c + Math.sin(q) * 244, c - Math.cos(q) * 244); g.stroke(); } });
  const CX = -2.95, CY = 3.84, CR = .345, face = new THREE.Group(); face.position.set(CX, CY, BACK + .05); scene.add(face);
  const part = (geo, mat, z) => { const o = new THREE.Mesh(geo, mat); o.position.z = z; face.add(o); return o; };
  part(new THREE.TorusGeometry(CR, .035, 14, 56), gold, .04); part(new THREE.CircleGeometry(CR, 56), std({ map: dial, roughness: .5 }), .03);
  const hand = (L, w, colour, z) => { const l = L * .72, g = new THREE.PlaneGeometry(w, l); g.translate(0, l * .4, 0); return part(g, new THREE.MeshBasicMaterial({ color: colour, side: THREE.DoubleSide }), z); };
  const hour = hand(.28, .032, "#102145", .045), minute = hand(.42, .022, "#102145", .05), second = hand(.46, .009, "#b3261e", .055); part(new THREE.CircleGeometry(.025, 20), gold, .06);

  const outside = makeOutside(scene, { W, BACK, FRONT, DOOR_Z });
  let shown = -1;
  return {
    glass, outside, halo, lampGlass, beam, tint, lampBody,
    // info: {t, name, clock, day, hijri, next, left, caller, rows: [[name, time, isNext]], state}
    tick(info) {
      const s = info.t / 1000; second.rotation.z = -(Math.floor(s) % 60) * Math.PI / 30; minute.rotation.z = -(s / 60 % 60) * Math.PI / 30; hour.rotation.z = -(s / 3600 % 12) * Math.PI / 6;
      const now = Math.floor(s); if (now === shown) return; shown = now;
      const g = screen.getContext("2d"), w = 640; g.fillStyle = "#040913"; g.fillRect(0, 0, w, 800); g.textBaseline = "alphabetic"; g.textAlign = "center";
      const text = (t, x, y, size, colour, weight = 600, align = "center") => { g.textAlign = align; g.fillStyle = colour; g.font = `${weight} ${size}px 'Reem Kufi'`; g.fillText(t, x, y, 600); };
      text(info.name, w / 2, 50, 31, "#f2cd7c"); g.shadowColor = "#ff3b2f"; g.shadowBlur = 18; text(info.clock, w / 2, 172, 128, "#ff5a48"); g.shadowBlur = 0;
      text(info.day, w / 2, 218, 27, "#d6e0f5", 400); text(info.hijri, w / 2, 252, 27, "#a8bdea", 400); g.fillStyle = "#19336b"; g.fillRect(30, 270, w - 60, 3);
      info.rows.forEach(([n, t, on], i) => { const y = 316 + i * 47; if (on) { g.fillStyle = "#11285b"; g.fillRect(30, y - 35, w - 60, 46); } text(n, 54, y, 35, on ? "#fff3c9" : "#d6e0f5", on ? 600 : 400, "left"); text(t, w - 54, y, 37, on ? "#ffd766" : "#a2b9eb", 600, "right"); });
      g.fillStyle = "#19336b"; g.fillRect(30, 624, w - 60, 3); text(`Next: ${info.next}`, w / 2, 664, 30, "#d6e0f5", 400); g.shadowColor = "#5580de"; g.shadowBlur = 14; text(info.left, w / 2, 738, 74, "#82a6f3"); g.shadowBlur = 0; text(info.caller, w / 2, 780, 26, "#f2cd7c", 400);
      screenMap.needsUpdate = true;
    },
  };
}

// The other worshippers. For every fard and Jumu'ah they fill the mosque. They walk in, join the rows, pray and leave again.
// They are one light mesh drawn many times: each pose is a row of a texture, and the graphics chip blends two rows.
import * as THREE from "three";
import { P, shapeRobe, handBasis, neckCorners, bendNeck, shapeThroat, throatIndex, THROAT_RINGS, THROAT_SIDES, shinShape, shinMatrix, ROBE_COUNT, ROBE_INDEX, R1, S1, R2, S2, R3, S3 } from "./people.js";
import { DOOR_Z, FRONT, PITCH } from "./mosque.js";

const STEPS = 12, STRIDE = 1.08, SPEED = 1.15, ROW = 1.75, FIRST = -.35, ROWS = 10;
export const EARLY = 480;                               // the first of them come this many seconds before the adhan
const NAMES = ["stand", "ruku", "up", "raise", "sujud", "sit", "dua", "salamR", "salamL"], WALK = NAMES.length;
const ROBES = ["#f6f4ee", "#f6f4ee", "#f3f1ea", "#fbfaf6", "#f6f4ee", "#efe6d2", "#dfe5ee", "#cfd8e6", "#d8cdb8", "#b9c3d2", "#8d97a8", "#e6e0d4"];
const SKINS = ["#c4936f", "#a97652", "#b88460", "#8f5f42", "#cfa27f", "#7a4d33", "#c79671", "#6b432c", "#d6ab8a"], HAIRS = ["#15100d", "#221913", "#120d0b", "#3a271a", "#57504a", "#8b8781", "#1a1310"], CAPS = ["#fbf9f3", "#fbf9f3", "#fbf9f3", "#efe9da", "#e4e9f2", "#2f3f66", "#3b3027"];

export function random(text) {                          // the same prayer always gives the same people
  let h = 2166136261; for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = h + 0x6d2b79f5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

// Places left in the rows, beside the regular men first and then behind them
function placesLeft(spots) {
  const all = [];
  for (let r = 0; r < ROWS; r++) {
    const z = FIRST + r * ROW, taken = spots.filter(s => Math.abs(s[1] - z) < .1).map(s => s[0]), half = taken.length % 2 || !taken.length ? 0 : .5;
    for (let k = -6 + half; k <= 6 - half; k++) { const x = k * PITCH; if (!taken.some(t => Math.abs(t - x) < PITCH * .6)) all.push([x, z, r]); }
  }
  return all.sort((a, b) => a[2] - b[2] || Math.abs(a[0]) - Math.abs(b[0]));
}

// Who comes to one prayer, and when. tl is its timeline, own a two rakah prayer said alone.
export function gather(id, form, tl, own, spots) {
  const rnd = random(id), places = placesLeft(spots), ownTime = own.reduce((s, x) => s + x[1], 0), led = tl.out.filter(s => s.type === "led"), call = tl.out[0].type === "azan" ? tl.out[0].dur : 0;
  let n;
  if (!led.length) n = 2 + rnd() * 5 | 0; else if (tl.out.some(s => s.type === "iqamah")) n = places.length; else n = 8 + rnd() * 12 | 0;
  const start = led.length ? led[0].start : 0, end = led.length ? led.at(-1).start + led.at(-1).dur : 0, stand = tl.out.find(s => s.type === "iqamah")?.start ?? start, duas = tl.out.filter(s => s.type === "dua"), duaEnd = Math.max(end, duas.length ? duas.at(-1).start + duas.at(-1).dur : 0);   // in Ramadan they stay for Taraweeh and Witr
  const comes = []; for (let i = 0; i < n; i++) comes.push(led.length ? (rnd() < .1 ? start - 16 + rnd() * 14 : (call ? 30 - EARLY : -20) + Math.pow(rnd(), .8) * (stand - (call ? 65 - EARLY : 10))) : 10 + rnd() * 420);
  comes.sort((a, b) => a - b);
  // Nobody walks through anybody: each one waits outside, or in his place, until his way is free
  const waits = (list, me, from, inward) => {
    let t = from; const at = (q, e) => along(q, inward ? (e - q.t) * q.speed : (e - q.t) * q.speed), time = me.reach.at(-1) / me.speed;
    for (let tries = 0; tries < 700; tries++) {
      me.t = t; const near = list.filter(q => q.t < t + time && t < q.t + q.reach.at(-1) / q.speed); let hit = false;
      for (let e = t; e < t + time && !hit; e += .3) { const a = at(me, e); hit = near.some(q => { if (e < q.t || e > q.t + q.reach.at(-1) / q.speed) return false; const b = at(q, e); return Math.hypot(a[0] - b[0], a[1] - b[1]) < .62; }); }
      if (!hit) break; t += .7;
    }
    list.push(me); return t;
  };
  const inside = [], done = [], people = comes.map((at, i) => {
    const [x, z] = places[i], side = x < -.1 ? -1 : x > .1 ? 1 : rnd() < .5 ? -1 : 1, lane = z + .8 + rnd() * .14, aisle = side * (6.5 + rnd() * .35);
    // most use the main entrance: straight up the empty rows to their place, and out again along the side
    const gate = rnd() < .6 ? (rnd() - .5) * 1.3 : side * (3.7 + (rnd() - .5) * .6), main = rnd() < .78, away = rnd() < .65, sum = path => { const r = [0]; for (let k = 1; k < path.length; k++) r.push(r[k - 1] + Math.hypot(path[k][0] - path[k - 1][0], path[k][1] - path[k - 1][1])); return r; };
    const byDoor = [[side * 14, DOOR_Z + (rnd() - .5) * .5], [aisle, DOOR_Z + (rnd() - .5) * .3], [aisle, lane], [x, lane], [x, z]];
    const path = main ? [[gate, FRONT + 9], [gate, FRONT - 1.6], [x, Math.max(z + 2.2, 17.5)], [x, z]] : byDoor, reach = sum(path);
    const out = away ? [[x, z], [x, lane], [aisle, lane], [aisle, 17.5], [side * 4.8, 17.5], [gate, FRONT - 1.8], [gate, FRONT + 9]] : byDoor.toReversed(), outReach = sum(out);
    const speed = SPEED * (.9 + rnd() * .22); for (const q of done) if (q.main && q.z < z - .5 && Math.abs(q.x - x) < .5) at = Math.max(at, q.there - (z - q.z) / q.speed + 1.5 - reach.at(-1) / speed);   // whoever goes further forward passes first
    at = waits(inside, { path, reach, speed }, at, true); const walk = reach.at(-1) / speed, there = at + walk, alone = [], slow = rnd() * .5, before = Math.max(there + 2, call + 4 + rnd() * 25);
    let leave; const sits = there < -20 && /dhuhr|jumuah|maghrib/.test(form);   // no voluntary prayer while the sun is at its height or setting (Muslim 831), so he sits until the adhan
    if (!led.length) { alone.push(there + 2, there + ownTime + 6 + rnd() * 8); leave = alone[1] + ownTime + 5 + rnd() * 120; }
    else {
      // Two rakahs before sitting (Bukhari 444), and no voluntary prayer after Fajr and Asr (Bukhari 586)
      const closed = form.endsWith("fajr") || form === "asr", early = call && there < -20 && !sits; if (early) alone.push(there + 2);
      if ((!early || form.endsWith("fajr")) && before + ownTime < stand - 3) alone.push(early ? Math.max(before, alone[0] + ownTime + 5) : before);   // and the Sunnah of Fajr after its adhan
      const r = rnd();
      if (r < .06) leave = end + 25 + rnd() * 90;
      else if (r < .14 && !closed) { alone.push(end + 25 + rnd() * 90); leave = alone.at(-1) + ownTime + 4 + rnd() * 25; }
      else if (r < .55 || closed) leave = duaEnd + 3 + rnd() * 50;
      else { alone.push(duaEnd + 4 + rnd() * 20); leave = alone.at(-1) + ownTime + 4 + rnd() * 20; }
    }
    const p = { at, there, walk, speed, path, reach, out: { path: out, reach: outReach }, gone: outReach.at(-1) / speed, main, alone, until: sits ? there : alone[0] < start || !led.length ? alone[0] : stand, leave, slow, x, z, side }; done.push(p); return p;
  });
  const outside = []; for (const p of [...people].sort((a, b) => a.leave - b.leave)) p.leave = waits(outside, { ...p.out, speed: p.speed }, p.leave + 1.5, false) - 1.5;
  const seated = led.length ? people.filter(p => p.there < start + 12) : people;   // nobody misses the first rakah
  return { people: seated, own, ownTime, n: seated.length };
}

function along({ path, reach }, d) {
  d = Math.min(reach.at(-1), Math.max(0, d)); let k = 1; while (k < reach.length - 1 && d > reach[k]) k++;
  const f = (d - reach[k - 1]) / (reach[k] - reach[k - 1] || 1), a = path[k - 1], b = path[k]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
}
// Where one of them is at a moment: null if not in the mosque, or [x, z, facing, pose, distance walked]
export function whereabouts(p, g, tl, e, stepAt) {
  const RISE = 1.5;
  if (e < p.at || e > p.leave + RISE + p.gone) return null;
  const coming = e < p.there;
  if (coming || e > p.leave + RISE) {
    const way = coming ? p : p.out, d = (e - (coming ? p.at : p.leave + RISE)) * p.speed, m = [-.35, -.12, .12, .35].map(o => along(way, d + o)), x = m.reduce((s, q) => s + q[0], 0) / 4, z = m.reduce((s, q) => s + q[1], 0) / 4;
    const a = along(way, d - .3), b = along(way, d + .3), dx = b[0] - a[0], dz = b[1] - a[1];
    return [x, z, Math.hypot(dx, dz) < .05 ? 0 : Math.atan2(-dx, -dz), "walk", d];
  }
  let pose = "sit";
  if (e > p.leave || e < p.until) pose = "up";            // nobody sits before he has prayed
  else {
    const mine = p.alone.find(s => e >= s && e < s + g.ownTime);
    if (mine !== undefined) pose = stepAt(g.own, e - mine)[0];
    else {
      const seg = tl.out.find(s => e >= s.start && e < s.start + s.dur);
      if (seg?.type === "iqamah") pose = "stand"; else if (seg?.type === "led") pose = e - Math.max(seg.start, p.there) < 1.8 ? "raise" : stepAt(seg.steps, e - seg.start - .7 - p.slow)[0]; else if (seg?.type === "dua") pose = "dua";
    }
  }
  return [p.x, p.z, 0, pose, 0];
}

export function makeCrowd(scene, shapes, spots) {
  // ---- one man, light: some rings of the same kandoora, and simplified head, hands and feet
  const low = Object.fromEntries(Object.entries(shapes.low).map(([k, s]) => {
    const bytes = (t, Kind) => new Kind(Uint8Array.from(atob(t), c => c.charCodeAt(0)).buffer), g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(Float32Array.from(bytes(s.p, Int16Array), v => v / 1e4), 3)); g.setIndex(new THREE.BufferAttribute(bytes(s.i, Uint16Array), 1)); g.computeVertexNormals();
    return [k, { g, c: s.c && Float32Array.from(bytes(s.c, Uint8Array), v => v / 255) }];
  }));
  const throat = new THREE.BufferGeometry(); throat.setIndex(throatIndex()); throat.setAttribute("position", new THREE.BufferAttribute(new Float32Array(THROAT_RINGS * THROAT_SIDES * 3), 3)); low.throat = { g: throat };
  low.shin = { g: shinShape(7, 1) };
  low.eye = { g: new THREE.SphereGeometry(.0135, 6, 4) };
  const pick = [], index = [], part = [], colour = []; let base = 0, from = 0;
  for (const [rows, segs, keep] of [[R1, S1, [0, 1, 2, 3, 4, 6, 8, 11, 14, 18, 22, 26, 29, 31, 32, 33, 34, 35]], [R2, S2, [0, 3, 6, 9, 11, 13]], [R3, S3, [0, 1, 2, 3, 5, 7, 9, 11, 13, 15, 17]], [R3, S3, [0, 1, 2, 3, 5, 7, 9, 11, 13, 15, 17]]]) {
    const n = segs / 2 | 0; for (const r of keep) for (let s = 0; s < n; s++) pick.push(from + r * segs + s * 2);
    for (let i = 0; i < keep.length - 1; i++) for (let j = 0; j < n; j++) { const a = base + i * n + j, b = base + i * n + (j + 1) % n; index.push(a, a + n, b, b, a + n, b + n); }
    base += keep.length * n; from += rows * segs;
  }
  for (let i = 0; i < base; i++) { part.push(0); colour.push(1, 1, 1); }
  const bits = [["head", 1], ["throat", 1], ["beard", 2], ["cap", 3], ["eye", 4, 0], ["eye", 4, 1], ["hand", 1, -1], ["hand", 1, 1], ["foot", 1, -1], ["foot", 1, 1], ["shin", 1, -1], ["shin", 1, 1]].map(([name, kind, side]) => {
    const { g, c } = low[name], n = g.attributes.position.count, flip = (name === "hand" && handBasis(P.stand, side, new THREE.Matrix4()).determinant() < 0) || (name === "foot" && side > 0), ix = g.index.array;
    for (let i = 0; i < ix.length; i += 3) index.push(base + ix[i], base + ix[i + (flip ? 2 : 1)], base + ix[i + (flip ? 1 : 2)]);
    for (let i = 0; i < n; i++) { part.push(kind); colour.push(...(c ? c.slice(i * 3, i * 3 + 3) : [1, 1, 1])); }
    base += n; return { name, g, side };
  });
  const upright = low.head.g.attributes.position.array.slice(), neck = neckCorners(upright);
  const V = base, poses = WALK + STEPS, tex = new Float32Array(V * poses * 2 * 4), full = new Float32Array(ROBE_COUNT * 3), other = new Float32Array(ROBE_COUNT * 3), whole = new THREE.BufferGeometry();
  whole.setIndex(new THREE.BufferAttribute(ROBE_INDEX, 1)); whole.setAttribute("position", new THREE.BufferAttribute(full, 3));
  const m = new THREE.Matrix4(), v = new THREE.Vector3(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1);
  const bake = (row, cur, turn, feet, arms) => {
    let o = 0; const put = (p, n) => { const a = (row * 2 * V + o) * 4, b = ((row * 2 + 1) * V + o) * 4; tex.set([p.x, p.y, p.z, 1], a); tex.set([n.x, n.y, n.z, 0], b); o++; };
    shapeRobe(full, cur, 1.3, 1); const armAt = (R1 * S1 + R2 * S2) * 3, armLong = R3 * S3 * 3;
    if (arms) for (const s of [0, 1]) { shapeRobe(other, arms[s], 1.3, 1); full.set(other.subarray(armAt + s * armLong, armAt + (s + 1) * armLong), armAt + s * armLong); }
    if (feet) for (let i = 0; i < armAt; i += 3) { const l = Math.min(1, Math.max(0, (.95 - full[i + 1]) / .85)), s = Math.min(1, Math.max(0, full[i] / .14 * .5 + .5)); full[i + 2] -= l * l * .8 * (feet[0][0] * (1 - s) + feet[1][0] * s); }   // the hem swings with the legs
    whole.attributes.position.needsUpdate = true; whole.computeVertexNormals(); const N = whole.attributes.normal.array;
    for (const i of pick) put(v.set(full[i * 3], full[i * 3 + 1], full[i * 3 + 2]), new THREE.Vector3(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]));
    for (const { name, g, side } of bits) {
      const hand = arms ? arms[side > 0 ? 1 : 0] : cur;
      if (name === "hand") handBasis(hand, side, m, 0, cur === P.stand && side > 0 ? .028 : 0); else if (name === "shin") { const f = feet ? feet[side > 0 ? 1 : 0] : [cur.foot[0], cur.foot[1]]; shinMatrix([f[0], f[1], cur.foot[2]], [cur.knee[0] + (feet ? f[0] * .45 + .03 : 0), cur.knee[1], cur.knee[2]], side, m); } else if (name === "foot") { const f = feet ? feet[side > 0 ? 1 : 0] : [cur.foot[0], cur.foot[1], cur.feet[0]]; m.compose(v.set(cur.foot[2] * side * .85, f[1], -f[0]), q.setFromEuler(new THREE.Euler(-f[2], -side * .12 * (1 - f[2] / 3), 0)), new THREE.Vector3(-side, 1, 1)); }
      else { m.compose(v.set(0, cur.head[1], -cur.head[0]), q.setFromEuler(new THREE.Euler(-cur.look[0], turn, 0, "YXZ")), one); if (name === "eye") m.multiply(new THREE.Matrix4().makeTranslation(...shapes.eyes[side])); }
      if (name === "throat") { shapeThroat(g.attributes.position.array, cur, m); g.computeVertexNormals(); m.identity(); }
      if (name === "head") { bendNeck(upright, g.attributes.position.array, neck, cur, m); g.computeVertexNormals(); }
      const p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) put(new THREE.Vector3().fromBufferAttribute(p, i).applyMatrix4(m), new THREE.Vector3().fromBufferAttribute(n, i).transformDirection(m));
    }
  };
  NAMES.forEach((name, i) => bake(i, P[name] || P.sit, { salamR: -1.15, salamL: 1.15 }[name] || 0));
  for (let i = 0; i < STEPS; i++) {
    const a = i / STEPS * Math.PI * 2, bob = .012 * Math.cos(a * 2), side = s => a + (s ? Math.PI : 0), lift = P.up, body = { ...lift, hip: [lift.hip[0], lift.hip[1] + bob, lift.hip[2]], neck: [lift.neck[0] + .03, lift.neck[1] + bob, 0], head: [lift.head[0] + .04, lift.head[1] + bob, 0] };
    const feet = [0, 1].map(s => { const c = Math.cos(side(s)), up = Math.max(0, -Math.sin(side(s))); return [STRIDE / 4 * c, .1 + up * .075, c < -.3 ? (-c - .3) * .7 : 0]; });
    const arms = [0, 1].map(s => { const c = -Math.cos(side(s)); return { ...body, elbow: [-.03 + c * .07, 1.13 + bob, .26], hand: [.06 + c * .19, .85 + Math.abs(c) * .025 + bob, .25], dir: [.12 + c * .55, -1, -.03] }; });
    bake(WALK + i, body, 0, feet, arms);
  }
  const map = new THREE.DataTexture(tex, V, poses * 2, THREE.RGBAFormat, THREE.FloatType); map.needsUpdate = true;

  // ---- drawn once for everybody
  const most = placesLeft(spots).length, geo = new THREE.InstancedBufferGeometry(); geo.setIndex(index); geo.instanceCount = most;
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(V * 3), 3)); geo.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(V * 3), 3));
  geo.setAttribute("aId", new THREE.Float32BufferAttribute(part.flatMap((k, i) => [i, k]), 2)); geo.setAttribute("aTint", new THREE.Float32BufferAttribute(colour, 3));
  const each = n => new THREE.InstancedBufferAttribute(new Float32Array(most * n), n), pose = each(3).setUsage(THREE.DynamicDrawUsage), looks = { iRobe: each(3), iSkin: each(3), iHair: each(3), iCap: each(3) };
  geo.setAttribute("iPose", pose); for (const k in looks) geo.setAttribute(k, looks[k]);
  const read = "attribute vec2 aId; attribute vec3 iPose; uniform highp sampler2D poses;\nvec3 posed(float r) { int i = int(aId.x + .5); return mix(texelFetch(poses, ivec2(i, int(iPose.x + .5) * 2 + int(r)), 0).xyz, texelFetch(poses, ivec2(i, int(iPose.y + .5) * 2 + int(r)), 0).xyz, iPose.z); }\n";
  const patch = (material, coloured) => { material.onBeforeCompile = s => {
    s.uniforms.poses = { value: map };
    s.vertexShader = (coloured ? "attribute vec3 aTint, iRobe, iSkin, iHair, iCap; varying vec3 vTint;\n" : "") + read + s.vertexShader.replace("#include <begin_vertex>", "vec3 transformed = posed(0.);").replace("#include <beginnormal_vertex>", "vec3 objectNormal = normalize(posed(1.));" + (coloured ? " float k = aId.y; vTint = aTint * (k < .5 ? iRobe : k < 1.5 ? iSkin : k < 2.5 ? iHair : k < 3.5 ? iCap : vec3(.02, .012, .01));" : ""));
    if (coloured) s.fragmentShader = "varying vec3 vTint;\n" + s.fragmentShader.replace("#include <color_fragment>", "diffuseColor.rgb *= vTint;");
  }; return material; };
  const men = new THREE.InstancedMesh(geo, patch(new THREE.MeshStandardMaterial({ roughness: .85, side: THREE.DoubleSide }), true), most); men.frustumCulled = false; men.castShadow = men.receiveShadow = true; men.customDepthMaterial = patch(new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }), false); scene.add(men);
  const c = document.createElement("canvas"); c.width = c.height = 64; const g2 = c.getContext("2d"), r = g2.createRadialGradient(32, 32, 4, 32, 32, 32); r.addColorStop(0, "rgba(4,8,24,.7)"); r.addColorStop(1, "rgba(4,8,24,0)"); g2.fillStyle = r; g2.fillRect(0, 0, 64, 64);
  const under = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }), most); under.frustumCulled = false; under.renderOrder = 1; scene.add(under);

  const now = Array.from({ length: most }, () => ({ a: 5, b: 5, f: 1 })), ahead = new THREE.Vector3(), clothes = Object.fromEntries(Object.keys(looks).map(k => [k, new Float32Array(most * 3)])), up = new THREE.Vector3(0, 1, 0), tint = new THREE.Color(), size = []; let dressed = "";
  function dress(id) {
    dressed = id; const rnd = random(id + "clothes"), any = l => l[rnd() * l.length | 0];
    for (let i = 0; i < most; i++) { const hair = any(HAIRS); for (const [k, col] of [["iRobe", any(ROBES)], ["iSkin", any(SKINS)], ["iHair", hair], ["iCap", rnd() < .22 ? hair : any(CAPS)]]) { tint.set(col); clothes[k].set([tint.r, tint.g, tint.b], i * 3); } size[i] = .94 + rnd() * .1; now[i] = { a: 5, b: 5, f: 1 }; }
  }
  let far = 0;
  return {
    // Puts everybody where he belongs at this moment, and gives [how many are in the mosque, the last row in use]
    update(id, group, tl, e, dt, stepAt, camera) {
      if (!group) { men.visible = under.visible = false; far = 0; return [0, 0]; }
      if (id !== dressed) dress(id); let inside = 0, n = 0; far = 0; const eye = camera.position; camera.getWorldDirection(ahead);
      for (let i = 0; i < most; i++) {
        const p = group.people[i], w = p && whereabouts(p, group, tl, e, stepAt), s = now[i];
        if (!w || Math.hypot(w[0] - eye.x, w[1] - eye.z) < 1.5) { if (w) inside++; continue; }
        inside++; if (w[3] !== "walk") far = Math.max(far, w[1]);
        if (w[3] === "walk") { const c = (w[4] / STRIDE % 1 + 1) % 1 * STEPS, k = Math.floor(c); s.a = WALK + k; s.b = WALK + (k + 1) % STEPS; s.f = c - k; s.want = "walk"; }
        else {
          const want = NAMES.indexOf(w[3]); if (want !== s.b || s.want === "walk") { s.a = s.f < .5 && s.want !== "walk" ? s.a : s.b; s.b = want; s.f = 0; s.want = w[3]; }
          s.f = Math.min(1, s.f + dt / (s.a === 5 && s.b < 4 || s.b === 4 ? 1.05 : .75));
        }
        if ((w[0] - eye.x) * ahead.x + (w[1] - eye.z) * ahead.z < -1) continue;   // behind the camera: not drawn
        const f = s.want === "walk" ? s.f : s.f * s.f * (3 - 2 * s.f); pose.setXYZ(n, s.a, s.b, f); for (const k in looks) looks[k].array.set(clothes[k].subarray(i * 3, i * 3 + 3), n * 3);
        m.compose(v.set(w[0], 0, w[1]), q.setFromAxisAngle(up, w[2]), one.setScalar(size[i])); men.setMatrixAt(n, m); one.setScalar(1);
        const flat = ["sit", "dua", "sujud", "salamR", "salamL"].includes(w[3]); m.makeScale(.72, 1, flat ? 1.05 : .75).setPosition(w[0], .0145, w[1] - (flat ? .05 : 0)); under.setMatrixAt(n++, m);
      }
      men.count = under.count = n; geo.instanceCount = n; for (const k in looks) looks[k].needsUpdate = true;
      men.visible = under.visible = inside > 0; men.instanceMatrix.needsUpdate = under.instanceMatrix.needsUpdate = pose.needsUpdate = true; return [inside, far];
    },
  };
}

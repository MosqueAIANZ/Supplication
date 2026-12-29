// The world outside the mosque: a palm garden, the city behind it and the sky over Dubai, seen through the
// windows and doors. The sun, the moon and its phase stand where they really are at that moment.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const LAT = 25.2048, LON = 55.2708, QIBLA = 258.3, RAD = Math.PI / 180;
// A direction in the hall, where straight ahead (-z) is the qibla, for a body at this ecliptic longitude
function direction(days, lon, lat = 0) {
  const e = 23.439 * RAD, l = lon * RAD, b = lat * RAD, ra = Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l)), dec = Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l));
  const hour = (280.46062 + 360.98564737 * days + LON) * RAD - ra, f = LAT * RAD, alt = Math.asin(Math.sin(f) * Math.sin(dec) + Math.cos(f) * Math.cos(dec) * Math.cos(hour));
  const az = Math.atan2(-Math.sin(hour), Math.tan(dec) * Math.cos(f) - Math.sin(f) * Math.cos(hour)) - QIBLA * RAD;
  return new THREE.Vector3(Math.sin(az) * Math.cos(alt), Math.sin(alt), -Math.cos(az) * Math.cos(alt));
}
export function heavens(t) {                             // t is Dubai's own clock, in milliseconds
  const d = (t - 4 * 36e5) / 864e5 - 10957.5, g = (357.528 + .9856003 * d) * RAD, sun = 280.46 + .9856474 * d + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g);
  const m = (134.963 + 13.064993 * d) * RAD, F = (93.272 + 13.22935 * d) * RAD, D = (297.85 + 12.190749 * d) * RAD;
  const moon = 218.316 + 13.176396 * d + 6.289 * Math.sin(m) + 1.274 * Math.sin(2 * D - m) + .658 * Math.sin(2 * D);
  return { sun: direction(d, sun), moon: direction(d, moon, 5.128 * Math.sin(F)), lit: (1 - Math.cos((moon - sun) * RAD)) / 2 };
}

const texture = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const dice = seed => () => (seed = seed * 16807 % 2147483647) / 2147483647;

export function makeOutside(scene, { W, BACK, FRONT, DOOR_Z }) {
  const world = new THREE.Group(); scene.add(world); const rnd = dice(77);
  // ---- the sky
  const look = { top: { value: new THREE.Color() }, low: { value: new THREE.Color() }, sun: { value: new THREE.Vector3(0, 1, 0) }, moon: { value: new THREE.Vector3(0, 1, 0) }, night: { value: 0 }, warm: { value: 0 }, time: { value: 0 } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(70, 48, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, toneMapped: false, uniforms: look, vertexShader: "varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `uniform vec3 top, low, sun, moon; uniform float night, warm, time; varying vec3 d;
      float hash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(vec3(i, 1.)), hash(vec3(i + vec2(1, 0), 1.)), f.x), mix(hash(vec3(i + vec2(0, 1), 1.)), hash(vec3(i + 1., 1.)), f.x), f.y); }
      void main() {
        vec3 v = normalize(d); float h = max(v.y, 0.), near = max(dot(v, sun), 0.);
        vec3 c = mix(low, top, pow(h, .55));
        c += vec3(1., .42, .12) * warm * pow(near, 5.) * (1. - h) * .55;
        vec2 q = v.xz / (h + .12) * 1.6 + time * .004; float cloud = noise(q) * .55 + noise(q * 2.3 + 7.) * .3 + noise(q * 5.1) * .15;
        c = mix(c, mix(low * 1.15 + .04, vec3(1., .62, .42), warm * .6), smoothstep(.56, .86, cloud) * smoothstep(.02, .2, h) * (1. - night * .85) * .7);
        c += vec3(1., .93, .75) * (smoothstep(.99955, .99985, dot(v, sun)) * 2. + pow(near, 260.) * .6) * step(-.02, sun.y);
        vec3 cell = floor(v * 90.); float s = hash(cell); vec3 at = (cell + .5) / 90.; c += vec3(.9, .95, 1.) * step(.992, s) * smoothstep(.0045, .0, distance(v, normalize(at) * length(v))) * night * (.6 + .4 * sin(time * 2. + s * 900.)) * smoothstep(.03, .25, h);
        float r = .024; vec3 e = v - moon * dot(v, moon); float m = length(e) / r;                  // the moon is a ball lit by the sun
        if (dot(v, moon) > 0. && moon.y > -.03) { if (m < 1.) { vec3 n = normalize(e / r - moon * sqrt(1. - m * m)); float l = smoothstep(-.03, .12, dot(n, sun)); c = mix(c, vec3(1., .96, .85) * (.85 + .15 * noise(e.xy / r * 3. + e.z / r * 2.)), l * mix(.35, 1., night)); } c += vec3(.55, .62, .8) * exp(-m * .5) * .16 * night; }
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`,
  })); sky.position.set(0, -2, 7); sky.renderOrder = -10; world.add(sky);

  // ---- the city far away, with its lights at night
  const skyline = lights => (g, w, h) => {
    g.clearRect(0, 0, w, h); const r = dice(5); let x = 0;
    for (const [tone, tall] of [["#a9b7cb", .62], ["#8b9cb6", .42]]) for (x = 0; x < w;) {
      const b = 14 + r() * 34, y = h * (tall * (.35 + r() * r() * 1.1)), top = h - y; g.fillStyle = tone; if (!lights) { g.fillRect(x, top, b, y); if (r() < .3) g.fillRect(x + b / 2 - 1, top - 18, 2, 18); else r(); } else r() < .3 || r();
      if (lights) for (let v = top + 4; v < h - 8; v += 6) for (let u = x + 3; u < x + b - 3; u += 5) if (r() < .34) { g.fillStyle = r() < .7 ? "#ffd48a" : "#cfe4ff"; g.fillRect(u, v, 2, 3); }
      x += b + r() * 26;
    }
    for (const m of [.18, .57, .83]) { const X = w * m; if (!lights) { g.fillStyle = "#e4dccb"; for (const o of [-46, 46]) { g.fillRect(X + o - 4, h * .3, 8, h * .7); g.fillRect(X + o - 7, h * .46, 14, 5); g.beginPath(); g.moveTo(X + o - 5, h * .3); g.lineTo(X + o, h * .17); g.lineTo(X + o + 5, h * .3); g.fill(); } g.fillRect(X - 38, h * .74, 76, h * .26); g.beginPath(); g.arc(X, h * .74, 24, Math.PI, 0); g.fill(); } else { g.fillStyle = "#8dffb0"; for (const o of [-46, 46]) g.fillRect(X + o - 5, h * .45, 10, 4); g.fillStyle = "#ffe2a0"; for (let u = -32; u < 34; u += 9) g.fillRect(X + u, h * .82, 4, 12); } }
  };
  const ring = (map, o) => { map.wrapS = THREE.RepeatWrapping; map.repeat.x = 2; const m = new THREE.Mesh(new THREE.CylinderGeometry(62, 62, 13, 64, 1, true), new THREE.MeshBasicMaterial({ map, side: THREE.BackSide, transparent: true, depthWrite: false, toneMapped: false, ...o })); m.position.set(0, 5.2, 7); m.renderOrder = -9; world.add(m); return m.material; };
  const city = ring(texture(2048, 256, skyline(false))), windows = ring(texture(2048, 256, skyline(true)), { blending: THREE.AdditiveBlending });

  // ---- the garden. Its colours are painted in, and all of it is dimmed together as the light goes
  const wind = { value: 0 }, plain = o => { const m = new THREE.MeshBasicMaterial({ toneMapped: false, ...o }); return m; };
  const lawn = plain({ map: texture(512, 512, (g, w, h) => { g.fillStyle = "#5d8f3e"; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { g.fillStyle = ["#6fa349", "#4c7a33", "#7fb356", "#42702f"][rnd() * 4 | 0]; g.globalAlpha = .5; g.fillRect(rnd() * w, rnd() * h, 1.5, 4); } g.globalAlpha = 1; }) }); lawn.map.wrapS = lawn.map.wrapT = THREE.RepeatWrapping; lawn.map.repeat.set(34, 34);
  const stone = plain({ map: texture(256, 256, (g, w, h) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const v = 205 + rnd() * 26 | 0; g.fillStyle = `rgb(${v},${v - 9},${v - 26})`; g.fillRect(x * 64, y * 64, 64, 64); g.strokeStyle = "#a3967d"; g.lineWidth = 3; g.strokeRect(x * 64, y * 64, 64, 64); } }) }); stone.map.wrapS = stone.map.wrapT = THREE.RepeatWrapping;
  const bark = plain({ map: texture(64, 256, (g, w, h) => { const l = g.createLinearGradient(0, 0, w, 0); l.addColorStop(0, "#4d3a27"); l.addColorStop(.4, "#a08160"); l.addColorStop(1, "#45331f"); g.fillStyle = l; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) { g.strokeStyle = "#3c2c1b"; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= w; x += 16) g.lineTo(x, y + (x / 16 % 2) * 9); g.stroke(); } }) }); bark.map.wrapS = bark.map.wrapT = THREE.RepeatWrapping;
  const frond = texture(256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < 46; i++) for (const s of [-1, 1]) { const x = 4 + i * 5.1, l = h * .46 * Math.sin(Math.min(1, (i + 6) / 18) * 1.57) * (1 - Math.pow(i / 46, 3) * .75); g.strokeStyle = ["#5f8f3a", "#79a94a", "#4c7a30"][(i + (s > 0)) % 3]; g.lineWidth = 3.1; g.beginPath(); g.moveTo(x, h / 2); g.lineTo(Math.min(w, x + l * .55), h / 2 + s * l); g.stroke(); } g.strokeStyle = "#a9b765"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke(); });
  const foliage = texture(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < 420; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 106; g.save(); g.translate(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r); g.rotate(rnd() * 6.28); g.fillStyle = ["#3f6d2c", "#588a3a", "#73a549", "#35602a", "#86b558"][rnd() * 5 | 0]; g.beginPath(); g.ellipse(0, 0, 11, 4.6, 0, 0, 7); g.fill(); g.restore(); } });
  const swaying = map => { const m = plain({ map, alphaTest: .45, side: THREE.DoubleSide, vertexColors: true }); m.onBeforeCompile = s => { s.uniforms.wind = wind; s.vertexShader = "uniform float wind;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nfloat hi = max(0., position.y - 1.); transformed.x += sin(wind * .9 + position.z * .7 + position.y) * .022 * hi; transformed.z += cos(wind * .7 + position.x) * .014 * hi;"); }; return m; };
  const palmMat = swaying(frond), leafMat = swaying(foliage), trunks = [], fronds = [], leaves = [];
  const shaded = (g, tone) => { const p = g.attributes.position, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) c.fill(tone(p.getX(i), p.getY(i), p.getZ(i)), i * 3, i * 3 + 3); g.setAttribute("color", new THREE.BufferAttribute(c, 3)); return g; };
  const palm = (x, z, h) => {
    const lean = (rnd() - .5) * .5, turn = rnd() * 6.28, t = new THREE.CylinderGeometry(.13, .2, h, 9, 6, true), p = t.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) + h / 2; p.setXYZ(i, p.getX(i) + lean * (y / h) ** 2, y, p.getZ(i)); } t.attributes.uv.array.forEach((v, i, a) => { if (i % 2) a[i] = v * h / 1.2; }); trunks.push(t.translate(x, 0, z));
    const n = 24; for (let k = 0; k < n; k++) {
      const level = k / n, up = 1.05 - level * 1.75, len = 2 + rnd() * .5, g = new THREE.PlaneGeometry(len, .85, 6, 2), q = g.attributes.position;
      for (let i = 0; i < q.count; i++) { const u = q.getX(i) / len + .5, s = q.getY(i); q.setXYZ(i, u * len * Math.cos(up * (1 - u * .5)), Math.sin(up) * u * len - u * u * (1.15 + level * .5) - Math.abs(s) * .45, s); }
      shaded(g, (a, b, c) => .62 + .38 * Math.min(1, Math.max(0, 1 - level * .7 + Math.hypot(a, c) * .12)));
      fronds.push(g.rotateY(turn + k * 2.39996).translate(x + lean, h, z));
    }
  };
  const tree = (x, z, h, r) => {
    trunks.push(new THREE.CylinderGeometry(.09, .17, h, 8, 1, true).translate(x, h / 2, z)); for (let k = 0; k < 3; k++) trunks.push(new THREE.CylinderGeometry(.03, .08, r * 1.2, 6, 1, true).translate(0, r * .6, 0).rotateZ(.7).rotateY(k * 2.1 + x).translate(x, h * .85, z));
    for (let k = 0; k < 46; k++) { const a = rnd() * 6.28, b = Math.acos(1 - rnd() * 1.5), d = r * (.55 + rnd() * .45), s = r * (.75 + rnd() * .35), X = Math.sin(b) * Math.cos(a) * d, Y = Math.cos(b) * d * .75, Z = Math.sin(b) * Math.sin(a) * d; leaves.push(shaded(new THREE.PlaneGeometry(s, s), () => .5 + .5 * Math.min(1, Math.max(0, .5 + Y / r * .7))).rotateX(rnd() * 3).rotateY(rnd() * 6.28).translate(x + X, h + r * .55 + Y, z + Z)); }
  };
  for (const side of [-1, 1]) {
    for (let z = BACK - 3; z < FRONT + 3; z += 3.3) if (Math.abs(z - DOOR_Z) > 1.9) palm(side * (W + 3.4 + rnd() * .8), z + rnd() * .6, 3.6 + rnd() * 1.3);
    for (let z = BACK - 5; z < FRONT + 6; z += 4.1) if (Math.abs(z - DOOR_Z) > 2.6) tree(side * (W + 8 + rnd() * 3), z + rnd(), 2 + rnd() * .7, 1.7 + rnd() * .6);
    for (let z = FRONT + 3; z < FRONT + 20; z += 3.6) palm(side * 5.7, z, 3.8 + rnd()); for (let z = FRONT + 5; z < FRONT + 22; z += 5) tree(side * (10 + rnd() * 3), z, 2.3, 2);
  }
  for (const x of [-9, -6.2, -3, .4, 3.4, 6.4, 9.2]) (Math.abs(x) > 5 ? palm : tree)(x, BACK - 4.5 - rnd() * 2, Math.abs(x) > 5 ? 4.2 : 2.2, 1.9);
  // clipped hedges with flowers along the walls and paths
  const hedge = [], flower = [], bed = (x, z, w, d) => { hedge.push(shaded(new THREE.BoxGeometry(w, .5, d, Math.ceil(w / .5), 1, Math.ceil(d / .5)), (a, b) => .55 + (b > 0 ? .4 : 0)).translate(x, .25, z)); for (let i = 0; i < (w + d) * 7; i++) flower.push([x + (rnd() - .5) * w, .5 + rnd() * .05, z + (rnd() - .5) * d]); };
  for (const side of [-1, 1]) { bed(side * (W + 1.9), (BACK + DOOR_Z - 1.8) / 2, .7, DOOR_Z - 1.8 - BACK); bed(side * (W + 1.9), (FRONT + DOOR_Z + 1.8) / 2, .7, FRONT - DOOR_Z - 1.8); bed(side * 4.75, FRONT + 11, .6, 16); }
  const hedgeMap = foliage.clone(); hedgeMap.wrapS = hedgeMap.wrapT = THREE.RepeatWrapping; hedgeMap.repeat.set(9, 1.2); const hedgeMat = plain({ map: hedgeMap, vertexColors: true });
  const bloom = plain({ vertexColors: true }), blooms = flower.map(([x, y, z], i) => { const g = new THREE.OctahedronGeometry(.045, 0).translate(x, y, z), c = new THREE.Color(["#f2f0ff", "#e84a7a", "#ffcf4a", "#d9468f"][i % 4]), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let k = 0; k < n; k++) a.set([c.r, c.g, c.b], k * 3); g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g; });
  const put = (list, m) => { const o = new THREE.Mesh(mergeGeometries(list.map(g => g.index ? g.toNonIndexed() : g)), m); world.add(o); return o; };
  put(trunks, bark); put(fronds, palmMat); put(leaves, leafMat); put(hedge, hedgeMat); put(blooms, bloom);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(66, 48).rotateX(-Math.PI / 2), lawn); ground.position.set(0, -.05, 7); world.add(ground);
  const paved = (x, z, w, d) => { const g = new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * w / 2, u.getY(i) * d / 2); return g.translate(x, -.03, z); };
  put([paved(0, FRONT + 13, 8.6, 26), ...[-1, 1].flatMap(s => [paved(s * (W + 9), DOOR_Z, 18, 3.2), paved(s * (W + .75), (FRONT + BACK) / 2, 1.5, FRONT - BACK)])], stone);
  // garden lamps, lit from sunset to sunrise
  const posts = [], glow = new THREE.SpriteMaterial({ map: texture(128, 128, g => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,244,214,1)"); r.addColorStop(.12, "rgba(255,218,140,.85)"); r.addColorStop(.4, "rgba(255,180,90,.22)"); r.addColorStop(1, "rgba(255,160,70,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); }), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, toneMapped: false });
  const lamp = (x, z) => { posts.push(new THREE.CylinderGeometry(.03, .05, 1.9, 7).translate(x, .95, z)); posts.push(new THREE.SphereGeometry(.1, 10, 8).translate(x, 1.95, z)); const s = new THREE.Sprite(glow); s.position.set(x, 1.95, z); s.scale.setScalar(1.9); world.add(s); const p = new THREE.Mesh(new THREE.CircleGeometry(2.1, 24).rotateX(-Math.PI / 2), pool); p.position.set(x, -.02, z); world.add(p); };
  const pool = new THREE.MeshBasicMaterial({ map: texture(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,205,120,.55)"); r.addColorStop(1, "rgba(255,190,100,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, toneMapped: false });
  for (const s of [-1, 1]) { for (const z of [BACK + 2, DOOR_Z - 2, DOOR_Z + 2, 9.8, 16.4]) lamp(s * (W + 2.7), z); for (const z of [FRONT + 3, FRONT + 9, FRONT + 15]) lamp(s * 4, z); }
  put(posts, plain({ color: "#2b2f3d" }));

  const dim = [lawn, stone, bark, palmMat, leafMat, hedgeMat, bloom], sunny = new THREE.Color("#fff6e2"), orange = new THREE.Color("#ff9f6b"), blue = new THREE.Color("#4a6ab8"), tone = new THREE.Color(), C = s => new THREE.Color(s);
  const DAY = [C("#2f7fd0"), C("#bfe0f3")], EDGE = [C("#3d4f93"), C("#f3a27a")], NIGHT = [C("#050a1e"), C("#15264d")];
  let last = -1e9;
  return {
    world,
    // by is how high the sun is: all the light outside follows from it
    tick(t) {
      wind.value = look.time.value = t / 1000 % 5e4; if (Math.abs(t - last) < 5000) return; last = t;
      const { sun, moon } = heavens(t), high = Math.asin(sun.y) / RAD, ease = (a, b) => { const x = Math.min(1, Math.max(0, (high - a) / (b - a))); return x * x * (3 - 2 * x); };
      const day = ease(-1, 14), dusk = ease(-15, -1), night = 1 - ease(-13, -4); look.sun.value.copy(sun); look.moon.value.copy(moon); look.night.value = night; look.warm.value = dusk * (1 - ease(3, 18));
      for (const [k, u] of [[0, look.top], [1, look.low]]) u.value.copy(NIGHT[k]).lerp(EDGE[k], dusk).lerp(DAY[k], day);
      tone.copy(blue).multiplyScalar(.3).lerp(orange.clone().multiplyScalar(.5), dusk).lerp(sunny, day); for (const m of dim) m.color.copy(tone);
      city.color.copy(look.low.value).lerp(C("#ffffff"), day * .45).multiplyScalar(.45 + day * .5); windows.opacity = night; glow.opacity = 1 - ease(-2, 2); pool.opacity = (1 - ease(-2, 2)) * .8;
    },
  };
}

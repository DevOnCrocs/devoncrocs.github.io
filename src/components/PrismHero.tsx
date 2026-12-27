"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { Star } from "@phosphor-icons/react";

const UNIT_SIDE = 0.57;
const DEPTH_RATIO = 0.42 / UNIT_SIDE;
const FILLET_RATIO = 0.014 / UNIT_SIDE;
const CORNER_SEGMENTS = 4;
const BEVEL_SEGMENTS = 4;
const EDGE_SEGMENTS = 16;
const CAMERA_FOV = 48;
const BASE_YAW_DEG = 20;
const BASE_PITCH_DEG = 12;
const CAMERA_ORBIT_DEG = 18;
const CAMERA_ORBIT_LERP = 0.08;
const LAMP_AIM_LERP = 0.12;
const INCIDENCE = { top: -35, mid: 60, bottom: 75 };
const GLASS = { ior: 1.645, absorption: [1, 1, 0.54] as const, reflectionStrength: 2.35, exposure: 2.4 };
const AUTO_POINTER_PERIOD = 14;
const AUTO_POINTER_RADIUS = 0.65;
const CAUCHY_A = 1.2;
const CAUCHY_B = 0.1;
const N = 72;

function spectral(l: number): [number, number, number] {
  let r = 0;
  let g = 0;
  let b = 0;
  if (l < 440) {
    r = (-(l - 440) / 60) * 0.6;
    b = 1;
  } else if (l < 490) {
    g = (l - 440) / 50;
    b = 1;
  } else if (l < 510) {
    g = 1;
    b = -(l - 510) / 20;
  } else if (l < 580) {
    r = (l - 510) / 70;
    g = 1;
  } else if (l < 645) {
    r = 1;
    g = -(l - 645) / 65;
  } else {
    r = 1;
  }
  return [r, g, b];
}

const SPECTRUM = (() => {
  const raw: { l: number; n: number; c: [number, number, number] }[] = [];
  for (let i = 0; i < N; i++) {
    const l = 410 + (285 * i) / (N - 1);
    raw.push({ l, n: CAUCHY_A + CAUCHY_B / Math.pow(l / 1000, 2), c: spectral(l) });
  }
  const sum = [0, 0, 0];
  raw.forEach((s) => s.c.forEach((x, k) => (sum[k] += x)));
  return raw.map((s) => {
    const bal = s.c.map((x, k) => x / sum[k]);
    const m = Math.max(...bal);
    return {
      n: s.n,
      vivid: s.c.map((x) => Math.round(x * 255)).join(","),
      rgb: bal.map((x) => Math.round((x / m) * 255)).join(","),
      w: m,
    };
  });
})();

type Vec2 = { x: number; y: number };
const v = (x: number, y: number): Vec2 => ({ x, y });
const sub = (a: Vec2, b: Vec2) => v(a.x - b.x, a.y - b.y);
const add = (a: Vec2, b: Vec2) => v(a.x + b.x, a.y + b.y);
const mul = (a: Vec2, s: number) => v(a.x * s, a.y * s);
const dot = (a: Vec2, b: Vec2) => a.x * b.x + a.y * b.y;
const norm = (a: Vec2) => {
  const l = Math.hypot(a.x, a.y) || 1;
  return v(a.x / l, a.y / l);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpV = (a: Vec2, b: Vec2, t: number) => v(lerp(a.x, b.x, t), lerp(a.y, b.y, t));
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
const rad = (d: number) => (d * Math.PI) / 180;

const GLSL_COMMON = /* glsl */ `
  vec3 srgbToLinear(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }
  vec3 linearToSrgb(vec3 c) { c = max(c, 0.0); return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }

  float panelMask(vec3 dir, vec3 pdir, vec2 size, float feather) {
    vec3 f = normalize(pdir);
    vec3 helper = abs(f.y) > 0.92 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
    vec3 r = normalize(cross(helper, f));
    vec3 u = cross(f, r);
    float facing = dot(dir, f);
    if (facing <= 0.01) return 0.0;
    float lx = abs(dot(dir, r) / facing);
    float ly = abs(dot(dir, u) / facing);
    return (1.0 - smoothstep(size.x, size.x + feather, lx)) * (1.0 - smoothstep(size.y, size.y + feather, ly));
  }
  vec3 studio(vec3 dIn) {
    vec3 d = normalize(dIn);
    float floorBlend = 1.0 - smoothstep(-0.22, -0.02, d.y);
    vec3 room = mix(vec3(0.00025, 0.0003, 0.0004), vec3(0.006, 0.007, 0.009), floorBlend);
    float negativeZ = 1.0 - smoothstep(-0.08, 0.08, d.z);
    float aboveFloor = smoothstep(-0.28, -0.08, d.y);
    room = mix(room, vec3(0.00002), negativeZ * aboveFloor);
    float horizon = exp(-abs(d.y + 0.1) * 22.0) * 0.0012;
    vec3 c = room + vec3(horizon, horizon * 0.96, horizon * 0.9);
    c += vec3(0.82, 0.84, 0.88) * panelMask(d, vec3(-0.82, 0.08, 0.57), vec2(1.35, 1.1), 0.22) * 0.011;
    c += vec3(1.0, 0.97, 0.91) * panelMask(d, vec3(0.0, -0.707, 0.707), vec2(0.38, 0.62), 0.18) * 0.22;
    c += vec3(0.76, 0.88, 1.0) * panelMask(d, vec3(0.612, 0.354, 0.707), vec2(0.5, 0.16), 0.035) * 20.0;
    vec3 mapped = c / (vec3(1.0) + c);
    return srgbToLinear(pow(max(mapped, vec3(0.0)), vec3(1.0 / 2.2))) * uExposure;
  }
  float dielectricFresnel(float f0, float facing) {
    float m = 1.0 - clamp(facing, 0.0, 1.0);
    float m2 = m * m;
    return f0 + (1.0 - f0) * m2 * m2 * m;
  }
`;

const GLASS_VERT = /* glsl */ `
  varying vec3 vPos;
  varying vec3 vNormal;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vPos = world.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const GLASS_UNIFORMS = `
  uniform vec4 uPlanes[5];
  uniform float uIor;
  uniform float uF0;
  uniform float uReflection;
  uniform float uExposure;
  uniform float uLimit;
  uniform float uEps;
  varying vec3 vPos;
  varying vec3 vNormal;
`;

const FRONT_FRAG = /* glsl */ `
  ${GLASS_UNIFORMS}
  uniform sampler2D uScene;
  uniform vec2 uResolution;
  uniform vec3 uAbsorption;
  uniform mat4 uViewProj;
  ${GLSL_COMMON}
  float planeExit(vec3 o, vec3 d, vec4 p) {
    float den = dot(p.xyz, d);
    if (den <= 0.00001) return 1e9;
    float t = (p.w - dot(p.xyz, o)) / den;
    return t > uEps * 0.5 ? t : 1e9;
  }
  void main() {
    vec3 n = normalize(vNormal);
    vec3 view = normalize(cameraPosition - vPos);
    vec3 incident = -view;
    float facing = clamp(dot(view, n), 0.0, 1.0);
    vec3 reflectedEnv = studio(reflect(incident, n));
    float fresnel = dielectricFresnel(uF0, facing);

    vec3 inside = normalize(refract(incident, n, 1.0 / uIor));
    vec3 origin = vPos + inside * uEps;
    float t = 1e9;
    for (int i = 0; i < 5; i++) t = min(t, planeExit(origin, inside, uPlanes[i]));
    bool valid = t < uLimit;
    vec2 uv = gl_FragCoord.xy / uResolution;
    if (valid) {
      vec4 clip = uViewProj * vec4(origin + inside * t, 1.0);
      uv = clip.xy / max(clip.w, 0.00001) * 0.5 + 0.5;
    }
    vec2 half_ = 0.5 / uResolution;
    vec3 background = texture2D(uScene, clamp(uv, half_, 1.0 - half_)).rgb;
    vec3 transmitted = valid ? background * exp(-uAbsorption * t) : vec3(0.0);
    vec3 reflected = reflectedEnv * uReflection;
    float grazing = pow(1.0 - facing, 1.5);

    float lum = dot(reflectedEnv, vec3(0.2126, 0.7152, 0.0722));
    float panel = smoothstep(0.5, 0.82, lum);
    vec3 physical = transmitted * (1.0 - fresnel) + reflected * fresnel;
    vec3 highlight = max(reflected * panel * clamp(uReflection * 0.4, 0.0, 0.7) * (0.65 + 0.35 * grazing), vec3(0.0));
    vec3 color = max(physical, vec3(0.0)) + highlight;

    vec3 over = max(color - 0.8, 0.0);
    color = min(color, 0.8) + 0.2 * (1.0 - exp(-over / 0.2));
    gl_FragColor = vec4(linearToSrgb(color), 1.0);
  }
`;

const BACK_FRAG = /* glsl */ `
  ${GLASS_UNIFORMS}
  ${GLSL_COMMON}
  struct Exit { vec3 pos; vec3 dir; vec3 inc; vec3 nIn; float escaped; int plane; };

  float nextSurface(vec3 o, vec3 d, int departed, out int planeIndex, out vec3 outward) {
    float best = 1e9; planeIndex = 5; outward = vec3(0.0);
    for (int i = 0; i < 5; i++) {
      if (i == departed) continue;
      vec4 p = uPlanes[i];
      float den = dot(p.xyz, d);
      if (den <= 0.00001) continue;
      float t = (p.w - dot(p.xyz, o)) / den;
      if (t >= 0.0 && t < best) { best = t; planeIndex = i; outward = p.xyz; }
    }
    return best;
  }
  Exit traceExit(vec3 pos, vec3 dir, vec3 nIn, int plane) {
    for (int b = 0; b <= 3; b++) {
      vec3 tr = refract(dir, nIn, uIor);
      if (length(tr) > 0.00001) return Exit(pos, tr, dir, nIn, 1.0, plane);
      dir = reflect(dir, nIn);
      int pi; vec3 outward;
      float t = nextSurface(pos, dir, plane, pi, outward);
      if (t >= uLimit) break;
      pos += dir * t; plane = pi; nIn = -outward;
    }
    return Exit(pos, dir, dir, nIn, 0.0, plane);
  }
  void main() {
    vec3 view = normalize(cameraPosition - vPos);
    vec3 incident = -view;
    vec3 inward = -normalize(vNormal);
    Exit ex = traceExit(vPos, incident, inward, 5);

    vec3 rDir = reflect(ex.inc, ex.nIn);
    int pi; vec3 outward;
    float t = nextSurface(ex.pos, rDir, ex.plane, pi, outward);
    Exit rex;
    if (t >= uLimit) rex = Exit(ex.pos, rDir, rDir, ex.nIn, 0.0, ex.plane);
    else rex = traceExit(ex.pos + rDir * t, rDir, -outward, pi);
    float rFacing = clamp(-dot(rex.inc, rex.nIn), 0.0, 1.0);
    float rTrans = rex.escaped > 0.5 ? 1.0 - dielectricFresnel(uF0, rFacing) : 0.0;
    vec3 env = studio(rex.dir) * uReflection * rTrans;
    float facing = clamp(-dot(ex.inc, ex.nIn), 0.0, 1.0);
    float weight = ex.escaped > 0.5 ? dielectricFresnel(uF0, facing) : 1.0;
    gl_FragColor = vec4(env * weight, weight);
  }
`;

const QUAD_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const SCENE_FRAG = /* glsl */ `
  uniform sampler2D uLight;
  uniform vec3 uBg;
  varying vec2 vUv;
  vec3 srgbToLinear(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }
  void main() {
    vec4 l = texture2D(uLight, vUv);
    vec3 c = 1.0 - (1.0 - uBg) * (1.0 - l.rgb * l.a);
    gl_FragColor = vec4(srgbToLinear(c), 1.0);
  }
`;

const COPY_FRAG = /* glsl */ `
  uniform sampler2D uScene;
  varying vec2 vUv;
  vec3 linearToSrgb(vec3 c) { c = max(c, 0.0); return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
  void main() { gl_FragColor = vec4(linearToSrgb(texture2D(uScene, vUv).rgb), 1.0); }
`;

function outwardNormal(a: [number, number], b: [number, number]): [number, number] {
  const ex = b[0] - a[0];
  const ey = b[1] - a[1];
  const l = Math.hypot(ex, ey) || 1;
  return [ey / l, -ex / l];
}

function roundedTriangleContour(corners: [number, number][], radius: number) {
  const arcs = corners.map((corner, index) => {
    const prev = corners[(index + 2) % 3];
    const next = corners[(index + 1) % 3];
    const n2 = (a: [number, number]): [number, number] => {
      const l = Math.hypot(a[0], a[1]) || 1;
      return [a[0] / l, a[1] / l];
    };
    const toPrev = n2([prev[0] - corner[0], prev[1] - corner[1]]);
    const toNext = n2([next[0] - corner[0], next[1] - corner[1]]);
    const half = Math.acos(clamp(toPrev[0] * toNext[0] + toPrev[1] * toNext[1], -1, 1)) / 2;
    const tangentDistance = radius / Math.max(Math.tan(half), 1e-6);
    const centerDistance = radius / Math.max(Math.sin(half), 1e-6);
    const bis = n2([toPrev[0] + toNext[0], toPrev[1] + toNext[1]]);
    const c: [number, number] = [corner[0] + bis[0] * centerDistance, corner[1] + bis[1] * centerDistance];
    const start: [number, number] = [corner[0] + toPrev[0] * tangentDistance, corner[1] + toPrev[1] * tangentDistance];
    const end: [number, number] = [corner[0] + toNext[0] * tangentDistance, corner[1] + toNext[1] * tangentDistance];
    const a0 = Math.atan2(start[1] - c[1], start[0] - c[0]);
    let a1 = Math.atan2(end[1] - c[1], end[0] - c[0]);
    while (a1 <= a0) a1 += Math.PI * 2;
    return Array.from({ length: CORNER_SEGMENTS + 1 }, (_, s) => {
      const a = a0 + ((a1 - a0) * s) / CORNER_SEGMENTS;
      const n: [number, number] = [Math.cos(a), Math.sin(a)];
      return { position: [c[0] + n[0] * radius, c[1] + n[1] * radius] as [number, number], normal: n };
    });
  });

  return arcs.flatMap((arc, index) => {
    const end = arc[arc.length - 1];
    const nextStart = arcs[(index + 1) % 3][0];
    const edgeNormal = outwardNormal(corners[index], corners[(index + 1) % 3]);
    const straight = Array.from({ length: EDGE_SEGMENTS - 1 }, (_, s) => {
      const k = (s + 1) / EDGE_SEGMENTS;
      return {
        position: [
          end.position[0] + (nextStart.position[0] - end.position[0]) * k,
          end.position[1] + (nextStart.position[1] - end.position[1]) * k,
        ] as [number, number],
        normal: edgeNormal,
      };
    });
    return [...arc, ...straight];
  });
}

function prismMeshData(corners: [number, number][], backZ: number, frontZ: number, radiusIn: number) {
  const depth = Math.max(0, frontZ - backZ);
  const radius = Math.min(radiusIn, depth * 0.45);
  const contour = roundedTriangleContour(corners, radius);
  const vertices: number[] = [];
  const indices: number[] = [];
  const rings: number[][] = [];

  const push = (p: [number, number, number], n: [number, number, number]) => {
    const i = vertices.length / 6;
    vertices.push(...p, ...n);
    return i;
  };
  const addRing = (theta: number, z: number, zNormal: number) => {
    const inset = radius * (1 - Math.cos(theta));
    const xy = Math.cos(theta);
    const ring = contour.map(({ position, normal }) =>
      push(
        [position[0] - normal[0] * inset, position[1] - normal[1] * inset, z],
        [normal[0] * xy, normal[1] * xy, zNormal]
      )
    );
    rings.push(ring);
  };

  const maxTheta = Math.PI / 2 - 0.06;
  const maxSine = Math.sin(maxTheta);
  for (let s = BEVEL_SEGMENTS; s >= 0; s--) {
    const th = (maxTheta * s) / BEVEL_SEGMENTS;
    addRing(th, backZ + radius - (radius * Math.sin(th)) / maxSine, -Math.sin(th));
  }
  for (let s = 0; s <= BEVEL_SEGMENTS; s++) {
    const th = (maxTheta * s) / BEVEL_SEGMENTS;
    addRing(th, frontZ - radius + (radius * Math.sin(th)) / maxSine, Math.sin(th));
  }
  for (let b = 0; b < rings.length - 1; b++) {
    const cur = rings[b];
    const nxt = rings[b + 1];
    for (let p = 0; p < contour.length; p++) {
      const f = (p + 1) % contour.length;
      indices.push(cur[p], cur[f], nxt[f], cur[p], nxt[f], nxt[p]);
    }
  }
  const addCap = (src: number[], normal: [number, number, number], reverse: boolean) => {
    const cap = src.map((i) => push([vertices[i * 6], vertices[i * 6 + 1], vertices[i * 6 + 2]], normal));
    const c = [0, 1, 2].map((k) => cap.reduce((s, i) => s + vertices[i * 6 + k], 0) / cap.length) as [
      number,
      number,
      number,
    ];
    const ci = push(c, normal);
    for (let p = 0; p < cap.length; p++) {
      const f = (p + 1) % cap.length;
      if (reverse) indices.push(ci, cap[f], cap[p]);
      else indices.push(ci, cap[p], cap[f]);
    }
  };
  addCap(rings[0], [0, 0, -1], true);
  addCap(rings[rings.length - 1], [0, 0, 1], false);
  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices) };
}

export function PrismHero() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const glRef = useRef<HTMLCanvasElement | null>(null);
  const fxRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const stageRaw = stageRef.current;
    const glRaw = glRef.current;
    const fxRaw = fxRef.current;
    if (!stageRaw || !glRaw || !fxRaw) return;
    const stage: HTMLDivElement = stageRaw;
    const glCv: HTMLCanvasElement = glRaw;
    const fx: HTMLCanvasElement = fxRaw;

    const ctxRaw = fx.getContext("2d");
    const bc = document.createElement("canvas");
    const bxRaw = bc.getContext("2d");
    const sm = document.createElement("canvas");
    const smxRaw = sm.getContext("2d");
    if (!ctxRaw || !bxRaw || !smxRaw) return;
    const ctx: CanvasRenderingContext2D = ctxRaw;
    const bx: CanvasRenderingContext2D = bxRaw;
    const smx: CanvasRenderingContext2D = smxRaw;

    const canFilter = (() => {
      const t = document.createElement("canvas").getContext("2d");
      if (!t) return false;
      t.filter = "blur(2px)";
      return t.filter === "blur(2px)";
    })();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0;
    let H = 0;
    let dpr = 1;
    let fxScale = 1;
    let mobile = false;
    let S = 0;
    let far = 0;
    let center = v(0, 0);
    let tri: Vec2[] = [];
    let edges: { a: Vec2; b: Vec2; n: Vec2 }[] = [];
    let aimTarget = [0.5, 0.5];
    const aim = [0.5, 0.5];
    let orbitTarget = [0, 0];
    const orbit = [0, 0];
    let lastPointer = -1e9;
    let isVisible = true;
    let rafId = 0;

    let renderer: THREE.WebGLRenderer | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let rt: THREE.WebGLRenderTarget | null = null;
    let lightTex: THREE.CanvasTexture | null = null;
    let prismGeo: THREE.BufferGeometry | null = null;
    let sceneBg: THREE.Scene | null = null;
    let sceneBack: THREE.Scene | null = null;
    let sceneCopy: THREE.Scene | null = null;
    let sceneFront: THREE.Scene | null = null;
    let frontMat: THREE.ShaderMaterial | null = null;
    let backMat: THREE.ShaderMaterial | null = null;
    let copyMat: THREE.ShaderMaterial | null = null;
    let bgMat: THREE.ShaderMaterial | null = null;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas: glCv,
        antialias: true,
        powerPreference: "high-performance",
      });
      if (!renderer.capabilities.isWebGL2) throw new Error("webgl2 required");
      renderer.autoClear = false;
      renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
      renderer.toneMapping = THREE.NoToneMapping;
      renderer.setClearColor(0x000000, 1);
      camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, 1, 100000);

      lightTex = new THREE.CanvasTexture(fx);
      lightTex.minFilter = lightTex.magFilter = THREE.LinearFilter;
      lightTex.generateMipmaps = false;
      rt = new THREE.WebGLRenderTarget(1, 1, {
        type: THREE.HalfFloatType,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        depthBuffer: false,
      });

      const makeQuad = (mat: THREE.ShaderMaterial) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
        m.frustumCulled = false;
        const s = new THREE.Scene();
        s.add(m);
        return s;
      };

      bgMat = new THREE.ShaderMaterial({
        vertexShader: QUAD_VERT,
        fragmentShader: SCENE_FRAG,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          uLight: { value: lightTex },
          uBg: { value: new THREE.Vector3(0x15 / 255, 0x15 / 255, 0x17 / 255) },
        },
      });
      copyMat = new THREE.ShaderMaterial({
        vertexShader: QUAD_VERT,
        fragmentShader: COPY_FRAG,
        depthTest: false,
        depthWrite: false,
        uniforms: { uScene: { value: rt.texture } },
      });
      sceneBg = makeQuad(bgMat);
      sceneCopy = makeQuad(copyMat);

      const glassUniforms = () => ({
        uPlanes: { value: Array.from({ length: 5 }, () => new THREE.Vector4()) },
        uIor: { value: GLASS.ior },
        uF0: { value: Math.pow((GLASS.ior - 1) / (GLASS.ior + 1), 2) },
        uReflection: { value: GLASS.reflectionStrength },
        uExposure: { value: GLASS.exposure },
        uLimit: { value: 1e4 },
        uEps: { value: 0.1 },
      });
      backMat = new THREE.ShaderMaterial({
        vertexShader: GLASS_VERT,
        fragmentShader: BACK_FRAG,
        uniforms: glassUniforms(),
        side: THREE.BackSide,
        depthTest: false,
        depthWrite: false,
        transparent: true,
        blending: THREE.CustomBlending,
        blendEquation: THREE.AddEquation,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneMinusSrcAlphaFactor,
      });
      frontMat = new THREE.ShaderMaterial({
        vertexShader: GLASS_VERT,
        fragmentShader: FRONT_FRAG,
        side: THREE.FrontSide,
        uniforms: {
          ...glassUniforms(),
          uScene: { value: rt.texture },
          uResolution: { value: new THREE.Vector2(1, 1) },
          uAbsorption: { value: new THREE.Vector3() },
          uViewProj: { value: new THREE.Matrix4() },
        },
      });
      sceneBack = new THREE.Scene();
      sceneFront = new THREE.Scene();
      fx.style.display = "none";
    } catch {
      renderer = null;
      fx.style.display = "block";
    }

    function computeEdges() {
      const c = v((tri[0].x + tri[1].x + tri[2].x) / 3, (tri[0].y + tri[1].y + tri[2].y) / 3);
      edges = tri.map((a, i) => {
        const b = tri[(i + 1) % 3];
        const d = norm(sub(b, a));
        let n = v(d.y, -d.x);
        if (dot(n, sub(lerpV(a, b, 0.5), c)) < 0) n = mul(n, -1);
        return { a, b, n };
      });
    }

    function updateCamera() {
      if (!renderer || !camera || !frontMat) return;
      const D = H / 2 / Math.tan(rad(CAMERA_FOV / 2));
      const yaw = rad(BASE_YAW_DEG + orbit[0] * CAMERA_ORBIT_DEG);
      const pitch = rad(BASE_PITCH_DEG - orbit[1] * CAMERA_ORBIT_DEG);
      camera.position.set(
        Math.sin(yaw) * Math.cos(pitch) * D,
        Math.sin(pitch) * D,
        Math.cos(yaw) * Math.cos(pitch) * D
      );
      camera.lookAt(0, 0, 0);
      camera.near = D * 0.2;
      camera.far = D * 4;
      camera.aspect = W / H;
      camera.setViewOffset(W, H, W / 2 - center.x, H / 2 - center.y, W, H);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld(true);
      frontMat.uniforms.uViewProj.value.multiplyMatrices(
        camera.projectionMatrix,
        camera.matrixWorldInverse
      );
    }

    function buildPrism() {
      if (!renderer || !sceneBack || !sceneFront || !backMat || !frontMat) return;
      if (prismGeo) prismGeo.dispose();
      sceneBack.clear();
      sceneFront.clear();
      const R = S / Math.sqrt(3);
      const corner = (deg: number): [number, number] => [Math.cos(rad(deg)) * R, Math.sin(rad(deg)) * R];
      const corners = [corner(90), corner(210), corner(330)];
      const depth = S * DEPTH_RATIO;
      const { vertices, indices } = prismMeshData(corners, -depth / 2, depth / 2, S * FILLET_RATIO);
      prismGeo = new THREE.BufferGeometry();
      const buf = new THREE.InterleavedBuffer(vertices, 6);
      prismGeo.setAttribute("position", new THREE.InterleavedBufferAttribute(buf, 3, 0));
      prismGeo.setAttribute("normal", new THREE.InterleavedBufferAttribute(buf, 3, 3));
      prismGeo.setIndex(new THREE.BufferAttribute(indices, 1));
      sceneBack.add(new THREE.Mesh(prismGeo, backMat));
      sceneFront.add(new THREE.Mesh(prismGeo, frontMat));

      const planes = corners.map((a, i) => {
        const n = outwardNormal(a, corners[(i + 1) % 3]);
        return new THREE.Vector4(n[0], n[1], 0, n[0] * a[0] + n[1] * a[1]);
      });
      planes.push(new THREE.Vector4(0, 0, 1, depth / 2), new THREE.Vector4(0, 0, -1, depth / 2));
      const k = UNIT_SIDE / S;
      [backMat, frontMat].forEach((m) => {
        m.uniforms.uPlanes.value = planes;
        m.uniforms.uLimit.value = (S * 10) / UNIT_SIDE;
        m.uniforms.uEps.value = (S * 0.0002) / UNIT_SIDE;
      });
      frontMat.uniforms.uAbsorption.value.set(
        GLASS.absorption[0] * k,
        GLASS.absorption[1] * k,
        GLASS.absorption[2] * k
      );
    }

    const _p = new THREE.Vector3();
    function toScreen(p: Vec2): Vec2 {
      if (!renderer || !camera) return p;
      _p.set(p.x - center.x, center.y - p.y, 0).project(camera);
      return v(((_p.x + 1) / 2) * W, ((1 - _p.y) / 2) * H);
    }

    function layout() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = stage.clientWidth;
      H = stage.clientHeight;
      if (W <= 0 || H <= 0) return;
      mobile = W < 820;
      fxScale = mobile ? Math.min(dpr, 1.5) : dpr;
      fx.width = bc.width = Math.round(W * fxScale);
      fx.height = bc.height = Math.round(H * fxScale);

      if (mobile) {
        S = Math.min(W * 0.72, H * 0.4, 400);
        const copyRect = copyRef.current?.getBoundingClientRect();
        const stageRect = stage.getBoundingClientRect();
        const top = copyRect ? copyRect.bottom - stageRect.top + 30 : H * 0.55;
        center = v(W * 0.5, Math.max(top + S * 0.62, (top + H) / 2));
      } else {
        S = Math.min(W * 0.36, H * 0.62);
        center = v(W * 0.68, H * 0.52);
      }
      far = Math.hypot(W, H) * 1.5;
      const R = S / Math.sqrt(3);
      tri = [
        v(center.x, center.y - R),
        v(center.x + S / 2, center.y + R / 2),
        v(center.x - S / 2, center.y + R / 2),
      ];
      computeEdges();

      if (renderer && rt && frontMat && lightTex) {
        renderer.setPixelRatio(dpr);
        renderer.setSize(W, H, false);
        const buf = renderer.getDrawingBufferSize(new THREE.Vector2());
        rt.setSize(buf.x, buf.y);
        frontMat.uniforms.uResolution.value.copy(buf);
        lightTex.dispose();
        updateCamera();
        buildPrism();
      }
    }

    function hitEdge(p: Vec2, d: Vec2, skip: number) {
      let best: { t: number; i: number; pt: Vec2 } | null = null;
      for (let i = 0; i < 3; i++) {
        if (i === skip) continue;
        const e = edges[i];
        const r = sub(e.b, e.a);
        const den = d.x * r.y - d.y * r.x;
        if (Math.abs(den) < 1e-9) continue;
        const w = sub(e.a, p);
        const t = (w.x * r.y - w.y * r.x) / den;
        const u = (w.x * d.y - w.y * d.x) / den;
        if (t > 1e-4 && u >= 0 && u <= 1 && (!best || t < best.t)) {
          best = { t, i, pt: add(p, mul(d, t)) };
        }
      }
      return best;
    }

    function refract(d: Vec2, n: Vec2, eta: number) {
      const ci = -dot(d, n);
      const k = 1 - eta * eta * (1 - ci * ci);
      if (k < 0) return null;
      return norm(add(mul(d, eta), mul(n, eta * ci - Math.sqrt(k))));
    }
    const reflect = (d: Vec2, n: Vec2) => sub(d, mul(n, 2 * dot(d, n)));
    function fresnel(ci: number, ct: number, n1: number, n2: number) {
      const rs = (n1 * ci - n2 * ct) / (n1 * ci + n2 * ct);
      const rp = (n1 * ct - n2 * ci) / (n1 * ct + n2 * ci);
      return (rs * rs + rp * rp) / 2;
    }

    type RaySeg = { a: Vec2; b: Vec2; d: Vec2; I: number; key: string; hit?: number; open?: boolean };
    function traceRay(
      p: Vec2,
      d: Vec2,
      inside: boolean,
      I: number,
      n: number,
      depth: number,
      key: string,
      skip: number,
      out: RaySeg[]
    ) {
      const h = hitEdge(p, d, skip);
      if (!h) {
        if (!inside) out.push({ a: p, b: add(p, mul(d, far)), d, I, key, open: true });
        return;
      }
      out.push({ a: p, b: h.pt, d, I, key, hit: h.i });
      if (depth >= 7) return;
      const nOut = edges[h.i].n;
      const nFace = inside ? mul(nOut, -1) : nOut;
      const n1 = inside ? n : 1;
      const n2 = inside ? 1 : n;
      const t = refract(d, nFace, n1 / n2);
      const r = norm(reflect(d, nOut));
      if (!t) {
        traceRay(h.pt, r, inside, I, n, depth + 1, key + "R" + h.i, h.i, out);
        return;
      }
      const R = fresnel(-dot(d, nFace), -dot(t, nFace), n1, n2);
      if (I * (1 - R) > 0.08) {
        traceRay(h.pt, t, !inside, I * (1 - R), n, depth + 1, key + "T" + h.i, h.i, out);
      }
      if (I * R > 0.12) {
        traceRay(h.pt, r, inside, I * R, n, depth + 1, key + "R" + h.i, h.i, out);
      }
    }

    function incidenceFor(y: number) {
      return y < 0.5
        ? lerp(INCIDENCE.top, INCIDENCE.mid, y * 2)
        : lerp(INCIDENCE.mid, INCIDENCE.bottom, (y - 0.5) * 2);
    }

    function lamp() {
      const e = edges[0];
      const incidence = rad(incidenceFor(aim[0]));
      const inward = mul(e.n, -1);
      const c = Math.cos(incidence);
      const s = Math.sin(incidence);
      const d = norm(v(inward.x * c - inward.y * s, inward.x * s + inward.y * c));
      const entry = lerpV(e.a, e.b, lerp(0.08, 0.92, aim[1]));
      return { d, src: sub(entry, mul(d, far)) };
    }

    const motes = Array.from({ length: 70 }, () => ({
      t: Math.random(),
      off: (Math.random() - 0.5) * 2,
      sp: 0.0002 + Math.random() * 0.0005,
      ph: Math.random() * 6.28,
      r: 0.5 + Math.random() * 1.1,
    }));

    function setNormalizedPointer([x, y]: [number, number], withOrbit = true) {
      const cx = clamp(x, 0, 1);
      const cy = clamp(y, 0, 1);
      aimTarget = [cy, cx];
      if (withOrbit) orbitTarget = [cx * 2 - 1, cy * 2 - 1];
    }

    let lastT = performance.now();
    function frame(now: number) {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      const dt = Math.min(64, now - lastT);
      lastT = now;
      const step = dt / 16.667;

      if (!reduce && (mobile || now - lastPointer > 6000) && now - lastPointer > 1500) {
        const ph = (now / 1000 / AUTO_POINTER_PERIOD) * Math.PI * 2;
        setNormalizedPointer(
          [0.5 + Math.cos(ph) * AUTO_POINTER_RADIUS, 0.5 + Math.sin(ph) * AUTO_POINTER_RADIUS],
          mobile
        );
      }

      const ease = (cur: number[], tgt: number[], k: number) => {
        const a = 1 - Math.pow(1 - k, step);
        cur[0] += (tgt[0] - cur[0]) * a;
        cur[1] += (tgt[1] - cur[1]) * a;
      };
      ease(aim, aimTarget, LAMP_AIM_LERP);
      ease(orbit, orbitTarget, CAMERA_ORBIT_LERP);
      updateCamera();

      if (edges.length === 3 && fx.width > 0 && fx.height > 0) {
        const { d, src } = lamp();
        const groups = new Map<string, (RaySeg & { hitPt: Vec2 })[]>();
        let entry: Vec2 | null = null;
        let entryEdge = -1;

        SPECTRUM.forEach((s, si) => {
          const out: RaySeg[] = [];
          traceRay(src, d, false, 1, s.n, 0, "", -1, out);
          if (si === 0 && out[0] && out[0].hit !== undefined) {
            entry = out[0].b;
            entryEdge = out[0].hit;
          }
          out.forEach((seg) => {
            if (seg.key === "") return;
            if (!groups.has(seg.key)) groups.set(seg.key, []);
            groups.get(seg.key)![si] = { ...seg, a: toScreen(seg.a), b: toScreen(seg.b), hitPt: seg.b };
          });
        });

        bx.setTransform(1, 0, 0, 1, 0, 0);
        bx.clearRect(0, 0, bc.width, bc.height);
        bx.setTransform(fxScale, 0, 0, fxScale, 0, 0);
        bx.globalCompositeOperation = "lighter";
        bx.lineCap = "round";

        if (!renderer) {
          bx.strokeStyle = "rgba(255,255,255,.35)";
          bx.lineWidth = 1.2;
          bx.beginPath();
          tri.forEach((p, i) => (i ? bx.lineTo(p.x, p.y) : bx.moveTo(p.x, p.y)));
          bx.closePath();
          bx.stroke();
        }

        const bw = mobile ? 0.8 : 1;
        const inEndPlane = entry || add(src, mul(d, far * 2));
        const srcS = toScreen(src);
        const inEnd = toScreen(inEndPlane);
        bx.strokeStyle = "rgba(255,255,255,.3)";
        bx.lineWidth = 12 * bw;
        bx.beginPath();
        bx.moveTo(srcS.x, srcS.y);
        bx.lineTo(inEnd.x, inEnd.y);
        bx.stroke();
        bx.strokeStyle = "rgba(255,255,255,1)";
        bx.lineWidth = 4.5 * bw;
        bx.stroke();

        const perp = v(-d.y, d.x);
        motes.forEach((m) => {
          m.t = (m.t + m.sp * dt * 0.06) % 1;
          const along = 1 - Math.pow(m.t, 1.8) * 0.85;
          const p = toScreen(
            add(lerpV(src, inEndPlane, along), mul(perp, m.off * (10 + 26 * (1 - along))))
          );
          if (p.x < -10 || p.y < -10 || p.x > W + 10 || p.y > H + 10) return;
          const tw = 0.3 + 0.7 * Math.abs(Math.sin(now * 0.0018 + m.ph));
          bx.fillStyle = `rgba(255,255,255,${0.75 * tw})`;
          bx.beginPath();
          bx.arc(p.x, p.y, m.r, 0, 6.2832);
          bx.fill();
        });

        const hits: { p: Vec2; e: number; I: number }[] = [];
        groups.forEach((list) => {
          for (let i = 0; i < N; i++) {
            const a = list[i];
            const b = list[i + 1];
            if (!a) continue;
            bx.strokeStyle = `rgba(${SPECTRUM[i].rgb},${Math.min(1, SPECTRUM[i].w * a.I * 2.2)})`;
            bx.lineWidth = a.open ? 3.4 * bw : 4 * bw;
            bx.beginPath();
            bx.moveTo(a.a.x, a.a.y);
            bx.lineTo(a.b.x, a.b.y);
            bx.stroke();
            if (i === 0 && !a.open && a.I > 0.15 && a.hit !== undefined) {
              hits.push({ p: a.hitPt, e: a.hit, I: a.I });
            }
            if (!b) continue;
            const alpha = Math.min(1, a.I * (a.open ? 0.78 : 0.5));
            let fill: string | CanvasGradient = `rgba(${SPECTRUM[i].vivid},${alpha})`;
            if (a.open) {
              const g = bx.createLinearGradient(a.a.x, a.a.y, a.b.x, a.b.y);
              g.addColorStop(0, `rgba(${SPECTRUM[i].vivid},${alpha})`);
              g.addColorStop(0.3, `rgba(${SPECTRUM[i].vivid},${alpha * 0.75})`);
              g.addColorStop(0.7, `rgba(${SPECTRUM[i].vivid},${alpha * 0.25})`);
              g.addColorStop(1, `rgba(${SPECTRUM[i].vivid},0)`);
              fill = g;
            }
            bx.fillStyle = fill;
            bx.beginPath();
            bx.moveTo(a.a.x, a.a.y);
            bx.lineTo(a.b.x, a.b.y);
            bx.lineTo(b.b.x, b.b.y);
            bx.lineTo(b.a.x, b.a.y);
            bx.closePath();
            bx.fill();
          }
        });

        const glint = (pPlane: Vec2 | null, ei: number, k: number) => {
          if (ei < 0 || !pPlane) return;
          const e = edges[ei];
          const p = toScreen(pPlane);
          const ea = toScreen(e.a);
          const eb = toScreen(e.b);
          const L = S * 0.2;
          const g = bx.createRadialGradient(p.x, p.y, 0, p.x, p.y, L);
          g.addColorStop(0, `rgba(255,255,255,${k})`);
          g.addColorStop(1, "rgba(255,255,255,0)");
          bx.strokeStyle = g;
          bx.lineWidth = 2;
          bx.beginPath();
          bx.moveTo(ea.x, ea.y);
          bx.lineTo(eb.x, eb.y);
          bx.stroke();
          bx.fillStyle = `rgba(255,255,255,${k})`;
          bx.beginPath();
          bx.arc(p.x, p.y, 2.6, 0, 6.2832);
          bx.fill();
        };
        glint(entry, entryEdge, 1);
        hits.forEach((h) => glint(h.p, h.e, Math.min(1, h.I)));

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, fx.width, fx.height);
        ctx.globalCompositeOperation = "lighter";
        if (canFilter) {
          ctx.filter = `blur(${Math.round(34 * fxScale)}px)`;
          ctx.globalAlpha = 0.6;
          ctx.drawImage(bc, 0, 0);
          ctx.filter = `blur(${Math.round(12 * fxScale)}px)`;
          ctx.globalAlpha = 0.9;
          ctx.drawImage(bc, 0, 0);
          ctx.filter = `blur(${(3.2 * fxScale).toFixed(1)}px)`;
          ctx.globalAlpha = 1;
          ctx.drawImage(bc, 0, 0);
          ctx.filter = "none";
        } else {
          ctx.imageSmoothingEnabled = true;
          [
            [16, 0.6],
            [6, 0.9],
            [2, 1],
          ].forEach(([k, a]) => {
            const w = Math.max(1, Math.round(bc.width / k));
            const h = Math.max(1, Math.round(bc.height / k));
            if (sm.width !== w || sm.height !== h) {
              sm.width = w;
              sm.height = h;
            }
            smx.clearRect(0, 0, w, h);
            smx.drawImage(bc, 0, 0, w, h);
            ctx.globalAlpha = a;
            ctx.drawImage(sm, 0, 0, fx.width, fx.height);
          });
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";

        if (renderer && lightTex && rt && sceneBg && sceneBack && sceneCopy && sceneFront && camera) {
          lightTex.needsUpdate = true;
          renderer.setRenderTarget(rt);
          renderer.clear();
          renderer.render(sceneBg, camera);
          renderer.render(sceneBack, camera);
          renderer.setRenderTarget(null);
          renderer.clear();
          renderer.render(sceneCopy, camera);
          renderer.render(sceneFront, camera);
        }
      }

      if (!reduce) {
        rafId = requestAnimationFrame(frame);
      }
    }

    function startLoop() {
      if (!rafId && isVisible && !document.hidden) {
        lastT = performance.now();
        rafId = requestAnimationFrame(frame);
      }
    }

    const onPointer = (cx: number, cy: number) => {
      const r = stage.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      lastPointer = performance.now();
      setNormalizedPointer([(cx - r.left) / r.width, (cy - r.top) / r.height], !mobile);
    };

    const onPointerMove = (ev: PointerEvent) => {
      if (ev.isPrimary !== false) onPointer(ev.clientX, ev.clientY);
    };
    const onPointerDown = (ev: PointerEvent) => onPointer(ev.clientX, ev.clientY);
    const onTouchMove = (ev: TouchEvent) => {
      const t = ev.touches[0];
      if (t) onPointer(t.clientX, t.clientY);
    };
    const onMouseLeave = () => {
      orbitTarget = [0, 0];
    };
    const onVisibility = () => {
      if (!document.hidden && isVisible) startLoop();
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(layout, 60);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !document.hidden) startLoop();
      },
      { threshold: 0.05 }
    );
    observer.observe(stage);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize);

    document.fonts?.ready.then(layout);
    layout();
    startLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("touchmove", onTouchMove);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
      prismGeo?.dispose();
      frontMat?.dispose();
      backMat?.dispose();
      copyMat?.dispose();
      bgMat?.dispose();
      rt?.dispose();
      lightTex?.dispose();
      renderer?.dispose();
    };
  }, []);

  return (
    <section
      aria-label="DevOnCrocs Hero"
      className="relative min-h-[100svh] overflow-hidden bg-[#151517] text-[#ededed] isolate"
    >
      <div ref={stageRef} className="absolute inset-0 -z-10 touch-pan-y" aria-hidden="true">
        <canvas ref={glRef} className="absolute inset-0 block h-full w-full" />
        <canvas
          ref={fxRef}
          className="absolute inset-0 block h-full w-full mix-blend-screen"
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={copyRef}
          className="pointer-events-none relative z-10 flex min-h-[100svh] max-w-[580px] flex-col justify-center pt-20 pb-14 max-[820px]:min-h-0 max-[820px]:max-w-full max-[820px]:justify-start max-[820px]:pt-24 max-[820px]:pb-0"
        >
          <p
            data-hero-fade
            className="pointer-events-auto mb-4 font-mono text-xs font-medium tracking-wide text-[#a1a1a1]"
          >
            <span className="text-[#ededed]">2008–Present</span>{" "}
            <span aria-hidden="true" className="mx-1.5 text-[#6e6e73]">
              /
            </span>{" "}
            <span>Brand, UI/UX, Web &amp; AI Systems</span>
          </p>

          <h1
            data-hero-fade
            className="pointer-events-auto text-4xl font-medium tracking-[-0.03em] text-[#ededed] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.03]"
          >
            Eighteen years of craft,{" "}
            <span className="font-serif italic font-normal text-[#a1a1a1]">
              automated to never miss.
            </span>
          </h1>

          <p
            data-hero-fade
            className="pointer-events-auto mt-6 max-w-lg text-base leading-relaxed text-[#a1a1a1] sm:text-lg"
          >
            I design your brand identity and UI/UX, build fast WordPress and Next.js websites, and
            wire 24/7 AI Voice Receptionists and Missed-Call Text-Back so your business captures
            every lead.
          </p>

          <div
            data-hero-fade
            className="pointer-events-auto mt-8 flex flex-wrap items-center gap-5"
          >
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#ededed] px-6 py-3 text-sm font-medium text-[#151517] transition-opacity hover:opacity-90"
            >
              Start a project brief
            </a>

            <div className="flex flex-col items-start text-left">
              <div className="flex items-center gap-1" aria-label="4.9 out of 5 stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    weight="fill"
                    className="text-amber-400"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-1 text-xs font-medium text-[#ededed]">
                4.9/5.0 rating{" "}
                <span className="font-normal text-[#a1a1a1]">— Satisfaction guaranteed</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

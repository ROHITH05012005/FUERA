import { useEffect } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";

export interface LithoSceneController {
  camera: THREE.PerspectiveCamera;
  cloud: THREE.Points | null;
  dust: THREE.Points;
  sharedUniforms: {
    uOpacity: { value: number };
    uProgress: { value: number };
    uIntro: { value: number };
    uTime: { value: number };
    uCursor: { value: THREE.Vector2 };
    uColorA: { value: THREE.Color };
    uColorD: { value: THREE.Color };
  };
  grainPass: ShaderPass;
  updateCloudScale: () => void;
}

export interface LithoCursorState {
  targetWidth: number;
  targetGlow: number;
}

interface LithoSceneCanvasProps {
  cursorStateRef: React.MutableRefObject<LithoCursorState>;
  cursorElRef: React.RefObject<HTMLDivElement | null>;
  onProgress: (pct: number) => void;
  onSceneReady: (ctrl: LithoSceneController) => void;
  onFitTitle: () => void;
  reducedMotion: boolean;
}

const ASSET_URLS = [
  "/litho-shape-1.webp",
  "/litho-shape-2.webp",
  "/litho-shape-3.webp",
];

// Exact Litho warm obsidian-gold light palette with subtle warm-crimson depth
const PALETTE = [
  new THREE.Color("#d9b892"),
  new THREE.Color("#c47a52"),
  new THREE.Color("#e8cfae"),
  new THREE.Color("#a86848"),
  new THREE.Color("#f4ece2"),
  new THREE.Color("#c99a6e"),
  new THREE.Color("#b33b44"),
];

const vertexShader = `
  attribute vec3 position2;
  attribute vec3 position3;
  attribute float opacity;
  attribute float scale;

  uniform float uProgress;
  uniform float uTime;
  uniform vec2 uCursor;

  varying float vOpacity;
  varying float vScale;
  varying vec3 vPos;
  varying vec3 vColor;
  varying float vVawe;

  void main() {
    float progress = uProgress * 1.999;
    float f = fract(progress);
    vec3 posA = mix(position, position2, step(1.0, progress));
    vec3 posB = mix(position2, position3, step(1.0, progress));
    vec3 mixed = mix(posA, posB, smoothstep(0.01, 0.99, f));

    float vawe = sin(smoothstep(0.1, 0.95, f) * 3.14159265);
    vawe = vawe * vawe * vawe;

    vec3 pos = mixed * (1.0 + vawe * 5.0);
    vec4 world = modelMatrix * vec4(pos, 1.0);
    world.xyz += normalize(normal) * vawe * 6.0 * scale;

    float sf = scale * 2.0 - 1.0;
    float off = scale * 10.0;
    float intensity = (0.05 + vawe * 0.2) * sf;
    world.x += sin(uTime * scale + off) * intensity;
    world.y += cos(uTime * scale + off) * intensity;

    vec2 diff = world.xy - uCursor;
    float near = 1.0 - smoothstep(0.0, 4.0, length(diff));
    world.xyz += normalize(vec3(diff, 1.0)) * near * (0.5 + vawe);

    gl_Position = projectionMatrix * viewMatrix * world;

    float s = clamp(6.0 * scale, 2.0, 6.0);
    gl_PointSize = 1.45 * (s + (sin(uTime * 5.0 + off) * 0.5 + 0.5) * 1.9 * sf - 1.5 * vawe * sf) + near * 12.0;

    vOpacity = opacity;
    vScale = scale;
    vPos = world.xyz;
    vColor = color;
    vVawe = vawe;
  }
`;

const fragmentShader = `
  uniform float uOpacity;
  uniform float uIntro;
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorD;

  varying float vOpacity;
  varying float vScale;
  varying vec3 vPos;
  varying vec3 vColor;
  varying float vVawe;

  vec4 mod289(vec4 x) {
    return x - floor(x * (1.0 / 289.0)) * 289.0;
  }
  vec4 perm(vec4 x) {
    return mod289(((x * 34.0) + 1.0) * x);
  }
  float noise3D(vec3 p) {
    vec3 a = floor(p);
    vec3 d = p - a;
    d = d * d * (3.0 - 2.0 * d);
    vec4 b = a.xxyy + vec4(0.0, 1.0, 0.0, 1.0);
    vec4 k1 = perm(b.xyxy);
    vec4 k2 = perm(k1.xyxy + b.zzww);
    vec4 c = k2 + a.zzzz;
    vec4 k3 = perm(c);
    vec4 k4 = perm(c + 1.0);
    vec4 o1 = fract(k3 * (1.0 / 41.0));
    vec4 o2 = fract(k4 * (1.0 / 41.0));
    vec4 o3 = o2 * d.z + o1 * (1.0 - d.z);
    vec2 o4 = o3.yw * d.x + o3.xz * (1.0 - d.x);
    return o4.y * d.y + o4.x * (1.0 - d.y);
  }

  void main() {
    float strength = smoothstep(0.7, 0.8, 1.0 - 2.0 * distance(gl_PointCoord, vec2(0.5)));
    if (strength <= 0.001) discard;

    float pct = noise3D((vPos + uTime * 0.5) * 0.5) * 2.0 - 0.5;
    vec3 col = mix(uColorD, uColorA, pct);
    col = mix(col, vColor, 0.16);
    vec3 rgb = max(strength * col, vec3(0.0));

    float a = vScale * vOpacity * uIntro;
    float behind = 1.0 - smoothstep(-3.0, 1.0, vPos.z);
    a *= (1.0 - behind * 0.8) * (1.0 - vVawe * 0.3);
    a *= uOpacity;

    gl_FragColor = vec4(rgb, a);
  }
`;

function getGrainSize(w: number) {
  if (w < 540) return 40;
  if (w < 768) return 80;
  if (w < 1020) return 120;
  if (w < 1400) return 200;
  return 300;
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Image load failed"));
    img.src = url;
  });
}

function imagePositions(img: HTMLImageElement, shapeIndex: number, count: number): Float32Array {
  const W = img.naturalWidth || img.width;
  const H = img.naturalHeight || img.height;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0, W, H);
  const pixels = ctx.getImageData(0, 0, W, H).data;

  const total = W * H;
  const lum = new Float32Array(total);
  const isObj = new Uint8Array(total);

  let minX = W;
  let maxX = 0;
  let minY = H;
  let maxY = 0;

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const idx = y * W + x;
      const p4 = idx * 4;
      const r = pixels[p4];
      const g = pixels[p4 + 1];
      const b = pixels[p4 + 2];
      lum[idx] = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      if (r - b > 20 && r > 80) {
        isObj[idx] = 1;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX <= minX || maxY <= minY) {
    minX = 0;
    maxX = W - 1;
    minY = 0;
    maxY = H - 1;
  }

  const R = Math.max(2, Math.round(W / 400));
  const tmp = new Float32Array(total);
  const bl = new Float32Array(total);
  const winSize = R * 2 + 1;

  for (let y = 0; y < H; y++) {
    const row = y * W;
    let sum = 0;
    for (let k = -R; k <= R; k++) {
      sum += lum[row + Math.min(W - 1, Math.max(0, k))];
    }
    tmp[row] = sum / winSize;
    for (let x = 1; x < W; x++) {
      const addX = Math.min(W - 1, x + R);
      const subX = Math.max(0, x - R - 1);
      sum += lum[row + addX] - lum[row + subX];
      tmp[row + x] = sum / winSize;
    }
  }

  for (let x = 0; x < W; x++) {
    let sum = 0;
    for (let k = -R; k <= R; k++) {
      sum += tmp[Math.min(H - 1, Math.max(0, k)) * W + x];
    }
    bl[x] = sum / winSize;
    for (let y = 1; y < H; y++) {
      const addY = Math.min(H - 1, y + R);
      const subY = Math.max(0, y - R - 1);
      sum += tmp[addY * W + x] - tmp[subY * W + x];
      bl[y * W + x] = sum / winSize;
    }
  }

  const candIdx: number[] = [];
  const cdf: number[] = [];
  let acc = 0;

  for (let y = R; y < H - R; y++) {
    for (let x = R; x < W - R; x++) {
      const idx = y * W + x;
      if (!isObj[idx]) continue;
      const edge = Math.abs(bl[idx - R] - bl[idx + R]) + Math.abs(bl[idx - R * W] - bl[idx + R * W]);
      const rim = !isObj[idx - 1] || !isObj[idx + 1] || !isObj[idx - W] || !isObj[idx + W] ? 1 : 0;
      const l = lum[idx];
      const w = 0.06 + l * l * l * 0.5 + Math.min(edge * 30, 4) + rim * 3.5;
      acc += w;
      candIdx.push(idx);
      cdf.push(acc);
    }
  }

  const positions = new Float32Array(count * 3);
  const bboxW = Math.max(1, maxX - minX);
  const bboxH = Math.max(1, maxY - minY);
  const cx = (minX + maxX) * 0.5;
  const cy = (minY + maxY) * 0.5;

  const s = shapeIndex === 0 ? 13 / bboxW : shapeIndex === 1 ? 12 / bboxW : 10.5 / bboxH;
  const len = cdf.length;

  for (let p = 0; p < count; p++) {
    let chosenIdx = 0;
    if (len > 0) {
      const target = Math.random() * acc;
      let lo = 0;
      let hi = len - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (cdf[mid] < target) lo = mid + 1;
        else hi = mid;
      }
      chosenIdx = candIdx[lo];
    }
    const py = Math.floor(chosenIdx / W) + (Math.random() - 0.5);
    const px = (chosenIdx % W) + (Math.random() - 0.5);
    const p3 = p * 3;
    positions[p3] = (px - cx) * s;
    positions[p3 + 1] = -(py - cy) * s;
    positions[p3 + 2] = (lum[chosenIdx] - 0.55) * 0.5 + (Math.random() - 0.5) * 0.18;
  }
  return positions;
}

function fallbackPositions(shapeIndex: number, count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    if (shapeIndex === 0) {
      positions[i3] = (Math.random() - 0.5) * 13;
      positions[i3 + 1] = (Math.random() - 0.5) * 4;
      positions[i3 + 2] = (Math.random() - 0.5) * 0.5;
    } else if (shapeIndex === 1) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 6;
      positions[i3] = Math.cos(a) * r;
      positions[i3 + 1] = Math.sqrt(Math.max(0, 36 - r * r)) - 2;
      positions[i3 + 2] = (Math.random() - 0.5) * 0.5;
    } else {
      positions[i3] = (Math.random() - 0.5) * 3;
      positions[i3 + 1] = (Math.random() - 0.5) * 10.5;
      positions[i3 + 2] = (Math.random() - 0.5) * 0.5;
    }
  }
  return positions;
}

export function LithoSceneCanvas({
  cursorStateRef,
  cursorElRef,
  onProgress,
  onSceneReady,
  onFitTitle,
  reducedMotion,
}: LithoSceneCanvasProps) {
  useEffect(() => {
    let disposed = false;
    const isMobile = () => window.innerWidth <= 768;

    const isSoftwareGl = (() => {
      try {
        const gl = document.createElement("canvas").getContext("webgl2");
        if (!gl) return true;
        const ext = gl.getExtension("WEBGL_debug_renderer_info");
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return false;
      }
    })();

    const rawDpr = window.devicePixelRatio || 1;
    const dpr = isSoftwareGl ? 1 : Math.min(rawDpr, 2);
    const renderer = new THREE.WebGLRenderer({ antialias: !isSoftwareGl && rawDpr < 2 });
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.className = "litho-canvas";
    renderer.domElement.setAttribute("aria-hidden", "true");
    document.body.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0, reducedMotion ? 12 : 60);

    const sharedUniforms = {
      uOpacity: { value: isMobile() ? 0.5 : 1 },
      uProgress: { value: 0 },
      uIntro: { value: reducedMotion ? 1 : 0 },
      uTime: { value: 1 },
      uCursor: { value: new THREE.Vector2(0, 0) },
      uColorA: { value: new THREE.Color("#d9b892") },
      uColorD: { value: new THREE.Color("#c47a52") },
    };

    const grainShader = {
      uniforms: {
        tDiffuse: { value: null },
        uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        uSize: { value: getGrainSize(window.innerWidth) },
        uDpr: { value: dpr },
        uIntro: { value: reducedMotion ? 1 : 0 },
        uTime: { value: 1 },
        uBg: { value: new THREE.Color("#120f0b") },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform vec2 uResolution;
        uniform float uSize;
        uniform float uDpr;
        uniform float uIntro;
        uniform float uTime;
        uniform vec3 uBg;
        varying vec2 vUv;

        float random(vec2 st) {
          return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
        }

        void main() {
          vec2 res = uResolution;
          vec2 st = gl_FragCoord.xy / res;
          float aspect = res.y / res.x;
          st.y *= aspect;

          vec2 ipos = floor(st * uSize);
          float dotVal = (1.0 - smoothstep(0.1, 0.3, length(ipos + 0.5 - st * uSize))) / (uDpr * uDpr) * random(ipos * uTime);

          vec4 sceneColor = texture2D(tDiffuse, vUv);
          float tcp = max(sceneColor.r, sceneColor.g);

          vec2 center = vec2(0.5, 0.5 * aspect) * uDpr;
          float falloff = max(0.0, (uDpr * uDpr) - length(center - st));
          vec3 grainCol = uBg + vec3(dotVal * 0.15 * falloff * uIntro);
          vec3 outCol = mix(uBg + sceneColor.rgb, grainCol, 1.0 - smoothstep(0.0, 0.2, tcp));

          gl_FragColor = vec4(outCol, 1.0);
        }
      `,
    };

    const composer = new EffectComposer(renderer);
    composer.setPixelRatio(dpr);
    composer.setSize(window.innerWidth, window.innerHeight);
    composer.addPass(new RenderPass(scene, camera));
    const grainPass = new ShaderPass(grainShader);
    composer.addPass(grainPass);

    const rayPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    rayPlane.position.z = 1;
    scene.add(rayPlane);

    const pointerNdc = new THREE.Vector2(-0.85, -0.45);
    const raycaster = new THREE.Raycaster();
    const hitPoint = new THREE.Vector3();

    let glowSprite: THREE.Sprite | null = null;
    let glowTex: THREE.CanvasTexture | null = null;
    if (!isMobile()) {
      const glowCanvas = document.createElement("canvas");
      glowCanvas.width = 256;
      glowCanvas.height = 256;
      const gctx = glowCanvas.getContext("2d")!;
      gctx.fillStyle = "#ffffff";
      gctx.beginPath();
      gctx.arc(128, 128, 128, 0, Math.PI * 2);
      gctx.fill();
      glowTex = new THREE.CanvasTexture(glowCanvas);
      glowTex.colorSpace = THREE.SRGBColorSpace;
      const glowMat = new THREE.SpriteMaterial({
        map: glowTex,
        transparent: true,
        opacity: 0.15,
        depthWrite: false,
      });
      glowSprite = new THREE.Sprite(glowMat);
      glowSprite.position.set(0, 0, 1);
      scene.add(glowSprite);
    }

    // 700 ambient palette dust points
    const dustCount = 700;
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(dustCount * 3);
    const dustPos2 = new Float32Array(dustCount * 3);
    const dustPos3 = new Float32Array(dustCount * 3);
    const dustNorm = new Float32Array(dustCount * 3);
    const dustCol = new Float32Array(dustCount * 3);
    const dustOp = new Float32Array(dustCount);
    const dustSc = new Float32Array(dustCount);

    for (let i = 0; i < dustCount; i++) {
      const i3 = i * 3;
      const px = (Math.random() - 0.5) * 20;
      const py = (Math.random() - 0.5) * 20;
      const pz = (Math.random() - 0.5) * 20;
      dustPos[i3] = dustPos2[i3] = dustPos3[i3] = px;
      dustPos[i3 + 1] = dustPos2[i3 + 1] = dustPos3[i3 + 1] = py;
      dustPos[i3 + 2] = dustPos2[i3 + 2] = dustPos3[i3 + 2] = pz;

      const theta = Math.random() * Math.PI * 2;
      const z = Math.random() * 2 - 1;
      const r = Math.sqrt(1 - z * z);
      dustNorm[i3] = r * Math.cos(theta);
      dustNorm[i3 + 1] = r * Math.sin(theta);
      dustNorm[i3 + 2] = z;

      const c = PALETTE[i % PALETTE.length];
      dustCol[i3] = c.r;
      dustCol[i3 + 1] = c.g;
      dustCol[i3 + 2] = c.b;

      dustOp[i] = 1;
      dustSc[i] = Math.random() * 2;
    }

    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute("position2", new THREE.BufferAttribute(dustPos2, 3));
    dustGeo.setAttribute("position3", new THREE.BufferAttribute(dustPos3, 3));
    dustGeo.setAttribute("normal", new THREE.BufferAttribute(dustNorm, 3));
    dustGeo.setAttribute("color", new THREE.BufferAttribute(dustCol, 3));
    dustGeo.setAttribute("opacity", new THREE.BufferAttribute(dustOp, 1));
    dustGeo.setAttribute("scale", new THREE.BufferAttribute(dustSc, 1));

    const dustMat = new THREE.ShaderMaterial({
      uniforms: {
        ...sharedUniforms,
        uProgress: { value: 0 },
      },
      vertexShader,
      fragmentShader,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      transparent: true,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    const count = isMobile() ? 25000 : 60000;
    let cloud: THREE.Points | null = null;
    let cloudGeo: THREE.BufferGeometry | null = null;
    let cloudMat: THREE.ShaderMaterial | null = null;

    function updateCloudScale() {
      if (!cloud) return;
      const aspect = window.innerWidth / window.innerHeight;
      const fitScale = Math.min(1, aspect / 1.25, window.innerHeight / 720);
      cloud.scale.setScalar(fitScale);
    }

    function buildCloud(pos1: Float32Array, pos2: Float32Array, pos3: Float32Array) {
      for (let n = count - 1; n >= 1; n--) {
        const i = Math.floor(Math.random() * (n - 1));
        const n3 = n * 3;
        const i3 = i * 3;
        const tx = pos1[n3];
        const ty = pos1[n3 + 1];
        const tz = pos1[n3 + 2];
        pos1[n3] = pos1[i3];
        pos1[n3 + 1] = pos1[i3 + 1];
        pos1[n3 + 2] = pos1[i3 + 2];
        pos1[i3] = tx;
        pos1[i3 + 1] = ty;
        pos1[i3 + 2] = tz;
      }

      const normals = new Float32Array(count * 3);
      const opacities = new Float32Array(count);
      const colors = new Float32Array(count * 3);
      const scales = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const theta = Math.random() * Math.PI * 2;
        const z = Math.random() * 2 - 1;
        const r = Math.sqrt(1 - z * z);
        normals[i3] = r * Math.cos(theta);
        normals[i3 + 1] = r * Math.sin(theta);
        normals[i3 + 2] = z;

        opacities[i] = 1;
        const c = PALETTE[i % PALETTE.length];
        colors[i3] = c.r;
        colors[i3 + 1] = c.g;
        colors[i3 + 2] = c.b;
        scales[i] = Math.random();
      }

      cloudGeo = new THREE.BufferGeometry();
      cloudGeo.setAttribute("position", new THREE.BufferAttribute(pos1, 3));
      cloudGeo.setAttribute("position2", new THREE.BufferAttribute(pos2, 3));
      cloudGeo.setAttribute("position3", new THREE.BufferAttribute(pos3, 3));
      cloudGeo.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
      cloudGeo.setAttribute("opacity", new THREE.BufferAttribute(opacities, 1));
      cloudGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
      cloudGeo.setAttribute("scale", new THREE.BufferAttribute(scales, 1));

      cloudMat = new THREE.ShaderMaterial({
        uniforms: sharedUniforms,
        vertexShader,
        fragmentShader,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        depthTest: true,
        transparent: true,
      });

      cloud = new THREE.Points(cloudGeo, cloudMat);
      const stopScale = isMobile() ? 0.5 : 1;
      cloud.position.set(0, 2.45 * stopScale, 0);
      updateCloudScale();
      scene.add(cloud);
    }

    let curWidth = 16;
    const onMouseMove = (e: MouseEvent) => {
      pointerNdc.x = (2 * e.clientX) / window.innerWidth - 1;
      pointerNdc.y = (-2 * e.clientY) / window.innerHeight + 1;
      if (cursorElRef.current && !isMobile()) {
        cursorElRef.current.style.left = `${e.clientX}px`;
        cursorElRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener("mousemove", onMouseMove);

    let lastTime = performance.now();
    let elapsed = 1;
    let frameId = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === "function") {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function animate() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) * 0.001, 0.1);
      lastTime = now;
      elapsed += dt;

      sharedUniforms.uTime.value = elapsed;
      grainPass.uniforms.uTime.value = elapsed;

      camera.position.x += (pointerNdc.x * 4 - camera.position.x) * Math.min(1, dt * 4);
      camera.position.y += (pointerNdc.y * 4 - camera.position.y) * Math.min(1, dt * 4);
      camera.lookAt(0, 0, 0);

      if (cloud) {
        cloud.rotation.y = Math.sin(elapsed * 0.5) * 0.15;
        cloud.rotation.z = Math.sin(-elapsed * 0.5) * 0.15;
      }

      composer.render();

      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObject(rayPlane);
      if (hits.length > 0) {
        hitPoint.copy(hits[0].point);
        sharedUniforms.uCursor.value.x +=
          (hitPoint.x - sharedUniforms.uCursor.value.x) * Math.min(1, dt * 4);
        sharedUniforms.uCursor.value.y +=
          (hitPoint.y - sharedUniforms.uCursor.value.y) * Math.min(1, dt * 4);

        if (glowSprite) {
          glowSprite.position.x += (hitPoint.x - glowSprite.position.x) * Math.min(1, dt * 6);
          glowSprite.position.y += (hitPoint.y - glowSprite.position.y) * Math.min(1, dt * 6);
          glowSprite.position.z = 1;
          const curS = glowSprite.scale.x;
          const nextS = curS + (cursorStateRef.current.targetGlow - curS) * Math.min(1, dt * 10);
          glowSprite.scale.set(nextS, nextS, 1);
        }
      }

      if (cursorElRef.current && !isMobile()) {
        curWidth += (cursorStateRef.current.targetWidth - curWidth) * Math.min(1, dt * 10);
        cursorElRef.current.style.width = `${curWidth}px`;
      }

      if (isSoftwareGl) {
        afterDraw(animate);
      } else {
        frameId = requestAnimationFrame(animate);
      }
    }

    animate();

    const onResize = () => {
      onFitTitle();
      const w = window.innerWidth;
      const h = window.innerHeight;
      const curDpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      renderer.setPixelRatio(curDpr);
      renderer.setSize(w, h);
      composer.setPixelRatio(curDpr);
      composer.setSize(w, h);

      grainPass.uniforms.uResolution.value.set(w, h);
      grainPass.uniforms.uSize.value = getGrainSize(w);
      grainPass.uniforms.uDpr.value = curDpr;
      sharedUniforms.uOpacity.value = isMobile() ? 0.5 : 1;
      updateCloudScale();
    };
    window.addEventListener("resize", onResize);

    (async () => {
      await document.fonts.ready;
      if (disposed) return;
      onFitTitle();
      onProgress(25);

      let completedCount = 0;
      const shapeArrays = new Array<Float32Array>(ASSET_URLS.length);

      await Promise.all(
        ASSET_URLS.map(async (url, i) => {
          try {
            const img = await loadImage(url);
            shapeArrays[i] = imagePositions(img, i, count);
          } catch {
            shapeArrays[i] = fallbackPositions(i, count);
          }
          completedCount += 1;
          if (!disposed && completedCount < ASSET_URLS.length) {
            onProgress((completedCount + 1) * 25);
          }
        })
      );

      if (disposed) return;
      buildCloud(shapeArrays[0], shapeArrays[1], shapeArrays[2]);
      onSceneReady({
        camera,
        cloud,
        dust,
        sharedUniforms,
        grainPass,
        updateCloudScale,
      });
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      dustGeo.dispose();
      dustMat.dispose();
      cloudGeo?.dispose();
      cloudMat?.dispose();
      rayPlane.geometry.dispose();
      (rayPlane.material as THREE.Material).dispose();
      glowTex?.dispose();
      if (glowSprite) (glowSprite.material as THREE.Material).dispose();
      composer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  return null;
}

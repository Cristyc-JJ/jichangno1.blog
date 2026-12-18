<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';

const props = defineProps<{
  highlightedOrder?: number | null;
}>();

const canvasRef = ref<HTMLCanvasElement | null>(null);
const heroRef = ref<HTMLElement | null>(null);

let rafId = 0;
let isVisible = true;
let time = 0;
let lastNow = 0;
let px = 0;
let py = 0;
let tx = 0;
let ty = 0;
let scrollProgress = 0;
let width = 0;
let height = 0;
let observer: IntersectionObserver | null = null;

const TAU = Math.PI * 2;

function createLinearGrad(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  colors: string[]
) {
  const g = ctx.createLinearGradient(x1, y1, x2, y2);
  colors.forEach((c, idx) => g.addColorStop(idx / (colors.length - 1), c));
  return g;
}

function drawPath(
  ctx: CanvasRenderingContext2D,
  pts: [number, number][],
  fill: string | CanvasGradient | null,
  stroke?: string | null,
  lineWidth = 1
) {
  if (!pts.length) return;
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
    else ctx.lineTo(pts[i][0], pts[i][1]);
  }
  if (fill) {
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

function drawScene() {
  const cv = canvasRef.value;
  if (!cv) return;
  const ctx = cv.getContext('2d');
  if (!ctx || !width || !height) return;

  ctx.clearRect(0, 0, width, height);
  ctx.save();

  const scale = Math.min(height / 415, width / 668);
  const centerX = width * (window.innerWidth <= 740 ? 0.5 : 0.59);
  const centerY = height * 0.5;
  ctx.translate(centerX, centerY);
  ctx.scale(scale, scale);

  // Scroll convergence: as user scrolls down toward rank 01, orbits tighten & particles converge smoothly
  const converge = Math.min(1, Math.max(0, scrollProgress));
  const t = time;
  const angleY = -0.43 + 0.12 * Math.sin(t * 0.7) + px * 0.24 - converge * 0.14;
  const angleX = 0.13 + 0.06 * Math.sin(t * 0.53) + py * 0.1 + converge * 0.05;

  const project = (u: number, v: number, z: number): [number, number] => {
    const a = u * Math.cos(angleY) + z * Math.sin(angleY);
    const b = -u * Math.sin(angleY) + z * Math.cos(angleY);
    const denom = 860 - b * Math.cos(angleX) - v * Math.sin(angleX);
    const D = 860 / Math.max(120, denom);
    return [(a - v * 0.115) * D, (v * Math.cos(angleX) - b * Math.sin(angleX)) * D];
  };

  // Ambient violet halo
  const halo = ctx.createRadialGradient(0, 30, 1, 0, 30, 270);
  halo.addColorStop(0, props.highlightedOrder === 1 ? '#7856fccc' : '#7856fcaa');
  halo.addColorStop(0.55, '#9475ff55');
  halo.addColorStop(1, '#9774ff00');
  ctx.fillStyle = halo;
  ctx.fillRect(-300, -250, 600, 540);

  // Background harmonic wave ripples
  for (let n = 0; n < 28; n++) {
    const pts: [number, number][] = [];
    for (let i = -690; i <= 660; i += 12) {
      const yWave =
        70 +
        Math.sin(i * 0.005 + t * 0.23 + n * 0.038) * 65 +
        Math.cos(i * 0.009 - n * 0.02) * 23 +
        n * 2.4 -
        i * 0.1;
      pts.push([i, yWave]);
    }
    drawPath(ctx, pts, null, '#ffffff80', 0.85);
  }

  // Orbital tracks (back half then front half for true 3D occlusion)
  const drawOrbits = (front: boolean) => {
    const radii = [258, 273, 315, 208];
    const tilts = [-0.32, -0.31, 0.29, -0.55];
    const speeds = [0.39, 0.45, 0.51, 0.57];
    const phases = [2.68, 5.1, 0.47, 1.64];

    for (let n = 0; n < 4; n++) {
      const a = front ? 0 : Math.PI;
      const rad = radii[n] * (1 - converge * 0.22);
      const tilt = tilts[n] + 0.05 * Math.cos(t * 0.4 + n) + py * 0.05;

      const pos = (m: number): [number, number] => {
        const X = rad * Math.cos(m);
        const Y = rad * 0.26 * Math.sin(m);
        return [
          X * Math.cos(tilt) - Y * Math.sin(tilt),
          X * Math.sin(tilt) + Y * Math.cos(tilt) + 10
        ];
      };

      const pts: [number, number][] = [];
      for (let i = 0; i <= 96; i++) {
        pts.push(pos(a + (i * Math.PI) / 96));
      }
      drawPath(
        ctx,
        pts,
        null,
        n === 0 ? '#ffffff' : n === 1 ? '#6847ea88' : '#ffffffb0',
        n === 0 ? 2 : 1
      );

      // Orbiting light node
      const m = (t * speeds[n] + phases[n] + converge * 1.4) % TAU;
      if (m >= a && m <= a + Math.PI) {
        const [u, v] = pos(m);
        const r = n === 0 ? 11 : 7;
        const g = ctx.createRadialGradient(u - 2.5, v - 3.5, 1, u, v, r);
        g.addColorStop(0, '#ffffff');
        g.addColorStop(0.35, n === 0 ? '#fcffab' : '#fafaff');
        g.addColorStop(1, n === 0 ? '#c3f629' : '#7855fa');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(u, v, r, 0, TAU);
        ctx.fill();
      }
    }
  };

  drawOrbits(false);

  // 3D Extruded Number "1"
  const shape: [number, number][] = [
    [-118, -88],
    [-14, -158],
    [71, -158],
    [71, 135],
    [-20, 135],
    [-20, -50],
    [-118, 14]
  ];
  const face = (z: number) => shape.map(([u, v]) => project(u, v, z));
  const back = face(-56);
  const front = face(52);

  ctx.shadowColor = '#7152dd99';
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 16;
  drawPath(ctx, back, '#4b26ca');
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  for (const j of [0, 4, 5, 6, 1, 3, 2]) {
    const z = (j + 1) % shape.length;
    const ps: [number, number][] = [back[j], back[z], front[z], front[j]];
    drawPath(
      ctx,
      ps,
      createLinearGrad(ctx, back[j][0], back[j][1], front[j][0], front[j][1], [
        '#6750e7',
        '#c5d8ff',
        '#6141ea',
        '#352090',
        '#9773ff',
        '#efffff'
      ]),
      '#ffffff99',
      1
    );
  }

  for (let i = 0; i < 14; i++) {
    const d = face(-54 + i * 7.8);
    drawPath(ctx, [d[1], d[2], d[3], d[4]], null, '#ffffff55', 1);
  }

  drawPath(
    ctx,
    front,
    createLinearGrad(ctx, -98, -152, 70, 137, [
      '#f3fcff',
      '#a988ff',
      '#6a3af9',
      '#764afe',
      '#4121ba',
      '#b19bff'
    ]),
    '#ffffff',
    2.2
  );

  // Specular sweep inside front face
  ctx.save();
  ctx.clip();
  ctx.translate(0, Math.sin(t * 0.7) * 22);
  for (let i = 0; i < 42; i++) {
    drawPath(
      ctx,
      [
        [-212, 80 + i * 3],
        [104, -122 + i * 3],
        [100, -92 + i * 3]
      ],
      null,
      '#e5dfff38',
      0.7
    );
  }
  drawPath(
    ctx,
    [
      [-170, 67],
      [107, -120],
      [100, -55],
      [-160, 124]
    ],
    createLinearGrad(ctx, -24, -40, 9, 25, ['#ffffff00', '#feffff55', '#ffffff00'])
  );
  ctx.restore();

  drawPath(ctx, [front[0], front[1], front[2], front[3]], null, '#f9ffff', 2.4);

  drawOrbits(true);

  // Starlight particles that converge toward center on scroll
  const sparkX = [-189, 143, -232, 67, 214, -122, 283];
  const sparkY = [-95, 113, 89, -159, -124, 156, -18];
  for (let n = 0; n < sparkX.length; n++) {
    const pull = 1 - converge * 0.45;
    const u = sparkX[n] * pull;
    const v = sparkY[n] * pull + Math.cos(t + n) * 3;
    const r = 3 + 5 * (0.5 + 0.5 * Math.sin(t * 1.3 + n));
    drawPath(
      ctx,
      [
        [u - r, v],
        [u - 1, v - 1],
        [u, v - r * 1.6],
        [u + 1, v - 1],
        [u + r, v],
        [u + 1, v + 1],
        [u, v + r * 1.6],
        [u - 1, v + 1]
      ],
      '#ffffff'
    );
  }

  ctx.restore();
}

function resizeCanvas() {
  const cv = canvasRef.value;
  if (!cv) return;
  width = cv.clientWidth;
  height = cv.clientHeight;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = Math.max(1, Math.floor(width * dpr));
  cv.height = Math.max(1, Math.floor(height * dpr));
  const ctx = cv.getContext('2d');
  if (ctx) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  drawScene();
}

function loop(now: number) {
  if (!isVisible || document.hidden) {
    rafId = 0;
    return;
  }
  if (now - lastNow >= 32) {
    time += Math.min(0.06, (now - lastNow) * 0.001 || 0.016);
    lastNow = now;
    px += (tx - px) * 0.1;
    py += (ty - py) * 0.1;
    drawScene();
  }
  rafId = requestAnimationFrame(loop);
}

function syncLoop() {
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
  if (isVisible && !document.hidden) {
    lastNow = performance.now();
    rafId = requestAnimationFrame(loop);
  } else {
    drawScene();
  }
}

function onPointerMove(e: PointerEvent) {
  if (!heroRef.value) return;
  const rect = heroRef.value.getBoundingClientRect();
  tx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
  ty = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
}

function onScroll() {
  if (!heroRef.value) return;
  const rect = heroRef.value.getBoundingClientRect();
  const h = Math.max(1, rect.height);
  scrollProgress = Math.min(1, Math.max(0, -rect.top / h));
}

onMounted(() => {
  if (heroRef.value && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      syncLoop();
    });
    observer.observe(heroRef.value);
  }

  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('visibilitychange', syncLoop);

  resizeCanvas();
  syncLoop();

  onUnmounted(() => {
    if (rafId) cancelAnimationFrame(rafId);
    observer?.disconnect();
    window.removeEventListener('resize', resizeCanvas);
    window.removeEventListener('scroll', onScroll);
    document.removeEventListener('visibilitychange', syncLoop);
  });
});
</script>

<template>
  <section
    ref="heroRef"
    class="hero-stage"
    @pointermove="onPointerMove"
  >
    <!-- Pure visual 3D canvas layer; non-JS fallback SVG stays behind -->
    <canvas
      ref="canvasRef"
      class="stage-canvas"
      aria-hidden="true"
    />
    <svg
      class="stage-fallback"
      width="260"
      height="260"
      viewBox="0 0 360 360"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="fallback-1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#A988FF" />
          <stop offset="60%" stop-color="#5834E7" />
          <stop offset="100%" stop-color="#352090" />
        </linearGradient>
      </defs>
      <ellipse cx="180" cy="185" rx="145" ry="44" transform="rotate(-18 180 185)" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.7" />
      <path d="M110 118L192 64H248V296H186V150L110 202V118Z" fill="url(#fallback-1)" opacity="0.22" />
    </svg>

    <div class="portal-wrap hero-inner">
      <div class="hero-copy">
        <div class="hero-kicker">2026 — 2027　/　年度选购指南</div>
        <h1>机场推荐<span>榜</span></h1>
        <p class="hero-lead">
          从 12 家机场中挑选适合你的套餐。先看每月用量，再比付款周期和客户端限制。
        </p>
        <div class="hero-actions">
          <a class="btn-cta" href="#rank">
            <span>查看榜单</span>
            <span aria-hidden="true">↓</span>
          </a>
          <a class="btn-alt" href="#edgenova">
            <span>了解边缘节点</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-stage {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 70% 52%, #fbfaff 0%, transparent 42%),
    linear-gradient(113deg, #f2f2ff, #eeeafe 45%, #d0c6fa 76%, #c0d8ff);
  border-bottom: 1px solid #d8d8ea;
}

.stage-canvas {
  position: absolute;
  width: 69%;
  height: 100%;
  right: -3%;
  top: 0;
  z-index: 1;
  pointer-events: none;
  mask-image: linear-gradient(90deg, transparent, #000 21%);
}

.stage-fallback {
  position: absolute;
  width: 44%;
  height: 85%;
  right: 2%;
  top: 8%;
  z-index: 0;
  pointer-events: none;
  opacity: 0.7;
}

.hero-inner {
  position: relative;
  z-index: 2;
}

.hero-copy {
  width: 54%;
  padding: clamp(34px, 4.2vw, 72px) 0;
}

.hero-kicker {
  font: 700 13px/1.4 var(--font-sans);
  letter-spacing: 2px;
  color: var(--p);
  display: flex;
  align-items: center;
  gap: 12px;
}

.hero-kicker::before {
  content: "";
  height: 2px;
  width: 32px;
  background: currentColor;
}

.hero-copy h1 {
  font-size: clamp(56px, 6vw, 102px);
  line-height: 1.12;
  margin: 16px 0 14px;
  letter-spacing: -0.055em;
  font-weight: 950;
  color: var(--ink);
}

.hero-copy h1 span {
  color: var(--p);
}

.hero-lead {
  font-size: clamp(16px, 1.24vw, 20px);
  max-width: 26em;
  color: var(--ink-2);
  margin: 0 0 24px;
  line-height: 1.8;
}

.hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

@media (min-width: 981px) and (max-height: 820px) {
  .hero-copy {
    padding: 28px 0;
  }
  .hero-copy h1 {
    font-size: clamp(52px, 5.2vw, 82px);
  }
}

@media (max-width: 980px) {
  .hero-lead {
    max-width: 22em;
  }
}

@media (max-width: 740px) {
  .stage-canvas {
    width: 100%;
    height: 206px;
    top: auto;
    bottom: 0;
    right: 0;
    mask-image: none;
  }
  .stage-fallback {
    width: 100%;
    height: 190px;
    top: auto;
    bottom: 0;
    right: 0;
  }
  .hero-copy {
    width: 100%;
    padding: 22px 0 198px;
  }
  .hero-kicker {
    font-size: 11px;
  }
  .hero-copy h1 {
    font-size: clamp(44px, 12.2vw, 66px);
    margin: 10px 0;
  }
  .hero-lead {
    font-size: 14px;
    margin-bottom: 14px;
    max-width: 100%;
  }
}
</style>

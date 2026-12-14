/*!
 * lok-fluid embed: drop-in animated background around LokFluid.
 * Lok Services. Proprietary; part of the lokLiquid family.
 *
 *   import { mountFluid } from './lok-fluid-embed.js';
 *   const bg = mountFluid(document.querySelector('#hero'), { preset: 'current', seed: 7 });
 *   bg.destroy();
 *
 * What it adds on top of core:
 *   - creates and sizes its own canvas behind the host content (aria-hidden)
 *   - autoplay ambient motion, no pointer wiring needed (interactive: true adds it)
 *   - pauses when off screen or the tab is hidden (IntersectionObserver, visibilitychange)
 *   - honours prefers-reduced-motion: renders one still frame, no loop
 *   - theme from CSS variables --lok-fluid-1, -2, -3 (hex colours), else preset palette
 *   - falls back to a plain gradient when WebGL2 is missing (the engine is WebGL2 only;
 *     a WebGPU path is a later task, never a removal)
 *   - no sound, ever
 */
import LokFluid from '../core/lok-fluid.js';

function hexToRgb(h) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((h || '').trim());
  if (!m) return null;
  let s = m[1];
  if (s.length === 3) s = s.split('').map((c) => c + c).join('');
  const n = parseInt(s, 16);
  return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
}

function themePalette(host) {
  const cs = getComputedStyle(host);
  const out = [1, 2, 3].map((i) => hexToRgb(cs.getPropertyValue('--lok-fluid-' + i)));
  const got = out.filter(Boolean);
  return got.length ? got : null;
}

export function mountFluid(host, options = {}) {
  const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:' +
    (options.interactive ? 'auto' : 'none') + ';display:block';
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  host.insertBefore(canvas, host.firstChild);

  const probe = document.createElement('canvas');
  if (!probe.getContext('webgl2')) {
    canvas.remove();
    host.style.backgroundImage = options.fallback || 'linear-gradient(135deg,#0b0b14,#1a1030 60%,#0b1a2a)';
    return { fluid: null, destroy() {}, fallback: true };
  }

  const palette = options.palette || themePalette(host);
  const fluid = new LokFluid(canvas, {
    preset: 'current',
    ambient: 2,
    ...options,
    palette: palette || options.palette || null,
    reducedMotion: reduce
  });
  const fit = () => {
    const r = host.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, options.maxDpr || 1.5);
    canvas.width = Math.max(2, Math.round(r.width * dpr));
    canvas.height = Math.max(2, Math.round(r.height * dpr));
    fluid.resize();
  };
  fit();
  const ro = new ResizeObserver(fit);
  ro.observe(host);

  let visible = true;
  const apply = () => {
    if (reduce) { fluid.stop(); return; }
    (visible && !document.hidden) ? fluid.start() : fluid.stop();
  };
  const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; apply(); });
  io.observe(host);
  const onVis = () => apply();
  document.addEventListener('visibilitychange', onVis);

  // warm up so the first frame is not empty; under reduced motion this is the still frame
  const warm = reduce ? 90 : 30;
  for (let i = 0; i < warm; i++) { fluid._ambient(1 / fluid.config.fps); fluid._step(1 / fluid.config.fps); }
  fluid.render();
  apply();

  let onMove = null;
  if (options.interactive && !reduce) {
    let px = null, py = null;
    onMove = (e) => {
      if (px !== null) fluid.stroke(e.clientX, e.clientY, px, py);
      px = e.clientX; py = e.clientY;
    };
    canvas.addEventListener('pointermove', onMove);
  }

  return {
    fluid,
    fallback: false,
    destroy() {
      io.disconnect(); ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      if (onMove) canvas.removeEventListener('pointermove', onMove);
      fluid.destroy(); canvas.remove();
    }
  };
}

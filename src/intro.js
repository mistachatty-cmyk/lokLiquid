/**
 * lokLiquid — liquid opening
 *
 * Title -> liquid pours through it -> the dark drains away into the live fluid
 * -> guide lines sizzle round each control group and hand over to the studio.
 * Tap anywhere to skip. Replay with the Intro button.
 *
 * Purely visual apart from a few fixed splats (no randomness reaches the sim).
 */
const INTRO_MS = 2800;

// visual-only scatter, repeatable without Math.random
const introNoise = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };

export function mountIntro(fluid, { reducedMotion = false, splats = true } = {}) {
  const root = document.querySelector('#intro');
  const veil = root.querySelector('canvas');
  const g = veil.getContext('2d');
  const warp = document.querySelector('#meltMap');
  const title = root.querySelector('.introTitle');
  let raf = 0, timers = [];

  const blob = (x, y, r, t, k) => {
    g.beginPath();
    for (let i = 0; i <= 48; i++) {
      const a = i / 48 * Math.PI * 2;
      const rr = r * (1 + 0.13 * Math.sin(a * 3 + t * 5 + k) + 0.07 * Math.sin(a * 7 - t * 8 + k * 2));
      g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    g.closePath();
  };

  function sizzle() {
    if (reducedMotion) return;
    const groups = [...document.querySelectorAll('.bar .mark, .dock .row')].filter(e => e.offsetWidth);
    groups.forEach((el, n) => {
      const b = el.getBoundingClientRect();
      const box = document.createElement('div');
      box.className = 'guide';
      Object.assign(box.style, {
        left: b.left - 3 + 'px', top: b.top - 3 + 'px',
        width: b.width + 6 + 'px', height: b.height + 6 + 'px', animationDelay: n * 110 + 'ms'
      });
      for (let i = 0; i < 14; i++) {
        const s = document.createElement('i');
        s.style.left = introNoise(n * 31 + i) * 100 + '%';
        s.style.top = i % 2 ? '100%' : '0';
        s.style.setProperty('--dx', (introNoise(i + n * 7) - 0.5) * 34 + 'px');
        s.style.setProperty('--dy', (i % 2 ? 1 : -1) * (6 + introNoise(i * 5 + n) * 20) + 'px');
        s.style.animationDelay = n * 110 + introNoise(i * 3 + n) * 500 + 'ms';
        box.appendChild(s);
      }
      document.body.appendChild(box);
      timers.push(setTimeout(() => box.remove(), 1600 + n * 110));
    });
  }

  function finish() {
    if (root.hidden) return;
    cancelAnimationFrame(raf);
    timers.forEach(clearTimeout); timers = [];
    root.hidden = true;
    sizzle();
  }

  function play() {
    cancelAnimationFrame(raf);
    timers.forEach(clearTimeout); timers = [];
    document.querySelectorAll('.guide').forEach(e => e.remove());
    root.hidden = false;
    const w = veil.width = root.clientWidth, h = veil.height = root.clientHeight;
    const cx = w / 2, cy = h / 2, far = Math.hypot(w, h) * 0.62;

    if (splats) {
      [0, 1, 2, 3, 4, 5].forEach(i => timers.push(setTimeout(() => {
        const a = i / 6 * Math.PI * 2 + 0.4;
        fluid.splat(0.5 + Math.cos(a) * 0.32, 0.5 + Math.sin(a) * 0.32,
          -Math.sin(a) * 1100 - Math.cos(a) * 500, Math.cos(a) * 1100 - Math.sin(a) * 500);
      }, 500 + i * 130)));
    }

    const start = performance.now();
    const frame = (now) => {
      const p = Math.min(1, (now - start) / (reducedMotion ? 600 : INTRO_MS));
      const t = (now - start) / 1000;
      g.globalCompositeOperation = 'source-over';
      g.clearRect(0, 0, w, h);
      g.fillStyle = '#0B0A09';
      g.fillRect(0, 0, w, h);
      const pour = Math.max(0, (p - 0.3) / 0.7);
      if (!reducedMotion && pour > 0) {
        g.globalCompositeOperation = 'destination-out';
        const e = pour * pour * (3 - 2 * pour);
        blob(cx, cy, e * far, t, 1); g.fill();
        for (let i = 0; i < 9; i++) {
          const a = introNoise(i) * Math.PI * 2, d = (0.12 + introNoise(i + 20) * 0.3) * Math.max(w, h);
          const q = Math.max(0, pour - i * 0.035);
          if (q > 0) { blob(cx + Math.cos(a) * d, cy + Math.sin(a) * d, q * far * 0.4, t, i); g.fill(); }
        }
        g.globalCompositeOperation = 'source-over';
        g.strokeStyle = `rgba(200,255,77,${0.7 * (1 - pour)})`;
        g.lineWidth = 2;
        blob(cx, cy, e * far, t, 1); g.stroke();
      }
      if (!reducedMotion) warp.setAttribute('scale', (Math.max(0, p - 0.18) * 55).toFixed(1));
      title.style.opacity = String(1 - Math.max(0, (p - 0.55) / 0.35));
      root.querySelector('.introCredit').style.opacity = String(1 - pour);
      if (reducedMotion) root.style.opacity = String(1 - p);
      if (p < 1) raf = requestAnimationFrame(frame);
      else finish();
    };
    root.style.opacity = '1';
    raf = requestAnimationFrame(frame);
  }

  root.addEventListener('pointerdown', (e) => { if (!e.target.closest('a')) finish(); });
  return { play, finish };
}

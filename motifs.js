// Small drawings and photographs made of points, in the hand of the opening portrait. 2D canvas, drawn once on reveal, idle afterwards.
(() => {
  const canvases = [...document.querySelectorAll('canvas[data-motif], canvas[data-photo]')];
  if (!canvases.length) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, N = 72;
  const line = (c, w, ...p) => { c.lineWidth = w; c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); };
  const disc = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
  const draw = {
    site: c => { c.strokeRect(5, 11, 62, 50); c.fillRect(5, 11, 62, 8); c.fillRect(12, 26, 26, 5); c.fillRect(12, 34, 20, 3); c.fillRect(12, 40, 22, 3); c.fillRect(12, 48, 14, 7); c.fillRect(43, 26, 18, 29); },
    tool: c => { [[8, 22], [20, 34], [32, 28], [44, 46], [56, 56]].forEach(([x, h]) => c.fillRect(x, 64 - h, 8, h)); c.fillRect(4, 66, 64, 2); },
    flow: c => { const p = [[36, 36, 9], [12, 14, 5], [60, 13, 6], [64, 44, 5], [48, 63, 6], [13, 58, 6]]; p.slice(1).forEach(q => line(c, 1.8, [36, 36], q)); p.forEach(q => disc(c, ...q)); },
    voice: c => { for (let i = 0; i < 13; i++) { const h = 8 + 56 * Math.abs(Math.sin(i * .9 + .5)) * Math.exp(-(((i - 6) / 5.2) ** 2)); c.fillRect(5 + i * 5, 36 - h / 2, 3, h); } },
    route: c => { c.lineWidth = 3; c.beginPath(); c.moveTo(10, 62); c.bezierCurveTo(60, 60, 8, 36, 38, 34); c.bezierCurveTo(66, 32, 40, 14, 56, 14); c.stroke(); disc(c, 10, 62, 6); disc(c, 36, 35, 5); c.fillRect(54, 5, 3, 30); c.fillRect(56, 5, 13, 10); },
    talk: c => { c.fillRect(6, 10, 42, 26); line(c, 5, [14, 34], [14, 45], [26, 34]); c.lineWidth = 2.6; c.strokeRect(28, 42, 38, 18); line(c, 2.6, [58, 60], [58, 68], [49, 60]); },
    paper: c => { c.lineWidth = 2.6; c.strokeRect(14, 5, 44, 62); c.fillRect(21, 14, 22, 5); [26, 33, 40].forEach(y => c.fillRect(21, y, 30, 2.4)); c.fillRect(35, 50, 16, 9); },
    blocks: c => { c.fillRect(6, 46, 28, 20); c.lineWidth = 2.6; c.strokeRect(38, 47, 27, 18); c.fillRect(22, 24, 28, 19); c.save(); c.translate(52, 13); c.rotate(.3); c.strokeRect(-11, -7, 22, 14); c.restore(); },
    key: c => { c.lineWidth = 6; c.beginPath(); c.arc(21, 36, 13, 0, 7); c.stroke(); c.fillRect(34, 33, 34, 6); c.fillRect(54, 39, 5, 10); c.fillRect(63, 39, 5, 13); }
  };
  const sample = (w, h, paint, cut) => { const o = document.createElement('canvas'); o.width = w; o.height = h; const c = o.getContext('2d', {willReadFrequently: true}); c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = c.strokeStyle = '#000'; c.lineWidth = 3; paint(c); const d = c.getImageData(0, 0, w, h).data, out = []; for (let i = 0; i < w * h; i++) { const v = 1 - (d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11) / 255; if (v > cut) out.push([(i % w + .5) / w, (Math.floor(i / w) + .5) / h, v]); } return out.sort((a, b) => (a[0] * 127.1 + a[1] * 311.7) * 43.7 % 1 - (b[0] * 127.1 + b[1] * 311.7) * 43.7 % 1); };
  const motifs = {}, cells = name => motifs[name] ||= sample(N, N, draw[name], .4);
  const photo = (el, img) => { const [x, y, w, h] = (el.dataset.crop || '0,0,1,1').split(',').map(Number), W = innerWidth < 700 ? 74 : 112, r = el.clientHeight / el.clientWidth, H = Math.round(W * r), sw = img.naturalWidth * w, sh = img.naturalHeight * h, k = Math.min(sw, sh / r), cw = k, ch = k * r; return sample(W, H, c => { c.filter = 'contrast(1.25)'; c.drawImage(img, img.naturalWidth * x + (sw - cw) / 2, img.naturalHeight * y + (sh - ch) / 2, cw, ch, 0, 0, W, H); }, .12); };

  canvases.forEach(el => {
    const g = el.getContext('2d'); let from = null, to = null, p = 0, start = 0, raf = 0, mouse = null, ready = false, visible = false, unit = 1;
    const size = () => { const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.round(el.clientWidth * dpr), h = Math.round(el.clientHeight * dpr); if (!w) return false; if (el.width !== w || el.height !== h) { el.width = w; el.height = h; } return true; };
    const paint = () => {
      if (!to || !size()) return;
      const W = el.width, H = el.height, s = Math.min(W, H), n = Math.max(to.length, from ? from.length : 0);
      g.clearRect(0, 0, W, H); g.fillStyle = getComputedStyle(el).color; g.beginPath();
      for (let i = 0; i < n; i++) {
        const b = to[i % to.length], extra = i >= to.length, a = from ? from[i % from.length] : [b[0] + Math.sin(i * 12.9) * .35, b[1] + Math.cos(i * 78.2) * .35, 0];
        const late = (i * .618) % 1, k = Math.max(0, Math.min(1, p * 1.5 - late * .5)), e = k * k * (3 - 2 * k);
        let x = a[0] + (b[0] - a[0]) * e, y = a[1] + (b[1] - a[1]) * e, v = (a[2] || 0) + ((extra ? 0 : b[2]) - (a[2] || 0)) * e;
        if (mouse) { const dx = x - mouse[0], dy = (y - mouse[1]) * H / W, f = Math.exp(-(dx * dx + dy * dy) * 70) * .05; x += dx * f * 14; y += dy * f * 14; }
        const r = Math.sqrt(Math.max(0, v)) * s * unit; if (r < .25) continue;
        g.moveTo(x * W + r, y * H); g.arc(x * W, y * H, r, 0, 6.2832);
      }
      g.fill();
    };
    const frame = now => { p = Math.min(1, (now - start) / 1300); paint(); raf = p < 1 || mouse ? requestAnimationFrame(frame) : 0; };
    const play = next => { from = to; to = next; if (still || !visible) { p = 1; from = null; paint(); return; } p = 0; start = performance.now(); if (!raf) raf = requestAnimationFrame(frame); };
    const first = () => { if (ready || !size()) return; ready = true; if (el.dataset.photo !== undefined) { const img = el.parentElement.querySelector('img'); img.decode().then(() => { unit = .5 / (innerWidth < 700 ? 74 : 112) * Math.max(1, el.clientWidth / el.clientHeight); play(photo(el, img)); el.parentElement.classList.add('in-points'); }).catch(() => {}); } else { unit = .5 / N * .94; play(cells(el.dataset.motif)); } };
    el.morph = name => { if (el.dataset.motif === name) return; el.dataset.motif = name; if (ready) play(cells(name)); };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { first(); if (p < 1 && ready && to) { if (!raf && !still) raf = requestAnimationFrame(frame); } else paint(); } else { cancelAnimationFrame(raf); raf = 0; mouse = null; } }, {threshold: .12}).observe(el);
    new ResizeObserver(() => { if (ready) paint(); }).observe(el);
    new MutationObserver(() => setTimeout(() => ready && paint(), 450)).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
    if (!still && matchMedia('(hover: hover)').matches) { el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); mouse = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; if (!raf && ready) raf = requestAnimationFrame(frame); }); el.addEventListener('pointerleave', () => { mouse = null; }); }
  });

  // Home: the large drawing follows the service under the pointer, the focus or the middle of the screen.
  const stage = document.querySelector('.stage canvas'), rows = [...document.querySelectorAll('.rows a[data-draw]')];
  if (stage && rows.length) {
    let held = false;
    rows.forEach(a => { const on = () => { held = true; stage.morph(a.dataset.draw); }; a.addEventListener('pointerenter', on); a.addEventListener('focus', on); a.addEventListener('pointerleave', () => { held = false; }); a.addEventListener('blur', () => { held = false; }); });
    addEventListener('scroll', () => { if (held) return; const mid = innerHeight * .55, near = rows.map(a => [Math.abs(a.getBoundingClientRect().top + a.offsetHeight / 2 - mid), a]).sort((x, y) => x[0] - y[0])[0]; if (near[0] < innerHeight * .5) stage.morph(near[1].dataset.draw); }, {passive: true});
  }
})();

// Hero signature: one set of points draws the portrait, then every answer Dylan can build.
(() => {
  const canvas = document.querySelector('.points'), source = document.querySelector('.points-source'), caption = document.querySelector('.points-caption');
  if (!canvas) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gl = !reduce && canvas.getContext('webgl', {alpha: true, antialias: true, premultipliedAlpha: false});
  if (!gl) return;
  const COLS = 112, ROWS = 112, N = COLS * ROWS;
  const off = document.createElement('canvas'); off.width = COLS; off.height = ROWS;
  const c = off.getContext('2d', {willReadFrequently: true});
  const read = (cut, dark) => { const d = c.getImageData(0, 0, COLS, ROWS).data, cells = []; for (let i = 0; i < N; i++) { const l = (d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11) / 255, v = dark ? l : 1 - l; if (v > cut) cells.push([(i % COLS + .5) / COLS, (Math.floor(i / COLS) + .5) / ROWS, v]); } return cells; };
  const paint = draw => { c.fillStyle = '#fff'; c.fillRect(0, 0, COLS, ROWS); c.fillStyle = c.strokeStyle = '#000'; draw(); return read(.35, false); };
  const portrait = () => { c.fillStyle = '#fff'; c.fillRect(0, 0, COLS, ROWS); const w = source.naturalWidth, h = source.naturalHeight, s = h * .98; c.drawImage(source, w * .36, h * .02, s, s, 0, 0, COLS, ROWS); return read(.26, false); };
  const site = () => paint(() => { c.fillRect(8, 16, 96, 3); c.fillRect(8, 16, 3, 80); c.fillRect(101, 16, 3, 80); c.fillRect(8, 93, 96, 3); c.fillRect(8, 27, 96, 2); [15, 21, 27].forEach(x => c.fillRect(x, 21, 3, 3)); c.fillRect(18, 38, 42, 7); c.fillRect(18, 49, 34, 7); c.fillRect(18, 62, 26, 2); c.fillRect(18, 67, 22, 2); c.fillRect(18, 76, 20, 9); c.fillRect(66, 38, 28, 47); });
  const tool = () => paint(() => { [[14, 34], [32, 52], [50, 42], [68, 70], [86, 82]].forEach(([x, h]) => c.fillRect(x, 98 - h, 12, h)); c.fillRect(8, 99, 96, 2); });
  const flow = () => paint(() => { const p = [[56, 56, 11], [18, 24, 7], [92, 20, 8], [100, 66, 6], [74, 98, 7], [22, 88, 8], [10, 56, 5]]; c.lineWidth = 1.6; p.slice(1).forEach(q => { c.beginPath(); c.moveTo(56, 56); c.lineTo(q[0], q[1]); c.stroke(); }); p.forEach(q => { c.beginPath(); c.arc(q[0], q[1], q[2], 0, 7); c.fill(); }); });
  const voice = () => paint(() => { for (let i = 0; i < 17; i++) { const h = 10 + 78 * Math.abs(Math.sin(i * .83 + .4)) * Math.exp(-(((i - 8) / 7) ** 2)); c.fillRect(6 + i * 6, 56 - h / 2, 3, h); } });
  const scenes = [['', portrait], ['Un site', site], ['Une application', tool], ['Une automatisation', flow], ['Une formation', voice]];

  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, `attribute vec3 a;attribute vec3 b;attribute float r;uniform float p,t,px,spread;uniform vec2 m;uniform float ratio;varying float v;
   void main(){float k=clamp(p*1.6-r*.6,0.,1.);k=k*k*(3.-2.*k);vec3 q=mix(a,b,k);float arc=sin(k*3.1416);float an=r*40.+t*.2;q.xy+=vec2(cos(an),sin(an*1.3))*arc*.11;q.xy+=vec2(cos(r*90.),sin(r*70.))*spread;q.xy+=vec2(sin(t+r*30.),cos(t*.9+r*21.))*.0012;vec2 d=q.xy-m;float f=exp(-dot(d,d)*90.);q.xy+=normalize(d+.0001)*f*.028;v=f;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);gl_PointSize=max(0.,px*pow(q.z,.75)*(1.+f*.22));}`));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, `precision mediump float;uniform vec3 ink,hot;varying float v;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.42,d);if(a<.01)discard;gl_FragColor=vec4(mix(ink,hot,v),a);}`));
  gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return; gl.useProgram(prog);
  const loc = n => gl.getUniformLocation(prog, n), U = Object.fromEntries(['p', 't', 'px', 'm', 'ink', 'hot', 'spread'].map(n => [n, loc(n)]));
  const bufs = {a: gl.createBuffer(), b: gl.createBuffer(), r: gl.createBuffer()};
  const fill = (n, data, size) => { gl.bindBuffer(gl.ARRAY_BUFFER, bufs[n]); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); const l = gl.getAttribLocation(prog, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0); };
  const small = innerWidth < 800, COUNT = small ? 5200 : 7200, rnd = Float32Array.from({length: COUNT}, Math.random);
  // Cells are ordered by a shuffled key so neighbours travel separately; extra points collapse to size 0.
  const layout = cells => { const out = new Float32Array(COUNT * 3), order = cells.map((x, i) => [Math.sin(i * 127.1) * 43758.5 % 1, x]).sort((x, y) => x[0] - y[0]).map(x => x[1]); for (let i = 0; i < COUNT; i++) { const q = order[i % order.length]; const extra = i >= order.length; out.set([q[0], q[1], extra ? 0 : q[2]], i * 3); } return out; };
  let shapes, at = 0, from = 0, p = 1, spread = 0, mouse = [-9, -9], target = [-9, -9], running = false, last = 0, size = 0, timer;
  const color = (name, alt) => { const m = (getComputedStyle(document.documentElement).getPropertyValue(name).trim() || alt).match(/[\da-f]{2}/gi); return m.slice(0, 3).map(x => parseInt(x, 16) / 255); };
  const paintColors = () => { gl.uniform3fv(U.ink, color('--dots', '#15130f')); gl.uniform3fv(U.hot, color('--hot', '#ff4a12')); };
  const resize = () => { const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, small ? 1.5 : 2); canvas.width = r.width * dpr; canvas.height = r.height * dpr; gl.viewport(0, 0, canvas.width, canvas.height); size = canvas.width / COLS * 1.28; };
  const say = () => { caption.textContent = scenes[at][0] ? window.t(scenes[at][0]) : ''; };
  const go = next => { from = at; at = next; fill('a', shapes[from], 3); fill('b', shapes[at], 3); p = 0; caption.classList.remove('on'); setTimeout(() => { say(); if (scenes[at][0]) caption.classList.add('on'); }, 650); };
  const frame = now => { if (!running) return; const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; p = Math.min(1, p + dt / 1.7); mouse = mouse.map((v, i) => v + (target[i] - v) * Math.min(1, dt * 10)); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform1f(U.p, p); gl.uniform1f(U.t, now / 1000); gl.uniform1f(U.px, size); gl.uniform1f(U.spread, spread); gl.uniform2fv(U.m, mouse); gl.drawArrays(gl.POINTS, 0, COUNT); requestAnimationFrame(frame); };
  const start = () => { if (running || document.hidden) return; running = true; last = performance.now(); requestAnimationFrame(frame); };
  const init = () => {
    shapes = new Proxy([], {get: (o, i) => o[i] ||= layout(scenes[i][1]())}); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    fill('r', rnd, 1);
    const scatter = new Float32Array(COUNT * 3); for (let i = 0; i < COUNT; i++) scatter.set([Math.random() * 1.6 - .3, Math.random() * 1.6 - .3, .25], i * 3);
    fill('a', scatter, 3); fill('b', shapes[0], 3); p = 0; resize(); paintColors(); document.documentElement.classList.add('points-on');
    new ResizeObserver(resize).observe(canvas);
    new IntersectionObserver(([e]) => { if (e.isIntersecting) { start(); clearInterval(timer); timer = setInterval(() => go((at + 1) % scenes.length), 4200); } else { running = false; clearInterval(timer); } }).observe(canvas);
    document.addEventListener('visibilitychange', () => { if (document.hidden) running = false; else if (canvas.getBoundingClientRect().bottom > 0) start(); });
    const hero = canvas.closest('section') || document.querySelector('.hero');
    hero.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); target = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; if (mouse[0] < -5) mouse = [...target]; });
    hero.addEventListener('pointerleave', () => { target = [-9, -9]; mouse = [-9, -9]; });
    canvas.addEventListener('click', () => go((at + 1) % scenes.length));
    new MutationObserver(paintColors).observe(document.documentElement, {attributeFilter: ['data-theme']});
    document.addEventListener('portfolio:language', say);
    window.heroPoints = {set spread(v) { spread = v; }, get spread() { return spread; }, get scene() { return at; }};
  };
  const boot = () => window.requestIdleCallback ? requestIdleCallback(init, {timeout: 900}) : setTimeout(init, 200);
  source.complete && source.naturalWidth ? boot() : source.addEventListener('load', boot, {once: true});
})();

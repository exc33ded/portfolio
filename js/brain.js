// Fig. 1: the toolbox as a brain. A procedural particle brain; skills sit in lobes and are wired
// where they were used together in a project. Drag to turn, hover/tap/focus a skill to light it.
(() => {
  const root = document.getElementById('brain');
  const cap = document.getElementById('caption');
  const hero = root && root.closest('.hero');
  if (!root || !hero) return;

  // ---------- data ----------
  const GROUPS = {
    llm: { name: 'Language models & agents', lobe: 'Frontal lobe' },
    sense: { name: 'Speech & vision', lobe: 'Temporal lobe' },
    ml: { name: 'Machine learning', lobe: 'Parietal lobe' },
    apps: { name: 'Apps & backend', lobe: 'Occipital lobe' },
    data: { name: 'Data & infrastructure', lobe: 'Cerebellum' },
  };
  const SKILLS = {
    llm: ['Gemini', 'DeepSeek', 'Ollama', 'OpenAI-compatible APIs', 'Transformers', 'Agents', 'Claude Code', 'LLM evaluation', 'Prompt engineering'],
    sense: ['Whisper', 'Kokoro TTS', 'FLUX', 'OpenCV', 'OCR', 'Pydub'],
    ml: ['scikit-learn', 'TensorFlow', 'Keras', 'GNNs', 'NumPy', 'Pandas', 'Matplotlib', 'NLTK'],
    apps: ['Python', 'Flask', 'FastAPI', 'Django', 'Pydantic', 'JavaScript', 'React', 'Streamlit', 'Kotlin', 'PHP'],
    data: ['SQLite', 'MySQL', 'Docker', 'Prefect', 'Git'],
  };
  // what was used together (from each project's README); this is where the wiring comes from
  const PROJECTS = {
    'Marrow': ['JavaScript', 'Whisper'],
    'Storyboard AI': ['Python', 'FLUX', 'Kokoro TTS', 'Whisper', 'Agents', 'OpenAI-compatible APIs', 'Ollama', 'DeepSeek'],
    'excalidraw-ai': ['JavaScript', 'React', 'Agents', 'OpenAI-compatible APIs', 'DeepSeek'],
    'LLM Project Manager': ['Python', 'Flask', 'Gemini', 'Ollama', 'SQLite'],
    'Dr Recorder': ['Python', 'Flask', 'JavaScript', 'SQLite', 'Pydub'],
    'Health Discernment': ['Python', 'TensorFlow', 'scikit-learn', 'Flask'],
    'Galaxy collision GNN': ['Python', 'GNNs', 'Streamlit'],
    'living-docs': ['Claude Code', 'Agents', 'JavaScript'],
    'deep-tester': ['Claude Code', 'Agents'],
    'test-case-generator': ['Claude Code', 'Agents'],
    'daily-ai-digest': ['Python', 'Prefect', 'DeepSeek'],
    'Insurance validator': ['Python', 'FastAPI', 'Pydantic', 'Gemini', 'Docker'],
    'LeetMentor': ['JavaScript', 'Gemini'],
    'Words and Wounds': ['Kotlin'],
    'Prescription reader': ['Python', 'Flask', 'OCR'],
    'PMS': ['PHP', 'MySQL', 'JavaScript'],
    'Paper [1], Sci. Reports': ['LLM evaluation', 'Prompt engineering'],
  };

  // ---------- seeded randomness ----------
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  // ---------- procedural brain (x: left-right, y: up, z: front) ----------
  const small = innerWidth < 640;
  const N = small ? 2600 : 8200; // ponytail: phones get fewer neurons; raise when mid-range phones hold 60fps
  const pts = [];
  const fold = (x, y, z) => {
    const g = Math.sin(9 * x + 3 * Math.sin(6 * z)) + Math.sin(8 * y + 3 * Math.sin(7 * x + 1)) + Math.sin(10 * z + 3 * Math.sin(5 * y + 2));
    return Math.abs(Math.sin(g * 1.7));
  };
  function cerebrum() {
    const h = rnd() < .5 ? -1 : 1;
    const u = rnd() * 2 - 1, t = rnd() * Math.PI * 2, s = Math.sqrt(1 - u * u);
    let dx = s * Math.cos(t), dy = u, dz = s * Math.sin(t);
    let x = h * .34 + dx * .38, y = dy * .62 + .04, z = dz * .98;
    if (y > 0) y *= 1 - .12 * Math.max(0, -z);                   // the crown slopes down toward the back
    if (y < 0 && z > .42) y *= .5;                               // flat orbital underside of the frontal lobe
    if (y < 0 && z < -.3) y *= .45;                              // occipital underside lifts, leaving room for the cerebellum
    if (y < 0 && z >= -.3 && z <= .42) { y *= 1.28; x += Math.sign(x) * .05 * -dy; } // temporal lobe hangs below
    if (z < -.62) x *= .86;                                      // occipital pole narrows
    const f = fold(x, y, z);
    if (rnd() > .08 + f * f * .92) return null;                  // sulci read as gaps between gyri
    if (Math.abs(y - (-.06 + .28 * z)) < .022 && z > -.15 && z < .62 && dy < .1) return null; // lateral fissure
    if (y > 0 && Math.abs(z - (.06 - .32 * y)) < .018) return null; // central sulcus
    const r = 1 + .035 * f;
    return { x: x * r, y: y * r, z: z * r, part: 'c' };
  }
  // the inside: a sparse fill of neurons in each hemisphere, so no angle shows a hollow shell
  function inner() {
    const h = rnd() < .5 ? -1 : 1, r = Math.cbrt(rnd()) * .9;
    const u = rnd() * 2 - 1, t = rnd() * Math.PI * 2, s = Math.sqrt(1 - u * u);
    const y = u * r * .55 + .04;
    if (y < -.3) return null;
    return { x: h * .34 + s * Math.cos(t) * r * .34, y, z: s * Math.sin(t) * r * .9, part: 'c', inner: true };
  }
  // corpus callosum: the bridge of fibres joining the hemispheres across the middle
  function callosum() {
    const a = rnd() * Math.PI, z = -Math.cos(a) * .58, y = .1 + Math.sin(a) * .16 + (rnd() - .5) * .05;
    return { x: (rnd() - .5) * .62, y, z: z + (rnd() - .5) * .06, part: 'c', inner: true };
  }
  function cerebellum() {
    const h = rnd() < .5 ? -1 : 1;
    const u = rnd() * 2 - 1, t = rnd() * Math.PI * 2, s = Math.sqrt(1 - u * u);
    const x = h * .2 + s * Math.cos(t) * .24, y = -.38 + u * .17, z = -.6 + s * Math.sin(t) * .28;
    if (Math.abs(Math.sin(y * 70)) < .35) return null;            // folia
    return { x, y, z, part: 'b' };
  }
  function stem() {
    const a = rnd() * Math.PI * 2, k = rnd();
    return { x: Math.cos(a) * .09, y: -.3 - k * .5, z: -.28 - k * .14 + Math.sin(a) * .09, part: 's' };
  }
  while (pts.length < N) {
    const r = rnd(), p = r < .64 ? cerebrum() : r < .8 ? inner() : r < .85 ? callosum() : r < .96 ? cerebellum() : stem();
    if (p) pts.push(p);
  }

  // ---------- skill nodes, placed on surface points inside their lobe ----------
  const inLobe = {
    llm: p => p.part === 'c' && p.z > .4 && p.y > -.15,
    sense: p => p.part === 'c' && p.y < -.12 && p.z > -.3 && p.z < .42,
    ml: p => p.part === 'c' && p.y > .3 && p.z > -.5 && p.z < .25,
    apps: p => p.part === 'c' && p.z < -.42 && p.y > -.25,
    data: p => p.part === 'b',
  };
  const NODES = [];
  for (const g in SKILLS) {
    const surface = pts.filter(p => inLobe[g](p) && !p.inner && Math.abs(p.x) > .2);
    SKILLS[g].forEach((name, i) => {
      const pool = surface.filter(p => (i % 2 ? p.x < 0 : p.x > 0)); // alternate hemispheres so every side has skills
      // spread nodes out: take the candidate farthest from nodes already placed in this lobe
      let best = null, bestD = -1;
      for (let k = 0; k < 40; k++) {
        const c = pool[Math.floor(rnd() * pool.length)];
        const d = Math.min(9, ...NODES.filter(n => n.g === g).map(n => (n.x - c.x) ** 2 + (n.y - c.y) ** 2 + (n.z - c.z) ** 2));
        if (d > bestD) { bestD = d; best = c; }
      }
      NODES.push({ name, g, x: best.x * 1.03, y: best.y * 1.03, z: best.z * 1.03, used: [], nb: new Set() });
    });
  }
  const MAJOR = new Set([...document.querySelectorAll('.majors [data-skill]')].map(b => b.dataset.skill));
  const byName = Object.fromEntries(NODES.map(n => [n.name, n]));
  const EDGES = [], seen = new Set();
  for (const [proj, list] of Object.entries(PROJECTS)) {
    list.forEach(a => byName[a] && byName[a].used.push(proj));
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const a = byName[list[i]], b = byName[list[j]];
      if (!a || !b) continue;
      const key = [a.name, b.name].sort().join('|');
      if (seen.has(key)) continue;
      seen.add(key); a.nb.add(b); b.nb.add(a); EDGES.push([a, b]);
    }
  }
  const LOBES = Object.keys(GROUPS).map(g => {
    const ns = NODES.filter(n => n.g === g);
    return { g, x: ns.reduce((s, n) => s + n.x, 0) / ns.length + .25, y: ns.reduce((s, n) => s + n.y, 0) / ns.length, z: ns.reduce((s, n) => s + n.z, 0) / ns.length };
  });

  // ---------- colour (viridis by lobe, lifted for the dark theme) ----------
  const isDark = () => (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  let COL, INK;
  function palette() {
    COL = isDark()
      ? { llm: '#a88cf0', sense: '#5aa8dc', ml: '#2fc4a8', apps: '#5fd68f', data: '#c4e64a' }
      : { llm: '#3d1a78', sense: '#1d4f86', ml: '#0b6b5f', apps: '#17783f', data: '#4f7a0a' }; // deeper on paper so small dots still read
    INK = isDark() ? '#ecebe6' : '#14131a';
  }
  palette();
  const zCol = p => p.part === 'b' ? COL.data : p.part === 's' ? COL.apps
    : p.z > .4 ? COL.llm : p.y < -.12 && p.z > -.3 ? COL.sense : p.y > .3 && p.z > -.5 ? COL.ml : p.z < -.42 ? COL.apps : COL.sense;

  // ---------- canvas over the whole hero (so the opening can pour out of the name) ----------
  const canvas = document.createElement('canvas');
  canvas.className = 'cloud';
  canvas.setAttribute('aria-hidden', 'true');
  root.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  let HW = 0, HH = 0, cx = 0, cy = 0, S = 1, dpr = 1;
  function size() {
    const br = root.getBoundingClientRect();
    HW = br.width; HH = br.height;
    cx = HW / 2; cy = HH / 2 + HH * .04;
    S = Math.min(HW / 2.15, HH / 1.32);
    dpr = Math.min(1.5, devicePixelRatio || 1); // ponytail: 1.5x cap keeps the per-frame repaint cheap
    canvas.width = Math.round(HW * dpr); canvas.height = Math.round(HH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // ---------- projection ----------
  const HOME_YAW = -.45, HOME_PITCH = .16;
  let yaw = HOME_YAW, pitch = HOME_PITCH, vYaw = 0, vPitch = 0, drag = null, t0 = 0, releasedAt = -1e9;
  let ca = 1, sa = 0, cp = 1, sp = 0;
  const orient = () => { ca = Math.cos(yaw); sa = Math.sin(yaw); cp = Math.cos(pitch); sp = Math.sin(pitch); };
  orient();
  function proj(p, out) {
    const X = p.z * ca + p.x * sa, D0 = p.x * ca - p.z * sa;
    const Y = p.y * cp + D0 * sp, D = D0 * cp - p.y * sp;
    const k = 1 / (1 - D * .16);
    out.sx = cx + X * S * k; out.sy = cy - Y * S * k; out.d = D; out.k = k;
    return out;
  }
  for (const p of pts) {
    let best = null, bd = 9;
    for (const n of NODES) { const d = (n.x - p.x) ** 2 + (n.y - p.y) ** 2 + (n.z - p.z) ** 2; if (d < bd) { bd = d; best = n; } }
    p.o = best;
  }
  pts.forEach((p, i) => { p.den = i % (small ? 6 : 5) === 0; }); // a share of neurons draw their fibre at rest
  for (const p of pts) { p.c = zCol(p); p.sx = 0; p.sy = 0; p.d = 0; p.hx = 0; p.hy = 0; p.dl = rnd() * .4; p.sw = (rnd() - .5) * 140; }
  for (const n of NODES) { n.sx = 0; n.sy = 0; n.d = 0; }

  // start positions for the opening: a loose cloud that condenses into the brain
  function scatter() {
    for (const p of pts) {
      const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * Math.max(HW, HH) * .62;
      p.hx = cx + Math.cos(a) * r; p.hy = cy + Math.sin(a) * r * .8;
    }
  }

  // ---------- selection ----------
  let active = null;
  const defaultCap = cap.innerHTML;
  const chips = new Map();
  document.querySelectorAll('[data-skill]').forEach(b => chips.set(b.dataset.skill, [...(chips.get(b.dataset.skill) || []), b]));
  const chipOn = (name, on) => (chips.get(name) || []).forEach(b => b.classList.toggle('on', on));
  // "Show all 38 skills": expands the list and labels every skill in the brain
  let showAll = false;
  const allBtn = document.querySelector('.all-toggle'), allList = document.getElementById('all-skills');
  allBtn && allBtn.addEventListener('click', () => {
    showAll = !showAll; allList.hidden = !showAll;
    allBtn.setAttribute('aria-expanded', String(showAll));
    allBtn.textContent = showAll ? 'Show major skills only' : 'Show all 38 skills';
    if (still) draw(1, performance.now());
  });
  function select(n) {
    if (active === n) return;
    if (active) chipOn(active.name, false);
    active = n;
    hero.classList.toggle('has-on', !!n);
    if (!n) { cap.innerHTML = defaultCap; return; }
    chipOn(n.name, true);
    const used = n.used.length ? `Used in ${n.used.join(', ')}.` : 'In my toolkit; not tied to a project listed here.';
    const with_ = [...n.nb].slice(0, 6).map(m => m.name).join(', ');
    cap.innerHTML = `<p class="cap-k"><b>Fig. 1</b> · ${GROUPS[n.g].lobe} · ${GROUPS[n.g].name}</p>` +
      `<p class="cap-t">${n.name}</p><p class="cap-m">${used}${with_ ? ` Wired to ${with_}.` : ''}</p>`;
    if (still) draw(1, performance.now());
  }

  // ---------- drawing ----------
  const pulses = [], sparks = [];
  let last = 0;
  function draw(e, now) {
    ctx.clearRect(0, 0, HW, HH);
    // particles
    for (const p of pts) {
      proj(p, p);
      const k = Math.min(1, Math.max(0, (e - p.dl) / (1 - p.dl)));
      if (k === 0) continue;
      const k2 = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      const x = p.hx + (p.sx - p.hx) * k2 + Math.sin(k * Math.PI) * p.sw;
      const y = p.hy + (p.sy - p.hy) * k2;
      const depth = (p.d + 1) / 2;
      const mine = active && p.o === active, dim = p.inner ? .6 : 1;
      ctx.globalAlpha = Math.min(1, (mine ? .6 + .4 * depth : (.22 + .74 * depth) * (active ? (p.o.g === active.g ? .8 : .6) : 1)) * (isDarkNow ? 1 : 1.6) * dim);
      ctx.fillStyle = mine ? COL[active.g] : p.c;
      const r = (mine ? 1.6 + depth * 1.6 : .8 + depth * 1.4) * p.k * (isDarkNow ? 1 : 1.2);
      ctx.fillRect(x - r / 2, y - r / 2, r, r);
    }
    if (e < 1) return;
    for (const n of NODES) proj(n, n);
    ctx.lineWidth = 1;
    // fibres: every neuron is wired to the skill it belongs to (a sample at rest, all of them when lit)
    ctx.lineWidth = .6;
    for (const g in COL) {
      ctx.strokeStyle = COL[g];
      const lit = active && active.g === g;
      ctx.globalAlpha = (lit ? .4 : active ? .07 : .11) * (isDarkNow ? 1 : 1.7);
      ctx.beginPath();
      for (const p of pts) {
        if (p.o.g !== g || p.d < -.35) continue;
        if (active ? p.o !== active && !p.den : !p.den) continue;
        if (active && p.o !== active && lit) continue;
        ctx.moveTo(p.sx, p.sy); ctx.lineTo(p.o.sx, p.o.sy);
      }
      ctx.stroke();
    }
    // wiring as arcs that bow away from the centre, like fibres over the cortex
    const ctl = (a, b) => {
      const mx = (a.sx + b.sx) / 2, my = (a.sy + b.sy) / 2, ox = mx - cx, oy = my - cy, l = Math.hypot(ox, oy) || 1;
      const bow = Math.hypot(b.sx - a.sx, b.sy - a.sy) * .28;
      return [mx + ox / l * bow, my + oy / l * bow];
    };
    for (const e of EDGES) e.c = ctl(e[0], e[1]);
    for (const e of EDGES) {
      const [a, b] = e, lit = active && (a === active || b === active);
      if (active && !lit) continue;
      ctx.globalAlpha = lit ? .85 : .05 + .09 * ((a.d + b.d) / 2 + 1) / 2;
      ctx.lineWidth = lit ? 1.4 : 1;
      ctx.strokeStyle = lit ? COL[active.g] : INK;
      ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.quadraticCurveTo(e.c[0], e.c[1], b.sx, b.sy); ctx.stroke();
    }
    // signals travelling along the wiring
    if (!still) {
      if (now - last > 140 && EDGES.length) {
        const pool = active ? EDGES.filter(([a, b]) => a === active || b === active) : EDGES;
        const ed = pool[Math.floor(Math.random() * pool.length)];
        if (ed) pulses.push({ ed, t0: now, rev: Math.random() < .5 });
        last = now;
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        const pu = pulses[i], t = (now - pu.t0) / 900;
        if (t >= 1) { pulses.splice(i, 1); continue; }
        const [a, b] = pu.rev ? [pu.ed[1], pu.ed[0]] : pu.ed, c = pu.ed.c, u = 1 - t;
        ctx.globalAlpha = Math.sin(t * Math.PI);
        ctx.fillStyle = COL[a.g];
        const px = u * u * a.sx + 2 * u * t * c[0] + t * t * b.sx, py = u * u * a.sy + 2 * u * t * c[1] + t * t * b.sy;
        ctx.beginPath(); ctx.arc(px, py, 2.6, 0, 6.283); ctx.fill();
      }
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i], t = (now - sp.t0) / 650;
      if (t >= 1) { sparks.splice(i, 1); continue; }
      const q = 1 - Math.pow(1 - t, 3), x = sp.x + (sp.n.sx - sp.x) * q, y = sp.y + (sp.n.sy - sp.y) * q;
      ctx.globalAlpha = .9 * (1 - t) + .1; ctx.strokeStyle = COL[sp.n.g]; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(sp.x, sp.y); ctx.lineTo(x, y); ctx.stroke();
      ctx.fillStyle = COL[sp.n.g]; ctx.beginPath(); ctx.arc(x, y, 3, 0, 6.283); ctx.fill();
      ctx.globalAlpha = 1 - t; ctx.beginPath(); ctx.arc(sp.x, sp.y, 4 + 14 * t, 0, 6.283); ctx.stroke();
    }
    // nodes
    const nearAct = active ? active.nb : null;
    for (const n of NODES) {
      const depth = (n.d + 1) / 2, on = n === active, near = nearAct && nearAct.has(n);
      ctx.globalAlpha = on || near ? 1 : active ? .3 : .35 + .65 * depth;
      ctx.fillStyle = COL[n.g];
      ctx.strokeStyle = isDarkNow ? '#0f0e13' : '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(n.sx, n.sy, (on ? 8 : near ? 5.5 : 4.2) * n.k, 0, 6.283); ctx.fill(); ctx.stroke();
      if (on) { ctx.globalAlpha = .35; ctx.strokeStyle = COL[n.g]; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(n.sx, n.sy, 15 + 3 * Math.sin(now / 300), 0, 6.283); ctx.stroke(); }
    }
    // labels: lobes always, skills for the lit node and its neighbours
    ctx.textBaseline = 'middle';
    ctx.font = `500 ${small ? 10 : 11}px "Fragment Mono", ui-monospace, monospace`;
    if (!active) {
      ctx.font = `600 ${small ? 11 : 12}px "Schibsted Grotesk", system-ui, sans-serif`;
      for (const n of NODES) {
        if ((!showAll && !MAJOR.has(n.name)) || n.d < -.1) continue;
        ctx.font = `${MAJOR.has(n.name) ? 600 : 400} ${small ? 11 : 12}px "Schibsted Grotesk", system-ui, sans-serif`;
        ctx.globalAlpha = .9;
        const right = n.sx > HW * .78; ctx.textAlign = right ? 'right' : 'left';
        const lx = n.sx + (right ? -8 : 8);
        ctx.lineWidth = 3; ctx.strokeStyle = isDarkNow ? '#0f0e13' : '#fbfbf9';
        ctx.strokeText(n.name, lx, n.sy); ctx.fillStyle = INK; ctx.fillText(n.name, lx, n.sy);
      }
      ctx.font = `500 ${small ? 10 : 11}px "Fragment Mono", ui-monospace, monospace`;
    }
    if (!active) for (const L of LOBES) {
      const q = proj(L, {});
      if (q.d < -.2) continue;
      ctx.globalAlpha = .75;
      ctx.fillStyle = INK;
      ctx.textAlign = 'center';
      ctx.fillText(GROUPS[L.g].lobe.toUpperCase(), q.sx, q.sy - 16);
    }
    if (active) {
      ctx.font = `600 ${small ? 12 : 13}px "Schibsted Grotesk", system-ui, sans-serif`;
      const boxes = []; // drop a neighbour's label when it would sit on one already drawn
      for (const n of [active, ...active.nb]) {
        ctx.globalAlpha = 1;
        ctx.textAlign = n.sx > HW * .78 ? 'right' : 'left';
        const dx = ctx.textAlign === 'left' ? 10 : -10, w = ctx.measureText(n.name).width;
        const bx = ctx.textAlign === 'left' ? n.sx + dx : n.sx + dx - w, box = [bx - 2, n.sy - 9, bx + w + 2, n.sy + 9];
        if (n !== active && boxes.some(o => box[0] < o[2] && box[2] > o[0] && box[1] < o[3] && box[3] > o[1])) continue;
        boxes.push(box);
        ctx.lineWidth = 4; ctx.strokeStyle = isDarkNow ? '#0f0e13' : '#fbfbf9';
        ctx.strokeText(n.name, n.sx + dx, n.sy);
        ctx.fillStyle = INK; ctx.fillText(n.name, n.sx + dx, n.sy);
      }
    }
    ctx.globalAlpha = 1;
  }
  let isDarkNow = isDark();
  const retheme = () => { palette(); isDarkNow = isDark(); for (const p of pts) p.c = zCol(p); if (still) draw(1, 0); };
  new MutationObserver(retheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', retheme);

  // ---------- input ----------
  let touched = false, tourAt = 0, tourI = 0;
  const touch = () => { touched = true; cap.setAttribute('aria-live', 'polite'); };
  const local = e => { const r = root.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const hit = (x, y) => {
    let best = null, bd = 16 * 16;
    for (const n of NODES) { const d = (n.sx - x) ** 2 + (n.sy - y) ** 2; if (d < bd && n.d > -.5) { bd = d; best = n; } }
    if (best) return { n: best, x: best.sx, y: best.sy };
    let bp = null; bd = 9 * 9;
    for (const p of pts) { if (p.d < -.15) continue; const d = (p.sx - x) ** 2 + (p.sy - y) ** 2; if (d < bd) { bd = d; bp = p; } }
    return bp ? { n: bp.o, x: bp.sx, y: bp.sy } : null;
  };
  root.addEventListener('pointerdown', e => {
    touch(); drag = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, moved: false, free: e.pointerType !== 'touch' };
    root.setPointerCapture(e.pointerId);
  });
  root.addEventListener('pointermove', e => {
    if (drag) {
      if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 4) drag.moved = true;
      vYaw = (e.clientX - drag.lx) * .008; vPitch = drag.free ? (drag.ly - e.clientY) * .008 : 0; // drag up tilts the brain up
      yaw += vYaw; pitch += vPitch; drag.lx = e.clientX; drag.ly = e.clientY;
      orient();
      if (still) draw(1, 0);
      return;
    }
    if (e.pointerType === 'mouse') {
      const h = hit(...local(e));
      root.style.cursor = h ? 'pointer' : '';
      if (h) { touch(); select(h.n); }
    }
  });
  root.addEventListener('pointerup', e => {
    if (drag && !drag.moved) {
      const h = hit(...local(e));
      select(h && h.n);
      if (h && !still) sparks.push({ x: h.x, y: h.y, n: h.n, t0: performance.now() });
    }
    drag = null; releasedAt = performance.now();
  });
  root.addEventListener('pointercancel', () => { drag = null; releasedAt = performance.now(); });
  // leaving the brain (or the skill list) lets go: the highlight clears, the tour resumes after a pause
  const release = () => {
    if (drag) return;
    select(null); root.style.cursor = '';
    touched = false; tourAt = performance.now() + 5000;
  };
  root.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') release(); });
  document.querySelectorAll('.majors, .all-skills').forEach(el => {
    el.addEventListener('mouseleave', release);
    el.addEventListener('focusout', e => { if (!el.contains(e.relatedTarget)) release(); });
  });
  chips.forEach((bs, name) => bs.forEach(b => {
    const go = () => { touch(); select(byName[name]); };
    b.addEventListener('mouseenter', go); b.addEventListener('focus', go); b.addEventListener('click', go);
  }));

  // ---------- run ----------
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = true;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(hero);
  new ResizeObserver(() => { size(); if (still) draw(1, 0); }).observe(root);
  size();
  if (still) { yaw = -.35; orient(); draw(1, 0); return; }

  cap.setAttribute('aria-live', 'off'); // the idle tour would otherwise announce every few seconds
  const TOUR = ['Agents', 'Python', 'Whisper', 'Gemini', 'TensorFlow', 'Claude Code', 'Flask', 'GNNs', 'DeepSeek', 'Docker', 'FLUX', 'LLM evaluation'].map(n => byName[n]);
  const TP = 2200;
  scatter(); t0 = performance.now(); requestAnimationFrame(frame);
  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible && now - t0 > TP) return;
    const e = Math.min(1, (now - t0) / TP);
    if (!drag) {
      if (now - releasedAt < 2200) { vYaw *= .93; vPitch *= .93; } // stays where you left it for ~2s so you can look...
      else {
        // ...then an elastic pulls it home: underdamped, so it overshoots a little and settles.
        // Shortest way home: a brain spun three times doesn't unwind three turns.
        const T = Math.PI * 2, swayYaw = HOME_YAW + .28 * Math.sin((now - t0) / 7000);
        const ty = swayYaw + T * Math.round((yaw - swayYaw) / T), tp = HOME_PITCH + T * Math.round((pitch - HOME_PITCH) / T);
        vYaw = (vYaw + (ty - yaw) * .008) * .91;
        vPitch = (vPitch + (tp - pitch) * .008) * .91;
      }
      yaw += vYaw; pitch += vPitch; orient();
    }
    if (e >= 1 && !touched) {
      if (!tourAt) tourAt = now + 1200;
      else if (now > tourAt) { select(TOUR[tourI++ % TOUR.length]); tourAt = now + 3400; }
    }
    draw(e, now);
  }
})();

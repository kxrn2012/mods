/*
 * KXRN — procedural grayscale placeholder art.
 * Every image slot in data.js uses { scene, seed, overlay }.
 * To use a real screenshot instead, give the slot a `src` (e.g. "assets/cvx/01.jpg").
 */
(function () {
  let uid = 0;
  const W = 1600, H = 900;

  function rng(seed) {
    let a = ((seed + 1) * 2654435761) >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const gray = v => {
    const c = Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
    return `#${c}${c}${c}`;
  };
  const pts = arr => arr.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');

  /* ---------- figures ---------- */
  function shoulder(x, y, s) {
    const d = 'M-300,420 L-285,150 C-262,40 -170,-8 -60,-22 L-52,-70 C-90,-92 -104,-140 -98,-188 C-90,-262 -40,-296 6,-294 C62,-292 102,-246 100,-182 C98,-132 78,-92 52,-72 L58,-22 C170,-8 262,40 285,150 L300,420 Z';
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="${d}" fill="#050505"/><path d="${d}" fill="none" stroke="#8a8a8a" stroke-opacity=".28" stroke-width="3"/></g>`;
  }
  function stand(x, y, s, tilt) {
    return `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${s})" fill="#070707"><ellipse cx="0" cy="-172" rx="15" ry="19"/><path d="M-24,-150 C-30,-150 -36,-140 -38,-120 L-44,-64 L-34,-62 L-26,-104 L-22,-60 L-20,0 L-6,0 L-2,-58 L2,-58 L6,0 L20,0 L22,-60 L26,-104 L34,-62 L44,-64 L38,-120 C36,-140 30,-150 24,-150 Z"/></g>`;
  }

  /* ---------- scenes ---------- */
  function corridor(id, r) {
    const vx = 620 + r() * 360, vy = 400 + r() * 70, dw = 70 + r() * 50, dh = dw * 1.9;
    const L = vx - dw / 2, R = vx + dw / 2, T = vy - dh / 2, B = vy + dh / 2;
    let s = `<rect width="${W}" height="${H}" fill="${gray(12)}"/>`;
    s += `<polygon points="${pts([[0, 0], [W, 0], [R, T], [L, T]])}" fill="${gray(13 + r() * 6)}"/>`;
    s += `<polygon points="${pts([[0, 0], [L, T], [L, B], [0, H]])}" fill="${gray(26 + r() * 12)}"/>`;
    s += `<polygon points="${pts([[W, 0], [R, T], [R, B], [W, H]])}" fill="${gray(20 + r() * 10)}"/>`;
    s += `<polygon points="${pts([[0, H], [L, B], [R, B], [W, H]])}" fill="${gray(34 + r() * 12)}"/>`;
    // floor joints
    for (let i = 1; i < 9; i++) {
      const x0 = L + (R - L) * (i / 9);
      s += `<line x1="${x0.toFixed(1)}" y1="${B.toFixed(1)}" x2="${(i * W / 9).toFixed(1)}" y2="${H}" stroke="#fff" stroke-opacity=".045" stroke-width="2"/>`;
    }
    for (let i = 1; i < 7; i++) {
      const t = Math.pow(i / 7, 2.2);
      const y = B + (H - B) * t, xl = L * (1 - t), xr = R + (W - R) * t;
      s += `<line x1="${xl.toFixed(1)}" y1="${y.toFixed(1)}" x2="${xr.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#000" stroke-opacity=".35" stroke-width="2"/>`;
    }
    // side doors along the walls
    const wallDoor = (side, t1, t2) => {
      const ex = side < 0 ? L : R, ox = side < 0 ? 0 : W;
      const at = t => {
        const x = ox + (ex - ox) * t, top = 0 + (T - 0) * t, bot = H + (B - H) * t;
        return [x, bot - (bot - top) * 0.68, bot];
      };
      const a = at(t1), b = at(t2);
      return `<polygon points="${pts([[a[0], a[1]], [b[0], b[1]], [b[0], b[2]], [a[0], a[2]]])}" fill="${gray(9)}"/>`;
    };
    s += wallDoor(-1, 0.32 + r() * 0.1, 0.5 + r() * 0.08);
    s += wallDoor(1, 0.5 + r() * 0.1, 0.66 + r() * 0.06);
    // ceiling lamps
    for (let i = 0; i < 3; i++) {
      const t = 0.35 + i * 0.2;
      const x = vx + (W / 2 - vx) * (1 - t) * 0.2, y = T * t * 0.95, w = (1 - t) * 160 + 20;
      s += `<rect x="${(x - w / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${(w * 0.08).toFixed(1)}" fill="${gray(150)}" opacity=".55"/>`;
    }
    // end-of-hall light
    s += `<rect x="${L}" y="${T}" width="${dw}" height="${dh}" fill="${gray(205 + r() * 30)}"/>`;
    s += `<ellipse cx="${vx}" cy="${vy}" rx="${dw * 2.6}" ry="${dh * 1.3}" fill="#fff" opacity=".2" filter="url(#${id}b)"/>`;
    s += `<polygon points="${pts([[L, B], [R, B], [vx + dw * 3.6, H], [vx - dw * 3.6, H]])}" fill="#fff" opacity=".05"/>`;
    if (r() > 0.35) s += stand(vx + (r() - 0.5) * dw * 0.4, B, (dh / 420) * (0.9 + r() * 0.2), (r() - 0.5) * 12);
    return s;
  }

  function hall(id, r) {
    let s = `<rect width="${W}" height="${H}" fill="${gray(18)}"/>`;
    s += `<rect width="${W}" height="620" fill="${gray(21 + r() * 6)}"/>`;
    s += `<rect y="520" width="${W}" height="100" fill="${gray(13)}"/>`;
    s += `<polygon points="${pts([[0, 620], [W, 620], [W, H], [0, H]])}" fill="${gray(30 + r() * 10)}"/>`;
    const vx = 600 + r() * 400;
    for (let i = 0; i <= 16; i++) {
      const x = (i / 16) * W;
      s += `<line x1="${(vx + (x - vx) * 0.35).toFixed(1)}" y1="620" x2="${x.toFixed(1)}" y2="${H}" stroke="#000" stroke-opacity=".3" stroke-width="2"/>`;
    }
    const n = 3 + Math.floor(r() * 2), w = 120 + r() * 40, h = 320, gap = (W - n * w) / (n + 1), shift = 180 + r() * 140;
    for (let i = 0; i < n; i++) {
      const x = gap + i * (w + gap), y = 140;
      s += `<ellipse cx="${x + w / 2}" cy="${y + h / 2}" rx="${w * 1.4}" ry="${h * 0.8}" fill="#fff" opacity=".1" filter="url(#${id}b)"/>`;
      s += `<path d="M${x},${y + h} L${x},${y + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w},${y + w / 2} L${x + w},${y + h} Z" fill="${gray(180 + r() * 40)}"/>`;
      s += `<line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" stroke="${gray(30)}" stroke-width="6"/>`;
      s += `<line x1="${x}" y1="${y + h * 0.48}" x2="${x + w}" y2="${y + h * 0.48}" stroke="${gray(30)}" stroke-width="6"/>`;
      s += `<polygon points="${pts([[x, y + h], [x + w, y + h], [x + w + shift, H], [x + shift, H]])}" fill="#fff" opacity=".05"/>`;
      s += `<polygon points="${pts([[x + shift * 0.55, 700], [x + w + shift * 0.55, 700], [x + w + shift, H], [x + shift, H]])}" fill="#fff" opacity=".05"/>`;
      if (i < n - 1) s += `<rect x="${x + w + gap / 2 - 22}" y="0" width="44" height="620" fill="${gray(11)}"/>`;
    }
    if (r() > 0.3) s += stand(300 + r() * 1000, 700 + r() * 60, 0.8 + r() * 0.3, (r() - 0.5) * 10);
    return s;
  }

  function field(id, r) {
    let s = `<defs><linearGradient id="${id}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${gray(40)}"/><stop offset="1" stop-color="${gray(17)}"/></linearGradient></defs>`;
    s += `<rect width="${W}" height="${H}" fill="url(#${id}sky)"/>`;
    const mx = 980 + r() * 420, my = 130 + r() * 110;
    s += `<circle cx="${mx}" cy="${my}" r="150" fill="#fff" opacity=".12" filter="url(#${id}b)"/>`;
    s += `<circle cx="${mx}" cy="${my}" r="${38 + r() * 14}" fill="${gray(222)}"/>`;
    let hill = 'M0,900 L0,580';
    for (let x = 0; x <= W; x += 100) hill += ` L${x},${(520 + r() * 70).toFixed(1)}`;
    s += `<path d="${hill} L${W},900 Z" fill="${gray(13)}"/>`;
    s += `<rect y="540" width="${W}" height="160" fill="#fff" opacity=".07" filter="url(#${id}s)"/>`;
    const cx = 220 + r() * 900;
    s += `<rect x="${cx}" y="560" width="220" height="110" fill="${gray(8)}"/>`;
    s += `<polygon points="${pts([[cx - 20, 562], [cx + 110, 488], [cx + 240, 562]])}" fill="${gray(8)}"/>`;
    s += `<rect x="${cx + 140}" y="592" width="30" height="24" fill="${gray(200)}"/>`;
    s += `<circle cx="${cx + 155}" cy="604" r="50" fill="#fff" opacity=".14" filter="url(#${id}s)"/>`;
    for (let i = 0; i < 16; i++) {
      const x = r() * W, base = 600 + r() * 70, h = 160 + r() * 260, w = h * 0.3;
      let t = '';
      for (let k = 0; k < 3; k++) {
        const top = base - h + k * h * 0.26, bot = base - h * 0.32 + k * h * 0.2, ww = w * (0.55 + k * 0.28);
        t += `<polygon points="${pts([[x, top], [x + ww, bot], [x - ww, bot]])}"/>`;
      }
      s += `<g fill="${gray(6 + r() * 4)}">${t}<rect x="${x - 5}" y="${base - h * 0.2}" width="10" height="${h * 0.2}"/></g>`;
    }
    s += `<path d="M0,${H} L0,690 C400,${660 + r() * 30} 1100,${700 + r() * 30} ${W},670 L${W},${H} Z" fill="${gray(7)}"/>`;
    const px = 700 + r() * 200;
    s += `<polygon points="${pts([[px - 10, 682], [px + 10, 682], [px + 360, H], [px - 300, H]])}" fill="${gray(19)}"/>`;
    if (r() > 0.4) s += stand(px + (r() - 0.5) * 60, 700, 0.42, (r() - 0.5) * 8);
    return s;
  }

  /* ---------- overlays ---------- */
  const overlays = {
    shoulder: (id, r) => shoulder(330 + r() * 200, 760 + r() * 40, 1.18 + r() * 0.12),
    crosshair: (id, r, v) => {
      const cx = 800, cy = 450, c = '#f2f2f2';
      let g = `<g stroke="${c}" stroke-width="3" stroke-linecap="square" fill="none">`;
      const kind = v || ['cross', 'circle', 't', 'dot'][Math.floor(r() * 4)];
      if (kind === 'cross' || kind === 't') {
        const gap = 14, len = 26;
        if (kind === 'cross') g += `<line x1="${cx}" y1="${cy - gap}" x2="${cx}" y2="${cy - gap - len}"/>`;
        g += `<line x1="${cx}" y1="${cy + gap}" x2="${cx}" y2="${cy + gap + len}"/><line x1="${cx - gap}" y1="${cy}" x2="${cx - gap - len}" y2="${cy}"/><line x1="${cx + gap}" y1="${cy}" x2="${cx + gap + len}" y2="${cy}"/>`;
      }
      if (kind === 'circle') g += `<circle cx="${cx}" cy="${cy}" r="30" stroke-width="2"/>`;
      g += `</g><circle cx="${cx}" cy="${cy}" r="3.5" fill="${c}"/>`;
      return stand(cx + (r() - 0.5) * 20, cy + 70, 0.55, (r() - 0.5) * 6) + g;
    },
    prompt: () => {
      let s = `<rect width="${W}" height="96" fill="#000"/><rect y="${H - 96}" width="${W}" height="96" fill="#000"/>`;
      s += `<text x="800" y="768" fill="#d8d8d8" font-family="Archivo, Arial, sans-serif" font-size="24" text-anchor="middle" letter-spacing="1">[ RADIO STATIC ]</text>`;
      s += `<g transform="translate(1452 852)" font-family="Archivo, Arial, sans-serif"><text x="-46" y="8" fill="#e6e6e6" font-size="22" font-weight="600" letter-spacing="4" text-anchor="end">SKIP</text><circle r="20" fill="none" stroke="#e6e6e6" stroke-width="2"/><circle r="28" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="176" stroke-dashoffset="72" transform="rotate(-90)"/><text y="8" fill="#fff" font-size="21" font-weight="700" text-anchor="middle">Y</text></g>`;
      return s;
    },
    hud: (id, r) => {
      const o = 0.35 + r() * 0.5;
      let s = `<g opacity="${o.toFixed(2)}" font-family="Archivo, Arial, sans-serif"><g transform="translate(64 70)"><rect width="240" height="3" fill="#fff" opacity=".25"/><rect width="${120 + r() * 110}" height="3" fill="#fff"/><text y="32" fill="#ddd" font-size="16" letter-spacing="4">FINE</text></g>`;
      s += `<text x="1500" y="836" fill="#eee" font-size="52" font-weight="700" text-anchor="end">${8 + Math.floor(r() * 9)}</text><text x="1536" y="836" fill="#999" font-size="22" text-anchor="end">/ 48</text></g>`;
      return s;
    },
    laser: (id, r) => {
      const tx = 760 + r() * 120, ty = 400 + r() * 60;
      return stand(tx, ty + 150, 0.75, (r() - 0.5) * 10) + `<line x1="1180" y1="900" x2="${tx}" y2="${ty}" stroke="#c23a2b" stroke-opacity=".45" stroke-width="2"/><circle cx="${tx}" cy="${ty}" r="12" fill="#c23a2b" opacity=".35" filter="url(#${id}s)"/><circle cx="${tx}" cy="${ty}" r="4" fill="#ff5a48"/>` + shoulder(1180, 820, 0.95);
    }
  };

  const scenes = { corridor, hall, field };

  // Lighter copies made by tools/build_site.py before each upload: assets/opt/<slug>/<name>-800.webp / -full.webp (original resolution).
  // `size` 'sm' = cards, thumbnails, gallery; 'lg' = hero and the screenshot viewer. If the copy is missing
  // (a picture just added in the admin), the <img> falls back to the original file.
  function optSrc(src, size) {
    const m = size && /^assets\/mods\/([^/]+)\/([^/]+)\.(jpe?g|png|webp|gif)$/i.exec(src);
    return m ? `assets/opt/${m[1]}/${m[2]}-${size === 'lg' ? 'full' : 800}.webp` : src;
  }

  function render(spec, alt, size) {
    spec = spec || {};
    if (spec.src) {
      // `pos` = CSS object-position, e.g. "70% 40%": keeps the subject in frame when narrow screens crop the image.
      // `fit: 'contain'` = show the whole picture on black (UI captures, odd aspect ratios) instead of cropping it.
      const css = (spec.pos ? `object-position:${spec.pos};` : '') + (spec.fit ? `object-fit:${spec.fit};` : '');
      const src = optSrc(spec.src, size);
      const back = src !== spec.src ? ` onerror="this.onerror=null;this.src='${spec.src}'"` : '';
      return `<img src="${src}" alt="${alt || ''}" loading="lazy" decoding="async"${back}${css ? ` style="${css}"` : ''}>`;
    }
    const id = `art${++uid}_`;
    const r = rng(spec.seed || 1);
    let body = (scenes[spec.scene] || corridor)(id, r);
    if (spec.overlay && overlays[spec.overlay]) body += overlays[spec.overlay](id, r, spec.variant);
    const defs = `<defs><filter id="${id}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="48"/></filter><filter id="${id}s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16"/></filter><radialGradient id="${id}v" cx="50%" cy="48%" r="72%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>`;
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${alt || 'Placeholder image'}" xmlns="http://www.w3.org/2000/svg">${defs}${body}<rect width="${W}" height="${H}" fill="url(#${id}v)"/></svg>`;
  }

  window.Art = { render };
})();

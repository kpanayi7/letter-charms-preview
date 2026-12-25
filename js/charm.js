/* Draws a charm as SVG. Charm.svg(design) -> string. No photos, no libraries. */
(function () {
  const S = window.SHOP;
  const find = (list, id) => list.find((r) => r[0] === id) || list[0];
  const n = (v) => Math.round(v * 100) / 100;

  // Every glyph is a line drawing in a box 40 high: [width, path]
  const G = {
    A: [28, 'M0 40L14 0L28 40M6 27H22'], B: [24, 'M0 0V40M0 0H13a9.5 9.5 0 0 1 0 19H0M13 19a10.5 10.5 0 0 1 0 21H0'],
    C: [27, 'M27 8A15 20 0 1 0 27 32'], D: [26, 'M0 0V40H8A18 20 0 0 0 8 0Z'], E: [23, 'M23 0H0V40H23M0 20H18'],
    F: [23, 'M23 0H0V40M0 20H18'], G: [28, 'M27 8A15 20 0 1 0 28 31V21H17'], H: [26, 'M0 0V40M26 0V40M0 20H26'],
    I: [0, 'M0 0V40'], J: [20, 'M20 0V28A10 12 0 0 1 0 28'], K: [26, 'M0 0V40M25 0L0 23M9 15L26 40'],
    L: [22, 'M0 0V40H22'], M: [33, 'M0 40V0L16.5 24L33 0V40'], N: [26, 'M0 40V0L26 40V0'],
    O: [30, 'M15 0A15 20 0 1 0 15 40A15 20 0 1 0 15 0Z'], P: [24, 'M0 40V0H13a11 11 0 0 1 0 22H0'],
    Q: [30, 'M15 0A15 20 0 1 0 15 40A15 20 0 1 0 15 0ZM20 28L30 41'], R: [26, 'M0 40V0H13a11 11 0 0 1 0 22H0M12 22L26 40'],
    S: [25, 'M24 7C21 -2 1 -3 1 10C1 21 25 18 25 30C25 43 3 43 0 32'], T: [28, 'M0 0H28M14 0V40'],
    U: [26, 'M0 0V26A13 14 0 0 0 26 26V0'], V: [28, 'M0 0L14 40L28 0'], W: [40, 'M0 0L9.5 40L20 10L30.5 40L40 0'],
    X: [26, 'M0 0L26 40M26 0L0 40'], Y: [28, 'M0 0L14 20L28 0M14 20V40'], Z: [25, 'M0 0H25L0 40H25'],
    0: [28, 'M14 0A14 20 0 1 0 14 40A14 20 0 1 0 14 0Z'], 1: [9, 'M0 8L9 0V40'],
    2: [25, 'M1 10C1 -3 24 -3 24 10C24 20 8 28 0 40H25'], 3: [25, 'M1 5C8 -3 23 -1 23 10C23 18 15 19 10 19C17 19 25 21 25 30C25 42 5 43 0 34'],
    4: [26, 'M19 40V0L0 28H26'], 5: [25, 'M23 0H4L2 18C10 12 25 15 25 27C25 42 5 43 0 34'],
    6: [24, 'M21 1C7 5 0 16 0 27A12 13 0 1 0 24 27A12 13 0 0 0 1 24'], 7: [25, 'M0 0H25L9 40'],
    8: [25, 'M12.5 0a10 9.5 0 1 0 .01 0ZM12.5 19a12.5 10.5 0 1 0 .01 0Z'], 9: [25, 'M4 39C18 35 25 24 25 13A12 13 0 1 0 1 13A12 13 0 0 0 24 16'],
    '\u2665': [28, 'M14 37C-7 20 -1 2 7 2C11 2 14 6 14 9C14 6 17 2 21 2C29 2 35 20 14 37Z']
  };

  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (h, to, t) => { const a = rgb(h), b = rgb(to); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const dark = (h, t) => mix(h, '#1a1020', t), light = (h, t) => mix(h, '#ffffff', t);

  // A hanging cord: sampled points, d = distance along it
  function strand(x0, y0, deg, len, bend) {
    const r = deg * Math.PI / 180;
    const at = (d) => ({ x: x0 + Math.sin(r) * d + bend * Math.sin(Math.PI * d / len), y: y0 + Math.cos(r) * d });
    const turn = (d) => { const p = at(d - 1), q = at(d + 1); return Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI; };
    let path = ''; for (let i = 0; i <= 24; i++) { const p = at(len * i / 24); path += (i ? 'L' : 'M') + n(p.x) + ' ' + n(p.y); }
    return { at, turn, path, len };
  }

  function cordLayers(path, cord, w = 11) {
    const [, , a, b, weave] = cord;
    const line = (c, sw, more = '') => `<path d="${path}" stroke="${c}" stroke-width="${sw}" stroke-linecap="butt" ${more}/>`;
    let s = line(dark(a, 0.34), w + 1.6) + line(a, w);
    if (weave === 'plain') s += line(dark(a, 0.2), w, 'stroke-dasharray="1.2 4.2"');
    if (weave === 'fleck') s += line(dark(a, 0.18), w, 'stroke-dasharray="1 4"') + line(b, w * 0.42, 'stroke-dasharray="4.5 10"');
    if (weave === 'check') s += line(b, w, 'stroke-dasharray="6 8"') + line(a, w * 0.34, 'stroke-dasharray="6 8" stroke-dashoffset="1"');
    return s + `<path d="${path}" stroke="#fff" stroke-width="${n(w * 0.2)}" opacity=".3" transform="translate(-2.4 0)"/>`;
  }

  function hangingCord(st, cord) {
    const a = st.at(st.len - 20), b = st.at(st.len);
    const tip = `M${n(a.x)} ${n(a.y)}L${n(b.x)} ${n(b.y)}`;
    return `<g>${cordLayers(st.path, cord)}<path d="${tip}" stroke="#7d828a" stroke-linecap="butt" stroke-width="11.5"/><path d="${tip}" stroke="#cfd3d8" stroke-linecap="butt" stroke-width="5" transform="translate(-1.6 0)"/></g>`;
  }

  function bead(p, r, c) {
    return `<circle cx="${n(p.x + 1)}" cy="${n(p.y + 2)}" r="${r}" fill="${dark(c, 0.35)}"/><circle cx="${n(p.x)}" cy="${n(p.y)}" r="${r}" fill="${c}"/><ellipse cx="${n(p.x - r * 0.32)}" cy="${n(p.y - r * 0.36)}" rx="${n(r * 0.36)}" ry="${n(r * 0.24)}" fill="#fff" opacity=".65"/>`;
  }

  function letter(ch, p, deg, s, c, i, which) {
    const [w, d] = G[ch];
    const t = (dx, dy) => `translate(${n(p.x + dx)} ${n(p.y + dy)}) rotate(${n(deg)}) scale(${n(s)}) translate(${-w / 2} -20)`;
    const fill = ch === '\u2665';
    const layer = (dx, dy, col, sw, op = 1) => `<path d="${d}" transform="${t(dx, dy)}" stroke="${col}" stroke-width="${sw}" ${fill && sw > 8 ? `fill="${col}"` : ''} opacity="${op}"/>`;
    return `<g class="bead" data-letter="${which}${i}">` +
      layer(1.4, 3.6, dark(c, 0.45), 12.5) + layer(0.6, 1.4, dark(c, 0.22), 12.5) + layer(0, 0, c, 11.5) +
      layer(-0.9, -1.3, light(c, 0.55), 5, 0.5) + layer(-1.5, -2.2, '#fff', 1.7, 0.75) + '</g>';
  }

  // Room a word takes along its cord at scale 1
  const PAD = 14.5;
  const wordLen = (w) => [...w].reduce((t, ch) => t + G[ch][0] + PAD, 0);

  function wordOn(st, from, word, cols, s, which) {
    let d = from, out = '';
    [...word].forEach((ch, i) => {
      const w = (G[ch][0] + PAD) * s;
      const mid = d + w / 2;
      out += letter(ch, st.at(mid), st.turn(mid), s, find(S.letters, cols[i])[2], i, which);
      d += w;
    });
    return out;
  }

  function svg(design, opt = {}) {
    const D = normal(design), X = (k) => D.x.includes(k);
    const cords = D.cords.map((id) => find(S.cords, id));
    const first = cords[0];
    const clip = find(S.clips, D.clip);
    const metal = clip[2] || find(S.letters, D.la[0] || D.lb[0] || 'cream')[2];
    const words = [D.a, D.b].filter(Boolean);
    const longest = Math.max(1, ...words.map(wordLen));
    const two = words.length > 1;
    const s = Math.min(two ? 1.04 : 1.24, 384 / longest);
    const dv = X('dividers') ? 24 : 0;
    const top = two ? 62 : 26;
    const need = (w) => top + dv + wordLen(w) * s + dv + 92;
    const reach = Math.max(300, ...words.map(need));
    const y0 = 186;
    let back = '', front = '';

    // Extra cords sit behind the letters
    const spots = two ? [[-1, -2, 4], [3, 7, -6], [-6, -7, 6]] : [[-8, -13, 10], [-2, -2, -6], [-10, -20, 12]];
    cords.slice(1).forEach((c, i) => { const [dx, deg, b] = spots[i]; back += hangingCord(strand(220 + dx, y0, deg, reach * [0.98, 0.84, 0.72][i], b), c); });

    const lay = (w, cols, st, which) => {
      front += hangingCord(st, first);
      if (dv) front += bead(st.at(top + 9), 9.5, find(S.letters, cols[0])[2]) + bead(st.at(top + dv + wordLen(w) * s + 12), 9.5, find(S.letters, cols[cols.length - 1])[2]);
      front += wordOn(st, top + dv, w, cols, s, which);
    };
    if (two) {
      lay(D.b, D.lb, strand(208, y0, -15, need(D.b), 12), 'b');
      lay(D.a, D.la, strand(232, y0, 15, need(D.a), -12), 'a');
    } else {
      const tail = strand(214, y0, -6, reach * 0.8, 9);
      back += hangingCord(tail, first);
      if (X('pearls')) back += [0, 1, 2].map((i) => bead(tail.at(reach * 0.5 + i * 21), 10, '#F4EFE6')).join('');
      const w = D.a || D.b;
      if (w) lay(w, D.a ? D.la : D.lb, strand(228, y0, 9, need(w), -10), D.a ? 'a' : 'b');
      else front += hangingCord(strand(228, y0, 9, 330, -10), first);
    }
    if (two && X('pearls')) { const m = strand(220, y0, 0, 190, 0); back += hangingCord(m, first) + [0, 1, 2].map((i) => bead(m.at(92 + i * 21), 10, '#F4EFE6')).join(''); }

    // Clip, loop and wrapped knot
    const ring = 'M220 14a22 22 0 0 1 22 22V84a22 22 0 0 1 -44 0V36a22 22 0 0 1 22 -22Z';
    let head = `<path d="${ring}" stroke="${dark(metal, 0.42)}" stroke-width="11.5" transform="translate(1 1.6)"/><path d="${ring}" stroke="${metal}" stroke-width="9.6"/><path d="${ring}" stroke="#fff" stroke-width="2" opacity=".65" transform="translate(-1.6 -1.6)"/><path d="M236.5 44h11M236.5 74h11" stroke="${dark(metal, 0.5)}" stroke-width="1.6"/>`;
    head += cordLayers('M211 128C205 100 211 92 220 92C229 92 235 100 229 128', first, 10);
    for (let i = 0; i < 9; i++) { const y = 122 + i * 8.6; head += cordLayers(`M${203 + (i % 2)} ${n(y + 2.5)}Q220 ${n(y + 4)} ${237 - (i % 2)} ${n(y - 2.5)}`, first, 9); }

    if (X('phone')) head = `<path d="M240 34C292 4 344 22 332 60C322 92 268 86 243 60" stroke="${dark(first[2], 0.3)}" stroke-width="5.4"/><path d="M240 34C292 4 344 22 332 60C322 92 268 86 243 60" stroke="${first[2]}" stroke-width="3.8"/><rect x="318" y="40" width="26" height="40" rx="6" fill="#F7F7F5" stroke="#9aa0a6" stroke-width="1.4"/>` + head;
    const link = (x, y) => `<path d="M202 88Q${n((202 + x) / 2 - 4)} ${n(y - 26)} ${x} ${y}" stroke="#8d9299" stroke-width="3" stroke-dasharray="5 2.6"/>`;
    const metalTone = D.clip === 'gold' ? '#DDB65A' : '#C3C7CD';
    if (X('star')) {
      const star = 'M0 -30L8.5 -10.5L30 -9L13.5 5L19 26L0 14.5L-19 26L-13.5 5L-30 -9L-8.5 -10.5Z';
      const c = find(S.letters, D.la[1] || D.la[0] || D.lb[0] || 'butter')[2], t = X('disc') ? [116, 172] : [138, 158];
      head += link(t[0] + 8, t[1] - 26) + `<g transform="translate(${t}) rotate(-14)"><path d="${star}" transform="translate(1.5 3.5)" fill="${dark(c, 0.4)}" stroke="${dark(c, 0.4)}" stroke-width="11"/><path d="${star}" fill="${c}" stroke="${c}" stroke-width="10"/><path d="M-20 -7L-7 -9L-1 -24" stroke="#fff" stroke-width="3.4" opacity=".75"/></g>`;
    }
    if (X('disc')) {
      const ch = [...(D.a || D.b || 'A')][0], [w, d] = G[ch];
      head += link(166, 122) + `<circle cx="163.5" cy="147" r="25" fill="${dark(metalTone, 0.45)}"/><circle cx="162" cy="144" r="25" fill="${metalTone}"/><circle cx="162" cy="144" r="20.5" stroke="${dark(metalTone, 0.22)}" stroke-width="1.4"/><path d="${d}" transform="translate(162 144) scale(.52) translate(${-w / 2} -20)" stroke="${dark(metalTone, 0.62)}" stroke-width="5.4"/><path d="M144 134A21 21 0 0 1 158 122" stroke="#fff" stroke-width="3" opacity=".7"/>`;
    }
    if (X('bow')) {
      const c = '#F8EFE2', e = dark(c, 0.24), m = dark(c, 0.09);
      head += `<g stroke="${e}" stroke-width="1.5"><path d="M213 116C196 150 180 178 166 214L184 208L194 222C204 184 216 152 222 122Z" fill="${m}"/><path d="M227 116C244 150 262 172 280 202L262 200L255 215C242 182 228 152 218 122Z" fill="${m}"/><path d="M218 112C190 76 148 78 144 104C142 132 186 138 218 118Z" fill="${c}"/><path d="M222 112C250 76 292 78 296 104C298 132 254 138 222 118Z" fill="${c}"/><path d="M212 113C190 102 172 100 158 106M228 113C250 102 268 100 282 106" fill="none"/><rect x="209" y="101" width="22" height="27" rx="8" fill="${c}"/></g>`;
    }

    const h = n(Math.max(y0 + reach + 26, opt.h || 560));
    const label = opt.label === false ? 'aria-hidden="true"' : `role="img" aria-label="${describe(D)}"`;
    return `<svg class="charm" viewBox="40 0 360 ${h}" preserveAspectRatio="xMidYMin meet" fill="none" stroke-linecap="round" stroke-linejoin="round" ${label}><g class="swing">${back}${front}${head}</g></svg>`;
  }

  // Only known characters, colours and options get through (designs can arrive in a link)
  const clean = (t) => [...String(t || '').toUpperCase()].filter((c) => G[c]).slice(0, 10).join('');
  function normal(d) {
    const a = clean(d.a), b = clean(d.b);
    const ok = (list, id) => list.some((r) => r[0] === id);
    const cols = (w, c) => [...w].map((_, i) => (c && ok(S.letters, c[i]) ? c[i] : 'cream'));
    const cords = [...new Set((d.cords || []).filter((c) => ok(S.cords, c)))].slice(0, S.maxCords);
    return { a, b, la: cols(a, d.la), lb: cols(b, d.lb), cords: cords.length ? cords : ['oat'], clip: ok(S.clips, d.clip) ? d.clip : 'match', x: S.extras.map((e) => e[0]).filter((e) => (d.x || []).includes(e)) };
  }
  const sizeOf = (w) => S.sizes.find((z) => w.length <= z.max) || S.sizes[S.sizes.length - 1];
  function price(design) {
    const D = normal(design), longest = D.a.length >= D.b.length ? D.a : D.b;
    return sizeOf(longest).price + (D.a && D.b ? S.secondName : 0) + (D.cords.length - 1) * S.extraCord + find(S.clips, D.clip)[3] +
      D.x.reduce((t, id) => t + find(S.extras, id)[2], 0);
  }
  const describe = (D) => `Charm ${D.a || D.b ? 'reading ' + [D.a, D.b].filter(Boolean).join(' and ') : 'with no letters yet'}, on ${D.cords.map((c) => find(S.cords, c)[1].toLowerCase()).join(', ')} cord`;
  const toQuery = (d) => { const D = normal(d); return new URLSearchParams({ a: D.a, b: D.b, la: D.la.join('.'), lb: D.lb.join('.'), c: D.cords.join('.'), k: D.clip, x: D.x.join('.') }).toString(); };
  const fromQuery = (q) => { const p = new URLSearchParams(q), l = (k) => (p.get(k) || '').split('.').filter(Boolean); return normal({ a: p.get('a'), b: p.get('b'), la: l('la'), lb: l('lb'), cords: l('c'), clip: p.get('k'), x: l('x') }); };
  const money = (v) => '\u00a3' + (v % 1 ? v.toFixed(2) : v);
  window.Charm = { svg, normal, price, sizeOf, toQuery, fromQuery, money, find, allowed: (c) => !!G[c.toUpperCase()] };
})();

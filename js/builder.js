/* The design page. State lives in D; every change redraws the charm and the link. */
(function () {
  const S = window.SHOP, C = window.Charm, $ = (q) => document.querySelector(q);
  const start = { a: 'MARGOT', la: ['coral', 'butter', 'sky', 'cream', 'leaf', 'coral'], cords: ['cobalt-fleck', 'oat'], clip: 'gold', x: ['dividers'] };
  let D = location.search ? C.fromQuery(location.search) : C.normal(start);
  let palette = D.la.length ? [...D.la] : D.lb.length ? [...D.lb] : ['coral', 'butter', 'sky', 'cream', 'leaf']; // kept while the name is retyped
  let pick = ''; // the bead being coloured, e.g. "a2"; empty = whole charm
  const stage = $('#stage'), A = $('#name-a'), B = $('#name-b');
  const btn = (cls, text, on) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = text; b.addEventListener('click', on); return b; };
  const press = (b, v) => b.setAttribute('aria-pressed', v);
  A.value = D.a; B.value = D.b;

  function rename(which, input) {
    const next = tidy(input, $('#hint')), cols = 'l' + which, old = D[cols];
    D[cols] = [...next].map((_, i) => old[i] || palette[i % palette.length]);
    D[which] = next; pick = ''; update();
  }
  A.addEventListener('input', () => rename('a', A));
  B.addEventListener('input', () => rename('b', B));

  // Colours
  S.letters.forEach(([id, name, hex]) => {
    const b = btn('', '', () => {
      if (pick) { const row = D['l' + pick[0]]; row[+pick.slice(1)] = id; palette = [...row]; }
      else { palette = [id]; ['la', 'lb'].forEach((k) => { D[k] = D[k].map(() => id); }); }
      update();
    });
    b.style.setProperty('--c', hex); b.title = name; b.setAttribute('aria-label', name); b.dataset.id = id; $('#swatches').append(b);
  });
  S.mixes.forEach(([name, cols]) => $('#mixes').append(btn('chip', name, () => { pick = ''; palette = [...cols]; let i = 0; ['la', 'lb'].forEach((k) => { D[k] = D[k].map(() => cols[i++ % cols.length]); }); update(); })));

  // Cords: the first one carries the letters
  S.cords.forEach((c) => {
    const [id, name, a, b, weave] = c;
    const o = btn('', '', () => {
      const has = D.cords.includes(id);
      if (has && D.cords.length === 1) return say('Your charm needs at least one cord. Pick another first, then remove this one.');
      if (!has && D.cords.length === S.maxCords) return say(`That\u2019s the most cords one clip can hold (${S.maxCords}). Take one off first.`);
      D.cords = has ? D.cords.filter((x) => x !== id) : [...D.cords, id]; say(''); update();
    });
    const lines = Array.from({ length: 9 }, (_, i) => {
      const x = 6 + i * 14, l = (col, w, d = '') => `<path d="M${x} -${(i * 5) % 14 + 2}V70" stroke="${col}" stroke-width="${w}" ${d}/>`;
      return l(a, 13) + (weave === 'fleck' ? l(b, 5, 'stroke-dasharray="4.5 10"') : weave === 'check' ? l(b, 13, 'stroke-dasharray="6 8"') + l(a, 4.5, 'stroke-dasharray="6 8" stroke-dashoffset="1"') : '') + l('#000', 13, 'stroke-dasharray="1 4" opacity=".1"');
    }).join('');
    o.innerHTML = `<svg viewBox="0 0 124 56" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="124" height="56" fill="#3a3530"/>${lines}</svg><span></span><small></small>`;
    o.querySelector('span').textContent = name; o.dataset.id = id; $('#cords').append(o);
  });
  const say = (t) => { $('#cord-note').textContent = t; };

  S.clips.forEach(([id, name, , p]) => { const b = btn('chip', name + (p ? ' +' + C.money(p) : ''), () => { D.clip = id; update(); }); b.dataset.id = id; $('#clips').append(b); });
  S.extras.forEach(([id, name, p]) => {
    const l = document.createElement('label'), i = document.createElement('input'), s = document.createElement('span');
    i.type = 'checkbox'; i.value = id; s.textContent = p ? '+' + C.money(p) : 'Free'; l.append(i, name, s);
    i.addEventListener('change', () => { D.x = [...document.querySelectorAll('#extras input:checked')].map((e) => e.value); update(); });
    $('#extras').append(l);
  });

  function select(key) { pick = pick === key ? '' : key; update(false); }
  stage.addEventListener('click', (e) => { const g = e.target.closest('.bead'); if (g) select(g.dataset.letter); });

  function update(swing = true) {
    D = C.normal(D);
    stage.innerHTML = C.svg(D); if (swing) settle(stage);
    if (pick) stage.querySelector(`[data-letter="${pick}"]`)?.classList.add('on');
    // Letter chips: updated in place so keyboard focus is never lost
    const keys = ['a', 'b'].flatMap((w) => [...D[w]].map((ch, i) => [w + i, ch, C.find(S.letters, D['l' + w][i])]));
    const host = $('#beads'), sig = keys.map((k) => k[0] + k[1]).join();
    if (host.dataset.sig !== sig) {
      host.dataset.sig = sig;
      host.replaceChildren(...['a', 'b'].filter((w) => D[w]).map((w) => { const d = document.createElement('div'); d.className = 'chips'; d.append(...keys.filter((k) => k[0][0] === w).map(([k, ch]) => { const b = btn('chip l', ch, () => select(k)); b.dataset.k = k; return b; })); return d; }));
    }
    keys.forEach(([k, ch, col]) => { const b = host.querySelector(`[data-k="${k}"]`); b.style.background = col[2]; b.style.color = parseInt(col[2].slice(1, 3), 16) * 0.3 + parseInt(col[2].slice(3, 5), 16) * 0.59 + parseInt(col[2].slice(5), 16) * 0.11 > 135 ? '#1d1d1f' : '#fff'; press(b, k === pick); b.setAttribute('aria-label', `${ch}, ${col[1]}`); });
    const now = pick ? D['l' + pick[0]][+pick.slice(1)] : [...new Set([...D.la, ...D.lb])];
    document.querySelectorAll('#swatches button').forEach((b) => press(b, pick ? b.dataset.id === now : now.length === 1 && b.dataset.id === now[0]));
    $('#pick-say').textContent = pick ? `Colouring the letter ${D[pick[0]][+pick.slice(1)]}. Tap it again to colour them all.` : 'Tap a letter to colour it on its own, or pick a colour for them all.';
    document.querySelectorAll('#cords button').forEach((b) => { const i = D.cords.indexOf(b.dataset.id); press(b, i > -1); b.querySelector('small').textContent = i === 0 ? 'Holds the letters' : i > 0 ? '+' + C.money(S.extraCord) : ''; });
    document.querySelectorAll('#clips button').forEach((b) => press(b, b.dataset.id === D.clip));
    document.querySelectorAll('#extras input').forEach((i) => { i.checked = D.x.includes(i.value); });
    $('#len-a').textContent = D.a.length + ' of 10'; $('#len-b').textContent = D.b.length + ' of 10';
    const words = [D.a, D.b].filter(Boolean);
    $('#spell').textContent = words.join(' + ') || 'No letters yet';
    $('#size').textContent = words.length ? C.sizeOf(words.reduce((x, y) => (y.length > x.length ? y : x))).label + ' size, spelled exactly like this' : 'Add a name to see the size';
    $('#price').textContent = words.length ? C.money(C.price(D)) : 'From ' + C.money(S.sizes[0].price);
    $('#add').setAttribute('aria-disabled', !words.length);
    history.replaceState(null, '', '?' + C.toQuery(D));
  }
  $('#add').addEventListener('click', () => { if (!D.a && !D.b) { $('#act-note').textContent = $('#hint').textContent = 'Add a name first, then it can go in your bag.'; $('#hint').classList.add('bad'); A.focus(); return; } $('#act-note').textContent = ''; Bag.add(D); });
  $('#share').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(location.href); $('#act-note').textContent = 'Link copied. Anyone who opens it sees this charm.'; }
    catch { $('#act-note').textContent = 'Copy the address from the top of your browser to share this charm.'; }
  });
  update(false);
})();

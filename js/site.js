/* Shared by both pages: shop name and colours, the bag, and the sample panel. */
(function () {
  const S = window.SHOP, C = window.Charm, $ = (q, r = document) => r.querySelector(q);
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem('charms.' + k)) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem('charms.' + k, JSON.stringify(v)); } catch {} } };
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

  // Shop name and theme
  const pageTitle = document.title.split(' | ')[0];
  function dress() {
    const name = store.get('name', '') || S.name;
    document.querySelectorAll('[data-shop]').forEach((e) => { e.textContent = name; });
    document.title = pageTitle + ' | ' + name;
    const t = S.themes.find((x) => x.id === store.get('theme', 'pine')) || S.themes[0];
    ['ink', 'wall', 'pop'].forEach((k) => document.documentElement.style.setProperty('--' + k, t[k]));
    document.querySelectorAll('.demo [data-theme]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.theme === t.id));
  }
  const nameBox = el('input', { className: 'field', id: 'demo-name', maxLength: 28, placeholder: S.name, value: store.get('name', ''), autocomplete: 'off' });
  nameBox.addEventListener('input', () => { store.set('name', nameBox.value.trim()); dress(); });
  const themes = el('div', { className: 'row' }, ...S.themes.map((t) => {
    const dot = el('i'); dot.style.background = `linear-gradient(90deg,${t.ink} 50%,${t.wall} 50%)`;
    const b = el('button', { type: 'button' }, dot, t.label); b.dataset.theme = t.id;
    b.addEventListener('click', () => { store.set('theme', t.id); dress(); });
    return b;
  }));
  document.body.prepend(el('details', { className: 'demo' }, el('summary', { textContent: 'Sample site: try your name and colours' }),
    el('div', { className: 'in' }, el('div', {}, el('label', { htmlFor: 'demo-name', textContent: 'Shop name' }), nameBox), themes)));

  // Bag
  const cross = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M3 3l14 14M17 3L3 17"/></svg>';
  const dlg = el('dialog', { id: 'bag' }); dlg.setAttribute('aria-labelledby', 'bag-title'); document.body.append(dlg);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  const items = () => store.get('bag', []).map((d) => C.normal(d)).filter((d) => d.a || d.b);
  const words = (d) => [d.a, d.b].filter(Boolean).join(' + ');
  function count() { document.querySelectorAll('[data-count]').forEach((e) => { e.textContent = items().length; }); }
  function making(d) {
    const spell = (w, c) => [...w].map((ch, i) => `${ch} ${C.find(S.letters, c[i])[1].toLowerCase()}`).join(', ');
    return [d.a && 'Letters: ' + spell(d.a, d.la), d.b && 'Second name: ' + spell(d.b, d.lb),
      'Cords: ' + d.cords.map((c) => C.find(S.cords, c)[1]).join(', '), 'Clip: ' + C.find(S.clips, d.clip)[1],
      'Extras: ' + (d.x.map((x) => C.find(S.extras, x)[1]).join(', ') || 'none')].filter(Boolean);
  }
  function drawBag(sheet) {
    const list = items(), close = el('button', { className: 'x', type: 'button', innerHTML: cross });
    close.setAttribute('aria-label', 'Close bag'); close.addEventListener('click', () => dlg.close());
    const box = el('div', { className: 'in' }, el('div', { className: 'bar' }, el('h2', { id: 'bag-title', textContent: sheet ? 'Sample order' : 'Your bag' }), close));
    if (!list.length) box.append(el('p', { textContent: 'Your bag is empty. Design a charm and it will hang here.' }), el('a', { className: 'btn', href: 'design.html', textContent: 'Design a charm' }));
    else if (sheet) {
      box.append(el('p', { textContent: 'On the real site this is where customers pay by card, Apple Pay or Google Pay. Nothing has been charged. The shop would then get a making list like this:' }));
      list.forEach((d) => box.append(el('div', { className: 'sheet' }, el('h3', { textContent: words(d) }), el('ul', {}, ...making(d).map((t) => el('li', { textContent: t }))))));
      const back = el('button', { className: 'btn line', type: 'button', textContent: 'Back to bag' }); back.addEventListener('click', () => drawBag()); box.append(back);
    } else {
      const ul = el('ul');
      list.forEach((d, i) => {
        const rm = el('button', { className: 'textbtn', type: 'button', textContent: 'Remove' }); rm.setAttribute('aria-label', 'Remove ' + words(d));
        rm.addEventListener('click', () => { list.splice(i, 1); store.set('bag', list); count(); drawBag(); });
        const edit = el('a', { className: 'textbtn', href: 'design.html?' + C.toQuery(d), textContent: 'Use this design again' });
        ul.append(el('li', { className: 'item' }, el('div', { className: 'pic', innerHTML: C.svg(d, { label: false }) }),
          el('div', {}, el('strong', { textContent: words(d) }), el('p', { textContent: d.cords.map((c) => C.find(S.cords, c)[1]).join(', ') + ' cord' }), edit, rm), el('b', { textContent: C.money(C.price(d)) })));
      });
      const pay = el('button', { className: 'btn', type: 'button', textContent: 'Checkout' }); pay.addEventListener('click', () => drawBag(true));
      box.append(ul, el('p', { className: 'sum' }, el('span', { textContent: 'Total' }), el('span', { textContent: C.money(list.reduce((t, d) => t + C.price(d), 0)) })), pay);
    }
    dlg.replaceChildren(box); if (dlg.open) close.focus();
  }
  document.querySelectorAll('[data-bag]').forEach((b) => b.addEventListener('click', () => { drawBag(); dlg.showModal(); }));
  window.Bag = { add: (d) => { store.set('bag', [...items(), C.normal(d)]); count(); drawBag(); dlg.showModal(); } };
  dress(); count();
  window.addEventListener('storage', () => { dress(); count(); });

  window.settle = (host) => { host.classList.remove('settle'); void host.offsetWidth; host.classList.add('settle'); };
  // Keeps only letters we can make, and says so when something is left out
  window.tidy = (input, hint) => {
    const raw = input.value.toUpperCase().replace(/\u2764/g, '\u2665').replace(/[\uFE0E\uFE0F]/g, ''), ok = [...raw].filter(C.allowed).join('').slice(0, 10), lost = [...new Set([...raw].filter((c) => !C.allowed(c)))];
    if (input.value.toUpperCase() !== ok) input.value = ok;
    hint.classList.toggle('bad', lost.length > 0);
    const beads = lost.filter((c) => c.trim()), says = [];
    if (beads.length) says.push(`Left out ${beads.join(' ')}: we don\u2019t have a bead for that.`);
    if (lost.length > beads.length) says.push('No spaces on a cord. Use the second name for another word.');
    hint.textContent = says.join(' ') || hint.dataset.say;
    return ok;
  };

  // Home page
  const hero = $('#hero-charm');
  if (hero) {
    const box = $('#hero-name'), hint = $('#hero-hint'), base = { cords: ['cobalt-fleck', 'oat'], clip: 'gold', x: ['dividers'] }, pal = ['coral', 'butter', 'sky', 'cream', 'leaf'];
    const design = () => { const a = box.value || 'MARGOT'; return { ...base, a, la: [...a].map((_, i) => pal[i % pal.length]) }; };
    const draw = () => { tidy(box, hint); hero.innerHTML = C.svg(design()); settle(hero); };
    box.addEventListener('input', draw);
    $('#hero-form').addEventListener('submit', (e) => { e.preventDefault(); location.href = 'design.html?' + C.toQuery(design()); });
    draw();
    $('#sets').append(...S.sets.map((d) => {
      const a = el('a', { href: 'design.html?' + C.toQuery(d) }, el('div', { className: 'pic', innerHTML: C.svg(d, { label: false, h: 680 }) }), el('strong', { textContent: d.name }), el('span', { className: 'go', textContent: 'Use these colours' }));
      return el('li', {}, a);
    }));
    $('#prices').append(...S.sizes.map((z) => el('tr', {}, el('th', { scope: 'row' }, el('strong', { textContent: z.label })), el('td', { textContent: z.note }), el('td', { textContent: C.money(z.price) }))),
      ...[['Second name', 'on its own cord', S.secondName], ['Extra cord', 'up to ' + (S.maxCords - 1), S.extraCord]].map(([a, b, p]) => el('tr', {}, el('th', { scope: 'row' }, el('strong', { textContent: a })), el('td', { textContent: b }), el('td', { textContent: '+' + C.money(p) }))));
  }
})();

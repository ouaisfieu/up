(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const racine = document.body.dataset.racine;
  const simple = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, ' ');
  const calme = matchMedia('(prefers-reduced-motion: reduce)');

  // Menu mobile
  const menu = $('.menu'), liens = $('#menu');
  const ouvrir = (o) => { menu.setAttribute('aria-expanded', o); liens.classList.toggle('ouvert', o); };
  menu.addEventListener('click', () => ouvrir(menu.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { ouvrir(false); menu.focus(); } });

  // Accueil : la foule de pancartes se regroupe
  const foule = $('#pancartes');
  if (foule) {
    const pancartes = $$('li', foule);
    const vues = { issue: JSON.parse(foule.dataset.issue), apres: JSON.parse(foule.dataset.apres) };
    const montrer = (vue) => {
      const avant = new Map(pancartes.map((p) => [p, p.getBoundingClientRect()]));
      foule.replaceChildren();
      if (vue === 'foule') {
        const ul = Object.assign(document.createElement('ul'), { className: 'foule' });
        ul.append(...pancartes); foule.append(ul);
      } else {
        const grille = Object.assign(document.createElement('div'), { className: 'groupes' });
        for (const [cle, nom] of Object.entries(vues[vue])) {
          const dedans = pancartes.filter((p) => p.dataset[vue] === cle);
          if (!dedans.length) continue;
          const bloc = document.createElement('section'), titre = document.createElement('h2'), b = document.createElement('b'), ul = Object.assign(document.createElement('ul'), { className: 'foule' });
          b.textContent = dedans.length; titre.append(b, ' ', nom); ul.append(...dedans); bloc.append(titre, ul); grille.append(bloc);
        }
        foule.append(grille);
        $('#annonce').textContent = $$('h2', grille).map((h) => h.textContent).join('. ');
      }
      if (calme.matches) return;
      pancartes.forEach((p, i) => {
        const a = avant.get(p), z = p.getBoundingClientRect();
        p.animate([{ transform: `translate(${a.left - z.left}px,${a.top - z.top}px)` }, { transform: 'none' }], { duration: 520, delay: i * 6, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
      });
    };
    $$('.choix button').forEach((b) => b.addEventListener('click', () => {
      $$('.choix button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      montrer(b.dataset.vue);
    }));
  }

  // Base de cas : filtres reliés à la carte et à l'adresse
  const liste = $('#liste'), form = $('.filtres');
  if (form) form.hidden = false;
  if (liste) {
    const lignes = $$('li', liste), points = new Map($$('.carte a').map((a) => [a.dataset.id, a]));
    const el = form.elements;
    const adresse = new URLSearchParams(location.search);
    for (const k of ['q', 'issue', 'region', 'epoque']) if (adresse.has(k)) el[k].value = adresse.get(k);
    el.dispute.checked = adresse.has('dispute');
    const filtrer = () => {
      const mots = simple(el.q.value).split(/\s+/).filter(Boolean), [de, a] = (el.epoque.value || '0-9999').split('-').map(Number);
      let n = 0;
      for (const l of lignes) {
        const d = l.dataset, ok = mots.every((m) => d.t.includes(m)) && (!el.issue.value || d.issue === el.issue.value) && (!el.region.value || d.region === el.region.value) && +d.debut >= de && +d.debut <= a && (!el.dispute.checked || d.dispute === '1');
        l.hidden = !ok; points.get(d.id)?.classList.toggle('hors', !ok); n += ok;
      }
      $('#compte').textContent = n ? `${n} cas` : 'Aucun cas ne correspond. Enlevez un filtre pour en voir plus.';
      const p = new URLSearchParams([...new FormData(form)].filter(([, v]) => v));
      history.replaceState(null, '', p.size ? `?${p}` : location.pathname);
    };
    form.addEventListener('input', filtrer);
    form.addEventListener('submit', (e) => e.preventDefault());
    form.addEventListener('reset', () => setTimeout(filtrer));
    filtrer();
  }
  // Sur petit écran, la carte s'ouvre sur l'Europe et l'Afrique.
  const carte = $('.carte');
  if (carte) carte.scrollLeft = (carte.scrollWidth - carte.clientWidth) * 0.55;

  // Bibliothèque
  if (form && form.elements.biblio) {
    const total = $$('.biblio li').length;
    form.addEventListener('submit', (e) => e.preventDefault());
    form.addEventListener('input', () => {
      const m = simple(form.elements.biblio.value).split(/\s+/).filter(Boolean);
      let n = 0;
      for (const f of $$('.famille')) {
        let ici = 0;
        for (const l of $$('li', f)) { const ok = m.every((x) => simple(l.textContent).includes(x)); l.hidden = !ok; ici += ok; }
        f.hidden = !ici; f.open = m.length > 0 && ici > 0; n += ici;
      }
      $('#compte').textContent = m.length ? `${n} références sur ${total}` : `${total} références`;
    });
  }

  // Impression
  const imp = $('.imprimer');
  if (imp) { imp.hidden = false; imp.addEventListener('click', () => print()); }

  // Recherche dans tout le site
  const champ = $('#q');
  if (champ) {
    const res = $('#resultats'), etat = $('#etat');
    let index;
    const charger = () => index ??= fetch(`${racine}donnees/index.json`).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((l) => l.map((p) => ({ ...p, st: simple(p.t), sx: simple(p.x) })));
    const extrait = (p, mots) => {
      const i = Math.max(0, Math.min(...mots.map((m) => p.sx.indexOf(m)).filter((x) => x >= 0), p.x.length) - 70);
      const morceau = p.x.slice(i, i + 210), s = document.createElement('p');
      let reste = 0; const plat = simple(morceau);
      if (plat.length === morceau.length) {
        const trous = mots.flatMap((m) => { const t = []; let k = -1; while ((k = plat.indexOf(m, k + 1)) >= 0) t.push([k, k + m.length]); return t; }).sort((a, b) => a[0] - b[0]);
        for (const [a, b] of trous) { if (a < reste) continue; s.append(morceau.slice(reste, a), Object.assign(document.createElement('mark'), { textContent: morceau.slice(a, b) })); reste = b; }
      }
      s.prepend(i ? '…' : ''); s.append(morceau.slice(reste), '…');
      return s;
    };
    const chercher = async () => {
      const mots = simple(champ.value).split(/\s+/).filter((m) => m.length > 1);
      history.replaceState(null, '', champ.value ? `?q=${encodeURIComponent(champ.value)}` : location.pathname);
      if (!mots.length) { res.replaceChildren(); etat.textContent = ''; return; }
      let pages;
      try { pages = await charger(); } catch { index = undefined; etat.textContent = 'La recherche n’a pas pu se charger. Vérifiez votre connexion, puis réessayez.'; return; }
      const notes = pages.map((p) => [p, mots.every((m) => p.sx.includes(m) || p.st.includes(m)) ? mots.reduce((s, m) => s + (p.st.includes(m) ? 20 : 0) + Math.min(8, p.sx.split(m).length - 1), 0) : 0]).filter(([, n]) => n).sort((a, b) => b[1] - a[1]).slice(0, 30);
      etat.textContent = notes.length ? `${notes.length} page${notes.length > 1 ? 's' : ''}` : 'Rien trouvé. Essayez un nom de pays ou un mot plus court.';
      res.replaceChildren(...notes.map(([p]) => { const li = document.createElement('li'); li.append(Object.assign(document.createElement('a'), { href: racine + p.u, textContent: p.t }), extrait(p, mots)); return li; }));
    };
    let attente;
    champ.addEventListener('input', () => { clearTimeout(attente); attente = setTimeout(chercher, 120); });
    champ.form.addEventListener('submit', (e) => { e.preventDefault(); chercher(); });
    champ.value = new URLSearchParams(location.search).get('q') ?? '';
    if (champ.value) chercher(); else champ.focus();
  }
})();

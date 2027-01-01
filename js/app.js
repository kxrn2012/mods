/* KXRN — Mod Release Hub prototype. Hash router + views. No build step, no dependencies. */
(function () {
  'use strict';

  const D = window.KXRN;
  const app = document.getElementById('app');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const ver = s => (/^\d/.test(s) ? 'v' : '') + esc(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const gameOf = id => D.games.find(g => g.id === id);
  const modOf = slug => D.mods.find(m => m.slug === slug);
  // a mod's old address names (`aliases`, kept when the address name is changed in admin.html)
  const modByAlias = slug => D.mods.find(m => (m.aliases || []).includes(slug));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dot = iso => iso.replace(/-/g, '.');
  const human = iso => T('date', iso);
  const pad = n => String(n).padStart(2, '0');
  const byUpdated = (a, b) => b.updated.localeCompare(a.updated);

  let cleanups = [];
  const onCleanup = fn => cleanups.push(fn);

  /* ---------- small components ---------- */
  const status = m => m.status === 'wip'
    ? `<span class="status status--wip">${T('status.wip')}</span>`
    : `<span class="status">${T('status.released')}</span>`;

  const media = (spec, alt, cls = '') => `<div class="media grain ${cls}">${Art.render(spec, alt)}</div>`;

  const shead = (num, title, href, linkText) => `
    <div class="shead">
      <div class="shead__title"><span class="shead__num">${num}</span><h2 class="display">${title}</h2></div>
      ${href ? `<a class="textlink" href="${href}">${linkText} <span class="arr">→</span></a>` : ''}
    </div>`;

  const card = m => {
    const g = gameOf(m.game);
    return `
    <a class="card reveal" href="#mod-${m.slug}">
      <div class="card__media grain">${Art.render(m.art, m.title, 'sm')}${status(m)}</div>
      <div class="card__body">
        <span class="card__game">${esc(g.name)}</span>
        <h3 class="card__title">${esc(m.title)}</h3>
        <p class="card__sum">${esc(m.summary)}</p>
        <div class="card__meta"><span>${ver(m.version)}</span><span>${T('updated', dot(m.updated))}</span></div>
      </div>
    </a>`;
  };

  const row = m => {
    const g = gameOf(m.game);
    return `
    <a class="mrow reveal" href="#mod-${m.slug}">
      <div class="mrow__thumb grain">${Art.render(m.art, m.title, 'sm')}</div>
      <div class="mrow__title"><strong>${esc(m.title)}</strong><span>${esc(m.summary)}</span></div>
      <span class="mrow__game">${esc(g.name)}</span>
      <span class="mrow__ver mono">${ver(m.version)}</span>
      <span class="mrow__date mono">${dot(m.updated)}</span>
      <span class="mrow__status">${status(m)}</span>
    </a>`;
  };

  function allReleases() {
    const out = [];
    // Versions without a date (Nexus lists some that way) stay in the mod's changelog but not in date-sorted lists.
    D.mods.forEach(m => m.changelog.forEach((c, i) => { if (c.date) out.push({ mod: m, ...c, latest: i === 0, dev: /dev/.test(c.version) }); }));
    return out.sort((a, b) => b.date.localeCompare(a.date));
  }

  const relRow = r => `
    <li>
      <a class="rel reveal" href="#mod-${r.mod.slug}--changelog">
        <span class="rel__date mono">${dot(r.date)}</span>
        <span class="rel__thumb grain" aria-hidden="true">${Art.render(r.mod.art, '', 'sm')}</span>
        <span class="rel__mod"><strong>${esc(r.mod.title)}</strong><em>${esc(gameOf(r.mod.game).name)}</em></span>
        <span class="rel__ver mono">${ver(r.version)}${r.dev ? `<i class="tag">${T('devBuild')}</i>` : ''}</span>
        <span class="rel__note">${esc(r.notes.join(' · '))}</span>
        <span class="rel__arrow" aria-hidden="true">→</span>
      </a>
    </li>`;

  /* ---------- views ---------- */
  function viewHome() {
    // Top of Home (js/featured.js, edited with admin.html): the spotlight = one screen sliding between mods,
    // then the featured mods as big screens stacked under it. A mod may be in both.
    const spot = (window.KXRN_SPOTLIGHT || []).map(modOf).filter(Boolean);
    const featured = (window.KXRN_FEATURED || []).map(modOf).filter(Boolean);
    const featHtml = (m, i, n, label, reveal) => `
        <article class="feat${m.art.titled ? ' feat--titled' : ''}">
          <div class="feat__media grain">${Art.render(m.art, m.title, 'lg')}</div>
          <div class="feat__shade"></div>
          <div class="wrap feat__inner${reveal ? ' reveal' : ''}"><div class="feat__copy">
            <p class="eyebrow"><span class="mono">${pad(i + 1)} / ${pad(n)}</span> <span class="eyebrow__sep">/</span> ${label} <span class="eyebrow__sep">/</span> ${esc(gameOf(m.game).name)}</p>
            <h2 class="display feat__title${m.art.titled ? ' sr' : ''}">${esc(m.heroTitle)}</h2>
            <p class="hero__lede">${esc(m.tagline)}</p>
            <div class="hero__meta">${status(m)}<span class="mono">${ver(m.version)}</span><span class="mono">${T('updated', dot(m.updated))}</span></div>
            <div class="btn-row">
              <a class="btn btn--primary" href="#mod-${m.slug}">${T('home.view')} <span class="arr">→</span></a>
              ${m.video ? `<a class="btn btn--ghost" href="#mod-${m.slug}--video">${T('home.video')}${m.video.duration ? ` <span class="mono">${esc(m.video.duration)}</span>` : ''}</a>` : ''}
            </div>
          </div></div>
        </article>`;
    // newest 5, at most 3 per mod (one busy mod must not fill the whole list)
    const perMod = new Map();
    const releases = allReleases().filter(r => { const n = (perMod.get(r.mod) || 0) + 1; perMod.set(r.mod, n); return n <= 3; }).slice(0, 5);
    const mods = D.mods.slice().sort(byUpdated);

    app.innerHTML = `
    <div class="page">
      <h1 class="sr">${T('meta.title')}</h1>
      ${spot.length ? `
      <div class="spot${spot.length > 1 ? ' spot--multi' : ''}" role="region" aria-label="${T('home.spotlightList')}"${spot.length > 1 ? ' aria-roledescription="carousel"' : ''}>
        <div class="spot__track" data-spot-track>${spot.map((m, i) => featHtml(m, i, spot.length, T('home.spotlight'), false)).join('')}</div>
        ${spot.length > 1 ? `
        <div class="spot__nav">
          <button type="button" class="spot__arrow" data-spot-prev aria-label="${T('spot.prev')}">←</button>
          <div class="spot__dots">${spot.map((m, i) => `<button type="button" class="spot__dot" data-spot-dot="${i}" aria-label="${esc(m.title)}"><i></i></button>`).join('')}</div>
          <button type="button" class="spot__arrow" data-spot-next aria-label="${T('spot.next')}">→</button>
        </div>` : ''}
      </div>` : ''}
      ${featured.length ? `
      <div class="feats" role="region" aria-label="${T('home.featuredList')}">
        ${featured.map((m, i) => featHtml(m, i, featured.length, T('home.featured'), spot.length || i)).join('')}
      </div>` : ''}

      <section class="section wrap">
        ${shead('01', T('home.latest'), '#releases', T('home.allReleases'))}
        <ul class="rel-list">${releases.map(relRow).join('')}</ul>
      </section>

      <section class="section wrap">
        ${shead('02', T('home.allMods'), '#mods', T('home.browse'))}
        <div class="grid">${mods.map(card).join('')}</div>
      </section>

      <section class="community wrap">
        <p class="eyebrow">03 &nbsp;/&nbsp; ${T('home.community')}</p>
        <h2 class="display community__title reveal">${T('home.communityTitle')}</h2>
        <div class="ctas">
          <a href="#" data-ext="discord" class="cta cta--primary reveal"><span class="mono">${T('cta.discord.k')}</span><strong>Discord</strong><span>${T('cta.discord')}</span><i class="cta__arr">↗</i></a>
          <a href="#" data-ext="youtube" class="cta reveal"><span class="mono">${T('cta.youtube.k')}</span><strong>YouTube</strong><span>${T('cta.youtube')}</span><i class="cta__arr">↗</i></a>
          <a href="#" data-ext="github" class="cta reveal"><span class="mono">${T('cta.github.k')}</span><strong>GitHub</strong><span>${T('cta.github')}</span><i class="cta__arr">↗</i></a>
          <a href="#" data-ext="nexus" class="cta reveal"><span class="mono">${T('cta.nexus.k')}</span><strong>Nexus Mods</strong><span>${T('cta.nexus')}</span><i class="cta__arr">↗</i></a>
          <a href="#" data-ext="kofi" class="cta reveal"><span class="mono">${T('cta.kofi.k')}</span><strong>Ko-fi</strong><span>${T('cta.kofi')}</span><i class="cta__arr">↗</i></a>
        </div>
      </section>
    </div>`;
    const sp = $('.spot--multi', app);
    if (sp) setupSpot(sp);
  }

  /* Spotlight: one screen that slides between mods — arrows / dots on PC, swipe on phones, and it moves on by
     itself every 7 s (stops while the pointer or keyboard focus is on it, and for reduced motion). */
  function setupSpot(root) {
    const track = $('[data-spot-track]', root), slides = [...track.children], dots = $$('[data-spot-dot]', root);
    const n = slides.length;
    let idx = 0, timer = 0, hold = false;
    $$('img', track).forEach(img => { img.loading = 'eager'; });   // slides off to the side are loaded up front
    function go(i) {
      idx = (i + n) % n;
      track.style.transform = `translateX(${-idx * 100}%)`;
      slides.forEach((s, k) => { const on = k === idx; s.setAttribute('aria-hidden', on ? 'false' : 'true'); s.inert = !on; });
      dots.forEach((d, k) => d.setAttribute('aria-current', k === idx ? 'true' : 'false'));
    }
    function restart() { clearInterval(timer); if (!reduceMotion && !hold) timer = setInterval(() => go(idx + 1), 7000); }
    const step = d => { go(idx + d); restart(); };
    $('[data-spot-prev]', root).addEventListener('click', () => step(-1));
    $('[data-spot-next]', root).addEventListener('click', () => step(1));
    dots.forEach((d, k) => d.addEventListener('click', () => { go(k); restart(); }));
    root.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
    const pause = on => { hold = on; restart(); };
    root.addEventListener('mouseenter', () => pause(true));
    root.addEventListener('mouseleave', () => pause(false));
    root.addEventListener('focusin', () => pause(true));
    root.addEventListener('focusout', e => { if (!root.contains(e.relatedTarget)) pause(false); });
    let sw = null;
    root.addEventListener('touchstart', e => { sw = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }, { passive: true });
    root.addEventListener('touchend', e => {
      if (!sw) return;
      const t = e.changedTouches[0], dx = t.clientX - sw.x, dy = t.clientY - sw.y;
      sw = null;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      step(dx < 0 ? 1 : -1);
    }, { passive: true });
    go(0); restart();
    onCleanup(() => clearInterval(timer));
  }

  /* ----- Mods catalog ----- */
  const modsState = { game: 'all', status: 'all', q: '', sort: 'updated', view: 'grid' };

  // Only the game filter lives in the URL (#mods-re2); status, search, sort and view stay in page state.
  function viewMods(game) {
    modsState.game = gameOf(game) ? game : 'all';

    const counts = {};
    D.mods.forEach(m => { counts[m.game] = (counts[m.game] || 0) + 1; });
    const games = D.games;

    app.innerHTML = `
    <div class="page">
      <section class="page-head wrap">
        <div>
          <p class="eyebrow">${T('mods.eyebrow')}</p>
          <h1 class="display page-head__title">${T('mods.title')}</h1>
        </div>
        <p class="page-head__aside">${T('mods.aside', games.filter(g => counts[g.id]).length)}</p>
      </section>

      <div class="filterbar">
        <div class="wrap filterbar__inner">
          <div class="chips" role="group" aria-label="${T('mods.byGame')}">
            <button type="button" class="chip" data-game="all">${T('mods.all')} <span>${D.mods.length}</span></button>
            ${games.map(g => `<button type="button" class="chip${counts[g.id] ? '' : ' chip--soon'}" data-game="${g.id}" title="${esc(g.name)}">${esc(g.abbr)} <span>${counts[g.id] || 0}</span></button>`).join('')}
          </div>
          <div class="tools">
            <div class="seg" role="group" aria-label="${T('mods.byStatus')}">
              <button type="button" data-status="all">${T('mods.all')}</button>
              <button type="button" data-status="released">${T('mods.released')}</button>
              <button type="button" data-status="wip">${T('mods.wip')}</button>
            </div>
            <label class="search"><span class="sr">${T('mods.searchLabel')}</span>
              <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M11 11l3.5 3.5" stroke="currentColor" stroke-width="1.5"/></svg>
              <input type="search" placeholder="${T('mods.search')}" value="${esc(modsState.q)}" data-q autocomplete="off">
            </label>
            <label class="select"><span class="sr">${T('mods.sort')}</span>
              <select data-sort>
                <option value="updated">${T('mods.sortUpdated')}</option>
                <option value="name">${T('mods.sortName')}</option>
              </select>
            </label>
            <div class="seg seg--icon" role="group" aria-label="${T('mods.view')}">
              <button type="button" data-view="grid" aria-label="${T('mods.grid')}"><svg viewBox="0 0 16 16"><path d="M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z" fill="currentColor"/></svg></button>
              <button type="button" data-view="list" aria-label="${T('mods.list')}"><svg viewBox="0 0 16 16"><path d="M1 2h14v2H1zM1 7h14v2H1zM1 12h14v2H1z" fill="currentColor"/></svg></button>
            </div>
          </div>
        </div>
      </div>

      <section class="wrap catalog">
        <p class="catalog__count mono" data-count></p>
        <div data-results></div>
      </section>
    </div>`;

    $('[data-sort]').value = modsState.sort;
    app.addEventListener('click', onModsClick);
    onCleanup(() => app.removeEventListener('click', onModsClick));
    const q = $('[data-q]');
    q.addEventListener('input', () => { modsState.q = q.value; renderResults(); });
    $('[data-sort]').addEventListener('change', e => { modsState.sort = e.target.value; renderResults(); });
    renderResults(true);
  }

  function onModsClick(e) {
    const b = e.target.closest('[data-game],[data-status],[data-view],[data-reset]');
    if (!b) return;
    if (b.dataset.game) modsState.game = b.dataset.game;
    if (b.dataset.status) modsState.status = b.dataset.status;
    if (b.dataset.view) modsState.view = b.dataset.view;
    if (b.hasAttribute('data-reset')) { Object.assign(modsState, { game: 'all', status: 'all', q: '' }); $('[data-q]').value = ''; }
    renderResults();
  }

  function renderResults(first) {
    const s = modsState;
    $$('[data-game]').forEach(b => b.setAttribute('aria-pressed', b.dataset.game === s.game));
    $$('[data-status]').forEach(b => b.setAttribute('aria-pressed', b.dataset.status === s.status));
    $$('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === s.view));

    // Every word must match somewhere in the mod's English or Korean text (title, summary, features, game names).
    const words = s.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let list = D.mods.filter(m =>
      (s.game === 'all' || m.game === s.game) &&
      (s.status === 'all' || m.status === s.status) &&
      (!words.length || words.every(w => I18N.searchText(m.slug).includes(w)))
    );
    list.sort(s.sort === 'name' ? (a, b) => a.title.localeCompare(b.title) : byUpdated);

    const hash = s.game !== 'all' ? '#mods-' + s.game : '#mods';
    if (location.hash !== hash) { try { history.replaceState(null, '', hash); } catch (_) { /* sandboxed frame */ } }

    const g = s.game !== 'all' ? gameOf(s.game).name : T('mods.allGames');
    $('[data-count]').textContent = T('mods.count', list.length, g);

    const box = $('[data-results]');
    box.innerHTML = list.length
      ? (s.view === 'list'
        ? `<div class="mlist"><div class="mlist__head mono"><span></span>${T('mods.col').map(c => `<span>${c}</span>`).join('')}</div>${list.map(row).join('')}</div>`
        : `<div class="grid">${list.map(card).join('')}</div>`)
      : (s.game !== 'all' && !D.mods.some(m => m.game === s.game)
        ? `<div class="empty"><p class="eyebrow">${esc(gameOf(s.game).name)}</p><p class="display">${T('mods.soon')}</p><p>${esc(T('mods.soonText', gameOf(s.game).name))}</p><a href="#" class="btn btn--ghost" data-ext="discord">${T('mods.follow')}</a></div>`
        : `<div class="empty"><p class="display">${T('mods.none')}</p><p>${T('mods.noneText')}</p><button type="button" class="btn btn--ghost" data-reset>${T('mods.clear')}</button></div>`);
    if (!first) { box.classList.remove('fade'); void box.offsetWidth; box.classList.add('fade'); }
    observeReveals();
  }

  /* ----- Mod details ----- */
  function viewDetail(slug, target) {
    const m = modOf(slug);
    if (!m) {
      const moved = modByAlias(slug);
      if (moved) { location.replace('#mod-' + moved.slug + (target ? '--' + target : '')); return; }
      return viewNotFound();
    }
    const g = gameOf(m.game);
    const wip = m.status === 'wip';
    const i = D.mods.indexOf(m);
    const prev = D.mods[(i - 1 + D.mods.length) % D.mods.length];
    const next = D.mods[(i + 1) % D.mods.length];

    const sections = [
      ['overview', T('sec.overview')],
      m.video && ['video', T('sec.video')],
      m.screenshots.length && ['screens', T('sec.screens')],
      [wip ? 'progress' : 'install', T(wip ? 'sec.progress' : 'sec.install')],
      ['changelog', T(wip ? 'sec.devlog' : 'sec.changelog')],
      ['support', T('sec.support')]
    ].filter(Boolean);
    let n = 0;
    const head = (id, label) => `<div class="dsec__head"><span class="shead__num">${pad(++n)}</span><h2 class="display">${label}</h2></div>`;

    const panel = wip ? `
      <div class="panel">
        <p class="panel__label">${T('panel.status')}</p>
        <p class="panel__ver panel__ver--text display">${T('status.wip')}</p>
        <p class="panel__sub mono">${T('panel.latestDev', esc(m.version), dot(m.updated))}</p>
        ${progressBar(m)}
        <dl class="specs">
          <dt>${T('panel.game')}</dt><dd>${esc(g.name)}</dd>
          <dt>${T('panel.public')}</dt><dd>${T('panel.notYet')}</dd>
        </dl>
        <a href="#" class="btn btn--primary btn--block" data-ext="discord">${T('panel.follow')} <span class="arr">↗</span></a>
        <p class="panel__note">${T('panel.devNote')}</p>
        <button type="button" class="panel__help panel__share" data-share>${T('panel.share')} <span aria-hidden="true">⧉</span></button>
      </div>` : `
      <div class="panel">
        <p class="panel__label">${T('panel.latest')}</p>
        <p class="panel__ver display">${esc(m.version)}</p>
        <p class="panel__sub mono">${T('panel.releasedOn', human(m.updated))}</p>
        <dl class="specs">
          <dt>${T('panel.game')}</dt><dd>${esc(g.name)}</dd>
          ${m.download.file || m.download.asset ? `<dt>${T('panel.file')}</dt><dd class="mono">${esc(m.download.file || m.download.asset)}</dd>` : ''}
          ${m.download.size ? `<dt>${T('panel.size')}</dt><dd>${esc(m.download.size)}</dd>` : ''}
          <dt>${T('panel.requires')}</dt><dd>${m.requirements.map(esc).join('<br>') || '—'}</dd>
        </dl>
        ${dlButton(m, 'btn btn--primary btn--block btn--dl', `<span class="btn__l">${T('panel.download', `<span class="vname">${ver(m.version)}</span>`)}</span><span class="btn__s mono">${esc(m.download.source)}</span>`)}
        ${m.nexus && m.download.file ? `<a href="${esc(m.nexus)}" target="_blank" rel="noopener" class="btn btn--ghost btn--block">${T('panel.nexus')} <span class="arr">↗</span></a>` : ''}
        <a href="#" class="panel__help" data-ext="discord">${T('panel.help')} <span>↗</span></a>
        <button type="button" class="panel__help panel__share" data-share>${T('panel.share')} <span aria-hidden="true">⧉</span></button>
      </div>`;

    app.innerHTML = `
    <div class="page">
      ${m.art.titled ? `
      <section class="dhero dhero--poster">
        <div class="poster">
          <div class="poster__img grain">${Art.render(m.art, m.title, 'lg')}</div>
          <div class="poster__text">
            <nav class="crumbs mono" aria-label="${T('crumbs')}"><a href="#mods">${T('nav.mods')}</a><span>/</span><a href="#mods-${g.id}">${esc(g.name)}</a></nav>
            <h1 class="sr">${esc(m.title)}</h1>
            <p class="dhero__lede">${esc(m.tagline)}</p>
            <div class="hero__meta">${status(m)}<span class="mono">${ver(m.version)}</span><span class="mono">${T('updated', dot(m.updated))}</span></div>
          </div>
        </div>
      </section>` : `
      <section class="dhero">
        <div class="dhero__media grain">${Art.render(m.art, m.title, 'lg')}</div>
        <div class="dhero__shade"></div>
        <div class="wrap dhero__inner">
          <nav class="crumbs mono" aria-label="${T('crumbs')}"><a href="#mods">${T('nav.mods')}</a><span>/</span><a href="#mods-${g.id}">${esc(g.name)}</a></nav>
          <h1 class="display dhero__title">${esc(m.title)}</h1>
          <p class="dhero__lede">${esc(m.tagline)}</p>
          <div class="hero__meta">${status(m)}<span class="mono">${ver(m.version)}</span><span class="mono">${T('updated', dot(m.updated))}</span></div>
        </div>
      </section>`}

      <nav class="subnav" aria-label="${T('sec.aria')}" data-subnav>
        <div class="wrap subnav__inner">
          <div class="subnav__links">${sections.map(([id, label]) => `<button type="button" data-jump="${id}">${label}</button>`).join('')}</div>
          ${wip
            ? `<a href="#" class="btn btn--sm btn--ghost subnav__cta" data-ext="discord">${T('mods.follow')}</a>`
            : dlButton(m, 'btn btn--sm btn--primary subnav__cta', T('panel.download', `<span class="vname">${ver(m.version)}</span>`))}
        </div>
      </nav>

      <div class="wrap detail">
        <aside class="detail__aside">${panel}</aside>
        <div class="detail__main">
          <section class="dsec" id="s-overview">
            ${head('overview', T('sec.overview'))}
            <div class="prose">${m.description.map((p, k) => `<p${k === 0 ? ' class="lead"' : ''}>${esc(p)}</p>`).join('')}</div>
            <div class="features">${m.features.map((f, k) => `<div class="feature reveal"><span class="mono">${pad(k + 1)}</span><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div>`).join('')}</div>
          </section>

          ${m.video ? `
          <section class="dsec" id="s-video">
            ${head('video', T('sec.video'))}
            <div class="video grain" data-video>
              ${m.video.id ? ytThumb(m.video.id, m.video.title) : Art.render(m.screenshots[0] || m.art, m.video.title, 'lg')}
              <button type="button" class="video__play" data-play aria-label="${esc(T('video.play', m.video.title))}"><span class="play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span></button>
              <div class="video__cap"><span>${esc(m.video.title)}</span><span class="mono">${m.video.duration ? esc(m.video.duration) + ' · ' : ''}YouTube</span></div>
            </div>
          </section>` : ''}

          ${m.screenshots.length ? `
          <section class="dsec" id="s-screens">
            ${head('screens', T('sec.screens'))}
            <div class="gallery gallery--${Math.min(m.screenshots.length, 5)}">
              ${m.screenshots.map((s, k) => `<button type="button" class="shot grain" data-shot="${k}" aria-label="${esc(T('shot.open', k + 1, s.caption))}">${Art.render(s, s.caption, 'sm')}<span class="shot__n mono">${pad(k + 1)}</span></button>`).join('')}
            </div>
          </section>` : ''}

          ${wip ? `
          <section class="dsec" id="s-progress">
            ${head('progress', T('sec.progress'))}
            <ul class="progress">${m.progress.map(p => `<li class="pitem pitem--${p.state}"><i class="pdot" aria-hidden="true"></i><span>${esc(p.label)}</span><span class="mono">${T('progress.' + p.state)}</span></li>`).join('')}</ul>
            <p class="note">${T('progress.note')}</p>
          </section>` : `
          <section class="dsec" id="s-install">
            ${head('install', T('sec.install'))}
            ${m.requirements.length ? `<p class="sub-label mono">${T('install.reqs')}</p>
            <ul class="reqs">${m.requirements.map(r => `<li>${esc(r)}</li>`).join('')}</ul>` : ''}
            <ol class="steps">${m.install.map((st, k) => `
              <li class="step reveal">
                <span class="step__n">${pad(k + 1)}</span>
                <div>
                  <h3>${esc(st.title)}</h3>
                  <p>${esc(st.text)}</p>
                  ${st.code ? `<div class="code"><code>${esc(st.code)}</code><button type="button" class="copy" data-copy="${esc(st.code)}">${T('copy')}</button></div>` : ''}
                </div>
              </li>`).join('')}
            </ol>
          </section>`}

          <section class="dsec" id="s-changelog">
            ${head('changelog', T(wip ? 'sec.devlog' : 'sec.changelog'))}
            <div class="log">${m.changelog.map((c, k) => `
              <details${k === 0 ? ' open' : ''}>
                <summary><span class="log__v display">${esc(c.version)}</span><span class="mono log__d">${c.date ? human(c.date) : ''}${k === 0 ? `<i class="tag">${T('latest')}</i>` : ''}</span><i class="log__ico" aria-hidden="true"></i></summary>
                <ul>${c.notes.map(nn => `<li>${esc(nn)}</li>`).join('')}</ul>
              </details>`).join('')}
            </div>
          </section>

          <section class="dsec" id="s-support">
            ${head('support', T('sec.support'))}
            <div class="support">
              <a href="#" class="scard" data-ext="discord">
                <span class="mono">${T('sup.discord.k')}</span>
                <strong>${T('sup.discord')} <span>↗</span></strong>
                <p>${T('sup.discord.p')}</p>
              </a>
              ${m.nexus ? `
              <a href="${esc(m.nexus)}" target="_blank" rel="noopener" class="scard">
                <span class="mono">${T('sup.nexus.k')}</span>
                <strong>${T('sup.nexus')} <span>↗</span></strong>
                <p>${T('sup.nexus.p')}</p>
              </a>` : m.download && m.download.url ? `
              <a href="${esc(m.download.url)}" target="_blank" rel="noopener" class="scard">
                <span class="mono">${T('sup.gh.k')}</span>
                <strong>${T('sup.gh')} <span>↗</span></strong>
                <p>${T('sup.gh.p')}</p>
              </a>` : `
              <a href="#" class="scard" data-ext="youtube">
                <span class="mono">${T('sup.yt.k')}</span>
                <strong>${T('sup.yt')} <span>↗</span></strong>
                <p>${T('sup.yt.p')}</p>
              </a>`}
            </div>
          </section>
        </div>
      </div>

      <nav class="pager wrap" aria-label="${T('pager.aria')}">
        <a href="#mod-${prev.slug}" class="pager__item">
          <div class="pager__thumb grain">${Art.render(prev.art, prev.title, 'sm')}</div>
          <div><span class="mono">${T('pager.prev')}</span><strong>${esc(prev.title)}</strong><em>${esc(gameOf(prev.game).name)}</em></div>
        </a>
        <a href="#mod-${next.slug}" class="pager__item pager__item--next">
          <div><span class="mono">${T('pager.next')}</span><strong>${esc(next.title)}</strong><em>${esc(gameOf(next.game).name)}</em></div>
          <div class="pager__thumb grain">${Art.render(next.art, next.title, 'sm')}</div>
        </a>
      </nav>
    </div>`;

    // interactions
    const onClick = e => {
      const j = e.target.closest('[data-jump]');
      if (j) return jumpTo(j.dataset.jump, true);
      const s = e.target.closest('[data-shot]');
      if (s) return openLightbox(m, +s.dataset.shot);
      const p = e.target.closest('[data-play]');
      if (p) return playVideo(m, p.closest('[data-video]'));
      if (e.target.closest('[data-share]')) return copyShareLink(m);
    };
    app.addEventListener('click', onClick);
    onCleanup(() => app.removeEventListener('click', onClick));
    initScrollSpy(sections.map(s => s[0]));

    if (target) requestAnimationFrame(() => setTimeout(() => jumpTo(target, false), 60));
  }

  // `download.url` (GitHub releases page) opens directly; mods hosted on Nexus link straight to the Files tab;
  // Share link: kxrn.dev/m/<slug>/ (other languages: .../ko/, .../ja/, ...) is a small page made by tools/build_site.py whose
  // <meta> tags give X, Discord and Reddit this mod's own preview card; it then opens #mod-<slug> here.
  function copyShareLink(m) {
    const url = `https://kxrn.dev/m/${m.slug}/${I18N.lang === 'en' ? '' : I18N.lang + '/'}`;
    const done = () => toast(T('share.copied'));
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = url; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (_) { toast(esc(url)); }
      ta.remove();
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(done, fallback);
    else fallback();
  }

  // a `download.file` without a link keeps the prototype notice.
  // GitHub with a saved file name: "<repo>/releases/latest/download/<file>" always serves the newest release's file
  function ghFile(m) {
    const repo = ((m.download.url || '').match(/^https:\/\/github\.com\/[^/]+\/[^/]+/i) || [])[0];
    return repo && m.download.asset ? repo + '/releases/latest/download/' + encodeURIComponent(m.download.asset) : null;
  }
  function dlButton(m, cls, inner) {
    const direct = ghFile(m);
    if (direct) return `<a href="${esc(direct)}" class="${cls}" download>${inner}</a>`;
    if (m.download.url) return `<a href="${esc(m.download.url)}" target="_blank" rel="noopener" class="${cls}">${inner}</a>`;
    if (!m.download.file && m.nexus) return `<a href="${esc(m.nexus)}?tab=files" target="_blank" rel="noopener" class="${cls}">${inner}</a>`;
    return `<button type="button" class="${cls}" data-download="${esc(m.download.file || '')}">${inner}</button>`;
  }

  function progressBar(m) {
    const w = { done: 1, active: 0.5, todo: 0 };
    const pct = m.progress.length ? Math.round(m.progress.reduce((a, p) => a + w[p.state], 0) / m.progress.length * 100) : 0;
    return `<div class="pbar" role="img" aria-label="${T('progress.pct', pct)}"><span class="mono">${pct}%</span><i><b style="width:${pct}%"></b></i></div>`;
  }

  function jumpTo(id, smooth) {
    const el = document.getElementById('s-' + id);
    if (!el) return;
    el.scrollIntoView({ behavior: smooth && !reduceMotion ? 'smooth' : 'auto', block: 'start' });
  }

  function initScrollSpy(ids) {
    const btns = $$('[data-jump]');
    const set = id => btns.forEach(b => { const on = b.dataset.jump === id; b.classList.toggle('is-active', on); if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    set(ids[0]);
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) set(en.target.id.slice(2)); });
    }, { rootMargin: '-35% 0px -60% 0px' });
    ids.forEach(id => { const el = document.getElementById('s-' + id); if (el) io.observe(el); });
    onCleanup(() => io.disconnect());
  }

  // YouTube's own thumbnail: the full-HD one when the video has it (YouTube answers a missing one with a 120 px grey image), else the 480 px one
  function ytThumb(id, title) {
    const base = 'https://i.ytimg.com/vi/' + encodeURIComponent(id) + '/';
    const fallback = `if(!this.dataset.f){this.dataset.f=1;this.src='${base}hqdefault.jpg'}`;
    return `<img src="${base}maxresdefault.jpg" alt="${esc(title)}" decoding="async" onload="if(this.naturalWidth<=120){${fallback}}" onerror="${fallback}">`;
  }

  // With a YouTube id: play in the page (https) or open YouTube in a new tab (file://, where YouTube refuses embeds).
  function playVideo(m, box) {
    const id = m.video.id;
    if (id && location.protocol !== 'file:') {
      box.classList.add('is-playing', 'is-embed');
      box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="${esc(m.video.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
      return;
    }
    if (id) { window.open('https://www.youtube.com/watch?v=' + encodeURIComponent(id), '_blank', 'noopener'); return; }
    box.classList.add('is-playing');
    box.innerHTML = `
      <div class="video__embed">
        <span class="mono">${T('video.slot')}</span>
        <strong>${esc(m.video.title)}</strong>
        <p>${T('video.slotText')}</p>
        <button type="button" class="btn btn--ghost btn--sm" data-ext="youtube">${T('video.open')}</button>
      </div>`;
  }

  /* ----- Releases ----- */
  function viewReleases() {
    const all = allReleases();
    const groups = [];
    all.forEach(r => {
      const key = r.date.slice(0, 7);
      let g = groups.find(x => x.key === key);
      if (!g) groups.push(g = { key, items: [] });
      g.items.push(r);
    });
    app.innerHTML = `
    <div class="page">
      <section class="page-head wrap">
        <div>
          <p class="eyebrow">${T('rel.eyebrow')}</p>
          <h1 class="display page-head__title">${T('rel.title')}</h1>
        </div>
        <p class="page-head__aside">${T('rel.aside')}</p>
      </section>
      <section class="wrap releases">
        ${groups.map(g => {
          return `<div class="rgroup"><h2 class="rgroup__h mono">${T('month', g.key)}</h2><ul class="rel-list">${g.items.map(relRow).join('')}</ul></div>`;
        }).join('')}
      </section>
    </div>`;
  }

  function viewNotFound() {
    app.innerHTML = `
    <div class="page">
      <section class="page-head wrap notfound">
        <div>
          <p class="eyebrow">404</p>
          <h1 class="display page-head__title">${T('nf.title')}</h1>
          <p class="page-head__aside">${T('nf.text')}</p>
          <div class="btn-row"><a class="btn btn--primary" href="#mods">${T('nf.browse')}</a><a class="btn btn--ghost" href="#home">${T('nf.home')}</a></div>
        </div>
      </section>
    </div>`;
  }

  /* ---------- global UI ---------- */
  const toastEl = $('[data-toast]');
  let toastTimer;
  function toast(html) {
    toastEl.innerHTML = html;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 3200);
  }

  const langPick = document.querySelector('[data-lang-select]');
  langPick.addEventListener('change', () => { const y = window.scrollY; I18N.set(langPick.value, true); route(); window.scrollTo(0, y); });

  document.addEventListener('click', e => {
    if (e.target.closest('.skip-link')) { e.preventDefault(); app.focus(); return; }
    const ext = e.target.closest('[data-ext]');
    if (ext) {
      const l = D.site.links[ext.dataset.ext];
      if (l && l.real) { ext.href = l.url; ext.target = '_blank'; ext.rel = 'noopener'; return; }
      e.preventDefault();
      if (l) toast(`<strong>${esc(l.label)}</strong><span class="mono">${T('toast.proto')} → ${esc(l.url)}</span>`);
      return;
    }
    const dl = e.target.closest('[data-download]');
    if (dl) {
      toast(`<strong>${T('toast.dl')}</strong><span class="mono">${esc(T('toast.dlText', dl.dataset.download))}</span>`);
      $$('[data-download]').forEach(b => b.classList.add('is-done'));
      setTimeout(() => $$('[data-download]').forEach(b => b.classList.remove('is-done')), 2400);
      return;
    }
    const cp = e.target.closest('[data-copy]');
    if (cp) {
      const text = cp.dataset.copy;
      const done = () => { cp.textContent = T('copied'); setTimeout(() => { cp.textContent = T('copy'); }, 1500); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, done);
      else {
        const ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (_) { /* noop */ }
        ta.remove(); done();
      }
    }
  });

  // header
  const header = $('[data-header]');
  const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 24 || !document.querySelector('.hero, .dhero'));
  window.addEventListener('scroll', onScroll, { passive: true });

  // mobile menu
  const menuBtn = $('[data-menu]'), mnav = $('[data-mnav]');
  // returnFocus: put keyboard focus back on the Menu button (used when Escape closes the menu)
  function setMenu(open, returnFocus) {
    menuBtn.setAttribute('aria-expanded', open);
    mnav.hidden = !open;
    document.body.classList.toggle('menu-open', open);
    menuBtn.querySelector('span').textContent = T(open ? 'menu.close' : 'menu.open');
    if (!open && returnFocus) menuBtn.focus();
  }
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  mnav.addEventListener('click', e => { if (e.target.closest('a[href^="#"]:not([data-ext])')) setMenu(false); });

  // lightbox
  const lb = $('[data-lightbox]');
  let lbMod = null, lbIdx = 0, lbReturn = null;
  function openLightbox(m, i) {
    lbMod = m; lbReturn = document.activeElement;
    lb.hidden = false;
    document.body.classList.add('lb-open');
    requestAnimationFrame(() => lb.classList.add('is-open'));
    showShot(i);
    $('[data-lb-close]').focus();
  }
  function showShot(i, dir) {
    const list = lbMod.screenshots;
    lbIdx = (i + list.length) % list.length;
    const s = list[lbIdx];
    $('[data-lb-frame]').innerHTML = `<div class="grain lb__img${dir ? ' lb__img--' + dir : ''}">${Art.render(s, s.caption, 'lg')}</div>`;
    $('[data-lb-cap]').textContent = s.caption;
    $('[data-lb-count]').textContent = `${pad(lbIdx + 1)} / ${pad(list.length)} — ${lbMod.title}`;
  }
  function closeLightbox() {
    lb.classList.remove('is-open');
    document.body.classList.remove('lb-open');
    setTimeout(() => { lb.hidden = true; }, 200);
    if (lbReturn) lbReturn.focus();
  }
  $('[data-lb-close]').addEventListener('click', closeLightbox);
  $('[data-lb-prev]').addEventListener('click', () => showShot(lbIdx - 1, 'prev'));
  $('[data-lb-next]').addEventListener('click', () => showShot(lbIdx + 1, 'next'));
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb__stage')) closeLightbox(); });
  // Phones: swipe left / right on the picture to change screenshots (the arrow buttons are hidden there).
  let swipe = null;
  lb.addEventListener('touchstart', e => {
    swipe = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
  }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (!swipe || lb.hidden) return;
    const t = e.changedTouches[0], dx = t.clientX - swipe.x, dy = t.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    showShot(lbIdx + (dx < 0 ? 1 : -1), dx < 0 ? 'next' : 'prev');
  }, { passive: true });
  document.addEventListener('keydown', e => {
    if (!lb.hidden) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showShot(lbIdx - 1, 'prev');
      if (e.key === 'ArrowRight') showShot(lbIdx + 1, 'next');
      if (e.key === 'Tab') {
        const f = $$('button', lb); const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    } else if (e.key === 'Escape' && !mnav.hidden) setMenu(false, true);
  });

  // reveal on scroll
  let revealIO;
  function observeReveals() {
    if (reduceMotion || !('IntersectionObserver' in window)) { $$('.reveal').forEach(el => el.classList.add('is-in')); return; }
    if (!revealIO) revealIO = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); revealIO.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.reveal:not(.is-in)').forEach((el, k) => { el.style.transitionDelay = `${(k % 3) * 70}ms`; revealIO.observe(el); });
  }

  /* ---------- router ---------- */
  let lastPath = null;
  // Routes use plain hash names: #home, #mods, #mods-<game>, #mod-<slug>, #mod-<slug>--<section>, #releases
  function route() {
    const raw = decodeURIComponent(location.hash.slice(1)) || 'home';
    const [path, target] = raw.split('--');
    cleanups.forEach(fn => fn()); cleanups = [];
    if (revealIO) { revealIO.disconnect(); revealIO = null; }
    setMenu(false);
    if (!lb.hidden) closeLightbox();

    let section = '', m = null;
    if (path === 'home') viewHome();
    else if (path === 'mods' || path.startsWith('mods-')) { section = 'mods'; viewMods(path.slice(5)); }
    else if (path.startsWith('mod-')) { section = 'mods'; m = modOf(path.slice(4)); viewDetail(path.slice(4), target); }
    else if (path === 'releases') { section = 'releases'; viewReleases(); }
    else viewNotFound();

    // current location: underline for the eye, aria-current for screen readers ('page' on the section page itself, 'true' below it)
    const here = path === 'home' ? 'home' : section;
    const mark = (a, on) => { if (on) a.setAttribute('aria-current', path === here ? 'page' : 'true'); else a.removeAttribute('aria-current'); };
    $$('[data-nav]').forEach(a => { const on = a.dataset.nav === section; a.classList.toggle('is-active', on); mark(a, on); });
    $$('nav a[href^="#"]', mnav).forEach(a => mark(a, a.getAttribute('href') === '#' + here));
    document.title = m ? `${m.title} — KXRN` : section ? `${T('doc.' + section)} — KXRN` : T('meta.title');

    if (path !== lastPath && !target) window.scrollTo(0, 0);
    if (path !== lastPath) app.focus({ preventScroll: true });
    lastPath = path;
    onScroll();
    observeReveals();
  }

  window.addEventListener('hashchange', route);
  route();
})();

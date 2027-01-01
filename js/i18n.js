/*
 * KXRN — language switch (EN / KO / JA / ZH / ES).
 * - UI strings live in STR below; `T(key, ...args)` returns the string for the current language.
 *   A string can be a function for values that need arguments (counts, dates).
 * - Mod content is English in mods.js; Korean overrides live in mods.ko.js (window.KXRN_KO). Both are written by admin.html.
 *   `I18N.set(lang)` swaps KXRN.mods for the localized copy, so the views keep reading KXRN.mods.
 * - Japanese, Simplified Chinese and Latin American Spanish live in js/lang/*.js (window.KXRN_TR), keyed by the English text.
 * - Static text in index.html uses data-i18n (text), data-i18n-aria (aria-label) and data-i18n-html (innerHTML).
 * - The choice is remembered in localStorage when the browser allows it; otherwise the browser language decides.
 */
(function () {
  'use strict';

  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MON_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const ymd = iso => iso.split('-').map(Number);

  const STR = {
    en: {
      'meta.title': 'KXRN — Mod Releases',
      'meta.desc': 'Mods and projects by KXRN. Releases, downloads, install guides and changelogs.',
      'skip': 'Skip to content',
      'nav.home': 'Home', 'nav.mods': 'Mods', 'nav.releases': 'Releases',
      'nav.primary': 'Primary', 'nav.mobile': 'Mobile', 'brand.aria': 'KXRN home',
      'menu.open': 'Menu', 'menu.close': 'Close',
      'lang.aria': 'Language',
      'footer.about': 'Mods and projects for the Resident Evil series and beyond. Downloads are hosted on GitHub Releases; support lives on Discord.',
      'footer.site': 'Site', 'footer.elsewhere': 'Elsewhere',
      'footer.copy': '© 2026 KXRN · Mod Releases',
      'footer.legal': 'Resident Evil and related names are trademarks of CAPCOM CO., LTD. All game-related trademarks and copyrights belong to their respective owners.',
      'lb.aria': 'Screenshot viewer', 'lb.close': 'Close ✕', 'lb.closeAria': 'Close',
      'lb.prev': 'Previous screenshot', 'lb.next': 'Next screenshot',

      'status.wip': 'In development', 'status.released': 'Released',
      'updated': d => `Updated ${d}`,
      'date': iso => { const [y, m, d] = ymd(iso); return `${d} ${MON[m - 1]} ${y}`; },
      'month': iso => { const [y, m] = ymd(iso + '-01'); return `${MON_LONG[m - 1]} ${y}`; },
      'devBuild': 'Dev build',

      'home.featured': 'Featured project', 'home.featuredList': 'Featured projects',
      'home.spotlight': 'Spotlight', 'home.spotlightList': 'Spotlight projects',
      'spot.prev': 'Previous project', 'spot.next': 'Next project',
      'home.view': 'View project', 'home.video': 'Watch video',
      'home.latest': 'Latest releases', 'home.allReleases': 'All releases',
      'home.allMods': 'All mods', 'home.browse': 'Browse &amp; filter',
      'home.community': 'Community',
      'home.communityTitle': 'Questions, bug reports and dev notes <span class="muted">live on Discord.</span>',
      'cta.discord.k': 'Join', 'cta.discord': 'Q&amp;A, bug reports and early dev builds',
      'cta.youtube.k': 'Watch', 'cta.youtube': 'Mod showcases and gameplay',
      'cta.github.k': 'Download', 'cta.github': 'Releases and version history',
      'cta.nexus.k': 'Archive', 'cta.nexus': 'Mod pages, files and endorsements',
      'cta.kofi.k': 'Support', 'cta.kofi': 'Buy me a coffee to back new mods',

      'mods.eyebrow': 'Catalog', 'mods.title': 'Mods',
      'mods.aside': n => `Every project in one place — released mods and work in progress, across ${n} games.`,
      'mods.byGame': 'Filter by game', 'mods.byStatus': 'Filter by status',
      'mods.all': 'All', 'mods.released': 'Released', 'mods.wip': 'WIP',
      'mods.searchLabel': 'Search mods', 'mods.search': 'Search',
      'mods.sort': 'Sort', 'mods.sortUpdated': 'Recently updated', 'mods.sortName': 'Name A–Z',
      'mods.view': 'View', 'mods.grid': 'Grid view', 'mods.list': 'List view',
      'mods.count': (n, g) => `${String(n).padStart(2, '0')} ${n === 1 ? 'project' : 'projects'} — ${g}`,
      'mods.allGames': 'all games',
      'mods.col': ['Mod', 'Game', 'Version', 'Updated', 'Status'],
      'mods.soon': 'Coming soon.',
      'mods.soonText': g => `No mods for ${g} yet — new releases will appear here.`,
      'mods.follow': 'Follow on Discord ↗',
      'mods.none': 'Nothing here yet.', 'mods.noneText': 'No mods match the current filters.', 'mods.clear': 'Clear filters',

      'sec.overview': 'Overview', 'sec.video': 'Video', 'sec.screens': 'Screenshots', 'sec.progress': 'Progress',
      'sec.install': 'Installation', 'sec.devlog': 'Dev log', 'sec.changelog': 'Changelog', 'sec.support': 'Support',
      'sec.aria': 'Sections', 'crumbs': 'Breadcrumb',
      'panel.status': 'Status', 'panel.latestDev': (v, d) => `Latest dev build ${v} · ${d}`,
      'panel.game': 'Game', 'panel.public': 'Public build', 'panel.notYet': 'Not yet released',
      'panel.follow': 'Follow on Discord', 'panel.devNote': 'Dev builds and progress updates are shared with testers on Discord.',
      'panel.latest': 'Latest version', 'panel.releasedOn': d => `Released ${d}`,
      'panel.file': 'File', 'panel.size': 'Size', 'panel.requires': 'Requires',
      'panel.download': v => `Download ${v}`, 'panel.nexus': 'View on Nexus Mods', 'panel.help': 'Need help? Ask on Discord', 'panel.share': 'Copy share link', 'share.copied': 'Link copied. It shows this mod\'s preview on X, Discord and Reddit.',
      'progress.done': 'Done', 'progress.active': 'In progress', 'progress.todo': 'Planned',
      'progress.pct': p => `${p}% complete`,
      'progress.note': 'Installation instructions will be published with the first public release.',
      'install.reqs': 'Requirements', 'copy': 'Copy', 'copied': 'Copied', 'latest': 'Latest',
      'shot.open': (n, c) => `Open screenshot ${n}: ${c}`,
      'video.play': t => `Play video: ${t}`, 'video.slot': 'YouTube embed slot',
      'video.slotText': 'The video for this build is not linked yet.',
      'sup.gh.k': 'Files · Releases', 'sup.gh': 'GitHub releases', 'sup.gh.p': 'Download the files and earlier versions from the mod’s GitHub releases page.',
      'video.open': 'Open on YouTube ↗',
      'sup.discord.k': 'Q&amp;A · Bug reports', 'sup.discord': 'Ask on Discord',
      'sup.discord.p': 'The fastest way to get help. Please include your game version, mod version and REFramework log when reporting a bug.',
      'sup.nexus.k': 'Files · Posts · Endorse', 'sup.nexus': 'Nexus Mods page',
      'sup.nexus.p': 'Download files, read the posts and bug reports, and endorse the mod on its Nexus Mods page.',
      'sup.yt.k': 'Dev videos', 'sup.yt': 'Watch progress on YouTube', 'sup.yt.p': 'Development clips and walkthroughs of each dev build.',
      'pager.aria': 'More projects', 'pager.prev': '← Previous', 'pager.next': 'Next →',

      'rel.eyebrow': 'Version history', 'rel.title': 'Releases',
      'rel.aside': 'Every public release and dev build, newest first. Downloads are served from GitHub Releases.',
      'nf.title': 'Not found', 'nf.text': 'This page does not exist or has moved.', 'nf.browse': 'Browse mods →', 'nf.home': 'Home',
      'toast.proto': 'Prototype link', 'toast.dl': 'Download', 'toast.dlText': f => `Prototype → ${f} (GitHub Releases)`,
      'doc.mods': 'Mods', 'doc.releases': 'Releases'
    },

    ko: {
      'meta.title': 'KXRN — 모드 릴리스',
      'meta.desc': 'KXRN이 만든 모드와 프로젝트. 릴리스, 다운로드, 설치 방법, 변경 내역.',
      'skip': '본문으로 건너뛰기',
      'nav.home': '홈', 'nav.mods': '모드', 'nav.releases': '릴리스',
      'nav.primary': '주 메뉴', 'nav.mobile': '모바일 메뉴', 'brand.aria': 'KXRN 홈',
      'menu.open': '메뉴', 'menu.close': '닫기',
      'lang.aria': '언어',
      'footer.about': '바이오하자드 시리즈를 중심으로 만든 모드와 프로젝트입니다. 다운로드는 GitHub Releases에서, 문의와 지원은 Discord에서 받습니다.',
      'footer.site': '사이트', 'footer.elsewhere': '외부 링크',
      'footer.copy': '© 2026 KXRN · Mod Releases',
      'footer.legal': '바이오하자드 및 관련 명칭은 CAPCOM CO., LTD.의 상표입니다. 게임 관련 상표와 저작권은 각 권리자에게 있습니다.',
      'lb.aria': '스크린샷 보기', 'lb.close': '닫기 ✕', 'lb.closeAria': '닫기',
      'lb.prev': '이전 스크린샷', 'lb.next': '다음 스크린샷',

      'status.wip': '개발 중', 'status.released': '출시',
      'updated': d => `업데이트 ${d}`,
      'date': iso => { const [y, m, d] = ymd(iso); return `${y}년 ${m}월 ${d}일`; },
      'month': iso => { const [y, m] = ymd(iso + '-01'); return `${y}년 ${m}월`; },
      'devBuild': '개발 빌드',

      'home.featured': '대표 프로젝트', 'home.featuredList': '대표 프로젝트 목록',
      'home.spotlight': '주목할 프로젝트', 'home.spotlightList': '주목할 프로젝트 목록',
      'spot.prev': '이전 프로젝트', 'spot.next': '다음 프로젝트',
      'home.view': '자세히 보기', 'home.video': '영상 보기',
      'home.latest': '최신 릴리스', 'home.allReleases': '전체 릴리스',
      'home.allMods': '전체 모드', 'home.browse': '찾아보기·필터',
      'home.community': '커뮤니티',
      'home.communityTitle': '질문, 버그 제보, 개발 소식은 <span class="muted">Discord에서.</span>',
      'cta.discord.k': '참여', 'cta.discord': '질문, 버그 제보, 개발 빌드 미리 받기',
      'cta.youtube.k': '시청', 'cta.youtube': '모드 소개와 플레이 영상',
      'cta.github.k': '다운로드', 'cta.github': '릴리스와 버전 기록',
      'cta.nexus.k': '아카이브', 'cta.nexus': '모드 페이지, 파일, 추천(Endorse)',
      'cta.kofi.k': '후원', 'cta.kofi': '커피 한 잔으로 새 모드 제작 응원하기',

      'mods.eyebrow': '카탈로그', 'mods.title': '모드',
      'mods.aside': n => `출시한 모드와 개발 중인 프로젝트를 한곳에 모았습니다. 게임 ${n}종.`,
      'mods.byGame': '게임별 보기', 'mods.byStatus': '상태별 보기',
      'mods.all': '전체', 'mods.released': '출시', 'mods.wip': '개발 중',
      'mods.searchLabel': '모드 검색', 'mods.search': '검색',
      'mods.sort': '정렬', 'mods.sortUpdated': '최근 업데이트순', 'mods.sortName': '이름순',
      'mods.view': '보기 방식', 'mods.grid': '카드로 보기', 'mods.list': '목록으로 보기',
      'mods.count': (n, g) => `${String(n).padStart(2, '0')}개 프로젝트 — ${g}`,
      'mods.allGames': '전체 게임',
      'mods.col': ['모드', '게임', '버전', '업데이트', '상태'],
      'mods.soon': '준비 중.',
      'mods.soonText': g => `${g} 모드는 아직 없습니다. 새 모드를 출시하면 여기에 올라옵니다.`,
      'mods.follow': 'Discord에서 소식 받기 ↗',
      'mods.none': '결과 없음.', 'mods.noneText': '지금 고른 조건에 맞는 모드가 없습니다.', 'mods.clear': '필터 초기화',

      'sec.overview': '개요', 'sec.video': '영상', 'sec.screens': '스크린샷', 'sec.progress': '진행 상황',
      'sec.install': '설치', 'sec.devlog': '개발 기록', 'sec.changelog': '변경 내역', 'sec.support': '지원',
      'sec.aria': '섹션', 'crumbs': '현재 위치',
      'panel.status': '상태', 'panel.latestDev': (v, d) => `최신 개발 빌드 ${v} · ${d}`,
      'panel.game': '게임', 'panel.public': '공개 빌드', 'panel.notYet': '아직 공개 전',
      'panel.follow': 'Discord에서 소식 받기', 'panel.devNote': '개발 빌드와 진행 소식은 Discord에서 테스터에게 공유합니다.',
      'panel.latest': '최신 버전', 'panel.releasedOn': d => `${d} 출시`,
      'panel.file': '파일', 'panel.size': '크기', 'panel.requires': '필요 항목',
      'panel.download': v => `${v} 다운로드`, 'panel.nexus': 'Nexus Mods에서 보기', 'panel.help': '도움이 필요하면 Discord에 문의', 'panel.share': '공유 링크 복사', 'share.copied': '링크를 복사했어요. X, Discord, Reddit에 붙이면 이 모드의 미리보기 카드가 나와요.',
      'progress.done': '완료', 'progress.active': '진행 중', 'progress.todo': '예정',
      'progress.pct': p => `${p}% 완료`,
      'progress.note': '설치 방법은 첫 공개 릴리스와 함께 안내합니다.',
      'install.reqs': '필요 항목', 'copy': '복사', 'copied': '복사됨', 'latest': '최신',
      'shot.open': (n, c) => `스크린샷 ${n} 열기: ${c}`,
      'video.play': t => `영상 재생: ${t}`, 'video.slot': 'YouTube 영상 자리',
      'video.slotText': '이 빌드의 영상은 아직 연결되지 않았습니다.',
      'sup.gh.k': '파일 · 릴리스', 'sup.gh': 'GitHub 릴리스 페이지', 'sup.gh.p': '모드의 GitHub 릴리스 페이지에서 파일과 이전 버전을 내려받을 수 있습니다.',
      'video.open': 'YouTube에서 열기 ↗',
      'sup.discord.k': '질문 · 버그 제보', 'sup.discord': 'Discord에 문의',
      'sup.discord.p': '가장 빠르게 도움을 받는 방법입니다. 버그를 제보할 때는 게임 버전, 모드 버전, REFramework 로그를 함께 보내 주세요.',
      'sup.nexus.k': '파일 · 게시글 · 추천', 'sup.nexus': 'Nexus Mods 페이지',
      'sup.nexus.p': 'Nexus Mods 페이지에서 파일을 내려받고, 게시글과 버그 제보를 확인하고, 모드를 추천(Endorse)할 수 있습니다.',
      'sup.yt.k': '개발 영상', 'sup.yt': 'YouTube에서 진행 상황 보기', 'sup.yt.p': '개발 빌드마다 개발 영상과 둘러보기 영상을 올립니다.',
      'pager.aria': '다른 프로젝트', 'pager.prev': '← 이전', 'pager.next': '다음 →',

      'rel.eyebrow': '버전 기록', 'rel.title': '릴리스',
      'rel.aside': '모든 공개 릴리스와 개발 빌드를 최신순으로 보여 줍니다. 다운로드는 GitHub Releases에서 제공합니다.',
      'nf.title': '페이지 없음', 'nf.text': '없는 페이지이거나 주소가 바뀌었습니다.', 'nf.browse': '모드 보기 →', 'nf.home': '홈',
      'toast.proto': '임시 링크', 'toast.dl': '다운로드', 'toast.dlText': f => `임시 → ${f} (GitHub Releases)`,
      'doc.mods': '모드', 'doc.releases': '릴리스'
    }
  };

  // Languages from js/lang/*.js.
  const TR = window.KXRN_TR || {};
  Object.keys(TR).forEach(l => { STR[l] = TR[l].ui; });
  const HTML_LANG = { zh: 'zh-Hans', es: 'es-419' };

  // First visit: browser language. Traditional Chinese readers get English, as the Chinese text is Simplified.
  function guess() {
    const n = (navigator.language || '').toLowerCase();
    if (/^zh-(tw|hk|mo|hant)/.test(n)) return 'en';
    const l = n.split('-')[0];
    return STR[l] ? l : 'en';
  }

  const KEY = 'kxrn-lang';
  let lang = 'en';
  try { lang = localStorage.getItem(KEY) || ''; } catch (_) { lang = ''; }
  if (!STR[lang]) lang = guess();

  // Mods hidden in the admin (hidden: true) stay in js/mods.js but never reach the site views.
  const base = window.KXRN.mods.filter(m => !m.hidden);
  const baseGames = window.KXRN.games;

  // Korean overrides: arrays follow mods.js order; changelog notes are keyed by version; missing = English.
  function localize(m) {
    if (TR[lang]) return translate(m, TR[lang].text);
    const o = lang === 'ko' && window.KXRN_KO && window.KXRN_KO[m.slug];
    if (!o) return m;
    const pick = (arr, i, key) => (arr && arr[i] && arr[i][key]) || null;
    return Object.assign({}, m, {
      heroTitle: o.heroTitle || m.heroTitle,
      tagline: o.tagline || m.tagline,
      summary: o.summary || m.summary,
      description: o.description || m.description,
      requirements: o.requirements || m.requirements,
      features: m.features.map((f, i) => ({ title: pick(o.features, i, 'title') || f.title, text: pick(o.features, i, 'text') || f.text })),
      install: m.install.map((s, i) => Object.assign({}, s, { title: pick(o.install, i, 'title') || s.title, text: pick(o.install, i, 'text') || s.text })),
      progress: m.progress && m.progress.map((p, i) => Object.assign({}, p, { label: (o.progress && o.progress[i]) || p.label })),
      video: m.video && Object.assign({}, m.video, o.video || {}),
      screenshots: m.screenshots.map((s, i) => Object.assign({}, s, { caption: (o.captions && o.captions[i]) || s.caption })),
      changelog: m.changelog.map(c => Object.assign({}, c, { notes: (o.changelog && o.changelog[c.version]) || c.notes }))
    });
  }

  // Other languages: each English text is looked up in the language file; missing = English.
  function translate(m, dict) {
    const t = s => (s && dict[s]) || s;
    return Object.assign({}, m, {
      heroTitle: t(m.heroTitle), tagline: t(m.tagline), summary: t(m.summary),
      description: m.description.map(t), requirements: m.requirements.map(t),
      features: m.features.map(f => ({ title: t(f.title), text: t(f.text) })),
      install: m.install.map(s => Object.assign({}, s, { title: t(s.title), text: t(s.text) })),
      progress: m.progress && m.progress.map(p => Object.assign({}, p, { label: t(p.label) })),
      video: m.video && Object.assign({}, m.video, { title: t(m.video.title) }),
      screenshots: m.screenshots.map(s => Object.assign({}, s, { caption: t(s.caption) })),
      changelog: m.changelog.map(c => Object.assign({}, c, { notes: c.notes.map(t) }))
    });
  }

  function T(key, ...args) {
    const v = key in STR[lang] ? STR[lang][key] : STR.en[key];
    return typeof v === 'function' ? v(...args) : v;
  }

  // Static text in index.html.
  function applyStatic() {
    document.documentElement.lang = HTML_LANG[lang] || lang;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = T(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = T(el.dataset.i18nHtml); });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', T(el.dataset.i18nAria)); });
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.content = T('meta.desc');
    const pick = document.querySelector('[data-lang-select]');
    if (pick) pick.value = lang;
  }

  function set(next, save) {
    if (!STR[next]) return;
    lang = next;
    if (save) { try { localStorage.setItem(KEY, lang); } catch (_) { /* storage blocked: keep for this visit only */ } }
    window.KXRN.mods = base.map(localize);
    window.KXRN.games = baseGames.map(g => lang !== 'en' && g[lang] ? Object.assign({}, g, { name: g[lang] }) : g);
    applyStatic();
  }

  // Mods page search: one text per mod in every language, so a word in any of them finds it on any page.
  const searchText = {};
  base.forEach(m => {
    const o = (window.KXRN_KO && window.KXRN_KO[m.slug]) || {};
    const g = baseGames.find(x => x.id === m.game) || {};
    searchText[m.slug] = [m.title, m.heroTitle, m.tagline, m.summary, g.name, g.ko, g.ja, g.zh, g.es, g.abbr, m.slug.replace(/[-_]/g, ' '),
      ...(m.features || []).map(f => f.title), o.heroTitle, o.tagline, o.summary, ...(o.features || []).map(f => f && f.title),
      ...Object.values(TR).flatMap(l => [m.heroTitle, m.tagline, m.summary, ...(m.features || []).map(f => f.title)].map(s => l.text[s]))]
      .filter(Boolean).join(' ').toLowerCase();
  });

  window.T = T;
  window.I18N = { set, get lang() { return lang; }, searchText: slug => searchText[slug] || '' };
  set(lang, false);
})();

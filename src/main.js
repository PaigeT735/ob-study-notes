import { SITE, WEEKS, MCQ, findWeek, weekWord, ALL_READINGS, GUIDE, REVIEW, LECTURES } from './config.js';
import { MOCKS, BOARD, CAPTIONS } from './mcq-data.js';
import { renderMarkdown } from './markdown.js';

const $ = (sel, root = document) => root.querySelector(sel);
const h = (tag, attrs = {}, ...kids) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid);
  return el;
};
const icon = (name) => h('span', { class: `icon icon--${name}`, 'aria-hidden': 'true' });

// ------------------------------------------------------------------ data

const mdCache = new Map();
async function loadMd(reading) {
  if (!mdCache.has(reading.file)) {
    mdCache.set(reading.file, fetch(reading.file).then((r) => {
      if (!r.ok) throw new Error(`Could not load ${reading.file}`);
      return r.text();
    }));
  }
  return mdCache.get(reading.file);
}
const words = (s) => (s.match(/\S+/g) || []).length;
const minutes = (md) => Math.max(1, Math.round(words(md) / 220));

// ------------------------------------------------------------------ chrome

// Bookmarks: a small bookmark on each tab; click it to save that tab (it turns yellow).
// Saved tabs are kept in this browser, so they're still marked next time.
const MARK_KEY = 'ob-bookmarks';
const readMarks = () => { try { return new Set(JSON.parse(localStorage.getItem(MARK_KEY) || '[]')); } catch (e) { return new Set(); } };
const writeMarks = (set) => { try { localStorage.setItem(MARK_KEY, JSON.stringify([...set])); } catch (e) { /* storage blocked */ } };
const MARK_SVG = '<svg viewBox="0 0 12 16" aria-hidden="true"><path d="M2 1.5h8a.5.5 0 0 1 .5.5v12.3a.3.3 0 0 1-.48.24L6 11.6l-4.02 2.94a.3.3 0 0 1-.48-.24V2a.5.5 0 0 1 .5-.5z"/></svg>';

function markFor(key, label, marks) {
  const el = document.createElement('span');
  const on = marks.has(key);
  el.className = `tab-mark${on ? ' is-on' : ''}`;
  el.dataset.mark = key;
  el.setAttribute('role', 'button');
  el.setAttribute('tabindex', '0');
  el.setAttribute('aria-pressed', String(on));
  el.setAttribute('aria-label', `Bookmark ${label}`);
  el.title = on ? 'Bookmarked: click to remove' : 'Bookmark this tab';
  el.innerHTML = MARK_SVG;
  return el;
}

function toggleMark(el) {
  const marks = readMarks();
  const key = el.dataset.mark;
  if (marks.has(key)) marks.delete(key); else marks.add(key);
  writeMarks(marks);
  const on = marks.has(key);
  el.classList.toggle('is-on', on);
  el.setAttribute('aria-pressed', String(on));
  el.title = on ? 'Bookmarked: click to remove' : 'Bookmark this tab';
}

function buildTabs(active) {
  const nav = $('[data-slot="tabs"]');
  const marks = readMarks();
  const tab = (key, href, label, accent) => h('a', {
    class: `tab${active === key ? ' is-active' : ''}`, href, ...(accent ? { 'data-accent': accent } : {}),
  }, h('span', { class: 'tab__label' }, label), markFor(String(key), label, marks));
  nav.replaceChildren(
    tab('home', '#/', 'Overview'),
    ...WEEKS.map((w) => tab(w.n, `#/week/${w.n}`, `Week ${weekWord(w.n)}`, w.accent)),
    tab('lectures', '#/lectures', 'Lecture Notes', LECTURES.accent),
    tab('review', '#/review', 'Review', REVIEW.accent),
    tab('guide', '#/guide', 'Exam Guide', GUIDE.accent),
    tab('mcq', '#/mcq', 'MCQ Mocks', MCQ.accent),
  );
  if (!nav.dataset.marksReady) {
    nav.dataset.marksReady = '1';
    // Clicking the bookmark saves it without opening the tab
    nav.addEventListener('click', (e) => {
      const m = e.target.closest('.tab-mark');
      if (!m) return;
      e.preventDefault(); e.stopPropagation();
      toggleMark(m);
    });
    nav.addEventListener('keydown', (e) => {
      const m = e.target.closest('.tab-mark');
      if (!m || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault(); e.stopPropagation();
      toggleMark(m);
    });
  }
  const cur = nav.querySelector('.is-active');
  if (cur) cur.scrollIntoView({ block: 'nearest', inline: 'center' });
}

function setupTheme() {
  const btn = $('.theme-toggle');
  const sync = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    btn.replaceChildren(icon(dark ? 'sun' : 'moon'));
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  };
  btn.addEventListener('click', () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    if (dark) delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = 'dark';
    try { localStorage.setItem('ob-theme', dark ? 'light' : 'dark'); } catch (e) { /* storage blocked */ }
    sync();
  });
  sync();
}

function setupSearchBox() {
  const input = $('#site-search');
  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const q = input.value.trim();
      if (q) location.hash = `#/search?q=${encodeURIComponent(q)}`;
    }, 220);
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { const q = input.value.trim(); if (q) location.hash = `#/search?q=${encodeURIComponent(q)}`; }
    if (e.key === 'Escape') input.blur();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); input.select(); }
  });
}

// Full page view: hides the header and week tabs; the floating button, Esc or F brings them back
function setupFocus() {
  const bar = $('.topbar');
  const measure = () => document.documentElement.style.setProperty('--tb-h', `${bar.offsetHeight}px`);
  const set = (on) => {
    measure();
    document.body.classList.toggle('is-focus', on);
    try { localStorage.setItem('ob-focus', on ? '1' : '0'); } catch (e) { /* storage blocked */ }
  };
  $('.focus-toggle').addEventListener('click', () => set(true));
  $('.focus-exit').addEventListener('click', () => set(false));
  document.addEventListener('keydown', (e) => {
    if (/input|textarea|select/i.test(document.activeElement.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'f' || e.key === 'F') set(!document.body.classList.contains('is-focus'));
    if (e.key === 'Escape' && document.body.classList.contains('is-focus')) set(false);
  });
  addEventListener('resize', measure, { passive: true });
  let saved = false;
  try { saved = localStorage.getItem('ob-focus') === '1'; } catch (e) { /* storage blocked */ }
  if (saved) set(true);
}

function setupProgress() {
  const bar = $('.progress span');
  const top = $('.to-top');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    top.classList.toggle('is-visible', scrollY > 900);
  };
  addEventListener('scroll', onScroll, { passive: true });
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  onScroll();
}

// ------------------------------------------------------------------ views

function homeView() {
  const total = ALL_READINGS.length;
  const main = h('div', { class: 'page page--home' },
    h('section', { class: 'hero' },
      h('p', { class: 'eyebrow' }, `${SITE.code} · Trinity Business School`),
      h('h1', { class: 'hero__title' }, SITE.name),
      h('p', { class: 'hero__lede' }, 'Every set of notes, one tab per week. Each week page holds the full notes for that week, nothing cut, with a contents list that follows you as you read.'),
      h('div', { class: 'hero__stats' },
        stat(WEEKS.length, 'weeks'), stat(total, 'readings'), stat('Bratton', '4th edn textbook')),
    ),
    h('section', { class: 'weeks-grid', 'aria-label': 'Weeks' },
      WEEKS.map((w) => h('a', { class: 'week-card', href: `#/week/${w.n}`, 'data-accent': w.accent },
        h('div', { class: 'week-card__top' },
          h('span', { class: 'week-card__num' }, String(w.n).padStart(2, '0')),
          h('span', { class: 'week-card__label' }, `Week ${weekWord(w.n)}`),
          h('span', { class: 'week-card__count' }, `${w.readings.length} ${w.readings.length === 1 ? 'reading' : 'readings'}`)),
        h('h2', { class: 'week-card__title' }, w.title),
        h('p', { class: 'week-card__blurb' }, w.blurb),
        h('ul', { class: 'week-card__list' }, w.readings.map((r) => h('li', {}, h('span', { class: 'ref' }, r.ref), r.title))),
      )),
      h('a', { class: 'week-card', href: '#/lectures', 'data-accent': LECTURES.accent },
        h('div', { class: 'week-card__top' },
          h('span', { class: 'week-card__num' }, 'L1–L9'),
          h('span', { class: 'week-card__label' }, 'Lecture recordings'),
          h('span', { class: 'week-card__count' }, `${LECTURES.readings.length} parts`)),
        h('h2', { class: 'week-card__title' }, LECTURES.title),
        h('p', { class: 'week-card__blurb' }, LECTURES.blurb),
        h('ul', { class: 'week-card__list' }, LECTURES.readings.slice(1).map((r) => h('li', {}, h('span', { class: 'ref' }, r.ref), r.title))),
      ),
      h('a', { class: 'week-card', href: '#/review', 'data-accent': REVIEW.accent },
        h('div', { class: 'week-card__top' },
          h('span', { class: 'week-card__num' }, 'REVIEW'),
          h('span', { class: 'week-card__label' }, 'Exam prep'),
          h('span', { class: 'week-card__count' }, `${REVIEW.readings.length - 1} sections`)),
        h('h2', { class: 'week-card__title' }, REVIEW.title),
        h('p', { class: 'week-card__blurb' }, REVIEW.blurb),
        h('ul', { class: 'week-card__list' }, REVIEW.readings.slice(1).map((r) => h('li', {}, h('span', { class: 'ref' }, r.ref), r.title))),
      ),
      h('a', { class: 'week-card', href: '#/guide', 'data-accent': GUIDE.accent },
        h('div', { class: 'week-card__top' },
          h('span', { class: 'week-card__num' }, 'GUIDE'),
          h('span', { class: 'week-card__label' }, 'Exam prep'),
          h('span', { class: 'week-card__count' }, `${GUIDE.readings.length - 1} sections`)),
        h('h2', { class: 'week-card__title' }, GUIDE.title),
        h('p', { class: 'week-card__blurb' }, GUIDE.blurb),
        h('ul', { class: 'week-card__list' }, GUIDE.readings.slice(1).map((r) => h('li', {}, h('span', { class: 'ref' }, r.ref), r.title))),
      ),
      h('a', { class: 'week-card', href: '#/mcq', 'data-accent': MCQ.accent },
        h('div', { class: 'week-card__top' },
          h('span', { class: 'week-card__num' }, 'MCQ'),
          h('span', { class: 'week-card__label' }, 'Exam prep'),
          h('span', { class: 'week-card__count' }, `${MOCKS.length + 1 + CAPTIONS.length} sets · ${[...MOCKS, BOARD, ...CAPTIONS].reduce((t, m) => t + m.questions.length, 0)} questions`)),
        h('h2', { class: 'week-card__title' }, MCQ.title),
        h('p', { class: 'week-card__blurb' }, MCQ.blurb),
        h('ul', { class: 'week-card__list' },
          h('li', {}, h('span', { class: 'ref' }, 'Part 1'), 'What is likely to come up, and why'),
          MOCKS.map((m) => h('li', {}, h('span', { class: 'ref' }, m.label), m.title)),
          h('li', {}, h('span', { class: 'ref' }, 'Board set'), 'Discussion-board MCQs and model answers'),
          h('li', {}, h('span', { class: 'ref' }, 'Captions'), 'How Graham teaches, plus Captions Mocks 2 and 3'),
          h('li', {}, h('span', { class: 'ref' }, 'Part 3'), 'Game-day strategy')),
      ),
    ),
    h('section', { class: 'legend' },
      h('h2', { class: 'legend__title' }, 'How to read the notes'),
      h('div', { class: 'legend__grid' },
        legendItem('warn', 'Source problem', 'A gap, typo or cut-off in the original reading, so you know what to double-check.'),
        legendItem('extra', 'Additional context', 'Something added to help you understand that is not in the reading itself.'),
        legendItem('box', 'Boxes and case studies', 'The textbook’s globalisation boxes, “reality of work” boxes, OB decisions and case studies.'),
        legendItem('fig', 'Diagrams', 'Key figures redrawn from the descriptions, with the full transcription kept underneath.'),
      ),
      h('p', { class: 'legend__tip' }, 'Tip: press ', h('kbd', {}, '/'), ' anywhere to search all weeks.'),
    ),
  );
  return main;
}
const stat = (n, label) => h('div', { class: 'stat' }, h('span', { class: 'stat__n' }, String(n)), h('span', { class: 'stat__l' }, label));
const legendItem = (kind, title, text) => h('div', { class: `legend-item legend-item--${kind}` },
  h('span', { class: 'legend-item__swatch' }), h('div', {}, h('p', { class: 'legend-item__t' }, title), h('p', { class: 'legend-item__d' }, text)));

async function weekView(n, anchor, dir = 0, token = navToken) {
  const w = findWeek(n);
  if (!w) return notFound();
  const page = h('div', { class: 'page page--week', 'data-accent': w.accent });
  const body = h('div', { class: 'week-body' });
  const idx = WEEKS.indexOf(w);
  const prev = WEEKS[idx - 1], next = WEEKS[idx + 1];

  const header = h('header', { class: 'week-head' },
    h('p', { class: 'eyebrow' }, `Week ${weekWord(w.n)}`),
    h('h1', { class: 'week-head__title' }, w.title),
    h('p', { class: 'week-head__blurb' }, w.blurb),
    h('ol', { class: 'reading-chips' }, w.readings.map((r, i) => h('li', {},
      h('a', { href: `#/week/${w.n}/${r.id}`, class: 'reading-chip' },
        h('span', { class: 'reading-chip__n' }, String(i + 1)),
        h('span', {}, h('span', { class: 'reading-chip__ref' }, r.ref), h('span', { class: 'reading-chip__t' }, r.title)))))),
  );

  page.append(header, h('div', { class: 'week-layout' }, body));
  if (!(await mount(page, dir, token))) return;
  if (!anchor) scrollTo(0, 0);

  const texts = await Promise.all(w.readings.map(loadMd));
  if (token !== navToken) return;
  w.readings.forEach((r, i) => {
    const md = texts[i];
    const frag = renderMarkdown(md, r.id);
    const sourceEl = frag.querySelector('.reading-source');
    const section = h('article', { class: 'reading', id: r.id },
      h('header', { class: 'reading-head' },
        h('div', { class: 'reading-head__meta' },
          h('span', { class: 'reading-head__n' }, `Reading ${i + 1} of ${w.readings.length}`),
          h('span', { class: 'pill' }, r.kind),
          h('span', { class: 'reading-head__time' }, icon('clock'), `${minutes(md)} min read`)),
        h('h2', { class: 'reading-head__title' }, r.title),
        h('p', { class: 'reading-head__ref' }, r.ref),
        sourceEl ? h('p', { class: 'reading-head__source', html: sourceEl.innerHTML }) : null),
      h('div', { class: 'prose' }, frag));
    if (sourceEl) section.querySelector('.prose .reading-source')?.remove();
    body.append(section);
  });

  body.append(h('nav', { class: 'week-pager', 'aria-label': 'Other weeks' },
    prev ? h('a', { href: `#/week/${prev.n}`, class: 'pager pager--prev' }, h('span', { class: 'pager__k' }, '← Previous'), h('span', { class: 'pager__t' }, `Week ${weekWord(prev.n)} · ${prev.title}`)) : h('span'),
    next ? h('a', { href: `#/week/${next.n}`, class: 'pager pager--next' }, h('span', { class: 'pager__k' }, 'Next →'), h('span', { class: 'pager__t' }, `Week ${weekWord(next.n)} · ${next.title}`)) : h('span')));

  if (anchor) requestAnimationFrame(() => scrollToId(anchor, false));
}

// ------------------------------------------------------------------ MCQ mocks

const MCQ_KEY = 'ob-mcq';
const loadPicks = () => { try { return JSON.parse(localStorage.getItem(MCQ_KEY)) || {}; } catch (e) { return {}; } };
const savePicks = (p) => { try { localStorage.setItem(MCQ_KEY, JSON.stringify(p)); } catch (e) { /* storage blocked */ } };
const LETTERS = ['A', 'B', 'C', 'D'];

function notesArticle(r, md, label) {
  const frag = renderMarkdown(md, r.id);
  const sourceEl = frag.querySelector('.reading-source');
  const section = h('article', { class: 'reading', id: r.id },
    h('header', { class: 'reading-head' },
      h('div', { class: 'reading-head__meta' },
        h('span', { class: 'reading-head__n' }, label),
        h('span', { class: 'pill' }, r.kind),
        h('span', { class: 'reading-head__time' }, icon('clock'), `${minutes(md)} min read`)),
      h('h2', { class: 'reading-head__title' }, r.title),
      h('p', { class: 'reading-head__ref' }, r.ref),
      sourceEl ? h('p', { class: 'reading-head__source', html: sourceEl.innerHTML }) : null),
    h('div', { class: 'prose' }, frag));
  if (sourceEl) section.querySelector('.prose .reading-source')?.remove();
  return section;
}

function mockArticle(m, metaLabel) {
  const picks = loadPicks();
  const mine = picks[m.id] || (picks[m.id] = {});
  const scoreEl = h('span', { class: 'mcq-score__n' });
  const doneEl = h('span', { class: 'mcq-score__d' });
  const cards = [];

  const update = () => {
    const answered = Object.keys(mine).length;
    const right = m.questions.filter((q) => mine[q.n] === q.answer).length;
    scoreEl.textContent = `${right} / ${answered}`;
    doneEl.textContent = answered === m.questions.length ? `Finished · ${Math.round((right / m.questions.length) * 100)}%` : `${answered} of ${m.questions.length} answered`;
  };

  const reveal = (card, q, pick) => {
    card.classList.add('is-answered');
    card.querySelectorAll('.mcq-opt').forEach((b, k) => {
      b.disabled = true;
      if (k === q.answer) b.classList.add('is-correct');
      if (pick != null && k === pick && k !== q.answer) b.classList.add('is-wrong');
    });
    const verdict = card.querySelector('.mcq-verdict');
    verdict.textContent = pick == null ? `Answer: ${LETTERS[q.answer]}` : pick === q.answer ? 'Correct' : `Not quite · the answer is ${LETTERS[q.answer]}`;
    verdict.className = `mcq-verdict ${pick == null ? '' : pick === q.answer ? 'is-right' : 'is-miss'}`;
  };

  m.questions.forEach((q) => {
    const card = h('div', { class: 'mcq', id: `${m.id}-q${q.n}` },
      h('p', { class: 'mcq__stem' }, h('span', { class: 'mcq__n' }, `${q.n}`), h('span', {}, q.stem)),
      q.list.length ? h('ul', { class: 'mcq__list' }, q.list.map((x) => h('li', {}, x))) : null,
      h('div', { class: 'mcq__opts' }, q.options.map((o, k) => h('button', {
        class: 'mcq-opt', type: 'button',
        onclick: () => {
          if (card.classList.contains('is-answered')) return;
          mine[q.n] = k; savePicks(picks); reveal(card, q, k); update();
        },
      }, h('span', { class: 'mcq-opt__k' }, LETTERS[k]), h('span', { class: 'mcq-opt__t' }, o)))),
      h('div', { class: 'mcq__explain' },
        h('p', { class: 'mcq-verdict' }),
        h('ul', {}, q.explain.map((x) => h('li', {}, x)))));
    if (mine[q.n] != null) reveal(card, q, mine[q.n]);
    cards.push([card, q]);
    if (q.section || q.sub || q.note) {
      card._heads = [
        q.section ? h('h3', { class: 'mcq-sec' }, q.section) : null,
        q.sub ? h('h4', { class: 'mcq-sub' }, q.sub) : null,
        q.note ? h('p', { class: 'mcq-note' }, q.note) : null,
      ].filter(Boolean);
    }
  });

  const reset = () => {
    for (const k of Object.keys(mine)) delete mine[k];
    savePicks(picks);
    cards.forEach(([card]) => {
      card.classList.remove('is-answered');
      card.querySelectorAll('.mcq-opt').forEach((b) => { b.disabled = false; b.classList.remove('is-correct', 'is-wrong'); });
    });
    update();
  };
  const showAll = () => cards.forEach(([card, q]) => { if (!card.classList.contains('is-answered')) reveal(card, q, null); });

  const key = h('details', { class: 'mcq-key' },
    h('summary', {}, `${m.label}: answer key`),
    h('div', { class: 'mcq-key__grid' }, m.questions.map((q) => h('span', {}, h('b', {}, `${q.n}`), LETTERS[q.answer]))),
    m.score ? h('p', { class: 'mcq-key__score' }, m.score) : null);

  const art = h('article', { class: 'reading reading--mock', id: m.id },
    h('header', { class: 'reading-head' },
      h('div', { class: 'reading-head__meta' },
        h('span', { class: 'reading-head__n' }, metaLabel),
        h('span', { class: 'pill' }, `${m.questions.length} questions`)),
      h('h2', { class: 'reading-head__title' }, m.title),
      h('p', { class: 'reading-head__ref' }, m.source),
      h('p', { class: 'reading-head__source' }, m.intro)),
    h('div', { class: 'mcq-bar' },
      h('div', { class: 'mcq-score' }, h('span', { class: 'mcq-score__l' }, 'Score'), scoreEl, doneEl),
      h('div', { class: 'mcq-bar__btns' },
        h('button', { class: 'btn', type: 'button', onclick: showAll }, 'Show all answers'),
        h('button', { class: 'btn', type: 'button', onclick: reset }, 'Reset'))),
    h('div', { class: 'mcq-list' }, cards.flatMap(([c]) => [...(c._heads || []), c])),
    key);
  update();
  return art;
}

// The Review and Exam Guide tabs: laid out like a week, one article per section.
async function sectionsView(cfg, key, eyebrow, anchor, dir, token, nextHref, nextLabel) {
  const body = h('div', { class: 'week-body' });
  const page = h('div', { class: `page page--week page--${key}`, 'data-accent': cfg.accent },
    h('header', { class: 'week-head' },
      h('p', { class: 'eyebrow' }, eyebrow),
      h('h1', { class: 'week-head__title' }, cfg.title),
      h('p', { class: 'week-head__blurb' }, cfg.blurb),
      h('ol', { class: 'reading-chips' }, cfg.readings.map((r, i) => h('li', {},
        h('a', { href: `#/${key}/${r.id}`, class: 'reading-chip' },
          h('span', { class: 'reading-chip__n' }, String(i)),
          h('span', {}, h('span', { class: 'reading-chip__ref' }, r.ref), h('span', { class: 'reading-chip__t' }, r.title))))))),
    h('div', { class: 'week-layout' }, body));
  if (!(await mount(page, dir, token))) return;
  if (!anchor) scrollTo(0, 0);
  const texts = await Promise.all(cfg.readings.map(loadMd));
  if (token !== navToken) return;
  cfg.readings.forEach((r, i) => body.append(notesArticle(r, texts[i], i === 0 ? 'Start here' : key === 'lectures' ? r.ref : `Section ${i} of ${cfg.readings.length - 1}`)));
  body.append(h('nav', { class: 'week-pager', 'aria-label': 'Next' }, h('span'),
    h('a', { href: nextHref, class: 'pager pager--next' }, h('span', { class: 'pager__k' }, 'Next →'), h('span', { class: 'pager__t' }, nextLabel))));
  if (anchor) requestAnimationFrame(() => scrollToId(anchor, false));
}

async function mcqView(anchor, dir = 0, token = navToken) {
  const body = h('div', { class: 'week-body' });
  const [p1, p3, bIntro, bAns, cGuide, cCheck] = MCQ.readings;
  const chips = [
    [p1.id, p1.ref, p1.title],
    ...MOCKS.map((m) => [m.id, m.label, m.title]),
    [bIntro.id, bIntro.ref, 'Discussion-board MCQs'],
    [bAns.id, bAns.ref, bAns.title],
    [cGuide.id, cGuide.ref, cGuide.title],
    ...CAPTIONS.map((m) => [m.id, m.label, m.title]),
    [cCheck.id, cCheck.ref, cCheck.title],
    [p3.id, p3.ref, p3.title],
  ];
  const page = h('div', { class: 'page page--week page--mcq', 'data-accent': MCQ.accent },
    h('header', { class: 'week-head' },
      h('p', { class: 'eyebrow' }, 'Exam prep · paper MCQ'),
      h('h1', { class: 'week-head__title' }, MCQ.title),
      h('p', { class: 'week-head__blurb' }, MCQ.blurb),
      h('ol', { class: 'reading-chips' }, chips.map(([id, ref, title], i) => h('li', {},
        h('a', { href: `#/mcq/${id}`, class: 'reading-chip' },
          h('span', { class: 'reading-chip__n' }, String(i + 1)),
          h('span', {}, h('span', { class: 'reading-chip__ref' }, ref), h('span', { class: 'reading-chip__t' }, title))))))),
    h('div', { class: 'week-layout' }, body));
  if (!(await mount(page, dir, token))) return;
  if (!anchor) scrollTo(0, 0);
  const [md1, md3, mdBI, mdBA, mdCG, mdCC] = await Promise.all(MCQ.readings.map(loadMd));
  if (token !== navToken) return;
  body.append(notesArticle(p1, md1, 'Part 1 of 3'));
  MOCKS.forEach((m, i) => body.append(mockArticle(m, `${m.label} of ${MOCKS.length}`)));
  body.append(notesArticle(bIntro, mdBI, 'Board set'));
  body.append(mockArticle(BOARD, 'Board set · MCQs'));
  body.append(notesArticle(bAns, mdBA, 'Board set'));
  body.append(notesArticle(cGuide, mdCG, 'Caption mocks'));
  CAPTIONS.forEach((m, i) => body.append(mockArticle(m, `Caption mock ${i + 1} of ${CAPTIONS.length}`)));
  body.append(notesArticle(cCheck, mdCC, 'Caption mocks'));
  body.append(notesArticle(p3, md3, 'Part 3 of 3'));
  if (anchor) requestAnimationFrame(() => scrollToId(anchor, false));
}

function scrollToId(id, smooth = true) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + scrollY - 128;
  scrollTo({ top: y, behavior: smooth ? 'smooth' : 'auto' });
  el.classList.add('flash');
  setTimeout(() => el.classList.remove('flash'), 1600);
}

// ------------------------------------------------------------------ search

let index;
async function buildIndex() {
  if (index) return index;
  const all = [...ALL_READINGS, ...LECTURES.readings.map((r) => ({ ...r, week: 'lectures' })), ...REVIEW.readings.map((r) => ({ ...r, week: 'review' })), ...GUIDE.readings.map((r) => ({ ...r, week: 'guide' })), ...MCQ.readings.map((r) => ({ ...r, week: 'mcq' }))];
  const texts = await Promise.all(all.map(loadMd));
  index = [];
  all.forEach((r, i) => {
    const frag = renderMarkdown(texts[i], r.id);
    const holder = h('div');
    holder.append(frag);
    let section = { id: r.id, title: r.title, text: '' };
    const push = () => { if (section.text.trim()) index.push({ reading: r, ...section }); };
    [...holder.children].forEach((el) => {
      if (/^H[1-4]$/.test(el.tagName)) {
        push();
        section = { id: el.id, title: el.textContent, text: '' };
      } else {
        section.text += ' ' + el.textContent.replace(/\s+/g, ' ');
      }
    });
    push();
  });
  // mock questions are searchable too
  [...MOCKS, BOARD, ...CAPTIONS].forEach((m) => m.questions.forEach((q) => index.push({
    reading: { week: 'mcq', title: `${m.label}: ${m.title}` },
    id: `${m.id}-q${q.n}`, title: `Q${q.n}. ${q.stem}`,
    text: ' ' + [...q.list, ...q.options, ...q.explain].join(' '),
  })));
  return index;
}

async function searchView(q) {
  const input = $('#site-search');
  if (input.value !== q) input.value = q;
  const page = h('div', { class: 'page page--search' },
    h('p', { class: 'eyebrow' }, 'Search'),
    h('h1', { class: 'search-title' }, q ? `Results for “${q}”` : 'Search the notes'));
  const list = h('ol', { class: 'results' });
  page.append(list);
  mount(page);
  if (!q) return;
  const idx = await buildIndex();
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = [];
  for (const s of idx) {
    const hay = (s.title + ' ' + s.text).toLowerCase();
    if (!terms.every((t) => hay.includes(t))) continue;
    let score = 0;
    for (const t of terms) {
      if (s.title.toLowerCase().includes(t)) score += 10;
      score += Math.min(8, hay.split(t).length - 1);
    }
    hits.push({ s, score });
  }
  hits.sort((a, b) => b.score - a.score);
  page.querySelector('.search-title').after(h('p', { class: 'search-count' }, `${hits.length} ${hits.length === 1 ? 'section' : 'sections'} across all weeks`));
  const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  const mark = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])).replace(re, '<mark>$1</mark>');
  hits.slice(0, 80).forEach(({ s }) => {
    const text = s.text;
    const at = Math.max(0, text.toLowerCase().indexOf(terms[0]) - 90);
    const snippet = (at > 0 ? '… ' : '') + text.slice(at, at + 260).trim() + '…';
    const isMcq = s.reading.week === 'mcq';
    const special = { mcq: [MCQ, 'MCQ Mocks'], guide: [GUIDE, 'Exam Guide'], review: [REVIEW, 'Review'], lectures: [LECTURES, 'Lecture Notes'] }[s.reading.week];
    const w = special ? special[0] : findWeek(s.reading.week);
    const href = special ? `#/${s.reading.week}/${s.id}` : `#/week/${s.reading.week}/${s.id}`;
    const where = special ? `${special[1]} · ${s.reading.title}` : `Week ${weekWord(s.reading.week)} · ${s.reading.title}`;
    list.append(h('li', { class: 'result', 'data-accent': w.accent },
      h('a', { href },
        h('span', { class: 'result__where' }, where),
        h('span', { class: 'result__title', html: mark(s.title) }),
        h('span', { class: 'result__snip', html: mark(snippet) }))));
  });
  if (!hits.length) list.append(h('li', { class: 'result result--none' }, 'Nothing matched. Try fewer or different words.'));
}

function notFound() {
  mount(h('div', { class: 'page' }, h('h1', {}, 'Page not found'), h('p', {}, h('a', { href: '#/' }, 'Back to the overview'))));
}

// Slide between tabs: the old page slides out and the new one slides in from the
// side you're moving towards (right for a later week, left for an earlier one).
let navToken = 0;
let lastTabIndex = null;
const tabIndexFor = (parts) => (parts[0] === 'week' ? WEEKS.findIndex((w) => w.n === Number(parts[1])) + 1
  : parts[0] === 'lectures' ? WEEKS.length + 1 : parts[0] === 'review' ? WEEKS.length + 2 : parts[0] === 'guide' ? WEEKS.length + 3 : parts[0] === 'mcq' ? WEEKS.length + 4 : parts.length ? null : 0);
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

async function mount(node, dir = 0, token = navToken) {
  const main = $('#main');
  const old = main.firstElementChild;
  const slide = dir !== 0 && old && !reduceMotion();
  if (slide) {
    await old.animate(
      [{ transform: 'translateX(0)', opacity: 1 }, { transform: `translateX(${-dir * 36}px)`, opacity: 0 }],
      { duration: 150, easing: 'cubic-bezier(.4,0,1,1)' },
    ).finished.catch(() => {});
    if (token !== navToken) return false;
  }
  main.replaceChildren(node);
  if (slide) {
    node.animate(
      [{ transform: `translateX(${dir * 44}px)`, opacity: 0 }, { transform: 'translateX(0)', opacity: 1 }],
      { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' },
    );
  }
  return true;
}

// ------------------------------------------------------------------ router

let lastWeek = null;
async function route() {
  const hash = decodeURIComponent(location.hash.slice(1) || '/');
  const [path, query = ''] = hash.split('?');
  const parts = path.split('/').filter(Boolean);
  const token = ++navToken;
  const idx = tabIndexFor(parts);
  const dir = idx != null && lastTabIndex != null && idx !== lastTabIndex ? Math.sign(idx - lastTabIndex) : 0;
  if (idx != null) lastTabIndex = idx;
  if (parts[0] === 'week') {
    const n = Number(parts[1]);
    buildTabs(n);
    document.title = `Week ${weekWord(n)} · ${SITE.short} Study Notes`;
    if (lastWeek === n && $('.page--week')) { if (parts[2]) scrollToId(parts[2]); else scrollTo({ top: 0, behavior: 'smooth' }); return; }
    lastWeek = n;
    await weekView(n, parts[2], dir, token);
    return;
  }
  if (parts[0] === 'lectures') {
    buildTabs('lectures');
    document.title = `Lecture Notes · ${SITE.short} Study Notes`;
    if (lastWeek === 'lectures' && $('.page--lectures')) { if (parts[1]) scrollToId(parts[1]); else scrollTo({ top: 0, behavior: 'smooth' }); return; }
    lastWeek = 'lectures';
    await sectionsView(LECTURES, 'lectures', 'From the recordings · L1–L9', parts[1], dir, token, '#/review', 'Review · the condensed version');
    return;
  }
  if (parts[0] === 'review') {
    buildTabs('review');
    document.title = `Review · ${SITE.short} Study Notes`;
    if (lastWeek === 'review' && $('.page--review')) { if (parts[1]) scrollToId(parts[1]); else scrollTo({ top: 0, behavior: 'smooth' }); return; }
    lastWeek = 'review';
    await sectionsView(REVIEW, 'review', 'Exam prep · final review', parts[1], dir, token, '#/mcq', 'MCQ Mocks · test yourself');
    return;
  }
  if (parts[0] === 'guide') {
    buildTabs('guide');
    document.title = `Exam Guide · ${SITE.short} Study Notes`;
    if (lastWeek === 'guide' && $('.page--guide')) { if (parts[1]) scrollToId(parts[1]); else scrollTo({ top: 0, behavior: 'smooth' }); return; }
    lastWeek = 'guide';
    await sectionsView(GUIDE, 'guide', 'Exam prep · read-through', parts[1], dir, token, '#/mcq', 'MCQ Mocks · test yourself');
    return;
  }
  if (parts[0] === 'mcq') {
    buildTabs('mcq');
    document.title = `MCQ Mocks · ${SITE.short} Study Notes`;
    if (lastWeek === 'mcq' && $('.page--mcq')) { if (parts[1]) scrollToId(parts[1]); else scrollTo({ top: 0, behavior: 'smooth' }); return; }
    lastWeek = 'mcq';
    await mcqView(parts[1], dir, token);
    return;
  }
  lastWeek = null;
  if (parts[0] === 'search') {
    buildTabs(null);
    document.title = `Search · ${SITE.short} Study Notes`;
    const q = new URLSearchParams(query).get('q') || '';
    scrollTo(0, 0);
    await searchView(q);
    return;
  }
  buildTabs('home');
  document.title = `${SITE.short} Study Notes · ${SITE.name}`;
  if (parts.length) { scrollTo(0, 0); return notFound(); }
  if (await mount(homeView(), dir, token)) scrollTo(0, 0);
}

setupTheme();
setupSearchBox();
setupProgress();
setupFocus();
addEventListener('hashchange', route);
route().catch((err) => {
  console.error(err);
  mount(h('div', { class: 'page' }, h('h1', {}, 'Could not load the notes'),
    h('p', {}, 'Open the site through a web server (GitHub Pages, or "npm run dev" locally) rather than as a file.')));
});

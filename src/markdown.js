// Markdown → HTML for the notes, with a few house extensions:
//   :::kind Title            boxed block (bigpicture, outcomes, concepts, definition,
//   ...markdown...           globalisation, reality, box, case, decision)
//   :::                      use "Label|Title" to give a box an eyebrow and a title
//   :::figure id|Caption     inline SVG diagram from figures.js
// After parsing, the HTML is decorated: warning callouts, "Additional context"
// pills, key-concept chips, wrapped tables and unique heading ids.

import { marked } from '../assets/vendor/marked.esm.js';
import { FIGURES } from './figures.js';

marked.use({ gfm: true, breaks: false });

const BOX_ICONS = {
  bigpicture: 'compass', outcomes: 'target', concepts: 'tag', definition: 'book',
  globalisation: 'globe', reality: 'briefcase', box: 'note', case: 'case', decision: 'scale',
};

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export const slug = (s) => s.toLowerCase()
  .normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .replace(/<[^>]+>/g, '')
  .replace(/&[a-z]+;/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .slice(0, 64) || 'section';

function splitBlocks(md) {
  const lines = md.split('\n');
  const parts = [];
  let buf = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^:::(\w+)\s*(.*)$/);
    if (!m) { buf.push(lines[i]); continue; }
    if (buf.length) { parts.push({ type: 'md', text: buf.join('\n') }); buf = []; }
    const inner = [];
    i++;
    while (i < lines.length && lines[i].trim() !== ':::') { inner.push(lines[i]); i++; }
    parts.push({ type: 'box', kind: m[1], head: m[2], text: inner.join('\n') });
  }
  if (buf.length) parts.push({ type: 'md', text: buf.join('\n') });
  return parts;
}

function renderBox({ kind, head, text }) {
  if (kind === 'figure') {
    const [id, caption = ''] = head.split('|');
    const svg = FIGURES[id] ? FIGURES[id]() : '';
    return `<figure class="fig" data-fig="${esc(id)}"><div class="fig__canvas">${svg}</div>` +
      `<figcaption><span class="fig__label">Diagram</span>${marked.parseInline(caption)}` +
      `<span class="fig__note">Redrawn from the notes below</span></figcaption></figure>`;
  }
  const [label, title] = head.includes('|') ? head.split('|') : [head, ''];
  const icon = BOX_ICONS[kind] || 'note';
  let body;
  if (kind === 'concepts') {
    body = `<ul class="chips">${text.trim().split(/\s*·\s*/).filter(Boolean)
      .map((c) => `<li>${marked.parseInline(c)}</li>`).join('')}</ul>`;
  } else {
    body = marked.parse(kind === 'bigpicture' || kind === 'definition' ? cap(text.trim()) : text);
  }
  const titleHtml = title ? `<p class="box__title">${marked.parseInline(cap(title))}</p>` : '';
  return `<aside class="box box--${kind}" data-box-title="${esc(title || label)}">` +
    `<p class="box__label"><span class="icon icon--${icon}" aria-hidden="true"></span>${esc(label)}</p>` +
    `${titleHtml}<div class="box__body">${body}</div></aside>`;
}

/** Render one reading's markdown into a decorated DocumentFragment-ready HTML string. */
export function renderMarkdown(md, prefix) {
  const html = splitBlocks(md).map((p) => (p.type === 'md' ? marked.parse(p.text) : renderBox(p))).join('\n');
  const tpl = document.createElement('template');
  tpl.innerHTML = html;
  decorate(tpl.content, prefix);
  return tpl.content;
}

function decorate(root, prefix) {
  // Source line (first paragraph that is entirely italic) → reading source
  const first = root.querySelector('p');
  if (first && first.children.length === 1 && first.firstElementChild.tagName === 'EM' &&
      first.textContent.trim() === first.firstElementChild.textContent.trim()) {
    first.classList.add('reading-source');
  }

  // Tables scroll on small screens
  root.querySelectorAll('table').forEach((t) => {
    const wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    t.replaceWith(wrap);
    wrap.appendChild(t);
    const cols = t.querySelectorAll('thead th').length;
    t.dataset.cols = cols;
    if (cols >= 5) t.classList.add('table--dense');
  });

  // ⚠️ paragraphs and blockquotes become warning callouts; other quotes become key-idea cards
  root.querySelectorAll('p').forEach((p) => {
    if (p.closest('blockquote, td, li, .box')) return;
    if (/^\s*⚠️/.test(p.textContent)) {
      p.classList.add('callout', 'callout--warn');
      stripWarnEmoji(p);
    }
  });
  root.querySelectorAll('blockquote').forEach((q) => {
    const text = q.textContent.trim();
    if (/^⚠️/.test(text)) {
      q.classList.add('callout', 'callout--warn');
      const p = q.querySelector('p');
      if (p) stripWarnEmoji(p);
    } else if (/^(stop and reflect|box questions)/i.test(text.replace(/[*()]/g, ''))) {
      q.classList.add('callout', 'callout--reflect');
    } else {
      q.classList.add('callout', 'callout--key');
    }
  });

  // "Additional context" labels → pills
  root.querySelectorAll('strong, em').forEach((el) => {
    const t = el.textContent.trim();
    if (/^Additional context\b/i.test(t) && t.length < 60) {
      const pill = document.createElement('span');
      pill.className = 'pill pill--extra';
      pill.textContent = 'Additional context';
      const rest = t.replace(/^Additional context\s*[:(]?\s*/i, '').replace(/\)?\s*:?$/, '');
      const next = el.nextSibling;
      const tight = next && next.nodeType === 3 && /^[.,;:)]/.test(next.nodeValue);
      el.replaceWith(pill, document.createTextNode(rest ? ` (${rest})${tight ? '' : ' '}` : (tight ? '' : ' ')));
    }
  });

  // Paragraphs that are only "a · b · c" → chips
  root.querySelectorAll('p').forEach((p) => {
    const t = p.textContent.trim();
    if (p.closest('.box')) return;
    const bits = t.split(/\s*·\s*/);
    if (bits.length >= 4 && !/[.:]\s/.test(t) && bits.every((b) => b.length < 40)) {
      const ul = document.createElement('ul');
      ul.className = 'chips';
      bits.forEach((b) => { const li = document.createElement('li'); li.textContent = b; ul.appendChild(li); });
      p.replaceWith(ul);
    }
  });

  // Headings: unique ids, part dividers
  const used = new Set();
  root.querySelectorAll('h1, h2, h3, h4').forEach((h) => {
    let id = `${prefix}--${slug(h.textContent)}`;
    let k = 2;
    while (used.has(id)) id = `${prefix}--${slug(h.textContent)}-${k++}`;
    used.add(id);
    h.id = id;
    if (h.tagName === 'H1') h.classList.add('part-heading');
  });

  // Horizontal rules in the source are just separators; keep at most one in a row
  root.querySelectorAll('hr + hr').forEach((hr) => hr.remove());
  // Strip "How to use these notes" rules at the very top of each file
}

function stripWarnEmoji(p) {
  const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    if (n.nodeValue.includes('⚠️')) { n.nodeValue = n.nodeValue.replace(/⚠️\s*/, ''); break; }
  }
}

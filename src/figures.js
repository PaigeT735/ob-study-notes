// Inline SVG diagrams, redrawn from the descriptions in the notes.
// Colours come from CSS (see .fig in app.css), so they follow light/dark mode.

const W = (vb, body, label) =>
  `<svg viewBox="${vb}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">` +
  `<defs><marker id="ah" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">` +
  `<path d="M0,0 L10,5 L0,10 z" class="ah"/></marker>` +
  `<marker id="aha" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">` +
  `<path d="M0,0 L10,5 L0,10 z" class="aha"/></marker></defs>${body}</svg>`;

const t = (x, y, s, cls = 't', anchor = 'middle', extra = '') =>
  `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}" ${extra}>${s}</text>`;
const box = (x, y, w, h, cls = 'bx', r = 10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${cls}"/>`;
const line = (x1, y1, x2, y2, cls = 'ln', m = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}" ${m}/>`;
const arrow = (x1, y1, x2, y2, cls = 'ln', both = false, acc = false) =>
  line(x1, y1, x2, y2, cls, `marker-end="url(#${acc ? 'aha' : 'ah'})" ${both ? `marker-start="url(#${acc ? 'aha' : 'ah'})"` : ''}`);

function smooth(pts) {
  // Catmull-Rom → cubic Bézier
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`;
  }
  return d;
}

export const FIGURES = {
  'leadership-process': () => W('0 0 600 380', [
    arrow(277, 83, 143, 285, 'ln', true), arrow(323, 83, 457, 285, 'ln', true), arrow(221, 320, 379, 320, 'ln', true),
    t(200, 184, 'interaction', 't2 halo', 'end'), t(400, 184, 'interaction', 't2 halo', 'start'), t(300, 312, 'interaction', 't2 halo'),
    box(205, 19, 190, 58), t(300, 44, 'Context', 't tb'), t(300, 63, 'external · strategy · structure', 't2'),
    box(25, 291, 190, 58), t(120, 316, 'Followers', 't tb'), t(120, 335, 'attributes · norms · cohesiveness', 't2'),
    box(385, 291, 190, 58), t(480, 316, 'Leader', 't tb'), t(480, 335, 'attributes · knowledge · power', 't2'),
    `<circle cx="300" cy="212" r="54" class="acc"/>`, t(300, 217, 'Leadership', 't tb acct'),
  ].join(''), 'Leadership as a process: leader, followers and context interacting'),

  'managerial-grid': () => {
    const X = (i) => 90 + (i - 0.5) * 50, Y = (j) => 390 - (j - 0.5) * 40;
    let g = '';
    for (let k = 0; k <= 9; k++) {
      g += line(90 + k * 50, 30, 90 + k * 50, 390, 'grid') + line(90, 30 + k * 40, 540, 30 + k * 40, 'grid');
    }
    for (let k = 1; k <= 9; k++) g += t(X(k), 408, k, 't2') + t(78, Y(k) + 4, k, 't2', 'end');
    const pts = [
      [1, 9, 'Indulgent (country club)', 'start', 14], [9, 9, 'Integrative (team)', 'end', -14],
      [5, 5, 'Compromise', 'start', 14], [1, 1, 'Minimal (impoverished)', 'start', 14], [9, 1, 'Authoritarian', 'end', -14],
    ];
    pts.forEach(([i, j, name, a, dx]) => {
      g += `<circle cx="${X(i)}" cy="${Y(j)}" r="8" class="dot"/>`;
      g += t(X(i) + dx, Y(j) - 2, `${i},${j}`, 't2 tb halo', a) + t(X(i) + dx, Y(j) + 13, name, 't tb halo', a);
    });
    g += t(315, 432, 'Concern for task / production →', 't2 tb');
    g += t(26, 210, 'Concern for people →', 't2 tb', 'middle', 'transform="rotate(-90 26 210)"');
    return W('0 0 600 444', g, "Blake and Mouton's Managerial Grid");
  },

  fiedler: () => {
    const cx = (k) => 150 + (k - 0.5) * 57.5;
    const task = [[cx(1), 70], [cx(2), 78], [cx(3), 100], [cx(4), 170], [cx(5), 205], [cx(6), 175], [cx(7), 118], [cx(8), 84]];
    const rel = [[cx(1), 238], [cx(2), 205], [cx(3), 140], [cx(4), 78], [cx(5), 82], [cx(6), 128], [cx(7), 200], [cx(8), 250]];
    let g = line(150, 40, 150, 280, 'ax') + line(150, 280, 610, 280, 'ax');
    for (let k = 1; k < 8; k++) g += line(150 + k * 57.5, 280, 150 + k * 57.5, 372, 'grid');
    g += `<path d="${smooth(task)}" class="curve curve--dash"/><path d="${smooth(rel)}" class="curve"/>`;
    g += t(142, 56, 'Good', 't2', 'end') + t(142, 276, 'Poor', 't2', 'end');
    g += t(118, 160, 'Performance', 't2 tb', 'middle', 'transform="rotate(-90 118 160)"');
    ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'].forEach((r, i) => { g += t(cx(i + 1), 299, r, 't tb'); });
    const rows = [
      ['Leader-member relations', ['Good', 'Good', 'Good', 'Good', 'Poor', 'Poor', 'Poor', 'Poor']],
      ['Task structure', ['High', 'High', 'Low', 'Low', 'High', 'High', 'Low', 'Low']],
      ['Position power', ['Strong', 'Weak', 'Strong', 'Weak', 'Strong', 'Weak', 'Strong', 'Weak']],
    ];
    rows.forEach(([label, vals], r) => {
      const y = 322 + r * 20;
      g += t(142, y, label, 't2', 'end');
      vals.forEach((v, i) => { g += t(cx(i + 1), y, v, 't2'); });
    });
    g += `<path d="M150,388 H610" class="ln" marker-end="url(#ah)" marker-start="url(#ah)"/>`;
    g += t(205, 404, 'Favourable', 't2 tb') + t(380, 404, 'Moderate', 't2 tb') + t(555, 404, 'Unfavourable', 't2 tb');
    g += `<path d="M330,18 h34" class="curve curve--dash"/>` + t(370, 22, 'Task-oriented', 't2', 'start');
    g += `<path d="M460,18 h34" class="curve"/>` + t(500, 22, 'Relationship-oriented', 't2', 'start');
    return W('0 0 640 414', g, "Fiedler's model: performance of task- and relationship-oriented leaders across situations I to VIII");
  },

  'hersey-blanchard': () => {
    let g = '';
    const q = [
      [110, 30, 'Participating', 'Leadership through participation', 'Able but unwilling or insecure'],
      [320, 30, 'Selling', 'Leadership through selling', 'Unable but willing or motivated'],
      [110, 170, 'Delegating', 'Leadership through delegation', 'Able and willing or motivated'],
      [320, 170, 'Telling', 'Leadership through telling', 'Unable and unwilling or insecure'],
    ];
    q.forEach(([x, y, name, full, who]) => {
      g += box(x + 4, y + 4, 202, 132, 'bx', 12);
      g += t(x + 105, y + 52, name, 't tb') + t(x + 105, y + 72, full, 't2');
      g += t(x + 105, y + 104, 'Followers:', 't2 tb') + t(x + 105, y + 120, who, 't2');
    });
    g += arrow(110, 318, 530, 318, 'ax') + t(320, 338, 'Task behaviour (low → high)', 't2 tb');
    g += arrow(96, 310, 96, 30, 'ax') + t(80, 170, 'Relationship behaviour (low → high)', 't2 tb', 'middle', 'transform="rotate(-90 80 170)"');
    const seg = ['Able & willing', 'Able, unwilling', 'Unable, willing', 'Unable & unwilling'];
    seg.forEach((s, i) => { g += box(110 + i * 105, 356, 101, 30, 'bx', 6) + t(160.5 + i * 105, 375, s, 't2'); });
    g += t(320, 408, 'Follower readiness: high (left) → low (right) · as followers mature, the leader moves right to left', 't2');
    return W('0 0 600 418', g, 'Hersey and Blanchard Situational Leadership Model');
  },

  'path-goal': () => {
    let g = box(20, 112, 210, 136, 'acc', 12) + t(125, 138, 'Leader behaviour', 't tb acct');
    ['Directive', 'Achievement-oriented', 'Participative', 'Supportive'].forEach((s, i) => { g += t(125, 164 + i * 21, s, 't'); });
    g += box(430, 140, 190, 80, 'bx', 12) + t(525, 166, 'Outcomes', 't tb') + t(525, 188, 'Performance', 't') + t(525, 207, 'Satisfaction', 't');
    g += arrow(232, 180, 426, 180, 'lnb');
    g += box(220, 12, 220, 88) + t(330, 34, 'Environmental factors', 't tb') + t(330, 52, 'outside the employee’s control', 't2');
    g += t(330, 72, 'Task structure · Formal authority', 't2') + t(330, 89, 'system · Work group', 't2');
    g += arrow(330, 100, 330, 170, 'ln');
    g += box(220, 262, 220, 88) + t(330, 284, 'Subordinate factors', 't tb') + t(330, 302, 'internal to the employee', 't2');
    g += t(330, 322, 'Locus of control · Experience', 't2') + t(330, 339, 'Perceived ability', 't2');
    g += arrow(330, 262, 330, 190, 'ln');
    return W('0 0 640 360', g, 'Path-Goal theory: leader behaviour leads to outcomes, shaped by environmental and subordinate factors');
  },

  lmx: () => {
    let g = box(30, 150, 250, 140, 'acc', 14) + box(320, 150, 250, 140, 'bx', 14);
    [80, 155, 230].forEach((x) => { g += line(300, 70, x, 212, 'lnb'); });
    [370, 445, 520].forEach((x) => { g += line(300, 70, x, 212, 'ln dash'); });
    g += box(225, 20, 150, 50, 'bx', 12) + t(300, 50, 'Leader', 't tb');
    g += t(150, 112, 'Trust · high interactions', 't2 tb halo') + t(452, 112, 'Formal relations', 't2 tb halo');

    [['A', 80], ['B', 155], ['C', 230]].forEach(([s, x]) => { g += `<circle cx="${x}" cy="235" r="23" class="dot2"/>` + t(x, 240, s, 't tb'); });
    [['D', 370], ['E', 445], ['F', 520]].forEach(([s, x]) => { g += `<circle cx="${x}" cy="235" r="23" class="dot3"/>` + t(x, 240, s, 't tb'); });
    g += t(155, 280, 'In-group · subordinates A, B, C', 't2 tb acct') + t(445, 280, 'Out-group · subordinates D, E, F', 't2 tb');
    g += box(30, 306, 540, 50, 'bx', 10);
    g += t(300, 326, 'What puts someone in the in-group: personal compatibility,', 't2');
    g += t(300, 343, 'subordinate competence and/or an extroverted personality', 't2');
    return W('0 0 600 366', g, 'Leader-member exchange: in-group and out-group');
  },

  transformational: () => {
    const rows = [
      ['Intellectual stimulation', 'New ideas and empowerment'],
      ['Inspirational motivation', 'Overcome resistance to change'],
      ['Individualized consideration', 'Motivate and encourage'],
      ['Idealized influence', 'Confidence in vision'],
    ];
    let g = t(135, 20, 'BEHAVIOUR', 't2 tb cap') + t(465, 20, 'ORGANISATIONAL RESULT', 't2 tb cap');
    rows.forEach(([a, b], i) => {
      const y = 34 + i * 64;
      g += box(20, y, 230, 46, 'acc', 10) + t(135, y + 28, a, 't tb');
      g += arrow(254, y + 23, 346, y + 23, 'lnb');
      g += box(350, y, 230, 46, 'bx', 10) + t(465, y + 28, b, 't');
    });
    return W('0 0 600 296', g, 'Transformational leadership behaviours and their organisational results');
  },

  'culture-onion': () => {
    let g = `<circle cx="200" cy="180" r="156" class="ring1"/><circle cx="200" cy="180" r="104" class="ring2"/><circle cx="200" cy="180" r="52" class="ring3"/>`;
    g += t(200, 52, 'Artefacts', 't tb') + t(200, 104, 'Values and norms', 't tb');
    g += t(200, 177, 'Basic', 't tb') + t(200, 194, 'assumptions', 't tb');
    const notes = [
      [52, 'Outer layer · observable culture', 'e.g. the Georgian architecture of', 'Edinburgh’s New Town'],
      [140, 'Middle layer · values and norms', 'invisible, but they shape', 'observable behaviour'],
      [228, 'Centre · basic assumptions', 'the deepest layer, reached by', 'unpeeling the onion'],
    ];
    notes.forEach(([y, a, b, c]) => { g += t(392, y, a, 't tb', 'start') + t(392, y + 18, b, 't2', 'start') + t(392, y + 34, c, 't2', 'start'); });
    g += line(356, 47, 386, 47, 'ln') + line(303, 135, 386, 135, 'ln') + line(252, 210, 386, 223, 'ln');
    return W('0 0 640 350', g, 'The onion model of national culture');
  },

  'culture-iceberg': () => {
    let g = `<rect x="0" y="112" width="640" height="320" class="sea"/>`;
    g += `<path d="M232,112 L262,58 L284,40 L300,22 L318,38 L342,64 L370,112 Z" class="ice"/>`;
    g += `<path d="M232,112 L370,112 L452,150 L476,230 L452,330 L392,394 L300,412 L210,392 L150,320 L132,228 L158,150 Z" class="ice ice--under"/>`;
    g += line(0, 112, 640, 112, 'water');
    g += t(301, 94, 'Artefacts', 't tb');
    g += t(300, 160, 'Language', 't tb') + t(300, 214, 'Behaviours / Norms', 't tb') + t(300, 268, 'Values', 't tb');
    g += t(300, 326, 'Basic assumptions', 't tb') + t(300, 346, 'human nature · relationships ·', 't2') + t(300, 362, 'reality and truth · nature', 't2');
    [[168, 197], [222, 251], [276, 309]].forEach(([a, b]) => { g += arrow(300, a, 300, b, 'ln', true); });
    g += t(486, 60, 'VISIBLE', 't2 tb cap', 'start') + t(486, 78, 'structures and processes', 't2', 'start');
    g += t(500, 200, 'INVISIBLE', 't2 tb cap', 'start') + t(500, 218, 'processes, below', 't2', 'start') + t(500, 234, 'the surface', 't2', 'start');
    return W('0 0 640 424', g, 'The three levels of organisational culture as an iceberg');
  },

  'attribution-funnel': () => {
    const items = ['Behaviours', 'Elements of identity', 'Perceived organization and structure', 'Perceived internal cause', 'Social experience'];
    let g = `<path d="M262,24 L430,108 L430,166 L262,250 Z" class="acc"/>`;
    items.forEach((s, i) => { g += box(14, 24 + i * 46, 236, 34, 'bx', 8) + t(132, 46 + i * 46, s, 't'); });
    g += t(338, 142, 'attributed to', 't2 tb acct');
    g += arrow(432, 137, 464, 137, 'lnb');
    g += box(468, 108, 120, 58, 'bx', 12) + t(528, 142, 'Personality', 't tb');
    return W('0 0 600 274', g, 'Behaviours attributed to personality');
  },

  eysenck: () => {
    const C = [320, 252], RX = 214, RY = 222;
    let g = `<circle cx="${C[0]}" cy="${C[1]}" r="150" class="ring2"/>`;
    g += line(C[0], 34, C[0], 470, 'ax') + line(112, C[1], 528, C[1], 'ax');
    g += t(C[0], 22, 'UNSTABLE', 't2 tb cap halo') + t(C[0], 490, 'STABLE', 't2 tb cap halo');
    g += t(14, C[1] + 4, 'INTROVERTED', 't2 tb cap halo', 'start') + t(626, C[1] + 4, 'EXTROVERTED', 't2 tb cap halo', 'end');
    const quads = [
      // [start angle (deg, maths convention), direction, traits listed from the vertical axis outwards]
      [90, 1, ['Moody', 'Anxious', 'Rigid', 'Sober', 'Pessimistic', 'Reserved', 'Unsociable', 'Quiet']],
      [90, -1, ['Touchy', 'Restless', 'Aggressive', 'Excitable', 'Changeable', 'Impulsive', 'Optimistic', 'Active']],
      [0, -1, ['Sociable', 'Outgoing', 'Talkative', 'Responsive', 'Easy going', 'Lively', 'Care-free', 'Leadership']],
      [180, 1, ['Passive', 'Careful', 'Thoughtful', 'Peaceful', 'Controlled', 'Reliable', 'Even-tempered', 'Calm']],
    ];
    quads.forEach(([a0, dir, traits]) => {
      traits.forEach((s, i) => {
        // even vertical spacing (27.5px) so labels never collide; x sits on an ellipse
        const top = a0 === 90;
        const dy = top ? 208 - i * 27.5 : 18 + i * 27.5;
        const side = top ? (dir === 1 ? -1 : 1) : (a0 === 0 ? 1 : -1);
        const dx = Math.max(52, RX * Math.sqrt(Math.max(0, 1 - (dy / RY) ** 2)));
        const x = C[0] + side * dx, y = top ? C[1] - dy : C[1] + dy;
        g += t(x.toFixed(1), (y + 4).toFixed(1), s, 't2', side > 0 ? 'start' : 'end');
      });
    });
    const names = [['Melancholic', -1, -1], ['Choleric', 1, -1], ['Phlegmatic', -1, 1], ['Sanguine', 1, 1]];
    names.forEach(([n, sx, sy]) => { g += t(C[0] + sx * 72, C[1] + sy * 72 + 5, n, 't tb acct'); });
    return W('0 0 640 502', g, "Eysenck's two major personality dimensions with the four temperaments");
  },

  jdr: () => {
    let g = box(20, 28, 190, 92, 'bx', 12) + t(115, 56, 'Job demands', 't tb') + t(115, 78, 'Mental · Emotional', 't2') + t(115, 96, 'Physical · etc.', 't2');
    g += box(20, 206, 190, 92, 'acc', 12) + t(115, 234, 'Job resources', 't tb acct') + t(115, 256, 'Support · Autonomy', 't2') + t(115, 274, 'Feedback · etc.', 't2');
    g += box(300, 44, 140, 60, 'bx', 12) + t(370, 79, 'Strain', 't tb');
    g += box(300, 222, 140, 60, 'acc', 12) + t(370, 257, 'Motivation', 't tb acct');
    g += box(510, 128, 116, 70, 'bx', 12) + t(568, 158, 'Organisational', 't tb') + t(568, 176, 'outcomes', 't tb');
    g += arrow(212, 74, 296, 74, 'lnb') + t(254, 66, '+', 't tb');
    g += arrow(212, 252, 296, 252, 'lnb') + t(254, 244, '+', 't tb');
    g += arrow(442, 82, 508, 142, 'ln') + t(484, 100, '−', 't tb');
    g += arrow(442, 244, 508, 186, 'ln') + t(484, 230, '+', 't tb');
    g += arrow(180, 204, 252, 82, 'ln dash', false, true) + t(170, 168, '− buffer', 't2 tb acct', 'end');
    g += arrow(186, 122, 252, 244, 'ln dash') + t(228, 150, '+ boost', 't2 tb', 'start');
    g += arrow(60, 124, 60, 202, 'ln', true);
    g += t(254, 26, 'health impairment', 't2') + t(254, 312, 'motivational process', 't2');
    return W('0 0 640 322', g, 'The Job Demands-Resources model');
  },
};

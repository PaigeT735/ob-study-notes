// Sanity checks for the notes: every file in src/config.js exists, every
// ::: block is closed, every figure id has a drawing, and no table row has
// the wrong number of cells.  Run with: npm run check
import { readFileSync, existsSync } from 'node:fs';
import { WEEKS } from '../src/config.js';

const figSrc = readFileSync(new URL('../src/figures.js', import.meta.url), 'utf8');
let problems = 0, files = 0, tables = 0, figures = 0;
const fail = (msg) => { problems++; console.error('✗', msg); };

for (const w of WEEKS) {
  for (const r of w.readings) {
    const path = new URL(`../${r.file}`, import.meta.url);
    if (!existsSync(path)) { fail(`Week ${w.n}: missing ${r.file}`); continue; }
    files++;
    const lines = readFileSync(path, 'utf8').split('\n');
    let open = null;
    lines.forEach((line, i) => {
      const m = line.match(/^:::(\w+)\s*(.*)$/);
      if (m) {
        if (open) fail(`${r.file}:${i + 1} block opened inside ${open}`);
        open = m[1];
        if (m[1] === 'figure') {
          figures++;
          const id = m[2].split('|')[0];
          if (!figSrc.includes(`'${id}':`) && !figSrc.includes(`  ${id}:`)) fail(`${r.file}:${i + 1} unknown figure "${id}"`);
        }
      } else if (line.trim() === ':::') {
        if (!open) fail(`${r.file}:${i + 1} stray :::`);
        open = null;
      }
    });
    if (open) fail(`${r.file}: block "${open}" never closed`);
    // table shape
    for (let i = 0; i < lines.length; i++) {
      if (/^\|.*\|\s*$/.test(lines[i]) && /^\|\s*-/.test(lines[i + 1] || '')) {
        tables++;
        const n = lines[i].split(/(?<!\\)\|/).length;
        for (let k = i + 2; k < lines.length && /^\|/.test(lines[k]); k++) {
          if (lines[k].split(/(?<!\\)\|/).length !== n) fail(`${r.file}:${k + 1} row has a different number of cells`);
        }
      }
    }
  }
}
console.log(`${files} note files across ${WEEKS.length} weeks · ${tables} tables · ${figures} figures`);
if (problems) { console.error(`${problems} problem(s) found`); process.exit(1); }
console.log('All notes look good.');

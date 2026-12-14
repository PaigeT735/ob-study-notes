# OB Study Notes

BUU22510 Organisational Behaviour (Trinity Business School) study notes, organised week by week. It is a static site with no build step, hosted on GitHub Pages.

## What's inside

| Tab | Notes |
| --- | --- |
| Week One | Bratton Ch. 1, Ch. 2 (pp. 49–54), Ch. 3 · Selznick (1948) · Bakker & Demerouti (2007) |
| Week Two | Bratton Ch. 5: Personality and self-identity |
| Week Three | Bratton Ch. 6: Perception and emotions · Ch. 7: Motivation |
| Week Four | Bratton Ch. 13: Organisational culture |
| Week Six | Lecture 4: Leadership (Bratton Ch. 12) |
| Week Seven | Bratton Ch. 9: Group and team dynamics · Ch. 10: Communication |
| Week Nine | Bratton Ch. 18: Organisational change |
| Week Ten | Bratton Ch. 16: Decision making, ethics, CSR and power |
| Week Eleven | Bratton Ch. 4: Class, gender, race and equality |
| Lecture Notes | Complete revision notes built from Graham's lecture recordings (notes/lectures/, converted from OB-Revision-Notes.pdf): every lecture, cross-lecture comparisons, glossary, gaps |
| Review | The condensed, last-hours version of the Exam Guide (notes/review/): every fact in tables and one-liners, with a 3-hour plan and "≠" trap lines |
| Exam Guide | One read-through revision page (notes/guide/): everything needed for the predicted topics, the discussion-board set and all the mocks, topic by topic in order of likelihood, with traps and a confusable-pairs sheet |
| MCQ Mocks | Predicted MCQ exams: what is likely to come up, three interactive 30-question mocks with explanations (src/mcq-data.js), the 68-question discussion-board set with model answers to every board question, two caption-based mocks built from Graham's recorded lectures (with how he teaches and ranked predictions), and game-day strategy |

Each week page has:

- the full notes for that week;
- a reading-progress line under the week tabs;
- a full page button (or press F) that hides the header and tabs; Esc or the floating button brings them back;
- a small bookmark on every tab: click it and it turns yellow, so you can mark tabs to come back to (saved in your browser);
- redrawn diagrams for the key figures;
- boxed case studies;
- warnings for gaps or errors in the source;
- "Additional context" tags.

Search covers every week. Press `/` to start searching.

## Editing

- The notes are plain Markdown files in `notes/week-XX/`. Edit them and refresh the page.
- The tabs and the order of readings are set in `src/config.js`. To move a reading to another week, move its entry there.
- House extensions to Markdown:
  - `:::case Case study|Title` … `:::` makes a boxed block. The other box types are `globalisation`, `reality`, `box`, `decision`, `bigpicture`, `outcomes`, `concepts` and `definition`.
  - `:::figure id|Caption` … `:::` inserts a diagram from `src/figures.js`.
- `npm run check` checks that:
  - every file exists;
  - every box is closed;
  - every figure exists;
  - every table row has the right number of cells.

## Run locally

```
npm run dev
```

Then open http://localhost:5173. The site must be served over HTTP; opening `index.html` directly as a file won't work.

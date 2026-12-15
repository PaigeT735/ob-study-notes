// Site configuration: every week tab and the notes inside it.
// To move a reading to a different week, move its entry (and, if you like,
// its file in notes/). Week numbers only drive the tab labels and URLs.

export const SITE = {
  code: 'BUU22510',
  name: 'Organisational Behaviour',
  short: 'OB',
  tagline: 'Study notes, week by week',
  textbook: 'Bratton, J. (2020) Work and Organizational Behaviour, 4th edn, Bloomsbury',
};

const NUMBER_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
  'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen'];
export const weekWord = (n) => NUMBER_WORDS[n] || String(n);

export const WEEKS = [
  {
    n: 1,
    accent: 'production',
    title: 'Foundations: work, organisations and how we study them',
    blurb: 'What OB is and why context matters, how gender shaped work, how we research organisations, Selznick on formal vs informal structure, and the Job Demands-Resources model.',
    readings: [
      { id: 'bratton-ch1', file: 'notes/week-01/01-bratton-ch1.md', kind: 'Textbook chapter', ref: 'Bratton Ch. 1', title: 'Introducing Contemporary Organizational Behaviour' },
      { id: 'bratton-ch2', file: 'notes/week-01/02-bratton-ch2.md', kind: 'Textbook chapter', ref: 'Bratton Ch. 2 (pp. 49–54)', title: 'Gender, Work–Life Balance, Summary and Case' },
      { id: 'bratton-ch3', file: 'notes/week-01/03-bratton-ch3.md', kind: 'Textbook chapter', ref: 'Bratton Ch. 3', title: 'Studying Work and Organizations' },
      { id: 'selznick-1948', file: 'notes/week-01/04-selznick-1948.md', kind: 'Journal article', ref: 'Selznick (1948)', title: 'Foundations of the Theory of Organization' },
      { id: 'bakker-demerouti-2007', file: 'notes/week-01/05-bakker-demerouti-2007.md', kind: 'Journal article', ref: 'Bakker & Demerouti (2007)', title: 'The Job Demands-Resources Model: State of the Art' },
    ],
  },
  {
    n: 2,
    accent: 'oligopoly',
    title: 'Personality and self-identity',
    blurb: 'What personality is, trait theories (Eysenck, the Big Five, MBTI), the Dark Triad, trait activation theory and the start of the psychodynamic approach.',
    readings: [
      { id: 'bratton-ch5', file: 'notes/week-02/01-bratton-ch5-personality.md', kind: 'Textbook chapter', ref: 'Bratton Ch. 5 (pp. 114–123)', title: 'Personality and Self-Identity' },
    ],
  },
  {
    n: 3,
    accent: 'consumer',
    title: 'Perception, emotions and motivation',
    blurb: 'How we select, organise and interpret information, perceptual biases and attribution, emotions and emotional intelligence, then the content, process and sociological theories of motivation.',
    readings: [
      { id: 'bratton-ch6', file: 'notes/week-03/01-bratton-ch6-perception-emotions.md', kind: 'Textbook chapter', ref: 'Bratton Ch. 6', title: 'Perception and Emotions' },
      { id: 'bratton-ch7', file: 'notes/week-03/02-bratton-ch7-motivation.md', kind: 'Textbook chapter', ref: 'Bratton Ch. 7', title: 'Motivation' },
    ],
  },
  {
    n: 4,
    accent: 'welfare',
    title: 'Organisational culture',
    blurb: 'National vs organisational culture, Hofstede and his critics, Schein’s three levels, managerialist vs critical perspectives, subcultures, gender and changing culture.',
    readings: [
      { id: 'bratton-ch13', file: 'notes/week-04/01-bratton-ch13-culture.md', kind: 'Textbook chapter', ref: 'Bratton Ch. 13', title: 'Organizational Culture' },
    ],
  },
  {
    n: 6,
    accent: 'monopoly',
    title: 'Leadership',
    blurb: 'Leadership vs management, Goleman’s six styles, trait, behavioural and contingency theories (Fiedler, Hersey-Blanchard, Path-Goal), LMX and transformational leadership.',
    readings: [
      { id: 'lecture-4-leadership', file: 'notes/week-06/01-lecture-4-leadership.md', kind: 'Lecture slides', ref: 'Lecture 4 · Bratton Ch. 12', title: 'Leadership' },
    ],
  },
  {
    n: 7,
    accent: 'competition',
    title: 'Teams and communication',
    blurb: 'Groups vs teams, group dynamics, Tuckman, norms, cohesiveness and groupthink, the paradoxes of teamwork; then perspectives on communication, rhetoric, dialogue, culture and gender.',
    readings: [
      { id: 'bratton-ch9', file: 'notes/week-07/01-bratton-ch9-teams.md', kind: 'Textbook chapter', ref: 'Bratton Ch. 9', title: 'Group and Team Dynamics' },
      { id: 'bratton-ch10', file: 'notes/week-07/02-bratton-ch10-communication.md', kind: 'Textbook chapter', ref: 'Bratton Ch. 10', title: 'Communication' },
    ],
  },
  {
    n: 9,
    accent: 'games',
    title: 'Organisational change',
    blurb: 'Types and drivers of change, innovation, resistance, and five change strategies: Lewin, Kotter, action learning, organisational development and engagement models.',
    readings: [
      { id: 'bratton-ch18', file: 'notes/week-09/01-bratton-ch18-change.md', kind: 'Textbook chapter', ref: 'Bratton Ch. 18', title: 'Organisational Change' },
    ],
  },
  {
    n: 10,
    accent: 'costs',
    title: 'Decision making, ethics, CSR and power',
    blurb: 'The rational model and its limits, biases and escalation of commitment, power and gender, three ethical theories, CSR and its critics, and five group decision techniques.',
    readings: [
      { id: 'bratton-ch16', file: 'notes/week-10/01-bratton-ch16-ethics-csr-power.md', kind: 'Textbook chapter', ref: 'Bratton Ch. 16', title: 'Ethics, CSR and Power' },
    ],
  },
  {
    n: 11,
    accent: 'general',
    title: 'Class, gender, race and equality',
    blurb: 'Equality vs equity, organisational justice, class and income inequality, intersectionality, the glass ceiling and sticky floor, race and ethnicity, disability, age and LGBTQ+.',
    readings: [
      { id: 'bratton-ch4', file: 'notes/week-11/01-bratton-ch4-class-gender-race.md', kind: 'Textbook chapter', ref: 'Bratton Ch. 4', title: 'Class, Gender, Race and Equality' },
    ],
  },
];

// The MCQ exam-prep tab: the predictions report and game-day strategy (notes),
// plus the three interactive mock exams in src/mcq-data.js.
export const MCQ = {
  accent: 'oligopoly',
  title: 'Predicted MCQ exams',
  blurb: 'What is likely to come up and why, three 30-question mock exams, a 68-question discussion-board set and two caption-based mocks built from Graham’s recorded lectures, all answerable here (click an option to check it and see the explanation). Plus model answers to every board question, how Graham teaches, and a game-day strategy for the paper MCQ.',
  readings: [
    { id: 'mcq-predictions', file: 'notes/mcq/01-predictions.md', kind: 'Exam intelligence', ref: 'Part 1', title: 'What is likely to come up, and why' },
    { id: 'mcq-strategy', file: 'notes/mcq/02-strategy.md', kind: 'Exam strategy', ref: 'Part 3', title: 'Game-day strategy for the paper MCQ' },
    { id: 'board-intro', file: 'notes/mcq/03-board-intro.md', kind: 'Discussion boards', ref: 'Board set', title: 'How the discussion-board set works' },
    { id: 'board-answers', file: 'notes/mcq/04-board-model-answers.md', kind: 'Discussion boards', ref: 'Board answers', title: 'Model answers to the board questions' },
    { id: 'cap-guide', file: 'notes/mcq/05-captions-guide.md', kind: 'Lecture captions', ref: 'Captions guide', title: 'How Graham teaches, and ranked topic predictions' },
    { id: 'cap-check', file: 'notes/mcq/06-captions-check.md', kind: 'Lecture captions', ref: 'Captions check', title: 'Quality check and how to use the caption mocks' },
  ],
};

// The Exam Guide tab: one read-through revision page covering everything the
// predictions, the discussion-board set and all the mocks test, topic by topic.
export const GUIDE = {
  accent: 'production',
  title: 'Exam Guide: everything you need to answer the MCQs',
  blurb: 'Every fact behind the predicted topics, the 68 discussion-board questions, Mocks 1–3 and Captions Mocks 2–3, written out topic by topic in order of how likely each topic is to come up. Each section ends with the traps the mocks use.',
  readings: [
    { id: 'guide-start', file: 'notes/guide/00-start-here.md', kind: 'Start here', ref: 'Start here', title: 'What this tab covers, and the topics in order' },
    { id: 'guide-leadership', file: 'notes/guide/01-leadership.md', kind: '95% likely', ref: 'Section 1', title: 'Leadership' },
    { id: 'guide-decisions', file: 'notes/guide/02-decisions-ethics.md', kind: '90% likely', ref: 'Section 2', title: 'Decision making and ethics' },
    { id: 'guide-power', file: 'notes/guide/03-power-politics-conflict.md', kind: '90% likely', ref: 'Section 3', title: 'Power, politics and conflict' },
    { id: 'guide-culture', file: 'notes/guide/04-culture.md', kind: '90% likely', ref: 'Section 4', title: 'Organisational and national culture' },
    { id: 'guide-motivation', file: 'notes/guide/05-motivation-learning.md', kind: '90% likely', ref: 'Section 5', title: 'Motivation and learning' },
    { id: 'guide-work', file: 'notes/guide/06-work-organisations-job-design.md', kind: '85% likely', ref: 'Section 6', title: 'Work, organisations, job design and well-being' },
    { id: 'guide-change', file: 'notes/guide/07-change.md', kind: '85% likely', ref: 'Section 7', title: 'Organisational change' },
    { id: 'guide-personality', file: 'notes/guide/08-personality-identity.md', kind: '75% likely', ref: 'Section 8', title: 'Personality and identity' },
    { id: 'guide-perception', file: 'notes/guide/09-perception-emotions.md', kind: '70% likely', ref: 'Section 9', title: 'Perception, emotions, justice and the psychological contract' },
    { id: 'guide-teams', file: 'notes/guide/10-teams-communication.md', kind: '45% likely', ref: 'Section 10', title: 'Teams and communication' },
    { id: 'guide-equality', file: 'notes/guide/11-equality-intersectionality.md', kind: '40–60% likely', ref: 'Section 11', title: 'Equality and intersectionality' },
    { id: 'guide-pairs', file: 'notes/guide/12-confusable-pairs.md', kind: 'Last-minute sheet', ref: 'Section 12', title: 'Confusable pairs' },
  ],
};

// The Lecture Notes tab: complete revision notes built from Graham's lecture recordings
// (OB-Revision-Notes.pdf, converted to notes/lectures/). Nothing omitted.
export const LECTURES = {
  accent: 'games',
  title: 'Lecture notes: what Graham said, lecture by lecture',
  blurb: 'Complete revision notes built from the recordings of Lectures 1, 2, 3, 4, 6, 8 and 9: Graham’s own definitions, lists, examples and emphasis (★), with cross-lecture comparison tables, a glossary of terms and theorists, and the gaps flagged. Lectures 5, 7 and 10 had no recording.',
  readings: [
    { id: 'lec-overview', file: 'notes/lectures/00-overview.md', kind: 'Start here', ref: 'Overview', title: 'How to use these notes, exam format, module map' },
    { id: 'lec-1', file: 'notes/lectures/01-lecture-1.md', kind: 'Week 1', ref: 'Lecture 1', title: 'Foundations of work and organisations' },
    { id: 'lec-2', file: 'notes/lectures/02-lecture-2.md', kind: 'Week 2', ref: 'Lecture 2', title: 'Personality, identity, perceptions and emotions' },
    { id: 'lec-3', file: 'notes/lectures/03-lecture-3.md', kind: 'Week 3', ref: 'Lecture 3', title: 'Motivation and learning' },
    { id: 'lec-4', file: 'notes/lectures/04-lecture-4.md', kind: 'Week 4', ref: 'Lecture 4', title: 'Leadership in organisations' },
    { id: 'lec-5', file: 'notes/lectures/05-lecture-5.md', kind: 'No recording', ref: 'Lecture 5', title: 'No recording available' },
    { id: 'lec-6', file: 'notes/lectures/06-lecture-6.md', kind: 'Week 6', ref: 'Lecture 6', title: 'Organisational culture' },
    { id: 'lec-7', file: 'notes/lectures/07-lecture-7.md', kind: 'No recording', ref: 'Lecture 7', title: 'Groups and teams: no usable recording' },
    { id: 'lec-8', file: 'notes/lectures/08-lecture-8.md', kind: 'Week 8', ref: 'Lecture 8', title: 'Organisational change' },
    { id: 'lec-9', file: 'notes/lectures/09-lecture-9.md', kind: 'Week 9', ref: 'Lecture 9', title: 'Decision-making, ethics, power, politics and conflict' },
    { id: 'lec-10', file: 'notes/lectures/10-lecture-10.md', kind: 'No recording', ref: 'Lecture 10', title: 'No recording available' },
    { id: 'lec-compare', file: 'notes/lectures/11-cross-lecture.md', kind: 'Summary', ref: 'Comparisons', title: 'Cross-lecture comparisons and summary' },
    { id: 'lec-glossary', file: 'notes/lectures/12-glossary.md', kind: 'Glossary', ref: 'Glossary', title: 'Key terms, theorists A–Z, examples Graham used' },
    { id: 'lec-gaps', file: 'notes/lectures/13-gaps.md', kind: 'Appendix', ref: 'Gaps', title: 'Gaps and unclear points flagged' },
  ],
};

// The Review tab: the condensed, last-hours version of the Exam Guide.
export const REVIEW = {
  accent: 'welfare',
  title: 'Final review: the whole module, condensed',
  blurb: 'Everything in the Exam Guide, cut down to tables and one-line points for the hours before the exam: every fact the predictions, the discussion-board set and all the mocks test, most likely topics first. "≠" lines are the traps.',
  readings: [
    { id: 'review-plan', file: 'notes/review/00-plan.md', kind: 'Start here', ref: 'Start here', title: 'Your 3 hours, and the exam' },
    { id: 'review-leadership', file: 'notes/review/01-leadership.md', kind: '95% likely', ref: 'Section 1', title: 'Leadership' },
    { id: 'review-decisions', file: 'notes/review/02-decisions-ethics.md', kind: '90% likely', ref: 'Section 2', title: 'Decisions and ethics' },
    { id: 'review-power', file: 'notes/review/03-power-politics-conflict.md', kind: '90% likely', ref: 'Section 3', title: 'Power, politics and conflict' },
    { id: 'review-culture', file: 'notes/review/04-culture.md', kind: '90% likely', ref: 'Section 4', title: 'Culture' },
    { id: 'review-motivation', file: 'notes/review/05-motivation-learning.md', kind: '90% likely', ref: 'Section 5', title: 'Motivation and learning' },
    { id: 'review-work', file: 'notes/review/06-work-organisations.md', kind: '85% likely', ref: 'Section 6', title: 'Work, organisations and job design' },
    { id: 'review-change', file: 'notes/review/07-change.md', kind: '85% likely', ref: 'Section 7', title: 'Change' },
    { id: 'review-personality', file: 'notes/review/08-personality.md', kind: '75% likely', ref: 'Section 8', title: 'Personality and identity' },
    { id: 'review-perception', file: 'notes/review/09-perception.md', kind: '70% likely', ref: 'Section 9', title: 'Perception, emotions and justice' },
    { id: 'review-teams', file: 'notes/review/10-teams-equality.md', kind: '40–60% likely', ref: 'Section 10', title: 'Teams, communication, equality' },
    { id: 'review-who', file: 'notes/review/11-who-said-what.md', kind: 'Quick sheet', ref: 'Who said what', title: 'Every theorist and what they said' },
  ],
};

export const findWeek = (n) => WEEKS.find((w) => w.n === Number(n));
export const ALL_READINGS = WEEKS.flatMap((w) => w.readings.map((r) => ({ ...r, week: w.n })));

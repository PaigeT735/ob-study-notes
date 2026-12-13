// The three predicted MCQ mocks from "OB (BUU22510) predicted MCQ exams" (12 December 2026).
// Questions, options, answers and explanations are copied word for word from that document.
// answer is the index of the correct option (0 = A, 1 = B, 2 = C, 3 = D).

export const MOCKS = [
  {
    "id": "mock-1",
    "label": "Mock 1",
    "title": "The most likely exam",
    "source": "Part 2: Mock 1, the most likely exam",
    "intro": "30 questions · about 45 minutes · one best answer per question. The answer key comes straight after the last question, so don't scroll past Q30 until you've finished.",
    "score": "Scoring guide: 25+ is a strong position. 20–24: revise the topics you missed. Under 20: go back to the leadership slides and Ch. 7 first.",
    "questions": [
      {
        "n": 1,
        "stem": "In BUU22510 and Bratton, leadership is best described as:",
        "list": [],
        "options": [
          "The formal right to make certain decisions, which produces obedience because it is legitimate",
          "A social influence process of persuasion, in which a leader exerts influence in the organizational context",
          "The ability to hire, fire and reward subordinates",
          "The cycle of planning, organizing, directing and controlling"
        ],
        "answer": 1,
        "explain": [
          "The lecture defines leadership as \"a social influence process of persuasion; a leader exerts influence in the organizational context\".",
          "Most tempting wrong answer: A. That describes authority, which the slides say leadership is distinct from: authority produces obedience because it is legitimated.",
          "D is Fayol's management cycle. (Lecture 4, slides 7–9.)"
        ]
      },
      {
        "n": 2,
        "stem": "The lecture concluded that trait theories of leadership:",
        "list": [],
        "options": [
          "Predict leader emergence better than they predict leader effectiveness",
          "Are most useful for measuring follower readiness",
          "Predict leader effectiveness better than they predict leader emergence",
          "Became redundant once the Big Five framework was developed"
        ],
        "answer": 0,
        "explain": [
          "The slide reads: \"Traits can predict leadership, but they are better at predicting leader emergence than effectiveness.\"",
          "Tempting: C, which reverses the claim.",
          "D is wrong: the slide says traits weren't useful until they were matched with the Big Five. (Lecture 4, trait theories slide.)"
        ]
      },
      {
        "n": 3,
        "stem": "The Ohio State studies identified which two dimensions of leader behaviour?",
        "list": [],
        "options": [
          "Employee-oriented and production-oriented",
          "Concern for people and concern for production",
          "Task structure and position power",
          "Initiating structure and consideration"
        ],
        "answer": 3,
        "explain": [
          "Ohio State: initiating structure (defining and structuring roles) and consideration (trust and respect).",
          "Tempting: A, the Michigan studies' labels.",
          "B is the Managerial Grid's axes.",
          "C names two of Fiedler's situational factors. (Lecture 4, behavioural studies slide.)"
        ]
      },
      {
        "n": 4,
        "stem": "A key assumption of Fiedler's contingency model is that:",
        "list": [],
        "options": [
          "A leader's style, revealed by the LPC questionnaire, is fixed, so the leader or the situation must be changed to get a match",
          "Leaders should adjust their style as followers become more able and willing",
          "Leaders can move between directive, supportive, participative and achievement-oriented behaviour",
          "Effective leadership behaviours can be identified and taught to anyone"
        ],
        "answer": 0,
        "explain": [
          "Fiedler assumes style is fixed (measured by LPC). So you either change the leader or change the situation.",
          "Tempting: B, which is Hersey-Blanchard's flexible-style assumption. That contrast is a favourite exam trap.",
          "C is Path-Goal; D is behavioural theory. (Lecture 4, Fiedler slides.)"
        ]
      },
      {
        "n": 5,
        "stem": "Sinead takes over a call centre team. Relations with the team are poor, the work is unstructured and ambiguous, and she has little power to reward or discipline. Under Fiedler's model, which leader is likely to perform best?",
        "list": [],
        "options": [
          "A relationship-oriented (high-LPC) leader",
          "A leader who delegates, because the followers are able and willing",
          "Task- and relationship-oriented leaders would perform equally well",
          "A task-oriented (low-LPC) leader"
        ],
        "answer": 3,
        "explain": [
          "Poor relations, low task structure and weak position power is category VIII, the most unfavourable situation.",
          "Task-oriented leaders perform best at both extremes (very favourable and very unfavourable).",
          "Tempting: A. Relationship-oriented leaders peak only in the moderate middle. B borrows Hersey-Blanchard language. (Lecture 4, Fiedler graph.)"
        ]
      },
      {
        "n": 6,
        "stem": "Under Hersey and Blanchard's situational leadership model, followers who are able but unwilling or insecure call for:",
        "list": [],
        "options": [
          "Telling (high task, low relationship)",
          "Selling (high task, high relationship)",
          "Participating (low task, high relationship)",
          "Delegating (low task, low relationship)"
        ],
        "answer": 2,
        "explain": [
          "Able but unwilling or insecure calls for participating: high relationship, low task.",
          "Tempting: B (selling), which is for followers who are unable but willing. Remember: ability decides the task level; willingness decides the relationship level. (Lecture 4, Hersey-Blanchard grid.)"
        ]
      },
      {
        "n": 7,
        "stem": "House's Path-Goal theory builds on the Ohio State studies and on which theory of motivation?",
        "list": [],
        "options": [
          "Vroom's expectancy theory",
          "Locke's goal-setting theory",
          "Maslow's hierarchy of needs",
          "Adams' equity theory"
        ],
        "answer": 0,
        "explain": [
          "The slide says Path-Goal \"builds from the Ohio State studies and the expectancy theory of motivation\".",
          "Leaders clarify the path to valued goals, which raises expectancy and instrumentality.",
          "Tempting: B (goal-setting), because of the word \"goal\". (Lecture 4, Path-Goal slides.)"
        ]
      },
      {
        "n": 8,
        "stem": "Leader-Member Exchange (LMX) theory proposes that:",
        "list": [],
        "options": [
          "Because of time pressures, leaders form a special relationship with a small \"in-group\" early on, giving it more trust, time and attention than the \"out-group\"",
          "Leaders treat all followers the same, which is why their style can be measured",
          "Situational factors such as a strict bureaucracy can make a leader unnecessary",
          "Leaders share power by acting as coaches, which increases their own control"
        ],
        "answer": 0,
        "explain": [
          "LMX: time pressure leads leaders to form an in-group that gets more \"exchanges\", picked early in the relationship.",
          "Tempting: C, which is substitutes for leadership.",
          "D is distributed leadership. (Lecture 4, LMX slides.)"
        ]
      },
      {
        "n": 9,
        "stem": "A manager \"re-examines critical assumptions, encourages followers not to think like her, and is willing to entertain seemingly foolish ideas.\" Which component of transformational leadership is this?",
        "list": [],
        "options": [
          "Idealized influence (attributes)",
          "Intellectual stimulation",
          "Inspirational motivation",
          "Individualized consideration"
        ],
        "answer": 1,
        "explain": [
          "These are the listed behavioural indicators of intellectual stimulation.",
          "Tempting: C (inspirational motivation), which is about an optimistic, attainable vision and raising expectations, not challenging assumptions. (Lecture 4, transformational leadership slides.)"
        ]
      },
      {
        "n": 10,
        "stem": "Which of the following is a process theory of motivation (Bratton, Table 7.1)?",
        "list": [],
        "options": [
          "Herzberg's two-factor theory",
          "Adams' equity theory",
          "McClelland's theory of needs",
          "McGregor's Theory X and Theory Y"
        ],
        "answer": 1,
        "explain": [
          "Table 7.1 lists the process theories as equity (Adams), expectancy (Vroom, Porter, Lawler) and goal-setting (Locke).",
          "Tempting: D (McGregor), which feels like it is about managers' choices but is classified as a content theory. A and C are content theories. (Ch. 7, Table 7.1.)"
        ]
      },
      {
        "n": 11,
        "stem": "How does Alderfer's ERG theory differ from Maslow's hierarchy?",
        "list": [],
        "options": [
          "ERG has five levels of need rather than three",
          "ERG holds that self-actualization is the only insatiable need",
          "ERG allows needs to be active at the same time, with people moving in both directions along a continuum",
          "ERG requires lower-order needs to be fully satisfied before higher needs motivate"
        ],
        "answer": 2,
        "explain": [
          "Alderfer: needs can be activated simultaneously, on a continuum with movement in both directions. Growth needs become more important when satisfied.",
          "Tempting: D, which is Maslow's step-by-step progression.",
          "A is reversed: ERG has three needs (existence, relatedness, growth). (Ch. 7.)"
        ]
      },
      {
        "n": 12,
        "stem": "In Herzberg's two-factor theory, hygiene factors are:",
        "list": [],
        "options": [
          "Extrinsic to the work itself, such as pay, working conditions and interpersonal relationships",
          "Intrinsic to the job content, such as the potential for growth",
          "The main source of job satisfaction and motivation",
          "The needs for achievement, power and affiliation"
        ],
        "answer": 0,
        "explain": [
          "Hygiene factors are extrinsic (context): pay, conditions, relationships. Motivators are intrinsic (content).",
          "Tempting: C. Hygiene factors mainly prevent dissatisfaction.",
          "D is McClelland. (Ch. 7.)"
        ]
      },
      {
        "n": 13,
        "stem": "Using Vroom's formula (Effort = E × Σ I × V), what is the motivational force for an employee with the following?",
        "list": [
          "Expectancy (E→P) = 0.5",
          "Pay rise: instrumentality 0.8, valence +5",
          "Promotion: instrumentality 0.4, valence +10",
          "Job stress: instrumentality 0.5, valence −4"
        ],
        "options": [
          "8.0",
          "6.0",
          "3.0",
          "4.0"
        ],
        "answer": 2,
        "explain": [
          "Calculation: (0.8 × 5) + (0.4 × 10) + (0.5 × −4) = 4 + 4 − 2 = 6. Then 0.5 × 6 = 3.0.",
          "Tempting: B (6.0), which forgets to multiply by expectancy.",
          "D (4.0) ignores the negative valence. A (8.0) does both. Same method as Bratton's Amir example (Figure 7.3). (Ch. 7.)"
        ]
      },
      {
        "n": 14,
        "stem": "Which of the following is not one of the assumptions of Locke's goal-setting theory, as given in Bratton?",
        "list": [],
        "options": [
          "Challenging goals produce higher performance than less challenging goals",
          "Specific, challenging goals beat vague goals such as \"do your best\"",
          "Goal-setting with feedback beats goal-setting alone",
          "Goals set by management alone produce higher performance than goals set with employee participation"
        ],
        "answer": 3,
        "explain": [
          "Bratton's fourth assumption is the opposite: participation in goal-setting produces higher performance than no participation.",
          "Tempting: B, which is genuinely an assumption (specific goals beat \"do your best\"). (Ch. 7, goal-setting.)"
        ]
      },
      {
        "n": 15,
        "stem": "In the research cited by Bratton, which Big Five dimension was \"the best predictor of task performance, citizenship and counterproductive work behaviour\"?",
        "list": [],
        "options": [
          "Extroversion",
          "Conscientiousness",
          "Openness",
          "Agreeableness"
        ],
        "answer": 1,
        "explain": [
          "Bowling and Hershcovis (2017): conscientiousness is the best predictor.",
          "Tempting: A. Extroversion links more to leadership emergence (the sanguine quadrant). (Ch. 5, Big Five.)"
        ]
      },
      {
        "n": 16,
        "stem": "Trait activation theory (TAT) predicts that:",
        "list": [],
        "options": [
          "Individuals express their traits when the context or situation gives trait-relevant cues",
          "Personality is fixed by adulthood, so situations have little effect on behaviour",
          "Personality comes from the dynamic interplay of unconscious inner forces",
          "People can be assigned to one of sixteen stable personality types"
        ],
        "answer": 0,
        "explain": [
          "TAT says some contexts activate a trait more than others (Tett et al., 2013). For example, a supportive culture brings out pro-social behaviour.",
          "Tempting: B. Bratton stresses that personality and the situation both matter.",
          "C is psychodynamic (Freud); D is the MBTI. (Ch. 5, Personality and context.)"
        ]
      },
      {
        "n": 17,
        "stem": "Your colleague misses a deadline and you conclude he is disorganised; when you miss one, you blame unavoidable constraints. This is:",
        "list": [],
        "options": [
          "The halo effect",
          "A self-fulfilling prophecy",
          "The fundamental attribution error",
          "The recency effect"
        ],
        "answer": 2,
        "explain": [
          "The fundamental attribution error: internal explanations for others, external for ourselves.",
          "Tempting: A, but the halo effect is a general impression built on one characteristic, not an explanation of causes. (Ch. 6.)"
        ]
      },
      {
        "n": 18,
        "stem": "An interviewer learns early that a candidate went to Eton and then rates him highly on teamwork, numeracy and integrity, despite little evidence on those criteria. Which perceptual error best fits?",
        "list": [],
        "options": [
          "Stereotyping",
          "The horns effect",
          "The primacy effect",
          "The halo effect"
        ],
        "answer": 3,
        "explain": [
          "A halo effect: a positive general impression based on a single characteristic. Bratton's own example is attending Eton.",
          "Tempting: C (primacy). Primacy is about first information dominating. Here the error is generalising from one attribute to all criteria. (Ch. 6, Table of perceptual biases.)"
        ]
      },
      {
        "n": 19,
        "stem": "After being shortlisted but not appointed, Aoife concludes: \"I'm just not intelligent enough for jobs like that.\" In attribution terms, this is:",
        "list": [],
        "options": [
          "Internal and changeable",
          "Internal and stable",
          "External and stable",
          "External and changeable"
        ],
        "answer": 1,
        "explain": [
          "\"Not intelligent enough\" is about the person (internal) and seen as fixed (stable). It leads to applying only for less challenging jobs.",
          "Tempting: A, which would be \"I didn't prepare enough\" (internal, changeable). (Ch. 6, attribution worked example.)"
        ]
      },
      {
        "n": 20,
        "stem": "Cian is disappointed not to be promoted, but accepts the decision because the criteria were published, every candidate was assessed by the same panel, and he got feedback. His acceptance mainly reflects:",
        "list": [],
        "options": [
          "Procedural justice",
          "Distributive justice",
          "Equity theory's overpayment inequity",
          "A breach of the psychological contract"
        ],
        "answer": 0,
        "explain": [
          "Procedural justice is the fairness of the procedures. People \"may accept a personally disappointing outcome if the procedure was seen as equitable\".",
          "Tempting: B. Distributive justice concerns the outcome, which Cian is unhappy with. (Ch. 6; Ch. 4 adds informational and interactional justice.)"
        ]
      },
      {
        "n": 21,
        "stem": "In Schein's model, which level of organizational culture is invisible, unconscious, taken for granted and highly resistant to change?",
        "list": [],
        "options": [
          "Artefacts",
          "Espoused values",
          "Basic assumptions",
          "Organizational climate"
        ],
        "answer": 2,
        "explain": [
          "Basic assumptions are \"the essence of culture\" (Schein, 2017).",
          "Tempting: B. Values are invisible too, but they can be espoused consciously.",
          "D (climate) is the tangible, measurable side and is not one of Schein's levels. (Ch. 13.)"
        ]
      },
      {
        "n": 22,
        "stem": "The managerialist (functionalist) perspective on organizational culture holds that:",
        "list": [],
        "options": [
          "An organization is a culture, built through members' everyday symbolic interaction",
          "Culture is a variable that an organization has, which senior managers can produce and shape",
          "Culture is fragmented by conflict over scarce resources",
          "Culture mainly reproduces sexual inequality"
        ],
        "answer": 1,
        "explain": [
          "Managerialist/functionalist: culture is a variable the organization has (Smircich, 1983), shaped from the top (Durkheim's integration view).",
          "Tempting: A, which is the symbolic-interactionist (critical) \"is\" view.",
          "C is the conflict perspective; D is the feminist perspective. (Ch. 13, Table 13.3.)"
        ]
      },
      {
        "n": 23,
        "stem": "In Kotter's eight-stage model, mapped onto Lewin's three stages, \"anchor new approaches in the culture\" corresponds to:",
        "list": [],
        "options": [
          "Unfreezing",
          "Movement",
          "Force-field analysis",
          "Refreezing"
        ],
        "answer": 3,
        "explain": [
          "Kotter's stages map onto Lewin like this: 1–4 = unfreezing, 5–7 = movement, 8 (anchor in the culture) = refreezing.",
          "Tempting: B, but anchoring is about making the change endure. (Ch. 18.)"
        ]
      },
      {
        "n": 24,
        "stem": "Beckhard and Harris distinguish transitional from transformational change. Transformational change:",
        "list": [],
        "options": [
          "Questions prevailing assumptions and values, and changes the mission, structure, technology and culture, usually driven from the top",
          "Uses existing capabilities to manage incremental movement to a new state",
          "Is ongoing, evolving and cumulative",
          "Is gradual and mostly unplanned by top management"
        ],
        "answer": 0,
        "explain": [
          "Transformational change questions assumptions and values, and modifies mission, structure, technology and culture, top-down.",
          "Tempting: B, which is the definition of transitional change.",
          "C is continuous change (Weick and Quinn); D is evolutionary change (Burke). (Ch. 18.)"
        ]
      },
      {
        "n": 25,
        "stem": "According to Bakker and Demerouti's Job Demands-Resources (JD-R) model:",
        "list": [],
        "options": [
          "Only job control (autonomy) can buffer the effects of job demands",
          "Job strain results mainly from an imbalance between effort and reward",
          "Job resources can buffer the effect of job demands on strain, and they matter most for engagement when demands are high",
          "Job demands lead to a motivational process that ends in engagement"
        ],
        "answer": 2,
        "explain": [
          "JD-R: resources buffer the effect of demands on strain, and they gain salience when demands are high (e.g. the Finnish dentists and teachers studies).",
          "Tempting: A, which is the narrower demand-control model (Karasek).",
          "B is the effort-reward imbalance model (Siegrist).",
          "D is reversed: demands drive the health-impairment process; resources drive the motivational process. (Bakker & Demerouti, 2007.)"
        ]
      },
      {
        "n": 26,
        "stem": "Simon's concept of bounded rationality means decision makers:",
        "list": [],
        "options": [
          "Always pick the optimal option once enough data is collected",
          "Have imperfect information and limited processing capacity, so they satisfice rather than maximize",
          "Become more committed to a losing course of action",
          "Make decisions as solutions are dumped into a \"garbage can\""
        ],
        "answer": 1,
        "explain": [
          "Bounded rationality: imperfect information and limited capacity, so people satisfice (Simon).",
          "Tempting: C. Escalation of commitment is one of the four limits on rationality, not the definition.",
          "D is the garbage-can model (Cohen et al., 1972). (Ch. 16.)"
        ]
      },
      {
        "n": 27,
        "stem": "Which ethical framework judges a decision solely by its consequences, guided by \"the greatest good for the greatest number\"?",
        "list": [],
        "options": [
          "Deontology",
          "Virtue ethics",
          "Corporate social responsibility",
          "Utilitarianism"
        ],
        "answer": 3,
        "explain": [
          "Utilitarianism, also called consequentialism, judges by outcomes.",
          "Tempting: A. Deontology judges by duty and rules: the motive matters more than the outcome. (Ch. 16.)"
        ]
      },
      {
        "n": 28,
        "stem": "Janis's concept of groupthink is best defined as:",
        "list": [],
        "options": [
          "A psychological drive for consensus at any cost, which suppresses dissent and the evaluation of alternatives in cohesive decision-making groups",
          "Members putting in less effort when working in a group",
          "The unwritten rules that specify appropriate behaviour in a group",
          "Long periods of inertia broken by bursts of activity at the midpoint of a project"
        ],
        "answer": 0,
        "explain": [
          "Janis (1972): consensus at any cost in cohesive groups. It comes from an illusion of invulnerability, belief in the group's morality, and peer pressure.",
          "Tempting: C, which defines group norms.",
          "D is punctuated equilibrium (Gersick). (Ch. 9; repeated in Ch. 16.)"
        ]
      },
      {
        "n": 29,
        "stem": "In Tuckman and Jensen's model, the stage where members compete for positions, conflict arises and alliances form is:",
        "list": [],
        "options": [
          "Forming",
          "Norming",
          "Storming",
          "Performing"
        ],
        "answer": 2,
        "explain": [
          "Storming: competing for positions, conflict, alliances. The leader must facilitate dialogue.",
          "Tempting: B. In norming, members accept differences and cooperate. (Ch. 9, Figure 9.4.)"
        ]
      },
      {
        "n": 30,
        "stem": "Women in paid work in numbers equal to men, yet heavily clustered in low-paid, low-prestige jobs with little chance of advancement, illustrates:",
        "list": [],
        "options": [
          "The glass ceiling",
          "The sticky floor",
          "Institutional racism",
          "Intersectionality"
        ],
        "answer": 1,
        "explain": [
          "The sticky floor: women \"glued\" to low-paid, low-prestige jobs.",
          "Tempting: A. The glass ceiling is exclusion from top jobs despite equal or better qualifications. The scenario is about the bottom of the hierarchy. (Ch. 4.)"
        ]
      }
    ]
  },
  {
    "id": "mock-2",
    "label": "Mock 2",
    "title": "The comprehensive exam",
    "source": "Mock 2: the comprehensive exam",
    "intro": "30 questions · about 45 minutes. This one covers the whole module, including the foundation chapters, Selznick, teams, communication and equality. The answer key follows Q30.",
    "score": null,
    "questions": [
      {
        "n": 1,
        "stem": "Bratton defines organizational behaviour as:",
        "list": [],
        "options": [
          "The study of how managers plan, organize, direct and control",
          "The branch of psychology concerned with differences in individual personality",
          "A multidisciplinary field concerned with the systematic study of formal organizations, the behaviour of people within them, and the important features of their social context",
          "The study of how markets allocate labour between firms"
        ],
        "answer": 2,
        "explain": [
          "Bratton's definition: a multidisciplinary field that studies formal organizations, people's behaviour within them, and their social context.",
          "Tempting: A, which is Fayol's management cycle (management, not OB).",
          "B is too narrow. Bratton stresses psychology, sociology and anthropology. (Ch. 1.)"
        ]
      },
      {
        "n": 2,
        "stem": "In STEPLE analysis, which category does Bratton use for emission standards?",
        "list": [],
        "options": [
          "Ecology",
          "Economics",
          "Legal",
          "Social"
        ],
        "answer": 0,
        "explain": [
          "Bratton's list: Ecology covers emission standards; Legal covers legislation.",
          "Tempting: C (Legal), because standards are often enforced by law. But Bratton files emission standards under Ecology. (Ch. 1 and Ch. 18, external forces.)"
        ]
      },
      {
        "n": 3,
        "stem": "In Mintzberg's classification, \"disturbance handler\" is one of the manager's:",
        "list": [],
        "options": [
          "Interpersonal roles",
          "Informational roles",
          "Liaison roles",
          "Decisional roles"
        ],
        "answer": 3,
        "explain": [
          "The decisional roles are entrepreneur, disturbance handler, resource allocator and negotiator.",
          "Tempting: C. Liaison is one of the interpersonal roles (figurehead, leader, liaison).",
          "The informational roles are monitor, disseminator and spokesperson. (Ch. 1.)"
        ]
      },
      {
        "n": 4,
        "stem": "Which of the following is not one of the spheres in Marx's theory of alienation?",
        "list": [],
        "options": [
          "Alienation from the product of labour",
          "Alienation from productive activity",
          "Alienation from the human species",
          "Alienation caused by a loss of shared values and sense of purpose in society"
        ],
        "answer": 3,
        "explain": [
          "A loss of shared values and sense of purpose is Durkheim's anomie.",
          "A to C are Marx's spheres; the fourth is alienation from fellow workers and others.",
          "Tempting: C, which sounds abstract but is genuine Marx (estrangement from species-being, linked to the \"cash nexus\"). (Ch. 3; review question 1 contrasts alienation and anomie.)"
        ]
      },
      {
        "n": 5,
        "stem": "Durkheim's term for the social cohesion of industrial societies, where people do very specialized tasks and are united by mutual dependence, is:",
        "list": [],
        "options": [
          "Mechanical solidarity",
          "Organic solidarity",
          "Anomie",
          "Rationalization"
        ],
        "answer": 1,
        "explain": [
          "Organic solidarity belongs to industrial societies: specialization and interdependence.",
          "Tempting: A. Mechanical solidarity belongs to pre-industrial societies: little division of labour, shared values. (Ch. 3.)"
        ]
      },
      {
        "n": 6,
        "stem": "\"A theory of knowledge; a standpoint on what should pass as acceptable knowledge\" defines:",
        "list": [],
        "options": [
          "Epistemology",
          "Ontology",
          "Positivism",
          "Verstehen"
        ],
        "answer": 0,
        "explain": [
          "Epistemology is about what counts as knowledge.",
          "Tempting: B. Ontology is about the nature of social reality: are organizations objective entities or social constructions?",
          "Positivism is one epistemological position. Verstehen is Weber's \"human understanding\". (Ch. 3.)"
        ]
      },
      {
        "n": 7,
        "stem": "Selznick (1948) defines cooptation as:",
        "list": [],
        "options": [
          "Delegating tasks to agents whose interests then diverge from the organization's goals",
          "The informal ties of sentiment that support formal authority in day-to-day work",
          "Absorbing new elements into the leadership or policy-making structure of an organization as a way of averting threats to its stability or existence",
          "Replacing informal structures with formal rules to improve rational coordination"
        ],
        "answer": 2,
        "explain": [
          "This is Selznick's definition word for word. He calls cooptation \"a defensive mechanism\".",
          "Tempting: A, which describes the hazard of delegation (recalcitrance), a separate idea in the same article.",
          "B describes the stability of informal relations, one of his imperatives. (Selznick, 1948.)"
        ]
      },
      {
        "n": 8,
        "stem": "Selznick's frame of reference treats formal organizations as:",
        "list": [],
        "options": [
          "Rationally ordered instruments that are fully explained by their formal structure",
          "Cooperative systems and adaptive social structures, made up of interacting individuals, sub-groups and both informal and formal relationships",
          "Ideal-type bureaucracies with no informal structure",
          "Arenas of class conflict over the labour process"
        ],
        "answer": 1,
        "explain": [
          "Selznick's first concept: cooperative systems and adaptive social structures, with informal plus formal relationships.",
          "Tempting: A. That is the view he criticises: the formal structure alone can't explain organizations, because people interact \"as wholes\", not just through formal roles. (Selznick, 1948.)"
        ]
      },
      {
        "n": 9,
        "stem": "The nomothetic approach to individual differences:",
        "list": [],
        "options": [
          "Seeks relationships between variables across many cases, and focuses on personality (how we appear to others)",
          "Seeks to explain relationships within one particular case, and focuses on self-concept",
          "Rejects measurement in favour of psychoanalysis",
          "Studies how identity is shaped only by social class"
        ],
        "answer": 0,
        "explain": [
          "Nomothetic means across many cases, focused on personality (the public self).",
          "Tempting: B, which is the idiographic approach (a particular case, focused on self-concept, the private self). (Ch. 5, Figure 5.1.)"
        ]
      },
      {
        "n": 10,
        "stem": "On Eysenck's two main dimensions, a stable extrovert (carefree, lively, likely to seek leadership roles) falls in which of Galen's quadrants?",
        "list": [],
        "options": [
          "Melancholic",
          "Choleric",
          "Phlegmatic",
          "Sanguine"
        ],
        "answer": 3,
        "explain": [
          "Stable extrovert = sanguine, the leaders' quadrant.",
          "Tempting: B. Choleric is the unstable extrovert (touchy, aggressive), linked to criminality.",
          "Melancholic = unstable introvert; phlegmatic = stable introvert. (Ch. 5, Figure 5.3.)"
        ]
      },
      {
        "n": 11,
        "stem": "Which of the following is not part of the Dark Triad?",
        "list": [],
        "options": [
          "Machiavellianism",
          "Narcissism",
          "Psychopathy",
          "Neuroticism"
        ],
        "answer": 3,
        "explain": [
          "The Dark Triad is Machiavellianism, narcissism and psychopathy.",
          "Neuroticism is a Big Five dimension. It is the tempting choice because it is the \"negative\" Big Five trait. (Ch. 5.)"
        ]
      },
      {
        "n": 12,
        "stem": "Bratton breaks perception into receiving, organizing and interpreting. At which stage does subjectivity (existing knowledge, culture, expectations) have its major influence?",
        "list": [],
        "options": [
          "Receiving",
          "Organizing",
          "Interpreting",
          "Selective attention"
        ],
        "answer": 2,
        "explain": [
          "Subjectivity has its major influence at the interpreting stage. Selective attention happens at the receiving stage.",
          "Tempting: D. Selective attention isn't a stage; it operates within receiving.",
          "B (organizing) is \"the most mysterious\" stage: combining signals into feasible groupings. (Ch. 6.)"
        ]
      },
      {
        "n": 13,
        "stem": "When is perception most likely to be top-down (conceptually driven)?",
        "list": [],
        "options": [
          "When the perceiver must explain and justify every rating, as assessment-centre assessors must",
          "When the situation is very familiar, as with experienced nuclear-plant operators",
          "When getting it wrong would have serious consequences",
          "When the perceiver is a novice relying on feedback from the environment"
        ],
        "answer": 1,
        "explain": [
          "Top-down processing relies on existing knowledge. It is used more in familiar situations (Roth and Woods' nuclear-plant operators).",
          "Tempting: A. The \"press of accountability\" (Tetlock) pushes assessors towards bottom-up processing. C and D also lead to bottom-up processing. (Ch. 6.)"
        ]
      },
      {
        "n": 14,
        "stem": "In Goleman's model of emotional intelligence, which domain is a social (rather than personal) competence?",
        "list": [],
        "options": [
          "Relationship management",
          "Self-awareness",
          "Self-management",
          "Emotional self-control"
        ],
        "answer": 0,
        "explain": [
          "The social competences are social awareness and relationship management. The personal competences are self-awareness and self-management.",
          "Tempting: D. Emotional self-control is a competence within self-management, so it is personal. (Ch. 6, Table 6.2.)"
        ]
      },
      {
        "n": 15,
        "stem": "According to McClelland, people high in the need for achievement (nAch) tend to:",
        "list": [],
        "options": [
          "Seek close interpersonal relationships and avoid conflict",
          "Want to change the behaviour of others",
          "Set moderately difficult goals and seek feedback on their performance",
          "Prefer routine tasks with guaranteed rewards"
        ],
        "answer": 2,
        "explain": [
          "High achievers set moderately difficult, stretching goals and seek feedback.",
          "Tempting: A, which describes nAff.",
          "B is nPow. Effective leaders tend to be high in nPow and low in nAff (Winter, 2002). (Ch. 7.)"
        ]
      },
      {
        "n": 16,
        "stem": "McGregor's Theory Y holds that:",
        "list": [],
        "options": [
          "The average employee is indolent, lacks ambition and must be controlled",
          "The motivation problem lies in managers' beliefs; management's task is to design jobs that let employees reach their own goals by working towards organizational objectives",
          "Motivation depends on the perceived probability that effort will lead to performance",
          "Pay is the only reliable motivator in capitalist economies"
        ],
        "answer": 1,
        "explain": [
          "Theory Y: the problem is managers' beliefs and poor job design.",
          "Tempting: A, which is Theory X, with its Tayloristic assumptions.",
          "C is expectancy theory. (Ch. 7.)"
        ]
      },
      {
        "n": 17,
        "stem": "Goldthorpe et al.'s (1968) Affluent Worker study found that most of the workers studied:",
        "list": [],
        "options": [
          "Had an instrumental orientation to work, valuing extrinsic rewards over intrinsic ones",
          "Were mainly driven by self-actualization needs",
          "Left jobs that offered no intrinsic rewards",
          "Had a \"bureaucratic\" orientation focused on career progression"
        ],
        "answer": 0,
        "explain": [
          "Goldthorpe et al.: workers \"give more weight to the instrumental at the expense of the expressive aspects of work\".",
          "Tempting: C. The study argues the opposite: if workers know intrinsic rewards aren't available, their absence doesn't greatly affect motivation. (Ch. 7, orientation to work.)"
        ]
      },
      {
        "n": 18,
        "stem": "Which of the following was not one of the four dimensions Hofstede first identified from his IBM data?",
        "list": [],
        "options": [
          "Power distance",
          "Individualism vs collectivism",
          "Uncertainty avoidance",
          "Long-term orientation"
        ],
        "answer": 3,
        "explain": [
          "Bratton gives Hofstede's four original dimensions: power distance, individualism/collectivism, masculinity/femininity and uncertainty avoidance. Long-term orientation came later and isn't in the chapter's list.",
          "Tempting: C, but uncertainty avoidance is one of the original four. (Ch. 13.)"
        ]
      },
      {
        "n": 19,
        "stem": "In Handy's typology, a culture centred on \"star\" performers who are only loosely attached to the organization (barristers, surgeons, architects) is a:",
        "list": [],
        "options": [
          "Role culture",
          "Task culture",
          "Person culture",
          "Power culture"
        ],
        "answer": 2,
        "explain": [
          "A person culture centres on loosely attached star performers.",
          "Tempting: B. Task culture is organic and project-based (consultancies).",
          "Role culture = utilities; power culture = family-owned firm. (Ch. 13, Table 13.2.)"
        ]
      },
      {
        "n": 20,
        "stem": "Bratton distinguishes corporate culture from organizational culture. Corporate culture is:",
        "list": [],
        "options": [
          "Learned and shared by members, who act as \"culture-makers\"",
          "Devised and transmitted down by top management as part of business strategy, with employees as \"culture-takers\"",
          "The measurable perception of formal policies and practices",
          "A subculture that actively opposes dominant values"
        ],
        "answer": 1,
        "explain": [
          "Corporate culture is top-down; employees are culture-takers.",
          "Tempting: A, which is organizational culture (culture-makers).",
          "C is climate. D is a counterculture. (Ch. 13.)"
        ]
      },
      {
        "n": 21,
        "stem": "Among the group norms found in the Hawthorne studies, \"no chiselling\" meant:",
        "list": [],
        "options": [
          "Don't work too hard",
          "Don't work too little",
          "Don't tell the supervisor anything that could undermine the group",
          "Don't take on another member's role"
        ],
        "answer": 1,
        "explain": [
          "Chiselling = working too little. Rate-busting = working too hard. Squealing = telling the supervisor.",
          "Tempting: A, which is easy to mix up with rate-busting. (Ch. 9.)"
        ]
      },
      {
        "n": 22,
        "stem": "In Hackman and Oldham's job characteristics model, \"the degree to which the job requires completion of a whole and identifiable piece of work\" is:",
        "list": [],
        "options": [
          "Skill variety",
          "Task significance",
          "Autonomy",
          "Task identity"
        ],
        "answer": 3,
        "explain": [
          "Task identity = completing a whole, identifiable piece of work.",
          "Tempting: B. Task significance = the job's impact on other people's lives or work.",
          "The five core characteristics are skill variety, task identity, task significance, autonomy and feedback. (Ch. 9, JCM.)"
        ]
      },
      {
        "n": 23,
        "stem": "Gersick's (1988) model says groups go through long periods of inertia, with a burst of activity at about the halfway point. This is the:",
        "list": [],
        "options": [
          "Punctuated-equilibrium model",
          "Five-stage life-cycle model",
          "Psychic prison",
          "Stepladder technique"
        ],
        "answer": 0,
        "explain": [
          "Punctuated equilibrium (Gersick): inertia, a midpoint burst, then inertia again.",
          "Tempting: B. Tuckman and Jensen's five stages are the life-cycle model that Gersick's work challenged. (Ch. 9.)"
        ]
      },
      {
        "n": 24,
        "stem": "A high-context culture is one in which communication:",
        "list": [],
        "options": [
          "Is verbally explicit because people assume little shared knowledge",
          "Flows only through formal channels",
          "Assumes high levels of shared knowledge, so speech is very concise and sometimes obscure",
          "Is mainly monologic, with one person speaking while others listen"
        ],
        "answer": 2,
        "explain": [
          "High-context communication assumes shared knowledge, so speech is concise or even obscure.",
          "Tempting: A, which defines low-context culture.",
          "D defines monologic communication. (Ch. 10.)"
        ]
      },
      {
        "n": 25,
        "stem": "Tannen's work on conversational style suggests that:",
        "list": [],
        "options": [
          "Men and women communicate identically in management roles",
          "\"Genderflex\" is the permanent adoption of the other gender's style",
          "Women see conversation mainly as a tool to preserve power",
          "Men's style can be summarised as \"report\" and women's as \"rapport\""
        ],
        "answer": 3,
        "explain": [
          "Tannen: men use \"report\" talk (information, task, status); women use \"rapport\" talk (connection, support).",
          "Tempting: B. Genderflex (Tingley, 1994) is a temporary adaptation, not a permanent one.",
          "C is reversed: the \"difference thesis\" says men treat conversation as a tool. (Ch. 10; echoed in Ch. 16 on gender and decision making.)"
        ]
      },
      {
        "n": 26,
        "stem": "Which group decision technique pools experts' knowledge without face-to-face meetings, so participants may not know who \"owns\" each idea?",
        "list": [],
        "options": [
          "Nominal group technique",
          "Delphi technique",
          "Stepladder technique",
          "Brainstorming"
        ],
        "answer": 1,
        "explain": [
          "Delphi: experts, no face-to-face meeting, anonymity. Named after the Delphic oracle.",
          "Tempting: A. In the nominal group technique members are physically present but work independently at first.",
          "Stepladder starts with a pair and adds one member at a time. (Ch. 16.)"
        ]
      },
      {
        "n": 27,
        "stem": "Redesigning jobs in one department, using largely existing resources, is an example of:",
        "list": [],
        "options": [
          "Third-order change",
          "Second-order change",
          "First-order change",
          "Revolutionary change"
        ],
        "answer": 0,
        "explain": [
          "Third-order change = small-scale improvement using existing resources (e.g. job design, work schedules).",
          "Tempting: B. Second-order change is medium-scale; Bratton's example is low-carbon targets at Network Rail.",
          "First-order change is large-scale and transformational (e.g. mergers and acquisitions). (Ch. 18.)"
        ]
      },
      {
        "n": 28,
        "stem": "Which of the following is an organizational (not individual) source of resistance to change in Bratton's Table 18.1?",
        "list": [],
        "options": [
          "Habit",
          "Selective perception",
          "Structural inertia",
          "Need for security"
        ],
        "answer": 2,
        "explain": [
          "Structural inertia is organizational. The others in the organizational list are culture and climate, existing contracts, resource allocations, loss of expertise, and threats to power.",
          "Tempting: D. Security is an individual source, along with economics, habit, selective perception, and loss of freedom. (Ch. 18, Table 18.1.)"
        ]
      },
      {
        "n": 29,
        "stem": "In Bratton's typology of organizational justice, \"equitable access to and sharing of information\" is:",
        "list": [],
        "options": [
          "Distributive justice",
          "Procedural justice",
          "Interactional justice",
          "Informational justice"
        ],
        "answer": 3,
        "explain": [
          "Informational justice = access to and sharing of information.",
          "Tempting: C. Interactional justice is about interpersonal treatment by those applying the procedures.",
          "Bratton credits Greenberg (1987) with the concept of organizational justice. (Ch. 4.)"
        ]
      },
      {
        "n": 30,
        "stem": "A Gini coefficient of 0 means:",
        "list": [],
        "options": [
          "Perfect equality: everyone receives exactly the same income",
          "Maximum inequality: one person receives all the income",
          "The richest 10% earn ten times the poorest 10%",
          "Income is distributed exactly as in the median OECD country"
        ],
        "answer": 0,
        "explain": [
          "0 = perfect equality; 100 = one person receives all the income.",
          "Tempting: B, which reverses the scale.",
          "The Gini measures inequality across the whole society, not just the extremes as in C. (Ch. 4.)"
        ]
      }
    ]
  },
  {
    "id": "mock-3",
    "label": "Mock 3",
    "title": "The challenging exam",
    "source": "Mock 3: the challenging exam",
    "intro": "30 questions · about 50 minutes. These test comparisons, assumptions, critiques and scenarios. Several options in each question will look plausible: pick the best one. The answer key follows Q30.",
    "score": null,
    "questions": [
      {
        "n": 1,
        "stem": "Which statement correctly contrasts Fiedler's model with Hersey and Blanchard's situational leadership theory?",
        "list": [],
        "options": [
          "Both assume leaders can easily adjust their style to the situation",
          "Fiedler treats style as fixed, so the leader or the situation must change; Hersey and Blanchard expect the leader to adapt to follower readiness",
          "Fiedler focuses on follower readiness, while Hersey and Blanchard use the LPC questionnaire",
          "Both are strongly supported by research, especially Hersey and Blanchard's"
        ],
        "answer": 1,
        "explain": [
          "The core contrast: Fiedler says style is fixed, so \"change to a leader who fits the situation or change the situational variables\". Hersey and Blanchard expect the leader to release control as followers become ready.",
          "Tempting: C, which swaps the two theories.",
          "D is wrong: the slides say Hersey-Blanchard \"does not get much support from the research findings\". (Lecture 4.)"
        ]
      },
      {
        "n": 2,
        "stem": "Under Fiedler and Garcia's cognitive resource theory, when a leader is under high stress, which resource tends to be effective?",
        "list": [],
        "options": [
          "Intellectual ability",
          "Intellectual ability and experience equally",
          "Neither; stress cancels both out",
          "Experience"
        ],
        "answer": 3,
        "explain": [
          "The cognitive resource theory table: under high stress, experience is effective and intellectual ability is not. Under low stress, it is the reverse.",
          "Tempting: A. It feels intuitive that intelligence helps most in hard situations, but the theory treats stress as \"the enemy of rationality\". (Lecture 4.)"
        ]
      },
      {
        "n": 3,
        "stem": "The lecture presents Leader-Member Exchange theory as:",
        "list": [],
        "options": [
          "A response to contingency theories' failure to account for followers, and for leaders treating individual workers differently",
          "An extension of trait theory that adds emotional intelligence",
          "A behavioural theory that grew out of the Michigan studies",
          "A model that predicts leader effectiveness from the favourableness of the situation"
        ],
        "answer": 0,
        "explain": [
          "The slide says LMX is \"a response to the failing of contingency theories to account for followers and heterogeneous leadership approaches to individual workers\".",
          "Tempting: D, which describes Fiedler. (Lecture 4.)"
        ]
      },
      {
        "n": 4,
        "stem": "A software team is highly motivated and highly competent, and the client needs a result quickly. Which of Goleman's styles fits best, even though its overall effect on climate is negative?",
        "list": [],
        "options": [
          "Commanding",
          "Coaching",
          "Pacesetting",
          "Affiliative"
        ],
        "answer": 2,
        "explain": [
          "Pacesetting (\"Do as I do, now\") works \"to get quick results from a highly motivated and competent team\", even though its impact on climate is negative.",
          "Tempting: A. Commanding is also negative, but it fits a crisis or problem employees.",
          "B (coaching) is for long-term development. (Lecture 4, Goleman table.)"
        ]
      },
      {
        "n": 5,
        "stem": "In the lecture's \"follower reactions\" slide, \"willingness to develop\" is the reaction linked to:",
        "list": [],
        "options": [
          "Intellectual stimulation",
          "Inspirational motivation",
          "Individualized consideration",
          "Idealized attributes"
        ],
        "answer": 2,
        "explain": [
          "The mapping: individualized consideration → willingness to develop; intellectual stimulation → willingness to think; inspirational motivation → willingness to excel; idealized attributes → willingness to trust and emulate the leader.",
          "Tempting: B, because \"develop\" and \"excel\" sound alike. (Lecture 4.)"
        ]
      },
      {
        "n": 6,
        "stem": "A manager sends an anxious new sales associate on product training so that she believes her extra effort will actually lead to more sales. In expectancy theory terms, the manager is mainly trying to raise:",
        "list": [],
        "options": [
          "Expectancy (E→P)",
          "Instrumentality (P→O)",
          "Valence",
          "Perceived equity"
        ],
        "answer": 0,
        "explain": [
          "Training raises the perceived probability that effort leads to performance. This is Bratton's example of lifting Amir's expectancy from 60% to 80%.",
          "Tempting: B. Instrumentality is about performance leading to outcomes (e.g. will more sales actually earn a promotion?). (Ch. 7.)"
        ]
      },
      {
        "n": 7,
        "stem": "Haslam's (2004) contribution to the debate on equity theory is that:",
        "list": [],
        "options": [
          "Overpayment is more motivating than underpayment",
          "Inequity always leads to unionization",
          "Fairness comparisons apply only to pay, not to status",
          "Motivation is based on a positive self-identity rather than on notions of fairness"
        ],
        "answer": 3,
        "explain": [
          "Haslam applies self-identity to equity theory: motivation rests on positive self-identity, e.g. a \"green\" employee drawn to a low-carbon firm. This links to Bolton's point about dignity at work.",
          "Tempting: A. Bratton says the evidence is strongest for underpayment and \"relative deprivation\". (Ch. 7.)"
        ]
      },
      {
        "n": 8,
        "stem": "Which criticism of Herzberg's two-factor theory does Bratton report?",
        "list": [],
        "options": [
          "It ignores the content of jobs",
          "Studies found that both motivators and hygiene factors can produce satisfaction and dissatisfaction",
          "It was developed only on manual workers in Japan",
          "It treats pay as the main motivator"
        ],
        "answer": 1,
        "explain": [
          "Critics questioned Herzberg's methodology and found both types of factor can produce satisfaction and dissatisfaction (Bassett-Jones and Lloyd; Schneider and Locke).",
          "Tempting: A. Herzberg is about job content; that is why the job characteristics model builds on him. (Ch. 7.)"
        ]
      },
      {
        "n": 9,
        "stem": "Which best captures Bratton's assessment of Maslow's hierarchy of needs?",
        "list": [],
        "options": [
          "It is intuitively appealing but not validated empirically, though a critical historical reading (Bridgman et al.) offers a richer legacy than the simple five-step pyramid",
          "It is strongly validated and transfers well across national cultures",
          "It was originally designed to help managers maximize productivity",
          "It treats self-actualization as a need that stops motivating once it is satisfied"
        ],
        "answer": 0,
        "explain": [
          "Bratton: there is a consensus that empirical studies do not validate Maslow, and Watson calls the theory \"a propaganda device\". Bridgman et al. argue that Maslow's original question was holistic (\"what do we need for happiness and fulfilment\").",
          "Tempting: C. The productivity framing is what management texts added later.",
          "D is reversed: self-actualization is insatiable. (Ch. 7.)"
        ]
      },
      {
        "n": 10,
        "stem": "Eysenck's two main personality dimensions are statistically independent. This means that:",
        "list": [],
        "options": [
          "Introverts are always more emotionally stable than extroverts",
          "The dimensions can't be measured with factor analysis",
          "Knowing how extroverted someone is tells you little about how emotionally stable they are",
          "Everyone falls into the sanguine quadrant over time"
        ],
        "answer": 2,
        "explain": [
          "The dimensions meet at right angles, so they are uncorrelated. An extrovert could fall anywhere on the stability dimension.",
          "Tempting: A, which invents a correlation the model rules out. (Ch. 5.)"
        ]
      },
      {
        "n": 11,
        "stem": "Which statement about the MBTI and the Big Five is best supported by Bratton?",
        "list": [],
        "options": [
          "The MBTI has been widely validated, while the Big Five varies across cultures",
          "The Big Five dimensions have been found consistent across Asian, European and North American studies, while the MBTI has failed extensive attempts to affirm its validity",
          "Both instruments classify people into sixteen fixed types",
          "The MBTI was developed by Eysenck from Jung's work"
        ],
        "answer": 1,
        "explain": [
          "The Big Five may be universal (Dalton and Wilson; Paunonen). The MBTI \"has failed extensive attempts to affirm its psychological validity\", and Bratton notes that culture influences how traits are measured.",
          "Tempting: A, which reverses the claims.",
          "D is wrong: the MBTI was created by Briggs and Myers, drawing on Jung. (Ch. 5.)"
        ]
      },
      {
        "n": 12,
        "stem": "Which is the most serious limitation of the trait (nomothetic) approach, according to Bratton?",
        "list": [],
        "options": [
          "It can't identify any stable characteristics",
          "It relies too heavily on psychoanalysis",
          "It ignores the measurement of traits",
          "Researchers tend to predict from a single trait without considering how traits interact, the context, or national culture"
        ],
        "answer": 3,
        "explain": [
          "This is Holt et al.'s point as cited by Bratton.",
          "Tempting: C. The trait approach's real contribution is identifying, classifying and measuring traits. Its weakness is ignoring interaction and context. (Ch. 5.)"
        ]
      },
      {
        "n": 13,
        "stem": "After a merger, employees from the acquired firm favour their own former colleagues, describe the acquirer's staff in negative terms, and resist joint working. Which perception concept best explains this?",
        "list": [],
        "options": [
          "The fundamental attribution error",
          "The halo effect",
          "A self-fulfilling prophecy",
          "Social identity theory"
        ],
        "answer": 3,
        "explain": [
          "Social identity theory: in-group favouritism and out-group derogation. Bratton applies it to merger culture clashes.",
          "Tempting: A. Attribution is about explaining causes; here the issue is group membership. (Ch. 6.)"
        ]
      },
      {
        "n": 14,
        "stem": "Girls often report lower self-efficacy for maths and physics regardless of their actual ability, so they try less and do worse, which seems to confirm the original belief. This illustrates:",
        "list": [],
        "options": [
          "A self-fulfilling prophecy",
          "The recency effect",
          "Impression management",
          "Procedural injustice"
        ],
        "answer": 0,
        "explain": [
          "Low self-efficacy leads to less effort, which confirms the expectation. That is Bratton's school-subject example of a self-fulfilling prophecy.",
          "Tempting: D, which mixes in fairness language with no basis in the scenario. (Ch. 6.)"
        ]
      },
      {
        "n": 15,
        "stem": "Why does Bratton say the \"fundamental\" attribution error may not be truly fundamental?",
        "list": [],
        "options": [
          "It only occurs in job interviews",
          "People from non-Western cultures are more likely to use external attributions",
          "It has been shown to be the same as the halo effect",
          "It applies to our own behaviour, not to others'"
        ],
        "answer": 1,
        "explain": [
          "Morris and Peng (1994): the error depends on culture.",
          "Tempting: D, which mangles the definition (the error is about others' behaviour). (Ch. 6.)"
        ]
      },
      {
        "n": 16,
        "stem": "Which statement best distinguishes research on organizational culture from research on organizational climate?",
        "list": [],
        "options": [
          "Culture research measures perceptions of formal policies with surveys; climate research uses ethnography",
          "They are entirely unrelated concepts",
          "Culture research is sociological, using qualitative, anthropological methods; climate research measures perceptions of policies, procedures and practices with quantitative, psychological methods",
          "Climate is the deepest level of culture in Schein's model"
        ],
        "answer": 2,
        "explain": [
          "Culture research is qualitative, anthropological and sociological. Climate research is quantitative and psychological (the nomothetic tradition). Culture creates climate (Schein).",
          "Tempting: A, which reverses the methods.",
          "D is wrong: climate is not one of Schein's levels. (Ch. 13.)"
        ]
      },
      {
        "n": 17,
        "stem": "A university's prospectus says \"We are a teaching-centred institution\", but promotions are decided almost entirely on research output. This gap is best described as:",
        "list": [],
        "options": [
          "A gap between espoused and enacted values",
          "A counterculture",
          "A basic assumption becoming an artefact",
          "A power culture"
        ],
        "answer": 0,
        "explain": [
          "Espoused values are adopted rhetorically; enacted values are put into practice. The gap shapes how climate emerges (Zohar and Hofmann).",
          "Tempting: B. A counterculture is a group actively opposing dominant values, not a gap between rhetoric and practice. (Ch. 13.)"
        ]
      },
      {
        "n": 18,
        "stem": "McSweeney's critique of Hofstede is that:",
        "list": [],
        "options": [
          "Hofstede studied too many companies to find a coherent pattern",
          "Hofstede ignored power distance",
          "National culture has no effect at all on behaviour",
          "Averaging individuals' values to measure a national culture is about as meaningful as averaging personal income"
        ],
        "answer": 3,
        "explain": [
          "McSweeney (2002): personal values are widely dispersed, so a national \"average\" misleads.",
          "Tempting: C. Bratton still accepts that deep cultural undercurrents shape behaviour.",
          "A is wrong: Hofstede's data came from one corporation, IBM. (Ch. 13.)"
        ]
      },
      {
        "n": 19,
        "stem": "From the critical perspective, a \"strong\" organizational culture is best seen as:",
        "list": [],
        "options": [
          "A proven driver of superior financial performance",
          "A powerful form of implicit control and a substitute for structural formalization, with a tenuous link to performance",
          "Something senior managers can easily engineer in full",
          "Irrelevant to gender and sexuality at work"
        ],
        "answer": 1,
        "explain": [
          "The critical view: culture as implicit control, a substitute for formal structure. Critics \"play down the culture–performance link\" (Alvesson).",
          "Tempting: A, which is the managerialist \"excellence\" claim. (Ch. 13.)"
        ]
      },
      {
        "n": 20,
        "stem": "Which criticism of Lewin's three-stage model does Bratton report?",
        "list": [],
        "options": [
          "It has no stage for overcoming resistance",
          "It was designed only for mergers and acquisitions",
          "\"Refreezing\" is \"quaintly linear and static\" and clashes with continuous change; Jabri suggests the ephemeral \"ice-topping\" instead",
          "It ignores the forces that drive change"
        ],
        "answer": 2,
        "explain": [
          "Kanter et al. (1992) call refreezing \"quaintly linear and static\". Jabri's \"ice-topping\" stresses that change is ephemeral and continuous.",
          "Tempting: D. Force-field analysis is central to Lewin. (Ch. 18.)"
        ]
      },
      {
        "n": 21,
        "stem": "A firm faces a threat to its survival. Key groups oppose a radical restructuring, there is no time for consultation, and senior managers impose the change, threatening resisters. In Bratton's typology, this is:",
        "list": [],
        "options": [
          "Directive-operational",
          "Engagement-continuous",
          "Authoritarian-transformational",
          "Participative-transformational"
        ],
        "answer": 2,
        "explain": [
          "Authoritarian-transformational: a survival crisis, no support among key groups, top-down imposition, and possibly coercion.",
          "Tempting: D. Participative-transformational is also top-down with little time, but it needs a culture of cooperation and trust and uses negotiation, not threats.",
          "A (directive-operational) is for minor third-order adjustments. (Ch. 18, Figure 18.4.)"
        ]
      },
      {
        "n": 22,
        "stem": "Which best describes the values underpinning organizational development (OD), according to Bratton?",
        "list": [],
        "options": [
          "Humanistic values: human growth over boring work, self-control over management control, cooperation over conflict, and participative over dictatorial management",
          "Scientific management values: job fragmentation and separating planning from doing",
          "Shareholder-value maximization and cost minimization",
          "A neutral, value-free set of behavioural-science techniques"
        ],
        "answer": 0,
        "explain": [
          "Bratton calls OD value-loaded and rooted in humanistic psychology.",
          "Tempting: D. OD uses behavioural-science knowledge (Beckhard's definition) but is explicitly not value-free. Its eclectic nature has drawn criticism. (Ch. 18.)"
        ]
      },
      {
        "n": 23,
        "stem": "How does the JD-R model extend Karasek's demand-control model?",
        "list": [],
        "options": [
          "It drops job resources altogether",
          "It argues that many different job resources (not just autonomy) can buffer many different job demands",
          "It argues that only salary and career prospects matter",
          "It focuses only on negative outcomes such as burnout"
        ],
        "answer": 1,
        "explain": [
          "JD-R: \"several different job resources can play the role of buffer for several different job demands\". The demand-control model says only autonomy buffers.",
          "Tempting: D. JD-R explicitly covers both negative (burnout) and positive (engagement) outcomes. (Bakker & Demerouti, 2007.)"
        ]
      },
      {
        "n": 24,
        "stem": "Which feature distinguishes Siegrist's effort-reward imbalance (ERI) model from the demand-control model?",
        "list": [],
        "options": [
          "It argues that job control fully buffers strain",
          "It ignores rewards",
          "It applies only to teachers and dentists",
          "It adds a personal component, overcommitment, and focuses on rewards rather than control"
        ],
        "answer": 3,
        "explain": [
          "ERI looks at reward rather than control, and adds overcommitment (excessive striving plus a desire for approval).",
          "Tempting: A, which is the demand-control model's buffer hypothesis. Even there, the support is \"less consistent\".",
          "C mixes up the JD-R studies (teachers, dentists) with ERI. (Bakker & Demerouti, 2007.)"
        ]
      },
      {
        "n": 25,
        "stem": "A project manager sees that her IT project is badly behind schedule and over budget, but approves more spending because \"we've already invested too much to stop now.\" This is:",
        "list": [],
        "options": [
          "Escalation of commitment",
          "Satisficing",
          "Groupthink",
          "The garbage-can model"
        ],
        "answer": 0,
        "explain": [
          "Escalation of commitment (Staw, 1981): more commitment to a losing course of action. It is the fourth limit on rationality.",
          "Tempting: B. Satisficing is accepting a \"good enough\" option, not throwing good money after bad. (Ch. 16.)"
        ]
      },
      {
        "n": 26,
        "stem": "Bratton warns about programmable decisions made by algorithms because:",
        "list": [],
        "options": [
          "Algorithms can only be used for non-programmable decisions",
          "They always remove bias",
          "An algorithm is only as good as its data, so it may amplify rather than eliminate the flaws of human judgement",
          "They are illegal under the Bribery Act"
        ],
        "answer": 2,
        "explain": [
          "Programmable decisions \"may amplify rather than eliminate the flaws of human judgement\" (Malik, 2019). Bratton's \"stop and reflect\" uses VAR in football as the example.",
          "Tempting: B, which is exactly the assumption Bratton challenges. (Ch. 16.)"
        ]
      },
      {
        "n": 27,
        "stem": "An analyst argues that Volkswagen's emissions decision was wrong because deceiving regulators and customers breached a duty, whatever short-term benefit it gave shareholders. Which framework is the analyst using?",
        "list": [],
        "options": [
          "Utilitarianism",
          "Virtue ethics",
          "Bounded rationality",
          "Deontology"
        ],
        "answer": 3,
        "explain": [
          "Deontology is rule- and duty-based: the motive matters more than the outcome. Bratton applies it to the Volkswagen case directly.",
          "Tempting: A. Utilitarianism would weigh consequences, including the short-term benefit to shareholders.",
          "B (virtue ethics) judges the character and beliefs behind the action. (Ch. 16.)"
        ]
      },
      {
        "n": 28,
        "stem": "Which statement reflects the critical view of self-managed work teams?",
        "list": [],
        "options": [
          "Teams reverse Tayloristic deskilling and bring back craft working",
          "Teams can intensify work and control workers through peer pressure and self-surveillance, like Morgan's \"psychic prison\"",
          "Teams always improve learning through dialogue",
          "Teams remove power differences between professions such as surgeons and nurses"
        ],
        "answer": 1,
        "explain": [
          "Critical workplace theorists see work intensification, peer pressure and self-surveillance: a \"psychic prison\" (Morgan).",
          "Tempting: A, which is the mainstream \"craft working\" argument that the critics challenge.",
          "D is contradicted by Bratton's health-sector example: surgeons and anaesthetists keep their power over nurses. (Ch. 9.)"
        ]
      },
      {
        "n": 29,
        "stem": "In Selznick's terms, appointing respected community representatives to an advisory board that has responsibility but no real power, to restore the organization's legitimacy, is:",
        "list": [],
        "options": [
          "Informal cooptation",
          "Delegation",
          "Formal cooptation",
          "Structural-functional analysis"
        ],
        "answer": 2,
        "explain": [
          "Formal cooptation shares the responsibility and symbols of authority, not power, to restore legitimacy.",
          "Tempting: A. Informal cooptation is the sharing of power in response to specific centres of power. (Selznick, 1948.)"
        ]
      },
      {
        "n": 30,
        "stem": "In Bratton's account, intersectional analysis matters because:",
        "list": [],
        "options": [
          "Class, gender and race interact cumulatively in people's experience, so focusing on one form of oppression (such as class alone) misses how they combine",
          "Class is the only real source of workplace inequality",
          "Gender inequality has been eliminated in professional occupations",
          "It replaces organizational justice as a measure of fairness"
        ],
        "answer": 0,
        "explain": [
          "Bratton criticises the twentieth-century focus on class alone. He argues that all forms of oppression are interrelated (Orelus, 2011) and that class, gender and race together shape life chances.",
          "Tempting: B, which is the very position intersectionality critiques. (Ch. 4, linking to Ch. 3.)"
        ]
      }
    ]
  }
];

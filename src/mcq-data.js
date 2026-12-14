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

// The discussion-board MCQ set from "OB discussion-board MCQ set" (13 December 2026): every board
// question turned into MCQs. section / sub / note mark the headings that start a new group.
export const BOARD = {
  "id": "board",
  "label": "Board set",
  "title": "Discussion-board MCQ set",
  "source": "OB discussion-board MCQ set, 13 December 2026",
  "intro": "68 questions, one best answer each. Allow about 90 minutes, or do one section at a time. The answer key comes after the last question. After that are model answers to each board question, since Graham hasn't posted any.",
  "score": null,
  "questions": [
    {
      "n": 1,
      "section": "Section A — L1: Foundational theories of OB",
      "stem": "Which of the following is one of the principles of Taylor's scientific management, as listed in Bratton?",
      "list": [],
      "options": [
        "Maximum worker autonomy over methods",
        "Combining tasks into whole, meaningful jobs",
        "Separating the planning of work from doing it",
        "Rotating workers between tasks to reduce boredom"
      ],
      "answer": 2,
      "explain": [
        "Bratton lists Taylor's principles as maximum job fragmentation, separating planning from doing, separating direct from indirect labour, minimum skill requirements and minimum material handling. Graham adds finding the one best way and selecting and training workers.",
        "Tempting: B and D, which describe job enrichment, the later reaction against Taylorism."
      ]
    },
    {
      "n": 2,
      "stem": "What did Fordism add to Taylor's principles?",
      "list": [],
      "options": [
        "Applying them to car assembly with timed, standardised work and mass production for economies of scale (\"any colour as long as it's black\")",
        "Self-managed teams with responsibility for quality",
        "The finding that group norms matter more than pay",
        "Participative goal-setting"
      ],
      "answer": 0,
      "explain": [
        "Ford applied Taylor's principles to car assembly: timed work, standardisation, economies of scale.",
        "Tempting: C, which is the human relations finding."
      ]
    },
    {
      "n": 3,
      "stem": "The human relations movement, which grew from the Hawthorne studies (Mayo) and the work of Mary Parker Follett, argued that:",
      "list": [],
      "options": [
        "Workers are motivated solely by money",
        "The ideal organisation is a rule-bound bureaucracy",
        "Effectiveness depends on matching structure to technology",
        "Workers cannot be treated as isolated individuals: group influences, social status, informal communication, roles and norms shape behaviour and output"
      ],
      "answer": 3,
      "explain": [
        "Graham: after Hawthorne, employees could no longer be seen as isolated individuals; group influences, status, informal communication, roles and norms explain behaviour.",
        "Tempting: C, which is contingency theory."
      ]
    },
    {
      "n": 4,
      "stem": "Weber's analysis of modern work centres on:",
      "list": [],
      "options": [
        "Alienation of workers from the product of their labour",
        "Rationalization and bureaucracy, which can become an \"iron cage\" in which technical means replace ethical principles",
        "The loss of shared values, producing anomie",
        "The five core job characteristics"
      ],
      "answer": 1,
      "explain": [
        "Weber: rationalization, bureaucracy and the \"iron cage\".",
        "Tempting: A (Marx) and C (Durkheim)."
      ]
    },
    {
      "n": 5,
      "stem": "Bratton presents the classical approaches to studying work through the ideas of:",
      "list": [],
      "options": [
        "Marx, Durkheim and Weber",
        "Taylor, Ford and Mayo",
        "Maslow, Herzberg and McGregor",
        "Hackman, Oldham and Karasek"
      ],
      "answer": 0,
      "explain": [
        "Ch. 3 learning outcome: classical approaches through Marx, Durkheim and Weber.",
        "Tempting: B. Taylor, Ford and Mayo are the classic management schools Graham covers in L1, which you should also mention in a board answer."
      ]
    },
    {
      "n": 6,
      "stem": "The central claim of contingency theory (Joan Woodward) is that:",
      "list": [],
      "options": [
        "There is one best way to organise any firm",
        "Culture is the only determinant of performance",
        "The effectiveness of a strategy, structure or style depends on other factors, so there is no \"one best\" approach",
        "Workers should be paid strictly by output"
      ],
      "answer": 2,
      "explain": [
        "Woodward: structure, contingency and outcomes, with no \"one best way\". It underlies contingency leadership theories too.",
        "Tempting: A, the opposite (Taylor's \"one best way\")."
      ]
    },
    {
      "n": 7,
      "section": "Section B — L2: The three key theories of personality",
      "stem": "Graham identifies three families of personality theory that have dominated. They are:",
      "list": [],
      "options": [
        "Nomothetic, idiographic and Big Five",
        "Trait, psychodynamic and socio-cultural",
        "Content, process and sociological",
        "Behavioural, cognitive and adult learning"
      ],
      "answer": 1,
      "explain": [
        "Trait, psychodynamic and socio-cultural (L2).",
        "Tempting: A. Nomothetic and idiographic are research approaches from the reading, not the three theories."
      ]
    },
    {
      "n": 8,
      "stem": "Trait theory defines a trait as:",
      "list": [],
      "options": [
        "An unconscious drive buried below the surface of the mind",
        "A learned response to reinforcement",
        "A social role adopted to fit a culture",
        "A relatively enduring personal characteristic, displayed consistently, that can be used to predict and understand behaviour"
      ],
      "answer": 3,
      "explain": [
        "Graham's definition of a trait.",
        "Tempting: A, which describes psychodynamic theory."
      ]
    },
    {
      "n": 9,
      "stem": "In Freud's psychodynamic theory, the component that mediates between the unrealistic id and the external world is the:",
      "list": [],
      "options": [
        "Superego",
        "Central trait",
        "Ego",
        "Locus of control"
      ],
      "answer": 2,
      "explain": [
        "The ego mediates between the id and the external world. The superego holds society's morals.",
        "Tempting: A."
      ]
    },
    {
      "n": 10,
      "stem": "Which pair does Graham give as examples of socio-cultural theories of personality?",
      "list": [],
      "options": [
        "The social cognitive approach (e.g. Rotter) and the phenomenological approach (e.g. Maslow)",
        "Allport's trait theory and Cattell's 16PF",
        "Freud's id, ego and superego, and defence mechanisms",
        "The Big Five and the MBTI"
      ],
      "answer": 0,
      "explain": [
        "Graham's two socio-cultural examples: social cognitive (Rotter: expectations, reinforcement value, locus of control) and phenomenological (Maslow).",
        "Tempting: B, which are trait theorists."
      ]
    },
    {
      "n": 11,
      "stem": "A researcher argues that personality develops through social experience, communities of practice and relationships, and that people have real agency to shape it. This view belongs to:",
      "list": [],
      "options": [
        "Trait theory",
        "Psychodynamic theory",
        "Scientific management",
        "Socio-cultural theory"
      ],
      "answer": 3,
      "explain": [
        "Socio-cultural theory grounds personality in social experience, communities of practice and relationships, which Graham sees as \"most developmental\".",
        "Tempting: A, which assumes enduring traits."
      ]
    },
    {
      "n": 12,
      "stem": "The Big Five (open, conscientious, extrovert, agreeable, neurotic) is best classed as a:",
      "list": [],
      "options": [
        "Psychodynamic theory that Graham praises for capturing unconscious processes",
        "Trait theory that uses a small number of variables and may be universally applicable, though Graham warns that it simplifies something very complex",
        "Socio-cultural theory based on social learning",
        "Motivation theory"
      ],
      "answer": 1,
      "explain": [
        "The Big Five is a trait model; Graham warns it simplifies.",
        "Tempting: C."
      ]
    },
    {
      "n": 13,
      "section": "Section C — L3: Expectancy, equity and acquired needs theory",
      "stem": "The three basic parts of Vroom's expectancy theory are:",
      "list": [],
      "options": [
        "Inputs, outputs and comparison others",
        "Achievement, power and affiliation",
        "Hygiene factors, motivators and satisfiers",
        "Effort–performance expectancy (E→P), performance–outcome instrumentality (P→O) and the valence of outcomes"
      ],
      "answer": 3,
      "explain": [
        "E→P expectancy, P→O instrumentality, valence.",
        "Tempting: A, which describes equity theory."
      ]
    },
    {
      "n": 14,
      "stem": "In the formula Effort = E × Σ(I × V), what does the Σ (summation) indicate?",
      "list": [],
      "options": [
        "Effort is affected by a range of possible work and non-work outcomes that may follow from performance",
        "Expectancy must always equal 1",
        "Only one outcome is ever considered",
        "Valence is calculated by comparing yourself with others"
      ],
      "answer": 0,
      "explain": [
        "Σ means effort reflects several possible outcomes.",
        "Tempting: C."
      ]
    },
    {
      "n": 15,
      "stem": "Calculate motivational force (Effort = E × Σ I × V) for an employee with:",
      "list": [
        "Expectancy (E→P) = 0.8",
        "Bonus: instrumentality 0.5, valence +6",
        "Recognition: instrumentality 1.0, valence +2",
        "Extra workload: instrumentality 0.6, valence −5"
      ],
      "options": [
        "4.0",
        "2.0",
        "6.4",
        "1.6"
      ],
      "answer": 3,
      "explain": [
        "(0.5 × 6) + (1.0 × 2) + (0.6 × −5) = 3 + 2 − 3 = 2, and 0.8 × 2 = 1.6.",
        "Tempting: B (2.0) forgets E; A (4.0) drops the negative outcome; C (6.4) adds the negative as a positive."
      ]
    },
    {
      "n": 16,
      "stem": "The core idea of Adams' equity theory is that employees:",
      "list": [],
      "options": [
        "Judge rewards in absolute terms only",
        "Are motivated by unmet needs in a hierarchy",
        "Compare the ratio of their own outcomes to inputs with that of relevant others, judging effort and reward in relative terms",
        "Calculate the probability that effort will lead to performance"
      ],
      "answer": 2,
      "explain": [
        "Equity theory works on an outcome/input ratio compared with others: relative, not absolute.",
        "Tempting: D, which is expectancy theory."
      ]
    },
    {
      "n": 17,
      "stem": "Which response to perceived inequity does equity theory not predict?",
      "list": [],
      "options": [
        "Exerting less effort",
        "Automatically working harder whenever they feel underpaid",
        "Changing their perceptions of themselves or of others",
        "Leaving the organisation"
      ],
      "answer": 1,
      "explain": [
        "Predicted responses are less effort, changed perceptions, or leaving (Adams, 1965). Underpayment typically leads to less effort.",
        "Tempting: C, which is genuinely predicted."
      ]
    },
    {
      "n": 18,
      "stem": "Under equity theory, an employee who realises she is paid much more than colleagues with the same inputs is experiencing:",
      "list": [],
      "options": [
        "Inequity (overpayment), which can also be uncomfortable",
        "Equity, because the comparison favours her",
        "High expectancy",
        "A hygiene factor"
      ],
      "answer": 0,
      "explain": [
        "An input–outcome ratio that favours yourself is also inequity (overpayment).",
        "Tempting: B."
      ]
    },
    {
      "n": 19,
      "stem": "Conor compares his pay and effort with those of a colleague doing the same job in his own company. Of Adams' four comparisons, this is:",
      "list": [],
      "options": [
        "Self-inside",
        "Self-outside",
        "Other-inside",
        "Other-outside"
      ],
      "answer": 2,
      "explain": [
        "Another person, same organisation, so other-inside.",
        "Tempting: A. Self-inside is your own experience in a different position within the organisation."
      ]
    },
    {
      "n": 20,
      "stem": "According to McClelland, people high in the need for achievement (nAch) tend to:",
      "list": [],
      "options": [
        "Seek close relationships and avoid conflict",
        "Set moderately difficult, stretching goals, seek feedback on their performance and be preoccupied with accomplishment",
        "Want to control and influence others above all",
        "Avoid any risk of failure by choosing very easy tasks"
      ],
      "answer": 1,
      "explain": [
        "McClelland: moderately difficult goals, feedback, preoccupation with accomplishment.",
        "Tempting: A, which describes nAff."
      ]
    },
    {
      "n": 21,
      "stem": "In Bratton's account of McClelland's acquired needs theory, effective leaders tend to be:",
      "list": [],
      "options": [
        "High in the need for affiliation and low in the need for power",
        "High in the need for achievement only",
        "Low in all three needs",
        "High in the need for power and low in the need for affiliation"
      ],
      "answer": 3,
      "explain": [
        "Winter (2002): effective leaders are high in nPow and low in nAff.",
        "Tempting: A, which reverses it."
      ]
    },
    {
      "n": 22,
      "stem": "Teams whose members have a high need for affiliation (nAff) tend to show:",
      "list": [],
      "options": [
        "The most open communication, the least interpersonal conflict, and high performance",
        "The most conflict, because everyone competes for power",
        "Low performance, because nobody sets goals",
        "Groupthink in every case"
      ],
      "answer": 0,
      "explain": [
        "Chun and Choi (2014).",
        "Tempting: B, which mixes in nPow."
      ]
    },
    {
      "n": 23,
      "section": "Section D — L4: Leadership",
      "sub": "Who outlined six leadership styles, and what are they?",
      "stem": "The six leadership styles in Graham's slide table come from:",
      "list": [],
      "options": [
        "Blake and Mouton's Leadership Grid",
        "Hersey and Blanchard's situational leadership",
        "Daniel Goleman (\"Leadership That Gets Results\", Harvard Business Review, 2000)",
        "House's Path-Goal theory"
      ],
      "answer": 2,
      "explain": [
        "The slide cites Goleman, HBR (2000).",
        "Tempting: A, whose grid has five named styles, not six."
      ]
    },
    {
      "n": 24,
      "stem": "Which list correctly names Goleman's six styles?",
      "list": [],
      "options": [
        "Telling, selling, participating, delegating, directive, supportive",
        "Commanding, visionary, affiliative, democratic, pacesetting, coaching",
        "Autocratic, democratic, laissez-faire, transactional, transformational, servant",
        "Indulgent, integrative, compromise, minimal, authoritarian, coaching"
      ],
      "answer": 1,
      "explain": [
        "Goleman's six styles. D lists Blake and Mouton's grid styles (plus coaching); A mixes Hersey-Blanchard with Path-Goal."
      ]
    },
    {
      "n": 25,
      "stem": "Which style's motto is \"Come with me\", mobilises people towards a vision, and has the most strongly positive impact on climate?",
      "list": [],
      "options": [
        "Coaching",
        "Democratic",
        "Commanding",
        "Visionary"
      ],
      "answer": 3,
      "explain": [
        "Visionary: \"Come with me\", most strongly positive.",
        "Tempting: A (coaching), which is positive but not the strongest."
      ]
    },
    {
      "n": 26,
      "stem": "After a bitter dispute, a project team is divided and morale is low during a stressful period. Which Goleman style best fits (\"People come first\")?",
      "list": [],
      "options": [
        "Affiliative",
        "Pacesetting",
        "Commanding",
        "Coaching"
      ],
      "answer": 0,
      "explain": [
        "Affiliative: heals rifts and motivates during stress.",
        "Tempting: D. Coaching develops individuals' long-term strengths."
      ]
    },
    {
      "n": 27,
      "stem": "Which two styles have an overall negative impact on climate in Goleman's table, even though each works in particular situations?",
      "list": [],
      "options": [
        "Democratic and coaching",
        "Visionary and affiliative",
        "Commanding and pacesetting",
        "Affiliative and democratic"
      ],
      "answer": 2,
      "explain": [
        "Commanding (works in a crisis or turnaround) and pacesetting (works with a highly motivated, competent team) are the two negatives.",
        "Tempting: B."
      ]
    },
    {
      "n": 28,
      "sub": "What is meant by contingency theories of leadership?",
      "stem": "Contingency theories of leadership hold that:",
      "list": [],
      "options": [
        "Effective leaders share a fixed set of traits",
        "Leadership effectiveness depends on matching the leader's style or behaviour to the situation, so there is no single best style",
        "Leadership can be learned through a standard set of behaviours that work everywhere",
        "Leadership is unnecessary in modern organisations"
      ],
      "answer": 1,
      "explain": [
        "Contingency means it depends on the situation. Fiedler: \"change the leader or the situation\".",
        "Tempting: C, which is behavioural theory."
      ]
    },
    {
      "n": 29,
      "stem": "Which of the following is not a contingency theory of leadership?",
      "list": [],
      "options": [
        "Fiedler's contingency model",
        "Hersey and Blanchard's situational leadership",
        "House's Path-Goal theory",
        "The Ohio State studies of initiating structure and consideration"
      ],
      "answer": 3,
      "explain": [
        "Ohio State is behavioural. Graham lists Fiedler, Fiedler-Garcia, Hersey-Blanchard and Path-Goal as contingency theories.",
        "Tempting: B."
      ]
    },
    {
      "n": 30,
      "stem": "According to the lecture, what do contingency theories add that trait theories lack?",
      "list": [],
      "options": [
        "Attention to the environment and situation the leader works in",
        "A focus on the leader's personality only",
        "A list of the physical characteristics of good leaders",
        "The idea that leadership is a fixed trait"
      ],
      "answer": 0,
      "explain": [
        "Graham: traits help, but they don't bring in the environment; contingency theory does.",
        "Tempting: B."
      ]
    },
    {
      "n": 31,
      "sub": "Path-goal, Fiedler and situational leadership",
      "stem": "In House's Path-Goal theory, the leader's main role is to:",
      "list": [],
      "options": [
        "Impose tasks and punish deviation",
        "Form a trusted in-group early on",
        "Clarify the path towards followers' goals by providing information, support and resources (drawing on expectancy theory)",
        "Change the situation to suit a fixed style"
      ],
      "answer": 2,
      "explain": [
        "Path-Goal: clarify the path, built on expectancy theory and the Ohio State studies.",
        "Tempting: D, which is Fiedler."
      ]
    },
    {
      "n": 32,
      "stem": "Path-Goal theory's four leader behaviours are:",
      "list": [],
      "options": [
        "Directive, supportive, participative and achievement-oriented",
        "Telling, selling, participating and delegating",
        "Commanding, visionary, affiliative and coaching",
        "Idealised influence, inspirational motivation, intellectual stimulation and individualised consideration"
      ],
      "answer": 0,
      "explain": [
        "Directive, supportive, participative, achievement-oriented.",
        "Tempting: B (Hersey-Blanchard)."
      ]
    },
    {
      "n": 33,
      "stem": "In Fiedler's model, a leader who describes their least-preferred co-worker in very negative terms (a low LPC score) is classed as:",
      "list": [],
      "options": [
        "Relationship-oriented",
        "Task-oriented",
        "Delegating",
        "Transformational"
      ],
      "answer": 1,
      "explain": [
        "Low LPC = task-oriented; high LPC = relationship-oriented.",
        "Tempting: A."
      ]
    },
    {
      "n": 34,
      "stem": "Under Fiedler's model, a moderately favourable situation is best suited to a:",
      "list": [],
      "options": [
        "Task-oriented leader",
        "Delegating leader",
        "Leader who changes style to fit followers",
        "Relationship-oriented leader"
      ],
      "answer": 3,
      "explain": [
        "Relationship-oriented leaders do best in moderate situations; task-oriented leaders at both extremes.",
        "Tempting: A."
      ]
    },
    {
      "n": 35,
      "stem": "In Hersey and Blanchard's situational leadership, follower readiness is defined by followers':",
      "list": [],
      "options": [
        "Personality type and values",
        "Position power and task structure",
        "Ability and willingness to accept responsibility for the task",
        "Need for achievement"
      ],
      "answer": 2,
      "explain": [
        "Readiness = ability plus willingness to accept responsibility.",
        "Tempting: B (Fiedler's variables)."
      ]
    },
    {
      "n": 36,
      "stem": "New staff are keen to take on a task but don't yet have the skills. Situational leadership recommends:",
      "list": [],
      "options": [
        "Selling (high task, high relationship)",
        "Telling (high task, low relationship)",
        "Participating (low task, high relationship)",
        "Delegating (low task, low relationship)"
      ],
      "answer": 0,
      "explain": [
        "Unable but willing calls for selling.",
        "Tempting: B. Telling is for followers who are unable and unwilling or insecure."
      ]
    },
    {
      "n": 37,
      "section": "Section E — L6: Culture",
      "sub": "Hofstede's dimensions of culture",
      "stem": "In Hofstede's framework, power distance is:",
      "list": [],
      "options": [
        "The degree to which members of a society are integrated into groups",
        "The extent to which the less powerful members of a society accept that power is distributed unequally",
        "A society's tolerance for ambiguity",
        "The acceptance of a sexual division of labour"
      ],
      "answer": 1,
      "explain": [
        "Graham's definition of power distance. A is individualism vs collectivism; D is masculinity vs femininity."
      ]
    },
    {
      "n": 38,
      "stem": "Uncertainty avoidance refers to:",
      "list": [],
      "options": [
        "Whether a culture plans for the long or the short term",
        "How far men's and women's roles are separated",
        "How far a society values individual achievement",
        "A society's tolerance for ambiguity and uncertainty, and how far it searches for absolute truth (e.g. through rules and legislation)"
      ],
      "answer": 3,
      "explain": [
        "Uncertainty avoidance.",
        "Tempting: A, which is long-term orientation."
      ]
    },
    {
      "n": 39,
      "stem": "In a society, people see themselves mainly as members of tightly knit extended families and work groups that look after them in exchange for loyalty. On Hofstede's dimensions, this society scores high on:",
      "list": [],
      "options": [
        "Collectivism",
        "Individualism",
        "Masculinity",
        "Power distance"
      ],
      "answer": 0,
      "explain": [
        "Integration into tight groups means collectivism.",
        "Tempting: D. Power distance is about accepting inequality, not group ties."
      ]
    },
    {
      "n": 40,
      "stem": "Which statement about Hofstede's study, as Graham presents it, is accurate?",
      "list": [],
      "options": [
        "It interviewed chief executives in 17 countries",
        "It found that every country has many equally strong cultures",
        "It analysed a large database of IBM employee value scores from the 1970s, covering more than 70 countries, and identified five dimensions, including long- vs short-term orientation",
        "It replaced the GLOBE project"
      ],
      "answer": 2,
      "explain": [
        "IBM data from the 1970s, 70+ countries, five dimensions.",
        "Tempting: A. The 17,000 middle managers (in 62 countries) belong to GLOBE."
      ]
    },
    {
      "n": 41,
      "sub": "Goffee and Jones' four culture typologies",
      "stem": "Goffee and Jones classify organisational cultures on which two dimensions?",
      "list": [],
      "options": [
        "Individualism and power distance",
        "Task structure and position power",
        "Sociability and solidarity",
        "Concern for people and concern for production"
      ],
      "answer": 2,
      "explain": [
        "Sociability (friendly, empathetic, collegial) × solidarity (task focus, shared goals).",
        "Tempting: D (the Leadership Grid)."
      ]
    },
    {
      "n": 42,
      "stem": "Which culture is high on both sociability and solidarity, with inspirational, charismatic (often shared) leadership, and with friendship and performance going hand in hand?",
      "list": [],
      "options": [
        "Communal",
        "Networked",
        "Mercenary",
        "Fragmented"
      ],
      "answer": 0,
      "explain": [
        "Communal culture: high on both.",
        "Tempting: B."
      ]
    },
    {
      "n": 43,
      "stem": "In which culture are both sociability and solidarity low, so that individuals simply get on with their own work, are judged on productivity and quality, and have fixed job descriptions?",
      "list": [],
      "options": [
        "Communal",
        "Mercenary",
        "Networked",
        "Fragmented"
      ],
      "answer": 3,
      "explain": [
        "Fragmented culture: low on both.",
        "Tempting: B. Mercenary cultures are high on solidarity (goal focus)."
      ]
    },
    {
      "n": 44,
      "stem": "Members see each other as friends, help each other and share openly, but have little shared commitment to organisational goals. This is a:",
      "list": [],
      "options": [
        "Mercenary culture",
        "Networked culture",
        "Communal culture",
        "Fragmented culture"
      ],
      "answer": 1,
      "explain": [
        "Networked: high sociability, low solidarity.",
        "Tempting: C."
      ]
    },
    {
      "n": 45,
      "section": "Section F — L7: Groups and teams",
      "sub": "Defining characteristics of teamworking",
      "stem": "Bratton defines self-managed work teams (SMWTs) as:",
      "list": [],
      "options": [
        "Cross-functional work groups organised around work processes, completing an entire piece of work that requires several interdependent tasks, with substantial autonomy over how those tasks are done",
        "Any two people who interact at work",
        "Temporary committees with no decision-making authority",
        "Groups that management directs closely, step by step"
      ],
      "answer": 0,
      "explain": [
        "Bratton's SMWT definition.",
        "Tempting: D, the opposite of autonomy."
      ]
    },
    {
      "n": 46,
      "stem": "Bratton distinguishes work teams from ordinary work groups mainly by:",
      "list": [],
      "options": [
        "Their size: teams always have more than ten members",
        "Whether members like each other",
        "The degree of interdependence and of accountability (focused on the team as a whole), and their longevity as part of a redesigned structure",
        "Whether a manager is present"
      ],
      "answer": 2,
      "explain": [
        "Interdependence, team accountability and longevity.",
        "Tempting: D."
      ]
    },
    {
      "n": 47,
      "stem": "Which of the following is not one of Bratton's five principles of job design for self-managed teams?",
      "list": [],
      "options": [
        "Wholeness: the job includes all the tasks needed to complete a product or process",
        "Self-regulation and shared leadership",
        "Wellness and safety",
        "Strict separation of planning from doing"
      ],
      "answer": 3,
      "explain": [
        "The five principles are wholeness, learning, self-regulation and shared leadership, wellness and safety, and social interaction. Teams are \"a reversal of Taylorism\".",
        "Tempting: C."
      ]
    },
    {
      "n": 48,
      "sub": "Stages of team development",
      "stem": "Tuckman and Jensen's (1977) five stages of group development, in order, are:",
      "list": [],
      "options": [
        "Forming, norming, storming, performing, adjourning",
        "Forming, storming, norming, performing, adjourning",
        "Storming, forming, norming, adjourning, performing",
        "Unfreezing, moving, refreezing, performing, adjourning"
      ],
      "answer": 1,
      "explain": [
        "Forming, storming, norming, performing, adjourning.",
        "Tempting: A, which swaps two stages."
      ]
    },
    {
      "n": 49,
      "stem": "At which stage do members begin to accept differences of opinion, settle into their roles and cooperate, so that group cohesion grows?",
      "list": [],
      "options": [
        "Norming",
        "Storming",
        "Forming",
        "Adjourning"
      ],
      "answer": 0,
      "explain": [
        "Norming.",
        "Tempting: B. Storming is competition and conflict."
      ]
    },
    {
      "n": 50,
      "stem": "Gersick (1988) challenged the five-stage model with the idea that teams:",
      "list": [],
      "options": [
        "Always pass through the stages in a fixed order",
        "Perform best in the forming stage",
        "Show long periods of inertia, with a burst of activity at about the midpoint of their timeline (punctuated equilibrium)",
        "Never reach the performing stage"
      ],
      "answer": 2,
      "explain": [
        "Punctuated equilibrium.",
        "Tempting: A, which is the view Gersick challenged."
      ]
    },
    {
      "n": 51,
      "section": "Section G — L8: Organisational change",
      "sub": "Lewin's model",
      "stem": "Lewin's (1951) model of planned change consists of:",
      "list": [],
      "options": [
        "Urgency, coalition, vision, communication",
        "Forming, storming, norming",
        "Unfreezing the present situation, movement to a new state, and refreezing the new state to make it enduring",
        "Diagnosis, consultation, implementation, audit"
      ],
      "answer": 2,
      "explain": [
        "Unfreezing, movement, refreezing.",
        "Tempting: A (Kotter's first four stages)."
      ]
    },
    {
      "n": 52,
      "stem": "In Lewin's force-field analysis, how is the present situation \"unfrozen\"?",
      "list": [],
      "options": [
        "By increasing the driving forces for change, reducing the resisting forces, or both",
        "Only by removing every employee who resists",
        "By declaring the change complete",
        "By freezing all budgets"
      ],
      "answer": 0,
      "explain": [
        "Bratton: increase driving forces, decrease resisting forces, or combine both.",
        "Tempting: B."
      ]
    },
    {
      "n": 53,
      "stem": "What is the main criticism of Lewin's refreezing stage?",
      "list": [],
      "options": [
        "It ignores the forces that drive change",
        "In fluid, volatile environments it is \"quaintly linear and static\" and may undermine continuous learning",
        "It requires too much employee participation",
        "It was designed only for national cultures"
      ],
      "answer": 1,
      "explain": [
        "\"Quaintly linear and static\". Graham adds the process may need repeating.",
        "Tempting: A. Force-field analysis is central to Lewin."
      ]
    },
    {
      "n": 54,
      "sub": "Kotter's model",
      "stem": "The first stage of Kotter's eight-stage model is:",
      "list": [],
      "options": [
        "Create the guiding coalition",
        "Generate short-term wins",
        "Anchor new approaches in the culture",
        "Establish a sense of urgency, which visible crises can help to create"
      ],
      "answer": 3,
      "explain": [
        "Establish urgency. Kotter: visible crises are \"enormously helpful\".",
        "Tempting: A (stage 2)."
      ]
    },
    {
      "n": 55,
      "stem": "Mapped onto Lewin's model, which of Kotter's stages correspond to movement?",
      "list": [],
      "options": [
        "Empower broad-based action, generate short-term wins, consolidate gains and produce more change",
        "Establish urgency, create the coalition, develop a vision, communicate the vision",
        "Anchor new approaches in the culture",
        "Develop a vision and strategy only"
      ],
      "answer": 0,
      "explain": [
        "Stages 5–7 = movement; 1–4 = unfreezing; 8 = refreezing.",
        "Tempting: B (unfreezing)."
      ]
    },
    {
      "n": 56,
      "stem": "What did Kotter's research find about successful transformational change?",
      "list": [],
      "options": [
        "Leaders can skip stages if they move quickly",
        "The order of the stages does not matter",
        "It goes through all eight stages, in sequence",
        "It needs only the first and last stages"
      ],
      "answer": 2,
      "explain": [
        "All eight stages, in sequence.",
        "Tempting: A. Skipping or rushing stages is one of the errors."
      ]
    },
    {
      "n": 57,
      "section": "Section H — L9: Power",
      "note": "The board question was blank, so these questions come from the lecture.",
      "stem": "Power was defined in the lecture as:",
      "list": [],
      "options": [
        "The formal right to make decisions",
        "The capacity of individuals to overcome resistance from others, exert their will and produce results consistent with their interests or objectives",
        "A shared set of values and norms",
        "Influence through friendship alone"
      ],
      "answer": 1,
      "explain": [
        "Graham's definition.",
        "Tempting: A, which is authority."
      ]
    },
    {
      "n": 58,
      "stem": "In the lecture's typology of power sources, economic power is about:",
      "list": [],
      "options": [
        "Physical strength",
        "Setting rules",
        "Setting norms and values",
        "Distributing resources"
      ],
      "answer": 3,
      "explain": [
        "Military = physical strength; political = setting rules; economic = distributing resources; ideological = setting norms and values.",
        "Tempting: B."
      ]
    },
    {
      "n": 59,
      "stem": "What point does Graham use Machiavelli's The Prince to make?",
      "list": [],
      "options": [
        "How one lives is far from how one ought to live, so ignoring power and politics in organisations is naive and can carry real consequences",
        "Power should always be shared equally",
        "Ethics and power are unrelated",
        "Bureaucracy removes all politics"
      ],
      "answer": 0,
      "explain": [
        "Graham's reading of Machiavelli: ignoring power is naive, although its self-preservation ethic is \"troubling\".",
        "Tempting: B."
      ]
    },
    {
      "n": 60,
      "stem": "Which of the following is not one of the influence tactics discussed in the lecture?",
      "list": [],
      "options": [
        "Reason",
        "Coalition",
        "Job enrichment",
        "Bargaining"
      ],
      "answer": 2,
      "explain": [
        "The tactics are assertiveness, reason, friendliness, bargaining, sanctions, higher authority and coalition. Job enrichment is a job design idea."
      ]
    },
    {
      "n": 61,
      "section": "Section I — Intersectionality",
      "stem": "Collins and Bilge (2016), cited by Bratton, define intersectionality as a way of understanding complexity in which:",
      "list": [],
      "options": [
        "Class is the single most important axis of social division",
        "People's lives and the organisation of power are shaped not by a single axis of social division (race, gender or class) but by many axes that work together and influence each other",
        "Personality traits combine to form sixteen types",
        "National cultures can be averaged into dimensions"
      ],
      "answer": 1,
      "explain": [
        "Collins and Bilge (2016), in Ch. 3.",
        "Tempting: A, the view intersectionality critiques."
      ]
    },
    {
      "n": 62,
      "stem": "According to feminist and critical race scholars, what is the main problem with treating class as the primary source of difference?",
      "list": [],
      "options": [
        "Class cannot be measured",
        "Class has no effect on life chances",
        "It overstates the importance of gender",
        "It fosters a blindness to other dimensions of difference that intersect with class in shaping people's experiences"
      ],
      "answer": 3,
      "explain": [
        "Prasad et al. (2018): fixating on class produces blindness to other dimensions.",
        "Tempting: C."
      ]
    },
    {
      "n": 63,
      "stem": "Intersectionality treats class, race, gender, sexuality, age and disability as:",
      "list": [],
      "options": [
        "Building on each other and working together, rather than as separate, mutually exclusive categories",
        "Separate categories to be studied one at a time",
        "Matters of personal preference rather than power",
        "Relevant only outside the workplace"
      ],
      "answer": 0,
      "explain": [
        "Intersectionality is a pluralistic framework in which the axes \"build on each other and work together\".",
        "Tempting: B."
      ]
    },
    {
      "n": 64,
      "stem": "Hearn and Louvier (2017) identify which challenge in intersectional research on diversity in organisations?",
      "list": [],
      "options": [
        "Finding enough statistical data",
        "Showing that difference does not matter",
        "Keeping a focus on difference without ignoring structural, asymmetrical power relations",
        "Replacing qualitative methods with surveys"
      ],
      "answer": 2,
      "explain": [
        "Hearn and Louvier (2017).",
        "Tempting: B."
      ]
    },
    {
      "n": 65,
      "stem": "Why does Graham say intersectionality matters for the study of personality and identity?",
      "list": [],
      "options": [
        "Because everyone has a single fixed identity",
        "Because organisations are made up of many personalities and identities (such as national and gender identity) that intersect, making the workplace a complex and difficult space for them to come together",
        "Because identity is irrelevant to work",
        "Because the Big Five already captures identity fully"
      ],
      "answer": 1,
      "explain": [
        "In L2, Graham says organisations are \"the perfect place\" for identities to intersect, but a difficult and complicated space.",
        "Tempting: D."
      ]
    },
    {
      "n": 66,
      "stem": "In the motivation and learning lecture, intersectionality is used to show that access to workplace learning:",
      "list": [],
      "options": [
        "Is identical for everyone in a knowledge economy",
        "Depends only on intelligence",
        "Is determined solely by personality type",
        "Is shaped by social class, ethnicity, culture and gender together, and by the power relations within them"
      ],
      "answer": 3,
      "explain": [
        "In L3, Graham brings together social class, ethnicity, culture, gender and power relations to explain access to learning.",
        "Tempting: B."
      ]
    },
    {
      "n": 67,
      "stem": "Applying intersectionality to organisational change, Graham's \"great paradox\" warns that:",
      "list": [],
      "options": [
        "Change can increase the vulnerability of workers who are already precarious, often along gender and class lines, because the agenda is set by the powerful",
        "Change always benefits everyone equally",
        "Resistance to change is purely individual",
        "Change has no link to power"
      ],
      "answer": 0,
      "explain": [
        "L8's closing paradox.",
        "Tempting: C."
      ]
    },
    {
      "n": 68,
      "stem": "Applied to groups and teams, Bratton notes that team processes are complex and contentious, and strongly influenced by:",
      "list": [],
      "options": [
        "The number of meetings held",
        "Office layout alone",
        "Members' individual characteristics and dominant gender, race and power patterns",
        "The JCM's five core characteristics only"
      ],
      "answer": 2,
      "explain": [
        "Ch. 9: team processes are influenced by dominant gender, race and power patterns.",
        "Tempting: D."
      ]
    }
  ]
};

// The caption-based mocks from "OB caption-based mock exams 2 & 3" (14 December 2026), built only
// from Graham's recorded lectures. The doc calls them Mock Exam 2 and 3; here they're Captions Mock 2 and 3.
export const CAPTIONS = [
  {
    "id": "cap-2",
    "label": "Captions Mock 2",
    "title": "Graham's definitions and examples",
    "source": "OB caption-based mock exams: Mock Exam 2 (14 December 2026)",
    "intro": "30 questions · 45 minutes · one best answer per question. The answer key follows Q30.",
    "score": "Answer spread: A 8, B 7, C 7, D 8.",
    "questions": [
      {
        "n": 1,
        "stem": "In the lecture, an organisation is described as a group with a common interest that has several defining features. Which of the following is not one of them?",
        "list": [],
        "options": [
          "Members share common interests and goals",
          "Members consciously design a structure and a series of processes",
          "There are boundaries around who is, and is not, a member",
          "Members must be paid employees of the organisation"
        ],
        "answer": 3,
        "explain": [
          "A, B and C are part of the definition (common interests, conscious design, membership boundaries). Paid employment isn't: Graham's examples include voluntary and community groups, and he notes that voluntary work is unremunerated.",
          "Concept: Definition of an organisation · L1."
        ]
      },
      {
        "n": 2,
        "stem": "Graham accepts the textbook definition of work (physical and mental activity at a particular place and time, with a degree of obligation, in return for pay and rewards) but adds a caveat. Which best reflects it?",
        "list": [],
        "options": [
          "Work should be defined only by the wage that is paid",
          "We need a holistic view: not all work is paid (for example, voluntary work), and work is a key part of people's identity",
          "Work happens only within the 9-to-5 working day",
          "Intrinsic rewards are irrelevant to defining work"
        ],
        "answer": 1,
        "explain": [
          "He accepts the textbook definition but stresses that work is \"a key part of our identity\" and that voluntary work is unpaid. A and D strip out intrinsic rewards; C confuses work with time.",
          "Concept: Definition of work · L1."
        ]
      },
      {
        "n": 3,
        "stem": "To frame well-being at work, Graham uses the World Health Organization's definition of health, which describes health as:",
        "list": [],
        "options": [
          "A state of complete physical, mental and social well-being, not merely the absence of disease or infirmity",
          "The absence of workplace injury",
          "A balance between job demands and job control",
          "Being comfortable at work for at least half the working week"
        ],
        "answer": 0,
        "explain": [
          "The WHO definition, quoted in L1. C describes the demand-control model, which he calls \"background\"",
          "Concept: Well-being · L1."
        ]
      },
      {
        "n": 4,
        "stem": "In the job characteristics model, which core job dimension leads most directly to the psychological state of experienced responsibility for the outcomes of the work?",
        "list": [],
        "options": [
          "Skill variety",
          "Task significance",
          "Autonomy",
          "Feedback"
        ],
        "answer": 2,
        "explain": [
          "Autonomy → experienced responsibility. Skill variety and task significance → experienced meaningfulness; feedback → knowledge of results.",
          "Concept: JCM · L1."
        ]
      },
      {
        "n": 5,
        "stem": "Graham reminds you that the job characteristics model was developed in the late 1970s and early 1980s, alongside emerging Japanese business practices. Why does this matter?",
        "list": [],
        "options": [
          "It shows the model was designed for manufacturing robots",
          "The model requires trade-union representation to work",
          "It proves the model works in every economy",
          "Those practices involved quality circles, team working, stable employment, and an absence of trade unions and workplace conflict, which is very different from many Western workplaces where unions represent workers"
        ],
        "answer": 3,
        "explain": [
          "His point: the model was developed alongside Japanese practices (quality circles, stable employment, no unions or conflict), so applying it to Western, unionised workplaces is a limitation. B reverses this.",
          "Concept: JCM critique and context · L1."
        ]
      },
      {
        "n": 6,
        "stem": "In the personality lecture, Graham draws on the Hawthorne studies to make which point?",
        "list": [],
        "options": [
          "Monitoring work arrangements tends to change the way people work, which suggests personality and behaviour can change with circumstances",
          "Personality is fixed by adulthood",
          "Lighting is the main influence on personality",
          "Personality has no relevance at work"
        ],
        "answer": 0,
        "explain": [
          "In L2 he reuses Hawthorne: monitoring people changed how they worked, so behaviour and personality respond to circumstances. B contradicts his socio-cultural emphasis.",
          "Concept: Hawthorne applied to personality · L2."
        ]
      },
      {
        "n": 7,
        "stem": "Graham warns that perception is subjective and largely automatic. Which tendency does he highlight as especially important?",
        "list": [],
        "options": [
          "Perception always records reality accurately",
          "Perception relies only on bottom-up sensory data",
          "Perception often adjusts incoming data to fit our existing schemata",
          "Perception is the same for everyone in a culture"
        ],
        "answer": 2,
        "explain": [
          "\"Be aware\": perception is subjective and automatic, and we adjust data to fit our schemata. B describes the opposite (bottom-up processing only)",
          "Concept: Perception and schemata · L2."
        ]
      },
      {
        "n": 8,
        "stem": "The psychological contract refers to:",
        "list": [],
        "options": [
          "The written employment contract signed at the start of a job",
          "The unwritten expectations and obligations that employees and employers believe they owe each other",
          "A collective agreement negotiated by trade unions",
          "A legal duty of care for health and safety"
        ],
        "answer": 1,
        "explain": [
          "He describes it as unwritten expectations sitting alongside the written contract, \"just as there is a social contract\". A is the formal contract, the very thing he contrasts it with.",
          "Concept: Psychological contract · L2, L9."
        ]
      },
      {
        "n": 9,
        "stem": "Despite repeated rejections, a graduate keeps applying for jobs for eight months. Graham's definition of motivation describes three dimensions. Which one does this behaviour illustrate most clearly?",
        "list": [],
        "options": [
          "Intensity",
          "Persistence",
          "Direction",
          "Valence"
        ],
        "answer": 1,
        "explain": [
          "Persistence = how long effort is sustained. Intensity = how hard you try; direction = where effort is aimed. D is a Vroom term, not part of the definition.",
          "Concept: Definition of motivation · L3."
        ]
      },
      {
        "n": 10,
        "stem": "Which of the following is an intrinsic motivator at the individual level, as Graham describes it?",
        "list": [],
        "options": [
          "A pay increase",
          "A detailed position description",
          "A higher position in the hierarchy",
          "Feeling that you are making a meaningful contribution and doing good in the world"
        ],
        "answer": 3,
        "explain": [
          "Intrinsic motivators come from within (values formed through national and family culture). A, B and C are the extrinsic motivators he lists: pay, position description, hierarchy.",
          "Concept: Intrinsic vs extrinsic · L3."
        ]
      },
      {
        "n": 11,
        "stem": "Graham says it is \"really important\" to consider the sociological analysis of motivation. What is its main argument?",
        "list": [],
        "options": [
          "Psychological theories overlook how the wider social context (for example, the structure of work, alienation and culture) shapes motivation",
          "Motivation is purely biological",
          "Only financial rewards matter",
          "Motivation can be measured exactly with Vroom's formula"
        ],
        "answer": 0,
        "explain": [
          "The sociological critique brings in alienation (Marx; at the root of Taylorism and Fordism) and culture. D overstates the precision of Vroom's model.",
          "Concept: Sociological analysis of motivation · L3."
        ]
      },
      {
        "n": 12,
        "stem": "While working on a client report, a new analyst overhears colleagues discussing how to handle a difficult client. Without setting out to learn anything, she picks up an approach she later uses herself. This is best described as:",
        "list": [],
        "options": [
          "Formal learning",
          "Non-formal learning",
          "Incidental learning",
          "Informal learning"
        ],
        "answer": 2,
        "explain": [
          "Incidental learning is an unplanned by-product of another activity. D (informal) is close, but informal learning is intended, just unstructured. A and B are organised learning.",
          "Concept: Types of learning · L3."
        ]
      },
      {
        "n": 13,
        "stem": "Graham describes the idea that good leadership can be learned as \"very important\". What implication does he draw from it?",
        "list": [],
        "options": [
          "Leadership roles should never be based on gender or ethnic bias, because leadership is not reserved for people with particular inborn traits",
          "Leadership training is a waste of resources",
          "Only people with the right physical traits should be promoted",
          "Leaders cannot change their style"
        ],
        "answer": 0,
        "explain": [
          "\"Very important\": if leadership can be learned, there are no grounds for gender or ethnic bias in choosing leaders. C is the old trait assumption he rejects.",
          "Concept: Leadership can be learned · L4."
        ]
      },
      {
        "n": 14,
        "stem": "In the Ohio State studies, \"consideration\" refers to:",
        "list": [],
        "options": [
          "Defining and structuring the roles of the leader and followers",
          "Concern for production",
          "Follower readiness",
          "A job relationship characterised by mutual trust and respect for followers' ideas and feelings"
        ],
        "answer": 3,
        "explain": [
          "Consideration = trust and respect \"at the heart\". A is initiating structure; B is the Managerial Grid; C is Hersey-Blanchard.",
          "Concept: Ohio State studies · L4."
        ]
      },
      {
        "n": 15,
        "stem": "A sales manager motivates her team by spelling out each person's role and targets, rewarding those who hit them and penalising deviation from procedure. Her approach is best described as:",
        "list": [],
        "options": [
          "Transformational leadership",
          "Transactional leadership",
          "Distributed leadership",
          "Authentic leadership"
        ],
        "answer": 1,
        "explain": [
          "Transactional leaders clarify roles, exchange rewards for performance and punish deviation. A would use vision and symbols.",
          "Concept: Transactional leadership · L4."
        ]
      },
      {
        "n": 16,
        "stem": "Graham uses Martin Luther King to illustrate that leadership is best understood as arising from:",
        "list": [],
        "options": [
          "Formal position alone",
          "Personality traits alone",
          "A combination of traits, the situation, and followership",
          "Transactional exchanges of rewards"
        ],
        "answer": 2,
        "explain": [
          "His MLK example: traits + situation + followers. A and B are each only one part of the picture.",
          "Concept: Leadership as interaction · L4."
        ]
      },
      {
        "n": 17,
        "stem": "Leaders who act as role models of ethical behaviour, communicating and modelling moral standards in a socialised, charismatic way, fit which approach?",
        "list": [],
        "options": [
          "Transactional leadership",
          "Leader-member exchange",
          "Ethical leadership",
          "Pacesetting leadership"
        ],
        "answer": 2,
        "explain": [
          "Ethical leaders role-model moral standards (L4; \"leaders embody ethics\", L9). D is one of Goleman's styles.",
          "Concept: Ethical leadership · L4, L9."
        ]
      },
      {
        "n": 18,
        "stem": "Graham links China's cultural profile to Confucian philosophy. What is this philosophy mainly concerned with?",
        "list": [],
        "options": [
          "Social order and harmony, achieved by defining what different interpersonal relationships in society should be",
          "Individual achievement and competition",
          "Rejecting hierarchy in favour of equality",
          "Short-term profit maximisation"
        ],
        "answer": 0,
        "explain": [
          "Quoted almost word for word: \"social order and harmony by defining what different interpersonal relationships should be\". C reverses it, since Confucianism accepts hierarchy.",
          "Concept: China and Confucianism · L6."
        ]
      },
      {
        "n": 19,
        "stem": "The GLOBE project distinguishes institutional collectivism from in-group collectivism. In-group collectivism refers to:",
        "list": [],
        "options": [
          "Whether society rewards performance improvement",
          "Whether people are comfortable with confrontation",
          "How far a society plans for the future",
          "How far individuals express pride, loyalty and cohesiveness in their organisations or families"
        ],
        "answer": 3,
        "explain": [
          "In-group collectivism is pride and loyalty in organisations and families. B is assertiveness; C is future orientation; A is performance orientation.",
          "Concept: GLOBE · L6."
        ]
      },
      {
        "n": 20,
        "stem": "In Deal and Kennedy's typology, a trading floor where decisions are fast, risks are high and feedback is immediate is a:",
        "list": [],
        "options": [
          "Process culture",
          "Macho culture",
          "Bet-your-company culture",
          "Work hard/play hard culture"
        ],
        "answer": 1,
        "explain": [
          "Macho = fast decisions and high risk (traders). C = high stakes with slow feedback (NASA); D = fun and customer-focused.",
          "Concept: Deal & Kennedy · L6 reading."
        ]
      },
      {
        "n": 21,
        "stem": "Organisational change is defined in the lecture as:",
        "list": [],
        "options": [
          "Any unplanned disruption in the organisation's environment",
          "A change in national culture",
          "A structured process of shifting the organisation from its current state to a desired future state",
          "The replacement of senior management"
        ],
        "answer": 2,
        "explain": [
          "\"Really important\": change is a structured process from the current state to a desired future state. A describes an external shock, which is a trigger for change, not change itself.",
          "Concept: Definition of change · L8."
        ]
      },
      {
        "n": 22,
        "stem": "A key member of a team resigns in the middle of a restructuring, and the organisation loses vital know-how. Which organisational source of resistance to change is this?",
        "list": [],
        "options": [
          "Structural inertia",
          "Loss of expertise",
          "Established resource allocations",
          "Fear of the unknown"
        ],
        "answer": 1,
        "explain": [
          "Graham: \"a loss of experience where a key member of a team resigns\". A is inertia built into systems; C is existing resource patterns; D is an individual source of resistance.",
          "Concept: Organisational resistance · L8."
        ]
      },
      {
        "n": 23,
        "stem": "In Graham's Heathrow Airport case, who were the change agents?",
        "list": [],
        "options": [
          "External consultants only",
          "The chief executive alone",
          "Government regulators",
          "A combination of managers and non-managers"
        ],
        "answer": 3,
        "explain": [
          "In the Heathrow case the change agents were managers and non-managers, \"a pattern you'll typically see\"",
          "Concept: Heathrow case · L8."
        ]
      },
      {
        "n": 24,
        "stem": "Which of the following is not one of the values underpinning organisational development (OD), as presented in the lecture?",
        "list": [],
        "options": [
          "Unity of command",
          "Respect for employees",
          "Power equalisation",
          "Confrontation"
        ],
        "answer": 0,
        "explain": [
          "The OD values are respect, trust, power equalisation, confrontation and participation. Unity of command is one of Fayol's classical principles.",
          "Concept: OD values · L8."
        ]
      },
      {
        "n": 25,
        "stem": "A senior manager rejects a detailed cost-benefit analysis and chooses a supplier because she \"has a good feeling about them\". Which of the individual-level limits on rational decision making does this illustrate?",
        "list": [],
        "options": [
          "Information-processing failure",
          "Intuition and emotion",
          "Groupthink",
          "Escalation of commitment"
        ],
        "answer": 1,
        "explain": [
          "\"Intuition and emotion will sometimes overrule a rational decision.\" D needs an earlier decision being defended; C is a group-level limit.",
          "Concept: Limits on rationality · L9."
        ]
      },
      {
        "n": 26,
        "stem": "Graham notes that organisations supply the digital devices we use, the clothes we wear and the food we eat, so ethical procurement matters. This is an example of which category of ethical issue?",
        "list": [],
        "options": [
          "Governance issues",
          "Political issues",
          "Consumer issues",
          "Employment issues"
        ],
        "answer": 2,
        "explain": [
          "Devices, clothes and food are consumer issues, which is why ethical procurement matters.",
          "Concept: Ethical issues · L9."
        ]
      },
      {
        "n": 27,
        "stem": "Drawing on the welfare tradition (including Elizabeth Fry's work towards health and safety legislation), how does Graham describe the role of human resource management?",
        "list": [],
        "options": [
          "As a purely administrative payroll function",
          "As the department responsible for marketing",
          "As a barrier to ethical behaviour",
          "As an \"ethical champion\" that ensures working conditions are safe and humane"
        ],
        "answer": 3,
        "explain": [
          "HRM as \"ethical champion\" and welfare officer, rooted in the welfare tradition (Fry and health and safety law)",
          "Concept: HRM and ethics · L9."
        ]
      },
      {
        "n": 28,
        "stem": "A company funds local community charities and scholarships over and above its economic, legal and ethical duties. Which CSR responsibility is this?",
        "list": [],
        "options": [
          "Philanthropic",
          "Economic",
          "Legal",
          "Ethical"
        ],
        "answer": 0,
        "explain": [
          "Philanthropic = discretionary giving beyond the economic, legal and ethical layers.",
          "Concept: CSR / stakeholder theory · L9."
        ]
      },
      {
        "n": 29,
        "stem": "According to the lecture, which conditions make organisational politics more visible?",
        "list": [],
        "options": [
          "Change, uncertainty, competition over managerial careers, and job insecurity",
          "Stable markets and secure jobs",
          "Clear rules and full information",
          "Strong job design using the JCM"
        ],
        "answer": 0,
        "explain": [
          "He lists change, uncertainty, managerial careers (\"override a friendship to progress\") and job insecurity. B and C describe conditions that reduce politics.",
          "Concept: Organisational politics · L9."
        ]
      },
      {
        "n": 30,
        "stem": "A staff union calls a strike after negotiations over terms and conditions break down. Which form of conflict described in the lecture is this?",
        "list": [],
        "options": [
          "Interpersonal conflict",
          "Deviant behaviour",
          "Role conflict",
          "Industrial (workplace) conflict"
        ],
        "answer": 3,
        "explain": [
          "Strikes are industrial conflict. B (deviant behaviour) is individual rule-breaking.",
          "Concept: Forms of conflict · L9."
        ]
      }
    ]
  },
  {
    "id": "cap-3",
    "label": "Captions Mock 3",
    "title": "The harder caption mock",
    "source": "OB caption-based mock exams: Mock Exam 3 (14 December 2026)",
    "intro": "30 questions · 45 minutes · one best answer per question. This one is harder: more scenarios, cross-lecture links and close distinctions. The answer key follows Q30.",
    "score": "Answer spread: A 8, B 7, C 7, D 8. If you score under 70% (under 21 out of 30), reread the L9 and L2 captions or slides: they carry most of the difficulty here.",
    "questions": [
      {
        "n": 1,
        "stem": "Graham contrasts Theory X with Theory Y. How does he characterise Theory Y?",
        "list": [],
        "options": [
          "People are controlled by the organisation and must be closely supervised",
          "People see the organisation as an integral part of who they are, part of their identity",
          "Work has little bearing on people's identity",
          "People are motivated only by extrinsic rewards"
        ],
        "answer": 1,
        "explain": [
          "His wording: \"the organisation is an integral part of who we are, as our identity\". A is Theory X. He adds that work is only one part of life, but a significant one for health and well-being.",
          "Concept: Theory X / Y · L1."
        ]
      },
      {
        "n": 2,
        "stem": "A climate-action manager's job is redesigned using only the job characteristics model: more variety, more autonomy, more feedback. Following Graham's critique, what is this redesign most likely to overlook?",
        "list": [],
        "options": [
          "Skill variety",
          "The psychological state of experienced meaningfulness",
          "The need for any feedback at all",
          "The social characteristics of the job, and its demanding, negative features"
        ],
        "answer": 3,
        "explain": [
          "His JCM criticisms: a narrow set of motivational characteristics that neglects social characteristics and negative, demanding job features. A, B and C are things the model already includes.",
          "Concept: JCM critique · L1."
        ]
      },
      {
        "n": 3,
        "stem": "Graham lists several preconditions of burnout. Which does he single out as probably the biggest?",
        "list": [],
        "options": [
          "The stressors associated with doing the work itself",
          "Limited job advancement opportunities",
          "Reinforcement contingencies",
          "A lack of resources"
        ],
        "answer": 0,
        "explain": [
          "All four are listed as preconditions, but he says \"probably one of the biggest\" is the stressors associated with doing the work. A close-reading trap.",
          "Concept: Burnout · L1."
        ]
      },
      {
        "n": 4,
        "stem": "Graham says three families of personality theory have \"really dominated\". Which of the following is not one of them?",
        "list": [],
        "options": [
          "Trait-based theories",
          "Psychodynamic theories",
          "Biological theories of inherited temperament",
          "Socio-cultural theories"
        ],
        "answer": 2,
        "explain": [
          "The three are trait, psychodynamic and socio-cultural. Biological temperament isn't one of them.",
          "Concept: Personality theories · L2."
        ]
      },
      {
        "n": 5,
        "stem": "In Graham's lecture, the phenomenological approach to personality is presented as an example of:",
        "list": [],
        "options": [
          "Trait theory",
          "Psychodynamic theory",
          "Socio-cultural theory, alongside the social-cognitive approach",
          "A content theory of motivation"
        ],
        "answer": 2,
        "explain": [
          "\"Examples of socio-cultural theories are the social cognitive approach and the phenomenological approach.\" Students often wrongly file it under psychodynamic.",
          "Concept: Socio-cultural theories · L2."
        ]
      },
      {
        "n": 6,
        "stem": "While emphasising how culture and lifelong social experience shape personality, Graham adds a caution. Which?",
        "list": [],
        "options": [
          "The important role of early childhood development in personality and identity is often overlooked",
          "Personality is unrelated to identity",
          "Childhood experiences matter only to psychodynamic theorists, not to OB",
          "Personality can't be applied in the workplace"
        ],
        "answer": 0,
        "explain": [
          "\"I think it's often overlooked, the very important role that early childhood development plays in our personality and our identity.\" C is the trap: he treats this as OB-relevant, not just Freudian.",
          "Concept: Personality and identity · L2."
        ]
      },
      {
        "n": 7,
        "stem": "A graduate describes herself as confident, ambitious, assertive and energetic, and says she most enjoys leading others. In Holland's job-fit model, she most closely matches which type?",
        "list": [],
        "options": [
          "Social",
          "Conventional",
          "Investigative",
          "Enterprising"
        ],
        "answer": 3,
        "explain": [
          "Enterprising = confident, ambitious, assertive, energetic, prefers leading others; he adds that these are often transformational leaders. B (conventional) is the rule-bound type he linked to banking.",
          "Concept: Holland's job fit · L2."
        ]
      },
      {
        "n": 8,
        "stem": "An HR analyst finds that the experiences of working-class women of colour in a firm cannot be explained by looking at gender, class and ethnicity one at a time. This is best captured by:",
        "list": [],
        "options": [
          "Trait theory",
          "Intersectionality: overlapping social identities combine to create distinct experiences of advantage and disadvantage",
          "The Hawthorne effect",
          "Social capital"
        ],
        "answer": 1,
        "explain": [
          "Intersectionality: identities combine and can't be analysed one at a time. This is the lens of his intersectionality discussion board.",
          "Concept: Intersectionality · L2 / board."
        ]
      },
      {
        "n": 9,
        "stem": "A team leader drafts an angry reply to a colleague, then deletes it and waits until the next day to respond calmly. In Graham's account of Goleman's emotional intelligence, this illustrates:",
        "list": [],
        "options": [
          "Managing emotions well in ourselves: resisting or delaying an impulse that could be harmful",
          "Social skill",
          "Empathy",
          "Motivating ourselves"
        ],
        "answer": 0,
        "explain": [
          "Goleman, in Graham's account: EI \"helps us to manage impulses and delay or resist an impulse that can be harmful\". B and C concern other people; D is about drive.",
          "Concept: Emotional intelligence · L2."
        ]
      },
      {
        "n": 10,
        "stem": "An employee judges whether her pay is fair by comparing it with what she earned in her previous role at a different company. In equity theory, this is a:",
        "list": [],
        "options": [
          "Self-inside comparison",
          "Other-inside comparison",
          "Self-outside comparison",
          "Other-outside comparison"
        ],
        "answer": 2,
        "explain": [
          "Self (her own experience) + outside (another organisation). A would be her own earlier role in the same firm. The earlier sets used self-inside and other-outside, so this tests the remaining cell.",
          "Concept: Equity theory · L3."
        ]
      },
      {
        "n": 11,
        "stem": "A remote content moderator works alone in eight-hour shifts, with no contact with colleagues and no sense of belonging to a work community. Which dimension of alienation is most clearly at play?",
        "list": [],
        "options": [
          "Powerlessness",
          "Meaninglessness",
          "Self-estrangement",
          "Isolation"
        ],
        "answer": 3,
        "explain": [
          "Isolation = cut off from social relations at work. Powerlessness = no control; meaninglessness = no sense of purpose; self-estrangement = work feels alien to the self.",
          "Concept: Alienation (Marx) · L3."
        ]
      },
      {
        "n": 12,
        "stem": "In the social-learning part of L3, Graham defines self-efficacy as:",
        "list": [],
        "options": [
          "The extent to which a job provides autonomy",
          "The extent, or strength, of a person's belief in their own ability to complete tasks and reach goals",
          "A reward that follows desired behaviour",
          "Knowledge captured in manuals and procedures"
        ],
        "answer": 1,
        "explain": [
          "\"Self-efficacy is the extent or strength of one's belief in one's own ability\" to complete tasks or reach goals. D is procedural knowledge; C is reinforcement.",
          "Concept: Social learning / self-efficacy · L3."
        ]
      },
      {
        "n": 13,
        "stem": "Linking Holland's model to today's economy, how does Graham describe knowledge workers?",
        "list": [],
        "options": [
          "As workers whose skills have been made obsolete by technology",
          "As the \"new human capital\", where skills and knowledge are essentially a form of power",
          "As manual workers in human services",
          "As people best managed through Taylorist job simplification"
        ],
        "answer": 1,
        "explain": [
          "\"The new human capital, where skills and knowledge are essentially a form of power.\" This ties L2 (Holland) to L3 (human capital) and L9 (power)",
          "Concept: Human capital · L2, L3."
        ]
      },
      {
        "n": 14,
        "stem": "What does Graham note about the Hersey-Blanchard situational leadership model?",
        "list": [],
        "options": [
          "It assumes leaders cannot change their style",
          "It was abandoned because it ignores followers",
          "It focuses only on task, never on relationships",
          "It parallels paternalism and maternalism (followers gain control as their capacity grows, like a child) and is still used in consultancy"
        ],
        "answer": 3,
        "explain": [
          "He draws the parallel with paternalism and maternalism and says it \"continues to be used in a consultancy kind of way\". A describes Fiedler's assumption.",
          "Concept: Hersey-Blanchard · L4."
        ]
      },
      {
        "n": 15,
        "stem": "A team of highly trained air traffic controllers works under strict, clear procedures. Their supervisor's direction adds little to how the work is done. Graham's question \"is leadership always necessary?\" points to:",
        "list": [],
        "options": [
          "Substitutes for leadership: strong abilities and knowledge, plus clear structures and directives, can make a leader's behaviour unnecessary",
          "A need for a low-LPC leader",
          "A need for the delegating style",
          "A need for transactional leadership"
        ],
        "answer": 0,
        "explain": [
          "\"Is leadership always necessary?\" Strong abilities and knowledge, plus clear directives, can make a leader's behaviour unnecessary. B, C and D all assume leadership is still needed.",
          "Concept: Substitutes for leadership · L4."
        ]
      },
      {
        "n": 16,
        "stem": "Graham's guidance on Goleman's six leadership styles was \"just be aware\", but he flags one row of the table as very important for the assignment. Which row?",
        "list": [],
        "options": [
          "The style's modus operandi",
          "The style \"in a phrase\"",
          "The style's overall impact on (organisational) climate",
          "The underlying emotional-intelligence competencies"
        ],
        "answer": 2,
        "explain": [
          "The \"overall impact on climate\" row matters because the assignment is about climate-action teams. A, B and D are real rows of the table but not the one he flagged.",
          "Concept: Goleman's styles · L4."
        ]
      },
      {
        "n": 17,
        "stem": "In the Heathrow Airport change, the emphasis on transformational change was aligned with transformational leadership. What did that leadership emphasise?",
        "list": [],
        "options": [
          "Symbolic behaviour and vision that bring people with the change",
          "Close supervision and punishment of deviation",
          "Removing all change agents below management level",
          "Leaving the change to happen informally over decades"
        ],
        "answer": 0,
        "explain": [
          "Heathrow: \"very much an emphasis on symbolic behaviour\", with transformational change aligned to transformational leadership. B is transactional.",
          "Concept: Change × leadership · L8, L4."
        ]
      },
      {
        "n": 18,
        "stem": "Graham defines national culture as:",
        "list": [],
        "options": [
          "The formal laws of a nation-state",
          "A country's GDP and industrial structure",
          "The shared values of one organisation",
          "A system of values and norms, shaped and shared among a group of people, that together make up a design for living"
        ],
        "answer": 3,
        "explain": [
          "His definition: values and norms shared among a group that \"constitute a design for living\". He also points to material symbols such as churches, shrines and sacred landscapes. C confuses national with organisational culture.",
          "Concept: National culture · L6."
        ]
      },
      {
        "n": 19,
        "stem": "Which power theorist, cited by Graham, saw culture as a form of hegemony, that is, a way in which individuals are dominated?",
        "list": [],
        "options": [
          "Hannah Arendt",
          "Michel Foucault",
          "Antonio Gramsci",
          "Steven Lukes"
        ],
        "answer": 2,
        "explain": [
          "Gramsci (garbled in the captions as \"gram ski\"): culture as hegemony. A: power lasts while the group holds together. B: power circulates through everyone. D: three dimensions of power.",
          "Concept: Power theorists · L9."
        ]
      },
      {
        "n": 20,
        "stem": "After a merger, staff from the two firms clash over values, symbols and \"the way we do things\". The new board launches a programme to impose \"one culture\". Through the critical perspective on culture, this would be seen as:",
        "list": [],
        "options": [
          "A straightforward lever for achieving excellence and innovation",
          "Culture as contested ground, bound up with power and conflict, where an imposed culture may be resisted",
          "Proof that culture can be designed like structure",
          "Irrelevant, because culture exists only at national level"
        ],
        "answer": 1,
        "explain": [
          "The critical perspective looks at symbols, conflict and merger clashes. A is the managerialist view (excellence and innovation)",
          "Concept: Perspectives on culture · L6."
        ]
      },
      {
        "n": 21,
        "stem": "An airline overhauls its strategy and structure, and 2,000 roles are cut through voluntary and compulsory redundancies. In Graham's terms, this is:",
        "list": [],
        "options": [
          "Evolutionary change",
          "Continuous change",
          "Transitional change",
          "Revolutionary change"
        ],
        "answer": 3,
        "explain": [
          "Revolutionary change changes strategies and structures and \"usually… will see job losses\". A and B are gradual and organic.",
          "Concept: Types of change · L8."
        ]
      },
      {
        "n": 22,
        "stem": "A hospital upgrades its patient-record system in small, planned steps, building on the IT skills its staff already have. This is best described as:",
        "list": [],
        "options": [
          "Transitional change: using existing capabilities to manage change incrementally through planned interventions",
          "Transformative change",
          "Revolutionary change",
          "An exogenous shock"
        ],
        "answer": 0,
        "explain": [
          "Transitional change \"utilises existing capabilities to manage in a very incremental kind of way… through planned interventions\". B is radical change of culture, structures and systems.",
          "Concept: Change strategies · L8."
        ]
      },
      {
        "n": 23,
        "stem": "Staff won't lose pay, status or power under a new rostering system, yet they are anxious and reluctant. In Graham's experience, what sits \"at the core\" of this kind of resistance?",
        "list": [],
        "options": [
          "Structural inertia",
          "Threats to established power relationships",
          "Fear of the unknown",
          "Established patterns of resource allocation"
        ],
        "answer": 2,
        "explain": [
          "\"In my experience, something that really is at the core of resistance to change is very much fear of the unknown.\" A, B and D are organisational sources, and nothing in the scenario threatens power or resources.",
          "Concept: Individual resistance · L8."
        ]
      },
      {
        "n": 24,
        "stem": "A board's members all went to the same two schools, share similar politics, and rarely seek outside analysis. In L9, Graham would see them as especially prone to groupthink because:",
        "list": [],
        "options": [
          "Shared goals always produce poor decisions",
          "Similar social backgrounds and ideologies, a lack of diversity, and isolation from outside information all raise the risk",
          "Larger groups always decide worse",
          "Their decisions are too intuitive"
        ],
        "answer": 1,
        "explain": [
          "His explanation: similar social backgrounds and ideologies, a lack of diversity, and isolation from outside information. A is wrong because he says shared goals are important.",
          "Concept: Groupthink causes · L9."
        ]
      },
      {
        "n": 25,
        "stem": "Which of the following is not one of the factors Graham gives for what brings ethical or unethical decision making into existence?",
        "list": [],
        "options": [
          "The organisation's market share",
          "The societal or organisational context",
          "Governance norms",
          "Whether the organisation has invested in moral development, and who has ultimate control"
        ],
        "answer": 0,
        "explain": [
          "He lists context, governance norms, investment in moral development, and who has ultimate control. Market share isn't on the list.",
          "Concept: Determinants of ethical behaviour · L9."
        ]
      },
      {
        "n": 26,
        "stem": "Graham says character is \"shaped by while young by parents and schools, maybe church, friends and society\", then modified by the workplace. Which ethical approach is he describing?",
        "list": [],
        "options": [
          "Utilitarianism",
          "Rights-based (Kantian) ethics",
          "Justice theory",
          "Virtue ethics"
        ],
        "answer": 3,
        "explain": [
          "He explicitly says \"we see the role of virtue ethics at play here\": character formed by upbringing and modified by work.",
          "Concept: Ethical theories · L9."
        ]
      },
      {
        "n": 27,
        "stem": "Graham cites a study of bureaucracy and managers' moral dilemmas which found that people get sorted into \"sheep and goats\". What is that study's point?",
        "list": [],
        "options": [
          "Bureaucracy removes politics from organisations",
          "Rather than ability, talent and dedicated service, politics, connections and self-promotion often decide who gets ahead, leaving managers in a \"moral maze\"",
          "Rational management makes ethical dilemmas disappear",
          "Managers' work is rarely ambiguous"
        ],
        "answer": 1,
        "explain": [
          "Politics is \"at play always and everywhere\"; connections and self-promotion beat talent, creating a \"moral maze\". A, C and D reverse the findings.",
          "Concept: Moral mazes · L9."
        ]
      },
      {
        "n": 28,
        "stem": "Asked to help with a client crisis, an employee says, \"That's not my job, it's way beyond my pay grade.\" Graham would interpret this as:",
        "list": [],
        "options": [
          "Evidence that the employee has no power at all",
          "Distributed leadership",
          "Using powerlessness in a powerful, controlling way, which can lead managers to impose clear rules",
          "An example of ideological power"
        ],
        "answer": 2,
        "explain": [
          "\"People will use powerlessness in a very powerful way… a very controlling behaviour\", which leads managers to set clear rules. A misses the point that powerlessness can itself be used as power.",
          "Concept: Responses to powerlessness · L9."
        ]
      },
      {
        "n": 29,
        "stem": "For Hannah Arendt, as Graham presents her view, power:",
        "list": [],
        "options": [
          "Is held only by the powerful few",
          "Is exercised by shaping people's very wants and preferences",
          "Is a sense of cultural hegemony",
          "Is accepted by those governed, and remains in place only as long as the group stays together"
        ],
        "answer": 3,
        "explain": [
          "Arendt: power is accepted by those governed and lasts as long as the group stays together. A is the view Foucault rejects; B is Lukes' third dimension; C is Gramsci.",
          "Concept: Power theorists · L9."
        ]
      },
      {
        "n": 30,
        "stem": "Having introduced the matrix of political awareness and integrity (clever, wise, inept, innocent), what does Graham call \"such a key part\" of regulating our own use of power?",
        "list": [],
        "options": [
          "Self-reflection that brings our political behaviour into conscious awareness",
          "Building networks that confirm decisions",
          "Pretending to be politically inept",
          "Close supervision by senior management"
        ],
        "answer": 0,
        "explain": [
          "\"Self-reflection really is… such a key part\", bringing political behaviour \"into conscious awareness\". B is Cyert and March's coalition idea; C is a game-playing move from the matrix, not a regulator.",
          "Concept: Political skill · L9."
        ]
      }
    ]
  }
];

export const CAREER_PATHS = [
  {
    id: "swe",
    title: "Software Engineering",
    timeline: "6–12 Months",
    summary:
      "Design, build, and deploy full-stack web applications, APIs, and scalable software systems.",
    skills: [
      "HTML, CSS & Modern JavaScript (ES6+)",
      "React & Frontend State Management",
      "Node.js, REST APIs & Databases",
      "Data Structures, Algorithms & Git",
    ],
    milestones: [
      "Build 3 responsive frontend projects using React",
      "Create and connect a full-stack CRUD application",
      "Solve 150+ core DSA problems and practice system basics",
      "Deploy live portfolio projects with clean documentation",
    ],
  },
  {
    id: "data",
    title: "Data Science & AI",
    timeline: "8–14 Months",
    summary:
      "Analyze complex datasets, build predictive machine learning models, and communicate insights.",
    skills: [
      "Python, NumPy & Pandas",
      "SQL & Data Cleaning",
      "Statistics & Probability",
      "Scikit-Learn & Machine Learning Fundamentals",
    ],
    milestones: [
      "Complete exploratory data analysis on 3 real-world datasets",
      "Master SQL joins, aggregations, and window functions",
      "Train, evaluate, and tune supervised ML models",
      "Publish an end-to-end ML project with clear visualizations",
    ],
  },
  {
    id: "gate-upsc",
    title: "GATE / UPSC Technical & Civil Services",
    timeline: "12–24 Months",
    summary:
      "Structured competitive exam preparation combining core engineering fundamentals, mathematics, and general studies.",
    skills: [
      "Engineering Mathematics & Linear Algebra",
      "Core Subject Mastery & PYQ Analysis",
      "NCERT Foundational General Studies",
      "Timed Mock Tests & Revision Cycles",
    ],
    milestones: [
      "Finish foundational syllabus subject-by-subject with notes",
      "Solve last 15 years of Previous Year Questions (PYQs)",
      "Complete full-length mock test series and error log",
      "Execute 3 structured revision rounds before exam day",
    ],
  },
  {
    id: "product",
    title: "Product Management & UI/UX",
    timeline: "4–9 Months",
    summary:
      "Bridge user needs, business goals, and engineering execution to ship intuitive digital products.",
    skills: [
      "User Research & Wireframing (Figma)",
      "Product Roadmapping & Prioritization",
      "Analytics, Metrics & A/B Testing",
      "PRDs & Cross-Functional Communication",
    ],
    milestones: [
      "Write 2 detailed Product Requirement Documents (PRDs)",
      "Design interactive prototypes and conduct user interviews",
      "Analyze metrics and propose improvements for an existing app",
      "Build a case-study portfolio showcasing product decisions",
    ],
  },
];

export const INITIAL_CHECKLIST = [
  { id: "1", text: "Pick primary career track from Career Paths", done: true },
  { id: "2", text: "Add key skills to preparation checklist", done: false },
  { id: "3", text: "Complete first milestone project or topic", done: false },
];

export const INTEREST_QUESTIONS = [
  {
    id: "q1",
    question: "Which type of daily work excites you most?",
    options: [
      { label: "Building apps, websites, and software tools", careerId: "swe" },
      { label: "Finding patterns in data and training ML models", careerId: "data" },
      { label: "Deep theoretical study, problem-solving, and public service", careerId: "gate-upsc" },
      { label: "Designing user experiences and shaping product strategy", careerId: "product" },
    ],
  },
  {
    id: "q2",
    question: "Which strength do you enjoy using most?",
    options: [
      { label: "Writing clean code and debugging systems", careerId: "swe" },
      { label: "Statistics, Python analysis, and visualization", careerId: "data" },
      { label: "Disciplined long-term study and analytical writing", careerId: "gate-upsc" },
      { label: "Empathy for users, structured planning, and communication", careerId: "product" },
    ],
  },
  {
    id: "q3",
    question: "What kind of outcome feels most rewarding?",
    options: [
      { label: "Launching a live interactive product people use", careerId: "swe" },
      { label: "Turning raw numbers into accurate predictions", careerId: "data" },
      { label: "Cracking a top national competitive examination", careerId: "gate-upsc" },
      { label: "Growing user adoption and solving customer pain points", careerId: "product" },
    ],
  },
];
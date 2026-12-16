// Academic content for the site. Every fact here comes from the verified content in
// ZahidHasan7/Portfolio- (ai-engineer/src/content and academic/src/content.mjs), which the
// deploy-preview site also renders. Where the two disagreed, the AI-engineer content wins
// (e.g. RoadGuardian AI is dated 2026, not 2025). The EEG Decoder Benchmark entries come from
// ZahidHasan7/EEG-Decoder-Benchmark; the NeuroAI positioning is the author's own. Nothing here is estimated or invented.

export const SITE = {
  name: "M. M. Zahid Hasan",
  shortName: "Zahid Hasan",
  authorName: "M. M. Z. Hasan", // bolded in author lists
  // Set PUBLIC_SITE_URL at build time to the final domain; used for canonical URLs and the sitemap.
  url: (import.meta.env?.PUBLIC_SITE_URL || "https://zahid-hasan-academic.vercel.app").replace(/\/$/, ""),
  email: "m.m.zahidhasan7@gmail.com",
  cvPath: "/resume.pdf",
  cvFilename: "M-M-Zahid-Hasan-CV.pdf",
  lastUpdated: "December 2026",
  location: "Sylhet & Dhaka, Bangladesh · GMT+6",
  links: [
    { label: "GitHub", href: "https://github.com/ZahidHasan7", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/zahid-hasan-0175b7238", icon: "linkedin" },
  ],
  otherVersions: [
    { label: "AI engineering portfolio", href: "https://zahidhasan7.netlify.app" },
    { label: "Software engineering portfolio", href: "https://zahid7.netlify.app" },
  ],
};

export const NAV = [
  { href: "/research/", label: "Research" },
  { href: "/publications/", label: "Publications" },
  { href: "/projects/", label: "Projects" },
  { href: "/cv/", label: "CV" },
];

export const profile = {
  eyebrow: "NeuroAI · NLP · Machine learning",
  tagline: "Prospective Master's and PhD student in NeuroAI, NLP and machine learning",
  affiliation: "B.Sc. (Eng.) Software Engineering, Shahjalal University of Science and Technology, 2026",
  lede:
    "I am a software engineer turned NeuroAI researcher who builds the tests that tell us whether a neural decoder can be trusted.",
  about: [
    "My work combines ML evaluation, research software engineering and speech/LLM expertise to detect leakage and shortcut learning in EEG/MEG decoding, and to develop calibrated, abstaining decoders whose confidence holds for new people, new sessions and new populations, using only open data and reproducible, tested code.",
    "I ask the same question of language models: a Best Paper at LURS 2026 on unlearning and hallucination, the BanLegit-Cite legal-citation benchmark, and a thesis on structured reasoning for Text-to-SQL. I am applying to research-focused Master's and PhD programs in NeuroAI, NLP and machine learning.",
  ],
  facts: [
    { label: "Focus", value: "Reliable AI: neural decoding, machine unlearning and NLP" },
    { label: "Degree", value: "B.Sc. (Eng.) Software Engineering, SUST · CGPA 3.43/4.00" },
    { label: "Recognition", value: "Best Paper, ML & AI — LURS 2026" },
    { label: "Industry R&D", value: "Bangla–English speech, ShellBeeHaken Ltd." },
  ],
};

/** Numbers shown on the home page. Each one is stated, with its scope, in the verified content. */
export const highlights = [
  { value: "20", label: "Text-to-SQL runs compared", scope: "five prompting methods on four LLMs, over all 1,034 Spider dev questions", href: "/projects/scot-text-to-sql/" },
  { value: "57", label: "papers systematically reviewed", scope: "to formalise the unlearning–hallucination interaction", href: "/publications/#unlearning-hallucination" },
  { value: "150", label: "gold tasks in BanLegit-Cite", scope: "74 genuine and 76 fabricated legal citations", href: "/publications/#banlegit-cite" },
  { value: "5", label: "pipeline stages benchmarked", scope: "WER/CER for code-mixed Bangla–English ASR", href: "/projects/banglish-speech/" },
];

export const interests = [
  {
    id: "leakage",
    title: "Leakage and shortcut learning in neural decoding",
    summary:
      "A decoder can score well because test data leaked into training, or because it learned who the person is and not what they were doing. I build evaluation code that makes those failures visible.",
    questions: [
      "How much of a reported EEG or MEG decoding score survives once every split is checked for leakage?",
      "Which tests can separate a decoder that reads neural signal from one that reads identity, session or artefact?",
    ],
    related: ["scot"],
    evidence: [
      { label: "EEG Decoder Benchmark", href: "/projects/eeg-decoder-benchmark/" },
      { label: "Prompt leakage found in SCoT", href: "/projects/scot-text-to-sql/" },
    ],
  },
  {
    id: "calibration",
    title: "Calibrated decoders that know when to abstain",
    summary:
      "A decoder's confidence should still mean something for a person, session or population it has never seen, and when it can't tell, it should say so. This is the direction I want to develop in graduate research, building on the benchmark.",
    questions: [
      "Does confidence calibrated on one group of people hold for a new person, a new session or a new population?",
      "When should a decoder abstain, and what does that cost the people it abstains on most?",
    ],
    related: [],
    evidence: [
      { label: "Unseen-person protocols", href: "/projects/eeg-decoder-benchmark/#architecture" },
      { label: "Declining to answer: arXiv agent", href: "/projects/arxiv-agent/" },
    ],
  },
  {
    id: "ml-evaluation",
    title: "Reliable machine learning evaluation",
    summary:
      "A benchmark score is only as good as the split, the metric and the statistics behind it. For Text-to-SQL, speech and EEG, I have built evaluation harnesses that compare methods on the same inputs.",
    questions: [
      "How can leakage checks become a routine part of an ML pipeline and not an afterthought?",
      "What can honestly be concluded when a benchmark has few independent participants or samples?",
    ],
    related: ["scot"],
    evidence: [
      { label: "Split guards and exact tests: EEG benchmark", href: "/projects/eeg-decoder-benchmark/" },
      { label: "Stage-by-stage scoring: speech R&D", href: "/projects/banglish-speech/" },
    ],
  },
  {
    id: "reliable-ai",
    title: "Reliable AI systems",
    summary:
      "A reliable system shows its sources, falls back when a model call fails, and declines when it can't support an answer. I have built these behaviours into working LLM applications and want to study how to test them.",
    questions: [
      "How do we test that a system fails safely, and not only that it succeeds on average?",
      "When should a system answer, fall back to simple rules, or hand over to a person?",
    ],
    related: [],
    evidence: [
      { label: "Citation audit: arXiv agent", href: "/projects/arxiv-agent/" },
      { label: "Fallbacks: RoadGuardian AI", href: "/projects/roadguardian/" },
    ],
  },
  {
    id: "unlearning",
    title: "Machine unlearning in LLMs",
    summary:
      "Removing data from a trained model can change how truthful its other answers are. My Best Paper at LURS 2026 formalises how unlearning and hallucination interact, from a systematic review of 57 papers.",
    questions: [
      "When a model is made to forget data, which of its remaining answers become less reliable, and can we predict that in advance?",
      "How can we tell whether a model has forgotten something or has only stopped saying it?",
    ],
    related: ["unlearning-hallucination"],
    evidence: [
      { label: "Unlearning–hallucination paper", href: "/publications/#unlearning-hallucination" },
    ],
  },
  {
    id: "factuality",
    title: "Factuality and hallucination in LLMs",
    summary:
      "Models state false things fluently, and fixes such as unlearning can make it worse. I want ways to detect, measure and reduce unsupported claims.",
    questions: [
      "Why do models invent citations that look genuine, and which checks catch them?",
      "How can a citation check test whether a source supports a claim, not only whether it is on topic?",
    ],
    related: ["unlearning-hallucination", "banlegit-cite"],
    evidence: [
      { label: "Unlearning–hallucination paper", href: "/publications/#unlearning-hallucination" },
      { label: "BanLegit-Cite", href: "/publications/#banlegit-cite" },
      { label: "arXiv agent case study", href: "/projects/arxiv-agent/" },
    ],
  },
  {
    id: "reasoning",
    title: "Structured, checkable reasoning",
    summary:
      "In my thesis, the model writes a structured plan that can be checked against the schema before any SQL exists. On the full benchmark it did not consistently beat simpler prompting. I am interested in reasoning formats a program can verify.",
    questions: [
      "Which parts of a structured plan help, which ones hurt, and does that hold on harder benchmarks such as BIRD?",
      "Execution accuracy accepts wrong queries that return the right rows. What would a better metric look like?",
    ],
    related: ["scot"],
    evidence: [
      { label: "SCoT case study", href: "/projects/scot-text-to-sql/" },
      { label: "Code", href: "https://github.com/ZahidHasan7/Text_to_SQL" },
    ],
  },
  {
    id: "low-resource",
    title: "Low-resource and code-mixed language technology",
    summary:
      "Speakers in Bangladesh switch between Bangla and English mid-sentence, and most tools handle one language or the other. I want NLP and speech systems that work for how people actually talk and write.",
    questions: [
      "How should code-mixed speech be evaluated when the reference transcript itself mixes scripts?",
      "Do hallucination benchmarks built for English transfer to legal and civic text in Bangla?",
    ],
    related: ["banlegit-cite"],
    evidence: [
      { label: "Speech R&D case study", href: "/projects/banglish-speech/" },
      { label: "BanLegit-Cite", href: "/publications/#banlegit-cite" },
    ],
  },
];

export const STATUS = Object.freeze({
  PRESENTED: "Presented",
  SUBMITTED: "Submitted",
  IN_PREPARATION: "In preparation",
});

export const publications = [
  {
    id: "unlearning-hallucination",
    type: "Conference presentation",
    title:
      "From Forgetting to Factuality: Formalizing the Unlearning–Hallucination Interaction in Large Language Models",
    authors: ["M. M. Z. Hasan", "S. Jannat", "et al."],
    venue: "LURS 3rd Student Research Conference",
    year: "2026",
    status: STATUS.PRESENTED,
    award: "Best Paper Award, ML & AI category",
    role: "Lead author",
    note: "A formal framework for how machine unlearning interacts with hallucination, built from a systematic review of 57 papers.",
    topics: ["Factuality", "Machine unlearning", "Survey"],
    links: [],
    linkNote: "Paper and code are not public yet.",
  },
  {
    id: "banlegit-cite",
    type: "Journal submission",
    title: "BanLegit-Cite: A Benchmark for Legal Citation Reliability in Bangladeshi Law",
    authors: ["S. J. Ema", "M. M. Z. Hasan", "et al."],
    venue: "Northern European Journal of Language Technology (NEJLT)",
    year: "2026",
    status: STATUS.SUBMITTED,
    role: "Co-author",
    note: "150 gold tasks (74 genuine and 76 fabricated citations) for auditing legal hallucinations in LLMs.",
    topics: ["Hallucination", "Benchmark", "Legal NLP", "Bangla"],
    links: [],
    linkNote: "Under review; the dataset is not public yet.",
  },
  {
    id: "scot",
    type: "Thesis",
    title:
      "Structured Chain-of-Thought (SCoT): A Novel Prompting Methodology for Text-to-SQL Generation Using Large Language Models",
    authors: ["Two-person undergraduate thesis (M. M. Z. Hasan, co-author)"],
    venue: "B.Sc. (Eng.) thesis, IICT, Shahjalal University of Science and Technology",
    year: "2026",
    status: STATUS.IN_PREPARATION,
    role: "Co-author; maintains the research codebase",
    note: "Manuscript in preparation for submission. Supervised by Fazle Rabbi Rakib, Lecturer, IICT.",
    topics: ["Text-to-SQL", "Reasoning", "Prompting"],
    links: [
      { label: "Case study", href: "/projects/scot-text-to-sql/" },
      { label: "Code", href: "https://github.com/ZahidHasan7/Text_to_SQL" },
    ],
  },
];

export const researchExperience = [
  {
    role: "Undergraduate thesis researcher",
    place: "IICT, Shahjalal University of Science and Technology",
    location: "Sylhet",
    period: "Jun – Nov 2025",
    detail: "Supervisor: Fazle Rabbi Rakib, Lecturer, IICT",
    points: [
      "Developed SCoT, a seven-stage pipeline in which the model writes a structured query plan, checks it against the schema, generates several SQL candidates, and ranks them by execution.",
      "Compared five prompting methods on four LLMs over all 1,034 Spider dev questions (after the thesis): SCoT came level with the best simpler method on Gemini 2.5 Flash and trailed it on the other three.",
      "Grouped failures into a semantic-mismatch taxonomy, and found that some few-shot examples overlap the test databases, so a clean rerun is needed.",
    ],
    links: [
      { label: "Case study", href: "/projects/scot-text-to-sql/" },
      { label: "Code", href: "https://github.com/ZahidHasan7/Text_to_SQL" },
    ],
  },
  {
    role: "Software Engineer Intern — speech AI R&D",
    place: "ShellBeeHaken Ltd.",
    location: "Dhaka",
    period: "Dec 2025 – May 2026",
    detail: "Research and development for a Bangla voice agent, alongside web and mobile product work",
    points: [
      "Built a five-step benchmarking harness for code-mixed Bangla–English speech recognition, scoring WER and CER for Whisper, faster-whisper and IndicWav2Vec at each stage.",
      "Built a two-layer text normaliser for TTS (rules first, then banglat5 translation for leftover English) and integrated a VITS2 model for local GPU inference.",
      "Prepared and augmented Bangla speech data for acoustic-model fine-tuning.",
      "Built REST APIs and responsive UIs with React, Next.js, Node.js and MongoDB, and cross-platform mobile features with React Native and Expo.",
      "QA-tested the KoritKarmo platform, finding and reporting 31 bugs across the user, agency and member portals.",
    ],
    links: [
      { label: "Case study", href: "/projects/banglish-speech/" },
      { label: "Code", href: "https://github.com/ZahidHasan7/R-D" },
    ],
  },
];

export const education = {
  degree: "B.Sc. (Eng.) in Software Engineering",
  institution: "Institute of Information and Communication Technology (IICT), Shahjalal University of Science and Technology (SUST)",
  location: "Sylhet, Bangladesh",
  period: "Mar 2022 – May 2026",
  grade: "CGPA 3.43 / 4.00",
  thesis: "Structured Chain-of-Thought (SCoT) for Text-to-SQL — supervised by Fazle Rabbi Rakib",
  coursework: [
    "Machine Learning",
    "Probability and Statistics",
    "Algorithms and Data Structures",
    "Database Systems",
    "Software Engineering",
    "Operating Systems",
    "Computer Networks",
  ],
};

export const awards = [
  { title: "Best Paper Award, ML & AI category", event: "LURS 3rd Student Research Conference", year: "2026", featured: true },
  { title: "Finalist, invited to the final round in Uzbekistan", event: "International AI in Healthcare Hackathon", year: "2026", href: "https://drive.google.com/file/d/1XsB32HCFXX_ZkUqSHuv4MWz520XyRegj/view", featured: true },
  { title: "Hackathon finalist", event: "Infinity AI BuildFest", year: "2026", href: "https://drive.google.com/file/d/1w6eYjIYzAJpOo5a9w1LDFqL7VTkBZi2M/view", featured: true },
  { title: "3-Minute Thesis presenter", event: "SciBlitz 2.0, IEEE CUET Student Branch", year: "2026", href: "https://drive.google.com/file/d/1ecsbv9JLvD6w72gYKolekhTzU62wQ1s4/view" },
  { title: "Qualified the pre-assessment round", event: "Open Source Hackathon 2026, Elite Coders", year: "2026", href: "https://drive.google.com/file/d/14XHTPVLfDspm2CY4xcuDdAe3CMnzhiCL/view" },
  { title: "Participant", event: "International Computer Science Competition (ICSC)", year: "2026", href: "https://drive.google.com/file/d/1fB83YcvRhm2Y9PRmfia8LEVtvHrqvHdu/view" },
  { title: "Participant", event: "DIU AI Project Competition", year: "2026", href: "https://drive.google.com/file/d/1tkRYqyM5MdYnk1L4Sot0OcIMODvlJa0Z/view" },
  // No year on the CV for this one; left blank rather than guessed.
  { title: "Participant with Team Aurora", event: "GraphRAG Inference Hackathon, TigerGraph", year: "", href: "https://drive.google.com/file/d/16H0o1b6vNStP2DjfqZ1R7C9DVSBeh-rB/view" },
  { title: "Participant", event: "ICPC Asia Dhaka Regional Preliminary", year: "2022", href: "https://drive.google.com/file/d/1-afewOZmuXzM6bbGdfRYwW9JlfXUoMAB/view" },
];

export const certifications = [
  { title: "Intermediate SQL", issuer: "DataCamp", href: "https://drive.google.com/file/d/1fadr-hENkUy4EbFKtoRvAMrdJxy5HSMz/view" },
  { title: "Problem Solving", issuer: "HackerRank", href: "https://www.hackerrank.com/certificates/cd9ceaf303ac" },
];

export const problemSolving = "350+ problems solved across Codeforces, LeetCode and VJudge.";

export const service = [
  { role: "Organiser", place: "SUST SWE Technovent, the department's annual technical festival" },
  { role: "Debater", place: "Shahjalal University Debating Society" },
];

export const researchSkills = [
  { label: "Neural decoding", value: "MOABB, MNE, pyRiemann, Braindecode; CSP, Riemannian tangent space, EEGNet, Euclidean Alignment; leave-one-subject-out evaluation, exact permutation tests" },
  { label: "Research methods", value: "Prompting strategies, retrieval-augmented generation, ablation studies, error analysis and taxonomies; execution accuracy, WER, CER, BLEU" },
  { label: "ML and NLP", value: "PyTorch, Hugging Face Transformers, scikit-learn, LangChain, LangGraph, Sentence Transformers, Whisper / faster-whisper, VITS2" },
  { label: "Programming", value: "Python, SQL, JavaScript, Java, C++; FastAPI, React; Git, Docker, LaTeX, Jupyter" },
  { label: "Languages", value: "Bengali (native), English (professional)" },
];

export const referees = [
  {
    name: "Fazle Rabbi Rakib",
    title: "Lecturer, IICT, Shahjalal University of Science and Technology",
    relation: "Undergraduate thesis supervisor",
  },
];

/** Dated milestones, newest first. Only months that appear in the source content are used. */
export const timeline = [
  { date: "Dec 2026", text: "Released the code for the EEG Decoder Benchmark, a leakage-guarded comparison of motor-imagery decoders.", href: "/projects/eeg-decoder-benchmark/" },
  { date: "Aug 2026", text: "Built the arXiv Research Agent, a RAG system that audits every citation it produces.", href: "/projects/arxiv-agent/" },
  { date: "2026", text: "Best Paper Award (ML & AI) at the LURS 3rd Student Research Conference for the unlearning–hallucination paper.", href: "/publications/#unlearning-hallucination" },
  { date: "2026", text: "BanLegit-Cite submitted to the Northern European Journal of Language Technology.", href: "/publications/#banlegit-cite" },
  { date: "2026", text: "Finalist at the International AI in Healthcare Hackathon; invited to the final round in Uzbekistan.", href: "/cv/#awards" },
  { date: "May 2026", text: "Completed the B.Sc. (Eng.) in Software Engineering at SUST.", href: "/cv/#education" },
  { date: "Dec 2025", text: "Started speech-AI R&D on code-mixed Bangla–English ASR and TTS at ShellBeeHaken.", href: "/projects/banglish-speech/" },
  { date: "Nov 2025", text: "Completed the SCoT Text-to-SQL thesis research (Jun – Nov 2025).", href: "/projects/scot-text-to-sql/" },
];

/** Earlier software projects from the previous portfolio (zahid7.netlify.app), listed briefly. */
export const earlierProjects = [
  {
    title: "InnerSeed",
    description: "Mobile platform that tracks daily parent observations of a child's development and returns AI-generated insights.",
    stack: ["React Native", "Expo", "Node.js", "Firebase"],
    links: [{ label: "Code", href: "https://github.com/ZahidHasan7/InnerSeed" }],
  },
  {
    title: "MessEase",
    description: "Multi-tenant web platform for managing hostel meals, expenses and settlement reports with role-based access.",
    stack: ["Node.js", "Express", "React", "MongoDB"],
    links: [
      { label: "Live demo", href: "https://mess-easy.vercel.app/" },
      { label: "Code", href: "https://github.com/ZahidHasan7/MessEase-A_mess_management_system" },
    ],
  },
];

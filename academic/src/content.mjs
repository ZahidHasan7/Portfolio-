// Everything shown on the academic site. Facts here match the AI-engineer site's verified content
// (ai-engineer/src/content) and Academic_cv.pdf; where the two disagree, the verified content wins.

export const SITE_URL = "https://zahid7-academic.netlify.app";
export const LAST_UPDATED = "December 2026";

/** The CV is linked only when academic/public/cv.pdf exists (see scripts/build.mjs). */
export const CV_PATH = "/cv.pdf";

export const STATUS = Object.freeze({
  PRESENTED: "Presented",
  SUBMITTED: "Under review",
  IN_PREPARATION: "In preparation",
});

export const profile = {
  name: "M. M. Zahid Hasan",
  // Bolded in author lists.
  authorName: "M. M. Z. Hasan",
  tagline: "Prospective Master's and PhD student in natural language processing",
  affiliation: "B.Sc. (Eng.) Software Engineering, Shahjalal University of Science and Technology, 2026",
  email: "m.m.zahidhasan7@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/ZahidHasan7" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/zahid-hasan-0175b7238" },
  ],
  about: [
    "I study when large language models can be trusted: when they make things up, when their reasoning can be checked, and how to measure both. My first-author paper on how machine unlearning interacts with hallucination received the Best Paper Award in the ML & AI track at LURS 2026, and I co-authored BanLegit-Cite, a benchmark for fabricated legal citations in Bangladeshi law.",
    "For my undergraduate thesis at SUST I developed Structured Chain-of-Thought (SCoT) for Text-to-SQL, and in industry R&D I built evaluation tooling for code-mixed Bangla–English speech. I am applying to research-focused Master's and PhD programs in NLP.",
  ],
};

export const interests = [
  {
    id: "factuality",
    title: "Factuality and hallucination in LLMs",
    summary:
      "Models state false things fluently, and fixes such as unlearning can make it worse. I want ways to detect, measure and reduce unsupported claims.",
    questions: [
      "When a model is made to forget data, which of its remaining answers become less reliable, and can we predict that in advance?",
      "How can a citation check test whether a source supports a claim, not only whether it is on topic?",
    ],
    evidence: [
      { label: "Unlearning–hallucination paper", href: "#publications" },
      { label: "BanLegit-Cite", href: "#publications" },
      { label: "arXiv agent case study", href: "https://zahidhasan7.netlify.app/work/arxiv-agent" },
    ],
  },
  {
    id: "reasoning",
    title: "Structured, checkable reasoning",
    summary:
      "In my thesis, free-form chain-of-thought scored lowest on Text-to-SQL, while a structured plan that could be validated against the schema scored highest. I am interested in reasoning formats a program can verify.",
    questions: [
      "Which parts of a structured plan carry the gain, and does it survive on harder benchmarks such as BIRD?",
      "Execution accuracy accepts wrong queries that return the right rows. What would a better metric look like?",
    ],
    evidence: [
      { label: "SCoT thesis", href: "#experience" },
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
    evidence: [
      { label: "Speech R&D", href: "#experience" },
      { label: "Speech case study", href: "https://zahidhasan7.netlify.app/work/banglish-speech" },
    ],
  },
];

export const publications = [
  {
    title:
      "From Forgetting to Factuality: Formalizing the Unlearning–Hallucination Interaction in Large Language Models",
    authors: ["M. M. Z. Hasan", "S. Jannat", "et al."],
    venue: "LURS 3rd Student Research Conference",
    year: "2026",
    status: STATUS.PRESENTED,
    award: "Best Paper Award, ML & AI category",
    note: "Lead author. A formal framework for the interaction, built from a systematic review of 57 papers.",
    links: [],
  },
  {
    title: "BanLegit-Cite: A Benchmark for Legal Citation Reliability in Bangladeshi Law",
    authors: ["S. J. Ema", "M. M. Z. Hasan", "et al."],
    venue: "Northern European Journal of Language Technology (NEJLT)",
    year: "2026",
    status: STATUS.SUBMITTED,
    note: "150 gold tasks (74 genuine and 76 fabricated citations) for auditing legal hallucinations in LLMs.",
    links: [],
  },
  {
    title:
      "Structured Chain-of-Thought (SCoT): A Novel Prompting Methodology for Text-to-SQL Generation Using Large Language Models",
    authors: ["M. M. Z. Hasan", "and co-author"],
    venue: "B.Sc. thesis, IICT, Shahjalal University of Science and Technology",
    year: "2026",
    status: STATUS.IN_PREPARATION,
    note: "Two-person undergraduate thesis; manuscript in preparation for submission.",
    links: [{ label: "Code", href: "https://github.com/ZahidHasan7/Text_to_SQL" }],
  },
];

export const experience = [
  {
    role: "Undergraduate thesis researcher",
    place: "IICT, Shahjalal University of Science and Technology",
    period: "Jun – Nov 2025",
    detail: "Supervisor: Fazle Rabbi Rakib, Lecturer, IICT",
    points: [
      "Developed SCoT, a seven-stage pipeline in which the model writes a structured query plan, checks it against the schema, generates several SQL candidates, and ranks them by execution.",
      "84.33% execution accuracy against 75.17% for the best baseline (Gemini 2.5 Pro, 600 Spider dev questions); 70.20% against 69.60% with GPT-4o-mini (500 questions).",
      "Compared five prompting methods under database-level splits with automated leakage tests, and grouped failures into a semantic-mismatch taxonomy.",
    ],
    links: [{ label: "Case study", href: "https://zahidhasan7.netlify.app/work/scot-text-to-sql" }],
  },
  {
    role: "Software engineer intern, speech AI R&D",
    place: "ShellBeeHaken Ltd., Dhaka",
    period: "Dec 2025 – May 2026",
    detail: "Research and development for a Bangla voice agent",
    points: [
      "Built a five-step benchmarking harness for code-mixed Bangla–English speech recognition, scoring WER and CER for Whisper, faster-whisper and IndicWav2Vec at each stage.",
      "Built a two-layer text normaliser for TTS (rules first, then banglat5 translation for leftover English) and integrated a VITS2 model for local GPU inference.",
      "Prepared and augmented Bangla speech data for acoustic-model fine-tuning.",
    ],
    links: [{ label: "Code", href: "https://github.com/ZahidHasan7/R-D" }],
  },
];

export const projects = [
  {
    title: "arXiv Research Agent",
    year: "2026",
    summary:
      "A retrieval-augmented QA service over recent arXiv papers that parses LaTeX source, keeps character offsets for every chunk, and audits each citation after generation. It documents that the audit checks topicality, not faithfulness.",
    links: [
      { label: "Case study", href: "https://zahidhasan7.netlify.app/work/arxiv-agent" },
      { label: "Code", href: "https://github.com/ZahidHasan7/The-arXiv-Research-Agent" },
    ],
  },
  {
    title: "RoadGuardian AI",
    year: "2025",
    summary:
      "A multi-agent emergency coordinator built with LangGraph, with retrieval-augmented first-aid guidance and rule-based fallbacks when a model call fails.",
    links: [{ label: "Case study", href: "https://zahidhasan7.netlify.app/work/roadguardian" }],
  },
];

export const education = {
  degree: "B.Sc. (Eng.) in Software Engineering",
  institution: "Institute of Information and Communication Technology, Shahjalal University of Science and Technology, Sylhet",
  period: "Mar 2022 – May 2026",
  grade: "CGPA 3.43 / 4.00",
  coursework:
    "Machine Learning, Probability and Statistics, Algorithms and Data Structures, Database Systems, Software Engineering, Operating Systems, Computer Networks",
};

export const awards = [
  { title: "Best Paper Award, ML & AI category", event: "LURS 3rd Student Research Conference", year: "2026" },
  {
    title: "Finalist, invited to the final round in Uzbekistan",
    event: "International AI in Healthcare Hackathon",
    year: "2026",
    href: "https://drive.google.com/file/d/1XsB32HCFXX_ZkUqSHuv4MWz520XyRegj/view",
  },
  { title: "3-Minute Thesis presenter", event: "SciBlitz 2.0, IEEE CUET Student Branch", year: "2026" },
  {
    title: "Hackathon finalist",
    event: "Infinity AI BuildFest",
    year: "2026",
    href: "https://drive.google.com/file/d/1w6eYjIYzAJpOo5a9w1LDFqL7VTkBZi2M/view",
  },
  {
    title: "Qualified the pre-assessment round",
    event: "Open Source Hackathon 2026, Elite Coders",
    year: "2026",
    href: "https://drive.google.com/file/d/14XHTPVLfDspm2CY4xcuDdAe3CMnzhiCL/view",
  },
  {
    title: "Participant",
    event: "International Computer Science Competition (ICSC)",
    year: "2026",
    href: "https://drive.google.com/file/d/1fB83YcvRhm2Y9PRmfia8LEVtvHrqvHdu/view",
  },
  {
    title: "Participant",
    event: "DIU AI Project Competition",
    year: "2026",
    href: "https://drive.google.com/file/d/1tkRYqyM5MdYnk1L4Sot0OcIMODvlJa0Z/view",
  },
  {
    // No year on the CV for this one; left blank rather than guessed.
    title: "Participant with Team Aurora",
    event: "GraphRAG Inference Hackathon, TigerGraph",
    year: "",
    href: "https://drive.google.com/file/d/16H0o1b6vNStP2DjfqZ1R7C9DVSBeh-rB/view",
  },
  {
    title: "Participant",
    event: "ICPC Asia Dhaka Regional Preliminary",
    year: "2022",
    href: "https://drive.google.com/file/d/1-afewOZmuXzM6bbGdfRYwW9JlfXUoMAB/view",
  },
];

export const service = [
  { role: "Organiser", place: "SUST SWE Technovent, the department's annual technical festival" },
  { role: "Debater", place: "Shahjalal University Debating Society" },
];

export const skills = [
  { label: "Research methods", value: "Prompting strategies, retrieval-augmented generation, ablation studies, error analysis; execution accuracy, WER, CER, BLEU" },
  { label: "ML and NLP", value: "PyTorch, Hugging Face Transformers, scikit-learn, LangChain, LangGraph, Sentence Transformers, Whisper, VITS2" },
  { label: "Programming", value: "Python, SQL, JavaScript, C++; FastAPI, React; Git, Docker, LaTeX, Jupyter" },
  { label: "Languages", value: "Bengali (native), English (professional)" },
];

export const referees = [
  {
    name: "Fazle Rabbi Rakib",
    title: "Lecturer, IICT, Shahjalal University of Science and Technology",
    relation: "Undergraduate thesis supervisor",
  },
];

export const otherVersions = [
  { label: "AI engineering portfolio", href: "https://zahidhasan7.netlify.app" },
  { label: "Software engineering portfolio", href: "https://zahid7.netlify.app" },
];

/** Page sections, in order. Used for the navigation and section ids. */
export const SECTIONS = Object.freeze([
  { id: "about", label: "About" },
  { id: "interests", label: "Research" },
  { id: "publications", label: "Publications" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "awards", label: "Awards" },
  { id: "service", label: "Service" },
  { id: "skills", label: "Skills" },
  { id: "references", label: "References" },
]);

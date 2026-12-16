import { LINK_TYPE, SHOWCASE } from "@/constants/enums";
import roadGuardianHome from "@/assets/projects/roadguardian-home-1600.webp";
import roadGuardianHomeSmall from "@/assets/projects/roadguardian-home-800.webp";

/**
 * Featured projects. Each one has a case-study page at /work/:slug.
 * `cite` arrays are keys into content/evidence.js; every factual claim links to
 * the file or document that supports it. Unmeasured results are left out.
 */
export const featuredProjects = [
  {
    slug: "roadguardian",
    title: "RoadGuardian AI",
    oneLiner: "Multi-agent emergency coordinator with RAG first-aid guidance",
    period: "Hackathon build, 2026",
    role: "Wrote the agent graph, RAG pipeline, MCP server and React front end",
    summary:
      "An SOS triggers a LangGraph orchestrator that classifies the emergency and fans out to only the agents it needs — triage, first-aid guidance, hospital lookup, dispatch and hazard reporting — streaming each step live to a mission-control dashboard.",
    problem:
      "Emergency apps assume a stable connection and a caller who can speak and see. This one had to keep helping when those assumptions fail.",
    stack: ["Python", "FastAPI", "LangGraph", "ChromaDB", "WebSockets", "React 19", "MCP"],
    links: [
      { type: LINK_TYPE.LIVE, href: "https://road-guardian-chi.vercel.app/" },
      { type: LINK_TYPE.VIDEO, href: "https://youtu.be/C4Conw7FjcM" },
      { type: LINK_TYPE.CODE, href: "https://github.com/ZahidHasan7/RoadGaurdian-AI-" },
    ],
    showcase: { type: SHOWCASE.SCREENSHOT },
    image: {
      src: roadGuardianHome,
      srcSmall: roadGuardianHomeSmall,
      width: 1600,
      height: 773,
      alt: "RoadGuardian AI landing page with the headline “Emergency AI that works when everything else fails” and buttons to trigger an emergency demo or open mission control.",
    },
    keyFacts: [
      { text: "Orchestrator plans which agents run; a conditional edge fans out to only those", cite: ["rgFanOut"] },
      { text: "Regex heuristics take over when the LLM is unreachable", cite: ["rgHeuristic"] },
      { text: "HyDE query expansion before first-aid retrieval", cite: ["rgHyde"] },
    ],
    caseStudy: {
      constraints: [
        "Must keep working when the LLM provider is unreachable or no API key is configured.",
        "Several independent tasks (triage, guidance, locating help) should run at once, not one after another.",
        "The user needs to see progress while agents are still working.",
        "Built and deployed in a hackathon window on free-tier hosting.",
      ],
      team:
        "Hackathon team project. All application code commits in the repository are mine; teammates contributed the README and deployment documentation.",
      contributions: [
        { text: "Designed the LangGraph state machine: an orchestrator node plus five specialist nodes that fan in to a resolution node.", cite: ["rgGraph"] },
        { text: "Built the RAG engine: Sentence Transformers embeddings in ChromaDB, with HyDE query expansion using Llama 3.1 8B on Groq.", cite: ["rgHyde"] },
        { text: "Exposed hospital lookup, ambulance dispatch, family notification and hazard reporting as tools on one FastMCP server.", cite: ["rgMcp"] },
        { text: "Built the React 19 front end: SOS flow, D3 agent timeline, Leaflet map, accessibility modes and a service-worker cache for offline use.", cite: ["rgServiceWorker"] },
        { text: "Containerised the backend and moved configuration to environment variables for deployment." },
      ],
      architecture: [
        { label: "SOS request", detail: "The PWA sends the emergency description and location to FastAPI." },
        { label: "Orchestrator", detail: "Classifies the emergency and plans which agents to run — with the LLM, or with regex heuristics offline.", cite: ["rgGraph", "rgHeuristic"] },
        {
          label: "Specialist agents",
          detail: "A conditional edge fans out to only the planned agents, which run in parallel.",
          branches: ["Triage", "Guidance (RAG)", "Locate hospital", "Dispatch", "Hazard"],
          cite: ["rgFanOut"],
        },
        { label: "Resolution", detail: "All lanes fan in and a single resolved plan is produced.", cite: ["rgGraph"] },
        { label: "Live stream", detail: "Each agent emits typed events over WebSockets to the mission-control dashboard.", cite: ["rgEvents", "rgContracts"] },
      ],
      decisions: [
        {
          title: "Plan first, then fan out",
          body: "The orchestrator writes a list of planned agents into graph state, and a conditional edge routes to exactly those nodes. A hazard report doesn't wake the dispatch agent, and independent agents run concurrently instead of in a fixed chain.",
          cite: ["rgFanOut"],
        },
        {
          title: "Degrade instead of failing",
          body: "If the Groq client can't start, or an LLM call throws, the orchestrator and triage nodes fall back to local regex heuristics. The emergency flow completes with simpler reasoning rather than stopping.",
          cite: ["rgHeuristic"],
        },
        {
          title: "HyDE for short, panicked queries",
          body: "Queries like “he's bleeding, not moving” share few words with instructional first-aid text. Generating a hypothetical answer first and embedding that gives the retriever more to match against.",
          cite: ["rgHyde"],
        },
        {
          title: "Shared event contracts",
          body: "Backend and front end agree on WebSocket event shapes (event type, agent, status, metadata), so the dashboard can render any agent's progress without special cases.",
          cite: ["rgContracts"],
        },
      ],
      challenges: [
        {
          title: "Keeping the UI honest about parallel work",
          body: "With several agents finishing in unpredictable order, the dashboard renders from the event stream rather than from a single final response, so each lane shows its own state.",
          cite: ["rgEvents"],
        },
        {
          title: "Deploying on free infrastructure",
          body: "Moved backend URLs and keys to environment variables and added Docker builds so the same code runs locally, in a container and behind the Vercel front end.",
        },
      ],
      results: [
        { label: "Deployed", value: "Public demo on Vercel, plus a recorded walkthrough", cite: ["rgDemo"] },
        { label: "Latency", value: "Agent responses arrived in under 6 seconds in the deployed demo (my measurement; not recorded in the repository)" },
      ],
      limitations:
        "Ambulance dispatch and family notification are simulated (random vehicle IDs and ETAs), and hospital data comes from a seeded dataset. A real deployment would need dispatch-service integrations and reviewed medical content.",
      limitationsCite: ["rgSimulated"],
      next: [
        "Replace simulated dispatch with a provider integration behind the existing MCP tool interface.",
        "Add an evaluation set for triage classification so the heuristic fallback can be measured against the LLM path.",
      ],
    },
  },
  {
    slug: "arxiv-agent",
    title: "arXiv Research Agent",
    oneLiner: "Answers questions about papers — and declines when the sources don't support an answer",
    period: "Solo project, Aug 2026",
    role: "Sole author: ingestion, retrieval, synthesis, grounding checks, UI and tests",
    summary:
      "A FastAPI RAG service that ingests recent arXiv papers from their LaTeX source, keeps character offsets for every chunk, and audits each citation after generation so the reader can see which sources actually support the answer.",
    problem:
      "RAG demos answer confidently even when retrieval found nothing, and attach citations that look plausible but don't support the claim.",
    stack: ["Python", "FastAPI", "ChromaDB", "Sentence Transformers", "Gemini", "Docker Compose", "pytest"],
    links: [{ type: LINK_TYPE.CODE, href: "https://github.com/ZahidHasan7/The-arXiv-Research-Agent" }],
    showcase: {
      type: SHOWCASE.CITATIONS,
      // Inputs and parsed results taken from app/tests/test_main.py.
      examples: [
        { input: "Claim A [Source 1].", output: [1] },
        { input: "Result [Source 2, 3].", output: [2, 3] },
        { input: "Claim [Source 1, Source 2].", output: [1, 2] },
        { input: "A [Source 1, Source 2, Source 4, Source 5]. B [Source 3].", output: [1, 2, 3, 4, 5] },
      ],
      examplesCite: ["axTestsMain"],
      badges: [
        { label: "Grounded", detail: "Cited and topically overlapping" },
        { label: "Partial", detail: "Cited, but a semantic mismatch was detected" },
        { label: "In tension", detail: "Part of a flagged contradiction pair" },
        { label: "Unused", detail: "Retrieved but not used in the answer" },
      ],
      badgesCite: ["axGrounding"],
    },
    keyFacts: [
      { text: "Parses LaTeX e-prints instead of PDFs, keeping character offsets per chunk", cite: ["axLatex", "axOffsets"] },
      { text: "Audits every citation after generation and labels each source", cite: ["axGrounding"] },
      { text: "Documents that the audit checks topicality, not faithfulness", cite: ["axLimitation"] },
    ],
    caseStudy: {
      constraints: [
        "Every statement in an answer should be traceable to an exact span of a source.",
        "The system must still return something useful without an LLM API key.",
        "Small infrastructure budget: one container, no separate entailment model.",
      ],
      team: "Solo project — all 23 commits.",
      contributions: [
        { text: "Ingestion: pulls recent cs.AI papers from the arXiv Atom API and downloads the LaTeX e-print.", cite: ["axLatex"] },
        { text: "Cleaning: strips TikZ, algorithms, listings and citation macros, then splits by section into roughly 400-word chunks with start and end character offsets.", cite: ["axClean", "axOffsets"] },
        { text: "Fallbacks for messy sources: degraded chunking for TikZ-heavy or markup-dense files, then abstract-only chunks." },
        { text: "Retrieval with all-MiniLM-L6-v2 embeddings in ChromaDB, filtering out withdrawn papers and superseded versions.", cite: ["axRetrieve"] },
        { text: "Synthesis with Gemini structured JSON, prompted to flag contradictory sources and to decline when evidence is missing; an extractive fallback runs without a key.", cite: ["axGemini", "axFallback"] },
        { text: "A post-generation grounding check that labels each source as grounded, partial, in tension or unused.", cite: ["axGrounding"] },
        { text: "25 pytest unit tests for LaTeX cleaning and citation parsing; Docker Compose for one-command setup.", cite: ["axTestsIngest", "axTestsMain"] },
      ],
      architecture: [
        { label: "Ingest", detail: "arXiv Atom API → LaTeX e-print → cleaned sections → offset-tracked chunks.", cite: ["axLatex", "axOffsets"] },
        { label: "Index", detail: "MiniLM embeddings stored in ChromaDB with paper, version and offset metadata." },
        { label: "Retrieve", detail: "Top-k search with withdrawal and version filters.", cite: ["axRetrieve"] },
        {
          label: "Synthesise",
          detail: "Gemini structured JSON, or an extractive fallback without a key.",
          branches: ["Answer with inline citations", "Contradiction flags", "Decline when unsupported"],
          cite: ["axGemini", "axFallback"],
        },
        { label: "Audit", detail: "Cosine similarity between the answer and each cited chunk sets the source badges.", cite: ["axGrounding"] },
      ],
      decisions: [
        {
          title: "LaTeX source over PDF text",
          body: "arXiv serves the original LaTeX for most papers. Cleaning that source preserves section structure and avoids the broken ligatures and equation fragments PDF extraction produces.",
          cite: ["axLatex", "axClean"],
        },
        {
          title: "Reuse the embedding model for grounding",
          body: "The citation check uses the same MiniLM model already loaded for retrieval instead of adding an NLI model, which keeps the service to a single container.",
          cite: ["axGrounding"],
        },
        {
          title: "Write the limitation down",
          body: "The grounding check is a topicality screen, not a faithfulness check: a sentence that negates its source can still score high similarity. The code says so instead of overstating what the badge means.",
          cite: ["axLimitation"],
        },
      ],
      challenges: [
        {
          title: "Real-world LaTeX is inconsistent",
          body: "Papers arrive as single files, gzipped files or tarballs with several .tex files, and some are mostly diagram code. Separate extractors and density heuristics decide when to fall back to degraded or abstract-only chunking.",
          cite: ["axClean"],
        },
        {
          title: "Parsing the citations models actually write",
          body: "Models write [Source 1], [Source 2, 3] or [Source 1, Source 2]. A grouped-citation case exposed a parsing bug; the parser now handles all of these and is covered by unit tests.",
          cite: ["axTestsMain"],
        },
      ],
      results: [
        { label: "Tests", value: "25 unit tests covering LaTeX cleaning and citation parsing", cite: ["axTestsIngest", "axTestsMain"] },
        { label: "Setup", value: "One-command local stack with Docker Compose; runs without an API key", cite: ["axFallback"] },
      ],
      limitations:
        "Not deployed publicly. The grounding badge catches off-topic citations but not negation or subtle misattribution — that needs an entailment model.",
      limitationsCite: ["axLimitation"],
      next: [
        "Add an NLI-based faithfulness check behind a feature flag and compare it with the similarity screen.",
        "Publish a hosted demo with a fixed paper snapshot.",
      ],
    },
  },
  {
    slug: "scot-text-to-sql",
    title: "SCoT: Structured Chain-of-Thought for Text-to-SQL",
    oneLiner: "A seven-stage LLM pipeline that plans, generates, executes and repairs SQL",
    period: "Undergraduate thesis, Jun–Nov 2025",
    role: "Co-author of a two-person thesis; maintainer of the research codebase",
    summary:
      "Instead of asking an LLM for SQL in one shot, SCoT has it write a structured query plan, validates the plan against the schema, generates several SQL candidates, and picks one using execution feedback.",
    problem:
      "Free-form chain-of-thought often makes Text-to-SQL worse: an early wrong table or column propagates into a query that runs but answers the wrong question.",
    stack: ["Python", "Gemini", "GPT-4o-mini", "OpenRouter", "SQLite", "Spider"],
    links: [{ type: LINK_TYPE.CODE, href: "https://github.com/ZahidHasan7/Text_to_SQL" }],
    showcase: {
      type: SHOWCASE.RESULTS,
      caption: "Execution accuracy, Gemini 2.5 Flash, all 1,034 Spider dev questions",
      series: [
        { label: "QDecomp", value: 77.76 },
        { label: "SCoT", value: 77.47, highlight: true },
        { label: "QDecomp + InterCol", value: 77.47 },
        { label: "Standard prompting", value: 76.11 },
        { label: "Chain-of-thought", value: 73.89 },
      ],
      seriesCite: ["sqResults"],
    },
    keyFacts: [
      { text: "Five prompting methods compared on four LLMs over all 1,034 Spider dev questions", cite: ["sqResults"] },
      { text: "SCoT came level with the best simpler method on Gemini 2.5 Flash and trailed it on the other three models", cite: ["sqResults"] },
      { text: "Some few-shot examples use databases from the test set, so a clean rerun is still needed", cite: ["sqPrompts"] },
    ],
    caseStudy: {
      constraints: [
        "Prompting only — no fine-tuning — so the method transfers across LLM providers.",
        "Comparisons must be fair: every method answers the same questions with the same schema formatting.",
        "Evaluation by execution accuracy, not string match.",
      ],
      team:
        "Two-person undergraduate thesis, supervised by Fazle Rabbi Rakib (Lecturer, IICT, SUST). I maintain the public research codebase.",
      contributions: [
        { text: "A unified LLM client for OpenRouter, Gemini and OpenAI with retry and response caching.", cite: ["sqLlm"] },
        { text: "Data preparation for the full Spider dev set, with automated integrity checks for duplicates, missing fields and missing databases.", cite: ["sqSplit", "sqLeakage"] },
        { text: "Runners for five methods — SCoT, standard prompting, chain-of-thought, question decomposition, and decomposition with inter-column reasoning.", cite: ["sqRunner"] },
        { text: "An execution-accuracy evaluator and ablation scripts.", cite: ["sqEval", "sqAblation"] },
        { text: "Error analysis of failures, grouped into a semantic-mismatch taxonomy (for example, multi-table joins and nested subqueries)." },
      ],
      architecture: [
        { label: "Plan", detail: "The model writes a structured plan: tables, joins, filters, grouping.", cite: ["sqStages"] },
        { label: "Check plan", detail: "A second prompt verifies the plan only references real tables and columns." },
        { label: "Generate candidates", detail: "4–7 SQL candidates from different templates (standard, decomposition, set operations, negation)." },
        { label: "Sanitise", detail: "Fix trailing commas, duplicate keywords and alias problems." },
        { label: "Canonicalise and validate", detail: "Normalise style; check schema references, GROUP BY and join conditions." },
        { label: "Execution-guided ranking", detail: "Run each candidate, keep those that execute, rank by success and result shape." },
        { label: "Repair", detail: "Rule-based or limited LLM repair, with a fallback so there is always a runnable query." },
      ],
      decisions: [
        {
          title: "Structure the reasoning, not just lengthen it",
          body: "A plan with named fields can be validated against the schema before any SQL exists. Free-form reasoning can't be checked that way.",
          cite: ["sqStages"],
        },
        {
          title: "Several candidates plus execution feedback",
          body: "Generating multiple candidates and running them turns some semantic errors into detectable execution errors, at the cost of more LLM calls per question.",
          cite: ["sqStages"],
        },
        {
          title: "Rerun on the full dev set",
          body: "The thesis used samples of 600 and 500 questions. Running all 1,034 questions on four models gave a different picture from the thesis samples, so the full comparison is the one reported first here.",
          cite: ["sqResults"],
        },
      ],
      challenges: [
        {
          title: "Cost versus accuracy",
          body: "Multiple candidates and validation stages raise the number of calls per question. In the GPT-4o-mini ablation, the version with every extra stage removed scored 69.25% against 65.96% for the full pipeline, so the added stages did not pay for themselves on that model.",
          cite: ["sqAblationReport"],
        },
        {
          title: "Few-shot examples from test databases",
          body: "The thesis prompts used databases that are also in the Spider dev set. Replacement examples were added in August 2026, but three of their databases (employee_hire_evaluation, car_1 and world_1) are in the dev set too, and the decomposition prompts use another. The integrity checks do not test for this.",
          cite: ["sqPrompts", "sqLeakage"],
        },
        {
          title: "Execution accuracy has blind spots",
          body: "Two different queries can return the same result on a given database. The thesis discusses this rather than treating execution accuracy as proof of correctness.",
        },
      ],
      results: [
        {
          label: "Gemini 2.5 Flash (all 1,034 questions)",
          value: "QDecomp 77.76%; SCoT 77.47%; QDecomp+InterCol 77.47%; Standard 76.11%; Chain-of-thought 73.89%",
          cite: ["sqResults"],
        },
        { label: "Claude Haiku 4.5, Llama 3.3 70B and GPT-4o-mini (all 1,034 questions)", value: "SCoT trailed the best simpler method on each model, by at least 5 points", cite: ["sqResults", "sqAblationReport"] },
        { label: "Choosing between candidates", value: "With Gemini 2.5 Flash, a correct query was among the candidates for 84.14% of questions, but SCoT picked one for 77.47%", cite: ["sqDiagnostics"] },
        { label: "Original thesis samples", value: "SCoT 84.33% against 75.17% (Gemini 2.5 Pro, 600 questions) and 70.20% against 69.60% (GPT-4o-mini, 500 questions). The prompts included test-set databases, so these are not reliable evidence of a gain", cite: ["sqThesis", "sqGpt"] },
      ],
      limitations:
        "SCoT has not shown a consistent gain over simpler prompting. All results so far, including the full runs, used some few-shot examples from databases in the Spider dev set, so every few-shot method needs a rerun with clean examples before drawing firm conclusions.",
      limitationsCite: ["sqResults", "sqPrompts"],
      next: ["Replace the overlapping few-shot examples, add a check that catches them, and rerun.", "Evaluate on BIRD.", "Add interactive clarification for ambiguous questions."],
    },
  },
  {
    slug: "banglish-speech",
    title: "Banglish Speech-to-Text & Text-to-Speech",
    oneLiner: "R&D pipeline for code-mixed Bangla–English speech in a voice agent",
    period: "R&D at ShellBeeHaken, Dec 2025 – May 2026",
    role: "Built the STT benchmarking harness and TTS normalisation pipeline",
    summary:
      "Customer-service calls in Bangladesh switch between Bangla and English mid-sentence. This work benchmarks speech-recognition options for that audio and builds a TTS front end that turns mixed text into something a Bangla acoustic model can pronounce.",
    problem:
      "Off-the-shelf ASR handles Bangla or English, not both in one sentence — and TTS skips or mispronounces numbers, units and English words in Bangla text.",
    stack: ["Python", "PyTorch", "Whisper", "faster-whisper", "VITS2", "fastText", "Hugging Face", "Docker"],
    links: [{ type: LINK_TYPE.CODE, href: "https://github.com/ZahidHasan7/R-D" }],
    showcase: {
      type: SHOWCASE.BEFORE_AFTER,
      // Examples quoted from the repository README.
      examples: [
        { stage: "TTS normaliser", rule: "Number and unit expansion", before: "3.5kg", after: "তিন দশমিক পাঁচ কেজি" },
        { stage: "TTS normaliser", rule: "Abbreviation", before: "Prof.", after: "প্রফেসর" },
        { stage: "STT post-processing", rule: "English loanword restored", before: "অর্ডার", after: "order" },
        { stage: "STT post-processing", rule: "Dialect to standard Bangla", before: "হইছে", after: "হয়েছে" },
      ],
      examplesCite: ["spReadme"],
    },
    keyFacts: [
      { text: "Five-step STT harness scoring WER and CER for every stage", cite: ["spHarness", "spEval"] },
      { text: "Rules first, then banglat5 translation for leftover English", cite: ["spNormalizer", "spTranslator"] },
      { text: "Local VITS2 inference for long-form narration", cite: ["spLongForm"] },
    ],
    caseStudy: {
      constraints: [
        "Prefer compact models that can run on local GPUs over cloud APIs.",
        "Every change must be measured against the same ground-truth sets.",
        "Long documents (stories of 14,000+ words) must synthesise without running into sequence-length limits.",
      ],
      team: "Internship R&D at ShellBeeHaken Ltd. I wrote all commits in this repository.",
      contributions: [
        { text: "STT harness covering audio preprocessing (VAD, band-pass filtering, loudness normalisation, resampling), model choice, text normalisation, language identification and post-processing.", cite: ["spHarness", "spPlan"] },
        { text: "Compared Whisper Tiny and Base (zero-shot and domain-prompted), faster-whisper and IndicWav2Vec on WER and CER.", cite: ["spEval"] },
        { text: "Token-level language identification by Unicode range versus a neural fastText model.", cite: ["spLid"] },
        { text: "Post-processing: English loanword correction, dialect-to-standard Bangla mapping, and punctuation restoration.", cite: ["spReadme"] },
        { text: "TTS normaliser: a regex layer for numbers, dates, units and abbreviations, then banglat5 translation for leftover English tokens.", cite: ["spNormalizer", "spTranslator"] },
        { text: "VITS2 acoustic model for local GPU inference, plus a long-form engine that chunks documents by sentence.", cite: ["spLongForm"] },
        { text: "A small FastAPI voice-agent demo wiring ASR and TTS together, packaged with Docker.", cite: ["spAgent"] },
      ],
      architecture: [
        { label: "Audio in", detail: "Preprocessing variants: VAD, band-pass filter, loudness normalisation, 16 kHz resampling.", cite: ["spPlan"] },
        { label: "Recognise", detail: "Whisper, faster-whisper and IndicWav2Vec, each scored on WER and CER.", cite: ["spEval"] },
        { label: "Identify language", detail: "Token-level LID: Unicode ranges versus fastText.", cite: ["spLid"] },
        { label: "Post-process", detail: "Loanword correction, dialect mapping, punctuation restoration.", cite: ["spReadme"] },
        {
          label: "Speak back",
          detail: "Text normalisation feeds a locally hosted VITS2 model.",
          branches: ["Regex expansion", "banglat5 translation", "VITS2 synthesis"],
          cite: ["spNormalizer", "spTranslator", "spLongForm"],
        },
      ],
      decisions: [
        {
          title: "Benchmark each stage separately",
          body: "Each of the five steps has its own experiments and leaderboard, so an improvement can be attributed to preprocessing, the model or post-processing instead of the pipeline as a whole.",
          cite: ["spHarness"],
        },
        {
          title: "Rules first, model second",
          body: "Deterministic rules handle predictable cases (3.5kg, dates, titles) exactly. The translation model only sees what the rules leave behind, which limits how much it can get wrong.",
          cite: ["spNormalizer", "spTranslator"],
        },
        {
          title: "Local inference over cloud TTS",
          body: "Running VITS2 on a local GPU removes per-request API latency and cost, and keeps customer audio in-house.",
          cite: ["spLongForm"],
        },
      ],
      challenges: [
        {
          title: "Ground truth for mixed speech",
          body: "Code-mixed audio has no standard reference transcripts, so the harness includes scripts that build ground-truth and metadata files for the evaluation sets.",
          cite: ["spGroundTruth"],
        },
        {
          title: "Typography the acoustic model can't say",
          body: "Ellipses, curly quotes and English punctuation caused dropped audio. The long-form engine normalises them before synthesis.",
          cite: ["spLongForm"],
        },
      ],
      results: [
        { label: "Evaluation", value: "Repeatable WER/CER leaderboards for every pipeline step", cite: ["spHarness"] },
        { label: "Synthesis", value: "Long-form documents of 14,000+ words synthesised with local VITS2 inference", cite: ["spReadme"] },
      ],
      limitations:
        "This was R&D, not a shipped product. Final model choices and production metrics belong to the company and aren't reported here.",
      next: ["Fine-tune a compact ASR model on the collected code-mixed data and compare it with domain prompting."],
    },
  },
];

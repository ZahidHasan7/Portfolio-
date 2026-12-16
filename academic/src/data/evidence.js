/**
 * Sources for claims made on the site. Links are pinned to a commit so line
 * numbers keep pointing at the right code even after the repositories change.
 * Each entry: { label, href }. Components number them per page.
 */
const blob = (repo, sha) => (path, line) =>
  `https://github.com/ZahidHasan7/${repo}/blob/${sha}/${path.split("/").map(encodeURIComponent).join("/")}${
    path.endsWith(".md") ? "?plain=1" : ""
  }${line ? `#L${line}` : ""}`;

const roadGuardian = blob("RoadGaurdian-AI-", "a59a2baba22a0abec67cd0c612cd976721eaff3a");
const arxiv = blob("The-arXiv-Research-Agent", "e7db60bad9180890616c63b2a89f19cba7f2e775");
const scot = blob("Text_to_SQL", "25348b19a705ac223516ee5666663e256ef611bc");
const speech = blob("R-D", "d0b9e4c4ce294bbeef9b22b708584ac27c45bc2b");
const eeg = blob("EEG-Decoder-Benchmark", "557dbed92c624858ea2fddfc3b4384a2f5ca45a4");

export const evidence = {
  // EEG Decoder Benchmark
  egStatus: { label: "Research status: no empirical results claimed yet", href: eeg("README.md", 5) },
  egProgress: { label: "Checklist of what is implemented and what has not been run", href: eeg("docs/progress.md") },
  egLimits: { label: "Documented limitations", href: eeg("docs/limitations.md") },
  egValidate: { label: "Dataset validation against the declared specification", href: eeg("src/eeg_decoder_benchmark/data/validation.py", 15) },
  egGuards: { label: "Leakage guards for trials and subjects", href: eeg("src/eeg_decoder_benchmark/splits/validation.py", 26) },
  egLoso: { label: "Leave-one-subject-out folds under two data-access contracts", href: eeg("src/eeg_decoder_benchmark/splits/cross_subject.py", 13) },
  egWithin: { label: "Within-session stratified folds", href: eeg("src/eeg_decoder_benchmark/splits/within_session.py", 14) },
  egEa: { label: "Euclidean Alignment with no labels in its interface", href: eeg("src/eeg_decoder_benchmark/models/euclidean_alignment.py", 45) },
  egEaGuard: { label: "Alignment refused without declared calibration data", href: eeg("src/eeg_decoder_benchmark/evaluation/cross_subject.py", 19) },
  egNet: { label: "Five-seed EEGNet runner with a validation split inside the training data", href: eeg("src/eeg_decoder_benchmark/evaluation/eegnet.py", 23) },
  egMetrics: { label: "Classification metrics", href: eeg("src/eeg_decoder_benchmark/training/metrics.py", 6) },
  egStats: { label: "Exact participant-level sign-flip test", href: eeg("src/eeg_decoder_benchmark/statistics/permutation.py", 8) },
  egHolm: { label: "Holm correction", href: eeg("src/eeg_decoder_benchmark/statistics/effect_sizes.py", 13) },
  egTestSplits: { label: "Split and leakage-guard tests", href: eeg("tests/test_subject_splits.py", 17) },
  egTestEa: { label: "Alignment leakage tests", href: eeg("tests/test_euclidean_alignment.py", 18) },

  // RoadGuardian AI
  rgGraph: { label: "LangGraph StateGraph with orchestrator and specialist nodes", href: roadGuardian("backend/agents/orchestrator.py", 375) },
  rgFanOut: { label: "Conditional fan-out to the planned agents", href: roadGuardian("backend/agents/orchestrator.py", 394) },
  rgHeuristic: { label: "Heuristic orchestration used when the LLM is unavailable", href: roadGuardian("backend/agents/orchestrator.py", 334) },
  rgHyde: { label: "HyDE query expansion before ChromaDB retrieval", href: roadGuardian("backend/rag/retrieval/searcher.py", 45) },
  rgMcp: { label: "FastMCP server exposing four emergency tools", href: roadGuardian("backend/mcp_server.py", 14) },
  rgSimulated: { label: "Dispatch tool is a simulation", href: roadGuardian("backend/mcp/tools.py", 107) },
  rgEvents: { label: "Typed WebSocket event broadcast", href: roadGuardian("backend/core/websocket_manager.py", 43) },
  rgContracts: { label: "Shared event contracts (Python and TypeScript)", href: roadGuardian("shared-contracts/websocket-events/schemas.ts") },
  rgServiceWorker: { label: "Service worker for offline caching", href: roadGuardian("frontend/public/sw.js") },
  rgDemo: { label: "Recorded demo walkthrough", href: "https://youtu.be/C4Conw7FjcM" },

  // arXiv Research Agent
  axLatex: { label: "Downloads the LaTeX e-print source", href: arxiv("app/ingest.py", 143) },
  axClean: { label: "LaTeX cleaning (TikZ, algorithms, listings, citations)", href: arxiv("app/ingest.py", 231) },
  axOffsets: { label: "Section chunking with character offsets", href: arxiv("app/ingest.py", 396) },
  axRetrieve: { label: "Retrieval with version and withdrawal filters", href: arxiv("app/main.py", 159) },
  axGemini: { label: "Structured-JSON synthesis with contradiction flags", href: arxiv("app/main.py", 239) },
  axFallback: { label: "Extractive fallback without an API key", href: arxiv("app/main.py", 305) },
  axGrounding: { label: "Post-generation citation grounding check", href: arxiv("app/main.py", 337) },
  axLimitation: { label: "Documented limitation: topicality, not faithfulness", href: arxiv("app/main.py", 354) },
  axApi: { label: "FastAPI query endpoint", href: arxiv("app/main.py", 436) },
  axTestsIngest: { label: "13 tests for LaTeX cleaning", href: arxiv("app/tests/test_ingest.py") },
  axTestsMain: { label: "12 tests for citation parsing", href: arxiv("app/tests/test_main.py") },

  // SCoT
  sqLlm: { label: "Unified LLM client with retry and caching", href: scot("utils_llm.py") },
  sqSplit: { label: "Dev set preparation", href: scot("01_data_split.py") },
  sqLeakage: { label: "Automated data integrity checks", href: scot("02_leakage_tests.py") },
  sqRunner: { label: "SCoT runner", href: scot("03_run_scot.py") },
  sqEval: { label: "Execution-accuracy evaluator", href: scot("04_evaluation.py") },
  sqAblation: { label: "Ablation runner", href: scot("05_run_ablation.py") },
  sqStages: { label: "The seven SCoT stages", href: scot("thesis_full_explanation.md", 96) },
  sqResults: { label: "Results: five methods, four models, 1,034 questions", href: scot("overall_accuracy_summary.md") },
  sqDiagnostics: { label: "Stage-by-stage diagnostics", href: scot("analysis_scot_diagnostics/REPORT_ALL.md") },
  sqAblationReport: { label: "GPT-4o-mini ablation report", href: scot("ablation_study_report.md") },
  sqPrompts: { label: "Few-shot examples and their databases", href: scot("03_run_scot.py", 770) },
  sqThesis: { label: "Thesis results: Gemini 2.5 Pro, 600-question sample", href: scot("thesis_full_explanation.md", 173) },
  sqGpt: { label: "Thesis results: GPT-4o-mini, 500-question sample", href: scot("thesis_full_explanation.md", 588) },

  // Banglish speech
  spHarness: { label: "STT experiment runner and leaderboards", href: speech("STT/run_experiment.py") },
  spEval: { label: "WER/CER evaluation framework", href: speech("STT/eval_framework.py") },
  spPlan: { label: "Experiment plan for the five STT steps", href: speech("STT/experiment_plan.md") },
  spLid: { label: "Language-identification tests", href: speech("STT/test_lid.py") },
  spGroundTruth: { label: "Ground-truth builder", href: speech("STT/build_ground_truth.py") },
  spNormalizer: { label: "Rule-based TTS normaliser", href: speech("TTS/src/normalizer.py") },
  spTranslator: { label: "banglat5 translation layer", href: speech("TTS/src/ml_translator.py") },
  spLongForm: { label: "Long-form VITS2 narration script", href: speech("TTS/scripts/process_story_vits.py") },
  spAgent: { label: "FastAPI voice-agent demo", href: speech("agent/server.py") },
  spReadme: { label: "Pipeline README with normalisation examples", href: speech("README.md") },
};

/** Looks up evidence keys, skipping unknown ones so a typo never crashes a page. */
export const resolveEvidence = (keys = []) => keys.map((key) => ({ key, ...evidence[key] })).filter((item) => item.href);

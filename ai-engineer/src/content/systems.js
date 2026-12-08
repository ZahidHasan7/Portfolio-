/**
 * The engineering systems map on the homepage. Nodes are the five areas the
 * work spans; edges are relationships that exist in a featured project's code,
 * each with a citation. A project is drawn as the set of edges it uses.
 */
export const systemNodes = [
  { id: "retrieval", label: "Retrieval", detail: "ChromaDB, HyDE" },
  { id: "agents", label: "Agents & pipelines", detail: "LangGraph, SCoT" },
  { id: "evaluation", label: "Evaluation", detail: "Grounding, EX, WER" },
  { id: "speech", label: "Speech", detail: "Whisper, VITS2" },
  { id: "apps", label: "Applications", detail: "FastAPI, React" },
];

export const systemEdges = [
  { id: "retrieval-agents", from: "retrieval", to: "agents", label: "RAG context feeds the guidance agent", project: "roadguardian", cite: ["rgHyde"] },
  { id: "agents-apps", from: "agents", to: "apps", label: "Agent events stream to the live dashboard", project: "roadguardian", cite: ["rgEvents"] },
  { id: "retrieval-evaluation", from: "retrieval", to: "evaluation", label: "Every citation audited after generation", project: "arxiv-agent", cite: ["axGrounding"] },
  { id: "retrieval-apps", from: "retrieval", to: "apps", label: "Grounded answers served over FastAPI", project: "arxiv-agent", cite: ["axApi"] },
  { id: "agents-evaluation", from: "agents", to: "evaluation", label: "Execution feedback ranks SQL candidates", project: "scot-text-to-sql", cite: ["sqStages"] },
  { id: "speech-evaluation", from: "speech", to: "evaluation", label: "WER/CER scored for every pipeline step", project: "banglish-speech", cite: ["spEval"] },
  { id: "speech-apps", from: "speech", to: "apps", label: "ASR and TTS wired into a voice-agent demo", project: "banglish-speech", cite: ["spAgent"] },
];

/** Short names for the project switcher. */
export const systemPaths = [
  { project: "roadguardian", label: "RoadGuardian AI" },
  { project: "arxiv-agent", label: "arXiv agent" },
  { project: "scot-text-to-sql", label: "SCoT Text-to-SQL" },
  { project: "banglish-speech", label: "Banglish speech" },
];

export const edgesForProject = (project) => systemEdges.filter((edge) => edge.project === project);

export const nodesForProject = (project) => {
  const ids = new Set(edgesForProject(project).flatMap((edge) => [edge.from, edge.to]));
  return systemNodes.filter((node) => ids.has(node.id)).map((node) => node.id);
};

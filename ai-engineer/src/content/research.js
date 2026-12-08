import { LINK_TYPE, PUBLICATION_STATUS } from "@/constants/enums";

export const publications = [
  {
    title:
      "From Forgetting to Factuality: Formalizing the Unlearning–Hallucination Interaction in Large Language Models",
    authors: "M. M. Z. Hasan, S. Jannat, et al.",
    venue: "LURS 3rd Student Research Conference, 2026",
    status: PUBLICATION_STATUS.PRESENTED,
    note: "Best Paper Award, ML & AI category. Lead author; framework built from a systematic review of 57 papers.",
    // Repository is private; add a code link here if it is made public.
    links: [],
  },
  {
    title: "BanLegit-Cite: A Benchmark for Legal Citation Reliability in Bangladeshi Law",
    authors: "S. J. Ema, M. M. Z. Hasan, et al.",
    venue: "Northern European Journal of Language Technology (NEJLT)",
    status: PUBLICATION_STATUS.SUBMITTED,
    note: "Co-author. 150 gold tasks (74 genuine, 76 fabricated citations) for auditing LLM legal hallucinations.",
    // Repository is private; add a code link here if it is made public.
    links: [],
  },
  {
    title:
      "Structured Chain-of-Thought (SCoT): A Novel Prompting Methodology for Text-to-SQL Generation Using Large Language Models",
    authors: "Two-person undergraduate thesis, IICT, SUST",
    venue: "B.Sc. thesis, 2026",
    status: PUBLICATION_STATUS.IN_PREPARATION,
    note: "Manuscript in preparation for submission.",
    caseStudySlug: "scot-text-to-sql",
    links: [{ type: LINK_TYPE.CODE, href: "https://github.com/ZahidHasan7/Text_to_SQL" }],
  },
];

export const awards = [
  {
    title: "Best Paper Award, ML & AI",
    event: "LURS 3rd Student Research Conference",
    year: "2026",
  },
  {
    title: "Finalist, invited to the final round in Uzbekistan",
    event: "International AI in Healthcare Hackathon",
    year: "2026",
    href: "https://drive.google.com/file/d/1XsB32HCFXX_ZkUqSHuv4MWz520XyRegj/view",
  },
  {
    title: "Hackathon finalist",
    event: "Infinity AI BuildFest",
    year: "2026",
    href: "https://drive.google.com/file/d/1w6eYjIYzAJpOo5a9w1LDFqL7VTkBZi2M/view",
  },
  {
    title: "3-Minute Thesis presenter",
    event: "SciBlitz 2.0, IEEE CUET Student Branch",
    year: "2026",
  },
  {
    title: "Qualified the pre-assessment round",
    event: "Open Source Hackathon 2026, organised by Elite Coders",
    year: "2026",
    href: "https://drive.google.com/file/d/14XHTPVLfDspm2CY4xcuDdAe3CMnzhiCL/view",
  },
  {
    title: "Participant",
    event: "DIU AI Project Competition",
    year: "2026",
    href: "https://drive.google.com/file/d/1tkRYqyM5MdYnk1L4Sot0OcIMODvlJa0Z/view",
  },
  {
    title: "Participant",
    event: "International Computer Science Competition (ICSC)",
    year: "2026",
    href: "https://drive.google.com/file/d/1fB83YcvRhm2Y9PRmfia8LEVtvHrqvHdu/view",
  },
  {
    // No year on the CV for this one; left blank rather than guessed.
    title: "Participant with Team Aurora",
    event: "GraphRAG Inference Hackathon by TigerGraph",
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

export const certifications = [
  {
    title: "Intermediate SQL",
    issuer: "DataCamp",
    href: "https://drive.google.com/file/d/1fadr-hENkUy4EbFKtoRvAMrdJxy5HSMz/view",
  },
  {
    title: "Problem Solving",
    issuer: "HackerRank",
    href: "https://www.hackerrank.com/certificates/cd9ceaf303ac",
  },
];

export const problemSolving = "350+ problems solved across Codeforces, LeetCode and VJudge.";

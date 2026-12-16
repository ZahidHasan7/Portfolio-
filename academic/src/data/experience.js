export const experience = [
  {
    role: "Software Engineer Intern",
    company: "ShellBeeHaken Ltd.",
    location: "Dhaka, Bangladesh",
    period: "Dec 2025 – May 2026",
    summary:
      "Split between speech-AI R&D for a Bangla voice agent and product engineering on web and mobile apps.",
    points: [
      "Built a benchmarking harness for Bangla–English code-mixed speech recognition, comparing Whisper (Tiny/Base), faster-whisper and IndicWav2Vec across audio preprocessing, text normalisation and language identification.",
      "Built a two-layer text normaliser for TTS (rule-based expansion, then banglat5 translation for leftover English) and integrated a VITS2 acoustic model for local GPU inference.",
      "Prepared and augmented Bangla speech data for acoustic-model fine-tuning.",
      "Built and integrated REST APIs and responsive UI with React, Next.js, Node.js and MongoDB; built cross-platform mobile features with React Native and Expo.",
      "QA-tested the KoritKarmo platform, finding and reporting 31 bugs across the user, agency and member portals.",
    ],
    stack: ["Python", "PyTorch", "Whisper", "VITS2", "Hugging Face", "React", "Next.js", "Node.js", "React Native"],
    caseStudySlug: "banglish-speech",
  },
];

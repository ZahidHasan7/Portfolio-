import { LINK_TYPE } from "@/constants/enums";
import { featuredProjects } from "@/content/featuredProjects";

export { featuredProjects };

/** Smaller projects listed without a case study. */
export const otherProjects = [
  {
    title: "PsyCare",
    description:
      "Team-built telehealth platform with appointment booking, video consultations and bKash payments. I built doctor and patient authentication, appointments, the story and comment features, and the payment result screens.",
    stack: ["React", "Express", "MongoDB", "JWT", "Socket.io"],
    period: "Team project, 2025",
    links: [{ type: LINK_TYPE.CODE, href: "https://github.com/ZahidHasan7/Psycare" }],
  },
  {
    title: "Grounded Shortlist",
    description:
      "Local-first Python pipeline that finds research supervisors, verifies roles and contact details against official pages, and only drafts an email when every fact has a source quote. Covered by 9 test modules.",
    stack: ["Python", "SQLite", "OpenAlex", "LLM verification"],
    period: "Solo, 2026",
    // Repository is private; add a code link here if it is made public.
    links: [],
  },
  {
    title: "E-Commerce Mobile App",
    description:
      "React Native shopping app built at ShellBeeHaken with Google sign-in, Cloudinary media, cart and checkout, and push notifications for order updates.",
    stack: ["React Native", "Expo", "Firebase", "Redux Toolkit"],
    period: "ShellBeeHaken, 2026",
    links: [{ type: LINK_TYPE.CODE, href: "https://github.com/zahidSBH/E-Commerce-App" }],
  },
  {
    title: "NovaMind XR",
    description:
      "Hackathon prototype: an LLM diagnoses a student's science misconception and returns parameters for an interactive 3D physics scene with a Socratic mentor.",
    stack: ["React Three Fiber", "Express", "MongoDB", "LLM API"],
    period: "Hackathon team, 2026",
    links: [{ type: LINK_TYPE.CODE, href: "https://github.com/ZahidHasan7/NovamindXR" }],
  },
  {
    title: "Contextify",
    description: "Manifest V3 Chrome extension that summarises and explains selected page content with the Gemini API.",
    stack: ["JavaScript", "Chrome Extensions", "Gemini API"],
    period: "Solo, 2025",
    links: [{ type: LINK_TYPE.CODE, href: "https://github.com/ZahidHasan7/Contextify-extention-" }],
  },
  {
    title: "Book Recommender",
    description: "Content-based book recommendations served from a Flask app.",
    stack: ["Python", "Flask", "pandas", "scikit-learn"],
    period: "Solo, 2025",
    links: [
      { type: LINK_TYPE.CODE, href: "https://github.com/ZahidHasan7/Book_Recommender_System" },
      { type: LINK_TYPE.LIVE, href: "https://book-recommender-system-v20n.onrender.com/" },
    ],
  },
];

export const getProjectBySlug = (slug) =>
  featuredProjects.find((project) => project.slug === slug) ?? null;

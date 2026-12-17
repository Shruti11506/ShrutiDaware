import type { Project } from "./types";
import { todo } from "@/lib/todo";
import { satquery } from "./satquery";

/**
 * Selected work, in the order it appears on the home page.
 * Each project gets its own case-study page at /work/<slug>.
 *
 * Honesty rules used here:
 * - `status` says what the project really is: deployed, prototype or concept.
 * - `highlights` lists only what is built. Ideas go in `planned`.
 * - `stack` lists only technologies you can confirm.
 *
 * The Insurance Hub details were checked against its repository
 * (github.com/Shruti11506/Theinsurancehub) and the live site.
 */
export const projects: Project[] = [
  {
    slug: satquery.slug,
    name: satquery.name,
    category: "Agentic AI for remote sensing",
    status: "prototype",
    year: "2026",
    featured: true,
    summary: satquery.pitch,
    audience:
      "Analysts and decision-makers who need answers from satellite imagery (agriculture, floods, urban growth, forests, water) without being remote-sensing specialists.",
    problem: `${satquery.problem.body} ${satquery.problem.idea}`,
    contribution: satquery.myPart.join(" "),
    stack: ["React 19", "Vite", "Tailwind CSS 4", "FastAPI", "Rasterio", "LangGraph", "Supabase", "Vercel"],
    highlights: satquery.pipeline
      .filter((stage) => stage.status !== "planned")
      .map((stage) => `${stage.title}${stage.status === "scaffolded" ? " (scaffolded)" : ""}: ${stage.detail}`),
    decisions: satquery.decisions,
    planned: satquery.pipeline
      .filter((stage) => stage.status === "planned")
      .map((stage) => `${stage.title}: ${stage.detail}`),
    team: "Team Chitravits, Smart India Hackathon 2026 (problem statement 26167, ISRO)",
    links: {
      live: satquery.liveUrl,
      repo: satquery.repoUrl,
    },
    visual: "satellite",
  },
  {
    slug: "the-insurance-hub",
    name: "The Insurance Hub",
    category: "Web development, shipped",
    status: "deployed",
    year: "2026",
    summary:
      "A live website for an insurance and investment advisory, built and shipped end to end.",
    audience:
      "People comparing health, life, motor and business insurance or mutual funds, who want one trusted place to understand their options and talk to an advisor.",
    problem:
      "Choosing insurance is confusing: many companies, many plan types, lots of jargon. The business needed a clear, trustworthy home online that explains everything it offers under one roof and makes it easy to get in touch.",
    contribution:
      "I built the site from the first commit in August 2026 to the final QA pass in October 2026. Every commit in the repository is mine: the layout and navigation, the services catalogue, the feedback form integration, mobile fixes and the performance work before launch.",
    stack: ["React 19", "Vite", "Tailwind CSS", "Framer Motion", "Radix UI", "Google Apps Script", "Vercel"],
    highlights: [
      "A single-page layout whose navigation highlights the current section as you scroll, built on IntersectionObserver.",
      "A catalogue of 13 insurance and investment services, rendered from one data file so the business’s offerings are easy to update.",
      "A customer feedback form that writes submissions straight into a Google Sheet through a Google Apps Script web app.",
      "A two-tier header on desktop and a compact navigation bar on phones, with the mobile menu rendered through a React portal to fix stacking issues.",
      "A pre-launch performance pass: images converted to WebP, long-lived caching for static assets and security headers configured on Vercel.",
    ],
    decisions: [
      "Familiar over flashy. The header follows patterns people already know from Indian banking sites, because trust matters more than novelty when money is involved.",
      "Mobile first in practice. Many fixes were for phones: navigation that never covers content, a menu that layers correctly, and lighter visuals on low-power devices.",
      "Content as data. Services live in one file, so changing an offering doesn’t mean touching layout code.",
    ],
    planned: [
      "A Python (FastAPI) quote API is prototyped in the repository but is not part of the live site.",
    ],
    team: "Sole developer, working with the business owners",
    links: {
      live: "https://www.theinsurancehub.biz/",
      repo: "https://github.com/Shruti11506/Theinsurancehub",
    },
    image: {
      src: "/projects/the-insurance-hub/home-desktop.webp",
      alt: "The Insurance Hub home page: the headline “Confused about choosing the right insurance?” beside a grid of insurance cards",
      width: 1600,
      height: 1000,
    },
    gallery: [
      {
        src: "/projects/the-insurance-hub/services.webp",
        alt: "The services section of The Insurance Hub, showing health, fire and life insurance cards",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/the-insurance-hub/home-mobile.webp",
        alt: "The Insurance Hub home page on a phone",
        width: 390,
        height: 844,
      },
    ],
    visual: "website",
  },
  {
    slug: "navsure",
    name: "NavSure",
    category: "AI/ML for satellite navigation",
    status: "prototype",
    year: todo("Year"),
    summary:
      "Machine learning to predict GNSS satellite clock and ephemeris errors, with a focus on India’s NavIC system.",
    problem:
      "Navigation satellites broadcast where they are and what time it is, but both drift: onboard clocks wander and the predicted orbit (ephemeris) slowly diverges from reality. Those small errors become metres of positioning error on the ground. NavSure explores whether machine learning can predict them ahead of time, with NavIC, India’s regional navigation system, as the focus.",
    contribution: todo("Your role: data preparation, modelling, the dashboard, evaluation?"),
    stack: todo("Languages, libraries and data sources you actually used"),
    highlights: todo("What is built: the model approach, confidence scores, the dashboard"),
    planned: [],
    team: todo("Solo or team project? Team name and size"),
    links: {
      repo: todo("Repository URL"),
    },
    visual: "gnss",
  },
  {
    slug: "dravai",
    name: "dravAI",
    category: "AI for pharmacy workflows",
    status: "concept",
    year: todo("Year"),
    summary:
      "A pharmaceutical AI concept for prescription and medication-related workflows.",
    problem:
      "Prescriptions and medication schedules pass through several hands, from doctor to pharmacist to patient, and every hand-off is a chance for confusion. dravAI is a concept for using AI to support those prescription and medication workflows.",
    contribution: todo("What you designed or built for dravAI"),
    stack: todo("Technologies, if any part has been prototyped"),
    highlights: todo("What exists today: research, designs, a prototype?"),
    planned: [],
    team: todo("Solo or team project?"),
    links: {
      repo: todo("Repository URL, if public"),
    },
    visual: "prescription",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

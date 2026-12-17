import type { ExperienceEntry } from "./types";

/**
 * Leadership, competition and life outside the code, from the résumé.
 * Dates are only shown where the résumé gives one. `detail` sticks to
 * what the résumé states; add your own words about each one if you like.
 */
export const experience: ExperienceEntry[] = [
  {
    title: "Marketing Co-Head",
    organisation: "GDG On Campus",
    kind: "leadership",
    detail:
      "Co-leading marketing for the campus chapter of Google Developer Groups.",
  },
  {
    period: "2026",
    title: "HackSpectra 2026",
    organisation: "National-level hackathon",
    kind: "hackathon",
    result: "9th place",
  },
  {
    title: "Miss Fresher",
    organisation: "MGM’s College of Engineering",
    kind: "recognition",
  },
  {
    title: "Kathak, dual degree",
    organisation:
      "Akhil Bharatiya Gandharva Mahavidyalaya Mandal, Mumbai, and Bharat Gayan Samaj, Pune",
    kind: "arts",
    detail:
      "Classical dance, certified by both institutions.",
  },
];

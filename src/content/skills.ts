import type { SkillGroup } from "./types";

/**
 * Technical focus, from the résumé and verified project work.
 * Each skill has one honest line. `project` links it to a case study
 * only where the repository confirms it.
 */
export const skills: SkillGroup[] = [
  {
    title: "Programming",
    note: "Languages I write and think in.",
    items: [
      { name: "Python", note: "My main language for data work and machine learning." },
      { name: "Java", note: "Where I practise object-oriented design." },
      { name: "C", note: "Where I learned how memory and pointers really work." },
      {
        name: "JavaScript",
        note: "Powers the React front end of The Insurance Hub.",
        project: "the-insurance-hub",
      },
      { name: "Object-oriented programming", note: "Classes, inheritance and clean interfaces, mostly in Java." },
    ],
  },
  {
    title: "Web development",
    note: "Turning work into something people can open.",
    items: [
      {
        name: "HTML and CSS",
        note: "Semantic structure and styling, including Tailwind CSS on The Insurance Hub.",
        project: "the-insurance-hub",
      },
      {
        name: "Responsive design",
        note: "Most of the fixes on The Insurance Hub were for phones and tablets.",
        project: "the-insurance-hub",
      },
    ],
  },
  {
    title: "Data and AI/ML",
    note: "Where I spend most of my learning time.",
    items: [
      { name: "Data analysis", note: "Asking a dataset questions and checking the answers." },
      { name: "Data cleaning", note: "The unglamorous step that decides whether a model can work at all." },
      { name: "Data visualisation", note: "Charts that make a pattern obvious to someone else." },
      { name: "Machine learning", note: "My minor, and the direction of projects like NavSure.", project: "navsure" },
    ],
  },
  {
    title: "Tools and practice",
    note: "How work gets versioned, debugged and shipped.",
    items: [
      {
        name: "Git and GitHub",
        note: "Every change to The Insurance Hub went through Git: 64 commits from first build to launch.",
        project: "the-insurance-hub",
      },
      { name: "VS Code", note: "My everyday editor." },
      { name: "MySQL Workbench", note: "For designing and querying relational databases." },
      { name: "MS Excel", note: "Quick analysis and tidy tables." },
      { name: "Debugging", note: "Reproduce, isolate, fix, then check nothing else broke." },
      { name: "SDLC", note: "Planning, building, testing and shipping in deliberate stages." },
      { name: "Windows and Linux", note: "Comfortable working in both." },
    ],
  },
];

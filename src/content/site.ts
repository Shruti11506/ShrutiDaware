import type { SiteConfig } from "./types";
import { todo } from "@/lib/todo";

/**
 * Personal details and site-wide copy.
 * Edit this file to update your name, links and introduction everywhere.
 */
export const site: SiteConfig = {
  name: "Shruti Daware",
  fullName: "Shruti Amit Daware",
  shortName: "SD",
  role: "Aspiring AI/ML Engineer",
  availability: "Open to internships",
  education: "B.Tech, Computer Science Engineering, minor in AI/ML. Entering third year.",

  // Replace with your real domain after deploying (used for metadata and the sitemap).
  url: "https://example.com",

  headline: "Curious mind. Intelligent systems. Real-world impact.",
  intro:
    "I’m a Computer Science Engineering student with a minor in AI/ML, heading into my third year. I learn by building: machine learning ideas, data work in Python, and websites that real people use.",

  // Put your PDF at public/resume.pdf and change this to "/resume.pdf".
  resumeUrl: todo("Résumé PDF in /public, then set resumeUrl to \"/resume.pdf\""),

  socials: {
    github: "https://github.com/Shruti11506",
    linkedin: "https://www.linkedin.com/in/shruti-daware-009b53362/",
    // Only add an address you are happy to publish.
    email: "shrutidaware06@gmail.com",
  },

  // Draft copy: rewrite the About text in your own voice.
  about: {
    lead: "I like the moment an idea stops being a diagram and starts working for someone.",
    paragraphs: [
      "Right now I’m building my foundations in AI/ML, software engineering and data-driven applications. Coursework gives me the theory; projects are where I find out what I actually understand.",
      "The Insurance Hub showed me what shipping involves: a real business, real visitors, and many small fixes after the first version went live. I want to bring that practicality to machine learning, where a model only matters if people can use what it produces.",
      "Outside engineering, I hold a dual degree in Kathak classical dance. Rhythm, repetition and precision turn out to matter in code too.",
    ],
    currently: [],
  },

  contact: {
    heading: "Let’s build something useful.",
    body: "I’m looking for internships and collaborations in AI/ML and software development. The quickest way to reach me is a message on LinkedIn.",
  },

  showPlaceholders: false,
};

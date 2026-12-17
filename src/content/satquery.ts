/**
 * SatQuery AI: the featured project.
 *
 * Every claim here was checked against the team repository
 * (github.com/Shruti11506/Chitravits_Satquery_Prototype: README.md and
 * PROJECT_STATUS.md, October 2026) and the live prototype. The repository
 * states plainly that the AI/model layer is not running yet, so stages are
 * labelled "built", "scaffolded" or "planned" accordingly.
 */

import type { ProjectImage } from "./types";

export type StageStatus = "built" | "scaffolded" | "planned";

/** Real screenshots of the live prototype (captured from the deployed app). */
const screenshot: ProjectImage | undefined = undefined;
const mobileScreenshot: ProjectImage | undefined = undefined;

export const satquery = {
  slug: "satquery-ai",
  name: "SatQuery AI",
  liveUrl: "https://chitravits-satquery-prototype.vercel.app/",
  repoUrl: "https://github.com/Shruti11506/Chitravits_Satquery_Prototype",
  context: "Smart India Hackathon 2026, problem statement 26167 (ISRO). Team Chitravits.",
  screenshot: screenshot as ProjectImage | undefined,
  mobileScreenshot: mobileScreenshot as ProjectImage | undefined,

  headline: "Teaching machines to understand our changing planet.",
  pitch:
    "An agentic AI prototype that lets people ask questions about satellite imagery in plain language, and checks the imagery can actually answer them before any analysis runs.",

  /** Stage B: the problem. */
  problem: {
    title: "Satellite imagery is rich, and hard to question.",
    body: "Optical, multispectral and radar sensors each see the Earth differently, at resolutions from under a metre to tens of metres. Getting an answer out of them usually means knowing about bands, polarisations, coordinate systems, image registration and which model suits which task. Most tools only do one job.",
    modalities: [
      { name: "Optical", note: "What the eye would see" },
      { name: "Multispectral", note: "Bands beyond visible light" },
      { name: "SAR radar", note: "Sees through cloud, day or night" },
      { name: "Image pairs", note: "The same place at two times" },
    ],
    idea: "SatQuery puts one conversational interface in front of all of it, and lets the system work out which analysis a question needs.",
  },

  /** Stage C: the pipeline, with honest status per stage. */
  pipeline: [
    {
      title: "Imagery + a question",
      detail: "Upload a GeoTIFF, TIFF, PNG or JPEG scene (or a before/after pair) and ask in plain English.",
      status: "built" as StageStatus,
    },
    {
      title: "Check the input",
      detail: "Sensor-aware validation for Sentinel-1, Sentinel-2, Cartosat and RISAT. Image pairs must pass a compatibility gate before change detection.",
      status: "built" as StageStatus,
    },
    {
      title: "Interpret and route",
      detail: "A LangGraph orchestrator (validate, route, execute, compose) and a model registry decide which tool or model a question needs.",
      status: "scaffolded" as StageStatus,
    },
    {
      title: "Analyse",
      detail: "Specialist models (EarthMind-4B as the vision-language analyst, MCD-Mamba for change detection) and deterministic tools such as spectral indices.",
      status: "planned" as StageStatus,
    },
    {
      title: "Evidence-backed answer",
      detail: "An Evidence Engine that ties every number and location back to its source. Reports already print only stored data.",
      status: "planned" as StageStatus,
    },
  ],

  /** Stage D: verified architecture. */
  architecture: [
    { layer: "Interface", items: ["React 19", "Vite", "Tailwind CSS 4", "Radix UI", "Framer Motion"] },
    { layer: "API", items: ["Python", "FastAPI", "Pydantic"] },
    { layer: "Geospatial", items: ["Rasterio", "GDAL/PROJ", "WGS84 reprojection"] },
    { layer: "Orchestration", items: ["LangGraph", "Model-service contract"] },
    { layer: "Data", items: ["Supabase PostgreSQL", "Supabase Storage"] },
  ],

  decisions: [
    "Refuse rather than guess. If the imagery can’t support a question, the system says so instead of producing an answer.",
    "Measure before interpreting. Numbers should come from deterministic tools; the language model explains them rather than inventing them.",
    "Honest states only. The interface shows real data, an empty state or a real error, never fabricated analysis.",
  ],

  /** Verified from commit history. */
  myPart: [
    "Built the first version of the React front end: landing screen, analysis workspace and the conversation history sidebar.",
    "Designed and iterated the interface: the model library, sidebar behaviour, layout and light/dark theme transitions.",
    "Worked on the Vercel deployment (single-page routing and production API configuration) and added a demo-preview fallback for when the backend is offline.",
  ],
  teamNote:
    "SatQuery is a team project by Chitravits. The backend, validation engine, orchestration scaffold and reports were built by teammates.",

  liveNote:
    "The live prototype shows the interface, upload and validation flow. The AI analysis layer is still being integrated, so submitted questions are queued rather than answered, and the app falls back to a demo preview when its backend is offline.",
};

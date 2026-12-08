// import TaskManagerImg from "../../assets/screenshots/TaskManagerThumbnail.png"
import IngenioCareThumbnail from "../../assets/screenshots/IngenioCareThumbnail.png"
import TopGrepThumbnail from "../../assets/screenshots/TopGrepThumbnail.png"
import PillAngelThumbnail from "../../assets/screenshots/PillAngelThumbnail.png"

export const projects = [
  {
    id: "proj_1",
    thumbnail: IngenioCareThumbnail,
    type: "Healthcare workflow · Ingenio Care",
    metric: {
      value: "20 → 11 min",
      what: "documentation time per patient",
    },
    title: "AI-Assisted Clinical Documentation",
    desc: "A workflow that converts consultation transcripts into structured clinical notes while keeping physicians in control of review and approval.",
    caseStudy: {
      problem:
        "Physicians spent roughly twenty minutes per patient converting consultation details into structured documentation.",
      myContribution:
        "I worked across the React and TypeScript interface and the AI-assisted workflow that transformed transcripts into structured intake information and appointment summaries.",
      decision:
        "The AI output remained an editable draft. Clear states showed what was generated and what still required physician review.",
      check:
        "We timed the workflow before and after the feature. Documentation preparation fell to roughly eleven minutes per patient while preserving physician approval.",
    },
  },
  {
    id: "proj_2",
    thumbnail: TopGrepThumbnail,
    type: "Internal platform · TopGrep",
    metric: {
      value: "3+ hr → <90 min",
      what: "UI implementation time",
    },
    title: "Reusable Design System",
    desc: "Developed a unified React component library and reusable lab interfaces for an interactive technical learning platform.",
    caseStudy: {
      problem:
        "Developers repeatedly rebuilt common UI elements and lab interfaces, increasing development time and creating inconsistencies across the learning platform.",
      myContribution:
        "Developed a reusable React component library, standardized color palettes and UI controls, and built configurable lab interfaces for command-line, coding and API-based exercises.",
      decision:
        "Separated foundational UI components from specialized lab interfaces, allowing developers to assemble new learning experiences without rebuilding their underlying interfaces.",
      check:
        "An internal comparison showed that UI work previously requiring over three hours could be completed in under ninety minutes using the shared components.",
    },
  },
  {
    id: "proj_3",
    thumbnail: PillAngelThumbnail,
    type: "Personal project · Healthcare",
    metric: {
      value: "92%",
      what: "complete-field accuracy",
    },
    title: "Pill Angel — Smart Medication Companion",
    desc: "A medication-management application that extracts prescription details, pre-fills a reviewable form, and helps users create recurring medication schedules.",
    caseStudy: {
      problem:
        "Manually entering prescription information is slow and error-prone, especially when the same information must then be converted into a medication schedule.",
      myContribution:
        "I built the responsive upload and review experience, integrated Azure Document Intelligence, and connected extracted information to medication and reminder workflows.",
      decision:
        "Extracted information pre-fills an editable form instead of being saved automatically, allowing users to review and correct every field.",
      check:
        "I evaluated more than fifty prescription scans and measured required-field completion, achieving 92% complete-field accuracy across the test set.",
    },
  },
];
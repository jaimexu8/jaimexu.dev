import shibaTypeImage from "../assets/Shiba Type.png";
import homemadeHelperImage from "../assets/Homemade Helper.png";
import type { ExperienceItem, Project } from "../types";

export const MAX_MENU_WIDTH = 768;

export const RESUME_PATH = "/Jaime_Xu_Resume.pdf";

export const NAVIGATION_LINKS = [
  { label: "Home", href: "#section1" },
  { label: "Experience", href: "#section2" },
  { label: "Projects", href: "#section3" },
  { label: "Contact", href: "#section4" },
] as const;

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    title: "Bachelor of Science in Computer Science",
    company: "Purdue University",
    date: "Expected December 2026",
    location: "West Lafayette, IN",
  },
  {
    title: "Software Engineer Intern",
    company: "Tenon",
    date: "May 2025 – August 2025",
    location: "Indianapolis, IN",
    description: [
      "Architected a customizable form SDK integration in JavaScript, implementing role-based access control.",
      "Enhanced global accessibility across 90+ custom ServiceNow components by integrating multilingual support.",
      "Collaborated within an Agile/Scrum development environment, participating in daily stand-ups and code reviews.",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "Fundwurx",
    date: "February 2024 – August 2024",
    location: "Philadelphia, PA",
    description: [
      "Deployed 12 client-facing REST APIs using TypeScript and PostgreSQL for event management software.",
      "Facilitated management of 40+ events and 700+ service hours by optimizing backend data aggregation.",
      "Increased event signup rates by 25% by implementing a user interest tracking feature with React and Redux.",
    ],
  },
  {
    title: "Software Developer",
    company: "Hack the Future",
    date: "September 2023 – May 2024",
    location: "Philadelphia, PA",
    description: [
      "Developed an administrative dashboard to automate data aggregation, eliminating 30+ hours of monthly work.",
      "Engineered a signup form using React, Tailwind CSS, and MUI, processing 2,100+ user registrations.",
      "Implemented session-based user authentication and authorization to control access to administrative functionalities.",
    ],
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    title: "Shiba Type",
    description:
      "Customizable typing test with a competitive leaderboard, a shop and selectable themes.",
    image: shibaTypeImage,
    imageAlt: "Shiba Type typing test screen",
    githubUrl: "https://github.com/jaimexu8/shibatype",
    demoUrl: "https://shibatype.vercel.app/",
  },
  {
    title: "Homemade Helper",
    description:
      "Web app for finding recipes and chatting with an AI cooking assistant.",
    image: homemadeHelperImage,
    imageAlt: "Homemade Helper recipe recommendations screen",
    githubUrl: "https://github.com/jaimexu8/homemade-helper",
  },
];

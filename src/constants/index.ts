import shibaTypeImage from "../assets/Shiba Type.png";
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
    date: "December 2026",
    location: "West Lafayette, IN",
  },
  {
    title: "Software Engineer Intern",
    company: "Tenon",
    date: "May 2025 – August 2025",
    location: "Indianapolis, IN",
    description: [
      "Architected a Joyfill form SDK integration in ServiceNow, syncing field edits to tables via debounced saves.",
      "Designed a structured JSON field-record model replacing PDFs for segmentation, approvals, and audits.",
      "Implemented multilingual support (i18n) across 90+ custom ServiceNow components with ServiceNow's translate API, unblocking enterprise sales negotiations in non-English markets.",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "Fundwurx",
    date: "February 2024 – December 2024",
    location: "Philadelphia, PA",
    description: [
      "Deployed 12 client-facing REST APIs in TypeScript, Express, and PostgreSQL, including volunteer event CRUD, timezone scheduling, and LaunchDarkly feature flags, backed by Jest/Supertest integration tests.",
      "Increased event signup rates by 25% by shipping end-to-end user interest tracking: a Knex migration, Objection.js model, validated REST API, and a React/Redux onboarding UI with RxJS epics.",
      "Overhauled the volunteer portal with live attendee rosters and spot counters across 40+ events and 700+ hours.",
    ],
  },
  {
    title: "Technical Lead & Full-Stack Developer",
    company: "Hack the Future",
    date: "September 2023 – May 2024",
    location: "West Lafayette, IN",
    description: [
      "Led 10 developers building a full-stack platform for a non-profit client, eliminating 30+ monthly manual hours.",
      "Engineered a 7-stage registration wizard with lifted state and validation guards, processing 2,100+ registrations.",
      "Built an admin data portal with custom pagination and sub-millisecond client-side Fuse.js fuzzy search.",
    ],
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    title: "Bird AI",
    stack: ["Python", "Django", "Flask", "Docker", "Kubernetes", "Terraform", "Ansible", "AWS", "PostgreSQL"],
    summary:
      "A Django app that finds birds and squirrels in uploaded photos with a YOLOE segmentation model. I took it through four deployments, from a single EC2 instance to a shared Amazon EKS cluster.",
    highlights: [
      "Ran the first version as a Docker container under systemd on EC2, with a 2 GB swap file so loading PyTorch on a small instance didn't trigger the out-of-memory killer.",
      "Rebuilt the infrastructure as an N-tier AWS stack in Terraform and Ansible: nginx in a public subnet, Django and RDS PostgreSQL in private ones, photos in a private S3 bucket behind CloudFront, and an IAM instance profile instead of static keys.",
      "Hashed each upload with SHA-256 so a repeated photo returns stored results in under 5 ms instead of 1.5 to 2.5 s of CPU inference, and read EXIF GPS tags to pin sightings on a Leaflet map.",
      "Migrated to EKS one component at a time: the database first, by streaming a pg_dump into an in-cluster Postgres, then object storage on MinIO, the app, Ingress traffic, and finally terraform destroy on the old stack.",
      "Split YOLO inference into its own Flask service so the lightweight web tier and the memory-heavy model can scale separately.",
    ],
  },
  {
    title: "Shiba Type",
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Firebase", "Docker"],
    summary:
      "A typing test with live WPM and accuracy, Firebase sign-in, a global leaderboard, and a store where coins earned from tests unlock color themes.",
    highlights: [
      "Keystrokes run through a three-state machine (idle, running, complete), and WPM and accuracy are pure functions kept outside the component.",
      "Themes are CSS variables swapped from a React context, so Tailwind and MUI components recolor without remounting.",
      "The Express API runs on Vercel serverless functions and caches its MongoDB connection across warm starts, so each invocation doesn't open a new pool.",
      "GitHub Actions lints the client and runs Jest and Supertest against a MongoDB 7 service container on every push.",
    ],
    image: { src: shibaTypeImage, alt: "Shiba Type typing test screen" },
    githubUrl: "https://github.com/jaimexu8/shibatype",
    demoUrl: "https://shibatype.vercel.app/",
  },
  {
    title: "Boiler Dining",
    stack: ["React Native", "Expo", "TypeScript", "Node.js", "Express", "MongoDB", "Mapbox"],
    summary:
      "A mobile and web app that shows Purdue students the wait time, crowd level and menu at each dining court. Purdue has no public API for live lines, so the data comes from student reports validated on the server.",
    highlights: [
      "Bootstrapped the React Native client in Expo, with the login session restored from device storage on launch.",
      "Built the campus map with react-native-maps and expo-location: a pin per dining court with its wait and crowd level, and walking, cycling or driving times from the Mapbox Directions API, called from the server so the key stays off devices.",
      "Unblocked the team's web builds, which crashed because react-native-maps depends on native code, with a post-install script that stubs the module on web only.",
      "Set up the backend tests: Jest against an in-memory MongoDB, reset between tests across 11 modules, running in GitHub Actions on every push and pull request.",
    ],
  },
  {
    title: "Unix shell",
    stack: ["C", "C++", "Flex", "Bison", "POSIX"],
    summary:
      "A Unix shell with a Flex lexer and a Bison grammar, running commands through fork and execvp.",
    highlights: [
      "Pipelines of any length with input, output and error redirection, wired up with pipe and dup2.",
      "Background jobs, with finished children reaped by a SIGCHLD handler so they never linger as zombies, and Ctrl-C that stops the running command without killing the shell.",
      "Command substitution with $(...), which runs a child copy of the shell and feeds its output back into the lexer.",
      "Variable and tilde expansion, wildcard matching across directories, built-ins like cd and setenv, and a raw-mode line editor with history.",
    ],
  },
  {
    title: "HTTP server",
    stack: ["C", "C++", "TCP sockets", "pthreads"],
    summary:
      "An HTTP/1.1 server over TCP sockets that serves files and directory listings and runs CGI programs.",
    highlights: [
      "Four concurrency modes chosen by flag: one request at a time, a process per request, a thread per request, and a pool of worker threads sharing a mutex-guarded accept loop.",
      "HTTP Basic Auth, answering unauthenticated requests with a 401 and a WWW-Authenticate challenge.",
      "Static files served with the right content type, and generated HTML listings for directories.",
      "CGI programs run in a child process with REQUEST_METHOD and QUERY_STRING set and their output connected to the client socket.",
    ],
  },
  {
    title: "SimpleC compiler",
    stack: ["C", "Flex", "Bison", "x86-64 assembly"],
    summary:
      "A single-pass compiler that turns SimpleC, a subset of C, into x86-64 assembly that GCC links into native Linux executables.",
    highlights: [
      "Emits assembly straight from the Bison grammar actions, with no syntax tree in between.",
      "Evaluates expressions on a stack of five registers instead of pushing every intermediate value to memory.",
      "Follows the System V AMD64 calling convention: arguments in registers, a 16-byte aligned stack before every call, and %eax cleared before variadic calls like printf.",
      "Handles long and char pointers with scaled array indexing, recursion, and if, while, do-while and for with break and continue, enough to compile programs like quicksort.",
      "Traced a crash on programs with global arrays to a symbol table entry that was never set, which a string comparison then dereferenced.",
    ],
  },
  {
    title: "Memory allocator",
    stack: ["C"],
    summary:
      "A replacement for malloc, free, calloc and realloc that requests memory from the OS with sbrk and manages the heap itself.",
    highlights: [
      "Keeps free blocks in 59 size-segregated lists, circular and doubly linked with sentinel nodes, so most requests find a block without scanning the heap.",
      "Splits large blocks on allocation and merges freed neighbors immediately, using boundary tags so either neighbor is found in constant time.",
      "Packs each block's state into the low bits of its size field, and places fenceposts at the edges of every OS chunk so merging never runs past it.",
    ],
  },
];

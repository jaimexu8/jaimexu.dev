export interface ExperienceItem {
  title: string;
  company: string;
  date: string;
  location?: string;
  description?: string[];
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  title: string;
  stack: string[];
  team?: string;
  summary: string;
  highlights: string[];
  image?: ProjectImage;
  githubUrl?: string;
  demoUrl?: string;
}

export interface NavigationLink {
  label: string;
  href: string;
  sectionRef: React.RefObject<HTMLElement>;
}

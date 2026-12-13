import { MutableRefObject } from "react";
import { PROJECTS_DATA } from "../constants";
import { ProjectCard } from "./ProjectCard";

interface ProjectsProps {
  sectionRef: MutableRefObject<HTMLElement | null>;
}

export const Projects = ({ sectionRef }: ProjectsProps) => {
  return (
    <section ref={sectionRef} className="section">
      <h2>Projects</h2>
      <p className="section-lede">Full-stack apps, with source on GitHub</p>

      <div className="projects-grid">
        {PROJECTS_DATA.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </section>
  );
};

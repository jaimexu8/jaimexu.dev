import { MutableRefObject } from "react";
import { PROJECTS_DATA } from "../constants";
import { ProjectEntry } from "./ProjectEntry";

interface ProjectsProps {
  sectionRef: MutableRefObject<HTMLElement | null>;
}

export const Projects = ({ sectionRef }: ProjectsProps) => {
  return (
    <section ref={sectionRef} className="section">
      <h2>Projects</h2>
      <p className="section-lede">
        Web apps, cloud infrastructure and systems programming
      </p>

      <div className="projects">
        {PROJECTS_DATA.map((project) => (
          <ProjectEntry key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
};

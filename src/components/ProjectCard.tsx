import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import type { Project } from "../types";

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <article className="project-card">
      <div className="project-image">
        <img src={project.image} alt={project.imageAlt} loading="lazy" />
      </div>
      <div className="project-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-links">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-small"
            aria-label={`${project.title} source code on GitHub`}
          >
            <FontAwesomeIcon icon={faGithub} />
            Code
          </a>
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-small"
              aria-label={`${project.title} live site`}
            >
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
              Live site
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

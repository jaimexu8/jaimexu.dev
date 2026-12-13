import { MutableRefObject } from "react";
import { RESUME_PATH } from "../constants";
import meImage from "../assets/me.jpeg";

interface HeroProps {
  sectionRef: MutableRefObject<HTMLElement | null>;
  onContactClick: () => void;
}

const SKILLS = [
  {
    label: "Languages",
    value: "JavaScript, TypeScript, Python, Java, C/C++, SQL, Bash, x86‑64 assembly",
  },
  {
    label: "Frameworks",
    value: "React, React Native, Next.js, Node.js, Express, Redux, Django, Flask",
  },
  {
    label: "Cloud & DevOps",
    value: "AWS, Docker, Kubernetes, Terraform, Ansible, GitHub Actions",
  },
  { label: "Databases", value: "PostgreSQL, MongoDB, SQLite, Firebase" },
];

export const Hero = ({ sectionRef, onContactClick }: HeroProps) => {
  return (
    <section ref={sectionRef} className="hero">
      <div>
        <h1>Jaime Xu</h1>
        <p className="hero-lede">
          Computer Science graduate from Purdue University. I've interned as a
          software engineer at Tenon and Fundwurx and led a team of 10
          developers at Hack the Future. I do my best work owning a feature end
          to end, from the database and API contract up to the UI.
        </p>
        <dl className="skills">
          {SKILLS.map((skill) => (
            <div key={skill.label}>
              <dt>{skill.label}</dt>
              <dd>{skill.value}</dd>
            </div>
          ))}
        </dl>
        <div className="hero-actions">
          <a
            href={RESUME_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            View resume
          </a>
          <button
            type="button"
            onClick={onContactClick}
            className="btn btn-secondary"
          >
            Contact
          </button>
        </div>
      </div>
      <div className="hero-image">
        <img src={meImage} alt="Jaime Xu" loading="eager" />
      </div>
    </section>
  );
};

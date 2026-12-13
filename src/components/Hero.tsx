import { MutableRefObject } from "react";
import { RESUME_PATH } from "../constants";
import meImage from "../assets/me.jpeg";

interface HeroProps {
  sectionRef: MutableRefObject<HTMLElement | null>;
  onContactClick: () => void;
}

const SKILLS = [
  {
    label: "Full stack",
    value: "React.js, React Native, Next.js, Node.js, Express, PostgreSQL, MongoDB",
  },
  { label: "Languages", value: "TypeScript, Java, Python, SQL, C/C++" },
  { label: "Cloud & infra", value: "AWS, Docker, CI/CD workflows" },
];

export const Hero = ({ sectionRef, onContactClick }: HeroProps) => {
  return (
    <section ref={sectionRef} className="hero">
      <div>
        <h1>Jaime Xu</h1>
        <p className="hero-lede">
          Computer Science undergrad at Purdue University on the Software
          Engineering track, building full-stack web apps.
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

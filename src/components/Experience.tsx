import { MutableRefObject } from "react";
import { EXPERIENCE_DATA } from "../constants";

interface ExperienceProps {
  sectionRef: MutableRefObject<HTMLElement | null>;
}

export const Experience = ({ sectionRef }: ExperienceProps) => {
  return (
    <section ref={sectionRef} className="section">
      <h2>Experience & education</h2>

      <ol className="timeline">
        {EXPERIENCE_DATA.map((item, index) => (
          <li
            key={index}
            className={index === 0 ? "timeline-item is-featured" : "timeline-item"}
          >
            <div className="timeline-meta">
              <span className="timeline-date">{item.date}</span>
              {item.location && <span>{item.location}</span>}
            </div>
            <div className="timeline-body">
              <h3>{item.title}</h3>
              <p className="timeline-company">{item.company}</p>
              {item.description && (
                <ul>
                  {item.description.map((desc, descIndex) => (
                    <li key={descIndex}>{desc}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

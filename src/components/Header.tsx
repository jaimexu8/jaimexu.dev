import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { MutableRefObject } from "react";
import { NAVIGATION_LINKS } from "../constants";

interface HeaderProps {
  isMobile: boolean;
  dropdownOpen: boolean;
  toggleDropdown: () => void;
  scrollToSection: (sectionRef: MutableRefObject<HTMLElement | null>) => void;
  sectionRefs: {
    section1Ref: MutableRefObject<HTMLElement | null>;
    section2Ref: MutableRefObject<HTMLElement | null>;
    section3Ref: MutableRefObject<HTMLElement | null>;
    section4Ref: MutableRefObject<HTMLElement | null>;
  };
}

export const Header = ({
  isMobile,
  dropdownOpen,
  toggleDropdown,
  scrollToSection,
  sectionRefs,
}: HeaderProps) => {
  const getSectionRef = (href: string) => {
    switch (href) {
      case "#section1":
        return sectionRefs.section1Ref;
      case "#section2":
        return sectionRefs.section2Ref;
      case "#section3":
        return sectionRefs.section3Ref;
      case "#section4":
        return sectionRefs.section4Ref;
      default:
        return sectionRefs.section1Ref;
    }
  };

  return (
    <header className="header">
      <div className="nav-container">
        <a
          href="#section1"
          className="wordmark"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection(sectionRefs.section1Ref);
          }}
        >
          Jaime Xu
        </a>
        {isMobile ? (
          <button
            type="button"
            onClick={toggleDropdown}
            className="menu-button"
            aria-label={dropdownOpen ? "Close menu" : "Open menu"}
            aria-expanded={dropdownOpen}
            aria-controls="mobile-navigation"
          >
            <FontAwesomeIcon icon={dropdownOpen ? faXmark : faBars} />
          </button>
        ) : (
          <nav className="navbar" aria-label="Main navigation">
            {NAVIGATION_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(getSectionRef(link.href));
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>
      {isMobile && dropdownOpen && (
        <nav
          id="mobile-navigation"
          className="nav-dropdown"
          aria-label="Mobile navigation"
        >
          {NAVIGATION_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(getSectionRef(link.href));
                toggleDropdown();
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

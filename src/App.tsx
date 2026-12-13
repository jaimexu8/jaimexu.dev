import { ContactForm } from "./components/contact-form";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Footer } from "./components/Footer";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { MutableRefObject, useEffect, useRef, useState } from "react";
import { MAX_MENU_WIDTH } from "./constants";
import { Toaster } from "react-hot-toast";

export default function App() {
  const section1Ref = useRef<HTMLElement>(null);
  const section2Ref = useRef<HTMLElement>(null);
  const section3Ref = useRef<HTMLElement>(null);
  const section4Ref = useRef<HTMLElement>(null);

  const scrollToSection = (
    sectionRef: MutableRefObject<HTMLElement | null>
  ) => {
    if (sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const [isMobile, setIsMobile] = useState(window.innerWidth < MAX_MENU_WIDTH);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  useEffect(() => {
    const checkSize = () => {
      setIsMobile(window.innerWidth < MAX_MENU_WIDTH);
    };

    window.addEventListener("resize", checkSize);

    return () => window.removeEventListener("resize", checkSize);
  }, []);

  return (
    <ErrorBoundary>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#232325",
            color: "#ededed",
            border: "1px solid rgba(237, 237, 237, 0.14)",
            borderRadius: "10px",
            padding: "12px 16px",
            fontSize: "14px",
            fontFamily:
              '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          },
          success: { icon: null },
          error: {
            icon: null,
            style: {
              border: "1px solid rgba(229, 72, 77, 0.32)",
              color: "#f2a7a9",
            },
          },
        }}
      />

      <Header
        isMobile={isMobile}
        dropdownOpen={dropdownOpen}
        toggleDropdown={toggleDropdown}
        scrollToSection={scrollToSection}
        sectionRefs={{
          section1Ref,
          section2Ref,
          section3Ref,
          section4Ref,
        }}
      />

      <main className="content">
        <Hero
          sectionRef={section1Ref}
          onContactClick={() => scrollToSection(section4Ref)}
        />
        <Experience sectionRef={section2Ref} />
        <Projects sectionRef={section3Ref} />

        <section ref={section4Ref} className="section contact">
          <div className="contact-text">
            <h2>Contact</h2>
            <p>
              I'm open to new opportunities. Send a message here, or email me
              at <a href="mailto:jaimexu8@gmail.com">jaimexu8@gmail.com</a>.
            </p>
          </div>
          <ContactForm />
        </section>
      </main>

      <Footer />
    </ErrorBoundary>
  );
}

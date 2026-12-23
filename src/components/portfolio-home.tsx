import React, { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ReactLenis } from "lenis/react";
import shivamPhoto from "@/assets/shivam-raut-photo.jpg";
import Component, { ProjectData } from "@/components/ui/stacking-card";
import { GlowCard } from "@/components/ui/glow-card";
import { CoverflowCarousel } from "@/components/ui/coverflow-carousel";
import { SKILLS_CAROUSEL_SLIDES } from "@/components/ui/demo";
import { submitContactForm } from "@/lib/contact-server-fn";

/* =========================================================================
   PROJECTS DATA (3 Projects)
   ========================================================================= */
export const projectsData: ProjectData[] = [
  {
    title: "Blinkit Sales Analysis",
    description: `An interactive Excel dashboard analyzing grocery sales across products and outlets.

Key features:
- Cleaned inconsistent labels in 8,523 records
- Built the dashboard with Power Query, PivotTables and slicers
- Found that Low Fat items drove 64% of sales and Tier 3 outlets led at $472.1K`,
    link: "/blinkit-sales.png",
    color: "#1e293b",
    tags: [
      "Excel",
      "Power Query",
      "PivotTables",
      "Data Analytics",
    ],
    githubUrl: "https://github.com/shivamraut747-ux/blinkit-sales-analysis-excel-dashboard",
  },
  {
    title: "Customer Shopping Behavior Analysis",
    description: `An analysis of what drives customer spending, using Python, MySQL and Power BI.

Key features:
- Cleaned 3,900 purchase records with Pandas
- Answered 15 business questions in MySQL using CTEs and window functions
- Built a Power BI dashboard and flagged 554 loyal customers rated below 3 as a retention risk`,
    link: "/customer-shopping.png",
    color: "#1e1b4b",
    tags: [
      "Python",
      "Pandas",
      "MySQL",
      "Power BI",
      "Data Analytics",
    ],
    githubUrl: "https://github.com/shivamraut747-ux/customer-shopping-behavior-analysis",
  },
  {
    title: "SuperStore Sales Forecast",
    description: `An end-to-end Power BI dashboard analyzing retail sales performance with a 15-day predictive forecast.

Key features:
- Interactive KPI dashboard tracking revenue, delivery time, and sales by region, category, and shipping mode
- 15-day sales forecast using Power BI's built-in forecasting engine
- Regional and state-level sales analysis with interactive map and slicers`,
    link: "/superstore-sales-forecast.png",
    color: "#0f2b48",
    tags: [
      "Power BI",
      "DAX",
      "SQL",
      "Power Query",
      "Data Analytics",
      "Forecasting",
    ],
    githubUrl: "https://github.com/shivamraut747-ux/superstore-sales-forecast",
  },
];

/* =========================================================================
   CONTACT ICONS
   ========================================================================= */
function ContactLinkedInLogo() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64c-.9 0-1.63.73-1.63 1.63 0 .9.73 1.63 1.63 1.63.9 0 1.63-.73 1.63-1.63 0-.9-.73-1.63-1.63-1.63z" />
    </svg>
  );
}

function ContactGitHubLogo() {
  return (
    <svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function ContactInstagramLogo() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function ContactXLogo() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M18.901 1.153h3.68L14.543 10.34 24 22.846h-7.406l-5.8-7.584-6.64 7.584H.472l8.598-9.83L0 1.154h7.594l5.243 6.932L18.9 1.153zm-1.29 19.52h2.039L6.486 3.21H4.298L17.61 20.673z" />
    </svg>
  );
}

/* =========================================================================
   MAIN CONTINUOUS PORTFOLIO COMPONENT
   ========================================================================= */
interface PortfolioHomeProps {
  targetSection?: string;
}

export function PortfolioHome({ targetSection }: PortfolioHomeProps) {
  useEffect(() => {
    const sectionToScroll = targetSection || (window.location.hash ? window.location.hash.replace("#", "") : null);
    if (sectionToScroll) {
      const timer = setTimeout(() => {
        const el = document.getElementById(sectionToScroll);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 120);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [targetSection]);

  // Contact Form State & Validation (Security Hardened)
  const [contactForm, setContactForm] = React.useState({
    name: "",
    email: "",
    message: "",
    website: "", // Honeypot trap
  });
  const [formErrors, setFormErrors] = React.useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [formTouched, setFormTouched] = React.useState<{
    name?: boolean;
    email?: boolean;
    message?: boolean;
  }>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [formStatus, setFormStatus] = React.useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

  const validateField = (field: "name" | "email" | "message", value: string) => {
    let error: string | undefined;
    const trimmed = value.trim();

    if (field === "name") {
      if (!trimmed) {
        error = "Name is required.";
      } else if (trimmed.length < 2) {
        error = "Name must be at least 2 characters.";
      } else if (trimmed.length > 100) {
        error = "Name cannot exceed 100 characters.";
      }
    } else if (field === "email") {
      if (!trimmed) {
        error = "Email address is required.";
      } else if (!emailRegex.test(trimmed)) {
        error = "Please enter a valid email address.";
      } else if (trimmed.length > 254) {
        error = "Email address is too long.";
      }
    } else if (field === "message") {
      if (!trimmed) {
        error = "Message is required.";
      } else if (trimmed.length < 10) {
        error = "Message must be at least 10 characters.";
      } else if (trimmed.length > 2000) {
        error = "Message cannot exceed 2000 characters.";
      }
    }

    setFormErrors((prev) => ({ ...prev, [field]: error }));
    return !error;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setContactForm((prev) => ({ ...prev, [name]: value }));
    if (formTouched[name as "name" | "email" | "message"]) {
      validateField(name as "name" | "email" | "message", value);
    }
  };

  const handleInputBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormTouched((prev) => ({ ...prev, [name]: true }));
    validateField(name as "name" | "email" | "message", value);
  };

  const IS_CONTACT_FORM_PAUSED = false;

  const handleContactSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus(null);

    if (IS_CONTACT_FORM_PAUSED) {
      setFormStatus({
        type: "error",
        message: "The contact form is temporarily paused. Please reach out via LinkedIn or other social media links below.",
      });
      return;
    }

    // Trigger validation across all fields
    const isNameValid = validateField("name", contactForm.name);
    const isEmailValid = validateField("email", contactForm.email);
    const isMessageValid = validateField("message", contactForm.message);
    setFormTouched({ name: true, email: true, message: true });

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      setFormStatus({
        type: "error",
        message: "Please correct the highlighted errors before submitting.",
      });
      return;
    }

    // SECURITY LAYER 4: Honeypot trap check
    if (contactForm.website.trim() !== "") {
      // Bot triggered honeypot; pretend to succeed so bots do not retry
      setFormStatus({
        type: "success",
        message: "Thank you! Your message has been sent successfully.",
      });
      setContactForm({ name: "", email: "", message: "", website: "" });
      setFormTouched({});
      return;
    }

    setIsSubmitting(true);

    try {
      // SECURITY LAYER 2: reCAPTCHA v3 token generation if configured
      let recaptchaToken = "";
      const siteKey = (import.meta as any).env?.VITE_RECAPTCHA_SITE_KEY;
      if (
        siteKey &&
        typeof (window as any).grecaptcha !== "undefined"
      ) {
        recaptchaToken = await (window as any).grecaptcha.execute(siteKey, {
          action: "contact_submit",
        });
      }

      const result = await submitContactForm({
        data: {
          name: contactForm.name.trim(),
          email: contactForm.email.trim(),
          message: contactForm.message.trim(),
          website: contactForm.website,
          recaptchaToken,
        },
      });

      if (result.success) {
        setFormStatus({
          type: "success",
          message: result.message || "Thank you! Your message has been sent successfully.",
        });
        setContactForm({ name: "", email: "", message: "", website: "" });
        setFormTouched({});
        setFormErrors({});
      } else {
        setFormStatus({
          type: "error",
          message: result.error || "Failed to send message. Please reach out via social media below.",
        });
      }
    } catch {
      setFormStatus({
        type: "error",
        message: "Failed to send message. Please reach out via LinkedIn or other social links below.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("about");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    window.history.pushState(null, "", "/#about");
  };

  const scrollToSectionFromFooter = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      window.history.pushState(null, "", `/#${id}`);
    }
  };

  return (
    <ReactLenis root>
      <div className="site-wrapper portfolio-single-page">
        {/* =================================================================
            1. ABOUT SECTION
            ================================================================= */}
        <section id="about" className="page-section about-section">
          <main className="content about">
            <div className="about-main">
              <div className="about-container">
                <div className="about-split-layout">
                  {/* Left Column: Title, Intro, and Story */}
                  <div className="about-left-col">
                    <h1 className="about-title">about.</h1>
                    <p className="about-intro">
                      I'm{" "}
                      <span
                        style={{
                          fontWeight: 700,
                          background: "linear-gradient(90deg, #FACC15, #F59E0B)",
                          WebkitBackgroundClip: "text",
                          backgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          color: "transparent",
                        }}
                      >
                        Shivam Raut
                      </span>
                      , an aspiring Data Analyst based in Maharashtra, India.
                    </p>

                    <div className="about-body">
                      <p>
                        Final-year Computer Engineering student who enjoys finding answers in data.
                        I work with SQL, Python, Power BI and Excel to clean data, build dashboards
                        and turn numbers into clear insights.
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Photo */}
                  <div className="about-right-col">
                    <div className="about-photo-card">
                      <img src={shivamPhoto} alt="Shivam Raut" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </section>

        {/* =================================================================
            2. PROJECTS SECTION
            ================================================================= */}
        <section id="projects" className="page-section projects-section">
          <main className="content projects">
            <div className="projects-main">
              <div className="projects-container">
                <div className="projects-header-block">
                  <h1 className="projects-title">projects.</h1>
                  <p className="projects-intro">
                    Data analytics projects I've built.
                  </p>
                </div>

                <Component projects={projectsData} />
              </div>
            </div>
          </main>
        </section>

        {/* =================================================================
            3. SKILLS SECTION
            ================================================================= */}
        <section id="skills" className="page-section skills-section">
          <main className="content skills">
            <div className="skills-main">
              <div className="skills-container">
                <div className="skills-header-block">
                  <h1 className="skills-title">skills.</h1>
                  <p className="skills-intro">
                    Tools and technologies I use to clean, analyze and visualize data.
                  </p>
                </div>

                <div className="carousel-container skills-showcase-card" aria-label="Skills coverflow carousel">
                  <CoverflowCarousel
                    slides={SKILLS_CAROUSEL_SLIDES}
                    autoPlay
                    autoPlaySpeed={0.4}
                    cardWidth="clamp(140px, 21.74vw, 420px)"
                    cardClassName="skills-carousel-card"
                  />
                </div>
              </div>
            </div>
          </main>
        </section>

        {/* =================================================================
            4. CONTACT SECTION
            ================================================================= */}
        <section id="contact" className="page-section contact-block">
          <main className="content contact">
            <div className="contact-main">
              <div className="contact-container">
                <div className="contact-split-layout">
                  {/* Left Column: Title, Intro, and Socials */}
                  <div className="contact-left-col">
                    <h1 className="contact-title">contact.</h1>
                    <p className="contact-intro">
                      Get in touch with me via social media.
                    </p>

                    <ul className="social-disc-grid" aria-label="Official social links">
                      <li>
                        <a
                          href="https://www.linkedin.com/in/shivam-raut-9a9986376/"
                          target="_blank"
                          rel="noreferrer"
                          className="social-disc-link linkedin"
                        >
                          <span className="disc-icon">
                            <ContactLinkedInLogo />
                          </span>
                          <span className="disc-label">LinkedIn</span>
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://github.com/shivamraut747-ux"
                          target="_blank"
                          rel="noreferrer"
                          className="social-disc-link github"
                        >
                          <span className="disc-icon">
                            <ContactGitHubLogo />
                          </span>
                          <span className="disc-label">GitHub</span>
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://www.instagram.com/ishivamr?stkn=aDBqZm84MGkxODl6"
                          target="_blank"
                          rel="noreferrer"
                          className="social-disc-link instagram"
                        >
                          <span className="disc-icon">
                            <ContactInstagramLogo />
                          </span>
                          <span className="disc-label">Instagram</span>
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://x.com/shivamraut92"
                          target="_blank"
                          rel="noreferrer"
                          className="social-disc-link x-brand"
                        >
                          <span className="disc-icon">
                            <ContactXLogo />
                          </span>
                          <span className="disc-label">X</span>
                        </a>
                      </li>
                    </ul>
                  </div>

                  {/* Right Column: Send Email Form */}
                  <div className="contact-right-col">
                    <div className="form-card">
                      <h2 className="form-section-title">Send me an email</h2>

                      {IS_CONTACT_FORM_PAUSED ? (
                        <div
                          className="contact-form-alert error"
                          role="alert"
                          aria-live="polite"
                        >
                          The contact form is temporarily paused. Please reach out via LinkedIn, GitHub, or X.
                        </div>
                      ) : (
                        formStatus && (
                          <div
                            className={`contact-form-alert ${formStatus.type}`}
                            role="alert"
                            aria-live="polite"
                          >
                            {formStatus.message}
                          </div>
                        )
                      )}

                      <form className="contact-form" onSubmit={handleContactSubmit} noValidate>
                        {/* SECURITY LAYER 4: Honeypot field (hidden from humans, traps bots) */}
                        <div className="honeypot-field" aria-hidden="true">
                          <label htmlFor="contact-website">Website</label>
                          <input
                            id="contact-website"
                            name="website"
                            type="text"
                            tabIndex={-1}
                            autoComplete="off"
                            disabled={IS_CONTACT_FORM_PAUSED || isSubmitting}
                            value={contactForm.website}
                            onChange={handleInputChange}
                          />
                        </div>

                        <div className="form-row-2col">
                          <div className={`form-field ${formErrors.name && formTouched.name ? "has-error" : ""}`}>
                            <label htmlFor="contact-name">Name</label>
                            <input
                              id="contact-name"
                              name="name"
                              type="text"
                              required
                              disabled={IS_CONTACT_FORM_PAUSED || isSubmitting}
                              minLength={2}
                              maxLength={100}
                              placeholder="Your name"
                              value={contactForm.name}
                              onChange={handleInputChange}
                              onBlur={handleInputBlur}
                            />
                            {formErrors.name && formTouched.name && (
                              <span className="field-error" role="alert">
                                {formErrors.name}
                              </span>
                            )}
                          </div>

                          <div className={`form-field ${formErrors.email && formTouched.email ? "has-error" : ""}`}>
                            <label htmlFor="contact-email">Email</label>
                            <input
                              id="contact-email"
                              name="email"
                              type="email"
                              required
                              disabled={IS_CONTACT_FORM_PAUSED || isSubmitting}
                              maxLength={254}
                              placeholder="Your email address"
                              value={contactForm.email}
                              onChange={handleInputChange}
                              onBlur={handleInputBlur}
                            />
                            {formErrors.email && formTouched.email && (
                              <span className="field-error" role="alert">
                                {formErrors.email}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className={`form-field ${formErrors.message && formTouched.message ? "has-error" : ""}`}>
                          <label htmlFor="contact-message">Message</label>
                          <textarea
                            id="contact-message"
                            name="message"
                            rows={5}
                            required
                            disabled={IS_CONTACT_FORM_PAUSED || isSubmitting}
                            minLength={10}
                            maxLength={2000}
                            placeholder="Your message..."
                            value={contactForm.message}
                            onChange={handleInputChange}
                            onBlur={handleInputBlur}
                          />
                          {formErrors.message && formTouched.message && (
                            <span className="field-error" role="alert">
                              {formErrors.message}
                            </span>
                          )}
                        </div>

                        <div className="form-submit-row">
                          <button
                            type="submit"
                            className="contact-submit-btn"
                            disabled={IS_CONTACT_FORM_PAUSED || isSubmitting}
                          >
                            {IS_CONTACT_FORM_PAUSED ? "Form paused" : isSubmitting ? "Sending..." : "Send email"}
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>

          {/* =================================================================
              5. UNIFIED FOOTER
              ================================================================= */}
          <footer className="dannaway-footer">
            <div className="footer-container">
              <div className="footer-left">
                <Link to="/">© {new Date().getFullYear()} Shivam Raut</Link>
              </div>
              <nav className="footer-nav" aria-label="Footer navigation">
                <ul>
                  <li>
                    <a href="#about" onClick={(e) => scrollToSectionFromFooter("about", e)}>
                      about
                    </a>
                  </li>
                  <li>
                    <a href="#projects" onClick={(e) => scrollToSectionFromFooter("projects", e)}>
                      projects
                    </a>
                  </li>
                  <li>
                    <a href="#skills" onClick={(e) => scrollToSectionFromFooter("skills", e)}>
                      skills
                    </a>
                  </li>
                  <li>
                    <a href="#contact" onClick={(e) => scrollToSectionFromFooter("contact", e)}>
                      contact
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
            <div className="footer-back-to-top">
              <a href="#top" onClick={scrollToTop} className="top-link">
                Back to top ↑
              </a>
            </div>
          </footer>
        </section>
      </div>
    </ReactLenis>
  );
}

export default PortfolioHome;

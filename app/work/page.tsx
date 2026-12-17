import type { Metadata } from "next";
import Link from "next/link";
import ThemeToggle from "../../components/ThemeToggle";
import {
  detailedCaseStudies,
  sampleTestimonials,
  workProjects,
} from "./work-data";
import ProjectPreview from "./ProjectPreview";
import styles from "./work.module.css";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore illustrative Athersoft project concepts across distribution, education, SaaS, services, manufacturing and e-commerce.",
  alternates: { canonical: "/work" },
};

// Keep this disclosure alongside fictional portfolio content wherever it appears.
const demonstrationNotice =
  "Demonstration content only. All client names, projects, people, testimonials and results on this page are fictional examples—not real Athersoft engagements or verified outcomes.";

export default function WorkPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.wordmark} href="/" aria-label="Athersoft home">
          ATHER<span>SOFT</span>
        </Link>
        <div className={styles.headerActions}>
          <ThemeToggle />
          <Link className={styles.backLink} href="/">
            <span aria-hidden="true">←</span> Back to Athersoft
          </Link>
        </div>
      </header>

      {/* Intro and disclosure for the illustrative portfolio examples. */}
      <section className={styles.hero}>
        <p className={styles.eyebrow}><span /> Selected work · illustrative concepts</p>
        <h1>Six projects,<br />six kinds of client.</h1>
        <p className={styles.heroCopy}>
          From distributors and colleges to startups and manufacturers, across Maharashtra and
          the rest of India.
        </p>
        {/*<p className={styles.disclosure}>{demonstrationNotice}</p>*/}
      </section>

      {/* Project cards and interface previews are driven by work-data.ts. */}
      <section className={styles.projects} aria-label="Illustrative project concepts">
        <div className={styles.projectList}>
          {workProjects.map((project, index) => (
            <article className={styles.project} key={project.id}>
              <div className={styles.projectIndex}>0{index + 1}</div>
              <div className={styles.projectMain}>
                <p className={styles.projectMeta}>
                  {project.client} <span>·</span> {project.city} <span>·</span> {project.category}
                </p>
                <h2>{project.title}</h2>
                <p className={styles.description}>{project.description}</p>
                <p className={styles.result}>
                  <span>Illustrative result</span>{project.result}
                </p>
                <p className={styles.stack}>
                  <span>Sample stack</span>{project.stack.join(" · ")}
                </p>
              </div>
              <ProjectPreview projectId={project.id} title={project.title} />
              <a className={styles.caseLink} href={`#${project.id}`} aria-label={`Read ${project.title} case study`}>
                Case study <span aria-hidden="true">↓</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Detailed case studies pair project IDs with copy in work-data.ts. */}
      <section className={styles.caseStudies}>
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}><span /> In detail</p>
          <h2>Two ideas,<br />thought through.</h2>
          <p className={styles.disclosure}>{demonstrationNotice}</p>
        </div>
        {detailedCaseStudies.map((study, index) => {
          const project = workProjects.find(({ id }) => id === study.projectId);
          if (!project) return null;

          return (
            <article className={styles.caseStudy} id={project.id} key={project.id}>
              <div className={styles.caseHeader}>
                <p className={styles.caseKicker}>Case study 0{index + 1} · {project.category}</p>
                <h3>{project.title}</h3>
                <p>{study.headline}</p>
                <p className={styles.clientContext}>
                  <strong>Illustrative client</strong> {project.client}, {project.city}. {study.clientContext}
                </p>
              </div>
              <div className={styles.caseGrid}>
                <section>
                  <h4>The challenge</h4>
                  <p>{study.challenge}</p>
                </section>
                <section>
                  <h4>What the concept includes</h4>
                  <ul>{study.solution.map((item) => <li key={item}>{item}</li>)}</ul>
                </section>
                <section>
                  <h4>Technology and timeline</h4>
                  <p>{study.delivery}</p>
                  <p><strong>Sample stack:</strong> {project.stack.join(" · ")}</p>
                </section>
                <section>
                  <h4>Illustrative outcomes</h4>
                  <ul>{study.results.map((item) => <li key={item}>{item}</li>)}</ul>
                  <p className={styles.resultsCaveat}>Fictional example outcomes; not measured client results.</p>
                </section>
              </div>
            </article>
          );
        })}
      </section>

      {/* Sample testimonials are fictional and sourced from work-data.ts. */}
      <section className={styles.testimonials}>
        <p className={styles.eyebrow}><span /> Sample client words · fictional</p>
        <h2>What a good partnership<br />could feel like.</h2>
        <p className={styles.disclosure}>{demonstrationNotice}</p>
        <div className={styles.quoteGrid}>
          {sampleTestimonials.map(({ quote, attribution }) => (
            <figure className={styles.quote} key={attribution}>
              <blockquote>“{quote}”</blockquote>
              <figcaption>{attribution}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Final enquiry prompt and page footer. */}
      <section className={styles.contactCta}>
        <p className={styles.eyebrow}><span /> Have a project in mind?</p>
        <h2>Tell us what you’re figuring out.</h2>
        <Link className={styles.button} href="/contact">Start a conversation <span aria-hidden="true">→</span></Link>
      </section>

      <footer className={styles.footer}>
        <Link className={styles.wordmark} href="/">ATHER<span>SOFT</span></Link>
        <div className={styles.footerSignoff}>
          <strong>Your Vision, Engineered.</strong>
          <span>Athersoft · India</span>
        </div>
        <nav aria-label="Footer navigation">
          <Link href="/faq">FAQ</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/">Home</Link>
        </nav>
      </footer>
    </main>
  );
}

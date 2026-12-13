import Image from "next/image";
import Reveal from "../components/Reveal";
import AboutAthersoft, { AtomVisual } from "../components/AboutAthersoft";
import BackToTop from "../components/BackToTop";
import ThemeToggle from "../components/ThemeToggle";
import { workProjects } from "./work/work-data";

const services = [
  {
    number: "01",
    title: "Website Development",
    description: "A website shaped around your customers, your goals and the way your business works.",
    items: ["Business websites", "E-commerce", "CMS websites", "Portals & landing pages"],
  },
  {
    number: "02",
    title: "Web Application Development",
    description: "Custom applications that take the busywork out of the steps your team repeats every day.",
    items: ["Custom applications", "Business platforms", "Backend systems", "REST API integration"],
  },
  {
    number: "03",
    title: "UI/UX & Brand Design",
    description: "Clear, thoughtful design that feels like your business and makes sense to your customers.",
    items: ["UI/UX design", "Wireframes & prototypes", "Logo design", "Brand identity"],
  },
  {
    number: "04",
    title: "Hosting & Deployment",
    description: "The practical setup that gets your solution online and keeps it accessible.",
    items: ["Hosting setup", "Domain configuration", "Deployment", "Server setup"],
  },
  {
    number: "05",
    title: "Security & Performance",
    description: "The quiet, essential work that helps your digital tools stay safe, quick and dependable.",
    items: ["SSL certificates", "Security hardening", "Backup & recovery", "Performance tuning"],
  },
  {
    number: "06",
    title: "Maintenance & Technical Support",
    description: "A real person to help with fixes, updates and the things that come up after launch.",
    items: ["Ongoing maintenance", "Bug fixes", "Updates & improvements", "Technical support"],
  },
] as const;

const process = [
  ["Listen first", "We learn how your business works today, where things get stuck and what you want to make easier."],
  ["Join the dots", "Together, we map the important steps and shape a solution around the people who will use it."],
  ["Build together", "You can see the work taking shape, try it out and tell us what needs to feel better."],
  ["Stay alongside", "We help test, launch and hand things over clearly, with support available as your needs change."],
] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://athersoft.vercel.app/#organization",
      name: "Athersoft",
      url: "https://athersoft.vercel.app",
      description:
        "Athersoft works with businesses to understand day-to-day friction and build custom digital solutions around how they actually work.",
      slogan: "Your Vision, Engineered.",
      areaServed: { "@type": "Country", name: "India" },
      knowsAbout: services.map(({ title }) => title),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital solutions and software development services",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://athersoft.vercel.app/#website",
      url: "https://athersoft.vercel.app",
      name: "Athersoft",
      publisher: { "@id": "https://athersoft.vercel.app/#organization" },
      inLanguage: "en-IN",
    },
  ],
};

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M10.5 4.5 16 10l-5.5 5.5" />
    </svg>
  );
}

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Athersoft home">
      <Image
        className="brand-logo"
        src="/athersoft-logo.svg"
        alt=""
        width={238}
        height={44}
        priority
        unoptimized
      />
    </a>
  );
}

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="announcement">Grab the Opportunity to build something amazing</div>
      <nav className="nav" aria-label="Main navigation">
        <div className="nav-inner">
          <Brand />
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#approach">Approach</a>
            <a href="/work">Our work</a>
            <a href="#about">About</a>
          </div>
          <ThemeToggle />
          <a className="nav-cta" href="#contact">Start a project <ArrowIcon /></a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="container hero-inner">
          <Reveal>
            <div className="hero-copy-column">
              <div className="eyebrow"><span /> Thoughtful software for the way your business works</div>
              <h1>Your business is one of a kind.<br /><em>Your software should be too.</em></h1>
              <p className="hero-copy">
                We take time to understand the work behind your business, spot where things feel harder than they should, and build a connected solution around you—from the first customer interaction to the everyday details behind the scenes.
              </p>
              <div className="hero-capabilities" aria-label="Core capabilities">
                <span className="capability-chip capability-fit">
                  <span className="capability-label">Made for your business</span>
                  <svg className="capability-illustration fit-illustration" viewBox="0 0 44 24" fill="none" aria-hidden="true">
                    <path className="fit-outline" d="M10 5h24v14H10z" />
                    <path className="fit-guides" d="M6 8V4h4m24 0h4v4M6 16v4h4m24 0h4v-4" />
                    <path className="fit-center" d="M17 12h10m-5-5v10" />
                  </svg>
                </span>
                <span className="capability-chip capability-connected">
                  <span className="capability-label">Joined-up by design</span>
                  <svg className="capability-illustration connected-illustration" viewBox="0 0 44 24" fill="none" aria-hidden="true">
                    <path className="connection-path" d="M7 7h10l10 10h10" />
                    <circle className="connection-node node-one" cx="7" cy="7" r="3" />
                    <circle className="connection-node node-two" cx="17" cy="7" r="3" />
                    <circle className="connection-node node-three" cx="27" cy="17" r="3" />
                    <circle className="connection-node node-four" cx="37" cy="17" r="3" />
                  </svg>
                </span>
                <span className="capability-chip capability-people">
                  <span className="capability-label">People-first support</span>
                  <svg className="capability-illustration people-illustration" viewBox="0 0 44 24" fill="none" aria-hidden="true">
                    <circle className="people-halo" cx="16" cy="12" r="10" />
                    <circle className="people-head" cx="16" cy="8" r="3" />
                    <path className="people-body" d="M9 19c.6-3 3.2-5 7-5s6.4 2 7 5" />
                    <path className="people-heart" d="M31 9.5c1.6-2 5-.8 5 1.7 0 2.2-3.2 4.4-5 5.8-1.8-1.4-5-3.6-5-5.8 0-2.5 3.4-3.7 5-1.7Z" />
                  </svg>
                </span>
              </div>
              <div className="hero-actions">
                <a className="button button-gold" href="#contact">Tell us what’s getting in the way <ArrowIcon /></a>
                <a className="text-link" href="#services">Explore services <span>↓</span></a>
              </div>
            </div>
          </Reveal>
          <div className="hero-art"><AtomVisual /></div>
        </div>
        <div className="hero-bottom-rule" aria-hidden="true" />
      </header>

      <section className="proof-strip" aria-label="Athersoft at a glance">
        <div className="container proof-grid">
          <div><strong>Start with your reality</strong><span>We learn the people, steps and systems involved</span></div>
          <div><strong>One joined-up solution</strong><span>From what customers see to the work behind it</span></div>
          <div><strong>Made to fit</strong><span>No off-the-shelf process forced onto your business</span></div>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="container">
          <Reveal>
            <div className="section-heading">
              <div>
                <div className="eyebrow"><span /> What we do</div>
                <h2>From “this is a hassle”<br />to “that just works.”</h2>
              </div>
              <p>We bring the right pieces together for your needs. You don’t have to arrive knowing the technical answer—that’s something we can work out together.</p>
            </div>
          </Reveal>
          <div className="services-list">
            {services.map((service, index) => (
              <Reveal key={service.number} delay={index * 45}>
                <article className="service-row">
                  <span className="service-number">{service.number}</span>
                  <div className="service-copy">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <ul className="service-items">
                    {service.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section approach" id="approach">
        <div className="container">
          <Reveal>
            <div className="approach-heading">
              <div className="eyebrow"><span /> Our approach</div>
              <h2>Thoughtful work. No black box.</h2>
            </div>
          </Reveal>
          <div className="process-grid">
            {process.map(([title, copy], index) => (
              <Reveal key={title} delay={index * 60}>
                <article className="process-step">
                  <div className="process-number">0{index + 1}</div>
                  <div className="process-line"><i /></div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section selected-work" id="work">
        <div className="container">
          <Reveal>
            <div className="section-heading">
              <div>
                <div className="eyebrow"><span /> Example projects</div>
                <h2>Different businesses.<br />Different answers.</h2>
              </div>
              <p>There isn’t one template for every business. These fictional concepts show how the right solution can start with a very specific day-to-day problem.</p>
            </div>
          </Reveal>
          <p className="work-disclosure">
            Demonstration content only: all client names, projects, results, and testimonials are fictional examples,
            not real Athersoft engagements or verified outcomes.
          </p>
          <div className="work-teaser-grid">
            {workProjects.slice(0, 3).map((project, index) => (
              <Reveal key={project.id} delay={index * 70}>
                <article className="work-teaser">
                  <p className="work-teaser-meta">{project.category} <span>·</span> Illustrative concept</p>
                  <h3>{project.title}</h3>
                  <p className="work-teaser-client">{project.client} · {project.city}</p>
                  <p className="work-teaser-description">{project.description}</p>
                  <p className="work-teaser-stack"><span>Sample stack</span>{project.stack.join(" · ")}</p>
                  <a className="text-link" href={`/work#${project.id}`}>
                    Explore concept <ArrowIcon />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
          <a className="work-all-link" href="/work">Explore all six concepts <ArrowIcon /></a>
        </div>
      </section>

      <AboutAthersoft />

      <section className="cta-section" id="contact">
        <div className="cta-grid" aria-hidden="true" />
        <Reveal>
          <div className="container cta-inner">
            <div className="eyebrow"><span /> Contact Athersoft</div>
            <h2>Tell us what feels harder than it should.</h2>
            <p>No polished brief needed. A few honest details are enough to start figuring out what would help.</p>
            <a className="button button-gold" href="/contact">
              Send a project enquiry <ArrowIcon />
            </a>
            <small>Project pricing is discussed after discovery.</small>
          </div>
        </Reveal>
      </section>

      <footer>
        <div className="container footer-inner">
          <Brand />
          <div className="footer-signoff">
            <strong>Your Vision, Engineered.</strong>
            <p>Athersoft · India · Est. 2026</p>
          </div>
          <div className="footer-links">
            <a href="#services">Services</a>
            <a href="#approach">Approach</a>
            <a href="/work">Our work</a>
            <a href="/faq">FAQ</a>
            <a href="/terms">Terms</a>
            <a href="/privacy">Privacy</a>
            <a href="/contact">Contact</a>
          </div>
        </div>
      </footer>
      <BackToTop />
    </main>
  );
}

import Image from "next/image";
import Reveal from "../components/Reveal";
import AboutAthersoft, { AtomVisual } from "../components/AboutAthersoft";
import BackToTop from "../components/BackToTop";
import ServiceMarker from "../components/ServiceMarker";
import ThemeToggle from "../components/ThemeToggle";
import { workProjects } from "./work/work-data";

// Edit these arrays to update the homepage services and process steps.
const services = [
  {
    number: "01",
    title: "Website Development",
    description: "A website shaped around your customers, your goals and the way your business works.",
    items: ["Business websites", "E-commerce", "CMS websites", "Portals & landing pages"],
  },
  {
    number: "02",
    title: "Software Development",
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
    description: "Practical safeguards and performance improvements that help your digital tools stay dependable.",
    items: ["SSL certificates", "Security hardening", "Backup & recovery", "Performance tuning"],
  },
  {
    number: "06",
    title: "Maintenance & Technical Support",
    description: "A real person to help with fixes, updates and the things that come up after launch.",
    items: ["Ongoing maintenance", "Bug fixes", "Updates & improvements", "Technical support"],
  },
] as const;

const cybersecurityServices = [
  {
    number: "07",
    title: "Vulnerability assessment & penetration testing",
    description:
      "Find exposed weaknesses in websites, applications and supporting systems before they become avoidable risk.",
    items: ["Website & application testing", "API security testing", "Vulnerability reports", "Remediation guidance"],
  },
  {
    number: "08",
    title: "ISO 27001 readiness",
    description:
      "Understand the controls, evidence and practical improvements involved in preparing for an information security management system.",
    items: ["Readiness gap assessment", "Control mapping", "Policy & evidence guidance", "Certification preparation"],
  },
  {
    number: "09",
    title: "AI-assisted risk assessment",
    description:
      "Surface and prioritize security risks across your digital footprint with a clear, actionable assessment.",
    items: ["Digital risk discovery", "Risk prioritization", "Exposure summaries", "Action planning"],
  },
  {
    number: "10",
    title: "Phishing simulations",
    description:
      "Give teams practical experience recognizing suspicious messages with planned phishing simulations.",
    items: ["Simulation planning", "Campaign delivery", "Participation insights", "Follow-up guidance"],
  },
  {
    number: "11",
    title: "AI-powered security awareness",
    description:
      "Reinforce safer everyday habits with ongoing security awareness content supported by AI-powered learning.",
    items: ["Role-aware learning", "Security awareness content", "Ongoing reinforcement", "Program insights"],
  },
  {
    number: "12",
    title: "Data privacy & protection",
    description:
      "Review how sensitive information is handled and identify opportunities to strengthen privacy and protection practices.",
    items: ["Data handling review", "Privacy risk identification", "Protection recommendations", "Practical next steps"],
  },
  {
    number: "13",
    title: "Security & compliance audits",
    description:
      "Assess existing safeguards and processes, clarify gaps, and map out sensible next steps for your organization.",
    items: ["Security control review", "Compliance gap assessment", "Findings & priorities", "Improvement roadmap"],
  },
] as const;

const process = [
  ["Listen first", "We learn how your business works today, where things get stuck and what you want to make easier."],
  ["Join the dots", "Together, we map the important steps and shape a solution around the people who will use it."],
  ["Build together", "You can see the work taking shape, try it out and tell us what needs to feel better."],
  ["Stay alongside", "We help test, launch and hand things over clearly, with support available as your needs change."],
] as const;

// Search engines read this organization/service information from the homepage.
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
      knowsAbout: [
        ...services.map(({ title }) => title),
        ...cybersecurityServices.map(({ title }) => title),
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital solutions, software development and cybersecurity services",
        itemListElement: [
          ...services,
          ...cybersecurityServices,
        ].map((service) => ({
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

// The six SVG scenes pair with the service entries in the same order.
function ServiceIllustration({ index }: { index: number }) {
  const illustrations = [
    <svg viewBox="0 0 100 76" fill="none" key="website">
      <rect className="scene-window" x="14" y="12" width="70" height="51" rx="8" />
      <path className="scene-line" d="M14 24h70" />
      <circle className="scene-dot" cx="21" cy="18" r="1.5" />
      <circle className="scene-dot" cx="27" cy="18" r="1.5" />
      <rect className="scene-block" x="22" y="32" width="23" height="23" rx="4" />
      <path className="scene-line" d="M52 35h23M52 42h17M52 52h20" />
      <path className="scene-pointer" d="m75 52 3 12 3.2-4.1 4.8 1.1L75 52Z" />
    </svg>,
    <svg viewBox="0 0 100 76" fill="none" key="software">
      <rect className="scene-window" x="12" y="19" width="34" height="37" rx="7" />
      <rect className="scene-block" x="54" y="12" width="34" height="25" rx="7" />
      <rect className="scene-window scene-window-back" x="54" y="44" width="34" height="20" rx="7" />
      <path className="scene-line scene-flow" d="M46 37h7M50 33l4 4-4 4M70 37v6" />
      <circle className="scene-dot" cx="29" cy="31" r="5" />
      <path className="scene-line" d="M21 46h16M21 51h11M62 23h18M62 29h12" />
    </svg>,
    <svg viewBox="0 0 100 76" fill="none" key="design">
      <rect className="scene-window" x="13" y="13" width="48" height="50" rx="8" />
      <rect className="scene-block scene-design-card" x="21" y="22" width="32" height="19" rx="4" />
      <path className="scene-line" d="M22 49h26M22 54h17" />
      <circle className="scene-color color-one" cx="72" cy="28" r="8" />
      <circle className="scene-color color-two" cx="80" cy="45" r="8" />
      <circle className="scene-color color-three" cx="66" cy="57" r="8" />
      <path className="scene-pencil" d="m68 16 18 18-5 5-18-18 5-5Z" />
    </svg>,
    <svg viewBox="0 0 100 76" fill="none" key="deployment">
      <path className="scene-cloud" d="M29 47h43a11 11 0 0 0 0-22 16 16 0 0 0-30-4 13 13 0 0 0-13 26Z" />
      <path className="scene-line scene-upload" d="M50 49V32m0 0-7 7m7-7 7 7" />
      <rect className="scene-server" x="32" y="53" width="37" height="10" rx="4" />
      <circle className="scene-dot scene-status" cx="60" cy="58" r="2" />
      <path className="scene-spark" d="m79 19 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" />
    </svg>,
    <svg viewBox="0 0 100 76" fill="none" key="security">
      <path className="scene-shield" d="M50 11 76 21v16c0 15-11 24-26 30-15-6-26-15-26-30V21l26-10Z" />
      <path className="scene-check" d="m38 37 8 8 17-18" />
      <circle className="scene-orbit" cx="50" cy="38" r="30" />
      <path className="scene-spark" d="m80 17 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" />
    </svg>,
    <svg viewBox="0 0 100 76" fill="none" key="support">
      <path className="scene-headset" d="M25 42v-6a25 25 0 0 1 50 0v6M25 41h8v15h-5a3 3 0 0 1-3-3V41Zm50 0h-8v15h5a3 3 0 0 0 3-3V41Z" />
      <path className="scene-line scene-support-line" d="M67 56c-3 7-9 10-18 10" />
      <rect className="scene-message" x="38" y="24" width="25" height="18" rx="6" />
      <path className="scene-line" d="M44 31h13M44 36h8" />
      <path className="scene-heart" d="M49 51c-7-6-15 4 0 13 15-9 7-19 0-13Z" />
    </svg>,
  ];

  return (
    <span className={`service-illustration service-illustration-${index + 1}`} aria-hidden="true">
      {illustrations[index]}
    </span>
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
      {/* Announcement and navigation sit over the opening hero. */}
      <div className="announcement">Digital solutions, security and support for growing businesses</div>
      <nav className="nav" aria-label="Main navigation">
        <div className="nav-inner">
          <Brand />
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#cybersecurity">Cybersecurity</a>
            <a href="#approach">Approach</a>
            <a href="/work">Our work</a>
            <a href="#about">About</a>
          </div>
          <ThemeToggle />
          <a className="nav-cta" href="#contact">Start a project <ArrowIcon /></a>
        </div>
      </nav>

      {/* Hero: primary positioning, capability chips, and atom illustration. */}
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

      {/* Three short principles that summarize how Athersoft works. */}
      <section className="proof-strip" aria-label="Athersoft at a glance">
        <div className="container proof-grid">
          <div><strong>Start with your reality</strong><span>We learn the people, steps and systems involved</span></div>
          <div><strong>One joined-up solution</strong><span>From what customers see to the work behind it</span></div>
          <div><strong>Made to fit</strong><span>No off-the-shelf process forced onto your business</span></div>
        </div>
      </section>

      {/* Services: edit the services data above; each entry renders one row and illustration. */}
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
                  <ServiceMarker count={Number(service.number)} />
                  <div className="service-copy">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <ServiceIllustration index={index} />
                  <ul className="service-items">
                    {service.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="cybersecurity-section" id="cybersecurity">
            <Reveal>
              <div className="cybersecurity-heading">
                <div>
                  <div className="eyebrow"><span /> Cybersecurity &amp; digital trust</div>
                  <h2>A safer foundation<br /><em>for ambitious work.</em></h2>
                </div>
                <p>
                  Practical ways to assess risk, protect sensitive information and help your people
                  work more safely. Choose a focused review or bring the right services together.
                </p>
              </div>
            </Reveal>
            <div className="cybersecurity-list">
              {cybersecurityServices.map((service, index) => (
                <Reveal key={service.number} delay={index * 45}>
                  <article className="cybersecurity-service-row">
                    <div className="cybersecurity-service-id">
                      <span>{service.number}</span>
                      <svg viewBox="0 0 40 44" fill="none" aria-hidden="true">
                        <path d="M20 3 35 9v11c0 10-6 16-15 21C11 36 5 30 5 20V9l15-6Z" />
                        <path d="m14 21 4 4 8-9" />
                      </svg>
                    </div>
                    <div className="cybersecurity-service-copy">
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                    </div>
                    <ul className="cybersecurity-service-items">
                      {service.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <aside className="partner-callout">
                <div className="partner-copy">
                  <div className="eyebrow"><span /> Athersoft partner network</div>
                  <h3>Good work travels further, together.</h3>
                  <p>
                    We welcome conversations with IT service providers, cybersecurity
                    resellers, distributors, value-added resellers and technology consultants.
                  </p>
                  <a className="text-link" href="/contact">Explore a partnership <ArrowIcon /></a>
                </div>
                <div className="partner-details">
                  <span>Built to support the people who bring it to clients</span>
                  <ul>
                    <li>Ready-to-present cybersecurity solutions</li>
                    <li>Sales enablement and solution guidance</li>
                    <li>Technical support through delivery</li>
                    <li>Regional growth opportunities</li>
                    <li>Partner margins and long-term collaboration</li>
                  </ul>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Approach: the four stages of a typical client engagement. */}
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

      {/* Selected work: previews the first three concepts from work-data.ts. */}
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

      {/* About: brand story and animated atom illustration. */}
      <AboutAthersoft />

      {/* Contact CTA and shared site footer. */}
      <section className="cta-section" id="contact">
        <div className="cta-grid" aria-hidden="true" />
        <Reveal>
          <div className="container cta-inner">
            <div className="eyebrow"><span /> Contact Athersoft</div>
            <h2>Tell us what feels harder than it should.</h2>
            <p>No polished brief needed. Tell us what you need protected, built or made easier—or ask about working together as a partner.</p>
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
            <a href="#cybersecurity">Cybersecurity</a>
            <a href="#approach">Approach</a>
            <a href="/work">Our work</a>
            <a href="/faq">FAQ</a>
            <a href="/terms">Terms</a>
            <a href="/privacy">Privacy</a>
            <a href="/contact">Contact</a>
            {/* Private client workspace entry; not shown in the public main navigation. */}
            <a href="/login">Dashboard</a>
          </div>
        </div>
      </footer>
      <BackToTop />
    </main>
  );
}

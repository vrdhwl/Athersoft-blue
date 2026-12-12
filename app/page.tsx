import Reveal from "../components/Reveal";
import AboutAthersoft, { AtomVisual } from "../components/AboutAthersoft";

const services = [
  {
    number: "01",
    title: "Website Development",
    description: "Distinctive, responsive websites designed around the way your business works.",
    items: ["Business websites", "E-commerce", "CMS websites", "Portals & landing pages"],
  },
  {
    number: "02",
    title: "Web Application Development",
    description: "Purpose-built software that brings clarity to complex business workflows.",
    items: ["Custom applications", "Business platforms", "Backend systems", "REST API integration"],
  },
  {
    number: "03",
    title: "UI/UX & Brand Design",
    description: "A considered visual language, shaped around usability and your identity.",
    items: ["UI/UX design", "Wireframes & prototypes", "Logo design", "Brand identity"],
  },
  {
    number: "04",
    title: "Hosting & Deployment",
    description: "Careful setup and deployment for a dependable online presence.",
    items: ["Hosting setup", "Domain configuration", "Deployment", "Server setup"],
  },
  {
    number: "05",
    title: "Security & Performance",
    description: "Thoughtful safeguards and tuning for speed, stability and resilience.",
    items: ["SSL certificates", "Security hardening", "Backup & recovery", "Performance tuning"],
  },
  {
    number: "06",
    title: "Maintenance & Technical Support",
    description: "Steady technical care to keep your digital tools working as they should.",
    items: ["Ongoing maintenance", "Bug fixes", "Updates & improvements", "Technical support"],
  },
] as const;

const process = [
  ["Discovery", "We clarify the goals, people and requirements behind the work."],
  ["Design", "We shape a clear experience and a visual language with purpose."],
  ["Development", "We engineer a considered, dependable digital solution."],
  ["Launch", "We test, deploy and support a confident handover."],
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
        "Athersoft delivers modern digital solutions, website development and software services for businesses in India.",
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

const contactBody = `Hello Athersoft,

I would like to discuss a digital project.

Name:
Business:
Email:
What would you like to build or improve?
Services of interest:
Goals or requirements:
Preferred timeline:

Kind regards,`;
const contactUrl = `https://mail.google.com/mail/?${new URLSearchParams({
  view: "cm",
  fs: "1",
  to: "vrdhwl@gmail.com",
  su: "Project enquiry for Athersoft",
  body: contactBody,
})}`;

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
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
      <span>ATHER<span>SOFT</span></span>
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
      <div className="announcement">Now welcoming project enquiries</div>
      <nav className="nav" aria-label="Main navigation">
        <div className="nav-inner">
          <Brand />
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#approach">Approach</a>
            <a href="#work">Selected work</a>
            <a href="#about">About</a>
          </div>
          <a className="nav-cta" href="#contact">Start a project <ArrowIcon /></a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="container hero-inner">
          <Reveal>
            <div className="hero-copy-column">
              <div className="eyebrow"><span /> Digital architecture for ambitious businesses</div>
              <h1>Building Digital Experiences.<br /><em>Engineering Possibilities.</em></h1>
              <p className="hero-copy">
                Websites, applications and digital systems—designed to bring your business together online.
              </p>
              <div className="hero-actions">
                <a className="button button-gold" href="#contact">Begin a conversation <ArrowIcon /></a>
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
          <div><strong>Six disciplines</strong><span>From websites to ongoing care</span></div>
          <div><strong>One partner</strong><span>Design through deployment</span></div>
          <div><strong>Made for business</strong><span>Solutions shaped around your needs</span></div>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="container">
          <Reveal>
            <div className="section-heading">
              <div>
                <div className="eyebrow"><span /> What we do</div>
                <h2>Digital craft,<br />from first thought to launch.</h2>
              </div>
              <p>Six connected disciplines. One considered digital foundation for your business.</p>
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
              <h2>Considered at every stage.</h2>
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
                <div className="eyebrow"><span /> Selected work</div>
                <h2>Our own digital<br />presence, in practice.</h2>
              </div>
              <p>A self-initiated build exploring how a connected digital identity can come to life.</p>
            </div>
          </Reveal>
          <Reveal>
            <article className="work-feature">
              <div className="work-art" aria-label="Abstract preview of the Athersoft website">
                <div className="work-art-top"><span>ATHER<span>SOFT</span></span><i /><i /><i /></div>
                <div className="work-art-orbit work-art-orbit-one" />
                <div className="work-art-orbit work-art-orbit-two" />
                <div className="work-art-core">A</div>
                <div className="work-art-caption">YOUR VISION, ENGINEERED.</div>
              </div>
              <div className="work-copy">
                <span className="work-kicker">In-house build · 2026</span>
                <h3>Athersoft digital presence</h3>
                <p>A living brand experience centred on Athersoft as the nucleus connecting a business’s digital front.</p>
                <a className="text-link" href="#about">Explore the thinking <ArrowIcon /></a>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <AboutAthersoft />

      <section className="cta-section" id="contact">
        <div className="cta-grid" aria-hidden="true" />
        <Reveal>
          <div className="container cta-inner">
            <div className="eyebrow"><span /> Contact Athersoft</div>
            <h2>Begin a conversation.</h2>
            <p>Tell us what you are building. We will start with a discovery call.</p>
            <a className="button button-gold" href={contactUrl} target="_blank" rel="noopener noreferrer">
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
            <a href={contactUrl} target="_blank" rel="noopener noreferrer">Email</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

import Reveal from "../components/Reveal";


const services = [
  {
    number: "01",
    title: "Website Development",
    description: "Modern, responsive and scalable websites tailored to your business needs.",
    items: ["Business & corporate websites", "E-commerce", "Custom websites", "CMS websites", "Portfolios", "Landing pages", "Redesign & revamp", "Web portals"],
  },
  {
    number: "02",
    title: "Web Application Development",
    description: "Purpose-built applications that simplify workflows and solve real business challenges.",
    items: ["Custom web applications", "Business platforms", "Backend development", "REST API development"],
  },
  {
    number: "03",
    title: "UI/UX & Brand Design",
    description: "Thoughtful design that brings clarity, visual identity and consistency to every touchpoint.",
    items: ["UI/UX design", "Interface design", "Wireframing", "Prototyping", "Logo design", "Brand identity"],
  },
  {
    number: "04",
    title: "Hosting & Deployment",
    description: "Reliable infrastructure and careful deployment to keep your digital platform accessible.",
    items: ["Website hosting", "Domain configuration", "Website deployment", "Server configuration"],
  },
  {
    number: "05",
    title: "Security & Performance",
    description: "Protection and optimization that keep digital assets fast, stable and dependable.",
    items: ["SSL integration", "Website security", "Backup & recovery", "Performance optimization"],
  },
  {
    number: "06",
    title: "Maintenance & Support",
    description: "Ongoing technical assistance to keep your website or application running smoothly.",
    items: ["Website maintenance", "Bug fixes", "Troubleshooting", "Updates & improvements", "Technical support"],
  },
] as const;

const capabilities = [
  ["Discovery", "We define goals, users and the technical direction before work begins."],
  ["Design", "We turn strategy into clear interfaces and a distinctive visual identity."],
  ["Development", "We build scalable, maintainable solutions with a focus on quality."],
  ["Launch", "We test, deploy and ensure everything is ready for real-world use."],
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
      areaServed: {
        "@type": "Country",
        name: "India",
      },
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
      publisher: {
        "@id": "https://athersoft.vercel.app/#organization",
      },
      inLanguage: "en-IN",
    },
  ],
};

const contactBody = `Hi Athersoft,

I'd like to discuss a digital project.

Name:
Business name:
Email address:
What would you like to build or improve?
Services you're interested in:
Goals or key requirements:
Preferred timeline:

Thanks!`;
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

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <nav className="nav" aria-label="Main navigation">
        <div className="nav-inner">
          <a className="brand" href="#top" aria-label="Athersoft home">
            <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
            <span>ATHER<span>SOFT</span></span>
          </a>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#approach">Approach</a>
            <a href="#about">About</a>
          </div>
          <a className="nav-cta" href="#contact">Start a project <ArrowIcon /></a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="container hero-inner">
          <Reveal>
            <div className="eyebrow"><span /> Digital solutions for ambitious businesses</div>
            <h1>Building Digital Experiences.<br /><em>Engineering Possibilities.</em></h1>
            <p className="hero-copy">
              Athersoft delivers modern websites, applications and digital systems that help businesses establish their presence, streamline operations and grow.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Let&apos;s build <ArrowIcon /></a>
              <a className="text-link" href="#services">Explore services <span>↓</span></a>
            </div>
          </Reveal>
        </div>
        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />
      </header>

      <section className="proof-strip" aria-label="Company strengths">
        <div className="container proof-grid">
          <div><strong>6 services</strong><span>From websites to ongoing support</span></div>
          <div><strong>End-to-end</strong><span>Design through deployment</span></div>
          <div><strong>India</strong><span>Solutions for Indian businesses</span></div>
          <div><strong>Purpose-built</strong><span>Shaped around your business needs</span></div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <Reveal>
            <div className="section-heading">
              <div>
                <div className="eyebrow"><span /> What we do</div>
                <h2>Capabilities built for<br />real business impact.</h2>
              </div>
              <p>From first idea to ongoing support, we engineer digital experiences around what your business actually needs.</p>
            </div>
          </Reveal>
          <div className="services-grid">
            {services.map((service, index) => (
              <Reveal key={service.number} delay={index * 50}>
                <article className="service-card">
                  <div className="service-top">
                    <span>{service.number}</span>
                    <span className="service-icon" aria-hidden="true">
                      {index === 0 && "⌘"}
                      {index === 1 && "</>"}
                      {index === 2 && "◇"}
                      {index === 3 && "↗"}
                      {index === 4 && "◎"}
                      {index === 5 && "+"}
                    </span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>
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
              <div className="eyebrow"><span /> How we work</div>
              <h2>A clear path from vision<br />to a working solution.</h2>
            </div>
          </Reveal>
          <div className="process-grid">
            {capabilities.map(([title, copy], index) => (
              <Reveal key={title} delay={index * 70}>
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

      <section className="section about" id="about">
        <div className="container about-grid">
          <Reveal>
            <div className="about-panel">
              <div className="nucleus" aria-label="Athersoft as the central digital nucleus">
                <div className="nucleus-ring ring-one" />
                <div className="nucleus-ring ring-two" />
                <div className="nucleus-ring ring-three" />
                <div className="electron-orbit orbit-a"><i /></div>
                <div className="electron-orbit orbit-b"><i /></div>
                <div className="electron-orbit orbit-c"><i /></div>
                <div className="electron-orbit orbit-d"><i /></div>
                <span>A</span>
              </div>
              <div className="panel-label">Built with intention</div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="about-copy">
              <div className="eyebrow"><span /> About Athersoft</div>
              <h2>Athersoft is the nucleus of your digital presence.</h2>
              <p>We help your business operate, connect and grow across the digital front. Athersoft brings your websites, applications, design systems and infrastructure together in one reliable foundation.</p>
              <p>Like a nucleus, it is the central point that keeps everything connected—giving your business the structure, support and momentum to move forward.</p>
              <a className="text-link" href="#contact">Work with us <ArrowIcon /></a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="cta-section" id="contact">
        <div className="cta-grid" aria-hidden="true" />
        <Reveal>
          <div className="container cta-inner">
            <div className="eyebrow"><span /> Start a conversation</div>
            <h2>Let&apos;s Build Something Great.</h2>
            <p>Have an idea? Let&apos;s turn it into a digital solution.</p>
            <a className="button button-primary" href={contactUrl} target="_blank" rel="noopener noreferrer">
              Talk to Athersoft <ArrowIcon />
            </a>
            <small>Pricing is agreed with each client after a discovery call.</small>
          </div>
        </Reveal>
      </section>

      <footer>
        <div className="container footer-inner">
          <a className="brand" href="#top">
            <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
            <span>ATHER<span>SOFT</span></span>
          </a>
          <p>© 2026 Athersoft. Your Vision, Engineered.</p>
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

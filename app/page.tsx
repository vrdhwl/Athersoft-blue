// app/page.tsx — Athersoft landing page (replaces the default page from `npx create-next-app@latest`)
// Needs: components/Reveal.tsx (included). No other dependencies.
import Reveal from "../components/Reveal";

const pillars = [
  ["Websites", "Modern, responsive and scalable websites tailored to your business, from a first page to a full site."],
  ["Web Apps", "Purpose-built applications that simplify workflows and solve real business problems."],
  ["Hosting & Deployment", "Reliable hosting, domains and deployment that keep your product online and easy to reach."],
];

const solutions = [
  ["Startups & MVPs", "Turn an idea into a working product, then keep improving it after launch."],
  ["E-commerce", "Online stores with catalogue, cart, payments and an order dashboard, built around what you sell."],
  ["Schools & Institutions", "Websites, admissions, student and parent portals and staff dashboards, with student data handled carefully."],
  ["CRM", "Leads, contacts and deals in one place, ready-made or tailored to your team."],
  ["CDN & Edge Delivery", "Faster, safer delivery of your site and media through caching, optimisation and edge protection."],
  ["B2B Infrastructure", "Cloud hosting, security, monitoring and support for platforms that must always be up."],
];

const steps = [
  ["Tell us what you need", "Send a short message about your business and your goal. A rough idea is enough."],
  ["Get a clear quote", "We confirm the scope and agree the cost with you before any work begins."],
  ["We build, you review", "You see the work as it takes shape and tell us what to change."],
  ["Launch and look after it", "We deploy it, then keep it secure, fast and up to date."],
];

const stack = ["React", "Next.js", "Node.js", "REST APIs", "Cloud hosting", "CDN"];

const features = [
  ["Responsive Design", "Looks and works well on every phone, tablet and desktop."],
  ["Custom Web Apps", "Dashboards, portals and internal tools built around your workflow."],
  ["Domain & Hosting Setup", "We handle the domain, hosting and deployment so you don't have to."],
  ["SSL & Security", "Certificates, hardening and sensible defaults from day one."],
  ["Performance Tuning", "Faster pages through optimised assets, caching and clean code."],
  ["Backup & Recovery", "Regular backups so a mistake never becomes a disaster."],
  ["Bug Fixes & Updates", "Ongoing tweaks and minor updates to keep things fresh."],
  ["Technical Support", "A real person to ask when something needs fixing."],
  ["API Integrations", "Connect payments, messaging, CRMs and the tools you already use."],
  ["CDN Setup", "Global delivery for quicker loads wherever your visitors are."],
  ["AI Add-ons", "Smart assistants and search, used with taste and always clearly labelled."],
  ["Care Plans", "A yearly plan covering security, performance and regular updates."],
];

const aiPoints = ["Helpful, not intrusive", "Clearly labelled as AI", "A human is always one click away"];
const aiTech = ["LLM API integration", "Retrieval over your own content", "Vector search", "Prompt design & guardrails", "Streaming responses", "Usage dashboard & spend caps", "Privacy controls", "Human handoff"];

const css = `
:root{--blue:#1F3BD1;--yellow:#FFC83D;--coral:#FF6B5E;--mint:#14B88A;--lilac:#7B61FF;--bg:#0B1030;--card:#131A4A;--line:#27307A;--muted:#B4BAD9}
*{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth}
body{background:var(--bg);color:#EEF0FF;font-family:var(--font-body,Inter),system-ui,sans-serif;line-height:1.6;overflow-x:hidden}
a{color:inherit;text-decoration:none}
:focus-visible{outline:3px solid var(--yellow);outline-offset:3px;border-radius:8px}
.w{width:100%;max-width:1100px;margin:0 auto;padding:0 24px}
nav{display:flex;justify-content:space-between;align-items:center;padding:20px 0;gap:16px}
nav div{display:flex;gap:24px;font-size:15px;color:var(--muted)}
nav div a:hover{color:#fff}
.logo{font-family:var(--font-display,'Space Grotesk'),sans-serif;font-weight:700;font-size:20px;letter-spacing:.14em;color:#fff;display:flex;align-items:center;gap:10px}
.dots{display:flex;gap:5px}.dots i{width:9px;height:9px;border-radius:50%;display:block}
.dots i:nth-child(1){background:var(--yellow)}.dots i:nth-child(2){background:var(--coral)}.dots i:nth-child(3){background:var(--mint)}
@media(max-width:760px){nav div{display:none}}

.hero{position:relative;text-align:center;padding:80px 0 90px;overflow:hidden;background:radial-gradient(ellipse at 50% 40%,#3d5bff 0%,#1F3BD1 45%,#142093 100%)}
.hero::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px);background-size:64px 64px;mask-image:radial-gradient(circle at 50% 40%,#000,transparent 75%)}
.rings{position:absolute;left:50%;top:44%;width:min(1100px,160vw);aspect-ratio:1;transform:translate(-50%,-50%);pointer-events:none}
.spin{transform-origin:500px 500px;animation:spin 60s linear infinite}
.spin.rev{animation-duration:90s;animation-direction:reverse}
@keyframes spin{to{transform:rotate(360deg)}}
.hero .w{position:relative}
.bd{display:flex;justify-content:center;gap:12px;margin-bottom:22px}
.bd i{width:20px;height:20px;border-radius:50%;display:block;animation:bob 3s ease-in-out infinite}
.bd i:nth-child(1){background:var(--yellow)}.bd i:nth-child(2){background:var(--coral);animation-delay:.25s}.bd i:nth-child(3){background:var(--mint);animation-delay:.5s}
@keyframes bob{50%{transform:translateY(-10px)}}
.wm{font-family:var(--font-display,'Space Grotesk'),sans-serif;font-size:clamp(46px,12.5vw,130px);line-height:1;font-weight:700;letter-spacing:.035em;color:#fff;text-shadow:0 .06em 0 rgba(5,10,60,.4)}
.wm b{color:var(--yellow);font-weight:700}
.wm span{display:inline-block;animation:drop .7s cubic-bezier(.2,.9,.3,1.2) both;animation-delay:calc(var(--i)*70ms)}
@keyframes drop{from{opacity:0;transform:translateY(-.5em) scale(.9)}to{opacity:1;transform:none}}
.tag{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:20px;font-weight:600;font-size:clamp(11px,1.9vw,16px);letter-spacing:.3em;animation:fade 1s .9s both}
.tag::before,.tag::after{content:"";width:clamp(24px,6vw,64px);height:2px;background:rgba(255,255,255,.6)}
@keyframes fade{from{opacity:0}to{opacity:1}}
.hero p.lead{max-width:560px;margin:28px auto 0;font-size:clamp(17px,2.2vw,20px);color:rgba(255,255,255,.92);animation:fade 1s 1.1s both}
.pill{display:inline-block;border:1px solid var(--yellow);color:var(--yellow);border-radius:99px;padding:4px 14px;font-size:13px;margin-bottom:26px;letter-spacing:.08em}
.btn{display:inline-block;background:var(--yellow);color:#14161A;font-weight:700;padding:13px 28px;border-radius:99px;margin:30px 12px 0 0;box-shadow:0 5px 0 rgba(5,10,80,.5);transition:transform .15s}
.btn:hover{transform:translateY(-3px)}
.ghost{display:inline-block;border:2px solid rgba(255,255,255,.7);border-radius:99px;padding:11px 26px;font-weight:600;margin-top:30px;transition:background .15s}
.ghost:hover{background:rgba(255,255,255,.12)}

section.w{padding-top:70px;padding-bottom:70px}
.eyebrow{display:inline-block;background:var(--blue);color:#fff;font-size:12px;font-weight:700;letter-spacing:.2em;padding:6px 14px;border-radius:99px;margin-bottom:14px}
h2{font-family:var(--font-display,'Space Grotesk'),sans-serif;color:#fff;font-size:clamp(28px,4.5vw,44px);line-height:1.1;margin-bottom:14px}
h2 em{font-style:normal;color:var(--yellow)}
.sub{color:var(--muted);max-width:640px;margin-bottom:32px;font-size:18px}
.grid{display:grid;gap:20px;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))}
.card{position:relative;overflow:hidden;background:var(--card);border:1px solid var(--line);border-radius:22px;padding:26px;transition:transform .25s,border-color .25s}
.card:hover{transform:translateY(-6px) rotate(-.4deg);border-color:var(--c,var(--yellow))}
.card::after{content:"";position:absolute;right:-40px;top:-40px;width:120px;height:120px;border-radius:50%;background:var(--c,var(--yellow));opacity:.16;transition:transform .4s}
.card:hover::after{transform:scale(1.5)}
.card h3{font-family:var(--font-display,'Space Grotesk'),sans-serif;color:#fff;margin-bottom:8px;font-size:20px;position:relative}
.card p{color:var(--muted);font-size:15px;position:relative}
.k0{--c:var(--yellow)}.k1{--c:var(--coral)}.k2{--c:var(--mint)}.k3{--c:var(--lilac)}
.chips{display:flex;flex-wrap:wrap;gap:12px}
.chip{background:var(--card);border:1px solid var(--line);border-radius:99px;padding:9px 20px;font-weight:600;transition:transform .2s,border-color .2s}
.chip:hover{transform:translateY(-3px);border-color:var(--yellow)}

.steps{display:grid;gap:20px;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));list-style:none;padding:0;counter-reset:s}
.steps li{counter-increment:s;background:var(--card);border:1px solid var(--line);border-radius:22px;padding:24px}
.steps li::before{content:counter(s);display:flex;width:44px;height:44px;border-radius:50%;background:var(--yellow);color:#14161A;font-weight:700;align-items:center;justify-content:center;margin-bottom:14px;font-family:var(--font-display,'Space Grotesk'),sans-serif}
.steps h3{color:#fff;font-size:18px;margin-bottom:6px}
.steps p{color:var(--muted);font-size:15px}

.ai{border-radius:28px;background:linear-gradient(135deg,#7B61FF,#1F3BD1);padding:clamp(24px,4vw,44px);position:relative;overflow:hidden}
.ai::after{content:"";position:absolute;right:-60px;top:-70px;width:230px;height:230px;border-radius:50%;background:var(--yellow);opacity:.22;animation:pulse 5s ease-in-out infinite}
@keyframes pulse{50%{transform:scale(1.2)}}
.ai>*{position:relative;z-index:1}
.ai h2{margin-bottom:10px}
.ai p{color:rgba(255,255,255,.92);max-width:620px}
.ai .row{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.ai .row span{background:rgba(255,255,255,.16);border:1.5px solid rgba(255,255,255,.45);border-radius:99px;padding:7px 16px;font-size:14px;font-weight:600}
.ai .row.t span{background:rgba(5,10,60,.35);border-color:transparent;font-weight:500;font-size:13px}

.cta{text-align:center;padding:100px 0;background:radial-gradient(ellipse at bottom,#1F3BD1 0%,transparent 65%)}
.cta h2{max-width:720px;margin:0 auto 10px}
.ph{display:inline-block;background:var(--card);border:1px solid var(--line);border-radius:99px;padding:11px 22px;font-family:ui-monospace,monospace;margin:30px 0 0 12px}
footer{border-top:1px solid var(--line);padding:30px 0;color:#8A91C0;font-size:14px;text-align:center}

.rv{transition:opacity .7s ease,transform .7s ease}
.rv-pre{opacity:0;transform:translateY(28px)}
.rv-in{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

const word = "ATHERSOFT".split("");

export default function Home() {
  return (
    <>
      <style>{css}</style>
      <div className="w">
        <nav>
          <a className="logo" href="#">ATHERSOFT <span className="dots" aria-hidden="true"><i /><i /><i /></span></a>
          <div>
            <a href="#services">Services</a>
            <a href="#solutions">Solutions</a>
            <a href="#ai">AI add-on</a>
            <a href="#process">Process</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </div>

      <header className="hero">
        <svg className="rings" viewBox="0 0 1000 1000" aria-hidden="true">
          <g fill="none" stroke="#fff" strokeWidth="2">
            <circle cx="500" cy="500" r="240" opacity=".2" />
            <circle className="spin" cx="500" cy="500" r="340" opacity=".18" strokeDasharray="3 12" strokeLinecap="round" />
            <circle cx="500" cy="500" r="460" opacity=".1" />
          </g>
          <g className="spin"><circle cx="500" cy="160" r="18" fill="#FFC83D" /><circle cx="840" cy="500" r="11" fill="#14B88A" /></g>
          <g className="spin rev"><circle cx="500" cy="960" r="14" fill="#FF6B5E" /></g>
        </svg>
        <div className="w">
          <div className="bd" aria-hidden="true"><i /><i /><i /></div>
          <h1 className="wm" aria-label="Athersoft">
            {word.map((ch, i) => (
              <span key={i} aria-hidden="true" style={{ ["--i" as string]: i }}>
                {i >= 5 ? <b>{ch}</b> : ch}
              </span>
            ))}
          </h1>
          <div className="tag">YOUR VISION, ENGINEERED</div>
          <p className="lead">We build websites, web apps and the technology behind them. Fast, secure and made to fit your business.</p>
          <a className="btn" href="#contact">Start a project</a>
          <a className="ghost" href="#services">See what we do</a>
        </div>
      </header>

      <section className="w" id="services">
        <Reveal>
          <span className="eyebrow">WHAT WE DO</span>
          <h2>Building digital experiences. <em>Engineering possibilities.</em></h2>
          <p className="sub">Modern digital work that helps a business get online, run smoothly and grow.</p>
        </Reveal>
        <div className="grid">
          {pillars.map(([t, d], i) => (
            <Reveal key={t} delay={i * 100}><div className={`card k${i}`}><h3>{t}</h3><p>{d}</p></div></Reveal>
          ))}
        </div>
      </section>

      <section className="w" id="solutions">
        <Reveal>
          <span className="eyebrow">BUILT FOR YOUR WORLD</span>
          <h2>One studio, <em>six specialities.</em></h2>
          <p className="sub">Pick the setup closest to your business. We tailor each one to fit.</p>
        </Reveal>
        <div className="grid">
          {solutions.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 100}><div className={`card k${i % 4}`}><h3>{t}</h3><p>{d}</p></div></Reveal>
          ))}
        </div>
      </section>

      <section className="w" id="ai">
        <Reveal>
          <div className="ai">
            <span className="eyebrow" style={{ background: "var(--yellow)", color: "#14161A" }}>AI ADD-ON</span>
            <h2>Tasteful AI. Better experiences.</h2>
            <p>AI should quietly make things easier for your visitors and customers, never get in their way. We add it only where it genuinely helps.</p>
            <div className="row">{aiPoints.map((p) => <span key={p}>{p}</span>)}</div>
            <div className="row t">{aiTech.map((p) => <span key={p}>{p}</span>)}</div>
          </div>
        </Reveal>
      </section>

      <section className="w" id="process">
        <Reveal>
          <span className="eyebrow">HOW IT WORKS</span>
          <h2>From first message <em>to launch day.</em></h2>
          <p className="sub">Four steps, no jargon, and you see progress along the way.</p>
        </Reveal>
        <ol className="steps">
          {steps.map(([t, d], i) => (
            <li key={t}><Reveal delay={i * 100}><h3>{t}</h3><p>{d}</p></Reveal></li>
          ))}
        </ol>
      </section>

      <section className="w">
        <Reveal>
          <h2>Modern tools, <em>no lock-in.</em></h2>
          <p className="sub">We pick the right technology for the job and hand you something you can own and grow.</p>
          <div className="chips">{stack.map((f) => <span className="chip" key={f}>{f}</span>)}</div>
        </Reveal>
      </section>

      <section className="w">
        <Reveal>
          <h2>Everything <em>included.</em></h2>
          <p className="sub">The details that keep a site fast, safe and easy to live with.</p>
        </Reveal>
        <div className="grid">
          {features.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 4) * 80}><div className={`card k${i % 4}`}><h3>{t}</h3><p>{d}</p></div></Reveal>
          ))}
        </div>
      </section>

      <div className="cta" id="contact">
        <Reveal>
          <h2>Let&apos;s build <em>something great.</em></h2>
          <p className="sub" style={{ margin: "0 auto" }}>Tell us about your project and we will reply with a clear quote.</p>
          <a className="btn" href="#contact">Start a project</a>
          {/* Replace with your real email, phone or form link */}
          <span className="ph">[Email] · [Phone]</span>
        </Reveal>
      </div>

      <footer>Your Vision, Engineered. © 2026 Athersoft</footer>
    </>
  );
}
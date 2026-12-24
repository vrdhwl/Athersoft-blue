import type { Metadata } from "next";
import Link from "next/link";
import ThemeToggle from "../../components/ThemeToggle";
import styles from "../info-page.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Athersoft handles information when you visit our website or contact us about a project.",
  alternates: {
    canonical: "/privacy",
  },
};

// Update this date whenever the policy text below is revised.
const updatedOn = "13 December 2026";

export default function PrivacyPolicyPage() {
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

      <section className={styles.hero}>
        <p className={styles.eyebrow}><span /> Your information, treated with care</p>
        <h1>Privacy policy</h1>
        <p className={styles.updated}>Last updated: {updatedOn}</p>
      </section>

      {/* Edit the policy copy within the matching titled sections below. */}
      <article className={styles.content}>
        <p className={styles.intro}>
          This policy explains what information may be processed when you visit the Athersoft
          website or contact us. We aim to collect only what is needed to operate the site and
          respond to enquiries.
        </p>

        <section>
          <h2>Information this website handles</h2>
          <p>
            This website does not have user accounts, analytics, or advertising trackers. Its
            contact form works in your browser and does not transmit form contents to or store
            them on an Athersoft server. When you choose to open the Gmail draft, its contents are
            passed to Google as described below. Like most websites, the hosting and delivery infrastructure
            may process basic technical information when a page is requested, such as your IP
            address, browser and device details, requested pages, and request time. This
            information is used to deliver, maintain, and protect the website.
          </p>
        </section>

        <section>
          <h2>When you contact us</h2>
          <p>
            When you submit the contact form, it opens a pre-addressed Gmail draft containing the
            details you entered. The form does not send an email; you can review, edit, or close the
            draft. When you choose to open Gmail, the draft details are passed to Google to create
            the compose message. Athersoft receives the information only if you choose to send the
            email. If you contact us, we may handle the information you choose to include—such as
            your name, email address, business details, project requirements, and follow-up
            correspondence—to respond to you and discuss the requested work.
          </p>
          <p>
            Gmail and your email provider are separate services with their own privacy policies and
            practices. Avoid including sensitive personal or financial information in a project
            enquiry.
          </p>
        </section>

        <section>
          <h2>How information is used</h2>
          <p>Information provided in an enquiry may be used to:</p>
          <ul>
            <li>Reply to your message and communicate about your request;</li>
            <li>Understand project needs and prepare relevant discussions or proposals; and</li>
            <li>Protect the website and address operational or security issues.</li>
          </ul>
          <p>We do not sell personal information or use it for targeted advertising.</p>
        </section>

        <section>
          <h2>Service providers and international processing</h2>
          <p>
            Website hosting, delivery, security, and email services may process information as
            needed to provide their services. Their handling of data is governed by their own
            terms and privacy notices. Depending on the services involved, information may be
            processed in locations outside India.
          </p>
        </section>

        <section>
          <h2>Cookies and similar technologies</h2>
          <p>
            Athersoft does not currently use advertising or analytics cookies on this website.
            Hosting or security services may use essential technical measures to deliver and
            protect the site. Your browser may also store preferences or data according to its own
            settings.
          </p>
        </section>

        <section>
          <h2>Retention and security</h2>
          <p>
            Enquiry correspondence is kept only for as long as reasonably needed to respond, manage
            the potential or ongoing business relationship, meet applicable obligations, and
            resolve disputes. Technical logs are subject to the retention practices of the
            infrastructure providers. We use reasonable measures to protect information, but no
            method of transmission or storage can be guaranteed completely secure.
          </p>
        </section>

        <section>
          <h2>Your choices and requests</h2>
          <p>
            You can choose what information to include when you email us. You may also contact us
            to ask about personal information you have sent, request a correction or deletion where
            applicable, or raise a privacy concern. We may need to retain some information where
            required for legitimate operational or legal purposes.
          </p>
        </section>

        <section>
          <h2>Children’s privacy</h2>
          <p>
            This website and Athersoft’s services are intended for businesses and are not directed
            to children. We do not knowingly seek personal information from children through this
            website.
          </p>
        </section>

        <section>
          <h2>Changes to this policy</h2>
          <p>
            This policy may be updated as the website or our practices change. The latest version
            will be published on this page with its updated date.
          </p>
        </section>

        <section className={styles.contact}>
          <h2>Questions about privacy?</h2>
          <p>
            Contact Athersoft at{" "}
            <a href="mailto:info@athersoft.com">info@athersoft.com</a>.
          </p>
        </section>
      </article>

      <footer className={styles.footer}>
        <Link className={styles.wordmark} href="/">ATHER<span>SOFT</span></Link>
        <p>Your Vision, Engineered.</p>
        <Link className={styles.footerLink} href="/">Return to home</Link>
      </footer>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import ThemeToggle from "../../components/ThemeToggle";
import ContactForm from "./ContactForm";
import pageStyles from "../info-page.module.css";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact Athersoft",
  description:
    "Tell Athersoft what feels harder than it should. We’ll listen, understand how your business works and explore a custom solution together.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className={pageStyles.page}>
      <header className={pageStyles.header}>
        <Link className={pageStyles.wordmark} href="/" aria-label="Athersoft home">
          ATHER<span>SOFT</span>
        </Link>
        <div className={pageStyles.headerActions}>
          <ThemeToggle />
          <Link className={pageStyles.backLink} href="/">
            <span aria-hidden="true">←</span> Back to Athersoft
          </Link>
        </div>
      </header>

      {/* Contact page introduction; edit the lead-in copy here. */}
      <section className={pageStyles.hero}>
        <p className={pageStyles.eyebrow}><span /> Contact Athersoft</p>
        <h1>What could work better?</h1>
        <p className={pageStyles.updated}>
          You don’t need a finished brief or the technical words. Tell us what’s happening today, and we’ll take it from there together.
        </p>
      </section>

      {/* Left-side guidance and the enquiry form component. */}
      <section className={styles.contactContent}>
        <div className={styles.intro}>
          <h2>Start wherever you are.</h2>
          <p>
            Maybe a process takes too many steps, customers keep getting stuck, or your tools don’t talk to each other. A few details help us understand what’s going on. We’ll discuss a sensible next step and agree on pricing after discovery.
          </p>
          <p className={styles.directEmail}>
            Prefer email? <a href="mailto:info@athersoft.com">info@athersoft.com</a>
          </p>
        </div>
        <ContactForm />
      </section>

      <footer className={pageStyles.footer}>
        <Link className={pageStyles.wordmark} href="/">ATHER<span>SOFT</span></Link>
        <p>Your Vision, Engineered.</p>
        <Link className={pageStyles.footerLink} href="/">Return to home</Link>
      </footer>
    </main>
  );
}

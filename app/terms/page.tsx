import type { Metadata } from "next";
import Link from "next/link";
import ThemeToggle from "../../components/ThemeToggle";
import styles from "../info-page.module.css";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms for using the Athersoft website and discussing digital projects with us.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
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
        <p className={styles.eyebrow}><span /> Clear expectations, considered work</p>
        <h1>Terms of service</h1>
        <p className={styles.updated}>Last updated: 13 December 2026</p>
      </section>

      {/* Edit the terms copy within the matching titled sections below. */}
      <article className={styles.content}>
        <p className={styles.intro}>
          These terms cover your use of the Athersoft website and initial project discussions.
          A separate written agreement will set the specific terms for any work we undertake.
        </p>

        <section>
          <h2>Using this website</h2>
          <p>
            You may browse and use this website for lawful purposes. Please do not misuse the
            website, interfere with its operation or security, attempt unauthorized access, or
            use its content in a way that infringes another person’s rights.
          </p>
        </section>

        <section>
          <h2>Project enquiries and pricing</h2>
          <p>
            Website content is general information, not a binding offer to provide services.
            Project scope, deliverables, schedule, fees, payment milestones, revisions, support,
            and other terms are discussed individually after an initial discovery conversation.
            Pricing is not fixed or agreed in advance on this website.
          </p>
          <p>
            No project begins until both parties have agreed in writing to the applicable scope
            and commercial terms. If these website terms conflict with a later signed proposal,
            statement of work, or service agreement, the project-specific agreement governs that
            work.
          </p>
        </section>

        <section>
          <h2>Client materials and approvals</h2>
          <p>
            For a project, each party’s responsibilities—including supplying content, access,
            approvals, and feedback—will be agreed in the project documents. You are responsible
            for having the rights and permissions needed for materials you provide. We will
            document any agreed ownership or license rights for project deliverables in the
            applicable agreement.
          </p>
        </section>

        <section>
          <h2>Third-party services</h2>
          <p>
            A project may involve third-party products or services such as hosting, domains,
            payment providers, software, or APIs. Those services are governed by their own terms
            and policies. Unless expressly agreed otherwise, Athersoft does not control their
            availability, terms, or ongoing operation.
          </p>
        </section>

        <section>
          <h2>Website content and availability</h2>
          <p>
            We aim to keep website information useful and current, but it is provided for general
            information and may change. The website is offered on an “as available” basis. To the
            extent permitted by applicable law, Athersoft does not guarantee uninterrupted access
            or that every item of website content is complete, current, or error-free.
          </p>
        </section>

        <section>
          <h2>Liability</h2>
          <p>
            Nothing in these terms excludes or limits liability where doing so is not permitted by
            applicable law. To the extent permitted by law, Athersoft is not responsible for
            indirect or consequential loss arising from general use of this informational website.
            Any liability relating to commissioned work will be addressed in the separate
            project-specific agreement.
          </p>
        </section>

        <section>
          <h2>Changes and contact</h2>
          <p>
            We may update these terms by publishing a revised version here. Continued use of the
            website after an update means you are using the current version for website access;
            project agreements remain governed by their own terms.
          </p>
          <p>
            Questions about these terms? Email{" "}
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

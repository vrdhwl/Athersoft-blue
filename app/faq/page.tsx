import type { Metadata } from "next";
import Link from "next/link";
import ThemeToggle from "../../components/ThemeToggle";
import styles from "../info-page.module.css";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about Athersoft's services, project process, pricing, and support.",
  alternates: { canonical: "/faq" },
};

// Edit this list to add, remove, or revise FAQ entries.
const questions = [
  {
    question: "What does Athersoft do?",
    answer:
      "We build and support websites and software around the way each business actually works. That can mean improving a customer-facing website, joining up a clunky internal process, or bringing several pieces together. We start by understanding the problem, then work out what kind of solution makes sense.",
  },
  {
    question: "How do I get started?",
    answer:
      "Send a note through the contact page. You don’t need a polished brief or a technical plan—just tell us what your business does, what feels harder than it should, and what you’d like to change. We’ll listen, ask questions and figure out a sensible next step together.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "There isn’t a one-size-fits-all price because there isn’t a one-size-fits-all solution. After a discovery call, we’ll explain the scope we think will help, what it includes and what it costs. Nothing starts until you’re comfortable with the plan.",
  },
  {
    question: "How long will my project take?",
    answer:
      "It depends on what will genuinely solve the problem, and on the people and systems involved. We’ll talk through a realistic timeline together once we understand the work—no guesswork dressed up as a promise.",
  },
  {
    question: "Can you work with my existing website or systems?",
    answer:
      "Often, yes. We’ll first understand what you already use and what is or isn’t working. Sometimes a few thoughtful improvements or integrations are a better answer than starting from scratch.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Yes. Launch is not the end of the relationship by default. We can agree on the kind of ongoing help that makes sense for your project, from updates and fixes to improvements as your business changes.",
  },
  {
    question: "Who owns the work?",
    answer:
      "Ownership and licensing for project deliverables, source files, content, and third-party components are set out in the project-specific agreement. We will clarify those terms before work begins.",
  },
  {
    question: "How do I send an enquiry?",
    answer:
      "Complete the contact form and choose to open a Gmail draft. Your browser will open a prefilled message that you can review and send yourself. The website does not submit the form or send an email on your behalf.",
  },
];

export default function FaqPage() {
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

      {/* FAQ title and short page introduction. */}
      <section className={styles.hero}>
        <p className={styles.eyebrow}><span /> A few useful answers</p>
        <h1>Frequently asked questions</h1>
        <p className={styles.updated}>What working together looks like—and what it doesn’t.</p>
      </section>

      {/* Each question and answer below is rendered from the questions list above. */}
      <article className={styles.content}>
        <p className={styles.intro}>
          Have something else in mind?{" "}
          <Link href="/contact">Tell us about your project</Link> and we’ll take it from there.
        </p>
        {questions.map(({ question, answer }) => (
          <section key={question}>
            <h2>{question}</h2>
            <p>{answer}</p>
          </section>
        ))}
      </article>

      <footer className={styles.footer}>
        <Link className={styles.wordmark} href="/">ATHER<span>SOFT</span></Link>
        <p>Your Vision, Engineered.</p>
        <Link className={styles.footerLink} href="/">Return to home</Link>
      </footer>
    </main>
  );
}

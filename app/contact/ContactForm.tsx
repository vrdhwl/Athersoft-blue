"use client";

import { FormEvent } from "react";
import styles from "./contact.module.css";

// Change this address to update where the prefilled Gmail draft is addressed.
const recipient = "vrdhwl@gmail.com";

export default function ContactForm() {
  // The form opens a draft for the visitor; it does not submit data to a server.
  const submitEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const business = String(formData.get("business") ?? "").trim();
    const service = String(formData.get("service") ?? "").trim();
    const timeline = String(formData.get("timeline") ?? "").trim();
    const project = String(formData.get("project") ?? "").trim();
    const subject = `Project enquiry from ${name}`;
    const body = `Hello Athersoft,

I would like to discuss a digital project.

Name: ${name}
Email: ${email}
Business: ${business || "Not provided"}
Service of interest: ${service || "Not specified"}
Preferred timeline: ${timeline || "Not specified"}

Project details:
${project}

Kind regards,
${name}`;
    const composeUrl = `https://mail.google.com/mail/?${new URLSearchParams({
      view: "cm",
      fs: "1",
      to: recipient,
      su: subject,
      body,
    })}`;

    const composeWindow = window.open(composeUrl, "_blank");
    if (composeWindow) {
      composeWindow.opener = null;
    } else {
      window.location.assign(composeUrl);
    }
  };

  return (
    <form className={styles.form} onSubmit={submitEnquiry}>
      <div className={styles.fields}>
        <label>
          Your name <span aria-hidden="true">*</span>
          <input name="name" autoComplete="name" maxLength={100} required />
        </label>
        <label>
          Email address <span aria-hidden="true">*</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
          />
        </label>
        <label>
          Business or organisation
          <input name="business" autoComplete="organization" maxLength={150} />
        </label>
        <label>
          Service of interest
          <select name="service" defaultValue="">
            <option value="">Select a service (optional)</option>
            <option>Website development</option>
            <option>Web application development</option>
            <option>UI/UX and brand design</option>
            <option>Hosting and deployment</option>
            <option>Security and performance</option>
            <option>Vulnerability assessment and penetration testing</option>
            <option>ISO 27001 readiness</option>
            <option>AI-assisted risk assessment</option>
            <option>Phishing simulations and security awareness</option>
            <option>Data privacy and protection</option>
            <option>Security and compliance audits</option>
            <option>Cybersecurity partner program</option>
            <option>Maintenance and technical support</option>
            <option>Not sure yet</option>
          </select>
        </label>
        <label className={styles.fullWidth}>
          Preferred timeline
          <input name="timeline" placeholder="For example, exploring or aiming for March" maxLength={150} />
        </label>
        <label className={styles.fullWidth}>
          Tell us about your project <span aria-hidden="true">*</span>
          <textarea
            name="project"
            rows={6}
            maxLength={5000}
            placeholder="What happens today? Where does it get frustrating or take more effort than it should? What would you like to feel easier?"
            required
          />
        </label>
      </div>
      <p className={styles.notice}>
        Submitting opens a prefilled Gmail draft for you to review and send. This website does not
        receive or store your form details.
      </p>
      <button className={styles.submit} type="submit">
        Open Gmail draft <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}

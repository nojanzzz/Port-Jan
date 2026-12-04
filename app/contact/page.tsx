import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a hardware project with Naufal Auzan Ramadhan — mechanical CAD, fabrication, electronics and firmware for IoT and robotics prototypes, delivered remotely.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="container" style={{ paddingBottom: "var(--s-8)" }}>
      <header className="page-head">
        <span className="label">Contact</span>
        <h1>Start a project</h1>
        <p className="lede">Describe what you need built — a CAD model, a frame, an enclosure, wired electronics and firmware, or a full prototype. Internship enquiries are welcome too.</p>
      </header>
      <div className="two-col">
        <ContactForm accessKey={site.web3formsKey} email={site.email} />
        <div>
          <h2 className="label" style={{ marginBottom: "var(--s-4)" }}>Or reach me directly</h2>
          <ul className="contact-list">
            <li>
              <div className="dl__sub">Email</div>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <div className="dl__sub">LinkedIn</div>
              <a href={site.linkedin} rel="me">{site.linkedin.replace(/^https:\/\/(www\.)?/, "")}</a>
            </li>
            <li>
              <div className="dl__sub">GitHub</div>
              <a href={site.github} rel="me">{site.github.replace(/^https:\/\//, "")}</a>
            </li>
            <li>
              <div className="dl__sub">Location</div>
              {site.location}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { PrintButton } from "@/components/print-button";
import { RESUME } from "@/content/resume";
import { PAGE_COPY } from "@/content/site";

export const metadata = {
  title: "Resume",
  description: PAGE_COPY.resume.description,
  alternates: { canonical: "/resume" },
};

const SKILL_ROWS: [string, string][] = [
  ["AI & LLMs", RESUME.skills.ai],
  ["Languages", RESUME.skills.languages],
  ["Backend & Databases", RESUME.skills.backend],
  ["Frontend", RESUME.skills.frontend],
  ["Cloud & DevOps", RESUME.skills.cloud],
  ["Testing", RESUME.skills.testing],
  ["Additional", RESUME.skills.additional],
  ["Certifications", RESUME.skills.certifications],
];

export default function ResumePage() {
  const { contact } = RESUME;

  return (
    <div className="resume-shell">
      <div className="resume-toolbar no-print">
        <Link href="/" className="link-arrow">
          <span aria-hidden>←</span> {PAGE_COPY.resume.back}
        </Link>
        <span className="resume-actions">
          <a href={PAGE_COPY.resume.pdf} download={PAGE_COPY.resume.pdfName} className="btn-primary">
            {PAGE_COPY.resume.download}
          </a>
          <PrintButton label={PAGE_COPY.resume.print} />
        </span>
      </div>

      <article className="resume-sheet">
        <header className="resume-head">
          <h1 className="resume-name">{RESUME.name}</h1>
          <p className="resume-headline">{RESUME.headline}</p>
          <p className="resume-contact">
            <span>{contact.location}</span>
            <span>{contact.email}</span>
            <span>{contact.phone}</span>
            <span>{contact.site}</span>
            <span>{contact.linkedIn}</span>
          </p>
        </header>

        <section className="resume-section">
          <h2 className="resume-h2">Summary</h2>
          <p className="resume-text">{RESUME.summary}</p>
        </section>

        <section className="resume-section">
          <h2 className="resume-h2">Experience</h2>
          {RESUME.experience.map((job) => (
            <div key={job.company} className="resume-entry">
              <div className="resume-entry__head">
                <p>
                  <strong>{job.company}</strong>
                  <span className="resume-muted">, {job.title}</span>
                </p>
                <p className="resume-dates">{job.dates}</p>
              </div>
              <ul className="resume-bullets">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="resume-section">
          <h2 className="resume-h2">Projects</h2>
          {RESUME.projects.map((project) => (
            <div key={project.name} className="resume-entry">
              <div className="resume-entry__head">
                <p>
                  <strong>{project.name}</strong>
                  <span className="resume-muted">, {project.subtitle}</span>
                </p>
              </div>
              <p className="resume-muted resume-small">{project.stack}</p>
              <ul className="resume-bullets">
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="resume-section">
          <h2 className="resume-h2">Technical Skills</h2>
          <dl className="resume-skills">
            {SKILL_ROWS.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="resume-section">
          <h2 className="resume-h2">Education</h2>
          {RESUME.education.map((edu) => (
            <div key={edu.school} className="resume-entry">
              <div className="resume-entry__head">
                <p>
                  <strong>{edu.school}</strong>
                </p>
                <p className="resume-dates">{edu.date}</p>
              </div>
              <p className="resume-text">{edu.degree}</p>
              {edu.notes ? <p className="resume-muted resume-small">{edu.notes}</p> : null}
            </div>
          ))}
        </section>
      </article>
    </div>
  );
}
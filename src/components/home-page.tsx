import Link from "next/link";
import { CompanyChip, CompanyLogo } from "@/components/company-chip";
import { CopyEmailButton } from "@/components/copy-email-button";
import { CurrentlyBuildingCard } from "@/components/currently-building-card";
import { FadeIn } from "@/components/fade-in";
import { LastVisitLine } from "@/components/last-visit-line";
import { PathTrainLine } from "@/components/path-train-line";
import { SkimToggle } from "@/components/skim-mode";
import { WorkCarousel } from "@/components/work-carousel";
import { getAllNotes } from "@/lib/markdown";
import { COMPANIES, EXPERIENCE, PROJECTS, SITE } from "@/lib/site";

export function HomePage() {
  const notes = getAllNotes();

  return (
    <div className="page-shell">
      <FadeIn className="hero">
        <p className="eyebrow">Software engineer · New York</p>
        <h1 className="hero-name">
          <span className="chroma">
            {SITE.name}
            <span className="chroma-glow" aria-hidden>
              {SITE.name}
            </span>
          </span>
        </h1>
        <p className="hero-lead">
          I build clinical AI at <CompanyChip id="kennar" trail="," /> an agent that lets doctors
          chat with a patient&apos;s <span className="serif-accent">full record</span>, live across
          multiple medical practices.
        </p>
        <p className="hero-sub">
          Three-plus years of production full-stack and agentic AI work in Python, TypeScript,
          React, Node.js and PostgreSQL.
        </p>
        <div className="hero-actions">
          <CopyEmailButton variant="primary" />
          <SkimToggle />
          <Link href="/resume" className="link-arrow">
            Resume <span aria-hidden>→</span>
          </Link>
          <Link href={SITE.linkedIn} className="link-arrow" target="_blank" rel="noreferrer">
            LinkedIn <span aria-hidden>↗</span>
          </Link>
        </div>
        <div className="hero-meta">
          <LastVisitLine />
          <PathTrainLine />
        </div>
      </FadeIn>

      <CurrentlyBuildingCard />

      <FadeIn delayMs={90} className="section" id="story">
        <h2 className="section-label">Story</h2>
        <div className="section-body story">
          <p>
            Since November 2025 I have been a Software Development Engineer at{" "}
            <CompanyChip id="kennar" trail="," /> working on a clinical AI agent in Python, Django and Azure
            OpenAI. Chat-first UX and per-claim source citations came directly from doctor feedback.
          </p>
          <p>
            Before that I was a Full-Stack Engineer at <CompanyChip id="marvel" trail="," /> delivering
            a B2B inventory platform with React, FastAPI and PostgreSQL, and a Full-Stack Intern at{" "}
            <CompanyChip id="carevalidate" trail="," /> integrating Stripe payments.
          </p>
          <p>
            Earlier I built Node.js and AWS data pipelines at <CompanyChip id="quantiphi" /> after a
            data analyst internship at <CompanyChip id="deloitte" trail="." /> I hold an M.S. in
            Applied Informatics from <CompanyChip id="nyu" trail="." />
          </p>
        </div>
      </FadeIn>

      <FadeIn delayMs={150} className="section" id="highlights">
        <h2 className="section-label">Selected work</h2>
        <div className="section-body">
          <WorkCarousel />
        </div>
      </FadeIn>

      <FadeIn delayMs={200} className="section" id="experience">
        <h2 className="section-label">Experience</h2>
        <ol className="section-body xp-list">
          {EXPERIENCE.map((item) => (
            <li key={item.company} className="xp-row">
              <CompanyLogo id={item.company} size={20} />
              <span className="xp-company">{COMPANIES[item.company].shortName}</span>
              <span className="xp-role">{item.role}</span>
              <span className="xp-dates">{item.dates}</span>
            </li>
          ))}
        </ol>
      </FadeIn>

      <FadeIn delayMs={250} className="columns" id="columns">
        <section className="col">
          <h2 className="col-title">
            Building <span className="col-count">01</span>
          </h2>
          <p className="col-item-title">Clinical AI agent</p>
          <p className="col-item-desc">
            An LLM router picks the task and tool plan, then tool-calling loops run read-only,
            scoped tools over FHIR and EHR data.
          </p>
        </section>

        <section className="col">
          <h2 className="col-title">
            Projects <span className="col-count">0{PROJECTS.length}</span>
          </h2>
          <ul className="col-list">
            {PROJECTS.map((project) => (
              <li key={project.id}>
                <a href={project.href} target="_blank" rel="noreferrer" className="project-row">
                  <span
                    className="project-icon"
                    style={{ background: project.icon.bg, color: project.icon.fg }}
                    aria-hidden
                  >
                    {project.icon.glyph}
                  </span>
                  <span className="project-text">
                    <span className="project-name">
                      {project.name}
                      <span className="project-arrow" aria-hidden>
                        ↗
                      </span>
                    </span>
                    <span className="project-desc">{project.descriptor}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="col">
          <h2 className="col-title">
            Writing <span className="col-count">0{notes.length}</span>
          </h2>
          {notes.length === 0 ? null : (
            <ul className="col-list">
              {notes.map((note) => (
                <li key={note.slug}>
                  <Link href={`/notes/${note.slug}`} className="writing-row">
                    <span className="col-item-title">{note.title}</span>
                    <span className="col-item-desc">{note.date}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </FadeIn>
    </div>
  );
}
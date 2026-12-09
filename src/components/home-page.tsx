import Link from "next/link";
import { CompanyChip } from "@/components/company-chip";
import { CopyEmailButton } from "@/components/copy-email-button";
import { CurrentlyBuildingCard } from "@/components/currently-building-card";
import { FadeIn } from "@/components/fade-in";
import { LastVisitLine } from "@/components/last-visit-line";
import { PathTrainLine } from "@/components/path-train-line";
import { ProjectLinkRow } from "@/components/project-link-row";
import { SkimToggle } from "@/components/skim-mode";
import { WorkCarousel } from "@/components/work-carousel";
import { getAllNotes } from "@/lib/markdown";
import { KICKER_LABELS, PROJECTS, SITE } from "@/lib/site";

export function HomePage() {
  const notes = getAllNotes();

  return (
    <div className="page-shell">
      <FadeIn className="intro">
        <p className="intro-kicker">
          {KICKER_LABELS.map((label, i) => (
            <span key={label}>
              {i > 0 ? <span className="intro-kicker__sep"> · </span> : null}
              <span className="small-caps">{label}</span>
            </span>
          ))}
        </p>
        <h1 className="intro-name">{SITE.name}</h1>
        <p className="intro-role">
          Software engineer in {SITE.location}, building clinical AI at{" "}
          <CompanyChip id="kennar" />.
        </p>
        <p className="intro-summary">
          Production full-stack apps and agentic AI in Python, TypeScript, React, Node.js, and
          PostgreSQL.
        </p>
        <div className="intro-actions">
          <CopyEmailButton />
          <SkimToggle />
        </div>
        <IntroMeta />
      </FadeIn>

      <FadeIn delayMs={70}>
        <CurrentlyBuildingCard />
      </FadeIn>

      <FadeIn delayMs={110} id="story" className="story-block">
        <h2 className="section-kicker">Story</h2>
        <div className="story-copy">
          <p>
            I architect clinical AI at <CompanyChip id="kennar" /> so doctors can chat with a
            patient&apos;s full record across medical practices.
          </p>
          <p>
            I shipped inventory and forecasting tools at <CompanyChip id="marvel" />, Stripe-backed
            payments at <CompanyChip id="carevalidate" />, and large-scale ingestion at{" "}
            <CompanyChip id="quantiphi" /> before <CompanyChip id="nyu" />.
          </p>
        </div>
      </FadeIn>

      <FadeIn delayMs={150} id="highlights">
        <WorkCarousel />
      </FadeIn>

      <FadeIn delayMs={190} id="columns" className="columns-block">
        <div className="columns-scroll">
          <Column title="Building">
            <p>
              Agentic clinical stack: Python, Django, Azure OpenAI, Next.js, PostgreSQL, Redis, FHIR
              pipelines, and HIPAA-aware guardrails in production.
            </p>
          </Column>
          <Column title="Projects">
            <ul className="project-list">
              {PROJECTS.map((project) => (
                <ProjectLinkRow
                  key={project.id}
                  name={project.name}
                  descriptor={project.descriptor}
                  href={project.href}
                />
              ))}
            </ul>
          </Column>
          <Column title="Writing">
            {notes.length === 0 ? (
              <p className="column-muted">Notes will appear here.</p>
            ) : (
              <ul className="writing-list">
                {notes.map((note) => (
                  <li key={note.slug}>
                    <Link href={`/notes/${note.slug}`} className="writing-link">
                      {note.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/notes" className="writing-link writing-link--quiet">
                    All notes
                  </Link>
                </li>
              </ul>
            )}
          </Column>
        </div>
      </FadeIn>
    </div>
  );
}

function IntroMeta() {
  return (
    <div className="intro-meta">
      <LastVisitLine />
      <PathTrainLine />
    </div>
  );
}

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="column">
      <h2 className="column-heading">{title}</h2>
      <div className="column-body">{children}</div>
    </section>
  );
}
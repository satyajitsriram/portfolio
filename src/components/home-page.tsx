import Link from "next/link";
import { CompanyMark } from "@/components/company-mark";
import { CopyEmailButton } from "@/components/copy-email-button";
import { FadeIn } from "@/components/fade-in";
import {
  CurrentlyBuildingCardStub,
  LastVisitCityStub,
  NowSectionStub,
  PathTrainStub,
  SkimToggleStub,
  SpotifyStub,
} from "@/components/phase-stubs";
import { ProjectCarousel } from "@/components/project-carousel";
import { getAllNotes } from "@/lib/markdown";
import { PERSONALITY_LABELS, SITE } from "@/lib/site";

function ProjectIcon({ label }: { label: string }) {
  return (
    <span className="project-icon font-mono text-[10px]" aria-hidden>
      {label}
    </span>
  );
}

export function HomePage() {
  const notes = getAllNotes();

  return (
    <div className="mx-auto max-w-3xl px-5 pb-8 pt-6">
      <FadeIn>
        <p className="section-label">Software engineer</p>
        <h1 className="mt-3 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
          {SITE.name}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
          I build production full-stack apps and agentic AI systems in Python, TypeScript, React,
          Node.js, and PostgreSQL.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Focus areas">
          {PERSONALITY_LABELS.map((label) => (
            <li key={label} className="personality-pill">
              {label}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <CopyEmailButton />
          <SkimToggleStub />
        </div>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-6">
          <LastVisitCityStub />
          <PathTrainStub />
          <SpotifyStub />
        </div>
      </FadeIn>

      <FadeIn delayMs={80} className="mt-14">
        <CurrentlyBuildingCardStub />
      </FadeIn>

      <FadeIn delayMs={120} className="mt-16" as="section" id="story">
        <h2 className="section-label">Story</h2>
        <div className="story mt-5 space-y-4 text-base leading-relaxed text-foreground/90">
          <p>
            Today I build clinical AI at <CompanyMark id="kennar" /> as a Software Development
            Engineer, where an agent lets doctors chat with a patient&apos;s full record across
            multiple medical practices.
          </p>
          <p>
            Before that I shipped a B2B inventory platform at <CompanyMark id="marvel" /> with
            React, FastAPI, and PostgreSQL, and integrated Stripe-backed payments during an
            internship at <CompanyMark id="carevalidate" />.
          </p>
          <p>
            I grew up on large-scale data ingestion at <CompanyMark id="quantiphi" /> and analytics
            reporting at <CompanyMark id="deloitte" />, then earned an M.S. in Applied Informatics
            from <CompanyMark id="nyu" />.
          </p>
        </div>
      </FadeIn>

      <FadeIn delayMs={160} className="mt-16" as="section" id="highlights">
        <h2 className="section-label">Selected work</h2>
        <div className="mt-5">
          <ProjectCarousel />
        </div>
      </FadeIn>

      <FadeIn delayMs={200} className="mt-16" as="section" id="columns">
        <h2 className="section-label">Overview</h2>
        <div className="mt-6 grid gap-10 sm:grid-cols-3">
          <OverviewColumn title="Building">
            <p>
              Clinical AI agent: Python, Django, Azure OpenAI, Next.js, PostgreSQL, Redis, FHIR
              ingestion, HIPAA-aware guards, and chat-first workflows live in production.
            </p>
          </OverviewColumn>
          <OverviewColumn title="Projects">
            <ul className="space-y-3">
              <li className="project-row">
                <ProjectIcon label="Jz" />
                <div>
                  <a href="https://jobzyy.vercel.app" className="link-underline" target="_blank" rel="noreferrer">
                    Jobzy
                  </a>
                  <p className="mt-1 text-sm text-muted">
                    Kanban job tracker with drag-and-drop, CRUD, CSV export, and theming.
                  </p>
                </div>
              </li>
              <li className="project-row">
                <ProjectIcon label="St" />
                <div>
                  <a
                    href="https://subtext-neon.vercel.app"
                    className="link-underline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Subtext
                  </a>
                  <p className="mt-1 text-sm text-muted">
                    Offline-friendly pass-and-play word game built with Next.js and TypeScript.
                  </p>
                </div>
              </li>
            </ul>
          </OverviewColumn>
          <OverviewColumn title="Writing">
            {notes.length === 0 ? (
              <p className="text-sm text-muted">Notes will appear here.</p>
            ) : (
              <ul className="space-y-3">
                {notes.map((note) => (
                  <li key={note.slug}>
                    <Link href={`/notes/${note.slug}`} className="link-underline text-sm">
                      {note.title}
                    </Link>
                    {note.summary ? (
                      <p className="mt-1 text-sm text-muted">{note.summary}</p>
                    ) : null}
                  </li>
                ))}
                <li>
                  <Link href="/notes" className="link-quiet text-sm">
                    All notes
                  </Link>
                </li>
              </ul>
            )}
          </OverviewColumn>
        </div>
      </FadeIn>

      <FadeIn delayMs={240}>
        <NowSectionStub />
      </FadeIn>
    </div>
  );
}

function OverviewColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="column-title">{title}</h3>
      <div className="mt-3 text-sm leading-relaxed text-muted">{children}</div>
    </div>
  );
}
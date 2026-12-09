import Link from "next/link";
import { CopyEmailButton } from "@/components/copy-email-button";
import { LastVisitLine } from "@/components/last-visit-line";
import { LocalTime } from "@/components/nyc-clock";
import { PathTrainLine } from "@/components/path-train-line";
import { WorkCard } from "@/components/work-card";
import { getAllNotes } from "@/lib/markdown";
import { COMPANIES, EXPERIENCE, PROJECTS, SITE } from "@/lib/site";

const BUILDING = [
  {
    title: "Clinical AI agent",
    href: "/notes/kennar-clinical-ai",
    desc: "Doctors chat with a patient's full record, live across multiple practices",
  },
  {
    title: "Pre-visit briefings",
    href: "/notes/kennar-clinical-ai",
    desc: "Briefings, follow-up action items and billing suggestions on Azure",
  },
];

function stagger(n: number) {
  return { animationDelay: `${n * 0.12}s` } as const;
}

export function HomePage() {
  const notes = getAllNotes().slice(0, 2);

  return (
    <div className="m-prose">
      <div className="appear" style={stagger(1)}>
        <span className="m-photo" aria-hidden>
          <span>SS</span>
        </span>
      </div>

      <div className="appear" style={stagger(2)}>
        <strong className="m-name">
          <span className="chroma">
            {SITE.name}
            <span className="chroma-glow" aria-hidden>
              {SITE.name}
            </span>
          </span>
        </strong>
        <p className="m-role">Software Engineer</p>
      </div>

      <div className="appear pt-2" style={stagger(3)}>
        <p>
          Building production full-stack apps and agentic AI systems in Python, TypeScript, React,
          Node.js and PostgreSQL. Currently building an AI agent that reasons over large, messy
          patient records.
        </p>
      </div>

      <div className="appear pt-4" style={stagger(4)}>
        <p>
          Based in <a href="https://maps.google.com/?q=New+York,+NY">New York, NY</a>, I work as a
          Software Development Engineer at{" "}
          <Link href="/notes/kennar-clinical-ai">Kennar Health</Link>.
        </p>
      </div>

      <div className="appear m-columns" style={stagger(5)}>
        <div className="m-col">
          <p className="m-col-title">Building</p>
          <div className="m-col-list">
            {BUILDING.map((item) => (
              <div key={item.title}>
                <Link href={item.href} className="m-col-link">
                  {item.title}
                </Link>
                <p className="m-col-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="m-col">
          <p className="m-col-title">Projects</p>
          <div className="m-col-list">
            {PROJECTS.map((project) => (
              <div key={project.id}>
                <a href={project.href} target="_blank" rel="noreferrer" className="m-col-link">
                  {project.name}
                </a>
                <p className="m-col-desc">{project.descriptor}</p>
              </div>
            ))}
            <Link href="/resume" className="m-col-more">
              Resume &#8594;
            </Link>
          </div>
        </div>
        <div className="m-col m-col--last">
          <p className="m-col-title">Writing</p>
          <div className="m-col-list">
            {notes.map((note) => (
              <div key={note.slug}>
                <Link href={`/notes/${note.slug}`} className="m-col-link">
                  {note.title}
                </Link>
                <p className="m-col-desc">{note.summary ?? note.date}</p>
              </div>
            ))}
            <Link href="/notes" className="m-col-more">
              All notes &#8594;
            </Link>
          </div>
        </div>
      </div>

      <div className="appear" style={stagger(6)}>
        <strong>Now</strong>
        <p>
          At Kennar Health I work on a clinical AI agent in Python, Django and Azure OpenAI. An LLM
          router picks the task and tool plan, then tool-calling loops run read-only, scoped tools
          over FHIR and EHR data. Chat-first UX and per-claim source citations came directly from
          doctor feedback.
        </p>
        <ul className="m-xp" aria-label="Experience">
          {EXPERIENCE.map((item) => (
            <li key={item.company}>
              <span className="m-xp-company">{COMPANIES[item.company].shortName}</span>
              <span className="m-xp-role">{item.role}</span>
              <span className="m-xp-dates">{item.dates}</span>
            </li>
          ))}
        </ul>
        <p>
          Before Kennar I delivered a B2B inventory platform at Marvel Technologies, integrated
          Stripe payments at CareValidate, and built Node.js and AWS data pipelines at Quantiphi. I
          hold an M.S. in Applied Informatics from NYU Tandon.
        </p>
        <WorkCard />
      </div>

      <div className="appear" style={stagger(7)}>
        <strong>Connect</strong>
        <p>
          Find me on{" "}
          <a href={SITE.linkedIn} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          , or read my <Link href="/resume">resume</Link>.
        </p>
        <div className="m-reach">
          Reach out at <CopyEmailButton variant="inline" />
          <LocalTime />
          <PathTrainLine />
        </div>
        <div className="m-thin">
          <LastVisitLine />
        </div>
      </div>
    </div>
  );
}
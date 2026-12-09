import Link from "next/link";
import { CopyEmailButton } from "@/components/copy-email-button";
import { LastVisitLine } from "@/components/last-visit-line";
import { LocalTime } from "@/components/nyc-clock";
import { PathTrainLine } from "@/components/path-train-line";
import { WorkCard } from "@/components/work-card";
import { getAllNotes } from "@/lib/markdown";
import { SITE } from "@/lib/site";

type ColumnItem = { title: string; href: string; desc: string; external?: boolean };

const BUILDING: ColumnItem[] = [
  {
    title: "Clinical AI agent",
    href: "/notes/kennar-clinical-ai",
    desc: "Chat over a patient's full record, live at medical practices",
  },
  {
    title: "Pre-visit briefings",
    href: "/notes/kennar-clinical-ai",
    desc: "Briefings and follow-up action items for doctors",
  },
];

const PROJECTS: ColumnItem[] = [
  {
    title: "Jobzy",
    href: "https://jobzyy.vercel.app",
    desc: "Kanban tracker for job applications",
    external: true,
  },
  {
    title: "Subtext",
    href: "https://subtext-neon.vercel.app",
    desc: "Pass-and-play word game that works offline",
    external: true,
  },
];

function stagger(n: number) {
  return { animationDelay: `${n * 0.12}s` } as const;
}

function Column({
  title,
  items,
  more,
  last,
}: {
  title: string;
  items: ColumnItem[];
  more?: { label: string; href: string };
  last?: boolean;
}) {
  return (
    <div className={`m-col${last ? " m-col--last" : ""}`}>
      <p className="m-col-title">{title}</p>
      <div className="m-col-list">
        {items.map((item) => (
          <div key={item.title}>
            {item.external ? (
              <a href={item.href} target="_blank" rel="noreferrer" className="m-col-link">
                {item.title}
              </a>
            ) : (
              <Link href={item.href} className="m-col-link">
                {item.title}
              </Link>
            )}
            <p className="m-col-desc">{item.desc}</p>
          </div>
        ))}
        {more ? (
          <Link href={more.href} className="m-col-more">
            {more.label} &#8594;
          </Link>
        ) : null}
      </div>
    </div>
  );
}

export function HomePage() {
  const note = getAllNotes()[0];
  const writing: ColumnItem[] = [
    ...(note
      ? [{ title: note.title, href: `/notes/${note.slug}`, desc: "What I work on day to day" }]
      : []),
    { title: "Changelog", href: "/changelog", desc: "Everything that changed on this site" },
  ];

  return (
    <div className="m-prose">
      <div className="appear m-photo-row" style={stagger(1)}>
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
          Node.js and PostgreSQL.
        </p>
      </div>

      <div className="appear pt-4" style={stagger(4)}>
        <p>
          Based in <a href="https://maps.google.com/?q=New+York,+NY">New York, NY</a>, I am a
          Software Development Engineer at{" "}
          <Link href="/notes/kennar-clinical-ai">Kennar Health</Link>.
        </p>
      </div>

      <div className="appear m-columns" style={stagger(5)}>
        <Column title="Building" items={BUILDING} />
        <Column title="Projects" items={PROJECTS} more={{ label: "Resume", href: "/resume" }} />
        <Column title="Writing" items={writing} more={{ label: "All notes", href: "/notes" }} last />
      </div>

      <div className="appear" style={stagger(6)}>
        <strong>Now</strong>
        <p className="pb-6">
          Building a clinical AI agent that lets doctors chat with a patient&apos;s full record, now
          live across multiple medical practices.
        </p>
        <div className="m-venn" aria-hidden>
          <span className="m-venn-label m-venn-label--top">Full-stack</span>
          <span className="m-venn-circle m-venn-circle--top" />
          <span className="m-venn-circle m-venn-circle--left" />
          <span className="m-venn-circle m-venn-circle--right" />
          <span className="m-venn-label m-venn-label--left">Agentic AI</span>
          <span className="m-venn-label m-venn-label--right">Clinical data</span>
        </div>
        <p className="pt-6">
          Most of my work sits where these meet: production apps, LLM tool calling, and messy
          patient records turned into clean data.
        </p>
        <p>
          Before Kennar I delivered a B2B inventory platform at Marvel Technologies, integrated
          Stripe payments at CareValidate, and built Node.js and AWS data pipelines at Quantiphi. I
          hold an M.S. in Applied Informatics from NYU Tandon.
        </p>
        <p>
          The full history is on my <Link href="/resume">resume</Link>, and a few things I built
          are below.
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
          .
        </p>
        <div className="m-reach">
          Reach out at <CopyEmailButton variant="inline" />
          <LocalTime />
        </div>
        <div className="m-thin">
          <PathTrainLine />
          <LastVisitLine />
        </div>
      </div>
    </div>
  );
}
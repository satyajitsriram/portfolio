import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AgentDiagram } from "@/components/agent-diagram";
import { SiteFooter } from "@/components/site-footer";
import { CASE_STUDIES, getCaseStudy } from "@/lib/projects";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Project" };
  return {
    title: study.name,
    description: study.summary,
    alternates: { canonical: `/projects/${study.slug}` },
    openGraph: { type: "article", title: study.name, description: study.summary },
  };
}

function stagger(n: number) {
  return { animationDelay: `${n * 0.08}s` } as const;
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = CASE_STUDIES.findIndex((c) => c.slug === study.slug);
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];

  return (
    <>
      <article className="m-prose">
        <div className="appear" style={stagger(0)}>
          <Link href="/projects" className="m-back">
            &#8592; Projects
          </Link>
        </div>

        <header className="appear" style={stagger(1)}>
          <h1 className="m-page-title">{study.name}</h1>
          <p className="m-role">{study.tagline}</p>
          <p className="m-meta">{study.meta}</p>
        </header>

        <div className="appear" style={stagger(2)}>
          {study.image ? (
            <figure className="cs-figure">
              <Image
                src={study.image.src}
                alt={study.image.alt}
                width={study.image.width}
                height={study.image.height}
                sizes="(max-width: 704px) 100vw, 656px"
                priority
              />
            </figure>
          ) : (
            <AgentDiagram />
          )}
        </div>

        <section className="appear" style={stagger(3)}>
          <h2 className="m-h2">Problem</h2>
          {study.problem.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>

        <section className="appear" style={stagger(4)}>
          <h2 className="m-h2">What I built</h2>
          <ul className="m-list">
            {study.built.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          {study.gallery?.map((g) => (
            <figure key={g.src} className="cs-figure">
              <Image src={g.src} alt={g.alt} width={g.width} height={g.height} sizes="(max-width: 704px) 100vw, 656px" />
            </figure>
          ))}
        </section>

        <section className="appear" style={stagger(5)}>
          <h2 className="m-h2">Stack</h2>
          <ul className="cs-stack" aria-label="Stack">
            {study.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        <section className="appear" style={stagger(6)}>
          {study.live ? (
            <p>
              Try it at{" "}
              <a href={study.live.href} target="_blank" rel="noreferrer">
                {study.live.label}
              </a>
              .
            </p>
          ) : null}
          {study.note ? (
            <p>
              More in the note <Link href={study.note.href}>{study.note.label}</Link>.
            </p>
          ) : null}
          <p className="m-next">
            Next: <Link href={`/projects/${next.slug}`}>{next.name}</Link>
          </p>
        </section>
      </article>
      <SiteFooter />
    </>
  );
}

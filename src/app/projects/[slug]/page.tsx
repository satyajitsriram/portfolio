import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FlowDiagram } from "@/components/agent-diagram";
import { SiteFooter } from "@/components/site-footer";
import { PAGE_COPY } from "@/content/site";
import { getAllCaseStudies, getCaseStudy, getCaseStudySlugs } from "@/lib/markdown";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) return {};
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
  const study = await getCaseStudy(slug);
  if (!study) notFound();

  const copy = PAGE_COPY.caseStudy;
  const all = getAllCaseStudies();
  const next = all[(all.findIndex((c) => c.slug === study.slug) + 1) % all.length];

  return (
    <>
      <article className="m-prose">
        <div className="appear" style={stagger(0)}>
          <Link href="/projects" className="m-back">
            &#8592; {copy.back}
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
          ) : study.diagram ? (
            <FlowDiagram diagram={study.diagram} />
          ) : null}
        </div>

        <div
          className="m-article cs-body appear"
          style={stagger(3)}
          dangerouslySetInnerHTML={{ __html: study.html }}
        />

        <section className="appear" style={stagger(4)}>
          <h2 className="m-h2">{copy.stack}</h2>
          <ul className="cs-stack" aria-label={copy.stack}>
            {study.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        <section className="appear" style={stagger(5)}>
          {study.live ? (
            <p>
              {copy.live}{" "}
              <a href={study.live.href} target="_blank" rel="noreferrer">
                {study.live.label}
              </a>
              .
            </p>
          ) : null}
          {study.note ? (
            <p>
              {copy.note} <Link href={study.note.href}>{study.note.label}</Link>.
            </p>
          ) : null}
          {next && next.slug !== study.slug ? (
            <p className="m-next">
              {copy.next} <Link href={`/projects/${next.slug}`}>{next.name}</Link>
            </p>
          ) : null}
        </section>
      </article>
      <SiteFooter />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import fs from "fs";
import path from "path";
import { Suspense } from "react";
import { CopyEmailButton } from "@/components/copy-email-button";
import { InlineMd } from "@/components/inline-md";
import { LastVisitLine } from "@/components/last-visit-line";
import { LocalTime } from "@/components/nyc-clock";
import { NowCard } from "@/components/now-card";
import { PathTrainLine } from "@/components/path-train-line";
import { RunningSection } from "@/components/running-section";
import { WeatherLine } from "@/components/weather-line";
import { WorkCard } from "@/components/work-card";
import { FEATURES } from "@/content/features";
import { HOME, PROFILE, type ColumnItem } from "@/content/site";
import { getAllNotes } from "@/lib/markdown";

function stagger(n: number) {
  return { animationDelay: `${n * 0.12}s` } as const;
}

function hasHeadshot() {
  return fs.existsSync(path.join(process.cwd(), "public", PROFILE.headshot.replace(/^\//, "")));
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
            <Link href={item.href} className="m-col-link">
              {item.title}
            </Link>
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
  const { columns, now, connect } = HOME;
  const writing: ColumnItem[] = getAllNotes()
    .slice(0, 2)
    .map((n) => ({ title: n.title, href: `/notes/${n.slug}`, desc: n.blurb ?? n.summary ?? "" }));
  const headshot = hasHeadshot();

  return (
    <div className="m-prose">
      <div className="appear m-photo-row" style={stagger(1)}>
        {headshot ? (
          <span className="m-photo m-photo--img">
            <Image src={PROFILE.headshot} alt={PROFILE.name} fill sizes="192px" priority />
          </span>
        ) : (
          <span className="m-photo" aria-hidden>
            <span>{PROFILE.monogram}</span>
          </span>
        )}
      </div>

      <div className="appear" style={stagger(2)}>
        <h1 className="m-name">
          <span className="chroma">
            {PROFILE.name}
            <span className="chroma-glow" aria-hidden>
              {PROFILE.name}
            </span>
          </span>
        </h1>
        <p className="m-role">{PROFILE.title}</p>
      </div>

      <div className="appear pt-2" style={stagger(3)}>
        <p>
          <InlineMd text={HOME.intro} />
        </p>
      </div>

      <div className="appear pt-4" style={stagger(4)}>
        <p>
          <InlineMd text={HOME.locationLine} />
        </p>
      </div>

      {FEATURES.running ? (
        <Suspense fallback={null}>
          <RunningSection style={stagger(5)} />
        </Suspense>
      ) : null}

      <div className="appear m-columns" style={stagger(5)}>
        <Column title={columns.building.title} items={columns.building.items} />
        <Column title={columns.projects.title} items={columns.projects.items} more={columns.projects.more} />
        <Column title={columns.writing.title} items={writing} more={columns.writing.more} last />
      </div>

      <div className="appear" style={stagger(6)}>
        <h2 className="m-section">{now.title}</h2>
        <p className="pb-6">
          <InlineMd text={now.lead} />
        </p>
        <div className="m-venn" aria-hidden>
          <span className="m-venn-label m-venn-label--top">{now.venn.top}</span>
          <span className="m-venn-circle m-venn-circle--top" />
          <span className="m-venn-circle m-venn-circle--left" />
          <span className="m-venn-circle m-venn-circle--right" />
          <span className="m-venn-label m-venn-label--left">{now.venn.left}</span>
          <span className="m-venn-label m-venn-label--right">{now.venn.right}</span>
        </div>
        {now.paragraphs.map((p, i) => (
          <p key={p} className={i === 0 ? "pt-6" : undefined}>
            <InlineMd text={p} />
          </p>
        ))}
        {FEATURES.spotify ? (
          <Suspense fallback={<WorkCard />}>
            <NowCard />
          </Suspense>
        ) : (
          <WorkCard />
        )}
      </div>

      <div className="appear" style={stagger(7)}>
        <h2 className="m-section">{connect.title}</h2>
        <p>
          <InlineMd text={connect.links} />
        </p>
        <div className="m-reach">
          {connect.reach} <CopyEmailButton variant="inline" />
          {FEATURES.localTime ? (
            <LocalTime label={connect.localTime}>
              {FEATURES.weather ? (
                <Suspense fallback={null}>
                  <WeatherLine />
                </Suspense>
              ) : null}
            </LocalTime>
          ) : null}
        </div>
        <div className="m-thin">
          {FEATURES.pathTrain ? <PathTrainLine copy={connect.path} /> : null}
          {FEATURES.lastVisit ? <LastVisitLine label={connect.lastVisit} /> : null}
        </div>
      </div>
    </div>
  );
}

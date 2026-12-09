"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { JobzyMock } from "@/components/jobzy-mock";

type Slide = {
  id: string;
  title: string;
  year: string;
  tag: string;
  lead: string;
  body: string;
  href: string;
  imageSrc?: string;
  mock?: boolean;
};

const slides: Slide[] = [
  {
    id: "subtext",
    title: "Subtext",
    year: "2025",
    tag: "Word game",
    lead: "Offline pass-and-play",
    body: "One player has a different secret word. Installs like an app.",
    href: "https://subtext-neon.vercel.app",
    imageSrc: "/screenshots/subtext-home.png",
  },
  {
    id: "jobzy",
    title: "Jobzy",
    year: "2025",
    tag: "Job tracker",
    lead: "Kanban for applications",
    body: "Drag-and-drop columns, CSV export, and custom themes.",
    href: "https://jobzyy.vercel.app",
    mock: true,
  },
];

export function WorkCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollTo = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[index] as HTMLElement | undefined;
    child?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    setActive(index);
  }, []);

  const onScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    Array.from(track.children).forEach((node, i) => {
      const el = node as HTMLElement;
      const elCenter = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(center - elCenter);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    setActive(best);
  }, []);

  return (
    <section className="work-carousel" aria-label="Featured projects">
      <div className="work-carousel__header">
        <h2 className="section-kicker">Selected work</h2>
        <div className="work-carousel__nav">
          <button
            type="button"
            className="carousel-arrow"
            aria-label="Previous project"
            onClick={() => scrollTo(Math.max(0, active - 1))}
            disabled={active === 0}
          >
            ←
          </button>
          <button
            type="button"
            className="carousel-arrow"
            aria-label="Next project"
            onClick={() => scrollTo(Math.min(slides.length - 1, active + 1))}
            disabled={active === slides.length - 1}
          >
            →
          </button>
        </div>
      </div>

      <div className="work-carousel__track-wrap">
        <div className="work-carousel__track" ref={trackRef} onScroll={onScroll}>
          {slides.map((slide) => (
            <article key={slide.id} className="work-carousel__slide">
              <a
                href={slide.href}
                target="_blank"
                rel="noreferrer"
                className="work-carousel__media group"
              >
                {slide.imageSrc ? (
                  <Image
                    src={slide.imageSrc}
                    alt=""
                    width={1400}
                    height={880}
                    className="work-carousel__image"
                  />
                ) : (
                  <JobzyMock />
                )}
                <span className="work-carousel__media-shade" />
              </a>
              <WorkCarouselCaption slide={slide} />
            </article>
          ))}
        </div>
      </div>

      <div className="work-carousel__dots" role="tablist" aria-label="Choose project">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={`work-carousel__dot ${i === active ? "is-active" : ""}`}
            onClick={() => scrollTo(i)}
          >
            <span className="sr-only">{slide.title}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function WorkCarouselCaption({ slide }: { slide: Slide }) {
  return (
    <div className="work-carousel__caption">
      <div className="work-carousel__caption-top">
        <p className="work-carousel__tag">{slide.tag}</p>
        <p className="work-carousel__year">{slide.year}</p>
      </div>
      <h3 className="work-carousel__title">
        <a href={slide.href} className="work-carousel__title-link" target="_blank" rel="noreferrer">
          {slide.title}
        </a>
      </h3>
      <p className="work-carousel__desc">
        <span className="work-carousel__lead">{slide.lead}</span> {slide.body}
      </p>
    </div>
  );
}
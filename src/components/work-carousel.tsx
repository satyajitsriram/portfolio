"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";

type Slide = {
  id: string;
  project: string;
  url: string;
  href: string;
  imageSrc: string;
  alt: string;
  lead: string;
  body: string;
};

const slides: Slide[] = [
  {
    id: "subtext-home",
    project: "Subtext",
    url: "subtext-neon.vercel.app",
    href: "https://subtext-neon.vercel.app",
    imageSrc: "/screenshots/subtext-desktop-home.png",
    alt: "Subtext start screen",
    lead: "Subtext.",
    body: "A pass-and-play word game where one player has a different secret word.",
  },
  {
    id: "subtext-setup",
    project: "Subtext",
    url: "subtext-neon.vercel.app",
    href: "https://subtext-neon.vercel.app",
    imageSrc: "/screenshots/subtext-desktop-setup.png",
    alt: "Subtext game setup screen with role counts",
    lead: "Game setup.",
    body: "Works offline and installs like an app. Built with Next.js, TypeScript and Tailwind.",
  },
  {
    id: "jobzy-board",
    project: "Jobzy",
    url: "jobzyy.vercel.app",
    href: "https://jobzyy.vercel.app",
    imageSrc: "/screenshots/jobzy-desktop-board.png",
    alt: "Jobzy kanban job board",
    lead: "Jobzy.",
    body: "A React and TypeScript kanban for job applications with drag-and-drop, CSV exports and theming.",
  },
];

export function WorkCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [active, setActive] = useState(0);

  const goTo = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(slides.length - 1, index));
    const child = track.children[clamped] as HTMLElement | undefined;
    if (child) track.scrollTo({ left: child.offsetLeft - track.offsetLeft, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const width = (track.children[0] as HTMLElement | undefined)?.offsetWidth ?? 1;
      setActive(Math.round(track.scrollLeft / (width + 16)));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !trackRef.current) return;
    drag.current = { x: e.clientX, left: trackRef.current.scrollLeft, moved: false };
    trackRef.current.classList.add("is-dragging");
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current || !trackRef.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    trackRef.current.scrollLeft = drag.current.left - dx;
  };

  const endDrag = () => {
    if (!drag.current || !trackRef.current) return;
    const track = trackRef.current;
    track.classList.remove("is-dragging");
    const width = (track.children[0] as HTMLElement | undefined)?.offsetWidth ?? 1;
    goTo(Math.round(track.scrollLeft / (width + 16)));
    window.setTimeout(() => {
      drag.current = null;
    }, 0);
  };

  const slide = slides[active] ?? slides[0];

  return (
    <div className="carousel" aria-roledescription="carousel" aria-label="Project screenshots">
      <div
        ref={trackRef}
        className="carousel-track"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
      >
        {slides.map((s, i) => (
          <figure
            key={s.id}
            className="carousel-slide"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
          >
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="browser-frame"
              draggable={false}
              onClick={(e) => {
                if (drag.current?.moved) e.preventDefault();
              }}
            >
              <span className="browser-frame__bar" aria-hidden>
                <span className="browser-frame__dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="browser-frame__url">{s.url}</span>
              </span>
              <span className="browser-frame__viewport">
                <Image
                  src={s.imageSrc}
                  alt={s.alt}
                  fill
                  sizes="(max-width: 768px) 92vw, 680px"
                  className="browser-frame__image"
                  draggable={false}
                  priority={i === 0}
                />
              </span>
            </a>
          </figure>
        ))}
      </div>

      <div className="carousel-footer">
        <p className="carousel-caption" key={slide.id}>
          <span className="carousel-caption__lead">{slide.lead}</span> {slide.body}
        </p>
        <div className="carousel-controls">
          <span className="carousel-count" aria-live="polite">
            {active + 1} / {slides.length}
          </span>
          <button
            type="button"
            className="carousel-arrow"
            aria-label="Previous screenshot"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
          >
            <Arrow dir="left" />
          </button>
          <button
            type="button"
            className="carousel-arrow"
            aria-label="Next screenshot"
            onClick={() => goTo(active + 1)}
            disabled={active === slides.length - 1}
          >
            <Arrow dir="right" />
          </button>
        </div>
      </div>
    </div>
  );
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d={dir === "left" ? "M10 3L5 8l5 5" : "M6 3l5 5-5 5"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
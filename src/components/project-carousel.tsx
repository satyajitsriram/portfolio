"use client";

import Image from "next/image";
import { useState } from "react";

type Slide = {
  id: string;
  title: string;
  caption: string;
  href: string;
  imageSrc?: string;
  placeholder?: boolean;
};

const slides: Slide[] = [
  {
    id: "jobzy",
    title: "Jobzy",
    caption:
      "Kanban job application tracker with drag-and-drop, persistent CRUD, CSV exports, and theming. React, TypeScript, Zustand, Tailwind CSS.",
    href: "https://jobzyy.vercel.app",
    placeholder: true,
  },
  {
    id: "subtext",
    title: "Subtext",
    caption:
      "Pass-and-play word game where one player has a different secret word. Works offline and installs like an app. Next.js, TypeScript, Tailwind.",
    href: "https://subtext-neon.vercel.app",
    imageSrc: "/screenshots/subtext-home.png",
  },
];

export function ProjectCarousel() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  return (
    <div className="carousel">
      <div className="carousel__frame">
        {slide.imageSrc ? (
          <Image
            src={slide.imageSrc}
            alt={`${slide.title} screenshot`}
            width={1200}
            height={750}
            className="carousel__image"
            priority={index === 1}
          />
        ) : (
          <div className="carousel__placeholder" data-placeholder="Jobzy screenshot">
            Screenshot placeholder: Jobzy
          </div>
        )}
      </div>
      <figcaption className="carousel__caption">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p>
            <span className="font-medium text-foreground">{slide.title}.</span> {slide.caption}{" "}
            <a href={slide.href} className="link-underline" target="_blank" rel="noreferrer">
              Live demo
            </a>
          </p>
          <div className="flex gap-1">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                className={`carousel__dot ${i === index ? "is-active" : ""}`}
                aria-label={`Show ${s.title}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </div>
      </figcaption>
    </div>
  );
}
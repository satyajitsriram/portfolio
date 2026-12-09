"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const items = [
  {
    title: "Subtext",
    subtitle: "Pass-and-play word game",
    detail: "Works offline, installs like an app",
    href: "https://subtext-neon.vercel.app",
    url: "subtext-neon.vercel.app",
    caseStudy: "/projects/subtext",
    image: "/screenshots/subtext-desktop-home.png",
  },
  {
    title: "Jobzy",
    subtitle: "Kanban job application tracker",
    detail: "React, Zustand, dnd-kit",
    href: "https://jobzyy.vercel.app",
    url: "jobzyy.vercel.app",
    caseStudy: "/projects/jobzy",
    image: "/screenshots/jobzy-desktop-board.png",
  },
];

export function WorkCard() {
  const [index, setIndex] = useState(0);
  const item = items[index];

  return (
    <div className="m-widget not-prose">
      <a
        href={item.href}
        target="_blank"
        rel="noreferrer"
        className="m-widget-card"
        key={item.title}
        aria-label={`${item.title}, live demo at ${item.url}`}
      >
        <span className="m-widget-art">
          <Image src={item.image} alt="" fill sizes="64px" className="object-cover object-top" />
        </span>
        <span className="m-widget-text">
          <span className="m-widget-title">{item.title}</span>
          <span className="m-widget-sub">{item.subtitle}</span>
          <span className="m-widget-detail">{item.detail}</span>
        </span>
      </a>
      <div className="m-widget-foot">
        <span className="m-widget-dot" aria-hidden />
        <span>
          Live at{" "}
          <a href={item.href} target="_blank" rel="noreferrer" className="m-widget-foot-link">
            {item.url}
          </a>
          <span aria-hidden> · </span>
          <Link href={item.caseStudy} className="m-widget-foot-link">
            Case study
          </Link>
        </span>
        <span className="m-widget-nav">
          {items.map((it, i) => (
            <button
              key={it.title}
              type="button"
              aria-label={`Show ${it.title}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            />
          ))}
        </span>
      </div>
    </div>
  );
}
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LABELS, SHOWCASE } from "@/content/site";

export function WorkCard() {
  const [index, setIndex] = useState(0);
  const item = SHOWCASE[index];

  return (
    <div className="m-widget not-prose">
      <a
        href={item.href}
        target="_blank"
        rel="noreferrer"
        className="m-widget-card"
        key={item.title}
        aria-label={`${item.title}, ${item.url}`}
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
          {LABELS.liveAt}{" "}
          <a href={item.href} target="_blank" rel="noreferrer" className="m-widget-foot-link">
            {item.url}
          </a>
          <span aria-hidden> · </span>
          <Link href={item.caseStudy} className="m-widget-foot-link">
            {LABELS.caseStudy}
          </Link>
        </span>
        <span className="m-widget-nav">
          {SHOWCASE.map((it, i) => (
            <button
              key={it.title}
              type="button"
              aria-label={it.title}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            />
          ))}
        </span>
      </div>
    </div>
  );
}

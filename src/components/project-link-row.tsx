"use client";

type ProjectLinkRowProps = {
  name: string;
  descriptor: string;
  href: string;
  blurb?: string;
};

export function ProjectLinkRow({ name, descriptor, href, blurb }: ProjectLinkRowProps) {
  return (
    <li className="project-link-row group">
      <a href={href} target="_blank" rel="noreferrer" className="project-link-row__anchor">
        <span className="project-link-row__gutter" aria-hidden>
          ↗
        </span>
        <span className="project-link-row__main">
          <span className="project-link-row__name">{name}</span>
          <span className="project-link-row__descriptor">{descriptor}</span>
        </span>
      </a>
      {blurb ? <p className="project-link-row__blurb">{blurb}</p> : null}
    </li>
  );
}
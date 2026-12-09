import type { CaseStudyMeta } from "@/lib/markdown";

export function FlowDiagram({ diagram }: { diagram: NonNullable<CaseStudyMeta["diagram"]> }) {
  return (
    <figure className="cs-figure cs-diagram">
      <div className="cs-diagram-rows">
        {diagram.rows.map((row) => (
          <div key={row.label} className="cs-diagram-row">
            <span className="cs-diagram-label">{row.label}</span>
            {row.steps.map((step, i) => (
              <span key={step} className="cs-diagram-step-wrap">
                {i > 0 ? (
                  <span className="cs-diagram-arrow" aria-hidden>
                    &#8594;
                  </span>
                ) : null}
                <span className="cs-diagram-step">{step}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      {diagram.caption ? <figcaption>{diagram.caption}</figcaption> : null}
    </figure>
  );
}

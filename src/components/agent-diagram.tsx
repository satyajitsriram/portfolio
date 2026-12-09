const ROWS = [
  {
    label: "Ingest",
    steps: ["EHR and FHIR documents", "Normalize, dedupe", "Redis index"],
  },
  {
    label: "Ask",
    steps: ["Doctor's question", "LLM router", "Scoped tools"],
  },
  {
    label: "Answer",
    steps: ["Validated citations", "Egress guard", "Cited answer"],
  },
];

export function AgentDiagram() {
  return (
    <figure className="cs-figure cs-diagram">
      <div className="cs-diagram-rows">
        {ROWS.map((row) => (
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
      <figcaption>
        Product screens are private to the practices, so this diagram shows the flow instead.
      </figcaption>
    </figure>
  );
}

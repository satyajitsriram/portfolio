export function StubLine({ label }: { label: string }) {
  return (
    <p className="stub text-xs text-muted">
      <span className="stub__tag">Phase 3+</span> {label}
    </p>
  );
}

export function LastVisitCityStub() {
  return <StubLine label="Last visit city: placeholder" />;
}

export function PathTrainStub() {
  return <StubLine label="Next PATH train from Journal Square: placeholder" />;
}

export function SpotifyStub() {
  return <StubLine label="Spotify last played: placeholder" />;
}

export function LastDeployedFooterStub() {
  return <StubLine label="Last deployed: placeholder" />;
}

export function SkimToggleStub() {
  return (
    <div className="stub border border-dashed border-border/80 px-3 py-2 text-xs text-muted">
      Skim mode toggle (placeholder)
    </div>
  );
}

export function CurrentlyBuildingCardStub() {
  return (
    <section
      aria-label="Currently building placeholder"
      className="stub currently-building border border-dashed border-border/80 p-4"
    >
      <p className="text-xs uppercase tracking-[0.14em] text-muted">Currently building</p>
      <p className="mt-2 text-sm text-muted">Card content arrives in a later phase.</p>
    </section>
  );
}

export function NowSectionStub() {
  return (
    <section id="now" aria-label="Now placeholder" className="stub mt-10 border-t border-border pt-8">
      <h2 className="section-label">Now</h2>
      <p className="mt-3 text-sm text-muted">Live activity feed placeholder for a later phase.</p>
    </section>
  );
}
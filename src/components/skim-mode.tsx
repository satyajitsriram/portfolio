"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { CopyEmailButton } from "@/components/copy-email-button";
import { CompanyChip } from "@/components/company-chip";
import { PROJECTS, SITE } from "@/lib/site";
import { RESUME, TOP_SKILLS } from "@/lib/resume";

const STORAGE_KEY = "portfolio-skim-mode";

type SkimContextValue = {
  skimActive: boolean;
  toggleSkim: () => void;
};

const SkimContext = createContext<SkimContextValue | null>(null);

const skimListeners = new Set<() => void>();

function subscribeStorage(onStoreChange: () => void) {
  skimListeners.add(onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    skimListeners.delete(onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function notifySkimChange() {
  skimListeners.forEach((listener) => listener());
}

function getSkimSnapshot() {
  return localStorage.getItem(STORAGE_KEY) === "on";
}

function getSkimServerSnapshot() {
  return false;
}

export function SkimProvider({ children }: { children: ReactNode }) {
  const skimActive = useSyncExternalStore(subscribeStorage, getSkimSnapshot, getSkimServerSnapshot);

  const toggleSkim = useCallback(() => {
    const next = localStorage.getItem(STORAGE_KEY) !== "on";
    localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
    notifySkimChange();
  }, []);

  return (
    <SkimContext.Provider value={{ skimActive, toggleSkim }}>{children}</SkimContext.Provider>
  );
}

export function SkimGate({ children }: { children: ReactNode }) {
  const ctx = useContext(SkimContext);
  if (ctx?.skimActive) {
    return <SkimView onExit={ctx.toggleSkim} />;
  }
  return <>{children}</>;
}

export function SkimToggle() {
  const ctx = useContext(SkimContext);
  if (!ctx) return null;

  return (
    <button
      type="button"
      className="btn-ghost"
      onClick={ctx.toggleSkim}
      aria-pressed={ctx.skimActive}
    >
      {ctx.skimActive ? "Full view" : "Skim"}
    </button>
  );
}

function SkimView({ onExit }: { onExit: () => void }) {
  const projects = PROJECTS.slice(0, 3);

  return (
    <div className="skim-view">
      <p className="eyebrow">Ten second skim</p>
      <h1 className="hero-name">{SITE.name}</h1>
      <p className="hero-lead">
        Software Development Engineer at <CompanyChip id="kennar" />
      </p>
      <p className="hero-sub">{RESUME.headline}</p>
      <div className="skim-grid">
        <section>
          <h2 className="col-title">Top skills</h2>
          <p className="col-item-desc">{TOP_SKILLS.join(" · ")}</p>
        </section>
        <section>
          <h2 className="col-title">Projects</h2>
          <ul className="col-list">
            {projects.map((project) => (
              <li key={project.id}>
                <a href={project.href} className="writing-row" target="_blank" rel="noreferrer">
                  <span className="col-item-title">{project.name}</span>
                  <span className="col-item-desc">{project.descriptor}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <div className="hero-actions">
        <CopyEmailButton variant="primary" />
        <span className="meta-line">{SITE.email}</span>
        <button type="button" onClick={onExit} className="btn-ghost">
          Full view
        </button>
      </div>
    </div>
  );
}
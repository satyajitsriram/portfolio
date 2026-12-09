"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { CopyEmailButton } from "@/components/copy-email-button";
import { COMPANIES, PROJECTS, SITE } from "@/lib/site";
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
      <p className="section-kicker">Ten second skim</p>
      <h1 className="intro-name">{SITE.name}</h1>
      <p className="intro-role">{RESUME.headline}</p>
      <p className="intro-summary mt-4">
        Software Development Engineer at {COMPANIES.kennar.name}, building clinical AI over patient
        records in production.
      </p>
      <div className="mt-8">
        <h2 className="column-heading">Skills</h2>
        <p className="column-body">{TOP_SKILLS.join(" · ")}</p>
      </div>
      <div className="mt-8">
        <h2 className="column-heading">Projects</h2>
        <ul className="project-list mt-2">
          {projects.map((project) => (
            <li key={project.id}>
              <a href={project.href} className="writing-link" target="_blank" rel="noreferrer">
                {project.name}
              </a>
              <p className="project-link-row__blurb">{project.blurb}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="intro-actions mt-8">
        <CopyEmailButton />
        <button type="button" onClick={onExit} className="btn-ghost">
          Full view
        </button>
      </div>
    </div>
  );
}
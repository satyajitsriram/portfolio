"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { CopyEmailButton } from "@/components/copy-email-button";
import { EXPERIENCE, COMPANIES, SITE } from "@/lib/site";
import { RESUME, TOP_SKILLS } from "@/lib/resume";

const STORAGE_KEY = "portfolio-skim-mode";
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

function urlSkim() {
  const value = new URLSearchParams(window.location.search).get("skim");
  return value !== null && value !== "0" && value !== "false";
}

function getSnapshot() {
  return urlSkim() || localStorage.getItem(STORAGE_KEY) === "on";
}

const getServerSnapshot = () => false;

function notify() {
  listeners.forEach((l) => l());
}

type SkimContextValue = { skimActive: boolean; setSkim: (on: boolean) => void };

const SkimContext = createContext<SkimContextValue>({ skimActive: false, setSkim: () => {} });

export function useSkim() {
  return useContext(SkimContext);
}

export function SkimProvider({ children }: { children: ReactNode }) {
  const skimActive = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setSkim = useCallback((on: boolean) => {
    localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
    const url = new URL(window.location.href);
    if (!on && url.searchParams.has("skim")) {
      url.searchParams.delete("skim");
      window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    }
    notify();
  }, []);

  return <SkimContext.Provider value={{ skimActive, setSkim }}>{children}</SkimContext.Provider>;
}

export function SkimGate({ children }: { children: ReactNode }) {
  const { skimActive, setSkim } = useSkim();

  useEffect(() => {
    if (skimActive) window.scrollTo({ top: 0 });
  }, [skimActive]);

  if (skimActive) return <SkimView onExit={() => setSkim(false)} />;
  return <>{children}</>;
}

export function SkimToggle() {
  const { skimActive, setSkim } = useSkim();
  const pathname = usePathname();
  const router = useRouter();
  const onHome = pathname === "/";
  return (
    <button
      type="button"
      onClick={() => {
        setSkim(onHome ? !skimActive : true);
        if (!onHome) router.push("/");
      }}
      aria-pressed={onHome && skimActive}
      title="A 10 second view for recruiters"
    >
      {onHome && skimActive ? "Full view" : "Skim"}
    </button>
  );
}

const WINS = [
  "Architected and led a clinical AI agent (Python, Django, Azure OpenAI) that lets doctors chat with a patient's full record, live across multiple medical practices.",
  "Raised retrieval recall from 72% to 100% with 75% fewer model calls via deterministic search over a Redis index; made indexing 11-15x faster with prompt caching.",
  "Delivered a B2B inventory platform (React, FastAPI, PostgreSQL) at Marvel Technologies, eliminating 40% of manual inventory operations.",
];

function SkimView({ onExit }: { onExit: () => void }) {
  const ms = RESUME.education[0];

  return (
    <div className="m-prose skim">
      <div className="appear">
        <p className="m-col-title">10 second view</p>
        <strong className="m-name">{SITE.name}</strong>
        <p className="m-role">Software Development Engineer at Kennar Health · New York, NY</p>
        <p>
          Software engineer with 3+ years building production full-stack apps and agentic AI
          systems.
        </p>
      </div>

      <div className="appear" style={{ animationDelay: "0.08s" }}>
        <h2 className="m-h2">Stack</h2>
        <ul className="cs-stack">
          {TOP_SKILLS.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>

      <div className="appear" style={{ animationDelay: "0.16s" }}>
        <h2 className="m-h2">Top wins</h2>
        <ol className="m-list skim-wins">
          {WINS.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ol>
      </div>

      <div className="appear" style={{ animationDelay: "0.24s" }}>
        <h2 className="m-h2">Experience</h2>
        <ul className="m-xp">
          {EXPERIENCE.map((x) => (
            <li key={x.company}>
              <span className="m-xp-company">{COMPANIES[x.company].shortName}</span>
              <span className="m-xp-role">{x.role}</span>
              <span className="m-xp-dates">{x.dates}</span>
            </li>
          ))}
        </ul>
        <p className="skim-edu">
          M.S. Applied Informatics, NYU Tandon, {ms.date}. GPA 3.95 / 4.00.
        </p>
      </div>

      <div className="appear skim-actions" style={{ animationDelay: "0.32s" }}>
        <a href="/resume.pdf" download="Satyajit-Sriram-Resume.pdf" className="skim-primary">
          Download resume (PDF)
        </a>
        <CopyEmailButton variant="inline" label="Copy email" />
        <a href={SITE.linkedIn} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <Link href="/projects">Projects</Link>
        <button type="button" className="m-link-btn" onClick={onExit}>
          Full view
        </button>
      </div>
    </div>
  );
}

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
import { FEATURES } from "@/content/features";
import { EXPERIENCE, LABELS, PAGE_COPY, PROFILE, SKIM } from "@/content/site";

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
  if (!FEATURES.skim) return false;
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
      {onHome && skimActive ? LABELS.fullView : LABELS.skim}
    </button>
  );
}

function SkimView({ onExit }: { onExit: () => void }) {
  const { resume } = PAGE_COPY;

  return (
    <div className="m-prose skim">
      <div className="appear">
        <p className="m-col-title">{SKIM.eyebrow}</p>
        <h1 className="m-name">{PROFILE.name}</h1>
        <p className="m-role">{SKIM.role}</p>
        <p>{SKIM.summary}</p>
      </div>

      <div className="appear" style={{ animationDelay: "0.08s" }}>
        <h2 className="m-h2">{SKIM.stackTitle}</h2>
        <ul className="cs-stack">
          {SKIM.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>

      <div className="appear" style={{ animationDelay: "0.16s" }}>
        <h2 className="m-h2">{SKIM.winsTitle}</h2>
        <ol className="m-list skim-wins">
          {SKIM.wins.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ol>
      </div>

      <div className="appear" style={{ animationDelay: "0.24s" }}>
        <h2 className="m-h2">{SKIM.experienceTitle}</h2>
        <ul className="m-xp">
          {EXPERIENCE.map((x) => (
            <li key={x.company}>
              <span className="m-xp-company">{x.company}</span>
              <span className="m-xp-role">{x.role}</span>
              <span className="m-xp-dates">{x.dates}</span>
            </li>
          ))}
        </ul>
        <p className="skim-edu">{SKIM.education}</p>
      </div>

      <div className="appear skim-actions" style={{ animationDelay: "0.32s" }}>
        <a href={resume.pdf} download={resume.pdfName} className="skim-primary">
          {SKIM.download}
        </a>
        <CopyEmailButton variant="inline" label={LABELS.copyEmail} />
        <a href={PROFILE.linkedIn} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <Link href="/projects">{PAGE_COPY.projects.title}</Link>
        <button type="button" className="m-link-btn" onClick={onExit}>
          {SKIM.exit}
        </button>
      </div>
    </div>
  );
}

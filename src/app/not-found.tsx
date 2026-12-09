import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";

export default function NotFound() {
  return (
    <>
      <div className="mx-auto flex min-h-[55vh] max-w-3xl flex-col justify-center px-5 py-16">
        <p className="section-label">404</p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight">This page is not here.</h1>
        <p className="mt-4 max-w-md text-muted">
          The link may be stale, or the route is still on the roadmap. Try the command menu with{" "}
          <kbd className="kbd">⌘K</kbd> or head home.
        </p>
        <p className="mt-8">
          <Link href="/" className="link-underline">
            Back to home
          </Link>
        </p>
      </div>
      <SiteFooter />
    </>
  );
}
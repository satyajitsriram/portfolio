import { HomePage } from "@/components/home-page";
import { SiteFooter } from "@/components/site-footer";
import { SkimGate } from "@/components/skim-mode";

export default function Page() {
  return (
    <>
      <SkimGate>
        <HomePage />
      </SkimGate>
      <SiteFooter />
    </>
  );
}
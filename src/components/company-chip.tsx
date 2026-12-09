import Image from "next/image";
import { COMPANIES, type CompanyId } from "@/lib/site";

export function CompanyLogo({ id, size = 16 }: { id: CompanyId; size?: number }) {
  const company = COMPANIES[id];
  if (company.logo) {
    return (
      <Image
        src={company.logo}
        alt=""
        width={size}
        height={size}
        className="company-logo"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <span
      className="company-logo company-logo--mono"
      style={{ width: size, height: size, backgroundColor: company.hue }}
      aria-hidden
    >
      {company.monogram}
    </span>
  );
}

export function CompanyChip({ id, trail }: { id: CompanyId; trail?: string }) {
  const company = COMPANIES[id];
  const chip = (
    <span className="company-chip" title={company.name}>
      <CompanyLogo id={id} />
      <span>{company.shortName}</span>
    </span>
  );
  if (!trail) return chip;
  return (
    <span className="whitespace-nowrap">
      {chip}
      {trail}
    </span>
  );
}
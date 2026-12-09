import { COMPANIES, type CompanyId } from "@/lib/site";

type CompanyMarkProps = {
  id: CompanyId;
  className?: string;
};

export function CompanyMark({ id, className = "" }: CompanyMarkProps) {
  const company = COMPANIES[id];
  return (
    <span
      className={`company-mark inline-flex items-center gap-1.5 align-middle whitespace-nowrap ${className}`}
      title={company.name}
    >
      <span
        className="company-mark__glyph font-mono text-[10px] font-semibold leading-none tracking-tight"
        style={{ backgroundColor: `${company.hue}22`, color: company.hue }}
        aria-hidden
      >
        {company.monogram}
      </span>
      <span className="company-mark__name">{company.name}</span>
    </span>
  );
}
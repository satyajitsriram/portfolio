"use client";

import Image from "next/image";
import { useState } from "react";
import { COMPANIES, type CompanyId } from "@/lib/site";

type CompanyChipProps = {
  id: CompanyId;
  className?: string;
};

export function CompanyChip({ id, className = "" }: CompanyChipProps) {
  const company = COMPANIES[id];
  const [logoFailed, setLogoFailed] = useState(false);
  const favicon = company.domain
    ? `https://www.google.com/s2/favicons?domain=${company.domain}&sz=64`
    : null;

  return (
    <span className={`company-chip ${className}`.trim()} title={company.name}>
      {favicon && !logoFailed ? (
        <Image
          src={favicon}
          alt=""
          width={16}
          height={16}
          className="company-chip__logo"
          onError={() => setLogoFailed(true)}
        />
      ) : (
        <span
          className="company-chip__mono"
          style={{ backgroundColor: `${company.hue}18`, color: company.hue }}
          aria-hidden
        >
          {company.monogram.slice(0, 2)}
        </span>
      )}
      <span className="company-chip__label">{company.shortName}</span>
    </span>
  );
}
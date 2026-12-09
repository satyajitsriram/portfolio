import { type ReactNode } from "react";

type FadeInProps = {
  children: ReactNode;
  delayMs?: number;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
  id?: string;
};

export function FadeIn({
  children,
  delayMs = 0,
  className = "",
  as: Tag = "div",
  id,
}: FadeInProps) {
  return (
    <Tag
      id={id}
      className={`fade-in-up ${className}`.trim()}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {children}
    </Tag>
  );
}
type ProseProps = {
  html: string;
  className?: string;
};

export function Prose({ html, className = "" }: ProseProps) {
  return (
    <article
      className={`prose-content ${className}`.trim()}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
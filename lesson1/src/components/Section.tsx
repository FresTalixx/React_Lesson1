import type { SectionProps } from "../types";

export const Section = ({
  title,
  children,
  footer,
  className,
}: SectionProps) => {
  return (
    <section className={className}>
      <h2 className="section-title">{title}</h2>
      {children}
      {footer && <footer>{footer}</footer>}
    </section>
  );
};

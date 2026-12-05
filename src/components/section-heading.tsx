import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  number,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  number?: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div className="section-heading-copy">
        <div className="eyebrow-row">
          {number && <span className="section-number">{number}</span>}
          <span className="eyebrow">{eyebrow}</span>
        </div>
        <h2 className="section-title">{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {children && <div className="section-heading-action">{children}</div>}
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
  number,
}: {
  eyebrow: string;
  title: string;
  description: string;
  number: string;
}) {
  return (
    <section className="page-intro container">
      <div className="eyebrow-row">
        <span className="section-number">{number}</span>
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h1 className="page-title">{title}</h1>
      <p className="page-intro-description">{description}</p>
      <span className="intro-rule" aria-hidden="true" />
    </section>
  );
}
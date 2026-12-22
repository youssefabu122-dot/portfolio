import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  /** Extra content under the heading, such as a photo. */
  aside?: ReactNode;
  children: ReactNode;
}

/** Two-column section: the heading stays in view on the left while the content scrolls. */
export function Section({ id, title, intro, aside, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-20 md:py-28">
      <div className={`shell grid gap-10 lg:grid-cols-12 lg:gap-8 ${aside ? "md:grid-cols-12 md:gap-8" : ""}`}>
        <Reveal className={`lg:col-span-4 ${aside ? "md:col-span-5" : ""}`}>
          <div className="lg:sticky lg:top-28">
            <SectionTitle id={`${id}-title`}>{title}</SectionTitle>
            {intro && <p className="mt-4 max-w-sm text-muted">{intro}</p>}
            {aside}
          </div>
        </Reveal>
        <div className={`lg:col-span-8 ${aside ? "md:col-span-7" : ""}`}>{children}</div>
      </div>
    </section>
  );
}

export function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="text-4xl leading-[1.1] font-bold tracking-[-0.03em] md:text-5xl">
      {children}
    </h2>
  );
}

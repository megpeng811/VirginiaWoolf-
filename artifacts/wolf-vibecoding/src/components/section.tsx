import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={[
        "scroll-mt-24 py-20 md:py-32 border-t border-foreground/10",
        className ?? "",
      ].join(" ")}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
              {eyebrow}
            </p>
          )}
          <h2 className="font-serif text-4xl md:text-6xl font-medium leading-[1.1] tracking-tight">
            {title}
          </h2>
          {description && (
            <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {children && <div className="mt-12 md:mt-16">{children}</div>}
      </div>
    </section>
  );
}

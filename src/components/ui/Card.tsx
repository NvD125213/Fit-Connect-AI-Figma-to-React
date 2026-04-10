import type { ReactNode } from "react";

export interface CardProps {
  children?: ReactNode;
  className?: string;
  title?: string;
  description?: string;
  icon?: ReactNode;
}

export function Card({
  children,
  className = "",
  title,
  description,
  icon,
}: CardProps) {
  return (
    <article
      className={`rounded-2xl border border-fit-border bg-fit-surface/90 p-6 shadow-card backdrop-blur-sm transition hover:border-fit-border/80 hover:shadow-glow sm:p-8 ${className}`}
    >
      {icon ? (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-fit-primary-muted text-fit-primary">
          {icon}
        </div>
      ) : null}
      {title || description ? (
        <header className="mb-4">
          {title ? (
            <h3 className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
              {title}
            </h3>
          ) : null}
          {description ? (
            <p className="mt-2 text-sm leading-relaxed text-fit-muted">
              {description}
            </p>
          ) : null}
        </header>
      ) : null}
      {children}
    </article>
  );
}

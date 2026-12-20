import type { ReactNode } from "react";

export function AuthCard({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div>
      <div className="rounded-[24px] border-2 border-line bg-surface p-6 shadow-cartoon-lg sm:p-8">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink">{title}</h1>
        {subtitle ? <p className="mt-1.5 text-muted">{subtitle}</p> : null}
        <div className="mt-6">{children}</div>
      </div>
      {footer ? <div className="mt-6 text-center text-sm text-ink">{footer}</div> : null}
    </div>
  );
}

export function OrDivider() {
  return (
    <div className="my-5 flex items-center gap-3 text-sm font-semibold text-muted" role="separator">
      <span className="h-0.5 flex-1 rounded bg-ink/15" />
      ou
      <span className="h-0.5 flex-1 rounded bg-ink/15" />
    </div>
  );
}

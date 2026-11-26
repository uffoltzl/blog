import type { ReactNode } from "react";

/**
 * The top of a sub-page, on the same grid as the bands below it: the count or
 * date sits in the margin, the title and lede in the reading column.
 */
export function PageIntro({
  margin,
  title,
  children,
}: {
  margin?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="grid gap-x-10 gap-y-3 py-12 md:grid-cols-[8.5rem_minmax(0,1fr)] md:py-16">
      <p className="text-sm text-muted">{margin}</p>
      <div>
        <h1 className="font-display text-4xl leading-[1.15]">{title}</h1>
        {children ? (
          <div className="mt-4 max-w-[58ch] space-y-4 leading-relaxed text-foreground/85">
            {children}
          </div>
        ) : null}
      </div>
    </header>
  );
}

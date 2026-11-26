import Link from "next/link";
import type { ReactNode } from "react";

/**
 * A page band: the name of the section sits in the left margin, the content in
 * the single reading column. The margin carries the structure, so nothing in
 * the content column needs an eyebrow or a heading of its own.
 */
export function Band({
  title,
  meta,
  more,
  children,
}: {
  title: string;
  meta?: string;
  more?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <section className="grid gap-x-10 gap-y-6 border-t border-rule py-12 md:grid-cols-[8.5rem_minmax(0,1fr)] md:py-16">
      <div className="md:sticky md:top-10 md:self-start">
        <h2 className="font-display text-2xl leading-tight">{title}</h2>
        {meta ? <p className="mt-1 text-sm text-muted">{meta}</p> : null}
        {more ? (
          <Link href={more.href} className="link mt-3 inline-block text-sm">
            {more.label}
          </Link>
        ) : null}
      </div>
      <div>{children}</div>
    </section>
  );
}

/**
 * Every item inside a band wears this: the rule lives on the item, not on a
 * wrapper, so first/last variants resolve without a specificity fight.
 */
export const rowClass =
  "border-t border-rule py-6 first:border-t-0 first:pt-0 last:pb-0";

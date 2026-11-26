import { rowClass } from "@/components/band";
import { libraryKindLabel, type LibraryItem } from "@/lib/library";

export function LibraryRow({ item }: { item: LibraryItem }) {
  return (
    <article className={rowClass}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="font-display text-xl leading-snug">
          <a
            className="link"
            href={item.href}
            target="_blank"
            rel="noreferrer noopener"
          >
            {item.title}
          </a>
        </h3>
        <p className="text-sm text-muted">{libraryKindLabel[item.kind]}</p>
      </div>

      <p className="mt-1 text-sm text-muted">{item.by}</p>

      <p className="mt-2 max-w-[62ch] leading-relaxed text-foreground/85">
        {item.note}
      </p>
    </article>
  );
}

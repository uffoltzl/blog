import { rowClass } from "@/components/band";
import { workKindLabel, type WorkItem } from "@/lib/work";

export function WorkRow({ item }: { item: WorkItem }) {
  const provenance = [workKindLabel[item.kind], item.venue, String(item.year)]
    .filter(Boolean)
    .join(", ");

  return (
    <article className={rowClass}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="font-display text-xl leading-snug">{item.title}</h3>
        <p className="text-sm text-muted">{provenance}</p>
      </div>

      <p className="mt-2 max-w-[62ch] leading-relaxed text-foreground/85">
        {item.summary}
      </p>

      {item.stack.length > 0 ? (
        <p className="mt-2 text-sm text-muted">{item.stack.join(", ")}</p>
      ) : null}

      {item.links.length > 0 ? (
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
          {item.links.map(({ label, href }) => (
            <li key={label}>
              <a className="link" href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

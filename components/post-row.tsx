import Link from "next/link";
import { rowClass } from "@/components/band";
import { PlateGlyph } from "@/components/plate-glyph";
import { monthYear } from "@/lib/format";
import type { Post } from "@/lib/posts";

export function PostRow({ post }: { post: Post }) {
  const isDrawing = post.kind === "drawing";

  return (
    <article className={rowClass}>
      <div className="flex gap-5">
        {isDrawing ? (
          <PlateGlyph className="mt-1 hidden h-[52px] w-[72px] shrink-0 rounded-[2px] sm:block" />
        ) : null}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="font-display text-xl leading-snug">
              <Link href={`/blog/${post.slug}`} className="link">
                {post.title}
              </Link>
            </h3>
            <p className="text-sm text-muted">
              <time dateTime={post.date}>{monthYear(post.date)}</time>
            </p>
          </div>

          <p className="mt-2 max-w-[62ch] leading-relaxed text-foreground/85">
            {post.summary}
          </p>

          {post.tags.length > 0 ? (
            <p className="mt-2 text-sm text-muted">{post.tags.join(", ")}</p>
          ) : null}
        </div>
      </div>
    </article>
  );
}

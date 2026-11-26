import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { monthYear } from "@/lib/format";
import { getPost, getPostSlugs } from "@/lib/posts";

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: Pick<PageProps<"/blog/[slug]">, "params">) {
  const { slug } = await params;
  const slugs = await getPostSlugs();
  if (!slugs.includes(slug)) return {};
  const { frontmatter } = await getPost(slug);
  return { title: frontmatter.title, description: frontmatter.summary };
}

export default function Page({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<p className="py-16 text-muted">Loading…</p>}>
      <Post params={params} />
    </Suspense>
  );
}

async function Post({ params }: Pick<PageProps<"/blog/[slug]">, "params">) {
  const { slug } = await params;
  const slugs = await getPostSlugs();
  if (!slugs.includes(slug)) notFound();

  const { Content, frontmatter } = await getPost(slug);

  return (
    <article className="grid gap-x-10 gap-y-6 py-12 md:grid-cols-[8.5rem_minmax(0,1fr)] md:py-16">
      <div className="text-sm text-muted md:sticky md:top-10 md:self-start">
        <p>
          <time dateTime={frontmatter.date}>{monthYear(frontmatter.date)}</time>
        </p>
        {frontmatter.tags.length > 0 ? (
          <p className="mt-1">{frontmatter.tags.join(", ")}</p>
        ) : null}
        <Link href="/blog" className="link mt-3 inline-block">
          All writing
        </Link>
      </div>

      <div>
        <h1 className="font-display text-4xl leading-[1.15]">
          {frontmatter.title}
        </h1>
        <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-muted">
          {frontmatter.summary}
        </p>
        <div className="prose mt-10">
          <Content />
        </div>
      </div>
    </article>
  );
}

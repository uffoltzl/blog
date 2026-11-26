import { readdir } from "node:fs/promises";
import { cacheLife } from "next/cache";
import path from "node:path";
import { z } from "zod";

export const frontmatterSchema = z.object({
  title: z.string(),
  date: z.iso.date(),
  summary: z.string(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
  /**
   * "drawing" marks a piece whose argument is the diagram. The index gives those
   * a preview instead of a title row, so they are findable by eye.
   */
  kind: z.enum(["article", "drawing"]).default("article"),
});

export type Frontmatter = z.infer<typeof frontmatterSchema>;
export type Post = Frontmatter & { slug: string };

export async function getPostSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("max");
  const entries = await readdir(path.join(process.cwd(), "content/posts"));
  return entries
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export async function getPost(slug: string) {
  const mod = await import(`@/content/posts/${slug}.mdx`);
  return {
    Content: mod.default,
    frontmatter: { ...frontmatterSchema.parse(mod.frontmatter), slug },
  };
}

export async function getAllPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("max");
  const slugs = await getPostSlugs();
  const posts = await Promise.all(
    slugs.map(async (slug) => (await getPost(slug)).frontmatter),
  );
  return posts
    .filter((p) => !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getRecentPosts(limit = 3): Promise<Post[]> {
  "use cache";
  cacheLife("max");
  return (await getAllPosts()).slice(0, limit);
}

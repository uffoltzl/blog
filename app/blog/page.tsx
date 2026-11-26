import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { Band } from "@/components/band";
import { PageIntro } from "@/components/page-intro";
import { PostRow } from "@/components/post-row";
import { count } from "@/lib/format";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Articles and architecture drawings about distributed back ends.",
};

export default async function BlogIndex() {
  "use cache";
  cacheLife("max");

  const posts = await getAllPosts();
  const drawings = posts.filter((p) => p.kind === "drawing").length;

  return (
    <>
      <PageIntro margin={count(posts.length, "piece")} title="Writing">
        <p>
          Articles, and {count(drawings, "architecture drawing")} that make an
          argument on their own. Drawings carry a preview so you can find them
          by eye.
        </p>
      </PageIntro>

      <Band title="Everything" meta="Newest first">
        {posts.map((post) => (
          <PostRow key={post.slug} post={post} />
        ))}
      </Band>
    </>
  );
}

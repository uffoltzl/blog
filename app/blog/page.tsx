import { cacheLife } from "next/cache";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default async function BlogIndex() {
  "use cache";
  cacheLife("max");
  const posts = await getAllPosts();
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link> — {post.date}
        </li>
      ))}
    </ul>
  );
}

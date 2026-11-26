import Link from "next/link";
import { cacheLife } from "next/cache";
import { Band } from "@/components/band";
import { LibraryRow } from "@/components/library-row";
import { PostRow } from "@/components/post-row";
import { SystemSketch } from "@/components/system-sketch";
import { WorkRow } from "@/components/work-row";
import { profile } from "@/content/profile";
import { count } from "@/lib/format";
import { getLibrary, getRecentPicks } from "@/lib/library";
import { getAllPosts, getRecentPosts } from "@/lib/posts";
import { getFeaturedWork, getWork } from "@/lib/work";

export default async function Home() {
  "use cache";
  cacheLife("max");

  const [recentPosts, allPosts] = await Promise.all([
    getRecentPosts(3),
    getAllPosts(),
  ]);
  const featuredWork = getFeaturedWork(3);
  const work = getWork();
  const picks = getRecentPicks(4);
  const library = getLibrary();

  return (
    <>
      <section className="grid items-start gap-x-10 md:items-center gap-y-10 py-14 md:grid-cols-[minmax(0,1fr)_19rem] md:py-20">
        <div>
          <h1 className="font-display text-4xl leading-[1.1] sm:text-5xl">
            {profile.statement}
          </h1>

          <div className="mt-8 space-y-4 max-w-[58ch] leading-relaxed text-foreground/85">
            {profile.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <Link href="/about" className="link mt-6 inline-block">
            More about how I work
          </Link>
        </div>

        <SystemSketch className="w-full max-w-[19rem] justify-self-start md:mt-2" />
      </section>

      <Band
        title="Work"
        more={{
          href: "/work",
          label: `All ${count(work.length, "project, library and talk", "projects, libraries and talks")}`,
        }}
      >
        {featuredWork.map((item) => (
          <WorkRow key={item.title} item={item} />
        ))}
      </Band>

      <Band
        title="Writing"
        more={{
          href: "/blog",
          label: `All ${count(allPosts.length, "piece")}`,
        }}
      >
        {recentPosts.map((post) => (
          <PostRow key={post.slug} post={post} />
        ))}
      </Band>

      <Band
        title="Library"
        more={{
          href: "/library",
          label: `All ${library.length} on the shelf`,
        }}
      >
        {picks.map((item) => (
          <LibraryRow key={item.href} item={item} />
        ))}
      </Band>
    </>
  );
}

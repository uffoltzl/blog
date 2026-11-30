import type { Metadata } from "next";
import { Band } from "@/components/band";
import { LibraryRow } from "@/components/library-row";
import { PageIntro } from "@/components/page-intro";
import { count } from "@/lib/format";
import { getLibrary } from "@/lib/library";

export const metadata: Metadata = {
  title: "Library",
  description:
    "Articles, books, talks and papers worth your time, with a note on why.",
};

export default function LibraryPage() {
  const items = getLibrary();

  return (
    <>
      <PageIntro
        margin={count(items.length, "entry", "entries")}
        title="Library"
      >
        <p>
          Things I keep coming back to. Each one has a description that should
          convince you!
        </p>
      </PageIntro>

      <Band title="The shelf" meta="Most recently added first">
        {items.map((item) => (
          <LibraryRow key={item.href} item={item} />
        ))}
      </Band>
    </>
  );
}

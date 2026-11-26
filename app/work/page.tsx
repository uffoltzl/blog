import type { Metadata } from "next";
import { Band } from "@/components/band";
import { PageIntro } from "@/components/page-intro";
import { WorkRow } from "@/components/work-row";
import { count } from "@/lib/format";
import { getWork, getWorkByKind, workKindLabel } from "@/lib/work";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Projects, open source libraries and conference talks, newest first.",
};

export default function WorkPage() {
  const groups = getWorkByKind();
  const total = getWork().length;

  return (
    <>
      <PageIntro margin={count(total, "entry", "entries")} title="Work">
        <p>
          Things I built, things I gave away, and things I stood up and talked
          about. Newest first inside each group.
        </p>
      </PageIntro>

      {groups.map(({ kind, items }) => (
        <Band
          key={kind}
          title={workKindLabel[kind]}
          meta={count(items.length, "entry", "entries")}
        >
          {items.map((item) => (
            <WorkRow key={item.title} item={item} />
          ))}
        </Band>
      ))}
    </>
  );
}

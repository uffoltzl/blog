import type { Metadata } from "next";
import { Band } from "@/components/band";
import { PageIntro } from "@/components/page-intro";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description: profile.statement,
};

export default function AboutPage() {
  return (
    <>
      <PageIntro margin={profile.location} title={profile.name}>
        <p>
          {profile.role}. {profile.statement}
        </p>
      </PageIntro>

      <Band title="What I work on">
        <div className="max-w-[62ch] space-y-4 leading-relaxed text-foreground/85">
          <p>
            Web and mobile products, end to end: the data model, the API that
            exposes it, and the screen it lands on. I like owning the whole
            path, because that is where the problems are — not inside a layer,
            but in the handoff between two.
          </p>
          <p>
            A lot of the work is translation. The shape the database wants, the
            shape the network wants and the shape the interface wants are rarely
            the same shape, and deciding where to absorb the difference is most
            of the design.
          </p>
        </div>
      </Band>

      <Band title="How I work">
        <div className="max-w-[62ch] space-y-4 leading-relaxed text-foreground/85">
          <p>
            I draw the system before I write it. A diagram you can point at
            during a disagreement settles that disagreement faster than a
            document nobody finishes reading, and it costs nothing to throw
            away.
          </p>
          <p>
            Drawing it end to end also keeps me honest. It is hard to hand-wave
            a boundary when you have to put an arrow through it and give the
            arrow a name.
          </p>
          <p>
            I write up the ones that turned out to be right, and some of the
            ones that turned out to be wrong.
          </p>
        </div>
      </Band>

      <Band title="Elsewhere">
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          {profile.links.map(({ label, href }) => (
            <li key={label}>
              <a className="link" href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </Band>
    </>
  );
}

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

      {/* TODO(lucie): the three bands below are the structure. Replace the prose. */}
      <Band title="What I work on">
        <div className="max-w-[62ch] space-y-4 leading-relaxed text-foreground/85">
          <p>
            Distributed back ends, mostly: message flows, consistency
            boundaries, and the seams between services that were split before
            anyone knew where the seams were.
          </p>
          <p>
            The work I enjoy most is the unglamorous kind — making a system
            recover by itself, making a migration reversible, making an on-call
            rotation boring.
          </p>
        </div>
      </Band>

      <Band title="How I work">
        <div className="max-w-[62ch] space-y-4 leading-relaxed text-foreground/85">
          <p>
            I draw the system before I write it. A diagram you can point at
            during a disagreement settles that disagreement faster than a design
            document nobody finishes reading, and it is cheap to throw away.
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

import Link from "next/link";
import { profile } from "@/content/profile";
import { Nav } from "@/components/nav";

export function SiteHeader() {
  return (
    <header className="border-b border-rule">
      <div className="mx-auto flex max-w-[58rem] flex-wrap items-baseline justify-between gap-x-8 gap-y-2 px-6 py-5 md:px-10">
        <Link href="/" className="font-display text-lg">
          {profile.name}
        </Link>
        <Nav />
      </div>
    </header>
  );
}

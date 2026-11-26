import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-rule">
      <div className="mx-auto grid max-w-[58rem] gap-x-10 gap-y-4 px-6 py-10 md:grid-cols-[8.5rem_minmax(0,1fr)] md:px-10">
        <p className="text-sm text-muted">{profile.location}</p>
        <div className="flex flex-col gap-4">
          <p className="max-w-[48ch] text-sm text-muted">
            Working on something with a hard consistency problem in it? Write to
            me — I answer every message that describes an actual system.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
            {profile.links.map(({ label, href }) => (
              <li key={label}>
                <a className="link" href={href}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

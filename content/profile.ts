// TODO(lucie): this file is the only place your identity lives. Edit it, not the components.
export const profile = {
  name: "Lucie Uffoltz",
  role: "Backend & architecture engineer",
  // One sentence. What you do, in the reader's language, not the system's.
  statement:
    "I build the parts of a system you only notice when they break — and I draw them first.",
  // Two short paragraphs max on the home page. The long version lives on /about.
  intro: [
    "I work on distributed back ends: message flows, consistency boundaries, the seams between services. Most of my job is deciding what not to build.",
    "Before I write code I draw the thing. Those drawings are on this site alongside the posts, because the diagram is usually the argument.",
  ],
  location: "Paris",
  links: [
    { label: "GitHub", href: "https://github.com/uffoltzl" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/" }, // TODO: full URL
    { label: "Email", href: "mailto:you@example.com" }, // TODO: the address you want public
  ],
} as const;

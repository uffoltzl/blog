import type { WorkItemInput } from "@/lib/work";

// TODO(lucie): replace with your real projects, libraries and talks.
// `featured: true` puts an item on the home page — keep it to three.
export const work: WorkItemInput[] = [
  {
    title: "Ledger replay",
    kind: "project",
    year: 2026,
    summary:
      "An append-only ledger that can rebuild any account balance from scratch in under a minute.",
    stack: ["Go", "Postgres", "Kafka"],
    links: [{ label: "Read the write-up", href: "/blog/hello-world" }],
    featured: true,
  },
  {
    title: "once",
    kind: "oss",
    year: 2025,
    summary:
      "A small library that makes message handlers idempotent without a distributed lock.",
    stack: ["TypeScript"],
    links: [{ label: "Source", href: "https://github.com/uffoltzl" }],
    featured: true,
  },
  {
    title: "Drawing the system before you build it",
    kind: "talk",
    year: 2025,
    venue: "BreizhCamp",
    summary:
      "Why a diagram you can argue with beats a design document nobody finishes reading.",
    links: [
      { label: "Slides", href: "https://github.com/uffoltzl" },
      { label: "Video", href: "https://github.com/uffoltzl" },
    ],
    featured: true,
  },
  {
    title: "Schema drift detector",
    kind: "oss",
    year: 2024,
    summary:
      "Compares the schema your producers claim to send against what consumers actually parse.",
    stack: ["Python"],
    links: [{ label: "Source", href: "https://github.com/uffoltzl" }],
  },
  {
    title: "Splitting a monolith nobody owns",
    kind: "talk",
    year: 2024,
    venue: "Paris Software Crafters",
    summary:
      "A field report on finding service boundaries in a codebase with no surviving authors.",
    links: [{ label: "Slides", href: "https://github.com/uffoltzl" }],
  },
];

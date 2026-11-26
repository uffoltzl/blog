import { z } from "zod";
import { work } from "@/content/work";

export const workKinds = ["project", "oss", "talk"] as const;

export const workItemSchema = z.object({
  title: z.string(),
  kind: z.enum(workKinds),
  /** Year it shipped, or the year of the talk. */
  year: z.number().int().min(2000).max(2100),
  /** One line. What it is and who it was for. */
  summary: z.string(),
  /** Where it was given — talks only. */
  venue: z.string().optional(),
  stack: z.array(z.string()).default([]),
  links: z
    .array(z.object({ label: z.string(), href: z.string().min(1) }))
    .default([]),
  /** Shown on the home page. Keep three. */
  featured: z.boolean().default(false),
});

export type WorkKind = (typeof workKinds)[number];
export type WorkItem = z.infer<typeof workItemSchema>;
export type WorkItemInput = z.input<typeof workItemSchema>;

export const workKindLabel: Record<WorkKind, string> = {
  project: "Project",
  oss: "Open source",
  talk: "Talk",
};

function byYearDesc(a: WorkItem, b: WorkItem) {
  return b.year - a.year || a.title.localeCompare(b.title);
}

export function getWork(): WorkItem[] {
  return z.array(workItemSchema).parse(work).sort(byYearDesc);
}

export function getFeaturedWork(limit = 3): WorkItem[] {
  return getWork()
    .filter((item) => item.featured)
    .slice(0, limit);
}

export function getWorkByKind(): { kind: WorkKind; items: WorkItem[] }[] {
  const all = getWork();
  return workKinds
    .map((kind) => ({ kind, items: all.filter((i) => i.kind === kind) }))
    .filter((group) => group.items.length > 0);
}

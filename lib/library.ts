import { z } from "zod";
import { library } from "@/content/library";

export const libraryKinds = ["article", "book", "video", "paper", "newsletter"] as const;

export const libraryItemSchema = z.object({
  title: z.string(),
  /** Author, speaker or publication. */
  by: z.string(),
  kind: z.enum(libraryKinds),
  href: z.string().min(1),
  /** Why it is here. This is the part worth reading — write it like a note to a friend. */
  note: z.string(),
  /** When you added it, not when it was published. Drives the order. */
  added: z.iso.date(),
});

export type LibraryKind = (typeof libraryKinds)[number];
export type LibraryItem = z.infer<typeof libraryItemSchema>;
export type LibraryItemInput = z.input<typeof libraryItemSchema>;

export const libraryKindLabel: Record<LibraryKind, string> = {
  article: "article",
  book: "book",
  video: "video",
  paper: "paper",
  newsletter: "newsletter"
};

export function getLibrary(): LibraryItem[] {
  return z
    .array(libraryItemSchema)
    .parse(library)
    .sort((a, b) => (a.added < b.added ? 1 : -1));
}

export function getRecentPicks(limit = 4): LibraryItem[] {
  return getLibrary().slice(0, limit);
}

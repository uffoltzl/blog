import type { LibraryItemInput } from "@/lib/library";

// TODO(lucie): your shelf. The `note` is the whole point — a bare link list is a bookmark bar.
export const library: LibraryItemInput[] = [
  {
    title: "Designing Data-Intensive Applications",
    by: "Martin Kleppmann",
    kind: "book",
    href: "https://dataintensive.net",
    note: "I re-read the consensus chapter before every design review. It is the only book that made replication feel obvious rather than clever.",
    added: "2026-11-02",
  },
  {
    title: "The Log: What every software engineer should know",
    by: "Jay Kreps",
    kind: "article",
    href: "https://engineering.linkedin.com/distributed-systems/log-what-every-software-engineer-should-know-about-real-time-datas-unifying-abstraction",
    note: "Fifteen years old and still the clearest explanation of why an ordered log beats a queue once you have more than one consumer.",
    added: "2026-10-18",
  },
  {
    title: "Simple Made Easy",
    by: "Rich Hickey",
    kind: "video",
    href: "https://www.youtube.com/watch?v=SxdOUGdseq4",
    note: "The talk I quote most often and the reason I stopped using 'simple' and 'easy' as if they meant the same thing.",
    added: "2026-09-27",
  },
  {
    title: "Out of the Tar Pit",
    by: "Moseley & Marks",
    kind: "paper",
    href: "https://curtclifton.net/papers/MoseleyMarks06a.pdf",
    note: "Names the difference between the complexity a problem forces on you and the complexity you chose. Short enough to read in a lunch break.",
    added: "2026-08-14",
  },
  {
    title: "A Philosophy of Software Design",
    by: "John Ousterhout",
    kind: "book",
    href: "https://web.stanford.edu/~ouster/cgi-bin/book.php",
    note: "Disagrees with Clean Code on purpose. Reading the two against each other taught me more than either on its own.",
    added: "2026-06-30",
  },
];

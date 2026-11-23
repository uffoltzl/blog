# Adding a new post

Drop one `.mdx` file into `content/posts/`. There is no registry, index or config to
update — the filename becomes the URL.

```
content/posts/my-new-post.mdx  ───►  /blog/my-new-post
```

Setup details live in [MDX.md](./MDX.md). This page is only the writing workflow.

---

## The loop

```mermaid
flowchart TD
    NEW["1. create content/posts/my-new-post.mdx"]
    FM["2. write the frontmatter block"]
    RESTART["3. RESTART pnpm dev"]
    WRITE["4. write the post<br/>(hot reload works from here)"]
    CHECK["5. pnpm run check"]
    DONE["commit"]

    NEW --> FM --> RESTART --> WRITE
    WRITE -->|edit & refresh browser| WRITE
    WRITE --> CHECK
    CHECK -->|ZodError / lint / build fails| WRITE
    CHECK -->|green| DONE
```

Step 3 is the one that catches people out. See [below](#the-dev-server-will-not-see-a-new-file).

---

## 1. Create the file

```bash
touch content/posts/my-new-post.mdx
```

The filename **is** the slug, so it is a permanent URL. Lowercase, hyphens, no dates in
the name (the date lives in the frontmatter).

## 2. Frontmatter

Every post starts with this exported object. It is a real JS export, not YAML — note the
quotes, the colons, and the trailing semicolon.

```mdx
export const frontmatter = {
  title: "My new post",
  date: "2026-11-23",
  summary: "One sentence that shows up on the index page.",
  tags: ["react", "mdx"],
  draft: false,
};
```

| Field     | Required | Rules                                                                      |
| --------- | -------- | -------------------------------------------------------------------------- |
| `title`   | **yes**  | any string                                                                 |
| `date`    | **yes**  | ISO `YYYY-MM-DD`, nothing else. `23/11/2026` fails the build               |
| `summary` | **yes**  | any string; shown on `/blog`                                               |
| `tags`    | no       | defaults to `[]`                                                           |
| `draft`   | no       | defaults to `false` — but read [the warning](#draft-does-not-mean-private) |

Validated by `frontmatterSchema` in `lib/posts.ts`. Add a field there first if you want
a new one.

## 3. Restart the dev server

```bash
pnpm dev
```

Not optional for a _new_ file. Explained [below](#the-dev-server-will-not-see-a-new-file).

## 4. Write

Markdown plus any component listed in `mdx-components.tsx` — no import needed:

```mdx
# My new post

Normal **markdown**, GFM tables and ~~strikethrough~~ all work.

<Callout>Components from mdx-components.tsx need no import.</Callout>
```

Headings automatically get `id` anchors (`rehype-slug`), so `## My Section` is
linkable as `#my-section`.

To use a component that is _not_ in the global map, import it at the top of the file
like any module:

```mdx
import { Chart } from "@/components/chart";

<Chart data={[1, 2, 3]} />
```

Put a component in `mdx-components.tsx` once you use it in a third post; before that, a
local import is clearer.

## 5. Check before committing

```bash
pnpm run check
```

Runs lint → typecheck → tests → build. The build is what validates your frontmatter.

---

## Gotchas

### The dev server will not see a new file

Add `content/posts/foo.mdx` while `pnpm dev` is running and it stays invisible — the
index does not list it _and_ `/blog/foo` renders "could not be found". Touching
`lib/posts.ts` does not help either.

Cause: `getPostSlugs()` reads the directory inside a `"use cache"` scope with
`cacheLife("max")`. Creating a file changes no module, so nothing invalidates that entry.

**Restart `pnpm dev`.** Verified behaviour:

| Action                                  | Needs restart?             |
| --------------------------------------- | -------------------------- |
| Editing the body of an existing post    | no — hot reload is instant |
| Editing frontmatter of an existing post | no                         |
| **Adding a new `.mdx` file**            | **yes**                    |
| Deleting or renaming a post             | **yes**                    |

### `draft` does not mean private

`draft: true` only hides the post from the `/blog` index. The page is **still built and
still public**:

```
├ ○ /blog/draft-post          30d      1y    ← prerendered, reachable by URL
└ ○ /blog/hello-world         30d      1y
```

Anyone with the link can read it, and nothing stops a crawler finding it. For something
genuinely unpublished, keep it out of `content/posts/` until it is ready.

### The last post cannot be deleted

`generateStaticParams` must return at least one param under Cache Components. Emptying
`content/posts/` fails the build with `empty-generate-static-params`.

### A bad date fails the build, not the lint

```
⨯ Error [ZodError]: "Invalid ISO date" … "summary": expected string, received undefined
```

Lint and typecheck pass happily — frontmatter is plain data, typed as
`Record<string, unknown>` until zod parses it. Only `pnpm build` (or `pnpm run check`)
catches it.

### Posts sort by `date` string, descending

Sorting is a plain string comparison, which is exactly right for ISO dates and wrong for
anything else. Two posts with the same date have an undefined relative order.

---

## Optional: a render test

Prose needs no test. If a post embeds an interactive component, copy
`tests/post.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { Callout } from "@/components/callout";
import Post, { frontmatter } from "@/content/posts/my-new-post.mdx";
import { frontmatterSchema } from "@/lib/posts";

test("frontmatter matches the schema", () => {
  expect(() => frontmatterSchema.parse(frontmatter)).not.toThrow();
});

test("renders", () => {
  render(<Post components={{ Callout }} />);
  expect(
    screen.getByRole("heading", { name: "My new post" }),
  ).toBeInTheDocument();
});
```

Vitest does **not** read `mdx-components.tsx`, so every component the post uses must be
passed in the `components` prop. A missing one fails the test even though the page is
fine in the browser.

---

## Checklist

- [ ] `content/posts/<slug>.mdx` created, slug is the final URL
- [ ] `title`, `date` (ISO), `summary` present
- [ ] dev server restarted
- [ ] post reviewed at `localhost:3000/blog/<slug>`
- [ ] listed correctly on `localhost:3000/blog`
- [ ] `pnpm run check` green

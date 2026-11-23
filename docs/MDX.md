# MDX setup

How this blog turns `.mdx` files into pages, and everything needed to get there from the
bare `create-next-app` scaffold.

Verified on 2026-11-23 against this project's actual config (Next 16.4.6, **Cache
Components enabled**, Tailwind v4 via Turbopack). `lint`, `typecheck`, `test` and
`build` all pass with the files below.

> ⚠️ This project runs `cacheComponents: true` and `partialPrefetching: true`. Several
> patterns in the public Next.js MDX guide — including `export const dynamicParams`
> — **fail the build here**. See [Cache Components](#4-cache-components-the-part-that-bites).

---

## How it fits together

```mermaid
flowchart TD
    MDX["content/posts/*.mdx<br/>markdown + JSX + exported frontmatter"]
    LOADER["@next/mdx<br/>Turbopack loader"]
    GLOBAL["mdx-components.tsx<br/>global component map"]
    LOCAL["components/*.tsx"]
    POSTS["lib/posts.ts<br/>zod schema + 'use cache'"]
    ROUTE["app/blog/[slug]/page.tsx<br/>Suspense + generateStaticParams"]
    INDEX["app/blog/page.tsx"]
    HTML["prerendered HTML<br/>+ PPR shell for unlisted slugs"]

    MDX -->|compiled at build time| LOADER
    LOCAL --> GLOBAL
    GLOBAL -->|auto-injected into every MDX| LOADER
    LOADER -->|"default export = component"| POSTS
    LOADER -->|"named export `frontmatter`"| POSTS
    POSTS -->|typed Post + cached fs reads| ROUTE
    POSTS -->|typed Post list| INDEX
    ROUTE --> HTML
    INDEX --> HTML
```

The whole design rests on one fact: **an `.mdx` file is a module.** Its default export is
a React component, and any `export const` in it is importable. That's why there's no
`gray-matter`, no content-collection build step, and no second watcher process —
`lib/posts.ts` is ~40 lines.

---

## 1. Install

```bash
pnpm add @next/mdx @mdx-js/loader @mdx-js/react @types/mdx remark-gfm rehype-slug zod
```

---

## 2. `next.config.ts`

Wrap the **existing** config — don't replace it. `pageExtensions` is the new line; the
Tailwind `turbopack.rules` block and the cache flags are already there from the scaffold.

```ts
import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: ["rehype-slug"],
  },
});

export default withMDX(nextConfig);
```

⚠️ **Plugins must be strings under Turbopack.** `"remark-gfm"`, not an imported
`remarkGfm`. Options work (`["remark-toc", { heading: "Contents" }]`), but a plugin whose
options contain a _function_ can't be used at all — Turbopack can't pass JS functions to
Rust. This rules out some `rehype-pretty-code` configurations; check before picking a
syntax highlighter.

---

## 3. The MDX glue files

**`mdx-components.tsx`** (project root — `@next/mdx` **fails without it** on App Router)

```tsx
import type { MDXComponents } from "mdx/types";
import { Callout } from "@/components/callout";

const components = {
  Callout,
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
```

Anything listed here is available in every `.mdx` file with no import. Override built-in
tags the same way (`h1`, `a`, `pre`, `img`, …).

**`components/callout.tsx`** — the component referenced above, as an example of what goes
in the map:

```tsx
export function Callout({ children }: { children: React.ReactNode }) {
  return <aside className="my-4 border-l-4 pl-4 italic">{children}</aside>;
}
```

**`mdx.d.ts`** (project root — makes `.mdx` imports typed)

```ts
declare module "*.mdx" {
  import type { MDXProps } from "mdx/types";
  export const frontmatter: Record<string, unknown>;
  export default function MDXContent(props: MDXProps): React.JSX.Element;
}
```

**A post** — `content/posts/hello-world.mdx`

```mdx
export const frontmatter = {
  title: "Hello world",
  date: "2026-11-23",
  summary: "First post.",
  tags: ["meta"],
};

# Hello world

Some **markdown**, and a React component:

<Callout>This is a component rendered from MDX.</Callout>
```

---

## 4. Cache Components: the part that bites

`cacheComponents: true` means Next.js refuses to prerender a route that touches uncached
data. Reading the filesystem counts. Without `"use cache"`, the build dies with:

```
Error: Route "/blog": Next.js encountered uncached or runtime data during prerendering.
```

For a blog this is a non-issue — the content is fixed at build time, so cache it with
`cacheLife("max")` and move on. Without `cacheLife`, routes get the default 15-minute
revalidate, which is meaningless for files baked into the bundle.

**`lib/posts.ts`** — the only file that knows about the filesystem

```ts
import { readdir } from "node:fs/promises";
import { cacheLife } from "next/cache";
import path from "node:path";
import { z } from "zod";

export const frontmatterSchema = z.object({
  title: z.string(),
  date: z.iso.date(),
  summary: z.string(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
});

export type Frontmatter = z.infer<typeof frontmatterSchema>;
export type Post = Frontmatter & { slug: string };

export async function getPostSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("max");
  const entries = await readdir(path.join(process.cwd(), "content/posts"));
  return entries
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export async function getPost(slug: string) {
  const mod = await import(`@/content/posts/${slug}.mdx`);
  return {
    Content: mod.default,
    frontmatter: { ...frontmatterSchema.parse(mod.frontmatter), slug },
  };
}

export async function getAllPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("max");
  const slugs = await getPostSlugs();
  const posts = await Promise.all(
    slugs.map(async (slug) => (await getPost(slug)).frontmatter),
  );
  return posts
    .filter((p) => !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
```

Two non-obvious bits:

- `path.join(process.cwd(), …)` — **not** `new URL("../content", import.meta.url)`.
  Turbopack resolves the latter as a module reference and fails with
  `Module not found: Can't resolve '../content/posts'`.
- ``await import(`@/content/posts/${slug}.mdx`)`` works: the static prefix lets
  Turbopack build a module context. The `.mdx` extension is required.

---

## 5. The routes

**`app/blog/[slug]/page.tsx`**

```tsx
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getPost, getPostSlugs } from "@/lib/posts";

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default function Page({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <Post params={params} />
    </Suspense>
  );
}

async function Post({ params }: Pick<PageProps<"/blog/[slug]">, "params">) {
  const { slug } = await params;
  const slugs = await getPostSlugs();
  if (!slugs.includes(slug)) notFound();

  const { Content, frontmatter } = await getPost(slug);

  return (
    <article>
      <h1>{frontmatter.title}</h1>
      <time dateTime={frontmatter.date}>{frontmatter.date}</time>
      <Content />
    </article>
  );
}
```

Three rules this route obeys, all of them Cache Components consequences:

1. 🚨 **No `export const dynamicParams = false`.** The bundled MDX guide
   (`node_modules/next/dist/docs/01-app/02-guides/mdx.md`) tells you to add it. With
   `cacheComponents` it hard-fails:
   `Route segment config "dynamicParams" is not compatible with nextConfig.cacheComponents.`
   Use `notFound()` instead — that's what the cache-components guide says, and the two
   bundled docs contradict each other here.
2. **`await params` inside `<Suspense>`,** not at the top of the component. With
   `partialPrefetching: true` this lets Next prerender a static shell for slugs not in
   `generateStaticParams`.
3. **`generateStaticParams` must return at least one param.** An empty array now errors
   (`empty-generate-static-params`) — so the `content/posts/` directory can never be empty.

`PageProps<"/blog/[slug]">` is a **generated global**, not an import. See the typecheck
gotcha in §7.

**`app/blog/page.tsx`**

```tsx
import { cacheLife } from "next/cache";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default async function BlogIndex() {
  "use cache";
  cacheLife("max");
  const posts = await getAllPosts();
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link> — {post.date}
        </li>
      ))}
    </ul>
  );
}
```

Adding a post = dropping a `.mdx` file into `content/posts/`. No registry to update.

Expected build output:

```
Route (app)              Revalidate  Expire
├ ○ /blog                       30d      1y
└   /blog/[slug]
  ├ ◐ /blog/[slug]                            ← PPR shell for unlisted slugs
  ├ ○ /blog/hello-world         30d      1y
  └ ○ /blog/second-post         30d      1y
```

---

## 6. Lint

```bash
pnpm add -D eslint-plugin-mdx prettier eslint-config-prettier
```

🚨 **`next lint` was removed in Next 16.** Run the ESLint CLI. The scaffold's `lint`
script is bare `eslint`; make it `eslint .`.

**`eslint.config.mjs`** — the scaffold's config plus the MDX and Prettier blocks:

```js
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import * as mdx from "eslint-plugin-mdx";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    ...mdx.flat,
    files: ["**/*.mdx"],
    processor: mdx.createRemarkProcessor({ lintCodeBlocks: false }),
  },
  prettier,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "coverage/**",
  ]),
]);

export default eslintConfig;
```

`prettier` goes **last** so it can switch off formatting rules. The `mdx` block is what
lets ESLint read `.mdx` files at all.

**`.prettierignore`** — without it, Prettier walks `.next/` and reports ~120 files:

```
.next/
out/
build/
coverage/
pnpm-lock.yaml
next-env.d.ts
```

---

## 7. Types

The scaffold is on TypeScript 5.9 and that's fine. Two things to fix:

**`tsconfig.json`** — add the test globals:

```jsonc
{
  "compilerOptions": {
    "types": ["node", "vitest/globals", "@testing-library/jest-dom/vitest"],
  },
}
```

Required once Vitest globals are on, or `tsc` reports `Cannot find name 'test'`. Note it
also disables automatic `@types/*` inclusion, which is why `node` is listed explicitly.

🚨 **`tsc --noEmit` alone fails on a clean checkout:**

```
error TS2304: Cannot find name 'PageProps'.
error TS2304: Cannot find name 'LayoutProps'.
```

`PageProps` and `LayoutProps` are globals Next generates into `.next/types/`. Run
`next typegen` first — hence `"typecheck": "next typegen && tsc --noEmit"`. This bites in
CI and after any `rm -rf .next`.

> **Don't upgrade to TypeScript 7 yet.** It's the npm `latest` tag, but it dropped the
> JavaScript compiler API and `typescript-eslint` still declares
> `typescript: ">=4.8.4 <6.1.0"`. Taking TS 7 today costs you typed linting.

---

## 8. Tests

```bash
pnpm add -D vitest @vitejs/plugin-react jsdom \
  @testing-library/react @testing-library/dom @testing-library/jest-dom \
  @mdx-js/rollup
pnpm add -D "@types/node@^22"
```

⚠️ That last line is not optional. `create-next-app` pins `@types/node: ^20`; Vitest 5
requires `^22.0.0 || >=24.0.0`. Without the bump, `pnpm peers check` fails.

**`vitest.config.mts`** — `.mts`, and `@mdx-js/rollup` must run `pre`, before the React
plugin, so MDX becomes JSX first:

```ts
import mdx from "@mdx-js/rollup";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    { enforce: "pre", ...mdx({ providerImportSource: "@mdx-js/react" }) },
    react(),
  ],
  resolve: { tsconfigPaths: true },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setup.ts"],
    include: ["**/*.test.{ts,tsx}"],
    exclude: ["node_modules/**", ".next/**", "e2e/**"],
  },
});
```

`resolve.tsconfigPaths: true` is native in current Vite — the `vite-tsconfig-paths`
plugin the Next.js testing guide still recommends is no longer needed and warns on
startup.

**`tests/setup.ts`**

```ts
import "@testing-library/jest-dom/vitest";
```

**`tests/post.test.tsx`** — the test that proves the whole pipeline:

```tsx
import { render, screen } from "@testing-library/react";
import { Callout } from "@/components/callout";
import Post, { frontmatter } from "@/content/posts/hello-world.mdx";
import { frontmatterSchema } from "@/lib/posts";

test("frontmatter matches the schema", () => {
  expect(() => frontmatterSchema.parse(frontmatter)).not.toThrow();
});

test("renders React components used inside MDX", () => {
  render(<Post components={{ Callout }} />);
  expect(
    screen.getByRole("heading", { name: "Hello world" }),
  ).toBeInTheDocument();
  expect(
    screen.getByText("This is a component rendered from MDX."),
  ).toBeInTheDocument();
});
```

Vitest doesn't go through `mdx-components.tsx`, so pass `components` explicitly in tests.

**Limitation:** Testing Library renders _synchronous_ Server Components only. The page
components here are `async`, so they can't be unit-tested — cover routing with Playwright
(`pnpm create playwright`) when it starts to hurt.

---

## 9. Scripts

```jsonc
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "typecheck": "next typegen && tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest",
    "check": "pnpm run lint && pnpm run typecheck && pnpm run test && pnpm run build",
  },
}
```

`pnpm run check` is the one command to run before pushing.

---

## 10. CI

**`.github/workflows/ci.yml`**

```yaml
name: ci
on:
  push:
    branches: [main]
  pull_request:

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: pnpm/action-setup@v6
      - uses: actions/setup-node@v7
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm run format:check
      - run: pnpm run check
```

---

## Gotchas, collected

| Symptom                                                             | Cause                                                        | Fix                                |
| ------------------------------------------------------------------- | ------------------------------------------------------------ | ---------------------------------- |
| `"dynamicParams" is not compatible with nextConfig.cacheComponents` | the bundled MDX guide's own advice                           | delete it, use `notFound()`        |
| `encountered uncached or runtime data during prerendering`          | fs read without a cache scope                                | `"use cache"` + `cacheLife("max")` |
| `Cannot find name 'PageProps'`                                      | Next-generated globals missing                               | run `next typegen` before `tsc`    |
| `Module not found: '../content/posts'`                              | Turbopack resolves `new URL(…, import.meta.url)` as a module | `path.join(process.cwd(), …)`      |
| MDX renders but plugins are ignored                                 | plugins passed as imported functions                         | pass plugin **names as strings**   |
| `empty-generate-static-params`                                      | `content/posts/` is empty                                    | keep at least one post             |
| `Cannot find name 'test'` in `tsc`                                  | Vitest globals not declared                                  | add the `types` array              |
| unmet peer `@types/node`                                            | scaffold pins `^20`, Vitest 5 wants `≥22`                    | `pnpm add -D "@types/node@^22"`    |
| routes revalidate every 15m                                         | default `cacheLife`                                          | `cacheLife("max")`                 |
| `useMDXComponents` fails to build                                   | missing root `mdx-components.tsx`                            | it's mandatory on App Router       |
| Prettier reports 100+ files                                         | `.next/` not ignored                                         | add `.prettierignore`              |

---

## Verified versions

| Package                                       | Version |
| --------------------------------------------- | ------- |
| next, @next/mdx, eslint-config-next           | 16.4.6  |
| react, react-dom                              | 19.3.0  |
| typescript                                    | 5.9.3   |
| eslint                                        | 9.39.5  |
| tailwindcss, @tailwindcss/turbopack           | 4.3.3   |
| vitest                                        | 5.1.1   |
| zod                                           | 4.6.7   |
| @mdx-js/loader, @mdx-js/react, @mdx-js/rollup | 3.1.1   |
| prettier                                      | 3.10.1  |

---

## When this stops being enough

Once you want tag pages, an RSS feed and reading time across hundreds of posts, move
frontmatter into a real content collection ([Velite](https://velite.js.org)) rather than
growing `lib/posts.ts`. Below that scale, the filesystem is the database.

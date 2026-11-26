import { render, screen } from "@testing-library/react";
import { Callout } from "@/components/callout";
import Post, { frontmatter } from "@/content/posts/hello-world.mdx";
import Drawing, {
  frontmatter as drawingFrontmatter,
} from "@/content/posts/request-cycle.mdx";
import { frontmatterSchema } from "@/lib/posts";
import { getLibrary } from "@/lib/library";
import { getFeaturedWork, getWork } from "@/lib/work";

test("frontmatter matches the schema", () => {
  expect(() => frontmatterSchema.parse(frontmatter)).not.toThrow();
});

test("kind defaults to article when a post omits it", () => {
  const { kind, ...withoutKind } = frontmatter;
  expect(kind).toBe("article");
  expect(frontmatterSchema.parse(withoutKind).kind).toBe("article");
  expect(frontmatterSchema.parse(drawingFrontmatter).kind).toBe("drawing");
});

test("a post body omits its own title — the route renders it from frontmatter", () => {
  render(<Drawing components={{ Callout }} />);
  expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument();
});

test("renders React components used inside MDX", () => {
  render(<Post components={{ Callout }} />);
  expect(
    screen.getByText(
      "Articles argue in sentences. Drawings argue in arrows. Both are here.",
    ),
  ).toBeInTheDocument();
});

test("work and library content parse, and the home page has three featured items", () => {
  expect(() => getWork()).not.toThrow();
  expect(() => getLibrary()).not.toThrow();
  expect(getFeaturedWork()).toHaveLength(3);
});

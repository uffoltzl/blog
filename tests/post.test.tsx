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

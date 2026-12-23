import { render, screen } from "@testing-library/react";
import FlagshipCard from "@/components/FlagshipCard";
import { getProject } from "@/data/projects";

test("a flagship without a case study gets no dead link", () => {
  const project = { ...getProject("mytorch")!, caseStudy: undefined, live: "https://example.com" };
  render(<FlagshipCard project={project} />);
  expect(screen.queryByRole("link", { name: /case study/i })).toBeNull();
  expect(screen.getByRole("link", { name: "Live site" })).toHaveAttribute("href", "https://example.com");
});

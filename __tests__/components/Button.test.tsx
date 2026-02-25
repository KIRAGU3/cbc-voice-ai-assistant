/**
 * Example Component Test
 * Demonstrates React component testing patterns
 */

import { render, screen } from "@testing-library/react";
import { Button } from "@/components/ui/Button";

describe("Button Component", () => {
  it("renders with text", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText("Click me")).toBeInTheDocument();
  });

  it("renders with primary variant by default", () => {
    const { container } = render(<Button>Test</Button>);
    const button = container.querySelector("button");
    expect(button).toHaveClass("bg-brand-primary");
  });

  it("renders with loading state", () => {
    render(<Button isLoading>Test</Button>);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("applies disabled state when isLoading is true", () => {
    render(<Button isLoading>Test</Button>);
    const button = screen.getByText("Loading...") as HTMLButtonElement;
    expect(button.disabled).toBe(true);
  });
});

import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Counter from "./Counter";

describe("useCounter hook in component", () => {
  it("should render the initial value", () => {
    render(<Counter />);
    expect(screen.getByTestId("count").textContent).toBe("0");
  });

  it("should increment count when + btn clicked", () => {
    render(<Counter />);
    fireEvent.click(screen.getByTestId("+"));
    expect(screen.getByTestId("count").textContent).toBe("1");
  });

  it("should decrement count when - btn clicked", () => {
    render(<Counter />);
    fireEvent.click(screen.getByTestId("-"));
    expect(screen.getByTestId("count").textContent).toBe("-1");
  });
});

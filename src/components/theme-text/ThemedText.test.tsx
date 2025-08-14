import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import ThemedText from "./ThemedText";
import "@testing-library/jest-dom/vitest";

describe("text components", () => {
  it("render default text", () => {
    render(<ThemedText />);
    expect(screen.getByTestId("text")).toHaveTextContent("Default text");
  });
  it("render custom text", () => {
    render(<ThemedText text="testing is fun" />);
    expect(screen.getByTestId("text")).toHaveTextContent("testing is fun");
  });
});

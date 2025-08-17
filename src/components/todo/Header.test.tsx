import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import Header from "./Header";

it("render project header", () => {
  render(<Header />);
  expect(screen.getByText("Simple Todo App")).toBeInTheDocument();
});

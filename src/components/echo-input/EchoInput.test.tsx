import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import EchoInput from "./EchoInput";
import userEvent from "@testing-library/user-event";

describe("EchoInput componet", () => {
  it("render input & button", () => {
    render(<EchoInput />);
    expect(screen.getByTestId("input")).toBeInTheDocument();
    expect(screen.getByTestId("submit-btn")).toBeInTheDocument();
  });

  it("output is the same text after submitting", async () => {
    render(<EchoInput />);

    const input = screen.getByTestId("input");
    const submitBtn = screen.getByTestId("submit-btn");

    await userEvent.type(input, "hello world!");
    await userEvent.click(submitBtn);

    expect(screen.getByTestId("output")).toHaveTextContent("hello world");
    expect(screen.getByTestId("output").textContent).toBe("hello world!");
  });
});

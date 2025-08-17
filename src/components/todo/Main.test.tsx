import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TodoProvider } from "../../context/TodoContext";
import Main from "./Main";
import userEvent from "@testing-library/user-event";

describe("Main Component", () => {
  it("add a todo", async () => {
    render(
      <TodoProvider>
        <Main />
      </TodoProvider>
    );

    const input = screen.getByTestId("todo-input");
    const addBtn = screen.getByTestId("add-btn");

    await userEvent.type(input, "Learn testing");
    await userEvent.click(addBtn);

    expect(screen.getByText("Learn testing")).toBeInTheDocument();
  });

  it("filter todos", async () => {
    render(
      <TodoProvider>
        <Main />
      </TodoProvider>
    );

    const input = screen.getByTestId("todo-input");
    const addBtn = screen.getByTestId("add-btn");
    const filterSelect = screen.getByTestId("filter-select");

    await userEvent.type(input, "Task 1");
    await userEvent.click(addBtn);

    await userEvent.selectOptions(filterSelect, "complete");
    expect(screen.queryByText("Task 1")).not.toBeInTheDocument();
    expect(screen.getByText("No task found.")).toBeInTheDocument();
  });

  it("search todos", async () => {
    render(
      <TodoProvider>
        <Main />
      </TodoProvider>
    );

    const input = screen.getByTestId("todo-input");
    const addBtn = screen.getByTestId("add-btn");
    const searchInput = screen.getByTestId("search-input");

    await userEvent.type(input, "Task 1");
    await userEvent.click(addBtn);

    await userEvent.type(searchInput, "task");
    expect(screen.getByText("Task 1")).toBeInTheDocument();
  });
});

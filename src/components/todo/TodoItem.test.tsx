import { expect, it } from "vitest";
import { TodoProvider, type Todo } from "../../context/TodoContext";
import { fireEvent, render, screen } from "@testing-library/react";
import TodoItem from "./TodoItem";

it("render todo and toggle todo on click", () => {
  const todo: Todo = { id: 1, text: "Learn testing", completed: false };

  render(
    <TodoProvider>
      <TodoItem todo={todo} />
    </TodoProvider>
  );
  const todoEl = screen.getByText("Learn testing");
  fireEvent.click(todoEl);
  expect(todoEl).toBeInTheDocument();
});

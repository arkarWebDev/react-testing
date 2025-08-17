import type React from "react";
import { describe, expect, it } from "vitest";
import { TodoProvider, useTodos } from "./TodoContext";
import { act, renderHook } from "@testing-library/react";

describe("TodoContext", () => {
  it("initial state, add and toggle todos", () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <TodoProvider>{children}</TodoProvider>
    );
    const { result } = renderHook(() => useTodos(), {
      wrapper,
    });

    expect(result.current.todos).toHaveLength(0);

    act(() => {
      result.current.addTodo("Learn testing");
    });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].text).toBe("Learn testing");

    act(() => {
      result.current.toggleTodo(result.current.todos[0].id);
    });

    expect(result.current.todos[0].completed).toBeTruthy();
  });
});

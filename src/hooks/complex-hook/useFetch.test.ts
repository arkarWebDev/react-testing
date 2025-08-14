import { renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useFetch } from "./useFetch";

const mockFetch = vi.fn();
globalThis.fetch = mockFetch;

describe("useFetch", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should set loading true intial and return data", async () => {
    const fakeData = { message: "hello world!" };

    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => fakeData,
    });

    const { result } = renderHook(() =>
      useFetch("https://codehubmm.com/users")
    );

    expect(result.current.loading).toBe(true);
    expect(result.current.error).toBeNull();

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toEqual(fakeData);
    expect(result.current.error).toBeNull();
  });

  it("should handle fetch error", async () => {
    mockFetch.mockRejectedValueOnce(new Error("Failed to fetch!"));

    const { result } = renderHook(() =>
      useFetch("https://codehubmm.com/users")
    );

    expect(result.current.loading).toBeTruthy();

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe("Failed to fetch!");
    expect(result.current.data).toBeNull();
  });
});

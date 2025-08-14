import { describe, expect, it, vi } from "vitest";

import * as api from "../../utils/api";
import { render, screen, waitFor } from "@testing-library/react";
import DataFetcher from "./DataFetcher";

describe("DataFetcher", () => {
  it("mocks fetchData and check the result", async () => {
    const fetchDataSpy = vi.spyOn(api, "fetchData").mockResolvedValue({
      message: "Mocked response!",
    });
    render(<DataFetcher />);

    await waitFor(() =>
      expect(screen.getByTestId("result")).toHaveTextContent("Mocked response!")
    );

    expect(fetchDataSpy).toHaveBeenCalledOnce();
    fetchDataSpy.mockRestore();
  });
});

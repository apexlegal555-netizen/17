import { describe, it, expect, vi, beforeEach, afterEach, type Mock } from "vitest";
import { renderHook } from "@testing-library/react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

describe("useSmoothScroll", () => {
  const originalScrollTo = window.scrollTo;
  const originalGetElementById = document.getElementById;

  beforeEach(() => {
    window.scrollTo = vi.fn();
    document.getElementById = vi.fn();
  });

  afterEach(() => {
    window.scrollTo = originalScrollTo;
    document.getElementById = originalGetElementById;
  });

  it("returns a function", () => {
    const { result } = renderHook(() => useSmoothScroll());
    expect(typeof result.current).toBe("function");
  });

  it("scrolls to element when called with valid ID", () => {
    const mockElement = {
      getBoundingClientRect: () => ({ top: 100, height: 0 }),
    };
    (document.getElementById as Mock).mockReturnValue(mockElement);

    const { result } = renderHook(() => useSmoothScroll());
    result.current("test-section");

    expect(window.scrollTo).toHaveBeenCalledWith(
      expect.objectContaining({
        behavior: "smooth",
      })
    );
  });

  it("does not throw when element is not found", () => {
    (document.getElementById as Mock).mockReturnValue(null);

    const { result } = renderHook(() => useSmoothScroll());
    expect(() => result.current("non-existent")).not.toThrow();
  });
});

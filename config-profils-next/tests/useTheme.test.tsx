// @vitest-environment jsdom
// @vitest-environment-options {"url":"http://localhost/"}
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { setTheme, useTheme } from "@/hooks/useTheme";
import { ThemeToggle } from "@/components/ThemeToggle";

/**
 * Node 26 fournit sa propre localStorage expérimentale qui masque celle de jsdom (undefined sans
 * fichier). On la remplace par une implémentation en mémoire, uniquement pour ces tests.
 */
function memoryStorage(): Storage {
  const data = new Map<string, string>();
  return {
    get length() {
      return data.size;
    },
    clear: () => data.clear(),
    getItem: (key) => data.get(key) ?? null,
    key: (index) => [...data.keys()][index] ?? null,
    removeItem: (key) => void data.delete(key),
    setItem: (key, value) => void data.set(key, String(value)),
  };
}

beforeEach(() => {
  vi.stubGlobal("localStorage", memoryStorage());
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("useTheme (useSyncExternalStore)", () => {
  it("vaut light par défaut", () => {
    const { result } = renderHook(() => useTheme());
    expect(result.current[0]).toBe("light");
  });

  it("se met à jour quand la source externe change, sans état React local", () => {
    const { result } = renderHook(() => useTheme());

    act(() => setTheme("dark"));

    expect(result.current[0]).toBe("dark");
    expect(window.localStorage.getItem("theme")).toBe("dark");
  });
});

describe("ThemeToggle", () => {
  it("la case reflète le thème et l'écrit dans localStorage", () => {
    render(<ThemeToggle />);
    const checkbox = screen.getByLabelText("Mode sombre") as HTMLInputElement;

    expect(checkbox.checked).toBe(false);
    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(window.localStorage.getItem("theme")).toBe("dark");
  });
});

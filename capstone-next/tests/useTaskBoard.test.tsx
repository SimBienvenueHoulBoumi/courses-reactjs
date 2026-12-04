// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { useTaskBoard } from "@/hooks/useTaskBoard";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const sample = [
  { id: 1, title: "A", done: false },
  { id: 2, title: "B", done: true },
];

describe("useTaskBoard", () => {
  it("charge les tâches puis filtre et compte les restantes", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify(sample))));
    const { result } = renderHook(() => useTaskBoard());

    await waitFor(() => expect(result.current.visibleTasks).toHaveLength(2));
    expect(result.current.remaining).toBe(1);

    act(() => result.current.setFilter("done"));
    expect(result.current.visibleTasks.map((t) => t.title)).toEqual(["B"]);
  });

  it("bascule une tâche après la réponse du serveur", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(JSON.stringify(sample)))
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: 1, title: "A", done: true })));
    vi.stubGlobal("fetch", fetchMock);
    const { result } = renderHook(() => useTaskBoard());
    await waitFor(() => expect(result.current.visibleTasks).toHaveLength(2));

    await act(() => result.current.toggle(1));

    expect(result.current.remaining).toBe(0);
    expect(fetchMock).toHaveBeenLastCalledWith("/api/tasks/1", { method: "PATCH" });
  });
});

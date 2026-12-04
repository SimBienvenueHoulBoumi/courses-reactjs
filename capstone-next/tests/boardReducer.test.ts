import { describe, expect, it } from "vitest";
import { boardReducer, initialBoardState, type BoardState } from "@/lib/boardReducer";

const seeded: BoardState = {
  tasks: [
    { id: 1, title: "A", done: false },
    { id: 2, title: "B", done: true },
  ],
  filter: "all",
};

describe("boardReducer (fonction pure)", () => {
  it("ajoute une tâche sans modifier l'état précédent", () => {
    const next = boardReducer(seeded, { type: "added", task: { id: 3, title: "C", done: false } });

    expect(next.tasks).toHaveLength(3);
    expect(seeded.tasks).toHaveLength(2); // l'original est intact : pas de mutation
  });

  it("inverse l'état d'une seule tâche", () => {
    const next = boardReducer(seeded, { type: "toggled", id: 1 });

    expect(next.tasks.find((t) => t.id === 1)?.done).toBe(true);
    expect(next.tasks.find((t) => t.id === 2)?.done).toBe(true);
  });

  it("change le filtre", () => {
    expect(boardReducer(seeded, { type: "filterChanged", filter: "done" }).filter).toBe("done");
  });

  it("l'état initial est vide, filtre sur « toutes »", () => {
    expect(initialBoardState).toEqual({ tasks: [], filter: "all" });
  });
});

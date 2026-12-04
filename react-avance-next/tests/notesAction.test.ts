import { describe, expect, it } from "vitest";
import { addNote } from "@/app/notes/actions";
import { listNotes } from "@/lib/notes";

/** Une Server Action est une simple fonction async : on la teste directement, sans navigateur. */
function form(text: string): FormData {
  const data = new FormData();
  data.set("text", text);
  return data;
}

describe("addNote (Server Action)", () => {
  it("refuse une note vide sans la stocker", async () => {
    const before = listNotes().length;

    const state = await addNote({}, form("   "));

    expect(state.error).toContain("vide");
    expect(listNotes()).toHaveLength(before);
  });

  it("refuse une note de plus de 140 caractères", async () => {
    const state = await addNote({}, form("x".repeat(141)));
    expect(state.error).toContain("140");
  });

  it("enregistre une note valide et la renvoie dans l'état", async () => {
    const state = await addNote({}, form("Acheter du café"));

    expect(state).toEqual({ saved: "Acheter du café" });
    expect(listNotes()).toContain("Acheter du café");
  });
});

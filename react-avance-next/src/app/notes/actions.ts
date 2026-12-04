"use server";

import { addNoteToStore } from "@/lib/notes";

export type NoteState = { error?: string; saved?: string };

/**
 * Server Action : une fonction async exécutée sur le serveur, appelée directement depuis un formulaire.
 * Elle reçoit l'état précédent (pour useActionState) et les données du formulaire.
 * Toute validation se fait ici, côté serveur : une vérification côté client seule ne protège rien.
 */
export async function addNote(_previous: NoteState, formData: FormData): Promise<NoteState> {
  const text = String(formData.get("text") ?? "").trim();
  if (!text) return { error: "La note ne peut pas être vide" };
  if (text.length > 140) return { error: "140 caractères maximum" };
  addNoteToStore(text);
  return { saved: text };
}

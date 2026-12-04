/** Notes en mémoire, partagées par le serveur. Suffisant pour l'exercice. */
const notes: string[] = [];

export function addNoteToStore(text: string): void {
  notes.push(text);
}

export function listNotes(): string[] {
  return [...notes];
}

import { NoteForm } from "@/components/NoteForm";
import { listNotes } from "@/lib/notes";

// Pas de cache : la liste doit refléter les notes ajoutées à chaque visite.
export const dynamic = "force-dynamic";

export default function NotesPage() {
  const notes = listNotes();
  return (
    <main>
      <h1>Notes</h1>
      <NoteForm />
      <ul>
        {notes.map((note, index) => (
          <li key={index}>{note}</li>
        ))}
      </ul>
    </main>
  );
}

"use client";

import { useActionState, useEffect, useRef } from "react";
import { addNote, type NoteState } from "@/app/notes/actions";

const initialState: NoteState = {};

/**
 * useActionState relie une Server Action à l'état du formulaire : il renvoie l'état courant,
 * la fonction à mettre dans <form action>, et un booléen « en cours ».
 * useRef sert ici à donner le focus au champ quand la validation échoue.
 */
export function NoteForm() {
  const [state, formAction, pending] = useActionState(addNote, initialState);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state.error) inputRef.current?.focus();
  }, [state]);

  return (
    <form action={formAction}>
      <input ref={inputRef} name="text" aria-label="Nouvelle note" />
      <button type="submit" disabled={pending}>
        Ajouter
      </button>
      {state.error && <p role="alert">{state.error}</p>}
      {state.saved && <p>Note ajoutée : {state.saved}</p>}
    </form>
  );
}

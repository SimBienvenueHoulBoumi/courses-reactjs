"use client";

import { useEffect, useRef } from "react";

/**
 * useRef : garde une référence vers un élément du DOM. Ici, on donne le focus au champ
 * au montage et après un effacement. Modifier une ref ne déclenche PAS de rendu.
 */
export function SearchBox({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function clear() {
    onChange("");
    inputRef.current?.focus();
  }

  return (
    <div>
      <input
        ref={inputRef}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Filtrer"
      />
      <button type="button" onClick={clear}>
        Effacer
      </button>
    </div>
  );
}

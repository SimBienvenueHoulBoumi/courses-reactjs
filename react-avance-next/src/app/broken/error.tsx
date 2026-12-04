"use client";

// Les erreurs de rendu sont attrapées par un error boundary, qui doit être un composant client.
// reset() relance le rendu du segment.
export default function BrokenError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert">
      <p>Quelque chose s&apos;est mal passé.</p>
      <button type="button" onClick={reset}>
        Réessayer
      </button>
    </div>
  );
}

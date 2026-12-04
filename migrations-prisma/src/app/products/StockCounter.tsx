"use client";

import { useEffect } from "react";
import { useStockCounter } from "@/hooks/useStockCounter";

/**
 * Composant client : il a de l'état, il réagit aux clics, donc il doit tourner dans le navigateur
 * (directive "use client" en tête de fichier).
 * Limite volontaire : la valeur n'est pas enregistrée en base. Le prochain cours la persistera.
 */
export function StockCounter({ name, initialStock }: { name: string; initialStock: number }) {
  const { count, increment, decrement } = useStockCounter(initialStock);

  // useEffect synchronise un système externe (ici le titre de l'onglet) avec l'état affiché.
  useEffect(() => {
    document.title = `${name} : ${count} en stock`;
  }, [name, count]);

  return (
    <div>
      <button onClick={decrement} aria-label={`Retirer 1 de ${name}`}>
        −
      </button>
      <span aria-live="polite"> {count} </span>
      <button onClick={increment} aria-label={`Ajouter 1 à ${name}`}>
        +
      </button>
    </div>
  );
}

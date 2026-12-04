import { useCallback, useState } from "react";

/**
 * Hook personnalisé : isole la logique d'état pour la réutiliser et la tester sans interface.
 * Règle des hooks : appelés au niveau le plus haut d'un composant ou d'un autre hook,
 * jamais dans une condition ni une boucle.
 */
export function useStockCounter(initial: number, min = 0) {
  const [count, setCount] = useState(initial);

  // useCallback garde la même fonction entre les rendus (utile si on la passe à un enfant mémorisé).
  const increment = useCallback(() => setCount((c) => c + 1), []);
  const decrement = useCallback(() => setCount((c) => Math.max(min, c - 1)), [min]);

  return { count, increment, decrement };
}

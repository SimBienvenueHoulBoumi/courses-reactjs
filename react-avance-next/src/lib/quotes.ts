export type Quote = { text: string; author: string };

/**
 * Renvoie une promesse, sans l'attendre. Le composant qui la reçoit la « lit » avec use().
 * Le délai simule un appel réseau.
 */
export function fetchQuote(): Promise<Quote> {
  return new Promise((resolve) =>
    setTimeout(
      () =>
        resolve({
          text: "Le code se lit plus souvent qu'il ne s'écrit.",
          author: "Guido van Rossum",
        }),
      300,
    ),
  );
}

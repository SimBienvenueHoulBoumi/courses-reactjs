import { Suspense } from "react";
import { QuoteView } from "@/components/QuoteView";
import { fetchQuote } from "@/lib/quotes";

export default function QuotePage() {
  // La promesse est créée ici, sur le serveur, mais pas attendue : elle est transmise au client.
  const quote = fetchQuote();
  return (
    <main>
      <h1>Citation du jour</h1>
      <Suspense fallback={<p>Chargement de la citation…</p>}>
        <QuoteView quote={quote} />
      </Suspense>
    </main>
  );
}

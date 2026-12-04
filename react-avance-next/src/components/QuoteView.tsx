"use client";

import { use } from "react";
import type { Quote } from "@/lib/quotes";

/**
 * use(promesse) : suspend le composant tant que la promesse n'est pas résolue.
 * Le Suspense le plus proche affiche alors son fallback. Contrairement à await, use fonctionne
 * dans un composant client.
 */
export function QuoteView({ quote }: { quote: Promise<Quote> }) {
  const { text, author } = use(quote);
  return (
    <blockquote>
      {text} <cite>{author}</cite>
    </blockquote>
  );
}

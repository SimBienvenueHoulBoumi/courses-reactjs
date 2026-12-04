"use client";

import { useOptimistic, useState, useTransition, type FormEvent } from "react";

/**
 * Éditeur de prix avec mise à jour optimiste :
 * - useOptimistic affiche la nouvelle valeur tout de suite ;
 * - useTransition marque la sauvegarde comme non urgente et donne l'état « en cours » ;
 * - si la sauvegarde échoue, useOptimistic revient seul à la valeur réelle à la fin de la transition.
 */
export function PriceEditor({ sku, initialPrice }: { sku: string; initialPrice: number }) {
  const [price, setPrice] = useState(initialPrice);
  const [optimisticPrice, setOptimisticPrice] = useOptimistic(
    price,
    (_current: number, next: number) => next,
  );
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = Number(new FormData(event.currentTarget).get("price"));

    startTransition(async () => {
      setOptimisticPrice(next);
      const res = await fetch(`/api/prices/${sku}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ price: next }),
      });
      if (res.ok) {
        setPrice(next);
        setError(null);
      } else {
        setError("Échec de la mise à jour");
      }
    });
  }

  return (
    <form onSubmit={onSubmit}>
      <p>
        Prix : <strong>{optimisticPrice} €</strong>
        {isPending && <small> (enregistrement…)</small>}
      </p>
      <input name="price" type="number" min={0} defaultValue={price} aria-label="Nouveau prix" />
      <button type="submit" disabled={isPending}>
        Enregistrer
      </button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}

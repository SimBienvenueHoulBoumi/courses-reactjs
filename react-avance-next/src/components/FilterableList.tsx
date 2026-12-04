"use client";

import { memo, useDeferredValue, useMemo, useState } from "react";
import { SearchBox } from "./SearchBox";

/**
 * memo : ce composant ne se re-rend que si ses props changent. Ici, chaque ligne ne reçoit qu'un
 * texte stable : elle ne se re-rend pas quand on tape dans le champ.
 */
const Row = memo(function Row({ name }: { name: string }) {
  return <li>{name}</li>;
});

/**
 * useDeferredValue : la saisie (query) reste immédiate, la liste filtrée (deferred) peut
 * arriver un peu après. React garde l'interface réactive pendant les gros calculs.
 */
export function FilterableList({ items }: { items: string[] }) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const visible = useMemo(() => {
    const needle = deferredQuery.trim().toLowerCase();
    return needle ? items.filter((item) => item.toLowerCase().includes(needle)) : items;
  }, [items, deferredQuery]);

  return (
    <section>
      <SearchBox value={query} onChange={setQuery} />
      <p>{visible.length} résultat(s)</p>
      <ul>
        {visible.map((item) => (
          <Row key={item} name={item} />
        ))}
      </ul>
    </section>
  );
}

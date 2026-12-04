import { FilterableList } from "@/components/FilterableList";
import { catalog } from "@/lib/catalog";

export default function SearchPage() {
  return (
    <main>
      <h1>Catalogue</h1>
      <FilterableList items={catalog} />
    </main>
  );
}

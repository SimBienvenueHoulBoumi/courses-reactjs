import { listBooks } from "@/lib/books";

/**
 * Page serveur (React Server Component) : les données sont lues côté serveur,
 * puis rendues en HTML. Aucun JavaScript n'est nécessaire côté navigateur pour l'affichage.
 */
export default async function BooksPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const current = Number(page ?? 0);
  const result = await listBooks(current, 10);

  return (
    <main>
      <h1>Livres</h1>
      <p>
        {result.totalElements} livre(s) — page {result.page + 1}
      </p>
      <ul>
        {result.content.map((book) => (
          <li key={book.id}>
            {book.title} <small>({book.authorName})</small>
          </li>
        ))}
      </ul>
      <nav>
        {current > 0 && <a href={`/books?page=${current - 1}`}>Précédent</a>}{" "}
        {(current + 1) * 10 < result.totalElements && (
          <a href={`/books?page=${current + 1}`}>Suivant</a>
        )}
      </nav>
    </main>
  );
}

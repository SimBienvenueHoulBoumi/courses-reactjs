import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>react-avance-next</h1>
      <ul>
        <li>
          <Link href="/notes">Notes (Server Action, useActionState)</Link>
        </li>
        <li>
          <Link href="/search">Catalogue (useRef, memo, useDeferredValue)</Link>
        </li>
        <li>
          <Link href="/quote">Citation (use)</Link>
        </li>
        <li>
          <Link href="/modal">Modale (createPortal)</Link>
        </li>
        <li>
          <Link href="/broken">Erreur et chargement (error.tsx, loading.tsx)</Link>
        </li>
      </ul>
    </main>
  );
}

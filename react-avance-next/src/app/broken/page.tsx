// Dynamique : l'erreur doit se produire à la requête, pas pendant le build.
export const dynamic = "force-dynamic";

// Composant serveur qui échoue : Next affiche error.tsx de ce segment à la place de la page.
export default async function BrokenPage() {
  await new Promise((resolve) => setTimeout(resolve, 300));
  throw new Error("Panne simulée");
}

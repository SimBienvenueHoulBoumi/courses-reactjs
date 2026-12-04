import { PriceEditor } from "@/components/PriceEditor";
import { getPrice } from "@/lib/prices";

/** Composant serveur : lit le prix via le cache, puis le passe au composant client. */
export default async function PricePage({ params }: { params: Promise<{ sku: string }> }) {
  const { sku } = await params;
  const price = await getPrice(sku);
  return (
    <main>
      <h1>Référence {sku}</h1>
      <PriceEditor sku={sku} initialPrice={price} />
    </main>
  );
}

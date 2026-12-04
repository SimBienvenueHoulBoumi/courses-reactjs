import { listProducts } from "@/lib/products";
import { StockCounter } from "./StockCounter";

/** Composant serveur : la liste vient de la base, sans JavaScript côté navigateur. */
export default async function ProductsPage() {
  const products = await listProducts();
  return (
    <main>
      <h1>Produits</h1>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} — {product.price} €{" "}
            <StockCounter name={product.name} initialStock={product.stock} />
          </li>
        ))}
      </ul>
    </main>
  );
}

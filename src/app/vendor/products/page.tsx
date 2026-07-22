import { getProducts } from "@/lib/data/catalog";
import { formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function VendorProductsPage() {
  const products = await getProducts();

  return (
    <div>
      <h1 className="font-display text-4xl">Products</h1>
      <div className="mt-8 overflow-x-auto border border-white/10">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-white/5 text-[11px] uppercase tracking-[0.16em] text-white/50">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.slice(0, 12).map((product) => (
              <tr key={product.id} className="border-t border-white/10">
                <td className="px-4 py-3">{product.name}</td>
                <td className="px-4 py-3 capitalize">{product.category}</td>
                <td className="px-4 py-3">{formatCurrency(product.price)}</td>
                <td className="px-4 py-3">
                  {product.variants.reduce((sum, variant) => sum + variant.stock, 0)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

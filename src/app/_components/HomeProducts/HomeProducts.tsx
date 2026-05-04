
import ProductCard from "../ProductCard/ProductCard";
import { ApiResponse } from "@/types/product";
import { getWishlistIds } from "@/lib/wishlist"; 

export default async function HomeProducts() {
  const [productsRes, wishlistIds] = await Promise.all([
    fetch("https://ecommerce.routemisr.com/api/v1/products?limit=40", {
      next: { revalidate: 60 },
    }),
    getWishlistIds(), 
  ]);

  if (!productsRes.ok) {
    throw new Error("Failed to fetch products");
  }

  const data: ApiResponse = await productsRes.json();
  const products = data.data;

  return (
    <section className="py-10">
      <div className="container mx-auto px-4">
        {/* TITLE */}
        <div className="flex items-center gap-3 my-8">
          <div className="h-8 w-1.5 bg-gradient-to-b from-emerald-500 to-emerald-700 rounded-full"></div>

          <h2 className="text-3xl font-bold text-gray-800">
            Featured <span className="text-emerald-600">Products</span>
          </h2>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              isInWishlist={wishlistIds.includes(String(product._id))} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}